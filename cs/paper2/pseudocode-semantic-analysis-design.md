# Paper 2 pseudocode semantic-analysis design

**Status:** Static semantic analyser prototype implemented and directly tested (167/167 latest recorded semantic cases). Top-level and routine/interprocedural file-lifecycle analysis are implemented statically. Interpreter/runtime, virtual files and real I/O remain unimplemented.  
**Scope:** Cambridge 9618 Paper 2, syllabus Sections 9–12 only.  
**Inputs:** Syntax AST from pseudocode-parser.js plus optional active-examination Insert metadata.  
**Outputs:** Structured diagnostics and inferred symbol/type information. No code execution.

## 1. Responsibilities and non-responsibilities

The semantic analyser runs after lexing and parsing. It answers questions that grammar alone cannot answer:

- Is an identifier declared and visible in this scope?
- Is a named type defined?
- Does an array index have INTEGER type and the correct number of dimensions?
- Does an assignment use compatible types and compatible whole-array/record shapes?
- Is a Boolean expression used where a condition is required?
- Are FOR control variables, bounds and STEP values INTEGER?
- Do procedure/function calls resolve to the correct routine and parameter interface?
- Are function return values compatible with RETURNS?
- Are built-in calls valid under the guide and the active Insert?
- Are text-file identifiers and operations compatible with their declared types and open modes?

It does **not** execute student code, perform file I/O, generate output, simulate INPUT, or provide a debugger. Those belong to a later bounded runtime and require separate runtime tests.

Never execute student source using eval, Function, or JavaScript compilation.

## 2. Public API contract

Proposed API:

~~~javascript
PseudocodeSemanticAnalyzer.analyze(ast, options)
~~~

Options:
- insertFunctions: optional list of function signatures supplied by the active question's Insert. Each entry has name, parameters and returnType; each parameter uses type or types for a union, e.g. { name: "IS_NUM", parameters: [{ types: ["CHAR", "STRING"] }], returnType: "BOOLEAN" };
- numericModel: fixed workshop implementation model, not a Cambridge syntax option;
- sourceName: optional label for diagnostics.

Return:
- diagnostics: ordered array of { code, severity, message, span, line, column };
- symbols: read-only summary of declared names and types for editor/debugger use;
- expressionTypes: optional map from source spans/node identity to inferred type.

The analyser must not mutate the parser AST. Diagnostics should be stable, source-located and deterministic.

## 3. Type model

Core scalar types:
- INTEGER
- REAL
- CHAR
- STRING
- BOOLEAN
- DATE

Composite types:
- ARRAY: dimension count, lower/upper bounds where known, element type;
- RECORD: declared record name and ordered field map.

FILE is intentionally unresolved. The syllabus lists FILE in §10.1, but the pseudocode guide's text-file syntax uses a filename STRING literal or STRING variable and gives no FILE-typed declaration form. Do not invent a FILE declaration. File statements can be checked using the documented file-identifier forms while this ambiguity remains flagged.

Named types resolve to declared record types. A user-defined type name must not be silently treated as a scalar type.

## 4. Symbol tables and scopes

Use case-insensitive identifier lookup while preserving original spelling for diagnostics and display. The guide says identifiers are case-insensitive and should be mixed case for presentation.

Program scope:
- constants;
- global variables;
- record type declarations;
- procedure/function signatures.

Routine scope:
- parameters;
- local declarations;
- routine-local constants where present.

Parameters and local declarations must not leak between routine analyses or calls. Duplicate declarations within the same scope are errors. The exact shadowing policy for a local name matching a global name remains a workshop convention to settle before implementation; do not accidentally rely on JavaScript object-property behaviour.

Routine signatures must be collected before checking call sites so forward calls can be resolved consistently. Whether forward routine definitions are accepted should follow the final language specification and be explicitly tested.

## 5. Constant and bound handling

CONSTANT declarations are literal-only, as required by the guide. Store both the declared type and literal value.

