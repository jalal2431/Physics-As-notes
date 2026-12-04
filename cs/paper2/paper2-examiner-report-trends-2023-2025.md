# Paper 2 examiner-report trends — 2023 to 2025

**Scope:** Cambridge 9618 AS Paper 2 (variants 21/22). These reports are used to identify recurring answer-quality and pseudocode-precision risks, not to predict the next examination.

## 1. Repeated themes across the sampled reports

| Theme | 2023 | 2024 | 2025 | StudyHub response |
|---|---|---|---|---|
| Understand the scenario before writing | Strong emphasis on scenario analysis and meaningful algorithm steps | Scenario-specific design and accurate interpretation | Scenario-specific design and algorithmic precision | Use analyse → data → IPO/modules → construct choice → pseudocode → trace |
| Use the exam Insert | Especially date functions; do not use language-specific functions/methods absent from Insert | Exact function/operator signatures and correct parameters | RAND, INT, LEFT and MID usage; signatures and return types | Add Insert-reading procedure and signature checks; include date-function reminder |
| Function versus procedure | Do not CALL a function; use its return value in an expression | Distinguish calls, return values and module headers | Do not substitute OUTPUT for RETURN | Keep procedure/function contrast and add invalid/valid call examples |
| Parameters | Do not replace parameters with prompts/INPUT inside a subroutine | Correct parameter passing and BYREF reasoning | Parameter interfaces should match the design | Use caller-side input and pass values through declared parameters |
| Literal versus identifier | File names and string literals confused with identifiers | Quote literal filenames; do not quote a filename variable | Filename and file-identifier omissions | Show both filename literal and STRING-variable forms |
| Complete block syntax | Missing ENDPROCEDURE and incomplete loops | Missing terminators and incorrect nested structures | Missing ENDIF, ENDWHILE, ENDFUNCTION and ENDPROCEDURE | Closing-keyword checklist and parser diagnostics |
| String handling | Use supplied string/date functions; do not treat strings as arrays | Use MID/LEFT as specified; do not use + for concatenation | Read Insert signatures and use comma/& correctly | Signature-driven string examples; no array indexing on STRING |
| File processing | Correct mode, quote literal filenames, pass filename to EOF, close files | EOF and CLOSEFILE identifiers, modes and loop choice | READ/WRITE/APPEND, file identifiers, EOF and close sequence | File lifecycle decision table and complete examples |
| Testing and stubs | Stub must generate known/expected output; do not confuse with integration testing | Testing methods and precise explanations | Specific test values, stub distinction and test strategy | Scenario-specific examples with normal/abnormal/extreme data |
| Arrays and sorting | Array initialisation and data type; correct structure use | 2D indices and array processing | Early-exit bubble sort, decreasing inner bound and paired-data swaps | Trace indices and swap all associated data |
| Technical terminology | Correct command words and terms | Precise syntax and explanation | Specific, technically accurate responses | Use command-word prompts and examiner-style answer checks |

## 2. Additional findings from June 2023 Paper 22

- The report explicitly recommends meaningful pseudocode, clear algorithm steps and careful reading of scenario requirements.
- It specifically warns that the exam Insert's date functions were less well understood than string functions. Candidates should read the Insert before choosing a function and should not replace a date function with string manipulation.
- A function's returned value belongs in an expression or assignment. Do not write CALL before a function and do not add a function header/return type to the call.
- File examples require a correct open mode, a filename argument for EOF, quoted literal filenames, and closing files.
- A FOR loop must not use EOF or LENGTH of a filename as its upper bound. EOF is BOOLEAN; LENGTH applies to STRING. Use a condition-controlled file loop.
- For structure charts, explain the actual module caller/relationship and show selection where the design says “either”.
- For state-transition diagrams, include the initial transition arrow, label input/output on the transition, and position the label clearly.
- For ADTs, explain the operations in the scenario; do not confuse queue operations with stack push/pop terminology.
- For string validation, check the required characters and bounds, combine Boolean tests correctly, and do not treat a STRING as an ARRAY.

## 3. Additional findings from June 2024 Paper 22

- Candidates lost marks for missing ENDIF/ENDWHILE/ENDPROCEDURE, using incorrect loop bounds, and confusing procedure/function syntax.
- Function calls must use the function's return value; do not add CALL or include the function header's type information in the call.
- Use the exact string function from the Insert and its specified arguments. Do not substitute a language-specific function or use + when pseudocode string concatenation requires &.
- 2D arrays use the guide's two indices in one bracket pair, separated by a comma.
- CASE syntax must follow the guide; do not import BREAK or other language-specific control statements.
- File operations need correct modes, a filename parameter for EOF, quoted literal filenames, and a matching CLOSEFILE.
- Explain the requested method in the context of the question rather than giving generic definitions.

## 4. Additional findings from May/June 2025 Paper 22

- Bubble-sort solutions needed two loops, an outer conditional loop for early termination, a decreasing inner bound and a swap flag. Where a key value had a paired identifier, both arrays had to be swapped.
- Test-data answers needed specific values and accurate normal/abnormal/extreme/boundary labels; values had to respect the scenario's valid domain.
- Life-cycle answers needed to explain why different models suit different constraints, not only list generic advantages.
- Stepwise refinement is a design-stage activity, not a dry run or walkthrough.
- A stub replaces an unfinished module and should return a known/expected result; it is not integration testing.
- State-transition diagrams should not duplicate states when multiple transitions lead to the same state.
- Stack/queue answers should apply the structure to the scenario and explain pointer movement, not only state LIFO/FIFO.

