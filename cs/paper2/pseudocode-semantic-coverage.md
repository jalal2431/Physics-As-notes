# Paper 2 semantic-analysis coverage matrix

**Scope:** Cambridge 9618 Paper 2, syllabus Sections 9–12.  
**Current status:** Static semantic analyser with top-level and routine/interprocedural file-lifecycle analysis; not an interpreter/runtime.

## 1. Direct test baseline and current source inventory

| Layer | Current named test definitions | Latest direct CI execution | Unexecuted cases |
|---|---:|---:|---:|
| Lexer | 83 | 83/83 passed | 0 |
| Parser | 128 | 128/128 passed | 0 |
| Semantic analyser | 198 | 198/198 passed | 0 |
| **Total** | **409** | **409/409 passed** | **0** |

The current inventory is verified against the latest successful GitHub Actions run 47355445294 at source commit 5709a07eb2a14e25d5e3c85a204751941359b634: lexer 83/83, parser 128/128, semantic 198/198. All 409 named test definitions executed successfully; no unexecuted cases remain in these suites.

## 2. SEM01–SEM53 status

| ID | Requirement | Current status | Remaining work |
|---|---|---|---|
| SEM01 | / returns REAL, including INTEGER operands | Static inference returns REAL; tested by acceptance into REAL and rejection when assigned to INTEGER | Runtime evaluation |
| SEM02 | Division by zero | Pending | Runtime error and no-mutation tests |
| SEM03 | DIV/MOD with INTEGER operands | Static INTEGER operand checks and INTEGER result type tested for both operators; REAL operands rejected for DIV and MOD | Runtime quotient/remainder tests |
| SEM04 | Negative DIV/MOD convention | Convention documented | Runtime tests for signs and zero |
| SEM05 | INTEGER safe range | Lexer literal range implemented | Runtime arithmetic/input overflow |
| SEM06 | REAL finite values | Lexer literal validation implemented | Runtime overflow/NaN tests |
| SEM07 | Whole-array assignment compatibility | Static dimensions/size/element-type check implemented | Unknown runtime bounds and execution |
| SEM08 | Incompatible whole-array assignment | Negative tests reject size, element-type and record-type mismatches | Runtime assignment semantics and unknown/dynamic bounds |
| SEM09 | Array slice assignment rejected | Parser grammar rejects slices; named regression `array slice assignment is rejected` exists in parser suite | No additional syntax test currently identified; semantic runtime is not applicable |
| SEM10 | Array index type, dimension and bounds | Static INTEGER/dimension/constant-bound checks implemented | Dynamic index bounds at runtime |
| SEM11 | Record field access and assignment | Tests cover nested fields, unknown/duplicate fields, arrays of records and compatible/incompatible record assignments | Runtime record/object behaviour and further deeply nested combinations |
| SEM12 | FOR control/bound/STEP types and inclusive endpoints | Static INTEGER checks; tests cover control variable, start/end bounds and STEP types, plus negative INTEGER STEP acceptance | Inclusive iteration runtime tests |
| SEM13 | Negative STEP | Static INTEGER check accepts negative values | Runtime loop direction and termination |
| SEM14 | NEXT identifier consistency | Static warning implemented | UI presentation of warning |
| SEM15 | REPEAT executes at least once | Condition type checked | Runtime execution |
| SEM16 | WHILE checks before body | Condition type checked | Runtime execution |
| SEM17 | CASE first matching branch | Selector/label type checks implemented | Runtime first-match execution |
| SEM18 | OTHERWISE is final and unique | Parser grammar check | Runtime fallback execution |
| SEM19 | BYVAL default/copy semantics | Parser records default mode; static signatures checked | Runtime copy semantics |
| SEM20 | BYREF actual argument assignability | Static l-value and type checks implemented | Runtime alias/reference behaviour |
| SEM21 | BYREF marker continues across following parameters | Parser AST and semantic tests cover BYREF continuation and BYVAL/BYREF mode switching | Additional unusual parameter-mode combinations |
| SEM22 | BYREF prohibited in functions | Static rejection implemented | None for static rule |
| SEM23 | RETURN exits immediately | Function context/type checks implemented | Runtime control flow |
| SEM24 | Function return type and all-path return | Nested IF/CASE, missing OTHERWISE, fall-through, REPEAT, WHILE and FOR return-path cases tested | Additional complex mixed-control-flow cases |
| SEM25 | WRITE mode truncates | Top-level and routine/interprocedural static analysis require WRITE mode for WRITEFILE | Runtime truncation semantics and virtual file-system tests |
| SEM26 | APPEND preserves existing lines | Top-level and routine/interprocedural static analysis accept APPEND mode for WRITEFILE | Runtime persistence/append semantics and virtual file-system tests |
| SEM27 | READFILE destination is STRING | Static STRING target and top-level plus routine/interprocedural READ-mode checks implemented | Runtime line reading and cursor behaviour |
| SEM28 | EOF empty/no-remaining-line behaviour | Function signature, STRING file identifier and top-level plus routine/interprocedural READ-open state checks implemented | Runtime file cursor behaviour |
| SEM29 | File open/read/write/close lifecycle | Branch-aware top-level and routine/interprocedural static mode-flow implemented; FILECALL01–FILECALL29 pass | Runtime lifecycle and actual file I/O |
| SEM30 | Guide core built-in signatures | Positive and negative type/arity cases cover RIGHT, LENGTH, MID, LCASE/UCASE, INT, RAND and EOF | Runtime function behaviour and any further guide-specific edge cases |
| SEM31 | RAND range | Signature/type check implemented; guide range documented as [0,x) | Random runtime and boundary tests |
| SEM32 | Task-stated DATE formats | Default dd/mm/yyyy and configurable mm/dd/yyyy, yyyy-mm-dd and dd.mm.yyyy formats; uppercase tokens, leap-year/calendar validation, year zero, punctuation and identifier-prefix boundaries tested; parser passes format options through | Additional task-specific formats only when specified by a paper/Insert |
| SEM33 | CONSTANT literal-only rule | Parser syntax and static symbol typing implemented; INTEGER constants and arithmetic expressions are tested in ARRAY bounds | Additional constant-expression contexts and runtime evaluation |
| SEM34 | Assignment type compatibility | Tests cover 1D/2D arrays with equal sizes despite different lower bounds, size/type mismatches, same/different record types and arrays of same/different record types | Further nested/dynamic-bound combinations and runtime copy semantics |
| SEM35 | FILE declaration wording | Explicit unresolved diagnostic implemented | Cambridge clarification; do not invent syntax |
| SEM36 | String built-in behaviour | Static signatures implemented | Runtime function behaviour |
| SEM37 | INT negative rounding | Positive type/signature handled | Negative rounding convention and runtime tests |
| SEM38 | Routine call arity/type compatibility | Static procedure/function checks and explicit BYVAL/BYREF switch regressions implemented | Further mixed-mode argument combinations and runtime copy/reference semantics |
| SEM39 | Routine/global scope | Tests cover global and routine-local variables/constants, local constant use in ARRAY bounds, local constant isolation between routines and global constant visibility inside routines | Same-name shadowing and nested-block scope policy remain unspecified; do not enforce a guessed rule |
| SEM40 | Typed INPUT | Assignable target check implemented | Runtime parsing/validation and correction |
| SEM41 | OUTPUT expression/separator behaviour | Static expression checks implemented | Runtime left-to-right formatting and line endings |
| SEM42 | Malformed built-in calls | Static arity/type checks implemented | Complete Insert signature catalogue tests |
| SEM43 | Procedure/function context | Static call-context checks plus forward-declared procedure and function call tests implemented | More nested-call combinations and runtime call-stack behaviour |
| SEM44 | File identifier typing | STRING literal/variable form statically enforced | File lifecycle |
| SEM45 | CASE selector/label compatibility | Static scalar and label checks implemented | Duplicate/overlap semantics and runtime |
| SEM46 | Arithmetic operator types | Static type inference implemented | Runtime numeric limits and division by zero |
| SEM47 | String concatenation | Static STRING-only & check implemented | Runtime concatenation behaviour |
| SEM48 | Function return completeness | Static path analysis covers nested IF/CASE, exhaustive OTHERWISE, REPEAT (executes at least once), and correctly does not treat WHILE/FOR as guaranteed to execute; four dedicated edge tests added | More complex mixed-control-flow combinations; loops are not generalised into full control-flow analysis |
| SEM49 | Active Insert function registry | Tests cover valid registration, malformed containers/names/required fields, unsupported or empty parameter unions, invalid return types and protection against replacing core functions | Load metadata automatically from the active exam Insert |
| SEM50 | Historical DATE function signatures | Registered MONTH tests cover valid DATE input, wrong argument type/arity rejection and INTEGER return-type assignment checking | Fixtures for any additional actual paper/Insert signatures |
| SEM51 | Union parameter types | Positive/negative tests cover CHAR/STRING unions and rejection outside the accepted set | Additional union combinations only if a real Insert requires them |
| SEM52 | Additional string/character functions | Tests confirm LEFT is not assumed core, is accepted when supplied by the active Insert, and enforces supplied parameter/return types | Load and verify exact current Insert signatures per paper |
| SEM53 | Unknown historical function absent from active Insert | Implemented and tested | Load-time UX for active Insert |

