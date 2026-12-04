# StudyHub Pseudocode Workshop — Regression Test Vectors

**Branch:** cs/pseudocode-workshop  
**Status:** Acceptance-test design (31 end-to-end vectors). As of 4 December 2026, the lexer (81/81), recursive-descent parser (123/123) and static semantic analyser (167/167) direct regression suites pass. These vectors remain end-to-end acceptance targets for a future interpreter/runtime and user interface; no interpreter, virtual file system, runtime I/O, debugger or execution UI is implemented.  
**Authority:** Cambridge 9618 pseudocode guide, 2027–2029.

These are original end-to-end acceptance cases for the future integrated execution pipeline. The lexer, parser and static semantic analyser are implemented and directly tested separately; the vectors are not yet runtime-executed. Expected output follows the workshop display convention: values in one OUTPUT statement are concatenated without automatic separators; each OUTPUT statement creates one line.

## A. Expressions and built-ins

### T001 — Arithmetic operators

~~~text
DECLARE A : INTEGER
DECLARE B : INTEGER
DECLARE Quotient : REAL
DECLARE Whole : INTEGER
DECLARE Remainder : INTEGER
A ← 7
B ← 2
Quotient ← A / B
Whole ← A DIV B
Remainder ← A MOD B
OUTPUT Quotient, "|", Whole, "|", Remainder
~~~

Expected: 3.5|3|1

### T002 — Negative DIV and MOD convention

~~~text
DECLARE A : INTEGER
DECLARE B : INTEGER
DECLARE Whole : INTEGER
DECLARE Remainder : INTEGER
A ← -7
B ← 3
Whole ← A DIV B
Remainder ← A MOD B
OUTPUT Whole, "|", Remainder
~~~

Expected: -2|-1. DIV truncates toward zero; MOD = A - (A DIV B) * B.

Additional sign checks required for this convention:
- 7 DIV -3 = -2 and 7 MOD -3 = 1.
- -7 DIV -3 = 2 and -7 MOD -3 = -1.
- 7 DIV 3 = 2 and 7 MOD 3 = 1.

### T003 — String functions

~~~text
DECLARE SourceText : STRING
DECLARE MiddlePart : STRING
SourceText ← "ABCDEFGH"
MiddlePart ← MID(SourceText, 2, 3)
OUTPUT MiddlePart, "|", RIGHT(SourceText, 3), "|", LENGTH("Happy Days")
OUTPUT LCASE('W'), "|", UCASE('h')
OUTPUT "Summer" & " " & "Pudding"
~~~

Expected:
~~~text
BCD|FGH|10
w|H
Summer Pudding
~~~

Checks: MID uses one-based positions; RIGHT, LENGTH, LCASE, UCASE and concatenation behave as specified.

### T004 — INT does not round

~~~text
DECLARE PositivePart : INTEGER
DECLARE NegativePart : INTEGER
PositivePart ← INT(27.5415)
NegativePart ← INT(-3.7)
OUTPUT PositivePart, "|", NegativePart
~~~

Expected: 27|-3. The negative result follows the workshop convention of truncating toward zero; the guide's example only demonstrates a positive argument.

## B. Selection and iteration

### T005 — IF boundary

Input Score = 50. The program must output Pass when Score >= 50 and Fail otherwise. Equality at the boundary must take the TRUE branch.

### T006 — CASE branch statement on the same line

~~~text
DECLARE Move : CHAR
DECLARE Position : INTEGER
Move ← 'D'
Position ← 5
CASE OF Move
    'W' : Position ← Position - 10
    'S' : Position ← Position + 10
    'A' : Position ← Position - 1
    'D' : Position ← Position + 1
    OTHERWISE : OUTPUT "Invalid"
ENDCASE
OUTPUT Position
~~~

Expected: 6. Only the first matching branch runs; OTHERWISE is last.

### T007 — FOR inclusive bounds

~~~text
DECLARE Index : INTEGER
FOR Index ← 1 TO 3
    OUTPUT Index
NEXT Index
~~~

Expected output: three lines containing 1, 2, 3.

### T008 — FOR negative STEP

~~~text
DECLARE Index : INTEGER
FOR Index ← 3 TO 1 STEP -1
    OUTPUT Index
NEXT Index
~~~

Expected output: three lines containing 3, 2, 1.

