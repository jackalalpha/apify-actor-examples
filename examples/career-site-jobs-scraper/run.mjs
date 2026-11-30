// Career Site Jobs Scraper
// Cost: At most 10 jobs (5 per company), so at most 10 x $0.0015 = $0.015. Filtered-out jobs are not charged. Spending is capped at $0.05 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "companies": [
    "ashby:ramp",
    "https://jobs.lever.co/palantir"
  ],
  "keywords": [
    "engineer"
  ],
  "maxJobsPerCompany": 5,
  "includeDescription": false
};

const run = await client.actor('jackalalpha/career-site-jobs-scraper').call(input, { maxTotalChargeUsd: 0.05 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["id","ats","company","title","location","workArrangement","compensation","postedAt","url"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
