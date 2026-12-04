# StudyHub — Branch Integration and Consolidation Plan

**Prepared:** 4 December 2026  
**Repository:** `jalal2431/StudyHub`  
**Production baseline:** `main` at `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Purpose:** Preserve all useful work while consolidating the repository into one reviewed, maintainable mainline. This is an inventory and plan only; no branch has been merged, rebased, deleted or force-updated.

## Principles

1. Do not merge every branch head mechanically. Several branches are older snapshots of files that have since been improved or merged into `main`.
2. Preserve every remote branch and commit history until the owner explicitly approves cleanup.
3. Consolidate the best verified content, not the newest-looking branch name or the largest commit count.
4. Keep one canonical integration branch for the final reviewed state. Use pull requests or an equivalent reviewable commit sequence into `main`.
5. Do not merge, deploy, promote, apply Supabase migrations, change project settings or delete branches until the quality gates and owner approval are satisfied.
6. Keep the browser acceptance pass for the later stage, as requested. Source/static checks and browser QA must be reported separately.

## Active work branches

| Branch | Comparison with main | Contents / current assessment | Integration decision |
|---|---:|---|---|
| `cs/notes-quality-upgrade` | 147 ahead / 0 behind | Paper 1 Chapters 1–4 pages, JavaScript, dashboard, styling and shared progress/sync fixes (14 changed paths). | Preserve its full commit history and Paper 1 work. Shared CS source blobs are now identical to the other two product branches. |
| `cs/paper2-notes` | 669 ahead / 0 behind | Canonical Paper 2 Sections 9–12 notes, HTML, research and current handover; also carries the shared Paper 1 source. | Best current integration base for the CS notes. Its Paper 2 content is the canonical version for integration. |
| `cs/pseudocode-workshop` | 768 ahead / 0 behind | Workshop lexer, parser, static semantic analyser, tests, grammar/specification, conformance and traceability documents. | Preserve all workshop-specific implementation and history. Its Sections 9–12 notes/HTML now match `cs/paper2-notes` byte-for-byte. |
| `ai-team/operating-handbook` | 103 ahead / 0 behind | 13 documentation files: archived AI-team records plus the current ChatGPT/Claude workflow, guides and handover. | Preserve and integrate the 12 non-conflicting documents. Its `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md` conflicts with the newer Paper 2 handover at the same path and must be reconciled, not blindly overwritten. |
| `chapter-6-wip` | 1 ahead / 500 behind | Only adds `CH6_PROGRESS.md`, a two-line status note; no application implementation. | Preserve the branch for now; do not merge as application work. |

## Older or superseded branches

| Branch | Comparison with main | Finding | Decision |
|---|---:|---|---|
| `build-computer-science-foundation` | 30 ahead / 483 behind | Early CS foundation snapshot (8 paths), superseded by later CS notes branches. | Do not merge the old snapshot wholesale; verify any unique file before final consolidation. |
| `cs/chapter-2-and-inline-labs` | 8 ahead / 482 behind | Early Communication/inline-lab snapshot. | Superseded by `cs/notes-quality-upgrade`; preserve history, do not merge separately. |
| `cs/chapter-3-hardware` | 11 ahead / 480 behind | Early Hardware snapshot. | Superseded by `cs/notes-quality-upgrade`; preserve history, do not merge separately. |
| `cs/chapter-4-processor-fundamentals` | 5 ahead / 479 behind | Early Processor Fundamentals snapshot. | Superseded by `cs/notes-quality-upgrade`; preserve history, do not merge separately. |
| `ai-team/phase-0-foundation` | 1 ahead / 247 behind | Earlier version of `STUDYHUB-AI/README.md`; superseded by the later operating handbook and current workflow. | Do not merge over `ai-team/operating-handbook`. |

## Work already represented in main

The following branches currently have no unique commits ahead of `main`, or their content is already represented by later mainline files. Do not merge them again merely to make the branch list shorter.

| Branch | Comparison with main | Finding |
|---|---:|---|
| `physics/p3-phase-3-force-equilibrium` | 0 ahead / 251 behind | Already in main history. |
| `physics/p3-practical-phase-0` | 0 ahead / 434 behind | Already in main history. |
| `physics/p3-practical-phase-1` | 0 ahead / 435 behind | Already in main history. |
| `physics/p3-resistance-wire-lab` | 0 ahead / 437 behind | Already in main history. |
| `physics/p3-spring-oscillation-lab` | 0 ahead / 436 behind | Already in main history. |
| `physics/p4-open-laboratory` | 0 ahead / 4 behind | Already in main history. |
| `platform` | 0 ahead / 499 behind | No unique commits ahead of main. |
| `jalal2431-patch-1` | 0 ahead / 482 behind | No unique commits ahead of main. |

## Resource and privacy branches — main is newer

The current `main/resources.html` is larger and contains the later resource-library implementation and the direct Physics with Talha resource-page URL. Several branches contain older versions of the same file or older resource ordering. The resource feature/fix branches also contain Maths files that are already present in main.

| Branch | Comparison with main | Finding / decision |
|---|---:|---|
| `feat/resource-hub` | 1 ahead / 492 behind | Older resource page; main contains the later library. |
| `feat/resource-library-upgrade` | 2 ahead / 491 behind | Older resource page; main contains later styling/content. |
| `fix/resource-library-filtering-tests` | 3 ahead / 490 behind | Main already contains the Maths files from this work and a later resource page. |
| `fix/resource-links-audit` | 1 ahead / 487 behind | Main already contains the Maths work; its resource page is older. |
| `fix/resource-provider-links` | 1 ahead / 489 behind | Uses the provider homepage instead of the deeper AS Physics resource page; main has the better destination. Do not merge. |
| `resources/talha-as-level-direct-link` | 1 ahead / 485 behind | Older resource catalogue snapshot; main already has the direct resource-page URL and later catalogue. |
| `add-pmt-caie-resources` | 2 ahead / 484 behind | The fetched `resources.html` blob is identical to main; no distinct content change was found in the compared file. |
| `privacy/remove-phone-number` | 1 ahead / 486 behind | Despite the branch name, its only compared change is stale Maths progress text (2/8 instead of main's 3/8). It does not implement a phone-number removal. Do not merge. |

## Required consolidation sequence

### 1. Finish source/content audits

- Complete the Paper 1 Chapters 1–4 syllabus, examiner-style worked-example and question-answer review.
- Complete the Paper 2 Sections 9–12 content and mark-point audit, keeping Markdown/HTML parity. The current four chapters contain 103 original practice questions; 2023–2025 Paper 22 examiner-report findings have been cross-checked and integrated. A source-level check now confirms 222/222 text code blocks match the HTML PRE blocks in order, with zero duplicate IDs or broken local anchors. This is static verification, not browser QA.
- Finish the pseudocode workshop conformance review. The last recorded direct-source execution was lexer 81/81, parser 123/123 and semantic analyser 167/167 (371/371 total); these are not GitHub Actions/CI results. Subsequent test-file edits only clarified duplicate labels; test bodies and counts did not change, and no CI run was returned for those commits. The PR01–PR68 traceability appendix now maps all 68 productions to 195 exact test-name references, with zero unmatched references and unique names. Remaining gaps include a dedicated negative INTEGER constant test for PR04, standalone digit-helper evidence for PR16, partial line-wrapping combinations, and pending SEM/runtime cases. Runtime, virtual files, actual I/O, debugger and UI remain unimplemented.
- Keep static source checks distinct from the later browser acceptance pass.

### 2. Build one integration branch

Recommended base: `cs/paper2-notes`, because it contains the latest Paper 2 notes and is now byte-for-byte aligned with the 12 Paper 1 source files on `cs/notes-quality-upgrade`.

Bring across the 17 workshop-specific implementation/design/test files from `cs/pseudocode-workshop`. Preserve its larger workshop research log separately (for example as `cs/paper2/PSEUDOCODE_WORKSHOP_RESEARCH.md`) rather than overwriting the newer Paper 2 `cs/paper2/RESEARCH.md`. Reconcile the two handover documents; do not let the older AI-team handover overwrite the current Paper 2 handover.

Integrate the 12 non-conflicting AI workflow/archive files from `ai-team/operating-handbook`. Preserve the older 205 KB handover as a dated archive if its historical detail is useful, while maintaining one concise current handover at `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md`.

### 3. Validate the integration branch

- Compare the integrated tree with `main`; review every changed path and every deletion/rename.
- Re-run JavaScript syntax checks, pseudocode direct suites, chapter integration, duplicate-ID/anchor/static DOM checks, and all available project tests.
- The CS migration is already applied to the live StudyHub Supabase project (history version `20261202150726`). Do not reapply it. Guest/local progress remains a fallback, not the only supported mode.
- Inspect Vercel build configuration and the exact integration-branch preview. Do not treat an older preview as testing the current integration branch.
- Perform the real-browser visual, responsive, keyboard and interactive acceptance pass later, as requested.
- Produce a final merge report with passed, failed, blocked and untested checks.

### 4. Merge to main only after approval

The goal is one coherent mainline containing all useful work, not a mechanical merge of every stale branch. Keep old remote branches as recovery references until the owner approves any deletion. Do not deploy/promote production or apply database changes as part of the merge unless separately approved.

## Vercel status snapshot — read-only inspection, 4 December 2026

- Vercel project: `studyhub`, project ID `prj_dq7DJErSvHCypTnWid7Rj7Wut98S`, Hobby plan.
- Production deployment is READY on `main` commit `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Latest READY preview found for `cs/notes-quality-upgrade`: deployment `dpl_C9Z7Uc2tfS2hqo4jSbnMhqy3yCns`, commit `d8f7a407f58fd17bf9a64d21b9c53fcebf72de8c`, URL `https://studyhub-mvu9hsvnp-jalal2431.vercel.app`, stable branch alias `https://studyhub-git-cs-notes-quality-upgrade-jalal2431.vercel.app`.
- The branch is **10 commits ahead** of that preview's commit, affecting `cs/communication.js`, `cs/processor-fundamentals.html` and `cs/processor-fundamentals.js`. Therefore this READY preview is stale relative to the latest branch and is not suitable as final acceptance evidence.
- No browser test was run in this checkpoint. A fresh preview of the final integration branch should be used for later browser QA; do not create or promote a deployment during the current audit phase.

