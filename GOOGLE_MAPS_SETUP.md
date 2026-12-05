# Google Maps Setup

## Implemented (no API key)

- Search link: Shop No. 127, Downtown Mall, New Town, Kolkata 700156
- Directions link (`maps/dir`)
- Free embed iframe for Downtown Mall (Action Area III)
- Central config: `js/business-config.js` → `maps.*` and `geo.*`

## Coordinates

| Source | Lat | Lon |
|---|---|---|
| OpenStreetMap Downtown Mall | 22.5592051 | 88.4954541 |
| Previous (incorrect) schema pin | 22.6226 | 88.4501 |

Schema + config now use the OSM mall centroid.

## Still required from owner

1. Exact Shop 127 unit Place ID / pin (if different from mall centroid)
2. Confirmation that customers are received at Shop 127 during published hours
3. Optional: Google Maps Platform key **only if** advanced embeds / Places API are later required (not needed now)

## Policy note

Do not display a shop-level pin until verified. Current UI copy tells visitors the map is mall-level and to ask for Shop 127.
