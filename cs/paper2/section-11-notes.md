# Section 11 — Programming
## Paper 2 Chapter 3 · Cambridge International AS & A Level Computer Science 9618

**Exam target:** May/June 2027  
**Syllabus:** 2027–2029 (latest published update: Version 2, December 2025)  
**Status:** Editorial pass and internal syllabus coverage/answerability checks passed; online cross-check against the official guide and recent Paper 2 Inserts completed; external teacher review unavailable; live browser acceptance deferred at owner's request
**Research source:** `cs/paper2/RESEARCH.md`, Sections 1–18, 25–26 and 31  
**Pseudocode authority:** Cambridge 9618 Pseudocode Guide for Teachers for examinations in 2027–2029.

> These are original teaching notes. They explain Cambridge pseudocode conventions and use original examples and practice. They do not reproduce Cambridge examination questions or mark schemes.

---

## What this chapter teaches

Section 11 develops the programming knowledge and skills needed to turn an algorithm into accurate, structured pseudocode.

By the end of this chapter, you should be able to:

1. Declare variables and constants.
2. Use assignment statements.
3. Construct and evaluate expressions.
4. Use input and output statements.
5. Read and use functions supplied in the examination Insert.
6. Use selection with IF, ELSE, nested IF and CASE.
7. Use iteration with FOR, REPEAT and WHILE.
8. Choose and justify an appropriate loop.
9. Define and call procedures.
10. Define and use functions that return a value.
11. Explain subroutine interfaces, parameters, arguments and return values.
12. Use BYVAL and BYREF correctly.
13. Write clear, efficient pseudocode that follows the requirements exactly.

**Relationship with the other chapters**

- Section 9 taught how to analyse a problem and design an algorithm.
- Section 10 taught the data types and structures that algorithms use.
- Section 11 teaches the full pseudocode syntax and structured programming techniques.
- Section 12 teaches software-development methods, program design, testing and maintenance.

---

# 1. Variables and declarations

## 1.1 What is a variable?

A **variable** is a named storage location whose value can change while a program is running.

Examples:
- `Score` stores a student's current score.
- `Total` stores a running total.
- `Attempts` stores how many attempts have been made.
- `IsValid` stores a TRUE/FALSE result.

A variable has:
- an identifier (name);
- a data type;
- a current value.

The name should describe the variable's purpose, and the data type must be suitable for the values it stores.

## 1.2 Declaring variables

It is good practice to declare variables explicitly in Cambridge pseudocode.

General form:

```text
DECLARE Identifier : DataType
```

Examples:

```text
DECLARE Counter : INTEGER
DECLARE TotalToPay : REAL
DECLARE GameOver : BOOLEAN
DECLARE StudentName : STRING
```

A declaration tells the reader:
- the identifier being used;
- the data type of the variable.

### Declaring several variables

Use a separate declaration statement for each variable, following the Cambridge guide's declaration format.

```text
DECLARE Row : INTEGER
DECLARE Column : INTEGER
DECLARE Index : INTEGER
DECLARE FirstName : STRING
DECLARE LastName : STRING
```

If variables have different data types, declare them separately.

### Choosing the correct type

Use the Section 10 data-type rules:
- INTEGER for whole-number counts and indices;
- REAL for values that may contain decimals;
- CHAR for one character;
- STRING for text;
- BOOLEAN for TRUE/FALSE values;
- DATE for calendar dates.

Do not choose a data type merely because the value looks numeric. An ID code containing leading zeros or letters may need to be STRING.

## 1.3 Initialising variables

**Initialisation** means giving a variable its starting value before it is used.

Examples:

```text
Counter ← 0
Total ← 0.0
Found ← FALSE
StudentName ← ""
```

Initialise:
- counters to zero;
- totals to zero;
- Boolean flags to the appropriate starting state;
- loop-control variables before a WHILE loop;
- any variable whose previous value must not affect the current calculation.

### Why is initialisation important?

If a variable is used before it receives a known value, the algorithm may use an undefined or unintended value.

Example:

```text
Total ← Total + Price
```

This is only meaningful if Total has already been initialised or assigned a valid value.

Correct:

```text
Total ← 0
Total ← Total + Price
```

---

# 2. Constants

## 2.1 What is a constant?

A **constant** is a named value that does not change while the program runs.

Constants are useful when:
- a value is used several times;
- a value has a meaningful name;
- the value may need to be changed in one place;
- using a name makes the pseudocode easier to understand.

Example:

```text
CONSTANT HourlyRate = 6.50
CONSTANT MaximumAttempts = 3
CONSTANT SchoolName = "North Campus"
```

## 2.2 Declaring constants

General form:

```text
CONSTANT Identifier = LiteralValue
```

Constants are normally declared near the beginning of the pseudocode.

**Important Cambridge rule:** the value assigned to a constant must be a literal value. Do not use a variable, another constant or an expression as the value in the constant declaration.

Correct:

```text
CONSTANT VATRate = 0.20
CONSTANT MaximumItems = 50
```

Not suitable as a constant declaration:

```text
CONSTANT FinalPrice = Price * 1.20
```

FinalPrice depends on a variable and an expression, so it should be calculated using an assignment statement instead.

## 2.3 Variable versus constant

| Variable | Constant |
|---|---|
| Value can change | Value does not change |
| Declared using DECLARE | Declared using CONSTANT |
| Useful for counters, totals and changing data | Useful for fixed rates, limits and fixed text |
| Example: `Total ← Total + Price` | Example: `CONSTANT MaxAttempts = 3` |

---

# 3. Assignment statements

## 3.1 Assignment operator

Cambridge pseudocode uses the left arrow:

```text
Identifier ← Expression
```

The expression on the right is evaluated, and its value is stored in the variable on the left. The value must have a data type compatible with the variable.

Example:

```text
Counter ← 0
Counter ← Counter + 1
TotalToPay ← NumberOfHours * HourlyRate
```

The arrow means **assign the value**, not “is equal to” in a mathematical equation.

### Assignment versus comparison

These are different:

- `Score ← 50` assigns 50 to Score.
- `Score = 50` tests whether Score is equal to 50.

Use the arrow for assignment and the equals sign in a condition.

## 3.2 Updating a variable

A variable can be updated using its existing value.

Examples:

```text
Counter ← Counter + 1
Total ← Total + Price
Attempts ← Attempts - 1
```

For `Counter ← Counter + 1`:
1. Read the current value of Counter.
2. Add 1.
3. Store the result back in Counter.

This is commonly used for counters and running totals.

## 3.3 Assigning to data-structure elements

The left side of an assignment can refer to an individual element of a data structure.

Examples:

```text
Marks[3] ← 72
Student.YearGroup ← 12
Results[2,3].Grade ← 'A'
```

The value must have a data type compatible with the element or field being assigned.

---

# 4. Expressions and operators

An **expression** combines values, variables, operators and sometimes function calls to produce a result.

Examples:

```text
Total + Price
NumberOfHours * HourlyRate
Mark >= PassMark
LENGTH(Name) + 2
```

The result must be suitable for the variable or operation where it is used.

## 4.1 Arithmetic operators

| Operator | Meaning | Example |
|---|---|---|
| `+` | Addition | `Total ← A + B` |
| `-` | Subtraction | `Difference ← A - B` |
| `*` | Multiplication | `Area ← Length * Width` |
| `/` | Division | `Average ← Total / Count` |
| `DIV` | Integer division: quotient without the fractional part | `17 DIV 5` gives 3 |
| `MOD` | Remainder after integer division | `17 MOD 5` gives 2 |

### Division versus DIV

This distinction is important.

Suppose A = 17 and B = 5.

- `A / B` produces 3.4, a REAL result.
- `A DIV B` produces 3, the integer quotient.
- `A MOD B` produces 2, the remainder.

The result of `/` should be treated as REAL, even if both operands are INTEGER.

### Common uses of DIV and MOD

To check whether a number is even:

```text
DECLARE Number : INTEGER
INPUT Number

IF Number MOD 2 = 0 THEN
    OUTPUT "Even"
ELSE
    OUTPUT "Odd"
ENDIF
```

