> # ARCHIVED — OLD AI TEAM PLAN — NOT CURRENT INSTRUCTIONS
>
> **Status:** Retired on 3 December 2026 by the project owner.
>
> This folder preserves the previous multi-agent orchestration experiment for historical reference only. Do **not** follow its old role assignments, Cursor/AlphaCode setup steps, delegation model, task queues, or startup instructions. They are superseded by the current two-assistant workflow in [STUDYHUB-WORKFLOW/README.md](../STUDYHUB-WORKFLOW/README.md).
>
> The old files are intentionally preserved; they have not been deleted. Nothing in this archive authorizes application changes, merges, deployments, database changes, or other consequential actions. The owner now works directly with **ChatGPT and Claude independently**.
>
> If any old file conflicts with STUDYHUB-WORKFLOW/, the new workflow and the owner's latest explicit instruction take precedence.
>
> ---
>
# StudyHub AI Development Team — Operating Handbook

**Version:** 2.2  
**Last updated:** 3 December 2026  
**Repository:** `jalal2431/StudyHub` (private)  
**Website:** https://studyhub001.vercel.app/  
**Canonical handbook path:** `STUDYHUB-AI/README.md`  
**Current handbook branch:** `ai-team/operating-handbook`  
**Purpose:** The single, maintained source of truth for AI-assisted StudyHub development, team setup, project status, safety boundaries and session handovers.

> **Read this first at the start of every AI session.** This document replaces the earlier foundation handbook version as the current operating reference. Do not create competing handover reports. GitHub history, task branches, commits and PRs provide the historical audit trail. Verify live repository/deployment state before acting; this document is a maintained snapshot, not a substitute for verification.

---

## 1. Current owner priorities

1. **Build and configure the StudyHub AI team first.** This is the active workstream.
2. The other GPT is currently helping the owner refine the new Past Paper Interactive Simulations plan. It has been asked to stop Phase 4 implementation. The owner will provide the final plan when ready.
3. Once that plan is handed over, the AI team—not the previous GPT—will carry out the approved research and implementation workflow.
4. Until then, do not begin the new simulation research, select/claim final past-paper questions, or write simulation code unless the owner explicitly changes this instruction.
5. All other StudyHub feature development is paused while the team is established, except work explicitly approved by the owner.

## 2. Project constitution — non-negotiable rules

1. Preserve the existing StudyHub homepage and all working subject areas. Do not redesign or edit root `index.html` unless the owner explicitly requests it.
2. Preserve Maths, Physics P1/P2, Computer Science, authentication, account progress, resources and existing shared features. Every task must state its exact allowed paths.
3. The existing guided Physics Paper 3 Practical Lab has **15 investigations**. Do not add a sixteenth guided lab unless the owner changes this requirement.
4. Preserve the existing Phase 4 Open Laboratory implementation. It is now present on `main`; do not delete, rewrite, extend, roll back or otherwise alter it without a separately approved task.
5. Do not modify Supabase schema, migrations, RLS, auth, existing tables or production data without a separate written plan and explicit owner approval.
6. Never expose, log, or ask the owner to paste secrets. Never put Supabase service-role keys, Vercel tokens, passwords or private credentials in source code, prompts, screenshots or handover notes.
7. Do not deploy to production, promote/rollback deployments, change domains, alter Vercel project settings or change billing without explicit owner approval.
8. Do not merge an AI-created PR automatically. The owner reviews and explicitly approves merges. Production release is a separate approval.
9. Do not delete branches, commits, files, database records or deployments as a cleanup shortcut. Preserve recovery paths.
10. Do not overwrite another agent's work. One task = one named branch. Check current branch, commit, diff and open PRs before editing.
11. Before every GitHub file write, fetch the latest content and blob SHA. After writing, fetch again and validate. Use sequential writes for the same file.
12. Report what was actually tested. Static checks, model tests, fake-DOM tests and real browser QA are different evidence levels.
13. If repository state conflicts with this handbook or an old chat, live GitHub/Vercel state wins. Stop on ambiguous or destructive situations and ask the owner.
14. The owner is not a programmer. Give clear, step-by-step instructions, explain technical terms briefly, and provide copy-ready commands when local actions are needed.

## 3. Zero-cost policy — Rs 0 hard limit

