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
- Validate GitHub Pages project-site path compatibility on a local static server. After an owner-approved main update, perform live browser acceptance at the canonical Pages URL. Do not create Vercel previews or Pages publications during the audit phase.
- Perform the real-browser visual, responsive, keyboard and interactive acceptance pass later, as requested.
- Produce a final merge report with passed, failed, blocked and untested checks.

### 4. Merge to main only after approval

The goal is one coherent mainline containing all useful work, not a mechanical merge of every stale branch. Keep old remote branches as recovery references until the owner approves any deletion. Do not deploy/promote production or apply database changes as part of the merge unless separately approved.

## Historical Vercel status snapshot — read-only inspection, 4 December 2026 (not canonical hosting)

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



## Hosting transition — GitHub Pages selected by owner, 4 December 2026

- The owner made `jalal2431/StudyHub` public and selected GitHub Pages publishing from `main`. The owner supplied the canonical project-site URL: **https://jalal2431.github.io/StudyHub/**.
- The selected publishing folder was not independently confirmed. The intended setting is `main` + `/(root)`, because the application entry point is the repository-root `index.html`. Confirm this in Settings → Pages if the site ever shows a 404 or serves the wrong content.
- GitHub Pages is now the canonical website host. Supabase remains the backend for authentication and cloud progress.
- The repository's Vercel project was not disconnected, deleted or changed. Vercel deployment records earlier in this plan are historical; they are not the current site or current QA evidence. There is no need to disconnect Vercel for Pages to work.
- Source spot-check on `main`: root `index.html` and the Maths, Physics and CS entry pages use relative local paths; `platform/portal.js` builds the root auth return URL from the current path and therefore includes `/StudyHub/` when used from this project site. This is not a full browser acceptance pass.
- Supabase Auth Site URL / redirect allow-list values have **not** been read back or changed. The new hosting checklist is in [HOSTING.md](HOSTING.md); the owner previously said they would make the Supabase URL change themselves.
- The supplied Pages URL could not be independently loaded by the available browser inspection. Treat the URL as owner-provided, not as a completed live smoke-test result.
- **Release boundary:** Pages publishes from `main`; any push or merge to the selected publishing source can update the public site. Do not update `main` without explicit owner approval for that publication. Continue audits and integration on isolated branches; no preview or deployment is authorised.
- Documentation changes are being isolated on `docs/github-pages-hosting`, based on `cs/paper2-notes`. The latest comparison at branch creation was 735 commits ahead / 1 behind `main`; the independent `main` commit `7acf28ecaa80424afedb1d99f29539daf46dbb1a` remains unintegrated and must be assessed separately.


## Release-candidate refresh — 4 December 2026, 22:xx PKT

- Current main: 88b61bbf39169798fdbffbbb44c12c283aa76dfa. It contains Claude's Maths Chapter 4 commit 7acf28ecaa80424afedb1d99f29539daf46dbb1a and the subsequent Pages documentation commit 88b61bbf39169798fdbffbbb44c12c283aa76dfa.
- Current CS integration candidate: cs/pseudocode-workshop. It contains the latest Paper 1/Paper 2 code, transactional backup and sync resilience work, the pseudocode lexer/parser/static semantic analyser, the Pages hosting notes, and the latest release-navigation/status corrections.
- At the latest comparison before this documentation refresh, the candidate was 889 commits ahead / 2 behind main, with 52 changed paths. These counts include long-lived branch history; they are not a count of 889 independent features. Do not merge the branch mechanically or squash without reviewing history and scope.
- The two main-only commits have been inspected. The Maths Chapter 4 work changes the portal/about chapter count and Maths source/pages/tests; the candidate's root portal/about copy now retains the updated “Chapters 1 to 4 of 8” Maths status while also accurately describing CS availability. The Pages commit updates CLAUDE.md and PLATFORM.md; the candidate carries the GitHub Pages host guidance.
- Code from older CS chapter/quality branches was compared by current file content. The candidate includes the later dashboard, sync, chapter and quiz-miss fixes; for example, cs/app.js matches the notes-quality branch, while current Communication/Hardware/Processor files contain later additions. The old branches remain untouched; do not delete them based only on commit-count comparisons.
- Paper 2 chapter HTML/notes are present on the candidate. Research and integration records from the documentation branch are being preserved here as supporting records, not used to overwrite current product code.

### Verified regression baseline

