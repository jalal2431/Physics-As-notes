# Paper 2 examiner-report audit — May/June 2025, Variant 22

**Component:** 9618/22 — Fundamental Problem-solving and Programming Skills  
**Use:** Quality improvements to the 2027 Paper 2 notes and pseudocode workshop  
**Evidence:** Cambridge Principal Examiner Report for Teachers, May/June 2025, Paper 9618/22, checked against the question paper and mark scheme. The report is a single-series observation, not a guarantee that every future paper will repeat these topics.

## 1. Core message from the report

Paper 2 rewards applied computational and algorithmic thinking. Candidates need to understand the scenario before writing pseudocode, identify the required data and structures, select appropriate control structures, and then write syntactically complete statements. Generic answers and vague reasoning are insufficient when the question asks for an explanation or a scenario-specific design.

**StudyHub action:** retain the existing analyse → identify data → plan IPO/modules → choose constructs → write → trace/check workflow. Make the scenario-specific reasoning explicit in worked solutions.

## 2. Pseudocode precision issues specifically identified

| Examiner observation | What the candidate must check | StudyHub note/tool action |
|---|---|---|
| Procedure/function header present but matching end statement omitted | Close each routine with ENDPROCEDURE or ENDFUNCTION | Add a closing-keyword checklist and parser negative tests |
| ENDIF omitted | Every IF block must be closed | Keep nested IF examples and parser diagnostics |
| Loop terminator omitted, e.g. ENDWHILE | Match each loop with its required terminator | Include a block-pair audit in every worked solution |
| Wrong function/operator signature from the Insert | Read function name, parameter count/order/types and return type | Teach the Insert as authoritative; do not assume another language's API |
| RAND and INT misused | Guide signatures: RAND takes one INTEGER maximum and returns REAL; INT takes one REAL and returns INTEGER | Include the INT(RAND(...)) composition only when those signatures are in the Insert; reject invented two-argument RAND calls |
| LEFT or MID used incorrectly | Check the exact Insert signature and position/count meanings | LEFT may be supplied by the Insert even though it is not one of the guide's listed core examples |
| Incorrect 2D array brackets | Use one pair of square brackets with comma-separated indices, e.g. Data[Row, Column] | Explicitly warn against double brackets or parentheses |
| File opened in wrong mode | Select READ, WRITE or APPEND based on the operation | Include a file-mode decision table |
| Filename omitted from CLOSEFILE or EOF | Every file operation must identify the correct file | Add a file-statement completeness checklist |
| Reserved keyword used as an identifier, e.g. String | Do not use a data type or keyword as a variable name | Keep reserved-word highlighting and meaningful identifier examples |
| OUTPUT punctuation wrong | OUTPUT items are comma-separated; & concatenates strings; AND is a Boolean operator | Contrast OUTPUT separators with logical operators |
| Literal filename confused with an identifier | "File.txt" is a string literal; FileName is a variable identifier | Show both valid forms and explain the distinction |
| OUTPUT used instead of RETURN | OUTPUT displays; RETURN sends a value from a function | Keep the function/procedure contrast prominent |
| Prompts/INPUT placed inside a subroutine instead of using parameters | Pass required data through the declared parameter interface when the design specifies parameters | Add a parameter-interface warning to the procedure/function chapter |

## 3. Logic and loop reasoning

- A condition such as IF Num1 AND Num2 < 0 THEN is invalid for testing whether both values are negative. Each value needs its own relational comparison, combined with AND.
- Do not use a BOOLEAN result such as EOF(...) as an INTEGER FOR-loop bound. File-reading loops normally use a condition such as WHILE NOT EOF(FileIdentifier).
- A function's return type matters. LENGTH returns an INTEGER for a STRING; it is not an array-length operation for an ARRAY.
- When sorting, the report identified solutions that used only one loop, used a count-controlled outer loop where a conditional outer loop was needed, failed to decrease the inner boundary, failed to stop when sorted, or swapped the key value without swapping its associated identifier.
- For a bubble-sort variant with associated data, every swap must move the key and all linked data together. An early-exit design can use a WHILE-controlled outer pass and a FOR-controlled inner pass, with a decreasing inner bound and a swap flag.

## 4. Files and data processing

The report's file-processing question reinforced a complete sequence:
1. Open the file in the correct mode.
2. Read each line into a STRING.
3. Extract required fields with the function supplied in the Insert (MID was used in the reported question).
4. Convert extracted text to the required numeric type when necessary.
5. Process or rewrite the data.
6. Close the file before reopening it in another mode.
7. Check whether the file exists or is empty where the scenario requires it.

