# Paper 2 pseudocode production-to-test traceability

**Branch:** `cs/pseudocode-workshop`  
**Purpose:** Map every named EBNF production to its implementation path and current test evidence without overstating completeness.

## Current verified baseline

- Grammar: 68 named productions.
- Lexer suite: **83/83** latest recorded CI tests.
- Parser suite: **128/128** latest recorded CI tests.
- Static semantic suite: **198/198** latest recorded CI tests (tracked separately from grammar production coverage).
- Four-chapter syntax integration: latest recorded extraction is 214 text fences = 170 complete programs, 13 standalone expressions, 3 expression lists, and 28 deliberately schematic/incomplete/non-source teaching blocks.
- The parser is syntax-only. This matrix does not prove type correctness, runtime behaviour, algorithm correctness or full Paper 2 syllabus coverage.
- “Direct” means a named test specifically exercises the production or its central construct. “Indirect” means the production is exercised through a containing production. “Partial” means at least one important positive/negative path remains to be added.

## Production traceability

| PR | Production | Implementation | Current test evidence | Coverage note |
|---|---|---|---|---|
| PR01 | `identifier` | Lexer identifier scanner | identifier with underscore and digits; mixed-case spelling preserved; accented identifiers rejected | Direct lexical tests |
| PR02 | `integerLiteral` | Lexer integer scanner | maximum safe INTEGER accepted; unsafe INTEGER rejected | Direct lexical tests |
| PR03 | `realLiteral` | Lexer REAL scanner | REAL without fractional digit rejected; overflow/underflow rejected | Direct lexical tests |
| PR04 | `constantNumericLiteral` | Parser parseConstantLiteral | negative INTEGER and REAL constants accepted; minus remains unary token in general expressions | Direct parser tests |
| PR05 | `constantLiteral` | Parser parseConstantLiteral | STRING/BOOLEAN/CHAR/DATE constants accepted; expression value rejected | Direct parser tests |
| PR06 | `charLiteral` | Lexer CHAR scanner | single and Unicode code-point CHAR; empty/multiple CHAR rejected | Direct lexical tests |
| PR07 | `stringLiteral` | Lexer STRING scanner | empty STRING accepted; unterminated STRING rejected | Direct lexical tests |
| PR08 | `booleanLiteral` | Lexer BOOLEAN token classification | TRUE/FALSE are BOOLEAN_LITERAL; Boolean constants parse | Direct lexer/parser tests |
| PR09 | `dateLiteral` | Lexer date scanner/calendar validator | valid leap DATE; invalid calendar/year zero; configured formats | Direct lexical tests |
| PR10 | `twoDigits` | DATE format validation | day/month components in configured formats; short day/month widths do not become DATE tokens | Direct DATE-width lexical regression |
| PR11 | `fourDigits` | DATE format validation | four-digit year component; five-digit year does not become a DATE token; year zero rejected | Direct DATE-width lexical regression |
| PR12 | `oneCharacter` | Unicode CHAR validation | one Unicode code point accepted; multiple rejected | Direct lexical tests |
| PR13 | `stringCharacter` | STRING body scanner | empty STRING; apostrophe accepted as ordinary STRING content; quote/newline termination cases | Direct lexical tests |
| PR14 | `literal` | Parser literal and primary-expression handling | constant literals and standalone expressions | Direct/indirect parser tests |
| PR15 | `letter` | ASCII identifier-start predicate | letter-starting identifier accepted; accented start rejected | Direct lexical tests |
| PR16 | `digit` | ASCII numeric predicate | `0` and `9` accepted as INTEGER token starts; Arabic-Indic and full-width numerals rejected | Direct lexical boundary tests through public tokenizer; helper remains private |
| PR17 | `comment` | Lexer // comment handling | comments ignored; CR-only comment termination | Direct lexical tests |
| PR18 | `newline` | Lexer newline normalisation | LF/CRLF/CR and source-position tests | Direct lexical tests |
| PR19 | `lineSeparators` | Parser newline-aware statement sequences | blank/comment separators between statements, IF/CASE clauses and loop terminators; CASE branch/OTHERWISE first statement may follow colon on next line; assignment, ARRAY-bound, procedure-parameter and built-in-argument continuations | Direct parser tests; line-wrap positions are implementation robustness beyond the guide's general continuation-line formatting note, not explicit grammar mandates |
| PR20 | `program` | Parser parseProgram | empty program; unexpected top-level token rejected; chapter integration | Direct parser/integration tests |
| PR21 | `topLevelItem` | Parser parseTopLevelItem | declarations, routines and executable statements | Direct: mixed top-level declaration/routine/statement dispatch test |
| PR22 | `constantDeclaration` | Parser parseConstantDeclaration | literal constants accepted; expression constants rejected | Direct parser tests |
| PR23 | `variableDeclaration` | Parser parseVariableDeclaration | all six scalar types parse | Direct parser tests |
| PR24 | `typeReference` | Parser parseTypeReference | scalar, array and declared-record types | Direct: named record type references in routine parameters and function return types; scalar/array cases also covered |
| PR25 | `scalarType` | Parser scalar type branch | all six scalar types parse | Direct parser tests |
| PR26 | `arrayType` | Parser parseArrayType | 1D/2D arrays; missing OF, nested and 3D arrays rejected | Direct parser tests; reversed bounds are a separate semantic check |
| PR27 | `arrayElementType` | Parser parseArrayElementType | scalar/record element forms; nested ARRAY rejected | Direct/indirect parser tests |
| PR28 | `bound` | Parser expression parsing for bounds | expression and identifier bounds parse; integer-only constraint is semantic | Direct syntax test; semantic pending |
| PR29 | `recordTypeDeclaration` | Parser parseRecordTypeDeclaration | record type and fields parse; empty record rejected | Direct parser tests |
| PR30 | `recordFieldDeclaration` | Record field declaration loop | record field declarations parse | Direct: multiple independently typed record fields in one declaration |
| PR31 | `procedureDefinition` | Parser parseProcedureDefinition | non-empty procedure; empty body and malformed parameter colon rejected; parameter modes | Direct parser tests |
| PR32 | `functionDefinition` | Parser parseFunctionDefinition | function return type and RETURN; empty body and missing RETURNS rejected | Direct parser tests |
| PR33 | `parameterList` | Parser parseParameterList | mode continuation; trailing comma rejected | Direct parser tests |
| PR34 | `parameter` | Parser parameter loop | BYVAL/BYREF/default mode representation | Direct parser test |
| PR35 | `procedureCall` | Parser parseProcedureCall | CALL P, CALL P(), CALL P(args), exact guide CALL Beep | Direct parser tests |
| PR36 | `functionCall` | Parser primary-expression call branch | function call in expression; standalone built-in call | Direct parser tests |
| PR37 | `argumentList` | Parser parseArgumentList | trailing, leading and doubled function/procedure argument commas rejected | Direct parser tests |
| PR38 | `returnStatement` | Parser parseReturnStatement | function definition and RETURN; bare RETURN without value rejected | Direct parser tests; return path/type semantic separate |
| PR39 | `statementSequence` | Parser parseStatementSequence | multi-statement blocks and newline/terminator checks | Direct/indirect parser tests |
| PR40 | `statement` | Parser parseStatement dispatch | all statement families used across suite | Broad indirect coverage |
| PR41 | `assignmentStatement` | Parser parseAssignmentStatement | scalar/whole aggregate assignment; 2D array and array-of-record field targets; array slice rejected | Direct parser tests |
| PR42 | `inputStatement` | Parser parseInputStatement | INPUT accepts record field target; missing target rejected | Direct parser tests |
| PR43 | `outputStatement` | Parser parseOutputStatement | comma-separated values; trailing comma and missing expression rejected | Direct parser tests |
| PR44 | `ifStatement` | Parser parseIfStatement | nested IF/ELSE; missing THEN/ENDIF and duplicate ELSE rejected | Direct parser tests |
| PR45 | `caseStatement` | Parser parseCaseStatement | same-line statements, ranges, OTHERWISE, guide CASE example; missing ENDCASE rejected | Direct parser tests |
| PR46 | `caseBranch` | CASE branch loop | same-line statement and empty branch rejection | Direct parser tests |
| PR47 | `caseValue` | Parser parseCaseValue | single labels and inclusive ranges | Direct parser test; SEM008 tests verify selector/range type and lower-to-upper ordering |
| PR48 | `otherwiseBranch` | OTHERWISE body handling | OTHERWISE must be final; non-final branch rejected | Direct parser test |
| PR49 | `forStatement` | Parser parseForStatement | STEP, bare NEXT, NEXT identifier, missing NEXT | Direct parser tests; loop execution semantics pending |
| PR50 | `repeatStatement` | Parser parseRepeatStatement | REPEAT/UNTIL syntax; missing UNTIL rejected | Direct parser tests; at-least-once runtime behaviour pending |
| PR51 | `whileStatement` | Parser parseWhileStatement | WHILE/ENDWHILE syntax; missing ENDWHILE rejected | Direct parser tests; pre-condition execution pending |
| PR52 | `fileStatement` | Parser file-statement dispatch | text-file operations; invalid OPENFILE mode | Direct/indirect parser tests |
| PR53 | `openFileStatement` | Parser parseOpenFileStatement | string literal and variable file identifiers; invalid/missing mode and missing filename rejected | Direct parser tests |
| PR54 | `readFileStatement` | Parser parseReadFileStatement | full guide file example; non-assignable and missing destinations rejected | Direct parser tests |
| PR55 | `writeFileStatement` | Parser parseWriteFileStatement | WRITEFILE file identifier and expression; missing data expression rejected | Direct parser tests |
| PR56 | `closeFileStatement` | Parser parseCloseFileStatement | missing file identifier rejected | Direct parser test |
| PR57 | `assignable` | Parser parseAssignable | record field, 2D array element and array-of-record field targets; slice assignment rejected | Direct parser tests |
| PR58 | `arraySubscript` | Array access parsing | 2D access; 3D access rejected | Direct parser tests |
| PR59 | `fieldAccess` | Dot-field access parsing | record field and chained array-of-record field access | Direct parser tests |
| PR60 | `primaryExpression` | Parser parsePrimaryExpression | literal, function call, field access, parenthesised expression | Direct parser tests |
| PR61 | `unaryExpression` | Parser parseUnaryExpression | general unary minus and negative constants | Direct parser tests |
| PR62 | `multiplicative` | Parser parseMultiplicativeExpression | multiplication precedence; DIV/MOD associativity | Direct parser tests |
| PR63 | `additive` | Parser parseAdditiveExpression | subtraction associativity and concatenation examples | Direct/indirect parser tests |
| PR64 | `relational` | Parser parseRelationalExpression | chained comparisons rejected | Direct parser test |
| PR65 | `notExpression` | Parser parseNotExpression | NOT before AND | Direct parser test |
| PR66 | `andExpression` | Parser parseAndExpression | AND precedence over OR | Direct parser test |
| PR67 | `orExpression` | Parser parseOrExpression | OR precedence and Boolean conditions | Direct parser tests |
| PR68 | `expression` | Parser parseExpression | conditions, expression lists, precedence, missing operands | Broad direct parser coverage |

