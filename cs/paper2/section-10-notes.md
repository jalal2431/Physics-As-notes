# Section 10 — Data Types and Structures
## Paper 2 Chapter 2 · Cambridge International AS & A Level Computer Science 9618

**Exam target:** May/June 2027  
**Syllabus:** 2027–2029 (latest published update: Version 2, December 2025)  
**Status:** Internal syllabus coverage and notes-only answerability checks passed; online cross-check against the official syllabus/guide and recent Paper 2 assessment materials completed; external teacher review unavailable; live browser acceptance deferred at owner's request
**Research source:** `cs/paper2/RESEARCH.md`, Sections 1–18, 23–26 and 29  
**Pseudocode authority:** Cambridge 9618 Pseudocode Guide for Teachers, Version 1, September 2024, for examinations in 2027–2029.

> These are original teaching notes aligned to the current syllabus. Examples and practice questions are newly written. The notes use Cambridge's published pseudocode conventions but do not reproduce examination questions or mark schemes.

---

## What this chapter teaches

By the end of Section 10, you should be able to:

1. Select and use suitable data types for a problem.
2. Explain why a record is useful for storing related data of different types under one identifier.
3. Define a record and read from or write to its fields.
4. Explain array terminology, including index, lower bound and upper bound.
5. Choose between one-dimensional and two-dimensional arrays.
6. Declare, initialise, access, traverse and process 1D and 2D arrays.
7. Trace and write a bubble sort.
8. Trace and write a linear search.
9. Explain why files are needed.
10. Write pseudocode to read and write text files containing one or more lines.
11. Explain the purpose and features of stacks, queues and linked lists.
12. Use and describe adding, editing and deleting data in these ADTs.
13. Describe how stacks, queues and linked lists can be implemented using arrays.

**Important scope boundaries**

- The current 2027–2029 AS syllabus explicitly names **bubble sort** and **linear search**. Binary search and insertion sort are A Level topics, not Section 10 AS requirements.
- The syllabus explicitly says candidates are **not required to write pseudocode for stack, queue or linked-list structures**. You must understand their features, use, operations and array implementations, but do not spend time memorising full implementation pseudocode for these ADTs.
- The official examination Insert provides functions that are not required to be memorised. Learn how to read a function's name, parameters and returned value from the Insert and apply it correctly.

---

# 1. Data types

## 1.1 What is a data type?

A **data type** specifies the kind of value that a variable or data item can hold and the operations that are appropriate for it.

Choosing the correct data type matters because the program must store the information accurately and perform suitable operations on it.

For example:

- A student's number of books is a whole number, so INTEGER is suitable.
- A temperature may contain a fractional part, so REAL is suitable.
- A single grade letter is one character, so CHAR is suitable.
- A student's full name contains several characters, so STRING is suitable.
- Whether a payment has been received is a TRUE/FALSE value, so BOOLEAN is suitable.
- A date of birth is a calendar date, so DATE is suitable.

## 1.2 The six basic scalar data types

The pseudocode guide identifies six basic scalar data types: INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE.

**Important syllabus wording:** AS syllabus §10.1 also lists ARRAY and FILE in its parenthetical list of pseudocode data types. ARRAY is a structured type rather than a scalar type. For FILE, follow the concrete text-file syntax in the pseudocode guide: a file identifier is a filename string literal or a STRING variable, and the guide does not show a declaration such as DECLARE FileHandle : FILE. This is a terminology difference between the syllabus list and the guide's examples; do not invent a FILE variable declaration unless an examination question explicitly supplies one.

| Pseudocode type | What it stores | Example | Typical use |
|---|---|---|---|
| INTEGER | Whole numbers, with no fractional part | `-4`, `0`, `27` | Counters, quantities, array indices |
| REAL | Numbers that may contain a fractional part | `4.7`, `0.3`, `-4.0` | Measurements, averages, prices |
| CHAR | One character | `'A'`, `'7'`, `'!'` | A single grade letter or symbol |
| STRING | A sequence of zero or more characters | `"Jalal"`, `"A12"`, `""` | Names, addresses, codes, sentences |
| BOOLEAN | One of two logical values | `TRUE`, `FALSE` | Flags, conditions, status values |
| DATE | A valid calendar date | `04/12/2026` | Birth date, booking date, due date |

### INTEGER

An INTEGER stores a whole number. It does not store a fractional part.

Examples:
- `12`
- `0`
- `-8`

Suitable uses include:
- number of students;
- number of items in stock;
- loop counters;
- array indices;
- number of attempts.

If a calculation produces a fractional value, INTEGER may not be suitable unless the problem specifically requires a whole-number result.

### REAL

A REAL stores a number that may contain a fractional part.

Examples:
- `4.7`
- `0.3`
- `-4.0`
- `0.0`

**Cambridge literal rule:** a REAL literal has at least one digit on both sides of the decimal point. Write `0.5`, not `.5`; write `4.0`, not `4.`.

Suitable uses include:
- temperature;
- distance;
- mass;
- average marks;
- measurements and calculated values.

Do not use INTEGER when the problem needs decimal accuracy.

### CHAR

A CHAR stores exactly one character.

Examples:
- `'A'`
- `'x'`
- `'7'`
- `'@'`

A CHAR literal is enclosed in **single quotation marks**.

A digit stored as CHAR is a character, not a numeric value. For example, `'7'` is not the same data type as INTEGER `7`.

### STRING

A STRING stores a sequence of zero or more characters.

Examples:
- `"Computer Science"`
- `"AB1234"`
- `"2027"`
- `""` (the empty string)

A STRING literal is enclosed in **double quotation marks**.

A string may contain letters, digits, spaces and symbols. An identifier such as a membership number is often stored as STRING if it is a code rather than a quantity used in calculations.

### CHAR versus STRING

This distinction is frequently tested.

| Value | Suitable type | Reason |
|---|---|---|
| `'Q'` | CHAR | Exactly one character |
| `"Q"` | STRING | A string containing one character |
| `"Jalal ud din"` | STRING | Multiple characters and spaces |
| `'8'` | CHAR | One character, not a number for arithmetic |
| `"00814"` | STRING | A code where leading zeros must be preserved |
| `814` | INTEGER | A whole number used numerically |

A STRING can contain one character, but a CHAR cannot contain a whole word.

### BOOLEAN

A BOOLEAN stores one of two values:

- `TRUE`
- `FALSE`

Examples:
- `IsRegistered`
- `PaymentReceived`
- `IsAvailable`
- `HasPassed`

A BOOLEAN is useful for a condition or status. Do not store a yes/no state as a STRING unless the problem requires text.

### DATE

A DATE stores a valid calendar date.

Examples:
- date of birth;
- order date;
- return date;
- appointment date.

The pseudocode guide normally shows dates in `dd/mm/yyyy` format, but it recommends stating the format explicitly because date conventions vary.

A date is not automatically a STRING just because it is displayed using digits and separators. Choose DATE when the item represents a calendar date and date operations are needed.

## 1.3 Choosing a suitable data type

Ask what the data represents and what the program must do with it.

| Scenario | Suitable type | Why |
|---|---|---|
| Number of books borrowed | INTEGER | It is a whole-number count |
| Average book rating | REAL | It may contain a decimal |
| First letter of a surname | CHAR | It is one character |
| Student's full name | STRING | It contains multiple characters |
| Whether a book is currently on loan | BOOLEAN | It is a true/false state |
| Date a book is due | DATE | It represents a calendar date |
| A sequence of 30 student names | ARRAY OF STRING | It stores multiple values of the same type |
| A text file identifier | FILE / file identifier | It refers to a file used by file operations |

### Common data-type selection mistakes

- Choosing CHAR for a full name.
- Choosing INTEGER for a value that may contain decimals.
- Choosing REAL for a count that must be a whole number.
- Choosing INTEGER for an ID code that may contain leading zeros or letters.
- Choosing STRING for a true/false status.
- Treating a digit character such as `'4'` as an INTEGER.
- Forgetting that DATE is a separate type.
- Writing a REAL literal without a digit on both sides of the decimal point.

---

# 2. Records

## 2.1 What is a record?

A **record** is a data structure that groups related data items, which may have different data types, under one identifier.

Each individual item in a record is called a **field**.

For example, one student record might contain:

- StudentID — STRING
- FirstName — STRING
- DateOfBirth — DATE
- YearGroup — INTEGER
- HasPaid — BOOLEAN

These fields describe one student. They are stored together under one record identifier.

### Why use a record?

A record is useful when several different pieces of information belong to the same entity.

Without a record, a program might need separate arrays for student IDs, names, dates of birth, year groups and payment status. The program would have to ensure that the same index in every array refers to the same student.

A record groups those fields together, so each student can be treated as one organised data item.

### Record versus array

| Record | Array |
|---|---|
| Groups related fields that may have different data types | Stores multiple elements of the same data type |
| Fields are accessed by field name | Elements are accessed by index |
| Example: one student's ID, name and date of birth | Example: 30 student IDs |
| Uses dot notation for fields | Uses square brackets for indices |

A record can itself be stored as an element of an array. This is called an array of records.

## 2.2 Defining a record in Cambridge pseudocode

The official pseudocode guide defines a record type using `TYPE`, field declarations and `ENDTYPE`.

Example:

```text
TYPE StudentRecord
    DECLARE StudentID : STRING
    DECLARE FirstName : STRING
    DECLARE DateOfBirth : DATE
    DECLARE YearGroup : INTEGER
    DECLARE HasPaid : BOOLEAN
ENDTYPE
```

This defines a new data type called `StudentRecord`. It does not, by itself, create a student variable.

To create a variable of that record type:

```text
DECLARE Student : StudentRecord
```

Now `Student` can hold one complete student record.

## 2.3 Accessing record fields — dot notation

Individual fields are accessed using a dot between the record identifier and the field name.

Examples:

```text
Student.StudentID ← "S1042"
Student.FirstName ← "Amina"
Student.DateOfBirth ← 18/06/2009
Student.YearGroup ← 12
Student.HasPaid ← TRUE
```

The general form is:

```text
RecordIdentifier.FieldName
```

For example, `Student.YearGroup` means the YearGroup field belonging to the Student record.

Do not use an array index unless the record is actually stored in an array.

### Assigning one record to another

Two variables declared using the same record type can be assigned as complete records. The assignment copies the record's field values.

```text
DECLARE StudentCopy : StudentRecord
StudentCopy ← Student
```

Both variables must have the same record type. Use dot notation when only selected fields need to be changed; use whole-record assignment when the complete record should be copied.

## 2.4 Reading data into a record

Suppose a program must obtain details for one student.

