// Email Verifier Lite
// Cost: Six rows, one an exact repeat that is skipped, so 5 x $0.0004 = $0.002. Spending is capped at $0.01 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "emails": [
    "sam@yaho.com",
    "info@example.com",
    "someone@mailinator.com",
    "not-an-email",
    "first.last@gmail.com",
    "first.last@gmail.com"
  ]
};

const run = await client.actor('jackalalpha/email-verifier-lite').call(input, { maxTotalChargeUsd: 0.01 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["email","status","score","reasons","typoSuggestion","mxProvider"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
