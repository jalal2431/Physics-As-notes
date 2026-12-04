# Parser Conformance Test Plan — Expressions, CASE, Literals and Source Boundaries

**Branch:** `cs/pseudocode-workshop`  
**Authority:** Cambridge International AS & A Level Computer Science 9618 Pseudocode Guide, 2027–2029  
**Status:** Parser prototype implemented; this document remains the test plan and conformance backlog.  
**Related documents:** `pseudocode-workshop-grammar.md`, `pseudocode-workshop-grammar-coverage.md`, `pseudocode-workshop-test-vectors.md`

This document turns the highest-risk grammar gaps into concrete parser-level tests. The recursive-descent parser prototype is implemented; the latest recorded direct parser suite is **123/123** and the lexer suite is **81/81**. Earlier counts below are historical checkpoints. The PR01–PR68 table remains a broader planned grammar conformance matrix; not every row is independently automated yet.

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
| NB07 | Mismatched NEXT identifier | Preserve both names for a semantic/style diagnostic; omission of the optional NEXT identifier is accepted |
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
| SEM14 | FOR invalid values | Non-INTEGER control/bounds/STEP; STEP zero; mismatched NEXT identifier when supplied | Diagnose invalid numeric values; mismatch may be reported as a consistency warning/error; zero STEP is a workshop safety rule; omission of NEXT identifier is allowed |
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
| SEM32 | DATE format | Default dd/mm/yyyy and an explicitly task-stated alternative format | Default dd/mm/yyyy is supported. The lexer accepts any explicit format containing dd, mm and yyyy exactly once, in any order, separated consistently by /, - or .. Format-token casing is ignored, so DD/MM/YYYY is accepted. The parser/runtime must pass the question's stated format through the lexer options; unsupported shapes are rejected. |
| SEM33 | Constant literals | Each literal family; negative numeric; expression/identifier on RHS | Accept literal-only values; reject expressions, identifiers and repeated signs |
| SEM34 | Assignment typing | Same type, incompatible scalar types, record/array values | Accept same-type assignments and compatible whole record/array assignments; reject implicit scalar conversion because the guide says the assigned expression must evaluate to the same data type. Any explicit conversion must use a function supplied by the question/Insert |
| SEM35 | FILE type wording | Attempt a FILE declaration | Blocked pending clarification: AS syllabus §10.1 lists FILE, but guide §9.1 shows only filename string literals or STRING variables and gives no FILE declaration syntax. Do not invent a form. |

| SEM38 | Routine call compatibility | Procedure/function call with correct, missing, extra and wrong-type arguments | Accept only matching parameter count and compatible argument types; BYREF arguments must be assignable |
| SEM39 | Routine scope | Two routines use same local name; repeated calls; parameter and local variable access | Locals remain invocation-local and do not leak between calls; globals follow the documented workshop scope rule |
| SEM40 | Typed INPUT | INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE input; malformed value then corrected value | Valid input converts to target type; invalid input leaves target unchanged and can be corrected (workshop interaction convention) |
| SEM41 | OUTPUT evaluation | OUTPUT with multiple expressions, side-effect-free function calls and explicit spaces in strings | Evaluate left-to-right, concatenate without automatic separators, append one newline per OUTPUT (workshop display convention) |
| SEM42 | Built-in malformed calls | Each guide built-in with wrong arity and wrong argument types | Produce a clear call error; no crash or silent coercion, consistent with guide statement that malformed calls return an error |
| SEM43 | Procedure/function call context | Procedure used as expression; function called with CALL; valid procedure statement and function expression | Reject wrong call context; accept procedure only as CALL statement and function only within expression |
| SEM44 | File identifier typing | Filename STRING literal; STRING variable; non-STRING variable; undeclared identifier | Accept filename literal and STRING variable; reject non-STRING or unresolved file identifier |
| SEM45 | CASE selector compatibility | Selector with matching literal/range types; mismatched label type; invalid range ordering | Require compatible selector/label types and ordered range endpoints; report a semantic diagnostic |
| SEM46 | Arithmetic operator types | INTEGER/REAL combinations for +, -, *, /, DIV and MOD | / returns REAL; DIV/MOD require INTEGER operands as an explicit workshop semantic convention; invalid types and zero divisors are diagnosed |
| SEM47 | String concatenation types | STRING & STRING; CHAR & STRING; numeric & STRING | Accept STRING & STRING only; reject implicit CHAR/numeric coercion. Use an explicit conversion routine only if the exam Insert supplies one |
| SEM48 | Function return completeness | RETURN in every branch; missing RETURN on one control-flow path; RETURN outside function | Accept complete valid functions; reject or diagnose missing/invalid return paths |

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
- every grammar production has at least one positive and relevant negative parser test (PR01–PR68 in Section 13);
- EX01–EX20, DT01–DT10, SG01–SG12, CS01–CS15 and NB01–NB10 are represented in automated parser/semantic test files or explicitly justified as not applicable;
- AST-shape, source-span and malformed-input tests are specified;
- all 31 end-to-end vectors are mapped to grammar productions and semantic rules.