## Separate semantic/runtime gate

The PR matrix is syntax-oriented. SEM01–SEM53 remain separate acceptance requirements for type checking, compatible assignment and array/record shape; numeric semantics; loop execution; CASE matching; routine resolution/arity/parameter modes/return paths; built-in signatures; typed INPUT; text-file lifecycle; DATE propagation; and the unresolved FILE declaration wording.

The semantic analyser is a static checker, not an interpreter. No runtime behaviour is claimed as passing.

## Next audit priorities

1. Map each PR row to exact automated test names or document why a separate negative test is not meaningful.
2. Expand lexical tests for string-body edge cases and grammar-helper boundaries where required.
3. Add parser tests for malformed parameter/argument lists, malformed file statements and any uncovered CASE/loop edge.
4. Keep semantic/runtime tests separate from syntax tests and do not mark them complete until executable.
5. Re-run chapter integration after every parser change and manually inspect any newly rejected complete pseudocode example.


## Latest test update — 4 December 2026

The parser suite now has 80 passing cases and the lexer suite 72 passing cases. Recent additions target blank/comment-only separators, malformed parameter/argument lists, non-assignable targets, missing field identifiers, missing expression operands and newline-crossing STRING literals. The traceability map remains conservative: some helper productions are exercised indirectly, and semantic/runtime cases are not part of these parser/lexer counts.


