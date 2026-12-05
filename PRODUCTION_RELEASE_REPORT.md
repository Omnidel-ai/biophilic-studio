# Production Release Report — Biophilic Studio

**Date:** 2026-12-05  
**Production URL:** https://biophilic-studio.vercel.app/

## Git

| Item | Value |
|------|-------|
| Feature commit | `860d1cefa…` — `feat: complete biophilic studio local SEO optimization` |
| Merge commit (main) | `3e34502fe383d0dee65ca3144fe7480a255aa18d` |
| Pre-release main | `6e0fb680a601941ab3f39cafe77a0d80bb4a5fcb` |
| PR | https://github.com/Omnidel-ai/biophilic-studio/pull/1 — **MERGED** |
| Branch protection | None configured (404) |
| CI checks on PR | None reported |

## Vercel

| Item | Value |
|------|-------|
| Project | `biophilic-studio` (`prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`) |
| Team | `team_3A4nkkZEPYDdUBmhr4YJ7W2M` |
| **Pre-release production ID** | `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF` (READY) |
| **Release production ID** | `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` (READY, alias `biophilic-studio.vercel.app`) |
| Git auto-deploy on merge | Did not run before manual production deploy (project Git link not in MCP catalog); deploy triggered via API from `main` @ merge SHA |

## Validation (local, post-merge)

- `node scripts/validate-seo.mjs` — **25/25 PASS**
- `node scripts/review-assets.mjs` — clean, `secretHits: []`

## Production smoke (post-deploy)

| URL | Result |
|-----|--------|
| `/` | 200 — booking phone present |
| `/podcast-studio-new-town` | 200 — F-127, tel/WhatsApp correct |
| `/guides/prepare-first-podcast-recording` | 200 (clean URL; `.html` → 308 to clean) |
| `/sitemap.xml` | 200 — 3 URLs (home, podcast, guide) |
| `/robots.txt` | 200 |

## Remaining owner actions

GBP verification, exact Place ID, BookMyPodcastStudio submission, parent link on vatika.ai (separate repo), GSC, GA4 — see `LOCAL_SEO_OWNER_ACTION_TRACKER.md`.