# Section 12 — Software Development
## Paper 2 Chapter 4 · Cambridge International AS & A Level Computer Science 9618

**Exam target:** May/June 2027  
**Syllabus:** 2027–2029 (latest published update: Version 2, December 2025)  
**Status:** Teaching draft; internal syllabus coverage and notes-only answerability audit passed; online cross-check against official syllabus/guide and recent Paper 2 assessment materials completed; external teacher review unavailable; timed student trial not conducted
**Research source:** `cs/paper2/RESEARCH.md`, Sections 1–18, 25–26 and 32  
**Pseudocode authority:** Cambridge 9618 Pseudocode Guide for Teachers for examinations in 2027–2029.

> These are original teaching notes aligned with the current syllabus. Examples and practice questions are newly written and do not reproduce Cambridge examination questions or mark schemes.

---

## What this chapter teaches

Section 12 explains how software is planned, designed, tested, improved and maintained.

By the end of this chapter, you should be able to:

1. Explain the purpose of a program development life cycle.
2. Describe the Waterfall, Iterative and Rapid Application Development (RAD) models.
3. Compare the benefits and drawbacks of each model.
4. Identify and explain the analysis, design, coding, testing and maintenance stages.
5. Use structure charts to decompose a problem into modules.
6. Interpret and construct structure charts, including selection, iteration, and parameter/return notation.
7. Derive procedure/function headers and suitable pseudocode from a structure chart.
8. Explain the purpose of state-transition diagrams.
9. Identify states, events and transitions in a state-transition diagram.
10. Identify and correct syntax, logic and run-time errors.
11. Explain and select suitable testing methods.
12. Explain the purpose and likely contents of a test strategy and test plan.
13. Choose normal, abnormal and extreme/boundary test data.
14. Explain corrective, adaptive and perfective maintenance.
15. Analyse an existing program and amend it to improve its functionality.

---

# 1. Program development life cycle

## 1.1 What is a program development life cycle?

A **program development life cycle** is an organised set of stages used to plan, create, test, release and maintain a software system.

It provides a structured approach so that:
- the problem is understood before development begins;
- requirements are identified;
- the solution is designed before it is implemented;
- the system is tested against requirements;
- faults can be corrected;
- the system can continue to be improved after release.

A life cycle helps a development team manage time, people, resources, risks and quality.

## 1.2 The five main stages

The current syllabus names five main stages:

1. Analysis
2. Design
3. Coding
4. Testing
5. Maintenance


```mermaid
flowchart TD
    A[Analysis] --> B[Design]
    B --> C[Coding]
    C --> D[Testing]
    D --> E[Maintenance]
    E -. changes or new requirements .-> A
```

The diagram shows the general stages. A Waterfall model normally follows them in sequence; iterative and RAD approaches may revisit earlier stages during development.

## 1.3 Analysis

The **analysis stage** identifies the problem and determines what the system must do.

Typical activities:
- investigate the existing system or problem;
- gather requirements from users and customers;
- interview users and observe how the current system is used;
- identify inputs, processing, outputs and data requirements;
- identify constraints, risks and resources;
- consider whether the proposed system is feasible;
- produce a clear requirements specification.

### Feasibility study

A feasibility study considers whether the proposed system is practical and worthwhile.

It may consider:
- technical feasibility: are the required hardware, software and skills available?
- economic feasibility: are the costs justified by the expected benefits?
- operational feasibility: will the system work within the organisation and be accepted by users?
- time feasibility: can it be completed within the required timescale?

A feasibility study is associated with the early investigation/analysis work.

### Output of analysis

A key output is a requirements specification describing what the system must do and any important constraints.

The specification should be clear enough to guide design and later testing.

## 1.4 Design

The **design stage** plans how the system will meet the requirements.

Typical activities:
- divide the problem into modules;
- design algorithms;
- choose suitable data structures;
- plan inputs, outputs and interfaces;
- design the user interface;
- produce flowcharts, pseudocode and structure charts;
- design state-transition diagrams where the system changes between states;
- plan how the system will be tested.

### Output of design

Design documents may include:
- structure charts;
- flowcharts;
- pseudocode;
- data structures and record layouts;
- user-interface designs;
- state-transition diagrams;
- test designs or a test plan.

A structure chart is a design artefact, not a coding or testing activity.

## 1.5 Coding

The **coding stage** implements the design using a programming language and development tools.

Typical activities:
- write source code;
- translate the design into program statements;
- use an IDE and its tools;
- compile or interpret the program;
- correct syntax errors;
- develop individual modules.

Examples of coding-stage activities:
- writing a procedure;
- using an IDE's auto-complete feature;
- implementing a loop;
- correcting a missing bracket or keyword.

## 1.6 Testing

The **testing stage** checks whether the program works correctly and meets its requirements.

Typical activities:
- execute the program using selected test data;
- compare actual results with expected results;
- test normal, abnormal and extreme/boundary values;
- test individual modules and combined modules;
- identify and correct faults;
- repeat tests after changes.

Testing should be planned rather than based on random inputs.

## 1.7 Maintenance

The **maintenance stage** takes place after the system has been released and is in use.

Typical activities:
- correct faults discovered after release;
- adapt the system to changed hardware, software or operating conditions;
- improve performance or usability;
- add or enhance functionality;
- test and release updated versions.

Maintenance is an ongoing stage. A system may need changes for years after its initial release.

## 1.8 Identifying the correct stage

The activity in the question determines the stage.

| Activity | Stage | Reason |
|---|---|---|
| Interview users to find out what the new system must do | Analysis | Requirements are being gathered |
| Conduct a feasibility study | Analysis | The proposed system is being evaluated |
| Produce a structure chart | Design | The module structure is being planned |
| Design a state-transition diagram | Design | System behaviour is being modelled |
| Write source code | Coding | The design is being implemented |
| Use IDE auto-complete while writing a procedure | Coding | A development tool is being used during implementation |
| Execute test data and compare results | Testing | The program is being checked |
| Adapt software for a new operating system | Maintenance | The environment has changed |
| Add a new report after release | Maintenance | Existing functionality is being enhanced |

### Common stage-classification traps

- A structure chart is produced during Design, not Coding.
- Gathering customer requirements is Analysis, not Testing.
- IDE auto-complete is a Coding activity.
- Adapting software to work on new hardware or a new operating system is Maintenance.
- Customer testing after alpha and beta testing is Acceptance testing, not another development stage.

---

# 2. Development life cycle models

Different projects have different requirements. A life cycle model determines how the development stages are organised and revisited.

The current syllabus requires:
- Waterfall;
- Iterative;
- Rapid Application Development (RAD).

## 2.1 Waterfall model

The **Waterfall model** follows a sequence of stages. Each stage is completed before the next stage begins.

```mermaid
flowchart TD
    A[Requirements and analysis] --> B[Design]
    B --> C[Coding]
    C --> D[Testing]
    D --> E[Release and maintenance]
```

### Main characteristics

- stages are carried out in a defined order;
- outputs from one stage are used by the next;
- documentation is produced at each stage;
- returning to an earlier stage may require formal changes and rework;
- the complete system may not be available until late in the process.

### Benefits

- clear stages and deliverables make progress easier to monitor;
- documentation helps communicate requirements and design;
- suitable when requirements are stable and well understood;
- easier to plan costs, resources and deadlines at the beginning;
- each stage has defined outputs that can be reviewed.

### Drawbacks

- difficult and expensive to make changes after a stage is completed;
- users may not see a working system until late in development;
- misunderstandings in the requirements may only become obvious during testing;
- testing occurs relatively late, so major problems may require substantial rework.

### When is Waterfall suitable?

It may be suitable when:
- requirements are clear and unlikely to change;
- the project is well understood;
- formal documentation and stage approval are important;
- the team can plan the work in advance.

Do not simply write “Waterfall is good for simple projects”. Explain the relevant requirement stability, documentation or planning need.

## 2.2 Iterative model

The **Iterative model** develops the system through repeated cycles. Each cycle produces a version that can be reviewed, tested and improved.

```mermaid
flowchart TD
    A[Plan and analyse] --> B[Design]
    B --> C[Develop]
    C --> D[Test and review]
    D --> E{More improvement needed?}
    E -- Yes --> A
    E -- No --> F[Final release]
```

### Main characteristics