Array bounds:
- each bound expression must evaluate to INTEGER;
- the number of dimensions must be one or two;
- nested ARRAY element types are rejected;
- fixed bounds and element types determine array shape where statically known;
- if a bound depends on a value that cannot be resolved statically, retain an unknown shape and defer size compatibility to runtime rather than guessing.

A lower bound greater than its upper bound is invalid. The policy for zero-length arrays must be checked against the guide/examples before finalising.

## 6. Expression type rules

| Expression | Required operand types | Result |
|---|---|---|
| INTEGER/REAL literals | — | Literal's own type |
| CHAR/STRING/BOOLEAN/DATE literals | — | Literal's own type |
| Unary minus | INTEGER or REAL | Same numeric type |
| NOT | BOOLEAN | BOOLEAN |
| AND / OR | BOOLEAN and BOOLEAN | BOOLEAN |
| +, -, * | Numeric operands | INTEGER when both INTEGER; otherwise REAL |
| / | Numeric operands | REAL, including INTEGER / INTEGER |
| DIV / MOD | INTEGER and INTEGER | INTEGER |
| Relational operators | Compatible comparable scalar types | BOOLEAN |
| & | STRING and STRING | STRING |
| Function call | Matching registered signature | Function's declared return type |

Cross-type numeric comparison and mixed INTEGER/REAL arithmetic are workshop semantic decisions that must be documented and tested. No implicit conversion should occur silently.

## 7. Assignment and target rules

- The target must be assignable: variable, array element or record field.
- Constants and function-call results are not assignable.
- Scalar assignment requires the same data type unless the active Insert supplies an explicit conversion function and the algorithm calls it.
- Record assignment requires compatible declared record types.
- Whole-array assignment requires matching dimension count, compatible bounds/size and element type.
- Array slices are not assignment targets.
- Array indexes must be INTEGER and the number of indexes must match the declared dimension count.
- Field access requires a RECORD value and a field declared in that record.

The semantic analyser should distinguish an unknown identifier, a known non-assignable expression, an unknown field and an index/type mismatch.

## 8. Statement rules

- IF, WHILE and UNTIL conditions must be BOOLEAN.
- CASE selector and case labels must have compatible types; range endpoints must be compatible and ordered.
- CASE executes the first matching branch at runtime; static analysis checks label compatibility and final/unique OTHERWISE.
- FOR control variable, start, end and STEP must be INTEGER. STEP zero is rejected as a workshop safety rule. The repeated identifier after NEXT is optional; if supplied and different, emit a consistency diagnostic rather than a parser error.
- INPUT targets must be assignable. The runtime later validates entered text against the target type.
- OUTPUT accepts expressions; display formatting/separator behaviour is a runtime convention.
- RETURN must occur in a function and its expression must match the declared return type. Every function control-flow path must return a value; procedures do not use function return values.
- A function cannot have BYREF parameters. BYVAL is the default; BYVAL/BYREF markers continue to following parameters until changed.
- A procedure call is valid only as a CALL statement; a function call is used as an expression. The guide's no-parentheses zero-argument CALL example is accepted by the parser.

## 9. Function registry: guide plus active Insert

Core guide functions are always registered with their guide signatures:
- RIGHT(STRING, INTEGER) -> STRING
- LENGTH(STRING) -> INTEGER
- MID(STRING, INTEGER, INTEGER) -> STRING
- LCASE(CHAR) -> CHAR
- UCASE(CHAR) -> CHAR
- INT(REAL) -> INTEGER
- RAND(INTEGER) -> REAL
- EOF(fileIdentifier) -> BOOLEAN

The active Insert may supply additional functions. Historical examples include IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE, TODAY and LEFT. These are not permanent global built-ins. Only load the functions explicitly present in the current Insert metadata. Validate exact arity, argument types, union types and return type. A function present in an old Insert but absent from the active Insert must be reported as unknown.

Function names remain ordinary identifiers in the lexer/parser; they are not reserved keywords.

