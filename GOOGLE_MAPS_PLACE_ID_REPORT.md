# Google Maps Place ID Report

**Date:** 2026-12-05
**Status:** BLOCKED (owner) — `js/business-config.js` **intentionally unchanged**

## Verification attempted

| Attempt | Result |
|---|---|
| Public Maps search pages (3 queries) fetched without login | JS shell only; no `ChIJ…` ID present in any response |
| Places API / Geocoding | No API key in repo or environment — **none invented, none used** |
| OpenStreetMap | Mall-level centroid already in config (`22.5592051, 88.4954541`, Downtown Mall, Action Area III) — this is **not** the studio unit and **not** a Place ID |
| Unit-level proof | Needs on-site pin / signage photo (tracker #2): is F-127 Block-C the same unit as legacy "Shop No. 127"? Unconfirmed |

## Decision

- `geo.placeId` stays `''`. Mall-level directions stay labelled as mall-level on the landing page.
- No fake Place ID, coordinates, review URL, or "write a review" link added anywhere.

## How the owner gets a verified Place ID (after GBP exists)

1. Open the live Business Profile → **Share profile** → copy the Maps URL; or in Google Maps open the listing and copy `…!1s0x…` (not a Place ID).
2. Official Place ID: Google **Place ID Finder** (developers.google.com/maps/documentation/places/web-service/place-id) → search the business name + address → copy the `ChIJ…` string.
3. Check that the finder's pin sits on the Downtown Mall First-Floor unit, not the mall centroid.
4. Send to dev: `placeId`, public Maps URL, reviews URL (`https://search.google.com/local/writereview?placeid=<ID>`).

## Code change to apply once verified (not applied now)

```js
geo: { latitude: <verified>, longitude: <verified>, source: 'Verified GBP pin <date>', placeId: 'ChIJ…' },
maps: { searchUrl: 'https://www.google.com/maps/search/?api=1&query=Biophilic+Studio&query_place_id=ChIJ…', … }
```
Then update the schema `hasMap`, landing directions button, the review QR link, and re-run all validators.