- development occurs in repeated cycles;
- an early version is produced and evaluated;
- feedback is used to improve later versions;
- requirements and design can be refined;
- testing and evaluation happen throughout development.

### Benefits

- users can provide feedback before the whole system is complete;
- problems can be identified earlier;
- changing requirements can be accommodated more easily than in a strict Waterfall approach;
- a working version may be available earlier;
- the system can be improved gradually.

### Drawbacks

- repeated cycles may increase development time or cost;
- repeated changes can make the project harder to manage;
- requirements may continue expanding, causing scope creep;
- documentation or overall design may become inconsistent if changes are not controlled;
- the final completion date may be harder to predict.

### When is Iterative suitable?

It may be suitable when:
- requirements are likely to change;
- user feedback is important;
- the system can be developed in useful parts;
- the team wants to evaluate and refine working versions.

## 2.3 Rapid Application Development (RAD)

**Rapid Application Development (RAD)** focuses on producing working versions quickly, using prototypes, frequent user involvement, time-limited development cycles and reusable components.

RAD is related to iterative development, but it places particular emphasis on rapid prototyping and speed.

### Main characteristics

- prototypes are produced quickly;
- users are closely involved and provide frequent feedback;
- development is organised into short, time-limited cycles;
- reusable components and development tools may speed up implementation;
- the design can be refined as users evaluate prototypes.

A simplified RAD cycle is:

```mermaid
flowchart TD
    A[Agree key requirements] --> B[Build a rapid prototype]
    B --> C[User evaluates prototype]
    C --> D[Refine and develop]
    D --> B
    D --> E[Release when requirements are met]
```

The short feedback cycle is central to RAD. The diagram is a simplified learning model; real RAD projects may organise their phases differently.

### Benefits

- working prototypes can be produced quickly;
- users can see and evaluate the system early;
- feedback can reveal misunderstandings before full implementation;
- reusable components may reduce development time;
- changes can be incorporated during development.

### Drawbacks

- requires regular access to users who can provide feedback;
- depends on skilled developers and suitable tools;
- repeated prototype changes may create integration or documentation problems;
- may be unsuitable where requirements are highly complex, safety-critical or difficult to prototype;
- speed may be prioritised at the expense of careful long-term design if the process is poorly managed.

### When is RAD suitable?

It may be suitable when:
- a working prototype is valuable;
- users can participate frequently;
- the project needs a quick result;
- parts of the system can be built using reusable components;
- requirements can be refined through feedback.

## 2.4 Compare the three models

| Feature | Waterfall | Iterative | RAD |
|---|---|---|---|
| Development pattern | Sequential stages | Repeated cycles | Rapid, time-limited prototype cycles |
| User feedback | Often concentrated early and at review points | Used to refine each version | Frequent and central to prototyping |
| Changing requirements | Difficult after a stage is complete | More flexible | Designed to accommodate feedback and change quickly |
| Working versions | Often later | Produced and improved over cycles | Prototypes produced quickly |
| Main strength | Structure, planning and documentation | Gradual refinement and adaptability | Speed and early user evaluation |
| Main weakness | Late changes can be expensive | Repeated cycles can increase time and complexity | Requires user availability and skilled rapid development |

## 2.5 Choosing a life cycle model

A suitable model depends on the project. Different projects have different constraints, so no single life cycle model is best for every project.

Consider:
- how stable the requirements are;
- how complex the system is;
- how much user involvement is available;
- how quickly a working version is needed;
- the team's skills and size;
- the budget and timescale;
- how much documentation and formal approval are required;
- how risky or critical the system is.

### How to justify a model in an exam

Use this structure:

1. Identify a fact from the scenario.
2. Link it to a characteristic of the model.
3. Explain why that characteristic helps or creates a problem.

Example:

> An iterative model is suitable because the customer expects requirements to change after seeing early versions. The system can be developed in cycles, and feedback from each version can be used to improve the next one.

A weak answer would be:

> Iterative is good because it is flexible.

The stronger answer connects flexibility to the actual scenario.

**Common exam trap:** if asked why different development life cycles are needed, explain how project constraints differ (for example, stable or changing requirements, the need for rapid prototypes, available user involvement, risk, budget or timescale). Do not answer only with generic benefits of having a life cycle, such as organising work or supporting testing.

---

# 3. Structure charts

## 3.1 What is a structure chart?

A **structure chart** is a diagram that shows how a problem is divided into modules and how those modules relate to one another.

It shows:
- the overall module hierarchy;
- which modules call or depend on other modules;
- how a large task is decomposed into smaller tasks;
- parameters or data passed between modules;
- repetition where a module is called repeatedly, if shown by the chart's notation.

A structure chart is a design tool. It is not a flowchart.

### Reading and drawing structure-chart notation

Recent Cambridge Paper 2 questions use specific symbols in addition to the module hierarchy. Learn what each symbol communicates:

| Notation | Meaning |
|---|---|
| Rectangle | One module, labelled with its name |
| Connecting line | The parent module calls the connected child module |
| Diamond on a branching connection | Selection: only one of the alternative modules is called, according to a condition |
| Curved arrow showing a repeated sequence | Iteration: the calling module repeats the indicated module call or sequence |
| Open-circle arrow on a connection | A data parameter or returned data value; the arrow shows the direction of transfer |
| Filled-circle arrow on a connection | A control/flag parameter or value, commonly a BOOLEAN value; the arrow shows its direction |

**Selection is not the same as repetition.** If a question says a module calls *either* ModuleX or ModuleY, show a selection diamond above the alternatives. Do not draw the two modules as if both are always called. Cambridge's June 2023 Paper 21 examiner report specifically noted that many candidates omitted this selection symbol.

Parameter arrows must be labelled with the exact data item named in the question. An arrow pointing down to a child module shows data being passed to it; an arrow pointing back up shows a value being returned to the calling module. A filled marker identifies a control/flag value rather than an ordinary data value.

A simplified selection example is:

```text
             [CalculateCost]
                    |
                   ◇
                 /   \
       [ApplyDiscount] [KeepStandardPrice]
```

The diamond means that only one of the two lower modules is selected for a particular call. The rectangles are modules; the connecting lines show the calling relationship. In a full exam answer, also add every parameter/return marker required by the scenario.

**Evidence boundary:** the symbol meanings above are based on Cambridge Paper 2 structure-chart questions and their mark schemes (including 9618/21/M/J/23 and 9618/22/O/N/23), not on the pseudocode guide. The exact labels, branches and data directions must always follow the question.

## 3.2 Structure chart versus flowchart

| Structure chart | Flowchart |
|---|---|
| Shows module hierarchy and relationships | Shows the sequence and control flow of an algorithm |
| Decomposes a system into sub-tasks | Shows steps, decisions, loops and inputs/outputs |
| Shows module interfaces and parameters | Shows how the algorithm executes |
| A box represents a module | A symbol represents an algorithm action or decision |

Do not draw a flowchart when the question asks for a structure chart.

## 3.3 Reading a simple structure chart

A simple hierarchy may look like this:

```text
                 Main
              /        \
        GetInput       Process
                         |
                      ProduceReport
```

- Main is the top-level module.
- GetInput and Process are modules called by Main.
- ProduceReport is a submodule called by Process.
- The chart communicates the organisation of the program, not the detailed statements inside each module.

## 3.4 Decomposing a problem into modules

Suppose a library program must:
- read loan details;
- check whether a book is available;
- update the loan record;
- produce a report.

A possible structure is:

```mermaid
flowchart TD
    A[LibrarySystem] --> B[ReadLoanDetails]
    A --> C[CheckAvailability]
    A --> D[UpdateLoan]
    A --> E[ProduceReport]
```

This diagram is a simplified module hierarchy. In an examination structure chart, use the required chart notation and show the module relationships and parameters.

### Good module decomposition

Each module should have a clear responsibility.

Examples:
- ReadLoanDetails obtains the required input.
- CheckAvailability determines whether the book can be loaned.
- UpdateLoan changes the stored data.
- ProduceReport creates the required output.

Avoid modules with vague names such as DoEverything.

## 3.5 Parameters shown on a structure chart

A parameter is data passed to a module so that it can perform its task.

A structure chart may show:
- the module name;
- the names of parameters passed to it;
- the direction in which data is passed;
- whether a module returns a value or updates data, where indicated by the chart's notation.

