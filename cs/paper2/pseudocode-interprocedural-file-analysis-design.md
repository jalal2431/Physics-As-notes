# Interprocedural file-lifecycle analysis design

**Status:** Implemented on 4 December 2026; FILECALL01–FILECALL20 pass in the direct semantic suite.  
**Scope:** Cambridge 9618 Paper 2 text-file statements and the active workshop semantic analyser.  
**Branch:** `cs/pseudocode-workshop`  
**Evidence source:** Direct probes against the committed parser and semantic analyser on 4 December 2026.

## 1. Why this work is needed

Before the 4 December 2026 implementation, the analyser handled branch-aware file-state analysis only for the program's top-level statement sequence and did not propagate file state through procedure or function calls. That interprocedural gap is now closed for the statically resolvable filename cases covered by FILECALL01–FILECALL29. The table below records the original failures and the post-fix expectations; computed/unknown aliases and runtime file contents remain outside scope.

Four reproductions expose the gap:

| Original scenario | Pre-fix behaviour | Required and now-tested behaviour |
|---|---|---|
| A procedure opens a file; caller then reads and closes it | Caller reports READFILE/CLOSEFILE errors because the callee's OPENFILE is invisible | Accept if the routine definitely opens the same file FOR READ |
| A procedure opens a file and returns without closing it | No diagnostic at program exit | Diagnose a file left open after the call |
| Caller opens a file; procedure closes it | Caller reports the file still open at exit | Accept if the callee definitely closes the same file |
| A function evaluates EOF for a file opened by its caller | No file-state validation is performed inside the function body | Require the file to be definitely open FOR READ at that call site |

These are static-analysis defects, not parser failures. The latest direct suites pass: lexer 81/81, parser 123/123 and semantic analyser 167/167. FILECALL01–FILECALL29 cover static interprocedural file effects; the interpreter and virtual-file runtime remain unimplemented.

## 2. Required semantic model

File lifecycle is a property of the underlying filename, not of the lexical variable name used at each statement. The analysis must preserve the existing conservative state set:

- `CLOSED`
- `READ`
- `WRITE`
- `APPEND`
- `UNKNOWN` (different or unprovable control-flow states)

A routine call must be analysed against the caller's current file-state map. The callee must not start with an unrelated empty map and must not discard its changes when it returns.

### 2.1 File-identifier binding

Create a call-frame environment that maps a routine's STRING filename parameters to the caller's canonical file key:

- A filename STRING literal maps to its literal key.
- A STRING variable maps to the caller's variable key.
- A STRING constant with a known literal value maps to the corresponding literal key.
- A local STRING variable declared inside a routine receives a frame-qualified key so same-named locals in different routines/calls cannot collide.
- Global variables retain their global key.
- A parameter without a provable actual binding maps to an unknown identity; do not silently treat it as a distinct definitely-closed file.

Preserve the existing documented limitation that arbitrary STRING values and aliases cannot be equated unless the analyser has evidence. Do not pretend that two unrelated variable names contain the same path.

### 2.2 Parameter mutation

A filename parameter may be reassigned inside a routine. The implementation must distinguish BYVAL from BYREF:

- Reassigning a BYVAL formal changes the callee's local filename value, not the caller's variable.
- Reassigning a BYREF formal can change the caller's filename variable. If that variable identifies an open file, report the unsafe reassignment.
- If the value after reassignment cannot be resolved, widen the relevant identity to UNKNOWN rather than reusing a stale filename key.

### 2.3 Calls and control flow

- Resolve CALL statements to their declared procedure symbols and apply their file effects at that exact call site.
- Apply function effects when a user-defined function is encountered inside an expression, including nested expressions and RETURN expressions.
- Preserve sequential statement order: a routine's OPENFILE must affect later caller statements; a routine's CLOSEFILE must affect later caller statements.
- Analyse IF/CASE branches separately and merge states using the existing conservative rules.
- Preserve conservative loop handling. Do not assume a loop executes at least once except where the construct's semantics guarantee it; REPEAT executes at least once, but its repeated iterations still need safe handling.
- Analyse nested routine calls recursively.
- Detect recursive call cycles. Never recurse indefinitely. Widen affected file identities to UNKNOWN and emit a source-located warning that the call cycle prevents a definite file-state proof.
- Avoid double-reporting the same primary error when the ordinary semantic pass and file-lifecycle pass both inspect a statement.

## 3. Implemented analysis structure

