# Parser Conformance Test Plan — Expressions, CASE, Literals and Source Boundaries

**Branch:** `cs/pseudocode-workshop`  
**Authority:** Cambridge International AS & A Level Computer Science 9618 Pseudocode Guide, 2027–2029  
**Status:** Test specification only. No parser or AST implementation exists.  
**Related documents:** `pseudocode-workshop-grammar.md`, `pseudocode-workshop-grammar-coverage.md`, `pseudocode-workshop-test-vectors.md`

This document turns the highest-risk grammar gaps into concrete parser-level tests. These are required tests, not executed results. The existing 42/42 result applies only to the lexer.

## 1. Parser test contract

Every successful parse test must assert more than “no error”:

- the expected AST node kinds and nesting;
- operator grouping and associativity;
- exact source spans (start and end line/column);
- declaration/statement boundaries;
- preservation of source order where order is meaningful.

Every rejected input must assert:

- a syntax or semantic category appropriate to the failure;
- a useful primary source location;
- no crash, hang or unbounded cascade of secondary diagnostics.

Parser tests must use the real lexer output. Do not hand-build token arrays for integration cases, except for isolated parser-unit tests where the token stream itself is the subject.

## 2. Expression grammar and AST-shape suite

Use identifiers A, B, C and D as INTEGER or BOOLEAN values as appropriate. The parser's workshop precedence is: primary/postfix, unary minus, multiplicative, additive/concatenation, relational, NOT, AND, OR.

| ID | Source expression | Required AST / result |
|---|---|---|
| EX01 | `A + B * C` | Add(A, Multiply(B,C)) |
| EX02 | `(A + B) * C` | Multiply(Add(A,B),C) |
| EX03 | `A - B - C` | Subtract(Subtract(A,B),C), left associative |
| EX04 | `A / B * C` | Multiply(Divide(A,B),C), left associative |
| EX05 | `-A * B` | Multiply(Negate(A),B) |
| EX06 | `A DIV B MOD C` | Modulo(IntegerDivide(A,B),C), left associative |
| EX07 | `A & B & C` | Concatenate(Concatenate(A,B),C), left associative |
| EX08 | `A < B AND C < D` | And(LessThan(A,B),LessThan(C,D)) |
| EX09 | `NOT A = B` | Not(Equal(A,B)) under the documented workshop convention |
| EX10 | `A AND B OR C` | Or(And(A,B),C) |
| EX11 | `A OR B AND C` | Or(A,And(B,C)) |
| EX12 | `NOT (A OR B) AND C` | And(Not(Or(A,B)),C) |
| EX13 | `MID(Text, 2, 3) = "abc"` | FunctionCall is the left operand of Equal |
| EX14 | `Students[Index].Score + 1` | Add(FieldAccess(ArrayAccess(Students,Index),Score),1) |
| EX15 | `A < B < C` | Reject unparenthesised chained relational operators |
| EX16 | `A +` | Reject missing right operand at end of expression |
| EX17 | `(A + B` | Reject unclosed parenthesis at the opening or end location |
| EX18 | `A AND 4` | Parse syntactically; semantic/type checker rejects non-BOOLEAN operand |
| EX19 | `A / B / C` | Parse as Divide(Divide(A,B),C); do not reinterpret slashes as DATE after the first token |
| EX20 | `A = (B < C)` | Parse; semantic checker rejects incompatible comparison types if A is not BOOLEAN |

The precedence in this table is an explicit workshop convention. It must not be described as a complete Cambridge-mandated logical precedence table. Teaching examples should use parentheses where a reader might reasonably be uncertain.

## 3. DATE versus division tokenisation and parsing

The lexer gives an exact, unspaced `dd/mm/yyyy` sequence priority as a DATE token. This is an intentional lexical convention because the source form is otherwise indistinguishable from two divisions.

