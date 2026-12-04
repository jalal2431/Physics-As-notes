# StudyHub — ChatGPT Handover

**Last updated:** 4 December 2026  
**Repository:** `jalal2431/StudyHub`  
**Primary Paper 2 branch:** `cs/paper2-notes`  
**Pseudocode workshop branch:** `cs/pseudocode-workshop`

## User's standing requirements

- Quality takes priority over speed. Produce complete, independently useful Cambridge 9618 notes.
- Continue work independently; do not ask the user to inspect every intermediate step.
- Verify source changes and run available tests before claiming success.
- Compare notes against the exact 2027–2029 syllabus, official pseudocode guide, representative past papers, mark schemes and examiner reports.
- Save durable checkpoints in GitHub so work can resume after a conversation ends.
- Keep Paper 1, Paper 2 and the workshop isolated; do not merge, deploy or change production without explicit approval.

## Latest resume checkpoint — 4 December 2026, Insert registry audit

- Reconciled SEM49/SEM51/SEM52 evidence against current tests: valid Insert registration, malformed metadata, missing fields, invalid return/parameter types, unions, core override protection, custom LEFT registration and return-type enforcement are already tested. Remaining work is automatic active-Insert metadata loading and full per-paper signature coverage.
- Current suite remains 405 named tests (83 lexer, 128 parser, 194 semantic), latest CI run **47351363821** passed 405/405. No source/test changes in this documentation pass.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 698/0, workshop 819/0, AI handbook 103/0 (ahead/behind).
- Cambridge syllabus version-label inconsistency is documented (change history says Version 3, cover/update notice say Version 2); guide remains Version 1.
- No merge, rebase, deletion, force update, deployment, production promotion or database mutation.

## Latest resume checkpoint — 4 December 2026, 405-case verification

- Added three SEM50 tests for registered `MONTH(DATE) RETURNS INTEGER`: wrong argument type, wrong argument count and return-type assignment checking.
- Current named test inventory: lexer 83, parser 128, semantic 194 (**405 total**); all names unique.
- Successful CI run **47351363821**, tested source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`: **405/405 passed, zero failures**.
- All six implementation/test blobs match between the tested commit and current workshop branch head; subsequent changes were documentation-only.
- PR01–PR68 appendix remains 68 rows, 205 references, 163 unique referenced names, zero unmatched.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 695/0, workshop 817/0, AI handbook 103/0 (ahead/behind).
- Remaining Insert integration: load actual metadata from the active paper; add only signatures grounded in real Insert material. Runtime date functions, file I/O, interpreter, debugger and browser acceptance remain future work.
- No merge, rebase, deletion, force update, deployment, promotion or database mutation.

## Latest resume checkpoint — 4 December 2026, 402-case verification

- Added SEM34 tests for 2D arrays with equal dimension sizes but different lower bounds, and arrays of the same declared record type.
- Current test inventory: lexer 83, parser 128, semantic 191 (**402 total**); all 402 names are unique.
- Successful CI run **47350799688**, tested source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`: **402/402 passed, zero failures**.
- All six implementation/test source blobs match between the tested commit and current workshop branch head; later commits changed documentation only.
- PR01–PR68 appendix remains 68 rows, 205 references, 163 unique referenced names, zero unmatched.
- SEM34 static compatibility matrix covers equal-size arrays despite different lower bounds, 1D/2D dimensions, size/type mismatches, same/different record types and arrays of same/different record types. Runtime copy semantics remain future work.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 691/0, workshop 811/0, AI handbook 103/0 (ahead/behind).
- Cambridge syllabus version metadata inconsistency and PR19 continuation-line extension status are documented. No merge, deployment, or production mutation.

## Latest resume checkpoint — 4 December 2026, 400-case verification

- Added SEM39 tests for routine-local CONSTANT visibility in its own routine, isolation from another routine, and global CONSTANT visibility inside a routine. Same-name shadowing/nested-block scope remain unresolved because Cambridge does not specify those policies in the guide.
- Current named test inventory: lexer 83, parser 128, semantic 189 (**400 total**); all 400 names unique.
- Successful CI run **47350435770**, tested source commit `2410109edd9115906ed36b0a7e4dfb32abbf4121`: **400/400 passed, zero failures** (83/83 lexer, 128/128 parser, 189/189 semantic).
- All six implementation/test source blobs are identical between the tested commit and current workshop branch head; later commits changed documentation only.
- PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched.
- Cambridge source correction: the current syllabus PDF change-history says Version 3 (October 2026), with only a page-43 weblink update; the cover and separate update notice still say Version 2. Record the metadata inconsistency. The 2027–2029 Pseudocode Guide remains Version 1 (September 2024). Paper 2/4 content scope remains unchanged.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 689/0, workshop 807/0, AI handbook 103/0 (ahead/behind).
- PR19 continuation-line tests are implementation robustness, not explicit grammar mandates. Browser/runtime/file-I/O acceptance remains separate. No merge, deploy or production mutation.

## Latest resume checkpoint — 4 December 2026, 397-case verification

- Latest semantic regression expansion adds SEM33 integer-constant arithmetic in ARRAY bounds.
- Current named test definitions: lexer 83, parser 128, semantic 186 (**397 total**), all names unique.
- Successful CI run **47349925175**, tested source commit `2879150d12feaee659ea3afbd317181e531b63f0`: **397/397 passed, zero failures** (83/83 lexer, 128/128 parser, 186/186 semantic).
- Verified all six implementation/test blobs (lexer, parser, semantic analyser and their three suites) are identical between the tested commit and current workshop branch head; later commits changed docs only.
- PR01–PR68 appendix remains 68 rows, 205 exact references, 163 unique referenced names, zero unmatched.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 686/0, workshop 802/0, AI handbook 103/0 (ahead/behind).
- Remaining: continue SEM34/39/43/48 and Insert-signature evidence review; keep unresolved scope convention explicit. Browser/runtime/file-I/O acceptance remains separate. No merge/deploy/production mutation.

## Latest resume checkpoint — 4 December 2026, successful pseudocode CI

- Branch-scoped GitHub Actions workflow added on `cs/pseudocode-workshop` at `.github/workflows/pseudocode-workshop-tests.yml`; action versions refreshed to `checkout@v7.0.1` and `setup-node@v7.2.0`.
- First run identified two test-harness issues (parser test selected the declaration node; runner assumed all suites return `failed` as an array). Both fixed; no production parser/analyser changes were needed.
- Successful run **47348907907**, tested source commit `c25e28c643cd180deab3e892fe9a1694a18ce433`: lexer 83/83, parser 128/128, semantic 174/174; **385/385 passed, zero failures**. Later commits only updated documentation, so this test result still applies to the current source/test inventory.
- Current named-test appendix: 68/68 grammar production rows, 205 references, 163 unique referenced test names, zero unmatched references. All 385 test names unique.
- Runtime execution, actual file I/O, debugger/stepper, browser, accessibility and end-to-end cloud-sync checks remain separate future acceptance gates.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 684/0, workshop 788/0, AI handbook 103/0 (ahead/behind).
- No merge, rebase, deletion, force update, deployment, production promotion or database mutation.

## Latest resume checkpoint — 4 December 2026, Paper 1 source audit

- Completed an additional Chapter 1 read-only content/source pass: 15 MCQs, 13 structured questions (48 marks); answer indices and mark allocations valid; checked the calculations and interactive tool logic.
- Chapter 1 static page checks: 74 IDs, no duplicates, 12 local anchors/no broken anchors, 45 literal JS DOM references all resolve, 22/22 controls wrapped in labels.
- Four-chapter dashboard audit found stale Communication objective wording in `cs/app.js` (old CSMA/CD “collision detection and avoidance” wording). Corrected it to collision detection, jam signalling and random back-off. Aligned client-server wording and expanded WWW to World Wide Web. Chapter scripts/dashboard now match all 62 objectives exactly (17/15/13/17).
- Dashboard lab/tool registries match 9/9, 11/11, 8/8 and 11/11. All four pages have no duplicate IDs, broken local anchors or unresolved literal JS DOM refs; 65/65 controls are label-wrapped.
- Shared source blobs for `app.js`, `communication.js`, `chapter.js`, `hardware.js`, `processor-fundamentals.js` and `sync.js` are identical across all three product branches.
- Changes to `app.js` and `communication.js` were made on `cs/notes-quality-upgrade` and synchronized to `cs/paper2-notes` and `cs/pseudocode-workshop`.
- Latest branch comparisons with main: Paper 1 150/0, Paper 2 682/0, workshop 781/0, AI handbook 103/0 (ahead/behind).
- Static checks only; no browser, screen-reader, live cloud-sync or fresh JavaScript runtime test. No merge, deployment, migration or production change.

## Latest resume checkpoint — 4 December 2026, research-log preservation

The two Paper 2 research logs were compared and found to be materially different:
- Canonical `cs/paper2-notes:cs/paper2/RESEARCH.md`: 120,148 characters, blob `d7846744af976135120b92737757ac4484ad06c8`, begins at Section 40 and contains the later Paper 2 / Paper 1 audit continuation.
- Workshop branch `cs/pseudocode-workshop:cs/paper2/RESEARCH.md`: 195,932 characters, blob `894e6ce09c8fda63c93a1f99054a777e28f031e0`, preserves the earlier cumulative research history.
- Preserved the workshop source verbatim as `cs/paper2/RESEARCH_WORKSHOP_SNAPSHOT_2026-12-04.md` on `cs/paper2-notes`. The archive body was re-fetched and verified byte-for-byte against the source. The canonical `RESEARCH.md` was not overwritten.
- Keep both histories distinct; no blind concatenation or replacement. If synthesis is useful later, create a separate index referencing both.

Latest branch comparisons with main: Paper 1 148/0, Paper 2 676/0, workshop 779/0, AI handbook 103/0 (ahead/behind). No merge or deployment.
 
## Latest resume checkpoint — 4 December 2026, traceability refresh

- PR01–PR68 appendix: **68/68 rows**, **205 exact test-name references**, **163 unique referenced names**, zero unmatched references. Repeated references are intentional. The appendix is a production-evidence map, not a full list of every test; 222 of the 385 named tests are not separately listed.
- The seven new PR04/PR16/PR19 test names are now included in the appendix. Current test definitions remain lexer 83, parser 128, semantic 174 (**385 total**); 14 new cases remain unexecuted relative to the 371/371 historical baseline.
- Static test-file check: all 385 test names unique; delimiters balanced across all three files. No full JavaScript execution has occurred for the expanded suite.
- No GitHub Actions runs were returned for new test commits. One earlier Vercel status failure was due to build-rate limiting and is unrelated to test execution.
- Latest branch comparisons with main: `cs/notes-quality-upgrade` 148/0; `cs/paper2-notes` 673/0; `cs/pseudocode-workshop` 779/0; `ai-team/operating-handbook` 103/0 (ahead/behind).
- No merge, rebase, deletion, force update, deployment, promotion or database mutation. Browser QA remains deferred.

## Latest resume checkpoint — 4 December 2026, continued audit

This entry supersedes older test counts and next-action notes below.

### Workshop source audit updates
- Branch: `cs/pseudocode-workshop`; no lexer/parser/semantic implementation changes in this continuation.
- Added seven lexer/parser regression definitions: negative INTEGER constant (PR04); ASCII `0`/`9` digit boundaries and rejection of Arabic-Indic/full-width numerals (PR16); assignment continuation after arrow, multiline ARRAY bounds, multiline procedure parameters and multiline built-in arguments (PR19).
- Added seven semantic regression definitions: FOR control-variable/start/end/STEP type checks and negative INTEGER STEP acceptance (SEM12/13); division INTEGER/INTEGER result is REAL, DIV/MOD INTEGER results are INTEGER, and MOD rejects REAL (SEM01/03).
- Current named test definitions: lexer **83**, parser **128**, semantic **174** (**385 total**). Last recorded direct execution baseline remains 81/81, 123/123, 167/167 (**371 total**). Fourteen new cases are unexecuted; do not claim 385/385.
- Static checks: 83/83 lexer names, 128/128 parser names and 174/174 semantic names are unique; delimiter scan balanced in all three test files. Static checks are not execution.
- No GitHub Actions runs were returned for the added test commits. One earlier Vercel status check reported build-rate-limit/upgrade failure; this is not a test result. Latest combined status query returned no statuses.
- PR01–PR68 appendix still has 68 productions / 195 named references. New PR04, PR16 and PR19 tests need adding to the exact named-test appendix before the traceability audit can be considered current.
- Semantic matrix: SEM09's stale parser-test TODO corrected; SEM12 test evidence expanded; SEM01/SEM03 result-type evidence added; SEM25/SEM26/SEM28 updated to accurately describe existing routine/interprocedural static file-flow analysis. Actual file I/O and runtime remain unimplemented.
- Branch comparisons with main: `cs/notes-quality-upgrade` 148 ahead / 0 behind; `cs/paper2-notes` 671 ahead / 0 behind; `cs/pseudocode-workshop` 777 ahead / 0 behind; `ai-team/operating-handbook` 103 ahead / 0 behind.

### Immediate next actions
1. Add the 7 new PR/PR19 test names to the exact traceability appendix and re-run unmatched-reference and duplicate-name checks.
2. Continue row-by-row SEM01–SEM53 evidence review; separate static analysis from runtime-pending requirements.
3. Find a genuine execution route for the expanded 385-case source inventory. Do not infer test success from Vercel status.
4. Reconcile research logs and continue Paper 1 Chapters 1–4 source/content audits.
5. Preserve branch isolation. No merge, rebase, deletion, force update, deployment, production promotion or database mutation without explicit approval. Browser QA remains deferred.

**Durable integration plan:** `STUDYHUB-WORKFLOW/BRANCH_INTEGRATION_PLAN.md`.

## Latest resume checkpoint — 4 December 2026, evening PKT

This checkpoint supersedes the older status and next-action bullets below where they conflict.

### Current work completed in this continuation

- **Official scope revalidated:** Cambridge 9618 2027–2029 Version 2 (December 2025) is the current syllabus update. Paper 2 assesses Sections 9–12 and requires pseudocode; Paper 4 assesses Sections 19–20 and requires program code. The official 2027–2029 pseudocode guide remains Version 1 (September 2024).
- **Paper 2 notes and examiner-report audit:** 2023, 2024 and 2025 May/June Paper 22 examiner-report comments were checked against Sections 9–12. Section 11 Markdown and HTML now contain explicit examples for Boolean-condition errors, EOF loop bounds, LENGTH on arrays, 2D indexing, OUTPUT separators, multiplication notation, Insert-specific function substitutions and arithmetic parentheses.
- **Paper 2 practice and page parity:** 103 original question headings remain (Sections 9–12: 15, 31, 26, 31). Static source comparison confirms 222/222 Markdown text code blocks match HTML PRE blocks in order. All four HTML pages have zero duplicate IDs and zero broken local anchors. This is not browser, responsive, keyboard or accessibility QA.
- **PR01–PR68 traceability:** the workshop traceability appendix maps all 68 grammar productions to 195 exact test-name references. Source check: zero unmatched references and zero duplicate names. Duplicate parser/semantic test labels were clarified; test bodies and test counts were not changed. Remaining gaps include a dedicated negative INTEGER constant test for PR04, standalone digit-helper evidence for PR16 and partial line-wrapping coverage.
- **Test execution caveat:** the latest recorded direct execution remains lexer 81/81, parser 123/123 and semantic analyser 167/167 (371 total). Those execution records predate the label-only test edits in this continuation. No GitHub Actions run was returned for the latest commits. Do not claim a fresh 371/371 execution in this checkpoint.
- **Branch synchronization:** the updated Section 11 Markdown/HTML and 2023–2025 examiner-report trend audit were copied from `cs/paper2-notes` to `cs/pseudocode-workshop`. All eight Sections 9–12 Markdown/HTML files and the trend audit now have matching blobs across those two branches. Workshop parser/lexer/semantic source and tests remain on the workshop branch.
- **Current comparisons with main:** `cs/notes-quality-upgrade` 147 ahead / 0 behind; `cs/paper2-notes` 669 ahead / 0 behind; `cs/pseudocode-workshop` 768 ahead / 0 behind; `ai-team/operating-handbook` 103 ahead / 0 behind. Main remains at `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- **Preview status:** the READY Paper 2 preview at `cdf4663ab0a0a953274bd319929c5a97b3db33e3` is now 69 commits behind the current `cs/paper2-notes` branch. It is stale and must not be used as acceptance evidence. No new deployment or browser test was performed.
- **Safety boundary:** no merge, rebase, branch deletion, force update, deployment, production promotion, Supabase migration or database write was performed.

### Immediate next actions

1. Continue row-by-row PR/SEM source review, starting with PR04 and PR16 gaps and the partial line-wrapping cases. Keep syntax conformance distinct from semantic and runtime behaviour.
2. Reconcile the workshop research log with the Paper 2 research log without overwriting either history. Keep the notes branch as canonical Paper 2 content.
3. Continue the Paper 1 Chapters 1–4 examiner-style content audit, then review cross-chapter/dashboard edge cases. Keep Markdown/HTML or script/page pairs synchronized.
4. Refresh the conflict-aware integration plan after each meaningful branch update. Do not merge or deploy until the source audits are complete and the owner approves.
5. Browser acceptance remains deferred until after an approved integration branch exists and a fresh preview is available.

**Durable integration plan:** `STUDYHUB-WORKFLOW/BRANCH_INTEGRATION_PLAN.md`.

## Current resume state — 4 December 2026 (supersedes older chronological status bullets below)

### Latest verified state — quality-first consolidation phase (4 December 2026)

- **Quality is the priority.** Continue detailed content, source, conformance and consistency audits; do not rush to merge. The user has deferred browser acceptance tests until the later stage.
- **Paper 1 source:** `cs/notes-quality-upgrade`. Its 12 changed CS source files have been compared blob-for-blob with the corresponding files on `cs/paper2-notes`; all 12 now match exactly. This includes the corrected Chapter 4 instruction table and the accompanying explanation of `#`, `B` and `&` numeric prefixes.
- **Paper 2 notes:** `cs/paper2-notes` is the current content/integration base. It contains the latest Section 9–12 notes, HTML, research log and handover.
- **Pseudocode workshop:** `cs/pseudocode-workshop` contains the 17 workshop-specific source/design/test files. Its older Paper 2 chapter notes must not overwrite the newer versions on `cs/paper2-notes`. Workshop research logs also need a deliberate reconciliation so neither research history is lost.
- **Recorded direct-source tests:** lexer 81/81, parser 123/123 and static semantic analyser 167/167 (371 total) in the latest execution record in the workshop conformance audit. Current committed test sources contain 81, 123 and 167 named cases respectively. This turn re-ran all three suites in an isolated JavaScript runtime: 371/371 passed, zero failures. These are not GitHub Actions/CI results.
- **Chapter integration record:** latest extraction rerun is 222 text code blocks: 175 complete programs, 13 standalone expressions, 3 expression lists and 31 excluded diagrams/data/templates/incomplete or deliberately invalid teaching fragments. The sweep includes both backtick and tilde fences; 222/222 text blocks and 14/14 Mermaid diagrams match the HTML in order. All included programs and expressions parsed.
- **Conformance boundary:** PR01–PR68 and SEM01–SEM53 are evidence/acceptance matrices, not blanket completion claims. Some rows remain indirect/partial/pending. The workshop has a lexer, parser and static semantic analyser; no interpreter, virtual file system, actual file I/O, execution worker, debugger or execution UI.
- **Specification issue:** the AS syllabus lists FILE as a data type, while the guide's demonstrated text-file syntax uses a filename STRING literal or STRING variable. This remains unresolved; do not invent a FILE declaration.
- **Syllabus version:** the latest official 2027–2029 syllabus update found is Version 2 (December 2025), not Version 3. Use the base syllabus plus the official Version 2 update notice.
- **Paper 1 content audit:** Chapters 2–4 exam-practice and worked examples were reviewed (Ch. 2: 20 MCQs/12 structured; Ch. 3: 25/16; Ch. 4: 20/13). Key subnetting, streaming, buffer, assembly trace and addressing examples were checked. Chapter 4's interrupt sequence now includes source/priority identification, saving state, loading the ISR address into PC, ISR execution, restore and lower-priority re-enable. The fetch-cycle answer now matches the RTN stepper. Static script-to-HTML references resolved 30/30, 56/56 and 62/62. No live browser testing was performed.
- **Sync source review:** guest/local progress and account cloud-sync paths are present. The CS migration is applied to the live project. The asynchronous `beforeunload` flush is not guaranteed to complete and remains a later browser acceptance check. Cloud reads now use stable primary-key pagination in 1,000-row pages rather than a single capped query.
- **Vercel snapshot (read-only):** project `studyhub` is on the Hobby plan. Production is READY on `main` commit `8c084c09bd8a2d575c805c0f8bfde58489512356`. Latest READY preview found for `cs/notes-quality-upgrade` is deployment `dpl_C9Z7Uc2tfS2hqo4jSbnMhqy3yCns`, commit `d8f7a407f58fd17bf9a64d21b9c53fcebf72de8c`, URL https://studyhub-mvu9hsvnp-jalal2431.vercel.app, branch alias https://studyhub-git-cs-notes-quality-upgrade-jalal2431.vercel.app. The branch is 10 commits ahead of that preview, so the READY preview is stale and is not final acceptance evidence. No deployment was created in this turn.
- **Branch inventory:** see [BRANCH_INTEGRATION_PLAN.md](BRANCH_INTEGRATION_PLAN.md) for all 26 branches, their comparison status and the proposed consolidation sequence. Several chapter/resource/physics branches are older or already represented in main; do not merge them blindly.
- No merge, rebase, branch deletion, force-update, database migration, production deployment, promotion, rollback or Vercel settings change has been made.