DATE lexer coverage now includes uppercase and mixed-case format tokens, dot separators, inconsistent-separator rejection and repeated-component rejection. Parser option propagation is tested. Latest direct suites: lexer **77/77**, parser **81/81**.


## Semantic analyser source traceability — 4 December 2026

- Implementation: pseudocode-semantic-analyser.js.
- Direct tests: pseudocode-semantic-tests.js, **62/62** passing.
- Design: pseudocode-semantic-analysis-design.md.
- Requirement status: pseudocode-semantic-coverage.md maps SEM01–SEM53.
- File lifecycle and runtime execution remain explicitly unimplemented.


Top-level file lifecycle static analysis is now included in pseudocode-semantic-analyser.js and covered by pseudocode-semantic-tests.js. Direct suite: **77/77**. Routine/interprocedural file state and runtime file I/O remain pending.


## Latest verified checkpoint — 4 December 2026

- Lexer: **77/77** direct tests passing.
- Parser: **105/105** direct tests passing.
- Semantic analyser: **120/120** direct tests passing, including FILECALL01–FILECALL29 for routine/interprocedural file lifecycle and filename identity.
- Four-chapter parser integration rerun: 210 text fences = 167 complete programs, 13 standalone expressions, 3 expression lists and 27 excluded non-source/incomplete blocks.
- These results do not establish exhaustive PR01–PR68 coverage. The map remains conservative: direct, indirect and partial statuses are distinct, and untested production-level positive/negative cases remain backlog.
- Runtime, virtual files, real I/O, debugger and execution UI remain unimplemented.


Return-flow regression update: the semantic suite has since expanded beyond 97/97; see the latest conformance audit below. Parser/lexer counts in this historical checkpoint are superseded.


## Latest conformance audit — 4 December 2026

The exact parser regression suite now has **88/88** passing tests after adding named negative cases for unexpected top-level tokens, missing ARRAY OF, empty record declarations, missing IF THEN, duplicate ELSE, missing REPEAT UNTIL, and missing WHILE ENDWHILE. These directly improve evidence for PR19, PR20, PR26, PR29, PR44, PR50 and PR51.

The semantic suite now has **110/110** passing tests. Additional checks reject reversed constant array bounds, wrong procedure/function arity, and filename identity assumptions for computed STRING expressions. Lexer remains **77/77**. Total direct suite: **275/275**.

Chapter integration currently stands at 212 text fences: 169 complete programs, 13 standalone expressions, 3 expression lists and 27 excluded non-source/incomplete blocks. The PR01–PR68 table remains an evidence map, not an exhaustive certification; helper productions and some positive/negative combinations still need explicit coverage.


## Latest verified direct-source status — 4 December 2026

- Lexer: **77/77**.
- Parser: **88/88**.
- Semantic analyser: **110/110**.
- Total: **302/302** direct tests.
- Four-chapter integration: 212 text fences = 169 complete programs, 13 expressions, 3 expression lists, 27 excluded non-source/incomplete blocks.
- New parser negatives cover unexpected top-level input, missing ARRAY OF, empty record, missing IF THEN, duplicate ELSE, missing REPEAT UNTIL and missing WHILE ENDWHILE.
- New semantic cases cover reversed array bounds, routine-call arity, and conservative handling of computed STRING filename values.
- PR01–PR68 remains a conformance backlog; selected rows have stronger negative evidence, but not every production has a separate independent positive/negative pair.
- No CI result, production merge, deployment or runtime execution is claimed.


## Additional malformed-statement regression update — 4 December 2026

Added ten parser negatives covering missing OPENFILE mode, missing OPENFILE filename, missing READFILE destination, missing WRITEFILE expression, missing CASE terminator, missing function RETURNS, malformed procedure parameter colon, missing INPUT target, missing OUTPUT expression and missing ARRAY element type. This improves negative evidence for PR26, PR31, PR32, PR42, PR43, PR45, PR52–PR55. Current direct suites: lexer **77/77**, parser **98/98**, semantic analyser **110/110** (**285/285** total).

The PR01–PR68 matrix remains partial where its row explicitly says partial or indirect; this test expansion does not convert the entire matrix into a conformance certificate.


## Assignment-target conformance expansion — 4 December 2026

Added three parser tests for two-dimensional array-element assignment, array-of-record field assignment, and whole-array/record assignment targets. Added three semantic tests for rejecting assignment to CONSTANT, rejecting whole-array assignment with incompatible element types, and accepting array-of-record field assignment.

Latest direct suites: lexer **77/77**, parser **101/101**, semantic analyser **113/113** (**291/291** total). This strengthens PR41/PR57 and the separate aggregate assignment semantic gate; it does not complete every assignment/assignable edge case.


## REPEAT and CASE semantic-flow update — 4 December 2026

Added CASE alias-merge tests for agreeing and disagreeing branch values. REPEAT file-flow now accounts for the mandatory first iteration and a possible subsequent iteration, except when UNTIL is literal TRUE. Added three regressions for known filename assignment, safe repeated open/close, and possible double-open. Semantic suite: **120/120**; parser: **101/101**; lexer: **77/77** (**298/298** total).


## Branch-sensitive BYREF filename regression update — 4 December 2026

Routine parameter alias bindings are now stored in the abstract file state, so branch cloning/merging applies to BYREF filename changes as well as open-file modes and local filename values. This fixes cross-branch alias leakage. Added two tests for one-branch reassignment (must become uncertain) and matching reassignment on both branches (remains definite).