1. Build a case-insensitive routine lookup from the already collected routine symbols.
2. Extend `fileKey` / `analyzeFileExpression` / `analyzeFileBlock` to accept an explicit call-frame context (routine symbol, parameter-to-file-key bindings, local frame identity and active call stack).
3. Add a single `analyzeRoutineFileEffects` entry point that receives the caller's current state and the call-site arguments, creates the frame, and analyses the routine body in order.
4. Route `ProcedureCall` through that entry point after ordinary signature/type validation.
5. Detect user-defined `FunctionCall` nodes while traversing expressions and apply their effects before continuing through the containing expression.
6. Use a call-stack guard and conservative UNKNOWN widening for recursion.
7. Keep the current top-level branch merge implementation as the common flow-analysis primitive.
8. Expose separate coverage flags for top-level and routine/interprocedural lifecycle; only set the latter true after the new regression suite passes.

Do not replace the existing semantic type checker or rewrite the parser as part of this change. Do not add runtime file I/O or an interpreter in this stage.

## 4. Original acceptance tests — automated and passing

The following original cases are automated and pass. FILECALL19–FILECALL29 extend return-flow and filename-alias coverage.

| ID | Source scenario | Expected outcome |
|---|---|---|
| FILECALL01 | Procedure opens literal filename FOR READ; caller READFILEs and CLOSEFILEs it | No file-lifecycle error |
| FILECALL02 | Procedure opens literal filename and returns without CLOSEFILE | Error at program exit |
| FILECALL03 | Caller opens literal filename; procedure closes it | No open-at-exit error |
| FILECALL04 | Caller opens FOR READ; procedure READFILEs into a STRING parameter | Accepted |
| FILECALL05 | Caller opens FOR WRITE; procedure WRITEFILEs STRING data and closes | Accepted |
| FILECALL06 | Procedure opens file only in one IF branch | Later READFILE cannot be proven safe |
| FILECALL07 | Both IF branches leave same file in same mode | Later operation accepted |
| FILECALL08 | Procedure A calls procedure B, which opens the file | State propagates through nested call |
| FILECALL09 | Procedure called twice opens same file without closing | Second OPENFILE rejected |
| FILECALL10 | Caller opens file; function calls EOF on the same bound filename | Accepted |
| FILECALL11 | Function calls EOF when caller has not opened the file | Error |
| FILECALL12 | Filename parameter is BYREF and is reassigned while its file is open | Unsafe mutation diagnosed |
| FILECALL13 | Filename parameter is BYVAL and is reassigned locally | Caller binding remains unchanged |
| FILECALL14 | Two different routines use same local filename-variable name | No cross-routine key collision |
| FILECALL15 | Recursive procedure call can affect file state | Terminates analysis; state widened to UNKNOWN with warning |
| FILECALL16 | Procedure opens and closes file internally | Caller sees file as CLOSED |
| FILECALL17 | Procedure opens file, caller reads it, second procedure closes it | State flows across multiple calls |
| FILECALL18 | Procedure uses EOF inside an IF expression after opening the file | EOF check uses the current branch state |

## 5. Static interprocedural file-lifecycle exit criteria — met

The static routine/interprocedural file-lifecycle pass is considered implemented because:

- FILECALL01–FILECALL29 are automated and pass;
- the latest direct suites pass (81 lexer, 123 parser, 167 semantic tests);
- the four-chapter syntax integration was rerun (214 fences; 170 complete programs, 13 expressions, 3 expression lists, 28 exclusions);
- chapter integration is rerun;
- recursive and uncertain control-flow behaviour is documented;
- coverage metadata reports routine lifecycle as true only after the above checks;
- the known filename-value alias limitation remains explicit.

Passing these static checks does not implement or verify actual file contents, WRITE truncation, APPEND persistence, EOF cursor behaviour, or runtime I/O. Those belong to a later virtual-file-system/runtime stage.


## 6. Implementation result — 4 December 2026

The design is implemented in `pseudocode-semantic-analyser.js`. The analyser creates a routine call frame, binds STRING filename parameters to caller file identities, qualifies local STRING variables, and runs procedure/function file statements against the caller's current state. It also handles user-defined function calls inside expressions, BYVAL/BYREF filename reassignment, nested calls, recursive-call widening and statically known filename aliases. FILECALL01–FILECALL29 pass. Current direct suites: lexer 81/81, parser 123/123, semantic analyser 167/167. This remains static analysis only; no virtual file system or runtime I/O is implemented.