### T009 — FOR step in the wrong direction

A loop from 1 TO 3 STEP -1 must skip its body. A following OUTPUT "Finished" must still execute.

### T010 — REPEAT versus WHILE

- REPEAT with a condition that is already TRUE must execute its body once.
- WHILE with an initially FALSE condition must execute its body zero times.

## C. Procedures, functions and parameters

### T011 — BYVAL

~~~text
PROCEDURE Increase(BYVAL Number : INTEGER)
    Number ← Number + 1
ENDPROCEDURE
DECLARE Value : INTEGER
Value ← 5
CALL Increase(Value)
OUTPUT Value
~~~

Expected: 5. The caller's variable is unchanged.

### T012 — BYREF and consecutive parameters

~~~text
PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)
    DECLARE Temp : INTEGER
    Temp ← First
    First ← Second
    Second ← Temp
ENDPROCEDURE
DECLARE A : INTEGER
DECLARE B : INTEGER
A ← 4
B ← 9
CALL Swap(A, B)
OUTPUT A, "|", B
~~~

Expected: 9|4. The BYREF marker applies to both consecutive parameters.

### T013 — Function return

~~~text
FUNCTION Square(Number : INTEGER) RETURNS INTEGER
    RETURN Number * Number
ENDFUNCTION
DECLARE Answer : INTEGER
Answer ← Square(4)
OUTPUT Answer
~~~

Expected: 16. The function is used in an expression, not called with CALL.

### T014 — Procedure total with INPUT

~~~text
PROCEDURE Total()
    DECLARE Index : INTEGER
    DECLARE Number : INTEGER
    DECLARE RunningTotal : INTEGER
    RunningTotal ← 0
    FOR Index ← 1 TO 3
        INPUT Number
        RunningTotal ← RunningTotal + Number
    NEXT Index
    OUTPUT RunningTotal
ENDPROCEDURE
CALL Total()
~~~

Input sequence: 3, 5, 2. Expected output: 10. INPUT pauses and resumes for each value.

## D. Arrays, records and algorithms

### T015 — Non-one lower array bound

Declare Values as ARRAY[0:2] OF INTEGER, assign 4, 7, 9 to indices 0, 1, 2 and output them. Expected: 4|7|9. Index zero must remain valid.

### T016 — Two-dimensional traversal

Declare a 2x2 INTEGER array, store 1, 2 in row one and 3, 4 in row two, then traverse with nested FOR loops. Expected output: four lines containing 1, 2, 3, 4.

### T017 — Array of records and chained field access

~~~text
TYPE StudentRecord
    DECLARE Name : STRING
    DECLARE Score : INTEGER
ENDTYPE
DECLARE Students : ARRAY[1:2] OF StudentRecord
Students[1].Name ← "Amina"
Students[1].Score ← 82
Students[2].Name ← "Bilal"
Students[2].Score ← 76
OUTPUT Students[2].Name, "|", Students[2].Score
~~~

Expected: Bilal|76. The parser must support Students[2].Score.

### T018 — Bubble sort ascending and descending

Input array: [5, 1, 4, 2, 8].

- Ascending result: 1, 2, 4, 5, 8.
- Descending result: 8, 5, 4, 2, 1.

Checks: adjacent comparisons, swap, inner-loop bound and reversed comparison operator.

### T019 — Linear search

Input array: [12, 7, 19, 4].

- Target 19: found TRUE, index 3.
- Target 5: found FALSE; no access beyond index 4.

Checks: sequential search, first match, correct termination and valid bounds.

## E. Text files

### T020 — Read text file to EOF

Virtual file Input.txt contains two lines: alpha and beta. Open in READ mode, loop while NOT EOF, READFILE into a STRING, output each line and CLOSEFILE. Expected output is alpha then beta.

### T021 — Empty text file

An empty file opened in READ mode must make EOF TRUE immediately. The program must not attempt READFILE and must close the file cleanly.

### T022 — WRITE and APPEND

Open Report.txt FOR WRITE and write First; close it. Reopen FOR APPEND and write Second; close it. Expected virtual file contents are two lines: First and Second.

## F. DATE, diagnostics and safety

### T023 — DATE literal

A DATE field assigned 04/12/2026 must remain a DATE value and display in dd/mm/yyyy format. 31/02/2026 must produce an invalid-calendar-date diagnostic.

