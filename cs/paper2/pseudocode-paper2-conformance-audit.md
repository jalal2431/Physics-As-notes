# Cambridge 9618 Paper 2 Pseudocode Conformance Audit

**Target:** 2027–2029 syllabus, Paper 2, May/June 2027 preparation
**Scope:** Pseudocode syntax and the AS features needed by syllabus Sections 9–12
**Authority:** Official 2027–2029 syllabus (latest linked update: Version 2, December 2025) and official 2027–2029 Pseudocode Guide for Teachers (Version 1, September 2024)
**Current status (2026-12-05):** Paper 2 lexer, parser, static semantic analyser and bounded interpreter are implemented. The published workshop supports run-to-completion execution, input/output, arrays, records, procedures/functions, virtual text files and recorded-trace review within the documented AS subset. The FILE terminology mismatch remains unresolved. See [`PSEUDOCODE_RUNTIME_ACCEPTANCE.md`](PSEUDOCODE_RUNTIME_ACCEPTANCE.md) for the current runtime matrix and release limitations. Live browser/mobile/keyboard acceptance is intentionally deferred at the owner's request. External teacher review is unavailable; recent public question papers, mark schemes, Inserts and examiner-report observations are used as independent online cross-checks alongside the official syllabus and guide.



> **Historical audit note:** Sections and dated checkpoint entries below preserve the development history. Any older statements that the interpreter, virtual files or execution UI are pending are superseded by the current implementation status and `PSEUDOCODE_RUNTIME_ACCEPTANCE.md` above. They are not current release claims.

## 1. Assessment boundary

Paper 2 assesses Sections 9–12 and requires candidates to write pseudocode. The guide is a whole-qualification reference and contains A2 constructs as well. The workshop must implement the Paper 2 syntax subset, not every word in the guide's index.

Section 12 contributes program-development life cycle, program design and testing/maintenance knowledge. These topics belong in Paper 2 notes and learning materials, but do not introduce additional pseudocode keywords for this interpreter.

## 2. Paper 2 syntax inventory

| Area | Required syntax / terms | Current grammar status |
|---|---|---|
| Presentation | Uppercase keywords, mixed-case identifiers, indentation, line numbering, // comments | Comments/source locations and non-blocking keyword-style lint are available; editor formatting remains a separate UI concern |
| Scalar types | INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE; literals including TRUE, FALSE | Grammar/lexer supported |
| Identifiers | ASCII letters, digits, underscore; start with letter; case-insensitive identifier identity; no accented letters | Lexical form and case-insensitive symbol-table semantics supported by the static analyser |
| Declarations | DECLARE, CONSTANT, TYPE, ENDTYPE; assignment arrow | Grammar and parser implemented; direct tests passing |
| Arrays | ARRAY, bounds, OF, square-bracket subscripts; 1D and 2D | Parser, static checks and bounded runtime implemented; see runtime matrix for tested cases and limits |
| Records | TYPE ... ENDTYPE, field declarations, dot field access | Parser, static checks and bounded runtime implemented, including record fields and composite-value copies |
| Input/output | INPUT, OUTPUT, comma-separated output values | Runtime supports supplied input values and captured OUTPUT lines; execution is bounded |
| Arithmetic | +, -, *, /, DIV, MOD; / yields REAL | Runtime arithmetic implemented; division-by-zero and numeric-range guards are enforced |
| Comparison | >, <, >=, <=, =, <> | Runtime comparisons implemented, including chronological DATE-to-DATE comparisons |
| Logic/string | AND, OR, NOT, & concatenation | Runtime logical operators and string concatenation implemented; use parentheses to make mixed logical expressions unambiguous |
| Selection | IF, THEN, ELSE, ENDIF; CASE OF, labels, TO ranges, OTHERWISE, ENDCASE | Parser implemented and tested; non-empty CASE branches are the explicit workshop rule |
| Iteration | FOR, TO, optional STEP, NEXT; REPEAT, UNTIL; WHILE, ENDWHILE | Runtime supports inclusive FOR, REPEAT/UNTIL and WHILE with execution-step limits |
| Procedures/functions | PROCEDURE, ENDPROCEDURE, FUNCTION, RETURNS, ENDFUNCTION, RETURN, CALL, BYVAL, BYREF | Runtime supports routine calls, return values, BYVAL copying, BYREF aliasing and bounded call depth |
| Text files | OPENFILE, FOR READ/WRITE/APPEND, READFILE, WRITEFILE, CLOSEFILE, EOF | In-memory virtual text-file runtime implemented; no device filesystem or network access |
| Guide built-ins | RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF | Runtime implementations and argument checks are present; see the acceptance matrix for specific boundary tests |
| Exam Insert functions | Additional routines and signatures supplied for a specific exam | Active Insert signature registry implemented; do not invent signatures or assume all functions are memorised |

### 2.1 Exact token classification checked against the guide index

- **45 reserved Paper 2 words:** DECLARE, CONSTANT, TYPE, ENDTYPE, ARRAY, INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, PROCEDURE, ENDPROCEDURE, FUNCTION, RETURNS, ENDFUNCTION, BYVAL, BYREF, CALL, RETURN, INPUT, OUTPUT, IF, THEN, ELSE, ENDIF, CASE, OF, OTHERWISE, ENDCASE, FOR, TO, STEP, NEXT, REPEAT, UNTIL, WHILE, ENDWHILE, OPENFILE, READ, WRITE, APPEND, READFILE, WRITEFILE, CLOSEFILE.
- **Five word operators:** DIV, MOD, AND, OR, NOT.
- **Twelve symbolic operators:** ←, +, -, *, /, >, <, >=, <=, =, <>, &.
- **Boolean literals:** TRUE and FALSE are literal tokens, not reserved-word tokens.
- **Built-in callable names:** RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF are identifier/function names, not statement keywords. Additional exam Insert routines remain dynamically defined by the question.
- **Presentation/comment symbols:** // starts a line comment; punctuation includes parentheses, square brackets, commas, colon and dot field access.
- **A2-only words left unreserved:** RANDOM, SEEK, GETRECORD, PUTRECORD, CLASS, ENDCLASS, PUBLIC, PRIVATE, NEW, INHERITS, SUPER, DEFINE, POINTER and SET. The A2 pointer caret operator is not part of the Paper 2 lexer.
- **FILE:** kept as an ordinary identifier pending resolution of the syllabus/guide wording mismatch in Section 4.

