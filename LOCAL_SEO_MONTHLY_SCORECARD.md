# Local SEO Monthly Scorecard — Biophilic Studio

**Month:** December 2026 (baseline)  
**Prepared by:** Release agent (website + technical baseline only)

## Baseline (observed, not rankings)

| Item | Status | Evidence |
|------|--------|----------|
| Production release | COMPLETED | Merge `3e34502`, deploy `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` |
| Technical validators | 29/29 PASS (validate-seo) · 92/92 links · secret-scan clean | `scripts/*.mjs`, CI check `SEO, assets, links, secrets` |
| Sitemap URLs live | 3 | `/`, `/podcast-studio-new-town`, `/guides/prepare-first-podcast-recording` |
| Booking phone on site | +91 91239 87344 | Production homepage + landing |
| GBP verified | NOT YET | Owner action |
| GSC data | UNAVAILABLE | No authorized property access |
| Organic rank / Maps pack | NOT MEASURED | No invented positions |

## Traffic & discovery (from GSC — paste real numbers only)

| Metric | Homepage | Podcast landing | Guide |
|---|---|---|---|
| Impressions | _owner_ | _owner_ | _owner_ |
| Clicks | | | |
| CTR | | | |
| Avg position | | | |

## Priority queries (monitor after GSC)

Podcast Studio New Town Kolkata · Podcast Studio in New Town · Podcast Studio Near Me · Podcast Recording Studio Kolkata · Video Podcast Studio Kolkata · Podcast Studio Rental New Town

## Maps / GBP

| Metric | Value |
|---|---|
| Profile verified? | N |
| Place ID | Pending ops verification |
| Calls / directions / reviews | Owner to populate from GBP |

## Citations

| Directory | Live URL | Status |
|---|---|---|
| BookMyPodcastStudio | — | OWNER ACTION REQUIRED |

## Conversions (Operations)

| Metric | Count |
|---|---|
| WA/call enquiries | Track from Dec 2026 (GA4 `generate_lead` once ID live; Ops log is the source of truth) |
| Form enquiries | |
| Confirmed bookings | |

## Actions next month

1. Verify GBP + submit sitemap in GSC  
2. Operations: entrance photos + Place ID  
3. Submit BookMyPodcastStudio (free) if eligible  

**Reminder:** GSC position ≠ Maps pack position.

---

## Rank monitoring scorecard (manual — no fabricated positions) · added 2026-12-05

**Baseline observations 2026-12-05:** all 5 public URLs return 200; **0** measured rankings; **0** Maps positions; GSC and GBP not accessible to the agent.

### Manual check protocol (monthly, same device/location, signed-out/incognito, city = Kolkata, pin = Downtown Mall)

| Query | Organic position (blank until observed) | Maps/Local Pack position | Our URL shown | Date / checker |
|---|---|---|---|---|
| podcast studio new town kolkata | — | — | | |
| podcast studio in new town | — | — | | |
| podcast studio near me (from New Town) | — | — | | |
| podcast recording studio kolkata | — | — | | |
| video podcast studio kolkata | — | — | | |
| podcast studio rental new town | — | — | | |
| biophilic studio kolkata (brand) | — | — | | |

Record "not in top 20" rather than guessing. GSC average position ≠ Maps pack position; log both separately.

### KPI table (fill from real tools only)

| KPI | Source | Dec baseline | Target by day 90 (goal, not forecast) |
|---|---|---|---|
| Indexed URLs (of 3) | GSC Pages | _owner_ | 3 |
| Impressions / clicks (landing) | GSC | _owner_ | upward trend |
| GBP calls / directions / website clicks | GBP Insights | n/a (no profile) | tracked monthly |
| Genuine Google reviews | GBP | 0 public | ≥10 genuine |
| WhatsApp + call + form enquiries | Ops log | _owner_ | tracked |
| Confirmed bookings | Ops log | _owner_ | tracked |
| Referring domains (vatika.ai, BMPS) | GSC Links | 0 confirmed | 2 |

### Monthly dashboard process (added 2026-12-05 end-game pass)

| Step | Who | When | Output |
|---|---|---|---|
| 1. Pull GSC Performance (landing, home, guide) + Pages indexing | SEO owner | 1st working day | Paste into tables above — **blank if no access, never estimated** |
| 2. Pull GBP Insights (calls, directions, website clicks, reviews) | Ops | 1st working day | Same |
| 3. GA4: `generate_lead` by `lead_method`/`lead_source`, sessions by channel | Analytics owner | 1st working day | Same — only after Measurement ID is live |
| 4. Ops log: enquiries vs **confirmed** bookings | Ops | monthly | Source of truth; GA4 `generate_lead` is intent, not booking |
| 5. Manual rank protocol above (incognito, Kolkata, pin = Downtown Mall) | SEO owner | monthly | "not in top 20" when absent |
| 6. Run `node scripts/validate-seo.mjs && node scripts/check-links.mjs` and curl the 5 URLs | Dev | monthly + before any release | PASS/FAIL line in this file |
| 7. Update `LOCAL_SEO_OWNER_ACTION_TRACKER.md` statuses; one-paragraph "what moved" | Dev/PM | monthly | Dated entry |

**Dec 2026 baseline (2026-12-05):** 5/5 URLs 200 · 0 measured rankings · 0 Maps positions · 0 public reviews · GSC/GA4/GBP: no access · Referring domains: none confirmed.
