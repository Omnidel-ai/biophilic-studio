# Google Search Console Setup Report

**Date:** 2026-12-05 · **Status:** OWNER ACTION REQUIRED — no authorised Google session. No token, file name or property ID was invented.

## Access evidence

Headless browser → `https://search.google.com/search-console` redirected to the public marketing page (`/search-console/about`) with a "Start now → accounts.google.com" login link. No Google account is signed in and none is provided to the agent; the Search Console API needs OAuth that does not exist here.

## Site is ready to be verified (checked live)

| Item | Evidence |
|---|---|
| Canonical host | `https://biophilic-studio.vercel.app/` — canonical tags on all 3 pages self-reference the clean URL |
| Indexable | No `noindex` meta, no `X-Robots-Tag`; `robots.txt` = `Allow: /` + sitemap line |
| Sitemap | `/sitemap.xml` 200 `application/xml`, 3 URLs (`/`, `/podcast-studio-new-town`, `/guides/prepare-first-podcast-recording`), `lastmod 2026-12-05`; CI `check-links` verifies every `<loc>` maps to a file |
| Structured data | Home: LocalBusiness/ProfessionalService/WebSite/Breadcrumb · Landing: Service/LocalBusiness/FAQPage/Breadcrumb · Guide: Article (all parse as JSON) |
| Redirects | `.html` → 308 clean URL (no duplicate indexable variants) |

## Which verification method works for this property

`biophilic-studio.vercel.app` is a **subdomain of vercel.app we do not own** → a *Domain* property (DNS TXT) is **impossible**. Use a **URL-prefix** property `https://biophilic-studio.vercel.app/` and either:

| Method | How | Notes |
|---|---|---|
| **HTML file (recommended)** | Search Console gives `googleXXXXXXXX.html`; owner sends the exact file name + one-line content | Dev commits it at repo root via PR; served at `/googleXXXXXXXX.html` (needs one prod deploy). `check-links`/sitemap unaffected |
| HTML meta tag | Owner sends the `<meta name="google-site-verification" content="…">` line | Added to `index.html` `<head>` via PR |
| Google Analytics / Tag Manager | Works once GA4 is live and the verifier is a GA4 editor | No code change needed |

## Owner steps

1. Sign in to Search Console with the SEO owner's Google account → **Add property → URL prefix** → `https://biophilic-studio.vercel.app/`.
2. Choose **HTML file**, send the file name/content to dev (or add the meta tag option). Dev ships it in a PR + prod deploy within the hour; owner clicks **Verify**.
3. **Sitemaps → Add** → `sitemap.xml` → expect "Success", 3 discovered URLs.
4. **URL Inspection → Request indexing** for the 3 URLs.
5. Settings → Users and permissions → add the dev/agency address as *Full* user.
6. After 7–14 days, copy Performance (queries, clicks, impressions, average position) into `LOCAL_SEO_MONTHLY_SCORECARD.md`. Until then **rank/impression columns stay blank**.

## What changes the first-week data

Fixed in this pass: home title/description de-duplicated vs the landing page (they both targeted the exact phrase "Podcast Studio in New Town Kolkata" — keyword cannibalisation) and descriptions trimmed to ≤155 characters.

---

## Addendum — 2026-12-05 (final execution pass)

Browser check: `search.google.com/search-console` shows the signed-out landing page — no Google session available. **Property not created, not verified, sitemap not submitted, no URLs inspected.** Nothing is claimed indexed. Next: owner adds URL-prefix property `https://biophilic-studio.vercel.app/` and sends the HTML-file name/content (or meta tag); it ships via a small feature-branch PR (+ prod deploy), then submit `/sitemap.xml` and inspect `/`, `/podcast-studio-new-town`, `/guides/prepare-first-podcast-recording`.
