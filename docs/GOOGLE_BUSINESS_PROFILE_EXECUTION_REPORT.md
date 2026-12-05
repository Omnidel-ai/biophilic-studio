# Google Business Profile — Execution Report

**Date:** 2026-12-05 · **Status:** 👤 OWNER ACTION — nothing created or edited (no Google sign-in available to the agent)

**Strategy: Option A** — optimise/claim the **existing** KarmYog Vātika profile at Downtown Mall; **no duplicate profile**. Google's multiple-profile rules (re-read 2026-12-05, support.google.com/business/answer/3038177): one profile per business/location; a separate page is only for a distinct, staffed department with its own signage. Biophilic Studio shares the F-127 address and phone/ops, so a second profile risks a suspension/duplicate flag.

| Check | Status |
|---|---|
| Search Console / GBP signed in? | ❌ no (signed-out landing page verified in browser) |
| Phone on GBP | **Not changed** (no overwrite without owner) |
| Hours on GBP | **Not changed.** Site hours were removed as unconfirmed — see `docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md`. Do not set GBP hours until Ops confirms |
| Place ID | **None recorded** — only after entrance verification (see `GOOGLE_MAPS_LOCATION_VERIFICATION.md`) |
| Site `geo` | OSM centroid of Downtown Mall (approximate), unchanged |
| Reviews / ratings | None; no `aggregateRating`; none fabricated |

## Owner checklist
1. Business Profile Manager → look for an existing KarmYog Vātika profile at Downtown Mall → claim/become manager.
2. Add a "Podcast studio" service line + website link `https://biophilic-studio.vercel.app/podcast-studio-new-town` as a secondary link/product; keep the business name exactly as on signage.
3. Photograph the entrance signage (F-127 vs "Shop 127") and the studio; upload.
4. Leave hours as-is until Ops confirms (then set hours per the confirmation table).
5. Send the profile URL + (after verification) Place ID — then `business-config.js` `geo.placeId` can be filled.
