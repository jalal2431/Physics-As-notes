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
- [ ] Owner pulls latest handbook branch into local Cursor clone.
- [ ] Cursor free-plan status is verified without trial/payment.
- [ ] Cursor project rules and safe local workflow are configured.
- [ ] Local test-command inventory and baseline are captured.
- [ ] First task handoff/review cycle is demonstrated.
- [ ] Any further automation is verified to be supported and zero-cost before enabling.

## Current automation reality
ChatGPT can coordinate through its connected GitHub actions and maintain repository records. It cannot currently be assumed to control the local Cursor desktop, silently launch Claude Free, or detect/intercept context-window exhaustion. The recovery design is checkpoint-based: GitHub holds the latest verified handbook, task record, agent CURRENT.md and WORKLOG.md; a new ChatGPT chat retrieves them and verifies live state.

## Verification and evidence
Record exact GitHub commit SHAs and fetch the saved files after creation. Local Cursor checks must be run by the owner/agent and recorded only after actual execution.

## Next action
1. Verify all created files on this branch.
2. Update agent CURRENT/WORKLOG and this task record with the final setup commit.
3. Ask owner to pull the latest branch in Cursor using a safe, copy-ready command.
4. Continue with free-plan verification, Cursor project rules and local test inventory.

## Change log
- 2026-12-03: Owner approved the agent workspace/task-record structure. ChatGPT updated the canonical handbook to v2.1 and initialized persistent records.
