# Section 9 — Algorithm Design and Problem-solving
## Paper 2 Chapter 1 · Cambridge International AS & A Level Computer Science 9618
**Exam target:** May/June 2027 · Syllabus: 2027–2029 (latest published update: Version 2, December 2025)  
**Status:** Internal syllabus coverage and notes-only answerability checks passed; online cross-check against the official syllabus/guide and recent Paper 2 assessment materials completed; external teacher review unavailable; live browser acceptance deferred at owner's request
**Research source:** `cs/paper2/RESEARCH.md`, Sections 1–22 and 26

> These are original teaching notes aligned to the current Cambridge syllabus. They explain the ideas from first principles and use original examples and practice. They do not reproduce Cambridge examination questions or mark schemes.

---

## What this chapter teaches

By the end of this chapter, you should be able to:

1. Explain abstraction, why it is useful, and how to produce an abstract model containing only essential details.
2. Decompose a problem into meaningful sub-problems that can become program modules.
3. Explain what an algorithm is and express a solution as an ordered sequence of defined steps.
4. choose meaningful identifiers and document them in an identifier table.
5. identify inputs, processing and outputs in a problem and design.
6. use sequence, selection and iteration in an algorithm.
7. document an algorithm using structured English, a flowchart or pseudocode.
8. translate between structured English, flowcharts and pseudocode without changing the algorithm's logic.
9. use stepwise refinement to develop a high-level solution into steps detailed enough to program.
10. write and interpret Boolean logic statements that define decisions in an algorithm.

**How this chapter fits with the rest of Paper 2**

- This chapter is about understanding a problem and designing its algorithm.
- Chapter 2 (Section 10) develops data types, records, arrays, files and abstract data types.
- Chapter 3 (Section 11) develops the full Cambridge pseudocode syntax, programming constructs, procedures and functions.
- Chapter 4 (Section 12) develops software-development methods, structure charts, state-transition diagrams, testing and maintenance.

You will meet simple pseudocode in this chapter because Section 9 requires it. Detailed data-structure, file and subroutine syntax is taught in the relevant later chapters.

---

# 1. Computational thinking

Computational thinking is a structured way of analysing a problem and designing a solution that a computer can carry out. It involves identifying what matters, dividing a large task into manageable parts and describing a solution as clear steps.

Section 9.1 explicitly requires two skills:

- **Abstraction**
- **Decomposition**

These skills are related, but they solve different problems.

| Skill | Main question | What it does |
|---|---|---|
| Abstraction | What information matters for this task? | Keeps essential details and ignores irrelevant detail |
| Decomposition | How can the task be divided into manageable parts? | Breaks a large problem into smaller sub-problems |

Do not use the two terms as if they mean the same thing.

## 1.1 Abstraction

**Abstraction** is the process of simplifying a problem or system by removing or ignoring details that are not relevant to the task, while keeping the details that are essential.

An abstract model is a simplified representation of a real system. It contains the information needed for the particular purpose for which the model is being made.

Abstraction does not mean deleting information randomly. A detail is only irrelevant relative to a specific task. The same detail may be important for a different task.

### Example: planning rooms for a school event

A school is developing a program to allocate registered students to rooms for an event. The program needs to know which students are registered, their year groups and the room capacity.

The original registration system may contain:

- student name
- student ID
- date of birth
- home address
- parent or guardian telephone number
- year group
- registration status
- selected event
- dietary requirements
- payment reference

Suppose the task is only to allocate registered students to rooms according to year group and room capacity.

An appropriate abstract model might keep:

- student ID (to identify each student)
- year group (to decide the allocation group)
- registration status (to decide whether the student should be included)

It may ignore:

- home address
- parent telephone number
- dietary requirements
- payment reference

Those details do not affect this particular room-allocation task.

**Important:** if the task later changes to produce a catering list, dietary requirements become relevant. Abstraction depends on the purpose of the model.

### How to produce an abstract model

Use this sequence:

1. Identify the exact task the system must perform.
2. List the information and features present in the real system.
3. Decide which details affect the task's inputs, decisions or outputs.
4. Keep those essential details.
5. Ignore details that do not affect the task.
6. Check that the simplified model still contains enough information to produce the required result.

### Why abstraction is useful

Abstraction can:

- reduce the amount of information that must be considered;
- make a complex problem easier to understand;
- make a model simpler to design and communicate;
- help a programmer focus on the information needed for the task;
- reduce unnecessary processing and data handling;
- make the solution easier to maintain when irrelevant details are kept separate.

Do not claim that abstraction automatically makes a program faster or more secure. Explain the actual effect in the scenario. For example, keeping only the fields needed for room allocation makes the allocation model simpler; it does not automatically improve every aspect of the whole school's information system.

### Abstract model versus real system

| Real system | Abstract model for room allocation |
|---|---|
| May store many personal and administrative details | Stores only fields needed for allocation |
| Contains information for several different purposes | Represents one specific purpose |
| Can be large and complicated | Is simpler and easier to work with |
| Includes irrelevant details for this task | Excludes details that do not affect this task |

### Writing an exam answer about abstraction

A weak answer is:

> Abstraction makes the system simpler.

This is too general. It does not explain what is removed or why.

A stronger answer is:

> The room-allocation model keeps each student's year group and registration status because these determine which room group the student belongs to. It ignores home addresses because they do not affect the allocation.

For a question asking you to **explain** or **justify**, link the retained or ignored detail to the task.

A useful answer pattern is:

- **Keep:** name the relevant detail and explain how the system uses it.
- **Ignore:** name an irrelevant detail and explain why it does not affect the task.

Do not simply write a list of data fields unless the question asks you to identify them.

## 1.2 Decomposition

**Decomposition** is the process of breaking a large problem into smaller, more manageable sub-problems.

Each sub-problem can be considered, designed and tested separately. The sub-problems may then be combined to form the complete solution.

A sub-problem may later be implemented as a program module, such as a procedure or function. The detailed syntax of procedures and functions is covered in Chapter 3.

### Example: school event registration system

A complete event-registration system may need to:

1. collect student registration details;
2. check whether each registration is valid;
3. determine which students are eligible;
4. allocate eligible students to rooms;
5. calculate how many places remain;
6. produce a final attendance list.

This is easier to design as smaller tasks than as one enormous algorithm.

| Sub-problem | Responsibility | Possible result |
|---|---|---|
| Collect registration | Obtain the required student information | Registration data |
| Validate registration | Check required fields and allowed values | Valid/invalid status |
| Check eligibility | Decide whether the student can attend | Eligible/not eligible |
| Allocate room | Assign an eligible student to a suitable room | Room assignment |
| Update capacity | Record that a place has been used | Remaining capacity |
| Produce report | Display or save the final allocation | Room lists and totals |

The sub-problems are related, but each has a clear responsibility.

### Why decomposition is useful

Decomposition can:

- make a large problem easier to understand;
- reduce the complexity of each individual task;
- allow different modules to be designed or developed separately;
- make testing and debugging easier because a smaller part can be checked independently;
- make the solution easier to maintain or modify;
- help identify which information must pass between parts of the solution.

### Decomposition must be specific

A weak answer is:

