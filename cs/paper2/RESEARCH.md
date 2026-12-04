
## 40. Paper 2 pseudocode guide and syllabus scope audit — 4 December 2026

**Target:** Cambridge International AS & A Level Computer Science 9618, 2027–2029, Paper 2 only.
**Official authorities:** 2027–2029 syllabus Sections 9–12 and the 2027–2029 Pseudocode Guide for Teachers.

### Scope verified
- Paper 2 assesses syllabus Sections 9–12. The interpreter grammar is a language-syntax subset for Sections 9–11; Section 12 is program-development life cycle, design and testing/maintenance knowledge rather than additional language keywords.
- AS syntax inventory checked: six scalar types; declarations/constants/assignment; 1D/2D arrays; records; INPUT/OUTPUT; arithmetic, relational and Boolean operators; string concatenation; IF/ELSE/nested IF; CASE/ranges/OTHERWISE; FOR/STEP/NEXT; REPEAT/UNTIL; WHILE/ENDWHILE; procedures/functions/CALL/RETURN/BYVAL/BYREF; text files OPENFILE/READFILE/WRITEFILE/CLOSEFILE/EOF; guide-listed string/numeric functions.
- Paper 2 excludes guide material for random files (RANDOM, SEEK, GETRECORD, PUTRECORD), A2 enumerated/pointer/set types and OOP (CLASS, access modifiers, constructors, inheritance and SUPER).
- Section 10.4 ADTs are in the AS syllabus, but the syllabus explicitly says candidates are not required to write pseudocode for stack, queue or linked-list implementations. Keep conceptual ADT learning in notes, not the pseudocode interpreter.
- The guide's formatting requirements (uppercase keywords, mixed-case identifiers, indentation, monospaced presentation, line numbering and // comments) are distinguished from executable grammar. The lexer currently accepts keyword spellings case-insensitively as a convenience; canonical examples remain uppercase and a style lint should be added before release.

### Conformance issue requiring care
AS syllabus §10.1 lists INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY and FILE as pseudocode data types. The guide §2.1 enumerates six basic scalar types, and §9.1 specifies text-file identifiers as filename string literals or STRING variables without showing a FILE-typed declaration. The lexer therefore keeps FILE as an ordinary identifier and the grammar does not accept DECLARE X : FILE. This is an unresolved syllabus/guide terminology mismatch, not a claim that the syllabus does not list FILE. Review future official Inserts/clarifications before freezing this decision.

### Documentation corrections
- Corrected the parser plan's stale CS11/open-decision text: CASE and OTHERWISE branches are non-empty under the current grammar; CS11 rejects an empty branch.
- Added the Paper 2 scope reconciliation and FILE wording issue to the grammar, coverage matrix and product specification.
- Updated the FILE lexer test's name so it states the concrete guide-syntax behaviour without claiming the syllabus never uses FILE as a type.
- Corrected the specification's operator-precedence wording: arithmetic precedence is guide-defined; complete logical precedence remains a documented workshop convention.

### Verification
- Re-fetched the saved lexer and regression suite and executed them together: 42/42 passed.
- Static EBNF scan: 68 productions. The quick scanner's only unresolved hits are the illustrative character-class endpoints a and z in the letter production; semantic aliases and lexical character classes are documented separately. This is not parser execution.
- Parser, AST, semantic analyser, interpreter, UI and debugger remain unimplemented; the 31 end-to-end vectors remain unexecuted acceptance criteria.
## 41. Complete Paper 2 lexer inventory regression — 4 December 2026

Added four direct lexer regression tests:
- Complete Paper 2 keyword inventory: all declared/control-flow/routine/text-file keywords are recognised as KEYWORD tokens.
- Complete Paper 2 operator inventory: assignment, arithmetic, DIV/MOD, comparisons, Boolean operators and string concatenation are recognised as OPERATOR tokens.
- Guide built-in names (RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF) remain ordinary callable identifiers rather than reserved statement keywords.
- A2-only guide words (RANDOM, SEEK, GETRECORD, PUTRECORD, CLASS, INHERITS, SUPER, POINTER, SET) remain unreserved in the Paper 2 lexer.

Re-fetched the saved lexer and test files from GitHub and executed them together: **46/46 tests passed**. This is a direct isolated execution, not a CI run. Static EBNF scan remains 68 unique productions with zero unresolved references after accounting for documented aliases and the letter character-class notation.

### 41.1 Full guide-index token classification
- Classified the complete Paper 2 reserved-word set (45 words), five word operators, twelve symbolic operators, TRUE/FALSE literals, the eight guide-listed callable built-ins, comment/punctuation forms and A2-only words.
- The lexer test suite now checks all 45 Paper 2 reserved words, all 17 operators, callable built-in names and unreserved A2 terms including ENDCLASS, PUBLIC, PRIVATE, NEW and DEFINE.
- Final direct isolated lexer run after these additions: **46/46 passed**. Static EBNF scan: 68 unique productions; no unresolved references after treating A…Z / a…z as character-class range notation.
- Controlling source versions verified from Cambridge's current qualification page: 2027–2029 pseudocode guide Version 1 (September 2024); syllabus update Version 2 (December 2025). The update clarifies paper routes/calculator use and does not change the pseudocode feature inventory.

## 42. Routine body grammar consistency and Paper 2 notes alignment — 4 December 2026

### Grammar correction
- The procedureDefinition and functionDefinition productions previously made statementSequence optional, permitting empty routine bodies. The official guide's notation requires statement(s), so both productions now require a non-empty statementSequence.
- Added RT01–RT12 to the parser conformance plan for procedure/function headers, parameters, calls, function expressions, empty-body rejection and nested terminators. These are specifications, not executed parser tests.
- Updated the grammar coverage matrix and product specification. Static EBNF scan: 68 unique productions and zero unresolved references after accounting for semantic aliases and letter-range notation.

### Paper 2 notes consistency
- Section 10 notes now distinguish the guide's six basic scalar types from the syllabus §10.1 wording that also lists ARRAY and FILE. The FILE declaration ambiguity is explained rather than silently ignored.
- Section 11's built-in-function reference now includes the complete guide-listed set, including EOF, with parameter and return types. Markdown and HTML versions were updated together.
- Section 10 ADT notes continue to explain stack, queue and linked-list operations/array representations while explicitly stating that candidates are not required to write pseudocode implementing those structures.

### Verification
- Re-fetched and executed the lexer and regression suite: 46/46 passed. No parser tests have been executed because no parser exists.

## 43. Paper 2 chapter pseudocode example syntax scan — 4 December 2026

- Scanned fenced code examples in Sections 9–12 notes: 224 code blocks, approximately 1,362 code lines.
- No matches for selected out-of-scope/non-Cambridge forms: WHILE ... DO, BYVALUE, ELSEIF, prompt arguments embedded in INPUT, multiple identifiers in one DECLARE, RANDOM-file syntax, OOP declarations or DECLARE ... : FILE.
- This is a heuristic pattern scan only, not parser execution or a complete semantic proof. Lexer remains 46/46; parser/interpreter remain unimplemented.


## 44. Full Paper 2 skills and official guide semantic cross-check — 4 December 2026

### Official sources rechecked
- Cambridge 9618 2027–2029 Pseudocode Guide, Version 1 (September 2024): sections 1–9.1 contain Paper 2-relevant conventions and syntax; sections 9.2 random files and 10 OOP are A2 material.
- Cambridge 9618 2027–2029 syllabus, Version 1 (September 2024): Paper 2 assesses Sections 9–12. AS Section 10.1 explicitly lists INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY and FILE in its pseudocode data-type parenthesis; Section 10.4 says stack/queue/linked-list pseudocode implementation is not required.
- The qualification page links the 2027–2029 syllabus, update and guide; the base syllabus PDF identifies Version 1. Do not label the base syllabus Version 2.

### Paper 2 coverage clarified
The grammar is only one layer. Notes/practice must also cover Section 9 abstraction, decomposition, identifier tables, structured English, flowcharts and stepwise refinement; Section 10 records, array bounds, 1D/2D arrays, bubble sort, linear search, text files and conceptual ADTs; Section 11 programming constructs, procedures/functions and efficient pseudocode; Section 12 life cycles, structure charts, state-transition diagrams, testing and maintenance.

### Guide-derived semantic requirements
- / always returns REAL even for integer operands.
- Whole-array assignment requires same size and element type; slice assignment is not allowed.
- CASE branches execute in order, first match only; OTHERWISE is final.
- FOR bounds/control/STEP are INTEGER; bounds inclusive; negative STEP allowed; NEXT identifier should match.
- REPEAT executes at least once; WHILE may execute zero times.
- RETURN exits a function immediately; BYREF not permitted for function parameters; BYVAL default and mode marker can continue across parameters.
- Text file WRITE creates/truncates; APPEND preserves and adds; READFILE destination is STRING; EOF is TRUE for empty file/no remaining lines.
- Built-in signatures: RIGHT(STRING,INTEGER)->STRING; LENGTH(STRING)->INTEGER; MID(STRING,INTEGER,INTEGER)->STRING; LCASE(CHAR)->CHAR; UCASE(CHAR)->CHAR; INT(REAL)->INTEGER; RAND(INTEGER)->REAL; EOF(fileIdentifier)->BOOLEAN.
- These semantic rules need parser/runtime tests; lexer token success alone cannot prove them.

### Verification and limitations
- Re-fetched latest lexer and tests; direct execution: 46/46 passed.
- Grammar has 68 productions; parser remains unimplemented.
- The 224 code-block scan is heuristic; no parser has checked those examples.
- FILE remains unresolved: syllabus names it as a pseudocode data type, guide text-file syntax uses filename STRING literals or STRING variables and does not show FILE-typed declaration syntax. Do not silently drop or invent that syntax.
- No parser, AST, semantic analyser, interpreter, worker, UI, or production deployment has been implemented.


## 45. Lexer edge-case regression checkpoint — 4 December 2026

Added four regressions for raw keyword spelling preservation (future uppercase style lint), mixed-case identifier preservation, accented identifier rejection, and DATE-versus-slash-division token distinction. Re-fetched lexer/tests and directly executed the complete suite: **50/50 passed**. Static EBNF scan: 68 productions, zero unresolved references after accounting for the documented semantic aliases and A–Z/a–z character-range notation. No parser/runtime tests have run.


## 46. Chapter-wide lexer integration check — 4 December 2026

Re-fetched all four Section 9–12 Markdown note files and checked every fenced block labelled text, pseudocode or without a language label using the saved lexer. 210 candidate blocks: Section 9 62/62 lexed; Section 10 64/72 (8 exclusions); Section 11 38/39 (1 exclusion); Section 12 36/37 (1 exclusion). Overall **200/210 lexed**. All 10 failures were manually inspected and were non-pseudocode: delimited data examples or ASCII diagrams for stacks/queues/linked lists/structure charts. No pseudocode example was among those failures. This is not parser, type or algorithm verification; fragments can lex without being standalone programs.

The earlier heuristic count of 224 fenced blocks covered all code languages. The current exact 210 count is the subset of text/pseudocode/unspecified fences sent to the lexer. A targeted syllabus-term scan found the expected vocabulary in the relevant Section 9–12 chapters, but term presence does not prove depth or accuracy.


## 47. Markdown/HTML parity and current checkpoint — 4 December 2026

- Compared the four Section 9–12 Markdown note files with their paired HTML pages. Fenced code blocks and HTML PRE blocks match exactly by count: S9 28/28, S10 71/71, S11 100/100, S12 25/25 (224 total). This is count parity, not a byte-level or browser-rendering assertion.
- Current workshop branch checkpoint at the time of this audit: fad0b8ac52ea85a000ceb9324274670ff0b294f5.
- Current lexer suite: 50/50. Chapter lexer pass: 200/210 text/pseudocode/unspecified fences; ten non-pseudocode diagrams/data examples excluded after manual inspection.
- Official 2027–2029 base syllabus is Version 1; the December 2025 Version 2 update only clarifies paper routes/calculator use and does not alter the syntax inventory.


## 48. Semantic acceptance suite expanded — 4 December 2026

Expanded `pseudocode-workshop-parser-test-plan.md` with SEM01–SEM35 covering guide-derived semantic rules, array/record compatibility, loops, CASE order, BYVAL/BYREF, RETURN, text-file lifecycle, built-in signatures, numeric boundaries, DATE format configuration and the unresolved FILE declaration wording. Updated the coverage matrix to reference this suite. These are planned tests only; no parser, semantic analyser or interpreter exists yet.


## 49. DATE-format and built-in semantic gaps — 4 December 2026

- Rechecked guide §2.2: DATE literals normally use dd/mm/yyyy, but the task may state a different format. Current lexer only recognises strict dd/mm/yyyy. Grammar/spec now explicitly record configurable task-specific date format support as a gap; parser plan SEM32 tests it. Do not claim full conformance until implemented.
- Added SEM36 for exact guide string built-in examples (RIGHT, LENGTH, MID, LCASE, UCASE) and unchanged non-applicable characters. Added SEM37 for negative INT semantics, which need an explicit documented convention because the guide's example is positive only.
- These are planned semantic tests; parser/runtime do not exist.


## 45. Configurable task-stated DATE formats — 4 December 2026

The guide says DATE literals are normally `dd/mm/yyyy`, but an examination question may state a different format. The lexer previously hard-coded only the default. It now exposes `PseudocodeLexer.lex(source, { dateFormat })`, defaults to `dd/mm/yyyy`, and accepts formats containing `dd`, `mm` and `yyyy` exactly once in any order, separated consistently by `/`, `-` or `.`. The configured pattern determines component order and exact separators; calendar validity is checked with Gregorian leap-year rules. No locale inference is permitted. Unsupported patterns fail explicitly. Regression suite after the generalized date-format change: 65/65 direct tests pass. Parser/editor propagation of task-stated format remains future work; no parser exists yet.


## 46. Exam-style keyword case lint — 4 December 2026

Added `PseudocodeLexer.lintStyle(source, options)`. It reports non-blocking warnings for non-uppercase reserved keywords, including a diagnostic code, severity, message and source line/column. Normal lexing remains permissive and case-insensitive. Three tests cover lowercase, mixed case and canonical uppercase. The full direct lexer suite now passes 59/59. This does not yet lint indentation, line numbering, monospaced rendering or all exam presentation conventions; those belong to the editor/UI.


