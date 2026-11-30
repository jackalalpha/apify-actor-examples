"""Phone Number Validator: Bulk Format & Type Check
Cost: Four numbers, so at most 4 x $0.001 = $0.004. Spending is capped at $0.01 by max_total_charge_usd. Apify platform usage is billed separately.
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
  "numbers": [
    "(202) 555-0143",
    "+44 20 7946 0958",
    "12345",
    "020 7946 0958"
  ],
  "defaultCountry": "US"
}
""")

run = client.actor("jackalalpha/phone-validator").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.01"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["input","valid","e164","country","type","reason"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
