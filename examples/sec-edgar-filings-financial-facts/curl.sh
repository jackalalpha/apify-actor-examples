#!/usr/bin/env bash
# SEC EDGAR Filings & Financial Facts
# Cost: At most 3 filings and 6 facts: 3 x $0.0006 + 6 x $0.0002 = $0.003. Capped at $0.02 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~sec-edgar-filings-financial-facts/run-sync-get-dataset-items?maxTotalChargeUsd=0.02&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies":["AAPL"],"mode":"both","formTypes":["10-K"],"maxFilingsPerCompany":3,"concepts":["Revenues","NetIncomeLoss"],"periods":"annual","maxFactsPerCompany":6}'
echo