> Break the program into smaller parts.

This only repeats the definition.

A stronger answer names actual sub-problems in the scenario:

> Separate the system into registration collection, eligibility checking, room allocation and report generation. Each part has a clear task, so it can be designed and tested separately before the complete system is combined.

### Abstraction and decomposition together

A useful design process often uses both skills:

1. **Abstraction:** decide which information is relevant to the event-registration task.
2. **Decomposition:** divide the registration system into collection, validation, eligibility, allocation and reporting.

Abstraction decides what to focus on. Decomposition decides how to organise the work.

### Quick comparison

| If the question asks… | Think about… |
|---|---|
| Which details should be kept or ignored? | Abstraction |
| Why is a detail irrelevant? | Abstraction, linked to the task |
| How can the problem be split up? | Decomposition |
| What smaller tasks or modules are needed? | Decomposition |
| Why is each part easier to test? | Benefit of decomposition |

---

# 2. Algorithms

## 2.1 What is an algorithm?

An **algorithm** is a solution to a problem expressed as a sequence of defined steps.

A good algorithm:

- has a clear purpose;
- contains steps in a logical order;
- specifies the actions and decisions that are needed;
- handles repetition and stopping conditions where required;
- is precise enough that the intended result is clear;
- produces the required output for the valid inputs described by the problem.

An algorithm is not the same thing as a programming language or a particular program. The same algorithm can be represented using structured English, a flowchart or pseudocode, and later implemented in a programming language.

### Example: calculate the average of three marks

The problem is to accept three marks and output their average.

A high-level algorithm is:

1. Obtain the three marks.
2. Add the three marks.
3. Divide the total by three.
4. Display the average.

The steps are ordered and each action is defined.

A vague description such as “work out the average” is not a complete algorithm. It does not state what values are used or what processing is performed.

## 2.2 Identifiers

An **identifier** is a name used to identify a program item, such as a variable or constant.

A suitable identifier should:

- describe the purpose of the item;
- be meaningful in the context of the problem;
- be clear enough for another programmer to understand;
- avoid unnecessary length;
- follow the naming rules of the pseudocode or programming language being used.

Examples:

| Weak identifier | Better identifier | Why the second is better |
|---|---|---|
| `x` | `StudentCount` | Communicates what is being counted |
| `a` | `TotalMarks` | Communicates what the total represents |
| `temp1` | `RoomCapacity` | Gives the variable a meaningful purpose |
| `thing` | `RegistrationStatus` | Identifies the information stored |

Short identifiers are not automatically wrong. A name such as `i` is commonly used as a loop index when its purpose is obvious. The important point is that identifiers should be meaningful and unambiguous.

Do not use names that are so long that they become difficult to read, and do not use a vague name when a clear one is available.

## 2.3 Identifier tables

An **identifier table** documents the identifiers used by an algorithm.

Depending on the question, a table may contain:

- identifier name;
- data type;
- purpose or description;
- example value or initial value.

Always follow the column headings provided in the question. Do not add unnecessary columns if the question gives a specific format.

### Example identifier table

For an algorithm that counts how many students are registered:

| Identifier | Data type | Purpose |
|---|---|---|
| `StudentID` | STRING | Stores the ID of the student currently being processed |
| `RegistrationStatus` | BOOLEAN | Records whether the current student is registered |
| `StudentCount` | INTEGER | Stores the number of registered students found |
| `Index` | INTEGER | Identifies the current student record being processed |

The data types shown are introductory examples. Chapter 2 explains the complete Section 10 data-type requirements.

### How to complete an identifier table accurately

1. Identify every value that must be stored or updated.
2. Give each value a suitable identifier.
3. Choose a data type that matches the information.
4. Write a purpose that explains how the algorithm uses the identifier.
5. Check that the identifier is used consistently in the algorithm.

### Common identifier-table mistakes

- Using a vague name such as `Data` when the purpose is known.
- Giving a type that cannot represent the required values.
- Describing a variable's type instead of its purpose.
- Giving the same identifier two different meanings.
- Omitting an identifier that is used in the algorithm.
- Writing a purpose that merely repeats the identifier name.

If a question asks for a meaningful identifier and a data type, both must be suitable. A good name with an incorrect type is not a complete answer.

## 2.4 Input, Process and Output (IPO)

Most algorithms can be planned using three categories:

- **Input:** information supplied to the algorithm.
- **Process:** calculations, decisions or other operations performed on the input or stored data.
- **Output:** information produced by the algorithm.

This is called the **Input–Process–Output (IPO) model**.

### Example: calculate a student's average

| Input | Process | Output |
|---|---|---|
| First mark | Add the three marks | Average |
| Second mark | Divide the total by 3 | Displayed average |
| Third mark | Store or calculate the result | |

The process is not necessarily a single calculation. It may include several steps, decisions, validation checks and repeated operations.

### Example: event room allocation

| Input | Process | Output |
|---|---|---|
| Student ID | Check registration status | Students allocated to rooms |
| Year group | Group eligible students | Remaining room capacity |
| Room capacity | Check whether a place is available | Allocation report |

### Why use an IPO table?

An IPO table helps you:

- identify information the algorithm needs;
- avoid forgetting an input;
- distinguish input data from calculated results;
- identify what the algorithm must output;
- plan the processing before writing pseudocode.

### Important distinction

A value can be an input to one module and an output from another module. IPO describes the boundary of the particular algorithm or module being considered. Always be clear about which part of the system the question is asking you to analyse.

---

# 3. The three basic algorithm constructs

The syllabus requires algorithms to use three basic constructs:

1. Sequence
2. Selection
3. Iteration (repetition)

Almost every introductory algorithm can be designed by combining these three constructs.

## 3.1 Sequence

**Sequence** means instructions are carried out one after another, in the order in which they appear.

Example:

1. Input the first number.
2. Input the second number.
3. Add the two numbers.
4. Output the total.

The order matters. If the algorithm tries to add the values before obtaining them, it cannot produce the intended result.

Simple pseudocode:

```text
INPUT FirstNumber
INPUT SecondNumber
Total ← FirstNumber + SecondNumber
OUTPUT Total
```

Each statement is performed in order. There is no decision or repetition in this example.

## 3.2 Selection

**Selection** allows an algorithm to choose which action to perform based on a condition.

A condition is an expression that can be evaluated as TRUE or FALSE.

Example: decide whether a student has passed.

```text
DECLARE Mark : INTEGER

INPUT Mark
IF Mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

- If the condition is TRUE, the first branch is performed.
- If the condition is FALSE, the ELSE branch is performed.
- The algorithm continues after the selection structure.

The example uses a simple IF/ELSE structure. Chapter 3 explains the complete syntax, nested selection and CASE.

### Selection without an ELSE branch

Sometimes an action is only required when a condition is true.

```text
IF StockLevel = 0 THEN
    OUTPUT "Out of stock"
ENDIF
```

If the condition is false, the algorithm skips the statements inside the IF and continues.

### Nested selection

A selection structure can be placed inside another selection structure. This is called **nested selection**.

Example:

```text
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

The inner decision is only considered when the outer condition is true.

## 3.3 Iteration (repetition)

**Iteration** means repeating one or more instructions.