- Workflow 47380430904, tested source SHA be1a32abb65ad0abaf67c559744d6d457ea90da4: success.
- Lexer 83/83, parser 128/128, semantic analyser 203/203 (414/414 combined); transactional backup 19 tests; local sync resilience 12 tests; Paper 1 structural/source audit 290 checks.
- Later changes to navigation, landing-page status and portal copy are HTML-only; the workflow does not run browser acceptance. Static local-reference checks on the root portal, about page, CS hub and Paper 2 landing page found no missing local targets (the encoded “Creator Image” asset exists).
- This CI is not a full subject-matter audit, browser/mobile acceptance, live Supabase test or proof of deployment.

### Release scope and remaining gates

- Paper 1: Sections 1–4 are implemented; sections 5–8 remain outside this release.
- Paper 2: Sections 9–12 notes and practice are available. The pseudocode lexer/parser/static semantic analyser is implemented and regression-tested, but is a developer/test component rather than an interactive browser editor. Runtime execution and automatic loading of authentic active-examination Insert metadata are not included in this release.
- Remaining release gates: targeted examiner-style content review of Paper 1 answer data; browser/mobile route, responsive and keyboard acceptance; sign-in/save/reload/cross-device checks against the existing CS tables; and a final shared-file integration review against current main.
- The existing Supabase migration is already recorded as applied version 20261202150726, with eight cs_* tables and RLS. Do not re-run the SQL or alter production data. Owner confirms the GitHub Pages redirect URL was added and the old Vercel redirect retained; do not infer that the Supabase Site URL changed.
- Pages publishes from main. No merge, rebase, production DB change, Pages publication or deployment is authorised by this preparation work. Obtain explicit owner approval before updating main.


## Final reliability pass — 4 December 2026, 22:xx PKT

- Latest successful workflow: `47385836314`, source SHA `13a30ed1eed534969dad97a5f95b36e9dc1031fa`.
- Results: lexer 83/83, parser 128/128, semantic 203/203 (414/414); backup 19 tests; chapter storage 24 tests across all four standalone chapter practice pages; sync resilience 12 tests; Paper 1 audit 313 checks.
- The audit suite now checks selected high-risk answer keys/calculations: CSMA/CD jam signalling and random back-off; 3.5 Mbit/s × 20 min = 525 MB; /24 mask and network address; buffer occupancy/capacity arithmetic; branch/ASCII trace; indexed addressing; and PC/MAR/MDR/CIR register-transfer notation.
- Examiner review is still a targeted source review, not a substitute for a qualified teacher checking every MCQ and mark point. The bank totals remain 98 MCQs and 68 structured questions across chapters 1–4.
- Malformed local quiz storage was found in the standalone chapter practice scripts, including root records and nested retry arrays. All four pages now normalise quiz, retry and attempt-history data before writes. The new 24-case suite verifies the helpers and that each page uses them.
- The official 2027–2029 syllabus audit record now notes the December 2025 Version 2 update notice (assessment-route/calculator clarification; no content-scope change) and links the official update document.
- The release candidate must include the latest chapter JS changes, `chapter-storage-tests.js`, updated workflow, expanded `paper1-audit-tests.js`, and refreshed coverage audit before final PR acceptance.

## Supabase redirect-path verification — 4 December 2026, 22:xx PKT

- The CS sync client computes its own return URL from the current page directory. From `/StudyHub/cs/communication.html` or another CS chapter page, this resolves to `https://jalal2431.github.io/StudyHub/cs/index.html`.
- The root portal independently resolves to `https://jalal2431.github.io/StudyHub/index.html`.
- The hosting guide now documents both explicit redirect destinations. The owner has confirmed adding the new GitHub Pages redirect and retaining the old one, but the exact Supabase allowlist has not been read back. Confirm both destinations (or a correctly scoped supported wildcard) before declaring account confirmation/reset fully accepted.
- Added two path regression checks to the chapter-storage suite. Latest successful CI is workflow `47386367733`, SHA `940d0daf613286eed11b2b53dc8c1529c0b26e13`: 414/414 pseudocode; 19 backup; 26 chapter storage/path; 12 sync; 313 Paper 1 checks.

## Post-release branch and PR cleanup inventory — 4 December 2026

### Branches already merged through closed PRs

