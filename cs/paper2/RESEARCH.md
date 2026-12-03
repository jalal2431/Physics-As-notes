# Computer Science Paper 2 — Research and scope baseline

**Qualification:** Cambridge International AS & A Level Computer Science 9618  
**Exam target:** May/June 2027, Administrative Zone 4  
**Syllabus authority:** 2027–2029 syllabus, latest update version 3 (October 2026)  
**Project branch:** `cs/paper2-notes`  
**Status:** Research phase in progress. No Paper 2 note chapters or pseudocode interpreter have been implemented yet.

## 1. Project boundary and phases

This is a separate Paper 2 workstream. The existing Paper 1 work is frozen at the final CS release-readiness checkpoint in handover Section 52. It is not deployed or production-released. The remaining Paper 1 tasks are Vercel preview/build availability and external browser/accessibility/cloud-sync acceptance; do not merge or promote without explicit owner approval.

### Phase 1 — research and complete chapter notes
1. Verify the complete Paper 2 scope against the latest 2027–2029 syllabus and official pseudocode guide.
2. Analyse a broad selection of Paper 2 question papers, mark schemes and principal examiner reports.
3. Compare endorsed textbooks, reputable teaching resources and publicly available teacher/student notes; label older-syllabus material.
4. Build a topic-by-topic coverage matrix and identify recurring question demands, common errors and marking expectations.
5. Write four complete chapter notes, one per Paper 2 syllabus section (9–12), with carefully chosen diagrams, worked examples, exam-style practice and concise revision sheets where genuinely useful.
6. Audit every chapter against the syllabus and the researched exam requirements before calling Phase 1 complete.

### Phase 2 — pseudocode workshop (deferred until Phase 1 notes are complete)
Plan an original, responsive, fast, browser-based Cambridge pseudocode learning environment. The idea is inspired by the learning problem solved by Pseudocode Pro, not a request to copy its source code or interface.

Potential features to investigate and prioritise only where useful:
- Cambridge 9618 pseudocode editor with syntax-aware validation and helpful, location-specific errors.
- Safe, deterministic in-browser execution with input prompts, output console, bounded execution and protection against runaway loops.
- Step-through execution, variable watch/state view and automatically generated trace tables.
- Small, meaningful visualisations for arrays, loops, searching/sorting and program flow.
- Save/load/export code locally; sharing only after privacy and security design.
- Guided exercises and progressive hints.
- Reusable, editable algorithm building blocks/templates. Explicit syllabus patterns include bubble sort and linear search. Other patterns (e.g. validation, sentinel-controlled input, counters, accumulators, maximum/minimum) should be added only when validated against the syllabus and recurring question styles.
- Avoid turning it into a full general-purpose programming IDE or adding non-syllabus language features without a clear educational reason.

No interpreter or pseudocode execution code is to be built during Phase 1.

## 2. Assessment and syllabus facts

Paper 2 is **Fundamental Problem-solving and Programming Skills**:
- 2 hours
- 75 marks
- Written paper; candidates answer all questions
- Answers are written in pseudocode
- Assesses syllabus sections 9–12

The four chapter mapping is therefore:
1. **Chapter 1 — Algorithm Design and Problem-solving (Section 9)**
2. **Chapter 2 — Data Types and Structures (Section 10)**
3. **Chapter 3 — Programming (Section 11)**
4. **Chapter 4 — Software Development (Section 12)**

### Chapter 1 — Section 9
- 9.1 Computational thinking: abstraction, its need/benefits/purpose, abstract models containing essential details; decomposition into sub-problems/modules.
- 9.2 Algorithms: definition; meaningful identifiers and identifier tables; input-process-output; sequence, selection and iteration; structured English, flowcharts and pseudocode; translating between these representations; stepwise refinement; logic statements.
- Teach planning before coding: identify inputs/outputs, data, decisions, repetition, modules and assumptions.

### Chapter 2 — Section 10
- 10.1 Data types: INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY and FILE in pseudocode; selecting types; records for grouping different fields under one identifier; define, read and write records.
- 10.2 Arrays: index, lower/upper bounds; selecting 1D vs 2D arrays; declarations and processing; **bubble sort** and **linear search**.
- 10.3 Files: why files are needed; pseudocode for text files containing one or more lines.
- 10.4 Introductory ADTs: stack, queue and linked list; their data/operations, features, use-case justification, adding/editing/deleting data and array-based implementations.
- Important scope distinction: the 2027–2029 syllabus explicitly says candidates are **not required to write pseudocode for stack, queue and linked-list structures** at this introductory AS level. Do not turn A2 data-structure implementation into a Paper 2 core requirement.