| ID | Source | Lexer expectation | Parser expectation |
|---|---|---|---|
| DT01 | `D ← 04/12/2026` | DATE_LITERAL | Assignment of DATE literal |
| DT02 | `D ← 29/02/2024` | DATE_LITERAL | Valid leap-day assignment |
| DT03 | `D ← 31/02/2026` | Lexical error | Invalid calendar date at literal start |
| DT04 | `N ← 8/2` | INTEGER, slash, INTEGER | Two-operand division |
| DT05 | `N ← 8/2/4` | INTEGER, slash, INTEGER, slash, INTEGER | Left-associative chained division |
| DT06 | `N ← 8 / 2 / 4` | Same operator sequence | Same AST as DT05 |
| DT07 | `D ← 4/12/2026` | Integer and slash tokens (not DATE) | Not a DATE literal; parse as arithmetic if grammar permits, then type-check |
| DT08 | `D ← 04 / 12 / 2026` | Integer and slash tokens | Arithmetic expression; DATE target assignment is a type error |
| DT09 | `D ← 04/12/2026X` | Must not silently accept a DATE prefix | Reject as malformed token sequence / unexpected adjacent identifier |
| DT10 | `D ← 04/12/2026 + 1` | DATE, plus, INTEGER | Parse expression; semantic checker rejects unsupported DATE arithmetic |

Do not “fix” DT07 or DT08 by guessing the student's intent. The source spelling determines tokenisation. The editor should make the DATE-versus-division rule discoverable.

## 4. Signed numeric constants and unary minus

The lexer emits a minus sign as an OPERATOR token and the following number as an INTEGER_LITERAL or REAL_LITERAL. It does not emit a signed-number token. The parser must therefore distinguish a negative numeric constant value from a unary-minus expression.

| ID | Source | Required outcome |
|---|---|---|
| SG01 | `CONSTANT Limit = 7` | Accept INTEGER constant |
| SG02 | `CONSTANT Offset = -7` | Accept negative INTEGER constant; store numeric value -7 |
| SG03 | `CONSTANT Rate = -3.5` | Accept negative REAL constant |
| SG04 | `CONSTANT Flag = TRUE` | Accept BOOLEAN constant |
| SG05 | `CONSTANT Start = 04/12/2026` | Accept DATE constant |
| SG06 | `CONSTANT Letter = 'Q'` | Accept CHAR constant |
| SG07 | `CONSTANT Empty = ""` | Accept empty STRING constant |
| SG08 | `CONSTANT Bad = 2 + 3` | Reject: constant RHS must be one literal value |
| SG09 | `CONSTANT Bad = Existing` | Reject: identifier is not a literal |
| SG10 | `CONSTANT Bad = --7` | Reject: repeated unary sign is not a constant literal |
| SG11 | `A ← -7` | Parse as assignment with unary-minus expression |
| SG12 | `A ← -(B + 7)` | Parse as unary minus applied to parenthesised expression |

The grammar should express a separate `constantLiteral` production (optional minus only before INTEGER/REAL) rather than implying that the lexer produces a signed numeric token. The general expression grammar continues to use unary minus.

## 5. CASE branch boundaries and nested blocks

The parser must not use indentation as the sole branch terminator. A CASE branch continues until the next case label, OTHERWISE or ENDCASE at that CASE's nesting depth. Nested statements must be fully parsed before the outer CASE checks for its next branch.

| ID | Source shape | Required outcome |
|---|---|---|
| CS01 | One inline assignment after a label | Branch contains exactly one statement |
| CS02 | Inline assignment then two following OUTPUT statements | All three statements belong to the same branch |
| CS03 | First branch has multiple lines; next label follows | Next label begins a new branch |
| CS04 | Nested IF with ELSE/ENDIF inside a branch | ELSE/ENDIF close the IF, not the CASE branch |
| CS05 | Nested CASE with its own OTHERWISE/ENDCASE | Inner OTHERWISE belongs to inner CASE; outer branch continues after inner ENDCASE |
| CS06 | Loop inside a branch followed by next case label | Loop terminator closes loop; next label closes the branch |
| CS07 | OTHERWISE contains multiple statements | All statements belong to OTHERWISE |
| CS08 | OTHERWISE followed by another case label | Reject: OTHERWISE must be final |
| CS09 | Two OTHERWISE branches | Reject duplicate OTHERWISE |
| CS10 | Missing ENDCASE | Reject with source location of opening CASE or end of input |
| CS11 | Empty branch followed by next label | Reject: this grammar requires at least one statement in every CASE/OTHERWISE branch |
| CS12 | Label has no colon | Reject at the malformed label |
| CS13 | Range label `1 TO 4` | Accept; AST records inclusive range |
| CS14 | Reversed or incompatible range | Parse where syntactically valid; semantic checker rejects invalid ordering/type |
| CS15 | Duplicate/overlapping labels | Semantic policy must be documented; at minimum, detect exact duplicates rather than silently choosing ambiguous behaviour |