## 47. Complete EBNF production test traceability — 4 December 2026

Added a 68-row positive/negative test matrix (PR01–PR68) to the parser test plan, matching every named EBNF production in order. Helper productions may be exercised through enclosing constructs but must be identified in test reports. These are planned parser cases, not executed tests. The implementation gate remains closed until the cases are automated or a specific non-independent negative case is justified. The lexer regression suite now passes 59/59 after configurable DATE support and non-blocking keyword-case lint; this is not parser coverage.


## 48. Mixed-case identifier presentation lint — 4 December 2026

Extended the style linter to warn on multi-character identifiers lacking both uppercase and lowercase letters (`STYLE_IDENTIFIER_MIXED_CASE`), while accepting PascalCase/camelCase and exempting single-character conventional identifiers. Parsing and case-insensitive identifier identity are unchanged. Direct lexer suite: 62/62 passed.


## 49. Built-in function style convention correction — 4 December 2026

The mixed-case identifier linter initially warned on uppercase guide built-ins because they are lexed as IDENTIFIER tokens, not keywords. Corrected by exempting the eight guide-defined built-in function names RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF. They remain identifiers for parser purposes. A regression test confirms no warnings for calls to LENGTH, RIGHT and EOF. Suite: 63/63 passing.


## 50. Generalized DATE formats and style-lint final check — 4 December 2026

DATE configuration now accepts `dd`, `mm`, `yyyy` exactly once in any order, with one consistent separator chosen from `/`, `-` and `.`. The default is `dd/mm/yyyy`; calendar validity is checked. The style linter reports keyword-case and identifier-case warnings but exempts the guide's uppercase built-ins RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF. The full saved lexer regression suite was re-fetched and directly executed: **65/65 passed**. The 68-production parser matrix is a specification only; parser/semantic/runtime work remains unimplemented.


## 51. Four-chapter Paper 2 inventory and integration verification — 4 December 2026

Re-fetched all four current Section 9–12 Markdown chapters. They contain 102 original exam-style practice questions across the four sections and 224 fenced code/diagram blocks, matching the HTML PRE-block counts in the rendering parity audit. A fresh lexer pass over 210 fenced `text` blocks accepted 200; all ten failures were manually classified as non-pseudocode data/ADT/structure-chart illustrations. The 68-production EBNF matrix has 68 rows; the static reference scan has no unresolved grammar nonterminals after documented aliases, with only illustrative `a`/`z` character-range endpoints remaining. Direct lexer suite: 65/65. This is not parser or algorithm correctness verification.


## 52. Semantic acceptance matrix expanded to 48 cases — 4 December 2026

Expanded the planned semantic/interpreter suite to SEM01–SEM48. New cases cover procedure/function argument count and type checking, local scope and repeated calls, typed INPUT with invalid-value recovery, OUTPUT evaluation/display conventions, malformed built-in calls, procedure/function call context, file identifier typing, CASE selector/label compatibility, arithmetic operand typing, string concatenation types and complete function return paths. Explicit workshop policies now state: assignments require same-type values (no implicit scalar widening); DIV/MOD require INTEGER operands; `&` accepts STRING operands only, with no implicit CHAR/numeric coercion. These are implementation policies where the guide does not define all runtime details. The parser/runtime do not exist, so all SEM cases remain unexecuted acceptance criteria.


## 53. End-to-end vector traceability and semantic suite checkpoint — 4 December 2026

Mapped all 31 end-to-end vectors T001–T031 to grammar production IDs, semantic acceptance cases, or explicitly identified runtime/UI/security scope. Corrected T030 to test INPUT into individual record fields (`Student.Name`, `Student.Score`) rather than assuming whole-record INPUT semantics. Expanded semantic acceptance plan to SEM01–SEM48. These are design/traceability updates only; no parser/interpreter/UI vector has been executed.


## 54. Initial recursive-descent parser implementation and chapter integration — 4 December 2026

Implemented `pseudocode-parser.js` with complete-program parsing, standalone expression parsing and standalone expression-list parsing. It emits AST nodes with one-based, end-exclusive source spans and structured diagnostics. Parser suite: **46/46 passing**; lexer suite: **69/69 passing**. A fresh pass over all 210 fenced text blocks in the four Paper 2 chapter notes parsed 167 as complete programs, 13 as standalone expressions and 3 as expression lists. The remaining 27 were manually inspected: 11 data/diagram examples, 15 templates/incomplete fragments and one deliberately invalid constant-expression teaching example. No complete pseudocode program block failed. All 13 actual pseudocode source blocks in the 31-vector file parse; one extra fenced block is expected output text. Interpreter, semantic analyser and UI remain unimplemented, so outputs and semantics have not been tested.


## 55. Parser block-boundary hardening and current tests — 4 December 2026

Fixed a parser permissiveness issue: block terminators (ENDIF, ENDCASE, NEXT, UNTIL, ENDWHILE, ENDPROCEDURE, ENDFUNCTION) and CASE branch boundaries must be on a new line after the preceding statement. Added parser regressions for IF and CASE. Parser suite: 48/48 passed. Lexer suite: 69/69 passed, including continuation after operators, commas and selected continuation keywords.


## 56. AS array dimensionality enforcement — 4 December 2026

The parser was tightened to match the syllabus's 1D/2D array scope. It accepts one- and two-dimensional declarations/subscripts and rejects 3D declarations or three-index accesses. Added parser regression tests. Current direct suites: lexer 69/69, parser 50/50. Chapter integration remains 167 program blocks, 13 expression blocks, 3 expression-list blocks; 27 incomplete/non-source examples excluded.


## 57. Parser regression suite expansion — 4 December 2026

Expanded parser tests with expression-valued array bounds, 2D array subscripts, empty function rejection, zero-argument procedure calls, WRITEFILE parsing and invalid OPENFILE mode rejection. Current parser suite: **56/56 passing**; lexer suite: **69/69 passing**. The parser is still syntax-only; semantic analysis/interpreter execution remain unimplemented.


## 58. Latest lexer/parser and chapter integration results — 4 December 2026

Re-fetched saved lexer/parser sources and their test suites and ran them together: lexer **71/71 passed**, parser **57/57 passed**. Repeated chapter integration: 210 fenced text blocks; 167 parsed as complete programs, 13 as expressions, 3 as expression lists; 27 non-complete teaching blocks excluded after review. End-to-end vector file: 13 pseudocode source blocks parse; one additional fenced block is a tabular expected-output fixture. No interpreter execution or output comparison is available.


## 59. Scalar declaration and constant-literal parser coverage — 4 December 2026

Added parser tests for all six basic scalar data types and constant declarations using STRING, BOOLEAN, CHAR and DATE literals. Current direct suites: lexer 71/71, parser 59/59. Expression-valued constants remain rejected. This remains syntax coverage only; semantic analysis/runtime work remains outstanding.


## 51. Parser prototype and full Paper 2 chapter integration re-verification — 4 December 2026

- Re-fetched the committed lexer, lexer tests, parser and parser tests from `cs/pseudocode-workshop` and executed both suites with the correct dependency injection. Lexer: **71/71 passed**. Parser: **59/59 passed**. An initial harness attempt that omitted the parser's `PseudocodeLexer` dependency produced harness errors; after loading the parser with its required lexer dependency, the actual parser suite passed 59/59. Do not count the harness errors as product test failures.
- Re-fetched all four Paper 2 chapter Markdown files from `cs/paper2-notes` and passed every `text` fence through the parser, then the standalone expression and expression-list entry points. Result: 210 fences total; 167 complete programs parsed, 13 standalone expressions parsed, 3 expression lists parsed, and 27 intentionally schematic/incomplete/non-source teaching blocks did not parse. The latter include pseudocode templates with placeholders, isolated statement fragments, tables, array/list depictions, pointer/linked-list diagrams and structure charts. This is syntax integration only, not semantic correctness or browser rendering.
- Manually isolated the full ascending bubble-sort pseudocode sample; it parses successfully as a complete program. The isolated `IF ... THEN` snippets in that chapter are teaching fragments, not complete programs.
- Corrected the project status: a recursive-descent parser now exists. It builds syntax ASTs and reports lexical/parser diagnostics. Semantic analysis, execution/runtime, file I/O simulation, debugger and UI are not yet implemented.
- The 68-production PR01–PR68 table remains a conformance plan; 59 parser tests are not proof that every production has an independent positive and negative automated test. Continue expanding the parser suite against that matrix before calling grammar coverage exhaustive.
- DATE format option is already passed from `PseudocodeParser.parse(source, options)` into the lexer. Supported pattern rule is any order of `dd`, `mm`, `yyyy`, exactly once each, with one consistent separator `/`, `-` or `.`; default `dd/mm/yyyy`. Parser-level DATE option test is among the 59 passing cases.


## 52. Corrected syllabus-version and Paper 2-only boundary audit — 4 December 2026

Cambridge's current qualification page links the 2027–2029 syllabus and its update. The update identifies Version 2, published December 2025, and says it clarifies which papers are taken at each level and calculator use on page 11. The linked base subject-content PDF is labelled Version 1 (September 2024); it should be read with the Version 2 update. Avoid the misleading statement that Version 1 is the latest syllabus version by itself.

Paper boundaries verified from the syllabus: Paper 2 = Sections 9–12; Paper 3 = Sections 13–20; Paper 4 Practical = Sections 19–20 (overlapping the Paper 3 syllabus content). The Paper 2 pseudocode subset is guide §§1–3, record syntax from §4, §§5–8 and §9.1 text files. Exclude guide §9.2 random files (syllabus §13.2), guide §10 OOP (syllabus §20), and enum/pointer/set syntax from guide §4 (syllabus §13.1). Keep conceptual ADT content from AS §10.4 but do not implement stack/queue/linked-list pseudocode, as Cambridge explicitly says it is not required. Paper 2 candidates write pseudocode rather than programming-language code; the exam Insert supplies built-in functions and operators.

Guide example audit: the guide's CASE sample writes `OTHERWISE : CALL Beep` without parentheses. Parser now accepts both no-parentheses zero-argument CALL and the parenthesised forms. Exact CASE and text-file examples are now parser regressions. Current suites: lexer **71/71**, parser **62/62**. Parser remains syntax-only; semantic/runtime tests are still planned.


## 53. Guide example compatibility regression and current parser count — 4 December 2026

The guide's CASE example includes `OTHERWISE : CALL Beep` without parentheses. Parser was updated to accept this exact zero-argument call form, while retaining the parenthesised form from the general template. Added direct tests for the guide's full CASE sample and full §9.1 text-file sample. Re-fetched and executed current suites: lexer **71/71**, parser **62/62**. Re-ran chapter integration after the parser change: 210 text fences; 167 complete programs, 13 expressions, 3 expression lists; 27 schematic/incomplete/non-source teaching blocks excluded. Parser remains syntax-only.


## 54. FOR/NEXT optional identifier correction — 4 December 2026

A detailed reread of guide §7.1 found that the displayed template includes `NEXT <identifier>`, but the prose says repeating the identifier is good practice. Requiring the identifier was stricter than that prose. Parser now accepts `NEXT` and `NEXT I`; if an identifier is supplied it is retained in the AST for future consistency diagnostics. Added two parser tests for omitted and mismatched identifiers. Current suites: lexer **71/71**, parser **64/64**. This is syntax parsing only; FOR type/range/step execution semantics remain unimplemented.


## 55. Parser test expansion and production traceability — 4 December 2026

Added seven parser regressions for general unary minus, empty parentheses, trailing parameter comma, CASE selector form, final OTHERWISE, READFILE assignability and CLOSEFILE identifier requirements. After correcting two test expectations to match the parser's actual source-located diagnostics, the direct suites re-fetched and executed at **lexer 71/71** and **parser 71/71**. Added `pseudocode-workshop-production-traceability.md`, a 68-row mapping from every grammar production to implementation and current test evidence. It distinguishes direct/indirect/partial syntax coverage and leaves SEM01–SEM48 as a separate semantic/runtime gate.


## 56. Full official guide example and token-inventory regression — 4 December 2026

- Re-fetched and executed current lexer/parser test files: **71/71 lexer**, **71/71 parser**; no failures.
- Independently parsed 12 representative examples transcribed from the Paper 2-relevant parts of the official guide: whole-array assignment, record declaration/field access, nested IF, CASE with `CALL Beep` without parentheses, nested FOR, BYREF procedure, function with RETURN, REPEAT, WHILE, text-file lifecycle, string concatenation and constants. **12/12 parsed**.
- Rechecked exported lexer inventory: 45 Paper 2 reserved keywords; five word operators (DIV, MOD, AND, OR, NOT); eight guide built-in function names remain ordinary identifiers for function-call parsing; TRUE/FALSE are BOOLEAN_LITERAL tokens. The existing regression suite also verifies A Level-only words are not reserved by the Paper 2 lexer.
- Four-chapter syntax integration remains 210 text fences: 167 complete programs, 13 expressions, 3 expression lists, 27 schematic/incomplete/non-source examples excluded after inspection.
- No semantic analyser/interpreter exists. Successful parsing is not proof of algorithm correctness, type compatibility, file behaviour or runtime output.


## 58. Latest parser/lexer regression checkpoint — 4 December 2026

Added eight parser regressions for blank/comment-only separators, malformed parameter and argument lists, function-call assignment-target rejection, missing field identifiers, and missing unary/logical/arithmetic operands. Added a lexer regression confirming STRING literals cannot cross physical newlines. Re-fetched and directly executed committed suites: lexer **72/72**, parser **80/80**, no failures. The 14 fenced blocks in the workshop vector file comprise 13 source examples, all of which parse, plus one expected-output fixture that is not source. The four chapter files remain 210 fences: 167 programs, 13 expressions, 3 expression lists and 27 schematic/incomplete/non-source blocks.


## Paper mapping correction — 4 December 2026

Correction to the earlier summary: Paper 3 assesses syllabus Sections **13–20**, not 13–18. Paper 4 Practical assesses Sections **19–20**, which are also included in Paper 3's A Level content. Paper 2 remains Sections 9–12 only. The Paper 2 resource therefore excludes all Sections 13–20, including the OOP syntax in pseudocode guide §10. This correction is grounded in the official syllabus assessment overview.