## Current safety boundary

No branches have been merged, rebased, deleted or force-updated. No Supabase migration, production deployment, promotion, rollback, domain change or Vercel setting change has been made.


### Additional Vercel check — Paper 2 branch preview

A Vercel Git integration preview was automatically created for `cs/paper2-notes` at commit `cdf4663ab0a0a953274bd319929c5a97b3db33e3` (deployment `dpl_GWdbUmB631kCU3vmVqpn4CANtjmo`, READY, URL `https://studyhub-fwi9ul8u6-jalal2431.vercel.app`, branch alias `https://studyhub-git-cs-paper2-notes-jalal2431.vercel.app`). The branch is now **11 commits ahead** of that preview, so it is stale relative to current source and must not be used as final QA evidence. This preview was generated automatically by the Git integration; no manual deploy or browser test was performed.

Read-only Vercel inspection found no environment-variable entries, but the tracked root `config.js` exists on `main` and all three active CS branches. Its project URL and publishable key match the active StudyHub Supabase project and key. The project is `ACTIVE_HEALTHY`; the `cs_tables` migration is already recorded as version `20261202150726`, and all eight `cs_*` tables have forced RLS, owner-scoped policies and authenticated-only grants. The shared `profiles` table, owner-scoped RLS and Auth sign-up trigger also exist. Cloud sync is configured in source; no Vercel env vars are required for this static config. Vercel SSO protection is enabled for non-custom domains, so browser testing still requires authorized access.


### Shared Supabase profile dependency

Live read-only inspection confirmed `public.profiles` has `id`, `display_name`, timestamps, forced RLS and owner-scoped policies. The `auth.users` sign-up trigger `on_auth_user_created` invokes `public.handle_new_user()`, which inserts the profile. Its SECURITY DEFINER function has EXECUTE revoked from `anon` and `authenticated`; do not create a duplicate profile table/trigger or modify shared auth.


### Dashboard account and backup hardening — 4 December 2026

- The account view hides sign-up/sign-in forms only when cloud sync is unconfigured or the Supabase client library is unavailable; it explains local-only saving and links to Progress & backup. The live project config is present, so this is a fallback path rather than the expected normal state.
- Backup import validates the known progress-key object/array shapes and note lengths before deleting any existing progress. Isolated checks passed: validator **10/10**; import-flow harness **3/3** (invalid backup leaves data untouched, cancelled import leaves data untouched, valid confirmed backup writes only allowed keys). `cs/app.js` and `cs/sync.js` syntax compilation passed.
- This is a source-level/harness result, not browser QA. Cloud configuration, the applied CS schema and shared profile dependency have now been verified read-only; end-to-end sign-in and cloud persistence remain untested until the later browser QA phase.


### Objective-progress mapping regression fixed — 4 December 2026

A static comparison found `sync.js`'s positional objective-code map was stale: Hardware omitted `3.2.5`; Processor omitted `4.1.9` and included an incorrect `4.2.6`, shifting cloud progress identity for later CPU objectives. Regenerated `LOC` from the dashboard's objective-code arrays and copied the corrected `cs/sync.js` to all three active CS branches. Exact mapping now passes for all 62 learning outcomes, and a simulated save/restore round trip passes 62/62. The CS migration is already applied. A read-only count showed zero rows in `cs_objective_progress` and one row in `cs_section_progress`; therefore no existing objective rows were found that could have been shifted by the old mapping. The section-progress row is unaffected.


### Chapter progress registry audit — 4 December 2026

All configured syllabus section IDs and objective-to-section mappings resolve to HTML IDs. The dashboard's lab registry now matches the actual progress keys recorded by chapter scripts: Information Representation 9/9, Communication 11/11, Hardware 8/8, Processor Fundamentals 11/11. The CPU registry was corrected to include the already-recorded `bus-transfer` activity, so chapter and dashboard tool counts agree.