### Chapter 3 — Section 11
- 11.1 Programming basics: convert flowchart/structured English designs into pseudocode; declare and initialise constants/variables; assignment; arithmetic/logical expressions; keyboard input and console output; built-in functions/library routines.
- The syllabus says functions not in the pseudocode guide will be supplied, and string manipulation functions will always be provided in examinations. Teach candidates to use the supplied insert correctly rather than memorise an invented or language-specific function set.
- 11.2 Constructs: IF/ELSE and nested IF; CASE; count-controlled FOR; post-condition REPEAT; pre-condition WHILE; justify loop choice.
- 11.3 Structured programming: procedures/functions; when each is suitable; parameters; BYVAL/BYREF; headers/interfaces, arguments, return values; efficient pseudocode.

### Chapter 4 — Section 12
- 12.1 Program development life cycle: purpose; selecting a suitable lifecycle; waterfall, iterative and RAD; benefits/drawbacks; analysis, design, coding, testing and maintenance stages.
- 12.2 Program design: structure charts, decomposition into modules, parameters passed between modules, deriving pseudocode from structure charts; state-transition diagrams and their purpose.
- 12.3 Testing and maintenance: avoiding/exposing faults; syntax, logic and run-time errors; correcting errors; dry run, walkthrough, white-box, black-box, integration, alpha, beta, acceptance and stub testing; test strategy and test plan; normal, abnormal and extreme/boundary test data; perfective, adaptive and corrective maintenance; amending existing programs.

## 3. Critical syllabus-version controls

The 2027–2029 syllabus update page identifies **version 3 (October 2026)** as the latest version. Version 3 only updates a web link on page 43; version 2 clarified paper entry and calculator information. Recheck the current official document before final syllabus sign-off.

Do not assume older Paper 2 questions map perfectly to the 2027–2029 AS scope. Earlier papers remain valuable for problem-solving style, Cambridge pseudocode conventions and transferable skills, but some content may now sit in A Level sections or be outside the AS pseudocode-writing requirement. For example:
- Binary search and insertion sort are specified in A Level section 19.1, not as the explicit AS array algorithms in section 10.2.
- The AS 10.4 ADT wording does not require candidates to write pseudocode for stacks, queues or linked lists.
- Random-file handling and OOP material appear in the full pseudocode guide for the qualification but are not the same as the AS Paper 2 text-file requirement. Do not accidentally teach A2-only guide sections as Paper 2 core content.

## 4. Early past-paper and examiner-report findings

Initial papers opened:
- May/June 2026, 9618/21, variant 1: question paper and mark scheme.
- October/November 2025, 9618/21, variant 1: question paper and mark scheme.
- May/June 2025, 9618/21, variant 1: question paper and mark scheme.
- The public 9618 past-paper index lists Paper 2 variants across 2021–2026; continue sampling variants 21/22/23 and sessions to broaden coverage.

Initial observations from earlier-syllabus papers include integrated scenario questions involving:
- loop tracing and Boolean conditions;
- algorithm design and structured English;
- procedures/functions and return values;
- string extraction and parsing;
- text-file processing;
- records and 1D/2D arrays;
- testing, lifecycle and maintenance concepts;
- data-structure scenarios and tracing.

These observations are **not yet a frequency analysis** and must not be presented as a prediction of 2027 questions.

### Examiner-report lessons already identified (June 2025 Paper 2, variants 21–23)
- Candidates often start writing code before designing the solution. The report stresses choosing modules, procedure vs function, loop type, selection structure, variables and constants before coding.
- Pseudocode accuracy matters: missing declarations, missing ENDIF/loop terminators, incorrect function/operator syntax, wrong array indexing, wrong file modes, omitted filenames in file commands, and confusion between OUTPUT and RETURN all cost marks.
- Parameters should be passed through module interfaces rather than replaced with unnecessary prompts/INPUT statements inside the module.
- Use precise identifier names and correct data types.
- Explain the specific scenario rather than giving generic statements.
- Use the technical terms required by the question (e.g. exact test-data categories and maintenance types).
- Test data should match the stated constraints and use the correct normal/abnormal/extreme/boundary terminology.
- Mark schemes award discrete, identifiable points; answers should be precise, relevant and sufficiently distinct.

