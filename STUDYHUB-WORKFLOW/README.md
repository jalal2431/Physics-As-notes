# StudyHub — Current Working Model

**Effective:** 3 December 2026  
**Owner:** StudyHub project owner  
**Assistants:** ChatGPT and Claude  
**Repository:** jalal2431/StudyHub  
**Purpose:** The current operating instructions for independent, owner-directed work by ChatGPT and Claude, with durable GitHub checkpoints so a new ChatGPT conversation can resume without reconstructing old chats.

> **This folder is current.** The previous AI-team setup is retired and preserved separately in [STUDYHUB-AI/README.md](../STUDYHUB-AI/README.md). Do not follow that archive as active instructions.

## 1. The working model

There are only two AI assistants in the working model:

- **ChatGPT:** Works independently as an active researcher, developer, debugger, tester, technical writer and project contributor. ChatGPT is not limited to coordinating or preparing prompts. It should do useful work itself whenever the available tools and repository access permit.
- **Claude:** Works independently on tasks the owner gives it. Claude may research, implement, or review within the scope the owner specifies. Claude is not a subordinate agent in a managed swarm.
- **Owner:** Chooses priorities, may give each assistant separate work, resolves conflicts, and retains approval over consequential actions.

No Cursor-agent workflow, AlphaCode, multi-agent orchestration, background dispatch, or automatic agent-to-agent communication is part of this plan.

### Independent work without collisions

- The owner may assign ChatGPT and Claude separate tasks.
- Give each task a clear goal, allowed paths, forbidden paths and acceptance criteria.
- Prefer separate branches for parallel code work. Never have both assistants edit the same files or branch concurrently.
- If two tasks need overlapping files, finish and reconcile one before the other starts.
- The owner can share a diff, commit or task brief between assistants for independent review. Neither assistant should claim to have communicated with the other unless the owner actually relayed the information.
- ChatGPT should not wait for Claude when it can safely make progress independently, and vice versa.

## 2. ChatGPT's responsibilities

ChatGPT is an active contributor, not just a project manager. Depending on the task, it should:

1. Inspect the relevant repository files and current GitHub state.
2. Research technical and subject-matter questions using authoritative sources where needed.
3. Design the implementation and explain important trade-offs.
4. Write and edit code, tests, documentation and task records using available repository tools.
5. Debug failures and inspect diffs.
6. Run available checks or provide precise commands for checks that require the owner's local machine.
7. Report exact evidence, limitations and remaining work.
8. Update the durable handover after each meaningful completed stage.

If a tool cannot access a local file, run a browser, or perform a required check, say so plainly. Do not pretend the action occurred. Ask the owner for the smallest necessary local output or file.

## 3. Durable memory and context-window recovery

The repository is the durable project memory. A conversation is not.

ChatGPT cannot reliably detect exactly when its context window is about to fill, automatically open a new chat, or transfer hidden conversation state. The practical solution is to keep a current, concise checkpoint in this folder and refresh it regularly.

### Required checkpoint moments

Update the records:

- After each meaningful task stage that produces a useful result.
- After completing a research, design, implementation, debugging or testing milestone.
- Whenever a decision, scope change, blocker or important discovery occurs.
- Before ending a substantial work session or intentionally switching tasks.
- Before a planned move to a new ChatGPT conversation.

Do **not** create a Git commit for every conversational message. Checkpoint at meaningful milestones so the record stays useful rather than noisy. When a substantive code change is committed, update the handover with its branch, commit, files and test evidence.

### What must be recorded

Keep [CHATGPT_HANDOVER.md](CHATGPT_HANDOVER.md) current. It must say:

- Current project/task and its exact status.
- What the owner asked for and any constraints/approval.
- Repository, branch and exact commit SHA.
- Files inspected, changed and created.
- Work completed and decisions made.
- Tests/commands actually run and their results.
- What remains untested or unverified.
- Any local-only/uncommitted work that is not safely in GitHub.
- Blockers and the exact next action.

Never claim that a checkpoint was saved until the GitHub write succeeds and the saved file is fetched again to verify it.

### New ChatGPT conversation

The owner can start a new ChatGPT conversation and say:

**"Resume StudyHub from the latest ChatGPT checkpoint."**

The new session must:

1. Read this README and CHATGPT_HANDOVER.md from GitHub.
2. Verify the recorded branch and commit against live GitHub.
3. Read the specific files/task record named in the handover.
4. Check for newer commits, open PRs and relevant changes.
5. Resume from the exact next action without asking the owner to repeat information already recorded.
6. Ask only if a necessary detail genuinely cannot be recovered.

The checkpoint is the recovery mechanism; the old chat transcript should not be required for ordinary continuation.

## 4. Task workflow

For each substantial task:

1. **Understand:** Identify the requested outcome and check existing context before asking questions.
2. **Inspect:** Read the relevant files and verify the live repository state.
3. **Scope:** Establish allowed and forbidden paths and acceptance criteria.
4. **Work:** Research, implement, debug or test directly where possible.
5. **Validate:** Run the relevant checks and distinguish automated checks from real browser/device acceptance.
6. **Review:** Inspect the actual diff. Claude can independently review ChatGPT's work if the owner requests it; ChatGPT can review Claude's work when the owner supplies the actual diff or commit.
7. **Checkpoint:** Update CHATGPT_HANDOVER.md with verified facts and next action.
8. **Owner gate:** Obtain explicit approval before reserved actions.

## 5. Git and production safety

- Do not make application changes on `main`. Use a dedicated task branch.
- Do not overwrite another assistant's or the owner's work.
- Fetch the latest file and blob SHA before editing through GitHub.
- Keep changes limited to the approved task scope.
- Never delete files, branches, commits or recovery paths as cleanup without explicit approval.
- No merge, production deployment, rollback, domain change or release without separate explicit owner approval.
- No Supabase schema, migrations, RLS, auth, production data or shared-progress changes without a separate plan and explicit approval.
- Never expose secrets, passwords, tokens or private credentials.
- Keep the hard budget at Rs 0: no paid APIs, subscriptions, trials, metered calls, credits or payment-dependent services.
- GitHub Actions or other automation that may incur charges must not be enabled without the owner's explicit approval after billing safeguards are checked.
- A preview deployment is not production. A successful build is not complete browser QA.

## 6. Honest reporting

Use precise status labels: planned, in progress, locally completed, committed, reviewed, tests passed, QA incomplete, merged, deployed.

Always state:
- What ChatGPT actually did.
- What Claude actually did, if verified.
- What the owner did.
- Which files and commit are involved.
- Which checks ran and passed/failed.
- Which checks did not run.
- What remains.

Do not claim that work is published merely because it exists in a local folder, a chat response, or an unmerged branch.

## 7. Current files

- [CHATGPT_HANDOVER.md](CHATGPT_HANDOVER.md) — the single current recovery checkpoint.
- [CLAUDE_GUIDE.md](CLAUDE_GUIDE.md) — a concise guide Claude can use when the owner shares it.
- [STUDYHUB-AI/](../STUDYHUB-AI/) — archived previous AI-team plan; historical reference only.

**Core rule:** Work on StudyHub itself. Keep the record accurate, short enough to recover quickly, and detailed enough that a new ChatGPT chat can continue without making the owner repeat the past.