```text
TYPE StudentRecord
    DECLARE StudentID : STRING
    DECLARE FirstName : STRING
    DECLARE YearGroup : INTEGER
    DECLARE HasPaid : BOOLEAN
ENDTYPE

DECLARE Student : StudentRecord

INPUT Student.StudentID
INPUT Student.FirstName
INPUT Student.YearGroup
INPUT Student.HasPaid
```

Each input is stored in the corresponding field.

## 2.5 Outputting data from a record

To display fields, refer to each field using dot notation.

```text
OUTPUT "Student ID: ", Student.StudentID
OUTPUT "Name: ", Student.FirstName
OUTPUT "Year group: ", Student.YearGroup
OUTPUT "Payment received: ", Student.HasPaid
```

You can also assign values to fields after processing.

## 2.6 Arrays of records

A program often needs to store many records of the same structure. An array can store multiple elements of a record type.

Example:

```text
TYPE LoanRecord
    DECLARE StudentID : STRING
    DECLARE BookID : STRING
    DECLARE OnLoan : BOOLEAN
ENDTYPE

DECLARE Loan : ARRAY[1:100] OF LoanRecord
```

Each array element is a complete LoanRecord.

Access a field of a particular record using both the array index and dot notation:

```text
Loan[1].StudentID ← "S1042"
Loan[1].BookID ← "B007"
Loan[1].OnLoan ← TRUE
```

A loop can process every record:

```text
DECLARE Index : INTEGER

FOR Index ← 1 TO 100
    OUTPUT Loan[Index].StudentID
    OUTPUT Loan[Index].BookID
    OUTPUT Loan[Index].OnLoan
NEXT Index
```

### Two-dimensional arrays of records

The two array dimensions can also be used when each position must store a record. This combines the 2D array structure with the fields of a record.

Example: a school stores a record for each student's result in each subject.

```text
TYPE ResultRecord
    DECLARE Mark : INTEGER
    DECLARE Grade : CHAR
    DECLARE IsAbsent : BOOLEAN
ENDTYPE

DECLARE Results : ARRAY[1:6,1:3] OF ResultRecord
```

The first index selects the student, the second selects the subject, and dot notation selects the field.

```text
Results[2,3].Mark ← 78
Results[2,3].Grade ← 'A'
Results[2,3].IsAbsent ← FALSE
```

A nested loop can process every record and its fields:

```text
DECLARE Student : INTEGER
DECLARE Subject : INTEGER

FOR Student ← 1 TO 6
    FOR Subject ← 1 TO 3
        OUTPUT Results[Student, Subject].Mark
        OUTPUT Results[Student, Subject].Grade
    NEXT Subject
NEXT Student
```

This is still a 2D array: it has two indices. Each element happens to be a record containing several fields.

### Reading an array of records carefully

- The array index selects which record.
- The field name selects which item inside that record.
- The dot notation must be applied to the selected record.
- Every element in the array has the same record structure.

For example, `Loan[Index].OnLoan` is not the same as `Loan.OnLoan[Index]`.

### Record and array worked example

A library stores 500 loan records. Each record contains a student ID, book ID and whether the book is currently on loan.

1. Define a LoanRecord type with the three fields.
2. Declare an array with 500 elements of type LoanRecord.
3. Use an index to select the record.
4. Use dot notation to access or update the required field.

This structure is suitable because each loan has several related fields of different types, and the library needs to store many loans.

---

# 3. Arrays

## 3.1 What is an array?

An **array** is a fixed-length data structure that stores multiple elements of the same data type. Each element is accessed using an index (also called a subscript).

Arrays are useful when a program needs to store and process a collection of related values.

Examples:
- 30 student marks;
- 12 monthly sales totals;
- 100 product prices;
- a grid of seats in a cinema;
- a 5 by 5 board of characters.

### Key array properties

- An array has a fixed number of elements when it is declared.
- Every element has the same data type.
- Elements are accessed using consecutive index values.
- The index identifies the position of an element.
- The lower and upper bounds define the valid index range.

## 3.2 Array terminology

| Term | Meaning | Example |
|---|---|---|
| Array | Collection of elements of the same type | `Marks` |
| Element | One individual value stored in an array | `Marks[3]` |
| Index / subscript | The position used to access an element | `3` in `Marks[3]` |
| Lower bound | Smallest valid index | `1` in `Marks[1:10]` |
| Upper bound | Largest valid index | `10` in `Marks[1:10]` |
| Dimension | Number of indices needed to access an element | 1D or 2D |

### Number of elements

For a one-dimensional array:

`Number of elements = upper bound - lower bound + 1`

Examples:

- `ARRAY[1:10]` contains 10 elements.
- `ARRAY[0:9]` contains 10 elements.
- `ARRAY[4:12]` contains 9 elements.

The bounds are inclusive. Both the lower and upper index are valid positions.

### Index is not the stored value

If `Marks[4] = 72`:

- 4 is the index.
- 72 is the value stored at that index.

Do not confuse the position with the data.

## 3.3 Declaring a one-dimensional array

Cambridge pseudocode uses square brackets for array bounds.

General form:

```text
DECLARE Identifier : ARRAY[LowerBound:UpperBound] OF DataType
```

Example:

```text
DECLARE Marks : ARRAY[1:30] OF INTEGER
```

This declares an array named Marks containing 30 INTEGER elements, indexed from 1 to 30.

Another example:

```text
DECLARE Names : ARRAY[0:9] OF STRING
```

This array contains 10 STRING elements, indexed from 0 to 9.

### Accessing an element

Use the array name followed by the index in square brackets.

```text
Marks[1] ← 64
Marks[2] ← 78
OUTPUT Marks[1]
```

An index can also be a variable or an expression, provided it evaluates to a valid integer index.

```text
Marks[Index] ← 85
```

### Initialising an array

Every element that will be used should have an appropriate value assigned before it is relied upon.

Use a loop to initialise each element:

```text
DECLARE Index : INTEGER

FOR Index ← 1 TO 30
    Marks[Index] ← 0
NEXT Index
```

Do not try to assign a whole range of array elements using a statement such as `Marks[1 TO 30] ← 0`. The pseudocode guide requires individual elements to be assigned, normally using a loop.

### Assigning one complete array to another

The pseudocode guide also allows one whole array to be assigned to another, provided both arrays have the same number of elements and the same element data type.

```text
DECLARE Marks : ARRAY[1:5] OF INTEGER
DECLARE SavedMarks : ARRAY[1:5] OF INTEGER

SavedMarks ← Marks
```

This copies the complete array. It is different from assigning a range of elements using slice notation, which is not part of the guide's pseudocode. If the arrays do not have matching sizes and element types, do not use whole-array assignment; process individual elements with a loop when that is appropriate.

## 3.4 Traversing a one-dimensional array

**Traversing** an array means visiting its elements in sequence.

Example: output every value in a 5-element array.

```text
DECLARE Index : INTEGER

FOR Index ← 1 TO 5
    OUTPUT Marks[Index]
NEXT Index
```

The loop visits indices 1, 2, 3, 4 and 5. Cambridge FOR loops include both the starting and ending values, so this loop executes five times.

### Common traversal tasks

- output every element;
- calculate a total;
- count elements meeting a condition;
- find the maximum or minimum;
- search for a value;
- update elements;
- copy values into another array.

### Calculate a total

```text
DECLARE Total : INTEGER
DECLARE Index : INTEGER

Total ← 0

FOR Index ← 1 TO 5
    Total ← Total + Marks[Index]
NEXT Index

OUTPUT Total
```

The total must be initialised before the loop. Each element is added exactly once.

### Count elements meeting a condition

```text
DECLARE PassCount : INTEGER
DECLARE Index : INTEGER

PassCount ← 0

FOR Index ← 1 TO 5
    IF Marks[Index] >= 50 THEN
        PassCount ← PassCount + 1
    ENDIF
NEXT Index

OUTPUT PassCount
```

The counter increases only when the current element meets the condition.

## 3.5 Two-dimensional arrays

A **two-dimensional array** stores data arranged in rows and columns. Each element is accessed using two indices.

Examples:
- a classroom seating plan;
- a timetable with days and lesson periods;
- monthly sales for several branches;
- a game board;
- a table of student marks across different subjects.

### Declaring a two-dimensional array

General form:

```text
DECLARE Identifier : ARRAY[LowerRow:UpperRow, LowerColumn:UpperColumn] OF DataType
```

Example:

```text
DECLARE Seats : ARRAY[1:5,1:8] OF BOOLEAN
```

This array contains:
- 5 rows;
- 8 columns;
- 40 BOOLEAN elements in total.

The first index represents the row and the second index represents the column.

### Accessing a 2D element

```text
Seats[2,4] ← TRUE
OUTPUT Seats[2,4]
```

This accesses row 2, column 4.

### Traversing a 2D array

Use nested loops: one loop for the rows and another for the columns.

```text
DECLARE Row : INTEGER
DECLARE Column : INTEGER

FOR Row ← 1 TO 5
    FOR Column ← 1 TO 8
        OUTPUT Seats[Row, Column]
    NEXT Column
NEXT Row
```

The inner loop processes all columns in one row. The outer loop then moves to the next row.

### Processing each row

A program may calculate a total for each row.

```text
DECLARE Sales : ARRAY[1:5,1:8] OF REAL
DECLARE Row : INTEGER
DECLARE Column : INTEGER
DECLARE RowTotal : REAL

FOR Row ← 1 TO 5
    RowTotal ← 0.0
    FOR Column ← 1 TO 8
        RowTotal ← RowTotal + Sales[Row, Column]
    NEXT Column
    OUTPUT RowTotal
NEXT Row
```

Notice that RowTotal is reset to zero at the start of each row. If it were initialised only before the outer loop, it would accumulate values from previous rows as well.

### Processing each column

To calculate totals for each column, reverse the loop roles:

```text
DECLARE Sales : ARRAY[1:5,1:8] OF REAL
DECLARE Row : INTEGER
DECLARE Column : INTEGER
DECLARE ColumnTotal : REAL

FOR Column ← 1 TO 8
    ColumnTotal ← 0.0
    FOR Row ← 1 TO 5
        ColumnTotal ← ColumnTotal + Sales[Row, Column]
    NEXT Row
    OUTPUT ColumnTotal
NEXT Column
```

### Choosing between 1D and 2D arrays

| Task | Suitable structure | Reason |
|---|---|---|
| Store 30 students' ages | 1D array | One value per student |
| Store marks for 30 students in 4 subjects | 2D array | Two dimensions: student and subject |
| Store the seats in 5 rows of 8 seats | 2D array | Row and column positions |
| Store 12 monthly totals | 1D array | One value for each month |

