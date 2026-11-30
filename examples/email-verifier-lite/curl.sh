#!/usr/bin/env bash
# Email Verifier Lite
# Cost: Six rows, one an exact repeat that is skipped, so 5 x $0.0004 = $0.002. Capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~email-verifier-lite/run-sync-get-dataset-items?maxTotalChargeUsd=0.01&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"emails":["sam@yaho.com","info@example.com","someone@mailinator.com","not-an-email","first.last@gmail.com","first.last@gmail.com"]}'
echo
