// PDF, Word & Excel to Markdown for RAG
// Cost: One document, so $0.002. Failed documents are free. Spending is capped at $0.02 by maxTotalChargeUsd. Apify platform usage is billed separately.
// Run: APIFY_TOKEN=... node run.mjs   (after: npm i apify-client)
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN first.');

const client = new ApifyClient({ token });
const input = {
  "urls": [
    "https://www.irs.gov/pub/irs-pdf/fw9.pdf"
  ],
  "chunkSize": 1500,
  "chunkOverlap": 150
};

const run = await client.actor('jackalalpha/docs-to-markdown').call(input, { maxTotalChargeUsd: 0.02 });
const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 5 });

const fields = ["url","type","title","pageCount","characters","approxTokens","error"];
for (const item of items) {
  console.log(Object.fromEntries(fields.filter((k) => k in item).map((k) => [k, item[k]])));
  console.log('  chunks:', item.chunks?.length ?? null, '| first chunk heading:', item.chunks?.[0]?.heading ?? null);
  console.log('  markdown starts:', JSON.stringify((item.markdown ?? '').slice(0, 120)));
}
console.log(`Run ${run.id} finished with status ${run.status}.`);