All FILECALL01–FILECALL18 regression cases pass. The full direct suites currently pass: lexer 77/77, parser 81/81 and semantic analyser 95/95. This does not implement a virtual file system or runtime I/O; those remain later work.


Additional return-flow cases FILECALL19–FILECALL20 verify that file operations after an IF/CASE which returns on every path are unreachable and do not create false file-leak diagnostics. The analyser stops processing a block after a direct RETURN or a construct that returns on all paths. One-branch early returns continue to merge conservatively.


## 7. Filename-value alias extension — 4 December 2026

The static identity model has been extended beyond independent literal/variable keys. It now stores known literal filename values for STRING variables, propagates aliases through STRING-to-STRING assignments, and merges known values only when all control-flow branches agree. It does not invent a path when branches disagree or a value is computed/unknown.

BYVAL parameter reassignment records a callee-local value without changing the caller. BYREF parameter reassignment writes the new identity back to the caller's variable, including nested BYREF calls. FILECALL21–FILECALL29 cover these cases plus branch alias agreement/disagreement. Latest direct suites: lexer 77/77, parser 105/105, semantic analyser 120/120.

The remaining limitation is dynamic/computed filename values and any path equivalence that cannot be proven from literal or identifier assignment. No real file contents or runtime I/O are modelled.


## 8. Parser negative cases and semantic filename boundaries — 4 December 2026

The direct parser suite now includes malformed top-level, array, record, IF and loop-terminator cases; the direct semantic suite includes reversed array bounds, wrong procedure/function arity and computed filename values that cannot be statically resolved. Current direct suites: lexer **77/77**, parser **88/88**, semantic analyser **110/110**. The production matrix remains a backlog, not an exhaustive conformance certificate.


## 9. Malformed syntax regression extension — 4 December 2026

The parser now has targeted negative cases for missing OPENFILE mode/filename, READFILE destination, WRITEFILE data, CASE terminator, function RETURNS, procedure parameter colon, INPUT/OUTPUT operands and ARRAY element type. Current direct suites: lexer **77/77**, parser **98/98**, semantic analyser **110/110**. PR01–PR68 remains a non-exhaustive conformance backlog.


## 10. CASE filename merges and mandatory REPEAT iteration — 4 December 2026

Filename-value alias merges are now directly tested for CASE branches that agree and disagree. REPEAT file-flow analysis now models its mandatory first body execution and a possible second iteration; the second iteration is omitted when the UNTIL condition is the literal TRUE. Tests cover stable assignment, open/close across repeats, and possible double-open when the file remains open.

Current direct suites: lexer **77/77**, parser **105/105**, semantic analyser **122/122**. This remains bounded static analysis, not a general loop fixed-point proof or runtime execution.


## 11. Branch-sensitive alias state correction — 4 December 2026

A second-order issue was found during adversarial BYREF testing: mutating a routine's alias map directly could let a change from one IF/CASE branch affect analysis of another branch. The implementation now stores parameter alias bindings in the cloned/merged abstract file state. Nested BYREF write-back updates the caller's alias state in that same branch-specific state. Added direct regression cases for divergent and identical branch outcomes. Semantic suite: **120/120**.


## 12. Parser negative-case count refresh — 4 December 2026

The parser suite now has **105/105** passing cases, including leading/doubled procedure-call argument commas, a leading function-call argument comma and bare RETURN rejection. Semantic analyser remains **120/120**; lexer remains **77/77**.


## 13. CASE range semantic validation — 4 December 2026

Added two semantic tests for CASE range endpoint type compatibility and lower endpoint not exceeding upper endpoint. Both exercise SEM008. Semantic suite: **122/122**; parser **111/111**; lexer **77/77**. This covers static type/order checks, not runtime branch matching.


## Current direct-suite reference — 4 December 2026

The latest recorded direct-source suites are lexer **81/81**, parser **123/123** and semantic analyser **167/167** (371/371 total), as recorded in `pseudocode-paper2-conformance-audit.md`. The earlier per-section counts above are chronological checkpoints and are superseded by these latest totals. The FILECALL01–FILECALL29 cases cover the static routine/interprocedural file-lifecycle and filename-alias behaviours described here. This remains static analysis only: no file contents, actual READ/WRITE/APPEND operation, EOF cursor, interpreter or runtime is implemented. These are direct isolated test records, not GitHub Actions/CI.