After parser implementation, run these tests and all 31 end-to-end vectors. Until then, report them only as planned acceptance criteria.


## 11. Configurable DATE format integration contract

The lexer API is `PseudocodeLexer.lex(source, { dateFormat })`. If no option is supplied, it uses `dd/mm/yyyy`. A configured format must contain `dd`, `mm` and `yyyy` exactly once, in any order, separated by the same `/`, `-` or `.` character. Token casing is ignored. Calendar validation uses the configured component order and Gregorian leap-year rules. The parser/editor must obtain the required format from the question/task context and pass it explicitly; it must never guess a locale from the user's region. The exact configured shape is tokenised as DATE before slash/hyphen operators; other shapes remain ordinary tokens and may then be rejected by syntax/type checking.


## 12. Exam-style keyword case diagnostics

The lexer exposes `PseudocodeLexer.lintStyle(source, options)`. It runs the ordinary lexer and returns non-blocking diagnostics for keyword spellings that are not uppercase, with code `STYLE_KEYWORD_UPPERCASE`, severity `warning`, and source line/column. It does not change tokenisation or reject otherwise valid input. The grammar/parser should continue accepting keyword spellings case-insensitively for editor convenience, while the study UI displays the warning so candidates practise Cambridge's uppercase presentation convention. Identifier case remains semantically case-insensitive; do not rewrite identifier spelling in source.


## 13. Complete EBNF production traceability matrix

The current grammar has **68 named productions**. Every production must have at least one positive and one relevant negative test before parser implementation is approved. The following matrix makes that requirement explicit. For helper productions (for example `digit`, `twoDigits`, `lineSeparators`), tests may exercise them through their enclosing production, but the test report must still identify the production covered. The cases below are planned, not executed.