## 59. May/June 2025 Paper 22 examiner-report audit — 4 December 2026

Reviewed the May/June 2025 9618/22 Principal Examiner Report and compared its observations with the four Paper 2 chapters. The report highlights scenario-first algorithm design; complete ENDPROCEDURE/ENDFUNCTION/ENDIF/ENDWHILE terminators; exact Insert function/operator signatures (including RAND, INT, LEFT and MID); one-pair 2D array indexing; file mode and filename correctness in OPENFILE/EOF/CLOSEFILE; reserved keywords not being used as identifiers; correct OUTPUT commas/ampersands; literal filename versus identifier; OUTPUT versus RETURN; and passing parameters rather than prompting inside a subroutine.

Further topic-specific findings: use WHILE for EOF-controlled file reading (EOF is BOOLEAN, not a FOR bound); LENGTH is a STRING function, not an array-length operation; stepwise refinement is a design activity, not a dry run; test-data answers require specific values and correct normal/abnormal/extreme/boundary terminology; a stub replaces an unfinished module rather than testing the whole program; adaptive maintenance differs from corrective/perfective; state-transition diagrams should not duplicate a state for repeated next-state outcomes; stack/queue answers must describe scenario-specific data movement and pointer updates; and bubble-sort variants may require an outer WHILE, inner FOR, decreasing inner bound, early termination and swapping associated data arrays together.

Implemented note improvements in Sections 9–12, including a new early-exit paired-data bubble-sort example and original Question 31. Added the standalone audit `paper2-2025-examiner-report-audit.md`. The 2025 mark scheme contains a series-specific issue: full marks were awarded for Q1(a)(ii) and Q1(b)(ii), so those parts should not be used as ordinary performance-calibration questions.


## 60. June 2023 and June 2024 Paper 22 examiner-report cross-check — 4 December 2026

Compared the 2023 and 2024 Cambridge Principal Examiner Reports for Paper 9618/22 with the current notes. The 2023 report explicitly highlights date functions in the Insert as a weak area; confusion between literal filenames and identifiers; OUTPUT versus RETURN; parameters replaced with prompts; no language-specific functions absent from the Insert; function calls incorrectly prefixed with CALL; and file operations missing modes, filenames or EOF parameters. It also flags vague decomposition/structure-chart explanations, missing selection notation in structure charts, incorrect state-transition labels, string/array confusion, use of + rather than &, and stubs that do not produce known results.

The 2024 report reinforces complete block terminators, exact Insert signatures, function/procedure distinctions, 2D array indexing, string operations, CASE/loop structure and correct file mode/EOF/CLOSEFILE usage. Added a multi-year synthesis file `paper2-examiner-report-trends-2023-2025.md` and incorporated these recurring issues into Sections 9–12.


## 61. Full Paper 2 syllabus, examiner-report and HTML parity checkpoint — 4 December 2026

### Paper boundary and syllabus coverage
- Paper 2 remains syllabus Sections 9–12 only.
- Correct paper mapping: Paper 3 assesses Sections 13–20; Paper 4 Practical assesses Sections 19–20, overlapping the Paper 3 A Level content. Both are outside this Paper 2 resource.
- Added `paper2-syllabus-coverage-audit.md`, mapping every named objective in Sections 9–12 to chapter sections and practice-question references. It records **103 original exam-style questions** across the four chapters (15 + 31 + 26 + 31).
- The FILE data-type wording remains flagged: syllabus §10.1 lists FILE, but the guide's text-file syntax uses filename STRING literals or STRING variables and does not show a FILE-typed declaration. Do not invent syntax.

### Examiner-report audit
- Added `paper2-2025-examiner-report-audit.md` for May/June 2025 Paper 22 and `paper2-examiner-report-trends-2023-2025.md` for recurring 2023–2025 observations.
- Incorporated date functions from the Insert, exact signatures, function/procedure distinctions, parameters, OUTPUT/RETURN, string concatenation, file identifiers/modes, 2D array indexing, bubble sort with paired data and early exit, stepwise refinement, test-data terminology, stubs, structure charts, state-transition diagrams and ADT scenario application into the relevant chapters.
- Section 10 gained a paired-data early-exit bubble-sort example and original Question 31.

### Current chapter integration
- Markdown and HTML versions of all four chapters were updated. HTML duplicate-ID scan: no duplicate IDs in the four chapter pages or index.
- Practice-question counts: Section 9 = 15, Section 10 = 31, Section 11 = 26, Section 12 = 31; total **103**.
- Re-ran syntax integration after note changes: **212** fenced text examples = **169** complete programs, **13** standalone expressions, **3** expression lists, and **27** deliberately schematic/incomplete/non-source teaching blocks. The new paired-data bubble-sort example parses.
- Workshop vector file: 14 fenced text blocks; 13 are pseudocode source examples and **13/13** parse; the remaining block is an expected-output fixture, not source.

### Current parser/lexer verification
- Lexer: **72/72** direct regression tests pass.
- Parser: **80/80** direct regression tests pass.
- Grammar: **68** productions; static reference scan finds zero unresolved lower-case references after accounting for documented aliases/lexical character classes.
- Representative official guide examples: **12/12** parse, including arrays, records, nested IF, CASE with no-parentheses CALL, FOR, BYREF procedure, function/RETURN, REPEAT, WHILE, text files, concatenation and constants.
- Lexer inventory audit: 45 reserved Paper 2 keywords; five word operators; eight built-in function names remain identifiers; TRUE/FALSE are BOOLEAN_LITERAL tokens. A Level-only guide words remain unreserved.

### Boundaries and limitations
- Parser is syntax-only. No semantic analyser, interpreter/runtime, file execution, debugger, worker or production deployment exists.
- SEM01–SEM48 remain planned semantic/runtime acceptance requirements. PR01–PR68 has a separate implementation/test traceability matrix, not an exhaustive-pass claim.
- No GitHub Actions/CI run or browser visual acceptance is claimed.


## 62. Final Paper 2 scope clarification and saved state — 4 December 2026

The linked-list chapter wording was tightened to prevent confusion with the A Level POINTER data type: Paper 2's linked-list implementation uses parallel Data/Next arrays and an INTEGER Start index. This is an array index/reference convention, not pointer declaration syntax. Updated both Section 10 Markdown and HTML, and added the clarification to the syllabus coverage and examiner-trend audits.

Current verified state remains: 103 practice questions across four chapters; 212 fenced text examples (169 programs, 13 expressions, 3 expression lists, 27 schematic/incomplete/non-source blocks); 13/13 pseudocode source examples in the workshop vector file parse; lexer 72/72 and parser 80/80; 68 grammar productions with no unresolved lower-case references after documented aliases/lexical classes. No semantic analyser/interpreter/runtime or CI/browser acceptance is claimed.


## 63. DATE format casing and parser-option regression — 4 December 2026

The lexer already supported configurable component order and separators, but its format tokens were case-sensitive. This was tightened after checking Cambridge Inserts that display the date format as DD/MM/YYYY while the guide's canonical form is dd/mm/yyyy. The lexer now lowercases the option before validation; uppercase/mixed-case tokens are accepted. Supported structure: dd, mm and yyyy exactly once, any order, two identical separators chosen from /, - or .; mixed separators and repeated/missing components are rejected. PseudocodeParser.parse(source, { dateFormat }) already forwards options to the lexer and now has an uppercase-format regression. Direct suites: lexer **77/77**, parser **81/81**.


## 64. RAND range and historical Insert function examples — 4 December 2026

Rechecked the 2027–2029 pseudocode guide's numeric function definition: RAND(x : INTEGER) returns a REAL in the range 0 to x, not including x. For positive x, INT(RAND(x)) therefore produces 0 through x−1. Updated Section 11 with this precise range and kept negative INT behaviour as an explicit workshop convention question.

Reviewed the June 2024 Insert's additional functions: IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY. Added them to Section 11 as historical examples only, with a clear warning that the current examination Insert is authoritative and the historical set is not guaranteed in 2027. The 2023/2024 examiner reports' advice to use date functions from the Insert is now reflected in the notes.


## 65. Active Insert function registry design — 4 December 2026

The pseudocode guide defines core functions, but past Inserts add question-specific string, character, numeric and DATE functions. Reviewed the June 2024 Insert, which includes IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY, alongside the core functions. These must not become permanent reserved words or a global universal function list. The parser already treats function names as identifiers; the semantic analyser must receive the active Insert's function signatures as context and validate arity, argument types and return type. Historical functions absent from the current Insert must be diagnosed as unknown. Added SEM49–SEM53 to the semantic test plan. These are acceptance criteria only; no semantic analyser exists yet.


## 66. Initial static semantic analyser prototype — 4 December 2026

Implemented pseudocode-semantic-analyser.js and a dedicated pseudocode-semantic-tests.js suite. Direct suite: **62/62 passed**. The prototype performs case-insensitive symbol resolution, duplicate declaration checks, scalar/array/record type resolution, constant-aware bounds, array index/dimension and constant-bound checks, record field checks, expression type inference, strict assignment compatibility, Boolean/loop/CASE type checks, routine signatures/calls/BYREF assignability/return type and return-path checks, guide built-in signatures, active Insert function registry, filename STRING literal/variable checks, READFILE STRING destination and WRITEFILE STRING data checks.

Created pseudocode-semantic-analysis-design.md and pseudocode-semantic-coverage.md. SEM01–SEM53 remain a larger acceptance set; the coverage matrix distinguishes static implementation from runtime-pending requirements. No file open-mode lifecycle analyser, virtual file system, interpreter/runtime, debugger or production deployment exists.


## 67. Branch-aware top-level file lifecycle analysis — 4 December 2026

Extended the semantic analyser with a virtual static file-state map. It tracks literal filenames and STRING variable identifiers through sequential top-level statements, IF/CASE branch merges and conservative WHILE/FOR/REPEAT loop merges. It checks READFILE requires READ mode, WRITEFILE requires WRITE/APPEND, EOF requires a file definitely open FOR READ, CLOSEFILE requires open state, double-open, files left open at program exit, and filename-variable reassignment while open. File state that differs between branches becomes UNKNOWN; later unsafe operations are rejected or warned.

Added 15 file lifecycle regression cases, bringing the semantic suite to **77/77 passing**. This is static analysis only: no real file I/O, no proof of WRITE truncation/APPEND persistence/EOF cursor behaviour, and no interprocedural file-state analysis inside routines. The coverage matrix now records this distinction.

## 68. Pseudocode workshop interprocedural file-lifecycle checkpoint — 4 December 2026

The separate `cs/pseudocode-workshop` branch has progressed beyond the earlier Section 67 checkpoint. The static semantic analyser now propagates file state through procedure calls and user-defined function calls in expressions. It binds STRING filename parameters to caller file identities, qualifies routine-local filename variables by call frame, handles BYVAL/BYREF filename reassignment, processes nested calls and branch merges, and widens recursive call paths to UNKNOWN with a warning.

Added FILECALL01–FILECALL20 as direct semantic regression tests. Latest committed direct suites were independently re-fetched and executed together: lexer **77/77**, parser **81/81**, semantic analyser **97/97** (255/255 total). This is not a GitHub Actions/CI result.

Re-ran parser integration against the four current Paper 2 Markdown chapter drafts: 210 fenced `text` blocks = 167 complete programs, 13 standalone expressions, 3 expression lists and 27 excluded diagrams/data/templates/non-source blocks. The exclusions are not parser failures. The 167 complete programs were also passed through semantic analysis, but many are context fragments without their surrounding declarations; resulting undeclared-identifier diagnostics are expected for such fragments and are not a full chapter-wide semantic correctness result.

The 68-production PR01–PR68 parser matrix remains a conformance backlog; 81 passing parser tests do not establish independent positive/negative coverage for every production. The FILE-vs-STRING wording mismatch remains unresolved. Virtual file contents, WRITE truncation, APPEND persistence, EOF cursor behaviour, actual file I/O, interpreter/runtime, worker, debugger and execution UI remain unimplemented. No merge, production deployment or CI/browser acceptance is claimed.



## 69. Routine file-flow return-path regression — 4 December 2026

During adversarial testing, a false-positive file-leak diagnostic was found when an IF/CASE returned on every path but an unreachable OPENFILE followed it. The file-flow analyser now stops processing after direct RETURN and after IF/CASE constructs that return on every path. Added FILECALL19–FILECALL20; both pass. A one-branch early return continues to merge conservatively with the path that proceeds.

Latest direct suites: lexer **77/77**, parser **81/81**, semantic analyser **97/97** (255/255 total). This remains static analysis; runtime I/O and the virtual file system are not implemented.


## 70. Filename identity alias and BYREF write-back audit — 4 December 2026

The separate `cs/pseudocode-workshop` branch now tracks statically known STRING filename values in its file-lifecycle abstract state. A variable assigned a STRING literal is correlated with that literal's file identity; STRING-to-STRING assignment propagates the known identity. IF/CASE merges retain a filename alias only when all branches agree. Differing branch values discard the alias rather than assuming one path.

BYVAL filename reassignment now detaches and updates the callee-local binding. BYREF filename reassignment propagates the new known identity back to the caller, including nested BYREF calls. Reassignment while a file may be open is still diagnosed. Added FILECALL21–FILECALL29 to cover literal aliases, identifier aliases, branch agreement/disagreement, BYVAL local reassignment, and direct/nested BYREF write-back.

Direct execution of the committed source fetched from GitHub: lexer **77/77**, parser **81/81**, semantic analyser **106/106** (264/264 total). This was an isolated direct JS test run, not a GitHub Actions/CI result. The remaining limitation is arbitrary computed/runtime STRING values and unproven path equivalence. No virtual file system, file contents, actual I/O, interpreter, worker or debugger is implemented. Production branch remains untouched; no merge or deployment was performed.


## 71. Chapter code-fence integration rerun — 4 December 2026

