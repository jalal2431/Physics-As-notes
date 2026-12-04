# StudyHub Cambridge AS Pseudocode Workshop — Product and Technical Specification

**Project:** StudyHub · Cambridge International AS & A Level Computer Science 9618  
**Target:** AS Paper 2, syllabus 2027–2029  
**Design branch:** `cs/pseudocode-workshop`  
**Status:** Specification draft — lexer (81/81), recursive-descent parser (123/123) and static semantic analyser (167/167 latest recorded) prototypes exist. Interpreter, virtual file system, runtime I/O and UI remain unimplemented  
**Research authority:** `cs/paper2/RESEARCH.md`, especially Sections 1–18, 25–26 and 33–34  
**Official syntax authority:** [Cambridge 9618 Pseudocode Guide for Teachers (2027–2029)](https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf)  
**Official syllabus:** [Cambridge 9618 syllabus (2027–2029)](https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf)  
**Feature reference only:** [Pseudocode Pro](https://www.pseudocode.pro/)

---

## 1. Product goal

Build a lightweight, responsive, easy-to-use browser workshop in which a student can write Cambridge 9618 AS pseudocode, execute it, inspect the result and understand mistakes.

The workshop should be more interactive than static notes but remain focused on the exact AS Paper 2 syllabus. Quality, correctness, responsiveness and clear learning feedback take priority over feature count.

The workshop is a learning environment, not a general-purpose programming IDE and not a copy of Pseudocode Pro.

The formal implementation grammar and semantic notes are maintained separately in [`pseudocode-workshop-grammar.md`](pseudocode-workshop-grammar.md). Original regression and acceptance vectors are maintained in [`pseudocode-workshop-test-vectors.md`](pseudocode-workshop-test-vectors.md).

### Core outcomes

A student should be able to:

1. Write pseudocode using the Cambridge 2027–2029 conventions.
2. Run a complete algorithm and see its output.
3. Respond to `INPUT` statements while the program is running.
4. Step through execution and inspect variable values.
5. See syntax and run-time errors with useful line/column locations.
6. Set breakpoints and inspect a trace table.
7. Insert, adapt and learn from reusable syllabus-relevant algorithm patterns.
8. Practise procedures, functions, arrays, records, searching, sorting and text-file algorithms.
9. Run supplied test cases and compare actual output with expected output.
10. Work on a desktop or phone without the interface becoming slow or difficult to use.

## 2. Non-negotiable project constraints

- Use Cambridge's official 2027–2029 pseudocode guide as the syntax authority.
- Target AS Paper 2 only. Clearly label any future A2 feature as out of scope rather than silently adding it.
- Do not copy Pseudocode Pro source code, proprietary assets, private implementation details or paid content. Use only its public feature descriptions as product inspiration.
- Do not use `eval()`, `Function()`, dynamic JavaScript execution, or execute user text as JavaScript.
- Parse pseudocode into an internal representation and interpret that representation using our own bounded runtime. The first parser prototype is implemented; it now supports complete programs and standalone expression fragments. The interpreter remains future work.
- Run locally in the browser. No AI API, paid API, subscription, trial, metered service or external execution service.
- Do not add Supabase tables, change authentication, alter RLS, or sync student source code to the cloud.
- Keep the workshop on `cs/pseudocode-workshop`, separate from the frozen Paper 1 code and the completed notes branch.
- Do not change production `main`, merge branches, promote or deploy without explicit owner approval.
- Do not modify Mathematics or Physics content.
- No implementation begins until the grammar, runtime semantics, UI states and acceptance tests in this specification have been reviewed internally.

## 3. Syllabus boundary

### 3.1 Supported AS constructs

The intended supported subset covers the pseudocode required across Paper 2 Sections 9–12 and the relevant Section 10/11 data and programming objectives.

**Fundamentals**
- Identifiers, comments (`//`), declarations and constants.
- `INTEGER`, `REAL`, `CHAR`, `STRING`, `BOOLEAN`, `DATE`. The AS syllabus §10.1 also lists ARRAY and FILE in its pseudocode data-type parenthesis; ARRAY is implemented as a structural type, while FILE's declaration status is unresolved because the guide's text-file syntax uses a filename literal or STRING variable and shows no FILE variable declaration. Do not present this mismatch as settled.
- Keywords are uppercase; identifiers use mixed case, are case-insensitive, begin with a letter and contain only letters, digits or underscores. Reserved keywords cannot be identifiers.
- Integer literals use denary notation. REAL literals contain at least one digit on each side of the decimal point. CHAR literals use single quotes; STRING literals use double quotes and may be empty. BOOLEAN literals are `TRUE` and `FALSE`.
- DATE values are valid calendar dates, normally written `dd/mm/yyyy`; the task's stated date format must be followed and the value should be treated explicitly as DATE. The lexer/parser accept an explicit `dateFormat` option. The default is `dd/mm/yyyy`; a configured format must contain `dd`, `mm` and `yyyy` exactly once in any order, separated consistently by `/`, `-` or `.`. Format-token casing is ignored. The task-stated format must be passed explicitly; do not infer locale.
- `DECLARE` uses one identifier per declaration: `DECLARE Identifier : DataType`.
- `CONSTANT Identifier = LiteralValue` accepts a literal only; do not allow a variable, another constant or an expression as the constant value.
- Assignment using `←`.
- Arithmetic, relational and Boolean expressions.
- `DIV`, `MOD`, string concatenation using `&`.
- `INPUT` and `OUTPUT`; INPUT accepts a variable/assignable target, while OUTPUT accepts one or more comma-separated values.
- Parentheses and the guide-defined arithmetic precedence; the guide does not fully define logical precedence, so the workshop's explicit logical-precedence convention is documented separately and examples should use parentheses for clarity.

**Selection**
- `IF ... THEN ... ENDIF`.
- `IF ... THEN ... ELSE ... ENDIF`.
- Nested IF statements.
- `CASE OF ... ENDCASE`.
- Value ranges and a final `OTHERWISE` branch.

**Iteration**
- Inclusive `FOR ... TO ... NEXT`.
- `STEP`, including negative increments.
- `REPEAT ... UNTIL` (body executes at least once).
- `WHILE ... ENDWHILE` (condition checked before the body).

**Structured programming**
- Procedures and procedure calls using `CALL`. Procedure and function bodies contain one or more statements; empty routine bodies are rejected.
- Functions, return types and `RETURN`.
- Parameters and arguments.
- `BYVAL` and `BYREF`; BYVAL is the default.
- Consecutive parameters may share a BYVAL/BYREF marker, matching the guide.
- BYREF parameters in procedures; do not allow BYREF function parameters.
- Local variables, parameter scope and call stack.

**Data structures**
- Fixed-length, homogeneous 1D and 2D arrays with explicit lower/upper bounds, using square brackets and the Cambridge `ARRAY[lower:upper]` / `ARRAY[lower1:upper1,lower2:upper2]` forms.
- Array indexing and bounds checking.
- User-defined record types and field access using dot notation.
- Arrays of records, including 2D arrays where appropriate.

**Text files**
- A virtual, in-memory file system.
- `OPENFILE` in `READ`, `WRITE` or `APPEND` mode; a file is open in one mode at a time.
- `READFILE` reads the next line into a STRING variable.
- `WRITEFILE` writes data to the open file; WRITE creates/replaces the file contents, while APPEND adds after existing content.
- `EOF(fileIdentifier)` returns TRUE when no more lines remain, including an empty file; `CLOSEFILE` closes the handle.
- Reading and writing lines as strings, with correct EOF handling and file-mode behaviour.

**Supplied functions and operators**
- Implement the Cambridge pseudocode functions relevant to the AS Insert, including `MID`, `RIGHT`, `LENGTH`, `LCASE`, `UCASE`, `INT`, `RAND` and `EOF`. Keep the catalogue extensible for additional routines supplied in an exam question (for example, `IS_NUM` appears in reviewed exam material); verify each exact signature/behaviour from the relevant Insert rather than guessing.
- Implement the defined arithmetic, comparison and Boolean operators.
- The Insert remains authoritative for any function signature supplied in an examination. The workshop should explain signatures and use, not encourage memorising functions that Cambridge supplies.

### 3.2 Explicit exclusions

Do not teach or implement these as AS Paper 2 requirements:

- Object-oriented programming, classes, inheritance, constructors and object methods.
- Random-file handling.
- A2 binary search or other A2-only algorithms.
- Required pseudocode implementations of stacks, queues or linked lists. The current syllabus requires conceptual ADT understanding and array implementation knowledge, not writing their implementation pseudocode.
- Translation of Cambridge pseudocode into JavaScript, Python or another language.
- General-purpose operating-system, filesystem or network access.

The workshop may later provide conceptual visualisations for ADTs, but those are not interpreter syntax features and must not be confused with AS pseudocode requirements.

## 4. Learning experience and interface

### 4.1 Main workspace

Desktop layout:
- **Editor pane:** large pseudocode editor with line numbers and lightweight syntax highlighting.
- **Execution pane:** output, input prompts and run status.
- **Inspector pane/tabs:** variables, arrays/records, trace table and call stack.
- **Snippet/library panel:** reusable algorithm patterns and short explanations.
- **Reference panel:** searchable Cambridge syntax guide and operator/function reference.

Mobile layout:
- Stack the editor and execution panels.
- Use clear tabs for Output, Variables, Trace, Call Stack and Files.
- Keep Run, Step, Pause and Reset controls visible without horizontal scrolling.
- Preserve readable code and touch-sized controls.

### 4.2 Editor

- Use a lightweight editor built around a real HTML textarea, a synchronized syntax-highlighted mirror and a line-number gutter. Do not add a large framework or slow external editor dependency in the first release.
- Preserve the textarea as the actual keyboard-accessible editing surface; the highlight mirror is presentational only.
- Provide line numbers, syntax highlighting, matching block hints and clear error underlining/markers.
- Keep indentation and tabs predictable.
- Provide basic undo/redo and select-all/copy/paste behaviour through normal browser editing.
- Do not auto-correct valid Cambridge syntax into another language.
- Optional autocomplete should be limited to Cambridge keywords and known identifiers; it must never silently rewrite program logic.

### 4.3 Execution controls

Required controls:
- **Run:** execute until completion, input request, breakpoint, error or execution limit.
- **Step:** execute the next statement/step.
- **Pause:** stop a running program at the next safe interpreter boundary.
- **Continue:** resume after a pause or breakpoint.
- **Reset:** clear runtime state and return to the start.
- **Clear output:** clear only the output panel, not the source.
- **Test:** run the selected test cases and report pass/fail.

When a program reaches `INPUT`, pause execution and display a typed input prompt. Resume only after a valid input has been supplied or the student cancels/resets. If the target is a whole record variable (or an array element whose type is a record), display a field-by-field typed form so each record field receives a correctly typed value.

**Step granularity:** one step executes the next source statement or control-flow event. IF/CASE conditions, FOR initialisation, NEXT increment/check, WHILE condition checks and REPEAT UNTIL checks are visible steps. A CALL enters a procedure/function; provide Step Into as the default and consider Step Over/Step Out if they can be implemented without making the interface confusing. Breakpoints pause before the selected source line executes. A trace row is recorded after each completed step, with watched variable values. INPUT pauses at the statement until a value is supplied.

### 4.4 Inspector

**Variables**
- Show name, declared type, current value and scope.
- Expand arrays and records.
- Clearly distinguish an uninitialised value from zero, FALSE or an empty string.

**Trace table**
- Record line/statement, step number and selected variable values.
- Allow the student to choose which variables to watch.
- Support stepping through loops and nested conditions.
- Keep the trace bounded and allow clearing/resetting it.

**Call stack**
- Show active procedure/function calls and parameters.
- Make BYVAL copies and BYREF references observable in a way that helps explain the difference.

**Virtual files**
- Show the in-memory files available to the current run.
- Show file contents and the current open mode/pointer where useful.
- Do not read or write arbitrary files on the student's device.

## 5. Execution and interpreter architecture

### 5.1 Pipeline

Use a conventional, testable pipeline:

1. **Lexer:** convert source text into tokens with line and column positions.
2. **Parser:** validate Cambridge syntax and produce an abstract syntax tree (AST).
3. **Static checks:** check declarations, duplicate identifiers, known types, parameter counts and obvious type mismatches where possible.
4. **Interpreter:** evaluate the AST using explicit environments, typed values and a call stack.
5. **Execution controller:** handle Run, Step, Pause, Continue, breakpoints, input requests and execution budgets.
6. **UI adapter:** display output, errors, variable snapshots, trace rows and call-stack changes.

Do not transpile the student's source into JavaScript and do not evaluate source text as JavaScript.

### 5.2 Source locations and diagnostics

Every token and AST node should retain its source line and column.

Diagnostics should include:
- category: syntax, type/semantic, input or run-time;
- concise explanation in student-friendly language;
- exact line and column where possible;
- the relevant source line;
- a specific correction hint without silently changing the source.

Examples:
- missing `ENDIF`;
- unknown identifier;
- incorrect number/type/order of parameters;
- function used as a procedure or procedure used as a value;
- array index outside declared bounds;
- division by zero;
- file operation attempted in the wrong mode;
- attempt to use a function parameter as BYREF.

### 5.3 Runtime semantics

The interpreter must follow Cambridge behaviour, including the following deterministic workshop conventions where the guide leaves display or edge-case behaviour unspecified:
- `/` produces a REAL result, even when both operands are INTEGER; `DIV` produces the integer quotient; `MOD` produces the remainder. For negative operands, use truncation toward zero for DIV and `MOD = a - (a DIV b) * b`; this deterministic convention must be covered by tests.
- Relational operators are `>`, `<`, `>=`, `<=`, `=` and `<>`; their result is BOOLEAN. The logical operators are AND, OR and NOT.
- Numeric implementation boundary: INTEGER values and every INTEGER arithmetic result must remain within JavaScript's exact safe-integer range (±9,007,199,254,740,991); otherwise stop with a source-located numeric-range diagnostic. REAL literals must be finite and must not underflow to zero; REAL arithmetic must reject non-finite results. These are documented workshop implementation limits, not Cambridge syntax requirements.
- `&` concatenates strings. `MID` uses a one-based start position; `RIGHT` returns the rightmost requested characters; `LENGTH` returns the number of characters.
- `LCASE` and `UCASE` operate on CHAR and leave a character unchanged when it is not in the relevant alphabetic case.
- `INT` returns the integer part of a REAL value by truncating toward zero; it does not round. `RAND(x)` requires a positive INTEGER and returns a REAL in the range zero inclusive to x exclusive; tests use a seeded generator.
- FOR bounds are inclusive when reached; the control variable and STEP are INTEGER; omitted STEP defaults to +1; STEP cannot be zero. A positive STEP skips the body if start is greater than end, while a negative STEP skips it if start is less than end. The loop stops when the next increment would pass the ending value.
- REPEAT executes at least once and tests its condition after the body; TRUE terminates the loop.
- WHILE tests its condition before each body execution; if initially FALSE, the body is skipped.
- CASE checks branches in sequence; the first matching branch executes; OTHERWISE must be last and runs only when no earlier branch applies.
- A function returns a single value; `RETURN` exits immediately.
- A procedure is called with `CALL`; a function is used as part of an expression and is not called with `CALL`.
- `INPUT` reads into one assignable variable/array element/record field according to its declared type; prompt text is output separately. INPUT to a whole record variable uses a structured field-by-field prompt.
- `OUTPUT` evaluates comma-separated values from left to right, concatenates their text without automatic separators, and ends the statement with a newline. Students include spaces explicitly in STRING literals where needed.
- BYVAL is the default; BYREF allows a procedure to change the caller's variable.
- Arrays enforce their declared lower and upper bounds and contain elements of one declared type.
- Records enforce declared field names and field types.
- Identifiers are case-insensitive; two names differing only by letter case cannot be declared separately.
- CHAR/STRING/REAL/DATE literal formatting follows the official guide; DATE defaults to `dd/mm/yyyy` unless the question states another format.
- Text files use virtual handles and the specified file modes; each WRITEFILE call writes one line.

### 5.4 Safe, bounded execution

The interpreter must never be able to freeze the StudyHub page indefinitely or access the host environment.

Proposed conservative initial limits (tune only after measured performance tests):
- 100,000 executed statement/control steps per run;
- maximum call depth of 64;
- maximum 100,000 total array cells per run;
- maximum 10,000 output lines or 1 MB of output, whichever comes first;
- maximum 10,000 trace rows;
- maximum 1 MB per virtual text file and a small fixed number of open handles.

The interpreter must stop before exceeding a limit and return a clear diagnostic. Limits are runtime safeguards, not pseudocode syntax.

When a limit is reached, stop cleanly and explain which limit was reached. The student can reset and correct the algorithm.

Use a same-origin Web Worker as the primary execution environment. Process RUN requests in bounded chunks and return state snapshots; STEP executes exactly one interpreter step. If Workers are unavailable, use cooperative time-sliced execution with the same strict step budgets. The editor and controls must remain responsive while a program runs.

No access to:
- network requests;
- browser cookies or account sessions;
- Supabase;
- arbitrary local files;
- DOM APIs from interpreted pseudocode;
- browser storage from interpreted pseudocode;
- timers/workers/processes created by interpreted pseudocode.

The interpreter may use browser-local storage only through the trusted StudyHub UI for saving the student's editor draft and preferences, never through student pseudocode.

## 6. Reusable algorithm and snippet library

Snippets must be original, syllabus-relevant, editable and accompanied by a short explanation of:
- what the algorithm does;
- what variables and data structures it needs;
- how its key logic works;
- common mistakes;
- which syllabus area it practises.

### Initial snippet groups

**Programming foundations**
- declarations and constants;
- input/output;
- validation with REPEAT and WHILE;
- count-controlled loops;
- totals, averages and counters;
- maximum/minimum tracking;
- procedures and functions;
- BYVAL and BYREF examples.

**Arrays**
- 1D traversal;
- 2D nested traversal;
- count/filter/total;
- linear search (found/not found);
- array initialisation and bounds.

**Sorting**
- bubble sort ascending;
- bubble sort descending;
- bubble sort with early-exit optimisation;
- trace of adjacent comparisons and swaps.

**Records**
- declare a record type;
- create and access record fields;
- search/process an array of records;
- 2D array of records where useful.

**Files**
- read a text file to EOF;
- search a text file;
- write a report;
- append records/lines;
- parse a delimited line into fields.

No binary-search snippet should be presented as an AS requirement.

## 7. Practice and teacher-style feedback

Feedback should be deterministic and explainable. It must not claim to be an AI teacher or to award official Cambridge marks.

Each built-in task can include:
- prompt and learning objective;
- starter pseudocode or a blank editor;
- input/test cases;
- expected output;
- visible marking points or a simple rubric;
- hints that reveal progressively more detail;
- a run/trace path;
- explanation of common mistakes.

The checker should compare observable behaviour and required structural properties where appropriate. It must not mark a program correct merely because it produces one expected output for one test case. Each report should show each test case, expected output, actual output, pass/fail and a concise reason; structural checks should name the missing requirement rather than pretending to award official Cambridge marks.

Use multiple test cases, including normal, abnormal and boundary values where relevant. For algorithms, include empty/single-element cases only when those cases are valid under the declared array bounds and task assumptions.

## 8. Persistence and privacy

- Save the current editor draft and local preferences in browser-local storage.
- Provide explicit export/import of source text as a plain text file.
- Keep virtual test files inside the current workspace and reset them with the run.
- Do not sync source code to Supabase or add a new database table.
- Do not store passwords, personal information or account data in the workshop.
- Do not add sharing/public publishing in the first release.

## 9. Proposed file layout

Keep the workshop isolated under `cs/paper2/` and use plain static files because the current StudyHub repository has no build step.

Proposed files (names may be adjusted after the grammar design):
- `pseudocode-workshop.html` — accessible workspace shell.
- `pseudocode-workshop.css` — editor/workspace responsive styles, reusing `../cs.css` tokens where sensible.
- `pseudocode-editor.js` — editor, panels and UI state.
- `pseudocode-lexer.js` — tokenisation and source locations.
- `pseudocode-parser.js` — grammar and AST construction.
- `pseudocode-runtime.js` — typed values, environments, expression evaluation and statement execution.
- `pseudocode-worker.js` — optional worker wrapper for bounded execution.
- `pseudocode-snippets.js` — original snippet catalogue.
- `pseudocode-tests.js` — automated lexer/parser/runtime regression tests.

No changes to `cs/app.js`, `cs/sync.js`, `config.js`, Supabase or Paper 1 are required for the standalone workshop.

## 10. Build phases

### Phase A — grammar and semantics
- Validate the separate EBNF grammar against the relevant official guide rules and the four completed chapter notes.
- Define token types, AST nodes, type rules, scopes, parameter semantics and source-location handling.
- Create lexer/parser tests before implementing the UI.

### Phase B — core interpreter
- Implement expressions, declarations, assignment, input/output, IF/CASE and loops.
- Implement statement stepping, run limits and error reporting.
- Verify the core using small original programs.

### Phase C — structured programming and data
- Add procedures, functions, parameters, BYVAL/BYREF and call-stack inspection.
- Add 1D/2D arrays, records and type/bounds checking.
- Add the relevant built-in functions.

### Phase D — files and algorithms
- Add the virtual text-file system.
- Add original algorithm snippets and their tests.
- Add test-case runner and deterministic feedback.

### Phase E — editor and debugger experience
- Complete the responsive editor, output/input panel, variable inspector, trace table and breakpoints.
- Add local draft persistence, import/export and syntax reference.
- Run accessibility and performance checks.

### Phase F — acceptance and integration
- Complete the full acceptance suite.
- Test on desktop and mobile browsers.
- Only after approval, link the workshop from the Paper 2 overview. Keep production deployment separate and require explicit approval.

## 11. Acceptance test matrix

Concrete original source/input/output/error vectors are listed in `pseudocode-workshop-test-vectors.md`; this section groups the required coverage.

### 11.1 Language and parser tests

- Valid declarations for each supported data type.
- Constants and assignment.
- Arithmetic, relational and Boolean precedence, including parentheses.
- String concatenation and supplied string/numeric functions.
- IF, nested IF, CASE, ranges and OTHERWISE.
- FOR inclusive bounds, STEP positive/negative and nested loops.
- REPEAT executes once before testing.
- WHILE may execute zero times.
- Procedures with and without parameters.
- Functions with and without parameters and correct return types.
- BYVAL default, BYREF mutation and invalid BYREF function parameter rejection.
- 1D/2D arrays with non-1 lower bounds and bounds errors.
- Record declarations, field access and arrays of records.
- Text file READ/WRITE/APPEND, EOF, READFILE, WRITEFILE and CLOSEFILE.

### 11.2 End-to-end algorithm tests

1. **Procedure total task:** a `PROCEDURE Total()` declares its variables, initialises a total, repeats a fixed number of times, reads input, accumulates values, outputs the total and is invoked with `CALL Total()`.
2. **Bubble sort ascending:** known unsorted input produces ascending output; trace shows comparisons and swaps.
3. **Bubble sort descending:** comparison direction is changed correctly and output is descending.
4. **Bubble sort early exit:** already sorted input stops after a no-swap pass.
5. **Linear search found:** stops at the first matching element and reports its index.
6. **Linear search not found:** reaches the valid upper bound without accessing outside the array.
7. **2D array traversal:** visits each element exactly once in row/column order.
8. **Record processing:** accesses the correct fields and processes an array of records.
9. **Procedure BYREF:** a procedure changes the caller's variable.
10. **Procedure BYVAL:** a procedure changes only its local copy.
11. **Function return:** a function's returned value is captured in an expression/assignment without `CALL`.
12. **Text-file search:** reads lines to EOF, stops on a match, handles an empty file and closes the file.
13. **Validation loop:** REPEAT and WHILE produce their distinct expected behaviours.

### 11.3 Debugger and safety tests

- Step executes one statement and updates the trace.
- Breakpoints pause before the selected line executes.
- Continue resumes from the pause.
- Reset restores initial state.
- INPUT pauses and resumes with the entered value.
- Runtime errors include source locations.
- Infinite loops stop at the execution budget.
- Excessive recursion stops at the recursion limit.
- Oversized arrays and output stop with clear diagnostics.
- Student source cannot execute JavaScript, access the network, read host files or access StudyHub account data.
- UI remains responsive during a long bounded run.

### 11.4 Responsive and accessibility tests

- Desktop layout at 1280px and 1440px.
- Tablet layout around 768px.
- Narrow mobile layout around 320–390px.
- Keyboard-only operation for editor controls, tabs, dialogs and execution controls.
- Visible focus, accessible labels and live status announcements.
- Code remains readable without horizontal page overflow.
- Output, errors and trace tables remain usable on mobile.

## 12. Decisions to validate before implementation

1. Confirm textarea/highlight-mirror alignment, keyboard access and screen-reader behaviour in desktop and mobile browsers.
2. Measure the proposed execution limits and adjust only from test evidence.
3. Verify the same-origin Worker and time-sliced fallback in local development and Vercel static hosting.
4. Validate the test-report layout for multiple test cases and structural marking points.
5. Select the initial task set: input/validation, totals/averages, max/min, linear search, bubble sort ascending/descending, 2D arrays, records, text files, procedures/functions with BYVAL/BYREF, and debugging.

No open decision permits use of `eval`, cloud execution, paid services or changes to the production database.

---

## 13. Definition of done

The workshop is ready for owner review when:
- the supported grammar and semantics match the official Cambridge guide;
- all acceptance tests pass;
- the interpreter is bounded and cannot execute arbitrary JavaScript;
- output, input, stepping, trace, variables, breakpoints and errors work reliably;
- the algorithm snippet library covers the useful AS patterns without A2 scope leakage;
- the interface is responsive, accessible and demonstrably low-lag;
- source and progress remain local-only;
- all work is isolated from Paper 1 and production.

**Current state:** specification and grammar are documented; a standalone lexer prototype is implemented and passes 50 regression tests. No parser, interpreter, editor, worker, database change, production integration or deployment has been made.


### 3.3 Full Paper 2 skills beyond interpreter syntax

The workshop's study materials and practice bank must also cover Paper 2 syllabus skills that are not language tokens:
- Section 9: abstraction, decomposition, identifier tables, input-process-output, sequence/selection/iteration, structured English, flowcharts, stepwise refinement and logic statements.
- Section 10: record use, array bounds/indexing, 1D/2D processing, bubble sort, linear search, text-file purpose/handling, and conceptual ADTs. Stack/queue/linked-list pseudocode implementations are not required by the AS syllabus.
- Section 11: efficient pseudocode, built-in/library routines, loop selection justification, procedure/function interfaces, parameters/arguments and return values.
- Section 12: development life cycles, structure charts, state-transition diagrams, syntax/logic/runtime errors, test methods and normal/abnormal/extreme data, test plans and maintenance types.

Do not confuse these syllabus objectives with parser grammar coverage. A complete Paper 2 StudyHub resource needs both.


### 3.4 Semantic typing policies for the initial interpreter

The interpreter's initial semantic policy is deliberately strict:
- Assignment requires the expression to evaluate to the same data type as the target, consistent with the guide's assignment rule; do not silently widen INTEGER to REAL or coerce CHAR/numeric values to STRING.
- `/` produces REAL. `DIV` and `MOD` require INTEGER operands as a documented workshop semantic convention.
- `&` concatenates STRING operands only. Use explicit conversion only when an exam Insert supplies a suitable function.
- CASE selector and labels/ranges must have compatible types; range endpoints must be ordered.
- Routine calls must match parameter count and types; BYREF actual arguments must be assignable.

These policies are separate from grammar syntax. Any implementation-specific rule not explicitly stated by Cambridge must be labelled as a workshop convention in the UI and notes.


### AS array dimensionality limit

The parser accepts one-dimensional and two-dimensional arrays only. It rejects 3D array declarations and three-index accesses because Paper 2 syllabus Section 10.2 specifies 1D and 2D arrays. This keeps the workshop from drifting into unsupported general-purpose syntax.


### 3.4 Paper 2-only boundary

Paper 2 covers syllabus Sections 9–12. The combined Cambridge pseudocode guide also contains A Level syntax; this product intentionally excludes guide §9.2 random files, guide §10 OOP, and the enumerated/pointer/set constructs in guide §4 because those map to A Level syllabus Sections 13 and 20, not Paper 2. Retain AS record syntax, text-file handling in guide §9.1, and conceptual ADT coverage. Stack/queue/linked-list pseudocode implementation is not required by AS §10.4. Paper 3 assesses Sections 13–20; Paper 4 Practical assesses Sections 19–20. Both are outside this Paper 2 workshop.


The FOR syntax accepts `NEXT` with or without the optional repeated control-variable identifier, following the guide's statement that repeating it is good practice. The parser preserves a supplied identifier for later consistency checking.


### 3.5 Insert-supplied built-in function environment

The semantic analyser must combine the guide's core built-in functions with the additional function signatures supplied by the active examination Insert. Insert functions are question/series context, not permanent reserved words or universal built-ins. The parser treats function names as ordinary identifiers followed by an argument list. Semantic analysis resolves each call against the active function registry and checks arity, argument types and return type. Historical functions such as IS_NUM, ASC, CHR, DAY, MONTH, YEAR, DAYINDEX, SETDATE and TODAY are examples only; they must be available only when the active Insert supplies them. Unknown historical functions absent from the current Insert must be diagnosed.


### 3.6 Static semantic analyser prototype status

A static analyser exists at pseudocode-semantic-analyser.js. It consumes the parser AST and optional active Insert function signatures; it does not execute source. The latest recorded direct semantic suite is **167/167**. Implemented checks include declarations/types, expression typing, assignments, conditions, arrays/records, routine calls/parameters/returns, active Insert metadata validation and top-level plus routine/interprocedural file-lifecycle analysis. Runtime execution remains out of scope. The per-requirement status is in pseudocode-semantic-coverage.md.


### 3.7 Top-level file lifecycle static checks

The static semantic analyser tracks top-level file identifiers through sequential code, IF/CASE path merges and conservative loop merges. READFILE requires READ mode; WRITEFILE requires WRITE or APPEND; EOF requires READ; CLOSEFILE requires an open file; double-open and unclosed-at-exit states are diagnosed. Filename variables cannot be reassigned while open. This does not execute file operations or verify file contents. Routine/interprocedural file passing is now statically analysed; actual file contents and runtime behaviour remain unimplemented.