These are design requirements for the notes and future learning tools, not verbatim exam answers.

## 5. Pseudocode Pro reference review

Public pages reviewed:
- Home page and editor page.
- The editor advertises code search/file management, execution modes (live, run-on-editor-exit, run-on-click), pseudocode output, Java/Python views, syntax highlighting, error locations, trace tables, snippets/templates, save/share, AST/token views and keyboard/display options.
- Its public FAQ describes a tokenise → parse → transpile-to-JavaScript → browser execution architecture.
- No public source repository or open-source licence was identified from the reviewed public pages. Treat it as a product/reference to study, not code that can be copied. Do not inspect or reuse proprietary implementation bundles. If a public repository/licence is later found, review the licence before considering any reuse.

Potential differentiators for our later tool should be based on genuine learning improvements: a focused Cambridge AS interface, clear step execution, state/trace visualisation, precise beginner-friendly errors, guided tasks, speed and low-friction usability. Avoid adding features merely because a competitor lists them.

## 6. Resources reviewed / research queue

### Official primary sources
- 2027–2029 syllabus: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- 2027–2029 syllabus update (latest version 3, October 2026): https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf
- 2027–2029 pseudocode guide: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf
- Cambridge 9618 published/endorsed resources: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/published-resources/
- Cambridge 9618 qualification page and School Support Hub entry point: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/

### Past papers and reports
- Public 9618 past-paper index (2021–2026): https://papamarks.com/library/computer-science-9618/past-papers
- June 2026 Paper 2 variant 1: https://papamarks.com/library/papers/10477-9618-jun-2026-paper-2-v1
- November 2025 Paper 2 variant 1: https://papamarks.com/library/papers/10465-9618-nov-2025-paper-2-v1
- June 2025 Paper 2 variant 1: https://papamarks.com/library/papers/10453-9618-jun-2025-paper-2-v1
- June 2025 Principal Examiner Report (Paper 2 sections 21/22/23): https://qualifiedquest.com/papers/a-level/computer-science-9618/2025/9618_s25_er.pdf

### Reference tool
- Pseudocode Pro: https://www.pseudocode.pro/
- Pseudocode Pro editor: https://www.pseudocode.pro/editor

### Research still required
- Continue sampling the three variants (21/22/23) across recent sessions, recording only topic categories, task forms, skill combinations and mark-allocation patterns—not reproducing copyrighted question text.
- Compare the current syllabus to older syllabus versions to tag legacy topics correctly.
- Inspect the Cambridge pseudocode guide in detail for all Paper 2-relevant syntax, operators, arrays, records, loops, procedures/functions and text-file handling.
- Research endorsed textbook chapters and publicly available teacher notes/resources. Cambridge School Support Hub materials are access-controlled; do not claim to have reviewed them unless supplied by the user or otherwise accessible.
- No teacher's notes or school mock/exam papers were found in the user's currently searched Library results. If the user later supplies these, review them as supplementary evidence, while keeping the official syllabus authoritative.
- Research high-quality explanatory resources for abstraction, algorithms, records, arrays, files, programming constructs, lifecycle, diagrams and testing.
- Build a topic-to-question evidence matrix before drafting notes.

## 7. Quality standard and content rules

Every note chapter should be capable of teaching the topic independently, not merely listing facts. Use a consistent but not mechanically forced structure:
- learning outcomes and prerequisites;
- concept explanation from first principles;
- accurate Cambridge terminology and syntax;
- meaningful diagrams/annotated examples only where they clarify a concept;
- worked examples with reasoning and intermediate steps;
- common errors and why they fail;
- exam-answer technique tied to command words and mark-scheme evidence;
- original practice questions and fully reasoned solutions;
- a concise chapter recap / revision sheet when it genuinely helps;
- a syllabus coverage checklist.

Use original examples and original practice questions. Do not reproduce copyrighted Cambridge question text or long passages from textbooks, websites or mark schemes. Cite and link sources in internal research records. Mark any content outside the AS Paper 2 scope clearly or omit it.

