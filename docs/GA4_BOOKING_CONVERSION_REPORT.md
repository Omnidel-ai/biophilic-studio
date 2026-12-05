# GA4 Booking Conversion Report

**Date:** 2026-12-05 · **Status:** CODE READY & VERIFIED LOCALLY · GA4 property/ID = OWNER ACTION REQUIRED (no property touched, no duplicate created, no ID invented)

## What shipped (this PR)

| Piece | Where | Behaviour |
|---|---|---|
| Config slot | `js/business-config.js` → `analytics.ga4MeasurementId` | **Empty.** Owner supplies the real `G-XXXXXXXXXX` from the **existing** GA4 property |
| Loader | `js/main.js` → `initAnalytics()` | If ID empty/malformed → **no script, no cookies, no network calls** (verified). If set → injects `gtag.js` once |
| Consent / privacy | same | Consent Mode defaults: `ad_storage`, `ad_user_data`, `ad_personalization` = **denied**; `analytics_storage` = `analytics.analyticsStorageDefault` (`granted` default; set `denied` until a banner exists). `allow_google_signals:false`, `allow_ad_personalization_signals:false`. Skips entirely on **Do-Not-Track / Global Privacy Control** (`respectDoNotTrack`). `window.BSAnalytics.setConsent(bool)` is exposed for a future banner |
| Lead events | `js/main.js` → `bindTracking()` | Existing `data-track` click events (`cta_*`) unchanged; additionally fires GA4 **recommended event `generate_lead`** for contact-intent clicks |
| CI guard | `scripts/validate-seo.mjs` | Fails if ID is non-empty and not `^G-[A-Z0-9]{6,12}$`, if gtag/GTM is hard-coded in any HTML, if `generate_lead` is unwired, or if ad consent is not denied by default |

### `generate_lead` parameters (no PII — never name, phone number or message text)

`lead_method` = `phone` (`tel:`) · `whatsapp` (`wa.me`) · `email` (`mailto:`) · `form` (Google-Form fallback link) · `lead_source` = the `data-track` key (e.g. `cta_landing_wa`, `cta_sticky_call`) · `page_path` · `currency` = `INR` (no `value` — no invented lead value).

Plain navigation (`#packages`, `#contact`, directions, maps) does **not** fire `generate_lead`.

## Verification performed

Local static server + headless browser (CDP), 2026-12-05:

1. **ID empty (as shipped):** `typeof gtag` = undefined, `dataLayer` null, 0 GTM `<script>`, `document.cookie` = "" ✅
2. **Test ID injected** (`G-TEST123456`, GTM request intercepted — no hit sent to Google): `gtag.js` URL built for that ID ✅; `consent default` = ads denied / analytics granted ✅; `config` = signals off ✅; clicking `tel:` → `generate_lead {lead_method:phone, lead_source:cta_landing_call}` ✅; `wa.me` → `{whatsapp, cta_landing_wa}` ✅; `#packages` → no lead ✅.
3. `node scripts/validate-seo.mjs` 29/29 · `check-links` 92/92 · `secret-scan` clean.

## What cannot be verified (and why)

| Item | Why |
|---|---|
| **DebugView** | Needs a real Measurement ID and a signed-in GA4 property; none available |
| Realtime/DebugView of `generate_lead` | Same |
| Form **submissions** | The enquiry form is an embedded Google Form iframe (cross-origin) — the page cannot observe submit. Track via the Form's linked Sheet / Form notification instead. Only the fallback *link click* is tracked |
| Booking *confirmation* | Bookings are confirmed by Operations on WhatsApp/phone, off-site. `generate_lead` = **lead intent**, not a booking — do **not** report it as bookings |

## Owner steps

1. Open the **existing** GA4 property (search first; do not create a second). Admin → Data streams → Web → `https://biophilic-studio.vercel.app` → copy **Measurement ID**.
2. Send the `G-…` ID to dev → one-line PR in `business-config.js` + prod deploy.
3. GA4 Admin → Events → mark **`generate_lead`** as a **key event** (conversion). Optional custom dimensions: `lead_method`, `lead_source` (event-scoped).
4. Open DebugView (Admin → DebugView) with the GA4 Debugger extension, click Call/WhatsApp on `/podcast-studio-new-town`, confirm `generate_lead` arrives with the two parameters.
5. Legal/owner call: keep `analyticsStorageDefault:'granted'` (first-party analytics, no ads signals) or set `'denied'` until a consent banner is added; India's DPDP Act favours informed consent for personal data — no personal data is sent, but the cookie decision belongs to the owner.
6. Link GA4 ↔ Search Console and (later, only if Ads is approved) GA4 ↔ Google Ads.

## Reporting rule

Weekly: sessions by channel (organic / direct / referral `vatika.ai` / BookMyPodcastStudio), `generate_lead` by `lead_method` and landing page, cross-checked against Operations' WhatsApp/phone log (GA4 under-counts blocked users). No metric is reported until the ID is live.

---

## Addendum — 2026-12-05 (final execution pass)

No Google session → no real `G-…` ID obtained; `ga4MeasurementId` stays `''` (verified live: `business-config.js` on `dpl_Dtb27…`). `generate_lead` code is live and inert. DebugView cannot be tested without an ID. Hours removal (PR #6) did not touch analytics. Consent default remains an owner/legal decision (`analyticsStorageDefault`).