An automated token-level test checks the complete 45-word Paper 2 reserved-word inventory, all 17 operators, built-in name classification and A2-word exclusion. The latest saved lexer suite passes 81/81; parser 123/123 and static semantic analyser 167/167 also pass direct suites.

## 3. Out-of-scope guide material

These are present in the wider guide but map to A Level Sections 13–20, not Paper 2's Sections 9–12:
- Random-file operations/mode: RANDOM, SEEK, GETRECORD, PUTRECORD.
- A2 user-defined types: enumerated, pointer and set types.
- Object-oriented syntax: classes, methods/properties, access modifiers, constructors, inheritance and SUPER.
- A2 file organisation/access and other advanced programming material.

The AS syllabus Section 10.4 does include stack, queue and linked-list ADTs, but explicitly says candidates are not required to write pseudocode for these structures. Keep conceptual ADT operations and array implementation knowledge in the notes; do not add their implementation syntax to this interpreter.

## 4. Unresolved syllabus/guide wording mismatch: FILE

The AS syllabus §10.1 parenthetically lists INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY, FILE as pseudocode data types. The guide §2.1 lists six basic scalar types, while §9.1 says a text-file identifier is a filename string literal or a STRING variable. It does not show a DECLARE Handle : FILE form.

Current conservative implementation decision:
- ARRAY is supported as a structural type.
- FILE is not currently accepted as a declared scalar type.
- FILE remains a legal ordinary identifier spelling in the lexer.
- The mismatch remains open for checking against official exam Inserts and any Cambridge clarification. Do not silently claim FILE is absent from the syllabus.

## 5. Style and permissiveness

The guide states keywords are presented in uppercase and identifiers in mixed case. The current lexer accepts keyword spelling case-insensitively for convenience. This is more permissive than the published presentation convention. Keep examples uppercase and add a non-blocking style diagnostic for non-uppercase keywords before release. Identifier identity itself must remain case-insensitive.

## 6. Current implementation evidence

- Lexer, parser/AST builder, static semantic analyser and bounded runtime are implemented. Their direct suites are run in CI; the runtime acceptance matrix records specific supported behaviours and unimplemented boundaries.
- The runtime executes the parsed AST only; it does not evaluate student source as JavaScript. It provides bounded execution, virtual in-memory files, output capture, variable snapshots and recorded-trace review.
- The workshop UI is published at `workshop.html`. It is a run-to-completion interpreter with trace navigation, not a live pause/resume debugger or execution worker.
- The 68-production grammar traceability matrix remains useful evidence, but aggregate test counts do not prove that every production has an independent positive/negative pair. See `PSEUDOCODE_RUNTIME_ACCEPTANCE.md` for the current acceptance status.

## 7. Remaining release gates

1. Resolve or explicitly retain the FILE terminology mismatch using official exam Inserts or Cambridge clarification; do not invent a FILE declaration syntax.
2. Continue reconciling all 68 grammar productions with independent positive/negative tests; the production map is not an exhaustive conformance certificate.
3. Expand semantic/runtime edge cases and compare representative Paper 2 questions, mark schemes and examiner reports against the grammar and notes.
4. Complete live browser, mobile, keyboard and accessibility acceptance; source-level tests do not replace learner-facing interaction checks.
5. Obtain external teacher review and a timed student trial, especially for Section 12, which remains a teaching draft.
6. Keep Paper 4/A2 syntax excluded unless explicitly requested as a separate feature.

## 8. Routine-body grammar audit

A final syntax pass found that the draft grammar allowed empty procedure and function bodies, while the guide describes each body as containing statement(s). Both productions now require a non-empty statementSequence. The parser test plan's RT01–RT12 cases have been partly implemented in the 81-case parser suite and 95-case semantic suite. Routine file-state analysis now also propagates through procedure/function calls; see pseudocode-semantic-coverage.md. Remaining production-level gaps are tracked separately.

## 9. Paper 2 chapter pseudocode sample scan

A heuristic scan of fenced code examples in the four Paper 2 chapter Markdown files covered 224 code blocks and approximately 1,362 code lines (Section 9: 28 blocks; Section 10: 71; Section 11: 100; Section 12: 25). No matches were found for common non-Cambridge or out-of-scope patterns checked: WHILE ... DO, BYVALUE, ELSEIF, prompt arguments embedded in INPUT, multiple identifiers in one DECLARE, RANDOM-file syntax, OOP declarations, or DECLARE ... : FILE.

This is a targeted static pattern scan, not a proof that every example is semantically correct. The current parser integration has since been rerun against 210 text fences; see the latest checkpoint below.

## Full Paper 2 syllabus skills cross-check (not just token syntax)

The pseudocode guide defines the notation; the syllabus defines what Paper 2 candidates must do. These are separate coverage gates.