Do not build empty decorative widgets, gratuitous diagrams, generic filler, arbitrary definitions/formulas lists, or interactive features without a clear learning purpose. There are no conventional calculation formulas expected as a major Paper 2 revision sheet; use syntax references, algorithm patterns, decision guides and exam checklists where appropriate.



## 9. Further teaching-resource and competitor review — 4 December 2026

### Official assessment-objective weighting — important design finding
The 2027–2029 syllabus specifies Paper 2 as **60% AO3 and 40% AO2, with 0% AO1**. AO3 is designing, programming and evaluating systems to solve problems; AO2 is applying knowledge and analysing problems computationally. This confirms that Paper 2 notes should not be built as a passive definitions-only textbook. Learners need to understand concepts, apply them to unfamiliar scenarios, design solutions, write precise pseudocode and evaluate/debug their work. This is directly confirmed by the official syllabus assessment-objective table.

### Cambridge-endorsed textbooks and teacher resources
Cambridge's published-resources page identifies:
- *Computer Science for Cambridge International AS & A Level*, Cambridge University Press, 2019 (supports the syllabus from 2021); accompanying digital teacher resource includes chapter-by-chapter support, lesson plans, answers and printable worksheets.
- *Cambridge International AS & A Level Computer Science: Student's Book*, Hachette Learning, 2019 (also supports the syllabus from 2021).
- A revision guide and digital teacher resource are listed as related endorsed titles.

The 2027–2029 syllabus update says earlier endorsed textbooks remain suitable; however, the official syllabus v3 and 2027–2029 pseudocode guide still control exact coverage and syntax. Teacher resources may require school/teacher access. Do not claim to have read restricted materials.

### CS with ZAK — direct Paper 2 competitor/reference
Public product page: https://cswithzak.com/books/as-paper-2
- Dedicated AS Paper 2 book with chapters mapped to sections 9–12 and a separate write-in workbook.
- Public page provides a free Chapter 10 preview; the full book/ebook and workbook are paid.
- It describes a strong learning pattern: pseudocode written in exam style, algorithms traced/run and explained step-by-step, plus a workbook for writing code, completing trace tables and correcting algorithms.
- The platform also advertises a pseudocode playground, trace-table tools, flowchart studio, algorithm lab, data-structure playground, marking and testing tools.
- Use the publicly visible structure and learning goals as benchmarking only. Do not copy its text, code, exercises, diagrams or paid material. No purchase is required for this project.

### PapersDock / Sir Taha Ali
Public site: https://www.papersdock.com/
- The public site positions itself as an A-Level Computer Science platform with guided problem-solving, compiled topic notes/past-paper resources, a pseudocode compiler, and exam preparation.
- It advertises a pseudocode compiler that runs and visualises output in real time and an AI pseudocode logic checker (listed as coming soon).
- The public page states May/June 2027 batch registration is closed and its course resources are not all openly exposed in the page crawl.
- Public PapersDock YouTube material exists for Paper 2 pseudocode topics. Use publicly available videos as supplementary teaching examples only, and verify every claim and algorithm against the current syllabus/official guide.
- No public source repository/open-source licence for the PapersDock compiler was identified during this review. Do not copy proprietary source or implementation.

### Sir Aamir Iqbal — CS with Aamir
Public site: https://www.cswithaamir.com/
- The site advertises notes, PowerPoint slides and worksheets organised by syllabus topic, including an AS & A Level 9618 course map.
- It states AS sections 1–12 correspond to Papers 1 and 2 and offers 9618 study materials. The separate 9618 study/exam guide book is shown as coming soon on the page reviewed; current book sales shown prominently are for O Level/IGCSE.
- Useful as a teacher-authored supplementary source if individual 9618 topic resources are accessible. Confirm the syllabus year and exact topic before relying on a resource. Do not confuse the site's O Level pseudocode content with 9618 AS requirements.

### Wai Lin Htet — gated 9618 notes
Public course overview: https://wai-lin-htet.github.io/wailinhtet-academic-site/CS_9618_Alevel_wh.html
- The site describes section-by-section AS/A Level notes, worked examples and exam tips. Section 1 is public; sections 2–20 require Google sign-in and teacher approval.
- The public Section 9 overview includes binary search in the AS algorithm list, even though the 2027–2029 syllabus places binary search in A Level section 19.1 rather than the explicit AS section 10.2 array algorithms. This is a useful concrete warning that even well-presented notes need syllabus-version and section-scope auditing.
- Respect the sign-in/teacher approval; do not attempt to bypass gated material. Use only public content unless the user has legitimate access and supplies it.