The owner's budget for the AI team is **Rs 0**. No paid subscriptions, API charges, metered model calls, trials, surprise bills, automatic upgrades or payment-method-dependent usage.

- Use free interactive plans only, subject to their published limits. Never promise unlimited free AI usage.
- Do not create or use OpenAI, Anthropic, Cursor or other paid API keys for this workflow.
- Do not connect paid model providers, enable pay-as-you-go, add prepaid credits, enable on-demand usage or accept upgrade/trial prompts.
- Cursor is installed locally. Use only the free Hobby/free tier and verify the account's current plan in the app before AI usage. Free allowances are limited and may change.
- ChatGPT Free and Claude Free are manual interactive assistants with usage/context limits; they are not unlimited background workers.
- Do not bypass usage limits by creating extra accounts or evading provider controls. When an allowance or context window is exhausted, pause and hand over cleanly.
- Prefer local Windows commands and tests where possible.
- **GitHub Actions are not automatically cost-free for a private repository.** Private-repository runner compute and storage can draw from included account usage, and overages may be billed. Do not enable or run Actions until the owner has checked current billing controls and confirmed usage cannot charge them. Prefer local tests first.
- Vercel deployments consume plan allowances and may be rate-limited. Do not create deployments just for experimentation. Git-connected pushes may automatically create previews; account for this when choosing branches.
- Do not install unnecessary software, dependencies, local models or large toolchains. Explain any disk, bandwidth, billing or compatibility implications first.

If a task cannot be completed safely and reliably within Rs 0, explain the limitation and ask before proceeding.

## 4. AI team structure and responsibilities

| Role | Responsibility | Operating mode |
|---|---|---|
| **Lead coordinator — ChatGPT** | Understand owner intent, maintain project context, create task packets, coordinate work, inspect repository state, review changes, track risks and produce handovers | Interactive; no assumption of background execution |
| **Implementation agent — Cursor** | Work on assigned code tasks in the local repository, make scoped changes, run local checks and prepare commits/PRs | Owner-operated, free-tier limits apply |
| **Independent reviewer — Claude** | Review task requirements, code diffs, physics/scientific reasoning, edge cases and documentation independently | Manual review when free usage is available |
| **QA — local scripts and browser checks** | Run repeatable syntax, unit/model, integration, browser, responsive and regression checks | Deterministic; local first |
| **Optional future helpers** | Perform narrowly scoped research or review only when a genuinely free, authorized workflow exists | Not assumed available |
| **Owner** | Sets priorities and approves scope changes, secrets, database work, merges, deployments and release decisions | Final authority |

### Important reality check

This is a **coordinated, semi-manual AI team**, not an unlimited autonomous swarm. Free ChatGPT/Claude sessions cannot be dispatched as unlimited API workers or guaranteed to continue working in the background. ChatGPT coordinates; Cursor performs assigned implementation; Claude reviews independently when available; local tests provide repeatability; the owner approves consequential actions.

The team must be resilient to usage limits, context-window exhaustion, disconnected sessions and tool availability changes.

### Persistent agent workspaces and task records

The handbook remains the single source of truth. Supporting records live beside it and must never contradict it.

```text
STUDYHUB-AI/
  README.md
  agents/
    chatgpt/
      WORKLOG.md
      CURRENT.md
      MANAGER_GUIDELINES.md
    cursor/
      WORKLOG.md
      CURRENT.md
    claude/
      WORKLOG.md
      CURRENT.md
  tasks/
    README.md
    TASK-001/
      README.md
```

- Each agent has **one continuous WORKLOG.md** across all StudyHub projects. Add dated entries tagged with project and Task ID; do not create a separate log for every project or conversation.
- ChatGPT also maintains `agents/chatgpt/MANAGER_GUIDELINES.md`, a dedicated role guide for session startup, single-command intake, delegation, task-packet quality, owner-facing instructions, evidence review and context recovery. Every future ChatGPT session must read it after the central handbook. The owner approved this guide on 3 December 2026.
- Each agent has **one CURRENT.md** describing only its latest verified position, active assignment, branch/commit, local-vs-remote status, blockers and exact next action. Replace this file as the position changes.
- Each task gets one folder and one README.md containing its assignment, owner approval, scope, base SHA, allowed/forbidden paths, acceptance criteria, test evidence, decisions and handover.
- The central handbook governs roles, safety, project state and operating rules. Agent records and task records are supporting evidence, not competing sources of truth.
- Only the assigned implementation agent edits its assigned code paths. Reviewers record findings in the task record or PR; they do not silently modify the implementation branch.
- Never claim an agent performed work unless its log, task record, GitHub commit/PR or owner-provided evidence supports that claim.
- If an agent cannot write to GitHub directly, prepare a clearly labelled proposed update; do not claim it was saved.
- Before editing, every agent checks the live branch/commit and task record. Distinguish remote commits from uncommitted local work.

