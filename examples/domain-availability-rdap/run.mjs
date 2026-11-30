// Domain Availability Checker: Bulk RDAP & Expiry
// Cost: Two keywords x three TLDs = 6 domains, so at most 6 x $0.0007 = $0.0042. Spending is capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "keywords": [
    "acmeforge",
    "northpeak"
  ],
  "tlds": [
    "com",
    "dev",
    "app"
  ]
};

const run = await client.actor('jackalalpha/domain-availability-rdap').call(input, { maxTotalChargeUsd: 0.01 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["domain","available","confidence","method","registrar","expiresAt","daysUntilExpiry"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
