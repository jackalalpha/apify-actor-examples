#!/usr/bin/env bash
# Phone Number Validator: Bulk Format & Type Check
# Cost: Four numbers, so at most 4 x $0.001 = $0.004. Capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~phone-validator/run-sync-get-dataset-items?maxTotalChargeUsd=0.01&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"numbers":["(202) 555-0143","+44 20 7946 0958","12345","020 7946 0958"],"defaultCountry":"US"}'
echo
