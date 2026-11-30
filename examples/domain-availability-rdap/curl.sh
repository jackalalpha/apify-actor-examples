#!/usr/bin/env bash
# Domain Availability Checker: Bulk RDAP & Expiry
# Cost: Two keywords x three TLDs = 6 domains, so at most 6 x $0.0007 = $0.0042. Capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~domain-availability-rdap/run-sync-get-dataset-items?maxTotalChargeUsd=0.01&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords":["acmeforge","northpeak"],"tlds":["com","dev","app"]}'
echo
