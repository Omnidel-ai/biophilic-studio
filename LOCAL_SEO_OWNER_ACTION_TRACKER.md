# Local SEO — Owner Action Tracker

**Updated:** 2026-12-05 PM (end-game pass — reconciled against live state; see `docs/BIOPHILIC_STUDIO_END_GAME_FINAL_REPORT.md`)
**Production blockers:** None for website code
**Maps visibility blockers:** Exact pin + GBP verification
**Status legend:** COMPLETED · PARTIAL · OWNER ACTION REQUIRED · BLOCKED · N/A

| # | Task | Status | Next action | Owner | Access needed | Evidence / report | Cost | Blocks Maps? |
|---|------|--------|-------------|-------|---------------|-------------------|------|--------------|
| 1 | Link GitHub repo in Vercel (auto-deploy on `main`, previews on PRs) | **OWNER ACTION REQUIRED** (verified NOT linked; MCP/CLI cannot link an existing project) | Vercel → Settings → Git → Connect `Omnidel-ai/biophilic-studio` (steps in report) | DevOps / Vercel admin | Vercel project admin + GitHub org owner | `VERCEL_GITHUB_CONNECTION_REPORT.md` | 0 | No |
| 1a | GitHub Actions CI on PR + push to `main` | **COMPLETED** | — | Dev | — | PR #2 merged `9d58e37`; check "SEO, assets, links, secrets" green | 0 | No |
| 1b | Branch protection on `main` (require CI check) | **OWNER ACTION REQUIRED** (API 404 — no admin) | Settings → Branches → rule requiring check | Repo admin | Repo admin | Report §Branch protection | 0 | No |
| 2 | Confirm F-127 entrance / signage vs Shop 127 | OWNER ACTION REQUIRED | Site visit + photos | Operations | Physical access | `ADDRESS_RECONCILIATION.md` | 0 | Yes |
| 3 | Verified Place ID | BLOCKED | After GBP exists, use Place ID Finder; send to dev | Ops + Dev | Google account | `GOOGLE_MAPS_PLACE_ID_REPORT.md` | 0 | Yes |
| 4 | GBP strategy A vs B | OWNER ACTION REQUIRED (recommendation: **A** first, never duplicate) | Check for existing KarmYog Vatika profile at Downtown Mall | Ops + Founder | Google Business account | `GOOGLE_BUSINESS_PROFILE_FINAL_REPORT.md` | 0 | Yes |
| 5 | GBP verification | OWNER ACTION REQUIRED | Official Google verification only | Listing owner | Google | Same | 0 | Yes |
| 6 | BookMyPodcastStudio listing | OWNER ACTION REQUIRED (free; package ready) | Register at `/register`, paste package | Marketing | Studio e-mail | `BOOKMYPODCASTSTUDIO_REPORT.md` | 0 | Partial |
| 7 | Parent link on vatika.ai | **PARTIAL — PR #5 MERGED into `fix-nine-legal-nav` (`650d0cc`); NOT LIVE.** Deploy blocked: Vercel CLI not authorised + live folder `karmyog-vatika-nine-live` is dirty with undeployed `/pay` WIP | Parent owner: follow `docs/PARENT_WEBSITE_LINK_RELEASE_REPORT.md` (stash → pull → tsc → `vercel login` → `vercel deploy --prod`), then click-test | Parent web owner | Vercel login (team ram-badrinathans-projects) | `docs/PARENT_WEBSITE_LINK_RELEASE_REPORT.md` | 0 | Partial |
| 8 | Search Console property + sitemap | OWNER ACTION REQUIRED | Verify property, submit sitemap | SEO owner | GSC | `SEARCH_CONSOLE_GA4_STATUS.md` | 0 | No |
| 9 | GA4 Measurement ID | OWNER ACTION REQUIRED | Send `G-…` ID | Analytics owner | GA4 admin | Same | 0 | No |
| 10 | Promo video MP4s | OWNER ACTION REQUIRED (none found locally) | Provide approved files | Marketing | Media files | `VIDEO_MARKETING_REPORT.md` | 0 | No |
| 11 | Genuine review workflow go-live | PARTIAL | Needs verified GBP review link/QR | Studio ops | Review link | `REVIEW_WORKFLOW_REPORT.md` | 0 | Partial |
| 12 | Citations (free priority only) | OWNER ACTION REQUIRED | Work table top-down | Marketing | Platform accounts | `CITATION_EXECUTION_STATUS.md` | 0 | Partial |
| 13 | Google Ads | **PLAN COMPLETED — NOT ACTIVATED** | Owner approves daily cap + billing | Founder | Ads account | `GOOGLE_ADS_CAMPAIGN_PLAN.md` | Paid — approval required | No |
| 14 | Rank monitoring (manual, no fake ranks) | PARTIAL | Run first manual check after GSC data | SEO owner | — | `LOCAL_SEO_MONTHLY_SCORECARD.md`, `NEW_TOWN_LOCAL_RANK_TRACKING_PLAN.md` | 0 | No |

