#!/usr/bin/env bash
# Website Technology Detector
# Cost: Three sites, so at most 3 x $0.003 = $0.009. Unreachable sites are free. Capped at $0.03 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~website-technology-detector/run-sync-get-dataset-items?maxTotalChargeUsd=0.03&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls":["wordpress.org","shopify.com","vercel.com"]}'
echo