**Resolved grammar decision:** CASE and OTHERWISE branches are non-empty. The first statement may appear inline after the colon or on a following line; subsequent statements continue on following lines. CS11 must reject an empty branch. This matches the current EBNF and removes the earlier stale open decision.

## 6. Nested constructs and matching terminators

| ID | Source shape | Required outcome |
|---|---|---|
| NB01 | IF inside IF, each with ELSE | Each ELSE binds to the nearest unmatched IF |
| NB02 | CASE inside IF | Inner ENDCASE does not close IF |
| NB03 | IF inside CASE branch | ENDIF closes IF; branch continues until next outer label |
| NB04 | FOR inside WHILE | NEXT closes FOR; ENDWHILE closes WHILE |
| NB05 | REPEAT inside FOR | UNTIL closes REPEAT; NEXT closes FOR |
| NB06 | Nested FOR loops with distinct identifiers | Each NEXT matches its corresponding FOR |
| NB07 | Mismatched NEXT identifier | Reject with both expected and actual identifier in diagnostic |
| NB08 | Missing nested terminator | Report the innermost unclosed construct first; avoid misleading cascades |
| NB09 | ELSE without unmatched IF | Reject |
| NB10 | ENDCASE/ENDIF/ENDWHILE at top level | Reject as unexpected closing keyword |

## 7. Statement sequences, source spans, newlines and parser recovery

Add these statement-boundary assertions to the source-span suite:

- A top-level source containing three declarations/assignments on separate lines produces exactly three ordered top-level items.
- An IF body with three statements produces a three-node statement sequence; ELSE begins a separate sequence and is not consumed as a statement.
- A procedure with multiple statements parses each body statement once and stops before ENDPROCEDURE.
- FOR, REPEAT and WHILE bodies each support multiple statements and stop only at their matching terminator.
- A record containing multiple field declarations parses all fields and stops before ENDTYPE.
- An array declaration with `]` followed by a physical newline and `OF INTEGER` remains one declaration; the newline is consumed by the array-type continuation, not treated as a top-level separator.
- Blank lines and comment-only lines between top-level items, record fields, branch statements and block statements are accepted as one-or-more NEWLINE separators. The parser must not require indentation to distinguish a blank line from a statement boundary.

- Verify the AST span for a declaration and expression on a single line.
- Verify the AST span for an array declaration whose `OF` appears on the next line.
- Verify function/procedure headers wrapped inside parentheses do not create statement boundaries.
- Verify a syntax error after a suppressed newline reports the physical source line and column, not a logical token-line count.
- Verify CRLF and LF files produce equivalent ASTs and equivalent logical source locations.
- Verify comments before, after and between statements do not change AST structure; comment-only lines behave like blank NEWLINE separators.
- Verify one, two and several consecutive blank lines between top-level items and inside each block type are accepted without creating empty AST statements.
- Verify unmatched opening parentheses/brackets are diagnosed at a useful location.
- Verify mismatched closing delimiters are rejected; the parser must not accept a `]` that closes a `(` or vice versa.
- Verify one malformed statement followed by a valid statement either recovers at a safe newline/block boundary or stops with one primary diagnostic. It must never fabricate executable AST nodes from the damaged region.
- Verify every token consumed by the parser advances the cursor; malformed input must not cause an infinite loop.

## 8. Routine definitions, calls and non-empty bodies

| ID | Source shape | Required outcome |
|---|---|---|
| RT01 | Procedure with no parameters and one OUTPUT statement | Accept; AST contains one procedure body statement |
| RT02 | Procedure with one typed parameter and one assignment | Accept; parameter type and body statement retained |
| RT03 | Procedure with BYREF on the first parameter and an unmarked following parameter | Accept; parameter-mode continuation is checked semantically |
| RT04 | Function with no parameters, RETURNS INTEGER and one RETURN | Accept; AST contains return type and return statement |
| RT05 | Function with typed parameters and RETURN inside nested IF branches | Accept; nested blocks and early RETURN nodes are preserved |
| RT06 | CALL to a zero-parameter procedure | Accept as a complete statement |
| RT07 | CALL to a procedure with multiple arguments | Accept syntactically; arity/type checks are semantic |
| RT08 | Function call inside an assignment or OUTPUT expression | Accept as an expression node, not a statement node |
| RT09 | Empty PROCEDURE body | Reject: the grammar requires one or more statements |
| RT10 | Empty FUNCTION body | Reject: the grammar requires one or more statements |
| RT11 | Bare function call used as a standalone statement | Reject: function calls are expressions, not complete statements |
| RT12 | CALL used to invoke a declared function | Parse the CALL form, then reject semantically when the target is known to be a function |

