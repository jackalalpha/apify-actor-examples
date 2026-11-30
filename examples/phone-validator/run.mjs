// Phone Number Validator: Bulk Format & Type Check
// Cost: Four numbers, so at most 4 x $0.001 = $0.004. Spending is capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "numbers": [
    "(202) 555-0143",
    "+44 20 7946 0958",
    "12345",
    "020 7946 0958"
  ],
  "defaultCountry": "US"
};

const run = await client.actor('jackalalpha/phone-validator').call(input, { maxTotalChargeUsd: 0.01 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["input","valid","e164","country","type","reason"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
