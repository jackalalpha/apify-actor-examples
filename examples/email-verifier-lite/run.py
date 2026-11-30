"""Email Verifier Lite
Cost: Six rows, one an exact repeat that is skipped, so 5 x $0.0004 = $0.002. Spending is capped at $0.01 by max_total_charge_usd. Apify platform usage is billed separately.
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
  "emails": [
    "sam@yaho.com",
    "info@example.com",
    "someone@mailinator.com",
    "not-an-email",
    "first.last@gmail.com",
    "first.last@gmail.com"
  ]
}
""")

run = client.actor("jackalalpha/email-verifier-lite").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.01"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["email","status","score","reasons","typoSuggestion","mxProvider"]
for item in items:
    print({k: item[k] for k in fields if k in item})
print(f"Run {run['id']} finished with status {run['status']}.")
