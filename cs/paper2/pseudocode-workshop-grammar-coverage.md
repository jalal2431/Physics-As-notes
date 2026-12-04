# Pseudocode Workshop — Grammar Conformance Matrix

**Branch:** `cs/pseudocode-workshop`  
**Authority:** Cambridge 9618 Pseudocode Guide for 2027–2029  
**Purpose:** Track parser coverage gaps and prevent premature claims of exhaustive grammar conformance.

**Current implementation status — 4 December 2026:** lexer **81/81**, parser **123/123**, static semantic analyser **167/167** direct tests pass. Four-chapter integration checked **214 text fences**: 170 complete programs, 13 standalone expressions, 3 expression lists and 28 deliberately excluded schematic/incomplete/non-source blocks. The parser and static analyser are implemented; an interpreter, virtual file system, runtime I/O, execution worker, debugger and user-facing execution UI are not. The 68-production PR matrix remains an evidence map, not proof that every production has an independent positive/negative pair. The 31 end-to-end vectors remain runtime acceptance targets.

## Coverage status

| Grammar family / production | Positive coverage planned | Negative coverage planned | Current evidence / gap |
|---|---|---|---|
| Program and top-level items | Empty source; declarations/statements; mixed declarations and routine definitions | Unexpected token at top level; duplicate declaration | Direct parser tests cover empty programs, declarations, statements, routine definitions and top-level parsing; semantic suite covers duplicate declarations. Broader PR coverage remains partial |
| Statement sequences and separators | Multiple top-level items; multi-statement IF/CASE/loop/routine bodies; blank lines and comment-only lines between top-level items and inside block bodies; wrapped array OF clause | Missing statement separator; malformed/mismatched block terminator; invalid blank-line placement | Direct parser tests cover multiple statements, blank/comment-only separators, required block terminators and line boundaries. Wrapped-clause and full PR coverage remain partial |
| Identifiers and reserved words | Mixed case; underscore; digits after first character; case-insensitive lookup | Leading digit; reserved keyword; accented identifier; duplicate differing only by case | Lexer covers valid/invalid identifier forms and case-insensitive keywords; semantic suite covers case-insensitive duplicate declarations. Full reserved-word-as-identifier matrix remains partial |
| Literals | INTEGER, REAL, CHAR, STRING (including empty), BOOLEAN, DATE; negative numeric values; maximum safe INTEGER; finite REAL | Malformed REAL; empty/multi-character CHAR; unterminated quotes; invalid DATE; INTEGER overflow; REAL overflow/underflow | Lexer tests cover 77 cases including the complete Paper 2 keyword and operator inventories, callable built-in names, A2-only reserved-word exclusions, valid leap days, century leap rules, year zero rejection, CR/CRLF/LF newlines, DATE token boundaries and numeric range limits; negative value composition remains a parser-level test |
| Numeric runtime bounds | Safe INTEGER arithmetic/input conversion; finite REAL arithmetic; boundary values | INTEGER overflow/precision loss; non-finite REAL result; zero division | Numeric limits documented in grammar/spec and semantic cases added to parser test plan; runtime not implemented |
| Constant declaration | One literal of every supported literal family; negative INTEGER/REAL constant parsed from minus + number tokens | Expression, identifier or another constant on right side; repeated sign | Direct parser tests cover negative INTEGER/REAL, STRING/BOOLEAN/CHAR/DATE literals and expression rejection; remaining SG cases are backlog |
| Scalar variable declarations | All six basic types | Unknown or unsupported type; malformed declaration | Direct parser tests cover all six basic scalar declarations; semantic tests cover unsupported/unresolved type diagnostics. Additional malformed-declaration cases remain partial |
| Array type and declaration | 1D and 2D; non-one and zero lower bounds; scalar and record element types | Reversed bounds; non-integer bounds; third dimension; missing OF; invalid element type | Direct parser tests cover 1D/2D, expression bounds, record/scalar elements and rejection of 3D/nested arrays; semantic tests cover INTEGER bounds and constant index bounds. Other malformed bounds remain partial |
| Record type declaration | Multiple fields of mixed types; array of records | Duplicate field; empty/unterminated TYPE; unknown field type | Direct parser tests cover record declarations and fields; semantic tests cover duplicate fields and unknown record types. Empty/unterminated/unknown-field edge matrix remains partial |
| Procedure definitions | No parameters; one/multiple parameters; default BYVAL; consecutive BYREF/BYVAL mode; non-empty body | Empty body; duplicate routine; invalid parameter mode; malformed header; nested routine if excluded | Direct parser tests cover parameter modes, zero-parameter routines and non-empty bodies; semantic tests cover duplicate names and signatures. Remaining malformed-header cases are partial |
| Function definitions and RETURN | No-parameter and parameter functions; expression return; early return; non-empty body | Empty body; BYREF parameter; missing/incorrect return type; RETURN outside function; function without a value | Parser tests cover function definitions, RETURN and empty-body rejection; semantic tests cover BYREF prohibition, return type and return-path checks. Complex control-flow paths remain partial |
| Procedure/function calls | CALL with zero, one and multiple arguments; function in expression | Bare function call as statement; CALL on function; procedure in expression; wrong arity/type/order | Parser tests cover zero-argument and argument calls plus function expressions; semantic tests cover routine kind, arity, argument types and BYREF assignability. Full malformed argument matrix remains partial |
| Assignment and assignable values | Scalar; array element; 2D element; record field; array-of-record field; whole compatible record/array | Assign to constant; wrong type; bad index count/type; unknown field | Direct parser tests cover scalar and whole-aggregate targets, 2D elements and array-of-record fields; semantic tests cover constant-target rejection and incompatible whole-array assignment. Wider malformed-target combinations remain partial |
| INPUT | All six scalar types; array/record field target; correction after invalid input | Invalid numeric, CHAR, BOOLEAN and DATE text; non-assignable target; invalid record-field input | T030/T031 design; retry/atomicity and record INPUT need explicit parser/runtime tests |
| OUTPUT | One and many values; nested expressions; STRING concatenation | Missing expression; invalid expression; unsupported value | T001, T003, T031 partial coverage |
| IF / ELSE | With and without ELSE; nested IF; compound Boolean conditions | Missing THEN/ENDIF; non-Boolean condition; duplicate ELSE | Direct parser tests cover nested IF/ELSE, missing THEN/ENDIF and duplicate ELSE; semantic condition typing is tested. Broader compound-condition combinations remain partial |
| CASE | Single/multiple values; ranges; inline or next-line first statement; multi-line branch; nested constructs; OTHERWISE | Empty branch; duplicate/non-final OTHERWISE; incompatible selector/range; malformed label; missing ENDCASE | Direct parser tests cover ranges, OTHERWISE, nested IF, empty branch and non-final OTHERWISE; semantic tests cover scalar selector and label compatibility. Full CS01–CS15 matrix remains partial |
| FOR / NEXT | Inclusive bounds; positive/negative STEP; nested loops; omitted STEP | Zero STEP; non-integer control/step; mismatched NEXT; wrong-direction zero iterations | T007–T009 and T026 partial; nested-loop tests missing |
| REPEAT / UNTIL | Body executes at least once; nested loops | Missing UNTIL; non-Boolean condition | Parser directly tests REPEAT/UNTIL syntax and missing UNTIL; static analysis models the mandatory first iteration. Runtime execution remains pending |
| WHILE / ENDWHILE | Zero or multiple iterations; nested loops | Missing ENDWHILE; non-Boolean condition | Parser directly tests WHILE/ENDWHILE syntax and missing ENDWHILE; pre-condition execution remains pending runtime |
| File statements and EOF | READ/WRITE/APPEND; EOF in expressions; empty file; close | Wrong mode; closed handle; invalid READFILE destination; missing file argument | Parser tests cover OPENFILE/READFILE/WRITEFILE/CLOSEFILE forms; semantic tests cover mode/lifecycle/EOF and FILECALL01–FILECALL18 routine propagation. Empty-file/cursor behaviour remains runtime backlog |
| Expressions and precedence | Parentheses; unary minus; all arithmetic, relational and Boolean operators; function calls; AST shape and associativity | Chained relational operators; type-incompatible operands; missing operand; division by zero | Direct parser tests cover precedence, associativity, unary minus, function calls, chained-relational rejection and missing operands; semantic tests cover operator typing. Division-by-zero is runtime backlog |
| Built-ins | MID, RIGHT, LENGTH, LCASE, UCASE, INT, RAND, EOF | Wrong arity/type; RAND non-positive bound; EOF unknown/closed file | Static analyser checks core guide signatures/types and EOF file-state requirements; actual built-in execution and end-to-end vectors await a runtime |
| Diagnostics and source locations | Lexer/parser/runtime diagnostics with line and column | Missing closing delimiters/block terminators; unexpected tokens | Lexer and parser suites directly test source positions, malformed tokens, missing delimiters and block terminators. Runtime diagnostics remain unimplemented |
| Runtime limits and isolation | Bounded loops, recursion, arrays, output and virtual files | Limit exceeded; attempts to use non-language runtime capabilities | T028/T029 acceptance designs only; no runtime exists |
| Debugger and UI | Statement stepping, trace, breakpoints, input pause/resume, reset, keyboard and accessibility | Invalid step state; stale trace; inaccessible controls | T027 acceptance design only; no UI exists |

