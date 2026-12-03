# StudyHub — ChatGPT Recovery Handover

**Last updated:** 3 December 2026  
**Owner:** StudyHub project owner  
**Current workflow:** Independent ChatGPT + Claude work  
**Repository:** jalal2431/StudyHub  
**Canonical instructions:** STUDYHUB-WORKFLOW/README.md  
**Recovery phrase:** "Resume StudyHub from the latest ChatGPT checkpoint."

> This file is the single current checkpoint. Update it after every meaningful completed stage and before planned context switches. Verify live GitHub before acting.

## 1. Current owner decision

The owner has retired the previous AI-team orchestration plan. The only assistants in the current working model are:

- ChatGPT — active independent researcher, developer, debugger, tester and contributor.
- Claude — independent assistant assigned work directly by the owner; may research, implement or review.
- Owner — decides priorities, assigns separate work and retains approval authority.

No Cursor-agent workflow, AlphaCode, orchestration, agent dispatch or assumed agent-to-agent communication. Old AI-team files are preserved under STUDYHUB-AI/ and prominently marked as archived. The new active instructions are under STUDYHUB-WORKFLOW/.

## 2. Latest documentation transition

The following changes were made on branch ai-team/operating-handbook and then fetched again to verify their saved contents:

| Commit | Change |
|---|---|
| 5250a449ece0394549e1fd2e16d7d4e080e6402c | Added a prominent archive warning to STUDYHUB-AI/README.md. |
| 5c8621e22b044ec9d387fc905bcf6bd498a5a49e | Created STUDYHUB-WORKFLOW/README.md with the new independent workflow and checkpoint policy. |
| 443370ea555812bf869d1bf928101493cb17f9fb | Created STUDYHUB-WORKFLOW/CLAUDE_GUIDE.md. |

These are documentation commits on the coordination branch. Their saved files were re-fetched successfully. The branch comparison reports 28 commits ahead of main and 0 behind; its complete difference from main is limited to the 13 documentation paths under STUDYHUB-AI/ and STUDYHUB-WORKFLOW/. They have **not** been merged into main and do not change the live website.

The older documents were preserved; they were not deleted. The archive README warns that old roles, Cursor/AlphaCode instructions, delegation rules and old recovery phrase are no longer active.

## 3. Repository and production state

- Repository: jalal2431/StudyHub (private).
- Production branch: main.
- Last known main commit: 8c084c09bd8a2d575c805c0f8bfde58489512356 (Phase 4 Open Laboratory merge).
- Production URL: https://studyhub001.vercel.app/
- Phase 3 Physics Practical Lab contains 15 guided investigations.
- Phase 4 Open Laboratory is merged into main. Its automated QA report recorded 92/92 deterministic module checks plus fake-DOM checks, but real browser/mobile/touch/accessibility/download/visual/regression acceptance remains incomplete.
- Do not modify, extend, roll back or redeploy Phase 4 without a separately scoped owner-approved task.
- No open PRs were returned by the last GitHub open-PR search during this handover recovery. Recheck before any code work.
- No application code was changed by the documentation transition recorded above.

## 4. Unresolved work that must be preserved

The owner reports that Claude has done some Chapter 4 work that has not been published. The exact task, subject, branch, commit, files and local-vs-remote status have **not yet been established in this checkpoint**.

Do not assume it is the already-merged CS Chapter 4 work, and do not overwrite, discard, reset or publish anything until the owner supplies or we locate the actual unpublished work. First inspect the relevant Claude conversation/local folder/branch and record:
- Subject and exact Chapter 4 task.
- Branch and base commit.
- Changed files and diff.
- Whether changes are local, committed, pushed or in a PR.
- Tests actually run and remaining gaps.

The previously discussed Claude guide work for the old AI-team setup is a separate documentation task and must not be mistaken for Chapter 4 implementation.

## 5. Local clone caution

The owner previously reported the local clone at:
C:\Users\user\Downloads\StudyHub-AI-Workspace\StudyHub

The last known local commit was 55e533a4137098ce747651f9d9bdd1deded549f0 ("Add permanent Cursor governance rule"). At that time, a Claude guide and related edits were also reported as local/uncommitted. These local-only changes were not verified as present in the GitHub branch during this handover.

**Do not blindly pull, reset, clean, rebase, delete or overwrite the local clone.** Before syncing it with the updated remote branch, inspect local status, local commits, uncommitted diffs and remote branch state. Preserve local-only work first. The Cursor governance rule is historical/retired, not active guidance; do not delete it until local state is reconciled.

## 6. Current task status

**Active task:** Transition to the independent ChatGPT + Claude workflow and recover the unpublished Chapter 4 work.

**Completed:**
- Owner decision recorded.
- Old AI-team handbook visibly marked as archived.
- New workflow README created.
- New Claude independent-work guide created.
- Documentation changes are committed on the coordination branch.

**Not yet completed:**
- Reconcile the local clone with the verified remote documentation branch without losing local-only work.
- Inspect local clone vs remote branch without altering local work.
- Locate and preserve Claude's unpublished Chapter 4 work.
- Establish the next StudyHub application task from the owner's priority.
- No app code has been implemented or published as part of this workflow transition.

## 7. Exact next actions

1. Inspect the local clone carefully with read-only Git commands first. Do not pull/reset/rebase/clean yet.
2. Locate Claude's unpublished Chapter 4 work and establish its exact state. Preserve it.
3. Once its state is known, agree with the owner whether ChatGPT or Claude should continue/review it. Avoid simultaneous edits to the same paths.
4. For the next substantive application task, use a dedicated task branch, scoped paths, tests and a clear acceptance checklist.
5. Update this handover after each meaningful research/implementation/testing milestone, recording exact evidence and next action.

## 8. Permanent safety and approval boundaries

- Rs 0 budget. No paid plans, APIs, trials, metered calls, credits, or payment-dependent automation.
- Never expose secrets or credentials.
- No direct edits to main.
- No merge, production deployment, rollback, domain/billing change, destructive Git operation, Supabase schema/auth/RLS/data change, or scope expansion without explicit owner approval.
- Keep existing app features and progress safe; make the smallest coherent change.
- Distinguish local work, commits, PRs, merged code and deployed code.
- Report only tests actually run. Browser/device QA must be labelled separately from static/unit tests.

## 9. Checkpoint update template

For each meaningful milestone, update this file with:
- Date/time and task.
- Owner request/approval.
- Branch and start/end commit SHAs.
- Files inspected/changed.
- Work completed and decisions.
- Exact commands/tests and results.
- Untested areas/risks.
- Local-only work.
- Blockers and exact next action.

Do not create a new handover file for every chat. Keep this one current and concise; Git history preserves previous checkpoints.
