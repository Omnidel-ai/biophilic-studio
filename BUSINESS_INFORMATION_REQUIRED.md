# Business Information Required

Do **not** invent these values. Update `js/business-config.js` when confirmed.

| Field | Current | Needed? |
|---|---|---|
| Booking phone / WhatsApp | **+91 91239 87344** (approved 2026-12-05; Operations — Panna Dhar) | Confirm permanently; retire +91 91472 46587 for booking |
| Email | connect@ky21c.org | Confirm vs parent `reachus@ky21c.org` |
| Unit address | **F-127, First Floor** published; legacy Shop No. 127 noted | **Signage confirmation** with Operations (see `ADDRESS_RECONCILIATION.md`) |
| Block-C | Parent site publishes Block-C | Confirm for wayfinding copy |
| Google Place ID | empty | Required for precise GBP + Maps pin |
| Exact unit coordinates | Mall centroid used | Optional if Place ID provided |
| Instagram / Facebook / LinkedIn | placeholders | Supply URLs or leave hidden |
| GA4 measurement ID | missing | Supply to enable conversion events via `gtag` |
| Search Console verification | missing | Owner verifies |
| GBP ownership | unknown | Owner claims/creates once |
| Opening hours | NOT PUBLISHED — OPERATIONS CONFIRMATION REQUIRED — OPENING HOURS — none published on site/schema | Ops to supply days + times (and holidays); parent Mon–Sat hours are a different property |
| Promo videos | none | Supply files under `videos/` |
| BookMyPodcastStudio listing | not listed | Owner submit (see `DIRECTORY_LISTING_CHECKLIST.md`) |
| Equipment model sheet | generic truthful list only | Optional detailed inventory for competitive parity |

## Phone update policy

Booking CTAs, sticky bar, schema telephone, FAQ booking lines, and WhatsApp links use `js/business-config.js`.

Changing the booking number:

1. Update `phoneDisplay` / `phoneE164` / `phoneDigits` / `social.whatsapp`
2. Re-check FAQ i18n strings that embed the number
3. Re-check JSON-LD `telephone` in `index.html` and `podcast-studio-new-town.html`
