# Local SEO — Owner Action Tracker

**Updated:** 2026-12-05  
**Production blockers:** None for website code release  
**Maps visibility blockers:** Exact pin + GBP verification

| # | Task | Status | Next action | Owner | Access needed | Evidence needed | Cost | Blocks prod site? | Blocks Maps visibility? |
|---|------|--------|-------------|-------|---------------|-----------------|------|-------------------|-------------------------|
| 1 | Link GitHub repo in Vercel for auto-deploy on `main` | OWNER ACTION REQUIRED | Project settings → Git → Omnidel-ai/biophilic-studio | DevOps | Vercel project admin | Auto deploy on push | 0 | No | No |
| 2 | Confirm F-127 entrance / signage vs Shop 127 | OWNER ACTION REQUIRED | Site visit + photos | Operations | Physical access | Photos of unit + sign | 0 | No | Yes |
| 3 | Obtain verified Place ID | BLOCKED | After pin confirmed, update `business-config.js` | Ops + Dev | Google Maps / Business | Place ID string | 0 | No | Yes |
| 4 | GBP strategy A vs B | OWNER ACTION REQUIRED | Check eligibility; no duplicates | Ops + Founder | Google Business account | Live profile URL | 0 | No | Yes |
| 5 | GBP verification | OWNER ACTION REQUIRED | Complete official Google verification | Listing owner | Google | Verified badge | 0 | No | Yes |
| 6 | BookMyPodcastStudio listing | OWNER ACTION REQUIRED | Submit free listing with approved NAP | Marketing | Directory account | Live listing URL | 0 if free | No | Partial |
| 7 | Parent link on vatika.ai | OWNER ACTION REQUIRED | Separate PR on parent repo | Parent web owner | vatika.ai repo access | Live contextual link | 0 | No | Partial |
| 8 | Search Console property + sitemap | OWNER ACTION REQUIRED | Verify property; submit sitemap | SEO owner | GSC access | Coverage report | 0 | No | No |
| 9 | GA4 Measurement ID | OWNER ACTION REQUIRED | Provide ID for wiring | Analytics owner | GA4 admin | Live events | 0 | No | No |
| 10 | Promo video MP4s | OWNER ACTION REQUIRED | Drop approved files in `videos/` | Marketing | Media files | Files + config entries | 0 | No | No |
| 11 | Genuine review workflow go-live | PARTIALLY COMPLETED | Use templates after GBP live | Studio ops | Review link / QR | Real customer reviews only | 0 | No | Partial |
| 12 | Citation submissions (priority free only) | OWNER ACTION REQUIRED | Use master list; no spam / no paid without approval | Marketing | Platform accounts | Listing URLs | 0–TBD | No | Partial |

## Website release tasks (agent)

| Task | Status |
|------|--------|
| Code + SEO pages | COMPLETED (pre-commit) |
| Validators 25/25 | COMPLETED |
| Commit / push / PR / merge | COMPLETED (`860d1ce` → PR #1 → `3e34502`) |
| Production deploy | COMPLETED (`dpl_4GW5166VM1YUM8dziZPXB1Bvu77S`) |
| Production smoke test | COMPLETED |
