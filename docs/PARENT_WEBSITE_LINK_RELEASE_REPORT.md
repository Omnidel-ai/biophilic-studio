# Parent Website Link — Release Report (karmyog-vatika PR #5)

**Date:** 2026-12-05 · **Status:** 🟡 **MERGED in git, NOT LIVE.** Deploy blocked on owner (CLI auth + a dirty live working copy). Click-test on www.vatika.ai: **not possible — link not live.**

## What was done

| Item | Evidence |
|---|---|
| PR #5 inspected | https://github.com/Omnidel-ai/karmyog-vatika/pull/5 · base `fix-nine-legal-nav` (live lineage) · head `feat/link-biophilic-studio-live-lineage@7f0e34e` · 2 files, +16 lines: `lib/site.ts` (adds `studio` link on the head-office location) and `components/ContactSection.tsx` (renders it only when `studio` exists) · purely additive, no hours, no phone change |
| Safety check | Fresh worktree of the PR head + the live project's `node_modules`: `tsc --noEmit` exit 0 |
| PR #5 merged | merge commit **`650d0cc3cace724fa31aa422f21b5cb8b1b0aafa`** into `fix-nine-legal-nav`. This is a git-only change: Vercel Git deploys on that project are `BLOCKED`, so nothing reached production |
| PR #4 | **Not merged** (wrong lineage: base `master` is behind live). Commented as superseded by #5 |
| `master` | Not promoted, not touched |
| Link target | `https://biophilic-studio.vercel.app/podcast-studio-new-town` |

## Why it is not deployed (verified, not assumed)

1. `www.vatika.ai` and `vatika.ai` belong to Vercel project **`karmyog-vatika-nine`** (`prj_8mlQLMrzdKamtYSSYyHyz3q4Gjkk`, team `ram-badrinathans-projects`). Current production = `dpl_BXYempFXxMQkpxwnKKbGywwPsVTt` — a **CLI upload** (no git metadata), built from the working copy `C:\Users\asits\projects\karmyog-vatika-nine-live`.
2. That working copy is **dirty**: 4 modified files (`Nav.tsx`, `FooterSection.tsx`, `EngageBand.tsx`, `lib/site.ts` — address wording + UPI link) and untracked `app/pay/`, `components/PaymentGateway.tsx`, `public/images/brand/qr-code-square.png`. Live `/pay` returns 200, so the live site contains payment work that exists **only** in that folder; `app/pay` was last edited 2026-08-10, *after* the last deploy (2026-08-09), so the folder may also hold **undeployed** WIP.
   - Deploying from Git (`fix-nine-legal-nav`) would **remove `/pay`** from the live site.
   - Deploying that folder as-is would ship unreviewed WIP.
   - Rebuilding a clean copy of `dpl_BXYem…` by hand through the API is a hand-rolled production release of the parent's primary site — not an "established process", so it was not attempted.
3. `vercel whoami` → *Not authorized* (CLI not logged in); the project owner team needs an interactive login as the right Vercel account.
4. Git preview/prod deploys for the parent repo are `BLOCKED` by the team/GitHub-private-org-on-Hobby policy (`upgradeToPro=github-private-org-to-hobby` on the non-Pro project).

## Owner steps (≈5 min)

In `karmyog-vatika-nine-live`:

```powershell
git stash -u                      # protect the /pay WIP (or commit it on its own branch)
git pull origin fix-nine-legal-nav   # brings in 650d0cc (PR #5)
git stash pop                     # resolve lib/site.ts if prompted: keep BOTH the studio link and the UPI/address edits
npx tsc --noEmit
vercel login                      # official browser login as the account that owns the project
vercel deploy --prod
```

Then verify:

```powershell
(Invoke-WebRequest https://www.vatika.ai/ -UseBasicParsing).Content -match 'biophilic-studio'   # expect True
# open https://www.vatika.ai/#contact → click "Book the Biophilic Studio podcast room" → must land on /podcast-studio-new-town (200)
```

Rollback: promote `dpl_BXYempFXxMQkpxwnKKbGywwPsVTt` in Vercel.

## Status

Backlink on vatika.ai: **not live** (home page `biophilic-studio` count = 0 as of 2026-12-05). Do not report as live until the click-test above passes.