| Syllabus objective | Paper 2 learning/practice coverage required | Interpreter relevance |
|---|---|---|
| 9.1 computational thinking | Abstraction, decomposition, modules/procedures/functions | Supports modular pseudocode; concepts also assessed without code |
| 9.2 algorithms | Identifier tables; input-process-output; sequence/selection/iteration; write from structured English and flowcharts; draw flowcharts from pseudocode; stepwise refinement; logic statements | Core language constructs; flowcharts/structured English are not source syntax |
| 10.1 data types and records | Choose suitable types; record purpose, declaration, read and save fields | Scalar types and record grammar; FILE wording unresolved |
| 10.2 arrays | Index, upper/lower bounds; choose 1D/2D; process arrays; bubble sort and linear search | Array grammar plus algorithm examples; sorting/searching are not keywords |
| 10.3 files | Why files are needed; pseudocode for one-or-more-line text files | Text-file statements and EOF |
| 10.4 ADTs | Understand ADTs, stack/queue/linked list features/use; add/edit/delete; array implementation | No required ADT implementation pseudocode; keep conceptual/array examples in notes |
| 11.1 programming basics | Write constants, variables, assignment, expressions, input/output; use built-ins/library routines | Core grammar; exam Insert supplies functions not defined in guide, and string functions are always supplied |
| 11.2 constructs | IF/ELSE/nested IF, CASE, count-controlled, post-condition, pre-condition loops; justify loop choice | Core grammar and semantic practice |
| 11.3 structured programming | Procedures/functions, parameters by value/reference, terminology, efficient pseudocode | Routine grammar and call/return semantics |
| 12.1 development life cycle | Waterfall, iterative, RAD; analysis/design/coding/testing/maintenance | Notes/theory coverage; no new pseudocode tokens |
| 12.2 program design | Structure charts, module parameters, derive pseudocode; state-transition diagrams | Notes/design exercises; procedure/function syntax supports resulting algorithms |
| 12.3 testing/maintenance | Syntax/logic/runtime errors; dry run, walkthrough, white/black-box, integration, alpha/beta, acceptance, stub; normal/abnormal/extreme test data; test plan/strategy; perfective/adaptive/corrective maintenance | Error taxonomy and test examples; no new pseudocode keywords |

**Important:** Paper 2 is not only the guide's AS-looking keywords. It assesses all Sections 9–12, including algorithm design and software development. Those topics must be fully covered in the notes and practice system even though the interpreter grammar cannot represent every diagram or design artefact.

## Detailed guide-to-grammar checks

- Guide §1: monospaced font, consistent size, usually three-space indentation, uppercase keywords, mixed-case identifiers, angle-bracket metavariables, line-number placement and // comments. The lexer supports comments/source locations; presentation requirements belong in editor/reference UI and exam-style lint.
- Guide §2: six basic scalar types; denary INTEGER; REAL with a digit either side of decimal; single-quoted one-character CHAR; double-quoted STRING including empty; TRUE/FALSE; DATE normally dd/mm/yyyy with task-defined format; ASCII identifiers with underscore, start with a letter, no accents, case-insensitive identity; one-identifier DECLARE; literal-only CONSTANT; assignment arrow.
- Guide §3: fixed-length homogeneous arrays, explicit bounds, 1D/2D, square-bracket subscripts, expression indices, whole-array assignment only when size and type match; no slice assignment. The parser plan still needs explicit whole-array assignment acceptance/rejection cases.
- Guide §4: record definitions and dot access are Paper 2 AS. Enumerated, pointer and set types shown in this guide section belong to A Level syllabus §13.1 and are excluded. The guide's section numbering must not be mistaken for syllabus section numbering.
- Guide §5: INPUT accepts an assignable variable/structure element; OUTPUT accepts comma-separated values; / always produces REAL; DIV gives integer quotient; MOD gives remainder; multiplication/division precede addition/subtraction; comparisons yield BOOLEAN; only AND/OR/NOT are logic operators; string and numeric functions have guide signatures; & concatenates strings.
- Guide §6: IF with optional ELSE and nesting; CASE selector is an identifier; labels may be single values or inclusive ranges; branches execute in order; OTHERWISE, if present, is last.
- Guide §7: FOR control variable and bounds are INTEGER; endpoints inclusive; optional integer STEP may be negative; NEXT repeats the identifier as good practice; REPEAT body executes at least once; WHILE condition is tested before the body.
- Guide §8: procedure definitions/calls, function definitions/return type, immediate RETURN, parameters default BYVAL, repeated BYVAL/BYREF marker may govern subsequent parameters; BYREF is not valid for function parameters.
- Guide §9.1: text files are line-based strings; OPENFILE mode READ/WRITE/APPEND; WRITE replaces existing content; APPEND adds to end; READFILE destination is STRING; EOF true for empty file or no remaining lines; WRITEFILE and CLOSEFILE.
- Guide §9.2 random-file operations and guide §10 OOP syntax are outside Paper 2 because they align to A Level syllabus §§13.2 and 20, not AS Sections 9–12.

## Audit gaps before parser implementation

1. Resolve FILE type wording with Cambridge teacher/official Insert; do not invent DECLARE X : FILE syntax.
2. Add explicit whole-array assignment compatibility and slice-assignment rejection tests.
3. Add parser/semantic tests for FOR integer control variable, integer bounds/STEP, inclusive endpoints, negative STEP and mismatched NEXT identifier.
4. Add tests for guide CASE selector form (identifier), ordered matching, inclusive ranges and final OTHERWISE.
5. Add routine tests for omitted mode defaulting to BYVAL, mode continuation, immediate RETURN and function return paths.
6. Add file-mode lifecycle tests: WRITE truncation, APPEND preserving old lines, READ-only READFILE, STRING destination, EOF empty-file behaviour, and close.
7. Add a complete exact built-in signature/semantics table; do not assume extra functions must be memorised because the exam Insert supplies functions not in the guide.
8. Add Paper 2 syllabus note audits for bubble sort, linear search, flowcharts, structured English, identifier tables, stepwise refinement, structure charts, state-transition diagrams and Section 12 testing terminology.
9. Add a non-blocking exam-style style lint for uppercase keywords and mixed-case identifiers; do not mistake visual conventions for case-sensitive identifier lookup.
10. Recheck every chapter example against the final grammar once the parser exists. The current 224-block scan is heuristic only.


