# Parent Website (vatika.ai) Link Report

**Date:** 2026-12-05
**Status:** PARTIAL — PR #4 **held** (would not reach the live site; promoting `master` would regress it). Live-lineage port opened as PR #5, **not merged, not deployed**.

> **2026-12-05 PM correction.** The original plan (merge #4 → link appears on vatika.ai) is wrong. Evidence: `www.vatika.ai/privacy-policy` = 200 and `/contact` = 404 on the live site, whereas `master` (`src/app/…`) has `/contact` and no `/privacy-policy`; the live site matches the root-`app/` lineage of branch `fix-nine-legal-nav` (PR #3, unmerged). The `karmyog-vatika-nine` Vercel project (owns `vatika.ai` + `www.vatika.ai`) last built `master@738896a` from Git on 2026-08-06; every production deploy since 2026-08-08 is a CLI upload (no git metadata), and Git preview deploys for PR #3/#4 are `BLOCKED`. See `docs/END_GAME_INITIAL_AUDIT.md` §5.
>
> - **PR #4** (`master`): left open with an explanatory comment — merging it is harmless to the live site but can trigger/justify a `master` promotion that replaces it.
> - **PR #5** https://github.com/Omnidel-ai/karmyog-vatika/pull/5 — same additive link in `lib/site.ts` + `components/ContactSection.tsx`, base `fix-nine-legal-nav`; `npm ci` + `tsc --noEmit` clean. The owner must merge it with/after #3 and deploy via their usual CLI flow, then verify with `curl -s https://www.vatika.ai/ | grep biophilic-studio`.
> - Live click-through of the parent link: **NOT VERIFIED — link is not live** (checked: `biophilic-studio` count on vatika.ai home = 0).

## Repo found and accessible

- Parent repo: `Omnidel-ai/karmyog-vatika` (default branch `master`; token has push). Live at vatika.ai (aliased from the `rosedale-vatika` Vercel project per its `CLAUDE.md`).
- Live page check: vatika.ai home contains **no** mention of Biophilic Studio or podcast; the Contact section lists "Design Studio & Head Office — KarmYog Vatika · F-127, First Floor, Downtown Mall…", booking number +91 91239 87344, Operations — Panna Dhar.

## Change delivered

- **PR:** https://github.com/Omnidel-ai/karmyog-vatika/pull/4 — branch `feat/link-biophilic-studio-podcast` off `master`.
- **File:** `src/components/Contact.tsx` only. In the "Design Studio & Head Office" card (same address as the studio), below "Get directions":
  > Also at this address: our podcast & video recording room. **Book the Biophilic Studio podcast room** → `https://biophilic-studio.vercel.app/podcast-studio-new-town`
- Plain `<a href>` (dofollow, crawlable, same-address context). `tsc --noEmit` clean after `npm ci`.
- Not merged: no prod parent deploy without the parent owner; the repo also has an unrelated open PR (#3).

## Why this placement

Highest topical + NAP relevance: it sits directly beside the shared address, so Google sees parent → studio association. A visible text link beats a footer-only link.

## Owner follow-ups

1. Review/merge PR #4 (or ask for a different copy).
2. Optional second placement (not applied, to keep the PR minimal): Footer "Studios → Biophilic Studio podcast room" and a `/services` mention.
3. After merge, verify `https://www.vatika.ai/` source contains the link, then mark tracker #7 COMPLETED.
4. Reciprocal link already exists on the studio pages (parent brand → vatika.ai).

---

## Addendum — 2026-12-05 (final execution pass)

PR #5 is now **MERGED** into `fix-nine-legal-nav` (`650d0cc`); PR #4 superseded and left unmerged; `master` untouched. **Not deployed / not live** — see `docs/PARENT_WEBSITE_LINK_RELEASE_REPORT.md` (live folder is dirty with undeployed `/pay` WIP; Vercel CLI not authorised).