When reading a chart:
1. Identify the calling module.
2. Identify the called module.
3. Read the parameter labels exactly.
4. Follow the arrow or notation to determine the direction of the data.
5. Use the parameter names and data types when writing the module header.

For example, if `Main` calls `CalculateTotal` and passes `Quantity : INTEGER` and `UnitPrice : REAL`, those values are inputs to the called module. If the module returns `Total : REAL`, the calling module receives that result and can assign it to a variable. The chart's labels and arrow directions—not assumptions about the module name—determine what is passed and returned.

Do not invent parameters that are not required by the module's task or shown by the question.

## 3.6 Curved arrow — repetition

In the structure-chart notation used in recent Paper 2 questions, a curved arrow indicates repetition.

It means the calling module repeatedly invokes the named modules in the order shown.

For example, if a module must repeatedly:
1. read an item;
2. validate it;
3. store it;

the chart may show the relevant repeated module calls using the curved-arrow notation.

**Exam technique:** if asked what the curved arrow means, state that the calling module repeatedly calls the indicated module(s) in the shown order. Do not describe it as a data-flow arrow or as a decision branch.

## 3.7 Deriving procedure and function headers from a structure chart

A module may correspond to a procedure or function.

Example module requirements:
- module name: CalculateTotal;
- input parameters: Quantity (INTEGER), UnitPrice (REAL);
- returned value: REAL.

A suitable function header is:

```text
FUNCTION CalculateTotal(Quantity : INTEGER, UnitPrice : REAL) RETURNS REAL
```

If the module performs an action and does not return a value, a procedure header is suitable:

```text
PROCEDURE DisplayTotal(Total : REAL)
```

If a parameter must be changed by the module, use BYREF where required by the design.

The header should match:
- module name;
- parameter names;
- parameter data types;
- parameter passing method where specified;
- return type for a function.

## 3.8 Deriving pseudocode from a structure chart

A useful method:

1. Start with the top-level module.
2. Identify the modules it calls.
3. Define each module using the correct procedure or function header.
4. Use the structure-chart parameters as the module parameters.
5. Write the main algorithm so that it calls the modules in the shown order.
6. If the chart shows repetition, represent the repeated calls using an appropriate loop.
7. Use a function call in an expression if a module returns a value.

The structure chart does not normally provide every algorithm statement. You may need to design the internal logic from the scenario.

---

# 4. State-transition diagrams

## 4.1 What is a state-transition diagram?

A **state-transition diagram** documents how a system changes from one state to another when an event occurs.

It shows:
- the possible states of a system;
- the events that cause transitions;
- the direction of each transition.

A state-transition diagram is useful when a system behaves differently depending on its current state.

## 4.2 State versus event

This distinction is important.

- A **state** describes the current condition or mode of the system.
- An **event** is something that happens and may cause the system to change state.
- A **transition** is the change from one state to another.

Example: a library loan item.

Possible states:
- Available
- OnLoan
- Overdue

Possible events:
- Book borrowed
- Due date reached
- Book returned

"OnLoan" is a state. "Book returned" is an event.

Do not label an event as a state.

## 4.3 Example state-transition diagram

```mermaid
stateDiagram-v2
    [*] --> Available
    Available --> OnLoan: Borrow request / Loan confirmed
    OnLoan --> Available: Return on time / Loan closed
    OnLoan --> Overdue: Due date reached / Mark overdue
    Overdue --> Available: Return book / Loan closed
```

The initial arrow from the start marker identifies the system's starting state. Each later arrow shows the direction of a transition. The label gives the input or event that triggers the transition and, where the scenario specifies it, the resulting output or system action. Keep the label close to its arrow and use the input/output format requested by the question.

## 4.4 Reading a state-transition diagram

To interpret a diagram:

1. Identify all states.
2. Identify each event written on a transition arrow.
3. Follow the arrow direction.
4. State the new state after the event.
5. Check that every required transition is represented.

A question may ask you to identify states and events from a scenario, complete a diagram or explain what happens after a particular event.

## 4.5 Constructing a state-transition diagram

A systematic approach:

1. Read the scenario and identify the different conditions the system can be in.
2. Name each state using a noun or condition, not an action.
3. Identify the events that cause a change.
4. Draw an arrow from the current state to the new state.
5. Label the arrow with the event.
6. Check that the diagram includes all required transitions and does not contain unrelated states or events.

### Common state-transition mistakes

- Naming an action as a state.
- Naming a state as an event.
- Reversing the direction of an arrow.
- Omitting a required transition.
- Adding states that are not relevant to the scenario.
- Repeating an event as if it were a separate state.
- Drawing a flowchart instead of a state-transition diagram.

---

# 5. Errors and debugging

## 5.1 What is an error?

An error is a fault in a program that may cause it to fail, behave incorrectly or produce an unintended result.

The syllabus requires three main error types:
- syntax errors;
- logic errors;
- run-time errors.

## 5.2 Syntax errors

A **syntax error** occurs when a statement does not follow the rules of the programming language or pseudocode notation.

Examples:
- misspelling a keyword;
- missing ENDIF;
- using an incorrect function name;
- missing brackets or quotation marks;
- using an invalid declaration.

A syntax error may be detected by a compiler, interpreter or syntax checker before the program can execute correctly.

## 5.3 Logic errors

A **logic error** occurs when the program runs but does not produce the intended result.

Examples:
- using `>` instead of `>=` for a boundary condition;
- calculating an average using the wrong divisor;
- using the wrong Boolean operator;
- updating a counter in the wrong branch;
- stopping a loop too early or too late.

Logic errors can be difficult to find because the program may run without reporting an error.

## 5.4 Run-time errors

A **run-time error** occurs while the program is executing.

Examples:
- attempting to divide by zero;
- accessing an array index outside its bounds;
- attempting to read a file that is not available;
- using an invalid operation on a value;
- attempting an operation that the system cannot complete.

A run-time error may cause the program to stop or fail during execution.

## 5.5 Compare the three error types

| Error type | What happens? | Example |
|---|---|---|
| Syntax | Statement breaks language rules | Missing ENDIF |
| Logic | Program runs but gives the wrong result | Incorrect comparison operator |
| Run-time | Error occurs while executing | Array index outside its bounds |

## 5.6 A systematic debugging process

Debugging is the process of locating, identifying and correcting faults.

A systematic approach:

1. Reproduce the problem using the same input or situation.
2. Identify the part of the program where the unexpected result occurs.
3. Trace the relevant variables and conditions.
4. Decide whether the fault is syntax, logic or run-time.
5. Correct the underlying cause.
6. Run the original test again.
7. Run additional tests to check that the correction has not caused another problem.

Do not change random statements without first identifying the cause.

## 5.7 Dry run and walkthrough

Both methods involve examining an algorithm carefully, but their emphasis differs.

### Dry run

A **dry run** manually executes the algorithm using selected test data.

- follow each statement in order;
- update variable values;
- record changes in a trace table;
- check the final output against the expected result.

A dry run is useful for tracing loops, conditions, counters, totals and array operations.

### Walkthrough

A **walkthrough** is a systematic manual review of an algorithm or program, often carried out by the developer and other reviewers.

- follow the logic step by step;
- ask what each statement is intended to do;
- identify possible faults or missing cases;
- discuss whether the algorithm meets the requirements.

A dry run focuses on manually tracing execution with data. A walkthrough focuses on reviewing the logic and design step by step.

## 5.8 Locating and correcting errors

Identifying an error type is only the first step. You must also locate the cause and make a correction that preserves the intended behaviour.

### Syntax error example

Incorrect:

```text
IF Score >= 50 THEN
    OUTPUT "Pass"
```

The IF statement is not closed. Add the missing `ENDIF`:

```text
IF Score >= 50 THEN
    OUTPUT "Pass"
ENDIF
```

### Logic error example

A program calculates the average of `Count` values. The divisor must be the number of values, not one more than that number.

Incorrect:

```text
Average ← Total / (Count + 1)
```

Correct:

```text
Average ← Total / Count
```

This assumes `Count` is greater than zero; the program should validate or handle the zero-count case if it is possible.

### Run-time error example

An array is declared with indices 1 to 5. A loop that accesses index 0 or 6 goes outside the valid bounds.

Incorrect:

```text
DECLARE Index : INTEGER
FOR Index ← 0 TO 5
    OUTPUT Values[Index]
NEXT Index
```

Correct for this array:

