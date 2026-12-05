# Analytics (GA4) — Final Report

**Date:** 2026-12-05  
**Status:** OWNER ACTION REQUIRED

## Prepared event map (do not invent Measurement ID)

| Event | Trigger |
|-------|---------|
| booking_cta_click | Primary booking CTAs |
| telephone_click | `tel:+919123987344` |
| whatsapp_click | WhatsApp links |
| enquiry_form_start | Form focus / open |
| enquiry_form_submit | Google Form submit (as measurable) |
| maps_directions_click | Maps / directions |
| package_select | Package selection |

## Rules

- Integrate only an approved Measurement ID
- Avoid duplicate events
- Respect consent / privacy appropriate to the site
- Tracking hooks exist in `js/main.js` for wiring when ID is provided

## Blocker

No authorized GA4 Measurement ID available in this environment.
