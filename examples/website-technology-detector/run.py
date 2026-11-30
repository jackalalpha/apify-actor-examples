"""Website Technology Detector
Cost: Three sites, so at most 3 x $0.003 = $0.009. Unreachable sites are free. Spending is capped at $0.03 by max_total_charge_usd. Apify platform usage is billed separately.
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
  "urls": [
    "wordpress.org",
    "shopify.com",
    "vercel.com"
  ]
}
""")

run = client.actor("jackalalpha/website-technology-detector").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.03"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["input","finalUrl","statusCode","categoryCounts","error"]
for item in items:
    print({k: item[k] for k in fields if k in item})
    print('  technologies:', ', '.join(t['name'] + (' ' + t['version'] if t.get('version') else '') for t in item.get('technologies', [])))
print(f"Run {run['id']} finished with status {run['status']}.")