### Save My Exams — Paper 2 exam guide
Public guide: https://www.savemyexams.com/a-level/computer-science/cie/19/revision-notes/21-exam-skills/paper-guides/paper-2-problem-solving-and-programming/
- Guide updated 16 October 2026 and covers Paper 2 overview, the exam insert, question types, pseudocode technique, trace tables and test data.
- It correctly highlights the need to use Cambridge pseudocode and the provided insert, and distinguishes Paper 2 from Paper 4 programming languages.
- Its reported 60% AO3 / 40% AO2 split matches the official 2027–2029 syllabus component table.
- Use it as a secondary exam-technique resource, not as a substitute for the official syllabus or guide.

### ZNotes
- The Cambridge-endorsed-resource ecosystem and teacher-resource pages point to concise ZNotes AS revision booklets, but the public references reviewed warn that some ZNotes Computer Science notes were written for earlier syllabus versions and may have different section numbering.
- Treat ZNotes as a concise supplementary revision source only after mapping each relevant point to 2027–2029 syllabus sections 9–12.

### Resource-quality policy
1. Official Cambridge syllabus and pseudocode guide remain authoritative.
2. Cambridge-endorsed coursebooks are the strongest supplementary conceptual references.
3. Examiner reports and question papers reveal answer demands and common mistakes, but older-paper content must be re-mapped.
4. Teacher-authored resources (Sir Aamir, PapersDock, Wai Lin Htet) are useful for explanations and examples, but verify scope, year, and technical correctness.
5. Commercial platforms/books may be inspected through public previews; do not purchase, reproduce or bypass restricted material.
6. The user's own teacher notes and school mock papers have not been found in the searchable Library or prior-context search. No specific Paper 2 handout/mock filename is currently available.

### Additional source links
- CS with ZAK Paper 2 book: https://cswithzak.com/books/as-paper-2
- PapersDock: https://www.papersdock.com/
- CS with Aamir: https://www.cswithaamir.com/
- Wai Lin Htet 9618 notes: https://wai-lin-htet.github.io/wailinhtet-academic-site/CS_9618_Alevel_wh.html
- Save My Exams Paper 2 guide: https://www.savemyexams.com/a-level/computer-science/cie/19/revision-notes/21-exam-skills/paper-guides/paper-2-problem-solving-and-programming/



## 10. Official pseudocode guide — Paper 2 syntax and scope audit

The 2027–2029 Cambridge pseudocode guide has now been checked across its Paper 2-relevant sections. It is the syntax source of truth for the future notes and, later, the pseudocode tool.

### Core notation and declarations
- Data types explicitly used in AS section 10.1: INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY and FILE.
- Identifiers are mixed case, start with a letter, use letters/digits/underscore, and are case-insensitive. Avoid keywords as identifiers; choose meaningful names.
- Explicit variable declaration is good practice: `DECLARE Identifier : TYPE`.
- Constants use `CONSTANT Identifier = literal`; the value must be a literal, not an expression/variable/another constant.
- Assignment uses the left-arrow operator `←`, not equals.
- CHAR literals use single quotes; STRING literals use double quotes; BOOLEAN values are TRUE/FALSE.
- REAL values are represented with at least one digit on each side of the decimal point.

### Arrays and records
- Arrays are fixed-length, homogeneous collections; use square-bracket indexing.
- State lower and upper bounds explicitly; Cambridge generally uses a lower bound of 1, but never assume an index base if the question gives another one.
- 1D declaration: `DECLARE Name : ARRAY[lower:upper] OF TYPE`.
- 2D declaration: `DECLARE Name : ARRAY[lower1:upper1,lower2:upper2] OF TYPE`.
- Do not assign to a whole range of array elements using an invented slice syntax; use a loop to process each element.
- Record fields are declared inside `TYPE ... ENDTYPE`; access fields with dot notation. Arrays of records are valid and are relevant to Paper 2.