Latest direct suites: lexer **77/77**, parser **101/101**, semantic analyser **120/120** (**298/298** total). This is static analysis; arbitrary computed STRING values remain unresolved.


## Argument-list and RETURN negative cases — 4 December 2026

Added four parser tests for leading and doubled procedure-call argument commas, leading function-call argument comma, and RETURN without a value. PR37 now has direct trailing/leading/doubled comma rejection coverage; PR38 has direct missing-value rejection. Current direct suites: lexer **77/77**, parser **105/105**, semantic analyser **120/120** (**302/302** total).


## Latest parser integration and separator/file-target coverage — 4 December 2026

Added six parser tests for blank/comment-only separators between IF clauses and CASE branches, blank/comment separators before loop terminators, CLOSEFILE literal and variable operands, READFILE array-element and record-field destinations, and optional NEXT identifier preservation. Current direct suites: lexer **77/77**, parser **111/111**, semantic analyser **120/120**.

Re-ran the current Sections 9–12 text fences: 210 total = 167 complete programs, 13 standalone expressions, 3 expression lists and 27 schematic/incomplete/non-source blocks. All 183 complete programs/expressions parse; the 27 excluded blocks are not candidate source programs. This supersedes the earlier 212-fence count from the prior extraction method. PR01–PR68 remains a partial/indirect conformance matrix.


## CASE range semantic validation — 4 December 2026

Added semantic regressions proving CASE range endpoints must match the selector type and the lower endpoint cannot exceed the upper endpoint. PR47's range typing/order semantic gap is now directly tested in the workshop analyser (SEM008). Current direct suites: lexer **77/77**, parser **111/111**, semantic analyser **122/122** (**310/310** total). This is static validation, not CASE runtime matching.


## CASE branch line-separator conformance — 4 December 2026

Fixed a parser/grammar mismatch: CASE branch and OTHERWISE bodies may begin on the line after the colon, as specified by the workshop grammar. The parser now skips newline tokens before parsing the first body statement. Added four regressions covering next-line statements and blank/comment lines for both branch types.

Current direct suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122** (**314/314** total). PR19 now has direct evidence for these wrapped CASE clauses; this does not certify every possible multiline expression layout.


## Direct production evidence refinement — 4 December 2026

Added three named parser tests to strengthen the formerly indirect rows:
- PR21: one program exercises the top-level dispatcher across a record declaration, procedure, function, variable declaration and executable OUTPUT statement.
- PR24: declared record types are parsed in procedure parameter and function return positions, asserting the AST uses NamedType and preserves the declared name.
- PR30: a record with three independently typed fields is parsed and its field sequence asserted.

The parser suite now passes **118/118**. Lexer remains **77/77** and semantic analyser **122/122**. PR10, PR11, PR13 and PR16 remain intentionally classified as indirect because twoDigits, fourDigits, stringCharacter and digit are lexical helper predicates/scanner internals rather than independent source-level productions; their behavior is exercised through complete DATE, STRING and numeric-token cases. This is an explicit testability qualification, not a missing user-facing syntax feature. Total direct suites: **317/317**.


## DATE-width and quoted-literal lexical boundaries — 4 December 2026

Added four named lexer regressions: short day/month components do not form a DATE token; a five-digit year does not form a DATE token; apostrophes are ordinary content inside a double-quoted STRING; and a double quote is accepted as the single character inside a CHAR literal. PR10, PR11 and PR13 now have direct source-level lexical evidence. PR16 remains indirect because the digit predicate is a scanner helper exercised by INTEGER/REAL token tests.

Latest direct-source suites: lexer **81/81**, parser **118/118**, semantic analyser **122/122** (**321/321** total; zero failures). The parser and semantic counts are unchanged. Tests were executed from fetched committed source in an isolated JavaScript runtime, not CI.


## Consolidated current direct-source status — 4 December 2026 (supersedes earlier totals in this file)

Latest test source inventory: **81 lexer cases + 123 parser cases + 167 semantic-analyser cases = 371 named direct cases**. The latest recorded execution in `pseudocode-paper2-conformance-audit.md` is 81/81, 123/123 and 167/167 respectively. Earlier 321/321 and 317/317 totals in this traceability document are historical and superseded.

The 68-production map remains an evidence/coverage matrix, not a complete conformance certificate. Some productions are explicitly indirect or partial; the test count must not be used as a substitute for row-by-row review. Static semantic analysis does not execute the program. Runtime execution, virtual files, real I/O, file-content persistence, EOF cursor behaviour, worker, debugger and UI remain unimplemented.


## Exact named-test traceability audit — 4 December 2026

This appendix makes the automated evidence discoverable by exact test name. Names below are taken from the committed lexer, parser and semantic test files. “Supporting” means the test exercises part of a production or its surrounding context; it is not a claim that the complete production has an independent positive/negative pair. Semantic tests do not replace parser tests, and runtime-only behaviour remains pending.

