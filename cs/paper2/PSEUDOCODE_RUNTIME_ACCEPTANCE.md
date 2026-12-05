# Pseudocode runtime acceptance matrix

**Scope:** StudyHub's bounded, browser-local interpreter for the Cambridge International AS Computer Science 9618 Paper 2 learning subset. This is not a claim of complete support for every feature in the full 2027–2029 Pseudocode Guide.

**Automated baseline:** GitHub Actions run #273, code commit `aff2ff2f14fd797f93affe0eb5ac911e93c69bb7`, completed successfully. All 14 workflow steps passed, including pseudocode runtime, checker, dashboard, Section 12, backup, storage and sync tests; lexer/parser/semantic suites passed **414/414** assertions and the Paper 1 source audit passed **343** checks. The runtime-specific cases are in `pseudocode-runtime-tests.js`; lexer, parser and static-semantic suites run separately in the same workflow.

**Cloud-progress compatibility:** the live `cs_objective_progress` constraint accepts numeric three-part objective codes. The sync layer now translates the 41 Paper 2 local IDs to schema-compatible codes at the cloud boundary and restores the local IDs on pull. A dedicated test checks all 41 mappings and the round trip. No Supabase schema or data was changed.

## Authority and scope boundaries

- [Cambridge 9618 syllabus for 2027–2029](https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf)
- [Official 2027–2029 syllabus update notice](https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf) — identifies Version 2 (December 2025) as the latest update and clarifies paper entry/calculator use.
- [Cambridge 9618 Pseudocode Guide for Teachers, 2027–2029](https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf) — Version 1 (September 2024).

The served syllabus PDF still displays Version 1 on its cover/change-history, while the separate official update notice identifies Version 2. The repository research log records this document-metadata discrepancy; no Version 3 claim is supported by the official documents checked.

The full Pseudocode Guide also contains random-file handling and object-oriented programming. Those are not part of this AS Paper 2 workshop subset and must not be implied to work here.

## Acceptance matrix

| Area | Cambridge convention / expected behaviour | Current implementation | Evidence and status |
|---|---|---|---|
| Scalar declarations and values | INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE; explicit declarations are good practice | Supported; DATE input and assignment are validated as real calendar dates in dd/mm/yyyy form; DATE-to-DATE relational comparisons use chronological ordering for variables, array elements, record fields and user-defined DATE-returning function operands | Typed-input, leap-date, invalid-date, invalid DATE assignment, year-0001 accepted, year-0000 rejected, cross-year comparisons through variables, array elements, record fields and DATE-returning functions pass in the runtime suite |
| Constants | CONSTANT values are literals; constants cannot be reassigned | Literal constants and immutable runtime cells are implemented | Runtime tests cover constant lookup, case-insensitive access and rejection of constant mutation; parser/semantic suites separately cover syntax and scope |
| Identifiers | Identifiers are case-insensitive | Runtime symbol lookup normalises names | Implemented and tested with mixed-case declaration, assignment and lookup; this does not claim exhaustive case-folding coverage |
| Expressions | Arithmetic, relational and logical operators; / produces REAL; DIV and MOD produce integer quotient/remainder; & concatenates strings | Implemented | Runtime suite checks /, DIV and MOD; IF/CASE exercise comparisons; AND/OR/NOT are exercised together. A complete operator-pair truth table is not yet claimed |
| String functions | RIGHT, LENGTH, MID, LCASE and UCASE follow the guide's signatures | Implemented with runtime argument checks | LENGTH (including empty string), RIGHT with zero and non-zero lengths, MID at positions 1 and 2, and LCASE/UCASE are tested; broader boundary combinations remain |
| Numeric functions | INT returns the integer part; RAND(x) returns a REAL in the range 0 to x, excluding x | Implemented; RAND scales by x; invalid negative bounds are rejected | INT(-3.9), RAND(0), RAND(5) range and invalid negative RAND bound are tested |
| Arrays | Fixed-length arrays; one- and two-dimensional indexing; valid integer indexes and bounds; whole-array assignment requires matching size and element type | Implemented, including multidimensional arrays, element references and independent value copies; equal-sized arrays with different lower bounds are copied by index position into the destination bounds | 1D, 2D, out-of-range, BYREF array-element, independent whole-array assignment and differing-lower-bound copy cases pass |
| Records | Record types contain named typed fields; variables of a user-defined record type can be assigned to each other | Implemented, including arrays of records and independent deep copies on assignment | Record-array field read/write and record-copy isolation cases pass |
| Selection | IF/ELSE and CASE | Implemented | IF and CASE execution cases pass |
| Iteration | FOR is count-controlled and inclusive; REPEAT checks after the body; WHILE checks before the body | Implemented | Ascending/descending FOR, WHILE and REPEAT cases pass |
| Procedures and functions | Procedures use CALL; functions return values; BYVAL is the default; BYREF can be specified for procedure parameters and should not be used for function parameters | Implemented with bounded call depth; BYVAL copies composite values using the formal parameter's declared array bounds, while BYREF aliases the supplied variable | Scalar BYVAL/BYREF, array and record BYVAL isolation, differing-bound array parameters, nested functions, function return and conditional return cases pass; semantic analysis separately checks parameter rules |
| Text files | OPENFILE READ/WRITE/APPEND, READFILE, WRITEFILE, EOF and CLOSEFILE | Implemented with an in-memory virtual file system; no device-file or network access | READ, empty-file EOF, APPEND, WRITE/overwrite, missing file, wrong mode, EOF on a WRITE handle and read-past-EOF cases pass |
| Trace review | Students should be able to inspect execution state | Completed statement events record before- and after-statement variable snapshots | Assignment regression confirms a variable changes from 0 before to 2 after; this is recorded-trace review, not live stepping |
| Runtime safety | Execution must remain bounded | Step, output, array-size, file-line and recursion limits are enforced | Step, output and recursion limit cases pass; array and file guards are implemented |
| Browser interaction | Source, inputs and virtual files are processed locally in the workshop page | Run-to-completion, output, diagnostics, virtual-file results and recorded-trace navigation | Source-level tests pass; live browser/mobile/keyboard acceptance on the unpublished branch remains outstanding |

## Explicitly not implemented

- Random files and their RANDOM, SEEK, GETRECORD and PUTRECORD operations.
- Object-oriented classes, methods, properties, constructors and inheritance.
- Enumerated, pointer and set types outside the current AS workshop subset.
- Dynamic loading of an examination Insert catalogue.
- True pause/resume execution, breakpoints, or live variable inspection while a program is running.
- A complete implementation of every feature in the full qualification guide.

## Release interpretation

A passing CI run proves that the listed automated source tests passed at the recorded commit. It does **not** prove complete Cambridge conformance or classroom readiness. At the owner's request, live browser/mobile/keyboard acceptance is deferred. External teacher review is unavailable; content is cross-checked against the official syllabus and guide plus recent public Paper 2 question papers, mark schemes, Inserts and examiner-report observations. A timed student trial has not been conducted.

Do not describe the workshop as a complete Cambridge interpreter or as a live debugger.

## Latest regression checkpoint — 5 December 2026

The expanded workshop example-test and progress-tracking implementation passed GitHub Actions run **47446449306** at commit `6383e591b42390d6210d81602d89086429fed3ea`. All 15 project checks completed successfully, including the dedicated workshop example test-case suite and the existing runtime, lexer, parser, semantic, backup, sync and Paper 1 audit suites. This is automated source-level evidence; it does not replace live browser acceptance, external teacher review or a timed learner trial.
