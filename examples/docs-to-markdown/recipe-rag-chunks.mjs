// Recipe: turn a list of document links (PDF, DOCX, XLSX, PPTX, HTML...) into RAG chunks, one JSON line per chunk.
// The chunks are ready to embed: each carries its source URL and the nearest heading above it.
// Cost: $0.002 per document that converts; failed documents are free and written to failed.txt.
// 200 links cost at most 200 x $0.002 = $0.40 (cap below).
// Scanned PDFs without a text layer fail (no OCR). Links must be public http(s).
//
// Run: APIFY_TOKEN=... node recipe-rag-chunks.mjs urls.txt
//   urls.txt: one link per line
// Then embed each line's "text" with your own model. Your files can also go in a key-value store,
// listed under recordKeys; see the tool README.
import fs from 'node:fs';
import { ApifyClient } from 'apify-client';

const file = process.argv[2] ?? 'urls.txt';
const urls = fs.readFileSync(file, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('jackalalpha/docs-to-markdown').call(
  { urls, chunkSize: 1500, chunkOverlap: 150, maxPagesPerDocument: 0 },
  { maxTotalChargeUsd: 0.4 },
);

const out = fs.createWriteStream('chunks.jsonl');
const failed = [];
let chunks = 0;

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const doc of items) {
  if (doc.error) {
    failed.push(`${doc.url}\t${doc.error}`);
    continue;
  }
  for (const c of doc.chunks ?? []) {
    out.write(JSON.stringify({
      source: doc.finalUrl ?? doc.url,
      title: doc.title,
      heading: c.heading,
      index: c.index,
      approxTokens: c.approxTokens,
      text: c.text,
    }) + '\n');
    chunks++;
  }
}
out.end();
fs.writeFileSync('failed.txt', failed.join('\n'));
console.log(`${items.length - failed.length} documents converted, ${chunks} chunks in chunks.jsonl, ${failed.length} failed (see failed.txt).`);