## 3. Semantic analyser API and boundaries

API: PseudocodeSemanticAnalyzer.analyze(ast, options)

Options include insertFunctions, an array of active Insert signatures. Example:

~~~javascript
{
  insertFunctions: [
    { name: "MONTH", parameters: [{ type: "DATE" }], returnType: "INTEGER" },
    { name: "IS_NUM", parameters: [{ types: ["CHAR", "STRING"] }], returnType: "BOOLEAN" }
  ]
}
~~~

Guide functions are always present. Additional functions exist only when supplied in the active Insert metadata. Historical functions are not a universal global built-in list.

Current static coverage includes declarations, scalar/array/record types, expression typing, assignments, BOOLEAN conditions, loops, CASE label compatibility, routine signatures/calls/returns, BYREF assignability, file identifier types, WRITEFILE STRING data, and branch-aware top-level plus routine/interprocedural file open/mode/close tracking.

Not implemented:
- virtual file system or real file I/O;
- execution, INPUT/OUTPUT runtime, debugger or worker;
- runtime numeric overflow and arithmetic;
- CASE/loop execution semantics;
- full control-flow analysis beyond basic function return paths.

## 4. Known specification boundaries

- FILE appears in the AS syllabus data-type list, but the guide does not define a FILE-typed declaration form. The analyser reports this unresolved use instead of inventing syntax.
- Negative DIV/MOD and negative INT rounding are workshop conventions/open questions where the guide is silent.
- Scope shadowing and declarations nested inside control blocks need a final explicit convention.
- The date-format option defaults to dd/mm/yyyy. Task-stated formats may arrange dd, mm and yyyy in any order with two consistent separators chosen from /, - or .; token casing is ignored. The task format must be passed explicitly, never inferred from locale.

