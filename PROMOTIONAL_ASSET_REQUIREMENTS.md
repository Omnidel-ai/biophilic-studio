# Promotional Asset Requirements

**Date:** 2026-12-05

## Required before video go-live

| Asset | Spec | Owner |
|---|---|---|
| Master MP4 (horizontal) | H.264, 1080p+, <50MB preferred for web | Owner / creative |
| Vertical cut (optional) | 9:16 for Reels / Shorts | Owner |
| Accurate transcript | Matches audio | Owner / ops |
| Captions file | VTT or burned-in reviewed captions | Owner |
| Thumbnail | 1280×720 real studio frame | Owner |
| Usage rights confirmation | Vatika/Biophilic owned or licensed | Owner |
| YouTube channel URL | Existing authorized channel | Owner |
| GBP eligibility for video posts | Verified profile | Owner |

## Website integration checklist (dev — after files supplied)

1. Save to `/videos/`  
2. Add entry to `BS_BUSINESS.promoVideos`  
3. Confirm homepage / landing players render with poster fallback  
4. Add VideoObject JSON-LD only for real public URLs  
5. Re-run `scripts/review-assets.mjs` and SEO validator  

## Current state

No promotional video files present → publishing **BLOCKED** on asset delivery. Site already degrades gracefully without video.