```text
FOR Index ← 1 TO 5
    OUTPUT Values[Index]
NEXT Index
```

The correction must match the array's actual declared bounds. Do not blindly change every loop to start at 1; first check the declaration.

## 5.9 Exposing and avoiding faults

A fault is a defect in the design or program. Testing and review help expose faults; careful development practices help prevent them.

Ways to reduce the chance of faults include:
- clarify and check the requirements before coding;
- design the algorithm and module interfaces before implementation;
- use meaningful identifiers, suitable data types and consistent pseudocode conventions;
- initialise variables before using them;
- validate input and check array bounds and other constraints;
- keep modules focused so that each has a clear responsibility;
- review code and algorithms with a walkthrough;
- test changes and repeat relevant tests after amendments.

Ways to expose faults include:
- dry runs and trace tables to follow values through an algorithm;
- walkthroughs and code reviews to identify missing or incorrect logic;
- syntax checking to detect invalid statements;
- white-box tests to exercise internal branches and paths;
- black-box tests using normal, abnormal and boundary data;
- integration tests to reveal faults in module interactions.

No single method finds every fault. Use several suitable methods and choose test data that targets the conditions in the specification.

---

# 6. Testing methods

## 6.1 Why is testing needed?

Testing is used to expose faults and check whether a system meets its requirements.

Testing can:
- identify incorrect outputs;
- expose missing or incorrect logic;
- check how modules interact;
- check whether the system works with valid and invalid data;
- provide evidence that requirements have been met.

Testing cannot prove that a program has no faults, but systematic testing can reduce the risk of faults remaining.

## 6.2 White-box testing

**White-box testing** examines the internal structure or logic of the program.

The tester has knowledge of the code or design.

It may check:
- individual statements;
- branches and conditions;
- loop behaviour;
- different paths through the program;
- whether important parts of the code have been executed.

Example: testing both the TRUE and FALSE branches of an IF statement.

## 6.3 Black-box testing

**Black-box testing** checks the program using its inputs and outputs without examining the internal code.

The tester uses the requirements or specification to decide:
- what input to supply;
- what output is expected;
- whether the actual output is correct.

Example: entering a valid membership number and checking that the program returns the correct membership status.

## 6.4 White-box versus black-box testing

| White-box | Black-box |
|---|---|
| Tests internal logic and structure | Tests behaviour against requirements |
| Tester knows the code/design | Tester does not need to know the internal code |
| May check branches, loops and paths | Checks inputs and expected outputs |
| Example: execute both branches of an IF | Example: test valid and invalid user inputs |

## 6.5 Integration testing

**Integration testing** tests whether two or more modules work correctly when combined.

It checks:
- whether modules communicate correctly;
- whether data is passed correctly;
- whether the output from one module is suitable for the next;
- whether the combined system behaves as expected.

A module may work correctly on its own but fail when combined with another module because of an incorrect interface or parameter.

## 6.6 Stub

A **stub** is a simple dummy module used temporarily in place of a module that is unfinished, unavailable or not working.

A stub may:
- return a fixed expected value;
- output a message showing that it has been called;
- provide a predictable response so that the rest of the system can be tested.

Example:

A program has modules A, B and C. Module B is not ready. A stub for B can return a suitable test value so that A and C can be tested with the expected interaction.

A stub is not the finished implementation. It is a temporary replacement used to allow testing to continue.

## 6.7 Alpha testing

**Alpha testing** is testing carried out internally, usually at the developer's site, before the software is released more widely.

It may be carried out by:
- developers;
- internal testers;
- selected users working with the development team.

Its purpose is to identify faults before the software is provided to external beta testers or customers.

## 6.8 Beta testing

**Beta testing** is testing by selected external users in a real or realistic environment before final release.

It helps identify:
- faults that were not found during internal testing;
- usability problems;
- issues caused by different users or environments;
- unexpected ways the system is used.

Feedback from beta testers can be used to make final changes.

## 6.9 Acceptance testing

**Acceptance testing** is testing carried out by the customer or intended user to decide whether the system meets the agreed requirements and is acceptable.

It is used to determine whether the system is ready to be accepted.

### Alpha, beta and acceptance testing

| Method | Who? | Where / when? | Main purpose |
|---|---|---|---|
| Alpha | Developer/internal testers or selected internal users | In-house, before external release | Find faults internally |
| Beta | Selected external users | Real or realistic user environment, before final release | Gather real-user feedback and expose remaining faults |
| Acceptance | Customer or intended user | After the system is sufficiently complete for acceptance | Decide whether requirements are met and the system can be accepted |

Do not confuse acceptance testing with beta testing. Beta testing gathers external user feedback; acceptance testing is the customer's decision about whether the system meets its requirements.

---

# 7. Test strategy and test plan

## 7.1 Test strategy

A **test strategy** describes the overall approach to testing a system.

It is high-level and explains how testing will be organised. It helps ensure that important areas are covered, responsibilities and resources are planned, and testing is carried out consistently rather than ad hoc.

A strategy may include:
- scope and objectives of testing;
- which testing methods or levels will be used;
- which modules or features will be tested;
- responsibilities and roles;
- resources and test environment;
- schedule or order of testing;
- risks and priorities;
- criteria for starting or completing a testing stage.

The exact contents depend on the project.

## 7.2 Test plan

A **test plan** describes the specific tests that will be carried out.

It helps testers repeat tests, compare actual results with expected results, record faults and provide evidence that requirements have been checked.

It may include:
- test case or test identifier;
- requirement or feature being tested;
- test data/input;
- expected result;
- actual result;
- pass/fail outcome;
- tester or date;
- notes about faults found and retesting.

A test plan makes the tests repeatable and allows actual results to be compared with expected results.

**Important timing distinction:**
- Before testing, define the test data and the expected result from the specification.
- When the program is run, record the actual result.
- Compare actual with expected and record Pass or Fail.
- If a fault is corrected, repeat the relevant tests (regression testing) and update the recorded results.

Do not invent an actual result before the test has been performed. An expected result is what *should* happen; an actual result is what *did* happen.

## 7.3 Strategy versus plan

| Test strategy | Test plan |
|---|---|
| Overall approach | Specific test cases |
| High-level | Detailed |
| Explains what areas and methods will be tested and how testing is organised | Records test data, expected results, actual results and pass/fail outcomes |
| May identify roles, resources, environment and priorities | May identify test IDs, inputs, outputs, tester and date |

### Example

A strategy might state:

> The system will use black-box testing for user requirements, white-box testing for important branches, and integration testing for the payment and order modules.

A test plan might contain:

| Test ID | Input | Expected result | Actual result | Pass/fail |
|---|---|---|---|---|
| T01 | Valid order quantity 3 | Order accepted | Order accepted | Pass |
| T02 | Quantity 0 | Error message | Error message | Pass |
| T03 | Quantity 101 when maximum is 100 | Error message | Order accepted | Fail |

The strategy describes the overall approach. The plan records the actual tests and their results.

---

# 8. Test data

## 8.1 Why is test data important?

Test data is the input supplied to a program during testing.

Good test data should check whether the program:
- accepts valid input;
- rejects invalid input;
- handles boundary values correctly;
- produces the expected output.

A test should be chosen for a reason. Random values may fail to test the important conditions.

The current syllabus names:
- normal data;
- abnormal data;
- extreme/boundary data.

## 8.2 Normal test data

**Normal data** is valid input that the program is expected to accept.

Example: a program accepts an age from 1 to 120.

Normal test data could be:
- 25;
- 42;
- 67.

These values are valid and within the permitted range.

## 8.3 Abnormal test data

**Abnormal data** is invalid input that the program should reject or handle safely.

Examples:
- a value outside the allowed range;
- the wrong data type;
- an invalid format;
- a missing value;
- a value that violates a validation rule.

For the age range 1 to 120:
- 0 is abnormal;
- 121 is abnormal;
- a text value such as "hello" is abnormal if an INTEGER is required.

## 8.4 Extreme and boundary test data

These terms are related, but they are not identical.

**Extreme test data** uses valid values at the lowest or highest end of the permitted range.

**Boundary test data** checks values at, just inside or just outside a point where the program's acceptance decision changes. Boundary testing checks that the program handles the limit and the values immediately around it correctly.

For a valid age range of 1 to 120:

- 1 is the lowest valid value: it is both extreme and an exact lower-boundary value.
- 120 is the highest valid value: it is both extreme and an exact upper-boundary value.
- 2 and 119 are just inside the limits and can be used as boundary-adjacent values.
- 0 and 121 are just outside the limits. They are abnormal values and are also useful for testing the boundaries.

**Important overlap:** an exact endpoint can be described as normal because it is valid, and as extreme/boundary because it is at the edge of the permitted range. Cambridge mark schemes may accept more than one of these labels for a valid endpoint. Use the terminology requested by the question, and make sure the expected result is correct.

Do not assume that every theoretically invalid value can occur in the scenario. For example, if a sensor cannot produce a negative reading, a negative number is not suitable test data for that sensor.

## 8.5 Example test-data table

Suppose a program accepts an INTEGER score from 0 to 100 inclusive.

| Test type | Test data | Expected result | Reason |
|---|---:|---|---|
| Normal | 55 | Accepted | Valid value inside the range |
| Normal | 83 | Accepted | Another valid value |
| Extreme / boundary | 0 | Accepted | Lowest valid value and exact lower limit |
| Extreme / boundary | 100 | Accepted | Highest valid value and exact upper limit |
| Abnormal | -1 | Rejected | Below the permitted range |
| Abnormal | 101 | Rejected | Above the permitted range |
| Abnormal | "ABC" | Rejected | Wrong data type |

A test plan should state the expected result, not only the input.

## 8.6 Isolating one validation rule

If a question asks for invalid test data for a particular rule, the test should fail that rule while satisfying the other rules.

Example: a password must:
- contain 8 to 12 characters;
- begin with an uppercase letter;
- contain at least one digit.

To test the length rule:
- use a password that begins with an uppercase letter;
- include a digit;
- make the length invalid.

Do not also make the first character lowercase. That would violate two rules and make it unclear which validation rule the test is checking.

### Exam technique

For every test-data example:
1. identify the exact rule being tested;
2. choose input that tests that rule;
3. make sure other rules are satisfied unless the question asks otherwise;
4. state the expected result;
5. explain why the input is normal, abnormal or boundary data.

---

# 9. Maintenance

## 9.1 Why is maintenance needed?

After a system is released, it may need changes because:
- faults are discovered;
- hardware or software environments change;
- user requirements change;
- new features are requested;
- performance or usability can be improved.

Maintenance keeps a system useful and reliable after its initial release.

The current syllabus names three types:
- corrective;
- adaptive;
- perfective.

## 9.2 Corrective maintenance

**Corrective maintenance** fixes faults or errors found in an existing system.

Examples:
- correct an incorrect calculation;
- fix a program crash;
- correct a report that displays the wrong value;
- fix a validation condition that accepts invalid data.

The purpose is to correct a problem.

## 9.3 Adaptive maintenance

**Adaptive maintenance** changes a system so that it continues to work in a changed environment.

Examples:
- adapt software to a new operating system;
- change the system to work with new hardware;
- update the software after a change in an external service or interface;
- adapt to changed legal or organisational requirements.

The purpose is to keep the system working when its environment changes.

## 9.4 Perfective maintenance

**Perfective maintenance** improves or enhances an existing system.

Examples:
- add a new report or search feature;
- improve performance;
- make the interface easier to use;
- enhance an existing feature;
- improve the way information is displayed.

The purpose is to improve the system, rather than simply correct a fault or adapt to a changed environment.

## 9.5 Compare the maintenance types

| Type | Main purpose | Example |
|---|---|---|
| Corrective | Fix a fault | Correct a calculation that produces the wrong total |
| Adaptive | Work in a changed environment | Update software to support a new operating system |
| Perfective | Improve or enhance the system | Add a new reporting feature or improve performance |

### How to classify maintenance in an exam

Ask what caused the change:

- Is a fault being fixed? Corrective.
- Has the environment changed? Adaptive.
- Is the system being improved or given additional functionality? Perfective.

Do not classify every new feature as adaptive. A new feature requested to improve the system is usually perfective unless it is specifically required to adapt to an environmental change.

---

# 10. Analysing and amending an existing program

The syllabus requires you to analyse an existing program and make amendments to enhance its functionality.

This means you may be given an existing algorithm or pseudocode and asked to understand it, change it or add a feature.

## 10.1 A safe method for amending a program

1. Read the requirement carefully.
2. Identify what the existing program currently does.
3. Identify the variables, data structures and modules involved.
4. Trace the relevant part of the program.
5. Identify where the new behaviour should be added.
6. Make the smallest suitable change.
7. Check that existing functionality is preserved.
8. Test the changed feature with normal, abnormal and boundary data as appropriate.
9. Re-test related features to check that the change has not introduced another fault.

## 10.2 Example: add a discount feature

Existing program:

```text
Total ← Quantity * UnitPrice
OUTPUT Total
```

New requirement:

- if the customer is a member, apply a 10% discount;
- otherwise, charge the original total.

Amended pseudocode:

```text
Total ← Quantity * UnitPrice

IF IsMember = TRUE THEN
    Total ← Total * 0.9
ENDIF

OUTPUT Total
```

The amendment:
- keeps the original calculation;
- adds a selection condition;
- changes the total only for members;
- preserves the output statement.

Testing should include both members and non-members, as well as values that exercise any relevant boundaries.

## 10.3 Regression testing

After a change, re-test related parts of the program to check that previously working functionality still works.

This is commonly called **regression testing**.

Even if the new feature works, the change may have affected another part of the system.

---

# 11. Common mistakes and exam technique

## 11.1 Life cycle models and stages

- Do not describe Waterfall as a series of repeated prototypes; that is more closely associated with Iterative/RAD.
- Do not claim Waterfall is flexible when requirements change.
- Do not confuse the analysis stage with design.
- Producing a structure chart is a design activity.
- Using an IDE while writing code is a coding activity.
- Adapting software to new hardware or an operating system is maintenance.
- Customer acceptance testing is not the same as beta testing.
- When comparing models, connect each advantage or disadvantage to the scenario.
- If asked why different life-cycle models are needed, explain how different constraints (such as stable requirements, changing requirements or rapid prototyping) make different models suitable. Do not merely list generic benefits of having a life cycle.

## 11.2 Structure charts

- Do not confuse a structure chart with a flowchart.
- Use meaningful module names.
- Include parameters and data types where required.
- Match procedure/function headers to the chart.
- Use a selection diamond when the caller chooses one of several alternative modules.
- Interpret the curved arrow as repetition where that notation is shown.
- Follow open-circle data and filled-circle control/flag markers, including arrow direction.
- Do not invent parameters or modules not supported by the chart or scenario.

## 11.3 State-transition diagrams

- A state is a system condition; an event triggers a transition.
- Label transitions with events.
- Follow the arrow direction.
- Include all required transitions.
- Do not add irrelevant states or events.
- Represent each distinct state once; several events or table rows may lead to the same next state. Do not duplicate a state merely to make every transition row look separate.

## 11.4 Testing

- A dry run manually traces an algorithm using test data.
- A walkthrough is a structured review of the logic.
- White-box testing examines internal logic; black-box testing checks input/output against requirements.
- Integration testing checks modules working together.
- A stub is a dummy replacement module, not the finished module.
- A stub stands in for an unfinished module so the calling module can be tested; it should produce a known or expected result.
- It is not itself a test of the whole program. Do not confuse stub testing with integration testing. Do not confuse stub testing with integration testing.
- Alpha testing is internal; beta testing uses selected external users; acceptance testing is the customer's decision.
- A test strategy is high-level; a test plan contains specific tests and results.
- Do not only name a testing method; explain what it checks and why it is suitable for the scenario.
- Test data must be chosen to test the required rule.
- If asked for test values, give specific values rather than a range.
- Use the technical labels normal, abnormal and extreme/boundary accurately; words such as low, high or limit do not replace the syllabus terminology.
- Respect the scenario's constraints. If a sensor cannot read a negative value, a negative test input is not a valid test of that sensor's accepted range.
- When testing one validation rule, avoid violating several other rules at the same time.

## 11.5 Maintenance

- Corrective = fix a fault.
- Adaptive = respond to a changed environment or requirement.
- Perfective = improve or enhance the system.
- Do not call a bug fix adaptive or a requested feature perfective unless the scenario supports that classification.
- Explain the reason for the change, not just the category name.

---

# 12. Original exam-style practice