Re-ran the parser integration against the current four Paper 2 chapter drafts (Sections 9–12) using the committed \`cs/pseudocode-workshop\` parser. The current documents contain **212** fenced \`text\` blocks: **169** complete programs parsed, **13** standalone expressions parsed, **3** expression lists parsed, and **27** excluded diagrams/data/templates/non-source or incomplete blocks. No included complete program or expression fixture failed parsing.

The 169 complete programs were also run through the static semantic analyser as a diagnostic sweep. It produced 260 error diagnostics across 99 snippets, predominantly undeclared identifiers (SEM001) and type/shape mismatches (SEM004). These chapter blocks are often isolated worked examples that intentionally omit declarations or surrounding context, so this is not a valid full semantic correctness verdict; each diagnostic needs contextual review before it can be labelled a note defect. No semantic errors were auto-fixed.

The direct standalone suites remain lexer **77/77**, parser **81/81**, semantic analyser **106/106**. The semantic analyser is static only. This integration does not claim exhaustive semantic correctness of the chapter notes or full PR01–PR68 grammar coverage.


## 72. Parser conformance and latest verified checkpoint — 4 December 2026

Added seven targeted parser negative tests for malformed top-level, array, record, IF and loop constructs. Added semantic edge cases for reversed array bounds, procedure/function arity and unresolved computed filename values. Latest direct committed-source suites: lexer **77/77**, parser **88/88**, semantic analyser **110/110** (275/275 total).

Re-ran the current Sections 9–12 code fences: 212 total, comprising 169 complete programs, 13 standalone expressions, 3 expression lists and 27 excluded schematic/non-source/incomplete blocks. Every complete program and expression block parsed. A diagnostic-only semantic sweep yielded 260 errors across 99 snippets; many snippets are context fragments with declarations omitted, so this cannot be treated as a full semantic correctness result. No auto-fixes were made from those diagnostics.

The PR01–PR68 map now includes new evidence for malformed top-level tokens, ARRAY OF, empty records, IF THEN/ELSE, REPEAT UNTIL and WHILE ENDWHILE. Remaining positive/negative production gaps are still open. No CI, merge, deployment, runtime execution or production modification is claimed.


## 73. Additional malformed statement parser cases — 4 December 2026

Added ten negative parser tests for incomplete OPENFILE, READFILE and WRITEFILE statements, missing CASE terminator, missing function RETURNS, malformed procedure parameter syntax, missing INPUT/OUTPUT operands and missing ARRAY element type. Current direct suites: lexer **77/77**, parser **98/98**, semantic analyser **110/110** (285/285 total).

These tests strengthen selected grammar productions but do not complete PR01–PR68. The four chapter files are unchanged from the last integration run (212 text fences: 169 programs, 13 expressions, 3 expression lists, 27 exclusions). No CI, merge, deployment or production modification is claimed.


## 74. Aggregate assignment and assignable-target regression update — 4 December 2026

Added positive parser tests for 2D array-element assignment, array-of-record field assignment, and whole-array/record variable assignment. Added semantic checks for assignment to CONSTANT, mismatched whole-array element types and array-of-record field assignment. Current direct suites: lexer **77/77**, parser **101/101**, semantic analyser **113/113** (291/291 total).

These cases strengthen PR41/PR57 and the aggregate assignment semantic gate, but do not complete every possible assignment target or the PR01–PR68 grammar matrix. Chapter files remain unchanged from the last integration (212 text fences). No CI, merge, deployment, runtime execution or production modification is claimed.


## 75. CASE and REPEAT static file-flow refinement — 4 December 2026

CASE filename alias branch merges now have positive/negative tests for matching and conflicting literal values. REPEAT file-flow analysis now models the mandatory first iteration and a possible second iteration; when UNTIL is literal TRUE, the second iteration is excluded. Added tests for filename assignment in REPEAT, safe repeated open/close, and possible double-open if the file remains open.

Latest direct suites: lexer **77/77**, parser **101/101**, semantic analyser **118/118** (296/296 total). This remains bounded static analysis rather than runtime execution or a general fixed-point proof. The PR01–PR68 matrix remains a conformance backlog.


## 76. Branch-sensitive BYREF filename alias correction — 4 December 2026

Adversarial branch tests identified a potential cross-branch contamination risk when a BYREF filename parameter was reassigned in one branch. The analyser now stores routine parameter alias bindings inside the cloned/merged abstract file state. Nested BYREF write-back is therefore branch-specific. Added tests for one-branch reassignment (uncertain identity) and same-value reassignment across both branches (definite identity).

Latest direct suites: lexer **77/77**, parser **101/101**, semantic analyser **120/120** (298/298 total). This is static analysis only; no computed runtime filename values or real file I/O are implemented.


## 77. Argument-list and RETURN parser edge cases — 4 December 2026

Added parser negatives for leading and doubled procedure argument commas, leading function argument comma, and RETURN without a value. Parser suite: **105/105**; lexer: **77/77**; semantic analyser: **120/120** (302/302 total). PR37/PR38 have stronger negative evidence, while the full PR01–PR68 audit remains open.


## 78. Latest parser separator/file-target audit — 4 December 2026

Added six parser tests for clause separators, file-operation targets and optional NEXT identifier. Current suites: lexer **77/77**, parser **111/111**, semantic analyser **120/120** (308/308 total).

Re-ran Sections 9–12: 210 text fences = 167 complete programs, 13 expressions, 3 expression lists and 27 schematic/incomplete/non-source blocks. All 183 actual source program/expression fences parse. The 27 excluded blocks are teaching templates, diagrams, data structures or incomplete code fragments, not parser regressions. This replaces the earlier 212-fence count from the previous extraction method.

PR01–PR68 remains an open evidence map. No CI, merge, deployment, runtime execution or production modification is claimed.


## 79. CASE range semantic validation — 4 December 2026

Added SEM008 regressions for CASE range endpoint type agreement and lower endpoint not exceeding upper endpoint. PR47's static range type/order validation is now directly tested; runtime CASE matching is still not implemented. Latest direct suites: lexer **77/77**, parser **111/111**, semantic analyser **122/122** (310/310 total).

The latest chapter parser integration remains 210 text fences (167 programs, 13 expressions, 3 expression lists, 27 excluded schematic/incomplete/non-source blocks). No CI, merge, deployment or production modification is claimed.


## 80. CASE first-statement line wrapping — 4 December 2026

A parser/grammar mismatch was fixed: the first statement after a CASE branch label or OTHERWISE colon may appear on the following line. The parser now skips newline tokens before reading that first statement. Four regression tests cover ordinary branch and OTHERWISE next-line bodies, with and without intervening blank/comment-only lines.

Current direct suites: lexer **77/77**, parser **115/115**, semantic analyser **122/122** (314/314 total). PR19's CASE line-wrapping coverage is improved; this does not claim general multiline expression support. No CI, merge, deployment or production change.


## 81. Direct parser production evidence refinement — 4 December 2026

Added three AST-level tests for top-level item dispatch (PR21), named record type references in procedure parameters and function return types (PR24), and multiple independently typed record fields (PR30). Their traceability rows are now direct rather than indirect. PR10, PR11, PR13 and PR16 remain indirect by design because they are scanner/helper internals exercised through complete DATE, STRING and numeric token cases.

Direct committed-source suites: lexer **77/77**, parser **118/118**, semantic analyser **122/122** (**317/317** total, zero failures). Tests were run in an isolated JavaScript runtime, not GitHub Actions. The production traceability matrix remains an evidence map, not an exhaustive Cambridge conformance certificate. No merge, deployment, runtime implementation or production change.


## 82. DATE-width and quoted-literal lexical boundaries — 4 December 2026

Four direct lexer regressions now check exact DATE component widths (two-digit day/month, four-digit year) and quote characters used as ordinary content inside the opposite quote-delimited literal type. PR10, PR11 and PR13 now have direct lexical evidence; PR16 remains indirect as a scanner helper exercised through numeric-token tests.

Latest direct-source suites: lexer **81/81**, parser **118/118**, semantic analyser **122/122** (**321/321** total, zero failures). Isolated JavaScript runtime execution only; no CI result. No merge, deployment, runtime implementation or production modification.


## 83. Expression precedence and associativity regression audit — 4 December 2026

Added five AST/negative parser regressions for multiplication over addition, left-associative subtraction, NOT over relational comparisons, AND over OR, and rejection of unparenthesised chained relational comparisons. This verifies the workshop's explicitly documented precedence convention, not a claim that Cambridge mandates a full logical precedence table. Grammar, grammar-coverage and parser-test-plan documents were updated.

Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **122/122** (**326/326** total, zero failures). Isolated JavaScript runtime execution; not CI. No production merge or deployment.


## Semantic expression/type regression checkpoint — 4 December 2026

- Added seven semantic tests covering BOOLEAN requirements for IF/WHILE/UNTIL, mixed INTEGER/REAL relational comparisons, function return-type matching, function argument-type matching, and BYREF assignability.
- The tests passed against the existing analyser; no implementation defect was found, so no semantic analyser code change was made.
- Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **129/129** (**333/333** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source; not CI.
- Updated semantic coverage and Paper 2 conformance audit. Runtime/interpreter/file I/O remain outside current implementation.


## Function return-path verification — 4 December 2026

- Added five tests for nested IF/CASE all-path returns, CASE without OTHERWISE, a CASE fall-through branch, nested IF missing an ELSE return, and unreachable statements after guaranteed RETURN.
- All five passed; no analyser code change was required.
- Latest direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **134/134** (**338/338** total, zero failures). Executed in an isolated JavaScript runtime from fetched committed source; not CI.
- Semantic coverage and conformance audit refreshed. No production merge/deployment.


## Chapter pseudocode fence re-audit — 4 December 2026

- Re-scanned 212 `text`/untagged code fences across Sections 9–12 using the latest workshop lexer/parser.
- 17 whole-program parse non-passes were all intentional non-program content: five expression-only blocks (all five passed the expression/expression-list parser), six diagrams, five schematic syntax templates, and one deliberately incomplete IF illustration.
- No malformed complete program example was identified in this scan. This is a syntax check only, not a semantic proof or external approval.
- Updated `paper2-syllabus-coverage-audit.md` with method and classification. Preserve the earlier documented 183 complete program/expression fence baseline; this scan is a fresh classification check rather than a replacement count.


## Record and Insert-signature semantic verification — 4 December 2026

The isolated pseudocode workshop now has direct semantic regression coverage for nested record fields, array elements containing records, incompatible record assignments, and active examination Insert function metadata. The test set also verifies the eight guide-listed callable functions and their parameter/return contracts, confirms LEFT is only accepted when supplied by the active Insert, checks Insert parameter type unions and return types, and rejects Insert definitions that conflict with guide core functions.

Latest direct-source suites on `cs/pseudocode-workshop`: lexer **81/81**, parser **123/123**, semantic analyser **157/157** (**361/361** total, zero failures). This was isolated direct-source execution, not CI. The Section 11 notes already explain that the current examination Insert is authoritative, that LEFT/date functions may be Insert-supplied, and that historical signatures are not guaranteed in a future paper; no chapter rewrite was necessary for this finding.


## Repeat-loop return-path semantic fix — 4 December 2026

A deeper control-flow regression pass found and fixed a real edge case in the pseudocode semantic analyser: a function whose REPEAT body returns on every possible path was incorrectly flagged as missing a return. REPEAT executes its body at least once, so the analyser now recognises guaranteed returns through that body. WHILE remains non-guaranteed because it may execute zero times; FOR is likewise not treated as guaranteed. Four new tests cover unconditional REPEAT return, nested IF all-path return inside REPEAT, REPEAT without a return, and a WHILE body containing RETURN.

Latest workshop direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **161/161** (**365/365** total, zero failures). Isolated JavaScript execution from fetched committed source, not CI. Workshop changes remain on `cs/pseudocode-workshop`; no production merge or deployment.


## Insert metadata validation checkpoint — 4 December 2026

A code audit found the active Insert registry silently ignored malformed entries and accepted unsupported scalar names into signatures. The workshop analyser now validates the registry container, function identifier, required fields, scalar return type, and each parameter type/type union before registration. Invalid metadata emits SEM015; SEM014 remains reserved for file-identifier and file-lifecycle diagnostics; guide/core collisions remain SEM013. Six negative tests cover malformed container, invalid return type, unsupported parameter type, empty type union, missing fields, and malformed function names.

Latest workshop direct-source suites: lexer **81/81**, parser **123/123**, semantic analyser **167/167** (**371/371** total, zero failures). This is isolated JavaScript execution, not CI. No production merge/deployment.


## Paper 2 chapter vocabulary sweep — 4 December 2026

Ran a supplementary 79-term presence check across Sections 9–12 notes against the official syllabus objectives and Paper 2-relevant pseudocode terminology. All 79 selected terms appeared in the expected chapter file. This is a mechanical presence check only, not a semantic quality or correctness review. The detailed syllabus coverage matrix and external review requirements remain authoritative.


## Deep notes quality review checkpoint — 4 December 2026

The first deep content pass found and corrected: a duplicated `DECLARE Mark : INTEGER` in the Section 11 CASE-range example; four REAL accumulator initialisers that used integer literals (Section 10 row/column/temperature totals and Section 11 product-price total); and a contradictory Section 10 linked-list insertion/deletion trace. The linked-list example now inserts Y between B and the existing X, with correct link updates and verified resulting chains before/after deletion.

A syntax sweep covered all 210 explicit `text` fences: 167 parse as complete programs and 43 are intentional fragments, expressions, templates or diagrams. Ten representative complete contextual programs passed both parser and semantic analysis with no errors. Individual isolated snippets can still produce expected undeclared-identifier/type/file-lifecycle diagnostics because many are intentionally fragments or rely on context; the Function-versus-OUTPUT snippet is intentionally incorrect and asks learners to repair it.

All 103 original practice questions have corresponding suggested-answer details blocks and matching closing tags. These are internal checks only. External teacher/learner review remains pending; FILE declaration syntax remains an open guide/syllabus ambiguity.


## Whole-record and whole-array assignment coverage — 4 December 2026

Added Section 10 explanations for whole-record assignment between variables of the same record type and whole-array assignment when arrays have the same number of elements and same element type. The notes distinguish whole-array assignment from unsupported slice syntax. Existing semantic regression tests cover compatible/incompatible whole-array assignments and same/different record types. Targeted contextual checks confirm valid examples pass and invalid array size/type combinations are rejected.

The updated syntax sweep covers 212 explicit text fences: 169 complete programs parse; 43 non-passes are intentional expressions/templates/diagrams/fragments. No malformed complete program was identified in this sweep.


## Pseudocode presentation and ADT worked examples — 4 December 2026

Section 9 now explicitly teaches the guide's presentation conventions: uppercase keywords, mixed-case/case-insensitive identifiers, valid identifier characters and starting character, indentation, and `//` comments. Section 10 now includes array-state traces for stack push/pop and circular queue Front/Rear wrap-around. These are explanatory traces, not required ADT implementation pseudocode.