### Automation boundaries and context recovery

The owner’s intended interface is **one command to ChatGPT, the lead coordinator**. ChatGPT is the central project manager: it owns intake, planning, task assignment, prompt preparation, coordination, progress tracking, review, evidence checking and handovers. The owner should not need to independently brief Cursor or Claude. See `agents/chatgpt/MANAGER_GUIDELINES.md` for the detailed role procedure. ChatGPT should prepare and track assignments, inspect GitHub, create/update task records, review diffs and prepare exact instructions for the assigned worker.

Current constraints must be stated honestly:
- The GitHub connection lets ChatGPT read and write authorized repository files and manage supported GitHub records. It does **not** provide a guaranteed remote-control channel into the owner's open Cursor desktop session.
- Cursor's current official plan information distinguishes limited Free agent/chat usage from Cloud Agents and Automations, which are listed on Premium and above. Therefore, **do not plan on GitHub `@cursor` dispatch, Cloud Agents or Cursor Automations as a free workflow**. The owner's exact account entitlement still needs to be checked in Cursor. Sources: [Cursor pricing](https://cursor.com/pricing) and [Cursor models and pricing documentation](https://cursor.com/docs/models-and-pricing).
- Cursor remains the local implementation environment. Unless a supported Cursor agent-dispatch integration is explicitly verified, the owner may still need to open Cursor and start/paste the prepared task. A GitHub issue or task file alone does not guarantee Cursor will notice or execute it.
- Claude Free is an independent manual reviewer; ChatGPT cannot silently launch a Claude session or guarantee its availability.
- Do not use paid APIs, paid background agents, extra accounts, or paid automation services. Rs 0 remains mandatory.
- A context window reaching its limit is not an event that ChatGPT can reliably detect or intercept. No system should claim it can automatically open a replacement chat or transfer hidden conversation state.
- Resilience comes from checkpointing verified work to GitHub: update the relevant agent CURRENT.md, append a concise WORKLOG.md entry, update the task record, and refresh this handbook's Current session handover at meaningful milestones and before a planned tool/context switch.
- To resume, the owner can start a new ChatGPT chat and say: **"Resume StudyHub AI team from the canonical GitHub handover."** The new session must fetch the handbook, the active task record and the relevant agent CURRENT.md from GitHub, then verify live repository state before acting. It must not rely on this conversation's memory alone.

Automation may be expanded only after a specific zero-cost, supported integration is verified and approved. Never enable GitHub Actions, paid API access, billing, or third-party automation as a shortcut.

## 5. Conversation-limit and handover protocol

Conversation context limits are an expected operational constraint, not an exceptional failure. A task must never depend on one chat remembering everything.

### Required checkpoint moments

Update the single handbook's **Current session handover** section at the end of each meaningful work session, before switching AI tools, before a context window is likely to fill, and after any major implementation/review milestone.

### Required handover fields

- Date/time and responsible AI/tool.
- Task ID and objective.
- Repository, branch, exact starting and ending commit SHAs.
- Files inspected and files changed.
- Summary of changes, including what was deliberately not changed.
- Commands/tests actually run and exact results.
- Browser/device/viewport and deployment URL/commit if browser QA occurred.
- Known defects, incomplete checks and risks.
- Uncommitted local work, if any; never imply it is safely in GitHub.
- Current blocker and decisions required from the owner.
- Exact next action, allowed paths and forbidden paths.

### New-session recovery procedure

1. Read this handbook.
2. If the session is ChatGPT, read `agents/chatgpt/MANAGER_GUIDELINES.md`.
3. Read the relevant agent's CURRENT.md and the active task's README.md; consult WORKLOG.md for history only when needed.
3. Check live GitHub branches, current commit, open PRs and task-branch diff.
4. Check Vercel deployment history only when relevant; distinguish preview from production.
5. Compare live state with the last handover. If they differ, reconcile and update the records before editing.
6. Do not ask the owner to repeat information already present in the repository.
7. Do not continue from an assumption about uncommitted local files. Ask the owner to preserve/share them if they are not in GitHub.

**Do not create a new handover report for every context window.** Replace the current handover block in this file. Git commit history preserves previous handbook versions. Keep the handbook readable and concise; task-level detail belongs in the relevant PR description and commit messages, not a pile of parallel reports.

## 6. Standard development workflow

1. **Intake:** restate the requested outcome and confirm the owner’s priority.
2. **Synchronize:** read this handbook; inspect live repository state and current task branch.
3. **Research:** inspect the relevant source code/docs and verify external facts where needed.
4. **Task packet:** define one measurable goal, base branch/SHA, allowed and forbidden paths, acceptance criteria, test plan and rollback approach.
5. **Branch:** create a dedicated branch from the current approved base. Never use a stale branch as a base without explicit reason.
6. **Implement:** make the smallest coherent change. Keep unrelated work out.
7. **Validate:** run local tests first, then broader checks. Record actual commands and outputs.
8. **Independent review:** ask Claude or a separate reviewer to inspect the diff when available. Do not treat the implementer's self-review as independent.
9. **PR:** summarize scope, changed files, tests, limitations, risks and rollback.
10. **Owner gate:** wait for explicit owner approval before merge.
11. **Release gate:** wait for separate explicit production/deployment approval.
12. **Handover:** update this handbook's current status and handover block.

### Task packet template

- **Task ID/title**
- **Goal:** one measurable outcome
- **Base branch and starting commit**
- **Allowed paths**
- **Forbidden paths**
- **Acceptance criteria:** observable pass/fail conditions
- **Tests:** exact commands/scenarios and expected results
- **Risks and rollback**
- **Handover:** changed files, commit/PR, test evidence, remaining gaps

If safe scope cannot be established, stop and ask one focused question.

## 7. Current verified repository and release state — 3 December 2026

### GitHub

- Repository: `jalal2431/StudyHub` (private).
- Default branch: `main`.
- Latest verified `main` commit: `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- This commit is a merge commit titled **“Merge Phase 4 Physics Open Laboratory”**.
- Its parents are `0dcac213e689f4c4e4ed9c0e0cacfe27c8ecd13c` (mainline) and `21da4ada6824ac87922901afbb49be1361ef7f04` (Phase 4 branch head at merge).
- The GitHub open-PR query returned no open PRs at the time of this check.
- Main branch protection was reported disabled. Do not change repository settings without approval.

### Phase 3 guided Practical Lab

- Phase 3 PR #18 was merged into `main` at `90a4ad28efa8dc5d0d639c92d533c41e5e52976f`.
- The 15 guided investigations (Labs 001–015) are on main.
- The Phase 3 production deployment reached READY.
- Broader browser/mobile/accessibility/regression acceptance remains outstanding. Do not confuse merge/deployment with complete QA.

### Phase 4 Open Laboratory — important correction to older reports

- Phase 4 branch: `physics/p4-open-laboratory`.
- The Phase 4 head `21da4ada6824ac87922901afbb49be1361ef7f04` was merged into main by commit `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- **A production deployment record is READY for this merge commit.** Deployment URL: https://studyhub-5bokt3udt-jalal2431.vercel.app/
- The Phase 4 QA report on main is `physics/practical/open-lab/QA_REPORT.md`.
- It documents seven constrained investigations and 92/92 deterministic module self-checks, plus fake-DOM integration checks.
- The QA report explicitly says real desktop-browser, mobile/touch, native download, keyboard/screen-reader, visual, console/network, performance and whole-site regression acceptance have not been completed.
- The merge and READY deployment do **not** mean Phase 4 passed release QA.
- The owner has paused further Phase 4 development and wants the AI team to focus on setup and the new simulation direction.
- Do not continue Phase 4, modify its implementation, roll it back, redeploy or change production without explicit owner approval.
- The owner’s newer report said Phase 4 was unmerged. That statement is superseded by the live GitHub merge and Vercel production record checked on 3 December 2026. If the owner raises concern about production exposure, explain the current state and wait for an explicit decision; do not initiate rollback.

### Documentation drift

Some existing Physics documentation is stale. In particular, `physics/practical/README.md` on main still describes Phase 4 as active on a feature branch and not merged, despite the actual merge. Do not use that outdated phase table as the source of truth. Do not start a Physics documentation cleanup during AI-team setup; it needs a separately scoped, owner-approved documentation task.

### Existing Phase 4 technical facts (for context only)

The merged Open Laboratory has seven constrained investigations: Hooke's law/spring extension, balancing a metre rule, equilibrium of forces, simple pendulum, filament lamp I–V, parallel resistor network and series circuit. The QA report lists 29 catalogue apparatus entries and 92 module self-checks. Fake-DOM checks cover experiment setup, measurements, tables, graphs, exports and persistence logic. These are not proof of genuine browser acceptance.

## 8. New project direction — Past Paper Interactive Simulations (planning only)

This is the next major Physics learning initiative, but **it is not approved for implementation yet**.

The owner is working with another GPT to finalize a detailed plan. That GPT has been told not to execute the plan; after it hands over the completed prompt/plan, the AI team will take responsibility for research, design, implementation and QA.

### Product vision

Create a separate section inside the existing Physics Practical Lab containing an initial target of approximately **5–10 complete simulations**, each grounded in an actual Cambridge International AS Physics 9702 Paper 3 past-paper practical question.

The core learning principle is:

**The original Cambridge question defines the task; the student's readings are generated by the student's own actions in the virtual experiment.**

Each simulation is intended to connect:
1. Original examination-paper context and task.
2. An interactive virtual laboratory with apparatus that responds to student actions.
3. A student-owned notebook/results area for readings, tables, graphs, calculations, conclusions and evaluation.
4. Formative feedback based on the relevant assessment criteria.

### Intended student journey

- Open the actual selected past-paper question or an authorized document viewer/source link.
- Understand the task and experimental objective.
- Operate the corresponding virtual apparatus.
- Change relevant experimental variables and observe physical responses.
- Take and repeat measurements themselves.
- Record raw and processed data.
- Complete tables, graphs, gradients/intercepts, calculations, conclusions and evaluation where required.
- Submit their work for transparent, formative and indicative feedback.

The simulation must not silently pre-fill ideal readings or use unrelated hidden data. Apparatus behaviour, instrument readings and recorded results must share the same documented physical model.

### Research and source rules

- Paperthree.com is the primary UX/functionality reference. Inspect individual accessible experiences, not just its homepage. Record what was actually inspected and any access limitations.
- Use official Cambridge International 9702 syllabus and past-paper resources as controlling sources.
- Verify every candidate against the original paper, mark scheme and examiner report where available. Record paper code, session/year, variant, question number, apparatus, variables, measurements, data processing, graph and evaluation requirements.
- Candidate references in the owner's prompt are **provisional, not verified selections**. Do not claim a question is verified until the original source has been checked.
- Prioritize variants 33 and 34 where suitable, without excluding a particularly valuable question from another variant.
- Keep Paper 3 Advanced Practical Skills distinct from Paper 5 Planning, Analysis and Evaluation.
- Do not copy Paperthree source code, branding, proprietary assets or illustrations.
- Respect Cambridge copyright. Use official/authorized paper access or links/viewers where permitted. Do not reproduce complete copyrighted papers, diagrams or mark schemes without permission. Write original StudyHub simulation code, explanations and formative feedback.
- Never describe automated StudyHub feedback as an official Cambridge mark.

### Proposed staged workflow — pending owner approval

- **Stage 0 — Research and specification:** inspect StudyHub architecture and Physics navigation; study Paperthree; inspect Cambridge syllabus, actual papers, mark schemes and examiner reports; verify and rank candidate questions; propose architecture and a detailed research report.
- **Stage 1 — One complete prototype:** implement one verified question end-to-end only after the research report is approved. Owner tests and approves the prototype before expansion.
- **Stage 2 — Reusable engine:** extract reusable apparatus, physics models, measurement/instrument, notebook, table/graph and feedback systems from the validated prototype.
- **Stage 3 — Expansion:** implement remaining selected questions individually using the tested engine.
- **Stage 4 — Acceptance QA:** test desktop, mobile, physics fidelity, measurements, graphing, saving, feedback, accessibility, performance and regressions.

### Proposed boundaries

- New work should be a separate tab/area under the existing Physics Practical Lab, following the existing route: **Physics → Practical section → Existing Laboratory / Paper 3 Simulation Lab**.
- Preserve the homepage, P1/P2, existing 15 guided labs, existing Open Laboratory, Maths, Computer Science, auth, shared progress and Supabase.
- No Supabase or shared-progress changes are currently planned.
- Exact directory/file boundaries must be decided only after repository inspection and owner approval.
- Do not begin Stage 0 or implementation until the owner provides the final plan and explicitly authorizes the AI team to start.

## 9. Local development environment — verified in prior setup session

Operating system and tools reported by the owner on Windows:

| Tool | Last verified version/status | Notes |
|---|---|---|
| Windows | Windows 11 Home, 64-bit, build/version 10.0.26300 | Desktop environment |
| Git | 2.56.1.windows.2 | Installed |
| Node.js | v26.14.0 | Installed |
| npm | 11.21.3 | Use `npm.cmd` in PowerShell because the `npm.ps1` launcher is blocked by current execution policy |
| Python | 3.15.2 | Use `python` or `py`; avoid blocked `python3.15.exe` shim |
| Cursor | 3.32.25 x64 | Installed; GUI opening/sign-in and free-plan confirmation still need owner verification |
| Visual Studio Build Tools | Installer/package present; C++ workload setup was cancelled/incomplete | Not needed for the current static HTML/CSS/JS project; do not continue installation without a concrete need |

Do not weaken PowerShell execution policy just to make `npm` work. Use `npm.cmd`. Avoid unnecessary upgrades or installations. Confirm current versions before relying on this snapshot.

### Next local setup sequence

1. Cursor is already installed and the StudyHub local repository has been opened.
2. Verify the signed-in Cursor account's exact plan and included usage. Use only free access; do not start a trial, enter payment details or click upgrade.
3. In the local repository, fetch and pull the latest `ai-team/operating-handbook` branch. GitHub received handbook and team-record commits after the last reported local HEAD (`8d46dcd`).
4. Confirm the branch is `ai-team/operating-handbook`, the working tree is clean, and local HEAD matches the remote tracking branch.
5. Inspect/configure Cursor project rules without allowing broad edits; verify that task-specific allowed/forbidden paths and no-deploy/no-merge rules are followed.
6. Inventory existing local test commands and run baseline checks locally; record actual commands and results.
7. Consider GitHub Actions only after the owner verifies billing safeguards; local tests remain the default.

## 10. QA evidence standard

Every QA report must record date, environment, branch, exact commit SHA, exact command or manual scenario, result, logs/screenshots (with secrets removed), browser/device/viewport where relevant, and known limitations.

Use these labels precisely:

- **Static/syntax check**
- **Unit/model test**
- **Integration test**
- **Fake-DOM test**
- **Real browser interaction test**
- **Mobile/responsive test**
- **Keyboard/accessibility review**
- **Screen-reader review**
- **Deployment verification**
- **Whole-site regression test**

Passing one category does not imply another passed. A READY Vercel deployment proves the deployment reached READY, not that its UI or learning experience has passed acceptance.

## 11. Current AI-team foundation roadmap

| Step | Deliverable | Status |
|---|---|---|
| 0 | Establish one persistent handbook, project boundaries, roles, zero-cost policy and handover protocol | **Complete in this file** |
| 1 | Verify Windows tools and local environment | **Mostly complete; versions captured** |
| 2 | Open Cursor, confirm account/free plan and complete initial sign-in | **Cursor opened and signed in; free-plan status still needs verification** |
| 3 | Configure safe local repository access and project rules | **Repository opened; operating-handbook branch checked out; local tree was clean at last check** |
| 4 | Create persistent per-agent workspaces and task records | **Approved; being established in this branch** |
| 5 | Inventory current project/test commands and capture local baseline | Pending |
| 6 | Define task-packet, independent-review and PR conventions in day-to-day use | Pending |
| 7 | Inspect GitHub billing controls and Vercel usage constraints before enabling automation | Pending owner verification |
| 8 | Consider minimal CI only if truly zero-cost safeguards are confirmed | Deferred |
| 9 | Receive final Past Paper Interactive Simulations plan and approve its research phase | Waiting for owner handover |
| 10 | Execute the approved simulation project through the AI team | Not started |

## 12. Current session handover — replace this block at each checkpoint

**Last updated:** 3 December 2026  
**Coordinator:** ChatGPT  
**Task:** TASK-001 — Establish the StudyHub AI development team and persistent handover system.

### Verified starting point for this session

- Handbook branch: `ai-team/operating-handbook`.
- Handbook file was fetched directly from GitHub immediately before this revision; prior blob SHA: `c61bcc684a81c83fe7a9836df251b717c8c84897`.
- User confirmed the proposed per-agent workspace and task-record structure and approved proceeding.
- User's local Cursor clone is at `C:\Users\user\Downloads\StudyHub-AI-Workspace\StudyHub`.
- The owner previously verified local branch `ai-team/operating-handbook`, tracking its remote, at commit `8d46dcd`; working tree was clean at that check.
- Cursor is installed and the repository was opened. Cursor's exact free-plan entitlement has **not** been independently verified.
- No Cursor or Claude code implementation task is currently running.

### Completed in this session

- Reconfirmed the canonical handbook from the live GitHub branch.
- Owner explicitly approved the central-manager workflow: the owner gives the goal to ChatGPT; ChatGPT plans, delegates, prepares Cursor/Claude prompts, tracks results and maintains handovers.
- Created `STUDYHUB-AI/agents/chatgpt/MANAGER_GUIDELINES.md` at commit `17efbb9e7951cd7875d6264f2bc352d4fc6fe07f`; the file defines ChatGPT's startup, intake, delegation, task packet, review, recordkeeping, approval, zero-cost and context-recovery procedures.
- Owner approved one continuous WORKLOG.md and one replaceable CURRENT.md per agent, plus task-specific records.
- Added explicit automation boundaries: GitHub repository coordination is available, but direct control of the local Cursor GUI and silent Claude session dispatch are not established.
- Added a context-recovery procedure that uses GitHub records rather than relying on a full chat transcript.
- Created the per-agent and task-record structure in this branch; exact commit SHAs are recorded in the GitHub history and agent/task records after the writes complete.

### Still pending

- Owner to confirm Cursor account is on a free plan without trial/payment prompts.
- Configure and verify Cursor project rules and local workspace after pulling the latest handbook-branch commits.
- Confirm whether Cursor offers a supported, free GitHub task/agent dispatch route in this account; do not assume it does.
- Establish the first real implementation task packet and independent review cycle.
- Verify GitHub billing safeguards before considering Actions or any scheduled automation.

### Next action

Have the owner pull the latest `ai-team/operating-handbook` branch in the local Cursor clone. Then inspect/configure Cursor project rules and complete the local test-command inventory. ChatGPT must read `MANAGER_GUIDELINES.md` at every new session. Do not start simulation research or modify application code.

### Active task boundaries

- Allowed: AI-team operating documentation, per-agent logs/current status, task records, safe Cursor/GitHub setup.
- Not allowed: Phase 4 feature work, new simulation research/implementation before the final plan and explicit start approval, Physics/Maths/CS application edits, homepage edits, Supabase changes, merges, production deployment or rollback.
- No paid plans, trials, APIs, usage or automation. Rs 0 hard limit.

---

## 13. Useful project links

- StudyHub production site: https://studyhub001.vercel.app/
- Private GitHub repository: https://github.com/jalal2431/StudyHub
- Main branch: https://github.com/jalal2431/StudyHub/tree/main
- This handbook: https://github.com/jalal2431/StudyHub/blob/ai-team/operating-handbook/STUDYHUB-AI/README.md
- Previous foundation branch (historical; do not use as current base): https://github.com/jalal2431/StudyHub/tree/ai-team/phase-0-foundation
- Phase 4 QA report: https://github.com/jalal2431/StudyHub/blob/main/physics/practical/open-lab/QA_REPORT.md
- Official Cambridge 9702 qualification page: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-physics-9702/
- Official Cambridge past-paper portal: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-physics-9702/past-papers/
- Paperthree UX reference: https://paperthree.com/

## 14. Operating instruction for every future AI

Start by reading this handbook and verifying live repository state. Work only on the owner's current priority. Produce a task packet before coding. Use a dedicated branch. Preserve all protected areas. Stay within Rs 0. Record actual evidence. Update this one handbook at every handover. Wait for explicit owner approval before merges, deployments, database changes, rollback or scope expansion.

**End of current operating handbook.**
