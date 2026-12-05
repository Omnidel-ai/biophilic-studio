# Production Release Report — Biophilic Studio

**Date:** 2026-12-05  
**Branch:** `feat/biophilic-studio-complete-optimization`  
**Base:** `main`  
**Production URL:** https://biophilic-studio.vercel.app/

## Pre-release baseline

| Item | Value |
|------|-------|
| Pre-release HEAD | `6e0fb680a601941ab3f39cafe77a0d80bb4a5fcb` |
| Pre-release sitemap | Homepage only |
| Vercel project | `biophilic-studio` (`prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`) |
| Vercel org | `team_3A4nkkZEPYDdUBmhr4YJ7W2M` |
| Validators | **25/25 PASS** |
| Asset review | Clean (`secretHits: []`) |

## Release scope

- Booking phone `+91 91239 87344` / `tel:+919123987344` / WhatsApp `wa.me/919123987344`
- Public address: F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156
- Podcast landing: `/podcast-studio-new-town.html`
- Guide: `/guides/prepare-first-podcast-recording.html`
- Sitemap + robots + JSON-LD + EN/BN consistency
- Business config single source (`js/business-config.js`)
- Local SEO documentation + owner action tracker

## Safety notes

- Exact studio Place ID / pin: **pending Operations verification** (mall-level directions labelled temporary)
- GBP: **owner action** — eligibility + verification not bypassed
- No secrets committed; `release-evidence/` gitignored
- Vercel team API access for production project requires owner grant if MCP scope is incomplete

## Post-merge verification checklist

- [ ] Production deployment Ready for merge commit
- [ ] Homepage + podcast landing + guide HTTP 200
- [ ] Sitemap lists all three URLs
- [ ] Booking tel/WhatsApp correct on homepage + landing
- [ ] EN/BN toggle works
- [ ] Google Form loads
- [ ] Maps directions open (mall-level, labelled)
- [ ] No console errors / missing assets
