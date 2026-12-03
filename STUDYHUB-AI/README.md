# StudyHub AI Development Team Handbook

**Version:** 1.0  
**Last reconciled:** 2026-12-03  
**Repository:** `jalal2431/StudyHub` (private)  
**Default branch:** `main`  
**Foundation branch:** `ai-team/phase-0-foundation`  
**Purpose:** Persistent operating rules and project context for ChatGPT, Cursor, Claude and future QA helpers.

> This file is the starting point for every AI-assisted StudyHub session. Read it before proposing or changing code. The live repository and owner-approved handover documents take precedence over stale chat summaries.

## 1. Project constitution — non-negotiable rules

1. Preserve the existing StudyHub homepage and all working subject areas. Do not redesign or edit the root `index.html` unless the owner explicitly requests it.
2. Preserve existing Maths, Physics P1/P2, Computer Science, shared authentication, account progress and resources. A task must state its allowed file scope before implementation.
3. The Physics Paper 3 practical library is capped at **15 labs**. Do not add more labs unless the owner changes this requirement.
4. Do not modify Supabase schema, migrations, RLS, auth, existing tables or production data without a separate written plan and explicit owner approval.
5. Do not expose, copy into logs, or ask the owner to paste secrets. Never put Supabase service-role keys, Vercel tokens or other private credentials in source code. The browser-side Supabase publishable key is not a service-role secret, but configuration must still be treated carefully.
6. Do not deploy to production, promote deployments, change domains, change Vercel project settings, or alter billing without explicit owner approval.
7. Do not merge an AI-created PR automatically during the foundation stage. Use a branch and PR; the owner reviews and approves merges.
8. Do not delete branches, commits, files, database records or deployments as a cleanup shortcut. Preserve recovery paths.
9. Do not overwrite another agent's work. One task = one named branch; inspect the current diff before editing.
10. Report what was actually tested. Never label static checks as browser QA or claim a deployment was verified when it was not.

## 2. Zero-cost policy

The owner's hard budget is **Rs 0**: no paid subscriptions, API usage, metered AI calls, surprise charges or automatic upgrades.

- Do not create or use OpenAI, Anthropic, Cursor or other paid API keys for this workflow.
- ChatGPT Free and Claude Free are manual interactive assistants with usage limits; they are not unlimited background APIs.
- Cursor's free allowance is limited. Use it when available; do not enable paid Agent, Cloud Agent, background automation or upgrade prompts.
- Do not assume a chat subscription includes API usage.
- Prefer local Windows tests and free interactive chat sessions.
- GitHub Free includes monthly Actions compute for private repositories, but current billing is compute-value based rather than a guaranteed fixed minute allowance. Usage beyond the included amount can be billed. Before enabling Actions, the owner must verify the billing account's spending controls and set usage to stop at the zero-spend boundary (or ensure no payment method can be charged). Prefer short `ubuntu-latest` jobs; do not use paid larger runners.
- Vercel project plan/allowances must be verified before relying on automated previews. Git-connected branches can trigger preview builds. Do not add CI deployment tokens or an automatic production deployment workflow.
- No local model is assumed installed. Consider a small quantized local model only after checking GPU/CPU details and disk space; 16 GB RAM alone does not guarantee useful speed or quality.

If a feature cannot be delivered reliably at Rs 0, explain the limitation and ask before proceeding.

## 3. Team roles and hand-offs

| Role | Responsibility | Execution model |
|---|---|---|
| Lead coordinator — ChatGPT | Understand owner request, read this handbook, split work, set file boundaries, review results and report decisions | Interactive; owner starts each work session |
| Implementer — Cursor | Make scoped code changes, run local checks, create a branch/commit or PR | Manual, subject to free-tier limits |
| Independent reviewer — Claude | Review requirements, diffs, edge cases and scientific/technical correctness | Manual review; no API automation |
| QA — local scripts / GitHub Actions | Repeatable syntax, model, link, regression and browser checks | Deterministic automation; Actions only after cost safeguards |
| Owner | Approves scope changes, secrets, database work, merges and production releases | Final authority |

**Important limitation:** this is a coordinated, semi-autonomous team, not an unlimited set of agents that can wake up and call one another in the background. ChatGPT/Claude free chat sessions cannot be dispatched as unlimited API workers. The coordinator prepares precise task packets; the owner or available free coding tool runs them; test automation continues independently.

## 4. Standard workflow

1. Read this handbook and the relevant source documentation.
2. Read current GitHub state; never trust an old chat summary over the repository.
3. Create a task packet with objective, allowed paths, forbidden paths, acceptance criteria and test plan.
4. Create a dedicated branch from the current `main` (or the explicitly named base branch).
5. Implement only the approved scope. Keep unrelated changes out of the branch.
6. Run the narrowest relevant tests, then regression checks.
7. Ask a second assistant to review the diff where free usage allows.
8. Open a PR with summary, file scope, tests performed, known gaps and rollback note.
9. Owner reviews and explicitly approves merge. Production deployment is a separate approval.
10. Update this handbook's current-state section and task/QA notes after verified work.

No agent may silently change the base branch, expand scope, change the database, or promote a deployment.

## 5. Current project baseline — 2026-12-03

### GitHub

