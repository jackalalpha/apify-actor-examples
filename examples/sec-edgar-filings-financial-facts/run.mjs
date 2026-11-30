// SEC EDGAR Filings & Financial Facts
// Cost: At most 3 filings and 6 facts: 3 x $0.0006 + 6 x $0.0002 = $0.003. Spending is capped at $0.02 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "companies": [
    "AAPL"
  ],
  "mode": "both",
  "formTypes": [
    "10-K"
  ],
  "maxFilingsPerCompany": 3,
  "concepts": [
    "Revenues",
    "NetIncomeLoss"
  ],
  "periods": "annual",
  "maxFactsPerCompany": 6
};

const run = await client.actor('jackalalpha/sec-edgar-filings-financial-facts').call(input, { maxTotalChargeUsd: 0.02 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["recordType","ticker","form","filingDate","documentUrl","concept","value","periodEnd"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
