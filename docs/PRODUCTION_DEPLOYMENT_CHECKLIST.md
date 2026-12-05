# Production Deployment Checklist

**Do not deploy or push without explicit owner authorization.**

## Pre-deploy

- [ ] Owner reviews branch `feat/biophilic-studio-complete-optimization`
- [ ] Confirm phone `+91 91239 87344` is still correct (or update `js/business-config.js`)
- [ ] Operations confirms opening hours (none published; see docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md)
- [ ] Optional: add promo videos + `promoVideos` entries
- [ ] Optional: add GA4 ID snippet in `index.html` head
- [ ] Spot-check EN/BN on staging / Vercel Preview

## Deploy steps (when authorized)

1. `git push -u origin feat/biophilic-studio-complete-optimization`
2. Open PR into `main` (this repo’s production branch)
3. Review Vercel Preview
4. Merge PR → Vercel production auto-deploy for project `biophilic-studio`
5. Verify https://biophilic-studio.vercel.app/
6. Submit / refresh sitemap in Search Console
7. Re-test WhatsApp, Call, Directions, Form embed, language toggle

## Post-deploy owner tasks

- [ ] Google Business Profile claim/update
- [ ] Search Console verification + sitemap submit
- [ ] Confirm map pin / Place ID
- [ ] Add social profile URLs if desired

## Rollback

Redeploy previous Vercel production deployment or revert the merge commit on `main`.
