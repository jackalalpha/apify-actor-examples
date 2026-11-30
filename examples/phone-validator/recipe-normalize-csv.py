"""Recipe: add an E.164 column to a CSV of phone numbers and flag the bad ones.

Reads contacts.csv (needs a "phone" column), writes contacts-checked.csv with e164, valid, type and reason.
Numbers written without a + and country code are read as belonging to the country given on the command line.

Cost: $0.001 per number delivered. dedupe is off here so every row gets a result and the output
stays aligned with the input; repeats are therefore charged and flagged isDuplicate.
A 20,000 row file costs at most 20,000 x $0.001 = $20.00 (cap below).
This is an offline rules check. It does not say whether a number is in service.

Run: APIFY_TOKEN=... python recipe-normalize-csv.py contacts.csv US
"""
import csv
import os
import sys
from decimal import Decimal

from apify_client import ApifyClient

src = sys.argv[1] if len(sys.argv) > 1 else "contacts.csv"
country = sys.argv[2] if len(sys.argv) > 2 else "US"

with open(src, newline="", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("jackalalpha/phone-validator").call(
    run_input={"numbers": [r.get("phone", "") for r in rows], "defaultCountry": country, "dedupe": False},
    max_total_charge_usd=Decimal("20.00"),
)

# Records come back in input order. Empty cells are ignored (not delivered), so match on the input text.
results = {}
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    results.setdefault(item["input"], item)

extra = ["e164", "valid", "type", "reason"]
with open("contacts-checked.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) + extra)
    w.writeheader()
    for r in rows:
        res = results.get(r.get("phone", ""), {})
        w.writerow({**r, "e164": res.get("e164") or "", "valid": res.get("valid", ""),
                    "type": res.get("type") or "", "reason": res.get("reason") or ""})

bad = sum(1 for r in results.values() if not r["valid"])
print(f"{len(rows)} rows, {bad} distinct invalid numbers. Wrote contacts-checked.csv")
