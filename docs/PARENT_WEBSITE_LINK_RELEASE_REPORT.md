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

---

## Addendum — 2026-12-05 (master execution pass): integrated, built and DEPLOYED (see "Deployed" below)

**Status: 🟢 LIVE. `/pay` preserved and proven identical. Production `www.vatika.ai` = `dpl_HtuXcswSGbBJBVa9jgRAedxQNFng` (deployed 2026-12-05 ~15:06 IST). Rollback = `dpl_BXYempFXxMQkpxwnKKbGywwPsVTt`.**

### What was done on `C:\Users\asits\projects\karmyog-vatika-nine-live`

| Step | Result |
|---|---|
| Backup of ALL dirty work | `C:\Users\asits\projects\_backups\karmyog-vatika-nine-live-20261205-145759\` — `dirty-tracked.patch` (11.7 KB) + copies of `Nav.tsx`, `FooterSection.tsx`, `EngageBand.tsx`, `lib/site.ts`, `PaymentGateway.tsx`, `app/pay/page.tsx`, `qr-code-square.png`, `upi-qr.png`. Also `git stash@{0}` "pay-wip-backup-20261205" (kept, not dropped) |
| Integrate | `git stash push -u` → `git merge --ff-only origin/fix-nine-legal-nav` (`ddc3f59 → 650d0cc`, PR #5: `ContactSection.tsx` +11, `lib/site.ts` +5) → `git stash pop` |
| Conflict | `lib/site.ts` only. Resolved by keeping **both**: the dirty address wording/`mapsQuery` (`Downtown Mall ( Block-C ) 1ST Floor F-127`) **and** PR #5's `studio` link; the `PAYMENT.upiLink` + `upi-qr.png` edits are untouched |
| Working tree after | `M` Nav, FooterSection, EngageBand, lib/site.ts · `??` `app/pay/`, `PaymentGateway.tsx`, both QR PNGs — i.e. the original dirty set, now sitting on top of `650d0cc`. **Nothing committed, nothing pushed, `master` untouched** |
| `tsc --noEmit` | exit 0 |
| `next build` (Next 14.2.35) | exit 0 — routes `/`, `/pay`, `/privacy-policy`, `/terms-of-use` (+ `_not-found`), all static. There is **no `/contact` route**; "contact" is the `#contact` section on `/` |

### Proof that nothing but the Biophilic link changes (visible-text diff, live vs fresh local build)

| Page | Visible-text lines live / local | Difference |
|---|---|---|
| `/` | 367 / 369 | **only** `Also at this address: our podcast & video recording room.` and `Book the Biophilic Studio podcast room` |
| `/pay` | 29 / 29 | **none** — local `/pay` is byte-for-byte the same content as production |
| `/privacy-policy` | 74 / 74 | none |
| `/terms-of-use` | 63 / 63 | none |

So the dirty folder == live + PR #5. No undeployed WIP is hiding in it (the earlier worry about `app/pay` edited after the last deploy is closed: the rendered `/pay` matches prod).

### Deploy — (historical: was blocked on one owner approval; see "Deployed" below)

`vercel whoami` → *Not authorized*. `vercel login` was started and is waiting on the official device screen:

**https://vercel.com/oauth/device?user_code=RNJC-TQKT** (official `vercel.com` page; code expires in ~15 min — re-run `vercel login` if it lapsed).

Log in as **`asitsarkar-5954`** — that account created every production deployment of both `biophilic-studio` and `karmyog-vatika-nine` (checked via `list_deployments` → `creator.username`) and is a member of team `ram-badrinathans-projects`. Then:

```powershell
cd C:\Users\asits\projects\karmyog-vatika-nine-live
# .vercel/project.json already = prj_8mlQLMrzdKamtYSSYyHyz3q4Gjkk / team_nphGT5VX7AtzWPZUWhwtPutx
vercel deploy --prod
```

(The agent did **not** use the MCP `create_deployment` for this: it can only build from Git, which would drop the untracked `/pay`, and it is not the established CLI-upload flow.)

### Post-deploy verification commands (executed — results under "Deployed")

```powershell
$h=(Invoke-WebRequest https://www.vatika.ai/ -UseBasicParsing).Content
$h -match 'biophilic-studio/podcast-studio-new-town'          # expect True
foreach($p in '/','/privacy-policy','/terms-of-use','/pay'){ "$p " + (Invoke-WebRequest "https://www.vatika.ai$p" -UseBasicParsing).StatusCode }
# open https://www.vatika.ai/#contact -> click "Book the Biophilic Studio podcast room" -> must land on https://biophilic-studio.vercel.app/podcast-studio-new-town (200)
```

Rollback (instant): promote `dpl_BXYempFXxMQkpxwnKKbGywwPsVTt`. Backlink stays **"not live"** until the click-test passes.

### Deployed (after owner approved the device login as `asitsarkar-5954`)

`vercel whoami` → `asitsarkar-5954`; `vercel deploy --prod --scope ram-badrinathans-projects --yes` from `karmyog-vatika-nine-live` (existing project `prj_8mlQLMrzdKamtYSSYyHyz3q4Gjkk`, no new project, `master` not touched) → **`dpl_HtuXcswSGbBJBVa9jgRAedxQNFng`**, target production, ● Ready, aliases `vatika.ai` + `www.vatika.ai`.

Post-deploy checks (live): `/` 200 · `/privacy-policy` 200 · `/terms-of-use` 200 · `/pay` 200 · home HTML contains `biophilic-studio.vercel.app/podcast-studio-new-town` (True) · target URL 200. There is no `/contact` route — contact is the `#contact` section on `/`. 

Caveat: the working copy is still **uncommitted** (the `/pay` + address/UPI work and the merged PR #5 sit as local changes on `fix-nine-legal-nav`). Production now matches the folder, but git does not contain `/pay`; **commit it on its own branch** (backup: `_backups\karmyog-vatika-nine-live-20261205-145759`, `git stash@{0}`) before anyone deploys from Git, or `/pay` will vanish again.


### Reconciliation + real click-test (added 2026-12-05 ~15:10 IST)

- **Two identical production deploys exist** (both from the same working copy, 14 s apart, both CLI, both READY): `dpl_553Qpb34G4vmmmNwaSAB2Hf7onVm` (created from the first, interrupted shell session) and **`dpl_HtuXcswSGbBJBVa9jgRAedxQNFng`**. `dpl_HtuXc…` was created last and holds the production aliases (`vatika.ai`, `www.vatika.ai`, `karmyog-vatika-nine-gamma.vercel.app`, `…-ram-badrinathans-projects.vercel.app`; `aliasError:null`). `dpl_553Qp…` is a superseded duplicate of the same source — harmless, not rolled back. The unintended duplicate is noted rather than hidden.
- The git-triggered **preview** `dpl_8Ud4hT6hph358fdH8vh1V1BKrsXw` (`650d0cc`) has **no `/pay`** — it must never be promoted to production.
- **Real browser click-test PASSED:** opened `https://www.vatika.ai/#contact` → clicked "Book the Biophilic Studio podcast room" (a.font-semibold in the head-office card) → browser navigated to **`https://biophilic-studio.vercel.app/podcast-studio-new-town`**. Backlink **LIVE**.