| PR | Named automated evidence | Evidence layer |
|---|---|---|
| PR01 identifier | `identifier with underscore and digits`; `mixed-case identifier spelling is preserved`; `accented identifier characters are rejected` | Lexer direct |
| PR02 integerLiteral | `maximum safe INTEGER literal is accepted exactly`; `INTEGER literal beyond safe range is rejected` | Lexer direct |
| PR03 realLiteral | `REAL without fractional digit rejected`; `REAL literal overflow is rejected`; `REAL literal underflow is rejected` | Lexer direct |
| PR04 constantNumericLiteral | `constant declaration accepts negative INTEGER literal`; `constant declaration accepts negative REAL literal`; `unary minus parses in a general expression` | Parser direct |
| PR05 constantLiteral | `constant declarations accept STRING BOOLEAN CHAR and DATE literals`; `constant declaration rejects expression value` | Parser direct |
| PR06 charLiteral | `single-character CHAR literal`; `single Unicode code point CHAR literal`; `multi-character CHAR rejected`; `empty CHAR rejected` | Lexer direct |
| PR07 stringLiteral | `empty STRING literal`; `unterminated STRING rejected`; `STRING literal cannot cross a physical newline` | Lexer direct |
| PR08 booleanLiteral | `TRUE and FALSE are BOOLEAN_LITERAL tokens`; `constant declarations accept STRING BOOLEAN CHAR and DATE literals` | Lexer/parser direct |
| PR09 dateLiteral | `valid leap DATE`; `invalid calendar DATE rejected`; `invalid leap DATE rejected`; `year zero DATE rejected`; `century leap DATE is valid in year 2000`; `century non-leap DATE is invalid in year 1900` | Lexer direct |
| PR10 twoDigits | `DATE requires exactly two day and month digits` | Lexer direct |
| PR11 fourDigits | `DATE requires exactly four year digits` | Lexer direct |
| PR12 oneCharacter | `single Unicode code point CHAR literal`; `multi-character CHAR rejected` | Lexer direct |
| PR13 stringCharacter | `STRING body accepts an apostrophe as ordinary content`; `CHAR body accepts a double quote as its character` | Lexer direct |
| PR14 literal | `constant declarations accept STRING BOOLEAN CHAR and DATE literals`; `parseExpression accepts a standalone Boolean condition`; `parseExpression accepts a standalone built-in call` | Parser direct/supporting |
| PR15 letter | `identifier with underscore and digits`; `accented identifier characters are rejected` | Lexer supporting; letter predicate is exercised through complete identifiers |
| PR16 digit | `ASCII digit boundary characters zero and nine are INTEGER tokens`; `non-ASCII numeral characters are rejected as numeric starts`; `maximum safe INTEGER literal is accepted exactly`; `INTEGER literal beyond safe range is rejected` | Direct tokenizer-boundary evidence; helper remains private and is not exported solely for testing |
| PR17 comment | `comment is ignored and newline retained`; `comment ends correctly at CR-only newline` | Lexer direct |
| PR18 newline | `CRLF newline`; `CR-only newline`; `source positions advance across suppressed newlines`; `second-line source position` | Lexer direct |
| PR19 lineSeparators | `blank and comment-only lines separate statements`; `blank and comment-only lines are accepted between IF clauses`; `blank and comment-only lines are accepted between CASE branches`; `blank and comment-only lines are accepted before loop terminators`; `block terminator must be on a separate line`; `assignment expression may continue after the assignment operator`; `multiline array bounds parse inside square brackets`; `multiline procedure parameters parse inside parentheses`; `multiline built-in function arguments parse inside parentheses`; `assignment expression may continue after the assignment operator`; `multiline array bounds parse inside square brackets`; `multiline procedure parameters parse inside parentheses`; `multiline built-in function arguments parse inside parentheses` | Parser direct; line-wrap tests are implementation extensions, with the exact allowed break positions not prescribed by the guide |
| PR20 program | `empty program is valid`; `unexpected top-level token is rejected with a source location` | Parser direct |
| PR21 topLevelItem | `top-level dispatcher accepts mixed declarations routines and executable statements` | Parser direct |
| PR22 constantDeclaration | `constant declaration accepts negative REAL literal`; `constant declarations accept STRING BOOLEAN CHAR and DATE literals`; `constant declaration rejects expression value` | Parser direct |
| PR23 variableDeclaration | `all six scalar data types parse in declarations`; `variable declaration and scalar type` | Parser direct |
| PR24 typeReference | `type references resolve syntactically to declared record names in parameters and returns`; `array type supports one and two dimensions` | Parser direct |
| PR25 scalarType | `all six scalar data types parse in declarations` | Parser direct |
| PR26 arrayType | `array type supports one and two dimensions`; `array element type cannot be a nested ARRAY`; `three-dimensional arrays are rejected for AS Paper 2`; `array declaration missing OF is rejected` | Parser direct |
| PR27 arrayElementType | `array element type cannot be a nested ARRAY`; `array of records supports chained field access` | Parser direct/supporting |
| PR28 bound | `array bounds may use expressions and identifiers`; `array bound expressions must be INTEGER`; `array lower bound greater than upper bound is diagnosed` | Parser + semantic; integer/bound ordering are semantic checks |
| PR29 recordTypeDeclaration | `record type and fields`; `empty record type is rejected` | Parser direct |
| PR30 recordFieldDeclaration | `record declaration accepts multiple independently typed fields` | Parser direct |
| PR31 procedureDefinition | `procedure parameters inherit BYREF and BYVAL modes`; `empty procedure body is rejected`; `procedure parameter missing colon is rejected` | Parser direct |
| PR32 functionDefinition | `function definition and RETURN statement`; `empty function body is rejected`; `function header missing RETURNS is rejected` | Parser direct |
| PR33 parameterList | `procedure parameter list rejects a trailing comma`; `procedure parameter list rejects a leading comma`; `procedure parameter list rejects doubled commas` | Parser direct |
| PR34 parameter | `procedure parameters inherit BYREF and BYVAL modes`; `BYREF mode marker continues to following parameters` | Parser/semantic direct |
| PR35 procedureCall | `zero-argument procedure call parses`; `guide-style zero-argument CALL without parentheses parses`; `Cambridge guide CASE example with CALL Beep parses verbatim`; `procedure call uses CALL statement` | Parser direct |
| PR36 functionCall | `function call is an expression, not a procedure statement`; `parseExpression accepts a standalone built-in call`; `procedure cannot be used as an expression` | Parser + semantic |
| PR37 argumentList | `function call with trailing comma is rejected`; `function argument list rejects doubled commas`; `function call rejects a leading argument comma`; `procedure call rejects a leading argument comma`; `procedure call rejects doubled argument commas` | Parser direct |
| PR38 returnStatement | `function definition and RETURN statement`; `RETURN without a value is rejected`; `RETURN outside a function is rejected` | Parser + semantic |
| PR39 statementSequence | `IF with nested IF and ELSE parses`; `CASE supports same-line statements, ranges and OTHERWISE`; `blank and comment-only lines separate statements` | Parser direct/supporting |
| PR40 statement | `top-level dispatcher accepts mixed declarations routines and executable statements`; construct-specific statement tests across PR41–PR56 | Parser broad dispatch/supporting |
| PR41 assignmentStatement | `assignment parses target and expression`; `two-dimensional array element is an assignable target`; `array-of-record field is an assignable target`; `whole array and record variables parse as assignment targets` | Parser direct |
| PR42 inputStatement | `INPUT accepts a record field target`; `INPUT missing target is rejected` | Parser direct |
| PR43 outputStatement | `OUTPUT parses comma-separated expressions`; `OUTPUT with trailing comma is rejected`; `OUTPUT missing expression is rejected` | Parser direct |
| PR44 ifStatement | `IF with nested IF and ELSE parses`; `IF missing THEN is rejected at the condition boundary`; `missing ENDIF is rejected`; `duplicate ELSE branch is rejected` | Parser direct |
| PR45 caseStatement | `CASE supports same-line statements, ranges and OTHERWISE`; `CASE missing ENDCASE is rejected`; `Cambridge guide CASE example with CALL Beep parses verbatim` | Parser direct |
| PR46 caseBranch | `CASE empty branch is rejected`; `CASE branch accepts its first statement on the following line`; `CASE branch accepts blank and comment lines after its label` | Parser direct |
| PR47 caseValue | `CASE supports same-line statements, ranges and OTHERWISE`; `CASE range endpoints must match the selector type`; `CASE range lower value cannot exceed its upper value` | Parser + semantic |
| PR48 otherwiseBranch | `OTHERWISE must be the final CASE branch`; `CASE OTHERWISE accepts its first statement on the following line`; `CASE OTHERWISE accepts blank and comment lines after its label` | Parser direct |
| PR49 forStatement | `FOR loop parses inclusive bounds and STEP`; `FOR accepts NEXT without repeating the identifier`; `mismatched NEXT identifier is preserved for semantic diagnostics`; `missing NEXT is rejected` | Parser direct; execution semantics pending |
| PR50 repeatStatement | `REPEAT loop parses post-condition`; `REPEAT missing UNTIL is rejected`; `REPEAT UNTIL condition must be BOOLEAN` | Parser + semantic; execution semantics pending |
| PR51 whileStatement | `WHILE loop parses pre-condition`; `WHILE missing ENDWHILE is rejected`; `WHILE rejects STRING condition` | Parser + semantic; execution semantics pending |
| PR52 fileStatement | `text-file operations parse literal and variable file identifiers`; file-operation semantic tests FILECALL01–FILECALL29 | Parser dispatch + semantic lifecycle; actual I/O pending |
| PR53 openFileStatement | `invalid OPENFILE mode is rejected`; `OPENFILE missing FOR mode is rejected`; `OPENFILE missing filename is rejected`; `file operations accept a literal filename`; `file operations accept a declared STRING filename variable` | Parser + semantic |
| PR54 readFileStatement | `READFILE destination must be an assignable target`; `READFILE missing destination is rejected`; `READFILE accepts array-element and record-field destinations`; `READFILE without an open file is rejected` | Parser + semantic; runtime contents pending |
| PR55 writeFileStatement | `WRITEFILE parses a string file identifier and expression`; `WRITEFILE missing data expression is rejected`; `WRITEFILE requires STRING data`; `WRITEFILE is accepted in APPEND mode` | Parser + semantic; runtime persistence pending |
| PR56 closeFileStatement | `CLOSEFILE requires a file identifier`; `CLOSEFILE accepts both literal and variable file identifiers`; `CLOSEFILE without an open file is rejected` | Parser + semantic |
| PR57 assignable | `assignment parses target and expression`; `array slice assignment is rejected`; `INPUT accepts a record field target`; `array-of-record field is an assignable target` | Parser direct |
| PR58 arraySubscript | `two-dimensional array access parses two indices`; `three-index array access is rejected for AS Paper 2`; `array access with the wrong dimension count is diagnosed` | Parser + semantic |
| PR59 fieldAccess | `record type and fields`; `array of records supports chained field access`; `unknown record field is diagnosed`; `nested record fields resolve through multiple levels` | Parser + semantic |
| PR60 primaryExpression | `parseExpression accepts a standalone field access`; `parseExpression accepts a standalone built-in call`; `function call is an expression, not a procedure statement` | Parser direct/supporting |
| PR61 unaryExpression | `unary minus parses in a general expression`; `NOT applies to a relational expression before AND`; `NOT without an operand is rejected` | Parser direct |
| PR62 multiplicative | `multiplication has higher precedence than addition`; `DIV and MOD are left associative at multiplicative precedence` | Parser direct |
| PR63 additive | `subtraction is left associative`; `standalone-expression subtraction is left associative`; `additive operator without right operand is rejected` | Parser direct |
| PR64 relational | `chained relational comparisons are rejected`; `unparenthesised chained relational comparisons are rejected`; `mixed INTEGER and REAL relational operands are accepted` | Parser + semantic |
| PR65 notExpression | `NOT applies to a relational expression before AND`; `NOT binds less tightly than a relational comparison`; `NOT without an operand is rejected` | Parser direct |
| PR66 andExpression | `AND has higher precedence than OR`; `AND binds more tightly than OR`; `AND and OR without right operands are rejected` | Parser direct |
| PR67 orExpression | `AND has higher precedence than OR`; `AND binds more tightly than OR`; `AND and OR without right operands are rejected` | Parser direct/supporting |
| PR68 expression | `parseExpression accepts a standalone Boolean condition`; `parseExpressionList accepts multiple standalone examples`; `missing right operand is rejected with source location`; `unparenthesised chained relational comparisons are rejected` | Parser direct |