To extract the number of full groups of 5:

```text
Groups ← Number DIV 5
```

To find how many items remain after forming full groups of 5:

```text
Remainder ← Number MOD 5
```

## 4.2 Operator precedence

Multiplication and division have higher precedence than addition and subtraction.

For example:

```text
Result ← 4 + 3 * 2
```

The multiplication occurs first, so Result becomes 10.

Use parentheses to make the intended order explicit:

```text
Result ← (4 + 3) * 2
```

This produces 14.

In a complex expression, parentheses reduce ambiguity and make the pseudocode easier to read.

## 4.3 Relational operators

Relational operators compare two values. The result is always BOOLEAN: TRUE or FALSE.

| Operator | Meaning |
|---|---|
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |
| `=` | Equal to |
| `<>` | Not equal to |

Examples:

```text
Mark >= 50
Age < 18
Status <> "Closed"
```

Do not confuse assignment `←` with comparison `=`.

## 4.4 Logic operators

The three logic operators are:

- AND
- OR
- NOT

They operate on BOOLEAN values and produce BOOLEAN results.

Examples:

```text
IsRegistered = TRUE AND HasPaid = TRUE
Age >= 14 AND Age <= 17
NOT IsClosed
```

Use parentheses to make complex conditions clear.

Example:

```text
IsRegistered = TRUE AND
(HasStudentCard = TRUE OR HasPermission = TRUE)
```

The brackets group the two alternative permission conditions.

## 4.5 String concatenation

The `&` operator joins strings.

Example:

```text
FullName ← FirstName & " " & LastName
```

If FirstName is "Amina" and LastName is "Khan", FullName becomes "Amina Khan".

The operator joins strings; it does not perform arithmetic addition.

## 4.6 Type compatibility in expressions

The values and operators used in an expression must be compatible.

Examples:
- Adding two INTEGER values produces an INTEGER result.
- Dividing using `/` produces a REAL result.
- Comparing two values produces a BOOLEAN result.
- Concatenating strings produces a STRING result.

If the result is stored in a variable, the variable must be of a suitable type.

---

# 5. Input and output

## 5.1 INPUT

Use INPUT to obtain a value and store it in a variable.

General form:

```text
INPUT Identifier
```

Example:

```text
DECLARE StudentName : STRING
DECLARE Mark : INTEGER

INPUT StudentName
INPUT Mark
```

The identifier must refer to a variable. It may also refer to an individual element of a data structure, such as an array element or record field.

## 5.2 OUTPUT

Use OUTPUT to display one or more values.

General form:

```text
OUTPUT Value
```

Several values can be output in one statement, separated by commas.

Examples:

```text
OUTPUT Score
OUTPUT "You have ", Lives, " lives left"
OUTPUT Student.FirstName, " ", Student.LastName
```

### INPUT and OUTPUT are not interchangeable

- INPUT obtains data from the user or input source.
- OUTPUT displays data.

A common error is to output a value when the question requires the user to enter it, or to input a value that should be calculated.

## 5.3 Prompting the user

A program may display a prompt before input.

```text
OUTPUT "Enter your mark"
INPUT Mark
```

The output explains what the user should enter; the input stores the supplied value.

---

# 6. Built-in and library functions

## 6.1 What is a built-in function?

A **function** is a named operation that produces a value.

A built-in or library function is already provided by the pseudocode environment or programming system. It can be used without writing its internal implementation.

The examination Insert provides the pseudocode functions used in a question and their signatures. You are expected to understand how to read and use them, not memorise every function signature.

## 6.2 Read the function signature

A function signature tells you:
- the function name;
- the parameters it expects;
- the data type of each parameter;
- the data type of the returned value.

For example, a string-length function accepts a STRING and returns an INTEGER.

If a function expects a STRING, do not pass an INTEGER unless the question explicitly provides a conversion.

### Common pseudocode functions

The official guide includes examples such as:

| Function signature | Return type | Purpose |
|---|---|---|
| `LENGTH(ThisString : STRING)` | INTEGER | Returns the number of characters in a string |
| `MID(ThisString : STRING, Start : INTEGER, Count : INTEGER)` | STRING | Extracts the requested number of characters starting at the specified position |
| `RIGHT(ThisString : STRING, Count : INTEGER)` | STRING | Extracts characters from the right-hand end of a string |
| `LCASE(ThisChar : CHAR)` | CHAR | Returns the lower-case equivalent; a non-uppercase alphabetic character is unchanged |
| `UCASE(ThisChar : CHAR)` | CHAR | Returns the upper-case equivalent; a non-lowercase alphabetic character is unchanged |
| `INT(Value : REAL)` | INTEGER | Returns the integer part of a REAL value; it does not round |
| `RAND(Maximum : INTEGER)` | REAL | Returns a random REAL value from 0 inclusive to Maximum exclusive |
| `EOF(FileIdentifier)` | BOOLEAN | Returns TRUE when no more lines remain to be read, including for an empty file opened in READ mode |

The examination Insert is authoritative. It may provide additional functions or a different signature for a question.

**Important:** the Insert may include functions that are not listed in the pseudocode guide, such as LEFT or date-manipulation functions in a particular examination. Do not assume that a function has the same signature as a similarly named function in another language. Read the supplied name, parameter types, parameter order and return type before using it.

A June 2023 examiner report specifically noted that candidates found the date-function section of the Insert less familiar than string functions. When the question provides a DATE value, use the supplied date function and its exact signature rather than trying to extract date parts with string functions. Do not memorise historical function names as guaranteed 2027 functions; the current question's Insert is authoritative.

The guide's LENGTH function accepts a STRING and returns an INTEGER. It is not a general array-length function. For an ARRAY, use the declared or question-provided lower and upper bounds. Similarly, EOF returns BOOLEAN, so it must not be used as an INTEGER FOR-loop bound; use a condition-controlled file-reading loop instead.

Example, if the Insert gives RAND(Maximum : INTEGER) returning REAL and INT(Value : REAL) returning INTEGER:

~~~text
RandomWhole ← INT(RAND(36))
~~~

This uses one INTEGER argument for RAND and one REAL result as the argument to INT. Do not invent extra RAND parameters or put a type declaration inside a function call.

The 2027–2029 guide defines RAND(x : INTEGER) as returning a REAL in the range 0 to x, **not including x**. For a positive integer x, INT(RAND(x)) therefore produces an integer from 0 to x − 1. INT returns the integer part; its negative-value rounding behaviour is kept as an explicit workshop semantics question rather than assumed from the positive example.

### Historical examples of Insert-supplied functions

The following functions appeared in past examination Inserts. They are examples of the kind of additional library the Insert can supply, **not a promise that every 2027 paper will contain them**.

| Function | Historical signature | Purpose |
|---|---|---|
| IS_NUM | IS_NUM(value : CHAR or STRING) RETURNS BOOLEAN | Check whether text represents a valid number |
| ASC | ASC(character : CHAR) RETURNS INTEGER | Return the character's ASCII value |
| CHR | CHR(value : INTEGER) RETURNS CHAR | Return the character for an ASCII value |
| DAY / MONTH / YEAR | Each accepts DATE and returns INTEGER | Extract a date component |
| DAYINDEX | DAYINDEX(date : DATE) RETURNS INTEGER | Return the day index, with Sunday = 1 in the cited Insert |
| SETDATE | SETDATE(Day, Month, Year : INTEGER) RETURNS DATE | Construct a DATE value |
| TODAY | TODAY() RETURNS DATE | Return the current date |

If one of these appears in the current Insert, use that exact signature. Do not assume a historical function is available, and do not replace a supplied DATE function with string manipulation.


## 6.3 Using string functions

Example: find the length of a name.

```text
DECLARE Name : STRING
DECLARE NameLength : INTEGER

INPUT Name
NameLength ← LENGTH(Name)
OUTPUT NameLength
```

Example: extract part of a code.

Suppose Code = "AB12345" and the task needs three characters starting at position 3.

```text
Part ← MID(Code, 3, 3)
```

The result is "123".

Example: extract the last two characters.