## 5. Next implementation gates

1. Expand return-path analysis and test deeper nested CASE/IF/loop paths.
2. Add complete core and active-Insert signature fixtures for each supported exam Insert.
3. Resolve shadowing and nested declaration scope conventions.
4. Implement a bounded virtual file system before any file execution feature.
5. Only then begin a restricted interpreter/runtime with execution budgets and comprehensive runtime tests.

No production deployment or CI run is claimed.


Historical checkpoint: the top-level file lifecycle regression suite first reached **77/77**. Later work added routine/interprocedural state analysis; the latest recorded semantic suite is **167/167**. File I/O remains static analysis only; no actual file is opened or read.


**Remaining filename-value limitation:** the analyser now correlates literals with STRING variables when their values are established by literal assignment or STRING-to-STRING assignment, and preserves the identity through agreeing branch merges. It does not evaluate arbitrary computed STRING expressions or infer path equality without static evidence; those cases remain unresolved/unknown.

## 6. Routine/interprocedural file-lifecycle gap — 4 December 2026

A direct probe against the committed parser/analyser confirmed that file state currently does not propagate through procedure or function calls. Reproduced cases:
- a procedure's OPENFILE is invisible to a later caller READFILE/CLOSEFILE;
- a procedure can return with a file still open and the top-level exit check does not see it;
- a procedure's CLOSEFILE is invisible to the caller's exit-state check;
- EOF inside a function body is not validated against the caller's open-file state.

The implementation design and FILECALL01–FILECALL18 acceptance matrix are in `pseudocode-interprocedural-file-analysis-design.md`.

**Status:** routine/interprocedural file lifecycle is implemented statically. The analyser maps STRING filename parameters to caller file identities, propagates OPENFILE/READFILE/WRITEFILE/CLOSEFILE effects through procedure calls and user-defined function calls in expressions, qualifies routine-local filename variables by call frame, respects BYVAL/BYREF filename reassignment, and widens recursive call paths to UNKNOWN with a warning. `coverage.routineFileLifecycle` is true. FILECALL01–FILECALL18 are included in the 97/97 semantic suite.

The next implementation must preserve caller state, bind STRING filename parameters to caller file identities, qualify local file-variable identities by call frame, process user-defined function calls inside expressions, and conservatively widen recursive/uncertain call paths to UNKNOWN. Runtime file I/O remains a separate future stage.



## 7. Routine/interprocedural file-lifecycle implementation — 4 December 2026

Implemented in `pseudocode-semantic-analyser.js` and covered by FILECALL01–FILECALL18 in `pseudocode-semantic-tests.js`.