Choose the dimensions that match how the data is organised and accessed.

## 3.6 Common array errors

- Using an index below the lower bound.
- Using an index above the upper bound.
- Confusing an index with the value stored at that position.
- Declaring the wrong number of elements.
- Using the wrong data type for the elements.
- Forgetting to initialise a counter or total.
- Forgetting to initialise an array element before using it.
- Using only one loop when every element of a 2D array must be processed.
- Reversing the row and column indices.
- Resetting a total in the wrong place.
- Using a loop bound that skips the first or last element.
- Accessing an element such as `Array[Index + 1]` when Index is already at the upper bound.

Always compare the loop limits with the array's declared bounds.

---

# 4. Sorting — bubble sort

## 4.1 What is sorting?

**Sorting** means arranging data into a particular order.

Common orders include:
- ascending: smallest to largest;
- descending: largest to smallest.

The current Section 10 syllabus specifically requires sorting using a **bubble sort**.

## 4.2 What is bubble sort?

Bubble sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.

For ascending order:
- compare the current element with the next element;
- if the current element is greater, swap them;
- continue through the unsorted part of the array;
- repeat passes until the values are in ascending order.

After one complete pass, the largest unsorted value has moved to the end of the unsorted section. This is why it is described as “bubbling” through the array.

## 4.3 Bubble sort example — ascending order

Start with:

[
[7, 3, 5, 2]
]

**Pass 1**

1. Compare 7 and 3. They are in the wrong order, so swap: `[3, 7, 5, 2]`
2. Compare 7 and 5. Swap: `[3, 5, 7, 2]`
3. Compare 7 and 2. Swap: `[3, 5, 2, 7]`

The largest value, 7, is now at the end.

**Pass 2**

1. Compare 3 and 5. They are already in order: `[3, 5, 2, 7]`
2. Compare 5 and 2. Swap: `[3, 2, 5, 7]`

The two largest values are now in their final positions.

**Pass 3**

1. Compare 3 and 2. Swap: `[2, 3, 5, 7]`

The array is sorted.

## 4.4 Bubble sort pseudocode

Assume an array Data contains N INTEGER elements, indexed from 1 to N.

```text
DECLARE Data : ARRAY[1:5] OF INTEGER
DECLARE Pass : INTEGER
DECLARE Index : INTEGER
DECLARE Temp : INTEGER
CONSTANT N = 5

FOR Pass ← 1 TO N - 1
    FOR Index ← 1 TO N - Pass
        IF Data[Index] > Data[Index + 1] THEN
            Temp ← Data[Index]
            Data[Index] ← Data[Index + 1]
            Data[Index + 1] ← Temp
        ENDIF
    NEXT Index
NEXT Pass
```

### Understand each part

- The outer loop controls the number of passes.
- The inner loop compares adjacent elements.
- `Data[Index]` and `Data[Index + 1]` are the adjacent elements.
- The IF condition checks whether they are in the wrong order.
- Temp temporarily stores one value so that the two values can be swapped without losing either one.
- The inner loop stops at `N - Pass` because the largest values from earlier passes are already in their final positions.
- The algorithm performs up to N−1 passes.

### Why is Temp needed?

Suppose:

- `Data[Index] = 7`
- `Data[Index + 1] = 3`

If you immediately assign the second value to the first, the original 7 is lost. Store it temporarily first:

1. Temp receives 7.
2. The first element receives 3.
3. The second element receives Temp (7).

The pair is now swapped.

## 4.5 Bubble sort — descending order

For descending order, the largest values should move towards the beginning.

Change the comparison operator:

- Ascending: swap when `Data[Index] > Data[Index + 1]`.
- Descending: swap when `Data[Index] < Data[Index + 1]`.

The rest of the algorithm can remain the same.

A common exam question asks you to change an ascending bubble sort into descending order. The key change is the comparison operator, not the entire structure.

## 4.6 Bubble sort trace table

For the array `[4, 1, 3, 2]`, an ascending bubble sort performs:

| Pass | Comparisons and swaps | Array after pass |
|---|---|---|
| Start | — | 4, 1, 3, 2 |
| 1 | 4/1 swap; 4/3 swap; 4/2 swap | 1, 3, 2, 4 |
| 2 | 1/3 no swap; 3/2 swap | 1, 2, 3, 4 |
| 3 | 1/2 no swap | 1, 2, 3, 4 |

When tracing a bubble sort:
1. Write the starting array.
2. Compare the adjacent pair specified by the inner loop.
3. Swap only if the condition is true.
4. Complete the pass before moving to the next pass.
5. Do not compare beyond the current inner-loop bound.
6. Record the array after each pass if the question asks for it.

## 4.7 Bubble sort and efficiency

A basic bubble sort uses nested loops and may perform many comparisons.

For N elements, the maximum number of adjacent comparisons in the basic version is:

`Maximum comparisons = N(N - 1) / 2`

This grows rapidly as N increases.

An optimisation uses a Boolean flag to detect whether any swaps occurred during a pass. If a complete pass makes no swaps, the array is already sorted and the algorithm can stop early.

Example of the optimisation:

```text
DECLARE Data : ARRAY[1:5] OF INTEGER
DECLARE Swapped : BOOLEAN
DECLARE Pass : INTEGER
DECLARE Index : INTEGER
DECLARE Temp : INTEGER
CONSTANT N = 5

Swapped ← TRUE
Pass ← 1

WHILE Pass < N AND Swapped = TRUE
    Swapped ← FALSE
    FOR Index ← 1 TO N - Pass
        IF Data[Index] > Data[Index + 1] THEN
            Temp ← Data[Index]
            Data[Index] ← Data[Index + 1]
            Data[Index + 1] ← Temp
            Swapped ← TRUE
        ENDIF
    NEXT Index
    Pass ← Pass + 1
ENDWHILE
```

The flag is set to FALSE at the start of each pass. If any swap occurs, it becomes TRUE. If it remains FALSE after the pass, no pair was out of order, so the array is sorted.

For an exam explanation about efficiency, be specific:
- the inner loop performs adjacent comparisons;
- the outer loop repeats passes;
- reducing the number of passes or comparisons reduces work;
- an early-stop flag can finish sooner when no swaps are needed.

Do not write only “the second algorithm is faster” without explaining why.

---

## 4.8 Sorting paired data and using an early-exit loop

Sometimes one array stores a **key value** while another stores information that belongs to that value. For example, SensorReading[Index] may store a reading while SensorID[Index] stores the sensor that produced it.

If the readings are sorted, the identifiers must move with them. Otherwise the final list would associate readings with the wrong sensors.

Example: sort five readings into ascending order, stopping early if a complete pass makes no swaps.

~~~text
DECLARE SensorReading : ARRAY[1:5] OF INTEGER
DECLARE SensorID : ARRAY[1:5] OF STRING
DECLARE Swapped : BOOLEAN
DECLARE Pass : INTEGER
DECLARE Index : INTEGER
DECLARE TempReading : INTEGER
DECLARE TempID : STRING
CONSTANT N = 5

Swapped ← TRUE
Pass ← 1

WHILE Pass < N AND Swapped = TRUE
    Swapped ← FALSE
    FOR Index ← 1 TO N - Pass
        IF SensorReading[Index] > SensorReading[Index + 1] THEN
            TempReading ← SensorReading[Index]
            SensorReading[Index] ← SensorReading[Index + 1]
            SensorReading[Index + 1] ← TempReading

            TempID ← SensorID[Index]
            SensorID[Index] ← SensorID[Index + 1]
            SensorID[Index + 1] ← TempID

            Swapped ← TRUE
        ENDIF
    NEXT Index
    Pass ← Pass + 1
ENDWHILE
~~~

Why each part matters:

1. The outer WHILE loop allows the algorithm to stop when no swaps occur.
2. The inner FOR loop compares adjacent elements.
3. The inner upper bound decreases because the largest values are already in their final positions after each pass.
4. Swapped is reset before each pass and becomes TRUE only when a swap occurs.
5. Both SensorReading and SensorID are swapped together, preserving their relationship.
6. With five elements, the first inner pass ends at index 4, not 5, because Index + 1 must remain valid.

If the task asks for descending order, reverse the comparison. If the task asks for a different number of elements, use the bounds supplied by the question rather than assuming five.

**Examiner-report connection:** the May/June 2025 Paper 22 report described lost marks where candidates used one loop instead of two, chose the wrong outer-loop structure, failed to decrease the inner bound, omitted the stop condition, or swapped the key without swapping its associated identifier. Trace the full data movement, not just the key array.

---

# 5. Searching — linear search

## 5.1 What is searching?

**Searching** means looking through stored data to find a particular value or item.

The current Section 10 syllabus specifically requires a **linear search**.

## 5.2 What is linear search?

A **linear search** checks each element in sequence until:
- the target value is found; or
- all relevant elements have been checked.

It starts at one end of the array and moves through the elements one by one.

A linear search:
- works with unsorted data;
- compares the target with each element;
- may stop as soon as a match is found;
- must handle the case where the target is not present.

## 5.3 Linear search example

Array:

[
[12, 8, 19, 5, 14]
]

Target: 5

1. Compare 12 with 5 — no match.
2. Compare 8 with 5 — no match.
3. Compare 19 with 5 — no match.
4. Compare 5 with 5 — match found.
5. Stop searching.

The target is at index 4.

## 5.4 Linear search pseudocode

```text
DECLARE Data : ARRAY[1:5] OF INTEGER
DECLARE Target : INTEGER
DECLARE Index : INTEGER
DECLARE Found : BOOLEAN

INPUT Target
Found ← FALSE
Index ← 1

WHILE Index <= 5 AND Found = FALSE
    IF Data[Index] = Target THEN
        Found ← TRUE
    ELSE
        Index ← Index + 1
    ENDIF
ENDWHILE

IF Found = TRUE THEN
    OUTPUT "Found at index ", Index
ELSE
    OUTPUT "Not found"
ENDIF
```

### Understand the algorithm

- Found is initialised to FALSE.
- Index starts at the first array element.
- The loop continues while the index is valid and the target has not been found.
- The current element is compared with the target.
- If equal, Found becomes TRUE and the index remains at the matching element.
- Otherwise, the index is increased to check the next element.
- If the index moves beyond the upper bound, the loop ends and the target was not found.
- The final IF outputs the correct result.

### Important: avoid an out-of-bounds access

If the target is not present, Index becomes 6 after checking the fifth element. The algorithm must not then attempt to read `Data[6]`, because the valid indices are 1 to 5.

The loop condition prevents this.

## 5.5 Linear search with duplicate values

If the array contains the target more than once, a linear search that stops as soon as Found becomes TRUE returns the first matching position.

