# Biophilic Studio — 90-Day Local SEO Roadmap

**Date:** 2026-12-05  
**Nature:** Work plan — **not** a guaranteed ranking timeline.

## Days 1–30

| Workstream | Owner | Outcome evidence |
|---|---|---|
| Deploy Phase 2 site updates (after explicit auth) | Dev / owner | Live URLs match branch |
| Technical QA (validators, phone, schema) | Dev | Pass logs |
| GBP eligibility photos + claim/create decision | Owner | Signage photos; profile URL or documented single-profile decision |
| Unit pin / Place ID verification | Owner | Place ID in config |
| BookMyPodcastStudio free listing | Owner | Public studio URL |
| Search Console verify + sitemap | Owner | Coverage screenshot |
| Publish approved photos to GBP | Owner | Live media |
| Video assets (if ready) | Owner + Dev | Files in `/videos/` |
| Begin genuine review requests | Ops | Log started (link when ready) |
| Scorecard baseline row #1 | Owner | Filled scorecard |

## Days 31–60

| Workstream | Owner | Outcome |
|---|---|---|
| Improve landing copy from real GSC queries | Dev | Content PR |
| Parent vatika.ai contextual link | Owner | Live backlink |
| Complete free priority citations | Owner | Citation table updates |
| Monitor enquiry → booking conversion | Ops | Monthly counts |
| Respond to all reviews | Ops | Public replies |
| Optional Apple/Bing places | Owner | After GBP stable |

## Days 61–90

| Workstream | Owner | Outcome |
|---|---|---|
| Keyword/page performance review | Dev + Owner | Scorecard |
| Maps visibility review (if GBP live) | Owner | Insights export |
| Strengthen weak query content (useful only) | Dev | New genuine pages if warranted |
| Competitive analysis refresh | Dev | Updated gap doc |
| Plan next optimization cycle | Owner | Prioritized backlog |

## Non-goals

- Guaranteed #1 Maps or organic  
- Paid link / review schemes  
- Doorway locality pages  


---

## Roadmap status update — 2026-12-05 (master execution pass)

Day-0 position: Phase 1/2 site work is live (PR #1, `3e34502`, `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S`); CI added (PR #2, `9d58e37`).

### Days 1–30 (status)

| Item | Status |
|---|---|
| Deploy Phase 2 | DONE |
| Technical QA / CI | DONE — CI now enforces validators, links, secret scan on every PR |
| Link Vercel ↔ GitHub | OWNER — see `VERCEL_GITHUB_CONNECTION_REPORT.md` |
| GBP decision (A first) + verification | OWNER — `GOOGLE_BUSINESS_PROFILE_FINAL_REPORT.md` |
| Place ID | BLOCKED on GBP — `GOOGLE_MAPS_PLACE_ID_REPORT.md` |
| BookMyPodcastStudio free listing | OWNER (package ready) — `BOOKMYPODCASTSTUDIO_REPORT.md` |
| GSC verify + sitemap · GA4 ID | OWNER — `SEARCH_CONSOLE_GA4_STATUS.md` |
| Parent vatika.ai link | PARTIAL — PR #4 awaiting merge |
| Video | OWNER — none found; calendar drafted |
| Branch protection | OWNER (needs admin) |

### Added to days 31–60

- Wire GA4 + 4 conversion events once the ID arrives (small PR + CI check).
- Decide (owner) whether to publish a multi-session/monthly rate and an "enquiry ≠ booking" line (competitor parity, optional).
- Google Ads: only after GA4 events + GBP verified + written budget approval (`GOOGLE_ADS_CAMPAIGN_PLAN.md`).

### Added to days 61–90

- First scorecard rank check using the manual protocol in `LOCAL_SEO_MONTHLY_SCORECARD.md`.
- Review LP copy against real GSC queries; add only genuinely useful content.