## Lexer edge-case regression checkpoint — 4 December 2026

Four additional tests now verify: (1) keyword raw spelling is retained even though the token value is normalized, enabling a future exam-style uppercase warning; (2) mixed-case identifier spelling is preserved; (3) accented identifier characters are rejected; and (4) an exact dd/mm/yyyy DATE token remains distinct from ordinary slash-division sequences. The re-fetched lexer and test suite were executed together: **50/50 passed**. This still does not test parser grammar, type checking or runtime semantics.


## Full Paper 2 chapter example lexer pass — 4 December 2026

A new static integration check extracted every fenced Markdown block labelled text, pseudocode or with no language label from the four Section 9–12 note files and passed each candidate block to the current saved lexer. Results:

| Chapter | Candidate blocks | Lexically accepted | Excluded/non-pseudocode blocks |
|---|---:|---:|---:|
| Section 9 | 62 | 62 | 0 |
| Section 10 | 72 | 64 | 8 |
| Section 11 | 39 | 38 | 1 |
| Section 12 | 37 | 36 | 1 |
| **Total** | **210** | **200** | **10** |

All ten failures were manually inspected and are not pseudocode: Section 10 contains two delimited/encrypted data-line examples and six stack/queue/linked-list diagrams; Section 11 contains a structure-chart tree; Section 12 contains a structure-chart tree. No actual pseudocode example was identified among the failures. This is a lexer-only integration check: it does not establish grammar acceptance, type correctness or algorithmic correctness. It also does not mean every one of the 200 lexed blocks is a complete standalone program; many are fragments.

The Markdown chapter files were re-fetched from the current notes branch. A separate targeted vocabulary scan also found the expected Section 9–12 syllabus terms in their relevant chapters, but word presence is not a depth/accuracy review. The 224-block historical scan count includes additional fenced blocks in other languages; the 210 count above is the exact subset passed to the pseudocode lexer.


## Markdown/HTML chapter rendering parity — 4 December 2026

The four Markdown chapter files and their paired HTML pages were re-fetched and their code-block counts compared. Every fenced Markdown block has a corresponding HTML PRE block:

| Chapter | Markdown fenced blocks | HTML PRE blocks | Result |
|---|---:|---:|---|
| Section 9 | 28 | 28 | Match |
| Section 10 | 71 | 71 | Match |
| Section 11 | 100 | 100 | Match |
| Section 12 | 25 | 25 | Match |
| **Total** | **224** | **224** | **Match** |

This verifies code-block count parity only, not byte-for-byte equivalence or visual/browser rendering. Heading counts differ because the quick comparison counted only HTML h1–h3 while Markdown includes deeper heading levels.

**Workshop branch checkpoint at this audit:** fad0b8ac52ea85a000ceb9324274670ff0b294f5. **Lexer suite:** 50/50 direct tests passed. **Chapter lexer integration:** 200/210 candidate text/pseudocode fences accepted; all ten failures manually classified as non-pseudocode diagrams/data examples.


## Semantic acceptance plan expanded — 4 December 2026

The parser test plan now contains SEM01–SEM35. The new cases explicitly cover: REAL result from /; DIV/MOD conventions; numeric range errors; compatible whole-array assignment and rejected slices; records; FOR inclusive/negative-step behaviour and invalid control values; REPEAT/WHILE execution counts; CASE first-match and final OTHERWISE; BYVAL/BYREF behaviour and mode continuation; immediate RETURN and function return types; WRITE truncation, APPEND preservation, READFILE STRING destination and EOF; exact built-in signatures; RAND edge policy; task-stated DATE formats; constant literal-only and assignment typing; and FILE declaration as blocked pending authoritative syntax clarification.

These are acceptance criteria only. They have not been executed because parser, semantic analyser and interpreter are not implemented.


## Additional conformance gaps found — DATE formats and built-ins

- **Task-specific DATE format:** the guide says dates are normally dd/mm/yyyy but the question may state a format explicitly. The lexer now accepts an explicit `dateFormat` option. A format must contain dd, mm and yyyy exactly once, in any order, separated by the same `/`, `-` or `.` character; dd/mm/yyyy is the default. The parser/editor must pass the task-stated format; it must not infer locale. Unsupported shapes are rejected.
- **Built-in semantics:** SEM36 adds the guide's concrete string-function examples and the rule that LCASE/UCASE return non-applicable characters unchanged. SEM37 flags negative INT behaviour for explicit policy because the guide defines the integer part but illustrates only a positive argument.


## Final audit actions and current blockers — 4 December 2026

The 50-case lexer inventory is complete. Remaining work is not more keyword counting: implement the parser and execute positive/negative cases for every grammar production; execute SEM01–SEM37; continue testing configurable DATE literal formats across all guide-relevant question formats; resolve the syllabus FILE type/declaration mismatch without inventing syntax; add the exam-style case lint; and complete a deeper accuracy review of the Paper 2 notes' algorithm and software-development content. The 37 SEM cases are planned acceptance tests, not passing tests. The parser, AST, semantic analyser and interpreter remain unimplemented.


## Configurable DATE format implementation checkpoint — 4 December 2026

The lexer accepts `PseudocodeLexer.lex(source, { dateFormat })`. A valid format contains `dd`, `mm` and `yyyy` exactly once, in any order, separated consistently by `/`, `-` or `.`; the default is `dd/mm/yyyy`. Gregorian calendar validation uses the configured component order. The lexer suite has **65/65 passing** after tests for all three component orders and all three separators, invalid dates, unsupported formats and slash-division ambiguity. The future parser/editor must pass the question's explicit format; it must not guess locale.