```text
Suffix ← RIGHT(Code, 2)
```

The exact function signature and position rules must be checked in the Insert.

## 6.4 Using numeric functions

Example: obtain the integer part of a REAL value.

```text
WholePart ← INT(Price)
```

The function returns the integer part, not a rounded value.

Do not assume a function rounds unless the Insert says so.

## 6.5 Function calls inside expressions

A function returns a value, so it can be used in:
- an assignment;
- an output statement;
- a calculation;
- a condition.

Examples:

```text
NameLength ← LENGTH(Name)
OUTPUT RIGHT(Code, 2)
IF LENGTH(Password) >= 8 THEN
    OUTPUT "Length accepted"
ENDIF
```

Do not write `CALL LENGTH(Name)`. CALL is used to call procedures, not functions.

---

# 7. Selection

Selection allows an algorithm to choose which statements to execute based on a condition. The condition must evaluate to a BOOLEAN value.

The syllabus requires IF statements, including nested IF, and CASE statements.

## 7.1 IF without ELSE

Use IF when an action is only needed if a condition is TRUE.

```text
DECLARE StockLevel : INTEGER

INPUT StockLevel

IF StockLevel = 0 THEN
    OUTPUT "Out of stock"
ENDIF
```

If the condition is FALSE, the statements inside the IF are skipped.

## 7.2 IF with ELSE

Use IF/ELSE when one action is needed if the condition is TRUE and another if it is FALSE.

```text
DECLARE Mark : INTEGER

INPUT Mark

IF Mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

Only one branch is executed.

The flowchart view makes the two possible branches clear:

```mermaid
flowchart TD
    A([Start]) --> B{Condition?}
    B -- Yes --> C[Execute TRUE branch]
    B -- No --> D[Execute FALSE branch]
    C --> E([Continue])
    D --> E
```

## 7.3 Nested IF statements

A **nested IF** is an IF statement inside another IF statement.

Example: classify a mark.

```text
DECLARE Mark : INTEGER

INPUT Mark

IF Mark >= 50 THEN
    IF Mark >= 80 THEN
        OUTPUT "High pass"
    ELSE
        OUTPUT "Pass"
    ENDIF
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

The inner decision is only considered if the outer condition is TRUE.

### Trace nested IF carefully

If Mark = 85:
1. Check Mark >= 50: TRUE.
2. Enter the outer TRUE branch.
3. Check Mark >= 80: TRUE.
4. Output "High pass".

If Mark = 65:
1. Check Mark >= 50: TRUE.
2. Check Mark >= 80: FALSE.
3. Output "Pass".

If Mark = 40:
1. Check Mark >= 50: FALSE.
2. Skip the inner IF.
3. Output "Not yet passed".

## 7.4 CASE statements

A **CASE** statement selects one branch based on the value of an identifier.

It is useful when a variable can have several distinct values and each value requires a different action.

General structure:

```text
CASE OF Identifier
    Value1 : Statement(s)
    Value2 : Statement(s)
    Value3 : Statement(s)
    OTHERWISE : Statement(s)
ENDCASE
```

The OTHERWISE branch is optional, but if included it must be the last branch.

Example:

```text
DECLARE Choice : STRING

INPUT Choice

CASE OF Choice
    "A" : OUTPUT "Add"
    "E" : OUTPUT "Edit"
    "D" : OUTPUT "Delete"
    OTHERWISE : OUTPUT "Invalid choice"
ENDCASE
```

Only the first matching case is executed. After the matching branch, control continues after ENDCASE.

### CASE ranges

A CASE value may be a range.

Example:

```text
DECLARE Mark : INTEGER
INPUT Mark

CASE OF Mark
    0 TO 39 : OUTPUT "Below pass"
    40 TO 59 : OUTPUT "Pass"
    60 TO 79 : OUTPUT "Merit"
    80 TO 100 : OUTPUT "Distinction"
    OTHERWISE : OUTPUT "Invalid mark"
ENDCASE
```

The range endpoints are included. The ranges should not overlap unintentionally, and the OTHERWISE branch handles values not covered by the listed cases. CASE clauses are checked in sequence; once a matching case is found, the CASE statement is complete and control continues after ENDCASE.

## 7.5 IF versus CASE

| IF | CASE |
|---|---|
| Suitable for Boolean conditions and complex comparisons | Suitable when one identifier is compared with several distinct values or ranges |
| Can combine conditions using AND/OR/NOT | Selects a matching case |
| Can have nested IF statements | Can include an OTHERWISE branch |
| Example: `Age >= 18 AND HasPermission` | Example: menu choice A, B or C |

Choose the structure that expresses the problem most clearly.

---

# 8. Iteration

Iteration means repeating one or more statements.

The syllabus requires three loop structures:
- FOR — count-controlled loop;
- REPEAT — post-condition loop;
- WHILE — pre-condition loop.

## 8.1 FOR loop

A FOR loop is used when the number of repetitions is known or can be expressed using a counter.

General form:

```text
FOR Index ← StartValue TO EndValue
    Statement(s)
NEXT Index
```

Example: output the numbers 1 to 5.

```text
DECLARE Number : INTEGER

FOR Number ← 1 TO 5
    OUTPUT Number
NEXT Number
```

### FOR loop rules

- The loop variable must be INTEGER.
- The start and end values must evaluate to integers.
- Both the start and end values are included.
- If start = end, the loop executes once.
- In the basic `FOR ... TO ... NEXT` form (without an explicit STEP), if the start value is greater than the end value, the loop does not execute. When STEP is specified, the counter advances by that increment until it reaches or passes the end value; a negative STEP therefore supports a descending sequence such as 10 TO 1 STEP -1.
- The loop variable changes automatically; do not manually update it inside the loop unless the question explicitly requires a different design.

### STEP

STEP changes the increment between loop values.

Count in steps of 2:

```text
FOR Number ← 2 TO 10 STEP 2
    OUTPUT Number
NEXT Number
```

Count backwards:

```text
FOR Number ← 10 TO 1 STEP -1
    OUTPUT Number
NEXT Number
```

The increment must be an integer expression. A negative STEP can be used for a descending sequence. The loop stops when the next increment would pass the end value.

### Nested FOR loops

A FOR loop can be placed inside another FOR loop.

Example: output a 3 by 4 grid of positions.

```text
DECLARE Row : INTEGER
DECLARE Column : INTEGER

FOR Row ← 1 TO 3
    FOR Column ← 1 TO 4
        OUTPUT Row, Column
    NEXT Column
NEXT Row
```

The inner loop completes all four columns before the outer loop moves to the next row.

Always use the correct loop variable after NEXT, especially with nested loops.

## 8.2 REPEAT loop

A REPEAT loop is a post-condition loop. The condition is checked after the loop body has executed.

General form:

```text
REPEAT
    Statement(s)
UNTIL Condition
```

The loop repeats until the condition becomes TRUE. The condition must evaluate to a BOOLEAN value.

Example: request a password until it is correct.

```text
DECLARE Password : STRING

REPEAT
    INPUT Password
UNTIL Password = "ORBIT"
```

The body executes at least once because the condition is tested after the input.

```mermaid
flowchart TD
    A([Start]) --> B[Execute loop body]
    B --> C{Condition TRUE?}
    C -- No --> B
    C -- Yes --> D([Continue after loop])
```

### When is REPEAT suitable?

Use REPEAT when the statements must happen at least once before the condition can be checked.

Examples:
- ask for input at least once;
- display a menu and then check whether the user wants to exit;
- request a value and repeat until it is valid.

## 8.3 WHILE loop

A WHILE loop is a pre-condition loop. The condition is tested before the body executes.

General form:

```text
WHILE Condition
    Statement(s)
ENDWHILE
```

The loop continues while the condition is TRUE. It stops when the condition becomes FALSE. The condition must evaluate to a BOOLEAN value.

Example: count while the value is positive.

```text
DECLARE Number : INTEGER

INPUT Number

WHILE Number > 0
    OUTPUT Number
    Number ← Number - 1
ENDWHILE
```

The body may execute zero times if the condition is FALSE on the first test.