### Source audit continuation — 4 December 2026

- Three product branches now share identical cs/app.js and cs/sync.js blobs. The dormant Hardware fallback list was corrected to include objective 3.2.5; the active explicit mapping already had all 13 Hardware objectives.
- Sections 9–12 HTML and Markdown notes are now byte-identical between cs/paper2-notes and cs/pseudocode-workshop. The latter retains its separate lexer/parser/semantic-analyser implementation and test assets. Use the cs/paper2-notes versions as canonical Paper 2 content in integration.
- Fresh source checks: chapter scripts compile; Chapter 2–4 HTML/JS selector references resolve; Communication/Hardware/Processor Fundamentals source is identical across all three CS branches; MCQ structures pass (20 Communication, 25 Hardware, 20 Processor questions); subnet and logic-gate calculations spot-check correctly. Workshop suites pass 371/371 and current Paper 2 notes parse sweep passes 191/191 program/expression cases (175 + 13 + 3), with 31 intentionally excluded fragments. The extraction includes both backtick and tilde fences; 222/222 text code blocks and 14/14 Mermaid diagrams match HTML in order.
- Read-only live Supabase reconciliation: project healthy; CS migration 20261202150726 applied; eight CS tables have RLS and owner-scoped CRUD policies; shared profiles and auth sign-up trigger exist. Direct schema query confirms paper-record columns match the migration and sync payload. No database writes or migration operations were performed.
- The product branches are still not merged. Browser QA remains deferred until after merge. The AI-team operating-handbook branch is separate documentation scope and should not be merged into the product without a separate explicit scope decision.


### 4 December 2026 — Current branch and documentation integration map

| Branch | Ahead of main | Behind main | Scope |
|---|---:|---:|---|
| cs/notes-quality-upgrade | 145 | 0 | Paper 1 CS chapters, dashboard and shared sync fixes |
| cs/paper2-notes | 659 | 0 | Canonical Paper 2 notes/research plus shared CS integration |
| cs/pseudocode-workshop | 763 | 0 | Workshop lexer/parser/semantic analyser/tests plus Paper 2 content now synchronized |
| ai-team/operating-handbook | 103 | 0 | Workflow documentation and archived prior AI-team plan; no product code |

**Verified convergence:** app.js, sync.js, chapter.js, communication.js, hardware.js and processor-fundamentals.js have identical blobs across the three product branches. All five CS pages pin Supabase JS 2.120.0 with config → SDK → sync script order. Sections 9–12 HTML and Markdown notes are identical across the Paper 2 notes and workshop branches, including the latest Section 11 examiner-report additions. The 2023–2025 examiner-report trend audit is also synced to both branches. The migration, config.js and source README are identical across the product branches.

**Documentation conflict resolution proposal (not executed):** take the current 4 December CHATGPT_HANDOVER.md and branch integration plan from cs/paper2-notes as the active checkpoint. Bring in STUDYHUB-WORKFLOW/README.md and CLAUDE_GUIDE.md from ai-team/operating-handbook as current independent-assistant instructions. The AI branch's 3 December CHATGPT_HANDOVER.md contains stale product status and must not replace the newer handover. STUDYHUB-AI/ is explicitly marked archived; preserve it as historical reference if desired, but never treat its old Cursor/AlphaCode orchestration as active instructions. No merge or file deletion is authorized by this plan.

**Remaining gates:** finish source/content audits and review partial PR/SEM coverage rows; prepare explicit merge order and conflict list; owner approves merge; then merge product branches and current workflow docs with history preserved; only after merge run side-by-side browser QA. No deployment or database migration is part of this sequence without separate approval.


### Latest audit continuation — 4 December 2026

- Paper 2 Sections 9–12: 103 original practice-question headings (15/31/26/31); 222/222 Markdown text fences match the corresponding HTML PRE blocks after entity decoding; all four HTML pages have zero duplicate IDs and broken local anchors.
- The 2023, 2024 and 2025 May/June Paper 22 examiner reports were rechecked against the notes. Section 11 received explicit examples for Boolean operand errors, EOF loop bounds, LENGTH on arrays, 2D indexing, OUTPUT separators, multiplication notation and Insert-specific function substitutions. Markdown and HTML were updated together.
- The latest Section 11 Markdown/HTML and the examiner-report trend audit were synchronized from `cs/paper2-notes` to `cs/pseudocode-workshop`. The eight Section 9–12 Markdown/HTML files and the trend audit now have matching blobs across those two branches. The workshop branch retains its own parser/lexer/semantic source and tests.
- PR01–PR68 exact named-test traceability was added on the workshop branch. All 68 production rows have 195 exact references; a source check found zero unmatched references and zero duplicate test names. Duplicate test labels were renamed without changing test bodies or counts. The existing 371/371 execution record predates those label-only edits; no CI run was returned for them.
- Current comparison against main: `cs/notes-quality-upgrade` 147 ahead / 0 behind; `cs/paper2-notes` 669 ahead / 0 behind; `cs/pseudocode-workshop` 768 ahead / 0 behind; `ai-team/operating-handbook` 103 ahead / 0 behind. The production baseline remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- No merge, rebase, deletion, force update, deployment or database mutation was performed.


**Comparison timing note:** these counts were captured on 4 December 2026 after the latest audit commits. Counts are snapshots, not invariant branch metadata.


### Latest continuation checkpoint — 4 December 2026, after pseudocode/semantic source audit

Current live comparisons with `main`:
- `cs/notes-quality-upgrade`: **148 ahead / 0 behind**
- `cs/paper2-notes`: **671 ahead / 0 behind**
- `cs/pseudocode-workshop`: **777 ahead / 0 behind**
- `ai-team/operating-handbook`: **103 ahead / 0 behind**

Pseudocode workshop source changes on `cs/pseudocode-workshop`:
- Added 7 parser/lexer regression definitions: negative INTEGER constant, ASCII digit boundary acceptance, non-ASCII numeral rejection, assignment continuation after arrow, multiline ARRAY bounds, multiline procedure parameters, multiline built-in function arguments.
- Added 7 semantic regression definitions: FOR control-variable/start/end/STEP type and negative STEP acceptance (4); division INTEGER/INTEGER REAL result, DIV/MOD INTEGER result, MOD rejects REAL operand (3).
- No production lexer/parser/analyser implementation was changed.
- Current test definitions: lexer **83**, parser **128**, semantic **174** (**385 total**). Last recorded executed baseline remains 81/81, 123/123 and 167/167 (**371 total**). Fourteen new tests are not yet executed. Do not claim a fresh 385/385 pass.
- Static source checks confirm unique test names in all three files and balanced delimiters. These checks do not replace JavaScript execution.
- The latest queried GitHub Actions workflow-run list was empty for the new commits. A Vercel status check on an earlier documentation commit returned a build-rate-limit/upgrade failure; that is not a test result. Latest combined status query returned no statuses.
- PR04 and PR16 coverage notes were updated. PR16 tests exercise the public tokenizer's ASCII digit boundaries without exporting its private helper. PR19 gained four parser-level multiline cases; broader wrapping coverage remains partial.
- Semantic coverage matrix corrected SEM09's stale parser-test TODO; added SEM12 tests; strengthened SEM01/SEM03 evidence; clarified SEM25/SEM26/SEM28 routine/interprocedural static file-flow status. Runtime behaviour remains unimplemented.
- PR01–PR68 traceability remains 68 productions / 195 exact named references. The exact-name reference audit should be rerun after any future test renames or additions; the current new tests are not yet added to all relevant appendix references.
- No merge, rebase, branch deletion, force update, deployment, production promotion or database write was performed.

