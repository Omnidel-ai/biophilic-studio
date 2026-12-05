# Biophilic Studio — Complete Audit

**Date:** 2026-12-05  
**Repo:** https://github.com/asitsarkar-crypto/biophilic-studio  
**Live:** https://biophilic-studio.vercel.app/  
**Branch:** `feat/biophilic-studio-complete-optimization`  
**Vercel project:** `biophilic-studio` (`prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`)

## Identity

| Item | Finding |
|---|---|
| Brand | **Biophilic Studio** (service / rentable room of **karmyog Vātika**) |
| Podcast Studio | Existing primary use case — not a separate brand |
| Address | Shop No. 127, Downtown Mall, Uniworld City Commercial Complex, New Town, Kolkata 700156 |
| Phone / WhatsApp | +91 91239 87344 (only verified number in repo + production) |
| Email | connect@ky21c.org |
| Stack | Static HTML / CSS / JS on Vercel (no build step) |

## Architecture

- Single-page marketing site (`index.html`)
- Styles: Tailwind-compiled `css/styles.css` + `ux-fixes.css` + `design-v2.css` + new `optimization.css`
- JS: `js/business-config.js` (central config) + `js/main.js` (i18n, nav, lightbox, tracking hooks, video mount)
- Booking: WhatsApp / tel / mailto + embedded Google Form
- i18n: EN ↔ BN dictionary in `js/main.js`, persisted via `localStorage`

## Pre-change gaps (audit)

1. Local `main` was 6 commits behind production (pulled before work).
2. Bengali toggle left benefits, trust stats/quote, contact labels, footer, form fallback untranslated.
3. Schema geo coordinates pointed away from Downtown Mall OSM location.
4. Maps link was mall-name-only; no dedicated Find Us / directions / embed.
5. No centralized business config for phone/links.
6. Limited podcast-local SEO copy for Kolkata / New Town intent.
7. No sticky mobile booking bar.
8. No promotional video assets in repo.
9. No Google Analytics / Search Console verification tokens in project.
10. Social profile URLs (IG/FB/LinkedIn) placeholders only.

## Post-implementation status

See sibling reports in `/docs` and root-level required reports.