The following branches correspond to merged PRs and can be deleted after the CS release is approved and PR #21 is merged:
- PRs #1–#9: `feat/resource-hub`, `feat/resource-library-upgrade`, `fix/resource-library-filtering-tests`, `fix/resource-provider-links`, `fix/resource-links-audit`, `privacy/remove-phone-number`, `resources/talha-as-level-direct-link`, `add-pmt-caie-resources`, `build-computer-science-foundation`.
- PRs #11–#19: `cs/chapter-2-and-inline-labs`, `cs/chapter-3-hardware`, `cs/chapter-4-processor-fundamentals`, `physics/p3-practical-phase-0`, `physics/p3-practical-phase-1`, `physics/p3-spring-oscillation-lab`, `physics/p3-resistance-wire-lab`, `physics/p3-phase-3-force-equilibrium`, `physics/p4-open-laboratory`.

### Superseded CS/documentation branches

Exact tree comparison found no paths unique to `cs/pseudocode-workshop`, `cs/paper2-notes`, `cs/notes-quality-upgrade`, or `docs/github-pages-hosting` that are absent from `release/cs-integration-candidate`. The candidate also preserves current main's newer Maths files. After PR #21 is merged:
- Create one archival tag at the final `cs/pseudocode-workshop` head to retain the detailed development history without keeping another active branch.
- Delete the superseded CS/documentation branches above, plus `release/cs-integration-candidate` after confirming main equals the approved PR merge result.
- The older chapter branches are already covered by merged PRs #11–#13.

### No-diff branches

- `platform` and `jalal2431-patch-1` compare as 0 commits ahead of main with no changed paths; PR #10 is closed unmerged. They can be deleted during cleanup after one final head check.

### Preserve unrelated unfinished work

Do not delete or merge these as part of the CS release:
- `ai-team/operating-handbook`: 13 unique AI-team/workflow documentation paths, 103 commits ahead / 14 behind main.
- `ai-team/phase-0-foundation`: one unique `STUDYHUB-AI/README.md` path.
- `chapter-6-wip`: one unique `CH6_PROGRESS.md` path.

These are separate unfinished workstreams and should remain until separately reviewed or explicitly abandoned.

### PR cleanup state

- PR #20 is closed as superseded; it was not merged.
- PR #21 is the only open PR and remains draft until final acceptance and owner approval.
- PRs #1–#19 are closed; all except #10 were merged.
- After PR #21 merges, confirm no other open PRs remain, then delete only the merged/superseded/no-diff branches listed above. Do not delete unrelated unfinished branches.

## Static route and responsive-source acceptance — 4 December 2026, 22:xx PKT

- Checked nine HTML pages in the release tree: all four Paper 1 chapter pages, the Paper 2 landing page, and Paper 2 sections 9–12.
- All nine have viewport metadata and a skip-to-main link.
- Checked 62 local href/src references across those pages; no missing targets and no root-absolute local paths were found.
- Shared `cs/cs.css` contains responsive breakpoints at 760px, 520px and 420px, focus-visible styling, and a reduced-motion media rule.
- This is static source acceptance only. It does not replace real desktop/mobile browser rendering, keyboard interaction or screen-reader testing.

## Complete Paper 1 answer-key source review — 4 December 2026

- Reviewed all 98 current MCQ correct-answer selections/explanations and all 68 structured suggested answers across Information Representation, Communication, Hardware and Processor Fundamentals.
- One worthwhile correction was made: the CSMA/CD structured answer now explicitly includes the jam signal before random back-off.
- Added regression assertions for Chapter 1 representation conversions and size calculations, plus existing targeted checks for networking, buffer calculations and processor traces.
- Latest successful CI: workflow `47387287405`, SHA `2396cb40a2d2a6c6ca795f306c9efc50c90538ce`: 414/414 pseudocode; backup 19; chapter storage/redirect 26; sync 12; Paper 1 audit 341.
- This is a source-level answer-key pass, not an independent examiner sign-off of every MCQ distractor, command-word choice or structured mark allocation. Those are the remaining content-review limits.

## Final tree and repository inventory — 4 December 2026

- The current release candidate contains all **258 files** present on the CS development branch; there are no source-branch-only paths.
- All **17 CS JavaScript files** are blob-identical between the development branch and the release candidate.
- All other shared paths outside the Maths folders are also identical. The only tree differences are 14 Maths files where the candidate deliberately preserves the newer current-main Maths Chapter 4 work and its source/data/tests.
- Repository inventory at this checkpoint: **29 branches**, **one open PR (#21)**. PRs #1–#20 are closed; #1–#9 and #11–#19 merged, #10 and #20 closed without merge.
- The post-release cleanup plan leaves main plus three unrelated unfinished branches (`ai-team/operating-handbook`, `ai-team/phase-0-foundation`, `chapter-6-wip`). Merged/superseded/no-diff branches are queued for deletion after the approved release, not before it.