Next work:
1. Add the seven new PR/PR19 test names to the exact named-test traceability appendix, then rerun the reference/uniqueness audit.
2. Continue SEM01–SEM53 row-by-row evidence review, especially any static claims without positive/negative named cases; keep runtime-pending rows explicitly separate.
3. Obtain a genuine execution path for the expanded suites before calling them passed. Do not treat a Vercel build-rate-limit failure as evidence about test correctness.
4. Reconcile the workshop and Paper 2 research logs without overwriting either history; continue Paper 1 Chapters 1–4 content/source audit.
5. Only prepare merge order/conflict resolution; do not merge or deploy without owner approval. Browser acceptance remains deferred until an approved integration branch and fresh preview exist.


### Latest traceability refresh and live branch snapshot — 4 December 2026

- PR01–PR68 appendix refreshed after the new tests: **68/68 production rows**, **205 exact test-name references**, **163 unique referenced names**, zero unmatched references. Repeated references are intentional where a single test supports multiple productions. All **385** current test names are unique. This appendix is not an exhaustive index of every test; 222 test names are not separately listed.
- New PR04/PR16/PR19 names are now included in the exact-name appendix. The 14 newly added tests remain unexecuted.
- Latest branch comparisons with main: Paper 1 `148/0`, Paper 2 `673/0`, workshop `779/0`, AI handbook `103/0` (ahead/behind).
- No workflow runs were returned for the new test commits. A Vercel build-rate-limit failure on an earlier documentation commit is not a test failure or a test pass. The current expanded suites have not been executed.
- No merge, rebase, deletion, force update, deployment, promotion or database mutation was performed.


### Research-log reconciliation — 4 December 2026

The two `cs/paper2/RESEARCH.md` files are materially different histories and must not overwrite one another:
- Canonical Paper 2 log on `cs/paper2-notes`: blob `d7846744af976135120b92737757ac4484ad06c8`, 120,148 characters, begins at Section 40 and carries the later Paper 2 / Paper 1 audit continuation.
- Cumulative research log on `cs/pseudocode-workshop`: blob `894e6ce09c8fda63c93a1f99054a777e28f031e0`, 195,932 characters, begins with the original Paper 2 scope/research baseline and preserves the earlier numbered research history plus later updates.
- Preserved the workshop-branch source verbatim on `cs/paper2-notes` as `cs/paper2/RESEARCH_WORKSHOP_SNAPSHOT_2026-12-04.md`. Its archival header records the source branch/blob and warns that historical status statements are superseded. Verification confirms the snapshot body is byte-for-byte identical to the source file. The canonical `RESEARCH.md` was not changed.
- Future integration should keep the canonical Paper 2 log and archived cumulative snapshot distinct; do not concatenate blindly or replace either file. If later synthesis is needed, create a separate index/summary with links to both histories.

Latest live branch comparisons: Paper 1 148/0, Paper 2 676/0, workshop 779/0, AI handbook 103/0 (ahead/behind main). No merge or deployment.


### Paper 1 Chapter 1 and cross-chapter objective alignment — 4 December 2026

- Audited Chapter 1 practice and tools: 15 MCQs, 13 structured answers / 48 marks; answer-index and mark-allocation data-shape checks passed. Reviewed calculations and tool logic for base conversion, minimum width, BCD, character/UTF-8, two's complement, signed arithmetic, bitmap, sound, RLE and representation choice.
- Chapter 1 static wiring: 74 IDs, no duplicates, 12 local anchors/no broken anchors, 45 literal JS DOM references all resolve, 22/22 controls are label-wrapped.
- Cross-chapter audit found stale dashboard Communication objective wording for CSMA/CD and minor wording drift. Updated `cs/app.js` and `cs/communication.js`; the objective descriptions now match the chapter scripts exactly for all 62 outcomes (17/15/13/17).
- Dashboard lab registries match chapter tool IDs (9/9, 11/11, 8/8, 11/11). All four pages have zero duplicate IDs, broken anchors or unresolved literal JS DOM references; 65/65 form controls are label-wrapped.
- Synced the shared dashboard and Communication updates to all three product branches. Verified identical blobs across all three for `app.js`, `communication.js`, `chapter.js`, `hardware.js`, `processor-fundamentals.js` and `sync.js`.
- These are source/content/static checks, not browser, screen-reader, end-to-end cloud-sync or fresh runtime acceptance. No merge/deployment/migration/production change.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 682/0, workshop 781/0, AI handbook 103/0 (ahead/behind).



### Successful automated pseudocode regression — 4 December 2026

- Added `.github/workflows/pseudocode-workshop-tests.yml` on `cs/pseudocode-workshop`. It is scoped to that branch, relevant pseudocode JS paths, PRs targeting main, and manual dispatch. Uses `actions/checkout@v7.0.1`, `actions/setup-node@v7.2.0`, Node 20.20.2 and no third-party test framework.
- First run exposed a faulty test assertion (it inspected the declaration instead of the following assignment) and a runner assumption about the different suite `failed` return shapes. Fixed both; no production lexer/parser/analyser implementation change was needed.
- Successful run **47348907907**, job `regression`, tested source commit `c25e28c643cd180deab3e892fe9a1694a18ce433`: lexer **83/83**, parser **128/128**, semantic **174/174**; **385/385 passed, zero failures**. Later commits on the workshop branch changed documentation only, so the tested source/test inventory remains current.
- The 385 pass is direct regression execution, not browser QA, interpreter runtime, virtual/physical file I/O or debugger validation.
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **684/0**, workshop **788/0**, AI handbook **103/0** (ahead/behind).
- No merge, rebase, branch deletion, force update, deployment, promotion or database write.



### Latest workshop source verification — 4 December 2026

- Current regression inventory: lexer 83, parser 128, semantic 186 (**397 total**); all names unique.
- Successful CI run **47349925175**, source commit `2879150d12feaee659ea3afbd317181e531b63f0`: 83/83 lexer, 128/128 parser, 186/186 semantic; **397/397 passed, zero failures**.
- Re-fetched the six lexer/parser/semantic implementation and test files at the tested commit and current workshop branch head; all six blobs are identical. Subsequent changes were documentation only.
- Added SEM33 constant-bound test; SEM43 forward procedure/function calls; SEM21/38 BYVAL/BYREF mode switching; SEM30 core built-in type/arity edge cases. PR01–PR68 appendix remains 68 rows, 205 references, 163 unique referenced names, zero unmatched.
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **686/0**, workshop **802/0**, AI handbook **103/0** (ahead/behind).
- This does not implement runtime interpreter, real file I/O, debugger, UI, or browser acceptance. No merge, deployment, promotion or database write.



