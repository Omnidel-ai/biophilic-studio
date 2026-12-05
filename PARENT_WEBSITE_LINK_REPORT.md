# Parent Website (vatika.ai) Link Report

**Date:** 2026-12-05
**Status:** PARTIAL — PR opened on the parent repo, **not merged** (production vatika.ai belongs to the parent web owner)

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
