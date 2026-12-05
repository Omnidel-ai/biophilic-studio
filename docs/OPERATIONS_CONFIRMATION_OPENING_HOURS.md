# OPERATIONS CONFIRMATION REQUIRED — OPENING HOURS

**Status:** 🔴 OPEN · **Raised:** 2026-12-05 · **Owner:** Operations (Panna Dhar) · **Blocks:** GBP hours, Ads call-asset schedule, directory/BMPS listings, any `OpeningHoursSpecification`

## Decision (2026-12-05)

Studio opening hours of **08:30–19:00 daily** were published on the website, in JSON-LD (`OpeningHoursSpecification`) and in config **without Operations confirmation**. They have been **removed everywhere** (PR `fix/remove-unverified-studio-hours`). Nothing replaces them except neutral wording: *"Confirm your slot on WhatsApp or by phone before you visit."*

- Parent Vātika hours (karmyog-vatika repo) were **not** touched.
- No hours were invented to fill the gap. Do not publish any hours (site, GBP, Ads, directories) until the table below is completed by Operations.
- `scripts/validate-seo.mjs` now **fails CI** if `8:30`, `19:00`, `7:00 PM` or `OpeningHoursSpecification` reappears, so unconfirmed hours cannot creep back in.

## What was removed

| Location | Removed |
|---|---|
| `index.html` | JSON-LD `openingHoursSpecification`; rates lede; Find-us hours row; FAQ answer; contact block |
| `podcast-studio-new-town.html` | JSON-LD `openingHoursSpecification`; "Hours" list item; "Arrive" step wording |
| `js/main.js` | EN + BN strings for rates lede, FAQ answer, hours label/text |
| `js/business-config.js` | `hoursDisplay/hoursOpens/hoursCloses/hoursDays` → `hoursConfirmed: false` |
| Docs | GBP pack/setup/final report, Ads plan + draft, directory content, BMPS report, trackers (marked NOT PUBLISHED) |

## Information Operations must supply (in writing)

| Day | Open | Close | Closed? |
|---|---|---|---|
| Monday | | | |
| Tuesday | | | |
| Wednesday | | | |
| Thursday | | | |
| Friday | | | |
| Saturday | | | |
| Sunday | | | |
| Public holidays / special closures | | | |
| Hours the booking phone/WhatsApp is answered | | | |
| By-appointment-only? (yes/no) | | | |

## Restore procedure (only after the table above is filled and signed off)

1. Add `openingHoursSpecification` (home + landing JSON-LD), restore the visible hours copy (EN + BN), set `hoursConfirmed: true` + fields in `business-config.js`.
2. Replace the three `no unconfirmed hours` checks in `scripts/validate-seo.mjs` with a check that site hours equal the confirmed table.
3. Then, and only then, set the same hours in GBP (owner action), directories and the Ads call-asset schedule.