| ID | EBNF production | Positive case (required) | Negative case (required) |
|---|---|---|---|
| PR01 | `identifier` | ASCII letter-starting name with digits/underscore | digit as first character |
| PR02 | `integerLiteral` | 12 | decimal point or non-digit suffix |
| PR03 | `realLiteral` | 12.5 | missing fractional digit |
| PR04 | `constantNumericLiteral` | -12 or -3.5 | repeated sign or expression |
| PR05 | `constantLiteral` | 'Q' or TRUE or 12 | identifier or arithmetic expression |
| PR06 | `charLiteral` | 'Q' | empty or multiple characters |
| PR07 | `stringLiteral` | "" or "Hello" | unterminated or newline-crossing string |
| PR08 | `booleanLiteral` | TRUE / FALSE | non-Boolean identifier in a Boolean-only context |
| PR09 | `dateLiteral` | 29/02/2024 under dd/mm/yyyy | 31/02/2026 |
| PR10 | `twoDigits` | 04 | one or three digits in the configured date shape |
| PR11 | `fourDigits` | 2026 | three or five digits in the configured date shape |
| PR12 | `oneCharacter` | one Unicode code point inside single quotes | zero or two code points |
| PR13 | `stringCharacter` | ordinary character or empty string body | unescaped quote/newline termination error |
| PR14 | `literal` | integer, real, CHAR or supported DATE literal | operator-only or identifier-only token |
| PR15 | `letter` | A or z | digit or punctuation as identifier start |
| PR16 | `digit` | 0 or 9 | alphabetic character in numeric literal |
| PR17 | `comment` | // comment followed by newline or EOF | a single `/` is division, not a comment start |
| PR18 | `newline` | LF, CRLF or CR | missing line boundary between line statements |
| PR19 | `lineSeparators` | one or more NEWLINE tokens | zero separators where grammar requires a new line |
| PR20 | `program` | empty program or valid top-level statement | malformed/incomplete top-level construct |
| PR21 | `topLevelItem` | declaration, routine or executable statement | A2-only class definition |
| PR22 | `constantDeclaration` | CONSTANT Limit = 10 | CONSTANT with expression or missing literal |
| PR23 | `variableDeclaration` | DECLARE Count : INTEGER | missing identifier, colon or type |
| PR24 | `typeReference` | scalar, array or declared record type | missing type reference |
| PR25 | `scalarType` | INTEGER / REAL / CHAR / STRING / BOOLEAN / DATE | unsupported scalar type token; FILE declaration remains blocked pending clarification |
| PR26 | `arrayType` | ARRAY[1:10] OF INTEGER or ARRAY[1:10, 1:5] OF INTEGER | missing bound, colon, closing bracket or OF; reject 3D arrays because AS Paper 2 requires 1D/2D only |
| PR27 | `arrayElementType` | INTEGER or record type identifier | malformed element type |
| PR28 | `bound` | integer expression such as 1 or N + 1 | real or Boolean bound rejected semantically |
| PR29 | `recordTypeDeclaration` | TYPE Student ... ENDTYPE | missing field or ENDTYPE |
| PR30 | `recordFieldDeclaration` | DECLARE Score : INTEGER | field without declaration/type |
| PR31 | `procedureDefinition` | PROCEDURE P() with non-empty body | empty body or missing ENDPROCEDURE |
| PR32 | `functionDefinition` | FUNCTION F() RETURNS INTEGER with RETURN | empty body or missing return/ENDFUNCTION |
| PR33 | `parameterList` | A : INTEGER, BYREF B : REAL | leading/trailing/doubled comma |
| PR34 | `parameter` | BYVAL A : INTEGER or B : STRING | missing identifier/type or invalid mode |
| PR35 | `procedureCall` | CALL P, CALL P() or CALL P(A) | missing procedure identifier; malformed or incomplete parenthesised arguments |
| PR36 | `functionCall` | F() or F(A) in expression | call missing closing parenthesis |
| PR37 | `argumentList` | A, B + 1 | leading/trailing/doubled comma |
| PR38 | `returnStatement` | RETURN Result | RETURN with no expression |
| PR39 | `statementSequence` | two statements separated by NEWLINE | adjacent statements without separator |
| PR40 | `statement` | any supported statement form | unsupported statement token |
| PR41 | `assignmentStatement` | Count ← Count + 1 | missing target/assignment/expression |
| PR42 | `inputStatement` | INPUT Student.Score | INPUT with non-assignable expression |
| PR43 | `outputStatement` | OUTPUT A, B + 1 | empty output or trailing comma |
| PR44 | `ifStatement` | IF X > 0 THEN ... ENDIF | missing THEN, body or ENDIF |
| PR45 | `caseStatement` | CASE OF Choice with branches | missing selector, branches or ENDCASE |
| PR46 | `caseBranch` | 1: OUTPUT "one" | empty branch or missing colon/value |
| PR47 | `caseValue` | single literal or inclusive literal range | reversed or incompatible range |
| PR48 | `otherwiseBranch` | OTHERWISE: OUTPUT "other" as final branch | empty, duplicate or non-final OTHERWISE |
| PR49 | `forStatement` | FOR I ← 1 TO 10 STEP 2 ... NEXT or NEXT I | missing NEXT keyword; optional NEXT identifier is parsed when present, and mismatch is deferred to semantic/style diagnostics |
| PR50 | `repeatStatement` | REPEAT ... UNTIL Done | missing body or UNTIL condition |
| PR51 | `whileStatement` | WHILE Ready ... ENDWHILE | missing Boolean condition/body/terminator |
| PR52 | `fileStatement` | any valid text-file operation | unknown file operation |
| PR53 | `openFileStatement` | OPENFILE F FOR READ | missing identifier/FOR/mode |
| PR54 | `readFileStatement` | READFILE F, Line | missing comma/target or non-assignable target |
| PR55 | `writeFileStatement` | WRITEFILE F, Text | missing expression or malformed target |
| PR56 | `closeFileStatement` | CLOSEFILE F | missing file identifier |
| PR57 | `assignable` | A, A[I], Student.Score, A[I].Score | literal or function-call result as assignment target |
| PR58 | `arraySubscript` | [I] or [I, J] | missing index/bracket or three-or-more indices (AS Paper 2 supports 1D/2D only) |
| PR59 | `fieldAccess` | .Score | dot without field identifier |
| PR60 | `primaryExpression` | literal, identifier, call or parenthesised expression | empty parentheses or unsupported primary |
| PR61 | `unaryExpression` | -A or primary expression | dangling unary minus |
| PR62 | `multiplicative` | A * B or A DIV B MOD C | missing operand or invalid operator sequence |
| PR63 | `additive` | A + B or A & B | missing operand |
| PR64 | `relational` | A < B or A = B | chained relational operators without parentheses |
| PR65 | `notExpression` | NOT A = B or relational expression | NOT without operand |
| PR66 | `andExpression` | A AND B | AND without right operand |
| PR67 | `orExpression` | A OR B | OR without right operand |
| PR68 | `expression` | complete expression across precedence levels | empty or incomplete expression |


