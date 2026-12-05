# Search Console Monitoring Plan

**Date:** 2026-12-05  
**Status:** OWNER ACTION — property verification + sitemap submit. No fabricated impressions/clicks.

## Property setup

1. Prefer Domain property for `biophilic-studio.vercel.app` (DNS/TXT) or URL-prefix https://biophilic-studio.vercel.app/
2. Verify ownership with authorized Google account  
3. Submit sitemap: `https://biophilic-studio.vercel.app/sitemap.xml`  
4. Confirm indexing for `/`, `/podcast-studio-new-town`, `/guides/prepare-first-podcast-recording`

## Priority query filters (Performance → Queries)

Monitor (do not invent baselines):

- Podcast Studio New Town  
- Podcast Studio Kolkata  
- Podcast Studio Near Me (impressions only — location-dependent)  
- Video Podcast Studio Kolkata  
- Podcast Recording Studio Kolkata  
- Biophilic Studio / Vatika branded variants  

## Pages to track

| Page | Role |
|---|---|
| `/` | Brand + multi-use |
| `/podcast-studio-new-town` | Primary non-branded podcast |
| `/guides/prepare-first-podcast-recording` | Support content |

## Metrics cadence

| Cadence | Actions |
|---|---|
| Weekly | Impressions, clicks, CTR, avg position by page; coverage errors |
| Monthly | Query growth; mobile vs desktop; compare landing vs home cannibalization |
| Quarterly | Content gaps from queries with impressions but low CTR |

## Important distinction

Search Console **average position** ≠ Google Maps Local Pack rank. Track Maps separately via GBP insights after verification.

## APIs

Official Search Console API only if OAuth authorized. Credentials must never be committed.