A dedicated lexer test now checks every keyword and operator in the Paper 2 inventory, verifies guide built-in names remain callable identifiers, and ensures A2-only guide words are not reserved by the AS lexer. This is token-level coverage, not parser or runtime conformance.

Routine definition and call tests RT01–RT12 are implemented in the parser suite and represented in PR31–PR38. They cover non-empty routine bodies, typed parameters, parameter-mode continuation, procedure calls, function expressions and empty-body rejection. The latest parser suite passes 123/123; semantic signature/call checks are part of the 167/167 suite.

## Paper 2 scope reconciliation

The 2027–2029 syllabus defines Paper 2 as Sections 9–12. The interpreter grammar covers the syntax needed for Sections 9–11; Section 12 contributes program-development, design and testing/maintenance knowledge rather than additional language keywords. Section 10.4 says candidates are not required to write pseudocode implementations of stacks, queues or linked lists. The full guide also contains A2 material: random-file commands/modes (RANDOM, SEEK, GETRECORD, PUTRECORD), enumerated/pointer/set types, and OOP (CLASS, PUBLIC, PRIVATE, NEW, INHERITS, SUPER). These are excluded from the Paper 2 parser.

**Unresolved FILE wording:** AS syllabus §10.1 lists FILE among pseudocode data types, while guide §2.1 lists six basic types and guide §9.1 defines text-file identifiers as filename STRING literals or STRING variables. The grammar therefore does not currently treat FILE as a declared scalar type; see pseudocode-paper2-conformance-audit.md before calling the scope fully closed.

