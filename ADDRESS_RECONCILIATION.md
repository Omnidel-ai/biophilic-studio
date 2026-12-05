# Address Reconciliation — Downtown Mall studio unit

**Status:** PARTIALLY RESOLVED in code · **entrance signage photo still required**  
**Date:** 2026-12-05 (Phase 2 update)

**Phase 2 display decision:** Customer-facing and schema lines now use the parent-verified form  
`F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156`.  
Legacy “Shop No. 127” remains documented only as alternate wording pending entrance photo confirmation.

## Sources compared

| Source | Published unit / address |
|---|---|
| Prior Biophilic Studio site/copy | Shop No. 127, Downtown Mall, Uniworld City Commercial Complex, New Town, Kolkata 700156 |
| Parent live site https://www.vatika.ai/ | Downtown Mall (**Block-C**), **1st Floor**, **F-127**, Uniworld City Commercial Complex, New Town, Kolkata 700156 |
| Parent repo `karmyog-vatika/src/lib/company.ts` | **F-127, First Floor, Downtown Mall**, Uniworld City Commercial Complex, New Town, Kolkata 700156 |
| Parent contact UI | Labels **Operations — Panna Dhar** with WhatsApp/Call **+91 91239 87344** |

## What is verified (shared)

- Building: Downtown Mall
- Complex: Uniworld City Commercial Complex
- Locality/city: New Town, Kolkata
- PIN: 700156
- Parent brand presence at this mall

## What is NOT verified as identical

- Whether **Shop No. 127** and **F-127** are the exact same physical door/unit
- Whether **Block-C** must appear on every Biophilic Studio customer-facing line
- Exact Google Place ID / unit pin

**Rule:** Do not assert Shop 127 ≡ F-127 without Operations / on-site signage confirmation.

## Panna Dhar instructions found

Searched project docs, karmyog-vatika source, and related transcripts.

**Found:**

- vatika.ai / Contact UI: **Operations — Panna Dhar** associated with **+91 91239 87344**
- No separate meeting-note file was found that explicitly defines Biophilic Studio unit wording beyond the published parent address and Operations contact

**Not found:**

- A written Panna instruction declaring Shop 127 and F-127 are the same
- A written instruction to keep the old booking number +91 91472 46587

## Publishing decision on this branch

| Field | Decision |
|---|---|
| Booking phone | **+91 91239 87344** (owner-approved) |
| Public unit line | **F-127, First Floor** (parent `company.ts` / vatika.ai) |
| Legacy note | Find Us copy mentions older “Shop No. 127” wording may appear on materials |
| Block-C | Recorded in config as parent-published; not forced into every short UI line until signage confirm |
| Maps embed | Mall-level Downtown Mall (no fake unit pin) |

## Owner / Operations checklist

1. Photograph entrance signage (unit number as customers see it).
2. Confirm with Panna Dhar whether customers should be told **F-127**, **Shop 127**, or both.
3. Confirm Block-C for wayfinding.
4. Add Google Place ID to `js/business-config.js` → `geo.placeId`.
5. Align GBP address to the confirmed line only.