### Expressions and selection
- Use Cambridge arithmetic and logical operators, including /, DIV, MOD, AND, OR, NOT and relational comparisons.
- String concatenation uses `&`; OUTPUT can list several values separated by commas.
- IF structures end with ENDIF; CASE structures end with ENDCASE and may include OTHERWISE as the final branch.
- Keep the difference between assignment (`←`) and comparison (`=`) explicit.

### Iteration
- FOR is count-controlled, with integer control variable, inclusive start/end values and NEXT identifier. STEP can be positive or negative.
- REPEAT ... UNTIL is post-condition: body executes at least once; the loop terminates when the condition becomes TRUE.
- WHILE ... ENDWHILE is pre-condition: the condition is tested before each iteration; the body may execute zero times.
- Notes should teach the selection of a loop from the problem's stopping/counting requirements, not merely show three syntaxes.

### Procedures and functions
- Procedures use PROCEDURE ... ENDPROCEDURE and are called with CALL.
- Functions use FUNCTION ... RETURNS TYPE ... ENDFUNCTION; RETURN immediately exits and supplies the value.
- Function calls are used inside expressions; do not prefix a function call with CALL.
- Parameters follow their declared order and type. BYVAL/BYREF can be specified for procedures; if unspecified, BYVAL is assumed. Parameters should not be passed by reference to a function.
- Teach module interfaces, parameters vs arguments, local scope, decomposition and choosing procedure vs function.

### Text-file handling
- Paper 2 text-file operations use OPENFILE FOR READ/WRITE/APPEND, READFILE, WRITEFILE, EOF and CLOSEFILE.
- READFILE reads the next line into a STRING variable.
- EOF returns TRUE when there are no more lines (including an empty file opened for READ).
- WRITE replaces/creates the file; APPEND adds after existing content.
- Open one mode at a time and close files when finished.
- Do not teach random/direct file access as Paper 2 core; this belongs to A Level file organisation/access.

### Whole-guide features that are not automatically Paper 2 core
The guide covers the whole 9618 qualification, not just AS Paper 2. Its sections on enumerated/pointer/set/class-object types, random-file handling, OOP and advanced structures must be filtered against the AS syllabus. The 2027–2029 AS section 10.1 specifically requires ordinary data types and record structures; do not import every data type shown in the full guide. AS 10.4 explicitly does not require candidates to write pseudocode for stack, queue or linked-list structures.

### Insert and function-name discipline
The exam insert is supplied. The notes should train the student to consult it for exact built-in functions/operators, parameter order and return types. Do not teach candidates to invent language-specific methods or assume that names shown in an older pseudocode guide are identical to names printed in a particular exam insert. The syllabus states that string manipulation functions will always be provided.

### Additional scope correction from resource review
The 2027–2029 syllabus Section 9.1 explicitly lists **abstraction and decomposition**. It does not list pattern recognition as a Paper 2 learning objective. Some external resources bundle pattern recognition into computational thinking; keep it out of the required Paper 2 core unless Cambridge adds it in a later syllabus update. Likewise, external AS summaries that list binary search under Section 9 must be corrected: the explicit AS Section 10.2 algorithms are bubble sort and linear search, while binary search is A Level section 19.1.

### Implications for the future pseudocode workshop
The interpreter must not silently accept Python, Java, JavaScript or generic pseudocode syntax as if it were Cambridge syntax. It should use a versioned Cambridge AS 9618 subset, display syntax-specific feedback, and keep any A2-only syntax out of the AS mode. The exam insert's supplied built-ins should be a configurable/reference layer, not an assumption that every possible function must be hard-coded into the first release.



## 12. Broader examiner-report sampling — 2024 sessions

Expanded the evidence base beyond the June 2025 report.

### May/June 2024 examiner report
Reviewed Paper 2 variant 21 and variant 22 commentary in the published report.
Recurring findings:
- Questions are scenario-driven: candidates must analyse the requirement before designing the solution and identify structures such as iteration.
- Use the prescribed Cambridge pseudocode and the supplied Insert; do not import language-specific functions.
- Correct technical vocabulary and precision matter.
- Candidates confuse OUTPUT with RETURN, omit function terminators, fail to initialise variables, and misuse function results.
- Parameters should be passed through the module header/interface; avoid replacing them with extra prompts/INPUT statements inside the subroutine.
- String processing requires careful loop bounds, especially when extracting multiple characters near the end of a string.
- Text-file handling errors include incorrect modes, missing file names in CLOSEFILE, incorrect EOF use and missing file-name quotation marks.
- In array/record contexts, initialise all required elements and choose the appropriate structure rather than defaulting to a 2D array or file.
- Some earlier-syllabus questions tested linked-list implementation in pseudocode. This is legacy evidence only: the 2027–2029 AS syllabus explicitly does not require pseudocode for stack, queue or linked-list structures.

