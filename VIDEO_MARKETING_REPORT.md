# Video Marketing Report

**Date:** 2026-12-05
**Status:** PARTIAL — no approved Biophilic Studio MP4 found; integration slot is ready; content calendar drafted

## Media search (local machine)

Searched the user profile and sibling repos (`karmyog-vatika*`, `karmyog-experience-centre`, `rosedale-vatika`, `media-genie-ai`) for `*.mp4 / *.mov / *.webm`, and for any video file whose name contains "podcast" or "biophilic".

| Result | Detail |
|---|---|
| Biophilic Studio / podcast-studio videos | **None found** |
| Videos found elsewhere | KRL media-connect clips, bks-* event footage, personal Telegram/WhatsApp clips — different brands/people, **not approved** for this site; not used |
| Site state | `promoVideos: []` → `#promo-video` section stays hidden (validator asserts this) |

No unapproved media was copied into the repo.

## Integration (ready when files arrive)

1. Drop `videos/podcast-promo.mp4` (H.264, ≤ 20 MB, 16:9 or 9:16) + poster `images/<poster>.jpg`.
2. Register in `js/business-config.js → promoVideos` (see `videos/README.md`). Update the validator expectation (`promoVideos empty by default`) in the same PR.
3. Add `VideoObject` JSON-LD only for a real hosted file (name, description, thumbnailUrl, uploadDate, contentUrl).

## 4-week content calendar (draft — owner to approve, 0 spend)

| Week | Asset | Format | Channel | CTA |
|---|---|---|---|---|
| 1 | 30-sec studio room tour (plant wall → lounge → cameras) | 9:16 Reel + 16:9 | Instagram, YouTube Shorts, GBP video | WhatsApp +91 91239 87344 |
| 1 | Photo carousel: 7 existing gallery images, captioned | Carousel | Instagram, GBP photos | Book |
| 2 | "First podcast? 5-step prep" (from the guide page) | 45-sec talking-head | Reels/Shorts | Guide URL |
| 2 | Rate card: ₹1,000 / 4 h / 6 h / 8.5 h | Static + story | Instagram/WhatsApp status | Book |
| 3 | Behind-the-scenes: set change audio ↔ video | 20-sec | Reels | Enquiry form |
| 3 | GBP post: weekday slot availability (only if true) | Post | GBP | Call |
| 4 | Genuine creator clip (with written consent) | 30-sec | All | Book |
| 4 | Recap + month's enquiry learnings | Post | Parent vatika.ai social | Landing page |

Rules: only real footage of the actual studio; creator consent in writing; no fake testimonials; captions in EN + BN where possible.

## Addendum — 2026-12-05 PM
Re-searched the repo and `Downloads`, `Videos`, `Desktop`, `Documents` (depth 3) for `*.mp4`/`*.mov`: **0 files**. `promoVideos` stays `[]` and the section stays hidden (validated by CI). To go live: drop approved files in `videos/`, add `{src,poster,title}` entries in `js/business-config.js`, run the validators.