### Source-audit observations

1. The test files contain 81 lexer, 123 parser and 167 semantic test calls. Test names are now unique within each suite. Two parser test names and three semantic test names were previously duplicated; names were clarified without changing test bodies or test counts.
2. PR10, PR11 and PR13 have direct lexer tests for DATE component widths and quoted-literal body rules. PR16's digit helper remains indirect through complete numeric-literal tests; it has no standalone helper test.
3. The parser is implemented as a recursive-descent `Parser.prototype` method set. Some grammar productions are intentionally implemented inline or through shared methods (for example `functionCall` in primary-expression parsing, `arraySubscript` and `fieldAccess` in assignable/primary parsing, and `caseBranch` in CASE parsing). The absence of a one-to-one method name is not itself a missing implementation; the AST and named test evidence above are the relevant checks.
4. The named-test map improves auditability but does not convert the matrix into a complete conformance certificate. Partial line-wrapping combinations, independent helper-level tests, and the unresolved FILE terminology remain explicit gates.
5. The source changes in this audit only renamed duplicate test labels; no parser, lexer or semantic implementation code changed. The existing 81/81, 123/123 and 167/167 execution records are unchanged and were not rerun by those label-only edits. No GitHub Actions run was returned for the label-only commits.


## PR04, PR16 and line-wrapping follow-up — 4 December 2026

