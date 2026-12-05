# Analytics Conversion Tracking Report

**Date:** 2026-12-05  

## GA4 status

**BLOCKED / OWNER ACTION** — no authorized GA4 Measurement ID in repo. Do not invent a property ID.

When ID is supplied:

1. Add gtag/GTM snippet in a single shared place (prefer config-driven).  
2. Keep privacy-safe (no PII in events).  
3. Document ID in env/config — not in public markdown if sensitive.

## Events already instrumented via `data-track` (site)

Existing CTAs emit track attributes for:

- Booking / enquiry CTAs (`cta_*_book`, `cta_*_enquiry`)  
- Phone clicks (`cta_*_call`)  
- WhatsApp clicks (`cta_*_wa` / `cta_*_whatsapp`)  
- Maps / directions (`cta_*_directions`, `cta_*_maps`)  
- Landing-specific variants (`cta_landing_*`)  
- Guide CTA (`cta_guide_*`)

Wire these to GA4 event names when property exists, e.g.:

| UI action | Suggested GA4 event |
|---|---|
| Enquiry form open / submit | `generate_lead` / `form_start` |
| `tel:` click | `click_call` |
| WhatsApp click | `click_whatsapp` |
| Directions click | `click_directions` |
| Landing book CTA | `select_promotion` or custom `book_cta` |

Google Form submissions are external — track click-out to form + Operations confirmation of completed enquiries offline.

## Conversion definition (business)

Primary: booking enquiry that Operations confirms as a scheduled session.  
Secondary: call / WhatsApp click.  
Tertiary: Maps direction click.

Do not report conversion rates without real analytics data.
