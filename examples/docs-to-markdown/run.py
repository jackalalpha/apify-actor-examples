"""PDF, Word & Excel to Markdown for RAG
Cost: One document, so $0.002. Failed documents are free. Spending is capped at $0.02 by max_total_charge_usd. Apify platform usage is billed separately.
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
    "https://www.irs.gov/pub/irs-pdf/fw9.pdf"
  ],
  "chunkSize": 1500,
  "chunkOverlap": 150
}
""")

run = client.actor("jackalalpha/docs-to-markdown").call(
    run_input=run_input,
    max_total_charge_usd=Decimal("0.02"),
)
items = client.dataset(run["defaultDatasetId"]).list_items(limit=5).items

fields = ["url","type","title","pageCount","characters","approxTokens","error"]
for item in items:
    print({k: item[k] for k in fields if k in item})
    chunks = item.get('chunks') or []
    print('  chunks:', len(chunks), '| first chunk heading:', chunks[0].get('heading') if chunks else None)
    print('  markdown starts:', json.dumps((item.get('markdown') or '')[:120]))
print(f"Run {run['id']} finished with status {run['status']}.")