Example:

[
[4, 9, 2, 9, 6]
]

Searching for 9 finds index 2 first. The search stops; it does not continue to index 4.

If the task asks for every occurrence or the number of occurrences, the algorithm must continue searching after a match and update an appropriate counter.

## 5.6 Linear search trace table

Search for 14 in:

[
[12, 8, 19, 5, 14]
]

| Index | Current value | Equal to 14? | Found |
|---:|---:|---|---|
| 1 | 12 | No | FALSE |
| 2 | 8 | No | FALSE |
| 3 | 19 | No | FALSE |
| 4 | 5 | No | FALSE |
| 5 | 14 | Yes | TRUE |

The search ends at index 5.

### Best and worst cases

- Best case: the target is the first element, so only one comparison is needed.
- Worst case: the target is the last element or is not present, so all N elements are checked.

A linear search does not require the array to be sorted.

## 5.7 Bubble sort versus linear search

| Bubble sort | Linear search |
|---|---|
| Arranges values into an order | Looks for a target value |
| Compares adjacent elements | Compares each element with the target |
| May swap values | Does not need to change array values |
| Uses repeated passes | Moves through the array until found or exhausted |
| Current AS syllabus requirement | Current AS syllabus requirement |

Do not confuse sorting with searching. Sorting changes the order of the data; searching checks whether a value is present.

---

# 6. Files

## 6.1 Why are files needed?

A variable or array stored in main memory is normally lost when the program ends or the computer is switched off. A file stores data in secondary storage so that it can be kept and used later.

Files are needed to:

- retain data after a program finishes;
- store large amounts of information;
- allow data to be retrieved in a later session;
- share data between programs or users;
- keep records such as bookings, transactions, student information or stock levels.

A file provides persistent storage. A variable is normally temporary storage during program execution.

## 6.2 Text files

A **text file** consists of one or more lines of text.

In Cambridge pseudocode, each line is read or written consecutively as a STRING.

A line may contain:
- one data item; or
- several data items joined using separators (delimiters).

The program may need to process a line after reading it, for example by comparing it with a search value or extracting individual fields.

## 6.3 File handling sequence

A text file must be opened in a suitable mode before reading or writing. After the required operations, the file must be closed.

A typical file operation follows this sequence:

1. Open the file in the correct mode.
2. Read from or write to the file.
3. Process each line as required.
4. Check for the end of the file when reading.
5. Close the file when it is no longer needed.

## 6.4 Opening a text file

Cambridge pseudocode:

```text
OPENFILE "Students.txt" FOR READ
```

The general form is:

```text
OPENFILE FileIdentifier FOR FileMode
```

The file identifier may be:
- a literal string containing the file name; or
- a STRING variable that contains the file name.

### File modes

| Mode | Purpose | Important effect |
|---|---|---|
| READ | Read data from an existing file | Does not write to the file |
| WRITE | Write data to a file | Creates a new file; existing data is lost |
| APPEND | Add data to the end of a file | Existing data is retained |

A file should be opened in only one mode at a time. Do not try to read from a file that is open in WRITE or APPEND mode.

**Exam warning:** WRITE and APPEND are not interchangeable. If the task says to preserve existing contents and add new lines, APPEND is appropriate. WRITE replaces the previous contents. Always pass the file identifier to EOF, close every opened file, and quote a literal filename (for example, “Students.txt”). Do not put quotation marks around a STRING variable that already contains the filename.

## 6.5 Reading a line — READFILE

Use `READFILE` to read the next line from a file.

```text
READFILE "Students.txt", LineOfText
```

The variable that receives the line must be of type STRING.

Each execution reads the next line in sequence and stores it in the variable.

## 6.6 Checking for the end of a file — EOF

Use the EOF function to check whether there are any more lines to read.

```text
EOF("Students.txt")
```

- EOF returns TRUE when there are no more lines to read.
- EOF returns TRUE if an empty file has been opened in READ mode.
- EOF returns FALSE when another line is available.

A common safe pattern is to test EOF before attempting to read the next line.

## 6.7 Reading every line of a file

Example: output every line in Students.txt.

```text
DECLARE LineOfText : STRING

OPENFILE "Students.txt" FOR READ

WHILE NOT EOF("Students.txt")
    READFILE "Students.txt", LineOfText
    OUTPUT LineOfText
ENDWHILE

CLOSEFILE "Students.txt"
```

### Understand the order

1. Open the file in READ mode.
2. Test whether another line is available.
3. Read the next line into a STRING variable.
4. Process the line.
5. Return to the EOF test.
6. When no lines remain, leave the loop.
7. Close the file.

The EOF test occurs before READFILE, so an empty file does not cause an attempt to read a non-existent line.

## 6.8 Writing a line — WRITEFILE

Use `WRITEFILE` to write data into a file opened in WRITE or APPEND mode.

```text
OPENFILE "Report.txt" FOR WRITE
WRITEFILE "Report.txt", "Daily report complete"
CLOSEFILE "Report.txt"
```

The general form is:

```text
WRITEFILE FileIdentifier, Data
```

The file is a text file, so the value must be written in the required text form. Use a STRING or an expression that produces the required text; if a numeric value must be formatted as text, follow the conversion method supplied in the question or examination Insert.

## 6.9 Appending to an existing file

Suppose a program must add a new student ID to the end of a file without deleting the previous IDs.

```text
OPENFILE "Students.txt" FOR APPEND
WRITEFILE "Students.txt", "S1042"
CLOSEFILE "Students.txt"
```

APPEND preserves the existing lines and adds the new data after them.

### Choosing a mode when the file may be empty or not yet exist

Read the scenario carefully before choosing the first write operation:

- If an existing file contains data that must be preserved, use APPEND.
- If the task is to create a new file or deliberately replace all previous contents, WRITE is appropriate.
- If the file may or may not already exist, do not assume that APPEND alone handles every case. Follow the existence check or file-creation method stated in the question or supplied Insert. Do not invent a file-existence function that has not been provided.
- After reading an existing file to decide what to do, close it before reopening it in another mode.

The key is to preserve existing records when required and avoid accidentally erasing them with WRITE.

## 6.10 Copying or processing a text file

Example: read each line from an input file and write it to an output file.

```text
DECLARE LineOfText : STRING

OPENFILE "Input.txt" FOR READ
OPENFILE "Output.txt" FOR WRITE

WHILE NOT EOF("Input.txt")
    READFILE "Input.txt", LineOfText
    WRITEFILE "Output.txt", LineOfText
ENDWHILE

CLOSEFILE "Input.txt"
CLOSEFILE "Output.txt"
```

The input file is opened in READ mode; the output file is opened in WRITE mode. Both are closed after processing.

## 6.11 Searching a text file

A program may need to find a particular ID in a file.

```text
DECLARE LineOfText : STRING
DECLARE TargetID : STRING
DECLARE Found : BOOLEAN

Found ← FALSE
INPUT TargetID

OPENFILE "Students.txt" FOR READ

WHILE NOT EOF("Students.txt") AND Found = FALSE
    READFILE "Students.txt", LineOfText
    IF LineOfText = TargetID THEN
        Found ← TRUE
    ENDIF
ENDWHILE

CLOSEFILE "Students.txt"

IF Found = TRUE THEN
    OUTPUT "ID found"
ELSE
    OUTPUT "ID not found"
ENDIF
```

This example assumes each line contains only the ID. If each line contains several fields, the algorithm must extract the relevant field before comparing it with TargetID.

### File-search marking points

When writing a file-search algorithm, check that it includes:

- the correct file name;
- READ mode;
- a STRING variable for the line;
- an EOF-controlled loop;
- READFILE inside the loop;
- a comparison with the target;
- correct found/not-found handling;
- early termination if the task requires stopping at the first match;
- CLOSEFILE after reading is complete.

## 6.12 Delimiters and file design

A **delimiter** is a character or sequence of characters used to separate data items in a line.

Example line:

```text
S1042|Amina Khan|12|TRUE
```

The pipe character separates the four fields.

A delimiter should be chosen carefully. If the delimiter can appear inside a data item, it may become difficult to identify where one field ends and the next begins.

### Delimiter collision

Suppose the backslash character `\` separates fields, but an encrypted field can also contain a backslash.

A line such as:

```text
S1042\Amina\X7\Q2
```

may be ambiguous if the program cannot tell whether a backslash is a separator or part of the field.

Possible design solutions include:
- choose a separator that is not permitted in the data;
- use an escape convention so that data occurrences are distinguished from separators;
- store a field length before the field, so the program knows how many characters to extract.

### Length-prefix idea

If a field can contain any separator character, store its length as well as its contents.

For example, conceptually:

- field length = 4;
- field data = `A\B!`.

After reading the length, the program knows exactly how many characters belong to the field. It does not rely on finding a separator inside the field.

The exact string-manipulation functions needed in an examination will be provided in the Insert. Focus on the logic of separating fields and handling possible delimiter collisions.

## 6.13 Common file-handling errors

- Opening a file in WRITE mode when existing data must be preserved.
- Using APPEND when the task requires replacing the file.
- Reading before opening the file.
- Writing before opening the file in WRITE or APPEND mode.
- Using a non-STRING variable for READFILE.
- Reading after EOF is already TRUE.
- Forgetting to close the file.
- Opening a file in the wrong mode.
- Reading only one line when all lines must be processed.
- Skipping the first line or processing the same line twice.
- Failing to handle an empty file.
- Searching the whole line when the required field must first be extracted.
- Choosing a delimiter that can occur in the stored data without a way to distinguish it.

---

# 7. Abstract Data Types (ADTs)

## 7.1 What is an ADT?

An **Abstract Data Type (ADT)** is a collection of data together with a defined set of operations that can be performed on that data.

An ADT describes:
- what data is stored;
- what operations are available;
- how those operations behave.

The ADT describes the behaviour and operations, not necessarily the exact way the data is stored internally.

The current syllabus requires understanding three examples:
- stack;
- queue;
- linked list.

## 7.2 Why use an ADT?

An ADT provides an organised way to store and manipulate data.

The choice of ADT depends on the way data needs to be accessed or updated.

Examples:
- A stack is suitable when the most recently added item should be processed first.
- A queue is suitable when items should be processed in arrival order.
- A linked list is useful when items need to be inserted or removed by changing links between nodes.

---

# 8. Stack

## 8.1 What is a stack?

A **stack** is an ADT in which the last item added is the first item removed.

This is called **Last In, First Out (LIFO)**.

Think of a stack of trays:
- a new tray is placed on the top;
- the tray removed first is the one most recently placed on top.

### Main stack operations

| Operation | Meaning |
|---|---|
| Push | Add an item to the top of the stack |
| Pop | Remove the top item |
| Peek / Top | View the top item without removing it |
| IsEmpty | Check whether the stack contains no items |
| IsFull | Check whether an array-based stack has reached capacity |

The syllabus specifically requires understanding how data can be added, edited and deleted. Push adds data; pop deletes the top item; editing changes a stored value without changing the stack order.

## 8.2 Stack example

Items are pushed in this order:

1. A
2. B
3. C

The top item is C.

If one item is popped, C is removed first. B is now at the top.


```text
Top → C
      B
      A
