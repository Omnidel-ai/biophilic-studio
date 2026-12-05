# Vercel ↔ GitHub Connection Report

**Date:** 2026-12-05
**Project (existing, not recreated):** `biophilic-studio` · `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7` · team `team_3A4nkkZEPYDdUBmhr4YJ7W2M`
**Repo:** `Omnidel-ai/biophilic-studio` (default branch `main`)
**Status:** OWNER ACTION REQUIRED — **NOT CONNECTED** (verified, not assumed)

## Evidence that Git auto-deploy is NOT live

| Check | Result |
|---|---|
| PR #2 (CI-only change) opened against `main` | GitHub commit statuses: **0**; check-runs: only the GitHub Actions job. **No Vercel preview check/comment.** |
| PR #2 merged to `main` (`9d58e37`) | Vercel deployment list unchanged: newest is still `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` (from `3e34502`). **No production deploy triggered by the merge.** |
| GitHub deployments API for the repo | `0` deployments |
| `dpl_4GW5…` metadata | Carries `githubCommitSha`/`githubRepo` — this is git metadata attached by a **CLI deploy from a local checkout**, not a Git-integration build |
| Vercel project domains | Includes `biophilic-studio-git-main-…` alias (created by an earlier deploy), not proof of an active link |

## Why the agent could not complete the link

- The Vercel MCP (`user-vercel`) exposes `create_git_project` (creates a **new** project — forbidden here), `update_project` (no Git-repository link field in its schema) and read tools. **There is no "connect repository to existing project" operation.**
- Local Vercel CLI (`59.11.2`) is not authenticated (`vercel whoami` → "Not authorized"); `vercel git connect` needs it.
- GitHub side: the token has `push` but not `admin` on the repo and no `admin:org` scope, so the Vercel GitHub App installation on `Omnidel-ai` could not be inspected or granted.
- No new Vercel project was created. Production was not touched.

## Exact owner steps (≈2 minutes)

1. Vercel → team **asitsarkar-5954's projects** → `biophilic-studio` → **Settings → Git → Connect Git Repository** → GitHub → `Omnidel-ai/biophilic-studio`.
   If `Omnidel-ai` is not listed: GitHub → Org settings → Installed GitHub Apps → Vercel → grant access to `biophilic-studio` (org owner needed).
2. Settings → Git: **Production Branch = `main`**; leave "Preview deployments" enabled for all other branches.
3. Settings → Deployment Protection: leave Vercel Authentication **off** for production (currently off) so the public site stays indexable.
4. Verify: open a trivial PR (docs-only) → expect a Vercel bot comment with a preview URL within ~1 min; merge → expect a new **Production** deployment tied to the merge SHA.
5. Optional after linking: add the Vercel preview check to branch protection (see below).

## Branch protection

Attempted `PUT /branches/main/protection` with required check **"SEO, assets, links, secrets"** → **404** (token lacks repo admin). OWNER ACTION: Settings → Branches → add rule for `main`: require PR, require status check `SEO, assets, links, secrets`, block force pushes. The check name exists and passed on PR #2.

## Rollback reference

Prior production: `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF`. Current: `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S`.

---

## Addendum — 2026-12-05 PM (end-game re-verification)

| Check | Result |
|---|---|
| Still not Git-linked? | **Yes.** `get_git_deployment_context`: team `asitsarkar-5954's projects` (plan **hobby**) has one Git-linked project (`krishan-bir-chaudhary`); `biophilic-studio` has no `link`. No Vercel check on PRs #2/#3, no deploy on their merges |
| Vercel GitHub App can see the repo? | `git_namespaces` → `Omnidel-ai` installed, `isAccessRestricted:false` → the dashboard link should work |
| Hobby-plan caveat | Hobby cannot deploy **private** org repos (parent repo shows exactly that error). `Omnidel-ai/biophilic-studio` is **public**, so linking should be allowed; if Vercel refuses, move the project to a Pro team (e.g. `ram-badrinathans-projects`, plan pro, already hosts the Omnidel-ai repos) |
| CLI | `vercel whoami` = `asitsa-dotcom`, team `asitsa-dotcoms-projects`; `vercel project inspect biophilic-studio` → `project_not_found`. The project belongs to account `asitsarkar-5954` → `vercel git connect` cannot be run from this machine without logging in as that account (interactive browser login — not done) |
| MCP | Still no "connect repo" operation (`update_project` has no link field; `create_git_project` would create a *new* project — forbidden) |

### Production deploy method used instead (no link required)

`create_deployment` with `gitSource {type:"github", org:"Omnidel-ai", repo:"biophilic-studio", ref:"main", sha:<merge sha>}` on the **existing** project — builds exactly the merged commit and attaches git metadata (see the final report for the resulting `dpl_…`). Rollback = `request_rollback` / promote `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` (or the earlier `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF`).

---

## Addendum — 2026-12-05 (final execution pass): re-verified, still NOT connected

| Check | Result |
|---|---|
| PR #6 (`fix/remove-unverified-studio-hours`) | Checks: only GitHub Actions `SEO, assets, links, secrets`. **No Vercel preview check or comment.** |
| Merge of PR #6 → `main@59e2cbf` | Deployment list unchanged after the merge (newest still `dpl_4h3ZFZ…`); **no auto-deploy** |
| `get_git_deployment_context` | `biophilic-studio` still has no `link`; team `asitsarkar-5954` (hobby) lists only `krishan-bir-chaudhary` as Git-linked |
| `vercel whoami` | "Not authorized" (CLI not logged in; project owner is `asitsarkar-5954`) |
| Method for this release | `create_deployment` (existing project, `gitSource` = merge SHA) → **`dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk`**, READY, `aliasError: null`. **Manual deploy ≠ Git auto-deploy.** |