### October/November 2024 examiner report
Reviewed Paper 2 variant 21 and variant 22 commentary.
Recurring findings:
- Read the exact condition and implement it precisely; small changes such as equality vs greater-than-or-equal can change the algorithm.
- Correctly use functions and capture their return values rather than calling a function and testing an unrelated flag.
- Use exact function syntax and close brackets; string functions and output formatting are common sources of small but consequential errors.
- File handling must use the correct mode, include literal filenames where required, close files, and only test EOF on a file opened for reading.
- The scenario and question wording determine which design elements are required; do not continue giving information from an earlier subpart when the later subpart has moved to a different design stage.
- Answers should be precise, specific, technically accurate and clearly structured.

### Combined evidence across 2024–2026
Across the reports reviewed, the same skill families recur:
1. Requirement analysis before coding.
2. Choosing the right variables, data types, constants, modules and parameters.
3. Translating scenario/structured English/flowchart into sequence, selection and iteration.
4. Tracing values and identifying off-by-one / boundary / loop termination errors.
5. Writing procedures/functions with correct headers, arguments, RETURN and end markers.
6. Processing strings and arrays with correct indices and function signatures.
7. Processing text files with correct mode, READFILE/WRITEFILE/EOF/CLOSEFILE sequence.
8. Applying technical terminology to the exact scenario.
9. Selecting suitable test data and distinguishing error types / testing methods / maintenance types.

These are repeated examiner observations, not a guarantee of the distribution or wording of the 2027 examination.

### Legacy-content filter strengthened
Recent older papers include questions on stack/queue/linked-list pseudocode and binary search. Those questions can still train tracing and general reasoning, but must not be represented as required 2027–2029 AS pseudocode content where the syllabus has narrowed the expectation. The new notes should clearly label:
- **Core 2027–2029 AS** — explicitly required by Sections 9–12.
- **Transferable practice** — useful problem-solving patterns from older papers that remain valid but are not separately specified as a syllabus algorithm.
- **A2 / out of Paper 2 scope** — e.g. binary search, insertion sort, random-file access, and pseudocode implementation of ADTs beyond the AS requirement.

### Additional report links
- May/June 2024 Principal Examiner Report: https://dynamicpapers.com/paper/2015/09/9618_s24_er/
- October/November 2024 Principal Examiner Report: https://dynamicpapers.com/paper/2015/09/9618_w24_er/
- November 2024 Paper 2 public paper index: https://www.papersdaddy.com/cambridge/a-level/computer-science-for-first-examination-in-2021-9618/2024-oct-nov
- June 2024 Paper 2 public paper index: https://www.papersdaddy.com/cambridge/a-level/computer-science-for-first-examination-in-2021-9618/2024-may-june

## 13. Current progress checkpoint

- Paper 1 remains frozen at final release-readiness checkpoint Section 52; no deployment or merge has occurred.
- New Paper 2 branch created: `cs/paper2-notes`, based on `cs/notes-quality-upgrade`.
- Official 2027–2029 Paper 2 section map established; confirmed Paper 2 component weighting is 60% AO3, 40% AO2 and 0% AO1.
- Reviewed Paper 2 variant-21 papers from June 2026, November 2025 and June 2025; reviewed June 2025 variants 21/22/23 and June/November 2024 Paper 2 examiner-report commentary (variants 21/22). Official pseudocode guide audited for declarations, arrays, records, operators, selection, loops, modules and text files.
- Pseudocode Pro, PapersDock, CS with ZAK, Sir Aamir Iqbal, Wai Lin Htet, Save My Exams, ZNotes and Cambridge-endorsed textbook resources reviewed at public-page level; source/material reuse not authorised.
- No Paper 2 source code or chapter notes have been implemented yet.
- Next task: continue the research matrix and compare syllabus/pseudocode guide requirements with recent papers and endorsed/teacher resources. Do not start drafting chapter notes until the research coverage is sufficiently broad and the chapter boundaries are signed off.