**Gate:** automated parser tests must implement PR01–PR68 positive and negative cases, or document a precise reason why a negative case is not independently meaningful. Lexer-only cases remain in the lexer suite; they do not count as parser passes. Semantic constraints (types, array compatibility, FOR integer rules, file lifecycle) remain separately covered by SEM01–SEM48.


### Identifier case convention

The same non-blocking style lint also reports multi-character identifiers that are entirely lowercase or entirely uppercase, using `STYLE_IDENTIFIER_MIXED_CASE`. It accepts PascalCase/camelCase spellings and conventional one-character identifiers such as `i` and `j`. This is a presentation warning only; identifiers remain case-insensitive for symbol resolution, and the linter does not rename or reject them.


### Built-in function names and identifier-style lint

The guide writes built-in function names in uppercase (RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF). They are not reserved language keywords, so the lexer continues to emit them as identifiers for function-call parsing, but the style linter exempts these exact guide-defined names from the mixed-case identifier warning. The exam Insert may define additional function names; future lint configuration should allow those names to be registered rather than hard-coding a broader set of reserved words.


## 14. End-to-end vector traceability

All 31 original end-to-end vectors T001–T031 are mapped to grammar productions, semantic acceptance cases or explicit runtime/UI/security acceptance scope in `pseudocode-workshop-test-vectors.md`. This satisfies the traceability-documentation gate only. It does not mean the vectors have been implemented or executed.


## 15. Initial parser implementation checkpoint — 4 December 2026