### Immediate next actions

1. Continue the Paper 1 Chapters 1–4 syllabus and examiner-style worked-example audit; resolve any genuine content defects with paired-page consistency checks.
2. Continue the Paper 2 Sections 9–12 answer-quality and marking-point audit; preserve Markdown/HTML parity.
3. Finish the pseudocode workshop row-by-row conformance review, update all status documents so historical counts are clearly labelled, and rerun direct suites when a suitable local execution path is available.
4. Reconcile the Paper 2 and workshop research logs and prepare a single integration branch only after the content/source audits are complete.
5. Perform browser acceptance later on a fresh preview of the final integration branch. The old READY preview is stale.
6. Produce a final change inventory and validation report before asking for final merge approval.

## Paper 2 notes status

- Target: Cambridge International AS & A Level Computer Science 9618, May/June 2027, Zone 4.
- Paper 2 chapters map to syllabus Sections 9–12.
- Four chapter Markdown drafts and matching HTML pages exist under `cs/paper2/`.
- The overall Paper 2 research gate and internal four-chapter syllabus/syntax/consistency audit are recorded in `cs/paper2/RESEARCH.md`.
- Controlling sources: the official 2027–2029 syllabus (Version 3, October 2026) and the official 2027–2029 pseudocode guide (Version 1, September 2024). The syllabus update clarifies paper routes and calculator use; it does not replace the syllabus content or pseudocode guide.
- Internal audits passed; external teacher review, timed student trial and live browser/accessibility acceptance remain outstanding.
- Paper 1 remains frozen and not production-released; do not promote it without owner approval.

## Pseudocode workshop status

- Work is isolated on `cs/pseudocode-workshop`; verify the current branch head from GitHub before editing. The current parser/lexer/test SHAs are recorded in the latest checkpoint below.
- Product specification, formal grammar and 31 end-to-end acceptance vectors are saved under `cs/paper2/pseudocode-workshop-*.md`.
- A production-by-production positive/negative parser test matrix is saved at `cs/paper2/pseudocode-workshop-grammar-coverage.md`. A detailed parser conformance plan is saved at `cs/paper2/pseudocode-workshop-parser-test-plan.md`, with expression AST cases EX01–EX20, DATE/division cases DT01–DT10, signed-constant cases SG01–SG12, CASE cases CS01–CS15 and nested-block cases NB01–NB10. It also specifies statement-sequence, top-level separator, source-span and parser-recovery assertions.
- A standalone lexer prototype exists at `cs/paper2/pseudocode-lexer.js`; regression suite: `cs/paper2/pseudocode-lexer-tests.js`.
- Latest verified direct suites: lexer **77/77**, parser **81/81**; see the newest checkpoint below for the exact re-fetched SHA values. Added edge cases cover CR-only newlines/comments, Gregorian century leap years, DATE year 0001, DATE punctuation boundaries, malformed DATE-shaped identifier suffixes, TRUE/FALSE token classes and numeric overflow/underflow boundaries.
- Lexer supports keywords/operators, identifiers, numeric/CHAR/STRING/DATE literals, comments, source positions, line continuations inside parentheses and square brackets, valid calendar dates, and exactly one Unicode code point in CHAR literals.
- The guide lists six basic scalar types (INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE), and its text-file syntax uses a filename string literal or STRING variable. However, AS syllabus §10.1 also lists FILE among pseudocode data types. This wording/syntax mismatch remains unresolved; the current lexer leaves FILE as an ordinary identifier because the guide shows no FILE-typed declaration. Do not claim the discrepancy is settled.
- Grammar/runtime design records explicit workshop conventions for logical precedence, negative DIV/MOD, typed INPUT, OUTPUT/WRITEFILE formatting and debugger stepping. These are clearly distinguished from Cambridge requirements. The grammar was corrected so negative constants match the actual minus-token + unsigned-number lexer output, CASE branches are explicitly non-empty, and top-level/block statement sequences have explicit NEWLINE boundaries. Blank lines and comment-only lines are accepted between statements; LF, CRLF and CR are explicitly defined. A static EBNF consistency check reports 68 productions and zero unresolved lower-case references; the grammar's newline rule directly matches the lexer's normalised NEWLINE token. INTEGER and REAL token range limits are documented and tested.
- **Implemented:** lexer, recursive-descent syntax parser, AST/diagnostics and a static semantic analyser with top-level file lifecycle analysis. **Not implemented:** interprocedural file lifecycle analysis, interpreter/runtime, virtual file system, execution worker, debugger or execution UI. No CI run is claimed.

## Next actions

1. Continue the grammar and runtime-semantics audit against the official 2027–2029 pseudocode guide and the four completed chapter notes.
2. Resolve/document the remaining decisions: logical operator precedence, negative DIV/MOD convention, DATE/CHAR input validation, deterministic OUTPUT/WRITEFILE formatting and debugger step granularity.
3. Add lexer regression cases for any remaining lexical forms found during the audit.
4. Continue expanding automated parser tests against PR01–PR68 and keep semantic/runtime cases in SEM01–SEM48 separate. Do not claim exhaustive grammar conformance until mapped.
5. Implement semantic analysis and a bounded interpreter only after the grammar and semantics gates are reviewed. Do not execute student code with `eval`, `Function` or JavaScript.
6. Keep execution local and sandboxed, with virtual in-memory text files and explicit limits. Do not add cloud execution, paid APIs, source-code sync, database changes or production deployment.

## Resume phrase

**Resume StudyHub from this handover. Continue the Cambridge 9618 Paper 2 quality-first workflow, verify the repository state, expand parser conformance tests against the 68-production matrix, and complete the semantic/runtime audit without touching Paper 1 or production.**

## Paper 2 pseudocode guide audit — 4 December 2026
- Completed a first cross-check of the official 2027–2029 pseudocode guide against Paper 2 syllabus Sections 9–12. Detailed audit is saved in cs/paper2/pseudocode-paper2-conformance-audit.md on the workshop branch and Section 40 of cs/paper2/RESEARCH.md.
- The parser excludes A2 random-file commands/mode, enumerated/pointer/set types and OOP keywords. It also does not implement pseudocode for ADT stacks/queues/linked lists because AS syllabus §10.4 explicitly says candidates are not required to write their pseudocode.
- Found an unresolved wording mismatch: AS syllabus §10.1 lists FILE among pseudocode data types, but the guide's concrete text-file syntax uses filename STRING literals or STRING variables and shows no FILE-typed declaration. Current lexer keeps FILE as an ordinary identifier pending stronger official syntax evidence. Do not claim this discrepancy is resolved.
- Current lexer keyword matching is case-insensitive as a convenience, while the guide's presentation convention says keywords are uppercase. Add an exam-style style warning/lint before release.
- Resolved stale CASE test-plan text: empty branches are rejected (CS11); the old open-decision paragraph has been removed.
- Current lexer suite: 46/46 passing, including full Paper 2 keyword/operator inventory and A2-word exclusion tests. Parser/runtime and the 31 end-to-end vectors remain unexecuted/not implemented.
- Added 4 token-level regression tests for the full Paper 2 keyword/operator inventory, built-in-name classification and A2-only word exclusion; all 46/46 lexer tests pass.

- Full guide-index token classification is saved in the conformance audit: 45 Paper 2 reserved words, 17 operators, TRUE/FALSE literal tokens, built-in names as identifiers, and A2-only guide words left unreserved. Latest direct lexer suite: 46/46 passed.
- Official source version check: 2027–2029 pseudocode guide Version 1 (September 2024); latest linked syllabus update Version 2 (December 2025), not a newer 2026 version.

## Additional Paper 2 conformance checkpoint — 4 December 2026
- Grammar now requires non-empty procedure and function bodies, matching the guide's statement(s) notation. Parser plan includes RT01–RT12; these remain unexecuted until parser implementation.
- Section 10 notes clarify the six basic scalar types versus the AS syllabus's ARRAY/FILE wording; Section 11's built-in function table now includes EOF and exact parameter/return types. Markdown and HTML were updated together.
- Section 10 ADT notes retain conceptual/array-implementation coverage but explicitly state that stack, queue and linked-list pseudocode implementations are not required.
- Current lexer evidence remains 46/46 direct tests passed; static grammar scan is 68 productions with zero unresolved references. Parser/runtime remain unimplemented.
- Static pseudocode-example scan across all four Paper 2 chapter Markdown files covered 224 fenced code blocks (~1,362 lines) and found no matches for selected non-Cambridge/out-of-scope patterns (WHILE ... DO, BYVALUE, ELSEIF, INPUT prompt arguments, multiple identifiers in DECLARE, random-file/OOP syntax, FILE-typed declarations). This is a heuristic scan, not a full parse.


## Full Paper 2 pseudocode/syllabus audit continuation — 4 December 2026
- Rechecked official guide Version 1 and the syllabus base PDF (Version 1) together with the latest syllabus Version 2 update. Paper 2 assesses Sections 9–12; guide §9.2 random files and §10 OOP align to A2 syllabus material and are excluded from the Paper 2 interpreter.
- Paper 2 notes/practice must cover abstraction/decomposition, identifier tables, structured English, flowcharts, stepwise refinement, records, arrays, bubble sort, linear search, text files, conceptual ADTs, procedures/functions, software life cycles, structure charts, state-transition diagrams, testing and maintenance.
- Added detailed syllabus-skill and guide-semantics audit to pseudocode-paper2-conformance-audit.md, plus grammar/spec/coverage updates.
- Semantic test requirements include / returning REAL, whole-array assignment constraints/no slices, CASE first-match behaviour, FOR inclusive bounds and negative STEP, REPEAT/WHILE semantics, BYREF restrictions and propagation, immediate RETURN, and full text-file mode/EOF behaviour.
- The AS syllabus §10.1 explicitly lists FILE as a pseudocode data type; guide §9.1 does not show a FILE-typed declaration and instead uses filename string literals or STRING variables. This remains a genuine unresolved specification gap.
- Latest lexer suite: 46/46 passed. No parser/semantic/runtime test has yet run. Static 224-code-block scan is heuristic only.
- The base syllabus PDF is labelled Version 1 (September 2024), but the latest syllabus update identifies Version 2 (December 2025); read them together.


## Latest lexer test checkpoint — 4 December 2026
- Added four edge-case lexer regressions: preserve raw keyword spelling for exam-style case lint, preserve mixed-case identifier spelling, reject accented identifiers, and distinguish strict DATE tokens from slash-division sequences.
- Re-fetched saved lexer and test files and executed them together: **50/50 passed**.
- Static EBNF consistency scan: 68 productions, zero unresolved references after accounting for documented semantic aliases and A–Z/a–z character-range notation.
- This is lexer-only verification; parser, AST, semantic analyser, interpreter and UI remain unimplemented. No parser or runtime pass is claimed.


## Chapter-wide pseudocode lexer integration — 4 December 2026
- Re-fetched all four Paper 2 chapter Markdown files and ran 210 text/pseudocode/unspecified-language fenced blocks through the saved lexer: **200 accepted, 10 excluded**.
- Manually inspected all ten failures: they are two data/delimiter examples and eight ASCII diagrams (stack/queue/linked list/structure charts), not pseudocode examples. No pseudocode failure was found in this pass.
- This is lexer-only. It does not prove parser acceptance, type correctness or algorithm correctness. Many blocks are fragments rather than standalone programs.


## Latest chapter/rendering audit checkpoint — 4 December 2026
- Section 9–12 Markdown and HTML pages have matching code-block counts: 28/28, 71/71, 100/100 and 25/25 respectively (224 total). This is count parity only, not visual/browser or byte-for-byte verification.
- Current pseudocode workshop branch head at checkpoint: fad0b8ac52ea85a000ceb9324274670ff0b294f5.
- Lexer regression suite: 50/50 passed; chapter text/pseudocode block integration: 200/210 accepted, with all ten failures manually identified as non-pseudocode data/diagram blocks.
- Official base syllabus Version 1 plus December 2025 Version 2 update reviewed; update clarifies routes/calculator use only, with no pseudocode feature inventory change.


## Semantic acceptance test checkpoint — 4 December 2026
- Expanded parser/semantic plan with SEM01–SEM35: numeric semantics, array/record assignment, loops, CASE order, parameter passing, RETURN, text-file lifecycle, built-in signatures, DATE format configuration and FILE syntax clarification.
- These are planned acceptance cases only; they have not been executed. Parser, semantic analyser and interpreter remain unimplemented.


## DATE-format and built-in semantics checkpoint — 4 December 2026
- Found and documented a real DATE conformance gap: guide §2.2 permits a task-stated format, but current lexer only recognises dd/mm/yyyy. A configurable date-format option is required; tracked in grammar/spec and SEM32.
- Added SEM36 for documented string built-in examples and LCASE/UCASE unchanged-character behaviour; SEM37 tracks negative INT behaviour as an explicit convention question.
- Parser/runtime tests remain planned only; no parser or interpreter has been implemented.


## Latest verified checkpoint — 4 December 2026
- Workshop branch head at this checkpoint: c669d49196560f324b70b575ef3226c6aa4bd355.
- Notes branch head at this checkpoint: cdb1c971878682d5e869b096e134b5c3927dfe6c.
- Lexer: 50/50 direct tests passed. EBNF: 68 productions, zero unresolved references. Chapter lexer check: 200/210 candidate blocks accepted; ten non-pseudocode data/diagram blocks excluded after manual review. Markdown/HTML code-block counts match 224/224.
- Parser/semantic plan: SEM01–SEM37, all planned only and not executed.
- Known blockers: FILE type declaration syntax unresolved between syllabus and guide; configurable task-specific DATE format not implemented (lexer currently dd/mm/yyyy only). Parser, AST, semantic analyser and interpreter remain unimplemented.


## Final verified branch pointer — 4 December 2026
- Latest pseudocode workshop branch head: 68aa57575807efd3e102db1ed7056871b5bce050.
- The current audit and coverage matrix are saved on that branch. Lexer suite was re-fetched and re-executed at 50/50 passing; parser/semantic plan has 37 planned cases, none executed.
- Remaining blockers are unchanged: FILE declaration wording mismatch and task-specific DATE formats beyond dd/mm/yyyy. No parser/runtime exists.


## Configurable DATE format checkpoint — 4 December 2026
- Lexer API: `PseudocodeLexer.lex(source, { dateFormat })`; default `dd/mm/yyyy`.
- Supported structure: `dd`, `mm`, `yyyy` exactly once, any order, consistent `/`, `-` or `.` separator; format-token casing is ignored, so DD/MM/YYYY works. Default is `dd/mm/yyyy`.
- Validates date components and Gregorian leap years; exact configured form is distinct from slash/hyphen arithmetic. Never infer format from user locale.
- Direct lexer suite after generalizing DATE format patterns: 65/65 passing, including all three component orders and slash/hyphen/dot separators.
- Parser/editor must pass the task-stated format; no parser currently exists. Arbitrary patterns beyond the six listed are not supported.