These questions are original practice for Section 12. They are not copied from Cambridge examination papers. Suggested marks are practice guidance.

## Question 1 — Purpose of a life cycle [3]

State three reasons why a program development life cycle is used.

<details>
<summary>Suggested answer and marking guidance</summary>

Any three:
- organises development into stages;
- helps identify requirements before design and coding;
- provides a plan for time, resources and responsibilities;
- supports quality through testing and review;
- helps manage risks and changes;
- provides documentation and clear deliverables.

</details>

## Question 2 — Identify the stage [5]

For each activity, identify the most suitable life cycle stage.

(a) Interview users to identify their requirements. [1]  
(b) Produce a structure chart. [1]  
(c) Use an IDE to write a procedure. [1]  
(d) Run test data and compare actual with expected output. [1]  
(e) Adapt the system for a new operating system. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Analysis.  
(b) Design.  
(c) Coding.  
(d) Testing.  
(e) Maintenance.

</details>

## Question 3 — Feasibility study [4]

Explain two factors that may be considered during a feasibility study.

<details>
<summary>Suggested answer and marking guidance</summary>

Any two explained factors, for example:
- Technical feasibility: whether suitable hardware, software and skills are available.
- Economic feasibility: whether the expected benefits justify the development and running costs.
- Operational feasibility: whether the system can work within the organisation and be accepted by users.
- Time feasibility: whether it can be completed within the required timescale.

</details>

## Question 4 — Waterfall model [4]

State two benefits and two drawbacks of the Waterfall model.

<details>
<summary>Suggested answer and marking guidance</summary>

Benefits:
- clearly defined stages make progress easier to monitor;
- documentation and stage outputs help with planning and communication;
- suitable when requirements are stable.

Drawbacks:
- changes after a stage is completed can be difficult and expensive;
- users may not see a working system until late;
- testing occurs relatively late, so faults may require substantial rework.

</details>

## Question 5 — Choose a life cycle model [4]

A customer is unsure exactly what features are required and wants to review working versions before deciding what to add.

Choose a suitable life cycle model and justify your answer.

<details>
<summary>Suggested answer and marking guidance</summary>

One suitable choice is the **Iterative model**. It produces working versions in repeated cycles, so the customer can review each version and give feedback. That feedback can be used to refine the requirements and improve the next version.

RAD could also be justified if the answer focuses on its rapid prototypes, time-limited development cycles and intensive user involvement, which allow the customer to evaluate features quickly.

In an examination, choose one model and justify it using the scenario. Do not simply list two models without explaining why the chosen model fits.

</details>

## Question 6 — Compare Iterative and RAD [4]

Give two differences between Iterative development and RAD.

<details>
<summary>Suggested answer and marking guidance</summary>

- Iterative development is a broad approach that builds and refines a system through repeated cycles; RAD is a more specifically organised approach centred on rapid development and delivery.
- RAD places particular emphasis on rapid prototyping, time-boxed development and intensive user involvement. Iterative development also uses feedback, so do not claim that feedback belongs only to RAD.
- RAD may make deliberate use of reusable components and rapid-development tools to shorten development time; these are not defining requirements of every iterative process.

</details>

## Question 7 — Structure chart purpose [3]

Explain the purpose of a structure chart and give two types of information it can show.

<details>
<summary>Suggested answer and marking guidance</summary>

A structure chart shows how a problem is decomposed into modules and how the modules relate.

It can show:
- module hierarchy and which modules call other modules;
- selection relationships, where one of several alternative modules is chosen;
- parameters and return values, including their direction;
- repeated module calls where the notation indicates repetition.

</details>

## Question 8 — Curved arrow [2]

A structure chart contains a curved arrow next to a sequence of module calls.

Explain what the curved arrow indicates.

<details>
<summary>Suggested answer and marking guidance</summary>

It indicates repetition: the calling module repeatedly invokes the named modules in the order shown.

</details>

## Question 9 — Module header [4]

A structure chart specifies a module called CalculateFine. It receives:
- DaysLate : INTEGER
- DailyRate : REAL

It returns a REAL value.

Write a suitable function header.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
FUNCTION CalculateFine(DaysLate : INTEGER, DailyRate : REAL) RETURNS REAL
```

The header includes the correct module name, parameter names and types, and return type.

</details>

## Question 10 — State versus event [4]

A security system has the following labels:
- Armed
- Disarmed
- Alarm activated
- Correct code entered

Identify the two states and the two events.

<details>
<summary>Suggested answer and marking guidance</summary>

States:
- Armed
- Disarmed

Events:
- Alarm activated
- Correct code entered

A state describes the system's condition; an event is something that happens and may cause a transition.

</details>

## Question 11 — State-transition diagram [4]

A door system can be Locked or Unlocked.
- Entering the correct code changes Locked to Unlocked.
- Pressing the lock button changes Unlocked to Locked.

State the two transitions, including their events.

<details>
<summary>Suggested answer and marking guidance</summary>

- Locked → Unlocked, event: correct code entered.
- Unlocked → Locked, event: lock button pressed.

The arrow direction must match the change of state.

</details>

## Question 12 — Identify and correct error types [9]

For each situation, identify the error type and give a suitable correction.

(a) An IF statement is missing `ENDIF`. [3]  
(b) A program calculates an average using `Total / (Count + 1)` when `Count` is the number of values. [3]  
(c) An array is declared with bounds 1 to 5, but a loop accesses indices 0 to 5. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) **Syntax error.** The IF structure is incomplete because its required closing keyword is missing. Add `ENDIF` to close the IF statement.

(b) **Logic error.** The program can execute, but the average is calculated incorrectly because `Count + 1` is not the number of values. Divide by `Count` instead, after ensuring `Count` is greater than zero.

(c) **Run-time error.** The loop attempts to access index 0, which is outside the declared array bounds of 1 to 5. Change the loop to use indices 1 to 5.

</details>

## Question 13 — Dry run [4]

Explain how a dry run can help identify a logic error.

<details>
<summary>Suggested answer and marking guidance</summary>

- The algorithm is manually followed using selected test data.
- Variable values are recorded as each statement executes.
- The final result is compared with the expected result.
- The trace can reveal where a variable or condition produces an incorrect value.

</details>

## Question 14 — White-box and black-box testing [4]

Explain the difference between white-box and black-box testing.

<details>
<summary>Suggested answer and marking guidance</summary>

- White-box testing examines the internal code or logic, such as branches, loops and execution paths.
- Black-box testing checks inputs and outputs against the specification without needing to inspect the internal code.

</details>

## Question 15 — Integration testing and stubs [4]

A system contains three modules. The second module is not yet complete, but the other modules need to be tested together.

(a) Name the testing method used to test modules working together. [1]  
(b) Explain how a stub can help. [3]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Integration testing.

(b)
- A stub is a simple dummy module used in place of the unfinished module.
- It can return a fixed expected value or output a message when called.
- This allows the other modules and their interactions to be tested before the real module is complete.

</details>

## Question 16 — Alpha, beta and acceptance testing [6]

For each method, state who normally performs it and its main purpose:
(a) Alpha testing. [2]  
(b) Beta testing. [2]  
(c) Acceptance testing. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Alpha — internal testing, usually by developers or selected in-house testers, to find faults before external release.

(b) Beta — selected external users test the system in a real or realistic environment and provide feedback.

(c) Acceptance — the customer or intended user tests the system against requirements and decides whether it is acceptable.

</details>

## Question 17 — Test strategy versus test plan [4]

Explain the difference between a test strategy and a test plan.

<details>
<summary>Suggested answer and marking guidance</summary>

- A test strategy is the high-level overall approach to testing, including scope, methods, responsibilities and resources.
- A test plan records the specific test cases, test data and expected results; after each test is run, the actual result is recorded and compared with the expected result to mark Pass or Fail.

</details>

## Question 18 — Test data types [6]

A program accepts an INTEGER mark from 0 to 100 inclusive.

Give:
(a) one normal test value; [1]  
(b) one lower-boundary value; [1]  
(c) one upper-boundary value; [1]  
(d) one abnormal value below the range; [1]  
(e) one abnormal value above the range; [1]  
(f) one abnormal value of the wrong data type. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) 55.  
(b) 0.  
(c) 100.  
(d) -1.  
(e) 101.  
(f) "ABC".

The values 0 and 100 are both valid extreme values and exact boundary values in this example.

</details>

## Question 19 — Isolate a validation rule [4]

A password must:
- contain 8 to 12 characters;
- begin with an uppercase letter;
- contain at least one digit.

Give one test input that tests the length rule only by failing that rule while satisfying the other two. Explain why it is suitable.

<details>
<summary>Suggested answer and marking guidance</summary>

Example: `A123456`.

- It contains 7 characters, so it fails the length rule.
- It begins with an uppercase A.
- It contains digits.
- Therefore, only the length rule is violated.

</details>

## Question 20 — Maintenance types [6]

Identify the maintenance type and explain each example.

(a) Fix a calculation that produces an incorrect total. [2]  
(b) Modify a program to work with a new operating system. [2]  
(c) Add a new report requested by users. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) Corrective — a fault is being fixed.  
(b) Adaptive — the software is being changed to work in a changed environment.  
(c) Perfective — the system is being enhanced with additional functionality.

</details>

## Question 21 — Amend an existing program [5]

An existing program calculates the total cost. Assume `Quantity : INTEGER`, `UnitPrice : REAL`, `Total : REAL` and `IsMember : BOOLEAN` have already been declared:

```text
Total ← Quantity * UnitPrice
OUTPUT Total
```

A new requirement states that members receive a 10% discount.

Amend the pseudocode so that the discount is applied only when IsMember is TRUE.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
Total ← Quantity * UnitPrice

IF IsMember = TRUE THEN
    Total ← Total * 0.9
ENDIF

OUTPUT Total
```

