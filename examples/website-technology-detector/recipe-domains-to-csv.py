"""Recipe: list the CMS and analytics tools used by a list of domains, as a CSV.

Reads domains.txt (one domain per line). Uses flat mode, so each row is one site and one technology,
and the categories filter keeps only CMS and Analytics.
Cost: $0.003 per site analysed, whatever the filters; 500 domains cost at most 500 x $0.003 = $1.50 (cap below).
Detection is pattern based, from one plain fetch of the page you give with no JavaScript run, so it can miss
tools that load later and can be wrong. The evidence column shows what matched.

Run: APIFY_TOKEN=... python recipe-domains-to-csv.py domains.txt
"""
import csv
import os
import sys
from decimal import Decimal

from apify_client import ApifyClient

src = sys.argv[1] if len(sys.argv) > 1 else "domains.txt"
with open(src, encoding="utf-8") as f:
    domains = [line.strip() for line in f if line.strip()]

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("jackalalpha/website-technology-detector").call(
    run_input={"urls": domains, "categories": ["CMS", "Analytics"], "flat": True},
    max_total_charge_usd=Decimal("1.50"),
)

cols = ["input", "finalUrl", "name", "category", "version", "confidence", "evidence", "error"]
unreachable = 0
with open("technologies.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
    w.writeheader()
    for row in client.dataset(run["defaultDatasetId"]).iterate_items():
        if row.get("error"):
            unreachable += 1
        w.writerow(row)

print(f"Wrote technologies.csv ({len(domains)} domains given, {unreachable} unreachable and free).")