Also assert that a missing ENDPROCEDURE/ENDFUNCTION is diagnosed at a useful location and that nested IF/CASE/loop terminators inside a routine do not close the routine itself.

## 9. Semantic tests that follow parsing

These are not parser grammar tests. They are required semantic/interpreter acceptance cases and must remain separate from lexer/parser results. Use the following IDs in the eventual executable suite.

| ID | Area | Source/setup | Required outcome |
|---|---|---|---|
| SEM01 | Division result | INTEGER operands with / | Result is REAL, even when mathematically integral |
| SEM02 | Division by zero | Any numeric expression divided by zero | Runtime diagnostic; no crash or non-finite value |
| SEM03 | DIV/MOD | Positive operands with non-zero divisor | DIV gives integer quotient; MOD gives remainder |
| SEM04 | Negative DIV/MOD | Negative dividend and/or divisor | Apply the documented workshop convention (truncate toward zero; remainder follows dividend); label it as a convention because the guide does not define negative-operand behaviour |
| SEM05 | INTEGER range | Arithmetic/input at safe-integer boundary and one step beyond | Exact in-range result; source-located runtime error for overflow/precision loss |
| SEM06 | REAL range | Arithmetic yielding finite and non-finite results | Finite result accepted; overflow/NaN rejected |
| SEM07 | Whole-array assignment | Same dimensions, bounds/size and element type | Accept and copy all elements |
| SEM08 | Array assignment mismatch | Different size/bounds or element type | Reject incompatible assignment |
| SEM09 | Array slice | Attempt A[1 TO 5] ← value | Reject; guide says not to assign groups of elements individually |
| SEM10 | Array indices | Literal and expression indices; below/above bounds; wrong dimension count | Valid integer in-range index accepted; otherwise diagnostic |
| SEM11 | Record assignment/access | Compatible record assignment, valid field, unknown field | Copy compatible record; reject unknown/incompatible field |
| SEM12 | FOR inclusive bounds | Start=end; start<end; start>end with positive STEP | One, repeated, or zero body executions according to guide |
| SEM13 | FOR negative STEP | Start greater than end with negative STEP; overshoot | Inclusive sequence; terminate when next increment passes endpoint |
| SEM14 | FOR invalid values | Non-INTEGER control/bounds/STEP; STEP zero; NEXT identifier mismatch | Reject with a useful diagnostic; zero STEP is a workshop safety rule |
| SEM15 | REPEAT | Condition initially TRUE | Body still executes once before condition test |
| SEM16 | WHILE | Condition initially FALSE | Body executes zero times |
| SEM17 | CASE first match | Two overlapping labels/ranges in source order | First matching branch only; later matching branches are not executed |
| SEM18 | CASE OTHERWISE | OTHERWISE present/absent, not final, or duplicated | Execute only when no earlier branch matches; enforce final/unique OTHERWISE |
| SEM19 | BYVAL | Procedure changes a BYVAL parameter | Caller variable remains unchanged |
| SEM20 | BYREF | Procedure changes a BYREF parameter | Caller variable is updated; actual argument must be assignable |
| SEM21 | Parameter mode continuation | BYREF/BYVAL marker before several parameters, then another marker | Mode applies to following parameters until changed |
| SEM22 | Function BYREF | BYREF parameter in function header | Reject; guide prohibits passing function parameters by reference |
| SEM23 | RETURN | RETURN inside nested branch with later statements | Function exits immediately; later statements in that function do not run |
| SEM24 | Function return type | Correct type, wrong type, and function path with no RETURN | Accept correct type; diagnose mismatch or missing return |
| SEM25 | Text-file WRITE | Open existing file FOR WRITE | Existing contents are replaced |
| SEM26 | Text-file APPEND | Open existing file FOR APPEND | Existing contents remain; new lines added after them |
| SEM27 | Text-file READ | READFILE in READ mode into STRING | Next line assigned exactly; reject non-STRING destination or wrong mode |
| SEM28 | EOF | Empty file, last line consumed, and more lines remaining | TRUE for empty/no-more-lines; FALSE while a line remains |
| SEM29 | File lifecycle | Operation before OPENFILE, conflicting open mode, operation after CLOSEFILE | Reject invalid lifecycle use |
| SEM30 | Built-in signatures | RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF | Enforce exact argument count/types and return types listed in the official guide |
| SEM36 | String built-in behaviour | RIGHT("ABCDEFGH",3); LENGTH("Happy Days"); MID("ABCDEFGH",2,3); LCASE('W'); UCASE('h'); non-letter CHAR input | Return "FGH", 10, "BCD", 'w', 'H'; LCASE/UCASE leave non-applicable characters unchanged |
| SEM37 | INT negative value | INT(-27.5415) | Record as an open semantics check: guide defines integer part and shows a positive example only; do not silently assume negative rounding behaviour without documenting the workshop convention |
| SEM31 | RAND boundary | Positive, zero and negative integer argument | Positive argument returns REAL in [0,x); zero/negative behaviour is not specified by guide and must be documented as workshop validation policy |
| SEM32 | DATE format | Default dd/mm/yyyy and an explicitly task-stated alternative format | Default and six configured numeric formats are supported by the lexer: dd/mm/yyyy, mm/dd/yyyy, dd-mm-yyyy, mm-dd-yyyy, yyyy-mm-dd, yyyy/mm/dd. The parser/runtime must pass the question's stated format through the lexer options; unconfigured formats are rejected. |
| SEM33 | Constant literals | Each literal family; negative numeric; expression/identifier on RHS | Accept literal-only values; reject expressions, identifiers and repeated signs |
| SEM34 | Assignment typing | Same type, incompatible scalar types, record/array values | Accept only type-compatible assignments; any permitted widening must be explicitly specified |
| SEM35 | FILE type wording | Attempt a FILE declaration | Blocked pending clarification: AS syllabus §10.1 lists FILE, but guide §9.1 shows only filename string literals or STRING variables and gives no FILE declaration syntax. Do not invent a form. |