The original calculation is retained, the discount is applied only for members, and the final total is output.

</details>

## Question 22 — Choose the testing method [4]

Choose a suitable testing method for each situation and give a reason.

(a) Check whether every branch of an IF statement has been executed. [1]  
(b) Check whether the program gives the correct output for a supplied input without inspecting its code. [1]  
(c) Check whether two completed modules exchange data correctly. [1]  
(d) Manually record the value of each variable while following pseudocode. [1]

<details>
<summary>Suggested answer and marking guidance</summary>

(a) White-box testing — it examines internal branches.  
(b) Black-box testing — it checks input/output against requirements.  
(c) Integration testing — it checks modules working together.  
(d) Dry run — it manually traces statements and variable values.

</details>

## Question 23 — Maintenance classification [4]

A company makes three changes to its system:
- fixes a fault that caused incorrect invoices;
- changes the software to work with a new database platform;
- improves the search feature so users can filter results.

Identify the type of maintenance for each change and explain why.

<details>
<summary>Suggested answer and marking guidance</summary>

- Corrective — fixes the incorrect invoice fault.
- Adaptive — changes the software to work with a new database environment.
- Perfective — improves an existing feature.

</details>

## Question 24 — Structure chart to pseudocode [5]

A structure chart shows a Main module calling:
- ReadValues;
- CalculateAverage;
- DisplayAverage.

CalculateAverage receives Total (REAL) and Count (INTEGER), and returns a REAL value. Assume Main has already declared `Total : REAL`, `Count : INTEGER` and `Average : REAL`.

(a) Write a suitable function header for CalculateAverage. [2]  
(b) Write a suitable call in Main that stores the returned value in Average. [1]  
(c) State why CalculateAverage should be a function rather than a procedure. [2]

<details>
<summary>Suggested answer and marking guidance</summary>

(a)

```text
FUNCTION CalculateAverage(Total : REAL, Count : INTEGER) RETURNS REAL
```

(b)

```text
Average ← CalculateAverage(Total, Count)
```

(c) It calculates and returns a value that is used by Main. A function is suitable because the result is needed in an assignment.

</details>

## Question 25 — Testing after a change [4]

A developer corrects a logic error in a program.

Explain why the original test should be repeated and why additional tests may also be needed.

<details>
<summary>Suggested answer and marking guidance</summary>

- Repeat the original test to check that the identified fault has been corrected.
- Use additional tests to check other valid and invalid cases.
- Check boundary values where relevant.
- Re-test related functionality to ensure the change has not introduced another fault (regression testing).

</details>

---


## Question 26 — Dry run and walkthrough [4]

Explain one difference between a dry run and a walkthrough.

<details>
<summary>Suggested answer and marking guidance</summary>

- A dry run manually executes the algorithm using test data and records variable values to check the result.
- A walkthrough is a systematic review of the algorithm or program, often with other reviewers, to examine the logic and identify possible faults.

</details>

## Question 27 — Construct a structure chart [6]

A program must:
- read and validate an order;
- calculate the final cost;
- display the result.

`ReadOrder` reads and validates the order. It supplies `OrderTotal : REAL` and `IsMember : BOOLEAN` to Main. Main then calls `CalculateFinalCost`, passing both values. The function returns `FinalCost : REAL`, which is passed to `DisplayResult`.

Inside `CalculateFinalCost`, the program calls **either** `ApplyDiscount` or `KeepStandardPrice`, depending on `IsMember`. Both alternative modules are functions: each receives `OrderTotal : REAL` and returns `FinalCost : REAL`.

Draw or describe a suitable structure chart. Include the selection symbol and show the direction and type of every parameter/return marker.

<details>
<summary>Suggested answer and marking guidance</summary>

A suitable hierarchy is:

```text
Main
├── ReadOrder
├── CalculateFinalCost
│   ◇ selection
│   ├── ApplyDiscount
│   └── KeepStandardPrice
└── DisplayResult
```

Show these parameter/return flows:
- `ReadOrder` supplies `OrderTotal` and `IsMember` to Main, so show both values returning upwards from ReadOrder to Main using the appropriate markers.
- Main passes `OrderTotal` down to `CalculateFinalCost` using an open-circle data marker.
- Main passes `IsMember` down to `CalculateFinalCost` using a filled-circle control/flag marker.
- `CalculateFinalCost` returns `FinalCost` up to Main using an open-circle data marker.
- `CalculateFinalCost` passes `OrderTotal` down to either alternative module using an open-circle data marker.
- The selected alternative returns `FinalCost` up to `CalculateFinalCost` using an open-circle data marker.
- Main passes `FinalCost` down to `DisplayResult` using an open-circle data marker.

The diamond means that only one of the two alternatives is called for a particular order. Do not show both alternatives as unconditional sequential calls. The ReadOrder outputs must also be shown: omitting them would leave the values used by Main unexplained in the chart.

Marking points:
- Main and the required read, calculate and display modules are shown in a clear hierarchy;
- ApplyDiscount and KeepStandardPrice are both shown as children of CalculateFinalCost;
- a selection diamond is included to represent the word `either`;
- the IsMember control/flag parameter is shown with the correct filled marker and downward direction;
- OrderTotal and FinalCost data markers show the correct direction of transfer, including the two values returned by ReadOrder;
- the returned FinalCost is passed to DisplayResult.

</details>

## Question 28 — Construct a state-transition diagram [4]

A door-control system starts in the Locked state and has two states: Locked and Unlocked.
- Entering the correct code unlocks the door and changes the state from Locked to Unlocked.
- Pressing the lock button locks the door and changes the state from Unlocked to Locked.

Draw or describe the state-transition diagram.

<details>
<summary>Suggested answer and marking guidance</summary>

```mermaid
stateDiagram-v2
    [*] --> Locked
    Locked --> Unlocked: Correct code entered / Door unlocked
    Unlocked --> Locked: Lock button pressed / Door locked
```

Marking points:
- both states are included;
- the initial arrow identifies Locked as the starting state;
- the transition from Locked to Unlocked is correct;
- the transition from Unlocked to Locked is correct;
- each transition is labelled with the correct input/event and resulting output/action.

</details>

## Question 29 — Test strategy and test plan contents [4]

State two items that may be included in a test strategy and two items that may be included in a test plan.

<details>
<summary>Suggested answer and marking guidance</summary>

Test strategy, any two:
- overall scope or objectives;
- testing methods or levels;
- roles and responsibilities;
- resources or test environment;
- schedule or priorities.

Test plan, any two:
- test data/input;
- expected result;
- actual result;
- pass/fail outcome;
- test identifier or tester/date.

</details>

## Question 30 — Derive pseudocode from a structure chart [8]

