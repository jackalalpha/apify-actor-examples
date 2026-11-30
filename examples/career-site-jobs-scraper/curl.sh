#!/usr/bin/env bash
# Career Site Jobs Scraper
# Cost: At most 10 jobs (5 per company), so at most 10 x $0.0015 = $0.015. Filtered-out jobs are not charged. Capped at $0.05 by maxTotalChargeUsd. Apify platform usage is billed separately.
# Run: APIFY_TOKEN=... bash curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST \
  "https://api.apify.com/v2/acts/jackalalpha~career-site-jobs-scraper/run-sync-get-dataset-items?maxTotalChargeUsd=0.05&limit=5" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies":["ashby:ramp","https://jobs.lever.co/palantir"],"keywords":["engineer"],"maxJobsPerCompany":5,"includeDescription":false}'
echo
