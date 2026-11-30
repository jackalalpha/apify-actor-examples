// Website Technology Detector
// Cost: Three sites, so at most 3 x $0.003 = $0.009. Unreachable sites are free. Spending is capped at $0.03 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "urls": [
    "wordpress.org",
    "shopify.com",
    "vercel.com"
  ]
};

const run = await client.actor('jackalalpha/website-technology-detector').call(input, { maxTotalChargeUsd: 0.03 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["input","finalUrl","statusCode","categoryCounts","error"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
  console.log('  technologies:', (item.technologies ?? []).map((t) => `${t.name}${t.version ? ' ' + t.version : ''}`).join(', '));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
