# Paper 2 pseudocode production-to-test traceability

**Branch:** `cs/pseudocode-workshop`  
**Purpose:** Map every named EBNF production to its implementation path and current test evidence without overstating completeness.

## Current verified baseline

- Grammar: 68 named productions.
- Lexer suite: **81/81** latest recorded direct tests.
- Parser suite: **123/123** latest recorded direct tests.
- Static semantic suite: **167/167** latest recorded direct tests (tracked separately from grammar production coverage).
- Four-chapter syntax integration: latest recorded extraction is 210 text fences = 167 complete programs, 13 standalone expressions, 3 expression lists, and 27 deliberately schematic/incomplete/non-source teaching blocks.
- The parser is syntax-only. This matrix does not prove type correctness, runtime behaviour, algorithm correctness or full Paper 2 syllabus coverage.
- “Direct” means a named test specifically exercises the production or its central construct. “Indirect” means the production is exercised through a containing production. “Partial” means at least one important positive/negative path remains to be added.

## Production traceability

| PR | Production | Implementation | Current test evidence | Coverage note |
|---|---|---|---|---|
| PR01 | `identifier` | Lexer identifier scanner | identifier with underscore and digits; mixed-case spelling preserved; accented identifiers rejected | Direct lexical tests |
| PR02 | `integerLiteral` | Lexer integer scanner | maximum safe INTEGER accepted; unsafe INTEGER rejected | Direct lexical tests |
| PR03 | `realLiteral` | Lexer REAL scanner | REAL without fractional digit rejected; overflow/underflow rejected | Direct lexical tests |
| PR04 | `constantNumericLiteral` | Parser parseConstantLiteral | negative REAL constant accepted; minus remains unary token | Direct parser tests |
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
| PR16 | `digit` | ASCII numeric predicate | INTEGER/REAL scanning and malformed numeric literals | Indirect lexical tests |
| PR17 | `comment` | Lexer // comment handling | comments ignored; CR-only comment termination | Direct lexical tests |
| PR18 | `newline` | Lexer newline normalisation | LF/CRLF/CR and source-position tests | Direct lexical tests |
| PR19 | `lineSeparators` | Parser newline-aware statement sequences | blank/comment separators between statements, IF/CASE clauses and loop terminators; CASE branch/OTHERWISE first statement may follow colon on next line | Direct parser tests; broader line-wrapping still subject to grammar audit |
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
