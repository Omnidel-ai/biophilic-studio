# Biophilic Studio

Promotional site for **Biophilic Studio** at F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata — a **karmyog V?tika** space for podcasts, meetings, and content creation.

**Live:** https://biophilic-studio.vercel.app/

## Preview locally

```bash
npx serve .
```

Open the printed local URL (often http://localhost:3000).

## Structure

- `index.html` — main page (EN/BN toggle, Google Form embed, Find Us, Podcast section)
- `js/business-config.js` — **single source** for phone, WhatsApp, email, maps, packages, promo videos
- `js/main.js` — nav, lightbox, i18n, tracking hooks, video mount
- `css/` — Tailwind base + UX/readability + design refresh + optimization
- `images/` — studio photography + Vatika logo
- `videos/` — drop approved promo MP4s here, then register in `business-config.js`
- `scripts/validate-seo.mjs` — local SEO / i18n sanity checks
- Root `*.md` reports — audit, SEO, Maps, GBP, GSC, translation, deployment

## Contact (from config)

- Phone / WhatsApp: +91 91239 87344
- Email: connect@ky21c.org

## Deploy

Static site on Vercel project **biophilic-studio**. Do not push/deploy without owner authorization.

```bash
node scripts/validate-seo.mjs
```