- Caller file state now flows into procedure/function bodies and returns to the caller.
- STRING filename parameters are mapped to the caller's canonical file identity.
- Routine-local STRING filename variables receive call-frame-qualified identities.
- Procedure calls and user-defined function calls inside expressions are analysed in execution order.
- BYVAL filename reassignment detaches the callee's local binding without changing the caller's file identity.
- BYREF filename reassignment while the identified file is open is diagnosed.
- Nested calls, branch merges, repeated opens, internal open/close, EOF checks and recursive-call widening are covered.
- Recursive call cycles terminate analysis and conservatively mark file state UNKNOWN with a warning.
- The semantic analyser coverage metadata now reports `routineFileLifecycle: true`.

**Latest direct regression results after implementation:** lexer 77/77, parser 81/81, semantic analyser 97/97. The chapter parser integration was also rerun: 210 text fences, comprising 167 complete programs, 13 expressions, 3 expression lists and 27 excluded non-source/incomplete blocks.

This is still static analysis. The 167 chapter programs were parsed and passed through semantic analysis, but many are intentionally context fragments without their surrounding declarations; their undeclared-identifier diagnostics are not interpreted as chapter-note defects. Runtime file contents, WRITE truncation, APPEND persistence, EOF cursor behaviour, actual I/O, interpreter, worker and debugger remain unimplemented.


## 8. Early-return file-flow correction — 4 December 2026

The routine file-flow pass now stops analysing statements after an unconditional RETURN and after an IF/CASE construct that returns on every path. This prevents unreachable OPENFILE statements after all-path returns from being reported as real file leaks. Added FILECALL19 and FILECALL20; both pass. A one-branch early return that leaves a file open on another path remains conservatively UNKNOWN and produces warnings.

Latest semantic direct suite: **120/120 passed**. Lexer remains 77/77 and parser 111/111.


## 9. Filename literal-alias and BYREF write-back analysis — 4 December 2026

The file-lifecycle pass now tracks statically known STRING filename values in its abstract state. Assignments from STRING literals and from other STRING identifiers can establish an alias to the same literal file identity. Branch merges retain an alias only when every branch agrees; differing or unknown values discard the alias instead of choosing one path. This enables mixed forms such as assigning `F ← "a.txt"`, opening `F`, and reading/closing through the literal (or the reverse) without treating them as unrelated files.

BYVAL filename reassignment now detaches the callee-local binding and records its new local identity. BYREF filename reassignment propagates the updated identity back through caller bindings, including nested BYREF routine calls. Reassignment while the identified file may be open remains diagnosed. Added FILECALL21–FILECALL29 for literal aliases, identifier-to-identifier aliases, branch agreement/disagreement, BYVAL local reassignment and direct/nested BYREF write-back.

**Current direct committed-source regression results (historical checkpoint): lexer 77/77, parser 81/81, semantic analyser 106/106. These tests cover static filename identity only; arbitrary computed STRING values, runtime string contents, and aliases whose values cannot be proven remain UNKNOWN/unresolved. This is not a virtual file system or runtime I/O implementation.


## 10. Additional semantic edge-case regressions — 4 December 2026

The semantic suite now has **110/110** passing cases. Added checks for reversed constant array bounds, wrong procedure/function call arity, and conservative treatment of computed STRING filename expressions. The latter must not be equated with a literal path unless the analyser can prove that identity. Direct lexer/parser suites: **77/77** and **88/88**.


## 11. Latest parser negative-case expansion — 4 December 2026

The parser suite now has **98/98** passing tests. Added malformed file-operation, CASE-terminator, function-header, procedure-parameter, INPUT/OUTPUT and ARRAY-element-type cases. Semantic analyser remains **110/110**; lexer remains **77/77**. These are syntax/diagnostic tests, not runtime execution.


## 12. Aggregate assignment and assignable-target checks — 4 December 2026

The semantic suite now has **113/113** passing tests, including assignment-to-CONSTANT rejection, whole-array element-type compatibility, and array-of-record field assignment. Parser suite: **101/101**; lexer: **77/77**. These are static syntax/type checks, not runtime array/record execution.


## 13. CASE alias merges and REPEAT iteration file flow — 4 December 2026

Added FILECALL-style semantic checks for CASE branches that agree/disagree on a known filename value. The file-flow pass now treats REPEAT as executing at least once, analyses a possible subsequent iteration, and avoids the second-iteration path when the UNTIL condition is the literal TRUE. Added tests for a definite filename assignment, safe open/close on repeated iterations, and a possible double-open when a file is left open.