## 5. Practical checklist for every pseudocode answer

1. Read the whole scenario and identify the required result.
2. List inputs, outputs, variables, constants, types and data structures.
3. Check the Insert for any function/operator not explicitly defined in the guide.
4. Use pseudocode syntax, not syntax borrowed from a Paper 4 programming language.
5. Use parameters where the design specifies parameters.
6. Use correct expression types: BOOLEAN conditions, INTEGER loop bounds, STRING functions on STRING values.
7. Use the correct array dimension and one bracket pair for multidimensional indexing.
8. Use the correct file mode and include the filename in EOF/CLOSEFILE.
9. Use commas for OUTPUT items, & for string concatenation, AND/OR for Boolean logic.
10. Close every IF, CASE, loop, procedure and function with its matching terminator.
11. Trace loop bounds, array indexes, data movement and return values.
12. Answer the command word and use the scenario's exact constraints and terminology.

## Sources and limitations

- Cambridge International, June 2023 Principal Examiner Report for Teachers, 9618: https://www.cambridgeinternational.org/Images/673617-june-2023-examiner-report.pdf
- Cambridge International, June 2024 Principal Examiner Report for Teachers, 9618, Paper 22 (official Cambridge report).
- May/June 2025 Principal Examiner Report for Teachers, 9618/22 (publicly accessible mirrored copy): https://dynamicpapers.com/paper/2015/09/9618_s25_er/
- These reports cover particular variants and series. They are evidence for recurring risks, not a replacement for the 2027–2029 syllabus or pseudocode guide.


**Paper 2 linked-list boundary:** the AS implementation uses arrays and integer indexes/references such as Start and Next. Do not import the A Level POINTER data type or pointer declarations into Paper 2 answers.


## 2025 Paper 22 source recheck and targeted notes integration — 4 December 2026

Rechecked the May/June 2025 Paper 22 Principal Examiner Report against the Section 11 notes. The report highlights several precise pseudocode errors: non-BOOLEAN operands in logical conditions, using EOF as a FOR-loop limit, applying LENGTH to an ARRAY, incorrect 2D-array indexing, using AND in OUTPUT, omitting required block terminators, incorrect Insert function signatures, and missing filenames/modes in file operations.

Section 11 now has a dedicated worked-example subsection for four of these traps:
- compare numeric values explicitly before joining conditions with AND;
- use WHILE NOT EOF(...) for sequential text-file reading, not EOF as an INTEGER loop bound;
- use declared/question-provided ARRAY bounds rather than LENGTH(array);
- use one square-bracket pair for 2D indices, comma-separated OUTPUT items, and & only for STRING concatenation.

The notes explicitly distinguish EOF's BOOLEAN result and LENGTH's STRING parameter type. The Insert remains authoritative for additional function names and signatures. This update is based on the report's general comments and does not treat a single examination series as a prediction.

### Source-level delivery verification after the update

- Original exam-style practice-question headings remain **103 total** across Sections 9–12 (15 + 31 + 26 + 31).
- Markdown/HTML text-code parity was checked using both backtick and tilde text fences, in exact order after HTML entity decoding: Section 9 **24/24**, Section 10 **75/75**, Section 11 **104/104**, Section 12 **19/19** (**222/222** total).
- All four chapter HTML files have zero duplicate IDs and zero broken local anchors.
- This is static source/content verification. It does not replace browser, responsive, keyboard, or accessibility acceptance testing.

**Sources checked:** Cambridge 9618 syllabus 2027–2029, Version 2 update (December 2025); Cambridge 2027–2029 Pseudocode Guide for Teachers; Cambridge Principal Examiner Report for Teachers, May/June 2025, Paper 9618/22. The syllabus confirms Paper 2 assesses Sections 9–12 and requires pseudocode; Paper 4 assesses Sections 19–20 and requires program code.


## May/June 2023–2024 pseudocode error cross-check — 4 December 2026

Rechecked the Paper 22 sections of the 2023 and 2024 Principal Examiner Reports against the notes, rather than relying only on the earlier trend summary.

- **2023:** date functions should be taken from the Insert; do not replace them with string manipulation. Function calls use the returned value directly, without `CALL`, `RESULT`, or a copied module header. Parameters should be passed through the interface rather than replaced by prompts/INPUT statements. Literal filenames require quotation marks. Stub answers should identify a dummy module that returns a known/expected result.
- **2024:** avoid programming-language substitutions such as `X` for multiplication; use `*`. Group arithmetic expressions correctly, for example `(Num1 + Num2 + Num3) / 3`. Use BOOLEAN comparisons before AND, use OUTPUT separators correctly, include required declarations and block terminators, distinguish 1D/2D array declarations, and use the correct procedure/function header and BYREF notation.
- **Notes integration:** Section 11 now explicitly warns against `X` as multiplication, replacing `MID` with `LEFT` when the Insert specifies `MID`, and missing parentheses in averages. Its targeted 2025 examples also reinforce Boolean operands, EOF loop conditions, array bounds, 2D indexing and OUTPUT separators. Sections 9–12 already cover the remaining cross-year items listed above.

The report sample is used to identify recurring answer-quality risks, not to predict future questions. The current examination Insert and the 2027–2029 Cambridge guide remain the authorities for syntax and function signatures.