Preview + production auto-deploy tests therefore **could not be run**. The owner steps above are unchanged and still ≈2 minutes. No new project was created.


---

## Addendum — 2026-12-05 (master execution pass): Git link CONNECTED via CLI; auto-deploy proof below

| Check | Result |
|---|---|
| Production now | `dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk` READY, target production, git meta `main@59e2cbf` (PR #6). **Correction to the brief:** `ada7ee5` (PR #7) was docs-only and was deliberately not deployed, so prod is `59e2cbf`, not `ada7ee5`. Live: `/`, `/podcast-studio-new-town`, `/sitemap.xml`, `/robots.txt` all 200 from `bom1` |
| Project / team | `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7` · `team_3A4nkkZEPYDdUBmhr4YJ7W2M` (`asitsarkar-5954's projects`, **hobby**) · domains `biophilic-studio.vercel.app`, `…-asitsarkar-5954s-projects.vercel.app`, `…-git-main-…vercel.app` |
| Git link (before) | **None.** `get_git_deployment_context` lists `krishan-bir-chaudhary` as that team's only Git-linked project. No Vercel check on PR #6/#7, no auto-deploy on their merges |
| Dashboard | `https://vercel.com/asitsarkar-5954s-projects/biophilic-studio/settings/git` → in the agent's browser this redirects to `vercel.com/login` (official Vercel login screen: email / Google / GitHub / SAML / Passkey). **Owner must sign in here** — the agent holds no credentials |
| CLI | `vercel whoami` → *Not authorized*. `vercel login` device flow was started: **https://vercel.com/oauth/device?user_code=RNJC-TQKT** (owner approves as `asitsarkar-5954`; code expires in ~15 min, re-run `vercel login` if lapsed). Once authorised, from the repo (`.vercel/project.json` already points at the existing project): `vercel git connect https://github.com/Omnidel-ai/biophilic-studio` |
| GitHub side | `asitsarkar-crypto` is an org **member**, not owner (`orgs/Omnidel-ai/memberships` → `role: member`); `repos/.../hooks` → 404 (needs `admin:repo_hook`). `git_namespaces` earlier showed the Vercel GitHub App installed on `Omnidel-ai` with `isAccessRestricted:false`, so no new app install should be needed; if Vercel asks for GitHub approval the **org owner** approves on GitHub's official screen |
| Hobby caveat | Public repo → Hobby linking is allowed. If Vercel refuses, the fallback is moving to a Pro team — **not** attempted (it would be a team switch, forbidden by the brief) |

Proof steps to run **after** linking (cannot be run before): (1) open a docs-only PR → expect a Vercel bot comment + `Preview` status within ~1 min; (2) merge it → expect a Production deployment whose `githubCommitSha` = the merge SHA and which was created by the GitHub integration rather than a CLI/MCP call. Record both `dpl_…` IDs here. Until then **auto-deploy is NOT proven** and manual `create_deployment` (gitSource) remains the release method.

### UPDATE — link made (same day)

Owner approved the official `vercel.com/oauth/device` login as `asitsarkar-5954`. Then `vercel git connect https://github.com/Omnidel-ai/biophilic-studio --scope asitsarkar-5954s-projects --yes` (existing project `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`) → output "Connecting GitHub repository … **Connected**". No new project, no domain/team change. The preview + production auto-deploy proof is recorded in the final report (PR for this docs pass → preview; merge → production).



### Vercel Git proof — PRODUCTION (2026-12-05 ~15:08 IST) ✅ A COMPLETE

| Proof | Evidence |
|---|---|
| Preview from a PR | PR #8 head `484a9a4` → **`dpl_7Tunm34d9a2o6WPcCqzsn1u6TYws`**, `target:null` (preview), READY, `githubCommitRef: docs/master-execution-pass-2`; later push `f6e68d3` → `dpl_DtwCskKFVznDZVoTXZdTLxYwasQ6` (preview). PR checks: `Vercel`=pass, `Vercel Preview Comments`=pass, bot comment present |
| Production from a `main` merge | Merge of PR #8 → `main@132920d5f0e57d505ebca8b90e1c1161745ae5eb` → **`dpl_278TZvrQXFBkec85cbMHSKfUmkZv`**, **`source: "git"`**, `target: production`, READY in ~3 s of build, `aliasError:null`, aliases `biophilic-studio.vercel.app` + `…-asitsarkar-5954s-projects.vercel.app` + `…-git-main-…vercel.app`. Not a CLI/MCP deploy — the first deployment on this project with `source:git` |
| Settings | production branch `main`, previews on (default for a Git-linked project; a non-`main` branch produced a preview, `main` produced production) |
| Live after | `biophilic-studio.vercel.app` `/`, `/podcast-studio-new-town`, `/sitemap.xml` → 200 |
| Rollback | promote `dpl_Dtb27PrLSj2t7VSdQRMXDvje6MSk` (prior prod, `59e2cbf`) |

Note: `f6e68d3` (reconciliation docs) was pushed to the PR branch seconds **after** PR #8 had already been merged, so it was not in `main`; it is carried by this follow-up PR (#9). Production deploys from `main` are now automatic — each merged PR creates one.