```

The stack is LIFO because the last item added (C) is the first item removed.

## 8.3 When is a stack suitable?

A stack is suitable when the most recent item must be handled first.

Examples:
- undo operations in an editor;
- browser back history;
- reversing a sequence;
- keeping track of recent actions.

For browser history, the most recently visited page is the first page returned to when the Back operation is used.

## 8.4 Implementing a stack using an array

An array can store the stack elements.

A variable such as Top stores the index of the current top element.

For an array with capacity 5:
- Top = 0 can represent an empty stack;
- the first pushed item is stored at index 1;
- each new item is stored above the previous one;
- the top index changes when items are added or removed.

Example state changes:

| Operation | Stack[1] | Stack[2] | Stack[3] | Top |
|---|---|---|---|---:|
| Initially empty | — | — | — | 0 |
| Push A | A | — | — | 1 |
| Push B | A | B | — | 2 |
| Push C | A | B | C | 3 |
| Pop C | A | B | — | 2 |

The pop removes the item at the current Top, then Top decreases. The remaining stack order is A below B.

Conceptually:

**Push**
1. Check that the stack is not full.
2. Move Top to the next available index.
3. Store the new item at Stack[Top].

**Pop**
1. Check that the stack is not empty.
2. Read or remove Stack[Top].
3. Move Top down by one.

**Peek**
- Read Stack[Top] without changing Top.

### Adding, editing and deleting stack data

- **Add:** push a new item onto the top of the stack.
- **Delete:** pop the top item from the stack.
- **Edit:** change the value stored in the required item without changing the stack's order. The top item is directly accessible through the normal stack interface. If a lower item must be edited, items above it may need to be temporarily removed and then restored in the same order.

The defining LIFO order must be preserved. Do not describe a stack as if every item can be removed from any position without affecting the items above it.

### Overflow and underflow

- **Overflow:** trying to push an item when the array-based stack is full.
- **Underflow:** trying to pop an item when the stack is empty.

These conditions must be recognised when describing an array implementation.

**Syllabus boundary:** you must understand the operations and array implementation, but you are not required to write pseudocode implementing the stack structure.

---

# 9. Queue

## 9.1 What is a queue?

A **queue** is an ADT in which the first item added is the first item removed.

This is called **First In, First Out (FIFO)**.

Think of a line of people waiting:
- a new person joins at the back;
- the person at the front is served first.

### Main queue operations

| Operation | Meaning |
|---|---|
| Enqueue | Add an item at the rear of the queue |
| Dequeue | Remove an item from the front of the queue |
| Front / Peek | View the item at the front without removing it |
| IsEmpty | Check whether the queue has no items |
| IsFull | Check whether an array-based queue has reached capacity |

## 9.2 Queue example

Items arrive in this order:

1. A
2. B
3. C

The front item is A and the rear item is C.

If one item is dequeued, A is removed first. B is now at the front.

The queue is FIFO because the first item added is the first item removed.


A queue can be represented visually as:

```text
Front                         Rear
  |                             |
  v                             v
[A]          [B]               [C]
```

After a dequeue, A is removed and Front moves to B. A new item D is added at Rear, giving the order B, C, D.

## 9.3 When is a queue suitable?

A queue is suitable when items should be processed in the order they arrive.

Examples:
- print jobs waiting for a printer;
- customers waiting for service;
- tasks waiting to be processed;
- packets waiting to be transmitted.

If the order of arrival must be preserved, a queue is usually appropriate.

### Adding, editing and deleting queue data

- **Add:** enqueue a new item at the rear.
- **Delete:** dequeue the item at the front.
- **Edit:** update the data stored at the required queue position while keeping Front, Rear and the relative order of the items unchanged. In an array-based representation, the relevant occupied position can be updated without moving the item to a different place.

The defining FIFO order must be preserved: editing an item does not make it jump to the front or rear. In a conceptual queue interface, only the front and rear operations are normally exposed; the array-based representation makes the stored position visible for a direct data update when the task requires an edit.

## 9.4 Implementing a queue using an array

An array can store queue items. Two indices are commonly used:

- Front: identifies the next item to be removed.
- Rear: identifies the position of the most recently added item.

**Enqueue**
1. Check that the queue has space.
2. Move Rear to the next available position.
3. Store the new item at that position.

**Dequeue**
1. Check that the queue is not empty.
2. Remove or read the item at Front.
3. Move Front to the next item.

### Linear queue limitation

In a simple linear array queue, removing items moves Front forwards. Positions at the beginning may become unused, but Rear may eventually reach the end of the array.

The queue can appear full even when there are unused positions at the beginning.

### Circular queue

A circular queue treats the array as if its final position connects back to its first position.

When Front or Rear reaches the last array position, it can wrap around to the first position if space is available.

This allows positions freed by dequeuing to be reused.

Example using a five-element array:

| Operation | Array contents by index 1–5 | Front | Rear |
|---|---|---:|---:|
| Initially empty | —, —, —, —, — | 1 | 0 |
| Enqueue A, B, C | A, B, C, —, — | 1 | 3 |
| Dequeue A | —, B, C, —, — | 2 | 3 |
| Enqueue D, E | —, B, C, D, E | 2 | 5 |
| Dequeue B | —, —, C, D, E | 3 | 5 |
| Enqueue F (wrap around) | F, —, C, D, E | 3 | 1 |

After the final operation, the logical queue order is C, D, E, F. Rear wraps from index 5 to index 1, reusing the position freed by the earlier dequeue. A simple linear queue would not reuse that position without shifting data; it could appear full when Rear reaches the final index.

The important concepts are:
- Front identifies the next item to remove.
- In this chapter's convention, Rear stores the index of the most recently added item. The next enqueue advances Rear to the next available position before storing the new item.
- Do not mix this with an alternative convention in which Rear points to the next free position; either convention can be used in a design, but the meaning of the variable must stay consistent.
- The indices move as items are added and removed.
- In a circular implementation, an index can wrap around to the beginning.
- The queue must still distinguish between full and empty states.

### How a circular queue distinguishes full from empty

When Front and Rear wrap around, the index values can meet again. Depending on the chosen convention, that situation could represent an empty queue or a full queue. The implementation therefore needs a consistent way to distinguish the two states. Common approaches include:
- maintaining a separate item count;
- maintaining an explicit full/empty flag;
- reserving one array position so that the full state is distinguishable from the empty state.

Do not assume that `Front = Rear` always means full or always means empty. Read the convention given in the question and keep it consistent throughout the trace.

### Queue overflow, underflow and empty-state transitions

- **Overflow:** attempting to enqueue when the queue is full. The item must not overwrite an occupied position.
- **Underflow:** attempting to dequeue when the queue is empty. There is no front item to remove.
- **First enqueue:** when an empty queue receives its first item, the implementation must establish both Front and Rear consistently so that both identify that item under the convention being used.
- **Final dequeue:** when the last item is removed, the queue must be recognised as empty. Reset or update Front, Rear, a count, or a state flag according to the stated implementation convention.
- **Circular wrap-around:** after a dequeue creates a free position, a later enqueue may reuse it when the circular queue is not full. Do not confuse a wrapped index with an automatic full or empty state.

These are boundary-state checks, not implementation pseudocode. If a question gives a particular empty/full convention, follow that convention rather than importing a different one.


**Syllabus boundary:** understand the array implementation and how Front/Rear change. You are not required to write pseudocode implementing the queue structure.

---

# 10. Linked list

## 10.1 What is a linked list?

A **linked list** is a collection of nodes. Each node stores:
- data;
- a link to the next node.

The link identifies where the next node is located.

A linked list conceptually has a start reference that identifies the first node. In the Paper 2 array implementation, Start stores an INTEGER array index, not an A Level POINTER data type.

The final node has a null/end link because there is no next node. In the worked array example below, 0 is used as the end marker; it is not a real node index.

Unlike an ordinary array traversal, the next item is found by following the link stored in the current node.

## 10.2 Linked list example

A list may contain the values A, B and C:

```text
Start
  |
  v
[A | link] → [B | link] → [C | NULL]
```

- Start identifies the first node.
- Each node contains data and a link.
- The link leads to the next node.
- NULL indicates the end of the list.

## 10.3 When is a linked list suitable?

A linked list is useful when:
- items need to be inserted or deleted;
- the order of items can be changed by updating links;
- the structure needs to grow or shrink as items are added or removed.

For example, a music playlist may need tracks to be inserted or removed between existing tracks.

A linked list is not automatically better than an array. The best choice depends on the operations the program needs.

## 10.4 Adding, editing and deleting linked-list data

### Adding a node

To insert a new node:
1. Find or allocate a free node.
2. Store the new data in it.
3. Set its link to the node that should follow it.
4. Update the previous node's link (or Start if inserting at the beginning).

The order of link updates matters. If the original link is overwritten before it is saved, the rest of the list may become disconnected.

### Editing a node

To edit a value:
1. Start at the first node.
2. Follow links until the required node is found.
3. Change the data field.
4. Keep the links unchanged unless the order is also being changed.

### Deleting a node

To delete a node:
1. Locate the node to remove.
2. Update the previous node's link so it points to the node after the deleted node.
3. If the first node is deleted, update Start.
4. Make the removed node available for reuse if the implementation manages free nodes.

The node is removed from the chain by changing the links.

### Special cases: beginning, end and empty list

The general insertion/deletion rules need a small adjustment at the ends of the list:

| Situation | Link/reference change | Result |
|---|---|---|
| Insert at the beginning | Set the new node's Next link to the old Start, then set Start to the new node's index | The new node becomes the first node |
| Delete the first node | Set Start to the link stored in the current first node | The second node becomes the first |
| Delete the final node | Set the previous node's Next link to 0 | The previous node becomes the final node |
| Insert into an empty list | Set the new node's Next link to 0 and set Start to its index | The new node is the only node |
| Delete the only node | Set Start to 0 | The list becomes empty |

For example, if `Start = 3` and `Next[3] = 5`, deleting the first node changes Start to 5. If the list contains only one node at index 3, deleting it changes Start to 0. In both cases, the removed array position may be reused if the implementation keeps track of free nodes.

These cases are important because there is no previous node when deleting the first node, and no following node when deleting the last node. Always update Start or the final link as appropriate.

## 10.5 Implementing a linked list using arrays

A linked list can be represented using two parallel arrays:

- Data: stores the value in each node.
- Next: stores the index of the next node.

A separate Start variable stores the index of the first node.

For example:

| Array index | Data | Next |
|---:|---|---:|
| 1 | C | 0 |
| 2 | X | 1 |
| 3 | A | 5 |
| 4 | — | — |
| 5 | B | 2 |

If Start = 3, the list is:

```text
Start = 3
  |
  v