## 10. File statement checks

The documented file identifier is a filename STRING literal or a STRING variable. A non-STRING variable or unresolved identifier is invalid.

Top-level static flow analysis validates:
- READFILE is used with a file definitely open FOR READ;
- WRITEFILE is used with a file definitely open FOR WRITE or APPEND;
- CLOSEFILE refers to a definitely open file;
- EOF receives a valid file identifier that is definitely open FOR READ;
- double-open, files left open at program exit, and filename-variable reassignment while open are diagnosed;
- IF/CASE branches are merged and loops are merged conservatively.

File lifecycle inside procedures/functions is not analysed interprocedurally. Actual file existence, line contents, EOF cursor behaviour, WRITE truncation, APPEND persistence and real file I/O remain runtime concerns.

## 11. Numeric implementation model

The lexer/runtime implementation currently uses JavaScript numbers, so the workshop INTEGER model is bounded to safe integers and REAL values must remain finite. These are explicit implementation limits, not Cambridge syntax rules.

- INTEGER must remain a safe integer after arithmetic/input.
- REAL must remain finite; overflow and NaN are errors.
- / returns REAL.
- DIV/MOD negative-operand convention is truncate toward zero with remainder following the dividend; the guide does not define this case, so label it as a workshop convention.
- RAND(x) returns REAL in [0,x) for positive x, as the guide specifies. Zero/negative argument policy remains a workshop decision.
- INT returns the integer part. The guide example is positive; negative rounding behaviour remains an explicit convention to settle and test.

## 12. Diagnostic design

Suggested stable diagnostic families:
- SEM001 unknown identifier;
- SEM002 duplicate declaration;
- SEM003 unknown type;
- SEM004 incompatible assignment;
- SEM005 invalid array index/dimension/shape;
- SEM006 unknown record field;
- SEM007 non-BOOLEAN condition;
- SEM008 incompatible CASE label/range;
- SEM009 invalid FOR type/STEP;
- SEM010 procedure/function resolution or arity;
- SEM011 parameter mode/assignability;
- SEM012 function return mismatch or missing return;
- SEM013 invalid built-in/Insert function call;
- SEM014 invalid file identifier/mode/lifecycle;
- SEM015 invalid active-Insert function-registry metadata (malformed registry/signature, missing fields, unsupported scalar types or empty type unions). Numeric range/overflow has no assigned diagnostic code yet and remains a runtime requirement.

Diagnostic codes may be refined, but they must remain deterministic and source-located. Multiple diagnostics should be reported where safe; avoid cascading errors after an unknown type/identifier.

## 13. Implementation phases

1. **Phase A — declarations and types:** record type table, constants, variables, duplicate/unknown identifiers, scalar and named types.
2. **Phase B — expression inference:** literals, identifiers, field access, array access, unary/binary operators and core built-ins.
3. **Phase C — statements:** assignment, conditions, CASE labels, FOR types, INPUT targets and OUTPUT expressions.
4. **Phase D — routines:** signatures, scopes, calls, BYVAL/BYREF, function return types and return-path analysis.
5. **Phase E — files and Insert functions:** active Insert registry, file identifier types/modes and all built-in signatures.
6. **Phase F — differential review:** compare diagnostics against SEM01–SEM53, parser production matrix, official guide examples and chapter examples.

Do not start the interpreter/runtime until these semantic phases have executable tests and the FILE declaration ambiguity is explicitly handled.

## 14. Acceptance test source

The acceptance requirements are in pseudocode-workshop-parser-test-plan.md:
- SEM01–SEM48 cover numeric, arrays, records, loops, CASE, routines, files, core built-ins, DATE, assignment and typed INPUT/OUTPUT.
- SEM49–SEM53 cover active Insert function registry, historical DATE signatures, union parameter types, additional string/character functions and unknown Insert functions.