### Latest SEM39 and Cambridge authority refresh — 4 December 2026

- Added SEM39 coverage for routine-local constants (visible in their own routine and isolated from another routine) and global constants (visible in routines). Same-name shadowing and nested-block scope remain unresolved because the guide does not define those policies.
- Latest regression inventory: lexer 83, parser 128, semantic 189 (**400 total**); all 400 names unique.
- Successful CI run **47350435770**, tested source commit `2410109edd9115906ed36b0a7e4dfb32abbf4121`: **400/400 passed, zero failures**. All six implementation/test blobs match between tested commit and current workshop branch head; subsequent changes were documentation-only.
- PR01–PR68 appendix remains 68 production rows, 205 exact references, 163 unique referenced names, zero unmatched references.
- Official Cambridge source refresh: current 2027–2029 syllabus PDF change-history page says Version 3 (October 2026), with only a page-43 weblink update. Its cover and separate update notice still display Version 2; record this metadata inconsistency. The 2027–2029 Pseudocode Guide remains Version 1 (September 2024). The syllabus's Paper 2/4 scope is unchanged.
- PR19 line-wrap positions are implementation robustness tests, not explicit Cambridge grammar requirements; the guide only says continuation lines align and are unnumbered.
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **689/0**, workshop **807/0**, AI handbook **103/0** (ahead/behind).
- No merge, rebase, deletion, force update, deployment, promotion or database mutation.



### Latest SEM34 and source-parity checkpoint — 4 December 2026

- Added SEM34 compatibility tests for 2D arrays with equal dimension sizes but different lower bounds, and arrays of the same declared record type.
- Current test inventory: lexer 83, parser 128, semantic 191 (**402 total**); all names unique.
- Successful CI run **47350799688**, source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`: **402/402 passed, zero failures**.
- Re-fetched all six lexer/parser/semantic implementation and test files at the tested commit and current workshop branch head; all six blobs match exactly.
- SEM34 matrix now covers equal-size arrays despite different lower bounds, dimension/size/type mismatch, same/different record types and arrays of same/different record types. Runtime copy semantics remain unimplemented.
- Cambridge authority note: current 2027–2029 syllabus PDF change-history says Version 3 (October 2026), only a page-43 weblink update; cover and separate update notice still say Version 2. Record metadata inconsistency. Pseudocode Guide remains Version 1 (September 2024).
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **691/0**, workshop **811/0**, AI handbook **103/0** (ahead/behind).
- No merge, rebase, branch deletion, force update, deployment, promotion or database write.



### Latest Insert-signature and 405-case checkpoint — 4 December 2026

- Added three SEM50 tests for registered `MONTH(DATE) RETURNS INTEGER`: wrong argument type, wrong argument count, and return-type assignment enforcement.
- Current named test inventory: lexer 83, parser 128, semantic 194 (**405 total**), all names unique.
- Successful CI run **47351363821**, tested source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`: **405/405 passed, zero failures**. All six lexer/parser/semantic implementation and test blobs match the current workshop branch head; later commits changed documentation only.
- PR01–PR68 appendix remains 68 rows, 205 exact references, 163 unique referenced names, zero unmatched.
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **695/0**, workshop **817/0**, AI handbook **103/0** (ahead/behind).
- Runtime date-function evaluation and loading metadata directly from active exam Inserts remain unimplemented. No merge, deployment, promotion or database write.



### Insert registry audit and latest branch snapshot — 4 December 2026

- SEM49/SEM51/SEM52 evidence was reconciled against the actual semantic tests. Existing tests cover valid Insert registration, malformed metadata, missing fields, invalid return/parameter types, union parameters, core-function override protection, custom LEFT registration, and return-type enforcement. Remaining work is automatic loading of the active paper's Insert metadata and a full per-paper signature catalogue.
- Latest source/test inventory remains lexer 83, parser 128, semantic 194 (**405 total**), all names unique; latest successful run **47351363821** passed 405/405. No source/test changes occurred in the registry evidence reconciliation.
- Latest branch comparisons with main: Paper 1 **150/0**, Paper 2 **698/0**, workshop **819/0**, AI handbook **103/0** (ahead/behind).
- The Cambridge syllabus PDF's Version 3 (October 2026) change-history note and Version 2 cover/update-notice inconsistency remain recorded. The Pseudocode Guide is Version 1.
- No merge, rebase, deletion, force update, deployment, promotion or database mutation.



### Final live branch snapshot and next gates — 4 December 2026

The latest comparison immediately before this checkpoint showed Paper 1 150/0, Paper 2 700/0, workshop 819/0 and AI handbook 103/0 (ahead/behind main). This checkpoint adds two commits to Paper 2; expected post-checkpoint snapshot: **150/0, 702/0, 819/0, 103/0**.