Index 3: A → Index 5: B → Index 2: X → Index 1: C → NULL (0)
```

Here:
- Start = 3 means the first node is at array index 3.
- Next[3] = 5 means the node after A is at index 5.
- Next[5] = 2 means the node after B is at index 2.
- Next[2] = 1 means the node after X is at index 1.
- Next[1] = 0 means there is no next node.

The value 0 is being used as a special null-link marker in this example. It is not a real node index. This is an array index convention, not pointer declaration syntax.

### Inserting a node into the example

Suppose a new node Y is stored at the free array index 4 and must be inserted between B and the existing node X.

Before insertion:
- Next[5] = 2, so B links directly to X.

After insertion:
- Data[4] = Y.
- Next[4] = 2, so Y links to X.
- Next[5] = 4, so B now links to Y.

The new chain is:

```text
A → B → Y → X → C → NULL
```

### Deleting a node from the example

To delete the newly inserted node Y:
- change the link from B so that it points directly to X (Next[5] ← 2);
- the node at index 4 is no longer part of the list and can be marked as free.

The chain becomes:

```text
A → B → X → C → NULL
```

### Important linked-list terms

| Term | Meaning |
|---|---|
| Node | One item in the linked list |
| Data field | Stores the node's actual value |
| Link / Next field | Stores the location of the next node |
| Start | Identifies the first node |
| NULL | Indicates that there is no next node |
| Free node | An array position not currently used by the list |

**Syllabus boundary:** understand how the arrays represent nodes and links and how add/edit/delete operations change the structure. You are not required to write pseudocode implementing the linked list.

---

# 11. Choosing an ADT

The correct ADT depends on how the data must be accessed and updated.

| Situation | Suitable ADT | Reason |
|---|---|---|
| Undo the most recent action first | Stack | LIFO |
| Process print jobs in arrival order | Queue | FIFO |
| Maintain a playlist where tracks can be inserted or removed | Linked list | Links can be changed to insert/delete nodes |
| Process customers in a waiting line | Queue | First arrival is served first |
| Return to the most recently visited page | Stack | Most recent page is removed first |

### How to justify an ADT choice

Do not simply write “use a queue because it is suitable”.

Explain the required order or operation:

> A queue is suitable because print jobs should be processed in the order they arrive. The first job added is the first job removed, so the queue provides FIFO behaviour.

Or:

> A stack is suitable because the most recent action must be undone first. A stack removes the most recently added item before earlier items, providing LIFO behaviour.

For a linked list:

> A linked list is suitable because tracks may be inserted or removed between existing tracks by changing the links between nodes.

---

# 12. Exam technique and common mistakes

## 12.1 Data types and records

- Choose the type based on what the value represents, not just how it looks when displayed.
- Distinguish CHAR from STRING.
- Preserve leading zeros in codes by using STRING when the value is an identifier rather than a quantity.
- Use REAL when a fractional part is possible.
- Use BOOLEAN for true/false status.
- Use DATE for calendar dates.
- In a record declaration, include every required field with a suitable type.
- Use dot notation to access a field.
- For an array of records, use the index and the field name: `Loan[Index].StudentID`.

## 12.2 Arrays

- Calculate the number of elements using upper bound − lower bound + 1.
- State the lower and upper bounds clearly.
- Use the correct number of indices.
- Use one pair of square brackets with comma-separated indices, e.g. Data[Row, Column]; do not use double brackets or parentheses.
- Use nested loops for a full 2D traversal.
- Initialise counters and totals before processing.
- Check that the loop limits do not skip the first or final element.
- For arrays of records, use dot notation after the array index.

## 12.3 Bubble sort

- Compare adjacent elements, not random pairs.
- Use the loop structure requested by the question; an early-exit design may require WHILE outside and FOR inside.
- Decrease the inner-loop bound after each pass.
- If values have associated identifiers or records, swap the associated data as well as the key value.
- Swap only when the comparison condition is true.
- Use a temporary variable to avoid losing a value.
- Check the inner loop bound carefully.
- Remember that each pass places another extreme value in its final position.
- For descending order, reverse the comparison operator.
- If asked about efficiency, explain the number of comparisons/passes or how an early-stop flag reduces unnecessary passes.

## 12.4 Linear search

- Check elements one at a time.
- Do not assume the array is sorted.
- Initialise Found to FALSE.
- Stop when the target is found if only one match is required.
- Check the upper bound before accessing the next element.
- Handle the not-found case.
- If the task asks for all matches, do not stop at the first match.

## 12.5 Files

- Open the file in the correct mode.
- Use a STRING variable for a line read from a text file.
- Test EOF before reading the next line.
- Read each line once.
- Close every file after use, including before reopening the same file in a different mode.
- Include the file identifier in every EOF and CLOSEFILE statement.
- Remember that WRITE replaces existing contents; APPEND preserves them.
- If a line contains multiple fields, identify how they are separated.
- Explain delimiter collision if a data field may contain the chosen separator.

## 12.6 ADTs

- Stack = LIFO.
- Queue = FIFO.
- Linked list = nodes connected using links.
- Do not confuse the front and rear of a queue.
- Do not confuse the top of a stack with the bottom.
- A linked list's Start identifies the first node; a null link identifies the end.
- When describing an array implementation, identify what each array stores and what the index/link variable represents.
- Apply the ADT to the scenario: describe the actual movement of items and how Top, Front and Rear change, rather than only defining LIFO or FIFO.
- Do not write full ADT implementation pseudocode as though it is required by the current syllabus.

---

# 13. Original exam-style practice

These questions are original practice for this chapter. They are not copied from Cambridge examination papers. The suggested marks are practice guidance.

## Question 1 — Data type selection [6]

Choose a suitable data type for each item and give a reason.

(a) Number of books currently borrowed. [1]  
(b) A student's average mark, which may contain decimals. [1]  
(c) A single grade letter. [1]  
(d) A student's full name. [1]  
(e) Whether a book has been returned. [1]  
(f) The date a book is due back. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) INTEGER — it is a whole-number count.  
(b) REAL — it may contain a fractional part.  
(c) CHAR — it is one character.  
(d) STRING — it contains multiple characters.  
(e) BOOLEAN — it is TRUE or FALSE.  
(f) DATE — it represents a calendar date.

</details>

## Question 2 — CHAR and STRING [4]

Explain the difference between CHAR and STRING. Give one suitable example of each.

<details>
<summary>Suggested answer and marking guidance</summary>

- CHAR stores one character and is written using single quotes, e.g. `'A'`.
- STRING stores a sequence of zero or more characters and is written using double quotes, e.g. `"Amina"`.

The key distinction is one character versus a sequence of characters.

</details>

## Question 3 — Record declaration [5]

A sports club stores each member's ID, name, membership start date and whether their membership is active.

(a) Define a suitable record type. [4]  
(b) State one reason why a record is suitable. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

```text
TYPE MemberRecord
    DECLARE MemberID : STRING
    DECLARE MemberName : STRING
    DECLARE StartDate : DATE
    DECLARE IsActive : BOOLEAN
ENDTYPE
```

Reason: the record groups related information about one member under one identifier, even though the fields have different data types.

</details>

## Question 4 — Record access [4]

A variable `Member` has been declared as type MemberRecord, with fields MemberID, MemberName, StartDate and IsActive.

Write pseudocode statements to:
- store the ID "M104" in the record;
- store the name "Amina" in the record;
- set IsActive to TRUE;
- output the member's name.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
Member.MemberID ← "M104"
Member.MemberName ← "Amina"
Member.IsActive ← TRUE
OUTPUT Member.MemberName
```

Use dot notation for each field.

</details>

## Question 5 — Array bounds [4]

An array is declared as:

```text
DECLARE Values : ARRAY[3:12] OF INTEGER
```

(a) State the lower bound. [1]  
(b) State the upper bound. [1]  
(c) Calculate the number of elements. [1]  
(d) State whether index 13 is valid. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) 3  
(b) 12  
(c) 12 − 3 + 1 = 10 elements  
(d) No. The upper bound is 12.

</details>

## Question 6 — One-dimensional array [5]

An array Scores stores 20 INTEGER values, indexed from 1 to 20.

Write pseudocode to:
- declare the array;
- declare a loop counter;
- initialise every element to zero.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Scores : ARRAY[1:20] OF INTEGER
DECLARE Index : INTEGER

FOR Index ← 1 TO 20
    Scores[Index] ← 0
NEXT Index
```

Check the array bounds, element type, loop bounds and assignment to each individual element.

</details>

## Question 7 — Two-dimensional array [5]

A school stores marks for 6 students in 3 subjects. Each student has one mark for each subject.

(a) Choose whether a 1D or 2D array is more suitable. [1]  
(b) Declare a suitable array. [2]  
(c) Write nested loops to output every mark. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) A 2D array, because the data is organised by student and subject.

(b)

```text
DECLARE Marks : ARRAY[1:6,1:3] OF INTEGER
```

(c)

```text
DECLARE Student : INTEGER
DECLARE Subject : INTEGER

FOR Student ← 1 TO 6
    FOR Subject ← 1 TO 3
        OUTPUT Marks[Student, Subject]
    NEXT Subject
NEXT Student
```

The outer loop processes students; the inner loop processes each subject for the current student.

</details>

## Question 8 — Array of records [5]

A library stores loan records. Each record contains StudentID (STRING), BookID (STRING) and OnLoan (BOOLEAN).

(a) Define a suitable record type. [3]  
(b) Declare an array to store 500 loan records. [1]  
(c) Write a statement to set the OnLoan field of record 12 to FALSE. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)

```text
TYPE LoanRecord
    DECLARE StudentID : STRING
    DECLARE BookID : STRING
    DECLARE OnLoan : BOOLEAN
