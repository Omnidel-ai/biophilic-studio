# Google Ads Campaign Plan — PLAN ONLY

**Date:** 2026-12-05
**Status:** PLAN COMPLETED — **NOT ACTIVATED. No account created, no spend, no billing.** Requires owner approval + budget sign-off.

**Preconditions before any spend:** (1) GA4 + conversion events live, (2) GBP verified (for call/location assets), (3) booking phone answered 8:30–19:00, (4) owner approves daily cap in writing. CPC/volume numbers below are **unknown until Keyword Planner is opened by the account owner** — none are invented.

## Structure

| Campaign | Goal | Network | Geo | Landing page |
|---|---|---|---|---|
| C1 — Podcast Studio New Town (Search) | Calls + WhatsApp clicks | Search only (no Display/Search Partners at launch) | 7–10 km radius around Downtown Mall (pin: 22.5592, 88.4955) — **presence** targeting, not "interest" | `/podcast-studio-new-town` |
| C2 — Video Podcast Kolkata (Search) | Form/WhatsApp leads | Search only | Kolkata + New Town/Salt Lake | `/podcast-studio-new-town` |
| C3 — Brand (Search) | Defend brand | Search | Kolkata | `/` |

## Ad groups & keywords (phrase / exact; no broad at launch)

- **C1-A "podcast studio new town":** [podcast studio new town], "podcast studio in new town", "podcast studio new town kolkata", "podcast recording studio new town", "podcast studio rental new town"
- **C1-B "near me":** "podcast studio near me" (location-gated), "recording studio near new town", "podcast room rent rajarhat"
- **C2-A "video podcast":** "video podcast studio kolkata", "podcast studio kolkata", "podcast recording studio kolkata", "podcast studio for rent kolkata"
- **C3 brand:** [biophilic studio], "biophilic studio kolkata", "biophilic studio new town"

## Negative keywords (account-level shared list)

free, jobs, job, vacancy, course, courses, training, class, how to, tutorial, software, app, download, template, mic only, microphone price, buy, equipment, sale, second hand, used, diy, home studio setup, music studio, jam room, rehearsal, dubbing course, voice over artist, singing, karaoke, wedding, photoshoot only, cheap, meaning, wiki, near me *(only remove from C1-B)*, other cities (mumbai, delhi, bangalore, pune, hyderabad, chennai), competitor names *(add only if owner wants conquesting — not recommended initially)*.

## Responsive Search Ads (≤30-char headlines, ≤90-char descriptions)

**C1 headlines (pick 15):** Podcast Studio in New Town · Downtown Mall, New Town · Video Podcast Studio Kolkata · From ₹1,000 per Hour · Biophilic Plant-Wall Sets · Audio & Video Podcast Room · Book on WhatsApp Today · Open 8:30 AM – 7:00 PM · 4-Hour Package ₹3,500 · Full-Day Package ₹7,000 · Record Your First Podcast · Interviews & Content Days · Transparent Studio Rates · karmyog Vātika Studio · Call +91 91239 87344
**Descriptions:** "Nature-inspired podcast & video recording room at Downtown Mall, New Town. Rental from ₹1,000/hour." · "Plant-wall sets, lights, mics & cameras. 4h ₹3,500 · 6h ₹5,000 · 8.5h ₹7,000. Book on WhatsApp." · "First time recording? Read our prep checklist, then book your slot with Operations." · "Taxes & overtime confirmed at booking. Call or WhatsApp +91 91239 87344."
*Compliance:* no rating/"best"/"#1" claims, no editing/4K claims (not offered per site).

**Assets:** Call asset +91 91239 87344 (schedule = studio hours) · Location asset (after GBP verified) · Sitelinks: Packages (`#rates`), Prepare for recording (`/guides/prepare-first-podcast-recording`), Find us (`#find-us`), Enquiry form · Callouts: Plant-wall sets · Transparent rates · WhatsApp booking · Downtown Mall New Town · Structured snippet (Types): Audio podcast, Video podcast, Interviews, Content days.

## Budget recommendation (assumption-labelled)

| Phase | Daily cap | Duration | Rule |
|---|---|---|---|
| Test | **₹300–₹500/day** (owner decides; suggestion only) | 14 days | Manual CPC or Maximise Clicks with a max-CPC cap; split ≈ 60% C1, 30% C2, 10% C3 |
| Evaluate | — | day 15 | Keep keywords with ≥1 call/WhatsApp lead or CTR ≥ 4%; pause the rest |
| Scale | +20% steps | weekly | Only if cost per enquiry is acceptable to the owner |

Ad schedule: studio hours + 1 h either side; mobile bid +20% (call/WhatsApp intent).

## Measurement (needs GA4 ID from owner)

Events to wire in a later PR: `click_whatsapp`, `click_call`, `form_submit` (embedded Google Form → thank-you or link-click proxy), `click_directions`. Import as Google Ads conversions; primary = WhatsApp + call.

## Approval gate

Owner replies with: ✅ daily cap ₹__, ✅ start date, ✅ Google Ads account/billing owner. Until then **status = PLAN ONLY**.