## Non-blocking style lint checkpoint — 4 December 2026

Added `PseudocodeLexer.lintStyle(source, options)`. It warns when a reserved keyword is not uppercase, reports a stable diagnostic code and source location, and does not block lexical parsing. This preserves forgiving editor behaviour while teaching the guide's exam presentation convention. Direct lexer regression suite after DATE and style-lint additions: **59/59 passed**. The linter currently checks keyword casing only; indentation, line numbers and monospaced display are editor/presentation concerns and are not claimed as implemented.


## Production traceability and latest lexer checkpoint — 4 December 2026

- Parser plan Section 13 now maps all 68 named EBNF productions to one positive and one negative planned case (PR01–PR68). This matrix is a test specification, not an executed parser suite.
- Configurable DATE lexer option supports task-specified numeric formats with dd, mm and yyyy exactly once, in any order, separated by a consistent slash, hyphen or dot; default is dd/mm/yyyy. The parser/editor must pass task-stated format; no locale inference.
- Non-blocking uppercase keyword lint implemented as `PseudocodeLexer.lintStyle`; diagnostic `STYLE_KEYWORD_UPPERCASE`.
- Latest lexer suite: **59/59 passing**. Parser/AST/semantic analyser/interpreter remain unimplemented; no parser tests have run.


## Mixed-case identifier style lint checkpoint — 4 December 2026

Extended `PseudocodeLexer.lintStyle` to report multi-character identifiers that are all-uppercase or all-lowercase using `STYLE_IDENTIFIER_MIXED_CASE`. PascalCase/camelCase forms and single-character conventional identifiers are accepted. Warnings are non-blocking and preserve source spelling. Direct lexer regression suite: **62/62 passed**. This is a presentation convention check; symbol resolution remains case-insensitive.


## Built-in function style-lint correction — 4 December 2026

The guide presents its built-in functions in uppercase, even though the lexer correctly treats function names as identifiers rather than reserved keywords. The identifier-case linter now exempts exactly RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF. They remain IDENTIFIER tokens and can be parsed as function calls. Additional Insert-provided functions can be registered in a future configurable lint list. Regression suite: **63/63 passing**.


## Latest consolidated lexer checkpoint — 4 December 2026

- Current direct lexer suite: **65/65 passed** after generalised DATE formats and style diagnostics.
- DATE formats accept `dd`, `mm`, `yyyy` exactly once in any order, separated by a consistent `/`, `-` or `.`; default is `dd/mm/yyyy`.
- Style lint emits non-blocking warnings for non-uppercase keywords and all-uppercase/all-lowercase multi-character identifiers. It exempts guide-defined uppercase built-ins RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF.
- The lexer still classifies built-in names as IDENTIFIER tokens. The parser/editor must pass task-specific DATE format explicitly.
- The 68-production matrix and SEM01–SEM37 remain planned tests only. Parser, AST, semantic analyser and runtime remain unimplemented.


## Section 9–12 notes inventory cross-check — 4 December 2026

The four current chapter Markdown files were re-fetched and their headings, practice sections and fenced blocks counted:

| Paper 2 section | Main coverage | Original exam-style practice questions | Fenced code/diagram blocks |
|---|---|---:|---:|
| 9 — Algorithm Design and Problem-solving | Computational thinking, algorithms, identifiers/tables, IPO, constructs, structured English, flowcharts, pseudocode, stepwise refinement, logic | 15 | 28 |
| 10 — Data Types and Structures | Six scalar types, records, 1D/2D arrays, bubble sort, linear search, text files, stack/queue/linked-list ADTs | 30 | 71 |
| 11 — Programming | Declarations, constants, assignment, operators, IO, built-ins, selection, loops, procedures/functions, BYVAL/BYREF, efficient pseudocode | 26 | 100 |
| 12 — Software Development | Life cycles, structure charts, state-transition diagrams, errors/debugging, testing methods, test plans/data, maintenance | 31 | 25 |
| **Total** | **All Paper 2 Sections 9–12** | **102** | **224** |

The 224 blocks match the paired HTML PRE-block counts in the earlier rendering-parity check. A fresh lexer integration run covered 210 fenced `text` blocks: **200/210 accepted**. All ten failures were manually classified as non-pseudocode material: eight data/ADT illustrations in Section 10 and two structure-chart illustrations in Section 12. Sections 9 and 11 had no text-fence lexer failures. This establishes lexical compatibility of the candidate snippets only, not parser acceptance, type correctness, algorithm correctness or visual browser rendering.

## Latest static grammar and lexer verification

- 68 named EBNF productions across five EBNF blocks.
- Production traceability matrix: 68 rows, PR01–PR68, each with a positive and negative planned case.
- Static lower-case reference scan: no unresolved grammar nonterminals after accounting for documented semantic aliases; only `a` and `z` appear as illustrative endpoints in the `letter` character-range notation.
- Lexer regression suite: **65/65 passing**.
- Parser, AST, semantic analyser and interpreter remain unimplemented; parser and semantic cases remain planned only.


## Semantic test-plan expansion — 4 December 2026

Expanded the semantic acceptance plan from SEM01–SEM37 to **SEM01–SEM48**. Added explicit cases for routine argument count/type compatibility, routine scope, typed INPUT and correction behaviour, OUTPUT formatting/evaluation convention, malformed built-in calls, procedure/function call context, file-identifier typing, CASE selector compatibility, arithmetic operand typing, string concatenation conversion policy and function return completeness. These are planned only and have not been executed; parser/runtime remain unimplemented.


## Initial parser and chapter integration checkpoint — 4 December 2026