ENDTYPE
```

(b)

```text
DECLARE Loans : ARRAY[1:500] OF LoanRecord
```

(c)

```text
Loans[12].OnLoan ← FALSE
```

</details>

## Question 9 — Bubble sort trace [5]

An array contains:

```text
[6, 2, 5, 1]
```

Show the array after the first complete pass of an ascending bubble sort.

<details>
<summary>Suggested answer and marking guidance</summary>

Start: `[6, 2, 5, 1]`

1. Compare 6 and 2; swap → `[2, 6, 5, 1]`
2. Compare 6 and 5; swap → `[2, 5, 6, 1]`
3. Compare 6 and 1; swap → `[2, 5, 1, 6]`

After the first pass: `[2, 5, 1, 6]`.

The largest value, 6, has moved to the final position.

</details>

## Question 10 — Bubble sort pseudocode [7]

Write pseudocode to sort an array of 8 INTEGER values into ascending order using bubble sort. All variables must be declared.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Data : ARRAY[1:8] OF INTEGER
DECLARE Pass : INTEGER
DECLARE Index : INTEGER
DECLARE Temp : INTEGER

FOR Pass ← 1 TO 7
    FOR Index ← 1 TO 8 - Pass
        IF Data[Index] > Data[Index + 1] THEN
            Temp ← Data[Index]
            Data[Index] ← Data[Index + 1]
            Data[Index + 1] ← Temp
        ENDIF
    NEXT Index
NEXT Pass
```

Marking points:
- suitable declarations;
- outer loop for passes;
- inner loop with correct bound;
- adjacent comparison;
- correct comparison for ascending order;
- temporary variable and correct swap;
- correct loop endings.

</details>

## Question 11 — Descending bubble sort [2]

An algorithm sorts an array into ascending order using:

```text
IF Data[Index] > Data[Index + 1] THEN
```

State the change required to sort into descending order.

<details>
<summary>Suggested answer and marking guidance</summary>

Change the comparison to:

```text
IF Data[Index] < Data[Index + 1] THEN
```

The swap occurs when the left element is smaller than the right element.

</details>

## Question 12 — Linear search [6]

An array Data stores 10 INTEGER values. Write pseudocode to search for Target. The algorithm must output the index if the value is found, or "Not found" otherwise. Stop at the first match.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Data : ARRAY[1:10] OF INTEGER
DECLARE Target : INTEGER
DECLARE Index : INTEGER
DECLARE Found : BOOLEAN

INPUT Target
Found ← FALSE
Index ← 1

WHILE Index <= 10 AND Found = FALSE
    IF Data[Index] = Target THEN
        Found ← TRUE
    ELSE
        Index ← Index + 1
    ENDIF
ENDWHILE

IF Found = TRUE THEN
    OUTPUT Index
ELSE
    OUTPUT "Not found"
ENDIF
```

Marking points:
- declare the array and variables;
- input Target;
- initialise Found and Index;
- use the correct loop bound and compare the current element with Target;
- update Found or Index correctly and stop at the first match;
- output the correct found/not-found result.

</details>

## Question 13 — Why are files needed? [3]

Give three reasons why a program may need to store data in a file rather than only in variables.

<details>
<summary>Suggested answer and marking guidance</summary>

Any three:
- data remains available after the program ends;
- data can be retrieved in a later session;
- files can store large amounts of information;
- data can be shared between programs or users;
- records can be maintained over time.

</details>

## Question 14 — File reading [6]

A text file `Members.txt` contains one member ID on each line. Write pseudocode to read every line and output it. All files must be closed.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE LineOfText : STRING

OPENFILE "Members.txt" FOR READ

WHILE NOT EOF("Members.txt")
    READFILE "Members.txt", LineOfText
    OUTPUT LineOfText
ENDWHILE

CLOSEFILE "Members.txt"
```

Marking points:
- STRING variable;
- open correct file in READ mode;
- EOF-controlled loop;
- READFILE inside loop;
- output/process each line;
- close file.

</details>

## Question 15 — File modes [4]

A program must add a new line to an existing text file without deleting the previous contents.

(a) State the correct file mode. [1]  
(b) Write the OPENFILE statement for `Orders.txt`. [1]  
(c) Write a WRITEFILE statement to add the string "Order 104". [1]  
(d) Write the statement to close the file. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) APPEND.

(b)

```text
OPENFILE "Orders.txt" FOR APPEND
```

(c)

```text
WRITEFILE "Orders.txt", "Order 104"
```

(d)

```text
CLOSEFILE "Orders.txt"
```

</details>

## Question 16 — Delimiter design [4]

A text file stores a student ID, name and email address on one line, separated by the character `|`.

Explain why this separator may be unsuitable if an email or other field is allowed to contain `|`, and describe one way to solve the problem.

<details>
<summary>Suggested answer and marking guidance</summary>

- If a data field can contain the separator, the program may mistake a character inside the field for the end of that field.
- The fields may then be extracted incorrectly.
- One solution is to choose a separator that cannot occur in the data.
- Another solution is to use an escape convention or store each field's length before its contents.

</details>

## Question 17 — ADT identification [6]

For each situation, identify a suitable ADT and explain why.

(a) A printer processes jobs in the order they arrive. [2]  
(b) An application removes the most recent action first when Undo is selected. [2]  
(c) A playlist allows tracks to be inserted or removed between existing tracks. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Queue — FIFO; the first print job added is the first job removed and printed.

(b) Stack — LIFO; the most recent action is removed first.

(c) Linked list — nodes can be inserted or removed by updating links between existing nodes.

</details>

## Question 18 — Array implementation of a stack [3]

Describe how an array can be used to implement a stack. Include the purpose of a Top variable.

<details>
<summary>Suggested answer and marking guidance</summary>

- The array stores the stack items.
- Top stores the index of the current top item (or represents an empty stack using a chosen initial value).
- When an item is pushed, Top moves to the next position and the item is stored there; when an item is popped, the top item is removed and Top moves back.

</details>

## Question 19 — Array implementation of a queue [3]

Describe the purpose of Front and Rear in an array-based queue.

<details>
<summary>Suggested answer and marking guidance</summary>

- Front identifies the position of the next item to be removed.
- Rear identifies the position of the most recently added item in the convention used in these notes. An enqueue moves Rear to the next available position before storing the new item.
- Enqueue adds at the rear; dequeue removes from the front.

</details>

## Question 20 — Linked-list arrays [4]

A linked list is implemented using two arrays, Data and Next, and a variable Start.

Explain the purpose of each and the meaning of a null link.

<details>
<summary>Suggested answer and marking guidance</summary>

- Data stores the value held by each node.
- Next stores the array index of the next node in the list.
- Start stores the index of the first node.
- A null link indicates that there is no next node; it marks the end of the list.

</details>

## Question 21 — Integrated data-structure choice [5]

A school needs to:
- store each student's ID, name and year group;
- store many students;
- process students in a waiting line in arrival order;
- allow the administrator to update a student's year group.

Identify suitable structures for each requirement and justify them.

<details>
<summary>Suggested answer and marking guidance</summary>

- Use a record for one student because the ID, name and year group are related fields that may have different data types.
- Use an array of StudentRecord elements to store many students; each array element represents one student's complete record.
- Use a queue for the waiting line because a queue processes items in arrival order (FIFO): the first student to join is the first student processed.
- Update only the selected student's YearGroup field using dot notation, for example: `Students[StudentIndex].YearGroup ← NewYearGroup`.

**Marking guidance (5 marks):** credit the record choice, the array-of-records choice, the queue choice, the FIFO reason linked to arrival order, and the field update using the selected record and dot notation.

</details>

---


## Question 22 — Stack operations [3]

A stack currently contains A at the bottom, then B, then C at the top.

The following operations occur:
1. Push D.
2. Pop one item.
3. Edit the current top item so that it stores X.

State the final contents of the stack from bottom to top. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

- Push D: A, B, C, D.
- Pop removes D: A, B, C.
- Edit the top item C to X: A, B, X.

Final stack from bottom to top: **A, B, X**.

</details>

## Question 23 — Queue operations [3]

A queue contains A, B and C, with A at the front and C at the rear.

The following operations occur:
1. Dequeue one item.
2. Enqueue D.
3. Edit the value B to X without changing the order.

State the final queue from front to rear. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

- Dequeue removes A: B, C.
- Enqueue adds D at the rear: B, C, D.
- Edit B to X without moving its position: X, C, D.

Final queue from front to rear: **X, C, D**.

</details>

## Question 24 — Linked-list insertion [4]

A linked list is stored using Data and Next arrays. Start = 2.

| Index | Data | Next |
|---:|---|---:|
| 1 | C | 0 |
| 2 | A | 4 |
| 3 | — | — |
| 4 | B | 1 |

A new value X is stored at unused index 3 and must be inserted between B and C.

State the new values for:
(a) Data[3] [1]  
(b) Next[3] [1]  
(c) Next[4] [1]  
(d) Draw or state the new linked-list order. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Data[3] = X  
(b) Next[3] = 1, because X must link to C at index 1.  
(c) Next[4] = 3, because B at index 4 must now link to X at index 3.  
(d) Start → A → B → X → C → NULL.

</details>


## Question 25 — Search a text file [6]

A text file `MemberIDs.txt` contains one member ID on each line. Write pseudocode to search for a TargetID. The algorithm must stop when the ID is found or when the end of the file is reached. It must output whether the ID was found and close the file.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE LineOfText : STRING
DECLARE TargetID : STRING
DECLARE Found : BOOLEAN

INPUT TargetID
Found ← FALSE

OPENFILE "MemberIDs.txt" FOR READ

WHILE NOT EOF("MemberIDs.txt") AND Found = FALSE
    READFILE "MemberIDs.txt", LineOfText
    IF LineOfText = TargetID THEN
        Found ← TRUE
    ENDIF
ENDWHILE

CLOSEFILE "MemberIDs.txt"

IF Found = TRUE THEN
    OUTPUT "ID found"
ELSE
    OUTPUT "ID not found"
ENDIF
```

Marking points:
- suitable STRING and BOOLEAN declarations;
- input TargetID and initialise Found;
- open the correct file in READ mode;
- EOF-controlled loop and READFILE inside the loop;
- compare the line with TargetID and stop after a match;
- close the file and output the correct result.

</details>

## Question 26 — Bubble sort efficiency [3]

An improved bubble sort uses a Boolean variable Swapped. It is set to FALSE at the start of each pass and set to TRUE whenever two values are swapped.

Explain how this can reduce the amount of processing. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

- If any swap occurs, Swapped becomes TRUE, showing that at least one pair was out of order.
- If Swapped remains FALSE for a complete pass, no adjacent pair needed swapping, so the array is already sorted.
- The algorithm can stop without performing the remaining passes, reducing unnecessary comparisons.

</details>

## Question 27 — Two-dimensional array of records [4]

A school stores a result record for each of 4 students in each of 3 subjects. Each record contains Mark (INTEGER) and Grade (CHAR).

(a) Define the record type. [2]  
(b) Declare a suitable 2D array. [1]  
(c) Write a statement to store grade 'A' for student 2, subject 3. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)

```text
TYPE ResultRecord
    DECLARE Mark : INTEGER
    DECLARE Grade : CHAR