```mermaid
flowchart TD
    A([Start]) --> B{Condition TRUE?}
    B -- Yes --> C[Execute loop body]
    C --> B
    B -- No --> D([Continue after loop])
```

### When is WHILE suitable?

Use WHILE when:
- the number of repetitions is not known in advance;
- the condition should be checked before each repetition;
- it is possible that the loop body should not execute at all.

## 8.4 Choosing the correct loop

| Requirement | Suitable loop | Reason |
|---|---|---|
| Repeat exactly 20 times | FOR | Number of repetitions is known |
| Process every element in an array with known bounds | FOR | Counter follows the array indices |
| Ask for input at least once, then repeat until valid | REPEAT | Body must execute before the first condition check |
| Continue while a file has more lines | WHILE | The number of lines may not be known |
| Repeat while a user has not entered a sentinel value | WHILE or REPEAT, depending on when the first input is obtained | Choose based on whether input must happen before the first test |
| Count down from 10 to 1 | FOR with STEP -1 | Known sequence in descending order |

### WHILE versus REPEAT

| WHILE | REPEAT |
|---|---|
| Condition tested before body | Condition tested after body |
| Body may execute zero times | Body executes at least once |
| Continues while condition is TRUE | Continues until condition is TRUE |
| Useful when first test may prevent execution | Useful when an action must happen once before checking |

### Common loop errors

- Choosing FOR when the number of repetitions is not known and no suitable counter is available.
- Choosing WHILE when input must be obtained before the first test.
- Using REPEAT but reversing the stopping condition.
- Forgetting to update the loop-control variable in WHILE.
- Using an incorrect FOR loop end value.
- Forgetting that FOR includes both start and end values.
- Using a negative STEP with start and end values in the wrong direction.
- Placing the output inside a loop when only the final result is required.
- Initialising a counter or total inside the loop when it should accumulate across repetitions.
- Failing to initialise a counter or total before the loop.
- Writing a WHILE loop whose condition never becomes FALSE because no statement updates the relevant value; this can cause an infinite loop.
- Writing a REPEAT loop whose condition can never become TRUE; check that the body can make progress towards the stopping condition.
- Using a FOR loop with a STEP in the wrong direction, so the loop executes zero times or does not follow the intended sequence.

---

# 9. Procedures

## 9.1 What is a procedure?

A **procedure** is a named subroutine that performs an action.

A procedure may:
- display information;
- update data;
- calculate and store a result;
- read or write a file;
- perform a repeated task.

A procedure does not return a single value to be used as part of an expression. It is called as a complete program statement using CALL.

## 9.2 Why use procedures?

Procedures help to:
- divide a large program into smaller modules;
- avoid repeating the same statements;
- make pseudocode easier to read;
- make a module easier to test separately;
- reuse the same operation in different parts of a program;
- make changes easier because the operation is defined in one place.

## 9.3 Defining a procedure without parameters

```text
PROCEDURE DisplayWelcome()
    OUTPUT "Welcome to the system"
ENDPROCEDURE
```

The procedure is called using:

```text
CALL DisplayWelcome()
```

The parentheses are part of the procedure call even when there are no parameters.

## 9.4 Defining a procedure with parameters

A procedure can receive data through parameters.

```text
PROCEDURE DisplayStudent(StudentName : STRING, YearGroup : INTEGER)
    OUTPUT StudentName
    OUTPUT YearGroup
ENDPROCEDURE
```

Call it using arguments:

```text
CALL DisplayStudent("Amina", 12)
```

The values passed must match the parameter data types and order.

## 9.5 Parameter versus argument

These terms are different.

- A **parameter** is the identifier in the procedure or function definition.
- An **argument** is the actual value or variable supplied when the subroutine is called.

Example:

```text
PROCEDURE DisplayStudent(StudentName : STRING)
    OUTPUT StudentName
ENDPROCEDURE

CALL DisplayStudent("Amina")
```

- StudentName is the parameter.
- "Amina" is the argument.

## 9.6 Procedure interface

The **interface** describes how another part of the program uses the procedure.

It includes:
- procedure name;
- parameter names;
- parameter data types;
- parameter passing method where specified.

The implementation is the statements inside the procedure.

A procedure with a clear interface can be called by other modules without needing to know every detail of its internal implementation.

### Procedure-interface discipline

If the design specifies parameters, pass the required values through the procedure or function interface. Do not replace the parameter interface with repeated prompts and INPUT statements inside the subroutine unless the question explicitly requires the subroutine itself to obtain input. The main program or calling module should normally obtain the data and pass it as arguments.

## 9.7 Calling a procedure

A procedure call uses CALL and must match the definition.

If the definition is:

```text
PROCEDURE UpdateStock(ProductID : STRING, Quantity : INTEGER)
    OUTPUT ProductID, Quantity
ENDPROCEDURE
```

A valid call is:

```text
CALL UpdateStock("P104", 5)
```

The first argument is STRING and the second is INTEGER, matching the parameter order.

A call with the wrong number of arguments, wrong data types or wrong order is incorrect.

---

# 10. Functions

## 10.1 What is a function?

A **function** is a named subroutine that performs an operation and returns one value to the point where it was called.

A function:
- has a return data type;
- uses RETURN to specify the value;
- is used as part of an expression or assignment;
- is not called using CALL.

## 10.2 Defining a function

General form:

```text
FUNCTION FunctionName(Parameter : DataType) RETURNS ReturnType
    Statement(s)
    RETURN Value
ENDFUNCTION
```

Example: return the larger of two INTEGER values.

```text
FUNCTION Maximum(Number1 : INTEGER, Number2 : INTEGER) RETURNS INTEGER
    IF Number1 > Number2 THEN
        RETURN Number1
    ELSE
        RETURN Number2
    ENDIF
ENDFUNCTION
```

When a RETURN statement is reached, the function immediately returns that value to the caller and stops executing. A function may have different RETURN statements in different branches, as in the Maximum example, but only the branch that is executed supplies the returned value.

## 10.3 Function without parameters

A function may also have no parameters. It still returns one value.

```text
FUNCTION GetDefaultAttempts() RETURNS INTEGER
    RETURN 3
ENDFUNCTION

DECLARE AttemptLimit : INTEGER
AttemptLimit ← GetDefaultAttempts()
```

The empty parentheses show that no arguments are supplied. The function still has a return data type and uses RETURN to send its value back.

## 10.4 Using a function

A function call produces a value, so it can be used in an expression.

```text
Largest ← Maximum(12, 19)
OUTPUT Maximum(12, 19)
```

Do not write:

```text
CALL Maximum(12, 19)
```

CALL is for procedures. A function returns a value that replaces the function call in the expression.

## 10.5 Procedure versus function

| Procedure | Function |
|---|---|
| Performs an action | Calculates or obtains a value |
| Does not return a single value for an expression | Returns one value |
| Called using CALL | Used in an expression, assignment or output |
| May update data through parameters | Returns a value using RETURN |
| Example: display a report | Example: calculate a total or maximum |

### Common exam mistake: OUTPUT versus RETURN

OUTPUT displays a value to the user.

RETURN sends a value back from a function to the point where it was called.

These are not interchangeable.

A function that calculates a value should normally RETURN it. If it only OUTPUTs the value, the calling program cannot use that value in a further calculation.

Every possible path through a function should produce a value of the declared return type. If an IF or CASE has alternative paths, check that none can reach ENDFUNCTION without returning a value. A RETURN executes immediately, so statements after an unconditional RETURN are not reached.

### Functions using record data

A function parameter can use a user-defined record type. This is useful when an array element is itself a record: select the required element using its array indices, then pass that record to the function.

Example:

```text
TYPE BinRecord
    DECLARE Active : BOOLEAN
    DECLARE StockLevel : INTEGER
ENDTYPE

FUNCTION NeedsRestock(Item : BinRecord, Minimum : INTEGER) RETURNS BOOLEAN
    RETURN Item.Active = TRUE AND Item.StockLevel < Minimum
ENDFUNCTION
```

If `Bins` is a 2D array of BinRecord, a call can pass one selected record:

```text
IF NeedsRestock(Bins[Row, Column], 5) THEN
    OUTPUT "Restock required"
ENDIF
```

The array indices select the record; the function parameter receives that record and can use its fields with dot notation. The function returns a BOOLEAN value that is used in the IF condition.

## 10.6 Function interface

A function interface includes:
- function name;
- parameters and their data types;
- return data type.

Example:

```text
FUNCTION CalculateArea(Length : REAL, Width : REAL) RETURNS REAL
```

From the interface, you can identify:
- function name: CalculateArea;
- parameters: Length and Width;
- parameter types: REAL and REAL;
- return type: REAL.

The body contains the implementation.

---

# 11. Passing parameters — BYVAL and BYREF

## 11.1 What is parameter passing?

When a procedure or function is called, arguments are supplied to its parameters.

The way the parameter receives the argument affects whether changes made inside the subroutine can change the original variable in the calling code.

Cambridge pseudocode supports:
- BYVAL — pass by value;
- BYREF — pass by reference.

If no method is specified, BYVAL is assumed.

## 11.2 BYVAL — pass by value

With BYVAL, the parameter receives a copy of the argument's value.

Changing the parameter inside the procedure does not change the original variable in the calling code.

Example:

```text
PROCEDURE AddOne(BYVAL Number : INTEGER)
    Number ← Number + 1
    OUTPUT Number
ENDPROCEDURE

DECLARE Score : INTEGER
Score ← 10

CALL AddOne(Score)
OUTPUT Score
```

Inside the procedure, Number becomes 11 and is output. The original Score remains 10.

The procedure works with a copy of the value.

## 11.3 BYREF — pass by reference

With BYREF, the parameter refers to the original variable supplied as the argument.

Changes made to the parameter can therefore change the original variable in the calling code.

Example:

```text
PROCEDURE AddOne(BYREF Number : INTEGER)
    Number ← Number + 1
ENDPROCEDURE

DECLARE Score : INTEGER
Score ← 10

CALL AddOne(Score)
OUTPUT Score
```

After the call, Score becomes 11 because Number refers to the original variable.

## 11.4 BYVAL versus BYREF

| BYVAL | BYREF |
|---|---|
| Parameter receives a copy of the value | Parameter refers to the original variable |
| Changes to the parameter do not change the caller's variable | Changes to the parameter can change the caller's variable |
| Default method if not specified | Must be specified when required |
| Useful when the subroutine only needs to use a value | Useful when the subroutine must update the caller's variable |

### Important rules

- If the parameter passing method is not specified, assume BYVAL.
- BYVAL or BYREF is written in the subroutine definition.
- If several consecutive parameters use the same passing method, the keyword may be written once for that group, as in the Swap example.
- The argument supplied must be compatible with the parameter's type.
- The order of arguments must match the order of parameters.
- A BYREF argument must identify a caller variable that can be updated. Do not pass a literal (such as `10`) or a calculated expression (such as `A + 1`) when the procedure needs a reference to the caller's storage; there is no original variable for the procedure to change.
- BYVAL is suitable when the subroutine only needs a value, including a literal or calculated expression.
- Parameters should not be passed BYREF to a function.

## 11.5 Swap procedure using BYREF

A common use of BYREF is a procedure that swaps two variables.

```text
PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)
    DECLARE Temp : INTEGER
    Temp ← First
    First ← Second
    Second ← Temp
ENDPROCEDURE
```

Because both parameters are BYREF, the procedure changes the original variables supplied in the call.

Example:

```text
DECLARE A : INTEGER
DECLARE B : INTEGER
A ← 4
B ← 9

CALL Swap(A, B)

OUTPUT A
OUTPUT B
```

After the call:
- A is 9.
- B is 4.

If the parameters were BYVAL, only the local copies would be swapped and the original A and B would remain unchanged.

## 11.6 Multiple parameters

The method can be specified for parameters in the definition.

Example:

```text
PROCEDURE UpdateOrder(BYVAL OrderID : STRING, BYREF Quantity : INTEGER)
    Quantity ← Quantity + 1
    OUTPUT OrderID
ENDPROCEDURE
```

- OrderID is passed by value.
- Quantity is passed by reference.
- The procedure can change the caller's Quantity variable but not the original OrderID variable through the BYVAL parameter.

---

# 12. Writing efficient pseudocode

Efficient pseudocode is clear, correct, structured and avoids unnecessary work.

It should:
- use meaningful identifiers;
- declare variables with suitable data types;
- initialise values before use;
- use the correct selection and iteration structure;
- avoid repeating identical statements unnecessarily;
- use procedures and functions when a task is reusable or logically separate;
- pass only the data needed by a subroutine;
- use the correct parameter-passing method;
- use built-in functions supplied in the Insert where appropriate;
- avoid unnecessary calculations and repeated processing;
- follow the exact requirements and output format in the question.

### Example: repeated code versus a procedure

Suppose a program must display the same student details in three different places.

Repeating the same output statements three times makes the program longer and harder to maintain.

A procedure can be defined once and called whenever the details need to be displayed.

This reduces duplication and makes changes easier.

### Example: use a function for a value

If a program needs to calculate a student's average in several places, a function can return the average. Each part of the program can use the returned value rather than repeating the calculation.

### Efficient does not mean unnecessarily short

Pseudocode should be concise but still clear. Avoid compressing several unrelated actions into one confusing statement.

A well-structured solution is easier to trace, test and mark.

---

# 13. Integrated worked example

## Problem: calculate a delivery charge

A delivery service calculates a charge based on parcel weight.

- Every parcel has a base charge of 5.00.
- Each kilogram adds 1.50.
- A parcel weighing more than 10 kg receives an additional 4.00 surcharge.
- The program must input the parcel weight and output the final charge.

### Step 1 — Declare variables and a constant

```text
DECLARE Weight : REAL
DECLARE DeliveryCharge : REAL
CONSTANT BaseCharge = 5.00
CONSTANT ChargePerKg = 1.50
CONSTANT HeavyParcelSurcharge = 4.00
```

### Step 2 — Input

```text
OUTPUT "Enter parcel weight in kg"
INPUT Weight
```

### Step 3 — Calculate the basic charge

```text
DeliveryCharge ← BaseCharge + (Weight * ChargePerKg)
```

### Step 4 — Apply selection

```text
IF Weight > 10 THEN
    DeliveryCharge ← DeliveryCharge + HeavyParcelSurcharge
ENDIF
```

### Step 5 — Output

```text
OUTPUT "Delivery charge: ", DeliveryCharge
```

### Complete pseudocode

```text
DECLARE Weight : REAL
DECLARE DeliveryCharge : REAL

CONSTANT BaseCharge = 5.00
CONSTANT ChargePerKg = 1.50
CONSTANT HeavyParcelSurcharge = 4.00

OUTPUT "Enter parcel weight in kg"
INPUT Weight

DeliveryCharge ← BaseCharge + (Weight * ChargePerKg)

IF Weight > 10 THEN
    DeliveryCharge ← DeliveryCharge + HeavyParcelSurcharge
ENDIF

OUTPUT "Delivery charge: ", DeliveryCharge
```

This example combines declarations, constants, input, assignment, arithmetic expressions, selection and output.

## Add a function to the design

Suppose the charge calculation is needed in several parts of the program. It can be placed in a function.

```text
FUNCTION CalculateDeliveryCharge(Weight : REAL, BaseCharge : REAL, ChargePerKg : REAL, HeavyParcelSurcharge : REAL) RETURNS REAL
    DECLARE Charge : REAL

    Charge ← BaseCharge + (Weight * ChargePerKg)

    IF Weight > 10 THEN
        Charge ← Charge + HeavyParcelSurcharge
    ENDIF

    RETURN Charge
ENDFUNCTION
```

The main program can use the returned value:

```text
DeliveryCharge ← CalculateDeliveryCharge(Weight, BaseCharge, ChargePerKg, HeavyParcelSurcharge)
OUTPUT DeliveryCharge
```

The function returns the result; the main program decides what to do with it.

---

