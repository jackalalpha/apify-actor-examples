"""Bulk On-Page SEO & Page Speed Audit
Cost: Three pages, so at most 3 x $0.003 = $0.009. URLs that fail or are not HTML are free. Spending is capped at $0.03 by max_total_charge_usd. Apify platform usage is billed separately.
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
    "https://example.com",
    "https://developer.mozilla.org",
    "https://www.wikipedia.org"
  ]
}
""")

run = client.actor("jackalalpha/bulk-seo-page-speed-audit").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.03"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["finalUrl","statusCode","title","wordCount","ttfbMs","score","issues","error"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