The first recursive-descent parser is now implemented in `pseudocode-parser.js`. Its current API:
- `PseudocodeParser.parse(source, options)` — complete program parse.
- `PseudocodeParser.parseExpression(source, options)` — one standalone expression fragment.
- `PseudocodeParser.parseExpressionList(source, options)` — multiple standalone expressions separated by line breaks.

The parser emits AST nodes with one-based, end-exclusive source spans and returns structured diagnostics instead of throwing to the caller. The parser regression suite has **46/46 passing**. The lexer suite has **69/69 passing**. The parser currently covers program/declaration/type/record/routine/statement/file/expression grammar, but this is not a complete proof that every one of PR01–PR68 has a dedicated positive and negative automated test. The PR matrix remains the exhaustive test backlog. Semantic analysis and execution do not exist yet.

### Chapter snippet integration

A fresh run over the 210 fenced `text` blocks in the four Section 9–12 chapters produced:
- 167 complete program blocks parsed successfully;
- 13 single-expression blocks parsed through `parseExpression`;
- 3 multi-expression blocks parsed through `parseExpressionList`;
- 27 blocks intentionally excluded as non-complete examples: 11 data/diagram illustrations, 15 templates/incomplete fragments, and one deliberately invalid constant-expression example.

All 27 failures were inspected. No complete pseudocode program block failed parser integration. This is not semantic or algorithm correctness verification.


## Parser regression update — 4 December 2026

The parser regression suite now has **48/48 passing** after adding standalone expression and expression-list APIs, explicit continuation-line parsing, and enforcement of line breaks before block terminators. The lexer suite now has **69/69 passing** after continuation-line tokenisation. The parser suite remains a partial production coverage suite; PR01–PR68 are still the exhaustive planned test matrix.


## Array dimensionality conformance rule

The parser now enforces the AS Paper 2 boundary: array declarations may have one or two dimensions only, and an array access may contain one or two indices only. Three-dimensional arrays and three-index accesses are rejected with a source-located syntax diagnostic. This mirrors syllabus Section 10.2's explicit 1D/2D requirement; it is not a runtime bounds check.


## Parser test suite expansion — 4 December 2026

The parser regression suite now has **56/56 passing**. Added direct cases for identifier-expression array bounds, 2D array access, empty function rejection, zero-argument procedure calls, WRITEFILE parsing and invalid OPENFILE mode rejection. The suite remains a partial implementation-level suite; PR01–PR68 is the full production test backlog, and SEM01–SEM48 remain planned semantic/interpreter tests.


## Latest lexer/parser regression results — 4 December 2026

Re-fetched the committed sources and ran both saved suites together: lexer **71/71 passed**, parser **57/57 passed**. The chapter integration was repeated after line-continuation and array-dimension changes: 210 `text` fences = 167 complete programs, 13 standalone expressions, 3 expression lists, 27 intentionally incomplete/non-source examples manually classified. The end-to-end vector file has 14 fenced blocks: 13 source-code blocks parse; the remaining block is a tabular expected-output fixture and is not pseudocode.


## Scalar type and constant-literal parser coverage — 4 December 2026

Added direct parser tests for all six basic scalar declarations (INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE) and CONSTANT values across STRING, BOOLEAN, CHAR and DATE, in addition to negative INTEGER/REAL constant coverage. Parser suite now **59/59 passing**; lexer suite **71/71 passing**.


## Latest guide-example parser regression — 4 December 2026

The guide's CASE example contains `OTHERWISE : CALL Beep`, with no parentheses. Parser now accepts that exact form while retaining `CALL Beep()` and `CALL P(arguments)`. The exact guide CASE example and complete §9.1 text-file example are automated parser tests. Latest direct suites after this addition: lexer **71/71**, parser **80/80**. The PR01–PR68 matrix remains a broader backlog; this does not mean every production has independent positive and negative automated coverage.


## NEXT identifier interpretation — 4 December 2026