Current verified workshop state: 405 named tests (83 lexer, 128 parser, 194 semantic), all unique; successful CI run `47351363821` passed 405/405 at source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`. Six implementation/test blobs match the current workshop branch. PR01–PR68 map: 68 rows, 205 exact references, 163 unique referenced tests, zero unmatched.

Next source gates:
1. Continue SEM48/SEM50/SEM52 review and keep static-analysis evidence separate from runtime work.
2. Integrate actual active exam Insert metadata only from verified paper-specific source material.
3. Finish remaining Paper 1 examiner-style spot checks and cross-chapter/dashboard regression.
4. Only then prepare conflict-aware merge order; no merge/deployment without explicit owner approval. Browser acceptance remains deferred.

No production code deployment, database mutation, merge, rebase, force update or branch deletion was performed.


### Latest workshop checkpoint — 409-case SEM48 pass — 4 December 2026

The workshop branch now has 409 named tests: lexer 83, parser 128, semantic 198. CI run `47355445294` passed **409/409** at source commit `5709a07eb2a14e25d5e3c85a204751941359b634`. All test names are unique and all six lexer/parser/semantic implementation and test blobs match the tested commit and current branch head. Four SEM48 regressions cover guaranteed REPEAT execution and the non-guaranteed execution of WHILE/FOR. The initial FOR test fixture used the wrong assignment arrow and was corrected; no analyser source change was needed.

Updated SEM24/SEM48 coverage and the workshop traceability/research records. PR01–PR68 remains 68 productions, 205 exact references, 163 unique names, zero unmatched. Branches remain separate and unmerged. Continue Paper 1 Chapters 2–4 examiner-style review, dashboard backup/progress edge checks, and only source-grounded Insert metadata integration. Browser acceptance remains deferred; no merge/deployment without approval.


### Paper 1 audit and retry fixes — 4 December 2026

The Chapter 2–4 content/structure review found 65 MCQs with valid four-option answer data and explanations, plus 41 structured questions (Communication 12, Hardware 16, Processor Fundamentals 13; labelled marks 50/70/58). Objective/code counts align (15/13/17), anchors and IDs are clean, JS element references resolve, and controls are accessible. Two retry UX/data issues were fixed: communication quiz updates now preserve unanswered old misses, and dashboard retry links for chapters 2–4 now open their actual chapter quiz rather than the Chapter 1-only generic bank. Shared JS parity is restored across all three product branches. CI run `47356941245` passed all CS JS syntax checks and 409/409 pseudocode tests. Refresh live branch counts; do not merge or deploy without owner approval.


### Insert source availability check — 4 December 2026

The full current Paper 2 branch tree contains 276 paths and no PDFs or exam/Insert source files. Code search did not identify a verified paper-specific Insert signature catalogue. Automatic Insert metadata loading therefore remains blocked on source material; do not guess function availability or signatures. Keep metadata injection explicit and add exact per-paper fixtures only from a real Insert.


### Transactional backup and Paper 1 inventory audit — 4 December 2026

- Added a shared `cs/backup.js` helper and `cs/backup-tests.js` across all three active CS branches. Restore now validates the complete allowlist before mutation, snapshots the existing local values, writes and verifies the replacement, and restores the previous values if any write or verification fails. The regression suite covers invalid payloads, unknown keys, malformed progress, oversized notes, successful replacement, quota-style write failure and read-back verification.
- Added `ASPSync.runLocalTransaction` so a restore is observed as one final local-state change. Intermediate clear/write states are suppressed from the sync observer; the final state is reconciled once, avoiding dirty-queue artefacts from a partially applied restore.
- Clarified the dashboard wording: clearing local progress does not delete the signed-in account copy, which may sync back. Backup import replaces local state and is queued for cloud sync when signed in.
- Added `cs/paper1-audit-tests.js` and a CI step that parses the literal chapter question arrays. It checks all MCQ counts, four-option structures, answer indexes, explanations, structured-question counts, mark labels and totals.
- Corrected the stale Paper 1 inventory statement: the actual source contains **65 MCQs and 41 structured questions**, not 47. Breakdown: Communication 20/12/50 marks; Hardware 25/16/70 marks; Processor Fundamentals 20/13/58 marks.
- CI run `47359717623` passed JavaScript syntax checks, pseudocode suites **409/409** (83 lexer, 128 parser, 198 semantic), backup restore tests **9/9**, and **115 Paper 1 source-audit checks**. This run used workshop commit `2b73c4d0c442ce5db38193b5f0c59b45e787c218`.
- Paper-specific Insert metadata remains blocked until verified exam/Insert source files are present. No function signatures have been invented.
- Browser acceptance remains a separate pending gate. No merge, rebase, deployment, database mutation, force update or branch deletion.


### Live branch snapshot after external main update — 4 December 2026

A fresh comparison shows that `main` advanced independently by one commit, `7acf28ecaa80424afedb1d99f29539daf46dbb1a` (Physics Chapter 4: Circular measure). None of the working branches includes that commit yet. Current ahead/behind counts are Paper 1 **164/1**, Paper 2 **723/1**, workshop **839/1**, AI handbook **103/1**. This is an external main-branch change, not a merge performed during this audit. Do not rebase or merge it automatically; assess the Physics-only change during the eventual integration plan.


### Continued dashboard and Paper 1 audit — 4 December 2026

- Hardened dashboard reads against malformed localStorage root values and malformed nested quiz/retry records. Invalid status values now fall back to “Not started”; dashboard history/bookmark/paper/worksheet renderers skip malformed entries; quiz retry and completion paths repair malformed chapter records before updating them.
- Extended backup validation beyond top-level shape: nested quiz/retry record fields, string arrays, finite non-negative counters, bounded strings, total serialized size, nesting depth, collection sizes and prototype-sensitive keys are checked before any localStorage mutation. Added tests for malformed quiz history/retry records, valid history, total-size limits and the explicit warning when rollback cannot be verified.
- Added one IPv6 MCQ and one 3-mark structured question to Communication after the 2027–2029 syllabus review showed the chapter question bank had no direct IPv6 practice. Inventory is now **66 MCQs, 42 structured questions and 181 labelled structured marks** across Communication 21/13/53, Hardware 25/16/70 and Processor Fundamentals 20/13/58.
- Shared app.js, backup.js, backup-tests.js, communication.js and paper1-audit-tests.js blob hashes match across all three active CS branches.
- The latest workshop CI run 47366437858 was still pending when this note was written. Do not describe the latest changes as CI-verified until the run completes. The preceding successful run 47365730258 passed 409/409 pseudocode tests, 14/14 backup tests and 115 Paper 1 audit checks; it predates the IPv6 and final validation additions.
- Current branch comparisons against main: Paper 1 172/1, Paper 2 733/1, workshop 848/1, AI handbook 103/1 (ahead/behind). The one-behind state is the independent Physics Chapter 4 commit on main; do not merge/rebase automatically.
- No merge, rebase, deployment, database mutation, force update or branch deletion. Browser acceptance and source-grounded Paper 2 Insert integration remain outstanding.


## Continued CS audit checkpoint — 4 December 2026

- **Canonical hosting update from owner:** GitHub Pages URL is `https://jalal2431.github.io/StudyHub/`, with publishing source selected as `main`. Owner reports adding the new GitHub Pages redirect URL in Supabase Auth and retaining the previous redirect URL. The exact Site URL and full redirect allow-list have not been independently read back. Owner confirms Claude's Mathematics Chapter 4 push is now live on the site.
- **Main branch:** latest observed `main` head is `88b61bbf39169798fdbffbbb44c12c283aa76dfa`. The active CS branches are 2 commits behind main; do not merge/rebase yet. The independent main commits include the owner-confirmed Chapter 4 release and the newer hosting documentation state; inspect both during final integration.
- **Paper 1 source expansion on `cs/pseudocode-workshop`:** current inventory is 98 MCQs, 68 structured questions and 286 labelled practice marks across Information Representation, Communication, Hardware and Processor Fundamentals. Added targeted practice for network interface hardware, WAP/bridge/repeater roles, thick clients, cloud trade-offs, transmission media, PSTN/dedicated/cellular access, RAM/ROM, sensor types, all six logic gates, ALU/CU/IAS, bus roles, VGA and register-transfer notation.
- Added `cs/paper1/coverage-audit.md`. It explicitly records that current Paper 1 development covers sections 1–4 only; sections 5–8 are still outstanding, so the project must not be described as full Paper 1 coverage.
- Extended `cs/paper1-audit-tests.js` to include the object-based Chapter 1 bank in `cs/chapter.js`, as well as the array-based banks. Latest Paper 1 audit: **174 structural checks passed**.
- **SEM extra-argument analysis:** `cs/paper2/pseudocode-semantic-analyser.js` now semantically inspects surplus arguments after reporting an arity mismatch, so undeclared identifiers or invalid nested expressions in extra arguments are not silently skipped. Added function and procedure regressions. Semantic suite is now 200 tests.
- **Local sync resilience:** `cs/sync.js` now safely maps malformed local-storage roots and nested records, ignores invalid chapter/status values, validates quiz/history/bookmark/paper rows, and avoids startup ID repair crashing on malformed paper entries. Added `cs/sync-tests.js` with four VM-based regression cases. Numeric strings entered in paper-record forms are retained as numeric marks during cloud mapping.
- **Latest successful CI:** workshop commit `4197fbefb25afc9928e22f47590d29d447e923e7`, workflow run `47374729908`: lexer 83/83, parser 128/128, semantic 202/202 (413/413 total); transactional backup suite passed; four sync-state tests passed; Paper 1 source audit 174 checks passed.
- The failed run on the immediately preceding commit `cc231a6a4dcaeb1add78a1d239579397b0faa82c` exposed an over-escaped digit-validation regex in the new numeric-string handling. It was corrected in `4197fbefb25afc9928e22f47590d29d447e923e7`, and the full workflow passed. The earlier malformed-test-fixture syntax failures were also corrected before the latest green run; no known failing test remains at the verified head.
- **No deployment, preview deployment, merge, rebase, production DB change, Pages setting change, Supabase setting change, Vercel setting change, force update or branch deletion was performed by ChatGPT.** Continue isolated work. Because Pages publishes from `main`, any merge/push to main is a public release and requires explicit owner approval.
- Remaining high-priority work: independent item-by-item examiner review of the 97/65 Paper 1 bank; complete Paper 1 sections 5–8 or clearly scope the product as chapters 1–4; continue Paper 2 semantic/Insert integration review using only authentic Insert material; deeper sync retry/concurrency review; browser/mobile acceptance; and final branch reconciliation including the two newer main commits.


