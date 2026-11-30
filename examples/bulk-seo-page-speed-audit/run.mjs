// Bulk On-Page SEO & Page Speed Audit
// Cost: Three pages, so at most 3 x $0.003 = $0.009. URLs that fail or are not HTML are free. Spending is capped at $0.03 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "urls": [
    "https://example.com",
    "https://developer.mozilla.org",
    "https://www.wikipedia.org"
  ]
};

const run = await client.actor('jackalalpha/bulk-seo-page-speed-audit').call(input, { maxTotalChargeUsd: 0.03 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["finalUrl","statusCode","title","wordCount","ttfbMs","score","issues","error"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