Added seven source-level regression cases on this branch:

- Parser: negative INTEGER constant accepted as an INTEGER literal with value `-7` and raw spelling `-7`.
- Lexer: ASCII boundary digits `0` and `9` are recognized as INTEGER token starts; Arabic-Indic `٣` and full-width `３` numerals are rejected rather than silently treated as ASCII digits.
- Parser line continuation: assignment value may continue after the assignment operator; ARRAY bounds may span lines within square brackets; procedure parameter lists and built-in function argument lists may span lines within parentheses.

The PR04 missing boundary case is now directly represented by a named parser test. PR16 now has direct public-tokenizer boundary evidence for the ASCII digit rule without exposing the private `isDigit` helper as a production API. It remains accurate to say that the helper itself has no standalone exported unit test.

The parser and lexer test sources now contain 128 and 83 named cases respectively; semantic remains 167, for 378 total test definitions. **The seven added cases have not yet been executed in this checkpoint.** The previously recorded 371/371 pass is historical evidence only and must not be represented as a fresh pass for the expanded suites. No GitHub Actions run was returned for the two test commits.

The new line-wrapping tests cover four concrete parser-level constructs, but do not establish exhaustive multiline formatting conformance. Remaining PR19 review should derive further cases from the guide grammar and representative mark schemes rather than inventing unsupported formatting rules.


## Semantic matrix and regression audit continuation — 4 December 2026

### Newly added source-level cases

- **PR04:** negative INTEGER constant declaration now has its own named parser test; negative REAL and general unary-minus tests remain separate.
- **PR16:** public tokenizer boundary tests accept ASCII `0` and `9`, and reject Arabic-Indic `٣` and full-width `３`. The private helper remains unexported.
- **PR19:** parser-level tests now cover line continuation after the assignment operator, multiline ARRAY bounds, multiline procedure parameters and multiline built-in arguments. Existing IF-condition, CASE-clause, comma, TO, STEP and RETURNS continuation tests remain.
- **SEM01/SEM03:** division of INTEGER operands is verified as REAL by rejecting assignment to an INTEGER target; DIV and MOD with INTEGER operands are verified to yield INTEGER; MOD with a REAL operand is rejected.
- **SEM12/SEM13:** static FOR checks now have explicit cases for control-variable, start-bound, end-bound and STEP types, plus acceptance of a negative INTEGER STEP. Runtime iteration remains unimplemented.
- **SEM09:** the coverage matrix's old request for a slice-assignment test was stale; the parser suite already contains `array slice assignment is rejected`.
- **SEM25/SEM26/SEM28:** the semantic coverage matrix was corrected to describe existing routine/interprocedural static file-state analysis, not only top-level flow.

### Current source inventory and execution boundary

Current named test definitions: lexer **83**, parser **128**, semantic analyser **174** (**385 total**). The last recorded direct execution baseline is lexer 81/81, parser 123/123 and semantic 167/167 (**371 total**). Fourteen additional cases have been added since that execution baseline (2 lexer, 5 parser, 7 semantic) and remain **unexecuted**. No fresh 385-case pass is claimed. No GitHub Actions workflow run was returned for the new test commits; the Vercel build-rate-limit status is unrelated to test execution.

### Semantic-analysis scope confirmation

The analyser remains static-only. The expanded matrix now distinguishes implemented static checks from unimplemented runtime behaviour, including division by zero, numeric overflow, loop execution, BYVAL/BYREF runtime semantics, actual WRITE truncation/APPEND persistence, READFILE cursor advancement, EOF cursor behaviour, INPUT parsing, OUTPUT formatting and execution/debugger UI. The interprocedural file-flow checks do not imply a virtual file system or real file I/O.


## Exact named-test appendix refresh after PR04/PR16/PR19 additions — 4 December 2026

Re-ran the source-to-appendix name check after adding the seven regression tests. The appendix now has **68/68 production rows**, **205 test-name references**, and **163 unique referenced test names**. All 205 references resolve to a named test in the current lexer/parser/semantic test sources; zero unmatched references. Repeated references are intentional where one test supports more than one grammar production. All 385 current named test definitions are unique across the three suites.

This appendix is a production-evidence map, not a list of every test in the repository: 222 test names are not separately cited in a production row because many cover semantic, runtime-boundary, style, diagnostics or integration concerns outside a single grammar production. Zero unmatched references means every cited name exists; it does not mean every test is cited or every production is exhaustively covered.

The 7 new cases are explicitly included under PR04, PR16 and PR19. The 14 added test definitions since the last recorded execution remain unexecuted.


## Current expanded-suite execution confirmation — 4 December 2026

The previous note that the 14 added cases were unexecuted is superseded. The branch-scoped regression workflow ran successfully against commit `c25e28c643cd180deab3e892fe9a1694a18ce433` (run `47348907907`, job `regression`):

- Lexer **83/83**
- Parser **128/128**
- Semantic analyser **174/174**
- Total **385/385 passed; zero failures**

The first CI attempt exposed only a parser-test selection mistake and a suite-result-shape assumption in the runner; both were corrected before the successful run. The parser test now inspects the assignment at `ast.body[1]` after the declaration. The workflow derives failure details from each suite's `results` array, accommodating the different `failed` property shapes.

