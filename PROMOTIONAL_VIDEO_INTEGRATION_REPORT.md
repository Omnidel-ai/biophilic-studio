# Promotional Video Integration Report

## Status: PARTIALLY COMPLETED (infrastructure ready; assets missing)

### Searched

- Repo `public/`, `assets/`, `videos/`, `media/`, `uploads/`, `images/`
- Live site `/videos/` (404)
- Nearby project folders for biophilic/podcast mp4/webm (none found for this brand)

### Implemented

- `videos/` directory + README instructions
- `BS_BUSINESS.promoVideos` array in `js/business-config.js`
- Hidden `#promo-video` section that mounts only when videos are registered
- Accessible `<video controls playsinline preload="none">` with optional poster
- Responsive grid styles in `css/optimization.css`
- No autoplay-with-sound; no broken placeholders

### Owner action

1. Supply approved MP4 (and optional WebM) promo files
2. Add posters if desired (gallery images already suitable)
3. Register entries in `promoVideos`
4. Redeploy

Until then the video section stays hidden and does not affect LCP/CLS.