## Examiner-report precision follow-up — 4 December 2026

Section 10 now distinguishes first-file creation/replacement from appending to an existing file, with a warning not to invent file-existence functions. Section 12 now explains the initial state arrow and labels transitions with the triggering input/event and resulting output/action where specified. These changes address recurring observations recorded in the 2023–2025 examiner-report trend audit.


The Section 12 state-transition diagram practice question now specifies the initial state and the output associated with each event; its answer includes the initial arrow and input/output labels, matching the examiner-report precision guidance.


## 4 December 2026 — deeper content and HTML consistency checkpoint

A content-quality pass identified two important teaching/delivery issues and corrected them:

1. Structure-chart notation was not explained explicitly enough. Section 12 now teaches module rectangles, call connectors, selection diamonds for either/or branches, curved-arrow repetition, open-circle data parameters/returns and filled-circle control/flag values. Question 27 now tests selection, a BOOLEAN control/flag parameter, and complete data/return direction rather than only a hierarchy tree. Evidence checked against Cambridge Paper 2 questions/mark schemes including 9618/21/M/J/23 and 9618/22/O/N/23.
2. Section 10's queue description mixed two Rear conventions. The chapter now consistently defines Rear as the last occupied position and explains that the next enqueue advances it. Alternative next-free conventions must not be mixed with this model.

The HTML versions had drifted from the Markdown source. Synchronized all four pages, including whole-record and whole-array assignment, linked-list insertion/deletion chains, REAL initial values (0.0), nested-IF input, the CASE range declaration, RAND/INT presentation, and state-transition labels. Exact code/diagram block parity is now 229/229 after HTML entity normalization; no duplicate IDs or broken in-page anchors were found.

Latest syntax inventory: 215 text/pseudocode fences = 171 complete programs, 13 standalone expressions, 3 expression lists and 28 intentional teaching fragments/diagrams/data representations. Direct-source regression tests remain lexer 81/81, parser 123/123, semantic 167/167 = 371/371 (not CI).

A contextual limitation remains: semantic analysis of isolated chapter snippets produces undeclared-identifier, missing-routine and open-file diagnostics where declarations or surrounding operations are intentionally shown in separate examples. The sole return-completeness diagnostic was the deliberate incorrect OUTPUT-instead-of-RETURN sample in Question 23. No SEM002 type-compatibility or SEM005 array-bound diagnostics appeared. Do not describe this sweep as complete semantic proof.

Next: continue a section-by-section manual check of each worked solution and practice answer against the syllabus, guide and sampled mark schemes; external teacher and timed learner review remain open.


## Semantic diagnostic namespace correction — 4 December 2026

A final review caught that SEM014 was already used for file-identifier and file-lifecycle diagnostics. The Insert metadata validator initially reused that code, which would have made unrelated errors ambiguous. It now emits **SEM015**; SEM014 remains reserved for file-related checks. Six Insert metadata regression tests were updated and pass, while the existing file tests continue to assert SEM014. Full direct-source suites remain **371/371** (81 lexer, 123 parser, 167 semantic), with zero failures; isolated execution, not CI.


## Section 9 practice-answer completeness — 4 December 2026

Manual review of the Section 9 practice set found three pseudocode answers that omitted declarations: the seven-day temperature counter, the five-number total, and the flowchart-to-pseudocode pass/fail example. Added complete declarations and appropriate types. REAL totals now initialise with 0.0. The three revised programs pass the current parser and semantic analyser with no diagnostics.

Section 12 structure-chart selection, iteration and parameter/return markers are now reflected in the learning objectives, Question 7 answer, quick revision and mastery checklist. Markdown/HTML block parity and anchor checks remain clean.


## Final structure-chart practice checkpoint — 4 December 2026

Question 27 has been made a six-mark complete interface exercise: ReadOrder supplies OrderTotal and IsMember; Main passes OrderTotal using an open-circle data marker and IsMember using a filled-circle control/flag marker to CalculateFinalCost; the selected alternative function returns FinalCost; CalculateFinalCost returns it to Main; Main passes it to DisplayResult. This tests selection, control/data marker distinction and arrow direction in one scenario.

Final verification after the change: direct-source suites **371/371** with zero failures (not CI); syntax inventory **215** text/pseudocode fences (171 programs, 13 expressions, 3 expression lists, 28 intentional non-source teaching blocks); Markdown/HTML block parity **229/229**; zero duplicate HTML IDs and broken in-page anchors. Three completed Section 9 answer programs pass parser and semantic analysis without diagnostics.


## Structure-chart interface correction — 4 December 2026

Reviewing the revised Section 12 Question 27 exposed an interface omission: ReadOrder was said to supply OrderTotal and IsMember to Main, but the suggested chart omitted the corresponding upward return markers. A ValidateOrder child was also shown without any specified inputs or output. The exercise is now coherent: ReadOrder reads and validates, returns both values to Main, and ValidateOrder has been removed. The answer now accounts for all specified parameter and return flows through CalculateFinalCost and DisplayResult. Markdown and HTML were updated together.

The correction follows the June 2023 Paper 21 structure-chart question and examiner guidance: the mark scheme awards for correctly labelled/interconnected modules, all and only required parameters, and a selection diamond; the examiner report notes the common omission of the diamond for an "either" relationship. The official 2027–2029 pseudocode guide does not define structure-chart symbol notation. A focused HTML check confirms 19 text code fences correspond to 19 PRE blocks; 7 Mermaid diagrams are rendered separately, with one SVG observed in the page source. No claim of full-page parity from this focused check.


## Section 10 ADT follow-up — 4 December 2026

Added explanatory coverage for circular queue full/empty state conventions and linked-list boundary cases (head insertion, head deletion, tail deletion, empty-list insertion and deleting the only node). This is conceptual array/ADT understanding, not a request to write ADT implementation pseudocode.

Corrected a Markdown/HTML ordering mismatch for the whole-record assignment example. Section 10 now has exact ordered parity across 74 text pseudocode fences and 74 HTML PRE blocks; no duplicate HTML IDs. The new explanations are present in both formats.

Re-ran workshop direct-source suites: lexer 81/81, parser 123/123, semantic 167/167 = 371/371, zero failures. Not CI.


## Section 9 practice answer validation — 4 December 2026

Question 14's flowchart-to-pseudocode answer used Mark without a declaration. Added `DECLARE Mark : INTEGER` and synchronized HTML. The complete pseudocode answers in Questions 5, 8 and 14 were each run through the current parser and semantic analyser: **3/3** passed with zero diagnostics. Exact ordered Markdown/HTML parity for the 24 Section 9 text code fences was also verified, with no duplicate HTML IDs.


## Section 11 practice-answer quality pass — 4 December 2026

Corrected contextual gaps in the expression-precedence examples (declared Result), the CASE-range example (declared/input Mark), and the record-function exercise (explicit BinRecord type and Bins[1:2,1:4] array declaration). Question 23's OUTPUT-instead-of-RETURN example remains intentionally incorrect as the exercise asks learners to identify and repair it.

The 20 text pseudocode blocks in the practice set were checked with the current parser and semantic analyser: 19 pass without diagnostics; the sole diagnostic is the deliberate Question 23 function that does not RETURN. Section 11 Markdown/HTML exact ordered text-block parity is 98/98, with no duplicate HTML IDs.


## Four-chapter delivery and Section 12 contextual validation — 4 December 2026

Clarified that Section 12 Q21 amends an existing program with declarations already in place, and Q24's Main variables are already declared. Contextual parser/semantic checks of Q9's header/body, Q21's amendment, Q24's function/call, and Q30's complete integrated program all passed: 4/4 with zero diagnostics.

Full text-code parity recheck: Section 9 24/24, Section 10 74/74, Section 11 98/98, Section 12 19/19 — total **215/215** Markdown text fences match HTML PRE blocks in exact order after entity decoding. Four HTML pages have zero duplicate IDs and zero broken in-page anchors. This is not a full accessibility or visual browser review.


## Section 10 contextual example verification — 4 December 2026

Validated four context-dependent data-structure answers with their surrounding declarations: record-field access, nested 2D-array traversal, array-of-record assignment, and 2D-array-of-record field assignment. All four parse and pass semantic analysis with zero diagnostics. Contextless fragments such as isolated field assignments and individual file commands naturally produce undeclared/open-file diagnostics when detached from the surrounding question; they are not complete programs. Standalone bubble-sort, linear-search, file-reading and array-processing answers also passed the focused checks.


## Section 10 paired-array bubble-sort answer completion — 4 December 2026

A manual answerability review found that original practice Question 31 (bubble sort with associated sensor identifiers) asked candidates to write pseudocode but its suggested answer only referred them to the earlier worked example. That was not a self-contained model answer. Replaced the cross-reference-only answer with a complete Cambridge-style solution: declarations, initialised swap flag/pass counter, conditional WHILE outer loop, count-controlled FOR inner loop with decreasing bound, adjacent comparison, paired swaps of the key and identifier arrays, and early termination. The code follows the worked algorithm in Section 4.8 and makes clear that the arrays are already populated by the scenario. The Markdown and HTML versions were updated together.

Evidence cross-check: the June 2024 Paper 22 examiner report highlights common losses from missing declarations/initialisation, incorrect pseudocode syntax, and failing to preserve data/parameter requirements; the June 2024 Paper 21 report also stresses correct function endings, RETURN rather than OUTPUT, and exact file handling. The existing Section 10 file questions already use quoted filename identifiers, include the filename in EOF/CLOSEFILE, use an EOF-controlled WHILE loop, close files, and distinguish WRITE from APPEND. The Section 11 examples already include complete function endings, distinguish OUTPUT from RETURN, and pass values through parameters rather than replacing parameters with prompts. No additional changes were justified in those reviewed examples.

Source evidence: Cambridge 9618 June 2024 Principal Examiner Report for Teachers, Paper 21 and Paper 22, pp. 16–24 of the PDF (Paper 21/22 comments); official PDF: https://www.cambridgeinternational.org/Images/673617-june-2024-examiner-report.pdf. The guide's BYREF rule (one marker may apply to several parameters passed by the same method) is confirmed in the official 2027–2029 pseudocode guide, §8.3, p. 24: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf.


### Verification of the paired-array bubble-sort correction — 4 December 2026

- Re-fetched the committed Section 10 Question 31 source and ran the complete solution through the current Paper 2 parser and semantic analyser: parse succeeded with zero parser diagnostics; semantic analysis returned zero diagnostics.
- Independently traced the algorithm on four five-element cases: mixed order, already sorted, reverse order, and duplicate keys. All four outputs were ascending and every identifier remained paired with its original reading (including duplicate values).
- Rechecked Section 10 Markdown/HTML code-block parity after the edit: **75/75** text fences match the 75 HTML PRE blocks in exact order after entity decoding. No duplicate HTML IDs or broken in-page anchors.
- Re-fetched and directly executed the complete workshop regression suites: lexer **81/81**, parser **123/123**, semantic analyser **167/167** — **371/371** total, zero failures. This is direct-source execution, not GitHub Actions/CI.
- Latest notes-branch checkpoint after this work: `a62bafaede4c12aaade72abcf9b7d04d499b0bb1`. No production merge/deployment.


## Section 9 flowchart and Section 12 life-cycle comparison precision — 4 December 2026

A further answer-quality review produced two small but justified refinements:

1. Section 9 exam technique now explicitly tells candidates to label each decision's outgoing flowchart arrows (for example, Yes/No). This is supported by the June 2024 Paper 21 examiner report, which records missing Yes/No labels from a decision diamond as a common error (official report PDF, Paper 21 Question 2(a), pp. 17–18): https://www.cambridgeinternational.org/Images/673617-june-2024-examiner-report.pdf. Existing practice diagrams already contain branch labels; the new reminder makes the marking risk explicit.
2. Section 12 Question 6's Iterative-versus-RAD comparison was refined to avoid implying that iterative development only receives user feedback at the end of a cycle. Both approaches can use feedback; RAD is distinguished by its stronger emphasis on rapid prototyping, time-boxed development, intensive user involvement and potentially reuse/rapid-development tools. The question's answer remains scenario-aware and does not claim RAD is unrelated to iterative development.

Updated both Markdown and HTML for Sections 9 and 12. Full four-chapter text-block parity after excluding Mermaid diagram PRE blocks: Section 9 **24/24**, Section 10 **75/75**, Section 11 **98/98**, Section 12 **19/19**; all match in exact order after entity decoding. All four HTML pages have zero duplicate IDs and zero broken in-page anchors. This is a text-block/anchor consistency check, not a full visual/accessibility audit.


## Section 12 test-data terminology correction — 4 December 2026

A deeper check against the May/June 2025 Paper 22 examiner report found that the quick revision sheet had compressed **extreme** and **boundary** into one label. The report explicitly lists normal, boundary, abnormal and extreme as technical descriptors, and warns candidates not to replace them with vague labels such as low/high/limit. The May/June 2025 Paper 21 mark scheme also accepts overlapping labels (boundary/extreme/normal) for valid endpoint examples. Section 12 now distinguishes the terms: extreme = lowest/highest valid value; boundary = values at, just inside or just outside the validation transition; abnormal = invalid input, which may overlap with a just-outside boundary test. It explains that an exact valid endpoint can be normal, extreme and boundary at once. Added a scenario-constraint warning (for example, do not use negative sensor values when the sensor cannot produce them), updated the Section 12 example table and Q18 answer, and synchronized HTML.

Sources: Cambridge 9618 June 2025 Principal Examiner Report for Teachers, Paper 22, Q6(a), PDF p. 21: https://www.cambridgeinternational.org/Images/ (report mirror text checked at https://dynamicpapers.com/paper/2015/09/9618_s25_er/); Cambridge 9618/21 May/June 2025 Mark Scheme, Q6(a), p. 10: https://dynamicpapers.com/wp-content/uploads/2015/09/9618_s25_ms_21.pdf. These are older-syllabus trend evidence; the 2027–2029 syllabus remains the scope authority.


### Post-edit validation — all four chapter pages — 4 December 2026