### T024 — Typed INPUT

INPUT into an INTEGER variable with supplied text ABC must produce a typed input error. It must not silently coerce to zero or continue with an uninitialised value.

### T025 — Array bounds

An access to Values[4] when Values is declared ARRAY[1:3] must produce a run-time bounds error with line/column and valid range.

### T026 — Syntax and semantic errors

- Missing ENDIF: syntax diagnostic at the unclosed IF.
- BYREF parameter in a function: semantic diagnostic.
- Function invoked with CALL: semantic diagnostic.
- FOR STEP 0: safe diagnostic; do not run the loop.
- NEXT identifier mismatch: syntax/semantic diagnostic.

### T027 — Debugger

Using T014:
- Step advances one source statement/control event.
- Trace records watched values after each step.
- INPUT pauses until a value is supplied.
- Breakpoint pauses before the selected line executes.
- Continue resumes without repeating previous statements.
- Reset clears variables/output/trace/call stack but preserves source.

### T028 — Execution limits

Infinite loops, runaway recursion, oversized arrays, excessive output and oversized virtual files must stop at configured limits. The interface must remain responsive and explain which limit was reached.

### T029 — Isolation

Student pseudocode cannot access the network, DOM, cookies, Supabase, browser account data, arbitrary local files or JavaScript globals. Attempts to use JavaScript syntax result only in pseudocode parser errors.

### T030 — INPUT into record fields

Use a record with a STRING Name field and INTEGER Score field. Execute INPUT Student.Name followed by INPUT Student.Score; supply Amina and 82.

Expected result: Student.Name is Amina and Student.Score is 82; each assignable field is validated against its declared type.

## Acceptance gate

All valid vectors must pass; invalid vectors must fail with useful source-located diagnostics. Output and virtual-file contents must match exactly. Debugger, safety, responsive layout, keyboard operation and accessibility checks must pass before the workshop is considered ready.

**Implementation gate:** these 31 vectors remain acceptance criteria for the future parser, interpreter and UI. The separate lexer prototype is implemented and its 29-case regression suite currently passes; this does not imply that parsing or execution is available.

### T031 — Typed scalar INPUT

~~~text
DECLARE Count : INTEGER
DECLARE Rate : REAL
DECLARE Initial : CHAR
DECLARE Name : STRING
DECLARE Active : BOOLEAN
DECLARE StartDate : DATE

INPUT Count
INPUT Rate
INPUT Initial
INPUT Name
INPUT Active
INPUT StartDate
OUTPUT Count, "|", Rate, "|", Initial, "|", Name, "|", Active, "|", StartDate
~~~

Input sequence: 12; 3.5; Q; Hello; TRUE; 04/12/2026.

Expected output: 12|3.5|Q|Hello|TRUE|04/12/2026. Each input is validated against the declared type; DATE uses dd/mm/yyyy.



## Test-vector traceability to grammar and semantic acceptance cases