The guide prints `NEXT <identifier>` but says repeating the identifier is good practice. The parser therefore requires the `NEXT` keyword but accepts an optional identifier after it. When supplied, it is preserved for semantic/style checking; the parser does not reject a mismatch. Added regressions for bare `NEXT` and mismatched `NEXT J`. Current direct suites after this change: lexer **71/71**, parser **80/80**.


## Production-to-test traceability

See `pseudocode-workshop-production-traceability.md` for the 68-production implementation/test map. It records direct, indirect and partial coverage; the PR01–PR68 list remains a conformance backlog, not a blanket passing claim. Latest direct suites: lexer **71/71**, parser **80/80**.


## Latest malformed-input regression expansion — 4 December 2026

Parser suite now **80/80 passing** and lexer suite **72/72 passing**. Added coverage for blank/comment-only statement separators, leading/doubled parameter commas, doubled function-argument commas, invalid assignment targets, missing field identifiers, missing unary/logical/arithmetic operands, and STRING newline termination. Production mapping is maintained in `pseudocode-workshop-production-traceability.md`; PR01–PR68 remains a backlog rather than a blanket exhaustive pass claim.


## DATE format casing regression — 4 December 2026

Lexer now accepts uppercase and mixed-case DATE format tokens by normalising the option before validation. Added tests for DD/MM/YYYY, Yyyy-Mm-Dd, dot separators, inconsistent separators and repeated components. Parser regression confirms PseudocodeParser.parse(source, { dateFormat: "DD/MM/YYYY" }) passes the option to the lexer. Direct suites: lexer **77/77**, parser **81/81**.


## 12. Insert-supplied function registry acceptance cases

The guide's core functions remain part of the base pseudocode environment. Examination Inserts may supply additional functions, and the set can vary between papers. The semantic analyser must receive the active Insert function signatures as question context; it must not hard-code a universal list of historical Insert functions.

| ID | Case | Input | Expected result |
|---|---|---|---|
| SEM49 | Insert function registry | Core guide functions plus a supplied Insert function set | Resolve guide functions and only the additional functions present in the active Insert; absent historical functions are not assumed available |
| SEM50 | Historical DATE Insert signatures | DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY loaded as Insert definitions | Enforce each supplied function's exact arity, parameter types and return type; DATE functions are available only when included in the active Insert |
| SEM51 | Union parameter types | IS_NUM with CHAR and STRING; invalid INTEGER argument | Accept the documented CHAR or STRING alternatives; reject other types |
| SEM52 | Additional string/character functions | ASC(CHAR), CHR(INTEGER), LEFT/other supplied functions | Enforce the current Insert's exact signature; do not infer from another language or from a past Insert |
| SEM53 | Unknown Insert function | Call a historical function not present in the active Insert | Report an unknown function rather than silently accepting a global historical superset |

The active-Insert registry mechanism is now implemented in the static semantic analyser, and selected SEM49–SEM53 cases pass. The current tests cover supplied signatures, absent historical functions, type/arity validation, supported type unions and malformed metadata. Coverage is not yet exhaustive for every historical DATE/string/character signature: MONTH and selected examples are directly tested, while each actual examination must supply its own verified Insert metadata. The active Insert is part of semantic-analysis context, not a change to Paper 2 grammar. Function names remain ordinary identifiers in the lexer/parser.


## 13. Semantic analyser prototype regression status — 4 December 2026

The static semantic analyser prototype is implemented in pseudocode-semantic-analyser.js. Its latest recorded dedicated suite has **167/167 direct tests passing**. Coverage includes declarations, scalar/array/record typing, expression operators, assignments, conditions, loops, CASE label compatibility, routine signatures/calls/returns, BYREF assignability, active Insert function signatures and metadata validation, file identifier forms, and top-level plus routine/interprocedural file-lifecycle checks.

This does not mean SEM01–SEM53 are all complete. See pseudocode-semantic-coverage.md for each acceptance requirement's implemented/partial/pending status. Runtime execution, virtual files, actual file I/O, numeric runtime overflow and interactive execution remain pending.


