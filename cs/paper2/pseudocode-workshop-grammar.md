# Cambridge AS Pseudocode Workshop — Grammar and Runtime Semantics

**Parent specification:** `pseudocode-workshop-spec.md`  
**Authority:** Cambridge 9618 Pseudocode Guide for Teachers, 2027–2029  
**Status:** Grammar design draft — lexer (81/81), recursive-descent parser (123/123) and static semantic analyser (167/167 latest recorded) are implemented and directly tested. Top-level and routine/interprocedural file-lifecycle analysis is implemented; interpreter/runtime is not. Original concrete test vectors are in `pseudocode-workshop-test-vectors.md`.  
**Target:** Paper 2 AS subset, Sections 9–12

This document converts the official pseudocode conventions into an implementation-oriented grammar. It is a design aid, not a replacement for the Cambridge guide. Any syntax not explicitly required by the AS syllabus is excluded unless a later documented decision adds it.

---

**Parser test planning:** see `pseudocode-workshop-grammar-coverage.md` for the production-by-production positive/negative test matrix and `pseudocode-workshop-parser-test-plan.md` for concrete AST, CASE, DATE/division, signed-constant, nesting and source-span cases.

## 1. Lexer requirements

### 1.1 Token categories

- Keywords are displayed in uppercase in Cambridge examples. The lexer currently accepts keyword spellings case-insensitively as a permissive editor convenience; this is more permissive than the guide's stated presentation convention. Preserve raw spelling so a future exam-style lint can warn when a keyword is not uppercase.
- Identifiers: ASCII letters, digits and underscores; first character must be a letter.
- Integer and REAL numeric literals.
- CHAR literals delimited by single quotes.
- STRING literals delimited by double quotes; the empty string is valid.
- DATE literals default to `dd/mm/yyyy` and must be calendar-valid. The guide says the question may state the format explicitly; support for non-default task-stated formats therefore requires a configurable date-format lexer/parser setting. The lexer now accepts an explicit `dateFormat` option: `dd`, `mm` and `yyyy` exactly once in any order, separated consistently by `/`, `-` or `.`. The default is `dd/mm/yyyy`; the parser passes options through to the lexer. Arbitrary date formats outside that pattern are not supported.
- Operators and punctuation.
- Newline/statement-boundary tokens.
- Comments beginning with `//` and continuing to the end of the line.

### 1.2 Identifier rules

- Treat identifiers as case-insensitive for lookup and duplicate detection.
- Preserve the source spelling for display in diagnostics and the variable inspector.
- Reject reserved keywords as identifiers.
- Reject identifiers beginning with a digit or containing spaces, punctuation other than underscore, or accented characters.
- Names that differ only by case refer to the same identifier.

### 1.3 Literal rules

| Type | Lexical form | Semantic rule |
|---|---|---|
| INTEGER | Denary integer, e.g. `0`, `27`, `-4` | Whole-number value |
| REAL | Digits on both sides of decimal point, e.g. `0.0`, `4.75`, `-3.2` | Fractional numeric value |
| CHAR | One character in single quotes, e.g. `'A'` | Exactly one character |
| STRING | Double-quoted text, e.g. `"Hello"`, `""` | Zero or more characters |
| BOOLEAN | `TRUE` or `FALSE` | Logical value |
| DATE | `dd/mm/yyyy`, e.g. `04/12/2026` | Must be a valid calendar date |

The exam question may state a date format explicitly. The runtime must follow that format and retain DATE as a distinct type rather than treating it as arbitrary text. Current lexer accepts the default `dd/mm/yyyy` and explicit task-stated formats with `dd`, `mm` and `yyyy` exactly once in any order and one consistent `/`, `-` or `.` separator. `PseudocodeParser.parse(source, { dateFormat })` passes the option through. The task must state the format; locale is never inferred. The parser must still disambiguate date tokens from slash-division expressions.

### 1.4 Newlines and comments

- Newlines separate statements except where a statement is syntactically continued, such as a wrapped declaration or function header.
- Ignore newlines inside parentheses and square brackets. Permit a line break between an array's closing bracket and its OF clause, as in the guide's wrapped array declaration form.
- Indentation is not required to determine block structure; closing keywords do that. Indentation should still be preserved and encouraged for readability.
- A comment is ignored by the interpreter but retained in the editor.
- Line and column positions must be retained for every token.

---

## 2. Grammar notation

The grammar below uses EBNF-style notation:

- `::=` means “is defined as”.
- `|` means “or”.
- `[ ... ]` means optional.
- `{ ... }` means zero or more repetitions.
- Quoted symbols are literal tokens.
- `identifier`, `expression`, `statement` and `literal` are named grammar rules.

This is the proposed AS grammar subset. The parser may be implemented as recursive descent or another deterministic parser, provided it produces equivalent source-located syntax trees.


The following semantic aliases and lexical character classes are used by the grammar:

- `integerExpression` is any syntactically valid expression whose evaluated type must be INTEGER.
- `booleanExpression` is any syntactically valid expression whose evaluated type must be BOOLEAN.
- `fileIdentifier` is a STRING literal or a variable declared as STRING.
- `literal` is an INTEGER, REAL, CHAR, STRING, BOOLEAN or DATE literal.
- `anyCharacterExceptSingleQuoteOrNewline`, `anyCharacterExceptDoubleQuoteOrNewline` and `anyCharacterExceptNewline` are lexical character classes; they exclude the delimiters/newline characters named in their identifiers.
- The grammar's `newline` production matches the lexer's `NEWLINE` token, which normalises LF, CRLF and CR physical line endings.
- `functionCall` is an identifier followed by parentheses and zero or more arguments; semantic checking confirms that it names a function, not a procedure.


## 2.1 Core lexical grammar

```ebnf
identifier          ::= letter { letter | digit | "_" }

integerLiteral      ::= digit { digit }

realLiteral         ::= digit { digit } "." digit { digit }

constantNumericLiteral ::= [ "-" ] ( integerLiteral | realLiteral )

constantLiteral     ::= constantNumericLiteral | charLiteral
                      | stringLiteral | booleanLiteral | dateLiteral

charLiteral         ::= "'" oneCharacter "'"

stringLiteral       ::= "\"" { stringCharacter } "\""

booleanLiteral      ::= "TRUE" | "FALSE"

dateLiteral         ::= twoDigits "/" twoDigits "/" fourDigits

twoDigits           ::= digit digit

fourDigits          ::= digit digit digit digit

oneCharacter       ::= anyCharacterExceptSingleQuoteOrNewline

stringCharacter    ::= anyCharacterExceptDoubleQuoteOrNewline

literal             ::= integerLiteral | realLiteral | charLiteral
                      | stringLiteral | booleanLiteral | dateLiteral

letter              ::= "A" | ... | "Z" | "a" | ... | "z"

digit               ::= "0" | ... | "9"

comment             ::= "//" { anyCharacterExceptNewline }

newline             ::= NEWLINE


lineSeparators      ::= newline { newline }
```

Numeric tokens are unsigned. A negative numeric constant is represented by a separate `constantNumericLiteral` production that consumes an optional minus token followed by an INTEGER or REAL token; the lexer does not emit a signed-number token. In ordinary expressions, a leading minus is parsed by `unaryExpression`. This keeps negative constants distinct from arbitrary unary expressions and enforces the literal-only constant rule. The lexer should recognise a strict `dd/mm/yyyy` token as DATE before treating its slashes as division operators; the parser then validates the actual calendar date. The first release does not need non-Cambridge escape sequences inside CHAR or STRING literals.

## 2.2 Lexer-to-parser token contract

The EBNF is written in terms of source forms, while the parser consumes the lexer's token objects. The implementation must preserve this mapping; do not make the parser re-lex token text or infer token classes from display strings.

| Grammar item / source form | Lexer token type | Token value |
|---|---|---|
| `identifier` | `IDENTIFIER` | Original source spelling |
| `integerLiteral` | `INTEGER_LITERAL` | JavaScript Number representing the integer |
| `realLiteral` | `REAL_LITERAL` | JavaScript Number representing the decimal |
| `charLiteral` | `CHAR_LITERAL` | One Unicode code point as a string |
| `stringLiteral` | `STRING_LITERAL` | String contents without surrounding quotes |
| `booleanLiteral` | `BOOLEAN_LITERAL` | Boolean `true` or `false` |
| `dateLiteral` | `DATE_LITERAL` | Original `dd/mm/yyyy` source string |
| Physical line ending | `NEWLINE` | Normalised line-feed marker |
| Word operators `DIV`, `MOD`, `AND`, `OR`, `NOT` | `OPERATOR` | Uppercase operator name |
| Symbol operators such as `←`, `+`, `<=` | `OPERATOR` | Operator spelling |
| Delimiters and separators | `PUNCTUATION` | Punctuation spelling |
| Reserved words | `KEYWORD` | Uppercase keyword name |
| End of source | `EOF` | `null` |

The lexer is responsible for classifying `TRUE` and `FALSE` as `BOOLEAN_LITERAL`, not `KEYWORD`; similarly, literal forms are emitted as their dedicated literal token types. Parser terminal matching must use token type plus value where appropriate. All tokens retain raw spelling and start/end source positions. Comments and ordinary whitespace do not produce tokens.

### Numeric representation boundary

