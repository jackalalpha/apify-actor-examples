# Jackal Alpha Apify tools: examples

Runnable examples for the eight pay-per-use tools we publish on Apify. Each folder under `examples/` has a Node script, a Python script and a curl script that call one tool with a small input and a spending cap, plus one longer recipe.

| Tool | What it does | Price | Actor |
| --- | --- | --- | --- |
| [Career Site Jobs Scraper](https://apify.com/jackalalpha/career-site-jobs-scraper) | Open job postings from 11 applicant tracking systems (Greenhouse, Lever, Ashby and more) in one schema, with an only-new mode for alerts. | $0.0015 per job delivered ($1.50 per 1,000) | [`jackalalpha/career-site-jobs-scraper`](https://apify.com/jackalalpha/career-site-jobs-scraper) |
| [Email Verifier Lite](https://apify.com/jackalalpha/email-verifier-lite) | Bulk email check by syntax, DNS and known-bad patterns (disposable, role, typo). No SMTP probing. | $0.0004 per email checked ($0.40 per 1,000) | [`jackalalpha/email-verifier-lite`](https://apify.com/jackalalpha/email-verifier-lite) |
| [Domain Availability Checker: Bulk RDAP & Expiry](https://apify.com/jackalalpha/domain-availability-rdap) | Bulk domain availability and expiry from registry RDAP (WHOIS fallback for .io, .me, .co, .it, .de). | $0.0007 per domain with a definite answer | [`jackalalpha/domain-availability-rdap`](https://apify.com/jackalalpha/domain-availability-rdap) |
| [SEC EDGAR Filings & Financial Facts](https://apify.com/jackalalpha/sec-edgar-filings-financial-facts) | Filing records and de-duplicated XBRL financial facts from the SEC JSON APIs, with an only-new mode. | $0.0006 per filing, $0.0002 per financial fact | [`jackalalpha/sec-edgar-filings-financial-facts`](https://apify.com/jackalalpha/sec-edgar-filings-financial-facts) |
| [Phone Number Validator: Bulk Format & Type Check](https://apify.com/jackalalpha/phone-validator) | Offline bulk phone check: valid or not, E.164 and national formats, country and line type. | $0.001 per number delivered ($1.00 per 1,000) | [`jackalalpha/phone-validator`](https://apify.com/jackalalpha/phone-validator) |
| [PDF, Word & Excel to Markdown for RAG](https://apify.com/jackalalpha/docs-to-markdown) | Public document links (PDF, DOCX, XLSX, CSV, PPTX, HTML) to markdown, with optional ready-to-embed chunks. | $0.002 per document converted ($2.00 per 1,000) | [`jackalalpha/docs-to-markdown`](https://apify.com/jackalalpha/docs-to-markdown) |
| [Bulk On-Page SEO & Page Speed Audit](https://apify.com/jackalalpha/bulk-seo-page-speed-audit) | One on-page SEO audit record per URL: title, meta, headings, links, issues, a 0-100 score and basic speed numbers. | $0.003 per page audited ($3.00 per 1,000) | [`jackalalpha/bulk-seo-page-speed-audit`](https://apify.com/jackalalpha/bulk-seo-page-speed-audit) |
| [Website Technology Detector](https://apify.com/jackalalpha/website-technology-detector) | Technologies a site uses (CMS, frameworks, analytics, CDN and more), with confidence and evidence, from one plain HTTP fetch. | $0.003 per site analysed ($3.00 per 1,000) | [`jackalalpha/website-technology-detector`](https://apify.com/jackalalpha/website-technology-detector) |

Prices are per result delivered (pay per event) and come from each tool's own page. Apify platform usage is billed separately. Check the live price on the tool page before running anything large.

## Quick start

1. Create an Apify account and copy an API token from Settings, Integrations, in the Apify Console.
2. Export it: `export APIFY_TOKEN=...` (PowerShell: `$env:APIFY_TOKEN = "..."`).
3. Install a client:
   - Node: `npm i apify-client`
   - Python: `pip install apify-client`
4. Run an example, for example `node examples/phone-validator/run.mjs` or `python examples/phone-validator/run.py`.

Every example passes a maximum charge (`maxTotalChargeUsd` in Node and curl, `max_total_charge_usd` in Python), so a run stops when that amount is reached. The cost of each example is written in the first lines of its script.

## Layout

```
examples/<actor-name>/
  run.mjs     Node, apify-client
  run.py      Python, apify-client
  curl.sh     REST: run-sync-get-dataset-items
  recipe-*    a longer, practical script
```

## Notes

- These scripts were syntax-checked only. They were not run against the live API when this repository was written, so test with the small inputs first.
- Each tool's README on Apify lists its exact input fields, output fields and limits. This repository does not repeat them.

Licence: MIT, see `LICENSE`.
