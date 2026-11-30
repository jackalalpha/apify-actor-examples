// Recipe: audit the pages listed in a sitemap and print the lowest-scoring ones.
// The tool audits only the URLs you give it (it does not read sitemaps), so this script
// fetches sitemap.xml itself and passes the first N URLs.
// Cost: $0.003 per page audited. 300 pages cost at most 300 x $0.003 = $0.90 (cap below).
// Pages are read as the server sends them: no JavaScript is run, so client-rendered sites can look worse than they are.
// A sitemap index (a sitemap that lists other sitemaps) is not followed; point this at a page sitemap.
//
// Run: APIFY_TOKEN=... node recipe-audit-sitemap.mjs https://example.com/sitemap.xml 300
import { ApifyClient } from 'apify-client';

const [sitemapUrl, limitArg] = process.argv.slice(2);
if (!sitemapUrl) throw new Error('Usage: node recipe-audit-sitemap.mjs <sitemap-url> [max-urls]');
const limit = Number(limitArg ?? 300);

const xml = await (await fetch(sitemapUrl)).text();
const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&')).slice(0, limit);
console.log(`${urls.length} URLs read from the sitemap.`);

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('jackalalpha/bulk-seo-page-speed-audit').call(
  { urls },
  { maxTotalChargeUsd: Math.max(0.05, urls.length * 0.003) },
);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
const audited = items.filter((p) => !p.error);
console.log(`${audited.length} audited, ${items.length - audited.length} failed or not HTML (not charged).`);

// Count how often each issue code appears, then list the 10 worst pages.
const counts = {};
for (const p of audited) for (const i of p.issues) counts[i.code] = (counts[i.code] ?? 0) + 1;
console.log('Most common issues:', Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8));

audited.sort((a, b) => a.score - b.score);
for (const p of audited.slice(0, 10)) {
  console.log(`${String(p.score).padStart(3)}  ${p.finalUrl}  ${p.issues.map((i) => i.code).join(', ')}`);
}