## Paper 1 audit strengthening — 4 December 2026

- The Paper 1 structural audit now checks duplicate MCQ prompts and duplicate structured-question prompts within each chapter bank.
- It also verifies that all four options in every MCQ are non-empty and unique after normalisation. The normaliser preserves negative signs so mathematically distinct choices such as `3 + 2` and `−3 + 2` are not treated as duplicates.
- Latest verified run: **279 Paper 1 source-audit checks passed**, workflow `47375550879`, workshop commit `755ca2fbf88f77aa083fc424b6d0d7697acbfcc4`. The same run passed 411/411 lexer/parser/semantic tests, the transactional backup suite and all four sync-state tests.
- Coverage inventory remains 97 MCQs, 65 structured questions and 275 labelled practice marks across Chapters 1–4 only. This is still not complete Paper 1 coverage because syllabus sections 5–8 remain outstanding.
- Updated `cs/paper1/coverage-audit.md` on `cs/pseudocode-workshop` at commit `c51b020e122cbb6926a5fee88573ea0b14ca6984`.


## Sync conflict-resolution follow-up — 4 December 2026

- A source review found a guest-import edge case: in `pull(importMode)`, when an account already had a cloud row, the cloud row was selected but a stale local dirty-delete entry could remain. The subsequent flush could then delete the account row, contradicting the documented cloud-wins-on-collision rule.
- Added `chooseImportRow` to make the import resolution explicit: cloud row wins and stale dirty operation is cleared; local-only row is queued for upsert; a key absent from both sides has no stale dirty operation.
- Added a fifth VM-based sync regression test covering cloud-wins over a stale delete, local-only guest import and removal of stale absent keys.
- Latest workshop code commit: `c6e7ab03e0ab0ec970f2164092ba17dd4a4509c9`.
- Latest complete CI: workflow `47376255446`, success. Lexer 83/83, parser 128/128, semantic 200/200 (411/411 total); 19 backup tests passed; 5 sync resilience tests passed; 279 Paper 1 source-audit checks passed.
- The official-guide/active-Insert boundary and surplus-argument analysis were documented on the workshop branch in `pseudocode-semantic-coverage.md` and `pseudocode-semantic-analysis-design.md` at commit `99cfe3c748637bfff1a691eb233b970b452a04ee`.
- Current branch comparison at this checkpoint: `cs/pseudocode-workshop` 866 ahead / 2 behind `main`; `cs/paper2-notes` 737 ahead / 2 behind; `cs/notes-quality-upgrade` 172 ahead / 2 behind. `main` remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No merge, rebase, deployment, Pages publication, Supabase setting change, production DB change, Vercel setting change, force update or branch deletion occurred.


## Local restore and clock-independent sync conflict hardening — 4 December 2026