The workshop implementation uses JavaScript binary64 numbers internally, so it must reject values that cannot be represented safely rather than silently rounding source literals:
- INTEGER literal magnitude must not exceed `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991). The sign is a separate unary-minus token, so the same magnitude limit applies to negative literals.
- REAL literals must convert to a finite number and must not underflow to zero when their source contains a non-zero digit.
- These are implementation safety/determinism limits, not additional Cambridge syntax rules. They must be shown in diagnostics and in the workshop's numeric-limits help.
- The interpreter must also check INTEGER results after arithmetic and input conversion; a mathematically integral result outside the safe range must produce a runtime diagnostic rather than silently lose precision. REAL arithmetic must reject non-finite results.


## 3. Program structure and declarations

```ebnf
program             ::= { newline } [ topLevelItem { lineSeparators topLevelItem } ]
                        { newline }

topLevelItem        ::= recordTypeDeclaration
                      | procedureDefinition
                      | functionDefinition
                      | statement

constantDeclaration ::= "CONSTANT" identifier "=" constantLiteral

variableDeclaration ::= "DECLARE" identifier ":" typeReference

typeReference       ::= scalarType
                      | arrayType
                      | identifier

scalarType          ::= "INTEGER" | "REAL" | "CHAR" | "STRING"
                      | "BOOLEAN" | "DATE"

arrayType           ::= "ARRAY" "[" bound ":" bound
                        [ "," bound ":" bound ] "]"
                        [ lineSeparators ] "OF" arrayElementType

arrayElementType    ::= scalarType | identifier

bound               ::= integerExpression

recordTypeDeclaration ::= "TYPE" identifier lineSeparators recordFieldDeclaration
                        { lineSeparators recordFieldDeclaration }
                        lineSeparators "ENDTYPE"

recordFieldDeclaration ::= "DECLARE" identifier ":" typeReference
```

Rules:
- One identifier per `DECLARE` statement.
- Array bounds must evaluate to integers; lower and upper bounds are inclusive.
- An array is fixed length and homogeneous. A 2D array has two declared index ranges.
- Record field names are unique within the record type.
- A constant's value must be one literal. Do not accept expressions, variables or another constant as the right-hand side.
- A declared record type can be used as a variable type, record field type or array element type.
- In this AS subset, an identifier used as a type must name a declared record type. Reject enumerated, pointer, set, class/object and other A2-only types.
- The 2027–2029 pseudocode guide §2.1 identifies six basic scalar types: INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE. Its §9.1 text-file syntax specifies a file identifier as a filename string literal or a STRING variable; it does not show DECLARE ... : FILE. However, the 2027–2029 AS syllabus §10.1 parenthetically lists ARRAY and FILE alongside the pseudocode data types. This is a terminology/syntax mismatch between the syllabus wording and the guide's concrete examples. Until an official Insert or further Cambridge clarification establishes a FILE declaration form, this workshop follows the concrete guide syntax: do not accept FILE as a declared scalar type, and keep FILE available as an ordinary identifier. Record this as an unresolved conformance question, not as proof that FILE is never called a data type.

## 4. Procedures and functions

```ebnf
procedureDefinition ::= "PROCEDURE" identifier "(" [ parameterList ] ")"
                        lineSeparators statementSequence lineSeparators "ENDPROCEDURE"

functionDefinition  ::= "FUNCTION" identifier "(" [ parameterList ] ")"
                        "RETURNS" typeReference
                        lineSeparators statementSequence lineSeparators "ENDFUNCTION"

parameterList       ::= parameter { "," parameter }

parameter           ::= [ "BYVAL" | "BYREF" ] identifier ":" typeReference

procedureCall       ::= "CALL" identifier [ "(" [ argumentList ] ")" ]

functionCall        ::= identifier "(" [ argumentList ] ")"

argumentList        ::= expression { "," expression }

returnStatement     ::= "RETURN" expression
```

Parameter passing semantics:
- Default mode is BYVAL.
- A BYVAL parameter receives a value copy.
- A BYREF parameter refers to the caller's variable and allows a procedure to modify it.
- If a BYVAL/BYREF marker is written before a parameter, that passing mode continues to following parameters until another marker is supplied. This matches the official guide's consecutive-parameter convention.
- BYREF is valid for procedure parameters only; reject BYREF in a function definition.
- A BYREF argument must be an assignable variable, array element or record field, not a calculated expression.
- A procedure call is a complete statement and uses `CALL`.
- A function call is an expression and must not use `CALL`.
- Procedure and function bodies must contain at least one statement, matching the guide notation `<statement(s)>`; an empty routine body is rejected.
- A function returns one value. Executing `RETURN` exits that function immediately.
- A RETURN statement outside a function is invalid.
- A function that finishes without returning a value must produce a clear runtime/semantic diagnostic.

Scope:
- Parameters and declarations inside a procedure/function are local to that call.
- Top-level declarations are global to the program.
- A local identifier may shadow a global identifier only if this behaviour is implemented consistently and the inspector clearly displays scope. Prefer warning on shadowing.
- Nested procedure/function definitions are not part of the initial AS grammar.

## 5. Statements

```ebnf
statementSequence  ::= statement { lineSeparators statement }