These are requirements, not all passing tests. The latest recorded static semantic regression suite has 167/167 direct cases passing. The full SEM01–SEM53 matrix is not complete. Static file lifecycle includes routine/interprocedural flow; runtime execution and real file I/O are not implemented.


## 15. Current prototype implementation status — 4 December 2026

Implemented in pseudocode-semantic-analyser.js:
- case-insensitive global and routine symbol lookup;
- duplicate declaration detection;
- scalar, array and record type resolution, including FILE ambiguity diagnostics;
- constant-aware array bounds, array index type/dimension checks and constant out-of-range checks;
- record field access and type compatibility;
- expression type inference for arithmetic, relational, Boolean and string operators;
- strict assignment compatibility, including whole-array shape and record identity;
- IF/WHILE/REPEAT condition types, FOR variable/bound/STEP types, CASE selector/label types;
- procedure/function signature, argument, BYREF l-value and return-type/path checks;
- guide core function signatures and active Insert function registry;
- filename STRING literal/variable checks, READFILE STRING destination and WRITEFILE STRING data.

Historical checkpoint: direct semantic regression suite **77/77**. This was superseded by later routine/interprocedural file-state work and the 167/167 latest recorded semantic suite. Runtime numeric overflow, INPUT parsing, OUTPUT formatting and execution remain unimplemented. The semantic coverage matrix lists each SEM01–SEM53 requirement and its current status.


## 16. Branch-aware top-level file lifecycle prototype — 4 December 2026

Top-level program flow now tracks filename literals and STRING variable identifiers through sequential statements, IF/CASE branch merges, and conservative WHILE/FOR/REPEAT loop merges. It checks OPENFILE double-open, READFILE mode, WRITEFILE mode, EOF READ-mode state, CLOSEFILE state, files left open at program exit, and reassignment of an open filename variable. It deliberately does not claim interprocedural file-state analysis inside procedures/functions; that remains false in the returned coverage flags. The static analyser still performs no real file I/O and cannot prove truncation, append persistence or EOF cursor behaviour.


### File-identifier correlation limitation

Static file-state keys distinguish a filename literal from a STRING variable name. Reusing the same identifier form is tracked. If a variable and a literal happen to contain the same path, or two variables contain the same path, the current analyser does not perform string-value alias analysis and cannot prove they refer to the same file. This limitation must be surfaced rather than silently assuming equivalence.


## Surplus argument validation

When a known function or procedure is called with more arguments than its signature declares, the analyser reports the arity mismatch and must still inspect every surplus expression. Otherwise an undeclared identifier or invalid nested function call inside an extra argument can be hidden by the arity error. The implementation now runs expression inference over surplus arguments after validating all argument/parameter pairs. Regressions cover both function and procedure calls and require both the arity and undeclared-identifier diagnostics.

## Active Insert source boundary

The core function registry is grounded in the Cambridge 2027–2029 pseudocode guide: RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF. The syllabus says functions not in the guide are provided in the examination Insert, and string manipulation functions are always provided. Do not promote historical examples (for example LEFT or MONTH) to global built-ins. Additional signatures are loaded only from explicit active-Insert metadata. No authenticated current Insert source is checked into the repository, so automatic extraction remains outstanding.


## Loop-condition file-state effects — 4 December 2026

The file-lifecycle analysis now accounts for three additional control-flow cases:

1. A REPEAT body that returns on every path terminates the enclosing block; the UNTIL expression and later statements are unreachable.
2. A literal WHILE FALSE condition prevents its body from executing, so the body is not merged into the reachable file state.
3. A WHILE condition is evaluated again in the post-body state. This matters when the condition calls a user-defined function with file side effects; treating it as a one-time expression could miss a second OPENFILE or other repeated effect.

Regressions FILECALL30–FILECALL32 cover these behaviours. The semantic suite passes 203/203, and workflow `47380430904` passed all 414 configured lexer/parser/semantic tests plus the backup, sync and Paper 1 audits. This remains a static approximation; it is not runtime execution or real file I/O.
