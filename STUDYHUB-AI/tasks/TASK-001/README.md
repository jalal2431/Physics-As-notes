# TASK-001 — StudyHub AI Team Foundation

**Status:** In progress  
**Owner:** User / StudyHub project owner  
**Coordinator:** ChatGPT  
**Created:** 3 December 2026  
**Repository:** `jalal2431/StudyHub`  
**Working branch:** `ai-team/operating-handbook`

## Goal
Establish a persistent, zero-cost AI working-team operating system in which the owner gives instructions to ChatGPT as lead coordinator, while Cursor performs scoped local implementation and Claude provides independent review when available.

## Owner approval
On 3 December 2026, the owner explicitly approved:
- One continuous `WORKLOG.md` per agent across StudyHub projects.
- One replaceable `CURRENT.md` per agent.
- A task-specific folder and README for each approved task.
- The proposed structure under `STUDYHUB-AI/agents/` and `STUDYHUB-AI/tasks/`.
- Proceeding with setup of the AI working team.
- The single-command coordination model: owner gives the goal to ChatGPT; ChatGPT centrally manages intake, planning, delegation, worker prompts, progress tracking, review and handovers, while the owner retains final authority.

## Scope
Allowed:
- Update the canonical `STUDYHUB-AI/README.md` operating handbook.
- Create and maintain agent workspaces and task records under `STUDYHUB-AI/`.
- Inspect and document the existing Cursor/GitHub setup.
- Configure safe local Cursor workflow after owner-guided verification.
- Investigate supported zero-cost coordination options without enabling paid services.

Forbidden:
- Any StudyHub application feature or subject-area code changes.
- Phase 4 Open Laboratory changes, new simulation research or implementation before separate approval.
- Homepage, Maths, Physics, Computer Science, authentication, shared progress or resources changes.
- Supabase schema/data/RLS/auth changes.
- Production deployment, rollback, domain/billing changes, PR merge, branch deletion or destructive Git operation.
- Paid APIs, subscriptions, trials, metered agents, extra accounts or payment-dependent tools.
- GitHub Actions until billing safeguards are verified by the owner.

## Starting point
- Branch: `ai-team/operating-handbook`.
- Prior verified local branch HEAD: `8d46dcd` (see canonical handbook for full prior SHA).
- Canonical handbook blob before this update: `c61bcc684a81c83fe7a9836df251b717c8c84897`.
- Live state must be rechecked before any subsequent edits.

## Acceptance criteria
- [x] Canonical handbook remains the single source of truth.
- [x] One WORKLOG.md and CURRENT.md exist for ChatGPT, Cursor and Claude.
- [x] Task register and TASK-001 record exist.
- [x] Automation limitations and context-recovery procedure are explicit and honest.
- [x] Owner-approved ChatGPT central-manager workflow documented in `agents/chatgpt/MANAGER_GUIDELINES.md`.
- [ ] Owner pulls latest handbook branch into local Cursor clone.
- [ ] Cursor free-plan status is verified without trial/payment.
- [ ] Cursor project rules and safe local workflow are configured.
- [ ] Local test-command inventory and baseline are captured.
- [ ] First task handoff/review cycle is demonstrated.
- [ ] Any further automation is verified to be supported and zero-cost before enabling.

## Current automation reality
ChatGPT can coordinate through its connected GitHub actions and maintain repository records. Cursor's current official pricing places Cloud Agents and Automations on Premium and above, so those dispatch mechanisms are outside the Rs 0 policy. The owner's exact account plan remains unverified. The local Cursor Agent can still be used within its limited free allowance, but the owner must start it and supply the scoped task. ChatGPT cannot silently launch Claude Free or detect/intercept context-window exhaustion. Sources: [Cursor pricing](https://cursor.com/pricing), [plan documentation](https://cursor.com/docs/models-and-pricing). The recovery design is checkpoint-based: GitHub holds the latest verified handbook, task record, agent CURRENT.md and WORKLOG.md; a new ChatGPT chat retrieves them and verifies live state.

## Verification and evidence
Record exact GitHub commit SHAs and fetch the saved files after creation. Local Cursor checks must be run by the owner/agent and recorded only after actual execution.

## Next action
1. Owner fast-forward-pulls the latest `ai-team/operating-handbook` branch in the local Cursor clone.
2. Verify Cursor free-plan status without trial/payment.
3. Inspect/configure Cursor project rules without modifying application code.
4. Inventory local test commands and capture baseline results.
5. Demonstrate the first scoped Cursor handoff and independent Claude review when available.

## Change log
- 2026-12-03: Owner approved the agent workspace/task-record structure. ChatGPT updated the canonical handbook to v2.1 and initialized persistent records.


## Initial GitHub record commits

The following file-creation commits were returned by GitHub and the saved files were subsequently re-fetched successfully on `ai-team/operating-handbook`:

- Handbook v2.1: `57c5f80cd435d297cb526da71ddbd2174f910928`
- ChatGPT CURRENT: `a3887f9797dd402db8356386006d548f362af2ea`
- ChatGPT WORKLOG: `7f185c58fa1c50100726c2f238826cfad04dbed3`
- Cursor CURRENT: `73deb99761b35cc4c2d48e88a81d4690b8def020`
- Cursor WORKLOG: `8dd2411f5acb68445b186349f7745f75d7731798`
- Claude CURRENT: `2c3275be99d439abf7739ae2869a466198e23b29`
- Claude WORKLOG: `ef28b03bd0bf449bf529758147927f2c6f9c81cc`
- Task register: `d85df5bcd588ee57d44e84eff5403a93b783d0c3`
- TASK-001 record: `274d600fb63880e70974bcdeddac02896a5631d1`

All nine expected paths were fetched again from the branch and returned non-empty content. The handbook then received a follow-up update to correct the Cursor next-step instructions; its commit is `f56e0b0899ebc2786709d777b94d9d5aaad7587d`.

- 2026-12-03: Owner approved ChatGPT as the central manager/single command interface. Created `agents/chatgpt/MANAGER_GUIDELINES.md` (commit `17efbb9e7951cd7875d6264f2bc352d4fc6fe07f`) and updated the central handbook and ChatGPT records to make this workflow persistent.
