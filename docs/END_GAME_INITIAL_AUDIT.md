# End-Game Initial Audit — Biophilic Studio

**Date:** 2026-12-05 (afternoon IST) · **Auditor:** execution agent · **Method:** live API/HTTP evidence only (gh, Vercel MCP, curl, browser). Claims in earlier handover docs were reconciled against live state; differences are called out.

## 1. GitHub (`Omnidel-ai/biophilic-studio`)

| Check | Evidence | Result |
|---|---|---|
| Default branch / visibility | `gh repo view` | `main`, PUBLIC |
| Token permission | `gh api repos/...` → `permissions.admin=false, push=true`; org role `member` | **Write only — cannot set branch protection / rulesets / webhooks** |
| PRs | `gh pr list --state all` | #1, #2, #3 all MERGED (matches handover) |
| Local vs remote | `git status -sb` → `main...origin/main` clean at `735b9fe` | In sync |
| Branch protection | `GET /branches/main` → `protected:false`; `GET /rulesets` → `[]`; `PUT /protection` → **404** | None; cannot be set with this token |
| CI | `gh run list`: 4 runs, all `success`; check-run name **`SEO, assets, links, secrets`** (workflow `CI`, on PR + push to `main`) | Live and green |
| Repo webhooks / Vercel app install | `gh api .../hooks` → needs `admin:repo_hook` scope | Not inspectable |

## 2. Vercel (`biophilic-studio`, `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`, team `team_3A4nkkZEPYDdUBmhr4YJ7W2M`)

| Check | Evidence | Result |
|---|---|---|
| Team access | MCP works (no 403) | OK |
| Team plan | `get_git_deployment_context` → team **asitsarkar-5954's projects, plan `hobby`** | Hobby team; the **only** Git-linked project on this team is `krishan-bir-chaudhary`. `biophilic-studio` has **no `link`** |
| Latest production | `dpl_4GW5166VM1YUM8dziZPXB1Bvu77S` READY, target production, git meta sha `3e34502` (PR #1 merge) | Matches handover |
| Rollback | `dpl_2ARkFvd25JQTbGUMn6zMgPzejzeF` READY, `isRollbackCandidate:true` | Valid |
| Is the old deployment stale? | `git diff 3e34502 main -- . ':!*.md'` → only `.github/workflows/ci.yml`, `scripts/check-links.mjs`, `scripts/secret-scan.mjs` | **Live site content == `main` content** (CI/scripts are not served). No deploy was owed before this pass |
| Aliases | project domains: `biophilic-studio.vercel.app`, `biophilic-studio-asitsarkar-5954s-projects.vercel.app`, `biophilic-studio-git-main-…vercel.app` | OK |
| Protection | `ssoProtection`, `passwordProtection` disabled | Public/indexable |
| CLI | `vercel whoami` → **`asitsa-dotcom`** (team `asitsa-dotcoms-projects`), a **different account** from the project owner (`asitsarkar-5954`). `vercel project inspect biophilic-studio` → `project_not_found` | CLI cannot see or link this project |
| Vercel GitHub App reach | `git_namespaces` → `Omnidel-ai` installed, `isAccessRestricted:false` | Linking is possible from the owner's dashboard |

## 3. Live production smoke (HTTP, 2026-12-05)

`/` 200 · `/podcast-studio-new-town` 200 · `/guides/prepare-first-podcast-recording` 200 · `/sitemap.xml` 200 `application/xml` · `/robots.txt` 200 · `/nonexistent` 404 · `/index.html` 308 → `/` · `/x.html` 308 → clean URL · HSTS, nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy present.

## 4. Repo health

`validate-seo` 25/25 (now 29), `review-assets` clean, `check-links` 92/92, `secret-scan` clean (96 files). No site-content drift between repo and prod.

## 5. Parent repo (`Omnidel-ai/karmyog-vatika`) — **material new finding**

Handover assumed PR #4 (base `master`, `src/components/Contact.tsx`) would put the link on vatika.ai once merged. Live evidence says otherwise:

- `www.vatika.ai` → `/privacy-policy` **200**, `/contact` **404**. `master` has `/contact` and no `/privacy-policy`; the `fix-nine-legal-nav` branch (PR #3, unmerged) has the root-`app/` layout with `/privacy-policy`.
- `karmyog-vatika-nine` (owns `vatika.ai` + `www.vatika.ai`, team `ram-badrinathans-projects`): last Git-built production deploy = `master@738896a` on 2026-08-06; **every production deploy since 2026-08-08 is a CLI upload (empty git meta)** from the other lineage. PR deployments for #3/#4 are `BLOCKED`.
- Consequence: merging #4 would **not** change vatika.ai, and a production promotion of `master` would **replace** the live site with the older layout. **#4 was therefore not merged.**

## 6. External consoles

| System | Evidence | State |
|---|---|---|
| Google Search Console | Headless browser → `search.google.com/search-console` → public "Start now" page (not signed in) | No access |
| GA4 / Google Ads / GBP | No Google credentials in agent environment | No access |
| BookMyPodcastStudio | `/list-your-studio` fetched: free, no commission; `/register` is a JS shell requiring account + e-mail verification | Needs studio mailbox |

## 7. Reconciliation vs prior handover

| Prior claim | Reality today |
|---|---|
| "Vercel↔GitHub not linked; CLI unauthenticated" | Confirmed not linked. CLI **is** authenticated now — but as a different Vercel account than the project owner; still cannot link |
| "Merge karmyog-vatika PR #4" | **Unsafe / ineffective** — see §5 |
| BMPS "2 studios in New Town" | `studios?city=kolkata&area=new-town` today lists **3** (Koral Records, Newtown Podcast Studio, JMR Music Studio) |
| "No analytics snippet" | Still true on prod; code-side GA4 loader + `generate_lead` now ready in this pass (inert until an ID is supplied) |
| Meta descriptions | Live: home 174 chars, landing 199 chars (above ~155–160 display limit); home & landing share an identical title target → fixed in this pass |
