# BookMyPodcastStudio — Submission Report

**Date:** 2026-12-05 · **Status:** 👤 OWNER ACTION — **not submitted**

- Listing is **free** (verified earlier on 2026-12-05); Biophilic Studio is **not listed** (the New Town page shows three other studios).
- Registration requires an owner-controlled mailbox for verification. The site's published email is `connect@ky21c.org`; an earlier note mentioned `ky21.org`. **Not verified which domain the studio mailbox is on** — confirm before registering (a typo'd address would bounce the verification). No account was created and no data was entered.
- The paste-ready package is in `BOOKMYPODCASTSTUDIO_REPORT.md`. **Hours field: leave blank / "contact for availability"** — hours are unconfirmed (`docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md`); this report's hours row was updated accordingly.
- NAP to use: Biophilic Studio · F-127 First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156 · +91 91239 87344 · `https://biophilic-studio.vercel.app/podcast-studio-new-town`.


---

## Addendum — 2026-12-05 (master execution pass): mailbox verified from project evidence; submission still owner-gated

**Mailbox decision: `connect@ky21c.org`.** Evidence (not a guess):

| Evidence | Result |
|---|---|
| Studio repo | `connect@ky21c.org` in `js/business-config.js`, `index.html`, `podcast-studio-new-town.html`, JSON-LD, README, every report. `ky21.org` appears in **no** file of the repo |
| Parent site (live lineage) | `lib/site.ts` → `EMAIL = "reachus@ky21c.org"` (same domain) |
| DNS (read-only lookup, 2026-12-05) | `ky21c.org` MX = Google Workspace (`aspmx.l.google.com` pri 10, `alt1/alt2.aspmx.l.google.com`, `aspmx2/3.googlemail.com`) → it can receive verification mail. `ky21.org` returns **no MX** → it cannot receive mail, so it cannot be the studio mailbox |

What this does **not** prove: that the specific local-part `connect@` exists. BookMyPodcastStudio's `/register` needs an e-mail verification link delivered to a mailbox the agent cannot read, plus acceptance of the site's Terms on the business's behalf — so **no account was created and nothing was submitted** (an unverifiable registration, or one with a mailbox the owner does not control, would be worse than none).

Public check, 2026-12-05: `https://bookmypodcaststudio.com/studios?city=kolkata&area=new-town` → HTTP 200, lists *Koral Records*, *Newtown Podcast Studio*, *JMR Music Studio*; **Biophilic Studio not listed** → no public URL exists to record.

Owner steps (~10 min, free): open `https://bookmypodcaststudio.com/register` → use `connect@ky21c.org` → click the verification mail → paste the package from `BOOKMYPODCASTSTUDIO_REPORT.md` (hours field blank / "contact for availability") → send the public listing URL; then re-run the New Town page check and record the URL here.