# 14. Common mistakes and how to avoid them

| Mistake | Why it is wrong | Correct approach |
|---|---|---|
| Using `=` for assignment | It is a comparison operator | Use `←` for assignment |
| Using `←` in a condition | It changes a value instead of comparing | Use `=`, `<>`, `<`, `>`, `<=`, `>=` |
| Using an uninitialised counter | The result may depend on an unknown starting value | Initialise before the loop |
| Declaring the wrong data type | The variable may not represent the required values | Choose type from the data's meaning |
| Using an expression as a CONSTANT value | Cambridge constants use literal values | Calculate with a variable assignment |
| Using `/` when integer division is required | Division returns REAL | Use DIV for the integer quotient |
| Using DIV when a decimal result is needed | Fractional part is discarded | Use `/` and a REAL result |
| Confusing DIV and MOD | One gives quotient, the other remainder | Check what the question asks for |
| Forgetting parentheses | The expression may be evaluated in an unintended order | Group complex expressions explicitly, e.g. `(Num1 + Num2 + Num3) / 3` for an average |
| Using CALL for a function | Functions return values and are used in expressions | Use the function call directly |
| Using OUTPUT instead of RETURN | OUTPUT displays; RETURN sends a value back from a function | Use RETURN in the function |
| Using RETURN in a procedure | Procedures do not return a value | Use OUTPUT or update parameters as required |
| Passing arguments in the wrong order | Values may be assigned to the wrong parameters | Match order and data types |
| Assuming BYREF by default | BYVAL is the default | Specify BYREF when the original variable must change |
| Using BYREF in a function | The pseudocode guide says parameters should not be BYREF in functions | Use BYVAL for function parameters |
| Using LENGTH on an ARRAY | LENGTH in the guide accepts a STRING, not an ARRAY | Use the array's declared or question-provided bounds |
| Using EOF as a FOR-loop bound | EOF returns BOOLEAN, not INTEGER | Use WHILE NOT EOF(FileIdentifier) for a file-reading loop |
| Calling RAND with invented parameters | The Insert defines the available signature | Read the Insert; RAND may take one INTEGER maximum and return REAL |
| Using AND to separate OUTPUT values | AND is a logical operator | Use commas between OUTPUT items or & for string concatenation |
| Using a keyword such as STRING as an identifier | Reserved words cannot be variable names | Choose a distinct meaningful identifier such as LineOfText |
| Omitting ENDIF, ENDWHILE, ENDFUNCTION or ENDPROCEDURE | The block is incomplete | Check every opening construct has its matching terminator |
| Swapping a sort key but not its associated identifier | The data relationship is corrupted | Swap all associated values at the same index together |
| Replacing required parameters with prompts inside a subroutine | The interface no longer matches the design | Pass arguments through the declared parameters |
| Using CALL before a function name | CALL is for procedures; a function returns a value | Use the function directly in an expression or assignment |
| Adding RETURNS and parameter types to a function call | The header defines the function interface; the call supplies arguments only | Write Result ← FunctionName(Argument1, Argument2) |
| Using a language-specific method not shown in the Insert | It may not be valid Cambridge pseudocode | Use only guide functions or functions/operators supplied in the Insert |
| Using `X` as a multiplication symbol | `X` is not the pseudocode multiplication operator | Use `*` |
| Using `LEFT` when the Insert specifies `MID` | The required function and its parameters are question-specific | Use the exact function name and signature in the Insert |
| Using + to concatenate strings | + is arithmetic addition | Use & for string concatenation |
| Using a comma instead of AND in a Boolean condition | Commas separate OUTPUT items, not Boolean tests | Write each comparison explicitly and join with AND |
| Treating a STRING as an ARRAY | String positions are accessed with string functions | Use MID/LEFT/RIGHT as specified by the guide or Insert |
| Using REPEAT when the body must not execute at all | REPEAT always executes at least once | Use WHILE if zero executions are possible |
| Using WHILE when an action must happen at least once | WHILE may execute zero times | Use REPEAT |
| Incorrect FOR bounds | The loop may skip or repeat too many times | Remember start and end are inclusive |
| Putting OTHERWISE before another CASE branch | OTHERWISE must be last | Place it at the end |
| Forgetting to initialise a flag before a loop | The loop may start or stop incorrectly | Set the flag before the loop |
| Duplicating long blocks of code | Changes must be made in several places | Consider a procedure or function |



### Specific traps highlighted in the 2025 Paper 22 examiner report

These examples turn common marking comments into checks you can apply before submitting an answer.

**1. Compare values before joining conditions**

Incorrect:
```text
IF Num1 AND Num2 < 0 THEN
```

Correct, if the intention is to test whether both values are negative:
```text
IF Num1 < 0 AND Num2 < 0 THEN
```

AND joins BOOLEAN expressions, not assignments or OUTPUT items. A numeric variable such as `Num1` is not itself a BOOLEAN condition; write the comparison explicitly.

**2. Do not use EOF as a FOR-loop limit**

Incorrect:
```text
FOR Count ← 1 TO EOF("TimeTaken.txt")
```

EOF returns BOOLEAN, not INTEGER. Open the file in READ mode and use a condition-controlled loop:
```text
DECLARE LineOfText : STRING
OPENFILE "TimeTaken.txt" FOR READ
WHILE NOT EOF("TimeTaken.txt")
    READFILE "TimeTaken.txt", LineOfText
    OUTPUT LineOfText
ENDWHILE
CLOSEFILE "TimeTaken.txt"
```

**3. Do not use LENGTH on an ARRAY**

LENGTH accepts a STRING. It does not return an array's element count. Use the array's declared or question-provided bounds:
```text
DECLARE Loyalty : ARRAY[1:100] OF INTEGER
DECLARE Index : INTEGER

FOR Index ← 1 TO 100
    OUTPUT Loyalty[Index]
NEXT Index
```

**4. Keep 2D indexing and OUTPUT separators correct**

Use one pair of square brackets for a 2D array, with the two indices separated by a comma. Use a comma in OUTPUT to display separate values; use `&` only when joining STRING values. Do not use AND as an OUTPUT separator.

```text
OUTPUT Loyalty[Index, 1], "has loyalty points above 10"
```

These are targeted examples from the May/June 2025 Paper 22 examiner report, not a prediction that the same questions will appear again.

---

# 15. Original exam-style practice

These questions are original practice for Section 11. They are not copied from Cambridge examination papers. Suggested marks are practice guidance.

## Question 1 — Variable declarations [4]

Write declarations for:
- a student's name;
- the number of attempts;
- the average score;
- whether the student has passed.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE StudentName : STRING
DECLARE Attempts : INTEGER
DECLARE AverageScore : REAL
DECLARE HasPassed : BOOLEAN
```

Use a data type suitable for each value.

</details>

## Question 2 — Constants [3]

A program uses a fixed service charge of 2.50 and a maximum of 5 attempts.

(a) Write two suitable constant declarations. [2]  
(b) Explain one benefit of using constants. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

```text
CONSTANT ServiceCharge = 2.50
CONSTANT MaximumAttempts = 5
```

A constant gives a meaningful name to a fixed value and makes the program easier to update because the value is defined in one place.

</details>

## Question 3 — Assignment and comparison [4]

For each statement, state whether it is an assignment or a comparison.

(a) `Count ← 0`  
(b) `Count = 0`  
(c) `Total ← Total + Price`  
(d) `Age >= 18`

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Assignment.  
(b) Comparison.  
(c) Assignment.  
(d) Comparison.

</details>

## Question 4 — DIV and MOD [4]

Let A = 23 and B = 6.

State the result of:
(a) `A / B`  
(b) `A DIV B`  
(c) `A MOD B`  
(d) Explain the difference between DIV and MOD.

<details>
<summary>Suggested answer and marking guidance</summary>

(a) 3.8333… (REAL result).  
(b) 3.  
(c) 5.  
(d) DIV returns the integer quotient; MOD returns the remainder.

</details>

## Question 5 — Expression evaluation [3]

Evaluate these expressions:

```text
DECLARE Result : INTEGER
Result ← 5 + 3 * 4
```

Then evaluate:

```text
DECLARE Result : INTEGER
Result ← (5 + 3) * 4
```

Explain why the results differ.

<details>
<summary>Suggested answer and marking guidance</summary>

- First expression: 5 + 12 = 17.
- Second expression: 8 * 4 = 32.
- Multiplication has higher precedence than addition, but brackets force the addition to happen first.

</details>

## Question 6 — Input and output [4]

Write pseudocode to input a student's name and mark, then output a message containing both values.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE StudentName : STRING
DECLARE Mark : INTEGER

INPUT StudentName
INPUT Mark

OUTPUT "Student: ", StudentName
OUTPUT "Mark: ", Mark
```