After the Section 12 test-data terminology refinement, re-fetched all four Markdown and HTML chapter pairs. Ordered text-code parity (excluding Mermaid diagram blocks): Section 9 **24/24**, Section 10 **75/75**, Section 11 **98/98**, Section 12 **19/19**. All blocks match in exact order after HTML entity decoding. All four HTML pages have zero duplicate IDs and zero broken in-page anchors. The Section 10 Q31 bubble-sort program remains parser- and semantic-clean; its four independent algorithm traces remain ascending and preserve key/identifier pairs. The workshop's latest re-fetched direct regression suites remain lexer **81/81**, parser **123/123**, semantic **167/167** = **371/371**, zero failures; these are direct-source tests, not CI. No pseudocode workshop source was changed during this notes-only pass.


## Section 12 life-cycle model selection answer refinement — 4 December 2026

A final review against the June 2025 Paper 22 examiner report found two answer-presentation improvements. First, the report specifically warned that candidates answered why a life cycle is used instead of why different models are needed; Section 12 now explicitly distinguishes these question types and directs candidates to compare project constraints (requirement stability, prototype speed, user availability, risk, budget and timescale). Second, original Question 5 asked candidates to choose a model but the suggested answer listed Iterative and RAD together. Rewrote the primary model answer to select Iterative and justify it from the scenario; RAD remains an acceptable alternative only when separately justified through rapid prototyping, time-boxing and intensive user involvement. Markdown and HTML updated together. Source: Cambridge 9618 June 2025 Principal Examiner Report for Teachers, Paper 22, Question 1(a)(i), lines/pages corresponding to PDF p. 22; report URL https://www.cambridgeinternational.org/Images/ (text checked at https://dynamicpapers.com/paper/2015/09/9618_s25_er/).


### Final chapter parity after life-cycle answer refinement — 4 December 2026

Re-fetched all four chapter Markdown/HTML pairs after the latest Section 12 changes. Ordered text-code block parity remains exact: Section 9 **24/24**, Section 10 **75/75**, Section 11 **98/98**, Section 12 **19/19** (Mermaid blocks excluded). No duplicate IDs or broken in-page anchors. Section 12 Q5's selected Iterative answer and RAD alternative are synchronized in both formats. No pseudocode source changed in this refinement; the previously recorded 371/371 direct workshop tests remain applicable to the unchanged workshop source.


## Test-plan execution-state precision review — 4 December 2026

Section 12 testing notes were refined to distinguish the planned and observed parts of a test plan. Before execution, test data and expected results are specified independently from the program, using the requirements/specification. When the test is run, the actual result is recorded, compared with the expected result, and marked Pass/Fail. If a fault is fixed, relevant tests are repeated as regression tests and results updated. Added an explicit warning not to invent actual results before a test has been run. Updated Section 12 Markdown and HTML together.

Cross-checks during this pass:
- Re-read official 2027–2029 syllabus §12.3: the requirement is to understand the need for a test strategy and test plan and their likely contents, plus choose normal, abnormal and extreme/boundary data. It does not prescribe one rigid template. Official source: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf (PDF pp. 30–31).
- Re-read the official 2027–2029 pseudocode guide §8.3 and §9.1: the BYREF grouping used in Section 11 Q22 and Section 12 Q30 is valid (the keyword need not be repeated for consecutive parameters passed by the same method); file identifiers may be literal strings or STRING variables, and EOF takes the file identifier. Official source: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf (PDF pp. 24–25).
- Section 12 Q30 structure-chart-derived pseudocode parses successfully and semantic analysis returns zero diagnostics.
- Four-chapter Markdown/HTML parity after the latest edit (Mermaid diagram PRE blocks excluded): Section 9 24/24, Section 10 75/75, Section 11 98/98, Section 12 19/19; exact ordered matches. All four pages have zero duplicate IDs and zero broken in-page anchors.
- No pseudocode workshop source changed. The last complete direct-source regression run remains 371/371 (lexer 81/81, parser 123/123, semantic 167/167); not CI.



## Practice-answer audit continuation — 4 December 2026

Continued the Section 9 and Section 12 practice-answer review, focusing on whether suggested answers visibly satisfy the command word and mark allocation.

- Section 12 Question 17: retained the existing four-mark allocation shown in the heading. Clarified the suggested answer so it distinguishes planned test cases/data/expected results from actual results and Pass/Fail outcomes, which are recorded only after tests are run. Updated Markdown and HTML together.
- Section 12 Question 12: the question allocates three marks to each syntax, logic and run-time error scenario. Expanded each suggested answer to make three assessable elements explicit: identify the error type, explain the fault in the given scenario, and state the correction. The logic-error answer also retains the necessary Count > 0 precondition before division. Updated Markdown and HTML together.
- Rechecked the Section 9 opening practice questions and Section 12 Questions 1–31 for obvious answer/mark-allocation gaps. No further change was justified in this focused pass.
- Final ordered Markdown-to-HTML code-block parity (both backtick and tilde fences; Mermaid diagrams excluded): Section 9 **24/24**, Section 10 **75/75**, Section 11 **98/98**, Section 12 **19/19**. All four HTML pages have zero duplicate IDs and zero broken in-page anchors.
- No pseudocode workshop source changed. The latest full direct-source regression baseline remains **371/371** (lexer 81/81, parser 123/123, semantic analyser 167/167); it was not rerun during this notes-only answer audit and is not CI.
- No production changes, merges or deployments. External teacher review and timed learner testing remain open.


## Further ADT and subroutine answer audit — 4 December 2026

Reviewed Section 10 Questions 17–21 and Section 11 Questions 17, 20–23 for mark-allocation visibility and scenario-specific explanation.

- Section 10 Q21 (5 marks): expanded the structure-choice answer to explain the record, array-of-records and queue choices, explicitly connect FIFO to arrival order, and show a dot-notation update for the selected student's year group. Added a five-point marking guide to make the intended credit explicit.
- Section 11 Q17 (3 marks): made the formal parameter versus supplied argument distinction explicit and added the relationship between them at the procedure call.
- Section 11 Q20/Q21 (4 marks each): clarified BYVAL copy semantics versus BYREF reference semantics, including the resulting caller-variable values and why the original variable does or does not change.
- Section 11 Q22 (5 marks): added explicit marking checkpoints for the BYREF swap procedure. Confirmed the single BYREF keyword applies to the following same-mode parameter in the header under the 2027–2029 pseudocode guide.
- Section 11 Q23 (4 marks): clarified why OUTPUT does not satisfy a function's return contract and added explicit correction/marking checkpoints.
- Updated matching Markdown and HTML files together.
- Final ordered Markdown/HTML code-block parity (backtick and tilde fences; Mermaid excluded): S9 24/24, S10 75/75, S11 98/98, S12 19/19. All four HTML pages have zero duplicate IDs and zero broken in-page anchors.
- No pseudocode workshop source changed; no claim of a new workshop regression run. The latest recorded direct-source baseline remains 371/371.
- No production changes, merges or deployments. Teacher review and timed learner testing remain open.


## 4 December 2026 — ADT, loop and subroutine edge-case continuation

Continued the Paper 2 answer-quality audit on `cs/paper2-notes`, starting from checkpoint `5139a3e42c6a9d27fa049ff7b16ceb2d4b0121c0`.

- Section 10: added explicit queue overflow/underflow and empty-to-nonempty / nonempty-to-empty transition checks, including the need to follow the question's Front/Rear and full/empty convention. Circular wrap-around remains conceptual; no ADT implementation pseudocode is required. Existing notes already cover stack overflow/underflow, circular queue state disambiguation, linked-list insertion/deletion at the head and tail, insertion into an empty list, and deletion of the only node.
- Section 11: added loop-progress warnings for WHILE/REPEAT and wrong-direction FOR STEP; clarified that every function execution path must return a compatible value; added the semantic distinction that BYREF needs an actual caller variable to reference, whereas BYVAL can receive a value/expression. The official guide's explicit rules remain controlling: unspecified passing defaults to BYVAL, same-mode parameter keywords need not be repeated, and functions must not have BYREF parameters.
- Section 12: re-audited integration testing, stubs, alpha, beta and acceptance testing. Existing coverage already distinguishes module-interface testing, temporary replacement modules, internal alpha testing, external beta testing and customer/user acceptance; no change was justified.
- Markdown and matching HTML pages updated together for Sections 10 and 11. Section 12 unchanged.
- This is a notes-only pass. Workshop source and the 371/371 direct-source baseline were not rerun or changed. No production changes, merges or deployments.


### Validation — ADT and programming edge-case continuation (4 December 2026)

- Re-fetched all four Paper 2 Markdown/HTML chapter pairs after the edits.
- Ordered Markdown text-fence / HTML PRE parity, excluding Mermaid diagram PRE blocks: Section 9 **24/24**, Section 10 **75/75**, Section 11 **98/98**, Section 12 **19/19**. Every block matches in exact order.
- Duplicate HTML IDs: **0** across Sections 9–12. Broken in-page anchors: **0**.
- The Section 10 and Section 11 additions are prose-only; no pseudocode examples or workshop source were changed.
- No fresh workshop regression run was performed. The latest recorded direct-source baseline remains **371/371** (lexer 81/81, parser 123/123, semantic analyser 167/167); not CI.
- Section 12 was reviewed but not modified. No production changes, merges or deployments.


## 4 December 2026 — FOR STEP direction correction and cross-chapter validation

A deeper Section 11 loop-semantics review found an over-generalised sentence: the notes said that a FOR loop does not execute whenever the start value is greater than the end value, without limiting that statement to the basic form without an explicit STEP. That contradicted the same chapter's descending example (10 TO 1 STEP -1) and Cambridge's guide.

- Corrected the explanation in Section 11 Markdown and HTML: the no-STEP form does not execute when start > end; with an explicit STEP, the counter advances by the stated increment until it reaches or passes the end value, so a negative STEP supports a descending sequence.
- Verified against the official 2027–2029 pseudocode guide, §7.1, PDF p. 20: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf (the no-STEP rule is stated at guide lines corresponding to p. 20; the STEP rule immediately follows and explicitly permits negative increments).
- Re-fetched all four Paper 2 Markdown/HTML pairs. Ordered code-block parity (backtick and tilde fences; Mermaid excluded): S9 **24/24**, S10 **75/75**, S11 **98/98**, S12 **19/19**. All code blocks match in exact order after HTML entity decoding.
- Duplicate HTML IDs: **0** across all four pages. Broken in-page anchors: **0**.
- No pseudocode workshop source changed. No fresh workshop regression run is claimed; the latest recorded direct-source baseline remains 371/371 (lexer 81/81, parser 123/123, semantic analyser 167/167), not CI.
- No merge, production change or deployment.


## Official syllabus version correction — 4 December 2026

A fresh check of Cambridge's live official 2027–2029 9618 syllabus PDF shows **Version 3, published October 2026**, superseding the Version 2 (December 2025) update referenced in earlier checkpoints. Version 3 changes only a weblink on PDF p. 43; Version 2's paper-route/calculator clarification remains recorded. No subject-content change is listed in Version 3, so the Section 9–12 content audit remains applicable, but all future checks must cite Version 3 as the current syllabus authority. Official source: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf, PDF p. 48 (changes table).


## Correction to syllabus-version statement — 4 December 2026

The immediately preceding note claiming a Version 3 (October 2026) syllabus was incorrect and is superseded. A fresh check of Cambridge's official qualification page and its official 2027–2029 syllabus update PDF confirms that the latest published update is **Version 2, published December 2025**. The official update lists only a clarification on which papers are taken for each level and calculator use (page 11); it does not announce a Version 3. The base syllabus PDF still displays Version 1, with the Version 2 update document serving as the latest change notice. Use Version 2 as the current syllabus authority until Cambridge publishes a newer update.

Official sources:
- Qualification page: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/
- Official Version 2 update: https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf
- Base syllabus PDF: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf


## Continued cross-chapter audit — 4 December 2026

### Paper 2 spot-checks
- Section 10: manually traced the circular-queue worked sequence (enqueue A/B/C, dequeue A, enqueue D/E, dequeue B, wrap and enqueue F); the final logical order C, D, E, F and Front/Rear indices are consistent. Reviewed overflow/underflow, first enqueue/final dequeue, and the distinction between a rear index pointing at the last item versus the next free position. Re-traced linked-list insertion Question 24: Start 2 -> A(index 2) -> B(index 4) -> C(index 1); insertion at index 3 correctly sets Next[3]=1 and Next[4]=3. The file-search Question 25 checks EOF before READFILE, exits after a match, closes the file, and reports the result.
- Section 11: rechecked Questions 17–24. Parameter/argument distinction, BYVAL copy semantics, BYREF caller-variable semantics, the two-BYREF swap, OUTPUT versus RETURN, and the integrated array loop are internally consistent. The official-guide constraints remain: BYREF parameters are for procedures, not functions; BYVAL is the default unless specified.
- Section 12: rechecked test-strategy/test-plan distinction, valid boundary values 0 and 100 for the inclusive 0–100 mark range, abnormal values -1/101 and wrong-type input, isolated validation-rule test, maintenance classifications, and discount amendment. No correction identified in this pass.

### Paper 1 audit continuation
- Chapter 1 interactive calculations and practice answers spot-checked: base conversion, minimum signed/unsigned bit width, BCD digit encoding, Unicode U+0041 conversion, two's-complement negative values, signed overflow, bitmap pixel-data size, sound sample-size arithmetic, and RLE explanation. No numerical error identified in the reviewed examples. Sound plot control has a minimum of four points, avoiding division by zero in the sample spacing.
- Chapter 2: verified the IPv4 subnet explorer's network/broadcast/host-range arithmetic and its special-case /31 and /32 code paths. The visible selector currently offers /8, /16 and /24–/30 only, so /31 and /32 branches are defensive code rather than user-selectable options. Confirmed the page explicitly includes the syllabus-required mobile/cell-phone network, modem, PSTN and dedicated-line hardware, and its IP classifier carefully says “outside RFC 1918 private ranges” rather than claiming every such address is publicly routable.
- Chapter 3: confirmed the sensor table explicitly covers temperature, pressure, infra-red and sound sensors; earlier exact-phrase scans missed “Pressure” because it appears as a table-cell label rather than the phrase “pressure sensor”. The hardware page also covers the named printers, storage, VR headset, buffers and memory types.
- Chapter 4: compared the corrected assembly instruction table with Cambridge's example instruction set. LDM/LDR/CMP immediate forms use #n; ADD/SUB have separate memory-address and #n/Bn/&n forms; numeric prefixes are explained correctly. The two-pass example's symbol addresses match its displayed source listing.

