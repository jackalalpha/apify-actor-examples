"""Recipe: clean a CSV of emails.

Reads emails.csv (needs an "email" column), checks every address, and writes:
  clean.csv   rows whose status is valid
  review.csv  rows that are risky (disposable, role address, typo, DNS problem) with the reasons
  removed.csv rows that are invalid

Cost: $0.0004 per address checked. Exact repeats are skipped and not charged.
A 10,000 row file costs at most 10,000 x $0.0004 = $4.00; the cap below enforces that.
This tool does not confirm that a mailbox exists. See the tool README for what it does not check.

Run: APIFY_TOKEN=... python recipe-clean-csv.py emails.csv
"""
import csv
import os
import sys
from decimal import Decimal

from apify_client import ApifyClient

src = sys.argv[1] if len(sys.argv) > 1 else "emails.csv"
with open(src, newline="", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))
fieldnames = list(rows[0].keys()) if rows else ["email"]

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("jackalalpha/email-verifier-lite").call(
    run_input={"emails": [r.get("email", "") for r in rows], "skipDuplicates": True},
    max_total_charge_usd=Decimal("4.00"),
)

# Results are keyed by the address as you gave it. Repeats were skipped, so they share one result.
by_email = {}
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    by_email[item["email"]] = item

buckets = {"clean": [], "review": [], "removed": []}
seen = set()
for row in rows:
    item = by_email.get(row.get("email", ""))
    if item is None or row.get("email") in seen:
        continue  # empty, a repeat, or not checked because the spending cap was reached
    seen.add(row["email"])
    out = {**row, "status": item["status"], "score": item["score"], "reasons": ";".join(item["reasons"]),
           "typoSuggestion": item.get("typoSuggestion") or ""}
    buckets[{"valid": "clean", "risky": "review"}.get(item["status"], "removed")].append(out)

for name, items in buckets.items():
    with open(f"{name}.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames + ["status", "score", "reasons", "typoSuggestion"])
        w.writeheader()
        w.writerows(items)
    print(f"{name}.csv: {len(items)} rows")