The exact named-test appendix remains 68/68 production rows, 205 references, 163 unique referenced test names, zero unmatched references; all 385 test names are unique. Passing these tests confirms the current lexer/parser/static-semantic regression suites only. It does not implement or validate actual execution, runtime file I/O, debugger/UI behaviour, or browser acceptance.


## Latest semantic regression inventory — 4 December 2026

Two further SEM21/SEM38 tests now cover explicit BYVAL/BYREF mode switching: BYVAL resets a prior BYREF group for following parameters, and BYREF mode continues after a BYVAL-to-BYREF transition. These are semantic tests, not new grammar-production references.

Current named test definitions: lexer **83**, parser **128**, semantic analyser **183** (**394 total**). All names are unique. The latest direct CI run is **394/394 passed**, zero failures (run `47349386421`, tested commit `03a373e58d019aabb3707608805e39f1826495e9`). The six lexer/parser/semantic implementation and test blobs were unchanged after the tested commit; later commits only update documentation.

The PR01–PR68 appendix remains **68/68 production rows**, **205 references**, **163 unique referenced test names**, zero unmatched references. The two new semantic tests do not alter the grammar-production reference count. Runtime BYVAL copying, BYREF aliasing and actual routine execution remain unimplemented.


## Latest SEM43 and source-to-CI verification — 4 December 2026

Added SEM43 forward-call tests for a procedure calling a later-declared procedure and a function calling a later-declared function. Current named test inventory is lexer **83**, parser **128**, semantic **185** (**396 total**); all 396 names are unique.

Successful direct CI run **47349632259**, commit `03dd5e9f9ceec06fbeee9053723d5be804048fdc`: lexer 83/83, parser 128/128, semantic 185/185; **396/396 passed, zero failures**. Re-fetched all six implementation/test source files at the tested commit and current workshop branch head: all six blob SHAs are identical. Subsequent commits changed documentation only.

The PR01–PR68 appendix remains 68/68 production rows, 205 exact references, 163 unique referenced names, zero unmatched references. The two new SEM43 cases do not alter grammar-production references. Passing this suite does not validate recursive execution, runtime call-stack behaviour, actual parameter copying/aliasing, file I/O or browser UI.


## Latest SEM33 and regression-inventory refresh — 4 December 2026

Added a SEM33 regression proving that integer CONSTANT identifiers and arithmetic expressions are accepted in ARRAY bounds while CONSTANT declarations themselves remain literal-only.

Current named test inventory: lexer **83**, parser **128**, semantic analyser **186** (**397 total**); all names are unique. Successful CI run **47349925175**, tested commit `2879150d12feaee659ea3afbd317181e531b63f0`: lexer 83/83, parser 128/128, semantic 186/186; **397/397 passed, zero failures**. The six implementation/test blobs should be rechecked against this commit after future source changes.

PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched references. SEM33 evidence does not change the grammar-production reference count.


## Current CI and Cambridge source-version reconciliation — 4 December 2026

- Current test inventory is lexer 83, parser 128, semantic 189 (**400 total**); all 400 pass in run `47350435770` at source commit `2410109edd9115906ed36b0a7e4dfb32abbf4121`.
- PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched references.
- The currently served Cambridge 2027–2029 syllabus PDF's change-history page identifies Version 3 (October 2026), with only a page-43 weblink update; its cover still displays Version 2 and the separate update notice still says Version 2 (December 2025). Treat this as a Cambridge version-label inconsistency; the current PDF content and prior Version 2 assessment clarification remain authoritative. The 2027–2029 Pseudocode Guide remains Version 1 (September 2024).
- The guide's line-wrapping section says continuation lines are aligned and unnumbered; it does not enumerate every legal break point. PR19 tests for assignment-after-arrow and delimiter-wrapped lists are implementation robustness tests, not claims of explicit Cambridge syntax requirements.


## Latest SEM34 compatibility evidence — 4 December 2026

Added direct tests for 2D arrays with equal dimension sizes but different lower bounds, and arrays of the same declared record type. Together with existing 1D/2D, size, element-type and record-identity cases, the static compatibility matrix now covers the guide's rule that whole-array assignment requires matching size and data type.

Current test inventory: lexer **83**, parser **128**, semantic **191** (**402 total**). Successful CI run **47350799688**, source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`: **402/402 passed, zero failures**. PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched references.


## Latest SEM50 Insert-signature and CI refresh — 4 December 2026

Added three static tests around the registered `MONTH(DATE) RETURNS INTEGER` signature: reject an INTEGER argument, reject an extra argument, and enforce the registered INTEGER return type during assignment checking.

Current named tests: lexer **83**, parser **128**, semantic **194** (**405 total**); all 405 names are unique. Successful CI run **47351363821**, tested source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`: **405/405 passed, zero failures**. All six lexer/parser/semantic implementation and test blobs match between the tested commit and current branch head.

The PR01–PR68 appendix remains 68 production rows, 205 exact test-name references, 163 unique referenced names, zero unmatched references. The three SEM50 tests are semantic evidence and do not alter grammar-production references. Runtime date-function evaluation and automatic loading of active Insert metadata remain unimplemented.


## Latest SEM48 return-path and full-suite verification — 4 December 2026

Four semantic tests now exercise REPEAT's guaranteed first iteration and the non-guaranteed execution of WHILE/FOR loops when checking function return completeness. The initial FOR fixture used a non-Cambridge arrow and failed; correcting it to `←` produced a clean CI pass.

Latest successful run `47355445294` at source commit `5709a07eb2a14e25d5e3c85a204751941359b634`: lexer 83/83, parser 128/128, semantic 198/198; **409/409 passed, zero failures**. All 409 test names are unique, and all six implementation/test blobs match between the tested commit and current branch head. The PR01–PR68 appendix remains 68 production rows, 205 exact references, 163 unique referenced names, zero unmatched references; the new SEM48 tests do not change grammar-production mapping.