### Current authority / release boundary
- Superseding the erroneous Version 3 note: Cambridge's official qualification page and Version 2 update PDF confirm Version 2 (December 2025) is the latest published 2027–2029 syllabus update. See the correction entry above. The base PDF still identifies itself as Version 1; use it together with the official Version 2 update notice.
- No new code edits or regression runs in this audit pass. No merge, database migration, production change or deployment.


## 2026-12-04 continuation — Paper 1 exam-practice and interaction audit

Audited the current `cs/notes-quality-upgrade` branch (read-only content review; no Paper 1 source changes in this pass).

- **Chapter 2 / Communication:** reviewed all 20 MCQ keys/explanations and 12 structured-question indicative answers. Checked the worked subnetting case `192.168.4.37/24` → mask `255.255.255.0`, network `192.168.4.0`; streaming calculation 3.5 Mbit/s × 20 min = 4,200 Mbit = 525 decimal MB. Both are correct. Reviewed interactive logic for network-model selectors, topology routes, cloud/media/hardware selectors, stream calculator, IPv4 subnet calculator, RFC1918 classifier, DNS stepper and CSMA/CD stepper. Arithmetic and route explanations are internally consistent in the reviewed paths.
- **Chapter 3 / Hardware:** reviewed all 25 MCQ keys/explanations and 16 structured questions. Buffer example: after two seconds occupancy is 6 kB; with 20 kB capacity and 25 kB incoming, 14 kB is accepted and 11 kB rejected; after processing 9 kB, 11 kB remain. Correct under the question's stated arrival-before-processing assumption. Reviewed laser sequence, buffer producer/consumer model, memory selector, monitoring/control examples, gate explorer, truth-table checker/reveal and circuit selector. Gate truth functions and examples are consistent.
- **Chapter 4 / Processor Fundamentals:** reviewed all 20 MCQ keys and 13 structured questions, including RTN/fetch, interrupt sequence, two-pass assembler, five addressing modes, masks/shifts and two assembly traces. The checked traces produce ACC=12 with the conditional branch skipping `LDM #0`, and IX=2 / ACC=13 in the indexed-addressing example. No answer-key or arithmetic correction identified in this pass.
- **Static wiring check:** every literal `$('id')` reference found in the three chapter scripts resolves to an ID in its corresponding HTML page: Communication 30/30, Hardware 56/56, Processor 62/62. This is a static check only; dynamically generated elements and live browser interactions remain untested.
- **Sync review:** `cs/sync.js` maps local objective, section, quiz, attempt, bookmark, note, paper-record and preference data to the CS cloud tables; guest/local operation remains available. The CS migration is already applied in the live project. Local changes debounce by 1.8 seconds and retry failures with backoff. The asynchronous `beforeunload` flush remains a browser acceptance risk. Cloud reads now use stable primary-key pagination in 1,000-row pages, avoiding the earlier single-query cap. No database or production changes were made during this source audit.
- No fresh browser regression, Playwright run, or live deployment was performed. No merge, deployment, or Supabase migration was performed.


### Additional dashboard / sync integration check — 2026-12-04

Reviewed the Paper 1 dashboard's `initCloud()` and account event handlers against `cs/sync.js`. The dashboard registers the guest-progress import promise, exposes Import/Discard actions, updates the cloud-status label from sync state, and refreshes dashboard progress on `cs-synced`. Account sign-out calls the guarded `signOut(false)` path; the sync layer attempts a flush and refuses sign-out while pending changes remain or a cloud error leaves local progress at risk. Account switching clears data owned by a different browser account before pulling the new account's records. No source change made. This remains a source-level review; timing, browser unload and real Supabase RLS/table behaviour require a browser preview and the approved migration.


## 2026-12-04 — Repository-wide branch inventory and integration preparation

- Enumerated all 26 remote branches and compared each against `main`. Full disposition and ahead/behind counts are saved in `STUDYHUB-WORKFLOW/BRANCH_INTEGRATION_PLAN.md`.
- The useful CS work is split across three branches: `cs/notes-quality-upgrade` (12 Paper 1 source files), `cs/paper2-notes` (latest Paper 2 notes/research and current handover), and `cs/pseudocode-workshop` (17 workshop-specific implementation/design/test files). Their histories diverged; do not merge all three heads mechanically.
- Compared the 12 changed CS source-file blobs on `cs/notes-quality-upgrade` against `cs/paper2-notes`. All 11 now match exactly. The Chapter 4 instruction table correction and the explanatory #/B/& prefix note were copied with matching HTML structure to `cs/paper2-notes` and `cs/pseudocode-workshop`.
- Paper 2 notes on `cs/paper2-notes` are newer than the corresponding note pages on `cs/pseudocode-workshop`; use the former. Preserve the workshop-only source/test/design files and the workshop's larger research history under a separate filename during final integration rather than overwriting the current Paper 2 research log.
- The separate `ai-team/operating-handbook` branch adds 13 documentation files. Its `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md` conflicts with the current Paper 2 handover at the same path; reconcile the current handover and preserve the older detailed record as an archive if needed.
- Resource, physics and old chapter branches were reviewed. Main already contains later resource-library content and the merged physics work; several resource branches contain older URLs or older page versions. `privacy/remove-phone-number` changes only a Maths progress label from 3/8 to 2/8 and does not remove a phone number. Do not merge stale branches blindly.
- Vercel read-only inspection: production remains READY on `main` commit `8c084c09bd8a2d575c805c0f8bfde58489512356`. Latest READY preview found for `cs/notes-quality-upgrade` is on commit `d8f7a407f58fd17bf9a64d21b9c53fcebf72de8c`; the branch is 7 commits ahead of that deployment, so it is stale relative to current source. No browser QA was run and no new deployment was created.
- No merge, rebase, branch deletion, force update, Supabase migration, production deployment, promotion or settings change was performed.


## 2026-12-04 — Chapter 4 interrupt correction and latest Paper 2 integration rerun

- Rechecked the 2027–2029 official 9618 syllabus §4.1 and the 9618/13 October/November 2023 mark scheme. The exam sequence is: check the interrupt flag at the end of the F–E cycle; identify source and check priority; save registers if accepted; load the ISR address into PC; service the interrupt; restore registers; re-enable lower-priority interrupts. Updated the chapter explanation, MCQ, five-mark keyboard-interrupt answer and interactive order stepper to include all seven stages. The stepper option values and JS sequence now match exactly.
- Corrected the fetch-cycle structured answer to match the displayed RTN order: MAR receives the PC address, PC increments, memory at MAR is transferred to MDR, then MDR is copied to CIR.
- Synced the corrected `processor-fundamentals.html` and `processor-fundamentals.js` blobs across `cs/notes-quality-upgrade`, `cs/paper2-notes` and `cs/pseudocode-workshop`.
- Compiled all five active chapter/dashboard JavaScript files in the isolated JS runtime: `cs/app.js`, `cs/chapter.js`, `cs/communication.js`, `cs/hardware.js`, `cs/processor-fundamentals.js` — **5/5 syntax checks passed**. Processor page: 87 unique IDs, zero duplicates; 62/62 literal JS ID references resolve; all 7 interrupt-step options match the JS order; checked structural HTML tag counts are balanced.
- Re-ran current workshop direct suites from committed source in the isolated JS runtime: lexer **81/81**, parser **123/123**, semantic analyser **167/167** — **371/371 passed**, zero failures. Not GitHub Actions/CI and not browser QA.
- Re-ran syntax integration against the current four Paper 2 Markdown notes. Current extraction is **214 `text` fences** (Section 9: 24, Section 10: 74, Section 11: 97, Section 12: 19): **170 complete programs**, **13 standalone expressions**, **3 expression lists**, and **28 intentionally excluded data/diagram/template/incomplete/teaching blocks**. All included programs/expressions parse. This supersedes the earlier 215/171 extraction record.
- Ran a diagnostic-only semantic sweep on the 170 complete-program fences: 85 snippets produced 231 diagnostics (SEM001 184, SEM003 7, SEM004 24, SEM014 5, SEM010 5, SEM013 5, SEM012 1). Manual context review shows the non-SEM001 diagnostics are associated with declarations/types/procedures/functions shown in adjacent fences, file lifecycle stages shown separately, or the deliberate invalid OUTPUT-instead-of-RETURN example in Section 11 Question 23. This is not a complete semantic correctness verdict; isolated fences often depend on surrounding context. No notes were auto-fixed from this sweep.
- Sources: official 2027–2029 syllabus §4.1, https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf#page=19 ; 9618/13 O/N 2023 mark scheme Q9, https://dynamicpapers.com/paper/2015/09/9618_w23_ms_13/ .
- No browser testing, merge, deployment, migration or production change.


### Shared Supabase profile dependency

Live read-only inspection confirmed `public.profiles` has `id`, `display_name`, timestamps, forced RLS and owner-scoped policies. The `auth.users` sign-up trigger `on_auth_user_created` invokes `public.handle_new_user()`. Its SECURITY DEFINER function has EXECUTE revoked from `anon` and `authenticated`; do not create a duplicate profile table/trigger or modify shared auth.


## 2026-12-04 — Local-only account fallback and backup-import integrity

- Vercel project inspection showed no configured environment-variable entries, but the tracked root `config.js` exists and its project URL and publishable key match the active StudyHub Supabase project. The live project is healthy and the CS migration is applied. Cloud sync is configured in source; local-only mode is only the fallback when configuration or the Supabase client library is unavailable.
- Fixed the account view so it no longer presents sign-up/sign-in forms when cloud sync is unconfigured or the Supabase client library failed to load. It now explains that progress is local and links to the Progress & backup view. Added a defensive `requireCloud()` guard to account/auth API methods so they return a useful local-only error rather than dereferencing a null Supabase client.
- Hardened backup import: the backup data shape is validated before any local progress keys are removed. It checks object/array types for the known progress keys, nested arrays for objective/section/tool state, object values for quiz summaries, and string/length constraints for notes. Invalid or incompatible backups leave existing progress untouched.
- Isolated tests: backup validator **10/10** cases passed (valid, empty, null legacy values, malformed object/array shapes, malformed nested values and oversized notes). Import-flow harness **3/3** passed (invalid backup makes no changes; cancelled import makes no changes; confirmed valid import replaces only allowed keys and reloads). Updated `cs/app.js` and `cs/sync.js` both pass isolated JavaScript syntax compilation.
- Synced both files to `cs/paper2-notes` and `cs/pseudocode-workshop`; all three active CS branches are intended to carry identical Paper 1/dashboard source files.
- No browser test, database migration, merge, deployment or production change. Cloud account sync remains unconfigured until the project owner deliberately supplies config and verifies the shared profile dependency and CS migration.


## 2026-12-04 — Critical objective-progress sync mapping correction

- A cross-check of dashboard `CH.codes` against the sync layer's positional `LOC` map found a real defect. Hardware had 13 objectives in the dashboard but only 12 in `LOC`, omitting `3.2.5`. Processor Fundamentals had a shifted code sequence: `4.1.9` was missing and an incorrect `4.2.6` appeared; all CPU objectives from that position onward could be attributed to the wrong code during cloud save/restore.
- Regenerated the `sync.js` `LOC` map from the dashboard's authoritative code arrays: Hardware now includes `3.2.5`; CPU now uses `4.1.1`–`4.1.9`, `4.2.1`–`4.2.5`, and `4.3.1`–`4.3.3`. Added a source comment that LOC order must remain identical to `app.js` because local progress is positional.
- Synced the corrected `cs/sync.js` to `cs/notes-quality-upgrade`, `cs/paper2-notes` and `cs/pseudocode-workshop`.
- Regression check: all four chapters now match exactly (17/17 Information Representation, 15/15 Communication, 13/13 Hardware, 17/17 Processor Fundamentals). A simulated save-to-code and code-to-index restore round trip passed for **62/62 objectives**.
- The CS migration is already applied. A read-only count found zero `cs_objective_progress` rows and one `cs_section_progress` row, so no objective rows were found that could have been shifted by the old CPU mapping. No cloud data was changed.


## 2026-12-04 — Chapter tool-progress registry alignment

- Compared each chapter's configured `CH.labs` list with the tool IDs actually recorded by its chapter script. Information Representation's generic `toolFor` map matches all 9 configured tools; Communication matches 11/11; Hardware 8/8; Processor Fundamentals had one extra recorded activity, `bus-transfer`, missing from the dashboard list.
- Added `bus-transfer` to Processor Fundamentals' dashboard lab registry. All four chapters now have exact set equality between configured tools and recorded tool IDs: **9/9, 11/11, 8/8, 11/11**. The activity was already saved locally/cloud-side; it was simply omitted from the dashboard's completion count.
- Rechecked syllabus section IDs and objective-to-section maps: all configured section IDs and all 62 objective section mappings resolve to real HTML IDs. The two dashboard-only literal selector references `feedback` and `nextq` are dynamically generated by `app.js`; the hash route links are handled by the `VIEWS` router rather than static anchors. No duplicate IDs or broken chapter-page anchors found.
- No browser testing performed.


## 2026-12-04 — Cross-branch source audit and environment reconciliation