Iteration is useful when:

- a task must be performed for several items;
- input is required repeatedly;
- a condition must be checked until it becomes true or false;
- an algorithm must process every item in a collection.

Example: output the numbers 1 to 5.

```text
FOR Number ← 1 TO 5
    OUTPUT Number
NEXT Number
```

The repeated statement is executed for each value of the loop variable.

Another example: keep asking for a password until the user enters the correct one.

```text
REPEAT
    INPUT Password
UNTIL Password = "ORBIT"
```

This loop performs its body before checking the stopping condition, so the input is requested at least once.

The full syntax and detailed comparison of count-controlled, pre-condition and post-condition loops are covered in Chapter 3. For Section 9, focus on recognising why repetition is needed and preserving the correct loop condition and order of steps.

### Choosing the correct construct

| Requirement | Construct |
|---|---|
| Perform steps in a fixed order | Sequence |
| Choose between actions based on a condition | Selection |
| Repeat an action or group of actions | Iteration |

A single algorithm can use all three.

### Combined example

Task: input five test marks, count how many are at least 50, and output the count.

- **Sequence:** initialise the counter before processing.
- **Iteration:** repeat input and checking five times.
- **Selection:** increase the counter only when the mark is at least 50.
- **Sequence:** output the final count after the loop.

```text
PassCount ← 0

FOR Index ← 1 TO 5
    INPUT Mark
    IF Mark >= 50 THEN
        PassCount ← PassCount + 1
    ENDIF
NEXT Index

OUTPUT PassCount
```

Notice that the output is after the loop. If it were placed inside the loop, the algorithm would output an intermediate count repeatedly instead of only the final count.

---

# 4. Documenting algorithms

The syllabus requires you to document simple algorithms using:

- structured English;
- flowcharts;
- pseudocode.

You must also be able to translate between them.

The three forms describe the same underlying logic. The presentation changes, but the algorithm must not.

## 4.1 Structured English

**Structured English** is a way of describing an algorithm using clear, ordered English statements and a structured layout.

It uses precise actions and control words to show sequence, selection and repetition, but it is not written using the full formal syntax of a programming language.

Example task: input three numbers and output the largest.

Structured English:

1. Set the largest value to the first number.
2. Input the second number.
3. If the second number is greater than the largest value, replace the largest value with the second number.
4. Input the third number.
5. If the third number is greater than the largest value, replace the largest value with the third number.
6. Output the largest value.

This is structured because the steps are ordered and each decision is explicit.

### Writing good structured English

Use:

- one clear action per step;
- meaningful names for values;
- explicit conditions;
- clear instructions about what happens when a condition is true or false;
- clear loop start and stop conditions;
- a logical order.

Avoid:

- vague statements such as “process the data”;
- copying the question without explaining the operations;
- missing initialisation;
- forgetting to update a value inside a loop;
- unclear words such as “it”, “this” or “the result” when several values are involved.

### Structured English is not pseudocode

Structured English can describe an algorithm without using exact pseudocode syntax. If the question says “do not use pseudocode”, write numbered English steps and avoid formal code statements.

If the question asks for pseudocode, use the Cambridge pseudocode conventions taught in Chapter 3.

## 4.2 Flowcharts

A **flowchart** is a diagram that represents an algorithm using standard symbols connected by arrows.

The symbols show the type of action being performed. The arrows show the direction in which the algorithm proceeds.

### Common flowchart symbols

| Symbol | Shape | Purpose |
|---|---|---|
| Terminator | Oval / rounded terminal | Start or end of the algorithm |
| Process | Rectangle | An operation, calculation or assignment |
| Input/output | Parallelogram | Data input or output |
| Decision | Diamond | Tests a condition and branches according to the result |
| Flow line | Arrow | Shows the direction of control |

A decision normally has two outgoing branches, labelled to show the possible results, such as **Yes/No** or **True/False**.

### Simple flowchart example: pass or not yet passed

```mermaid
flowchart TD
    A([Start]) --> B[/Input Mark/]
    B --> C{Mark >= 50?}
    C -->|Yes| D[/Output "Pass"/]
    C -->|No| E[/Output "Not yet passed"/]
    D --> F([End])
    E --> F
```

### Flowchart rules

1. Use the correct symbol for each operation.
2. Connect symbols using arrows.
3. Make the direction of flow clear.
4. Label decision branches.
5. Ensure every branch leads to the correct next step.
6. Make loops return to the correct point in the algorithm.
7. Include a clear start and end where appropriate.
8. Do not leave a branch unconnected or create an accidental infinite loop.

### Flowchart decisions

A decision symbol contains a condition, not an action.

Correct decision:

> Is Mark >= 50?

The two outgoing arrows can be labelled Yes and No.

An action such as “add 1 to PassCount” belongs in a process rectangle, not inside a decision diamond.

### Flowchart loops

A loop is shown by an arrow that returns to an earlier part of the flowchart.

For a count-controlled loop, the flowchart must show:

- initialisation of the loop counter;
- the test that controls whether another repetition occurs;
- the repeated action;
- the counter update;
- the correct exit path.

For a sentinel-controlled loop, the flowchart must show the sentinel test and must not accidentally store the sentinel as ordinary data if the task says it is only a stopping value.

### Common flowchart mistakes

- Missing the initialisation step.
- Using the wrong comparison operator.
- Reversing the Yes and No branches.
- Forgetting to increment or update a counter.
- Checking the stopping condition at the wrong point.
- Repeating the input step without processing the input.
- Storing a sentinel value when it should only terminate the input.
- Ending the flowchart before all required outputs are produced.
- Drawing a loop arrow to the wrong symbol.

## 4.3 Pseudocode

**Pseudocode** is a structured, language-independent way of describing an algorithm using conventions that resemble programming statements.

It is not a specific programming language. Its purpose is to communicate the algorithm clearly without requiring the candidate to write Java, Python or another programming language.

Example:

```text
DECLARE Mark : INTEGER

INPUT Mark
IF Mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

Pseudocode makes the sequence, conditions and repeated operations precise.

### Basic pseudocode conventions

For this chapter, recognise these common forms:

| Purpose | Example |
|---|---|
| Input | `INPUT Mark` |
| Output | `OUTPUT Mark` |
| Assignment | `Total ← FirstNumber + SecondNumber` |
| Selection | `IF Condition THEN ... ELSE ... ENDIF` |
| Count-controlled repetition | `FOR Index ← 1 TO 5 ... NEXT Index` |
| Pre-condition repetition | `WHILE Condition ... ENDWHILE` |
| Post-condition repetition | `REPEAT ... UNTIL Condition` |
| Comment | `// Explain the purpose of this step` |

The official Cambridge pseudocode guide and examination Insert control exact syntax and available built-in functions. Detailed syntax, declarations, types, operators, procedures and functions are taught in Chapter 3.

### Cambridge pseudocode presentation conventions

Use the guide's presentation style when writing answers:

| Feature | Cambridge convention |
|---|---|
| Keywords | Write in UPPER CASE, e.g. `IF`, `WHILE`, `PROCEDURE` |
| Identifiers | Use mixed case, e.g. `TotalToPay` or `NumberOfPlayers` |
| Identifier characters | Use letters, digits and underscore; the first character must be a letter |
| Identifier case | Identifiers are case-insensitive, so `Count` and `COUNT` refer to the same identifier |
| Indentation | Indent statements inside a block consistently (normally three spaces) |
| Comments | Begin each comment line with `//`; the comment continues to the end of that line |

Do not use a reserved keyword as an identifier. Choose names that explain the value or purpose of a module. A conventional single-letter name such as `i` may be suitable for an array index when its role is clear.

Indentation is not a substitute for block terminators: use the required `ENDIF`, `ENDCASE`, `NEXT`, `ENDWHILE`, `ENDPROCEDURE` or `ENDFUNCTION` as appropriate. Comments explain the algorithm but are not executable statements.

### Pseudocode quality checklist

- Are all required inputs obtained?
- Are values initialised before they are used?
- Are calculations and conditions correct?
- Are all branches accounted for?
- Does every loop have a valid stopping condition?
- Are values updated inside the correct part of the loop?
- Are outputs produced at the correct time?
- Are identifier names meaningful and consistent?

## 4.4 Translating between representations

The same algorithm can be represented in different forms.

When translating, preserve:

- the order of operations;
- the conditions being tested;
- which action happens on each branch;
- the number of repetitions;
- the loop's starting point and stopping condition;
- the values updated and the point at which they are updated;
- the outputs and when they occur.

Do not change the algorithm simply because the representation changes.

### Translation example: count positive values

Task: input four integers and output how many are positive.

**Structured English**

1. Set PositiveCount to zero.
2. Repeat four times:
   - Input a number.
   - If the number is greater than zero, increase PositiveCount by one.
3. Output PositiveCount.

**Pseudocode**

```text
PositiveCount ← 0

FOR Index ← 1 TO 4
    INPUT Number
    IF Number > 0 THEN
        PositiveCount ← PositiveCount + 1
    ENDIF
NEXT Index

OUTPUT PositiveCount
```

**Flowchart logic**

- Start.
- Set PositiveCount to zero.
- Set Index to one.
- Test whether Index is within the four required repetitions.
- If yes, input Number.
- Test whether Number is greater than zero.
- If yes, increment PositiveCount.
- Increment Index.
- Return to the loop test.
- If no more repetitions remain, output PositiveCount.
- End.

All three descriptions perform the same task.

### How to check a translation

Use a small set of sample inputs and mentally follow both representations.

For example, inputs 4, -2, 0 and 7 should produce a count of 2. If the flowchart produces 3 or the pseudocode produces 1, at least one representation does not preserve the intended logic.


### Complete conversion example: structured English ↔ flowchart ↔ pseudocode

Task: input exactly five integers and output how many are positive.

**Structured English**

1. Set PositiveCount to zero.
2. Repeat five times:
   - Input Number.
   - If Number is greater than zero, increase PositiveCount by one.
3. Output PositiveCount.

**Pseudocode**

```text
PositiveCount ← 0

FOR Index ← 1 TO 5
    INPUT Number
    IF Number > 0 THEN
        PositiveCount ← PositiveCount + 1
    ENDIF
NEXT Index

OUTPUT PositiveCount
```

**Flowchart**

```mermaid
flowchart TD
    A([Start]) --> B[Set PositiveCount to 0]
    B --> C[Set Index to 1]
    C --> D{Index <= 5?}
    D -->|Yes| E[/Input Number/]
    E --> F{Number > 0?}
    F -->|Yes| G[PositiveCount ← PositiveCount + 1]
    F -->|No| H[Index ← Index + 1]
    G --> H
    H --> D
    D -->|No| I[/Output PositiveCount/]
    I --> J([End])
```

**How the translation works**

- The first structured-English step becomes the initialisation process.
- “Repeat five times” becomes a loop counter and a decision that checks whether the counter is still within the required range.
- “Input Number” becomes an input/output symbol and an `INPUT` statement.
- “If Number is greater than zero” becomes a decision diamond and an `IF` statement.
- The increment occurs only on the Yes/True branch.
- The loop counter is updated on both paths, so the algorithm cannot get stuck when a number is zero or negative.
- When five values have been processed, the algorithm outputs the count and ends.

**Trace check**

For inputs 4, -2, 0, 7 and 1, the counter changes as follows:

| Input | Is it positive? | PositiveCount after processing |
|---:|---|---:|
| 4 | Yes | 1 |
| -2 | No | 1 |
| 0 | No | 1 |
| 7 | Yes | 2 |
| 1 | Yes | 3 |

The expected output is 3. The structured English, flowchart and pseudocode must all produce this same result.

---

# 5. Stepwise refinement

**Stepwise refinement** is the process of developing an algorithm by gradually increasing its level of detail until each step is clear enough to be programmed.

You start with a high-level description of the task. You then break each broad step into smaller, more precise steps. You continue refining until the algorithm is sufficiently detailed for implementation.

The key idea is **progressively increasing detail**.

**Exam distinction:** stepwise refinement is a design-stage activity. It develops a problem solution into more detailed steps. It is not a dry run, a walkthrough, testing the program, or simply reading program lines one by one. Refine the problem/algorithm, not the already-written program.

### Why use stepwise refinement?

It can:

- make a complex task easier to design;
- reveal missing operations or decisions;
- help identify the inputs and outputs of each stage;
- make the algorithm easier to review;
- expose problems before coding begins;
- produce steps that can be translated into program statements.

### Example: produce a list of students who passed

**Level 1 — high-level algorithm**

1. Obtain student marks.
2. Identify students who passed.
3. Produce a list of students who passed.

These steps are understandable, but they are not detailed enough to program.

**Level 2 — more detail**

1. Set up an empty pass list.
2. Obtain each student's ID and mark.
3. Check whether the mark is at least 50.
4. Add the student's ID to the pass list if the mark is at least 50.
5. Display the pass list.

This is more detailed, but it still does not explain how every student is processed.

**Level 3 — detailed algorithm**

1. Set PassCount to zero.
2. Set Index to the first student.
3. Repeat while there are students remaining:
   - Obtain the current student's ID and mark.
   - If the mark is at least 50, increase PassCount and store the ID in the next available pass-list position.
   - Move to the next student.
4. Output the IDs stored in the pass list.

The algorithm now identifies the initialisation, repeated processing, decision, update and output.

### Recognising when refinement is complete

A step is sufficiently refined when the operation is unambiguous and can be translated into one or more program statements without the programmer having to invent missing logic.

For example:

- “Process the students” is too vague.
- “For each student, compare the mark with 50 and store the ID if the mark is at least 50” is much more precise.

### Stepwise refinement versus decomposition

These ideas are related but not identical.

| Decomposition | Stepwise refinement |
|---|---|
| Divides a problem into separate sub-problems | Adds detail to each step of an algorithm |
| Focuses on the organisation of the overall problem | Focuses on progressively clarifying the solution |
| May lead to separate modules | Leads to implementable algorithm steps |
| Example: split a school system into registration, allocation and reporting | Example: refine “allocate students” into checks, decisions, updates and outputs |

A problem can be decomposed into modules, and each module's algorithm can then be refined.

### Exam answer pattern

