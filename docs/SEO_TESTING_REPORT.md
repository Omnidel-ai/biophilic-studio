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

## Manual / browser

- Serve static root with `npx serve .`
- Toggle EN ↔ BN across Podcast, Find Us, FAQ, Contact, Footer
- Click WhatsApp / Call / Directions / Maps / Book CTAs
- Confirm sticky bar on mobile viewport
- Confirm map iframe loads Downtown Mall

## Not run here

- Lighthouse CI (no CI package in repo)
- Live Google Rich Results Test (post-deploy)
- Search Console indexing (owner auth)

## Failed / deferred

- Google Form iframe Bengali fields — controlled by Google Forms account
- GBP / GSC live verification — external
- Promo video playback — assets not supplied