## 14. Top-level file lifecycle static analysis — 4 December 2026

The semantic analyser now tracks top-level file state through sequential statements, IF/CASE merges and conservative loop merges. It rejects READFILE without a definitely READ-open file, WRITEFILE without WRITE/APPEND mode, EOF unless definitely READ-open, CLOSEFILE unless definitely open, double-open and files left open at program exit. It warns/rejects when branches leave inconsistent state and prevents filename-variable reassignment while open. Dedicated cases were added to pseudocode-semantic-tests.js. Direct semantic suite: **77/77 passed**.

Limitations: routine/interprocedural file lifecycle is now statically analysed; actual file contents, WRITE truncation, APPEND persistence, EOF cursor state and runtime I/O are not implemented. See pseudocode-semantic-coverage.md.


## 16. Interprocedural file-lifecycle implementation checkpoint — 4 December 2026

The FILECALL01–FILECALL20 cases in `pseudocode-interprocedural-file-analysis-design.md` are now implemented as direct semantic regression tests. The analyser propagates caller file state through procedures and user-defined functions, binds STRING filename parameters, distinguishes BYVAL/BYREF filename reassignment, qualifies routine locals and widens recursive call paths to UNKNOWN.

Latest direct suite results after implementation: lexer **77/77**, parser **81/81**, semantic analyser **97/97**. The semantic coverage metadata reports `routineFileLifecycle: true`.

This completes the current static routine-level file-lifecycle gate only. It does not implement actual file contents, WRITE truncation, APPEND persistence, EOF cursor movement, runtime I/O, an interpreter, worker or debugger. The PR01–PR68 matrix remains a broader parser-conformance backlog; do not claim every grammar production has an independent positive/negative test.


## 17. Return-flow file analysis regression checkpoint — 4 December 2026

Added FILECALL19–FILECALL20 for unreachable file operations after IF/CASE constructs that return on every path. The static file-flow pass now terminates block analysis after guaranteed RETURN paths, preventing false leak reports from unreachable statements. A one-branch early return remains conservatively merged with the continuing path.

Latest direct suites: lexer **77/77**, parser **81/81**, semantic analyser **97/97**.


## 18. Filename alias and parameter write-back regressions — 4 December 2026

Added FILECALL21–FILECALL29 for known STRING filename-value propagation: literal assignment aliases, STRING-to-STRING aliases, branch agreement/disagreement, BYVAL-local reassignment, and direct/nested BYREF write-back to caller variables. The analyser records only statically proven literal identities and does not guess when control-flow paths disagree.

Latest direct committed-source suites: lexer **77/77**, parser **81/81**, semantic analyser **106/106**. This remains static analysis; computed runtime STRING values and actual file contents are outside the current implementation.


## 19. Malformed construct negative-case expansion — 4 December 2026

Added seven parser tests for unexpected top-level tokens, missing ARRAY OF, empty record declarations, missing IF THEN, duplicate ELSE, missing REPEAT UNTIL, and missing WHILE ENDWHILE. These improve negative evidence for PR20, PR26, PR29, PR44, PR50 and PR51, with separator evidence also informing PR19. Parser suite: **88/88**.

Added semantic cases for reversed constant array bounds, function/procedure call arity, and refusing to infer literal filename identity from a computed STRING expression. Semantic suite: **110/110**; lexer suite: **77/77**. Runtime semantics remain separate and unimplemented.


## 20. Malformed file/routine/I-O/CASE parser cases — 4 December 2026

Added ten parser regressions for missing OPENFILE mode or filename, missing READFILE destination, missing WRITEFILE expression, missing CASE terminator, missing function RETURNS, malformed procedure parameter colon, missing INPUT target, missing OUTPUT expression and missing ARRAY element type. Parser suite: **98/98**; lexer: **77/77**; semantic analyser: **110/110**.