## Detailed parser test plan

The formal grammar defines NEWLINE-separated top-level items and statement sequences, accepts blank/comment-only separators, requires non-empty IF/CASE/loop bodies, and uses matching terminators as block boundaries. These boundaries have direct parser regressions; see PR19, PR31–PR51 and the current 123/123 suite.\n\nConcrete expression AST, DATE-versus-division, signed-constant, CASE-boundary, nested-block and source-span cases are specified in `pseudocode-workshop-parser-test-plan.md`; the parser implementation and direct regressions now exist. Remaining partial production coverage is tracked row-by-row in `pseudocode-workshop-production-traceability.md`.\n\n## Remaining grammar/conformance gates

The parser is implemented and passes 123/123 direct tests, but the 68-production matrix is not an exhaustive conformance certificate. Remaining work is to:

1. Finish PR01–PR68 row-by-row evidence and justify cases where indirect coverage is sufficient instead of adding redundant independent tests.
2. Expand the remaining partial nested-loop, multi-statement CASE and line-wrapping combinations identified in the production traceability matrix.
3. Keep the unresolved FILE syllabus/guide wording mismatch explicit; do not invent a FILE scalar declaration syntax.
4. Map the 31 end-to-end vectors to parser/semantic evidence, then execute them only after a runtime and virtual file system exist.
5. Keep runtime limits, input retry/atomicity, file contents/EOF cursor behaviour, debugger and UI as future runtime/UI gates, not parser claims.

## Remaining test and implementation backlog

