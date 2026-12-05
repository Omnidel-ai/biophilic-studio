# Biophilic Studio — End-Game Final Report

**Date:** 2026-12-05 · **Scope:** SEO / Maps / booking growth, phases 0–15 · **Rules honoured:** feature branches + PRs only, no force push, no secrets, no fake Place IDs/reviews/listings/ranks, no paid spend, no duplicate GBP, no DNS change, no Ads activation, no third-party accounts created.


## FINAL EXECUTION PASS — 2026-12-05 (supersedes the status tables below where they differ)

### Four dashboards

| 🟢 COMPLETED | 🟡 IN PROGRESS / PARTIAL | 👤 OWNER / OPS ACTION | ⛔ BLOCKED (evidence) |
|---|---|---|---|
| Phase 1 audit reconciled (live prod = `dpl_4h3ZFZ…` @ `5815827`, rollbacks verified READY) · **Phase 2: unverified 08:30–19:00 hours removed from site + JSON-LD + config + docs; CI now blocks their return; PR #6 merged; prod `dpl_Dtb27…` READY and smoke-tested on 5 URLs** · CI check name verified · parent PR #4 correctly *not* merged, PR #5 merged · competitor/citation/Ads-draft/scorecard docs current | Parent backlink: merged in git, **not live** · GA4 code live but inert · all Google reports written with real status | **Ops:** supply opening hours (`docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md`) · **Owner:** link Vercel↔GitHub · branch protection · GBP Option A + entrance photos → Place ID · GSC property + file/meta · GA4 `G-…` ID · BookMyPodcastStudio registration (confirm mailbox domain) · approved MP4s · parent deploy (`docs/PARENT_WEBSITE_LINK_RELEASE_REPORT.md`) | GitHub admin (`admin:false`) → protection · Vercel CLI "Not authorized" + no MCP link op → Git link/auto-deploy · no Google session → GBP/GSC/GA4/Maps · Place ID (no verified GBP) · parent click-test (link not live) · videos (none exist) |

### Git / PR / deploy ledger (this pass)

| Item | Value |
|---|---|
| Hours-removal PR | https://github.com/Omnidel-ai/biophilic-studio/pull/6 — MERGED · feature `a995bbc` · merge **`59e2cbf70fe8bd3e5f1606abcde4fbc638e64c21`** · CI PR run `47502754985`, main run `47502808394` (check **`SEO, assets, links, secrets`**, success) |
| Production deploy | **`dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk`** — READY, `aliasError:null`, `biophilic-studio.vercel.app` aliased, git meta `main@59e2cbf` (via `create_deployment` gitSource, existing project; user-approved). Manual deploy — **not** Git auto-deploy |
| Rollback targets (verified READY) | `dpl_4h3ZFZfnyb5sYSQjG9WJqstq8F19` (`5815827`, prior prod, has the unconfirmed hours) · `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` · `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF` |
| Parent | karmyog-vatika PR #5 MERGED → `650d0cc3cace724fa31aa422f21b5cb8b1b0aafa` on `fix-nine-legal-nav`; PR #4 left open (commented superseded); `master` untouched; **no parent deploy** |
| Docs PR | `docs/final-execution-pass` (this file) |

### Smoke evidence (post-deploy, 2026-12-05)

| URL | Status | Unconfirmed hours | `OpeningHours` schema | tel 919123987344 | F-127 | `main.js?v=20261205g` |
|---|---|---|---|---|---|---|
| `/` | 200 | none | none | ✔ | ✔ | ✔ |
| `/podcast-studio-new-town` | 200 | none | none | ✔ | ✔ | ✔ |
| `/guides/prepare-first-podcast-recording` | 200 | none | none | ✔ | ✔ | ✔ |
| `/sitemap.xml`, `/robots.txt` | 200 | n/a | n/a | n/a | n/a | n/a |
| `/js/main.js?v=20261205g` | 200 | none (EN+BN) | — | — | — | `generate_lead` present |
| `/js/business-config.js` | 200 | none | — | — | — | `ga4MeasurementId: ''` |