## Exam-style keyword case lint checkpoint — 4 December 2026
- Added `PseudocodeLexer.lintStyle(source, options)` returning non-blocking warnings for non-uppercase keywords (`STYLE_KEYWORD_UPPERCASE`) with line/column.
- Normal lexer/parser input remains case-insensitive; style diagnostics do not block parsing.
- Regression suite: 59/59 passing after configurable DATE formats and style-lint additions.
- Indentation, line numbering, monospaced rendering and other visual conventions remain UI work.


## Latest continuation checkpoint — 4 December 2026
- Configurable DATE lexing implemented: `PseudocodeLexer.lex(source, { dateFormat })`; default `dd/mm/yyyy`, with configurable component order and consistent `/`, `-` or `.` separators. Task context must be passed by the future parser/editor; no locale guessing.
- Added non-blocking exam-style keyword uppercase warnings through `PseudocodeLexer.lintStyle`; ordinary lexing remains case-insensitive.
- Re-fetched and executed lexer suite: **59/59 passed**. Latest lexer SHA: `b9e67eb7cabb5977788c6373866bba8bd2ffc3d6`; test SHA: `1f0a17403b7576e742f003dee7d394a51b897245`.
- Added a complete 68-production positive/negative parser test matrix, PR01–PR68, in `pseudocode-workshop-parser-test-plan.md`. These cases are planned only; no parser exists and none have been executed.
- Grammar and coverage docs updated with DATE configuration, style lint, and the 68-production gate.
- Remaining major work: validate every PR case against grammar and refine false/ambiguous cases; implement parser/AST only after the gate; then semantic analyser/interpreter tests. FILE declaration wording remains unresolved. No production merge/deployment.


## Identifier style lint checkpoint — 4 December 2026
- Style linter now warns for non-uppercase keywords and all-lowercase/all-uppercase multi-character identifiers (`STYLE_KEYWORD_UPPERCASE`, `STYLE_IDENTIFIER_MIXED_CASE`).
- PascalCase/camelCase and single-character conventional names are accepted. Warnings are non-blocking; identifiers remain case-insensitive.
- Re-fetched lexer/tests and executed suite: **62/62 passed**. Latest lexer SHA: `2aafe6c3b3b30fb9cc27b25ac11296dd1c094fcc`; tests SHA: `b2dbb53f9173fe8bc10dc7e6ca593608b64e57b6`.


## Built-in style-lint correction — 4 December 2026
- Exempted the eight guide-defined uppercase function names RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF from mixed-case identifier warnings. They remain IDENTIFIER tokens, not keywords.
- Added regression coverage; current direct lexer suite: **63/63 passed**. Latest lexer SHA: `c719fa33a0cb6fca9899fff595520ca651cbf2f8`; tests SHA: `6390bc83bff4712b7d9770b063719efbff085fe5`.


## Generalized DATE format checkpoint — 4 December 2026
- The lexer now accepts a format containing `dd`, `mm` and `yyyy` exactly once, in any order, separated by the same `/`, `-` or `.` character. Default remains `dd/mm/yyyy`.
- Gregorian date validation is based on the selected component order. Unsupported or malformed format strings are rejected explicitly.
- Regression suite: **65/65 passed** after testing all three component orders and all three supported separators.
- Parser/editor must pass the task-stated format; no locale inference. No parser exists yet.


## Consolidated latest state — 4 December 2026
- Lexer direct regression suite re-fetched and executed: **65/65 passed**. Current lexer SHA `120834a53e5210d29d8c6924ea910e389015adea`; tests SHA `1eb9162eceaa51d0a2e84d5d501882d7405c461e`.
- DATE format option accepts dd/mm/yyyy components exactly once in any order, with a consistent `/`, `-` or `.` separator. Default dd/mm/yyyy. Parser/editor must pass the format explicitly.
- Style linter warns on non-uppercase keywords and all-uppercase/all-lowercase multi-character identifiers; exempts the eight guide built-ins (RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF).
- All 68 grammar productions have planned positive/negative cases PR01–PR68; SEM01–SEM37 are planned semantic tests. Neither suite has been executed because parser/runtime are not implemented.
- Paper 2 scope: Sections 9–12 only. Guide's random-file and OOP sections remain A2/out of scope for this parser. FILE type wording remains an unresolved syllabus/guide discrepancy.


## Paper 2 notes inventory and latest static verification — 4 December 2026
- Four chapter files contain 102 original exam-style practice questions and 224 fenced code/diagram blocks; paired HTML pages have matching PRE-block counts.
- Fresh lexer integration: 210 text fences, 200 lexed, 10 non-pseudocode diagrams/data examples manually excluded. This is not parser acceptance or algorithm verification.
- EBNF: 68 named productions; production matrix PR01–PR68 has 68 rows. Static scan leaves only `a`/`z` from the illustrative character range in the `letter` production; semantic aliases are documented.
- Lexer suite: 65/65 passed. Parser/AST/semantic analyser/interpreter remain unimplemented.


## Verified branch pointers — 4 December 2026
- `cs/pseudocode-workshop`: `02197314282a2b1ac97fadac6eae913a51779cee`.
- `cs/paper2-notes`: `28bdf0799793b996ff014a65cc0642baaa81498e` (this handover checkpoint is included in that commit).
- Lexer SHA: `120834a53e5210d29d8c6924ea910e389015adea`.
- Lexer tests SHA: `1eb9162eceaa51d0a2e84d5d501882d7405c461e`.
- Direct lexer tests: 65/65 passing. Parser/semantic tests are planned, not executed.


## Semantic test plan expanded — 4 December 2026
- Semantic acceptance plan expanded to **SEM01–SEM48**.
- Added tests for routine argument compatibility/scope, typed INPUT recovery, OUTPUT conventions, built-in errors, procedure/function call context, file identifier typing, CASE selector compatibility, arithmetic types, string concatenation and return completeness.
- Explicit implementation conventions: no implicit scalar assignment conversion; DIV/MOD require INTEGER operands; `&` accepts STRING & STRING only, no implicit coercion. Do not present these implementation policies as additional Cambridge syntax.
- All SEM cases are planned only; parser/runtime remain unimplemented.


## Latest work checkpoint — 4 December 2026
- End-to-end vectors T001–T031 now have traceability mappings to grammar productions, semantic cases, or runtime/UI/security scope.
- T030 was corrected to INPUT into individual record fields (Student.Name and Student.Score); do not assume whole-record INPUT.
- Semantic acceptance suite is SEM01–SEM48, all planned and not executed.
- Parser production matrix PR01–PR68 is present, all planned and not executed.
- Current lexer suite remains 65/65 passing. Lexer SHA: 120834a53e5210d29d8c6924ea910e389015adea; test SHA: 1eb9162eceaa51d0a2e84d5d501882d7405c461e.
- Current workshop branch head before this handover update: ea02b0b251f31d5168c1ff3ea7f8947952b7e268.
- Current notes branch head before this handover update: ed8faafeadc1c415bfd28cb5e9f54b7b59f27622.


## Parser implementation checkpoint — 4 December 2026
- Added `pseudocode-parser.js` and `pseudocode-parser-tests.js` on the isolated workshop branch.
- Parser API: `parse`, `parseExpression`, `parseExpressionList`; AST nodes include one-based, end-exclusive spans; syntax/lex errors return structured diagnostics.
- Parser tests: **46/46 passed**. Lexer tests after continuation-line support: **69/69 passed**.
- Parser integration across chapter notes: 167 complete programs, 13 standalone expressions, 3 expression lists parsed out of 210 text fences; remaining 27 inspected as 11 data/diagram examples, 15 templates/incomplete fragments and one intentionally invalid constant expression.
- All 13 pseudocode source blocks in end-to-end vector file parse; the one other fenced block is expected output, not source. No interpreter execution has occurred.
- Semantic analyser, runtime/interpreter, debugger, UI and actual output comparison remain future work. PR01–PR68 and SEM01–SEM48 remain coverage backlogs, not all individually executed.


## Parser boundary hardening checkpoint — 4 December 2026
- Parser now enforces a line break before block terminators and CASE branch boundaries; this prevents accepting same-line forms such as `OUTPUT A ENDIF`.
- Parser tests: **48/48 passed**. Lexer tests: **69/69 passed**.
- Parser API includes `parse`, `parseExpression`, `parseExpressionList`; AST includes explicit parenthesized-expression nodes.
- Lexer line continuation is suppressed after operators, commas, TO, STEP and RETURNS; ordinary statement line breaks remain NEWLINE tokens.


## AS array dimensionality enforcement checkpoint — 4 December 2026
- Parser now enforces only 1D/2D array declarations and one/two-index array accesses; 3D forms are rejected.
- Added tests for 3D declarations and 3-index accesses.
- Current suites: lexer 69/69, parser 50/50.


## Parser regression suite expanded — 4 December 2026
- Added parser tests for expression-valued array bounds, 2D subscripts, empty functions, zero-argument procedure calls, WRITEFILE and invalid OPENFILE modes.
- Current direct suites: lexer **69/69**, parser **56/56** passing.
- Semantic analyser/interpreter/UI remain unimplemented; PR01–PR68 and SEM01–SEM48 are not all individually executed.


## Latest verified test checkpoint — 4 December 2026
- Lexer: **71/71 passed**; parser: **57/57 passed**, re-fetched and executed from the committed branch.
- Chapter integration: 210 text fences; 167 complete programs, 13 expressions, 3 expression lists parsed; 27 incomplete/non-source examples excluded after review.
- End-to-end vector file: 13/13 pseudocode source blocks parse; one additional fenced block is expected-output fixture data.
- No semantic analysis or interpreter execution/output comparison exists yet.


## Scalar type and constant parser checkpoint — 4 December 2026
- Added parser coverage for all six scalar declarations and STRING/BOOLEAN/CHAR/DATE constant literals.
- Current direct suites: lexer **72/72**, parser **62/62** passed.


## Final verified checkpoint — 4 December 2026
- Workshop branch head at verification: `4354aa18f8027a0c6f62324fea647efbe72ff44a` (exact SHA recorded in GitHub branch history).
- Notes branch head before this handover update: `f29ce6001c7abbe286ffcba321712be884e054cc`.
- Lexer file SHA `6a5086b972ad38345c8bab2b0982ecf8c3f37df8`; lexer tests SHA `c46dc8dc10b38cfe77b7defe12d7168014bbbc79`; **71/71 passed**.
- Parser file SHA `5baaa19d0a7d4aa2807c218953502f9fcbbc4078`; parser tests SHA `4f8e1ea4d47685eb0df0b583494318d6af154a69`; **59/59 passed**.
- EBNF: 68 productions in 5 blocks; PR01–PR68 matrix has 68 matching rows; semantic plan has 48 SEM rows.
- Chapter integration: 210 text fences; 167 complete programs, 13 expressions and 3 expression lists parsed; 27 intentional non-complete/non-source teaching blocks excluded after review.
- Vector file: 13 pseudocode source blocks parse; one of 14 fenced blocks is expected-output fixture data.
- Parser is syntax-only. Semantic analyser, interpreter, execution engine, debugger and UI are still not implemented. No production merge/deployment.


## Parser and chapter integration checkpoint — 4 December 2026
- Current verified lexer suite: **71/71 passed**; parser suite: **59/59 passed**. Both were re-fetched from GitHub and executed. Parser must be loaded with the lexer dependency; do not use the dependency-free harness.
- Parser is a recursive-descent syntax parser and returns AST plus diagnostics. Semantic analyser, interpreter/runtime, file I/O execution, debugger and UI are still outstanding.
- Re-ran integration on the four current chapter Markdown files: 210 `text` fences; 167 parsed as complete programs, 13 as standalone expressions, 3 as expression lists; 27 schematic/incomplete/non-source teaching blocks excluded after manual review. This is parser acceptance, not semantic execution or browser rendering.
- Full ascending bubble-sort program parses; isolated IF fragments are intentionally incomplete teaching snippets.
- PR01–PR68 remains the planned production-level conformance matrix. The 59 parser tests are not exhaustive production-by-production positive/negative coverage.
- DATE formats: explicit task context is passed as `PseudocodeParser.parse(source, {dateFormat})`; accepts `dd`, `mm`, `yyyy` exactly once in any order with consistent `/`, `-` or `.` separator; default `dd/mm/yyyy`. Never infer locale.