- Initial recursive-descent parser implemented in `pseudocode-parser.js` with `parse`, `parseExpression` and `parseExpressionList` APIs.
- Parser tests: **46/46 passed**. Lexer tests: **69/69 passed**.
- 31-vector file: 13/13 pseudocode code blocks parse; one fenced output block is not source code. No execution/output comparison is possible yet.
- Four chapter integration: 210 text blocks; 167 parsed as complete programs, 13 as standalone expressions, 3 as expression lists. The remaining 27 were inspected and are non-complete teaching material: 11 data/diagram examples, 15 placeholders/incomplete snippets, and one deliberately invalid constant-expression example.
- No complete program example failed the parser integration run. This does not establish type correctness, algorithm correctness or runtime behaviour. Semantic analyser/interpreter/UI remain unimplemented.


## Parser line-boundary hardening — 4 December 2026

The parser now requires a physical line break before block terminators such as ENDIF, ENDCASE, NEXT, UNTIL, ENDWHILE, ENDPROCEDURE and ENDFUNCTION. CASE branch terminators and OTHERWISE are likewise required on separate lines. This closes a permissive-parse gap where `OUTPUT A ENDIF` could previously be accepted. Added two regressions; parser suite is now **48/48 passing**. Lexer continuation rules now suppress NEWLINE after operators, commas, TO, STEP and RETURNS; lexer suite remains **69/69 passing**.


## Array dimensionality boundary — 4 December 2026

The grammar explicitly supports one or two dimensions. The first parser implementation initially accepted arbitrary comma-separated dimensions/indices; this was corrected. It now rejects 3D array declarations and three-index subscripts, with dedicated regression tests. Parser suite: **50/50 passing**; lexer suite: **69/69 passing**. The Paper 2 chapter integration counts remain 167 complete programs, 13 expressions, 3 expression lists and 27 intentionally incomplete/non-source examples.


## Parser regression expansion — 4 December 2026

Added parser tests for expression-valued array bounds, 2D subscripts, empty functions, zero-argument procedure calls, WRITEFILE statements and invalid OPENFILE modes. Direct parser suite: **56/56 passed**. Lexer suite: **69/69 passed**. The parser still does not perform semantic checks or execute programs.


## Latest verified parser/lexer integration — 4 December 2026

- Re-fetched and executed saved suites: lexer **71/71 passed**; parser **57/57 passed**.
- Chapter integration repeated after the latest changes: 210 text fences; 167 complete programs, 13 expressions, 3 expression lists parsed; 27 intentionally incomplete/non-source examples remain excluded after manual review.
- Vector file: 13/13 pseudocode source blocks parse. The 14th fenced block is expected-output fixture data and is correctly not parsed.
- Parser remains syntax-only. No semantic analyser, interpreter, runtime execution, output comparison, debugger or UI exists yet.


## Scalar-type and constant-literal parser checks — 4 December 2026

Parser regression suite now includes all six scalar declaration types and STRING/BOOLEAN/CHAR/DATE constants, in addition to negative numeric constants and expression-valued constant rejection. Latest direct suites: lexer **71/71**, parser **59/59** passed.


## Latest authoritative scope and parser audit — 4 December 2026

### Controlling Cambridge sources and paper boundaries

- The 2027–2029 pseudocode guide is Version 1 (September 2024). Its Paper 2-relevant material is guide §§1–3, the record subset of §4, §§5–8 and §9.1 text files.
- The 2027–2029 syllabus has a December 2025 Version 2 update. Cambridge's update says the change clarifies which papers are taken for each level and calculator use on page 11. The publicly linked base subject-content PDF is labelled Version 1; use it together with the Version 2 update, not as a claim that Version 1 is the latest complete syllabus status.
- Paper 2 assesses syllabus Sections 9–12. Paper 3 assesses Sections 13–20. Paper 4 Practical assesses Sections 19–20, which are also within Paper 3's A Level content. This workshop must not add A Level/Paper 4-relevant language such as OOP classes, constructors, inheritance, PUBLIC/PRIVATE, or SUPER. Guide §10 OOP corresponds to syllabus §20; exclude it from Paper 2.
- Guide §9.2 random-file syntax corresponds to A Level file organisation/access in syllabus §13.2 and is not Paper 2. Enumerated, pointer and set syntax from guide §4 correspond to A Level user-defined types in syllabus §13.1 and are not Paper 2. The record form in guide §4 is required by AS §10.1 and stays included.
- ADT stack, queue and linked-list concepts remain in Paper 2 syllabus §10.4, but Cambridge explicitly says candidates are not required to write pseudocode for these structures. Keep conceptual use, operations and array implementation in the notes; do not add their implementations to the pseudocode interpreter.
- Paper 2 candidates write pseudocode, not programming-language code. The syllabus says Paper 2 assesses §§9–12 and candidates are not required to write programming code; the exam Insert supplies pseudocode built-in functions and operators. Teach the guide conventions and provided signatures, but do not require memorisation of every supplied Insert function.

### Guide-example parser compatibility

The official guide's CASE example uses `OTHERWISE : CALL Beep` without parentheses, even though its general call template shows `CALL <identifier>()`. The parser now accepts zero-argument `CALL Name` as well as `CALL Name()` and `CALL Name(arguments)`. Added exact-example regressions for the guide CASE sample and full §9.1 text-file sample. Current direct suites: lexer **71/71**, parser **71/71**.

### Remaining implementation boundary

The recursive-descent parser exists and produces syntax ASTs/diagnostics. It is not a semantic analyser or interpreter. Type checking, procedure resolution/arity, loop control-variable typing, array assignment compatibility, built-in argument signatures, file lifecycle and runtime execution remain in SEM01–SEM48 and are not passing runtime tests. PR01–PR68 remains a grammar conformance backlog, not proof of complete production-by-production automated coverage.


