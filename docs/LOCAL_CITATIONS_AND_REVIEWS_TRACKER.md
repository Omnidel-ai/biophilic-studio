# Local Citations & Reviews Tracker

**Updated:** 2026-12-05 · **Rules:** a row is `PUBLISHED` only with a public URL that was opened and checked. Free + relevant only. No fake/incentivised/employee reviews, no bought listings, no duplicate profiles. The agent created **no** third-party accounts (all need an owner-controlled login/verification).

**Canonical NAP (use character-for-character everywhere)**
Biophilic Studio (karmyog Vātika) · F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156 · +91 91239 87344 · https://biophilic-studio.vercel.app/podcast-studio-new-town
⚠ Unit label "F-127/Block-C" vs legacy "Shop 127" is **parent-verified, pending entrance-signage photo** (`ADDRESS_RECONCILIATION.md`). Do not publish "Shop 127" anywhere.

## Citation tracker

| # | Platform | Cost | Status (2026-12-05) | Evidence / blocker | Public URL | Owner | Next action |
|---|---|---|---|---|---|---|---|
| 1 | Google Business Profile | Free | **OWNER** — Option A (optimise existing parent profile) | Rules re-read today (see below); no Google session | — | Ops + Founder | Search Business Profile Manager for an existing KarmYog Vatika profile at Downtown Mall; claim/optimise; **do not create a second** |
| 2 | BookMyPodcastStudio | Free (verified: "no credit card, no commission, no paid tiers") | **OWNER** — package ready (`BOOKMYPODCASTSTUDIO_REPORT.md`) | `/register` needs account + e-mail verification. Public check today: not listed — `studios?city=kolkata&area=new-town` shows 3 studios (Koral Records, Newtown Podcast Studio, JMR Music Studio) | — | Marketing | Register with `connect@ky21c.org`; paste package; then re-check the New Town page for the public URL |
| 3 | vatika.ai parent link | Free | **PARTIAL** — PR #5 open (live lineage); PR #4 held (see parent report) | Live site is not built from `master` | — | Parent web owner | Merge #5 with/after #3 and deploy via their CLI flow; then curl-verify |
| 4 | Bing Places | Free | OWNER | Needs GBP first (import) | — | Ops | After GBP verified |
| 5 | Apple Business Connect | Free | OWNER | Needs Apple ID + GBP-consistent NAP | — | Ops | After GBP |
| 6 | Facebook Page | Free | OWNER | Check for an existing KarmYog Vatika page first | — | Marketing | Link back to landing URL |
| 7 | Instagram | Free | OWNER | Handle needed for `social.instagram` in config | — | Marketing | Send handle |
| 8 | Justdial | Free basic / paid upsell | HOLD | Decline paid plans without approval | — | Marketing | Free claim only |
| 9 | Sulekha | Free basic | HOLD | After 1–2 | — | Marketing | — |
| 10 | IndiaMART | — | SKIPPED | B2B product marketplace, not a fit | — | — | — |
| 11 | New Town business associations | Possibly paid | HOLD — approval required | Fees unknown | — | Founder | Decide |

**Published: 0 / 11.** Do not claim otherwise until a URL is in the column above.

## Google guidelines re-check (support.google.com/business/answer/3038177, fetched 2026-12-05)

- "There should only be one profile per business"; "Do not create more than one page for each location of your business, either in a single account or multiple accounts."
- Departments/individual practitioners inside larger organisations *may* have separate pages (specific guidelines apply) — the case for a distinct "Biophilic Studio" page would rest on that, and on a **permanent fixed signage of the business name at the address**, being staffed and receiving customers during hours.
- Business name must match "as it's consistently represented … across signage, stationery"; no taglines, hours, phone numbers or keyword stuffing in the name (so **not** "Biophilic Studio – Podcast Studio New Town").
- Do not stuff keywords/URLs in address lines.
- **Decision stays Option A.** Option B only if: no profile exists, signage reads "Biophilic Studio", and the unit is staffed/receives customers. The site itself says Biophilic Studio is "a service of karmyog Vātika — not a separate brand".

## Reviews tracker (genuine only)

| Metric | Value |
|---|---|
| Verified GBP / review link | **None** — `{{GOOGLE_REVIEW_LINK_PENDING}}` in templates |
| Public reviews | 0 (none invented; no `aggregateRating` schema) |
| Private feedback collected | 0 (workflow ready: WhatsApp/e-mail) |

| Date | Customer (initials only) | Session | Request sent (date/channel) | Review/feedback received | Replied (≤48h) | Notes |
|---|---|---|---|---|---|---|
| _empty — first row on first genuine session_ | | | | | | |

Process: Operations asks 24–48 h after a completed session → link only from the verified profile → reply to **every** review within 48 h (templates in `REVIEW_RESPONSE_TEMPLATES.md`) → log here → summarise monthly in `LOCAL_SEO_MONTHLY_SCORECARD.md`. Forbidden: gating (only asking happy customers), incentives, staff/family reviews, bulk requests, review widgets without real reviews.