- Repository: `jalal2431/StudyHub`; private; owner account has admin/push access.
- Default branch: `main`.
- Main commit observed during this audit: `0dcac213e689f4c4e4ed9c0e0cacfe27c8ecd13c` — Maths Chapter 3 Coordinate Geometry.
- No open PRs were returned by the repository's open-PR query during this audit.
- Existing branches include `physics/p4-open-laboratory`, `physics/p3-phase-3-force-equilibrium`, and earlier feature branches. Do not delete or rewrite them.
- `physics/p4-open-laboratory` has recent Vercel preview deployments. Its presence is not permission to merge it or treat it as production.
- A workflow-run lookup for the latest main commit returned no GitHub Actions runs. Initial code search did not locate a `.github/workflows` file; verify the complete tree locally before adding CI.
- No root `package.json` or root `README.md` was found at the paths checked. StudyHub is primarily a static HTML/CSS/JavaScript site; do not introduce a framework or package manager without a task-specific reason.
- Existing Maths tests are present under `source/maths/tests/`, including `cg_test.js`, `fn_test.js`, `ui_test.js`, `portal_test.js` and `cloud_test.js`. Inventory all test files and their exact run commands locally before designing CI.

### Physics practical work

- `physics/practical/README.md`, `ARCHITECTURE.md`, `ROADMAP.md` and `PHASE3_QA.md` are key source documents.
- The main branch contains the 15-lab Phase 3 implementation. The Phase 3 QA record says model/static checks were performed, while full real-browser interaction, mobile layout, persistence-after-refresh, CSV/JSON end-to-end downloads, accessibility and release verification remain outstanding.
- Do not add a sixteenth lab. Do not treat the existence of a Phase 4 branch or preview as proof that Phase 4 is approved, complete or released.

### Vercel

- Vercel project `studyhub` is connected to this repository.
- The latest production-target deployment observed was **READY**, built from the latest `main` commit listed above.
- The project also has recent preview deployments from `physics/p4-open-laboratory`; these are previews, not the production deployment.
- The project reports SSO protection enabled for deployments except custom domains. Preview browser testing may therefore require the owner's authenticated access. Do not attempt to bypass protection.
- Custom domains reported by the project include `studyhub001.vercel.app`. Do not change domains or Vercel settings as part of AI-team setup.
- The account's exact Vercel plan and remaining usage were not established in this audit. Keep deployments manual and minimal until verified.

### Supabase and secrets

- The repository's browser configuration references a Supabase project and a publishable browser key. This audit did not inspect or modify the live database schema, RLS policies, authentication settings or production records.
- Treat all Supabase changes as out of scope for the AI-team foundation. A future database task requires a separate review and explicit approval.

## 6. Foundation roadmap

| Step | Deliverable | Status |
|---|---|---|
| 0A | Identify repository, main branch, active branches, PRs, test evidence and deployment state | Complete |
| 0B | Establish non-negotiable scope and zero-cost policy | Complete in this handbook |
| 0C | Create persistent task, review and QA conventions | Complete in this handbook |
| 0D | Verify branch protection, GitHub billing controls, Vercel plan/usage and full local test inventory | Pending owner/local verification |
| 1 | Verify Windows tools: Git, Node.js LTS, npm, browser and available editor | Next |
| 2 | Install/configure Cursor using only its free tier; establish Claude manual-review workflow | Pending |
| 3 | Run existing StudyHub checks locally and capture a reproducible baseline | Pending |
| 4 | Add a minimal GitHub Actions CI workflow only after billing controls and test commands are verified | Pending |
| 5 | Add task packets, PR review checklist and concise handover reporting | Pending |
| 6 | Evaluate optional local AI on the actual hardware; no cloud API dependency | Optional |

## 7. Task packet template

Every delegated task must specify:

- **Task ID / title**
- **Goal:** one measurable outcome
- **Base branch and starting commit**
- **Allowed paths:** exact files/directories that may change
- **Forbidden paths:** homepage, unrelated subjects, shared auth, Supabase, secrets, deployment config unless explicitly approved
- **Acceptance criteria:** observable pass/fail statements
- **Tests:** exact commands and expected results
- **Risks / rollback:** how to revert without losing unrelated work
- **Handover:** changed files, commit/PR, tests actually run, remaining gaps

If the task cannot be safely scoped, stop and ask the owner one focused question.

## 8. QA report format

For every test run, record:

- Date and environment (Windows/local, GitHub Actions, preview or production)
- Commit SHA and branch
- Exact command or manual test scenario
- Pass/fail/skipped result
- Relevant logs or screenshots, with secrets removed
- Browser/device and viewport for visual tests
- Known limitations

Use these labels precisely: **static check**, **unit/model test**, **integration test**, **browser interaction test**, **mobile/responsive test**, **accessibility review**, **deployment verification**. Passing one category does not imply the others passed.

## 9. Session start checklist

At the beginning of every AI-assisted session:

1. Read this file.
2. Confirm current branch and commit.
3. Check open PRs and uncommitted changes.
4. Read the task's relevant source docs.
5. State the proposed scope and forbidden areas.
6. Do not begin implementation until the task is clear.

At session end, update verified status only. Never turn assumptions into completed checkboxes.