ENDTYPE
```

(b)

```text
DECLARE Results : ARRAY[1:4,1:3] OF ResultRecord
```

(c)

```text
Results[2,3].Grade ← 'A'
```

The two indices select the student and subject. Dot notation selects the Grade field inside that record.

</details>


## Question 28 — Linked-list deletion [3]

A linked list is stored using Data and Next arrays. Start = 2.

| Index | Data | Next |
|---:|---|---:|
| 1 | C | 0 |
| 2 | A | 4 |
| 3 | — | — |
| 4 | B | 1 |

The node containing B must be deleted.

(a) State the new value of Next[2]. [1]  
(b) State what happens to the node at index 4. [1]  
(c) State the new linked-list order. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Next[2] becomes 1, so A links directly to C.  
(b) Index 4 is no longer part of the list and can be marked as free for reuse.  
(c) Start → A → C → NULL.

</details>


## Question 29 — Process a one-dimensional array [7]

An array Temperatures stores 10 REAL values. Write pseudocode to:
- calculate the total of all temperatures;
- count how many temperatures are greater than 30;
- output the total and the count.

All variables must be declared. [7]

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Temperatures : ARRAY[1:10] OF REAL
DECLARE Index : INTEGER
DECLARE HotCount : INTEGER
DECLARE Total : REAL

Total ← 0.0
HotCount ← 0

FOR Index ← 1 TO 10
    Total ← Total + Temperatures[Index]
    IF Temperatures[Index] > 30 THEN
        HotCount ← HotCount + 1
    ENDIF
NEXT Index

OUTPUT Total
OUTPUT HotCount
```

Marking points:
- correct declarations and data types;
- initialise Total and HotCount;
- loop through all 10 elements;
- add each element to Total;
- test each element using the correct condition;
- increment HotCount only when the condition is true;
- output both results after the loop.

</details>


## Question 30 — Editing linked-list data [2]

A linked list is stored using Data and Next arrays. The node containing B is at index 4. The node must be edited so that it stores X instead.

State:
(a) which array element must be changed; [1]  
(b) whether any Next value needs to change. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Change `Data[4]` to X.  
(b) No. The node remains in the same position in the linked list, so its link and the links to it do not need to change.

</details>

## Question 31 — Bubble sort with associated data [8]

A system stores five sensor readings in an INTEGER array called SensorReading. The corresponding sensor identifiers are stored at the same indexes in a STRING array called SensorID.

Write pseudocode to sort the readings into ascending order using bubble sort. Your algorithm must:
- use a conditional outer loop that stops when a complete pass makes no swaps;
- use a count-controlled inner loop;
- reduce the inner-loop upper bound after each pass;
- keep every sensor identifier paired with its reading.

<details>
<summary>Suggested answer and marking guidance</summary>

The five readings and their corresponding identifiers are already stored in the arrays. Sort them together so that each identifier remains paired with its original reading.

```text
DECLARE SensorReading : ARRAY[1:5] OF INTEGER
DECLARE SensorID : ARRAY[1:5] OF STRING
DECLARE Swapped : BOOLEAN
DECLARE Pass : INTEGER
DECLARE Index : INTEGER
DECLARE TempReading : INTEGER
DECLARE TempID : STRING
CONSTANT N = 5

Swapped ← TRUE
Pass ← 1

WHILE Pass < N AND Swapped = TRUE
    Swapped ← FALSE
    FOR Index ← 1 TO N - Pass
        IF SensorReading[Index] > SensorReading[Index + 1] THEN
            TempReading ← SensorReading[Index]
            SensorReading[Index] ← SensorReading[Index + 1]
            SensorReading[Index + 1] ← TempReading

            TempID ← SensorID[Index]
            SensorID[Index] ← SensorID[Index + 1]
            SensorID[Index + 1] ← TempID

            Swapped ← TRUE
        ENDIF
    NEXT Index
    Pass ← Pass + 1
ENDWHILE
```

**Marking points:**
- suitable declarations for both arrays and the working variables;
- initialise the swap flag and pass counter before the outer loop;
- use a conditional WHILE outer loop;
- reset the swap flag before each pass;
- use a FOR inner loop with the decreasing upper bound N - Pass;
- compare adjacent readings and swap them when the left value is greater;
- swap the corresponding identifiers at the same indexes;
- set the swap flag to TRUE after a swap, then increment Pass so the algorithm stops after a no-swap pass or after the maximum required passes.

The arrays are not re-input in this answer because the question states that the readings and identifiers are already stored. The inner loop stops at N - Pass, ensuring that Index + 1 remains within the array bounds.

</details>

# 14. Quick revision sheet

## Data types

| Type | Stores |
|---|---|
| INTEGER | Whole numbers |
| REAL | Numbers that may contain decimals |
| CHAR | One character |
| STRING | A sequence of characters |
| BOOLEAN | TRUE or FALSE |
| DATE | Calendar date |
| ARRAY | Fixed-length collection of same-type elements |
| FILE | File used for persistent storage and file operations |

## Records and arrays

- Record: related fields, possibly different types, under one identifier.
- Field access: `Record.Field`.
- Array: fixed length, same element type, indexed.
- Lower bound: smallest valid index.
- Upper bound: largest valid index.
- Number of elements: upper − lower + 1.
- 1D array: one index.
- 2D array: row and column indices.
- Array of records: index selects a record; dot notation selects a field.

## Algorithms

- Bubble sort: compare adjacent values and swap if out of order.
- Early-exit bubble sort: WHILE-controlled outer loop, FOR-controlled inner loop, decreasing bound and swap flag.
- When sorting paired arrays, swap the associated identifier/data as well as the key.
- Ascending bubble sort swaps when left > right.
- Descending bubble sort swaps when left < right.
- Linear search: inspect one element at a time until found or all elements checked.
- Linear search does not require sorted data.

## Files

- READ: retrieve existing data.
- WRITE: create/replace file contents.
- APPEND: add after existing contents.
- OPENFILE before operations.
- READFILE reads the next line into a STRING.
- EOF is TRUE when no more lines remain.
- WRITEFILE writes data.
- CLOSEFILE when finished.

## ADTs

| ADT | Defining behaviour | Typical operation |
|---|---|---|
| Stack | LIFO | Push / Pop |
| Queue | FIFO | Enqueue / Dequeue |
| Linked list | Nodes connected by links | Insert / Edit / Delete |

Array implementations:
- Stack: array + Top.
- Queue: array + Front and Rear.
- Linked list: Data array + Next array + Start index.

---

# 15. Syllabus coverage checklist

Mark an objective complete only when you can explain it and answer a new question without looking at the notes.

### 10.1 Data types and records

- [ ] Select and use INTEGER appropriately.
- [ ] Select and use REAL appropriately.
- [ ] Select and use CHAR appropriately.
- [ ] Select and use STRING appropriately.
- [ ] Select and use BOOLEAN appropriately.
- [ ] Select and use DATE appropriately.
- [ ] Recognise ARRAY and FILE as pseudocode data types.
- [ ] Explain why a record groups different data types under one identifier.
- [ ] Define a record using Cambridge pseudocode.
- [ ] Read data into record fields.
- [ ] Output or save data from record fields.
- [ ] Access record fields using dot notation.
- [ ] Use arrays of records where appropriate.

### 10.2 Arrays

- [ ] Use the terms index, lower bound and upper bound correctly.
- [ ] Calculate the number of elements from array bounds.
- [ ] Choose a suitable 1D array for a task.
- [ ] Choose a suitable 2D array for a task.
- [ ] Declare and initialise 1D arrays.
- [ ] Declare and initialise 2D arrays.
- [ ] Access individual array elements.
- [ ] Traverse a 1D array.
- [ ] Traverse a 2D array using nested loops.
- [ ] Process array data using counters, totals and conditions.
- [ ] Trace a bubble sort.
- [ ] Write a bubble sort in pseudocode.
- [ ] Change an ascending bubble sort into descending order.
- [ ] Use an early-exit swap flag with an outer conditional loop.
- [ ] Keep associated data arrays aligned when swapping a key value.
- [ ] Trace a linear search.
- [ ] Write a linear search in pseudocode.
- [ ] Handle found and not-found cases correctly.

### 10.3 Files

- [ ] Explain why files are needed.
- [ ] Explain persistent storage.
- [ ] Explain text files as lines of text.
- [ ] Open a text file in READ mode.
- [ ] Open a text file in WRITE mode.
- [ ] Open a text file in APPEND mode.
- [ ] Read lines using READFILE.
- [ ] Use EOF correctly.
- [ ] Write lines using WRITEFILE.
- [ ] Close files using CLOSEFILE.
- [ ] Process a file containing multiple lines.
- [ ] Explain delimiters and delimiter collisions.

### 10.4 Abstract Data Types

- [ ] Define an ADT as data plus operations.
- [ ] Explain stack features and LIFO.
- [ ] Explain queue features and FIFO.
- [ ] Explain linked-list nodes and links.
- [ ] Choose a suitable ADT for a scenario.
- [ ] Describe adding, editing and deleting data.
- [ ] Describe a stack implemented using an array and Top.
- [ ] Describe a queue implemented using an array and Front/Rear.
- [ ] Describe a linked list implemented using Data and Next arrays and Start.
- [ ] Explain the role of a null link.

**Mastery test:** You should be able to choose an appropriate structure for an unfamiliar scenario, declare it correctly, access and process its data, trace the required algorithm and explain why the chosen structure suits the task.

---

## Scope and research notes

- Section 10.1 requires INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE and the pseudocode types ARRAY and FILE; it also requires record definition and access.
- Section 10.2 explicitly requires bubble sort and linear search. Binary search and insertion sort are A Level scope, not Section 10 AS requirements.
- Section 10.3 requires text-file handling for one or more lines. Random-file handling is not part of this AS section.
- Section 10.4 explicitly states that candidates will not be required to write pseudocode for stack, queue or linked-list structures. Notes therefore teach concepts, operations and array implementations without treating implementation pseudocode as a required outcome.
- Official pseudocode syntax is based on Cambridge's 2027–2029 guide. Use the exam Insert for provided built-in function signatures.
- Detailed past-paper patterns, mark-scheme evidence and examiner-report findings are preserved in `cs/paper2/RESEARCH.md`, Sections 23–26.