statement           ::= constantDeclaration
                      | variableDeclaration
                      | assignmentStatement
                      | inputStatement
                      | outputStatement
                      | ifStatement
                      | caseStatement
                      | forStatement
                      | repeatStatement
                      | whileStatement
                      | procedureCall
                      | returnStatement
                      | fileStatement

assignmentStatement ::= assignable "←" expression

inputStatement     ::= "INPUT" assignable

outputStatement    ::= "OUTPUT" expression { "," expression }

ifStatement        ::= "IF" booleanExpression "THEN" lineSeparators
                        statementSequence
                        [ lineSeparators "ELSE" lineSeparators statementSequence ]
                        lineSeparators "ENDIF"

caseStatement      ::= "CASE" "OF" identifier lineSeparators
                        caseBranch { lineSeparators caseBranch }
                        [ lineSeparators otherwiseBranch ]
                        lineSeparators "ENDCASE"

caseBranch         ::= caseValue ":" ( statement | lineSeparators statement )
                        { lineSeparators statement }

caseValue          ::= constantLiteral
                      | constantLiteral "TO" constantLiteral

otherwiseBranch    ::= "OTHERWISE" ":" ( statement | lineSeparators statement )
                        { lineSeparators statement }

forStatement       ::= "FOR" identifier "←" integerExpression
                        "TO" integerExpression
                        [ "STEP" integerExpression ]
                        lineSeparators statementSequence
                        lineSeparators "NEXT" [ identifier ]

repeatStatement    ::= "REPEAT" lineSeparators statementSequence
                        lineSeparators "UNTIL" booleanExpression

whileStatement     ::= "WHILE" booleanExpression lineSeparators
                        statementSequence
                        lineSeparators "ENDWHILE"

fileStatement      ::= openFileStatement
                      | readFileStatement
                      | writeFileStatement
                      | closeFileStatement

openFileStatement  ::= "OPENFILE" fileIdentifier "FOR"
                        ( "READ" | "WRITE" | "APPEND" )

readFileStatement  ::= "READFILE" fileIdentifier "," assignable

writeFileStatement ::= "WRITEFILE" fileIdentifier "," expression

closeFileStatement ::= "CLOSEFILE" fileIdentifier
```

Additional grammar notes:
- A CASE range must use compatible ordered values and includes both endpoints; validate the selector and range types.
- CASE branches are tested in source order; only the first matching branch runs. OTHERWISE, if present, is the final CASE branch.
- CASE branch bodies must contain at least one statement. The first statement may appear on the same line as the label or on the following line; subsequent statements continue on following lines. Empty branches are rejected by this workshop grammar. The general `statementSequence` rule requires one or more statements separated by one or more NEWLINE tokens. Blank lines and comment-only lines are accepted between top-level items, record fields, branch statements and block statements. Block terminators are preceded by one or more NEWLINE tokens. The parser must stop a branch body when it reaches the next case label, OTHERWISE or ENDCASE at the CASE nesting level; nested IF/CASE/loop constructs are parsed as complete statements before checking for the next branch. Indentation is preserved for display but is not the only way to determine branch boundaries.
- The identifier after NEXT is optional because the guide describes repeating it as good practice. If supplied, it should match the FOR control variable; the parser preserves it for a semantic/style diagnostic rather than rejecting it syntactically.
- FOR control variables and STEP values are INTEGER; STEP must not be zero.
- With a positive STEP, a starting value greater than the ending value skips the body; with a negative STEP, a starting value less than the ending value skips the body. The loop stops when the next increment would pass the ending value.
- INPUT targets must be assignable.
- OUTPUT accepts multiple comma-separated values in one statement. As a deterministic workshop display convention (not an extra Cambridge syntax rule), evaluate values from left to right, concatenate their text representations without inserting automatic separators, and end the statement with a newline; examples must include spaces explicitly in STRING literals.
- INPUT has no prompt argument. Any prompt text is displayed using a preceding OUTPUT statement.
- File identifiers are a string literal or a STRING variable.
- READFILE's destination must be STRING.

## 6. Assignable values and expressions

```ebnf
assignable          ::= identifier { arraySubscript | fieldAccess }

arraySubscript      ::= "[" integerExpression
                        [ "," integerExpression ] "]"

fieldAccess         ::= "." identifier

primaryExpression  ::= literal
                      | functionCall
                      | assignable
                      | "(" expression ")"

unaryExpression    ::= "-" unaryExpression
                      | primaryExpression

multiplicative     ::= unaryExpression
                        { ( "*" | "/" | "DIV" | "MOD" )
                          unaryExpression }

additive           ::= multiplicative
                        { ( "+" | "-" | "&" ) multiplicative }

relational         ::= additive
                        [ ( "=" | "<>" | "<" | ">" | "<=" | ">=" )
                          additive ]

