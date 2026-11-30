// Recipe: daily new-jobs alert to a Slack incoming webhook.
// Uses onlyNew mode: the first run delivers every matching job and records their IDs in the
// named key-value store; later runs deliver (and charge for) only jobs not seen before.
// Cost: $0.0015 per job delivered. The first run is the largest; the cap below limits it.
// Schedule it with cron, Task Scheduler or an Apify schedule.
//
// Run: APIFY_TOKEN=... SLACK_WEBHOOK_URL=... node recipe-slack-alert.mjs
import { ApifyClient } from 'apify-client';

const { APIFY_TOKEN, SLACK_WEBHOOK_URL } = process.env;
if (!APIFY_TOKEN || !SLACK_WEBHOOK_URL) throw new Error('Set APIFY_TOKEN and SLACK_WEBHOOK_URL.');

const client = new ApifyClient({ token: APIFY_TOKEN });

const input = {
  companies: ['ashby:ramp', 'https://jobs.lever.co/palantir', 'https://boards.greenhouse.io/stripe'],
  keywords: ['engineer', 'data'],
  remoteOnly: true,
  includeDescription: false,
  maxJobsPerCompany: 50,
  onlyNew: true,
  stateStoreName: 'daily-jobs-alert', // one store per alert, so alerts do not share history
};

// 400 jobs x $0.0015 = $0.60 at most on the first run.
const run = await client.actor('jackalalpha/career-site-jobs-scraper').call(input, { maxTotalChargeUsd: 0.6 });
const { items } = await client.dataset(run.defaultDatasetId).listItems();

if (items.length === 0) {
  console.log('No new jobs.');
  process.exit(0);
}

const lines = items.slice(0, 40).map((j) => {
  const pay = j.compensation?.min ? ` | ${j.compensation.currency} ${j.compensation.min}-${j.compensation.max ?? '?'}/${j.compensation.interval}` : '';
  return `* <${j.url}|${j.title}> at ${j.company} (${j.location ?? 'no location'})${pay}`;
});
const extra = items.length > 40 ? `\n...and ${items.length - 40} more.` : '';

const res = await fetch(SLACK_WEBHOOK_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: `${items.length} new job(s):\n${lines.join('\n')}${extra}` }),
});
if (!res.ok) throw new Error(`Slack returned ${res.status}`);
console.log(`Posted ${items.length} job(s) to Slack.`);