If asked to explain stepwise refinement, include both parts:

1. Increase the detail of an algorithm / break the task into smaller steps.
2. Continue until the steps are detailed enough to be translated into program code.

A definition that only says “make the algorithm better” is not precise enough.

---

# 6. Logic statements

Algorithms use logic statements to make decisions. A logic statement is an expression that evaluates to either **TRUE** or **FALSE**.

Logic is used in selection and iteration, for example:

- deciding whether a mark is a pass;
- checking whether a value is within an allowed range;
- deciding whether a student is eligible;
- deciding whether a loop should continue.

## 6.1 Comparison operators

A comparison tests the relationship between two values.

| Operator | Meaning | Example |
|---|---|---|
| `=` | Equal to | `Mark = 50` |
| `<>` | Not equal to | `Status <> "Closed"` |
| `<` | Less than | `Age < 18` |
| `>` | Greater than | `Score > 70` |
| `<=` | Less than or equal to | `Capacity <= 30` |
| `>=` | Greater than or equal to | `Mark >= 50` |

Check the exact operators in the Cambridge pseudocode guide. Do not replace them with symbols from another programming language.

Example:

If Mark is 63, then:

- `Mark >= 50` is TRUE.
- `Mark = 50` is FALSE.
- `Mark < 50` is FALSE.

## 6.2 Logical operators

Logical operators combine or change Boolean conditions.

| Operator | Meaning |
|---|---|
| `AND` | TRUE only when both conditions are TRUE |
| `OR` | TRUE when at least one condition is TRUE |
| `NOT` | Reverses TRUE to FALSE or FALSE to TRUE |

### AND

Both conditions must be true.

Example:

```text
Mark >= 50 AND Attendance >= 80
```

A student qualifies only if the mark is at least 50 **and** attendance is at least 80%.

| First condition | Second condition | Result of AND |
|---|---|---|
| TRUE | TRUE | TRUE |
| TRUE | FALSE | FALSE |
| FALSE | TRUE | FALSE |
| FALSE | FALSE | FALSE |

### OR

At least one condition must be true.

Example:

```text
HasStudentCard = TRUE OR HasVisitorPass = TRUE
```

Entry is allowed if the person has a student card or a visitor pass (or both).

| First condition | Second condition | Result of OR |
|---|---|---|
| TRUE | TRUE | TRUE |
| TRUE | FALSE | TRUE |
| FALSE | TRUE | TRUE |
| FALSE | FALSE | FALSE |

### NOT

NOT reverses the result.

Example:

```text
NOT IsRegistered
```

This condition is TRUE when IsRegistered is FALSE.

| Condition | Result of NOT |
|---|---|
| TRUE | FALSE |
| FALSE | TRUE |

## 6.3 Combining conditions

A problem may require more than one logical operator.

Example: a student is eligible if their mark is at least 50 and they are either registered or have special permission.

```text
Mark >= 50 AND (IsRegistered = TRUE OR HasPermission = TRUE)
```

The brackets matter. They make it clear that the OR is evaluated as one grouped condition before the result is combined with the mark condition.

Suppose:

- Mark = 65
- IsRegistered = FALSE
- HasPermission = TRUE

Then:

- `Mark >= 50` is TRUE.
- `IsRegistered = TRUE` is FALSE.
- `HasPermission = TRUE` is TRUE.
- The bracketed OR is TRUE.
- TRUE AND TRUE gives TRUE.

The student is eligible.

### Why brackets are important

Consider:

```text
A = TRUE OR B = TRUE AND C = TRUE
```

Without clear grouping, it may be difficult to see which conditions are intended to be evaluated together. Use brackets to make the intended logic explicit, especially when translating a sentence containing AND and OR.

Do not add brackets randomly. Group the conditions according to the meaning of the problem.

## 6.4 Translate words into logic

| Wording in a question | Logical meaning |
|---|---|
| Both A and B | `A AND B` |
| A as well as B | `A AND B` |
| A or B or both | `A OR B` |
| Neither A nor B | `NOT A AND NOT B` |
| A is not B | `A <> B` |
| At least 50 | `Value >= 50` |
| More than 50 | `Value > 50` |
| No more than 50 | `Value <= 50` |
| Between 10 and 20 inclusive | `Value >= 10 AND Value <= 20` |
| Outside the range 10 to 20 | `Value < 10 OR Value > 20` |

Pay particular attention to **inclusive** and **exclusive** boundaries.

- “At least 10” includes 10.
- “More than 10” excludes 10.
- “At most 10” includes 10.
- “Less than 10” excludes 10.

## 6.5 Build a condition from a scenario

Suppose a room may be allocated only when:

- the student is registered; and
- the room has at least one place remaining.

A suitable condition is:

```text
IsRegistered = TRUE AND PlacesRemaining > 0
```

Suppose a warning is required when:

- the room is full; or
- the room is closed.

A suitable condition is:

```text
PlacesRemaining = 0 OR RoomClosed = TRUE
```

The correct logic comes from the exact wording of the scenario. Do not assume that “and” and “or” are interchangeable.

## 6.6 Common logic mistakes

- Using AND when the question says at least one condition may be true.
- Using OR when both conditions must be true.
- Forgetting NOT or reversing its meaning.
- Using `>` instead of `>=` when the boundary is included.
- Using `<` instead of `<=` when the boundary is included.
- Forgetting brackets around grouped conditions.
- Checking the wrong variable.
- Writing a condition that checks only part of the stated rule.
- Reversing a decision branch when translating a flowchart.

A useful habit is to test your condition with one example that should be accepted and one that should be rejected.

---

# 7. A complete worked design

This worked example combines the main skills in Section 9.

## Problem: count students who meet the entry conditions

A school event accepts students who are registered and whose year group is between 10 and 12 inclusive. The program processes six students. For each student, it receives:

- a student ID;
- a registration status;
- a year group.

The program must count the students who meet both conditions and output the final count.

### Step 1 — Understand the task

The algorithm must process six students. A student is counted only when:

1. the student is registered; and
2. the year group is at least 10 and no more than 12.

### Step 2 — Apply abstraction

The system may contain many other student details, but this task only needs:

- student ID, to identify the student being processed;
- registration status, to decide whether the student is registered;
- year group, to check the allowed range.

Details such as home address and parent telephone number do not affect this counting task and can be excluded from the abstract model.

### Step 3 — Decompose the task

The algorithm can be divided into:

1. initialise the count;
2. obtain the data for each student;
3. check the registration and year-group conditions;
4. increase the count when both conditions are satisfied;
5. output the count.

### Step 4 — Identify IPO

| Input | Process | Output |
|---|---|---|
| Student ID | Check registration status | Number of eligible students |
| Registration status | Check year group is 10–12 inclusive | |
| Year group | Increase count if both rules are satisfied | |

### Step 5 — Identifier table

| Identifier | Type | Purpose |
|---|---|---|
| `StudentID` | STRING | Stores the ID of the student currently being processed |
| `IsRegistered` | BOOLEAN | Stores whether the student is registered |
| `YearGroup` | INTEGER | Stores the student's year group |
| `EligibleCount` | INTEGER | Counts students who meet both conditions |
| `Index` | INTEGER | Tracks which of the six students is being processed |