Current direct suites: lexer **77/77**, parser **105/105**, semantic analyser **122/122**. REPEAT analysis is still a bounded static approximation; it is not runtime execution or a general loop fixed-point proof.


## 14. Branch-sensitive BYREF filename identity — 4 December 2026

Routine STRING parameter aliases now live in the branch-merged abstract file state rather than a mutable call-context object. This prevents a BYREF filename reassignment in one IF/CASE branch from leaking into another branch during analysis. Caller write-back also remains branch-sensitive through nested BYREF calls. Added tests where one branch changes the filename and the other does not (identity must become uncertain), and where both branches change it to the same literal (identity remains definite).

Current direct suites: lexer **77/77**, parser **105/105**, semantic analyser **122/122**. The alias state remains static and only tracks identities proven by literal/identifier assignments.


## 15. Latest parser-suite count — 4 December 2026

The parser regression suite has since expanded to **105/105**, including leading/doubled procedure argument commas, a leading function argument comma, and rejection of bare RETURN. Semantic suite remains **120/120**; lexer remains **77/77**.


## 16. Latest syntax suite count refresh — 4 December 2026

The parser suite now has **111/111** passing tests. The latest six additions cover clause separators, file statement operands/destinations and optional NEXT identifiers. Lexer remains **77/77** and semantic analyser **120/120**.


## 17. CASE range semantic validation — 4 December 2026

Added tests for CASE range endpoint type agreement with the selector and for lower-to-upper ordering. Both are checked by SEM008. Current suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122**.


## 18. CASE branch line-separator regression — 4 December 2026

Fixed CASE branch parsing to accept its first statement on the line following the colon, including blank/comment-only lines, for both ordinary branches and OTHERWISE. Added four parser tests. Current suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122**.


## Expression and routine semantic regression update — 4 December 2026

