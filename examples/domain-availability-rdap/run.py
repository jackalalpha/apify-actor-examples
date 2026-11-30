"""Domain Availability Checker: Bulk RDAP & Expiry
Cost: Two keywords x three TLDs = 6 domains, so at most 6 x $0.0007 = $0.0042. Spending is capped at $0.01 by max_total_charge_usd. Apify platform usage is billed separately.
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
  "keywords": [
    "acmeforge",
    "northpeak"
  ],
  "tlds": [
    "com",
    "dev",
    "app"
  ]
}
""")

run = client.actor("jackalalpha/domain-availability-rdap").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.01"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["domain","available","confidence","method","registrar","expiresAt","daysUntilExpiry"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