notExpression      ::= "NOT" notExpression
                      | relational

andExpression      ::= notExpression { "AND" notExpression }

orExpression       ::= andExpression { "OR" andExpression }

expression         ::= orExpression
```

This precedence is the proposed parser baseline:
1. Parentheses, identifiers, array/record access and function calls.
2. Unary minus.
3. Multiplication, division, DIV and MOD.
4. Addition, subtraction and string concatenation.
5. Relational comparisons.
6. NOT.
7. AND.
8. OR.

The guide identifies the operators and recommends parentheses for complex expressions, but does not define every logical precedence relationship. This is the workshop's explicit, conventional parser rule: comparisons bind before NOT, NOT before AND, and AND before OR. Use parentheses in teaching examples whenever a compound expression could be misread. The chosen rule is a workshop implementation convention where the guide does not specify a complete logical precedence table.

## 7. Built-in functions

Implement the functions with their Cambridge signatures and type behaviour:

| Function | Input | Return | Required behaviour |
|---|---|---|---|
| `MID(s, start, length)` | STRING, INTEGER, INTEGER | STRING | Return the requested substring starting at one-based position |
| `RIGHT(s, count)` | STRING, INTEGER | STRING | Return the rightmost requested characters |
| `LENGTH(s)` | STRING | INTEGER | Return character count |
| `LCASE(c)` | CHAR | CHAR | Lowercase equivalent; otherwise unchanged |
| `UCASE(c)` | CHAR | CHAR | Uppercase equivalent; otherwise unchanged |
| `INT(x)` | REAL | INTEGER | Return integer part, not rounded value |
| `RAND(x)` | INTEGER | REAL | Return a value from zero inclusive to x exclusive |
| `EOF(file)` | virtual file identifier | BOOLEAN | TRUE when no lines remain, including an empty file |

The Insert is authoritative for functions supplied in a particular examination. The workshop should display signatures and usage guidance, not make students memorise them. Additional Insert-provided routines such as IS_NUM should be registered only after their exact signature and behaviour have been verified from the relevant official Insert; do not infer a signature from the function name.

## 8. Type and runtime rules

### 8.1 Values and assignment

- Keep INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE distinct.
- Require assignment values to match the declared type unless the official conventions explicitly permit a conversion.
- Do not silently convert a STRING to a number or a REAL to an INTEGER.
- DATE values are validated calendar dates, compared chronologically, and displayed in dd/mm/yyyy format; no date arithmetic is required in the first release.
- Division using `/` produces REAL, including when both operands are INTEGER.
- DIV returns an integer quotient; MOD returns the remainder. For negative operands, use truncation toward zero for DIV and define MOD as `a - (a DIV b) * b`, so the remainder has the dividend's sign. This is a deterministic runtime convention and must be covered by tests; exam examples should prefer non-negative operands unless the question specifies otherwise.
- INT returns the integer part by truncating toward zero; it does not round.
- RAND requires a positive integer argument and returns a value from zero inclusive to that argument exclusive; use a seeded generator during tests so results are reproducible.
- Reject division by zero and invalid type combinations with a source-located diagnostic.
- Identifiers are case-insensitive.
- Constants cannot be assigned after declaration.
- BOOLEAN values display as TRUE/FALSE. REAL output uses a stable decimal formatter that avoids binary floating-point artefacts and preserves at least one digit on both sides of the decimal point. CHAR and STRING output their character content.

### 8.2 Arrays and records

- Arrays are fixed-size and use their declared lower and upper bounds.
- An array index must evaluate to INTEGER and remain inside the declared range.
- All elements have the declared element type.
- A 2D array requires exactly two indices.
- Record field access must refer to a declared field and use the correct field type. Support chained access such as `Form[Index].YearGroup` and `Results[Row, Column].StockLevel` for arrays of records.
- Whole-array/whole-record assignment is allowed only when source and destination types/shapes match, consistent with the guide.

### 8.3 Control flow

- IF executes one branch.
- CASE checks branches in sequence; after the first matching branch, the CASE ends.
- FOR includes both bounds where the step reaches the end; a negative step is valid. A zero step is invalid, and a step moving away from the ending value causes the body to be skipped.
- REPEAT executes its body at least once; TRUE ends the loop.
- WHILE tests before executing the body and may execute zero times.
- A loop's execution count contributes to the run-step budget.

### 8.4 Text files

Use only virtual in-memory files:
- READ opens an existing virtual file for sequential reading.
- WRITE creates or replaces the virtual file contents.
- APPEND writes after existing contents.
- Only one mode is active per open handle.
- READFILE reads the next complete line into a STRING.
- EOF is TRUE when the next read would have no line, including an empty file.
- Each WRITEFILE call writes one line, using the same deterministic value formatter as OUTPUT.
- CLOSEFILE releases the open handle.
- Reject reads from a file not open in READ mode, writes to a file not open in WRITE/APPEND mode, and use of a closed handle.

## 9. Error categories

- **Syntax:** the source does not follow the grammar.
- **Semantic/type:** declarations, identifiers, data types, parameter modes or return usage are inconsistent.
- **Input:** a supplied value cannot be represented by the target type.
- **Run-time:** division by zero, out-of-bounds access, invalid file operation, missing return value, or execution limit exceeded.

Every error should retain the source line and column where it can be determined.

## 10. Grammar conformance tests

The test suite must include valid and invalid examples for every grammar family.

### Valid examples
- One declaration per variable and literal-only constants, including negative numeric literals.
- INTEGER/REAL/CHAR/STRING/BOOLEAN/DATE variables and valid DATE literals.
- CASE branches with the first statement on the same line as the colon.
- 1D and 2D arrays with lower bounds other than 1.
- Record type and array-of-record declarations, including array-element field access.
- Nested IF and CASE with OTHERWISE last.
- FOR with positive and negative STEP.
- REPEAT and WHILE.
- Procedures with default BYVAL and consecutive BYREF parameters.
- Functions with and without parameters.
- Function calls inside expressions.
- READ/WRITE/APPEND virtual text-file workflows.

### Invalid examples
- Grouped variable declarations.
- Expression or variable used as a constant value.
- Identifier begins with a digit or is a reserved keyword.
- Unterminated string/CHAR literal or CHAR with more than one character.
- REAL literal without a digit on one side of the decimal point.
- Missing ENDIF/ENDCASE/ENDWHILE/ENDPROCEDURE/ENDFUNCTION.
- NEXT identifier does not match FOR identifier.
- FOR uses STEP zero.
- OTHERWISE is not the final CASE branch.
- Invalid calendar date literal.
- BYREF in a function.
- Function called with CALL.
- Procedure used as an expression.
- RETURN outside a function.
- READFILE destination is not STRING.
- Wrong number/type/order of arguments.
- Array access has wrong number of indices or an invalid index type.

## 11. Runtime decisions and implementation tests

The following decisions separate Cambridge requirements from workshop-defined behaviour.

### 11.1 Operator precedence

Cambridge explicitly states that multiplication and division have higher precedence than addition and subtraction. It lists relational and logical operators and advises parentheses for complex expressions, but does not publish a complete precedence table for all relational/logical combinations.

Workshop parser convention:
1. Parentheses, literals, identifiers, array/record access and function calls.
2. Unary minus.
3. `*`, `/`, `DIV`, `MOD`.
4. `+`, `-`, `&`.
5. One relational operator: `=`, `<>`, `<`, `>`, `<=`, `>=`.
6. `NOT`.
7. `AND`.
8. `OR`.

This is an explicit workshop convention, not a claim about a Cambridge-mandated logical precedence. Chained relational comparisons are rejected unless parenthesised as separate comparisons. Teaching examples should parenthesise compound Boolean expressions.

### 11.2 DIV and MOD, including negative operands

Cambridge defines DIV as the integer quotient and MOD as the remainder, but the guide does not spell out a negative-operand rounding convention. The workshop chooses truncation toward zero:
- `q = trunc(a / b)`
- `r = a - q * b`
- Therefore `a = q * b + r`, and a non-zero remainder has the sign of the dividend.
- Division by zero is a run-time error.

This is a documented workshop convention, not an additional Cambridge rule. Acceptance tests must cover all sign combinations: (-7, 3), (7, -3), (-7, -3), and (7, 3).

### 11.3 INPUT validation

INPUT always targets an assignable variable or element. Parse the entered text according to the target's declared type; do not silently coerce malformed values:
- INTEGER: optional leading sign followed by one or more decimal digits; reject fractional text and trailing characters.
- REAL: optional leading sign and digits on both sides of the decimal point; reject locale commas and trailing characters.
- CHAR: exactly one Unicode code point.
- STRING: preserve the entered text, including an empty value if the UI allows it.
- BOOLEAN: accept TRUE or FALSE case-insensitively; reject all other values.
- DATE: require a valid calendar date in the format explicitly configured for the task; default to dd/mm/yyyy. Do not infer month/day order from the user's locale.

A failed conversion reports an input error at the INPUT statement and allows the user to correct the value; it must not mutate the target variable.

### 11.4 OUTPUT and WRITEFILE formatting

Cambridge demonstrates comma-separated OUTPUT values and states that text-file lines are read/written as strings. It does not define a universal console newline policy or a complete REAL display formatter.

Workshop convention:
- Evaluate OUTPUT expressions from left to right.
- Concatenate their rendered values without automatic separators; spaces must be included explicitly in STRING literals.
- Each OUTPUT statement appends exactly one line terminator.
- STRING and CHAR render as their character content; BOOLEAN renders as uppercase TRUE/FALSE; DATE uses the task's configured format; INTEGER uses base-10 digits.
- REAL uses locale-independent decimal notation without binary floating-point artefacts and retains at least one fractional digit (for example, 3.0).
- WRITEFILE accepts a STRING value and writes exactly one line. Numeric values must be converted explicitly using a method supplied by the task/Insert rather than silently formatted by the runtime.

These are predictable workshop conventions, not claims that Cambridge requires a particular screen formatter.

### 11.5 Debugger stepping and execution limits

- A source step executes one complete simple statement. A compound statement (IF, CASE, FOR, REPEAT, WHILE) enters its body and advances through its contained statements; loop conditions and control transitions appear as trace events.
- A procedure call is one call-entry event, followed by statement-level stepping inside the procedure; RETURN is a distinct event that resumes the caller.
- Expression evaluation is atomic in the first release; a later expression-level debugger may be added without changing language semantics.
- Set statement, call-depth and wall-clock limits from measured tests. Never run unbounded student code on the UI thread.

### 11.6 Remaining validation gate

Before parser implementation, turn every rule above into tests, verify every grammar production has at least one positive and negative case, and inspect ambiguous DATE-versus-division token sequences. After parser implementation, execute all 31 end-to-end vectors and add further vectors for the cases listed above.

**Implementation gate:** do not write the lexer/parser/runtime until the grammar, semantics and test cases have been checked against the official guide and the chapter notes.

## 12. Official guide cross-reference

| Official guide section | Covered by this grammar | Boundary |
|---|---|---|
| 1 — Exam pseudocode presentation | 1.1–1.4 | Keywords, identifiers, comments, indentation and line locations |
| 2 — Variables, constants and data types | 1, 2.1, 3, 6, 8 | AS scalar types and literal-only constants |
| 3 — Arrays | 3, 6, 8.2 | Fixed-length 1D/2D arrays, explicit bounds and array access |
| 4 — User-defined types | 3, 6, 8.2 | Record types and field access only; exclude A2 enumerated/pointer/set types |
| 5 — Common operations | 5–8 | INPUT/OUTPUT, arithmetic, relational/Boolean operators, strings and numeric functions |
| 6 — Selection | 5 | IF, nested IF, CASE, ranges and OTHERWISE |
| 7 — Iteration | 5, 8.3 | FOR/STEP/NEXT, REPEAT/UNTIL and WHILE/ENDWHILE |
| 8 — Procedures and functions | 4 | CALL, RETURN, parameters, BYVAL and BYREF |
| 9.1 — Text-file handling | 5, 7, 8.4 | READ/WRITE/APPEND, READFILE, WRITEFILE, EOF and CLOSEFILE |
| 9.2 — Random-file handling | Excluded | A2 file organisation/access; not required for Paper 2 |
| 10 — Object-oriented programming | Excluded | A2 methods, properties, constructors and inheritance; not required for Paper 2 |

The syllabus boundary is checked against the 2027–2029 9618 syllabus, not older versions. Paper 2 is Sections 9–12. Section 9 also requires algorithm design from structured English/flowcharts, identifier tables and stepwise refinement; Section 10 includes records, 1D/2D arrays, bubble sort, linear search and text files; Section 11 requires programming constructs and structured programming; Section 12 adds life-cycle, design, testing and maintenance knowledge. These skill requirements must be covered in the Paper 2 notes and algorithm practice even where they do not introduce new parser tokens. The syllabus §10.1 lists FILE among pseudocode data types, but the guide's text-file syntax only demonstrates a filename literal or STRING variable; this remains an explicit unresolved syntax issue. The current AS syllabus explicitly states that candidates are not required to write pseudocode for stack, queue or linked-list implementations. The syllabus §10.1 / guide §2.1 FILE terminology discrepancy is tracked above and in pseudocode-paper2-conformance-audit.md.

## 13. Manual validation against the completed chapter notes

The grammar has been manually cross-checked against the current Section 9–12 note examples and the original test vectors.

- Section 10 examples require 1D/2D arrays, arrays of records, chained field access (for example `Students[Index].Score`), record assignment, text-file operations, EOF loops and Insert-provided string functions. These forms are represented in the grammar.
- Section 11 examples require declarations, literal-only constants, INPUT/OUTPUT, nested IF, CASE branches with a statement on the same line as the label, FOR/STEP/NEXT, REPEAT/UNTIL, WHILE/ENDWHILE, procedures, functions, CALL, RETURN, BYVAL and BYREF. These forms are represented in the grammar.
- Section 12 modular examples require procedure calls, BYREF parameters and functions returning values. These forms are represented in the grammar.
- Section 9 flowcharts/structured English are learning representations, not executable pseudocode syntax; they remain outside the interpreter.
- Section 10's ADT explanations may mention NULL/pointers conceptually. Pointer/NULL syntax and ADT implementation pseudocode are excluded from the AS interpreter because they are not current AS Paper 2 requirements.
- A scan of the four chapter Markdown files found no remaining grouped variable declarations. The 14 grouped declarations previously found in Section 10 were split into one declaration per identifier.
- This is a manual grammar-to-source audit, not an executed parser test. The parser implementation must later run the concrete vectors and add regression tests for every syntax form above.



## Configurable DATE literal format (lexer API)

The grammar's canonical DATE example remains `dd/mm/yyyy`. Where a question explicitly states another numeric DATE format, the editor/parser must call `PseudocodeLexer.lex(source, { dateFormat: "..." })`. The format must contain `dd`, `mm` and `yyyy` exactly once, in any order, separated consistently by `/`, `-` or `.`; the default is `dd/mm/yyyy`. This is a configurable lexical rule, not a claim that all forms are always interchangeable in an exam. Never infer the date format from a candidate's locale. The configured format is validated as a real Gregorian date before emitting DATE_LITERAL.


## Exam-style keyword casing diagnostics

Cambridge examples present keywords in uppercase. The lexer remains case-insensitive for a forgiving editor, but `PseudocodeLexer.lintStyle(source, options)` returns non-blocking `STYLE_KEYWORD_UPPERCASE` warnings for keyword spellings whose original source form is not uppercase. Do not turn this convention into a parse error. Preserve the original token `raw` spelling and identifier spelling for display.

- The style linter also reports `STYLE_IDENTIFIER_MIXED_CASE` for multi-character identifiers that are entirely uppercase or entirely lowercase. It accepts names containing both cases and exempts one-character conventional identifiers. This warning never changes identifier identity or parsing.

- The style linter exempts the guide-defined uppercase function names `RIGHT`, `LENGTH`, `MID`, `LCASE`, `UCASE`, `INT`, `RAND` and `EOF` from identifier-case warnings. They remain ordinary identifier tokens for function-call parsing. Any additional function supplied in an exam Insert should be registered by the caller if it requires a style exemption.


### Procedure-call form shown in the guide's examples

The guide's general call templates show parentheses, including `CALL Name()` for a zero-parameter procedure. Its formatted CASE example also writes `CALL Beep` without parentheses. To accept both the formal template and the explicit example, the parser accepts `CALL Name`, `CALL Name()` and `CALL Name(arguments)`. A no-parentheses call has zero arguments; semantic analysis must still verify that the named procedure exists and has no required parameters.


### Optional identifier after NEXT

The guide's FOR template shows `NEXT <identifier>`, then explicitly describes repeating the identifier as *good practice*. Accordingly, the parser accepts both `NEXT` and `NEXT <identifier>`. If present, the identifier is preserved in the AST so a future semantic/style diagnostic can compare it with the FOR control variable; its absence is not a syntax error.


## Current implementation status — 4 December 2026

The grammar remains a design aid, not a replacement for the official Cambridge guide. The current workshop has an implemented lexer, parser and static semantic analyser. Direct suites now pass: lexer **77/77**, parser **115/115**, semantic analyser **122/122**. Routine/interprocedural file lifecycle is statically analysed, including STRING filename parameter binding, nested calls, BYVAL/BYREF reassignment and recursive-call widening.

The PR01–PR68 production map remains the authoritative conformance backlog; a passing 111-case parser suite is not proof that every production has an independent positive/negative test. Runtime execution, virtual files, actual I/O, debugger and UI remain unimplemented. The FILE-vs-STRING wording mismatch remains unresolved.


## Latest verified parser test status — 4 December 2026

- Lexer: **81/81** direct tests.
- Parser: **123/123** direct tests.
- Semantic analyser: **122/122** direct tests.
- Latest Sections 9–12 text-fence integration: 210 fences = 167 complete programs, 13 standalone expressions, 3 expression lists, and 27 excluded schematic/incomplete/non-source blocks.
- Additional parser tests cover blank/comment-only separators between IF clauses and CASE branches, loop terminators, literal/variable CLOSEFILE operands, array/record-field READFILE destinations, and optional NEXT identifiers.
- This remains a workshop implementation; PR01–PR68 still has partial/indirect rows and is not certified exhaustive.


## CASE branch line-separator fix — 4 December 2026

The parser now accepts the first statement in a CASE branch or OTHERWISE branch on the line after its colon. Blank lines and comment-only lines between the colon and first statement are also accepted. Four parser regressions cover both branch types. Current direct suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122** (**314/314** total).


## Expression precedence and associativity regressions — 4 December 2026

Added five parser tests asserting multiplication binds more tightly than addition, subtraction is left-associative, NOT binds less tightly than relational comparison, AND binds more tightly than OR, and unparenthesised chained relational comparisons are rejected. These tests directly exercise the documented workshop precedence convention; they do not imply Cambridge mandates the full logical precedence table.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **122/122** (**326/326** total, zero failures). Tests were executed in an isolated JavaScript runtime from fetched committed source, not CI.
