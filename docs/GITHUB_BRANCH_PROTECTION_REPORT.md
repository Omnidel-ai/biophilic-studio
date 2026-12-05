# GitHub Branch Protection Report

**Date:** 2026-12-05 · **Status:** OWNER ACTION REQUIRED (verified blocked by permissions; check name verified from real runs)

## Verified CI check name

From `gh api repos/Omnidel-ai/biophilic-studio/commits/main/check-runs` and 4 real workflow runs (PR #2, PR #3 and their merges):

| Field | Value |
|---|---|
| Workflow | `CI` (`.github/workflows/ci.yml`) — triggers: `pull_request` → `main`, `push` → `main` |
| **Required-check context to use** | **`SEO, assets, links, secrets`** (the job `name:`; the job id is `validate`, which is *not* the context) |
| Runtime | 8–12 s, 4/4 runs `success` |
| Commit statuses | none (no Vercel status — project is not Git-linked) |

## Attempt log

| Attempt | Call | Result |
|---|---|---|
| Read protection | `GET /repos/Omnidel-ai/biophilic-studio/branches/main` | `protected:false` |
| Read rulesets | `GET /repos/.../rulesets` | `[]` |
| Create protection | `PUT /repos/.../branches/main/protection` body: required check `SEO, assets, links, secrets`, no force pushes/deletions | **404 Not Found** (GitHub returns 404 for non-admins) |
| Permission check | `GET /repos/...` → `permissions` | `admin:false, maintain:false, push:true`; org membership role `member` |

No workaround was attempted (no PAT hunting, no other account). The repo is public, so rulesets are available on the free plan once an admin applies them.

## Owner steps (≈3 min, repo admin / org owner)

**Repo → Settings → Rules → Rulesets → New branch ruleset** (preferred) — or Settings → Branches → Add rule:

1. Target: default branch (`main`). Enforcement: Active.
2. ✅ Restrict deletions · ✅ Block force pushes.
3. ✅ Require a pull request before merging (approvals: 0 is fine for a solo team; set 1 if two people).
4. ✅ Require status checks to pass → add **`SEO, assets, links, secrets`** (appears after it has run once — it has). Leave "Require branches to be up to date" **off** (static site, avoids merge churn).
5. After the Vercel link exists, optionally add the Vercel preview check too.

CLI equivalent for an admin:

```bash
gh api -X PUT repos/Omnidel-ai/biophilic-studio/branches/main/protection \
  -H "Accept: application/vnd.github+json" --input - <<'JSON'
{"required_status_checks":{"strict":false,"contexts":["SEO, assets, links, secrets"]},
 "enforce_admins":false,"required_pull_request_reviews":null,"restrictions":null,
 "allow_force_pushes":false,"allow_deletions":false}
JSON
```

## Safe test after the rule is on

1. Branch from `main`, break a link in `sitemap.xml` (e.g. add `<loc>https://biophilic-studio.vercel.app/nope</loc>`), open PR → check **must fail** and **Merge must be blocked**.
2. Revert → check green → merge enabled. Do **not** test on `main` directly.

## Evidence the gate is useful today

All four validators (`validate-seo` 29 checks, `review-assets`, `check-links` 92, `secret-scan`) run in CI; this pass's PR is itself the live proof that the check runs on every PR (see the PR's Checks tab).

---

## Addendum — 2026-12-05 (final execution pass)

- CI check name re-verified from real runs on PR #6 and the `main` push: **`SEO, assets, links, secrets`** (runs `47502754985` PR, `47502808394` main — both success).
- Permissions re-checked: `gh api repos/Omnidel-ai/biophilic-studio` → `admin:false`, `push:true`. `GET branches/main/protection` → 404; `GET rulesets` → `[]` (no rule exists). Cannot configure → **OWNER ACTION (repo admin)**.
- No harmless test PR was opened for protection: with no rule in place it would prove nothing. PR #6 was itself a real change that went PR → CI green → merge.
- Until a rule exists, the discipline is procedural (feature branch + PR + green CI before merge), as followed for #1–#6.


---

## Addendum — 2026-12-05 (master execution pass): still owner-only; ready-to-apply ruleset

Re-read: `gh api repos/Omnidel-ai/biophilic-studio` → `permissions {admin:false, maintain:false, push:true}`; `GET branches/main/protection` → 404 (unprotected); `GET rulesets` → `[]`; org role `member`. **No admin session exists, so nothing was applied, and nothing was "tested" against a rule that does not exist.** Check context re-verified from the latest run on `main`: `SEO, assets, links, secrets` (run `47503633758`, success).

Settings that satisfy the brief (PR required, exact check, no ordinary bypass, owner not locked out):

| Setting | Value | Why |
|---|---|---|
| Required check | `SEO, assets, links, secrets` (job `name:`, not the id `validate`) | Exact context from successful runs |
| Pull request required | yes, **0 approvals** | A solo owner can still open + merge their own PR; raise to 1 once a second reviewer exists |
| Bypass | **none** (empty bypass list) | No ordinary bypass. The owner is never locked out: PR → CI → merge always works, and the ruleset can be switched to *Disabled* in Settings in an emergency |
| Force push / deletion | blocked | |
| Up-to-date branch | off | static site, avoids merge churn |

Ready file: `docs/ops/main-ruleset.json`. Apply as an org owner / repo admin (`gh auth login` as that user):

```powershell
gh api -X POST repos/Omnidel-ai/biophilic-studio/rulesets --input docs/ops/main-ruleset.json
gh api repos/Omnidel-ai/biophilic-studio/rulesets            # read back
gh api repos/Omnidel-ai/biophilic-studio/branches/main --jq .protected
```

Then test: branch → deliberately broken sitemap `<loc>` → PR check red → Merge blocked → revert → green → merge. Also `git push origin main` directly must be rejected. Until the rule exists the discipline is procedural (PRs #1–#7 all went branch → green CI → merge).


### Retry after owner "done" (2026-12-05 ~15:10 IST)

`gh api -X POST repos/Omnidel-ai/biophilic-studio/rulesets --input docs/ops/main-ruleset.json` → **404 Not Found**. `gh auth status`: `asitsarkar-crypto`, scopes `repo, read:org, gist, delete_repo`; `permissions.admin:false`; org role `member`. The browser is signed out of GitHub (`/settings/rules/new` → public 404 with "Sign in"). The owner's "done" covered Vercel; **GitHub admin was not granted**, so no rule exists and no protection test could honestly be run. Next: an org owner/repo admin runs the 3 commands above, or signs `gh` in as admin so the agent can apply + test.