A common design was to read an existing file, close it, then reopen in APPEND mode. When creating a first record in an empty/non-existent file, the design needs a separate branch rather than blindly appending. These details are scenario-dependent; always follow the question's requirements.

## 5. Section 12 answer-quality findings

- **Life-cycle selection:** explain why different life cycles suit different development constraints. Do not merely list general benefits of using a life cycle.
- **Stepwise refinement:** this is a design-stage activity. Refine a problem into increasingly precise steps; do not describe dry-running or reading the program line by line.
- **Test data:** give specific values when asked for values, not ranges. Use the syllabus terms normal, abnormal and extreme/boundary accurately. Test values must respect constraints in the question; a negative value is not a valid test if the sensor cannot produce a negative reading.
- **Stub:** a stub is a dummy replacement for an unfinished module. It is not itself a method that tests the rest of the program; distinguish it from integration testing.
- **Error classification:** use the scenario to distinguish syntax, logic and run-time errors. Do not label an issue as a syntax error just because it is described in a programming question.
- **Maintenance:** adaptive maintenance responds to a changed environment or requirement; corrective fixes a fault; perfective improves or extends the system.
- **State-transition diagrams:** do not duplicate a state merely because several rows/events lead to the same next state.
- **Stack/queue application:** do not only define LIFO/FIFO. Describe the actual sequence of removals/additions for the scenario and explain how Top, Front and Rear pointers change.

## 6. Chapter actions completed or required

| Chapter | Action |
|---|---|
| Section 9 | Reinforce stepwise refinement as design, not testing; require precise scenario-specific decomposition |
| Section 10 | Add bubble sort with paired data arrays and early exit; emphasise one bracket pair for 2D indices, file identifiers/modes, and scenario-specific ADT operations |
| Section 11 | Add Insert-driven LEFT examples, exact RAND/INT signatures, LENGTH type limitation, OUTPUT comma/ampersand versus AND, keyword-as-identifier warning, complete block terminators, and parameter-interface discipline |
| Section 12 | Reinforce specific test values and descriptors, stub versus integration, state uniqueness, life-cycle choice and maintenance distinctions |
| Parser/lexer | Continue tests for required terminators, 2D subscripts, file identifiers/modes, keyword reservation, OUTPUT separators and malformed conditions |

## 7. Series-specific mark-scheme caution

The May/June 2025 Paper 22 mark scheme states that, due to a series-specific issue, full marks were awarded to all candidates for Question 1(a)(ii) and Question 1(b)(ii). Do not use those two parts as normal evidence of candidate performance or as a strict marking calibration sample.

## Sources

- Cambridge Principal Examiner Report for Teachers, May/June 2025, Paper 9618/22: https://dynamicpapers.com/paper/2015/09/9618_s25_er/
- May/June 2025 Paper 22 question paper and mark scheme: https://dynamicpapers.com/paper/2015/09/9618_s25_qp_22/ and https://dynamicpapers.com/paper/2015/09/9618_s25_ms_22/
- Official 9618 2027–2029 syllabus and pseudocode guide remain the primary authority for scope and syntax.


## 2023–2024 recurring examiner-report additions — 4 December 2026

The multi-year trend audit in `paper2-examiner-report-trends-2023-2025.md` records additional recurring points from the June 2023 and June 2024 Paper 22 reports: date functions supplied in the Insert, no CALL before function calls, no header/return type in function calls, no language-specific functions absent from the Insert, explicit Boolean comparisons, use of & rather than + for string concatenation, strings are not arrays, precise structure-chart selection notation, initial state-transition arrows and labelled input/output, file identifiers in EOF, and stubs producing known/expected results. These have been added to the relevant chapter notes.


## Structure-chart notation follow-up — 4 December 2026

The earlier examiner-report synthesis identified that candidates omitted the selection symbol when a caller invokes **either** one module or another. The chapter now teaches the notation explicitly: rectangles for modules, connectors for call hierarchy, a diamond for selection, a curved arrow for repetition, open-circle directional markers for data parameters/returns, and filled-circle directional markers for control/flag values. Question 27 now includes a complete example with a BOOLEAN control flag passed to the selection module and a returned value passed to the display module. The new/updated practice task requires candidates to represent an either/or choice and show parameter and return-value direction.

Evidence cross-check: Cambridge 9618/21/M/J/23 Question 7 and its examiner report; 9618/22/O/N/23 structure-chart mark scheme. The selection diamond represents one selected alternative, not unconditional calls to both modules. Always follow the actual scenario's labels and arrow directions.