- Rechecked the Paper 1 dashboard fallback objective-code registry. Its dormant Hardware fallback omitted the final 3.2.5 objective even though the active explicit map already contained it. Corrected the fallback and copied the identical cs/app.js blob to all three active CS branches. The app and sync source files now have matching blob SHAs across cs/notes-quality-upgrade, cs/paper2-notes and cs/pseudocode-workshop.
- Compared the Paper 2 source on cs/paper2-notes and cs/pseudocode-workshop. The notes branch held the newer, more complete versions of Sections 9–12. Synced all eight Markdown/HTML files from the audited notes branch to the workshop branch; all eight now have identical blob SHAs. Workshop-specific lexer/parser/semantic tools and tests were preserved.
- Re-ran the workshop tests directly: lexer 81/81, parser 123/123, semantic analyser 167/167. Re-parsed the current 214 text fences from the four Paper 2 notes: 170 programs, 13 standalone expressions and 3 expression lists parse; 28 non-program/data/diagram/template fragments are excluded by design.
- Reconciled old environment notes using read-only live checks. Root config.js exists on main and all three CS branches. Supabase project zdsxfiswxneufjhvpgug is ACTIVE_HEALTHY; migration 20261202150726 cs_tables is recorded as applied; all eight cs_* tables exist with RLS enabled and four owner-scoped policies each. The shared profiles table, its owner-scoped policies and auth.users sign-up trigger also exist. Direct information_schema.columns confirms cs_paper_records has marks_obtained and marks_total, matching the committed migration and sync.js payload. A compact table-list response disagreed on this table; direct SQL metadata was used to resolve the discrepancy.
- No SQL was changed or written, no migration was applied, and no production settings were changed. End-to-end browser sign-in/cloud-sync tests remain deferred until after merge as requested.
- Supersedes earlier statements in this log that the root config was absent or that cloud configuration was unprovided. These statements are historical checkpoint notes, not current state.


## 2026-12-04 — Dashboard, sync and dependency regression pass

- Fixed a latent fallback mismatch in cs/app.js: Hardware fallback objective codes now include 3.2.5. Verified the four dashboard objective lists match sync LOC exactly: IR 17/17, Communication 15/15, Hardware 13/13, Processor 17/17 (62 total).
- Fixed sync race handling in cs/sync.js. When a restored session belongs to the existing local owner, edits made before the auth callback now get marked dirty before the first cloud pull. Dirty timestamps now advance monotonically per key to prevent same-millisecond edits from being cleared as already saved. An isolated same-millisecond regression harness passed (timestamps 101 then 102).
- Fixed aggregate MCQ accuracy accounting. Communication, Hardware and Processor now accumulate each submitted answer rather than replacing the prior attempt summary; isolated checks confirmed 20/12 becomes 21/13 after one correct answer. Chapter 1 already used cumulative per-answer accounting. Dashboard aggregate accuracy therefore uses a consistent chapter-level history model.
- Updated the five CS pages' pinned Supabase browser SDK from 2.45.4 to 2.120.0. Verified the config → SDK → sync script order on all five pages and copied identical HTML blobs to all three active CS branches. Browser sign-in/cloud-sync verification remains deferred until after merge; this dependency update is not a browser QA pass.
- Fresh JS syntax checks passed for app.js, sync.js, chapter.js, communication.js, hardware.js and processor-fundamentals.js; all six blobs are identical across the three active CS branches. MCQ structure passed for 15 IR, 20 Communication, 25 Hardware and 20 Processor questions (four options, valid answer index and explanation each).
- Shift/bit-mask spot checks passed for all six shift modes and test/set/clear/toggle operations. Chapter 2 subnet calculator and streaming arithmetic spot checks remain correct. No browser QA, merge or deployment.


## 2026-12-04 — Final content precision and accessibility pass

- Chapter 2: corrected the Communication learning-outcome wording from “CSMA/CD collision detection and avoidance” to “collision detection, jam signalling and random back-off”, avoiding confusion with CSMA/CA. The lesson itself correctly describes collision detection, jam signalling, random back-off and retransmission, and distinguishes classic shared-medium Ethernet from modern full-duplex switched links.
- Chapter 4: clarified that a software interrupt is generated by a program/system instruction (for example, a software-interrupt instruction requesting an OS service); ordinary program errors are not automatically software interrupts and many processor faults are handled as exceptions.
- Executed the actual subnet calculator implementation in an isolated harness: /8, /16, /24, /30, /31 and /32 outputs correct; invalid octet rejected. Executed the actual streaming calculator: 5 Mbit/s × 30 min = 9000 Mbit = 1125 MB, ideal 20 Mbit/s download = 7.50 min. All six logic-gate truth tables and shift/mask spot checks passed.
- Static accessibility pass across the five CS pages: 94 input/select/textarea controls all have an associated or wrapping label; 51 buttons have accessible text; no icon-only unlabeled buttons found. All five pages include viewport metadata and shared responsive CSS; breakpoints, reduced-motion handling and horizontal scrolling for the wide F-E diagram are present. This is source inspection, not screen-reader or browser QA.
- Recompiled all six shared JavaScript files after the latest fixes; all pass and remain byte-identical across the three active CS branches.


## 2026-12-04 — Correction: include tilde-fenced pseudocode blocks

The earlier 214-block parser sweep counted triple-backtick fences but missed tilde-fenced text examples. Re-running both fence styles against the current Markdown and HTML gives 222/222 text code blocks in exact order, plus 14/14 Mermaid diagrams. The parser classifies 175 complete programs, 13 standalone expressions and 3 expression lists as parseable (191 total); 31 remaining blocks are intentionally non-source templates, data, diagrams, incomplete fragments or deliberately invalid teaching examples. All 191 included cases parse successfully. This supersedes the earlier 214 / 170-program / 28-excluded checkpoint counts.


## 2026-12-04 — Paper 1 Chapter 1 source-level content and interaction audit

Read-only audit of `cs/notes-quality-upgrade` Chapter 1 (`cs/information-representation.html`, `cs/chapter.js`, `cs/app.js`); no source changes were needed.

### Practice content
- Checked all 15 MCQ keys and explanations. The conversions, BCD, signed ranges/two's complement, overflow, colour depth, bitmap arithmetic, sampling-rate/channel effects, vector selection, Unicode and RLE explanations are consistent.
- Checked all 13 structured-answer mark points and calculations, including minimum bit widths, 44.1 kHz stereo sample count, bitmap byte-size calculations, sampling resolution, Unicode U+0041, BCD 45, and the combined 10-frame bitmap + stereo audio raw-size calculation. The structured set totals 48 marks.
- Static data-shape check: all 15 MCQ answer indices are within the four-option range; all 13 structured questions have positive mark allocations. This does not replace an independent second-marker review of every mark point.

### Interactive calculations and source wiring
- Reviewed the base-conversion, minimum-bit-width, BCD, character/UTF-8, two's-complement, signed add/subtract, bitmap-size, sound-size/quantisation, RLE and bitmap/vector-choice tools.
- Checked edge handling in source: unsigned negative maxima rejected; signed min/max ordering validated; values outside selected two's-complement range rejected; safe-integer checks protect large conversion/bitmap/sample calculations; zero/negative sample rate or duration rejected; non-digit BCD input rejected; multi-code-point character input rejected; RLE output escapes user text.
- Verified the nine dashboard lab IDs exactly match the nine chapter tool IDs: base, minimum-bits, BCD, character, signed, bitmap, sound, RLE and format.
- All 45 unique literal `$('id')` references in `chapter.js` resolve to Chapter 1 HTML IDs. The page has 74 IDs, zero duplicate IDs, 12 local fragment links and zero broken local anchors.
- All 22 input/select controls are inside associated labels. Chapter 1 has 17 learning outcomes and 17 objective codes in its chapter script; the dashboard and chapter tool registries agree.

### Limitations
This was static source/content review, not browser execution, screen-reader testing, responsive visual QA or a fresh runtime test of the interactive calculations. No Paper 1 code was modified. The previously recorded Paper 1 browser-acceptance and cloud-sync gates remain open.


## 2026-12-04 — Paper 1 Chapter 1 and cross-chapter dashboard consistency audit

### Chapter 1 source/content review
- Read-only audit of `cs/notes-quality-upgrade` Chapter 1 (`cs/information-representation.html`, `cs/chapter.js`, `cs/app.js`); no Chapter 1 source change was needed.
- Reviewed all 15 MCQ keys/explanations and all 13 structured-answer mark points/calculations. Checked binary/hex conversions, BCD, signed ranges/two's complement, overflow, pixel depth/bitmap size, sampling rate/resolution/channel counts, Unicode U+0041, RLE and the combined bitmap/audio size. The structured set totals 48 marks. All MCQ answer indices are within the four-option range and all structured questions have positive mark allocations.
- Reviewed the base-conversion, minimum-bit-width, BCD, character/UTF-8, two's-complement, signed add/subtract, bitmap-size, sound-size/quantisation, RLE and bitmap/vector-choice tool source. Edge checks include invalid digits, unsafe numeric ranges, invalid signed widths, invalid character length, invalid dimensions, non-positive sound settings and escaped RLE text.
- Chapter 1 page static checks: 74 IDs, zero duplicates, 12 local anchors, zero broken anchors, 45 unique literal DOM references all resolved, and 22/22 form controls inside labels. Its 17 learning outcomes and 17 objective codes are consistent.

### Four-chapter dashboard/chapter alignment
- Compared dashboard objective descriptions with chapter-script `LOS` arrays. Found stale Communication dashboard wording for CSMA/CD (it still said “collision detection and avoidance”, while the chapter correctly described collision detection, jam signalling and random back-off). Also found minor wording drift in the client-server/peer-to-peer and WWW objectives.
- Corrected `cs/app.js` to match the chapter wording for CSMA/CD and the client-server objective; changed the Communication chapter's “WWW” to the full “World Wide Web” phrase so dashboard and chapter wording match exactly.
- Rechecked all four chapters: objective descriptions match **17/17, 15/15, 13/13 and 17/17**; objective-code arrays match where separately declared; dashboard lab registries match chapter tool IDs (**9/9, 11/11, 8/8, 11/11**).
- All four pages have zero duplicate IDs, zero broken local fragment links and zero unresolved literal JS DOM references. All 65 input/select/textarea controls across the four pages are wrapped in labels.
- The six shared source files `app.js`, `communication.js`, `chapter.js`, `hardware.js`, `processor-fundamentals.js` and `sync.js` have identical blob SHAs across `cs/notes-quality-upgrade`, `cs/paper2-notes` and `cs/pseudocode-workshop`.

### Limits
This is source/content/static wiring verification. No browser, screen-reader, responsive visual, end-to-end cloud-sync or fresh JavaScript runtime test was performed in this pass. The Paper 1 preview/browser acceptance gate remains open. No merge, deployment, migration or production change.


## 2026-12-04 — Official Cambridge source-version and scope clarification

A fresh check of the official Cambridge 2027–2029 documents found a version-label inconsistency that supersedes earlier notes describing Version 2 as the current syllabus:
- The currently served 2027–2029 syllabus PDF's change-history page 48 identifies **Version 3, published October 2026**, and says its only change is an updated weblink on page 43.
- The same PDF cover still displays **Version 2**, and the separate syllabus-update PDF still describes Version 2 (December 2025). Record this as an internal version-metadata inconsistency rather than silently choosing one label.
- The Version 2 assessment clarification (which papers are taken at each level and calculator use) remains part of the current syllabus text. The Version 3 note reports no teaching/content change, so the established Paper 2 Sections 9–12 pseudocode scope and Paper 4 Sections 19–20 code scope are unchanged.
- The official 2027–2029 Pseudocode Guide for Teachers remains **Version 1 (September 2024)**.
- The pseudocode guide says continuation lines should align and are not numbered; it does not prescribe every legal line-break position. Accordingly, the new parser tests for line breaks after an assignment operator and inside delimiters are recorded as implementation robustness/formatting support, not as claims that Cambridge explicitly requires those exact continuation positions.
- For SEM39, the guide says constants are normally declared at the start unless it is desirable to restrict their scope. It does not state a general same-name local/global variable shadowing or nested-block scope policy. Keep that convention unresolved; do not enforce a guessed shadowing rule.

Official sources: 2027–2029 syllabus PDF (change-history page 48); 2027–2029 Pseudocode Guide for Teachers (Version 1, cover and Section 1.4).


## 2026-12-04 — Latest pseudocode workshop regression checkpoint

The workshop branch's current direct CI suite is **402/402 passing**: lexer 83/83, parser 128/128, semantic analyser 191/191. Workflow run `47350799688` tested source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`; all six lexer/parser/semantic implementation and test blobs were re-fetched at that commit and the current workshop branch head and match exactly. The current named test inventory is 402, with all names unique.

Recent static semantic additions cover core built-in arity/type edges, BYVAL/BYREF marker switching, forward routine calls, constant expressions in array bounds, routine-local/global constant scope, and the 1D/2D array/record assignment matrix. The PR01–PR68 appendix remains 68 productions, 205 references, 163 unique referenced names, zero unmatched references.

Actual interpreter execution, physical/virtual file I/O, runtime parameter copy/reference behaviour, debugger/stepper and browser acceptance remain unimplemented. No merge, deployment, production promotion or database mutation was performed.


## 2026-12-04 — Latest pseudocode workshop CI checkpoint (405 tests)

The workshop regression inventory now contains lexer 83, parser 128 and semantic 194 (**405 named tests**). The latest successful GitHub Actions run is **47351363821**, testing source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`: **405/405 passed, zero failures**. The six lexer/parser/semantic implementation and test blobs were re-fetched at the tested commit and current workshop branch head and match exactly; subsequent changes were documentation-only.

Recent additions include SEM34 1D/2D array and record assignment compatibility, SEM39 routine-local/global constant scope, SEM32 DATE format evidence reconciliation, and SEM50 registered Insert DATE function argument/return-type checks. The PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched references.

The successful CI run validates lexer/parser/static semantic regression tests only. Actual pseudocode execution, file I/O, runtime parameter semantics, debugger, browser and accessibility acceptance remain future work.


## 2026-12-04 — Active Insert registry coverage reconciliation

The workshop's SEM49/SEM51/SEM52 matrix was updated to reflect existing tests for valid Insert function registration, malformed registry metadata, missing fields, invalid return types, parameter unions, core-function replacement protection, custom LEFT registration, accepted/rejected union arguments and return-type checking. The outstanding integration task is to load the actual active exam Insert metadata automatically and verify the full per-paper signature catalogue. The latest direct CI result remains **405/405 passing** (run `47351363821`); no source/test files changed in this documentation pass.


## 2026-12-04 — SEM48 function return-path edge audit (409 tests)

Added four SEM48/SEM24 regressions for REPEAT's guaranteed first iteration and WHILE/FOR zero-iteration possibilities. The first FOR fixture failed because it used `<-` rather than Cambridge `←`; after correction, CI run `47355445294` passed lexer 83/83, parser 128/128 and semantic 198/198 (**409/409**). All 409 names are unique and all six implementation/test blobs match the tested workshop commit and current branch head. The analyser remains a static, bounded path checker rather than a full control-flow engine. Active Insert auto-loading remains outstanding.
