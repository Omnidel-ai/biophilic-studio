# SEO Testing Report

**Date:** 2026-12-05  
**Branch:** `feat/biophilic-studio-complete-optimization`

## Automated checks (local)

| Check | Result |
|---|---|
| Unique `<title>` present | PASS |
| Meta description present | PASS |
| Canonical = production host | PASS |
| robots.txt Allow + Sitemap | PASS |
| sitemap.xml loc uses production host | PASS |
| No `noindex` on homepage | PASS |
| JSON-LD parses as JSON | PASS (validated via node) |
| Geo matches OSM Downtown Mall | PASS |
| All `data-i18n` keys have EN+BN | PASS |
| Phone digits consistent (`919123987344`) | PASS |
| Promo video section hidden without assets | PASS |
| No secrets in client files | PASS |

## Manual / browser (localhost:4173)

| Check | Result |
|---|---|
| Title renders Podcast Studio Kolkata | PASS |
| EN hero + CTAs | PASS |
| BN toggle updates brand, hero, sticky, footer explore | PASS |
| WhatsApp href uses centralized number + prefill | PASS |
| Map embed src Downtown Mall New Town | PASS |
| `#promo-video` hidden without assets | PASS |
| Mobile sticky Book / Call / WhatsApp | PASS |

## Automated script

`node scripts/validate-seo.mjs` → **17 PASS / 0 FAIL**

## Not run here

- Lighthouse CI (no CI package in repo)
- Live Google Rich Results Test (post-deploy)
- Search Console indexing (owner auth)
- Lint/typecheck — N/A (static HTML site, no package build toolchain)

## Failed / deferred

- Google Form iframe Bengali fields — controlled by Google Forms account
- GBP / GSC live verification — external
- Promo video playback — assets not supplied
- Hero banner PNG has baked-in English — needs design asset to change