### Step 6 — Logic statement

The student is eligible only if both conditions are true:

```text
IsRegistered = TRUE AND (YearGroup >= 10 AND YearGroup <= 12)
```

The brackets make the year-group range explicit.

### Step 7 — Structured English

1. Set EligibleCount to zero.
2. Repeat six times:
   - Input StudentID.
   - Input IsRegistered.
   - Input YearGroup.
   - If IsRegistered is TRUE and YearGroup is at least 10 and no more than 12, increase EligibleCount by one.
3. Output EligibleCount.

### Step 8 — Pseudocode

```text
EligibleCount ← 0

FOR Index ← 1 TO 6
    INPUT StudentID
    INPUT IsRegistered
    INPUT YearGroup

    IF IsRegistered = TRUE AND
       YearGroup >= 10 AND YearGroup <= 12 THEN
        EligibleCount ← EligibleCount + 1
    ENDIF
NEXT Index

OUTPUT EligibleCount
```

The line break in the condition is only for readability; it is one logical condition.

### Step 9 — Check the algorithm

Suppose the six students have these values:

| Student | Registered? | Year group | Counted? |
|---|---:|---:|---|
| A | TRUE | 10 | Yes |
| B | TRUE | 12 | Yes |
| C | TRUE | 13 | No — outside range |
| D | FALSE | 11 | No — not registered |
| E | TRUE | 9 | No — outside range |
| F | FALSE | 12 | No — not registered |

The expected final output is **2**.

This check confirms that the algorithm:

- processes six students;
- checks both requirements;
- includes years 10 and 12;
- rejects year 9 and year 13;
- does not count an unregistered student;
- outputs the final count after all six students have been processed.

---

# 8. Planning an algorithm before writing it

When you receive a new problem, do not immediately start writing pseudocode. First identify what the problem requires.

Use this design sequence:

1. **Understand the task:** what result must be produced?
2. **Apply abstraction:** which information is essential?
3. **Decompose:** what sub-problems are involved?
4. **Identify IPO:** what data enters, what processing happens and what is output?
5. **Choose identifiers:** what values need to be stored?
6. **Identify the constructs:** what happens in sequence, what decisions are required and what must repeat?
7. **Write the logic:** express each decision precisely.
8. **Choose a representation:** structured English, flowchart or pseudocode as required.
9. **Refine:** add detail until the steps are unambiguous.
10. **Check:** trace a normal example and boundary examples to see whether the algorithm produces the required result.

This is a planning aid, not a rigid rule that every question must be answered in ten separate sections. In a short examination question, use only the steps needed to answer what is asked.

---

# 9. Exam technique

## 9.1 Read the command word

| Command word | What you should do |
|---|---|
| Identify / Name | Give the required term or item |
| State | Give a concise fact |
| Describe | Give relevant characteristics or a sequence of actions |
| Explain | Give a reason or show how/why something happens |
| Justify | Give a reason that supports the choice in the stated scenario |
| Write | Produce the requested algorithm, pseudocode or representation |
| Draw | Produce the requested diagram accurately |

A one-word answer may be enough for “identify”, but it will usually be insufficient for “explain”.

## 9.2 Use the scenario

Avoid answers that could be copied into any question.

Weak:

> Decomposition makes the program easier.

Better:

> The registration system can be divided into collecting student details, checking eligibility and allocating rooms. Each task can be tested separately before the complete system is combined.

Weak:

> Abstraction removes unnecessary information.

Better:

> The room-allocation model keeps the student's year group because it determines the room group, but ignores the home address because it does not affect allocation.

## 9.3 For flowcharts

Before drawing:

- list the actions in order;
- identify each decision and its two possible outcomes;
- mark where repetition begins and ends;
- identify initialisation and updates;
- check where each branch rejoins or ends.

After drawing:

- follow every arrow from Start;
- check both outcomes of every decision;
- label the outgoing arrows from each decision clearly (for example, Yes and No);
- confirm every loop can terminate;
- check that every required output is reached.

**Examiner-report reminder:** a decision diamond without clear Yes/No branch labels can lose a mark even when the intended decision is otherwise recognisable.

## 9.4 For structured English

- Use numbered steps.
- Use clear verbs: input, initialise, compare, increment, store, output.
- State the exact condition.
- State what happens when the condition is true and, where relevant, false.
- State how repetition ends.
- Do not write vague steps such as “process the data”.

## 9.5 For pseudocode

- Use the required Cambridge pseudocode conventions.
- Use meaningful identifiers consistently.
- Check initialisation, loop bounds and stopping conditions.
- Put each action in the correct branch or loop.
- Do not use Python, Java or C syntax in place of Cambridge pseudocode.
- Use the exam Insert for functions and operators when provided.

## 9.6 For logic

Translate the wording carefully:

- “both” usually requires AND;
- “at least one” usually requires OR;
- “neither” requires both conditions to be false;
- “inclusive” means the boundary is included;
- “more than” and “less than” exclude the boundary.

Test the condition using example values.

---

# 10. Common mistakes and how to avoid them

| Mistake | Why it loses accuracy | Better approach |
|---|---|---|
| Defining abstraction as simply “simplifying” | Does not explain what is kept or ignored | Name relevant and irrelevant details and link them to the task |
| Defining decomposition without examples | Does not show how the given problem is divided | Name the actual sub-problems |
| Giving vague algorithm steps | The solution cannot be implemented unambiguously | State the action, data and condition precisely |
| Using meaningless identifiers | The purpose of stored values is unclear | Use names that communicate their role |
| Omitting an identifier from the table | The table does not document all required data | Compare the table with every variable used |
| Confusing input, process and output | Data and operations are placed in the wrong category | Identify what enters, what changes and what is produced |
| Forgetting initialisation | A counter or total may start with an undefined value | Set initial values before processing |
| Confusing selection and iteration | A decision is not the same as repetition | Ask whether the algorithm chooses or repeats |
| Missing a loop update | The loop may never reach its stopping condition | Identify the value that changes each iteration |
| Reversing flowchart branches | The wrong action may occur for a condition | Label branches and trace both outcomes |
| Using a decision diamond for an action | The flowchart symbol no longer represents the correct operation | Put actions in process rectangles |
| Changing logic during translation | Different representations produce different results | Check that conditions, order and repetition are preserved |
| Stopping refinement too early | Broad steps still require the programmer to invent details | Refine until each step can be programmed |
| Using AND instead of OR | The condition becomes too restrictive | Translate the exact wording into logic |
| Ignoring inclusive boundaries | Values at the boundary are incorrectly accepted/rejected | Check words such as at least, at most and inclusive |

---

# 11. Original exam-style practice

These questions are original practice written for this chapter. They are not copied from Cambridge examination papers.

Try each question before opening its solution. The mark allocations are practice guidance, not predictions of the marks or format of a future examination.

## Question 1 — Abstraction [4]

A school is designing a program that produces a list of students eligible to use the science laboratory after school. The program needs each student's year group, laboratory-training status and permission status. The school database also stores home addresses and parent telephone numbers.

