#!/usr/bin/env bash
# PDF, Word & Excel to Markdown for RAG
# Cost: One document, so $0.002. Failed documents are free. Capped at $0.02 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~docs-to-markdown/run-sync-get-dataset-items?maxTotalChargeUsd=0.02&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls":["https://www.irs.gov/pub/irs-pdf/fw9.pdf"],"chunkSize":1500,"chunkOverlap":150}'
echo