The built-in signatures to enforce are:
- RIGHT(STRING, INTEGER) RETURNS STRING
- LENGTH(STRING) RETURNS INTEGER
- MID(STRING, INTEGER, INTEGER) RETURNS STRING
- LCASE(CHAR) RETURNS CHAR
- UCASE(CHAR) RETURNS CHAR
- INT(REAL) RETURNS INTEGER
- RAND(INTEGER) RETURNS REAL
- EOF(fileIdentifier) RETURNS BOOLEAN

Do not hard-code extra functions as required memorisation: the syllabus says functions not given in the guide will be provided, and string manipulation functions will always be given. The Insert supplied with an exam remains authoritative for extra function signatures.

## 10. Implementation gate

Do not begin parser implementation until:

- signed constants match the lexer token contract;
- the empty CASE branch rule is explicit and CS11 tests rejection;
- every grammar production has at least one positive and relevant negative parser test;
- EX01–EX20, DT01–DT10, SG01–SG12, CS01–CS15 and NB01–NB10 are represented in automated parser/semantic test files or explicitly justified as not applicable;
- AST-shape, source-span and malformed-input tests are specified;
- all 31 end-to-end vectors are mapped to grammar productions and semantic rules.

After parser implementation, run these tests and all 31 end-to-end vectors. Until then, report them only as planned acceptance criteria.


## 11. Configurable DATE format integration contract

The lexer API is `PseudocodeLexer.lex(source, { dateFormat })`. If no option is supplied, it uses `dd/mm/yyyy`. Supported exact numeric patterns are `dd/mm/yyyy`, `mm/dd/yyyy`, `dd-mm-yyyy`, `mm-dd-yyyy`, `yyyy-mm-dd` and `yyyy/mm/dd`. Calendar validation uses the configured component order and Gregorian leap-year rules. The parser/editor must obtain the required format from the question/task context and pass it explicitly; it must never guess a locale from the user's region. The exact configured shape is tokenised as DATE before slash/hyphen operators; other shapes remain ordinary tokens and may then be rejected by syntax/type checking.


## 12. Exam-style keyword case diagnostics

The lexer exposes `PseudocodeLexer.lintStyle(source, options)`. It runs the ordinary lexer and returns non-blocking diagnostics for keyword spellings that are not uppercase, with code `STYLE_KEYWORD_UPPERCASE`, severity `warning`, and source line/column. It does not change tokenisation or reject otherwise valid input. The grammar/parser should continue accepting keyword spellings case-insensitively for editor convenience, while the study UI displays the warning so candidates practise Cambridge's uppercase presentation convention. Identifier case remains semantically case-insensitive; do not rewrite identifier spelling in source.