(a) Identify the three details that should be retained in the abstract model. [3]  
(b) Explain why the home address can be ignored for this task. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)
- Year group.
- Laboratory-training status.
- Permission status.

(b) The home address does not affect whether the student is eligible to use the laboratory, so it is not needed for this model.

**Check:** Do not include the home address simply because it exists in the database. The task determines which details are relevant.

</details>

## Question 2 — Decomposition [4]

A sports centre needs a program to manage bookings for its courts. The program must accept booking requests, check availability, record confirmed bookings and produce a daily booking list.

Describe four suitable sub-problems into which the system could be decomposed. [4]

<details>
<summary>Suggested answer and marking guidance</summary>

Any four distinct, relevant sub-problems, for example:

1. Collect the booking request and required customer/court details.
2. Check whether the requested court and time are available.
3. Confirm or reject the booking.
4. Store the confirmed booking details.
5. Produce the daily booking list.

Award yourself credit only for distinct tasks. “Check availability” and “see if the court is free” are the same sub-problem expressed twice.

</details>

## Question 3 — Algorithm definition and IPO [5]

A program accepts the length and width of a rectangular room, calculates its area and displays the result.

(a) State what is meant by an algorithm. [2]  
(b) Identify the inputs, process and output for this task. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) An algorithm is a solution to a problem expressed as a sequence of defined steps.

(b)

- Input: length and width.
- Process: multiply length by width.
- Output: the calculated area.

For the definition, include both the idea of a solution and a sequence of defined steps.

</details>

## Question 4 — Identifier table [4]

An algorithm reads the marks of students and counts how many marks are at least 50. Complete a suitable identifier table.

| Identifier | Data type | Purpose |
|---|---|---|
| `Mark` | ? | ? |
| `PassCount` | ? | ? |

<details>
<summary>Suggested answer and marking guidance</summary>

| Identifier | Data type | Purpose |
|---|---|---|
| `Mark` | INTEGER | Stores the mark currently being checked |
| `PassCount` | INTEGER | Counts the number of marks that are at least 50 |

The purpose should explain the role of the identifier. A description such as “stores a mark” is more useful than repeating only the name.

</details>

## Question 5 — Sequence, selection and iteration [6]

An algorithm inputs the temperatures recorded over seven days. It counts how many days had a temperature greater than 30 and outputs the count.

(a) Identify the construct used to process the seven days. [1]  
(b) Identify the construct used to decide whether the temperature should be counted. [1]  
(c) Write pseudocode for the algorithm. [4]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Iteration (repetition), specifically a count-controlled loop.

(b) Selection.

(c)

```text
DECLARE HotDays : INTEGER
DECLARE Day : INTEGER
DECLARE Temperature : REAL

HotDays ← 0

FOR Day ← 1 TO 7
    INPUT Temperature
    IF Temperature > 30 THEN
        HotDays ← HotDays + 1
    ENDIF
NEXT Day

OUTPUT HotDays
```

Check that the counter is initialised before the loop, the condition uses greater than (not greater than or equal to), the counter is updated only when the condition is true, and the final output is after the loop.

</details>

## Question 6 — Structured English [5]

A program accepts a sequence of positive and negative integers. The user enters 0 to indicate that there are no more values. The program must count how many positive values were entered and output the count. The zero is a stopping value and must not be counted.

Describe the algorithm using structured English. Do not use pseudocode. [5]

<details>
<summary>Suggested answer and marking guidance</summary>

1. Set PositiveCount to zero.
2. Input the first number.
3. Repeat while the number is not zero:
   - If the number is greater than zero, increase PositiveCount by one.
   - Input the next number.
4. Output PositiveCount.

Key points:
- Initialise the count.
- Use zero as the stopping value.
- Do not count zero.
- Count only values greater than zero.
- Output the final count after repetition ends.

</details>

## Question 7 — Flowchart reasoning [5]

A flowchart is required to input exactly eight values and count how many are equal to zero.

State five important operations or checks that must appear in the flowchart. [5]

<details>
<summary>Suggested answer and marking guidance</summary>

Any five distinct relevant points:

- Start the algorithm.
- Initialise the counter for zero values to zero.
- Initialise a loop index.
- Input one value during each repetition.
- Test whether the input value equals zero.
- Increment the zero counter only when the value equals zero.
- Update the loop index.
- Repeat exactly eight times.
- Output the final zero count.
- End the algorithm.

The flowchart must not output the final count after every input unless the task specifically asks for intermediate results.

</details>

## Question 8 — Translation [5]

The following structured-English algorithm is given:

1. Set Total to zero.
2. Input five numbers.
3. Add each number to Total.
4. Output Total.

Write equivalent pseudocode. [5]

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Total : REAL
DECLARE Index : INTEGER
DECLARE Number : REAL

Total ← 0.0

FOR Index ← 1 TO 5
    INPUT Number
    Total ← Total + Number
NEXT Index

OUTPUT Total
```

Check that the total is initialised, five inputs are obtained, each value is added, and the total is output after all five values have been processed.

</details>

## Question 9 — Stepwise refinement [3]

Explain the process of stepwise refinement. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

- Increase the level of detail in an algorithm / break a task into smaller steps.
- Refine each step progressively.
- Continue until the steps are detailed enough to be translated into program statements.

A response that only says “make the algorithm more detailed” is incomplete unless it explains the gradual process and its endpoint.

</details>

## Question 10 — Logic statements [5]

A student may use a computer room if they are registered and either have a valid student card or have special permission.

(a) Write a Boolean condition for this rule. [2]  
(b) Evaluate the condition when the student is registered, has no valid student card, and has special permission. [2]  
(c) State one reason why brackets are useful in the condition. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)

```text
IsRegistered = TRUE AND
(HasStudentCard = TRUE OR HasPermission = TRUE)
```

(b) TRUE. The student is registered, and at least one of the two alternative permission conditions is true.

(c) Brackets group the two alternative permission conditions so that the OR is evaluated together before it is combined with the registration requirement.

</details>

## Question 11 — Abstraction or decomposition? [4]

For each description, state whether it is abstraction or decomposition.

(a) Ignoring a customer's favourite colour because it does not affect a delivery-fee calculation.  
(b) Dividing an online shop program into order entry, payment processing and delivery tracking.  
(c) Keeping a parcel's weight and destination zone because they affect the delivery fee.  
(d) Splitting a report-generation task into collecting data, calculating totals and displaying the report.

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Abstraction.  
(b) Decomposition.  
(c) Abstraction.  
(d) Decomposition.

</details>

## Question 12 — Boundary conditions and logic [5]

A competition accepts an entrant if their age is at least 14 and no more than 17 inclusive.

(a) Write a Boolean condition for acceptance. [2]  
(b) State whether ages 13, 14, 17 and 18 are accepted. [2]  
(c) Explain the meaning of “inclusive” in this rule. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)

```text
Age >= 14 AND Age <= 17
```

(b)

| Age | Accepted? |
|---:|---|
| 13 | No |
| 14 | Yes |
| 17 | Yes |
| 18 | No |

(c) The boundary values 14 and 17 are included in the permitted range.

</details>


## Question 13 — Translate pseudocode into a flowchart [6]

An algorithm must input exactly four numbers, count how many are negative and output the count.

(a) State the initialisation and the condition used to decide whether to increase the count. [2]  
(b) Draw a flowchart for the complete algorithm. [4]

<details>
<summary>Suggested answer and marking guidance</summary>

**Key operations**

- Initialise NegativeCount to zero and the loop index to one.
- Input one number on each repetition.
- If Number is less than zero, increment NegativeCount.
- Increment the loop index and repeat until four numbers have been processed.
- Output NegativeCount after the loop.

**Flowchart**

```mermaid
flowchart TD
    A([Start]) --> B[NegativeCount ← 0]
    B --> C[Index ← 1]
    C --> D{Index <= 4?}
    D -->|Yes| E[/Input Number/]
    E --> F{Number < 0?}
    F -->|Yes| G[NegativeCount ← NegativeCount + 1]
    F -->|No| H[Index ← Index + 1]
    G --> H
    H --> D
    D -->|No| I[/Output NegativeCount/]
    I --> J([End])