- Complete the PR01–PR68 production evidence matrix; keep direct, indirect and partial labels honest.
- Add any remaining nested FOR/WHILE/REPEAT and multi-statement CASE combinations still marked partial.
- Complete the SEM01–SEM53 evidence review, including the FILE terminology decision and any Insert-specific signatures not covered by the active registry.
- Implement a virtual file system/runtime before claiming INPUT retry/atomicity, OUTPUT formatting, WRITE truncation, APPEND persistence or EOF cursor behaviour.
- Keep the 31 end-to-end vectors as runtime acceptance criteria; they are not evidence of execution today.
- Defer debugger, editor and accessible execution UI until the runtime contract is stable.


## Additional guide-derived semantic test requirements

- / always produces REAL, including integer operands.
- Whole-array assignment is valid only when both arrays have equal size and element type; array slices are not valid assignment targets.
- CASE checks branches in source order and executes only the first matching branch; OTHERWISE is last.
- FOR endpoints are inclusive; the control variable, bounds and STEP are INTEGER; negative STEP is allowed; NEXT identifier should match.
- REPEAT executes at least once; WHILE may execute zero times.
- A function RETURN exits immediately; BYREF is prohibited for function parameters.
- BYVAL/BYREF marker applies to following parameters until another marker appears.
- Text-file WRITE truncates/creates; APPEND preserves and adds; READFILE target is STRING; EOF is TRUE for empty file or no remaining lines.
- Guide built-ins: RIGHT(STRING, INTEGER)->STRING; LENGTH(STRING)->INTEGER; MID(STRING, INTEGER, INTEGER)->STRING; LCASE(CHAR)->CHAR; UCASE(CHAR)->CHAR; INT(REAL)->INTEGER; RAND(INTEGER)->REAL; EOF(fileIdentifier)->BOOLEAN.

These are required parser/semantic/runtime tests; current lexer tests cannot prove them.


Latest lexer regression additions (50/50): raw keyword spelling preservation for exam-style lint, mixed-case identifier preservation, rejection of accented identifier characters, and explicit DATE-token versus slash-division distinction. These are lexer-only tests; parser and semantic conformance remain untested until those components exist.


## Chapter-wide lexer integration check

The current Section 9–12 Markdown notes were re-fetched and 210 candidate fenced text/pseudocode/unspecified-language blocks were checked with the lexer: **200 accepted, 10 excluded**. All 10 exclusions were manually confirmed as data delimiter samples or ASCII structure/ADT diagrams, not pseudocode. This is a lexer check only; parser acceptance and semantic correctness remain unverified.


## Expanded semantic acceptance plan

The parser conformance plan now defines SEM01–SEM35 for guide-derived semantics and runtime behaviour: arithmetic result/range rules, array and record assignment, array slice rejection, loop boundaries, CASE first-match behaviour, parameter passing and RETURN, text-file modes/EOF, built-in signatures, task-specific DATE formats, constant/type checking, and the unresolved FILE declaration question. These are planned acceptance cases, not executed tests; no semantic runtime exists yet.


DATE and built-in follow-up: SEM32 records explicit task-stated date formats. The lexer and parser now support the configured date-format option. SEM36 covers the documented string built-in examples/behaviour; SEM37 tracks negative INT semantics as an open convention because the guide's example is positive only. These remain planned, not executed.


The current semantic evidence plan extends through SEM01–SEM53; the direct semantic suite passes 167/167, but the matrix is not a claim that every runtime rule is implemented. DATE literals support configured component orders and consistent separators; the caller must supply the task-stated format. FILE declaration syntax remains unresolved from the official syllabus/guide wording.


## DATE-format coverage

Lexer-level coverage now includes the default `dd/mm/yyyy` and configurable component orders (`dd`, `mm`, `yyyy`) with consistent `/`, `-` or `.` separators. The caller must supply the task-stated `dateFormat`; no locale inference is permitted. Calendar validation is tested. Parser/editor propagation of task context remains pending.


## Presentation-style coverage

- Uppercase keyword convention: implemented as a non-blocking lexer style diagnostic (`STYLE_KEYWORD_UPPERCASE`) with line/column. Parsing remains case-insensitive.
- Mixed-case identifier spelling: original spelling preserved by lexer; identifier identity remains a later symbol-table concern.
- Indentation, line numbering, monospaced type and editor visualisation remain UI/presentation requirements, not lexer features.
- Current direct suites: lexer 81/81, parser 123/123 and static semantic analyser 167/167. Indentation, line numbering, monospaced editor presentation and execution UI remain presentation/runtime work.