- A further source audit found that `applyRows()` used storage wrappers that silently swallowed browser storage failures. It now snapshots all synced local keys, applies the cloud state under observer suppression, verifies every write/removal, and restores the previous state if any operation fails. If rollback cannot be verified, the surfaced error is explicitly critical and tells the user not to close the page before exporting/copying remaining visible progress.
- Added VM tests for a recoverable mid-restore write failure, a rollback-verification failure, correct preference serialization and removal of omitted preferences.
- Another issue: local dirty timestamps were compared directly with database `updated_at`. The CS migration's update trigger sets `updated_at := now()` on the database, so a device clock behind the server could make a newer local edit look older and cause it to be discarded.
- Replaced client/server clock comparison with per-row server-version baselines. The last exact server `updated_at` value is stored in local metadata; a dirty edit carries the baseline version observed when it began. A dirty local row is preserved if the cloud version is unchanged; a genuinely changed cloud version wins; an unknown baseline defaults to the existing account row. The exact timestamp string is retained (including sub-millisecond precision).
- Successful upserts now request returned rows and require complete server-version metadata before the dirty queue is cleared. Account switching clears in-memory version metadata, and deleted/unreferenced version entries are pruned.
- Added regressions for server-clock-ahead behaviour, remote-version changes, unknown baselines, restore rollback and preferences. This is still local/CI-only; no live account or database data was touched.
- Latest workshop commit: `45a0c511d8608380b37cc41befcca68ec29196ce`.
- Latest successful CI: [workflow 47378050780](https://github.com/jalal2431/StudyHub/actions/runs/47378050780). Lexer 83/83, parser 128/128, semantic 200/200 (411/411 total); backup suite passed; sync resilience suite passed; Paper 1 structural audit 279 checks passed.
- Current branch comparison to `main`: workshop 874 ahead / 2 behind; Paper 2 738 ahead / 2 behind; notes-quality 172 ahead / 2 behind; operating-handbook 103 ahead / 2 behind. `main` remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No merge, rebase, deployment, Pages publication, Supabase change, production DB change, Vercel setting change, force update or branch deletion occurred.


## One’s-complement question coverage — 4 December 2026

- Cross-checked Information Representation against Cambridge syllabus 9618 (2027–2029), section 1.1. The teaching page already explained one’s complement and two’s complement, but the practice bank had no direct one’s-complement question.
- Added a direct 8-bit one’s-complement MCQ for −13 (answer `11110010`) and a 3-mark structured question testing representation, range (−127 to +127) and the distinction from two’s complement.
- Added explicit source-audit assertions for the answer and range so future edits cannot silently change the targeted key facts.
- Updated inventory: Information Representation 16 MCQs / 14 structured / 51 marks; all four banks total **98 MCQs / 66 structured / 278 labelled practice marks**.
- Latest verified CI: workflow `47378622646`, success; 411/411 lexer/parser/semantic tests, 19 backup tests, 12 sync tests and **288 Paper 1 source-audit checks**.
- Latest workshop commit: `8c2a7c5aa0dcab46551db6a26031eee14a0c5f83`.


## File-flow control-flow edge cases — 4 December 2026

- Source review found that the file-lifecycle pass continued analysing a `REPEAT` condition and following statements even when every path through the loop body returned. This contradicted the existing return-path proof that `REPEAT` executes at least once. The file-flow pass now terminates the enclosing block when the body is guaranteed to return, skipping unreachable condition and subsequent file operations.
- Added a regression where an unconditional return inside `REPEAT` makes both an `EOF` condition and later `OPENFILE` unreachable.
- A second edge case: a literal `WHILE FALSE` cannot execute its body. The file-flow pass previously merged the unreachable body into the state and could report a false open-file conflict later. It now skips the body after analysing the literal condition.
- Added a regression proving that a file can be opened/read/closed after a constant-false loop whose body contains an unreachable open.
- Latest workshop commit: `ef64f2642ba3cf312d7a11ec7129034b59382c42`.
- Latest successful CI: workflow `47379234953`: lexer 83/83, parser 128/128, semantic **202/202** (413/413 total), 19 backup tests, 12 sync tests and 288 Paper 1 structural checks.
- Current branch comparisons to main: workshop 878/2; Paper 2 740/2; notes-quality 172/2; operating-handbook 103/2. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.


## Processor Fundamentals syllabus gap closure — 4 December 2026

- Cross-check against Cambridge 9618 syllabus 2027–2029 section 4.2 showed that the chapter checklist mentioned instruction groups, but the practice bank did not directly test classification into the five groups.
- Added a 5-mark structured question classifying `LDD`, `IN`, `ADD`, `JPE` and `CMP` as data movement, input/output, arithmetic, conditional control flow and compare instructions. The opcodes and group names are grounded in the official syllabus instruction-set table.
- Section 4.3 specifies left and right logical, arithmetic and cyclic shifts. Existing practice concentrated on right shifts, so added a structured question comparing logical-left and cyclic-left results.
- Added explicit source-audit assertions for both new questions and key expected results.
- Processor Fundamentals inventory is now 26 MCQs / 17 structured questions / 75 labelled marks. Four current banks total **98 MCQs / 68 structured questions / 286 labelled practice marks**.
- Latest workshop commit: `27215ac75ba6aee1722eac3c00816a2d47e22715`.
- Latest successful CI: workflow `47379543718`: lexer 83/83, parser 128/128, semantic 202/202 (413/413 total), 19 backup tests, 12 sync tests and **290 Paper 1 structural checks**.


## Hosting documentation and main-branch integration audit — 4 December 2026

- The canonical GitHub Pages host is confirmed as `https://jalal2431.github.io/StudyHub/`, publishing from `main`. The owner reports the new URL is in Supabase Auth Redirect URLs and the old Vercel redirect remains. Do not infer that the Supabase Site URL changed.
- Updated the isolated workshop branch's `CLAUDE.md`, `PLATFORM.md`, `source/cs/README.md` and `cs/paper2/RESEARCH.md` to reflect the GitHub Pages host, public repository, existing eight `cs_*` tables, partial Paper 1 scope, active Paper 2 work and no-deployment/no-main-push approval boundary. The old Vercel preview notes in the long Paper 2 research log are explicitly marked historical.
- These documentation edits are on `cs/pseudocode-workshop` only; `main` has not been changed or published by ChatGPT.
- Inspected the two main-only commits that active CS branches are behind:
  - `7acf28ecaa80424afedb1d99f29539daf46dbb1a`: Claude's Maths Chapter 4 Circular Measure release, adding the chapter page, tools, question banks, tests and Maths source updates. Owner confirms it is live.
  - `88b61bbf39169798fdbffbbb44c12c283aa76dfa`: host documentation update in `CLAUDE.md` and `PLATFORM.md`.
- Integration must preserve the main-only Maths Chapter 4 files and updates to `index.html`, `about.html`, `maths/index.html`, `maths/tools_cm.js`, Maths source/data/tests, plus the corrected hosting docs. The CS branches still contain the pre-Chapter-4 portal/about copy, so blindly replacing these shared files during a future merge would regress the live Maths status. No merge/rebase was done.
- Latest workshop code/test commit: `dd467ec092d13dee21cbf8f2c3617c530cb30b7b`; latest workshop documentation commit: `2cbd3426758faf88c836fc0b0f5befe6efd317af`.
- Latest CI after code changes: run `47379739881`, success — lexer 83/83, parser 128/128, semantic 202/202 (413 total), backup 19, sync 12, Paper 1 structural audit 290. Later changes were documentation-only.
- Current branch comparisons: workshop 882 ahead / 2 behind main; Paper 2 742/2; notes-quality 172/2; operating-handbook 103/2. Recheck before final integration.
- No Pages publication, Vercel deployment, merge, rebase, Supabase setting change, production DB mutation, force update or branch deletion occurred.


## WHILE condition side-effect analysis — 4 December 2026

- Further Paper 2 file-flow review found that a WHILE condition is evaluated before each iteration, but the static file-state pass previously analysed only the first evaluation. If the condition called a function with file side effects, later effects could be missed.
- The analyser now re-evaluates the condition in the post-body state, while retaining the constant-false short-circuit. Added FILECALL32 regression for repeated condition side effects.
- The preceding two fixes are also retained: FILECALL30 stops after a REPEAT body guaranteed to return; FILECALL31 skips unreachable bodies of literal WHILE FALSE loops.
- Latest semantic suite: **203/203**. Latest complete CI run `47380430904`: lexer 83/83, parser 128/128, semantic 203/203 (414/414 total), 19 backup tests, 12 sync tests, 290 Paper 1 structural checks. All passed.
- Latest workshop code commit: `be1a32abb65ad0abaf67c559744d6d457ea90da4`; latest semantic design/coverage documentation commit: `e59bb12460784455c248335de4d5e61ebf68aab0`.
- Hosting docs on workshop branch were updated at `e3e8bcc606c6d38d57b23b1c180c28eebb3fb646` and `2cbd3426758faf88c836fc0b0f5befe6efd317af`.
- Current branch comparisons: workshop 884/2; Paper 2 743/2; notes-quality 172/2; operating-handbook 103/2. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No deployment, Pages publication, merge, rebase, production DB mutation, Supabase change, Vercel setting change, force update or branch deletion occurred.


## Latest research/handover reconciliation — 4 December 2026

- Updated `cs/paper2/RESEARCH.md` on the workshop branch to state that the pseudocode workshop is implemented (lexer 83/83, parser 128/128, static semantic analyser 203/203), while full runtime execution, authentic active-Insert catalogue integration and browser/mobile acceptance remain outstanding.
- Latest workshop branch documentation commit: `5c7daaa7d900f9133a6b153c4f1e89f07eaa32ab`. Latest code/test commit remains `be1a32abb65ad0abaf67c559744d6d457ea90da4`.
- Latest complete CI for that code commit: `47380430904`, success (414/414 lexer/parser/semantic; backup 19; sync 12; Paper 1 audit 290). Subsequent commits were documentation-only.
- Current branch comparisons: workshop 885 ahead / 2 behind main; Paper 2 744/2; notes-quality 172/2; operating-handbook 103/2. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