</details>

## Question 7 — Built-in functions [4]

A variable Code contains the STRING "AB12345".

(a) Write an expression to find the length of Code. [1]  
(b) Write an expression to extract three characters starting at position 3. [1]  
(c) Write an expression to extract the final two characters. [1]  
(d) State where you should check the exact function signatures in an examination. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) `LENGTH(Code)`  
(b) `MID(Code, 3, 3)`  
(c) `RIGHT(Code, 2)`  
(d) The examination Insert.

</details>

## Question 8 — IF/ELSE [4]

Write pseudocode to input a temperature. If it is greater than 30, output "Hot"; otherwise output "Not hot".

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Temperature : REAL

INPUT Temperature

IF Temperature > 30 THEN
    OUTPUT "Hot"
ELSE
    OUTPUT "Not hot"
ENDIF
```

</details>

## Question 9 — Nested IF [5]

Write pseudocode to classify a score:
- 80 or above: "Distinction";
- 50 to 79: "Pass";
- below 50: "Not yet passed".

Use nested IF statements.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Score : INTEGER

INPUT Score

IF Score >= 50 THEN
    IF Score >= 80 THEN
        OUTPUT "Distinction"
    ELSE
        OUTPUT "Pass"
    ENDIF
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

Check the boundary values 49, 50, 79 and 80.

</details>

## Question 10 — CASE [5]

Write pseudocode that inputs a menu choice:
- "A" outputs "Add";
- "E" outputs "Edit";
- "D" outputs "Delete";
- any other value outputs "Invalid choice".

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Choice : CHAR

INPUT Choice

CASE OF Choice
    'A' : OUTPUT "Add"
    'E' : OUTPUT "Edit"
    'D' : OUTPUT "Delete"
    OTHERWISE : OUTPUT "Invalid choice"
ENDCASE
```

The OTHERWISE branch must be last.

</details>

## Question 11 — CASE ranges [4]

A program classifies a mark:
- 0–39: "Below pass";
- 40–59: "Pass";
- 60–79: "Merit";
- 80–100: "Distinction".

Write a CASE statement.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Mark : INTEGER

INPUT Mark

CASE OF Mark
    0 TO 39 : OUTPUT "Below pass"
    40 TO 59 : OUTPUT "Pass"
    60 TO 79 : OUTPUT "Merit"
    80 TO 100 : OUTPUT "Distinction"
    OTHERWISE : OUTPUT "Invalid mark"
ENDCASE
```

The ranges should not overlap and OTHERWISE must be last.

</details>

## Question 12 — FOR loop [4]

Write pseudocode to output the even numbers from 2 to 20 inclusive.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Number : INTEGER

FOR Number ← 2 TO 20 STEP 2
    OUTPUT Number
NEXT Number
```

The STEP value is 2 and both endpoints are included.

</details>

## Question 13 — REPEAT versus WHILE [4]

Explain two differences between REPEAT and WHILE loops.

<details>
<summary>Suggested answer and marking guidance</summary>

- REPEAT checks its condition after the body; WHILE checks its condition before the body.
- REPEAT executes at least once; WHILE may execute zero times if its initial condition is FALSE.

</details>

## Question 14 — Choose a loop [4]

For each situation, choose FOR, REPEAT or WHILE and justify your choice.

(a) Process exactly 30 array elements. [1]  
(b) Ask the user for a password at least once and repeat until it is correct. [1]  
(c) Read a file until there are no more lines. [1]  
(d) Count backwards from 10 to 1. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) FOR — the number of elements is known.  
(b) REPEAT — the input must happen at least once before checking.  
(c) WHILE — continue while EOF is FALSE.  
(d) FOR with STEP -1 — the sequence is known and descending.

</details>

## Question 15 — Loop trace [5]

Trace the following pseudocode and state the final value of Total.

```text
DECLARE Total : INTEGER
DECLARE Index : INTEGER

Total ← 0

FOR Index ← 1 TO 4
    Total ← Total + Index
NEXT Index
```

<details>
<summary>Suggested answer and marking guidance</summary>

| Index | Total after addition |
|---:|---:|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |

Final Total = 10.

</details>

## Question 16 — Procedure definition and call [5]

Define a procedure called DisplayTotal with one INTEGER parameter. The procedure must output the parameter. Then show a valid call with the value 250.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
PROCEDURE DisplayTotal(Total : INTEGER)
    OUTPUT Total
ENDPROCEDURE

CALL DisplayTotal(250)
```

</details>

## Question 17 — Parameter versus argument [3]

In the following code, identify the parameter and the argument.

```text
PROCEDURE DisplayName(Name : STRING)
    OUTPUT Name
ENDPROCEDURE

CALL DisplayName("Amina")
```

<details>
<summary>Suggested answer and marking guidance</summary>

- Parameter: `Name` — the identifier declared in the procedure header.
- Argument: `"Amina"` — the value supplied in the procedure call.
- The argument is passed to the parameter when the procedure is called.

**Marking guidance:** identify the parameter, identify the argument, and distinguish their roles (formal parameter versus supplied value).

</details>

## Question 18 — Function definition and use [5]

Write a function called DoubleValue that accepts an INTEGER and returns twice its value. Show how the main program stores the returned value in Result.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
FUNCTION DoubleValue(Number : INTEGER) RETURNS INTEGER
    RETURN Number * 2
ENDFUNCTION

DECLARE Result : INTEGER
Result ← DoubleValue(12)
```

The function returns a value and is used directly in an assignment. Do not use CALL.

</details>

## Question 19 — Procedure or function? [4]

A program needs:
(a) a module that displays a report;  
(b) a module that calculates and returns an average.

For each, state whether a procedure or function is more suitable and explain why.

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Procedure — it performs an action by displaying the report and does not need to return a value.  
(b) Function — it calculates an average and returns a value that can be used in an expression or assignment.

</details>

## Question 20 — BYVAL [4]

A procedure receives a parameter Number using BYVAL. The original variable Score is 10. The procedure increases Number by 1 and returns to the main program.

State:
(a) the value of Number inside the procedure after the update;  
(b) the value of Score after the call;  
(c) explain why Score does not change.

<details>
<summary>Suggested answer and marking guidance</summary>

(a) `Number` becomes **11** inside the procedure.  
(b) `Score` remains **10** after the call.  
(c) BYVAL passes a separate copy of the value to the parameter. The procedure changes that local copy, not the caller's original variable.

**Four-mark check:** correct local value, correct original value, copy is passed, and the original is unaffected by changes to the copy.

</details>

## Question 21 — BYREF [4]

Repeat Question 20, but the parameter is BYREF.

<details>
<summary>Suggested answer and marking guidance</summary>

(a) `Number` becomes **11** inside the procedure.  
(b) `Score` also becomes **11** after the call.  
(c) BYREF allows the parameter to refer to the caller's original variable. The assignment through the parameter therefore changes `Score` itself.

**Four-mark check:** correct parameter value, correct caller value, parameter refers to the original variable, and the update is visible after the call.

</details>

## Question 22 — Swap using BYREF [5]

Write a procedure called SwapValues that swaps two INTEGER variables using BYREF parameters.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
PROCEDURE SwapValues(BYREF First : INTEGER, Second : INTEGER)
    DECLARE Temp : INTEGER
    Temp ← First
    First ← Second
    Second ← Temp