## Guide example follow-up — 4 December 2026

The parser now accepts the exact guide CASE example's `CALL Beep` form without parentheses, in addition to `CALL Beep()` and argument-bearing calls. This resolves a concrete mismatch between the guide's general procedure-call template and its CASE example. Exact parser tests cover the full CASE example and the full text-file example. Current direct tests: lexer **71/71**, parser **62/62**. The recursive-descent parser exists; semantic analysis and execution remain unimplemented.


## FOR/NEXT conformance correction — 4 December 2026

The guide's FOR example includes `NEXT <identifier>`, but its explanatory text calls repeating the identifier good practice. The parser now requires `NEXT` but allows the identifier to be omitted. If supplied, the name is preserved for a later semantic/style diagnostic; a mismatch is not rejected by the syntax parser. Tests cover bare NEXT, matching NEXT and mismatched NEXT. Direct suites: lexer **71/71**, parser **71/71**.


## Production traceability checkpoint — 4 December 2026

Added `pseudocode-workshop-production-traceability.md`, mapping all 68 EBNF productions to their implementation methods and current direct/indirect/partial test evidence. It explicitly separates syntax coverage from SEM01–SEM48 semantic/runtime requirements. Latest direct suites: lexer **71/71**, parser **71/71**.


## Latest malformed-input test checkpoint — 4 December 2026

Expanded the parser suite with malformed separator/argument/parameter lists, invalid assignment targets, missing field identifiers and missing unary/logical/arithmetic operands. Added a lexer regression for STRING literals crossing physical newlines. Current direct tests: lexer **72/72**, parser **80/80**. These are syntax/lexical tests only; SEM01–SEM48 remain unexecuted semantic/runtime acceptance requirements.


## DATE format casing correction — 4 December 2026

The lexer now normalises task-stated DATE format tokens to lowercase before validation, accepting DD/MM/YYYY and mixed-case forms. Supported formats are any ordering of dd, mm and yyyy exactly once with a consistent separator (/,-,.); unsupported token combinations or inconsistent separators are rejected. The parser passes the explicit option through. Direct suites: lexer **77/77**, parser **81/81**.


## Dynamic Insert function-registry requirement — 4 December 2026

The guide's eight core functions are not the entire set of possible exam functions. Historical Inserts provide additional string, character, numeric and DATE functions (for example IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY). These names remain ordinary identifiers; the parser should not reserve them. The future semantic analyser must combine the core guide signatures with the active question Insert's supplied signatures and validate arity/types/return types. It must not treat historical Insert functions as universally available. Added SEM49–SEM53 to the semantic acceptance plan.


## Semantic-analysis implementation checkpoint — 4 December 2026

A first static semantic analyser prototype now exists with 62/62 direct tests passing. It performs declaration/type resolution, expression inference, assignment compatibility, array/record checks, condition/loop/CASE checks, routine signature/call/return checks, active Insert function resolution and file identifier/data type checks. It does not execute code or track file open-mode lifecycle. See pseudocode-semantic-analysis-design.md and pseudocode-semantic-coverage.md. The full SEM01–SEM53 acceptance set is not complete.


## Top-level file lifecycle static-analysis update — 4 December 2026

The semantic prototype now checks top-level OPENFILE/READFILE/WRITEFILE/EOF/CLOSEFILE state, including branch/loop merges, double-open, missing open mode, unclosed files at exit and filename-variable reassignment while open. It does not track file state inside routines or perform real I/O. Direct semantic suite: **77/77**.


## Latest implementation and verification checkpoint — 4 December 2026

- Lexer direct suite: **77/77**.
- Parser direct suite: **81/81**.
- Static semantic analyser direct suite: **97/97**.
- Total: **255/255** direct tests passing. These are isolated direct test executions, not GitHub Actions/CI.
- Four-chapter integration rerun: 210 text fences = 167 complete programs parsed, 13 standalone expressions parsed, 3 expression lists parsed and 27 excluded diagrams/data/templates/non-source blocks. The 27 exclusions are not parser failures.
- Routine/interprocedural file lifecycle is implemented and covered by FILECALL01–FILECALL20. Caller state propagates through procedure/function calls; recursive call paths are widened to UNKNOWN with a warning.
- The 68-production parser matrix remains a conformance backlog. The 81 parser tests do not independently prove every production's full positive/negative behaviour.
- Static semantic analysis is not runtime execution. Virtual files, real file I/O, WRITE truncation, APPEND persistence, EOF cursor behaviour, interpreter, worker and debugger remain unimplemented.
- The FILE-vs-STRING wording mismatch remains unresolved; do not invent a FILE-typed declaration.


## Return-flow regression update — 4 December 2026

The semantic analyser now stops file-flow analysis after direct RETURN and after IF/CASE constructs that return on every path. FILECALL19–FILECALL20 cover unreachable file operations after all-path returns. Latest direct suites: lexer **77/77**, parser **81/81**, semantic analyser **97/97** (255/255 total). This remains static analysis, not runtime execution.


## DATE-width and quoted-literal boundary audit — 4 December 2026

Added direct lexical regressions for exact two-digit DATE day/month fields, exact four-digit year fields, apostrophes within STRING bodies, and double quotes within CHAR bodies. The traceability matrix now marks PR10, PR11 and PR13 as direct. PR16 (`digit`) remains indirect because it is an internal scanner predicate tested through INTEGER/REAL tokens.

Latest direct-source suites: lexer **81/81**, parser **118/118**, semantic analyser **122/122** (**321/321** total, zero failures). Tests were executed in an isolated JavaScript runtime from fetched committed source; this is not GitHub Actions/CI. PR01–PR68 remains a syntax evidence map, not a blanket conformance certification. Runtime execution, real file I/O, debugger and execution UI remain unimplemented.


