"""SEC EDGAR Filings & Financial Facts
Cost: At most 3 filings and 6 facts: 3 x $0.0006 + 6 x $0.0002 = $0.003. Spending is capped at $0.02 by max_total_charge_usd. Apify platform usage is billed separately.
Run: APIFY_TOKEN=... python run.py   (after: pip install apify-client)
"""
import json
import os
from decimal import Decimal

from apify_client import ApifyClient

token = os.environ.get("APIFY_TOKEN")
if not token:
    raise SystemExit("Set APIFY_TOKEN first.")

client = ApifyClient(token)
run_input = json.loads(r"""
{
  "companies": [
    "AAPL"
  ],
  "mode": "both",
  "formTypes": [
    "10-K"
  ],
  "maxFilingsPerCompany": 3,
  "concepts": [
    "Revenues",
    "NetIncomeLoss"
  ],
  "periods": "annual",
  "maxFactsPerCompany": 6
}
""")

run = client.actor("jackalalpha/sec-edgar-filings-financial-facts").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.02"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["recordType","ticker","form","filingDate","documentUrl","concept","value","periodEnd"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
