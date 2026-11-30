"""Recipe: annual revenue and net income for several tickers, as one CSV.

Uses mode "facts" only, so no filing records are charged.
Cost: $0.0002 per fact. 5 tickers x up to 20 facts = 100 facts = at most $0.02 (cap below).
Revenue is tagged differently by different companies. The "concept" column shows the tag each company used.
Figures are the SEC's XBRL data; check anything that matters against the original filing.

Run: APIFY_TOKEN=... python recipe-revenue-table.py AAPL MSFT NVDA
"""
import csv
import os
import sys
from decimal import Decimal

from apify_client import ApifyClient

tickers = sys.argv[1:] or ["AAPL", "MSFT"]

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("jackalalpha/sec-edgar-filings-financial-facts").call(
    run_input={
        "companies": tickers,
        "mode": "facts",
        "concepts": ["Revenues", "NetIncomeLoss"],
        "periods": "annual",
        "maxFactsPerCompany": 20,
    },
    max_total_charge_usd=Decimal("0.05"),
)

rows = []
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    if item.get("recordType") == "error":
        print("skipped:", item.get("input"), item.get("error"))
        continue
    rows.append(item)

rows.sort(key=lambda r: (r["ticker"], r["periodEnd"], r["concept"]))
cols = ["ticker", "periodEnd", "fiscalYear", "concept", "unit", "value", "form", "filedDate", "accessionNumber"]
with open("facts.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
    w.writeheader()
    w.writerows(rows)

for r in rows[:10]:
    print(r["ticker"], r["periodEnd"], r["concept"], r["value"], r["unit"])
print(f"Wrote facts.csv with {len(rows)} rows.")
