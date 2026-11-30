#!/usr/bin/env bash
# Bulk On-Page SEO & Page Speed Audit
# Cost: Three pages, so at most 3 x $0.003 = $0.009. URLs that fail or are not HTML are free. Capped at $0.03 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~bulk-seo-page-speed-audit/run-sync-get-dataset-items?maxTotalChargeUsd=0.03&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls":["https://example.com","https://developer.mozilla.org","https://www.wikipedia.org"]}'
echo