A structure chart shows that `Main` calls three modules in this order:
1. `ReadValues`, which supplies `Quantity : INTEGER` and `UnitPrice : REAL` to the calling module;
2. `CalculateTotal`, which receives `Quantity : INTEGER` and `UnitPrice : REAL` and returns `Total : REAL`;
3. `DisplayTotal`, which receives `Total : REAL`.

Write suitable pseudocode for `Main` and suitable headers/bodies for the three modules. `ReadValues` must obtain the two values from the user.

<details>
<summary>Suggested answer and marking guidance</summary>

```text
PROCEDURE ReadValues(BYREF Quantity : INTEGER, UnitPrice : REAL)
    INPUT Quantity
    INPUT UnitPrice
ENDPROCEDURE

FUNCTION CalculateTotal(Quantity : INTEGER, UnitPrice : REAL) RETURNS REAL
    RETURN Quantity * UnitPrice
ENDFUNCTION

PROCEDURE DisplayTotal(Total : REAL)
    OUTPUT Total
ENDPROCEDURE

PROCEDURE Main()
    DECLARE Quantity : INTEGER
    DECLARE UnitPrice : REAL
    DECLARE Total : REAL

    CALL ReadValues(Quantity, UnitPrice)
    Total ← CalculateTotal(Quantity, UnitPrice)
    CALL DisplayTotal(Total)
ENDPROCEDURE
```

Marking points:
- correct module headers, parameter names and data types;
- BYREF used for the two values supplied back to `Main`;
- function returns a REAL value;
- procedure called with `CALL`;
- function used in an assignment without `CALL`;
- modules called in the chart's order.

</details>

## Question 31 — Exposing and avoiding faults [5]

A team is developing a program that accepts a mark, calculates an average and stores results in an array.

Suggest two practices that could help prevent faults during development and two methods that could help expose faults before release. Explain one of your suggestions. [5]

<details>
<summary>Suggested answer and marking guidance</summary>

Suitable prevention practices include:
- check requirements and design the algorithm before coding;
- initialise variables and use suitable data types;
- validate input and check array bounds;
- use clear modules and meaningful identifiers.

Suitable fault-exposure methods include:
- dry run/trace table;
- walkthrough or code review;
- white-box testing of branches and loops;
- black-box testing with normal, abnormal and boundary data;
- integration testing of connected modules.

Award credit for relevant suggestions and an explanation linked to how the practice prevents or exposes a fault.

</details>

# 13. Quick revision sheet

## Life cycle stages

| Stage | Main purpose |
|---|---|
| Analysis | Understand the problem and gather requirements |
| Design | Plan modules, algorithms, data and interfaces |
| Coding | Implement the design |
| Testing | Check the system against requirements |
| Maintenance | Correct, adapt and improve after release |

## Life cycle models

| Model | Main idea |
|---|---|
| Waterfall | Sequential stages |
| Iterative | Repeated cycles that refine the system |
| RAD | Rapid prototypes, short cycles and frequent user feedback |

## Design diagrams

- Structure chart: module hierarchy, parent/child calls, parameters and return values.
- Selection diamond: one alternative module is called, not all branches.
- Curved arrow: the indicated module calls are repeated.
- Open-circle marker: data parameter/return; filled-circle marker: control/flag parameter or value. Follow the arrow direction.
- State-transition diagram: states, events and transitions.
- State = system condition.
- Event = trigger that causes a transition.

## Errors

- Syntax: breaks language rules.
- Logic: runs but gives the wrong result.
- Run-time: fault occurs during execution.

## Testing

| Method | Key idea |
|---|---|
| Dry run | Manually trace values |
| Walkthrough | Systematic review of logic |
| White-box | Test internal logic/paths |
| Black-box | Test inputs and outputs |
| Integration | Test combined modules |
| Alpha | Internal testing |
| Beta | External user testing |
| Acceptance | Customer decides whether requirements are met |
| Stub | Dummy replacement module |

## Test data

- Normal: a valid, typical value within the permitted range.
- Abnormal: invalid input, such as a value outside the permitted range or the wrong type/format.
- Extreme: the lowest or highest valid value.
- Boundary: values at, just inside or just outside a validation limit; just-outside values may also be abnormal.
- Exact valid endpoints can be both extreme and boundary values.
- Respect the scenario's actual input constraints; do not invent impossible test values.
- Always state expected results.
- When testing one rule, isolate that rule.

## Maintenance

- Corrective: fix faults.
- Adaptive: respond to a changed environment.
- Perfective: improve or enhance the system.

---

# 14. Syllabus coverage checklist

Mark an objective complete only when you can explain it and answer a new question without looking at the notes.

### 12.1 Program development life cycle

- [ ] Explain the purpose of a program development life cycle.
- [ ] Describe the Waterfall model.
- [ ] Describe the Iterative model.
- [ ] Describe RAD.
- [ ] Compare the benefits and drawbacks of each model.
- [ ] Choose a suitable model for a scenario and justify the choice.
- [ ] Explain the Analysis stage.
- [ ] Explain the Design stage.
- [ ] Explain the Coding stage.
- [ ] Explain the Testing stage.
- [ ] Explain the Maintenance stage.
- [ ] Identify the stage associated with a given activity.

### 12.2 Program design

- [ ] Explain the purpose of a structure chart.
- [ ] Decompose a problem into modules.
- [ ] Interpret module hierarchy and relationships.
- [ ] Interpret parameters and return values, including their arrow directions.
- [ ] Recognise the selection diamond for an either/or module choice.
- [ ] Explain the curved-arrow repetition notation.
- [ ] Distinguish data markers from control/flag markers.
- [ ] Write suitable procedure/function headers from a structure chart.
- [ ] Derive pseudocode calls from a structure chart.
- [ ] Explain the purpose of a state-transition diagram.
- [ ] Distinguish states from events.
- [ ] Interpret and construct state transitions.

### 12.3 Program testing and maintenance

- [ ] Explain ways to expose and avoid faults in programs.
- [ ] Identify syntax errors.
- [ ] Identify logic errors.
- [ ] Identify run-time errors.
- [ ] Locate and correct errors.
- [ ] Explain dry runs.
- [ ] Explain walkthroughs.
- [ ] Explain white-box testing.
- [ ] Explain black-box testing.
- [ ] Explain integration testing.
- [ ] Explain alpha testing.
- [ ] Explain beta testing.
- [ ] Explain acceptance testing.
- [ ] Explain the purpose of a stub.
- [ ] Explain the purpose and contents of a test strategy.
- [ ] Explain the purpose and contents of a test plan.
- [ ] Choose normal test data.
- [ ] Choose abnormal test data.
- [ ] Choose extreme/boundary test data.
- [ ] Isolate a validation rule when selecting invalid test data.
- [ ] Explain corrective maintenance.
- [ ] Explain adaptive maintenance.
- [ ] Explain perfective maintenance.
- [ ] Analyse an existing program and amend it to enhance functionality.
- [ ] Explain why related tests should be repeated after a change.

**Mastery test:** You should be able to classify lifecycle activities, compare models using scenario-specific reasons, interpret structure charts and state transitions, select testing methods and test data, and explain or implement suitable program amendments.

---

## Scope and research notes

- Section 12.1 requires the purpose of a development life cycle; Waterfall, Iterative and RAD; their principles, benefits and drawbacks; and the Analysis, Design, Coding, Testing and Maintenance stages.
- Section 12.2 requires structure charts, module decomposition, parameters, deriving pseudocode and state-transition diagrams.
- Section 12.3 requires error identification/correction, the named testing methods, test strategy/test plan, normal/abnormal/extreme test data, maintenance types and program amendments.
- The distinction between test strategy and test plan is taught from the syllabus requirement and standard testing practice; the saved recent-paper sample did not contain a complete direct test-strategy/test-plan question.
- The 2025 Paper 22 mark scheme's curved-arrow structure-chart notation indicates repeated module calls in the order shown.
- Detailed past-paper evidence and examiner-report limitations are preserved in `cs/paper2/RESEARCH.md`, Sections 25–26.


### Examiner-report diagram precision

For structure charts, if the wording says a module calls **either** one module or another, show the selection relationship using the appropriate structure-chart notation; do not draw both as unconditional sequential calls. Label module relationships clearly and show repetition when a module is called repeatedly.

For state-transition diagrams, include the initial transition arrow when a starting state is specified. Label each transition with the required input/event and output, and position the label close enough to the arrow that its meaning is unambiguous. Represent each distinct state once, even if several transitions lead to it.
