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


---

## Addendum — 2026-12-05 (master execution pass): Google surfaces — nothing created, nothing invented

No Google session exists for the agent (Search Console landing page seen signed-out; no OAuth). Per-item state:

| Item | State | What the owner supplies / does | What happens next (agent) |
|---|---|---|---|
| **GBP (Option A)** | 👤 no profile created, no duplicate, phone/hours untouched | Sign in at `https://business.google.com`, find/claim the existing KarmYog Vātika profile at Downtown Mall, add website link `…/podcast-studio-new-town` as a secondary link, upload **ops entrance + studio photos**, send profile URL | After entrance verification → record the real Place ID in `js/business-config.js` `geo.placeId` (never earlier; never invented) |
| **GSC** | 👤 URL-prefix `https://biophilic-studio.vercel.app/` (Domain property impossible: vercel.app is not ours) | Add the property, choose *HTML file*, send the exact `googleXXXXXXXX.html` name + content (or the `<meta name="google-site-verification">` line) | Feature branch → PR → CI → deploy → fetch `/googleXXXXXXXX.html` (200) → owner clicks Verify → submit `/sitemap.xml`. **No indexed/ranking claim until GSC shows it** |
| **GA4** | 👤 `analytics.ga4MeasurementId` is `''` — loader + `generate_lead` inert by design | The real `G-…` ID of the *existing* property (web stream `https://biophilic-studio.vercel.app`) | Set the ID via PR (CI guards `^G-[A-Z0-9]{8,12}$`) → deploy → DebugView check of `generate_lead {lead_method, lead_source}` (no PII: no phone/name in params) → mark key event. Clicks ≠ bookings; only confirmed enquiries count as bookings |
| **Opening hours** | Omitted everywhere; CI blocks `08:30`/`OpeningHoursSpecification` | Ops confirmation per `OPERATIONS_CONFIRMATION_OPENING_HOURS.md` (none found in any doc or comms) | Add only after written Ops confirmation |
| **Ads** | DRAFT only — no account, no campaign, ₹0 | Owner: daily cap + account/billing | Build **paused**, send screenshot, owner activates (`GOOGLE_ADS_DRAFT_STRATEGY.md` gates) |
| **Videos / reviews / citations** | none exist / none fabricated | Approved MP4s; real customer reviews; directory registrations | Free-only, no fake `aggregateRating`, no fake listings |

