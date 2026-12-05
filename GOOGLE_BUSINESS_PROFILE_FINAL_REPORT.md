# Google Business Profile — Final Report

**Date:** 2026-12-05
**Status:** OWNER ACTION REQUIRED (investigation COMPLETED; no profile created, none verified)

## What was investigated (authorised/public access only)

| Check | Method | Finding |
|---|---|---|
| Authorised GBP manager access | No Google account/OAuth available to the agent | **Not possible.** No profile was claimed, created, or edited. |
| Public Maps listing for "Biophilic Studio" at Downtown Mall | Fetched `google.com/maps/search/…` for 3 queries (Biophilic Studio / KarmYog Vatika / Downtown Mall) | Maps returns a JS app shell only; **no Place ID (`ChIJ…`) and no listing data extractable** without scraping/API key. **Existence of a public profile is UNVERIFIED either way.** |
| Parent brand mention | vatika.ai live page + `karmyog-vatika` repo | Parent lists "Design Studio & Head Office — KarmYog Vatika, F-127, First Floor, Downtown Mall…" (Block-C is not printed in the repo copy). The parent is the entity customers see at this address. |
| Competitor benchmark | Newtown Podcast Studio / DKS Studio sites + BookMyPodcastStudio | Both are dedicated podcast businesses with Maps presence (NPS claims 5.0 / 21 reviews on its site — unverified live). |

## Eligibility decision: Option A vs Option B

| | **A — Optimise the existing parent profile (KarmYog Vatika at Downtown Mall)** | **B — Separate "Biophilic Studio" profile** |
|---|---|---|
| Duplicate risk | None | **High** if a KarmYog Vatika profile already exists at the same address and Biophilic Studio is not a separately signed, independently identifiable public-facing business |
| Requirements | Authorised manager of the existing profile | Distinct name on signage, customers received at the unit, own staffed hours, own phone, permanent signage |
| Fit today | Parent address, F-127 and booking number already match | Site says "service of karmyog Vātika — not a separate brand" ⇒ weak case for B |
| **Recommendation** | **Default to A first**: find out whether a KarmYog Vatika profile exists (search Maps while signed in to the owner Google account / Business Profile Manager). If it does, add "Podcast studio" as an **additional category**, add the podcast landing URL as a **booking/appointment link**, the podcast photos, and a "Podcast studio" service list. | Only if (1) no profile exists, (2) entrance signage reads "Biophilic Studio", (3) Google's current guidance accepts it. **Never create B while an A-type profile exists at the address** (suspension risk). |

> Confirm against Google's *current* "guidelines for representing your business on Google" before choosing B — rules for departments/co-located brands change.

## Exact owner steps

1. Sign in at business.google.com with the Google account used for KarmYog Vatika. Search for existing profiles at *Downtown Mall, New Town*. Record: profile URL, owner, verification state.
2. **If a profile exists:** claim/get manager access (request access flow if owned by someone else) → apply Option A copy below.
3. **If none exists:** confirm signage + entrance photos (Operations, tracker #2), then create one profile (A name = KarmYog Vatika with podcast category added, or B name = Biophilic Studio only if eligible).
4. Complete **official verification** (postcard / phone / video). Never use third-party "verification" services.
5. Send the live profile URL + Place ID to dev → we update `business-config.js` and the Reviews workflow link (`CUSTOMER_REVIEW_GROWTH_PLAN.md`).

## Copy-paste profile content (approved facts only)

- **Primary category:** Podcast studio (if offered) else Recording studio. **Secondary:** Video production service; Photography studio is *not* recommended.
- **Phone:** +91 91239 87344 · **Website:** `https://biophilic-studio.vercel.app/podcast-studio-new-town` · **Appointment/booking link:** same URL or `https://wa.me/919123987344`
- **Address:** F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156
- **Hours:** 8:30 AM – 7:00 PM daily (confirm with Operations before publishing)
- **Description (≤750 chars):** "Biophilic Studio is karmyog Vātika's nature-inspired podcast and video recording room at Downtown Mall, New Town. Record audio podcasts, video podcasts, interviews and content days with living plant walls, warm lighting and professional recording gear. Transparent rental from ₹1,000/hour. Book on WhatsApp or call +91 91239 87344."
- **Services:** Hourly studio rental ₹1,000 · 4-hour ₹3,500 · 6-hour ₹5,000 · Full-day 8.5 h ₹7,000.
- **Photos:** the 7 gallery images in `/images/` (real interiors). Add entrance/signage photo once taken.
- **Posts (weekly):** studio tour photo, "first podcast checklist" guide link, rate card.

## Never claim

Verified, ranked, or review counts until a public, verifiable profile exists. Status stays **OWNER ACTION REQUIRED** until the owner supplies the public profile URL.
