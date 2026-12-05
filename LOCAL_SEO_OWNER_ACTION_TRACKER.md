# Local SEO — Owner Action Tracker

**Updated:** 2026-12-05 (master execution pass)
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
| 7 | Parent link on vatika.ai | **PARTIAL** — PR open | Merge `karmyog-vatika` PR #4 | Parent web owner | Repo merge | https://github.com/Omnidel-ai/karmyog-vatika/pull/4 · `PARENT_WEBSITE_LINK_REPORT.md` | 0 | Partial |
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
