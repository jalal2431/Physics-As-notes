# StudyHub Pseudocode Workshop — Regression Test Vectors

**Branch:** cs/pseudocode-workshop  
**Status:** Acceptance-test design (31 end-to-end vectors). A separate lexer prototype has 28 passing regression tests; parser, interpreter and UI are not yet implemented.  
**Authority:** Cambridge 9618 pseudocode guide, 2027–2029.

These are original test cases for the future lexer, parser, interpreter and UI. Expected output follows the workshop display convention: values in one OUTPUT statement are concatenated without automatic separators; each OUTPUT statement creates one line.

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

Expected: 27|-3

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

### T030 — Whole-record INPUT

Use a record with a STRING Name field and INTEGER Score field. Execute INPUT Student and supply Amina and 82 in the corresponding field prompts.

Expected result: Student.Name is Amina and Student.Score is 82; the runtime validates each field's type and resumes only when all required fields are valid.

## Acceptance gate

All valid vectors must pass; invalid vectors must fail with useful source-located diagnostics. Output and virtual-file contents must match exactly. Debugger, safety, responsive layout, keyboard operation and accessibility checks must pass before the workshop is considered ready.

**Implementation gate:** these 31 vectors remain acceptance criteria for the future parser, interpreter and UI. The separate lexer prototype is implemented and its 28-case regression suite currently passes; this does not imply that parsing or execution is available.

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