## Current source-of-truth checkpoint — 4 December 2026
- Paper boundary: Paper 2 assesses Sections 9–12; Paper 3 assesses 13–20; Paper 4 Practical assesses 19–20 (overlapping Paper 3's A Level content). Workshop excludes Paper 4 OOP and all non-Paper-2 A Level guide syntax. Paper 2 retains record syntax, text-file handling and conceptual ADT coverage; stack/queue/linked-list pseudocode implementation is not required.
- Syllabus version: the 2027–2029 syllabus update identifies Version 2 (December 2025); it clarifies paper routes and calculator use on page 11. The linked base subject-content PDF is labelled Version 1 and should be used with the Version 2 update. Pseudocode guide remains Version 1 (September 2024).
- Parser now supports `CALL Beep` without parentheses because this exact form appears in the guide's CASE example; it also retains `CALL Beep()` and argument-bearing calls. Exact CASE and text-file examples are covered by parser tests.
- Latest direct tests: lexer **72/72**, parser **62/62**. Chapter integration from the current four chapter Markdown files: 210 text fences = 167 complete programs + 13 expressions + 3 expression lists + 27 intentionally schematic/incomplete/non-source teaching examples.
- Parser is syntax-only. Semantic analysis/interpreter/runtime, file lifecycle execution, debugger and UI are not implemented. PR01–PR68 remains the parser coverage backlog; SEM01–SEM48 remain semantic/runtime acceptance requirements.


## Final current verification — 4 December 2026
- Current source hashes: parser `33a6253341c6b456f17b973ca53481bd6f9a356d`; parser tests `2712b2eaa37157f8910d4928258c71c7c136d6b6`; lexer `6a5086b972ad38345c8bab2b0982ecf8c3f37df8`; lexer tests `6bcf03c3e6372145127c4bc653bb9f79871dd05b`.
- Direct regression suites: lexer **72/72**, parser **62/62**.
- Repeated all-four-chapter syntax integration after parser changes: 210 text fences = 167 programs + 13 standalone expressions + 3 expression lists + 27 deliberately schematic/incomplete/non-source examples.
- Exact official guide parser examples tested: nested IF, CASE (including `CALL Beep` without parentheses), FOR loops, procedure BYREF, function, REPEAT, WHILE, record declaration/field access, whole-array assignment, OUTPUT concatenation and the complete text-file example. All 12 tested examples parse.
- Paper 2 scope remains Sections 9–12 only. Latest syllabus update is Version 2 (December 2025); the linked base syllabus PDF is Version 1. Paper 4 Sections 19–20 and A Level-only guide syntax remain excluded.


## FOR/NEXT optional identifier checkpoint — 4 December 2026
- Guide §7.1 describes repeating the FOR control identifier after NEXT as good practice. Parser now accepts bare `NEXT` and `NEXT I`; supplied names are retained for later semantic/style checking. Missing the NEXT keyword remains an error.
- Added tests for bare NEXT and mismatched NEXT name. Current direct suites: lexer **77/77**, parser **81/81**. Semantic checking/runtime remain outstanding.


## Production traceability and latest parser suite — 4 December 2026
- Added `cs/paper2/pseudocode-workshop-production-traceability.md` on the workshop branch: 68 grammar productions mapped to implementation paths and direct/indirect/partial test evidence.
- Expanded parser suite to **71/71 passing**; lexer remains **71/71 passing**. Parser test SHA `2712b2eaa37157f8910d4928258c71c7c136d6b6`; parser SHA `33a6253341c6b456f17b973ca53481bd6f9a356d`.
- Grammar EBNF static reference scan: 68 productions, zero unresolved references after accounting for documented semantic aliases and lexical character classes.
- The 68-row PR map is a traceability/backlog document, not a claim that every grammar production has independent automated positive and negative tests. SEM01–SEM48 remain unexecuted semantic/runtime requirements.


## Full guide sample verification — 4 December 2026
- Re-ran the direct regression suites from committed sources: lexer **77/77**, parser **81/81**.
- Independently parsed **12/12** representative official Paper 2 guide examples: arrays, records, nested IF, CASE (including no-parentheses `CALL Beep`), FOR, BYREF procedure, function/RETURN, REPEAT, WHILE, text files, concatenation and constants.
- Lexer inventory independently checked: 45 reserved Paper 2 keywords; five word operators; eight guide built-in names remain identifiers; TRUE/FALSE are Boolean literal tokens. A2-only guide words remain unreserved.
- Current workshop branch head at this checkpoint: `953cf23580caffd25b46d46c88ecca60c0c67403`. Current parser SHA `33a6253341c6b456f17b973ca53481bd6f9a356d`, parser tests SHA `12676f6f0cf379201e46a04b48a79ac66d6e3bf0`; lexer SHA `6a5086b972ad38345c8bab2b0982ecf8c3f37df8`, lexer tests SHA `c46dc8dc10b38cfe77b7defe12d7168014bbbc79`.
- The 68-production traceability map is committed as `cs/paper2/pseudocode-workshop-production-traceability.md`. It does not replace the SEM01–SEM48 semantic/runtime gate.


## Latest malformed-input regression checkpoint — 4 December 2026
- Current direct suites: lexer **77/77**, parser **81/81**.
- Latest parser test SHA `12676f6f0cf379201e46a04b48a79ac66d6e3bf0`; latest lexer test SHA `c46dc8dc10b38cfe77b7defe12d7168014bbbc79`. Parser SHA remains `33a6253341c6b456f17b973ca53481bd6f9a356d`; lexer SHA remains `6a5086b972ad38345c8bab2b0982ecf8c3f37df8`.
- Added malformed parameter/argument lists, non-assignable assignment targets, missing field identifiers, missing expression operands and blank/comment separator tests; added STRING newline-crossing rejection.
- The vector file's 13 pseudocode source examples all parse; its expected-output fixture is not source. Semantic/runtime execution remains unavailable; SEM01–SEM48 are planned, not passed.


## Paper 3/Paper 4 boundary correction — 4 December 2026
- Corrected the earlier paper mapping: Paper 3 assesses Sections **13–20**, not 13–18. Paper 4 Practical assesses Sections **19–20**, which overlap the Paper 3 A Level syllabus content. Paper 2 is Sections 9–12 only. The workshop excludes all Sections 13–20.


## May/June 2025 Paper 22 examiner-report updates — 4 December 2026
- Added `cs/paper2/paper2-2025-examiner-report-audit.md` summarising the 2025 Paper 22 examiner observations and mapping them to note improvements.
- Updated Section 9 with the design-stage meaning of stepwise refinement; Section 10 with early-exit bubble sort, paired-array swapping and original Question 31; Section 11 with Insert-driven functions (including LEFT), RAND/INT signatures, LENGTH type limits, OUTPUT separators, block terminators and parameter interfaces; Section 12 with test-data, stub, state-transition, life-cycle and maintenance clarifications.
- Four chapter notes now contain **103 original exam-style practice questions**. Section 10 has 31 questions.
- Re-ran syntax integration after note changes: 212 text fences = 169 complete programs, 13 expressions, 3 expression lists and 27 intentionally schematic/incomplete/non-source blocks. The new paired-data bubble-sort sample parses successfully.


## June 2023–2024 examiner-report refinements — 4 December 2026
- Added `cs/paper2/paper2-examiner-report-trends-2023-2025.md` comparing recurring Paper 22 observations from 2023, 2024 and 2025.
- Section 11 now highlights Insert-supplied DATE functions, exact signatures, no CALL before functions, no function headers in calls, use of & for concatenation, Boolean comparisons, and no string-as-array indexing.
- Section 12 now reinforces selection notation in structure charts, initial state-transition arrows, transition labels and stubs producing known/expected results.
- Section 10 reinforces literal filename quoting, variable file identifiers, EOF arguments and closing every opened file. Section 9 requires scenario-specific decomposition justification.


## Full Paper 2 audit and current source-of-truth — 4 December 2026

### Branches
- Workshop branch: `cs/pseudocode-workshop`, current head at this checkpoint `66bb3fd530ddd9289f37c013437dff9f9548d3fe`.
- Notes branch: `cs/paper2-notes`; verify its head after this handover commit.

### Paper scope and notes
- Paper 2 = syllabus Sections 9–12 only. Paper 3 = Sections 13–20. Paper 4 Practical = Sections 19–20, overlapping Paper 3 A Level content. Do not add any Sections 13–20 content to Paper 2 notes/interpreter.
- Added `cs/paper2/paper2-syllabus-coverage-audit.md`: every named Section 9–12 objective mapped to note sections and practice questions; **103 total questions** (15, 31, 26, 31).
- Added `cs/paper2/paper2-2025-examiner-report-audit.md` and `cs/paper2/paper2-examiner-report-trends-2023-2025.md`; integrated recurring examiner feedback into all four chapter notes.
- Section 10 now has early-exit bubble sort with paired arrays and original Question 31. Section 11 includes Insert-driven DATE functions and exact signatures; Section 12 includes precise structure/state diagram and testing guidance; Section 9 distinguishes stepwise refinement from testing.
- Updated Markdown and HTML for all four chapters and the index. HTML duplicate-ID scan found none.

### Latest verified content integration
- Four chapter Markdown files: 212 fenced text blocks = 169 complete programs, 13 expressions, 3 expression lists, 27 schematic/incomplete/non-source examples excluded after review.
- Workshop vectors: 13/13 source examples parse; one expected-output fixture is not source.
- 12 representative official pseudocode guide examples parse.

### Current code status
- Lexer **72/72** passing; parser **80/80** passing.
- Grammar: 68 productions, zero unresolved references after documented aliases/lexical classes.
- Reserved-word audit: 45 Paper 2 keywords, five word operators, built-in function names remain identifiers, TRUE/FALSE are Boolean literal tokens. A Level-only guide words are not reserved.
- Parser remains syntax-only. Semantic analyser/interpreter/runtime, file execution, debugger, worker and production deployment are not implemented. SEM01–SEM48 are still planned; PR01–PR68 has a separate traceability matrix and is not claimed exhaustive.
- FILE declaration syntax remains unresolved: syllabus §10.1 lists FILE, but the guide shows filename STRING literals/variables and no FILE-typed declaration. Do not invent a syntax.
- No CI run or browser visual acceptance is claimed.


## Final linked-list scope and repository checkpoint — 4 December 2026
- Section 10's linked-list explanation now explicitly states that Paper 2 uses parallel arrays and an INTEGER Start index; this is not the A Level POINTER data type. Markdown and HTML both updated.
- Latest notes branch head before this handover update: `7f1d5e96d93ad9a13918ad995bf10a3b3e3b100b`. Workshop branch head: `66bb3fd530ddd9289f37c013437dff9f9548d3fe`.
- Latest Section 10 Markdown SHA `027f8a962355778c93eaf56efceddfab868bb8ff`; Section 10 HTML SHA `964250663e21ee8c59727382792bdf4197d15aac`.
- Syllabus coverage audit SHA `ca89d70af9d3c0a209ea45266137c5467920566b`; examiner trends SHA `524a4e410346f9781f250a77453e252d94e6a4bc`.
- Latest test baseline remains lexer **77/77**, parser **81/81**; 68 grammar productions; 103 original practice questions; 13/13 vector source examples parse.


## DATE format casing checkpoint — 4 December 2026
- Lexer accepts uppercase/mixed-case task-stated format tokens; DD/MM/YYYY and dd/mm/yyyy are equivalent.
- Supported structure: dd, mm, yyyy exactly once, any order, with consistent /, - or . separators. Mixed separators or repeated/missing components are rejected. Default remains dd/mm/yyyy.
- PseudocodeParser.parse(source, { dateFormat }) passes the task format to the lexer; parser test confirms uppercase format.
- Current direct suites: lexer **77/77**, parser **81/81**. The six-format list in earlier checkpoint notes is superseded by this general rule.


## Section 11 Insert-function refinement — 4 December 2026
- Added historical Insert examples (IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE, TODAY) as examples only, not guaranteed 2027 functions.
- Confirmed the 2027–2029 guide's RAND(x) range is 0 ≤ result < x. For positive x, INT(RAND(x)) yields 0 through x−1. Negative INT rounding remains an explicit workshop convention question.
- Added a DATE-versus-STRING common-mistake warning. The current Insert remains authoritative.


## Insert-supplied function registry checkpoint — 4 December 2026
- Section 11 now includes historical examples from past Inserts: IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY. They are explicitly not guaranteed 2027 functions; the current Insert is authoritative.
- Added SEM49–SEM53 for active Insert registry loading, historical DATE signatures, union argument types, additional string/character functions and unknown historical functions.
- Design rule: guide functions are core; Insert additions are per-question context. Function names remain identifiers, not lexer keywords. Future semantic analysis must check exact arity, argument types and return types.
- No semantic analyser has been implemented yet; SEM49–SEM53 are planned acceptance cases only.


## Initial static semantic analyser checkpoint — 4 December 2026
- Added pseudocode-semantic-analyser.js and pseudocode-semantic-tests.js on cs/pseudocode-workshop.
- Direct semantic suite: **62/62 passed**.
- Static coverage: declarations, scalar/array/record types, expression inference, assignments, conditions, loops/CASE typing, procedure/function signatures/calls/BYREF/returns, guide and active Insert function registry, file identifier types, READFILE STRING target and WRITEFILE STRING data.
- Added pseudocode-semantic-analysis-design.md and pseudocode-semantic-coverage.md; SEM01–SEM53 status is mapped individually.
- File open-mode lifecycle, virtual file system, runtime INPUT/OUTPUT, numeric runtime behaviour, interpreter, debugger and worker remain unimplemented. Do not claim full semantic conformance.


## Branch-aware file lifecycle semantic checkpoint — 4 December 2026
- Semantic analyser now tracks top-level file states through sequential statements, IF/CASE merges and conservative loop merges.
- Checks READFILE requires READ, WRITEFILE requires WRITE/APPEND, EOF requires READ-open, CLOSEFILE requires open, plus double-open, unclosed-at-exit and filename-variable reassignment while open.
- Semantic direct suite: **77/77 passed**.
- File lifecycle inside procedures/functions and real file I/O remain unimplemented. WRITE truncation, APPEND persistence and EOF cursor behaviour are runtime requirements, not verified by static analysis.


## Section 12 — Latest semantic filename-alias checkpoint — 4 December 2026

- Resumed from `cs/pseudocode-workshop` and addressed the previously documented filename literal/variable correlation limitation.
- Static STRING filename values now propagate from literal assignments and STRING-to-STRING assignments. IF/CASE merges preserve the alias only if every path agrees; different branch values are not conflated.
- BYVAL filename reassignment changes only the callee-local binding. BYREF reassignment writes back to the caller's filename identity, including nested BYREF calls. Reassignment while open remains diagnosed.
- Added FILECALL21–FILECALL29. Latest direct committed-source suites: lexer **77/77**, parser **81/81**, semantic analyser **106/106** (264/264 total).
- The direct tests were executed in an isolated JS runtime after fetching committed GitHub source; this is not a GitHub Actions/CI result.
- Remaining alias limitation: computed/runtime STRING values and path equality without static evidence are unresolved. Runtime file contents, actual file I/O, interpreter, worker, debugger and UI remain unimplemented.
- Continue PR01–PR68 independent positive/negative parser conformance audit. Keep `cs/pseudocode-workshop` and `cs/paper2-notes` isolated. No production merge/deployment or production branch change.


## Section 13 — Chapter integration rerun — 4 December 2026

- Re-fetched the current Sections 9–12 Markdown drafts and re-ran all fenced \`text\` blocks against the workshop parser.
- **212** text fences total: **169** complete programs, **13** standalone expressions, **3** expression lists, **27** excluded diagrams/data/templates/non-source or incomplete blocks. No included complete source or expression fixture failed parsing.
- A diagnostic-only semantic sweep of the 169 programs produced 260 errors across 99 snippets, mainly SEM001 undeclared identifiers and SEM004 type/shape mismatches. Since many blocks are isolated examples without their surrounding declarations, this is not a full semantic correctness verdict; the diagnostics require contextual review and were not auto-fixed.
- Current direct source suites: lexer **77/77**, parser **81/81**, semantic analyser **106/106** (264/264). No CI run is claimed.
- Next: continue PR01–PR68 production-to-test mapping and independently add positive/negative parser cases where gaps are verified. Keep the two branches isolated and do not merge/deploy.


## Section 14 — Latest parser conformance and semantic audit — 4 December 2026

- Continued the PR01–PR68 audit and added seven targeted parser negatives: unexpected top-level token, missing ARRAY OF, empty record, missing IF THEN, duplicate ELSE, missing REPEAT UNTIL and missing WHILE ENDWHILE.
- Added semantic tests for reversed constant array bounds, wrong procedure/function call arity, and computed STRING filename values that cannot be statically proven to equal a literal path.
- Latest direct committed-source tests: lexer **77/77**, parser **88/88**, semantic analyser **110/110** (**275/275** total).
- Re-ran the four chapter drafts: 212 text fences = 169 complete programs, 13 standalone expressions, 3 expression lists and 27 excluded non-source/incomplete blocks. All complete source/expression blocks parse. The diagnostic-only semantic sweep emitted 260 errors across 99 snippets, mainly undeclared identifiers and type/shape mismatches; because many snippets omit surrounding declarations, this is not a full semantic verdict and no diagnostics were auto-fixed.
- The production traceability map now records the new targeted parser evidence and latest counts. PR01–PR68 remains a backlog, not an exhaustive certification.
- Branch heads at this checkpoint: workshop cs/pseudocode-workshop = 165aa8b65db9fe0945d14583c751ba05af6166e5; notes/research cs/paper2-notes = this handover update's resulting commit.
- No CI run, merge, production deployment, runtime execution or production branch modification is claimed.


## Section 15 — Expanded malformed statement parser coverage — 4 December 2026

- Added ten more parser negative tests for missing OPENFILE mode/filename, missing READFILE destination, missing WRITEFILE expression, missing CASE terminator, missing function RETURNS, malformed procedure parameter colon, missing INPUT target, missing OUTPUT expression and missing ARRAY element type.
- Current direct committed-source suites: lexer **77/77**, parser **98/98**, semantic analyser **110/110** (**285/285** total).
- This improves selected PR26, PR31, PR32, PR42, PR43, PR45 and PR52–PR55 rows. PR01–PR68 remains a broader partial/indirect conformance backlog.
- Four-chapter parser integration remains 212 fences: 169 programs, 13 expressions, 3 expression lists, 27 exclusions. These chapter files were not changed during this parser test-only update.
- No CI run, merge, deployment, runtime execution or production change is claimed.


## Section 16 — Aggregate assignment and assignable-target checkpoint — 4 December 2026

- Added parser regressions for 2D array-element assignment, array-of-record field assignment, and whole-array/record identifier assignment targets.
- Added semantic regressions for assignment to CONSTANT, incompatible whole-array element types, and array-of-record field assignment.
- Current direct committed-source suites: lexer **77/77**, parser **101/101**, semantic analyser **113/113** (**291/291** total).
- This strengthens PR41/PR57 and aggregate semantic coverage. PR01–PR68 remains an open conformance matrix.
- Current chapter integration remains 212 fences: 169 programs, 13 expressions, 3 expression lists and 27 excluded blocks. The chapter files have not changed since the last integration run.
- No CI run, merge, deployment, runtime execution or production change is claimed.


## Section 17 — CASE and REPEAT file-flow audit — 4 December 2026

- Added filename-alias merge tests for CASE branches that agree or disagree on a literal filename value.
- Improved REPEAT static file-flow analysis: it models the mandatory first iteration and a possible second iteration; the second path is omitted when UNTIL is the literal TRUE.
- Added regression cases for filename assignment within REPEAT, safe open/close across iterations, and a possible double-open when a file remains open.
- Current direct committed-source suites: lexer **77/77**, parser **101/101**, semantic analyser **118/118** (**296/296** total).
- This is a bounded static approximation, not a general loop fixed-point proof or runtime execution. PR01–PR68 remains incomplete.
- Workshop branch latest commit: dc51de9f50140a9317d6b0d843e87b5beebe5b3e. Notes/research branch is updated separately below.
- No CI run, merge, deployment or production modification is claimed.


## Section 18 — Branch-sensitive BYREF alias correction — 4 December 2026

- Adversarial tests found that mutating a routine's in-memory alias map could leak a BYREF filename change from one IF/CASE branch into another.
- Corrected the model: routine parameter alias bindings now live in the cloned/merged abstract file state. Nested BYREF write-back updates the caller binding in that same branch-specific state.
- Added tests proving that one-branch reassignment becomes uncertain and identical reassignment on every branch remains definite.
- Latest direct committed-source suites: lexer **77/77**, parser **101/101**, semantic analyser **120/120** (**298/298** total).
- Latest workshop branch head: 7553651d5f101c3f597a5d19552fbb4dc746b309.
- This remains static filename identity analysis. Computed/runtime STRING values, file contents, interpreter/runtime and UI remain outside scope. No CI, merge, deployment or production modification is claimed.


## Section 19 — Argument-list and RETURN parser edge cases — 4 December 2026

Added four parser regressions for leading/doubled procedure-call argument commas, a leading function-call argument comma, and RETURN without a value. The parser suite is now **105/105**. Current direct suites: lexer **77/77**, parser **105/105**, semantic analyser **120/120** (**302/302** total).

This strengthens PR37/PR38 negative evidence but does not complete PR01–PR68. Latest workshop branch head: 7a7b6b89423b21b684e9eba80d1120c69c0581a5. No CI, merge, deployment or production change is claimed.


## Section 20 — Latest parser separator and file-target audit — 4 December 2026

- Added six parser regressions: blank/comment-only separators between IF clauses and CASE branches; blank/comment separators before loop terminators; CLOSEFILE with literal and variable identifiers; READFILE with array-element and record-field destinations; and optional NEXT identifier preservation.
- Current direct committed-source suites: lexer **77/77**, parser **111/111**, semantic analyser **120/120** (**308/308** total).
- Re-ran Sections 9–12 text fences: 210 total = 167 complete programs, 13 standalone expressions, 3 expression lists, and 27 schematic/incomplete/non-source blocks. All 183 source programs/expressions parse. This supersedes the previous 212-fence count from a different extraction method.
- PR19 and PR49/PR54/PR56 have stronger evidence, but the PR01–PR68 matrix remains partial/indirect where noted.
- Latest workshop commit: 30e523b2c00ddd381396e2b6de0a6e3ce8abb2d2. No CI, merge, deployment, runtime execution or production change is claimed.


## Section 21 — CASE range semantic validation — 4 December 2026

- Added two SEM008 semantic tests: CASE range endpoints must match the selector type, and the lower endpoint must not exceed the upper endpoint.
- This closes the previously marked static type/order test gap for PR47. Runtime CASE matching remains unimplemented.
- Latest direct suites: lexer **77/77**, parser **111/111**, semantic analyser **122/122** (**310/310** total).
- Latest Sections 9–12 integration remains 210 text fences: 167 programs, 13 expressions, 3 expression lists and 27 excluded teaching/template/data blocks.
- Workshop documentation and coverage matrices updated. No CI, merge, deployment, runtime execution or production change is claimed.


## Section 22 — CASE first-statement line wrapping — 4 December 2026

- Found a real grammar/parser mismatch: the grammar permits the first statement in a CASE branch or OTHERWISE body to start on the line after its colon, but parser implementation required same-line start.
- Updated parser to skip newline tokens after each branch colon before parsing the first statement.
- Added four tests: next-line ordinary branch; next-line OTHERWISE; blank/comment lines before ordinary branch body; blank/comment lines before OTHERWISE body.
- Latest direct suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122** (**314/314** total).
- PR19 now has direct tests for this CASE line-wrapping behaviour. General multiline expression wrapping is not claimed.
- Latest workshop docs and traceability matrix updated. No CI, merge, deployment or production change.


## Section 23 — Direct parser production coverage refinement — 4 December 2026

- Added three AST-asserting parser regressions for PR21 top-level dispatch (record declaration, procedure, function, variable declaration and executable statement in one program), PR24 named record types in procedure parameters/function returns, and PR30 multiple independently typed record fields.
- Updated the production traceability table and parser test plan. PR21, PR24 and PR30 now have direct evidence instead of indirect classifications.
- PR10, PR11, PR13 and PR16 remain honestly classified as indirect because they are scanner/helper-level productions; complete DATE, STRING and numeric token tests exercise them without exposing artificial standalone grammar rules.
- Direct committed-source suites rerun: lexer **77/77**, parser **118/118**, semantic analyser **122/122** (**317/317** total; zero failures).
- Test execution was performed against fetched committed source in an isolated JavaScript runtime. This is not a GitHub Actions/CI claim.
- Latest workshop branch documentation commit: `116570a82ec4f92cab16858923a9c4f9d4014afb`. No merge, deployment, runtime implementation or production modification.


## Section 24 — DATE-width and quoted-literal lexical boundaries — 4 December 2026

- Added four lexer regressions: short day/month components do not form DATE tokens; a five-digit year does not form a DATE token; apostrophe is ordinary content inside STRING; and a double quote is valid content inside CHAR.
- Updated PR10, PR11 and PR13 from indirect to direct lexical evidence. PR16 remains indirect because `digit` is a scanner helper exercised through complete numeric token cases.
- Latest direct-source suites: lexer **81/81**, parser **118/118**, semantic analyser **122/122** (**321/321** total, zero failures). Tests were run against fetched committed source in an isolated JavaScript runtime, not CI.
- Latest workshop branch commit: `4a2dc16eecfa4fe64b679665592beb3e651977d6`. No merge, deployment, runtime implementation or production modification.


## Section 25 — Expression precedence and associativity audit — 4 December 2026

- Added five direct parser tests for multiplication-before-addition, left-associative subtraction, NOT/relational binding, AND-before-OR, and rejection of unparenthesised chained relational comparisons.
- Updated grammar, grammar coverage and parser test plan. These tests assert the documented workshop convention; Cambridge does not publish a complete mandatory precedence table for every logical operator, so teaching examples should continue to use parentheses for compound Boolean expressions.
- Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **122/122** (**326/326** total, zero failures). Executed against fetched committed source in an isolated JavaScript runtime; no CI claim.
- Latest workshop branch commit: `8871b27694ad505a2a01d27cede7cf41e226e2b1`. No production merge/deployment or runtime implementation.


## Semantic expression/type regression checkpoint — 4 December 2026

- Added seven semantic tests covering BOOLEAN requirements for IF/WHILE/UNTIL, mixed INTEGER/REAL relational comparisons, function return-type matching, function argument-type matching, and BYREF assignability.
- The tests passed against the existing analyser; no implementation defect was found, so no semantic analyser code change was made.
- Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **129/129** (**333/333** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source; not CI.
- Updated semantic coverage and Paper 2 conformance audit. Runtime/interpreter/file I/O remain outside current implementation.


## Function return-path verification — 4 December 2026

- Added five tests for nested IF/CASE all-path returns, CASE without OTHERWISE, a CASE fall-through branch, nested IF missing an ELSE return, and unreachable statements after guaranteed RETURN.
- All five passed; no analyser code change was required.
- Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **134/134** (**338/338** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source; not CI.
- Semantic coverage and conformance audit refreshed. No production merge/deployment.


## Chapter pseudocode fence re-audit — 4 December 2026

- Re-scanned 212 `text`/untagged code fences across Sections 9–12 using the latest workshop lexer/parser.
- 17 whole-program parse non-passes were all intentional non-program content: five expression-only blocks (all five passed the expression/expression-list parser), six diagrams, five schematic syntax templates, and one deliberately incomplete IF illustration.
- No malformed complete program example was identified in this scan. This is a syntax check only, not a semantic proof or external approval.
- Updated `paper2-syllabus-coverage-audit.md` with method and classification. Preserve the earlier documented 183 complete program/expression fence baseline; this scan is a fresh classification check rather than a replacement count.


## Record and Insert-signature semantic verification — 4 December 2026

The isolated pseudocode workshop now has direct semantic regression coverage for nested record fields, array elements containing records, incompatible record assignments, and active examination Insert function metadata. The test set also verifies the eight guide-listed callable functions and their parameter/return contracts, confirms LEFT is only accepted when supplied by the active Insert, checks Insert parameter type unions and return types, and rejects Insert definitions that conflict with guide core functions.

Latest direct-source suites on `cs/pseudocode-workshop`: lexer **81/81**, parser **123/123**, semantic analyser **157/157** (**361/361** total, zero failures). This was isolated direct-source execution, not CI. The Section 11 notes already explain that the current examination Insert is authoritative, that LEFT/date functions may be Insert-supplied, and that historical signatures are not guaranteed in a future paper; no chapter rewrite was necessary for this finding.


## Repeat-loop return-path semantic fix — 4 December 2026

A deeper control-flow regression pass found and fixed a real edge case in the pseudocode semantic analyser: a function whose REPEAT body returns on every possible path was incorrectly flagged as missing a return. REPEAT executes its body at least once, so the analyser now recognises guaranteed returns through that body. WHILE remains non-guaranteed because it may execute zero times; FOR is likewise not treated as guaranteed. Four new tests cover unconditional REPEAT return, nested IF all-path return inside REPEAT, REPEAT without a return, and a WHILE body containing RETURN.

Latest workshop direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **161/161** (**365/365** total, zero failures). Isolated JavaScript execution from fetched committed source, not CI. Workshop changes remain on `cs/pseudocode-workshop`; no production merge or deployment.


## Latest checkpoint — Insert metadata validation — 4 December 2026

The next semantic analyser gap was malformed active examination Insert metadata. Previously malformed entries could be silently ignored and unsupported type names could be registered. The analyser now validates registry shape, function names, required fields, supported scalar return/parameter types, and non-empty parameter type unions. Invalid metadata produces SEM015; SEM014 remains reserved for file-identifier and file-lifecycle diagnostics; collisions with guide/core functions still produce SEM013. Six new negative regression tests were added.

Latest direct-source test result on `cs/pseudocode-workshop`: lexer **81/81**, parser **123/123**, semantic analyser **167/167** (**371/371** total, zero failures). Executed from fetched committed source in an isolated JavaScript runtime; not CI. The code change and tests remain on the workshop branch. No production merge or deployment.


## Paper 2 notes vocabulary cross-check — 4 December 2026

A 79-term presence sweep across Sections 9–12 notes found all 79 selected syllabus/guide terms in their expected chapter file. This was a mechanical presence check only; it does not prove explanatory completeness or semantic correctness. The syllabus-to-notes matrix remains the detailed coverage record, and external teacher/learner review is still pending.


## Deep content-quality checkpoint — 4 December 2026

First substantial notes review completed. Corrected a duplicated declaration in Section 11, four REAL accumulator initialisations that used integer literals, and a contradictory linked-list insertion/deletion worked example in Section 10. The revised linked-list sequence was traced independently and produces A → B → Y → X → C after insertion and A → B → X → C after deleting Y.

Checks: 210 explicit `text` fences reviewed with the parser (167 complete programs accepted; 43 intentionally schematic expressions/templates/isolated statements/diagrams); 10 representative contextual programs passed parser and semantic analysis with zero errors; all 103 original practice questions have matching suggested-answer details blocks and closing tags. Isolated snippet semantic diagnostics are expected for teaching fragments, missing surrounding declarations, and the intentionally incorrect Function-versus-OUTPUT exercise. Not CI, not external Cambridge approval. FILE type syntax remains flagged. No production merge/deployment.


## Whole-array and whole-record assignment checkpoint — 4 December 2026

Added Section 10 notes for assigning a complete record to another variable of the same record type and assigning a whole array to another array of matching size and element type. Explicitly distinguished whole-array assignment from unsupported array-slice notation. Existing semantic tests already cover compatible/incompatible whole-array assignment and same/different record-type assignment; targeted checks of the new examples passed/rejected as expected.

Latest chapter syntax sweep: 212 explicit text fences, 169 complete programs parse, 43 intentional non-program fragments/templates/expressions/diagrams. No malformed complete program found in this sweep.


## Pseudocode style and ADT trace checkpoint — 4 December 2026

Added Cambridge presentation conventions (keyword/identifier case, identifier rules, indentation and comments) to Section 9. Added explicit stack Top and circular queue Front/Rear array-state traces to Section 10, without adding implementation pseudocode that the syllabus does not require.


## Examiner-report precision checkpoint — 4 December 2026

Added guidance for first-record/file-existence scenarios in Section 10 without inventing unavailable file functions. Updated Section 12 state-transition teaching to explain the initial arrow and input/event plus output/action labels where specified by the scenario. This follows the stored 2023–2025 examiner-report trend audit.


Updated the Section 12 state-transition practice question so the scenario supplies an initial state and explicit outputs; the suggested diagram now includes the initial arrow and input/output transition labels.


## Consolidated quality checkpoint — 4 December 2026

Latest verified snapshot:
- Direct-source workshop tests: **371/371 passed** — lexer 81/81, parser 123/123, semantic analyser 167/167. Isolated JavaScript execution from fetched committed sources; not CI.
- Four chapter files contain **103 original practice questions**; all 103 have matching suggested-answer details blocks and closing tags.
- **212 explicit `text` fences** were checked by the current parser: 169 parse as complete programs; 43 are intentional expressions, syntax templates, isolated statements or diagrams. No malformed complete program was identified in this sweep.
- Ten representative contextual complete programs passed semantic analysis with no errors. Four additional assignment checks confirmed that matching whole-record/whole-array assignments pass and mismatched array size/type assignments are rejected.
- A separate manual trace check confirmed the Section 9 eligibility example outputs 2, the Section 10 bubble sort produces ascending order, paired sensor IDs remain attached to their readings, linear search finds index 4 and safely reports not found, and the delivery-charge example gives 27.75 for a 12.5 kg parcel.
- A declaration scan found no remaining duplicate DECLARE/CONSTANT identifiers within individual explicit text fences.
- Notes branch comparison from the previous checkpoint: **31 commits ahead, 0 behind**. Workshop branch: **4 commits ahead, 0 behind**.

Content corrections/additions in this review include duplicate declaration removal, REAL accumulator literal corrections, linked-list link-trace correction, whole-record and whole-array assignment rules, Cambridge pseudocode presentation conventions, stack/circular-queue array traces, file first-record mode guidance, and state-transition initial/input-output labels. The FILE type declaration ambiguity remains explicitly unresolved rather than guessed. External teacher/learner review remains pending. No production merge or deployment.


## Latest checkpoint — deeper Paper 2 content and HTML review — 4 December 2026

Recent work on `cs/paper2-notes`:

- Expanded Section 12 structure-chart teaching to cover module rectangles, parent/child call relationships, selection diamonds for either/or branches, curved-arrow repetition, directional open-circle data parameter/return markers and filled-circle control/flag markers. Strengthened Question 27 to test selection, a BOOLEAN control/flag parameter, and complete data/return direction.
- Clarified Section 10 queue pointer convention: Rear means the last occupied position; the next enqueue advances it before storing.
- Synchronized HTML and Markdown chapter examples. Restored whole-record and whole-array assignment, corrected the linked-list insertion/deletion example, changed REAL initial values to 0.0, restored the input statement in a nested IF example, removed a duplicate declaration from the CASE range example, formatted the RAND/INT composition as code, and aligned state-transition labels.

Verification:
- 229/229 Markdown code/diagram blocks have matching HTML PRE blocks after entity normalization.
- Four HTML pages: no duplicate IDs and no broken in-page anchors.
- 215 text/pseudocode fences: 171 complete programs, 13 standalone expressions, 3 expression lists and 28 intentional diagrams/data/templates/incomplete teaching fragments.
- Direct-source tests: lexer 81/81, parser 123/123, semantic analyser 167/167 = 371/371. Isolated source execution, not CI.
- Semantic sweep of parser-valid examples is diagnostic-only because many examples are intentionally isolated. The one function-return completeness diagnostic is the deliberate incorrect example in Question 23; no SEM002 type-compatibility or SEM005 array-bound diagnostics were found.

No production merge/deployment. Continue the manual question/answer validation against syllabus, pseudocode guide and past-paper mark schemes. External teacher review and timed learner testing remain open.


## Diagnostic-code correction — 4 December 2026

Caught and corrected a diagnostic namespace collision in the semantic analyser. SEM014 was already used for file-identifier and file-lifecycle errors, so active Insert metadata validation now uses SEM015. Six Insert metadata tests assert SEM015; existing file lifecycle tests continue to assert SEM014. Latest direct-source tests: lexer 81/81, parser 123/123, semantic 167/167 (**371/371**, zero failures). Not CI.


## Section 9 answer-completeness checkpoint — 4 December 2026

Three Section 9 pseudocode practice answers were made self-contained by adding declarations and suitable types: the seven-day temperature count, five-number total, and flowchart-to-pseudocode pass/fail answer. REAL totals use 0.0. Each revised program passes the current parser and semantic analyser with zero diagnostics.

Also propagated the Section 12 structure-chart selection/iteration and parameter/return notation into the learning objectives, Question 7 answer, quick revision sheet and mastery checklist. The four HTML pages remain synchronized with Markdown code/diagram blocks.


## Latest verification — 4 December 2026

Final Section 12 Question 27 now specifies the complete interface: ReadOrder supplies OrderTotal and IsMember; Main passes OrderTotal (open-circle data marker) and IsMember (filled-circle control/flag marker) to CalculateFinalCost; the selected alternative function returns FinalCost; CalculateFinalCost returns it to Main; Main passes it to DisplayResult. The six-mark question now tests selection, control/data markers and the direction of all relevant values.

Final verification after these edits:
- Direct-source regression suites: **371/371** (lexer 81/81, parser 123/123, semantic 167/167), zero failures; isolated execution, not CI.
- Notes syntax inventory: **215** text/pseudocode fences = 171 complete programs, 13 expressions, 3 expression lists, 28 intentional non-source teaching blocks.
- Markdown/HTML block parity: **229/229**.
- Four HTML pages: zero duplicate IDs and zero broken in-page anchors.
- The three newly completed Section 9 pseudocode answers parse and pass semantic analysis with zero diagnostics.

Continue with a final pass over explanatory examples and then external teacher/timed learner review. No production merge or deployment.


## Latest correction — Section 12 structure-chart interfaces — 4 December 2026

A further manual audit found Question 27's ReadOrder outputs were described as supplied to Main but were not shown in the answer's parameter/return list. It also included a ValidateOrder child without a specified interface. Fixed the task: ReadOrder reads and validates, returns OrderTotal and IsMember to Main, and ValidateOrder was removed. The suggested answer now explicitly shows the two return arrows and all subsequent parameter/return flows. Markdown and HTML were updated.

Grounding: 9618/21/M/J/23 Paper 2 Question 7(b)(ii) and its mark scheme require correct module interconnections, all and only parameters, and a selection diamond. The official examiner report notes the selection diamond was commonly omitted where the prompt said "either". The official 2027–2029 pseudocode guide does not itself specify structure-chart symbol conventions. Focused HTML check: 19 Section 12 text fences and 19 PRE blocks; seven Mermaid diagrams are rendered separately. Full parity is not claimed from this focused check.


## Latest checkpoint — Section 10 ADT edge cases — 4 December 2026

Section 10 now explains how an array-based circular queue must distinguish full and empty states when indices wrap, and includes linked-list boundary cases: insert at head, delete head, delete tail, insert into empty list, delete only node. No ADT implementation pseudocode has been added; the syllabus only requires understanding and using these structures, including add/edit/delete and array implementation.

Found and corrected a Markdown/HTML ordering mismatch: the whole-record assignment example was in a different position in HTML. Section 10 now passes focused exact-order parity: 74 Markdown text fences match 74 HTML PRE blocks after entity decoding; zero duplicate HTML IDs. New queue and linked-list explanations are synchronized.

Latest workshop tests re-run from fetched committed source: lexer 81/81, parser 123/123, semantic 167/167 = 371/371, zero failures. Isolated execution, not CI. No production merge/deployment.


## Latest checkpoint — Section 9 answer completeness — 4 December 2026

Found and corrected an undeclared `Mark` in the Section 9 Question 14 flowchart-to-pseudocode suggested answer. Added `DECLARE Mark : INTEGER` and synchronized the HTML. Re-ran the complete pseudocode answers in Questions 5, 8 and 14 through the current parser and semantic analyser: all 3 passed with zero diagnostics. Section 9 has 24 Markdown text fences matching 24 HTML PRE blocks in exact order; no duplicate HTML IDs.


## Latest checkpoint — Section 11 worked-answer validation — 4 December 2026

Section 11 practice examples were semantically checked in context. Fixed undeclared Result variables in both precedence examples, added declaration/input for Mark in the CASE-range example, and made the BinRecord type plus Bins array declaration explicit for the record-function exercise. The intentionally incorrect Question 23 function still uses OUTPUT instead of RETURN and correctly triggers the expected missing-return diagnostic.

Results: 19 of 20 practice text blocks pass parsing and semantic analysis without diagnostics; one intentional negative example is correctly flagged. Section 11 Markdown/HTML parity: 98/98 text fences match HTML PRE blocks in exact order; no duplicate HTML IDs.


## Latest checkpoint — four-chapter delivery verification — 4 December 2026

Section 12 Question 21 now states that the existing program variables are already declared; Question 24 states that Main has declarations for Total, Count and Average. Contextual checks for Q9, Q21, Q24 and the full Q30 integration program pass parser and semantic analysis: 4/4, zero diagnostics.

All four chapters now pass exact ordered Markdown text-fence to HTML PRE parity:
- Section 9 24/24
- Section 10 74/74
- Section 11 98/98
- Section 12 19/19
- Total 215/215

No duplicate HTML IDs or broken in-page anchors in any of the four pages. This is text-block/anchor validation, not a visual browser/accessibility review. Latest semantic workshop test baseline remains 371/371; isolated source tests, not CI.


## Section 10 contextual checks — 4 December 2026

Four context-dependent data-structure answers were tested with their stated surrounding declarations/types: record-field access, nested 2D-array traversal, array-of-record assignment, and 2D-array-of-record field assignment. All 4/4 passed parser and semantic analysis with zero diagnostics. Detached fragments such as one field assignment or a single file command can produce expected context diagnostics and must not be mistaken for malformed complete programs. Standalone bubble-sort, linear-search, file-reading and array-processing examples passed the focused checks.


## Latest continuation checkpoint — 4 December 2026

- Continued the planned practice-answer audit against Cambridge Paper 2 examiner reports and the 2027–2029 pseudocode guide.
- Found one concrete answerability defect in Section 10 Question 31: the prompt required a full bubble-sort algorithm with paired sensor identifiers, but the suggested answer only said to reuse Section 4.8. Replaced it with the complete solution (declarations, initialisation, early-exit WHILE, decreasing-bound FOR, adjacent key swap, paired identifier swap and pass update). Updated cs/paper2/section-10-notes.md and cs/paper2/section-10.html together.
- Cross-checked Section 10 file practice against June 2024 Paper 22 examiner feedback: the examples correctly use quoted filename identifiers, EOF with the file identifier, an EOF-controlled WHILE, READFILE inside the loop, CLOSEFILE with the filename, and WRITE versus APPEND appropriately.
- Cross-checked Section 11 function/parameter practice against June 2024 Paper 21/22 feedback and the official 2027–2029 guide §8.3: functions use RETURN and ENDFUNCTION; procedures use CALL; parameters are passed through the interface; a BYREF marker may cover subsequent parameters passed by the same method. No change was needed in the reviewed examples.
- Section 12 test-data teaching explicitly requires expected results and isolation of the rule being tested; structure-chart Q27 includes the selection diamond and all parameter/return directions. No additional correction was justified in this pass.
- Evidence and source URLs recorded in cs/paper2/RESEARCH.md. The June 2024 examiner report is an older-syllabus trend source, not proof of exact 2027–2029 question predictions.
- Next: continue the remaining practice-answer audit, prioritising Section 9 flowchart branch labels and Section 12 test-data/model-choice explanations; then synchronize any justified changes and re-run exact Markdown/HTML parity and targeted parser/semantic checks.
- No production changes, merges or deployments.


### Verification details — paired-array bubble-sort correction
- Section 10 Q31 parser check: success, zero parser diagnostics; semantic check: zero diagnostics.
- Four independent algorithm traces (mixed, sorted, reverse, duplicate-key inputs) all produced ascending readings and preserved the reading-to-ID mapping.
- Section 10 exact ordered Markdown/HTML parity: **75/75** text fences and PRE blocks; zero duplicate IDs; zero broken anchors.
- Re-fetched full workshop suites: lexer 81/81, parser 123/123, semantic 167/167 = **371/371** direct-source tests, zero failures. Not CI.
- Current branch head after this checkpoint: `a62bafaede4c12aaade72abcf9b7d04d499b0bb1`.


## Latest continuation checkpoint — 4 December 2026 (Sections 9 and 12)

- Section 9: added an explicit exam reminder to label the Yes/No arrows leaving each decision diamond. The June 2024 Paper 21 examiner report records missing decision-branch labels as a common mark-loss pattern. Existing flowchart practice diagrams were checked and already include branch labels.
- Section 12: refined the Iterative-versus-RAD comparison. The earlier wording risked implying that iterative development only gathers feedback at cycle-end; the corrected answer states that both approaches can use feedback and distinguishes RAD through rapid prototyping, time-boxing, intensive user involvement and potential reuse/rapid-development tools.
- Updated the Markdown and HTML pages for both chapters.
- Rechecked all four chapter text blocks (excluding Mermaid diagrams): S9 24/24, S10 75/75, S11 98/98, S12 19/19; exact ordered parity. Zero duplicate HTML IDs and zero broken in-page anchors.
- The paired-array bubble-sort correction remains parser/semantic clean, with four independent input traces passing. Workshop suites remain lexer 81/81, parser 123/123, semantic 167/167 = 371/371 direct-source tests, not CI.
- No production merge/deployment. Continue the remaining manual answer audit, then update checkpoints and run a final all-chapter validation.


## Latest Section 12 test-data terminology checkpoint — 4 December 2026

- Refined the Section 12 distinction between normal, abnormal, extreme and boundary test data after rechecking the May/June 2025 Paper 22 examiner report and Paper 21 mark scheme.
- Extreme = lowest/highest valid input; boundary = at, just inside or just outside a validation threshold; abnormal = invalid input. A just-outside boundary test can also be abnormal, and a valid endpoint can be normal/extreme/boundary simultaneously. Added the important scenario constraint that impossible values (e.g. negative readings from a sensor that cannot produce them) must not be selected.
- Updated Section 12 teaching, example test-data table, Q18 suggested answer, quick revision sheet and HTML counterpart.
- Source notes recorded in cs/paper2/RESEARCH.md. The 2025 report is evidence of examiner terminology and common errors, not a prediction of future questions.


### Validation checkpoint — all four chapter pages
- After the Section 12 test-data terminology correction, all four Markdown/HTML pages were re-fetched and checked: S9 24/24, S10 75/75, S11 98/98, S12 19/19 ordered text-code blocks match (Mermaid diagrams excluded); zero duplicate IDs and broken anchors.
- Section 10 Q31 still parses and passes semantic analysis with zero diagnostics; four independent algorithm traces confirm sorted order and preserved reading/ID pairs.
- Latest direct workshop suites remain 371/371 (lexer 81/81, parser 123/123, semantic 167/167), zero failures. No workshop code changed in this notes-only pass; this is not CI.
- Current checkpoint before this handover refresh: 6e977dbff37faa2b0b9811751187a747b76a8f0d.


## Section 12 life-cycle model selection checkpoint — 4 December 2026

- Added an explicit distinction between why a development life cycle is used and why different life-cycle models are needed. The latter requires reference to differing project constraints, not generic benefits such as organisation or testing.
- Revised Q5 so the suggested answer selects Iterative as the primary choice and justifies it from the scenario. RAD is retained as a separately justifiable alternative, not listed as a second unexplained choice.
- Updated Section 12 Markdown and HTML together. Evidence: June 2025 Paper 22 examiner report notes candidates often answered the general purpose of a life cycle instead of the need for different models.


### Post-life-cycle-refinement verification
- Section 12 Q5 now selects Iterative as the model answer and explains when RAD could also be justified; Markdown and HTML content match.
- Rechecked all four chapters after the latest edit: ordered text-code parity S9 24/24, S10 75/75, S11 98/98, S12 19/19; zero duplicate IDs and broken anchors.
- No pseudocode workshop source changed in this refinement. The most recent full direct-source test run remains 371/371 (not CI).
- Latest branch head before this checkpoint refresh: 9ed48a40b2c3d8e49fc93772089aca3eb518137d.


## Latest continuation checkpoint — test-plan precision and cross-checks (4 December 2026)

- Refined Section 12 §7.2 to state when test-plan fields are completed: define test data and expected results from the specification before running; record actual results only after execution; compare and mark Pass/Fail; repeat relevant tests after fixes (regression testing). Explicitly warn not to invent actual results before running the test.
- Updated Section 12 Markdown and HTML together.
- Rechecked official 2027–2029 syllabus §12.3 and pseudocode guide §§8.3/9.1. The existing BYREF grouping in Section 11 Q22 and Section 12 Q30 is valid; a repeated BYREF keyword is not required for consecutive parameters using the same passing method. File identifiers may be literal strings or STRING variables, and EOF accepts the file identifier.
- Section 12 Q30 structure-chart-derived pseudocode parses and passes semantic analysis with zero diagnostics.
- Four-chapter ordered Markdown/HTML parity: S9 24/24, S10 75/75, S11 98/98, S12 19/19 (Mermaid diagram blocks excluded); zero duplicate IDs and broken anchors.
- Workshop source unchanged; last complete direct-source regression result remains 371/371 (lexer 81/81, parser 123/123, semantic 167/167), not CI.
- No production merge/deployment. Continue auditing answer precision and scenario alignment.



## Latest continuation checkpoint — practice-answer precision (4 December 2026)

- Continued the Section 9 and Section 12 manual practice-answer audit.
- Section 12 Q17: clarified the four-mark strategy-versus-plan answer. Planned test cases, data and expected results are distinguished from actual results and Pass/Fail outcomes, which are recorded after execution.
- Section 12 Q12: expanded the three-mark explanations for syntax, logic and run-time errors so each identifies the type, explains the scenario-specific fault and states a correction. The average calculation answer explicitly requires Count > 0 before division.
- Updated Section 12 Markdown and HTML together.
- Rechecked Section 9 Questions 1–6 and 7–15, and Section 12 Questions 1–31 for obvious answer/mark-allocation gaps. No further correction was justified in this focused pass.
- Final ordered Markdown/HTML code-block parity (backtick and tilde fences; Mermaid excluded): S9 24/24, S10 75/75, S11 98/98, S12 19/19. All four HTML pages have zero duplicate IDs and broken in-page anchors.
- Workshop source unchanged. Latest complete direct-source regression baseline remains 371/371 (lexer 81/81, parser 123/123, semantic 167/167); not rerun in this notes-only pass and not CI.
- Research log updated in `cs/paper2/RESEARCH.md`.
- No production changes, merges or deployments. External teacher review and timed learner testing remain open.


## Latest continuation checkpoint — ADT and subroutine answer audit (4 December 2026)

- Section 10 Q21 (5 marks): clarified record, array-of-records and queue selection; explicitly justified FIFO using arrival order; added a dot-notation year-group update and five-point marking guidance.
- Section 11 Q17 (3 marks): clarified parameter, argument and the relationship between them at the call.
- Section 11 Q20/Q21: strengthened BYVAL versus BYREF explanations, including local and caller variable values and copy/reference semantics.
- Section 11 Q22: added five-mark checkpoints for the BYREF swap procedure; one BYREF keyword applies to the subsequent parameter in the same parameter list when it has the same passing method.
- Section 11 Q23: clarified OUTPUT versus RETURN and added four-mark correction checkpoints.
- Markdown and HTML synchronized.
- Final ordered Markdown/HTML code-block parity: S9 24/24, S10 75/75, S11 98/98, S12 19/19. Mermaid excluded. Zero duplicate IDs and zero broken in-page anchors across all four HTML pages.
- Workshop source unchanged; regression suite not rerun. Latest recorded direct-source baseline remains 371/371.
- Research log updated. No production changes, merges or deployments. Teacher review and timed learner testing remain open.


## Latest continuation checkpoint — queue, loop and subroutine edge cases (4 December 2026)

- Paper 2 notes branch: `cs/paper2-notes`.
- Section 10 queue boundary checks added: overflow, underflow, first enqueue, final dequeue and circular wrap-around; existing stack and linked-list boundary coverage retained.
- Section 11 added loop-progress checks, function return-path completeness and BYREF caller-variable argument guidance.
- Section 12 integration/stub/alpha/beta/acceptance coverage reviewed; no additional edit was justified.
- Markdown/HTML synchronized for Sections 10 and 11. Section 12 unchanged.
- Workshop source untouched. No fresh 371/371 test run is claimed; latest recorded baseline remains 371/371 direct-source tests, not CI.
- No production changes, merges or deployments.


### Verification record — latest Paper 2 notes continuation (4 December 2026)

- Branch: `cs/paper2-notes`; latest saved head before this verification note: `2686bf53e3737050cfdaed850a541ccb3de59151`.
- Section 10 and 11 Markdown/HTML are synchronized. Section 12 was audited and left unchanged.
- All four chapter pages re-fetched and checked: exact ordered text-block parity S9 24/24, S10 75/75, S11 98/98, S12 19/19 (Mermaid excluded); zero duplicate IDs and zero broken in-page anchors.
- No pseudocode workshop source changed and no new 371/371 run is claimed. Existing recorded direct-source baseline remains 371/371, not CI.
- No production changes, merges or deployments.


## 4 December 2026 — latest continuation: FOR STEP correction

- Paper 2 branch: `cs/paper2-notes`.
- Corrected a Section 11 FOR-loop rule that had been stated too broadly. The no-STEP form does not execute when start > end; an explicit negative STEP supports descending sequences, as shown by Cambridge's guide §7.1.
- Updated Section 11 Markdown and HTML together. Official source: 2027–2029 pseudocode guide, §7.1, PDF p. 20: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf.
- Revalidated all four chapter pairs: S9 24/24, S10 75/75, S11 98/98, S12 19/19 ordered code blocks match; Mermaid excluded; zero duplicate IDs and zero broken anchors.
- No workshop source changed; no new regression run is claimed. Existing recorded direct-source baseline remains 371/371, not CI.
- No merge, production change or deployment. Next: continue Section 10–12 question-level audit, then map and audit Paper 1 Chapters 1–4 branches before any release preparation.


## Paper 1 branch discovery — 4 December 2026 (audit pending)

- Identified `cs/notes-quality-upgrade` at branch head `cdd19925b84c4f606a2a3a8e0ee6199e4dce637e` as the strongest candidate for the cumulative Paper 1 Chapters 1–4 work.
- That branch contains the enhanced `cs/index.html` plus all four chapter pages: `cs/information-representation.html` (Chapter 1), `cs/communication.html` (Chapter 2), `cs/hardware.html` (Chapter 3), and `cs/processor-fundamentals.html` (Chapter 4). It also contains the supporting `cs/app.js`, `cs/chapter.js`, `cs/cs.css`, `cs/sync.js`, and the Chapter 2–4 scripts `communication.js`, `hardware.js`, and `processor-fundamentals.js`.
- Compared with `main`, the five main HTML files have different blob SHAs on `cs/notes-quality-upgrade`; main therefore does not currently contain these exact enhanced versions. The individual `cs/chapter-2-and-inline-labs`, `cs/chapter-3-hardware`, and `cs/chapter-4-processor-fundamentals` branches are older/intermediate candidates; the Chapter 4 branch's five HTML SHAs match main, while `cs/notes-quality-upgrade` contains the cumulative enhanced versions.
- This is branch discovery only, not a content audit or merge-readiness decision. Still to inspect: the branch's exact commit history/diff against main, all four chapters against the current 2027–2029 syllabus and source evidence, page navigation, scripts, local progress behaviour, Supabase migration requirements, and interaction/accessibility behaviour.
- Do not merge or deploy this branch yet. Keep the Paper 1 review isolated while finishing the current Paper 2 audit.


## Current syllabus authority correction — 4 December 2026

- The official Cambridge 9618 syllabus PDF currently available for 2027–2029 is **Version 3, published October 2026**, not Version 2. Version 3's only listed change is an updated weblink on PDF p. 43; Version 2's clarification of paper routes/calculator use remains relevant. The subject-content audit is therefore not invalidated by this version change, but all future work must use Version 3 as the current authority.
- Official source: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf, PDF p. 48.
- Paper 1 branch discovery follows below; the cumulative candidate is `cs/notes-quality-upgrade` at `cdd19925b84c4f606a2a3a8e0ee6199e4dce637e`. Audit remains pending; no merge/deployment.


## Paper 1 branch integration reconnaissance — 4 December 2026

- Compared the complete Git trees for current `main` (head `8c084c09bd8a2d575c805c0f8bfde58489512356`) and `cs/notes-quality-upgrade` (head `cdd19925b84c4f606a2a3a8e0ee6199e4dce637e`). Both have 258 paths, with no added or deleted paths; only 12 tree entries differ, comprising the `cs/` directory and 11 CS files. No paths outside `cs/` differ. This is a useful low-scope integration signal, not proof that a merge is conflict-free or release-ready.
- The four enhanced Paper 1 pages are present on the candidate branch. Initial syllabus-keyword mapping against the official 2027–2029 Version 3 subject content found the expected topic families across Sections 1–4. This was a coverage scan, not a full accuracy or mark-scheme audit.
- Static page checks: zero duplicate IDs in the five CS HTML pages; chapter-page in-page anchors resolve; local script/style/page assets resolve against the branch tree. The dashboard's `#home`, `#syllabus`, etc. links are intentional JS hash routes mapped by `VIEWS` in `cs/app.js` to `v-* ` sections, not ordinary element anchors.
- Supporting files include `cs/app.js`, `cs/chapter.js`, `cs/communication.js`, `cs/hardware.js`, `cs/processor-fundamentals.js`, `cs/sync.js`, and `cs/cs.css`. The branch README records the live Supabase state: `cs_tables` is already applied as version `20261202150726`; the matching reference SQL is `source/cs/supabase/migrations/20261202150726_cs_tables.sql`. Do not reapply it to the existing project. Cloud sync also uses the existing shared `profiles` table and sign-up trigger.
- Initial Chapter 1 text review found the expected coverage of binary prefixes, number systems, BCD, signed representations/overflow, character encoding, bitmap/vector graphics, sound sampling and compression/RLE. Detailed calculation checks, interactive-tool behaviour and examiner-style practice review remain outstanding. Chapters 2–4 still need the same detailed audit.
- No Paper 1 files were edited. No merge, deployment, database migration or production change was made.


## Paper 1 Chapter 4 correction — 4 December 2026

- During the Chapter 4 audit, the key-instruction table described `LDM #n` as accepting denary/binary/hexadecimal values, but Cambridge's example instruction set specifies `LDM #n` and separately defines `#` as denary, `B` as binary and `&` as hexadecimal. The page also compressed the distinct memory-address and immediate forms of ADD/SUB into one row.
- Corrected `cs/processor-fundamentals.html` on `cs/notes-quality-upgrade` at new head `d03a9325599e57e1a2d95531a48d48aaf4066a7e`: separated ADD/SUB address and immediate forms, clarified LDM/LDR/CMP immediate denary operands, and added the numeric-prefix key. Checked against Cambridge 2027–2029 Version 3 syllabus PDF pp. 21–22, §4.2–4.3: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf.
- Branch still has 258 paths; comparison with main still shows only 12 differing tree entries, all within `cs/`. No paths were added or removed.
- The Paper 1 audit is ongoing. No merge, deployment, database migration or production change was made.


## Correction to syllabus-version statement — 4 December 2026

The immediately preceding note claiming a Version 3 (October 2026) syllabus was incorrect and is superseded. A fresh check of Cambridge's official qualification page and its official 2027–2029 syllabus update PDF confirms that the latest published update is **Version 2, published December 2025**. The official update lists only a clarification on which papers are taken for each level and calculator use (page 11); it does not announce a Version 3. The base syllabus PDF still displays Version 1, with the Version 2 update document serving as the latest change notice. Use Version 2 as the current syllabus authority until Cambridge publishes a newer update.

Official sources:
- Qualification page: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/
- Official Version 2 update: https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf
- Base syllabus PDF: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf


## Continued audit checkpoint — 4 December 2026

- Paper 2 S10–S12 question-level spot-check completed for this pass: circular queue trace and boundary-state guidance are consistent; linked-list insertion links are correct; EOF search checks before reading, stops on match, closes file; S11 Q17–24 parameter passing, swap, function/OUTPUT and integrated loop answers are internally consistent; S12 testing/data examples and maintenance classifications spot-checked without finding a correction.
- Paper 1 audit continued. Chapter 1 arithmetic/tool checks (base conversion, minimum widths, BCD, Unicode, two's complement, overflow, bitmap and sound sizes, RLE) showed no numerical errors in the reviewed examples. Chapter 2 subnet arithmetic and special cases were reviewed; visible prefix selector excludes /31 and /32 even though defensive branches exist in the JS. Chapter 3 sensor table includes temperature, pressure, IR and sound. Chapter 4 assembly table now matches Cambridge's operand forms; the two-pass example's label addresses match its source listing.
- Official syllabus update status: Version 2 (December 2025) is the latest published update per Cambridge's official qualification page and update PDF. The prior Version 3 statement was erroneous and has been explicitly superseded in the research log and this handover.
- No additional source files edited in this pass; no fresh regression run claimed. No merge, deployment, migration or production change.
- Next: continue Chapter 2–4 examiner-style question and worked-example audit, then recheck Paper 1 app interactions and cross-subject integration boundaries. Keep release work isolated until audit and deploy prerequisites are complete.


## Latest continuation checkpoint — 2026-12-04

Paper 1 Chapter 2–4 exam-practice and interaction review continued on `cs/notes-quality-upgrade`.

- Ch. 2: 20 MCQs and 12 structured answers reviewed; subnetting and streaming worked calculations checked. Interactive topology, network choice, media/hardware, streaming, IPv4 subnet/classifier, DNS and CSMA/CD logic reviewed.
- Ch. 3: 25 MCQs and 16 structured answers reviewed; buffer capacity worked example checked. Laser, buffer, memory, monitoring/control, logic-gate, truth-table and circuit-selection interactions reviewed.
- Ch. 4: 20 MCQs and 13 structured answers reviewed; fetch/RTN, interrupt, assembler, addressing, bit-mask/shift and assembly-trace answers checked.
- Static script-to-HTML ID reference scan: Communication 30/30, Hardware 56/56, Processor 62/62 literal ID references resolve. This does not replace live browser testing.
- Sync implementation reviewed: guest/local progress path and cloud-table mapping present; cloud sync depends on the CS migration. Verify fast navigation/unload behaviour because `beforeunload` launches an asynchronous flush without guaranteeing completion. Cloud table reads currently use a 5,000-row limit. No migration was applied.
- No code change in this audit pass; no fresh browser regression or deployment. Keep the two content branches separate until integration readiness is demonstrated. Do not merge, deploy, or apply the migration without explicit user approval.

### Next work
1. Continue source-level review of Chapter 2–4 syllabus coverage and edge cases, then Chapter 1 consistency.
2. Audit dashboard interactions and sync state transitions (guest import prompt, account switching, sign-out with pending changes, offline/retry, deletion) and test them in a real browser when an approved preview is available.
3. Prepare a preview deployment plan separately from production; inspect existing Vercel project settings and root/build configuration before any deployment action.


Dashboard integration follow-up (2026-12-04): checked `cs/app.js` guest-import prompt registration, import/discard event handlers, sync-status subscription, dashboard refresh on `cs-synced`, guarded sign-out and different-account local-data clearing. The intended flows are wired at source level; no runtime/auth/RLS test was run. Keep the asynchronous `beforeunload` flush and migration-dependent cloud behaviour on the preview-test checklist.


### Vercel follow-up — 4 December 2026

Vercel automatically created a READY Git preview for `cs/paper2-notes` at commit `cdf4663ab0a0a953274bd319929c5a97b3db33e3` (deployment `dpl_GWdbUmB631kCU3vmVqpn4CANtjmo`, branch alias `https://studyhub-git-cs-paper2-notes-jalal2431.vercel.app`). The branch is now 11 commits ahead of that preview. It is stale; no browser tests were run and it is not final acceptance evidence.

Read-only Vercel inspection found no environment-variable entries, but a tracked root `config.js` exists on `main` and all active CS branches. Its project URL and publishable key match the active StudyHub Supabase project and key. The project is `ACTIVE_HEALTHY`; the CS migration is already applied as version `20261202150726`. All eight CS tables have forced RLS, owner-scoped policies and authenticated-only grants. Vercel SSO protection remains enabled for non-custom domains. No production deployment, promotion or settings change was made.


### Shared Supabase profile dependency

Live read-only inspection confirmed `public.profiles` has `id`, `display_name`, timestamps, forced RLS and owner-scoped policies. The `auth.users` sign-up trigger `on_auth_user_created` invokes `public.handle_new_user()`. Its SECURITY DEFINER function has EXECUTE revoked from `anon` and `authenticated`; do not create a duplicate profile table/trigger or modify shared auth.


### Dashboard account and backup hardening — 4 December 2026

- The account view hides sign-up/sign-in forms only when cloud sync is unconfigured or the Supabase client library is unavailable; it explains local-only saving and links to Progress & backup. The current tracked config is present, so this is a fallback path rather than the expected normal state.
- Backup import validates the known progress-key object/array shapes and note lengths before deleting any existing progress. Isolated checks passed: validator **10/10**; import-flow harness **3/3** (invalid backup leaves data untouched, cancelled import leaves data untouched, valid confirmed backup writes only allowed keys). `cs/app.js` and `cs/sync.js` syntax compilation passed.
- This is a source-level/harness result, not browser QA. Cloud config, applied schema and shared profile dependency are now verified read-only; end-to-end sign-in and cloud persistence remain untested until browser QA.


### Objective-progress mapping regression fixed — 4 December 2026

A static comparison found `sync.js`'s positional objective-code map was stale: Hardware omitted `3.2.5`; Processor omitted `4.1.9` and included an incorrect `4.2.6`, shifting cloud progress identity for later CPU objectives. Regenerated `LOC` from the dashboard's objective-code arrays and copied the corrected `cs/sync.js` to all three active CS branches. Exact mapping now passes for all 62 learning outcomes, and a simulated save/restore round trip passes 62/62. The CS migration is already applied. Read-only counts show zero `cs_objective_progress` rows and one `cs_section_progress` row; no objective rows were found that could have been shifted by the old mapping.


### Chapter progress registry audit — 4 December 2026

All configured syllabus section IDs and objective-to-section mappings resolve to HTML IDs. The dashboard's lab registry now matches the actual progress keys recorded by chapter scripts: Information Representation 9/9, Communication 11/11, Hardware 8/8, Processor Fundamentals 11/11. The CPU registry was corrected to include the already-recorded `bus-transfer` activity, so chapter and dashboard tool counts agree.


## Latest source-audit continuation — 4 December 2026

- Product branches remain separate and unmerged. Latest main comparisons: cs/notes-quality-upgrade 147 ahead/0 behind (14 changed paths); cs/paper2-notes 669 ahead/0 behind (29 paths); cs/pseudocode-workshop 768 ahead/0 behind (42 paths). The documentation-only ai-team/operating-handbook branch is 103 ahead/0 behind (13 paths).
- Shared CS files are now byte-identical across the three product branches: app.js, sync.js, chapter.js, communication.js, hardware.js and processor-fundamentals.js. The five CS pages also share the pinned Supabase JS 2.120.0 client. Configuration → SDK → sync script order is verified.
- Objective registry now matches exactly across 62 outcomes. Hardware fallback includes 3.2.5. Sync captures local edits made before the same user's restored auth callback and uses monotonic per-key dirty timestamps. MCQ accuracy is cumulative and consistent across all four chapters.
- Fresh checks: six shared JS files compile; 80 MCQs pass structural validation; selector checks find only the two known dynamically-created dashboard quiz elements; subnet, streaming, logic-gate, shift and mask spot checks pass. Workshop suites pass 371/371 and current Paper 2 note parser sweep passes 191/191 included program/expression cases (175 + 13 + 3), with 31 intentional non-source fragments excluded.
- Live Supabase status is read-only verified: project healthy, migration applied, eight CS tables and owner-scoped RLS policies present; direct schema query matches sync payload. No database writes/migration/deployment occurred.
- Browser testing is still deferred until after the eventual merge. No merge has been performed. The AI-team branch is documentation-only; its STUDYHUB-WORKFLOW README and CLAUDE_GUIDE describe the current independent ChatGPT/Claude workflow, while its STUDYHUB-AI folder is explicitly archived. Its 3 December handover contains stale CS checkpoint statements and must not overwrite this 4 December handover during integration. Merge current workflow docs selectively and preserve the archived folder as historical reference if the owner approves.
- Next source audits: finish Paper 1 Chapter 1–4 examiner-style review, review remaining dashboard backup/progress edge cases and workshop SEM/PR partial rows, then finalize a conflict-aware merge plan. Do not merge/deploy until owner approval.
## Latest resume checkpoint — 4 December 2026, end-of-session snapshot

- Current workshop test inventory: **405** unique tests (83 lexer, 128 parser, 194 semantic). Successful CI run `47351363821` passed **405/405** at source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`; all six implementation/test blobs match the current workshop branch.
- PR01–PR68 traceability: 68 production rows, 205 exact references, 163 unique referenced tests, zero unmatched.
- Paper 1: 4/4 dashboard objective lists match chapter scripts (62 outcomes), lab/tool registries match, shared source files synchronized across all three product branches. Communication objective wording was corrected.
- Research history: the workshop branch's cumulative `RESEARCH.md` is preserved verbatim as `RESEARCH_WORKSHOP_SNAPSHOT_2026-12-04.md` on the Paper 2 branch; canonical Paper 2 `RESEARCH.md` was not overwritten.
- Cambridge source note: syllabus PDF change history says Version 3 (Oct 2026) with only a page-43 hyperlink update, while cover/update notice still show Version 2; guide remains Version 1. PR19 line-wrap cases are documented as implementation robustness, not explicit grammar mandates.
- Latest branch comparison before this checkpoint: Paper 1 150/0, Paper 2 700/0, workshop 819/0, AI handbook 103/0. This checkpoint adds two Paper 2 commits; expected post-checkpoint Paper 2 count is 702 ahead / 0 behind.
- Next: continue SEM48/50/52 evidence review; integrate active Insert metadata only from verified paper-specific sources; finish remaining Paper 1 spot checks; prepare merge order only after audits. Browser acceptance remains deferred.
- No merge, rebase, force update, deletion, deployment, production promotion or database mutation.



## Latest resume checkpoint — SEM48 return-path audit — 4 December 2026

- Added four semantic regressions: unconditional RETURN inside REPEAT satisfies completeness; a REPEAT path that can fall through does not; RETURN inside WHILE does not prove completeness; RETURN inside FOR does not prove completeness.
- The first CI run exposed an invalid FOR fixture arrow (`<-`); corrected to Cambridge `←`. No analyser implementation change was required.
- Latest successful workshop CI run `47355445294` at source commit `5709a07eb2a14e25d5e3c85a204751941359b634`: lexer 83/83, parser 128/128, semantic 198/198; **409/409 passed**. All 409 test names are unique; all six implementation/test blobs match tested commit and workshop branch head.
- Updated workshop semantic coverage matrix, production traceability checkpoint and cumulative workshop research log. PR01–PR68 remains 68 rows, 205 references, 163 unique names, zero unmatched.
- Live branch comparisons remain Paper 1 150/0, Paper 2 702/0, workshop 819/0, AI handbook 103/0 at the last comparison; refresh before merge planning.
- Next: continue Paper 1 Chapter 2–4 examiner-style review and remaining dashboard edge checks; pursue active Insert loading only from verified paper-specific sources. No merge/deployment; browser acceptance deferred.


## Paper 1 Chapters 2–4 audit and progress-retry fixes — 4 December 2026

- Examiner-style content pass: Communication 20 MCQs / 12 structured questions (50 marks); Hardware 25 MCQs / 16 structured questions (70 marks); Processor Fundamentals 20 MCQs / 13 structured questions (58 marks). All 65 chapter MCQs have four options, valid answer indexes and non-empty explanations; answer keys were spot-reviewed and no incorrect key was found. The 47 structured questions and their mark labels parse consistently.
- Chapter structure checks: 15/13/17 objectives and syllabus codes align; no duplicate HTML IDs or broken local anchors; all literal JavaScript element references resolve; all buttons have accessible names; input/select controls are labelled (four hardware truth-table selects use explicit aria-labels).
- Found and fixed two revision-queue defects. Communication chapter quiz answers previously replaced every missed ID in that chapter on each click, losing unanswered old misses if a learner left mid-quiz. It now updates only the question just answered, preserving unattempted misses. The dashboard previously sent Communication/Hardware/Processor retry links to a generic question bank that contains only Chapter 1; those links now open the matching chapter quiz page instead. Chapter 1 retains the generic missed-only retry flow.
- Manually simulated the communication retry queue across correct, previously-missed and still-wrong answers; unattempted IDs persist and only the answered ID is added/removed.
- Shared files `app.js`, `communication.js`, `sync.js`, `chapter.js`, `hardware.js`, and `processor-fundamentals.js` are byte-identical across all three active CS branches after synchronization.
- Workshop CI run `47356941245` passed: Node syntax checks across every `cs/**/*.js` source plus pseudocode regression suites **409/409** (83 lexer, 128 parser, 198 semantic). The workflow now triggers on shared CS JavaScript changes as well as pseudocode files.
- Last live branch comparison before this checkpoint: Paper 1 150/0, Paper 2 705/0, workshop 824/0, AI handbook 103/0 (ahead/behind). Refresh after this documentation update. No merge, deployment, database mutation or production promotion.


## Insert-source availability check — 4 December 2026

Inspected the complete repository tree at the current Paper 2 branch (276 paths; tree response not truncated): there are no PDFs and no filenames indicating a 9618 Paper 2 Insert or exam-paper source. Repository code search did not surface an actual paper-specific Insert signature catalogue. Therefore SEM49/SEM52 auto-loading and a per-paper catalogue remain blocked on verified source material. Do not infer `LEFT`, `MONTH` or any other historical function as universally available; retain the tested metadata-injection API and only add fixtures when a real paper/Insert source is supplied.


## Transactional backup and Paper 1 audit — 4 December 2026

- Fixed the backup-restore data-loss risk: restore now validates before mutation, snapshots the existing CS localStorage allowlist, verifies every write, and rolls back to the exact prior values if a write fails. Added nine automated backup tests, including simulated quota failure.
- Cloud sync now batches a restore as one state transition, so the observer does not queue intermediate clear/write states. The final restored state is reconciled once.
- Clarified that the dashboard's reset is local-only; a signed-in account copy is retained and may sync back. Import replaces local state and queues the final state for cloud sync.
- Reconciled the Paper 1 source inventory: 65 MCQs and **41** structured questions (12 Communication, 16 Hardware, 13 Processor Fundamentals), with labelled marks 50/70/58. The previous 47-question figure was incorrect and is superseded.
- Added an automated source audit: all MCQ options, indexes and explanations; structured answers and mark labels; exact counts and mark totals. CI run `47359717623` passed 409/409 pseudocode tests, 9/9 backup tests and 115 Paper 1 audit checks, plus JavaScript syntax checks.
- The three active CS branches retain separate histories. Shared dashboard, sync, backup and HTML files were synchronized; Paper 1 audit test parity was aligned.
- No merge, rebase, deployment, database mutation or branch deletion. Browser acceptance and verified Insert-source integration remain outstanding.


### Live branch snapshot after external main update — 4 December 2026

A fresh comparison shows that `main` advanced independently by one commit, `7acf28ecaa80424afedb1d99f29539daf46dbb1a` (Physics Chapter 4: Circular measure). None of the working branches includes that commit yet. Current ahead/behind counts are Paper 1 **164/1**, Paper 2 **723/1**, workshop **839/1**, AI handbook **103/1**. This is an external main-branch change, not a merge performed during this audit. Do not rebase or merge it automatically; assess the Physics-only change during the eventual integration plan.


## Continued dashboard and Paper 1 audit — 4 December 2026

- Dashboard read paths now tolerate malformed localStorage roots and nested quiz/retry records. Invalid objective statuses fall back safely; malformed history, bookmark, paper and worksheet entries are skipped; quiz answer/completion paths repair malformed chapter records before updating them.
- Backup validation now checks nested quiz/retry record shapes and bounded JSON structure (total size, nesting, collection sizes, strings, numeric counters and prototype-sensitive keys) before mutation. New tests cover malformed/valid quiz history, malformed retry state, aggregate size and a rollback that cannot be verified. Latest suite currently contains 19 backup cases.
- Added IPv6 MCQ and structured practice to Communication, aligned to the official 2027–2029 syllabus. Paper 1 Chapters 2–4 now contain 66 MCQs and 42 structured questions (181 labelled marks): Communication 21/13/53; Hardware 25/16/70; Processor Fundamentals 20/13/58.
- Shared app.js, backup.js, backup-tests.js, communication.js and paper1-audit-tests.js are byte-identical across the three CS working branches.
- Latest workshop CI run 47366437858 was pending at note time. Previous successful run 47365730258 predates the final validation and IPv6 additions; do not treat it as verification of the newest commits.
- Branches remain separate. Current ahead/behind versus main: Paper 1 172/1, Paper 2 733/1, workshop 848/1, AI handbook 103/1. main has one independent Physics Chapter 4 commit not yet assessed for integration.
- No merge, rebase, deployment, database mutation, force update or branch deletion. Browser acceptance and real Insert-source integration remain outstanding.


## Latest active-work checkpoint — 4 December 2026

### Owner-confirmed hosting and release updates

- Canonical website URL supplied by owner: **https://jalal2431.github.io/StudyHub/** (GitHub Pages project site).
- Owner made the repository public and selected GitHub Pages publishing from `main`.
- Owner reports adding the new GitHub Pages redirect URL in Supabase Auth while retaining the old redirect URL. Do not infer that the Supabase Site URL was changed or that the complete redirect allow-list has been verified.
- Owner confirms Claude's Mathematics Chapter 4 push is now live on the website. Treat that as owner-confirmed; ChatGPT did not deploy or change hosting settings.
- Vercel remains untouched. No need to disconnect it merely because GitHub Pages is canonical.
- **Never deploy or update `main` without explicit owner approval.** GitHub Pages publishes from `main`, so any main update is a public release.

### Current development work on `cs/pseudocode-workshop`

Latest verified code commit: `4197fbefb25afc9928e22f47590d29d447e923e7`. A later documentation-only Paper 1 coverage audit file was saved on the same branch at commit `72e2919b78ae34f521aeac72dd4c36964ef8bd08`; it contains updated inventory counts and the latest CI evidence. Re-fetch this file before relying on its saved state in a future session.

**Paper 1 bank inventory**
- Information representation: 15 MCQs, 13 structured questions, 48 labelled marks.
- Communication: 26 MCQs, 17 structured questions, 72 labelled marks.
- Hardware: 30 MCQs, 20 structured questions, 88 labelled marks.
- Processor Fundamentals: 26 MCQs, 15 structured questions, 67 labelled marks.
- Total: **97 MCQs, 65 structured questions, 275 labelled practice marks**.
- `cs/paper1-audit-tests.js` now checks all four current banks, including the object-based question format in `cs/chapter.js`.
- `cs/paper1/coverage-audit.md` documents the topic map and limits. The current developed chapter banks cover syllabus sections 1–4 only; sections 5–8 remain outstanding.

**Paper 2 semantic analyser**
- Surplus arguments are now still semantically analysed after an arity mismatch. This prevents unknown identifiers and nested semantic errors in extra arguments from being silently skipped.
- Added one function-call and one procedure-call regression requiring both the arity diagnostic and undeclared-identifier diagnostic.
- Current semantic suite: 200 tests; lexer 83; parser 128.

**Sync resilience**
- Hardened `localRows()` against malformed root objects, chapter collections and malformed nested quiz/history/bookmark/paper records.
- Hardened startup ID repair so malformed paper entries do not crash initialisation.
- Preserved numeric-string marks from the paper-record form when converting them to cloud rows.
- Added `cs/sync-tests.js` with four VM-based tests and included it in `.github/workflows/pseudocode-workshop-tests.yml`.

**Latest verified CI**
- Workflow run: `47374729908`
- Commit: `4197fbefb25afc9928e22f47590d29d447e923e7`
- Lexer: 83/83
- Parser: 128/128
- Semantic: 200/200
- Total pseudocode tests: 413/413
- Transactional backup tests: passed
- Local sync resilience tests: 4 passed
- Paper 1 structural source audit: 174 checks passed
- Link: https://github.com/jalal2431/StudyHub/actions/runs/47374729908

The immediate predecessor CI run failed because the numeric-string validator regex was over-escaped. The regex was corrected, and the latest complete run passed. Earlier malformed fixture quoting was also corrected before the green head.

### Branch integration state

- Latest observed `main`: `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- `cs/pseudocode-workshop`: 860 ahead / 2 behind main before the later documentation-only commit.
- `cs/paper2-notes`: 735 ahead / 2 behind main.
- `cs/notes-quality-upgrade`: 172 ahead / 2 behind main.
- Do not merge or rebase yet. The two main commits, including the owner-confirmed live Chapter 4 update and hosting documentation state, must be assessed during final integration.
- The documentation branch `docs/github-pages-hosting` was created separately for the hosting checklist. Reconcile its relevant documentation changes into the chosen integration branch later; do not blindly merge duplicate history.

### Remaining work

1. Complete independent item-by-item examiner review of the 97 MCQs and 65 structured Paper 1 questions. Structural tests do not establish subject correctness.
2. Add sections 5–8 if full Paper 1 coverage is required; otherwise keep the scope explicitly limited to chapters 1–4.
3. Continue Paper 2 semantic audit, especially Insert-supplied function metadata. Do not invent signatures; authentic active Insert source material is still required for complete integration verification.
4. Continue deeper sync retry/concurrency and account-transition review.
5. Perform browser/mobile acceptance locally where possible. Do not create Vercel previews or Pages deployments.
6. Reconcile all active branches and the two newer main commits only after the audits are complete, then request owner approval before updating main.

No deployment, preview deployment, merge, rebase, production DB mutation, Supabase setting change, Pages setting change, Vercel setting change, force update or branch deletion was performed by ChatGPT during this work.


## Follow-up checkpoint — Paper 1 uniqueness audit and sync regression hardening — 4 December 2026

- Latest workshop code commit at the time of this checkpoint: `755ca2fbf88f77aa083fc424b6d0d7697acbfcc4`.
- The Paper 1 audit now rejects duplicate MCQ prompts, duplicate structured-question prompts and duplicate options within a four-option MCQ. Negative signs are preserved during normalisation to avoid false positives for arithmetic distractors.
- Latest verified CI: workflow run `47375550879`, **411/411** lexer/parser/semantic tests (83 lexer, 128 parser, 200 semantic), backup suite passed, four sync-state resilience tests passed, and **279 Paper 1 structural checks passed**.
- Paper 1 inventory: 98 MCQs, 68 structured questions, 286 labelled practice marks across Information Representation, Communication, Hardware and Processor Fundamentals. This is explicitly partial coverage of syllabus sections 1–4; sections 5–8 are not yet developed.
- The latest Paper 1 coverage audit is saved on `cs/pseudocode-workshop` at `c51b020e122cbb6926a5fee88573ea0b14ca6984`.
- No application deployment, Pages publication, merge, rebase, Supabase mutation, Vercel setting change, production DB mutation, force update or branch deletion occurred.
- Main remains at `88b61bbf39169798fdbffbbb44c12c283aa76dfa` and the workshop branch was 864 commits ahead / 2 behind at the latest comparison. Recheck exact ahead/behind values before final integration.
- Continue independent examiner review, Paper 1 sections 5–8 planning, Paper 2 active Insert source verification, sync concurrency review, and browser/mobile acceptance before proposing integration.


## Follow-up checkpoint — guest-import conflict fix — 4 December 2026

- Latest workshop code commit: `c6e7ab03e0ab0ec970f2164092ba17dd4a4509c9`.
- Fixed a sync import edge case: when an account cloud row exists, it now wins over a stale local dirty-delete entry, and that stale deletion is cleared. Local-only guest rows are still queued for upsert; absent keys no longer retain stale dirty operations.
- Added a fifth sync-state VM regression test for cloud-wins conflict resolution and stale dirty-operation cleanup.
- Latest complete CI run: https://github.com/jalal2431/StudyHub/actions/runs/47376255446 — **success**.
  - Lexer 83/83; parser 128/128; semantic 202/202; total 411/411.
  - Transactional backup suite: 19 tests passed.
  - Sync resilience suite: 5 tests passed.
  - Paper 1 source audit: 279 checks passed.
- The immediately preceding full green baseline was commit `755ca2fbf88f77aa083fc424b6d0d7697acbfcc4`. The current import fix was included in the successful run above.
- Official guide and Insert boundary documentation was added on the workshop branch at `99cfe3c748637bfff1a691eb233b970b452a04ee`: the core registry exactly matches the 2027–2029 guide (RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF); additional functions must come from authentic active-Insert metadata. No authenticated current Insert source is checked into the repo.
- The semantic analyser also now validates surplus arguments after an arity mismatch; both function and procedure regressions are included.
- Current branch comparison: workshop 866 ahead / 2 behind main; Paper 2 branch 737 ahead / 2 behind; notes-quality branch 172 ahead / 2 behind. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No deployment, merge, rebase, Supabase setting change, production DB mutation, Vercel setting change, force update or branch deletion occurred. Keep work isolated until all audits are complete and the owner approves the public release.


## Sync restore and server-version conflict checkpoint — 4 December 2026

- Latest verified workshop code commit: `45a0c511d8608380b37cc41befcca68ec29196ce`.
- `applyRows()` now treats cloud-to-browser restoration transactionally: snapshot all synced localStorage keys, write under observer suppression, verify every resulting value, and roll back on failure. A rollback that cannot be verified produces a critical warning telling the user not to close the page before exporting/copying visible progress.
- Tests now cover mid-restore write failure with successful rollback, rollback failure, preference serialization and absent-preference cleanup.
- Fixed a conflict bug caused by comparing client-generated dirty timestamps with database `updated_at`. The CS SQL migration has a trigger that sets `updated_at := now()` on updates, so the two clocks are not a reliable basis for conflict resolution.
- Conflict handling now stores each row's exact server `updated_at` string as a baseline when local edits begin. If the cloud version still matches that baseline, the dirty local row/deletion is preserved. If the server version changed, cloud wins. If there is no known baseline, the existing cloud account row wins. The exact timestamp string is retained to avoid losing PostgreSQL sub-millisecond precision.
- Upsert calls now request returned rows and require complete server-version metadata before clearing dirty operations. Account switches reset in-memory version metadata; version records for deleted/unreferenced rows are pruned.
- Regression tests cover server clock ahead, genuinely newer cloud row, unknown baseline, transactional restore, rollback failure, preferences and previous guest-import conflict behaviour.
- Latest complete CI run: https://github.com/jalal2431/StudyHub/actions/runs/47378050780 — success.
  - Lexer 83/83; parser 128/128; semantic 200/200; total 411/411.
  - Backup suite passed (19 tests).
  - Sync resilience suite passed (12 tests).
  - Paper 1 structural source audit: 290 checks passed.
- Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`. Branch comparisons: workshop 874/2; Paper 2 738/2; notes-quality 172/2; operating-handbook 103/2 (ahead/behind main).
- No deployment, Pages publication, merge, rebase, production DB mutation, Supabase setting change, Vercel setting change, force update or branch deletion occurred.


## Information Representation syllabus coverage follow-up — 4 December 2026

- Cambridge 9618 syllabus 2027–2029 section 1.1 explicitly requires one’s- and two’s-complement representations. The teaching page already explained both, but the bank previously tested two’s complement directly and only showed one’s complement as an intermediate step.
- Added a direct 8-bit one’s-complement MCQ: −13 is represented as `11110010` (invert `00001101`).
- Added a 3-mark structured question checking the representation, 8-bit one’s-complement range (−127 to +127), and the distinction between one’s and two’s complement (two zero encodings versus one).
- Extended `cs/paper1-audit-tests.js` with explicit assertions for the new answer and range.
- Latest workshop commit: `8c2a7c5aa0dcab46551db6a26031eee14a0c5f83`.
- Latest CI run: https://github.com/jalal2431/StudyHub/actions/runs/47378622646 — success; 411/411 lexer/parser/semantic, 19 backup, 12 sync, 288 Paper 1 structural checks.
- Inventory: 98 MCQs, 66 structured questions, 278 labelled practice marks across the four current chapter banks. Syllabus sections 5–8 remain out of scope/not yet developed.


## Further Paper 2 file-flow review — 4 December 2026

- Fixed unreachable file-flow analysis after a `REPEAT` body that returns on every path. The pass now skips the `UNTIL` condition and all subsequent statements, because they cannot execute.
- Fixed constant-false `WHILE` handling: its body is skipped by file-state analysis, avoiding false file-open conflicts caused by unreachable operations.
- Added two semantic regressions for these cases.
- Latest workshop code commit: `ef64f2642ba3cf312d7a11ec7129034b59382c42`.
- Latest successful CI: https://github.com/jalal2431/StudyHub/actions/runs/47379234953
  - Lexer 83/83; parser 128/128; semantic 202/202; total 413/413.
  - Backup suite: 19 tests.
  - Sync resilience suite: 12 tests.
  - Paper 1 structural source audit: 288 checks.
- Branch comparisons: workshop 878 ahead / 2 behind main; Paper 2 740/2; notes-quality 172/2; operating-handbook 103/2. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No deployment, merge, rebase, production DB mutation, Supabase setting change, Vercel setting change, Pages publication, force update or branch deletion occurred.


## Processor Fundamentals syllabus review follow-up — 4 December 2026

- Cambridge 9618 syllabus 2027–2029 section 4.2 lists five instruction groups: data movement, input/output, arithmetic, unconditional/conditional and compare. The chapter objective map mentioned grouping, but the practice bank did not directly test it.
- Added a 5-mark structured classification question using syllabus-listed example opcodes: LDD 300, IN, ADD #5, JPE 10 and CMP #0.
- Section 4.3 includes left and right logical, arithmetic and cyclic shifts. Existing structured practice concentrated on right shifts, so added a question comparing logical-left and cyclic-left results.
- Added targeted audit assertions for the instruction groups and left-shift results.
- Processor Fundamentals: 26 MCQs, 17 structured questions, 75 labelled marks. Overall four-bank inventory: **98 MCQs, 68 structured questions, 286 labelled practice marks**.
- Latest workshop commit: `27215ac75ba6aee1722eac3c00816a2d47e22715`.
- Latest CI: https://github.com/jalal2431/StudyHub/actions/runs/47379543718 — success; lexer 83, parser 128, semantic 202 (413 total); backup 19; sync 12; Paper 1 audit 290.


## GitHub Pages documentation and main-branch reconciliation checkpoint — 4 December 2026

- Updated the isolated workshop branch documentation: `CLAUDE.md`, `PLATFORM.md`, `source/cs/README.md`, and `cs/paper2/RESEARCH.md`.
- These now identify `https://jalal2431.github.io/StudyHub/` as canonical, GitHub Pages publishing from `main`, the public repo, the eight existing `cs_*` tables, Paper 1's partial sections 1–4 scope, and the requirement for explicit approval before any main update/publication. The old Vercel references inside the historical Paper 2 research log are marked as historical, not current preview tasks.
- Owner confirms new GitHub Pages URL is added to Supabase Auth Redirect URLs and old Vercel redirect retained. Supabase Site URL not independently verified.
- Inspected main-only commits:
  - Maths Chapter 4: `7acf28ecaa80424afedb1d99f29539daf46dbb1a`; owner confirms live.
  - Hosting docs: `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- Main-only changes that must be preserved in final integration include `maths/circular_measure.html`, `maths/tools_cm.js`, Maths source/data/tests, updated `maths/index.html`, and updated root `index.html` / `about.html` which advertise Chapters 1–4. The CS branches still have old Chapters 1–3 copy on shared portal/about files. Preserve main's versions rather than overwriting them with branch copies.
- Latest workshop code/test commit: `dd467ec092d13dee21cbf8f2c3617c530cb30b7b`; docs commit: `2cbd3426758faf88c836fc0b0f5befe6efd317af`.
- Latest CI: https://github.com/jalal2431/StudyHub/actions/runs/47379739881 — success; lexer 83, parser 128, semantic 202 (413 total), backup 19, sync 12, Paper 1 audit 290. Subsequent edits were documentation-only.
- Branch comparisons at checkpoint: workshop 882 ahead / 2 behind main; Paper 2 742/2; notes-quality 172/2; operating-handbook 103/2.
- No deployment, Pages publication, merge, rebase, production DB mutation, Supabase change, Vercel setting change, force update or branch deletion occurred.


## Latest Paper 2 static file-flow checkpoint — 4 December 2026

- Fixed repeated WHILE condition analysis: the file-flow pass now re-evaluates the condition in the post-body state to account for user-defined functions called by the condition that have file side effects.
- Retained REPEAT guaranteed-return termination and literal WHILE FALSE body skipping.
- New regression FILECALL32 covers repeated WHILE condition side effects. Together with FILECALL30 and FILECALL31, these close the latest identified file-flow control-flow gaps.
- Latest workshop code commit: `be1a32abb65ad0abaf67c559744d6d457ea90da4`.
- Latest semantic coverage/design docs commit: `e59bb12460784455c248335de4d5e61ebf68aab0`.
- Latest complete CI: https://github.com/jalal2431/StudyHub/actions/runs/47380430904 — success.
  - Lexer 83/83; parser 128/128; semantic 203/203; total 414/414.
  - Backup 19 tests; sync 12 tests; Paper 1 source audit 290 checks.
- Hosting docs on workshop branch were refreshed for GitHub Pages: `CLAUDE.md`, `PLATFORM.md`, `source/cs/README.md`, and the top-level note in `cs/paper2/RESEARCH.md`. The owner-confirmed Pages URL is `https://jalal2431.github.io/StudyHub/`; owner added it to Supabase Auth Redirect URLs and retained the old Vercel redirect. Site URL not independently verified.
- Main-only Maths Chapter 4 and hosting commits have been inspected and must be preserved in final integration. No merge/rebase has occurred.
- Branch comparisons: workshop 884 ahead / 2 behind main; Paper 2 743/2; notes-quality 172/2; operating-handbook 103/2. Main remains `88b61bbf39169798fdbffbbb44c12c283aa76dfa`.
- No deployment, Pages publication, merge, rebase, Supabase change, production DB mutation, Vercel setting change, force update or branch deletion occurred.


## Current handover pointer — 4 December 2026

- The workshop branch's Paper 2 research status was refreshed at commit `5c7daaa7d900f9133a6b153c4f1e89f07eaa32ab`: pseudocode workshop implemented; lexer 83/83, parser 128/128, semantic 203/203; runtime execution, authentic active Insert metadata loading and browser/mobile acceptance remain outstanding.
- Latest code/test commit: `be1a32abb65ad0abaf67c559744d6d457ea90da4`; latest successful CI: https://github.com/jalal2431/StudyHub/actions/runs/47380430904.
- Current ahead/behind main: workshop 885/2; Paper 2 744/2; notes-quality 172/2; operating-handbook 103/2.
- No merge, rebase, deployment or Pages publication has occurred.