```

The flowchart must show the counter and index initialisation, four repetitions, input, negative-number decision, conditional count update, index update and final output. Both decision branches must lead to the loop update.

</details>


## Question 14 — Translate a flowchart into pseudocode [4]

The following flowchart inputs a mark and displays whether it is a pass. Write equivalent pseudocode.

```mermaid
flowchart TD
    A([Start]) --> B[/Input Mark/]
    B --> C{Mark >= 50?}
    C -->|Yes| D[/Output "Pass"/]
    C -->|No| E[/Output "Not yet passed"/]
    D --> F([End])
    E --> F
```

<details>
<summary>Suggested answer and marking guidance</summary>

```text
DECLARE Mark : INTEGER

INPUT Mark
IF Mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Not yet passed"
ENDIF
```

Check that:
- the input occurs before the decision;
- the condition is unchanged;
- the Yes branch produces "Pass";
- the No branch produces "Not yet passed";
- both branches reach the end.

</details>

## Question 15 — Correct a flowchart decision [3]

A flowchart processes five marks and counts how many students achieved a pass mark of 50 or above. The flowchart contains these errors:

- The decision is written as `Mark > 50?`.
- The counter is increased on the No branch.

Identify the two errors and state the correction for each. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

1. The condition excludes a mark of exactly 50. Change it to `Mark >= 50?` because 50 is included in “50 or above”.
2. The counter is increased on the wrong branch. Move the increment to the Yes branch, because the counter should increase only when the pass condition is true.

The remaining mark is for clearly linking the corrected branch to the intended result.

</details>

---

# 12. Chapter 1 quick revision sheet

## Key definitions

| Term | Meaning |
|---|---|
| Abstraction | Removing irrelevant detail while keeping the details essential to a particular task |
| Abstract model | A simplified representation containing only the details needed for a purpose |
| Decomposition | Breaking a large problem into smaller, manageable sub-problems |
| Algorithm | A solution expressed as a sequence of defined steps |
| Identifier | A name used to identify a program item |
| Identifier table | A table documenting identifiers and relevant information about them |
| IPO | Input, process and output |
| Sequence | Instructions carried out in order |
| Selection | Choosing an action based on a condition |
| Iteration | Repeating one or more instructions |
| Structured English | An ordered, structured description of an algorithm using clear English |
| Flowchart | A diagram representing an algorithm using standard symbols and arrows |
| Pseudocode | A structured, language-independent description of an algorithm |
| Stepwise refinement | Gradually increasing algorithm detail until it is sufficiently precise to program |
| Logic statement | A Boolean expression that evaluates to TRUE or FALSE |

## Flowchart symbols

| Shape | Meaning |
|---|---|
| Oval / rounded terminal | Start or end |
| Rectangle | Process |
| Parallelogram | Input or output |
| Diamond | Decision |
| Arrow | Direction of flow |

## Logical operators

| Operator | Meaning |
|---|---|
| AND | Both conditions must be TRUE |
| OR | At least one condition must be TRUE |
| NOT | Reverses a Boolean result |

## Design checklist

Before you finish an algorithm, check:

- Have I understood the exact task?
- Have I kept only the relevant information in the model?
- Have I divided a large problem into sensible sub-problems?
- Have I identified the inputs, processing and outputs?
- Are my identifiers meaningful and consistent?
- Have I used sequence, selection and iteration where needed?
- Are my conditions exact, including boundary values?
- Does the algorithm repeat the correct number of times?
- Are all counters and totals initialised?
- Do all flowchart branches and loops work correctly?
- Does the translated representation preserve the original logic?
- Is the algorithm detailed enough to be programmed?

---

# 13. Syllabus coverage checklist

Use this checklist to confirm that you can do each current Section 9 objective. Mark an item complete only when you can explain it and answer a new question about it without looking at the notes.

- [ ] Explain abstraction.
- [ ] Explain the need for, benefits and purpose of abstraction.
- [ ] Produce an abstract model containing only essential details.
- [ ] Describe and use decomposition.
- [ ] Break a problem into sub-problems that can lead to program modules.
- [ ] Explain that an algorithm is a sequence of defined steps.
- [ ] Choose suitable identifier names.
- [ ] Represent identifiers using an identifier table.
- [ ] Write an algorithm containing input, process and output.
- [ ] Use sequence.
- [ ] Use selection.
- [ ] Use iteration.
- [ ] Document an algorithm using structured English.
- [ ] Document an algorithm using a flowchart.
- [ ] Document an algorithm using pseudocode.
- [ ] Translate structured English into pseudocode.
- [ ] Translate a flowchart into pseudocode.
- [ ] Draw a flowchart from structured English.
- [ ] Draw a flowchart from pseudocode.
- [ ] Use stepwise refinement to make an algorithm sufficiently detailed to program.
- [ ] Use logic statements to define parts of an algorithm.

**Mastery test:** You should be able to take an unfamiliar scenario, identify the relevant data, decompose the task, design the IPO, choose identifiers, write the logic and produce the requested algorithm representation. Knowing the definitions alone is not enough.

---

## Research and scope notes for this chapter

- Official syllabus authority: Cambridge International AS & A Level Computer Science 9618, 2027–2029, Sections 9.1 and 9.2.
- Chapter-specific research and evidence map: `cs/paper2/RESEARCH.md`, Sections 17–22.
- Global Paper 2 research and cross-audit: `cs/paper2/RESEARCH.md`, Section 26.
- Stepwise refinement is an explicit syllabus objective even though the sampled recent papers provide less standalone evidence than abstraction, decomposition, identifier tables and flowcharts. It is therefore taught and assessed here with original practice.
- The May/June 2025 examiner report specifically distinguishes stepwise refinement in the design stage from dry runs, walkthroughs and program checking.
- State-transition diagrams belong to Section 12.2; bubble sort and linear search belong to Section 10.2; full procedure/function syntax belongs to Section 11.3. They are intentionally not expanded as Chapter 1 learning objectives.


### Examiner-report answer precision

When a question asks you to justify a module or refinement, connect it to the specific scenario. A vague statement such as “it makes the program easier” is not enough; explain what information or responsibility the module isolates and why that helps this design. Use the command word precisely and avoid simply rephrasing the question.