## EBNF production test traceability gate

The grammar has 68 named productions. The production traceability document maps PR01–PR68 to implementation and current direct/indirect/partial evidence. The parser exists and passes 123/123 tests, but not every production has an independent positive/negative pair; lexer tests do not substitute for parser evidence.

- Mixed-case identifier convention: non-blocking `STYLE_IDENTIFIER_MIXED_CASE` warnings for multi-character names lacking both uppercase and lowercase letters; one-character conventional names are exempt.

- Built-in function identifiers `RIGHT`, `LENGTH`, `MID`, `LCASE`, `UCASE`, `INT`, `RAND`, `EOF` are exempt from the mixed-case identifier style warning because the guide presents them uppercase; they remain identifier tokens, not reserved keywords.


## Expanded semantic acceptance plan

The semantic analyser is implemented and passes 167/167 direct tests. The SEM01–SEM53 evidence matrix covers declarations, typing, calls/returns, BYREF assignability, file lifecycle, built-ins and control-flow analysis; individual rows still carry direct/indirect/partial or runtime-pending status. Runtime-only behaviours remain unimplemented.


## Initial parser integration status

The first parser implementation is available. Direct tests: 46/46 passing; lexer: 69/69. Chapter text-fence integration: 167 complete programs, 13 standalone expressions, 3 expression lists parsed; 27 intentionally incomplete/non-source teaching blocks excluded after manual review. Parser production matrix PR01–PR68 remains the exhaustive test backlog; semantic tests SEM01–SEM48 remain planned and unexecuted.


## Parser boundary regression

Block terminators and CASE boundaries must begin on a new line after the preceding statement. The parser enforces this; parser suite 48/48 passing. Lexer continuation support after operators/commas/TO/STEP/RETURNS is covered by 69/69 lexer tests.


## Array dimensionality parser checks

Parser explicitly accepts 1D/2D array declarations and one/two-index subscripts, and rejects 3D declarations or three-index access. This aligns with AS Paper 2 syllabus Section 10.2. Parser suite 50/50 passing.

- Parser regression suite: **56/56 passing**, including 1D/2D arrays, record field access, procedure/function declarations and calls, all text-file statement forms, control flow and expression precedence. Full PR01–PR68 production test matrix remains the exhaustive backlog.


Latest direct tests: lexer 71/71 and parser 57/57. Chapter integration remains 167 complete programs, 13 expressions and 3 expression lists parsed from 210 text fences; 27 non-complete examples excluded. Vector pseudocode blocks: 13/13 parsed; expected-output fixture excluded.

- Parser test suite includes all six scalar declaration types and constant literal categories STRING, BOOLEAN, CHAR and DATE; current parser suite 59/59 passing.


## Latest guide-example compatibility update — 4 December 2026

- Parser regression suite is now **80/80 passing**; lexer is **72/72 passing**.
- Cambridge's formatted CASE example uses `OTHERWISE : CALL Beep` without parentheses, although the general procedure-call template shows parentheses. The parser now accepts `CALL Beep`, `CALL Beep()` and argument-bearing `CALL Name(...)`; no-parentheses form means zero arguments. A direct regression covers the exact CASE example and a second test covers the exact text-file example.
- The matrix is a backlog, not an implementation claim. Parser tests currently cover many constructs, but PR01–PR68 still needs explicit mapping to automated tests and any non-independent negative case justification.


## FOR/NEXT guide nuance

Cambridge's guide says repeating the control identifier after NEXT is good practice. The parser now accepts both `NEXT` and `NEXT I`; if an identifier is present it is retained in the AST for a future consistency diagnostic. Missing the NEXT keyword itself remains a parser error. Direct parser suite: **81/81**; lexer: **77/77**.


## Production-level traceability file

A separate 68-row implementation-to-test map is maintained in `pseudocode-workshop-production-traceability.md`. It distinguishes direct, indirect and partial coverage and keeps the SEM01–SEM48 semantic/runtime gate separate from parser syntax tests.


