// Recipe: check a list of brandable names across a TLD preset and print only the free ones.
// With onlyAvailable on, domains that are registered are not output and not charged,
// so you pay only for names with no registration record.
// Cost: $0.0007 per domain with a definite answer, charged only for the ones shown.
// 50 names x 10 TLDs = 500 checks, so at most 500 x $0.0007 = $0.35 (cap below).
//
// "Available" means no registration record. Reserved and premium names can look free here,
// so confirm at a registrar before relying on one.
//
// Run: APIFY_TOKEN=... node recipe-brandable-names.mjs names.txt
//   names.txt: one name per line, for example acmeforge
import fs from 'node:fs';
import { ApifyClient } from 'apify-client';

const file = process.argv[2] ?? 'names.txt';
const keywords = fs.readFileSync(file, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('jackalalpha/domain-availability-rdap').call(
  {
    keywords,
    tldPreset: 'startup', // com co io ai app xyz so sh vc me
    onlyAvailable: true,
    concurrency: 10,
  },
  { maxTotalChargeUsd: 0.35 },
);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
const free = items.filter((d) => d.available === true);
const errors = items.filter((d) => d.error);

console.log(`${free.length} free of ${keywords.length * 10} checked (${errors.length} rows with errors, not charged).`);
for (const d of free) console.log(`${d.domain.padEnd(32)} ${d.method} ${d.confidence}`);

fs.writeFileSync('available-domains.json', JSON.stringify(free.map((d) => d.domain), null, 2));
console.log('Wrote available-domains.json');
