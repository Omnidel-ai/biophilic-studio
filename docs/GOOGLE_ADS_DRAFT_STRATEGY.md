# Google Ads — DRAFT Strategy (paused, ₹0)

**Date:** 2026-12-05 · **Status:** DRAFT ONLY. **No Ads account created, no campaign built, no billing, no spend, nothing activated.** Detailed keyword/ad-copy tables already live in `GOOGLE_ADS_CAMPAIGN_PLAN.md`; this document is the go/no-go and build-paused checklist.

## Hard gates (all must be true before the first rupee)

| Gate | Status today |
|---|---|
| Owner approves a **daily cap** in writing | ✗ not given |
| Ads account + billing created by owner | ✗ |
| GA4 ID live and `generate_lead` marked as key event (code ready, see `GA4_BOOKING_CONVERSION_REPORT.md`) | ✗ ID missing |
| GBP verified (call / location assets) | ✗ |
| Booking line answered during published hours **and hours confirmed by Operations** | ✗ hours 8:30–19:00 unconfirmed |
| Landing page passes technical checks | ✓ |

## Build-paused recipe (when the gates open)

1. Create **one** Search campaign (C1 only), **status Paused** at creation. Networks: Search only (untick Search Partners and Display). Bid strategy: Maximise clicks with a **max CPC cap** the owner sets (value unknown until Keyword Planner is opened by the account owner — none invented). Location: presence-only, radius around the pin (22.5592, 88.4955); language English + Bengali.
2. Ad groups / keyword themes exactly as in `GOOGLE_ADS_CAMPAIGN_PLAN.md` (phrase/exact only, shared negative list).
3. Final URL: `https://biophilic-studio.vercel.app/podcast-studio-new-town` + `?utm_source=google&utm_medium=cpc&utm_campaign=c1_podcast_new_town`. UTMs are read by GA4 automatically; no code change.
4. Conversions: import GA4 `generate_lead` (key event). **Do not** count page views or `cta_*` clicks.
5. Headlines/descriptions: reuse the plan **except** anything quoting opening hours until confirmed (remove "Open 8:30 AM – 7:00 PM"). No claims of ratings, awards, equipment brands, or "best/#1".
6. Review in the UI, leave **Paused**, and send the owner the screenshot of the campaign summary. Activation is the owner's explicit action.

## Measurement after activation (when/if)

Cost per `generate_lead` by `lead_method`, search-term report weekly (add negatives), impression share, vs. Operations' actual bookings. Kill rule: pause if 14 days / ≥ 30 clicks with 0 leads, or search terms are mostly irrelevant. No benchmark numbers are asserted here.

## Not doing

Performance Max, Display, Broad match at launch, competitor-name bidding, call-only ads, any "campaign experiments" — all out of scope until baseline data exists.