## Latest parser/lexer negative-case expansion — 4 December 2026

Added parser regressions for blank/comment-only separators, leading/doubled parameter commas, doubled argument commas, function-call assignment-target rejection, missing field identifiers, and missing NOT/AND/OR/additive operands. Added a lexer regression that rejects STRING literals crossing a physical newline. Direct suites now pass **72/72 lexer** and **80/80 parser**. These remain lexical/syntax checks; semantic/runtime tests are separate.


## DATE format casing integration

The configurable DATE format option now normalises format tokens to lowercase before validation. This accepts uppercase/mixed-case task formats such as DD/MM/YYYY as well as lowercase forms. Supported structure remains exactly one dd, one mm and one yyyy token in any order, with two consistent separators chosen from /, - or .; arbitrary token spellings or mixed separators are rejected. Parser.parse(source, { dateFormat }) passes the option through to the lexer. Latest direct suites: lexer **77/77**, parser **81/81**.


## Insert-supplied function registry gap

The notes now teach that the Insert may provide functions beyond the guide's core set, including date functions. The parser already accepts these as ordinary function calls. The future semantic analyser must load the active Insert signatures, enforce their exact argument and return types, and must not assume that historical functions are available in every paper. SEM49–SEM53 document these requirements; none are implemented or passing yet.


## Static semantic analyser prototype

The first semantic analyser prototype is implemented and has **62/62 direct regression tests passing**. It checks declarations, scalar/array/record types, expression operators, assignments, conditions, FOR/CASE typing, procedure/function signatures/calls/returns, BYREF assignability, active Insert function registry and file identifier/data types. This is separate from parser grammar coverage. File lifecycle and runtime semantics remain pending; see pseudocode-semantic-coverage.md.


Top-level file lifecycle is now statically checked through sequential flow, branch merges and conservative loop merges. Semantic direct suite is **77/77**. File lifecycle inside routines and actual file I/O remain unimplemented.


## Current verified status — 4 December 2026

Direct committed-source suites: lexer **81/81**, parser **123/123**, semantic analyser **167/167**. Chapter parser integration: 214 text fences, 170 complete programs, 13 expressions, 3 expression lists and 28 excluded diagrams/data/templates/non-source blocks.

The semantic analyser covers top-level and routine/interprocedural file lifecycle, with FILECALL01–FILECALL29 passing in the current direct suite. Runtime file contents, WRITE/APPEND persistence, EOF cursor behaviour, interpreter, virtual file system, worker, debugger and UI remain unimplemented.

This matrix is still a backlog and evidence map, not an exhaustive conformance certificate. Retain the per-row qualifications above; do not infer that all planned positives/negatives have passed merely because the direct suite is green.


Return-flow regression update: semantic analyser **97/97** passing, including FILECALL19–FILECALL20 for unreachable file operations after all-path IF/CASE returns. This improves static file-flow accuracy but does not add runtime execution coverage.


## Filename-alias analysis update — 4 December 2026

The semantic file-state pass now resolves statically known STRING filename aliases established by literal assignment or STRING-to-STRING assignment. It preserves an alias across branch merges only when all paths agree, and drops it when paths disagree. BYVAL updates remain local to the callee; BYREF updates propagate to the caller, including nested BYREF calls. FILECALL21–FILECALL29 cover these regressions.

Current direct suites: lexer 77/77, parser 81/81, semantic analyser 106/106. This improves static file-identity tracking; it does not model arbitrary runtime string values or file contents.


## Latest negative parser and semantic regression update — 4 December 2026

Parser suite: **88/88**. New parser negatives cover unexpected top-level tokens, missing ARRAY OF, empty records, missing IF THEN, duplicate ELSE, missing REPEAT UNTIL, and missing WHILE ENDWHILE. Semantic suite: **110/110**, including reversed array bounds, wrong routine-call arity, and the rule that computed STRING filename expressions are not assigned guessed literal identities. Lexer: **77/77**.

The PR01–PR68 matrix is still a backlog/evidence map. The new cases strengthen selected rows but do not imply complete independent positive/negative coverage for all 68 productions.


## Additional malformed-statement negatives — 4 December 2026

