# Reviews Workflow Report

**Date:** 2026-12-05
**Status:** PARTIAL — templates ready; review link/QR blocked on a verified GBP

## Ready now

- Request templates (WhatsApp, SMS, day+1 follow-up), tracking sheet columns, and "forbidden practices" in `CUSTOMER_REVIEW_GROWTH_PLAN.md`.
- Response templates (positive / neutral / negative) in `REVIEW_RESPONSE_TEMPLATES.md`.
- Private-feedback fallback: until GBP is live, ask customers for private WhatsApp/e-mail feedback only; do not ask for public reviews on a link that does not exist.

## Blocked

| Item | Why |
|---|---|
| Google review link / QR | Needs the official "Get more reviews" link or `placeid=` URL from a **verified** profile (`GOOGLE_MAPS_PLACE_ID_REPORT.md`). A QR for a guessed URL would break or point at the wrong business — not generated |
| On-site review widgets / `aggregateRating` schema | **Must not** be added until real, visible, first-party-verifiable reviews exist (Google structured-data policy) |

## Go-live checklist (owner)

1. GBP verified → copy review link → replace `{{GOOGLE_REVIEW_LINK_PENDING}}` in the templates.
2. Generate QR (any free generator) pointing **only** to that URL; print on exit-desk thank-you card, not on "5-star only" signage.
3. Operations sends request 24–48 h after each session; every review (good or bad) gets a reply within 48 h.
4. Log in the tracking table; review monthly in `LOCAL_SEO_MONTHLY_SCORECARD.md`.

**Absolutely no:** purchased/employee/family reviews, incentives, review gating, deleting critics.