ENDPROCEDURE
```

Both parameters are BYREF, so the original arguments are changed. The guide allows one BYREF keyword to apply to subsequent parameters in the same parameter list when they use the same passing method.

**Five-mark check:** correct procedure header and two INTEGER parameters, BYREF mode, temporary variable, save the first value, then complete the two assignments that exchange the values.

</details>

## Question 23 — Function versus OUTPUT [4]

A function is intended to return the total cost of an order. A student writes:

```text
FUNCTION CalculateCost(Price : REAL, Quantity : INTEGER) RETURNS REAL
    OUTPUT Price * Quantity
ENDFUNCTION
```

Explain the error and correct the function.

<details>
<summary>Suggested answer and marking guidance</summary>

The function should return the calculated value, not only display it. OUTPUT sends a value to the user; RETURN sends the value back to the calling expression. Because the header promises a REAL return value, the function must use RETURN to supply that value.

Correct:

```text
FUNCTION CalculateCost(Price : REAL, Quantity : INTEGER) RETURNS REAL
    RETURN Price * Quantity
ENDFUNCTION
```

**Four-mark check:** identify that OUTPUT is the wrong operation for returning a function result, explain the difference between OUTPUT and RETURN, replace OUTPUT with RETURN, and retain a valid function body and return type.

</details>


## Question 24 — Integrated programming question [8]

A program processes 5 product prices. It must:
- input each price;
- calculate the total;
- count how many prices are greater than 100;
- output the total and count.

Write pseudocode with suitable declarations and initialisation.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Prices : ARRAY[1:5] OF REAL
DECLARE Index : INTEGER
DECLARE HighPriceCount : INTEGER
DECLARE Total : REAL

Total ← 0.0
HighPriceCount ← 0

FOR Index ← 1 TO 5
    INPUT Prices[Index]
    Total ← Total + Prices[Index]

    IF Prices[Index] > 100 THEN
        HighPriceCount ← HighPriceCount + 1
    ENDIF
NEXT Index

OUTPUT Total
OUTPUT HighPriceCount
```

Marking points:
- declarations and suitable types;
- initialise total and count;
- input five values;
- loop through the correct bounds;
- add each price;
- test the correct condition;
- increment the count when true;
- output both final results.

</details>

## Question 25 — Function without parameters [3]

Define a function called GetMaximumAttempts that takes no parameters and returns the INTEGER value 4. Write a statement that stores the returned value in Limit.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
FUNCTION GetMaximumAttempts() RETURNS INTEGER
    RETURN 4
ENDFUNCTION

DECLARE Limit : INTEGER
Limit ← GetMaximumAttempts()
```

</details>


---


## Question 26 — Function using a record [5]

A 2D array `Bins` stores elements of type BinRecord, declared as `ARRAY[1:2,1:4] OF BinRecord`. Each record contains:
- Active : BOOLEAN
- StockLevel : INTEGER

A function must return TRUE if the selected bin is active and its stock level is below a supplied minimum.

(a) Write the function header with suitable parameters and return type. [2]  
(b) Write the RETURN expression. [1]  
(c) Show a call using `Bins[2,4]` and a minimum of 5 inside an IF condition. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

```text
TYPE BinRecord
    DECLARE Active : BOOLEAN
    DECLARE StockLevel : INTEGER
ENDTYPE

DECLARE Bins : ARRAY[1:2,1:4] OF BinRecord

FUNCTION NeedsRestock(Item : BinRecord, Minimum : INTEGER) RETURNS BOOLEAN
    RETURN Item.Active = TRUE AND Item.StockLevel < Minimum
ENDFUNCTION

IF NeedsRestock(Bins[2,4], 5) THEN
    OUTPUT "Restock required"
ENDIF
```

The selected 2D array element is a record, so it can be passed as an argument. The function returns a BOOLEAN value used by the IF condition.

</details>

# 16. Quick revision sheet

## Declarations and expressions

- Variable: named value that can change.
- Constant: named value that does not change.
- Declaration: `DECLARE Name : Type`.
- Constant: `CONSTANT Name = Literal`.
- Assignment: `←`.
- Comparison: `=`, `<>`, `<`, `>`, `<=`, `>=`.
- Arithmetic: `+`, `-`, `*`, `/`, `DIV`, `MOD`.
- Logic: `AND`, `OR`, `NOT`.
- String concatenation: `&`.
- Use parentheses to make complex expressions clear.

## Selection

- IF: one or more actions based on a condition.
- IF/ELSE: choose between two branches.
- Nested IF: one decision inside another.
- CASE: select a branch based on an identifier's value.
- OTHERWISE must be the final CASE branch.

## Iteration

| Loop | Condition checked | Minimum executions |
|---|---|---|
| FOR | Counter-controlled | Zero or more |
| WHILE | Before the body | Zero |
| REPEAT | After the body | One |

- FOR includes both start and end values.
- STEP changes the increment and can be negative.
- WHILE continues while condition is TRUE.
- REPEAT continues until condition is TRUE.

## Subroutines

| Procedure | Function |
|---|---|
| Performs an action | Returns one value |
| Called using CALL | Used in an expression |
| Does not return a value | Uses RETURN |
| May use BYVAL/BYREF parameters | Parameters should not be BYREF |

- Parameter = identifier in subroutine definition.
- Argument = value supplied in the call.
- BYVAL = copy; original variable unchanged by local parameter updates.
- BYREF = reference; original variable can be changed.
- If unspecified, BYVAL is assumed.

---

# 17. Syllabus coverage checklist

Mark each item complete only when you can explain it and answer a new question without looking at the notes.

### 11.1 Programming basics

- [ ] Declare variables with suitable data types.
- [ ] Declare constants using literal values.
- [ ] Use assignment statements with `←`.
- [ ] Construct and evaluate arithmetic expressions.
- [ ] Use DIV and MOD correctly.
- [ ] Use comparison operators.
- [ ] Use AND, OR and NOT.
- [ ] Use parentheses in complex expressions.
- [ ] Use INPUT and OUTPUT.
- [ ] Read and use built-in/library functions from the examination Insert.
- [ ] Use string concatenation where required.

### 11.2 Programming constructs

- [ ] Use IF without ELSE.
- [ ] Use IF/ELSE.
- [ ] Use nested IF statements.
- [ ] Use CASE statements.
- [ ] Use OTHERWISE as the final CASE branch.
- [ ] Use FOR loops.
- [ ] Use STEP, including negative STEP.
- [ ] Use REPEAT loops.
- [ ] Use WHILE loops.
- [ ] Choose and justify an appropriate loop structure.

### 11.3 Structured programming

- [ ] Explain why procedures and functions are used.
- [ ] Define procedures with and without parameters.
- [ ] Call procedures using CALL.
- [ ] Define functions with and without parameters.
- [ ] Use RETURN to return a value.
- [ ] Use function calls in expressions.
- [ ] Distinguish OUTPUT from RETURN.
- [ ] Distinguish parameters from arguments.
- [ ] Explain a subroutine interface.
- [ ] Explain BYVAL.
- [ ] Explain BYREF.
- [ ] Trace the effect of BYVAL and BYREF.
- [ ] Write efficient, clear and structured pseudocode.

**Mastery test:** You should be able to translate a problem into accurate pseudocode using declarations, expressions, input/output, selection, iteration and suitable subroutines. You must also be able to trace the effect of parameter passing and explain why a procedure or function is appropriate.

---

## Scope and research notes

- The current 2027–2029 syllabus requires declarations, constants, assignment, expressions, input/output, supplied library routines, selection, iteration, procedures/functions and parameter passing.
- The official Cambridge pseudocode guide is the syntax authority. The examination Insert provides functions and operators required by individual questions.
- The current guide states that parameters default to BYVAL if no passing method is specified and that parameters should not be passed BYREF to functions.
- Object-oriented programming is A Level Section 20 content, not part of this AS Section 11 chapter.
- Software lifecycle, structure charts, state-transition diagrams, testing and maintenance belong to Section 12.
- Detailed question patterns, mark-scheme observations and examiner-report findings are preserved in `cs/paper2/RESEARCH.md`, Sections 25–26.