Parser suite: **98/98**. Ten new negative tests cover missing OPENFILE mode/filename, missing READFILE destination, missing WRITEFILE expression, missing CASE terminator, missing function RETURNS, malformed procedure parameter declaration, missing INPUT target, missing OUTPUT expression and missing ARRAY element type. These strengthen selected rows PR26, PR31, PR32, PR42, PR43, PR45 and PR52–PR55. Lexer remains **77/77**, semantic analyser **110/110**.

The production matrix still records partial/indirect coverage honestly; no exhaustive PR01–PR68 claim is made.


## Assignment-target coverage update — 4 December 2026

Parser suite: **101/101**. Added positive target cases for 2D array elements, array-of-record fields and whole aggregate variables. Semantic suite: **113/113**; added CONSTANT assignment rejection, incompatible whole-array element-type rejection and accepted array-of-record field assignment. Lexer: **77/77**.

These tests strengthen PR41/PR57 and aggregate semantic checks. The wider production matrix remains a backlog.


## REPEAT and CASE semantic-flow tests — 4 December 2026

The semantic suite now has **120/120** passing cases. Added CASE filename alias branch-merge tests and REPEAT lifecycle cases for its mandatory first iteration, a possible second iteration, and the literal TRUE termination case. This is bounded static flow analysis, not runtime simulation.


## Branch-sensitive BYREF alias merge update — 4 December 2026

The semantic analyser now stores routine parameter alias bindings in the branch-merged file state. BYREF changes in one branch cannot leak into another branch; identical branch outcomes remain definite, conflicting outcomes become unknown. Added two regression cases. Semantic suite: **120/120**; parser: **101/101**; lexer: **77/77**.


## Argument-list and RETURN negative tests — 4 December 2026

Parser suite: **115/115**. Added malformed leading/doubled procedure argument comma, leading function argument comma, and bare RETURN tests. These strengthen PR37 and PR38. Semantic analyser: **120/120**; lexer: **77/77**. The PR01–PR68 matrix remains a backlog.


## Separator, file-target and loop-terminator parser coverage — 4 December 2026

Parser suite: **111/111**. Added six tests for blank/comment-only lines between IF clauses, CASE branches and before loop terminators; CLOSEFILE literal and variable operands; READFILE array-element/record-field targets; and optional NEXT identifier preservation. Lexer: **77/77**; semantic analyser: **122/122**. PR19 and PR49/PR54/PR56 have improved evidence, but remain partial where broader combinations are not independently covered.


## CASE range semantic tests — 4 December 2026

Semantic suite: **122/122**. Added two SEM008 tests: range endpoints must match the CASE selector type, and lower range values must not exceed upper values. Lexer remains **77/77**; parser remains **111/111**. PR47's static type/order validation is now directly tested; runtime CASE matching remains out of scope.


## CASE first-statement wrapping — 4 December 2026

Added four parser regressions and fixed CASE parsing so the first branch/OTHERWISE statement can appear on the following line after the colon, with optional blank/comment-only lines. Current suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122**.


## Expression precedence regression update — 4 December 2026

Parser suite: **123/123**. Five tests directly verify multiplication/addition precedence, left-associative subtraction, NOT/relational precedence, AND/OR precedence, and rejection of unparenthesised chained relational comparisons. These encode the documented workshop convention; Cambridge does not specify every logical precedence relationship. Lexer: **81/81**; semantic analyser: **122/122**.


## Consolidated current direct-source status — 4 December 2026 (supersedes earlier totals in this file)

The latest committed test files contain **81 named lexer cases, 123 named parser cases and 167 named semantic-analyser cases: 371 direct cases in total**. The corresponding latest execution record is in `pseudocode-paper2-conformance-audit.md` (81/81, 123/123, 167/167). Four-chapter syntax integration is 214 fences (170 programs, 13 expressions, 3 expression lists, 28 exclusions). Earlier lower totals in this document are historical checkpoints, not the current count.

This count is not a certification that all 68 EBNF productions are independently covered. Keep PR01–PR68 statuses as recorded in the production traceability matrix; direct, indirect and partial evidence must not be collapsed. The semantic suite verifies static analysis only. The interpreter, virtual file system, runtime I/O, execution worker, debugger and user-facing execution interface remain out of scope for the current prototype and must not be presented as implemented.