## Expression and routine semantic regression update — 4 December 2026

Added seven direct semantic tests: IF, WHILE and UNTIL conditions must be BOOLEAN; mixed INTEGER/REAL relational operands are accepted; function RETURN values must match declared return types; function arguments must match parameter types; and BYREF procedure arguments must be assignable variables. These tests exercise existing checks; no implementation defect was exposed, so no analyser code change was necessary.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **129/129** (**333/333** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source, not CI.


## Function return-path regression update — 4 December 2026

Added five direct tests for nested IF/CASE structures where all branches return, CASE without OTHERWISE, a CASE branch that falls through, nested IF with a missing ELSE return, and a guaranteed RETURN followed by unreachable statements. All five pass against the current analyser; no implementation defect was found.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **134/134** (**338/338** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source, not CI.


## Record compatibility and callable-function signature verification — 4 December 2026

Added 19 semantic regressions across two batches:

- Nested record field resolution through multiple levels.
- Assignable fields in array elements whose element type is a record.
- Rejection of assignment between distinct record types, including arrays of distinct record types.
- Active Insert function parameter typing, wrong argument types, and argument-count enforcement.
- Guide signatures for RIGHT, MID, LCASE, UCASE, INT, RAND and EOF, including negative type/arity cases.
- LEFT is not silently treated as a core guide function; it is accepted when supplied by the active Insert.

The current analyser passed all new cases without implementation changes. Latest direct-source test totals: lexer **81/81**, parser **123/123**, semantic analyser **153/153** (**357/357** total, zero failures). Tests were executed in an isolated JavaScript runtime from fetched committed source, not CI.

Important Insert metadata contract: each ordinary parameter is currently represented as `{ type: "STRING" }` (or `{ types: ["INTEGER", "REAL"] }` for an accepted type union); `returnType` is a scalar type name. File identifiers use `{ kind: "fileIdentifier" }`. This metadata schema should be documented at the call site and validated before production use.


## Active Insert metadata edge-case verification — 4 December 2026

Added four more regressions: accepted parameter type unions, rejection outside a union, enforcement of an Insert function's return type at the assignment site, and prevention of an active Insert entry from silently replacing a guide core function. All four pass without analyser code changes.

Cumulative new coverage in this record/Insert audit: **23 tests**. Latest direct-source totals: lexer **81/81**, parser **123/123**, semantic analyser **157/157** (**361/361** total, zero failures). This is isolated direct-source execution, not CI.


## REPEAT-loop function return completeness fix — 4 December 2026

Four regression tests exposed a genuine semantic-analysis gap: the function return-path checker treated every loop as potentially executing zero times, but a REPEAT loop executes its body at least once. Therefore a REPEAT whose body returns on every path does satisfy function return completeness. Updated `statementAlwaysReturns` to recognise this property while leaving WHILE (and count-controlled FOR) non-guaranteed because they may execute zero times. Tests cover unconditional RETURN in REPEAT, nested IF where both paths return, a REPEAT body with no return, and RETURN inside WHILE.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **161/161** (**365/365** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source; not CI.


## Insert metadata contract validation — 4 December 2026

The optional active-Insert registry is now validated before signatures are registered. Invalid registry shapes, names, missing fields, unsupported scalar types, and empty parameter unions produce SEM015 rather than silently disappearing or entering the registry as unknown types. SEM014 remains reserved for file-identifier and file-lifecycle diagnostics. Guide/core-function collisions continue to produce SEM013. This validates the analyser's metadata input contract; it does not claim that a particular examination's Insert has been retrieved or verified.

Six new negative regressions pass. Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **167/167** (**371/371** total, zero failures). Not CI.


## Semantic diagnostic-code separation — 4 December 2026

Insert metadata validation uses **SEM015**. **SEM014** remains reserved for file-identifier and file-lifecycle diagnostics. This separation was added after detecting that the first implementation reused SEM014 and would have made unrelated errors ambiguous. Six Insert metadata tests assert SEM015; existing file-operation tests retain SEM014. Current direct-source suites: **371/371**, not CI.


## Latest direct execution and chapter-fence integration — 4 December 2026

Re-executed the committed source and direct suites together in an isolated JavaScript runtime:

| Suite | Passed | Total |
|---|---:|---:|
| Lexer | 81 | 81 |
| Parser | 123 | 123 |
| Static semantic analyser | 167 | 167 |
| **Total** | **371** | **371** |

No failures were returned. This is an isolated direct-source test run, not GitHub Actions/CI and not browser acceptance.

Re-fetched the four current Paper 2 chapter Markdown files from `cs/paper2-notes`. The current `text`-fence inventory is **214** (Section 9: 24; Section 10: 74; Section 11: 97; Section 12: 19). Of these, **170** parse as complete programs, **13** parse as standalone expressions, **3** parse as expression lists, and **28** are intentionally excluded teaching/data/diagram/incomplete blocks. No included program or expression fixture failed parsing. This supersedes earlier extraction totals of 210, 212 and 215 fences.

A diagnostic-only semantic sweep of the 170 complete-program blocks produced 231 diagnostics across 85 snippets: SEM001 184, SEM003 7, SEM004 24, SEM014 5, SEM010 5, SEM013 5, SEM012 1. These are isolated teaching examples that often depend on declarations or definitions in adjacent fences, plus one deliberately invalid OUTPUT-instead-of-RETURN function example. The sweep is not a complete semantic correctness verdict; no automatic note changes were made from these diagnostics.

The 68-production and SEM01–SEM53 matrices remain the authoritative row-by-row evidence maps. Their direct/indirect/partial/pending states must not be inferred from the aggregate test count. Runtime execution, virtual file contents, actual I/O, EOF cursor behaviour, interpreter, worker, debugger and execution UI remain unimplemented.
