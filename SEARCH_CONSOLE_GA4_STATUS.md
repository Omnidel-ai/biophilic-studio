# Search Console & GA4 Status

**Date:** 2026-12-05
**Status:** OWNER ACTION REQUIRED — no authorised property/ID access; nothing invented

## Search Console

| Item | State |
|---|---|
| Authorised GSC session/API credentials | None available to agent |
| Property | Not verified by agent. Do not guess tokens |
| Site readiness | `robots.txt` allows; sitemap lists 3 canonical URLs (CI-checked); canonical = production host; no `noindex` |
| HTTP smoke (2026-12-05) | `/`, `/podcast-studio-new-town`, `/guides/prepare-first-podcast-recording`, `/sitemap.xml`, `/robots.txt` → all **200** |

**Owner steps:** (1) search.google.com/search-console → Add property → URL-prefix `https://biophilic-studio.vercel.app/` → verify via **HTML file** (send the file name+content to dev → committed as a static file) or via DNS if a custom domain is added. (2) Sitemaps → submit `sitemap.xml`. (3) URL Inspection → *Request indexing* for the 3 URLs. (4) Add `asit…`/SEO owner as user. (5) After 7–14 days paste Performance numbers into `LOCAL_SEO_MONTHLY_SCORECARD.md`.

Note: a `*.vercel.app` URL-prefix property is fine for now; moving to a custom domain later means a new property and 301s.

## GA4

| Item | State |
|---|---|
| Measurement ID (`G-…`) | **Not provided** — not wired, not invented |
| Code readiness | No analytics snippet on the site; consent banner not required for a basic GA4 setup in India but add a privacy note |

**Owner steps:** create GA4 property → Web stream `https://biophilic-studio.vercel.app` → send the `G-XXXXXXXXXX` ID. Dev will add `gtag.js` + the 4 events listed in `GOOGLE_ADS_CAMPAIGN_PLAN.md` (`click_whatsapp`, `click_call`, `form_submit`, `click_directions`) and a CI check that the ID matches `^G-[A-Z0-9]{8,12}$`.