Added seven direct semantic tests: IF, WHILE and UNTIL conditions must be BOOLEAN; mixed INTEGER/REAL relational operands are accepted; function RETURN values must match declared return types; function arguments must match parameter types; and BYREF procedure arguments must be assignable variables. These tests exercise existing checks; no implementation defect was exposed, so no analyser code change was necessary.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **129/129** (**333/333** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source, not CI.


## Latest semantic verification — 4 December 2026

The current direct suites are lexer **81/81**, parser **123/123**, semantic analyser **129/129** (**333/333** total). Seven new semantic regressions verify BOOLEAN IF/WHILE/UNTIL conditions, mixed INTEGER/REAL relational comparisons, function return-type matching, function argument-type matching, and BYREF actual-argument assignability. The new cases passed against the existing analyser; no code change was needed. Tests were executed in an isolated JavaScript runtime from fetched committed source, not CI.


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


## Insert metadata validation — 4 December 2026

A follow-up contract audit found that malformed Insert registries or signatures could previously be silently skipped, and unsupported scalar names could enter the function registry as if valid. The analyser now emits **SEM015** for an invalid registry container, malformed function names, missing required fields, unsupported return types, unsupported parameter types, and empty type unions. **SEM014 remains reserved for file-identifier and file-lifecycle diagnostics.** Invalid entries are not installed. The existing **SEM013** conflict diagnostic remains responsible for attempts to override guide/core functions.

Six regression tests cover malformed registry containers, invalid return types, unsupported parameter types, empty unions, missing fields, and malformed names. Latest direct-source results: lexer **81/81**, parser **123/123**, semantic analyser **167/167** (**371/371** total, zero failures). Isolated JavaScript execution from fetched committed source; not CI.


## Diagnostic-code namespace audit — 4 December 2026

A collision was found during the metadata validation follow-up: SEM014 was already used for file-identifier and file-lifecycle diagnostics. Insert metadata validation has therefore been assigned **SEM015**. SEM014 remains unchanged for file-related checks. The six malformed-Insert regression tests now assert SEM015, while existing file-lifecycle tests continue to assert SEM014. Latest direct-source suites remain **371/371** (lexer 81, parser 123, semantic 167), with zero failures. This is isolated direct-source execution, not CI.


## SEM09 / SEM12 evidence correction — 4 December 2026

The previous SEM09 backlog note asked for an explicit parser regression. The existing parser suite already contains the named test `array slice assignment is rejected`; the coverage row now points to that evidence rather than carrying a stale TODO.

Added four SEM12 static-analysis cases:
- REAL FOR control variable rejected;
- REAL end bound rejected;
- REAL STEP rejected;
- negative INTEGER STEP accepted by static type analysis.

The existing suite already checks a non-INTEGER start bound, zero STEP rejection under the workshop's documented safety rule, and NEXT identifier consistency. These tests exercise the current analyser's explicit SEM009 branches. They do not test actual loop iteration or prove inclusive runtime endpoints.

Current semantic test definitions: 171. The four new SEM12 cases are part of the 11 added-but-not-yet-executed cases recorded in Section 1. Do not mark them passed until an actual direct execution is available.


## SEM01 / SEM03 operator-result verification — 4 December 2026

Added three semantic regressions:
- INTEGER / INTEGER has a REAL result, demonstrated by rejecting assignment to an INTEGER target while the existing REAL-target case remains accepted.
- DIV and MOD with INTEGER operands produce INTEGER results.
- MOD rejects a REAL operand, complementing the existing DIV REAL-operand rejection.

These tests directly exercise the analyser's expression-type rules; they do not evaluate numeric values or test divide-by-zero at runtime. Semantic test definitions now total 174. The seven semantic additions in this continuation (four SEM12 and three SEM01/SEM03 cases) have not yet been executed; the 167/167 result remains the last recorded execution baseline.


## File-lifecycle matrix wording reconciliation — 4 December 2026

Updated SEM25, SEM26 and SEM28 to reflect the already-implemented routine/interprocedural abstract file-state propagation. The implementation and FILECALL01–FILECALL29 tests cover caller/callee state propagation, WRITE/APPEND/READ mode checks, EOF state, branch merges and filename alias identity. The coverage rows had retained older top-level-only wording.

This is still static analysis. The following remain unimplemented and must not be implied by these rows: WRITE truncating actual contents, APPEND preserving actual lines, READFILE consuming lines, EOF cursor advancement/empty-file behaviour, and physical or virtual file persistence.


## Expanded-suite execution result — 4 December 2026

The new branch-scoped GitHub Actions workflow executed the current committed source at `c25e28c643cd180deab3e892fe9a1694a18ce433` on Node.js 20.20.2:

- Lexer: **83/83 passed**
- Parser: **128/128 passed**
- Semantic analyser: **174/174 passed**
- Total: **385/385 passed, zero failures**

Workflow run ID: `47348907907`; job conclusion: `success`. The log records the exact suite totals. The initial run at workflow commit `5a88f7689f89a536fc71fc2b10f2e855e619531a` failed because one parser regression inspected the declaration rather than the following assignment and the runner assumed the semantic suite returned an array for its `failed` property. The test now inspects `ast.body[1]`; the runner now derives failed cases consistently from each suite's `results` array. The corrected run passed all 385 tests.

This is a genuine direct source regression run in GitHub Actions. It is not browser acceptance, interpreter runtime testing, end-to-end file I/O, or proof that all Cambridge exam semantics are implemented.


## SEM30 core built-in signature edge cases — 4 December 2026

Added seven static-signature regressions:
- RIGHT rejects a missing argument;
- LENGTH rejects an extra argument;
- MID rejects a REAL position argument;
- LCASE/UCASE reject a missing argument;
- INT rejects a STRING argument;
- RAND rejects a missing argument;
- EOF rejects an extra argument even when the file is open for READ.

Together with existing positive and negative tests, the current core guide registry has direct type/arity evidence for RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF. This confirms static call signatures only; runtime string/numeric results, random range, file cursor and EOF behaviour remain outside the analyser.

Latest direct CI run: **392/392 passed** (lexer 83/83, parser 128/128, semantic analyser 181/181), workflow run `47349243255`, source commit `7a048368380c80583d50e9b56020333be4e308a8`. No unexecuted test definitions remain in the current three suites.


## SEM21 / SEM38 parameter-mode switching — 4 December 2026

Added two regressions for the mode-marker state machine:
- A BYVAL marker switches subsequent parameters back to value mode after a BYREF group; literal actual arguments for those parameters are accepted.
- A BYREF marker switches subsequent parameters to reference mode after a BYVAL parameter; a literal actual argument for the trailing BYREF parameter is rejected.

The parser already verifies marker inheritance in the parameter AST; the new semantic tests verify that call-site assignability follows the inherited modes. Runtime copy/alias behaviour is still unimplemented.

Latest direct CI run: **394/394 passed** (lexer 83/83, parser 128/128, semantic 183/183), workflow run `47349386421`, source commit `03a373e58d019aabb3707608805e39f1826495e9`. No current test definitions remain unexecuted.


## SEM43 forward routine resolution — 4 December 2026

Added two regressions proving that a procedure can call a later-declared procedure and a function can call a later-declared function. This validates the analyser's two-phase routine-signature collection before routine-body analysis. It does not test recursive execution, call-stack behaviour, runtime parameter passing or function evaluation.

Latest direct CI run: **396/396 passed** (lexer 83/83, parser 128/128, semantic 185/185), workflow run `47349632259`, tested source commit `03dd5e9f9ceec06fbeee9053723d5be804048fdc`. All current test definitions have executed successfully.


## SEM33 constant expressions in array bounds — 4 December 2026

Added a semantic regression using literal constants for both array bounds and an arithmetic expression in the upper bound:
`CONSTANT FirstIndex = 1`, `CONSTANT LastIndex = 4`, `ARRAY[FirstIndex:LastIndex + 1] OF INTEGER`.

This validates static constant lookup and integer arithmetic evaluation for ARRAY-bound metadata. It does not extend the constant declaration rule: constants themselves remain literal-only, as required by the guide.

Latest direct CI run: **397/397 passed** (lexer 83/83, parser 128/128, semantic 186/186), workflow run `47349925175`, tested source commit `2879150d12feaee659ea3afbd317181e531b63f0`. All current test definitions have executed successfully.


## SEM39 routine-local constant scope — 4 December 2026

Added three tests:
- A routine-local CONSTANT is visible in its own ARRAY bounds.
- A routine-local CONSTANT does not leak into another routine.
- A global CONSTANT is visible inside a routine.

These cases reflect the guide's statement that constants are normally declared at the start of a piece of pseudocode unless restricting their scope. Same-name shadowing and nested-block scope remain unresolved because the guide does not define those conventions. No guessed rule is enforced.

Latest direct CI run: **400/400 passed** (lexer 83/83, parser 128/128, semantic 189/189), run `47350435770`, tested commit `2410109edd9115906ed36b0a7e4dfb32abbf4121`.


## SEM34 array/record assignment matrix — 4 December 2026

Added two compatibility regressions:
- 2D arrays with equal dimension sizes and element types are assignment-compatible even when their lower bounds differ.
- Arrays of the same declared record type are assignment-compatible when their lengths match.

Together with existing tests for 1D arrays with different lower bounds but equal size, different sizes, different element types, same/different record types, and arrays of different record types, this directly covers the guide's whole-array assignment rule (same size and data type). Runtime copy semantics remain unimplemented.

Latest direct CI run: **402/402 passed** (lexer 83/83, parser 128/128, semantic 191/191), run `47350799688`, tested source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`.


## SEM32 DATE-format evidence reconciliation — 4 December 2026

The earlier “more exam-specific format fixtures” note was stale. Existing lexer/parser suites already cover the default dd/mm/yyyy format, task-configurable mm/dd/yyyy and yyyy-mm-dd formats, dotted dates, uppercase format tokens, valid leap years (including century rules), invalid calendar dates, year zero, punctuation boundaries, identifier-prefix rejection and parser option pass-through. Add further formats only when an actual paper/Insert specifies them.


## SEM08 / SEM11 existing evidence reconciliation — 4 December 2026

The previous pending notes were stale. Existing semantic tests already reject whole-array assignments with different sizes, element types and record types. Record tests already cover multiple nested field levels, unknown fields, duplicate fields, arrays of records and compatible/incompatible declared record types. Runtime assignment/copy behaviour and untested dynamic-bound combinations remain separate.


## SEM50 Insert-supplied DATE function signature evidence — 4 December 2026

Added three tests for the registered `MONTH(DATE) RETURNS INTEGER` Insert signature:
- correct DATE input remains accepted (existing positive case);
- INTEGER input is rejected;
- incorrect argument count is rejected;
- the registered INTEGER return type is enforced when assigning to a REAL target.

The dynamic Insert registry is still supplied through analyser options; loading metadata directly from an active exam Insert remains a separate integration task. Add further historical function fixtures only when grounded in an actual paper/Insert.

Latest direct CI run: **405/405 passed** (lexer 83/83, parser 128/128, semantic 194/194), workflow run `47351363821`, tested source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`. All six implementation/test blobs match the current branch head and all 405 test names are unique.


## SEM49 / SEM51 / SEM52 Insert-registry evidence reconciliation — 4 December 2026

The prior matrix understated existing tests. The suite already covers valid Insert function registration, malformed registry containers and names, missing required fields, invalid return types, unsupported/empty parameter type unions, core-function replacement protection, custom LEFT registration, accepted/rejected union arguments and active Insert return-type checking. The remaining gap is integration: loading the real active paper's Insert metadata automatically and validating the full signature catalogue for each paper.


## SEM48 return-path edge verification — 4 December 2026

Added four focused semantic regressions:
- An unconditional RETURN inside REPEAT satisfies function return completeness because REPEAT executes its body at least once.
- A REPEAT whose conditional branch can fall through does not satisfy completeness.
- RETURN inside WHILE does not satisfy completeness because the loop may execute zero times.
- RETURN inside FOR does not satisfy completeness because the loop may execute zero times.

The first CI attempt exposed a malformed FOR fixture (`<-` instead of the Cambridge assignment arrow); the fixture was corrected to `←` and rerun. This was a test-fixture correction, not an analyser-code change.

Latest successful CI run: **409/409 passed** (lexer 83/83, parser 128/128, semantic 198/198), workflow run `47355445294`, tested commit `5709a07eb2a14e25d5e3c85a204751941359b634`. All 409 test names are unique, and all six lexer/parser/semantic implementation and test blobs match the tested commit and current workshop branch head.


## Official guide and active Insert boundary — 4 December 2026

The core function registry in `pseudocode-semantic-analyser.js` matches the 2027–2029 Cambridge pseudocode guide:

| Function | Signature | Source |
|---|---|---|
| `RIGHT` | `RIGHT(STRING, INTEGER) RETURNS STRING` | Guide §5.5 |
| `LENGTH` | `LENGTH(STRING) RETURNS INTEGER` | Guide §5.5 |
| `MID` | `MID(STRING, INTEGER, INTEGER) RETURNS STRING` | Guide §5.5 |
| `LCASE`, `UCASE` | `(CHAR) RETURNS CHAR` | Guide §5.5 |
| `INT` | `INT(REAL) RETURNS INTEGER` | Guide §5.6 |
| `RAND` | `RAND(INTEGER) RETURNS REAL` | Guide §5.6 |
| `EOF` | `EOF(fileIdentifier) RETURNS BOOLEAN` | Guide §9.1 |

The guide states that string manipulation functions are provided in examinations and lists the signatures above (guide PDF pp. 16–17); `EOF` is used in the file-handling section (p. 25). The 2027–2029 syllabus §11.1 says built-in functions and library routines are used, functions not in the pseudocode guide are provided, and string manipulation functions are always given (syllabus PDF p. 29).

Therefore:
- These guide signatures are always installed as core signatures.
- Additional functions are accepted only through the active examination's `insertFunctions` metadata.
- Historical or illustrative names such as `LEFT`, `MONTH`, `IS_NUM` and `MAKE_LABEL` are not global built-ins. Tests register them explicitly to verify metadata handling; they do not claim that those signatures appear in a current Insert.
- No authenticated active-examination Insert file is checked into this repository. Automatic extraction/loading of a current Insert catalogue remains outstanding; do not invent signatures to fill that gap.

Official references:
- [Cambridge 9618 pseudocode guide 2027–2029](https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf)
- [Cambridge 9618 syllabus 2027–2029](https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf)

## Surplus-argument semantic traversal — 4 December 2026

A source-level audit found that `checkArguments` reported an arity mismatch but only inferred the arguments that had matching parameter positions. Extra arguments could therefore contain an undeclared identifier or invalid nested call without receiving its own semantic diagnostic.

The analyser now reports the arity mismatch and still calls `inferExpression` for each surplus argument. Added function-call and procedure-call regressions require both the arity diagnostic and the undeclared-identifier diagnostic. The semantic suite is now **200/200**; latest CI run `47375550879` passed the complete 411-test lexer/parser/semantic suite and the other configured regression steps.

This improves static checking of malformed calls. It does not replace the outstanding active-Insert catalogue integration or runtime evaluation.


## Loop-condition and unreachable file-flow corrections — 4 December 2026

- **REPEAT guaranteed return:** the file-lifecycle pass now stops after a REPEAT body whose every path returns. It does not analyse the unreachable UNTIL condition or later statements.
- **Constant-false WHILE:** a literal `WHILE FALSE` skips the body in file-state analysis; unreachable OPENFILE operations no longer contaminate the state merge.
- **Repeated WHILE condition:** after analysing one possible loop body, the file-flow pass re-evaluates the WHILE condition in the post-body state. This catches file side effects from functions called by the condition on later iterations.
- Added regressions FILECALL30–FILECALL32 for all three cases.
- Latest semantic suite: **203/203**. Latest complete CI: workflow `47380430904`, success; lexer 83/83, parser 128/128, semantic 203/203 (414/414 total), 19 backup tests, 12 sync tests, 290 Paper 1 source-audit checks.
- These remain static, conservative file-state checks. They do not execute programs or perform actual file I/O.