These improve negative coverage for the corresponding productions but do not establish independent positive/negative coverage for every PR01–PR68 production.


## 21. Assignable target and aggregate assignment tests — 4 December 2026

Added parser tests for two-dimensional array-element assignment, array-of-record field assignment and whole-array/record identifier targets. Added semantic tests for assignment to CONSTANT rejection, mismatched whole-array element types and accepted array-of-record field assignment. Parser: **101/101**; semantic: **113/113**; lexer: **77/77**.


## 22. CASE and REPEAT semantic-flow regressions — 4 December 2026

The semantic suite now has **120/120** passing tests. CASE branch merges are tested for matching and conflicting filename values. REPEAT lifecycle analysis now accounts for its mandatory first iteration and a possible subsequent iteration, with a literal TRUE UNTIL condition stopping the second-iteration path. Lexer/parser/semantic totals: **77/77**, **101/101**, **120/120**.


## 23. Branch-sensitive routine alias-state tests — 4 December 2026

Parameter alias bindings are now stored in the cloned/merged abstract file state. This prevents BYREF filename updates in one IF/CASE branch from contaminating another branch and preserves nested caller write-back. Added tests for divergent and matching branch outcomes. Latest direct suites: lexer **77/77**, parser **101/101**, semantic analyser **120/120**.


## 24. Argument-list and RETURN negative tests — 4 December 2026

Added four parser regressions for leading/doubled procedure argument commas, a leading function argument comma, and RETURN without a value. Parser suite: **105/105**; semantic suite: **120/120**; lexer suite: **77/77**.


## 25. Separator and file-target cases — 4 December 2026

Added six parser regressions for comment/blank separators around IF/CASE/loop clauses, CLOSEFILE literal and variable identifiers, READFILE array/record destinations and optional NEXT identifiers. Parser suite: **111/111**. Lexer: **77/77**; semantic analyser: **120/120**.


## 26. CASE body first-statement line wrapping — 4 December 2026

Added four tests for CASE and OTHERWISE bodies whose first statement appears after a line break, including intervening blank and comment-only lines. Parser suite: **115/115**; lexer: **77/77**; semantic analyser: **122/122**.


## Direct production-dispatch regression — 4 December 2026

Three parser tests now directly exercise production-level dispatch and type-declaration edges: mixed top-level declarations/routines/statements (PR21), named record type references in procedure parameters and function return types (PR24), and multiple independently typed fields in a record declaration (PR30). These assertions inspect AST node kinds, declared type names and field ordering rather than merely checking that parsing succeeds.

Latest direct-source suites: lexer **77/77**, parser **118/118**, semantic analyser **122/122**. The PR01–PR68 map still has four helper-level lexical rows (PR10, PR11, PR13, PR16) classified as indirect for a documented reason; the remaining matrix must continue to distinguish direct, indirect and partial evidence.


## DATE-width and quoted-literal lexer regressions — 4 December 2026

Added four direct lexical tests covering exact DATE component widths (two-digit day/month and four-digit year) and quote characters that are ordinary content in the opposite quote-delimited literal type (apostrophe in STRING, double quote in CHAR). PR10, PR11 and PR13 now have direct lexical evidence. PR16 remains indirect as a helper predicate tested through complete numeric-token cases.

Latest direct-source suites: lexer **81/81**, parser **118/118**, semantic analyser **122/122** (**321/321** total, zero failures). These tests were run in an isolated JavaScript runtime from fetched committed source; no CI result is claimed.


## Expression precedence and associativity — 4 December 2026

Five direct AST/negative tests cover: multiplication over addition; left-associative subtraction; NOT over a relational expression; AND over OR; and rejection of unparenthesised chained relational comparisons. These assert the workshop's documented parser convention, not an official Cambridge logical-precedence mandate.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **122/122** (**326/326** total, zero failures). Isolated JavaScript runtime execution from fetched committed source; no CI claim.