Validators on the merged tree: `validate-seo` 32/32 (3 new no-hours checks) · `check-links` 92/92 · `secret-scan` clean · `review-assets` clean.

### Phase outcomes in this pass

| Phase | Outcome |
|---|---|
| 1 Audit | ✅ — prod/rollbacks/CI/parent/Vercel-link reconciled against live APIs |
| 2 Hours | ✅ merged + deployed + verified — tracker `docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md` (**OPERATIONS CONFIRMATION REQUIRED — OPENING HOURS**) |
| 3 Vercel↔GitHub | ⛔👤 re-tested: PR #6 got no Vercel check; merge did not auto-deploy; no link op available; CLI unauthorised |
| 4 Branch protection | ⛔👤 `admin:false`; rulesets `[]`; check name verified |
| 5 Parent PR #5 | 🟡 merged; deploy ⛔ — live folder is dirty with undeployed `/pay` WIP; deploying git lineage would delete `/pay`; CLI not logged in |
| 6 GBP / Maps | 👤 Option A; nothing changed; no phone/hours/Place ID — `docs/GOOGLE_BUSINESS_PROFILE_EXECUTION_REPORT.md` |
| 7 GSC | ⛔👤 not signed in (verified) — nothing claimed indexed |
| 8 GA4 | ⛔👤 no ID; code ready, inert |
| 9 BookMyPodcastStudio | 👤 `docs/BOOKMYPODCASTSTUDIO_SUBMISSION_REPORT.md`; mailbox domain (ky21c.org vs ky21.org) unverified |
| 10 MP4s | ⛔👤 re-searched Downloads/Desktop/Videos/Documents/repos: no studio footage (only two unrelated Telegram MP4s) |
| 11–16 | ✅ docs current; Ads remain DRAFT/paused/₹0; scorecards AWAITING DATA; no fake reviews/IDs |
| 17 Separate PRs | ✅ code PR #6 separate from docs PR |

---

## Dashboard

| Status | Items |
|---|---|
| ✅ **COMPLETED** | Full audit (GitHub/repo/Vercel) · CI check name verified · GA4 loader + `generate_lead` (inert, CI-guarded) · home/landing meta de-duplication + description trim · production deploy of latest `main` (verified commit/READY/aliases) · production acceptance on 5 URLs · fresh competitor/keyword map (dated) · citations + reviews tracker · Ads **draft** · scorecard/dashboard process · technical SEO validation · parent-link **diagnosis** and corrected PR #5 · all trackers reconciled |
| 🟡 **IN PROGRESS** | Parent backlink on vatika.ai — PR #5 open (needs parent owner merge + CLI deploy) · GA4 (code ready, ID pending) |
| 👤 **OWNER ACTION** | Vercel↔GitHub link (dashboard) · branch protection (repo admin) · GBP Option A (find/claim existing profile, signage photos, verification) · Place ID after verified · GSC property + sitemap · GA4 `G-…` ID + key event · BookMyPodcastStudio registration · hours confirmation · approved MP4s · citations · Ads budget/approval · decide `master` vs live lineage on the parent repo |
| ⛔ **BLOCKED** (by access, evidenced) | GitHub admin (404 on protection) · Vercel CLI (wrong account) · Google consoles (not signed in) · BMPS account (needs studio mailbox) · Place ID (no verified GBP) · DebugView (no ID) · live parent click-through (link not live) |
| ⏳ **NOT STARTED** (deliberately) | Consent banner (owner/legal call) · promo-video section content · custom domain + 301s · review QR (needs verified link) · any paid media |

## Git

| Item | Value |
|---|---|
| This pass — code/docs PR | https://github.com/Omnidel-ai/biophilic-studio/pull/4 — **MERGED**; feature commit `f9d7e3e`, merge commit **`581582752975e0cdd03191e258a4f321b4397d07`** |
| CI on PR / on `main` push | run `47501572001` (pass, 9 s) / run `47501625142` (pass, 17 s) — check **`SEO, assets, links, secrets`** |
| This report | follow-up docs-only PR (see handover; no site files) |
| Parent PRs | https://github.com/Omnidel-ai/karmyog-vatika/pull/4 (held, commented) · https://github.com/Omnidel-ai/karmyog-vatika/pull/5 (new, live lineage) |
| Prior PRs | #1 `3e34502`, #2 `9d58e37`, #3 `735b9fe` (all re-verified MERGED) |

