"""Career Site Jobs Scraper
Cost: At most 10 jobs (5 per company), so at most 10 x $0.0015 = $0.015. Filtered-out jobs are not charged. Spending is capped at $0.05 by max_total_charge_usd. Apify platform usage is billed separately.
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
    "ashby:ramp",
    "https://jobs.lever.co/palantir"
  ],
  "keywords": [
    "engineer"
  ],
  "maxJobsPerCompany": 5,
  "includeDescription": false
}
""")

run = client.actor("jackalalpha/career-site-jobs-scraper").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.05"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["id","ats","company","title","location","workArrangement","compensation","postedAt","url"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
