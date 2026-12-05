# Promotional videos

Place approved AI / studio advertisement videos here (`.mp4` preferred, `.webm` optional).

Then register each file in `js/business-config.js` → `promoVideos`:

```js
promoVideos: [
  {
    src: 'videos/podcast-promo.mp4',
    poster: 'images/gallery-01-lounge.png',
    title: 'Biophilic Studio — Podcast room tour',
    type: 'video/mp4'
  }
]
```

The `#promo-video` section appears automatically when this array is non-empty.
Do not commit large unapproved media without owner confirmation.