## Production deploy (Phase 1)

| Item | Value |
|---|---|
| Method | `create_deployment` (existing project) with `gitSource` github `Omnidel-ai/biophilic-studio@main`, sha = merge commit above, `target: production`, **after** PR CI and post-merge CI were green. No new project; no Git link needed |
| **New production deploy** | **`dpl_4h3ZFZfnyb5sYSQjG9WJqstq8F19`** — READY, `aliasError: null`, git meta `main` / `581582752975…` |
| Aliases | `biophilic-studio.vercel.app` ✔ · `biophilic-studio-asitsarkar-5954s-projects.vercel.app` · `biophilic-studio-git-main-asitsarkar-5954s-projects.vercel.app` |
| Previous production (rollback target #1) | `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` (`3e34502`) — READY, rollback candidate |
| Rollback target #2 | `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF` — READY, rollback candidate |
| Rollback how | Vercel → Deployments → previous → **Promote**, or MCP `request_rollback` |
| Note | The audit showed prior prod already equalled `main` content; this deploy was owed because this PR changed site files (titles/descriptions/JS/config) |
| Vercel↔GitHub link | **Still not connected** (owner action, see `VERCEL_GITHUB_CONNECTION_REPORT.md`) |

## Production smoke / acceptance (2026-12-05, post-deploy)

| URL | Result |
|---|---|
| `/` | 200 · new title "Biophilic Studio \| Podcast & Video Studio in New Town, Kolkata" · phone `919123987344` present · `main.js?v=20261205f` |
| `/podcast-studio-new-town` | 200 · new 152-char description · F-127 present |
| `/guides/prepare-first-podcast-recording` | 200 |
| `/sitemap.xml` | 200 `application/xml` · 3 canonical URLs |
| `/robots.txt` | 200 · Allow + sitemap |
| `/js/main.js?v=20261205f`, `/js/business-config.js` | 200 · `generate_lead` present · `ga4MeasurementId: ''` |
| Browser (prod) | Page title correct; EN→BN toggle sets `lang="bn"`, Bengali H1; **no `gtag`, no cookies** (analytics inert as designed) |
| Headers | HSTS, nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy present; 404 for unknown paths; `.html` → 308 clean URL |

## Phase-by-phase

| Phase | Result | Evidence / doc |
|---|---|---|
| 0 Audit | ✅ | `docs/END_GAME_INITIAL_AUDIT.md` |
| 1 Vercel/deploy | ✅ deploy · 👤 link | above; CLI is logged in as `asitsa-dotcom`, project belongs to `asitsarkar-5954` → `project_not_found`; MCP has no link op; hobby team + public repo ⇒ link should be allowed from dashboard |
| 2 Branch protection | ⛔👤 | `docs/GITHUB_BRANCH_PROTECTION_REPORT.md` — `PUT /protection` 404; context to require = `SEO, assets, links, secrets`; safe-PR test plan written (can't run until a rule exists) |
| 3 Parent PR | 🟡 | **#4 not merged — unsafe/ineffective**: live vatika.ai is not built from `master` (live `/privacy-policy` 200, `/contact` 404; prod deploys since 08-08 are CLI uploads of a different lineage; `master` promotion would replace the live site). #5 = same link on the live lineage, `tsc` clean. Click-through not verifiable until deployed |
| 4 GBP | 👤 | Google rules re-read live (support.google.com/business/answer/3038177): one profile per business/location; separate page only for departments with fixed signage, staffed; no keywords in name. **Option A stays.** No profile created/edited, GBP phone untouched, hours not asserted, no Place ID. See `GOOGLE_BUSINESS_PROFILE_FINAL_REPORT.md` + `docs/LOCAL_CITATIONS_AND_REVIEWS_TRACKER.md` |
| 5 GSC | ⛔👤 | Not signed in (verified in browser). URL-prefix + HTML-file method documented: `docs/GOOGLE_SEARCH_CONSOLE_SETUP_REPORT.md` |
| 6 GA4 | ✅ code · 👤 ID | `docs/GA4_BOOKING_CONVERSION_REPORT.md` — consent-aware, `generate_lead`, tested locally; DebugView impossible without an ID |
| 7 BookMyPodcastStudio | 👤 | Free (verified); not listed (New Town page lists 3 others); registration needs studio mailbox |
| 8 Competitor/keywords | ✅ | `LOCAL_SEO_COMPETITOR_ANALYSIS.md` Addendum 2 (dated, source-cited; SERP scraping judged unreliable and not used; no doorway pages) |
| 9 CRO | ✅ evidence-based only | Fixed measured issues (title cannibalisation, truncated descriptions, no lead measurement). **No** branding/rates/form/i18n changes. 0 MP4s exist anywhere searched → video section stays hidden |
| 10 Reviews/citations | ✅ docs · 👤 | `docs/LOCAL_CITATIONS_AND_REVIEWS_TRACKER.md` — 0 published, 0 reviews, no fakes |
| 11 Ads | ✅ draft | `docs/GOOGLE_ADS_DRAFT_STRATEGY.md` — nothing created, ₹0 |
| 12 Scorecard | ✅ | `LOCAL_SEO_MONTHLY_SCORECARD.md` — monthly process, blank-until-real rule (also fixed "2025" → "2026" typo) |
| 13 Technical SEO | ✅ | See below |
| 14 Prod acceptance | ✅ | above |
| 15 Trackers/final | ✅ | this file + tracker + handover |

## Technical SEO validation (live, 2026-12-05)

| Check | Result |
|---|---|
| Titles | 62 / 67 / 66 chars (was 69 on home) |
| Descriptions | home 141, landing 152, guide 149 (was 174 / 199 / 149) |
| Canonical | self-referencing clean URL on all 3 |
| H1 | exactly 1 per page · `lang=en` · viewport present · OG tags present, `og:image` 200 `image/png` |
| Images | 22 `<img>`; 0 missing alt; 1 empty-src lightbox `<img>` intentionally dynamic |
| Structured data | all JSON-LD parses (Home: WebSite+LocalBusiness+ProfessionalService+Breadcrumb; Landing: Service+LocalBusiness+FAQPage+Breadcrumb; Guide: Article). **No `aggregateRating`** (no real reviews) |
| Robots/sitemap | OK; sitemap 3 URLs, all 200 |
| Redirects | `.html` → 308 clean; `/nonexistent` → 404 (plain-text Vercel 404 — branded 404 page is an optional nice-to-have) |
| Nits left (not fixed, low value) | internal footer/menu links still point at `.html` (308 → clean; swap to clean URLs + canonical-safe in a later PR) · `lastmod` is static (update on content change) · keep `geo` pin as OSM centroid until Place ID exists |
| Validators | `validate-seo` 29/29 · `check-links` 92/92 · `secret-scan` clean (96 files) · `review-assets` clean |

## External statuses (one line each)

GitHub write ✔ / admin ✘ · Vercel project ✔ (MCP) / CLI ✘ (wrong account) / Git link ✘ · CI ✔ green · GBP ✘ (owner) · Place ID ✘ · GSC ✘ · GA4 ✘ (code ready) · BMPS ✘ (not listed) · parent link ✘ (not live; PR #5) · reviews 0 · citations 0/11 · Ads ✘ (draft only) · videos 0.

## Owner action list (priority order — each is minutes, not days)

1. **Vercel dashboard:** project `biophilic-studio` → Settings → Git → Connect `Omnidel-ai/biophilic-studio`, prod branch `main` (if Hobby refuses, move project to the Pro team). Then every merge deploys itself and I stop using the manual `create_deployment` path.
2. **GitHub admin:** apply the ruleset in `docs/GITHUB_BRANCH_PROTECTION_REPORT.md` (require `SEO, assets, links, secrets`).
3. **GBP (Option A):** check Business Profile Manager for an existing KarmYog Vatika profile at Downtown Mall → claim/optimise; photograph entrance signage (F-127 vs "Shop 127"); verify via Google; send me the profile URL + Place ID.
4. **Operations:** supply the real opening hours + phone-answered window (none are published; the former 8:30–19:00 was unconfirmed and removed).
5. **Parent owner:** merge PR #5 (with/after #3) → deploy with the usual CLI flow → `curl https://www.vatika.ai/ | grep biophilic-studio`; decide what to do with `master` (it is behind live).
6. **GSC:** add URL-prefix property, send the HTML-file name/content (or meta tag) → I ship it; submit `sitemap.xml`.
7. **GA4:** send the existing property's `G-…` ID; mark `generate_lead` a key event; check DebugView.
8. **BookMyPodcastStudio:** register with `connect@ky21c.org`, paste the package.
9. **Media/Ads:** approved MP4s; Ads daily cap + billing (only after 3, 7 and a verified GBP).

## Honest caveats

- `generate_lead` counts contact-**intent** clicks, not confirmed bookings; Google-Form submissions are not observable from the page.
- Ranking/Maps/GSC numbers are intentionally blank — no access, none invented.
- The headless-browser GA4 test used a fake ID with the Google request intercepted; the first real hit can only be confirmed in DebugView after the owner supplies the ID.
- `analyticsStorageDefault:'granted'` is a privacy decision for the owner/legal; set `'denied'` to stay cookie-free until a banner exists.

## MASTER EXECUTION PASS 2 — 2026-12-05 (afternoon) — supersedes the dashboards above

### Status dashboard

| 🟢 DONE | 🟡 PARTIAL | 👤 OWNER / OPS | ⛔ BLOCKED |
|---|---|---|---|
| **A** Vercel↔GitHub **connected** on the existing project (`vercel git connect`, "Connected") · **C** parent integrated, `/pay` + UPI/address + Biophilic link all kept, `tsc` 0 / `next build` 0, **deployed `dpl_HtuXcswSGbBJBVa9jgRAedxQNFng` to www.vatika.ai**, `/` `/privacy-policy` `/terms-of-use` `/pay` all 200, link present, target 200 · **H** mailbox verified = `connect@ky21c.org` (Google Workspace MX; `ky21.org` has no MX) · **J** validators + live QA + CI green · **K** Ads stay draft/paused/₹0 · hours omitted | **A** preview/prod auto-deploy proof — run by this docs PR (see ledger) · **C** parent changes are deployed but **uncommitted** in git (commit `/pay` branch!) | **B** repo admin: apply `docs/ops/main-ruleset.json` · **D** GBP Option A + entrance photos · **E** GSC property + verification file/meta · **F** real `G-…` ID · **H** BookMyPodcastStudio registration (mailbox click) · **G** Ops hours · **I** MP4s/reviews | **B** `admin:false` (org role `member`) · **D/E/F** no Google session · **H** can't read the mailbox · Place ID (no verified GBP) |

### Evidence ledger

| Item | Value |
|---|---|
| Prod (biophilic) at start | `dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk` @ `main` **`59e2cbf`** (PR #6). The brief's `ada7ee5` (PR #7) is docs-only and was never deployed — corrected |
| Vercel link | project `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`, team `team_3A4nkkZEPYDdUBmhr4YJ7W2M`; CLI login as `asitsarkar-5954` (owner-approved on official vercel.com device screen); `vercel git connect https://github.com/Omnidel-ai/biophilic-studio` → Connected |
| Parent deploy | `dpl_HtuXcswSGbBJBVa9jgRAedxQNFng` (prod, Ready, aliases `vatika.ai`, `www.vatika.ai`); rollback `dpl_BXYempFXxMQkpxwnKKbGywwPsVTt`; base commit `650d0cc` (PR #5) + uncommitted `/pay` work; backup `C:\Users\asits\projects\_backups\karmyog-vatika-nine-live-20261205-145759` + `stash@{0}` |
| Parent proof | visible-text diff live vs local build: `/pay` 29/29 identical, `/privacy-policy` 74/74, `/terms-of-use` 63/63; `/` differs only by the 2 Biophilic lines |
| CI | check `SEO, assets, links, secrets`; latest main run `47503633758` success; local: validate-seo 0 fail, check-links 92/92, secret-scan clean |
| Docs PR | `docs/master-execution-pass-2` (this PR) → CI → Vercel preview → merge → Vercel production (proof of auto-deploy: see Vercel report) |

### Owner checklist (remaining, each minutes)
1. Repo admin: `gh api -X POST repos/Omnidel-ai/biophilic-studio/rulesets --input docs/ops/main-ruleset.json`, read back, run the broken-sitemap test.
2. Google: GBP claim + entrance photos; GSC URL-prefix + verification file name/content; GA4 `G-…` ID.
3. Register at BookMyPodcastStudio with `connect@ky21c.org`.
4. Ops: opening hours (written). 5. Commit the parent's `/pay` work to a branch.

### Vercel Git proof — preview (2026-12-05 ~15:08 IST)

PR #8 (`docs/master-execution-pass-2`, https://github.com/Omnidel-ai/biophilic-studio/pull/8) received, within a minute of opening: status check **`Vercel` = SUCCESS** (https://vercel.com/asitsarkar-5954s-projects/biophilic-studio/7Tunm34d9a2o6WPcCqzsn1u6TYws), **`Vercel Preview Comments` = SUCCESS**, the Vercel bot comment, and the CI check **`SEO, assets, links, secrets` = SUCCESS** (run `47505202849`). Before the connect, PRs #6/#7 had **no** Vercel check at all → the integration is working. Production auto-deploy proof: recorded below after merge.

### Parent click-test + reconciliation (supersedes the "href-level only" wording above)

Real browser click on www.vatika.ai `#contact` → "Book the Biophilic Studio podcast room" → landed on `https://biophilic-studio.vercel.app/podcast-studio-new-town`. Two identical CLI production deploys exist (`dpl_553Qpb34…` superseded duplicate; **`dpl_HtuXcswS…` holds the aliases**) — details in `PARENT_WEBSITE_LINK_RELEASE_REPORT.md`.

### Branch protection retry
Still **404 / admin:false** after the owner's "done" (Vercel was approved, GitHub admin was not). `docs/ops/main-ruleset.json` is ready; apply with the 3 commands in `GITHUB_BRANCH_PROTECTION_REPORT.md`.

### Vercel Git proof — PRODUCTION (2026-12-05 ~15:08 IST) ✅ A COMPLETE

| Proof | Evidence |
|---|---|
| Preview from a PR | PR #8 head `484a9a4` → **`dpl_7Tunm34d9a2o6WPcCqzsn1u6TYws`**, `target:null` (preview), READY, `githubCommitRef: docs/master-execution-pass-2`; later push `f6e68d3` → `dpl_DtwCskKFVznDZVoTXZdTLxYwasQ6` (preview). PR checks: `Vercel`=pass, `Vercel Preview Comments`=pass, bot comment present |
| Production from a `main` merge | Merge of PR #8 → `main@132920d5f0e57d505ebca8b90e1c1161745ae5eb` → **`dpl_278TZvrQXFBkec85cbMHSKfUmkZv`**, **`source: "git"`**, `target: production`, READY in ~3 s of build, `aliasError:null`, aliases `biophilic-studio.vercel.app` + `…-asitsarkar-5954s-projects.vercel.app` + `…-git-main-…vercel.app`. Not a CLI/MCP deploy — the first deployment on this project with `source:git` |
| Settings | production branch `main`, previews on (default for a Git-linked project; a non-`main` branch produced a preview, `main` produced production) |
| Live after | `biophilic-studio.vercel.app` `/`, `/podcast-studio-new-town`, `/sitemap.xml` → 200 |
| Rollback | promote `dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk` (prior prod, `59e2cbf`) |

Note: `f6e68d3` (reconciliation docs) was pushed to the PR branch seconds **after** PR #8 had already been merged, so it was not in `main`; it is carried by this follow-up PR (#9). Production deploys from `main` are now automatic — each merged PR creates one.