| Vector | Main coverage | Linked parser/semantic cases | Non-parser acceptance |
|---|---|---|---|
| T001 | Arithmetic operators, declarations, output | PR22–PR27, PR41–PR44, PR62–PR68; SEM01, SEM03, SEM46 | Exact output |
| T002 | Negative DIV/MOD convention | PR04, PR62–PR64; SEM04, SEM46 | Workshop arithmetic convention |
| T003 | String built-ins and concatenation | PR35–PR37, PR61–PR68; SEM30, SEM36, SEM47 | Exact output |
| T004 | INT positive/negative behaviour | PR35–PR37, PR61–PR68; SEM30, SEM37 | Negative INT result is a workshop convention pending Cambridge clarification |
| T005 | IF boundary selection | PR44, PR45, PR61–PR68 | Branch result |
| T006 | CASE same-line branch, first match, OTHERWISE | PR46–PR48; SEM17, SEM18, SEM45 | Branch result |
| T007 | FOR inclusive bounds | PR49; SEM12 | Loop output |
| T008 | FOR negative STEP | PR49; SEM13 | Loop output |
| T009 | FOR wrong-direction skip | PR49; SEM13 | Following statement still executes |
| T010 | REPEAT and WHILE timing | PR50, PR51; SEM15, SEM16 | Loop execution count |
| T011 | BYVAL procedure | PR31–PR35, PR39, PR40; SEM19, SEM20 | Caller value unchanged |
| T012 | BYREF and mode continuation | PR31–PR35, PR39, PR40; SEM20, SEM21 | Caller values swapped |
| T013 | Function expression and return | PR32, PR34–PR38; SEM23, SEM24, SEM43, SEM48 | Exact output |
| T014 | Procedure, INPUT, loop, output | PR31–PR35, PR39–PR45, PR49; SEM38, SEM39, SEM40, SEM41 | Interactive input/output |
| T015 | Array with lower bound zero | PR26–PR28, PR59–PR60; SEM10 | Bounds correctness |
| T016 | 2D array traversal | PR26–PR28, PR49, PR59–PR60; SEM10 | Traversal output |
| T017 | Record, array of records, chained access | PR29–PR30, PR59–PR60; SEM11 | Record/array type compatibility |
| T018 | Bubble sort | PR49, PR59–PR60, PR61–PR68 | Algorithm correctness and ascending/descending output |
| T019 | Linear search | PR49, PR59–PR60, PR61–PR68 | Search result and bounds safety |
| T020 | Text-file READ and EOF loop | PR52–PR58, PR61–PR68; SEM27–SEM29, SEM44 | Virtual-file output |
| T021 | Empty-file EOF | PR52–PR58; SEM28, SEM29 | Empty-file behaviour |
| T022 | WRITE and APPEND | PR52–PR58; SEM25, SEM26, SEM29 | Virtual-file contents |
| T023 | DATE literal validation | PR09–PR14, PR61–PR68; SEM32 | Date display/diagnostic |
| T024 | Typed INTEGER INPUT | PR42, PR61–PR68; SEM40 | Invalid input recovery |
| T025 | Array bounds diagnostic | PR26–PR28, PR59–PR60; SEM10 | Runtime diagnostic location |
| T026 | Syntax/semantic diagnostics | PR44–PR58, PR61–PR68; SEM14, SEM22, SEM29, SEM43 | Error reporting |
| T027 | Debugger controls | Parsed statements/control-flow productions; runtime integration | Step, trace, input pause, breakpoint, continue, reset |
| T028 | Execution limits | All executable constructs | Runtime limits and responsiveness |
| T029 | Isolation boundary | Parser rejects JavaScript syntax; no direct grammar production | Security/isolation review |
| T030 | INPUT into record fields | PR22–PR30, PR42, PR57, PR59; SEM11, SEM40 | Field-level typed input |
| T031 | Typed scalar INPUT | PR22–PR27, PR42; SEM32, SEM40 | Input conversion and exact output |

**Status:** this table maps all 31 end-to-end vectors to the relevant grammar/semantic cases or explicitly identifies their runtime/UI/security scope. It is traceability only; none of the parser/interpreter/UI vectors have been executed.


## Parser-only integration status — 4 December 2026

The 13 pseudocode source blocks in this file were parsed successfully by the initial parser. One additional fenced block is expected output text and is not source code. This is parser syntax validation only; expected outputs have not been executed or compared because the interpreter does not exist.


Latest direct test results: lexer 71/71, parser 57/57. All 13 pseudocode source blocks in this vector document parse; the fourteenth fenced block is expected-output fixture data and is not source code.


## Syntax integration checkpoint — 4 December 2026

Re-fetched this vector file and parsed every fenced `~~~text` block using the current syntax parser. There are 14 fenced blocks: 13 are pseudocode source examples and all 13 parse successfully; the remaining block is a tabular expected-output fixture and is intentionally not parsed as source. This verifies syntax acceptance only. Expected outputs, arithmetic semantics, built-in behaviour, file lifecycle and all other runtime assertions remain unexecuted until the semantic analyser/interpreter exists.


Latest source syntax suite status: lexer **72/72**, parser **80/80**. The 13/13 pseudocode source-fence parse result remains syntax-only; expected-output fixture and runtime expectations are not executed.


DATE option integration now also accepts uppercase and mixed-case format tokens when the task explicitly specifies them. Latest direct suites: lexer **77/77**, parser **81/81**; the existing 13/13 vector parse result is unchanged.


Semantic analyser regression source: pseudocode-semantic-tests.js, **62/62** direct tests passing. This suite is separate from the parser test vectors and does not establish runtime correctness.