## Website / agent tasks

| Task | Status |
|------|--------|
| Code + SEO pages, validators | COMPLETED (validate-seo 25/25 · review-assets pass · check-links 92 checks · secret-scan clean) |
| PR #1 → `3e34502`; production `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` | COMPLETED |
| CI workflow (PR #2 → `9d58e37`) | COMPLETED |
| Competitor refresh | COMPLETED (`LOCAL_SEO_COMPETITOR_ANALYSIS.md` addendum) |
| Light CRO | N/A — audit found no safe, needed change (see handover) |
| Production smoke after CI/docs merges | COMPLETED — 200 on all 5 URLs; no site-content deploy needed |

## End-game pass — 2026-12-05 PM (delta vs the table above)

| Item | New status | Evidence |
|---|---|---|
| #1 Vercel↔GitHub link | OWNER (re-verified; CLI now authenticated but as `asitsa-dotcom`, a different account from the project owner `asitsarkar-5954`, so `project_not_found`) | `docs/END_GAME_INITIAL_AUDIT.md` |
| #1a CI | COMPLETED — check name verified from 4+ real runs: **`SEO, assets, links, secrets`** | `docs/GITHUB_BRANCH_PROTECTION_REPORT.md` |
| #1b Branch protection | OWNER — `PUT /protection` → 404, token has `push` not `admin`; rulesets `[]` | same |
| #7 Parent link | PARTIAL — see row 7 | `PARENT_WEBSITE_LINK_REPORT.md` |
| #8 GSC | OWNER — not signed in (verified); URL-prefix + HTML-file method documented | `docs/GOOGLE_SEARCH_CONSOLE_SETUP_REPORT.md` |
| #9 GA4 | CODE READY — loader + `generate_lead` shipped inert (empty ID); needs `G-…` | `docs/GA4_BOOKING_CONVERSION_REPORT.md` |
| #6 BMPS | OWNER — still not listed; New Town page lists 3 studios | `BOOKMYPODCASTSTUDIO_REPORT.md` |
| #10 Video | OWNER — re-searched project + Downloads/Videos/Desktop/Documents: **0** MP4/MOV | `VIDEO_MARKETING_REPORT.md` |
| #12 Citations / reviews | OWNER — 0 published / 0 reviews; Google rules re-read today | `docs/LOCAL_CITATIONS_AND_REVIEWS_TRACKER.md` |
| #13 Ads | DRAFT — gates listed, nothing created | `docs/GOOGLE_ADS_DRAFT_STRATEGY.md` |
| New: meta/title cannibalisation | FIXED in PR (home title de-duplicated; descriptions ≤155) | final report §Technical SEO |
| OPERATIONS CONFIRMATION REQUIRED — OPENING HOURS | OPS — unconfirmed; REMOVED from site + JSON-LD (PR fix/remove-unverified-studio-hours); do not publish to GBP/ads/directories until confirmed. See `docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md` | `docs/GOOGLE_ADS_DRAFT_STRATEGY.md` |
