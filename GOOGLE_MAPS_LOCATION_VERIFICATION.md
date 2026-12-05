# Google Maps Location Verification Process

**Date:** 2026-12-05  
**Address (verified parent line):** F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata, West Bengal 700156.

## What is already known

| Item | Value | Confidence |
|---|---|---|
| Mall / complex | Downtown Mall, Uniworld City Commercial Complex | High (parent site) |
| Unit label | F-127, First Floor, Block-C | High (owner-confirmed parent line) |
| Legacy label | Shop No. 127 | Medium — may equal F-127; needs entrance photo |
| Approximate geo | 22.5592051, 88.4954541 | Mall-level OSM only |
| Place ID | *(empty)* | **Not fabricated** |

Website maps links currently use **mall-level / address-query** destinations — labelled as general location references until unit pin is confirmed.

## Owner verification checklist

1. **Obtain shop/floor location** — stand at F-127; note Block-C wayfinding.
2. **Verify physical entrance** — photograph door and corridor signs.
3. **Confirm studio signage** — capture permanent name as displayed.
4. **Verify map pin** — open Google Maps → Suggest an edit / pin business at the true entrance (not mall centroid if different).
5. **Check Maps on mobile** — walk-in test from mall entrance to unit.
6. **Obtain Place ID** — after profile exists, copy Place ID from Maps / Place ID finder; store in `js/business-config.js` `geo.placeId`.
7. **Validate website Maps link** — update `maps.directionsUrl` / embed only after Place ID or confirmed coordinates exist.
8. **Customer navigation test** — send Directions link to a first-time visitor and note friction.

## Rules

- Never invent GPS coordinates or Place IDs.
- Do not move the pin to a competitor tower (Astra Towers) — Biophilic Studio is Downtown Mall.
- Until unit-level confirmation: keep address text accurate; keep map embeds labelled as Downtown Mall general reference.

## Deliverable after owner visit

Fill `STUDIO_LOCATION_VERIFICATION_REPORT.md` with photos dates, confirmed pin status, and Place ID.

---

## Addendum — 2026-12-05 (final execution pass)

Status unchanged: **no Place ID recorded** (no verified GBP, no entrance photo). Site `geo` remains the OSM Downtown Mall centroid. Hours are not asserted anywhere on the site or in schema (see `docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md`).
