# Computer Science Paper 2 — Research and scope baseline

## Current hosting and release boundary — 5 December 2026

The canonical site is now GitHub Pages at https://jalal2431.github.io/StudyHub/, from the public `jalal2431/StudyHub` repository's `main` branch. The owner confirms that this URL has been added to Supabase Auth Redirect URLs and the previous Vercel redirect was retained. The Supabase Site URL was not independently verified. Vercel is the retired host: all older references below to Vercel previews, preview builds or Vercel production are historical records, not current tasks. Do not create Vercel deployments.

GitHub Pages publishes from `main`. The repository owner has explicitly authorised routine, small, reviewable commits directly to `main` for this StudyHub workstream; preserve existing Paper 1 content and user progress, avoid unnecessary schema changes, and run the relevant regression workflow after each change. The Paper 2 dashboard redesign and pseudocode workshop are merged and published. Paper 1 remains under active review: the four current chapter banks cover syllabus sections 1–4 only, and sections 5–8 remain outstanding.

**Qualification:** Cambridge International AS & A Level Computer Science 9618  
**Exam target:** May/June 2027, Administrative Zone 4  
**Syllabus authority:** 2027–2029 syllabus, latest update version 2 (December 2025; rechecked 4 December 2026)  
**Integration status:** PR #23 is merged; the canonical Paper 2 implementation is on `main`. No active Paper 2 integration branch remains.  
**Research/source branch:** `cs/paper2-notes` is a historical research branch, not the deployment source.  
**Status (5 December 2026):** Paper 2 Sections 9–12 chapter drafts and the global internal content audit are complete. The dashboard redesign and workshop are merged into `main` and published through GitHub Pages. The workshop includes a bounded AST interpreter with regression-tested declarations, expressions, control flow, procedures/functions, parameter passing, arrays, records, typed input/output and in-memory text files, plus six runnable example test profiles. Lexer, parser and static-semantic suites report 414/414 combined assertions. The Paper 2 dashboard now contains a 97-entry searchable pseudocode reference, cross-checked against the official 2027–2029 guide and publicly available 2025–2026 Paper 2 Inserts. The Section 12 test-data explorer has dedicated behaviour tests. Remaining engineering work includes active examination Insert metadata ingestion and true live debugger controls; the current trace is recorded-event review. External teacher review is unavailable, so content has instead been independently cross-checked against the official syllabus/guide, recent question papers, mark schemes, Inserts and examiner-report observations. Live browser acceptance is intentionally deferred at the owner's request; Section 12 remains a teaching draft.

## Independent online cross-check — 5 December 2026

External teacher review is not available for this project. To strengthen the internal review without pretending it is external approval, the current Paper 2 material was triangulated against the official syllabus and pseudocode guide, recent question papers, mark schemes, Inserts and examiner-report observations.

### Primary scope and syntax checks
- [Official 9618 syllabus, 2027–2029](https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf): confirms Paper 2 assesses Sections 9–12, candidates write pseudocode, and the exam Insert supplies functions/operators. Section 10.4 explicitly says candidates are not required to write pseudocode for stack, queue and linked-list structures.
- [Official 9618 pseudocode guide, 2027–2029](https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf): confirms Cambridge's declarations, data types, operators, selection, loop, routine and text-file conventions. In particular, the 9618 WHILE form is `WHILE condition` followed by the body and `ENDWHILE`; do not import a `DO` token from a different Cambridge pseudocode specification.
- The guide's index also includes A Level material. Random-file operations and OOP constructs are deliberately excluded from this Paper 2 reference and workshop subset.

### Recent assessment-material checks
- May/June 2025, 9618/22 mark scheme and Insert: cross-checks text-file processing with `OPENFILE`, `READFILE`, `EOF`, `CLOSEFILE`, array counting, string/numeric conversion and date functions. The mark scheme awards separate algorithm steps for opening/closing, looping to EOF, reading, extracting/converting data, updating counts and producing output.
- October/November 2025, 9618/22 mark scheme: cross-checks recognition of selection, iteration and subroutine calls in combined examples, as well as data types and expression evaluation.
- May/June 2026, 9618/21 Insert: cross-checks the current range of supplied string/character functions (`LEFT`, `RIGHT`, `MID`, `LENGTH`, `TO_UPPER`, `TO_LOWER`, `NUM_TO_STR`, `STR_TO_NUM`, `IS_NUM`, `ASC`, `CHR`), numeric functions (`INT`, `RAND`), date functions (`DAY`, `MONTH`, `YEAR`, `DAYINDEX`, `SETDATE`, `TODAY`), `EOF`, and the listed operators.
- May/June 2026, 9618/21 examiner report: stresses accurate technical terminology, clear and well-structured pseudocode, and making effective use of the supplied Insert.

Public paper/mark-scheme/Insert mirrors used as convenient reading copies (the documents themselves are Cambridge assessment materials):
- [May/June 2025 Paper 22 mark scheme](https://dynamicpapers.com/paper/2015/09/9618_s25_ms_22/)
- [May/June 2025 Paper 22 Insert](https://dynamicpapers.com/paper/2015/09/9618_s25_in_22/)
- [October/November 2025 Paper 22 mark scheme](https://dynamicpapers.com/paper/2015/09/9618_w25_ms_22/)
- [May/June 2026 Paper 21 Insert](https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Insert%20%2021/)
- [May/June 2026 Paper 21 examiner report](https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Examiner%20Report/)

### Consequences for StudyHub
1. The Pseudocode Reference now lists the AS Paper 2 reserved words, operators, data types, guide functions and illustrative functions found in recent Inserts. Insert functions are labelled as examples because the exact catalogue and signatures vary by examination.
2. The reference explicitly separates AS requirements from A Level-only random-file/OOP syntax and records the syllabus/guide FILE wording mismatch instead of inventing a declaration form.
3. Section 10.4 remains conceptual and does not demand stack/queue/linked-list implementation pseudocode.
4. Section 12 remains a teaching draft. The online checks support syllabus and assessment alignment, but they do not substitute for a timed learner trial or an external teacher's judgement.
5. Live browser acceptance is intentionally deferred at the owner's request.

## 1. Project boundary and phases

This is the Paper 2 workstream, now integrated into the canonical `main` branch. Paper 1 remains active in parallel: the current four chapter banks are undergoing examiner-style content review, and syllabus sections 5–8 are not yet developed. Browser acceptance is intentionally deferred at the owner's request; automated source-level regression remains the current verification boundary. Older Vercel preview/build notes in this research log are historical; the current host is GitHub Pages from `main`. The owner has authorised routine direct commits to `main`; keep changes targeted, preserve existing content and data, and verify each commit.

### Phase 1 — research and complete chapter notes
1. Verify the complete Paper 2 scope against the latest 2027–2029 syllabus and official pseudocode guide.
2. Analyse a broad selection of Paper 2 question papers, mark schemes and principal examiner reports.
3. Compare endorsed textbooks, reputable teaching resources and publicly available teacher/student notes; label older-syllabus material.
4. Build a topic-by-topic coverage matrix and identify recurring question demands, common errors and marking expectations.
5. Write four complete chapter notes, one per Paper 2 syllabus section (9–12), with carefully chosen diagrams, worked examples, exam-style practice and concise revision sheets where genuinely useful.
6. Audit every chapter against the syllabus and the researched exam requirements before calling Phase 1 complete.

### Phase 2 — pseudocode workshop
Plan and maintain an original, responsive, fast, browser-based Cambridge pseudocode learning environment. The idea is inspired by the learning problem solved by Pseudocode Pro, not a request to copy its source code or interface.

**Current implementation status (5 December 2026):** This phase is implemented, merged into main and published through GitHub Pages. The lexer, parser, static semantic analyser, bounded AST runtime and in-memory text-file lifecycle are implemented and regression-tested. Six student-facing example profiles have automated expected-output and virtual-file checks. Remaining work includes active examination Insert metadata loading and live browser/mobile/accessibility acceptance. The trace viewer reviews recorded before/after statement snapshots; true pause/resume execution and breakpoints are not implemented.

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

The official 2027–2029 syllabus update notice identifies **Version 2 (December 2025)** as the latest update. It clarifies which papers are taken for each level and the use of calculators; it does not change Paper 2 topic scope. The currently served syllabus PDF cover and change-history still display Version 1 (September 2024), so record that metadata discrepancy rather than claiming a later Version 3.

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
- 2027–2029 syllabus update (latest Version 2, December 2025): https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf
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



## 14. Second-pass official syllabus and pseudocode guide audit — 4 December 2026

The official Cambridge documents have been opened and checked directly, not just linked as future references.

### Official assessment structure — verified wording
Paper 2 is a compulsory AS written paper assessing Sections 9–12. The syllabus says candidates answer a number of short and longer questions, testing programming knowledge and skills. Candidates are **not required to write programming code**; instead, they use pseudocode. The examination provides an Insert containing the pseudocode built-in functions and operators. This is a crucial distinction for the notes and later tool: the tool is a Cambridge pseudocode learning/execution environment, not a Python/Java IDE, and students must learn to use the exam Insert.

Paper 2 component weighting is:
- AO1: 0%
- AO2: 40%
- AO3: 60%

Do not confuse this component-specific weighting with the weighting of assessment objectives across the whole AS qualification (AO1 30%, AO2 40%, AO3 30%). Both tables appear in the syllabus.

### Full Paper 2 syllabus checklist — confirmed from the official subject-content pages

**Section 9 — Algorithm Design and Problem-solving**
- 9.1 Abstraction: need, benefits, purpose and producing an abstract model by retaining essential details only.
- 9.1 Decomposition: breaking a problem into sub-problems leading to program modules (procedures/functions).
- 9.2 Algorithm definition: a solution expressed as a sequence of defined steps.
- Suitable identifiers and identifier tables.
- Input, process and output.
- Sequence, selection and iteration.
- Documenting an algorithm with structured English, flowcharts or pseudocode.
- Translate structured English ↔ pseudocode and flowchart ↔ pseudocode.
- Stepwise refinement until a task is sufficiently detailed to be programmed.
- Logic statements to define parts of an algorithm.

**Section 10 — Data Types and Structures**
- 10.1 Select/use INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE; pseudocode types also include ARRAY and FILE.
- 10.1 Explain why records group different data types under one identifier; define, read and save record data in pseudocode.
- 10.2 Array terminology: index, upper bound, lower bound.
- 10.2 Choose 1D vs 2D array for a task; write and process both.
- 10.2 Bubble sort and linear search.
- 10.3 Why files are needed; pseudocode for text files containing one or more lines.
- 10.4 Understand ADTs as data plus operations; recognise stack, queue and linked list; explain their features and justify use; use them to store data and add/edit/delete items; describe array implementations.
- 10.4 Explicit note: candidates are not required to write pseudocode for stack, queue and linked-list structures. This does not mean the ADT concepts or operations are excluded.

**Section 11 — Programming**
- 11.1 Convert a given program flowchart or structured-English design into pseudocode.
- 11.1 Declare/initialise constants and variables; assignment; arithmetic/logical expressions; keyboard input and console output.
- 11.1 Use built-in functions/library routines. Functions not in the pseudocode guide will be supplied; string manipulation functions will always be supplied.
- 11.2 IF with ELSE and nested IF; CASE.
- 11.2 Count-controlled, post-condition and pre-condition loops; justify why one loop is more suitable than another.
- 11.3 Define/use procedures and functions; explain when to use each; use parameters passed by value or reference; use correct terminology (header, interface, parameter, argument, return value); write efficient pseudocode.

**Section 12 — Software Development**
- 12.1 Purpose of a program development lifecycle; why different lifecycles suit different programs; waterfall, iterative, RAD; principles, benefits and drawbacks; analysis, design, coding, testing, maintenance stages.
- 12.2 Structure charts: purpose, decomposition into subtasks, parameters passed between modules, construct a chart, derive pseudocode from it.
- 12.2 State-transition diagrams: purpose in documenting an algorithm.
- 12.3 Expose/avoid faults; locate, identify and correct syntax, logic and run-time errors.
- 12.3 Testing methods: dry run, walkthrough, white-box, black-box, integration, alpha, beta, acceptance, stub.
- 12.3 Need/contents of test strategy and test plan; choose normal, abnormal and extreme/boundary data.
- 12.3 Continuing maintenance and differences between perfective, adaptive and corrective maintenance.
- 12.3 Analyse an existing program and amend it to enhance functionality.

### Official pseudocode guide — full structure audited
The official guide is version 1, September 2024, explicitly for 2027–2029 examinations. Its contents cover:
1. Exam pseudocode presentation (font, indentation, case, line numbering, comments).
2. Variables, constants and data types (data types, literals, identifiers, declarations, constants, assignment).
3. Arrays (declarations and use).
4. User-defined data types (enumerated, pointer, records, sets, classes/objects and ADT definitions).
5. Common operations (input/output, arithmetic, relational, logic, string and numeric functions).
6. Selection (IF, CASE).
7. Iteration (FOR, REPEAT, WHILE).
8. Procedures/functions and BYVAL/BYREF.
9. File handling (text files and random files).
10. Object-oriented programming (methods/properties, constructors/inheritance).

The guide is whole-qualification guidance, not a standalone AS scope list. Use the syllabus to decide which guide sections apply to Paper 2:
- Direct AS relevance: Sections 1–3; record syntax from Section 4; relevant operations from Section 5; Sections 6–8; text-file subsection 9.1.
- Whole-guide/A2 content requiring exclusion from Paper 2 core unless specifically requested by a syllabus bullet: enumerated and pointer types, set/class/object and advanced ADT definitions in Section 4; random-file subsection 9.2; OOP Section 10.
- Important nuance: Section 4's record syntax is required for AS even though the same section also contains A2-only data types. Filter at sub-section level rather than excluding all of Section 4.

### Pseudocode guide details newly checked
- Exam presentation: monospaced font, consistent indentation (usually three spaces), uppercase keywords, mixed-case identifiers, and comments prefixed by //.
- Identifier syntax: starts with a letter; uses letters, digits and underscore; avoid reserved keywords; use meaningful names.
- Literal conventions: CHAR uses single quotes; STRING uses double quotes; BOOLEAN is TRUE/FALSE; REAL literals have a digit either side of the decimal point; DATE format should be explicitly understood.
- Array syntax uses square brackets and explicitly stated lower/upper bounds; arrays are fixed-length and homogeneous.
- Input/output: INPUT identifier; OUTPUT values, including comma-separated output items.
- Arithmetic: +, -, *, /, DIV and MOD; division produces REAL. Relational operators: >, <, >=, <=, =, <>. Logical operators: AND, OR, NOT. Use parentheses for clarity in complex expressions.
- The guide provides some string/numeric functions, but the examination Insert controls which supplied built-ins/operators are available in a particular paper. Candidates are expected to use the provided definitions/signatures, not invent calls.
- CASE may use OTHERWISE as the final branch and ranges; clauses are tested in sequence, and only the first matching branch runs.
- FOR is inclusive from start to end; if start > end it does not run; STEP may be positive or negative; NEXT repeats the control identifier as good practice.
- REPEAT is post-condition and runs at least once; it terminates when the condition becomes TRUE.
- WHILE is pre-condition and may run zero times; it terminates when the condition becomes FALSE.
- Functions return a single value; RETURN immediately exits the function; function calls are expressions and must not be prefixed by CALL. Procedures are called with CALL. Parameters are BYVAL by default; BYREF is available for procedures; parameters should not be passed by reference to functions.
- Text files: READ/WRITE/APPEND; WRITE replaces existing content; READFILE reads the next line into STRING; EOF indicates no more lines (also true for an empty read-opened file); WRITEFILE writes data; CLOSEFILE closes the file.

### Important correction/precision note: exam Insert
The Cambridge syllabus says candidates receive an Insert with built-in functions and operators. The pseudocode guide states that string manipulation functions will always be provided in examinations. Therefore our notes should teach the *problem-solving use* of string functions and how to read a supplied signature, but should not turn memorising every function name into a learning objective. In the future tool, built-in functions should be defined in a replaceable Cambridge Insert library and the UI should distinguish guide syntax from Insert-provided functions.

## 15. Broader recent-paper sample — 2026 variants 22/23 and 2025 variants 22/23

### May/June 2026, Paper 22
Reviewed the published question-by-question analysis and mark-scheme commentary for 9618/22:
- 75 marks, six compulsory questions, 2 hours, no calculator, exam Insert supplied.
- A 27-mark integrated house-alarm question combined pseudocode password validation, state-transition diagrams, test data, lifecycle stages and testing methods.
- Other question areas included abstraction and identifier/process analysis, searching a large text file described in steps, stack/ADT use, bubble sort and a Swap procedure, and a 2D-array grid-cipher algorithm.
- Examiner/mark-scheme detail: validation flags need appropriate BOOLEAN types and initial values; scan string characters with a supplied MID function; use precise logical conditions; test data should isolate one rule at a time; lifecycle stages need exact names; state-transition events must be new/valid; a bare word such as “decomposition” or “module” may not earn a design-output mark without a concrete design artefact.

### May/June 2026, Paper 23
Reviewed the question paper text and selected question sections:
- Initial questions tested REPEAT-loop identification/iteration count, data types, assignment and Boolean logic in a robot-vacuum scenario.
- Other sections included string/file search using a procedure, an ADT/linked-list scenario, algorithm tracing and factor identification, 2D arrays, record structures and a report-producing procedure.
- This demonstrates a mixture of short conceptual/theory parts, trace-table work, structured algorithm completion and longer pseudocode design. The paper also illustrates that a scenario may combine records, arrays, loops, functions/procedures and output formatting.
- The 2026 paper's linked-list implementation is prior-syllabus evidence. For the 2027–2029 notes, teach the ADT concepts/operations and array-implementation understanding explicitly required, but do not make writing linked-list implementation pseudocode a required AS learning outcome.

### October/November 2025, Paper 22
Reviewed the paper's published topic/mark breakdown and question outline:
- Data Types and Structures: 46 marks; Programming: 18; Algorithm Design and Problem-solving: 6; Software Development: 5.
- Questions included classifying examples as selection/iteration/subroutines, arrays, records/data structures, and a range of programming and algorithm tasks.
- This is a single variant distribution, not a stable chapter weighting. Do not predict future mark shares from one paper.

### October/November 2025, Paper 23
Reviewed the full question-paper text and selected sections:
- Library-routine benefits; reasons for using subroutines; interpreting function header terms; evaluating expressions involving LENGTH, MONTH, NUM_TO_STR, MID and STR_TO_NUM.
- Text-file writing from an array; stack implementation using an array and pointer; extracting values from a delimited string into an array; array processing and trace reasoning; record-based library loan data.
- The paper is valuable for seeing the variety of pseudocode completion and explanation formats, but ADT implementation questions are legacy content relative to the current explicit AS wording and must be treated carefully.
- The exam Insert supplies exact built-in function names and signatures; teach students to use that Insert rather than memorise function lists from notes.

### Cross-paper design implications
- A single large scenario can combine algorithm writing, state-transition diagrams, test data and lifecycle/testing theory.
- Notes must support both short direct questions (identify, state, describe, explain) and multi-mark algorithm construction/completion.
- Teach precise test-data design: each test should target a specific rule, and expected behaviour/reason must be stated.
- Include trace tables and variable-state reasoning as a skill, not as a decorative widget.
- Teach arrays/records/files together through realistic data-processing scenarios; make the data model explicit before code.
- Explain the distinction between the purpose of a procedure and a function, their interfaces/parameters, and how return values are used.
- Use the current Insert and exact question wording to decide function syntax.
- Include diagrams only when they teach a real syllabus skill: flowcharts, structure charts, state-transition diagrams, array layouts, record layouts, and test lifecycle diagrams have clear justification.
- Do not treat 2025/2026 chapter mark distributions as predictions; variants differ substantially.

### New source links
- May/June 2026 Paper 22 analysis: https://www.aibuddy.sg/blog/a-level-past-papers/cambridge-a-level-computer-science-9618-paper-22-may-june-2026/
- May/June 2026 Paper 23 question paper: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2023/
- October/November 2025 Paper 22 overview: https://prepwithtee.com/yearly/a-level/computer-science-9618/2025/9618-22-oct-nov
- October/November 2025 Paper 23 question paper: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_23.pdf
- Cambridge official 2027–2029 syllabus: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- Cambridge official 2027–2029 pseudocode guide: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf



## 17. Chapter 1 specific research — Section 9 (research kickoff, not notes draft)

Overall research has progressed enough to begin the first chapter's targeted evidence review. This section records the research findings and design requirements; it is not the finished student-facing chapter.

### Chapter 1 exact coverage
Chapter 1 must cover only the official Section 9 requirements:
- 9.1 Abstraction: why it is needed, benefits, purpose, and constructing an abstract model by retaining essential details.
- 9.1 Decomposition: break a problem into sub-problems, leading to modules (procedures/functions).
- 9.2 Algorithm: a solution to a problem expressed as a sequence of defined steps.
- Meaningful identifiers and identifier tables.
- Input, process and output.
- Sequence, selection and iteration.
- Structured English, flowcharts and pseudocode as ways to document algorithms.
- Convert structured English to pseudocode; convert flowcharts to pseudocode; draw flowcharts from structured English and pseudocode.
- Stepwise refinement until the algorithm is sufficiently detailed to be programmed.
- Use logic statements to define parts of a solution.

Boundary: procedures/functions are introduced here as the consequence of decomposition, but their full syntax, interfaces, parameters, BYVAL/BYREF and return behaviour belong to Section 11.3 and should be developed in Chapter 3. State-transition diagrams are explicitly in Section 12.2, so they belong in Chapter 4, not Chapter 1. Searching/sorting algorithms such as bubble sort and linear search belong in Chapter 2 (Section 10.2), not Chapter 1.

### Past-paper evidence for Section 9
- May/June 2026 Paper 22 includes a scenario-based abstraction question (tool-hire system), asking candidates to identify relevant data/process information and explain abstraction. The 2026 question-by-question mark-scheme analysis highlights that responses need to distinguish essential data from irrelevant stored information and justify choices in the context of the task.
- May/June 2024 Paper 21 includes expression/data-type evaluation in the opening question; this is useful integrated practice for algorithm-reading foundations but is not itself a direct Section 9-only question.
- 2021–2023 topical Section 9.1/9.2 compilation contains abstraction, decomposition, algorithm representations, flowchart interpretation, state-transition material, validation and algorithm completion. However, some questions are cross-tagged or overlap with Section 12; use the official syllabus location rather than trusting a topical site's label.
- Recent 2025/2026 questions repeatedly combine Section 9 planning with Section 10/11/12 content. Therefore notes must teach Section 9 as the design foundation for later data/programming chapters, while preserving clear section boundaries.

### Mark-scheme and examiner technique for Section 9
- For abstraction: state what is kept and why it is needed for the specific task; state what is removed because it is not relevant to the task. "Remove unnecessary details" alone may be too generic when the question asks for examples or justification.
- For decomposition: identify actual sub-problems from the scenario and explain how each becomes a manageable module. Generic "break it into smaller parts" may not satisfy a question asking for examples or context.
- For algorithm definitions: include the key idea of a finite/ordered sequence of defined steps that solves a problem; distinguish an algorithm from a program implementation where relevant.
- For identifier tables: use meaningful names; identify type and purpose in the scenario. "Stores an integer" describes type, not purpose.
- For IPO: explicitly separate information received, transformations/decisions, and results produced. Some algorithms use existing data as well as keyboard input; do not imply all input must be typed by a user.
- For constructs: identify both the construct and the role it plays in the given algorithm. Selection chooses a path based on a condition; iteration repeats steps; sequence runs steps in order.
- For flowcharts: symbols and arrow direction must match the logic; decisions need clearly labelled branches; loops must return to the correct condition/step; translation must preserve initialisation, tests, actions and termination.
- For stepwise refinement: show a hierarchy of increasingly detailed steps, not merely a list of unrelated tasks. The final level should be specific enough to implement.
- For logic statements: make the Boolean condition match the scenario exactly; explain AND/OR/NOT using the condition being tested, not vague paraphrase.

### Public teaching-resource comparison — Section 9
**Examplicity (public revision guide):**
- Organises Section 9 into abstraction, decomposition, identifier tables/IPO, three constructs, algorithm representations, loop-stopping patterns, flowcharts, stepwise refinement, logic statements and additional common algorithm patterns.
- Strengths observed: scenario-based explanation, examples that retain the same logic across structured English/pseudocode/flowchart, worked traces, interactive checks, and explicit exam-focus notes.
- Useful design inspiration: one concept → one worked example → one guided check → exam application. The chapter should connect each representation, not teach them as isolated definitions.
- Scope caution: the site includes additional general patterns (totals, averages, maximum/minimum, sentinel/rogue values, validation loops) that are useful transferable algorithm practice but are not all separately named Section 9 learning objectives. Include them only where they support an explicit objective or recur in current-syllabus questions, and label as common patterns rather than syllabus headings.

**Tes teacher resource bundle:**
- Public listing shows a paid 2027–2029 Section 9 lesson set for abstraction/decomposition, identifiers/IPO, constructs, representations/flowcharts, stepwise refinement and logic statements.
- The listing confirms an independent teacher's useful lesson decomposition and advertises slides, worksheets and mark-scheme-style answers. Full materials are paid and have not been accessed; no purchase or copying is required.

**Pastlit topical bank:**
- Public topical bank presents 2021–2023 computational-thinking questions with mark schemes and variants.
- Useful for locating older practice on abstraction, decomposition and algorithm representation. Since some included material overlaps Section 12 (e.g. state-transition diagrams) and older syllabus wording, reclassify each question against 2027–2029 sections before using it.
- Do not copy question wording, images or mark schemes into StudyHub.

### Chapter 1 teaching design requirements (to apply after research is complete)
1. Begin with a real-world problem and show how the task requirements determine what information is relevant.
2. Use a clear before/after abstraction model only if the model visibly shows what was retained/removed and why.
3. Show decomposition as a hierarchy from one problem to meaningful sub-problems/modules. Do not over-teach procedure/function syntax here.
4. Use one coherent scenario to demonstrate identifier table, IPO, algorithm and representation translation.
5. Flowchart symbols must be labelled accurately and linked to corresponding pseudocode/structured-English steps.
6. Include a worked translation in both directions, not just three disconnected examples.
7. Use a small stepwise-refinement example with progressive detail and an explicit stopping criterion (when sufficiently detailed to implement).
8. Teach Boolean logic in context, including how to reason about combined conditions.
9. Include common exam command words and answer structures (state, identify, describe, explain, construct/complete) with original questions and fully reasoned answers.
10. Add a small interactive flowchart/logic or refinement activity only if it enables learners to manipulate the algorithm and see the effect; do not add a generic quiz widget just to increase interactivity.

### Chapter 1 outstanding research
- Finish a per-bullet question-to-mark-scheme map for each 9.1/9.2 requirement.
- Inspect additional question variants (2024–2026) for direct abstraction/decomposition/flowchart/identifier-table/IPO/refinement/logic questions and record their task types, not copyrighted wording.
- Verify standard flowchart symbols and conventions using a reliable computing education reference, then keep the syllabus and exam papers as assessment authorities.
- Compare alternative explanations of abstraction/decomposition and algorithm representation; resolve any terminology differences in favour of Cambridge wording.
- After research, draft Chapter 1 and run a strict "notes-only answerability" audit using original questions modelled on past-paper structures plus selected public questions where copyright permits analysis only.

### Additional Section 9 research links
- Examplicity Section 9 guide: https://revision.examplicity.org/computer-science/9618/algorithm-design-and-problem-solving
- Pastlit Section 9.1 computational-thinking question bank: https://pastlit.com/alevel/computer-science-9618/topical/9-algorithm-design-and-problem-solving/9-1-computational-thinking-skills/paper-2
- Tes Section 9 teacher-resource listing: https://www.tes.com/en-us/teaching-resource/cambridge-a-level-computer-science-9618-section-9-algorithm-design-and-problem-solving-5-lessons-13633585
- Cambridge 2027–2029 Section 9 syllabus: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf

## 18. Current progress checkpoint

- Paper 1 remains frozen at final release-readiness checkpoint Section 52; no deployment or merge has occurred.
- New Paper 2 branch created: `cs/paper2-notes`, based on `cs/notes-quality-upgrade`.
- Official 2027–2029 Paper 2 section map established; confirmed Paper 2 component weighting is 60% AO3, 40% AO2 and 0% AO1.
- Reviewed June 2026 variants 21/22/23; November 2025 variants 21/22/23; June 2025 variant 21 and June/November 2024 examiner-report commentary (variants 21/22/23 where available). The 2027–2029 syllabus has been rechecked line-by-line for sections 9–12, and the official pseudocode guide's full structure and Paper 2-relevant syntax have been audited.
- Pseudocode Pro, PapersDock, CS with ZAK, Sir Aamir Iqbal, Wai Lin Htet, Save My Exams, ZNotes and Cambridge-endorsed textbook resources reviewed at public-page level; source/material reuse not authorised.
- No Paper 2 source code or chapter notes have been implemented yet.
- Next task: continue the Section 9 chapter-specific question-to-mark-scheme map and verify flowchart conventions; then complete Chapter 1 research before drafting. No notes should be drafted until that chapter-specific evidence is ready.


## 19. Chapter 1 Section 9 research — question-to-assessment map and flowchart conventions

This section extends the targeted research in Section 17. It remains research documentation, not student-facing notes. Evidence below distinguishes direct Section 9 assessment from questions that integrate later syllabus sections.

### Flowchart conventions verified against Cambridge assessment evidence

The Cambridge May/June 2024 Paper 21 Question 2(a) asks candidates to complete a five-mark program flowchart. The official Cambridge mark scheme explicitly awards marks for:
- initialising both counters;
- incrementing the attempt counter for each input pair;
- comparing the two inputs and conditionally incrementing a success counter;
- testing whether the required number of successful comparisons has been reached, with Yes/No branch labels;
- outputting the required result when complete, otherwise returning to the input step.

The paper and mark scheme demonstrate the required conventions in actual 9618 assessment: START/END terminators; process boxes for initialisation and updates; input/output parallelograms; decision diamonds; directional flow lines; labelled decision exits; and loop-back arrows that return to the correct point. The flowchart must show the actual algorithm state and control flow, not merely contain the right symbols. The mark scheme's five-mark breakdown makes initialisation, update placement, decision logic, branch labels and termination/output separately assessable.

For the chapter, teach the standard basic symbol set:
- rounded terminator: start/end;
- rectangle: process (assignment/calculation);
- parallelogram: input/output;
- diamond: decision, with two clearly labelled exits in the simple selection/iteration diagrams used for this course;
- arrow: direction/order of control flow.
A predefined-process symbol may be introduced only when needed to show a named module defined elsewhere; it is not a substitute for explaining the algorithm's control flow. Do not overload the first explanation with document, database, preparation or other specialist symbols.

A reliable reference for the basic symbol meanings is the Cambridge-endorsed *Cambridge IGCSE and O Level Computer Science* second edition, chapter 7.2, which explains terminators, process, input/output and decision symbols and specifically notes that decision symbols can represent selection and repetition, with two outgoing branches labelled. However, the current 9618 Paper 2 question paper and Cambridge mark scheme remain the assessment authority. The 2024 Paper 21 official mark scheme is the strongest direct evidence for what students must be able to read and complete.

### Section 9 requirement → question form → mark-worthy response map

| Official Section 9 skill | Representative assessment form/evidence | What a complete response must demonstrate |
|---|---|---|
| Explain the need, benefits and purpose of abstraction | June 2026 Paper 22, Question 2(a) asks about abstraction in a scenario; 2(b) asks for relevant data items. Examiner report says generic claims such as “simplify the program” or “make data easy to understand” were too vague. | Explain that abstraction creates a task-relevant model by retaining essential details and excluding irrelevant complexity; link the retained data/processes to the specific task. When asked for items, give distinct, scenario-relevant items, not overlapping examples or information outside the stated system. |
| Produce an abstract model with essential details | June 2026 Paper 22, Question 2(b) asks for four data items in the tool-hire context; report notes that customer name and address were not distinct enough as separate responses and unrelated data such as “number of items” was outside the scenario. | Identify distinct information genuinely required by the task; distinguish entities/attributes that are useful from incidental details. If asked to justify, state why each retained detail is needed and why omitted detail is irrelevant. |
| Decompose a problem into sub-problems/modules | Mixed scenario-design questions; June 2024 Paper 21 Question 7 is associated with abstraction, data, module and structure-chart concepts, but it also reaches beyond Section 9 into program modules/subroutines. June 2026 Paper 22 Question 2(d) recognises a flowchart and identifier table as design artefacts. | Name meaningful sub-problems drawn from the scenario (e.g. collect inputs, validate them, calculate a result, produce a report), show how each contributes to the whole solution, and identify the module boundary. Do not answer only “split it into smaller parts”. Teach the module idea here; reserve procedure/function syntax, interfaces and parameter passing for Section 11.3. |
| Define an algorithm | Tested as an underpinning concept across algorithm-design and pseudocode questions rather than isolated in the sampled recent variants. | State that an algorithm is a solution to a problem expressed as a sequence of defined steps. A program is an implementation of an algorithm in a programming language; do not conflate the two. |
| Choose meaningful identifiers and construct an identifier table | June 2025 Paper 21 Question 1 uses an identifier table in a shop-stock scenario; June 2026 Paper 22 Question 2(d) names an identifier table as a design artefact. | Use valid, meaningful, consistent identifiers; for each entry provide the correct data type and a scenario-specific purpose/meaning. A data type alone (e.g. “INTEGER”) is not an explanation of purpose. Avoid names that are reserved words or too vague to reveal their role. |
| Separate input, process and output | June 2024 Paper 21 Question 2(a) flowchart requires repeated input, counter updates/comparisons, and a final output; June 2026 Paper 22 Question 3 requires a coherent structured-English algorithm. | Identify the information entering the algorithm (not necessarily only keyboard input), the transformations/calculations/decisions, and the result(s) produced. Ensure every output follows from the required processing and is not confused with an internal variable update. |
| Use sequence, selection and iteration | June 2026 Paper 21 Question 1(a) tests recognition of a count-controlled loop and 1(b) traces its iterations; Question 2(a)(ii)–(iii) tests Boolean conditions and alternative selection forms. June 2026 Paper 22 Question 3/4 tests the construction and logical flow of an algorithm. | Identify the correct construct and explain its role. Sequence executes in order; selection chooses a path based on a Boolean condition; iteration repeats a block under a defined control/termination rule. For a loop, state where it begins, what is repeated and the precise stopping condition. |
| Document an algorithm using structured English | June 2026 Paper 22 Question 3: the examiner report praises coherent, well-structured structured-English algorithms and criticises vague steps, unclear flow, copied wording from the question and missing logical order. | Write actionable steps in a logical sequence, use precise verbs and conditions, state repetitions and termination, and show how information moves through the solution. Repeating the scenario statement is not an algorithm. |
| Translate between structured English, flowcharts and pseudocode | June 2024 Paper 21 Question 2(a) is a direct flowchart completion task; June 2026 Paper 22 Question 3 tests structured-English construction. These support a single worked algorithm translated between all three representations. | Preserve the same initialisation, inputs, processing, condition tests, branch outcomes, loop-back point and outputs in every representation. Translation changes notation, not the algorithm's behaviour. |
| Use stepwise refinement | Recent sample evidence is mostly integrated design work rather than a clearly isolated question explicitly naming stepwise refinement. The 2026 Paper 22 design-artefact question and its structured-English algorithm question provide adjacent evidence for breaking a scenario into progressively more precise design steps. | Start with a high-level task, expand each vague step into smaller operations, and stop when every step is sufficiently precise to implement. Make clear that refinement adds detail without changing the overall goal. Avoid claiming the sampled questions explicitly assessed the term when they did not. |
| Use logic statements to define parts of a solution | June 2026 Paper 21 Question 2(a)(ii)–(iii) requires Boolean conditions using AND/OR and correct grouping; examiner report identifies use of programming-language equivalents instead of Cambridge pseudocode AND and omission of brackets around a combined OR clause as errors. June 2026 Paper 22 algorithm work also requires conditions that match scenario rules. | Translate each rule into a Boolean expression; use AND, OR and NOT with correct grouping; distinguish assignment from comparison; ensure the condition accepts exactly the intended cases. Use the Paper 2 Insert's syntax, not a programming-language substitute. |

### Additional examiner evidence and teaching implications

**June 2026 Paper 21 examiner report**
- Q1(a) candidates were expected to identify a count-controlled loop; simply saying “FOR loop” was not the technical description sought. Q1(b) required tracing the number of iterations and understanding STEP.
- Q2(a)(ii) accepted a Boolean condition in prose or pseudocode, but candidates lost accuracy by using a language-specific operator instead of the Cambridge pseudocode operator AND. Q2(a)(iii) allowed either an IF structure or a single assignment, but grouping brackets around a combined OR clause mattered.
- Q4 required turning a scenario into ordered steps. Candidates often failed to distinguish a total from a count, omitted where a loop begins/ends or its terminating condition, or repeated the question rather than describing processing.
- General guidance stresses command words: state/name can be brief; explain/describe need developed detail. It also stresses precise technical language and clear, complete algorithm structure.

**June 2026 Paper 22 examiner report**
- Q2(a) shows that a definition-like generic phrase is not enough to explain abstraction; Q2(b) shows that chosen data must be distinct and scenario-relevant.
- Q2(d) identifies a flowchart and identifier table among acceptable design artefacts. This supports teaching them as planning representations, not merely as diagram/table definitions.
- Q3 shows that structured English is assessed for coherence, precise steps and visible logical flow; copying the question stem is not a substitute.
- Q4's stack/ADT content is not Chapter 1; it is recorded here only as a reminder not to over-classify every question in a mixed paper as Section 9.

**June 2024 Paper 21**
- Q2(a) is direct evidence for flowchart completion and the mark scheme makes each control-flow feature explicit.
- The 2024 examiner report's overall Paper 2 guidance says candidates must analyse and understand the scenario before designing a solution, use precise and specific answers, and follow the question's command word. This aligns with the 2026 examiner feedback.

### Current chapter coverage judgement

The evidence now supports a complete teaching design for the Section 9 syllabus bullets. The strongest direct recent assessment anchors are:
- abstraction and task-relevant data selection: June 2026 Paper 22 Q2(a)–(c);
- identifier table and design artefacts: June 2025 Paper 21 Q1; June 2026 Paper 22 Q2(d);
- structured English and scenario-to-steps design: June 2026 Paper 22 Q3 and June 2026 Paper 21 Q4;
- Boolean logic and construct selection/tracing: June 2026 Paper 21 Q1–Q2;
- flowchart conventions and completion: June 2024 Paper 21 Q2(a), with a published Cambridge mark scheme.

Evidence is less direct for a standalone decomposition or stepwise-refinement question in the sampled recent variants. These must still be fully taught because they are explicit syllabus outcomes; create original scenario-based exercises and model answers rather than implying that the recent sample directly asked those exact terms.

### Sources added/checked
- Cambridge May/June 2024 Paper 21 question paper: https://www.cambridgeinternational.org/Images/673630-june-2024-question-paper-21.pdf
- Cambridge May/June 2024 Paper 21 mark scheme: https://www.cambridgeinternational.org/Images/673622-june-2024-mark-scheme-paper-21.pdf
- Cambridge May/June 2024 examiner report (Paper 2 section): https://www.cambridgeinternational.org/Images/673617-june-2024-examiner-report.pdf
- Cambridge May/June 2026 examiner report (Paper 2 variants 21–23; accessible text copy of the Cambridge report): https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Examiner%20Report/
- Cambridge-endorsed *Cambridge IGCSE and O Level Computer Science* second edition, section 7.2 (flowchart symbols): https://www.bisicomputing.com/wp-content/uploads/2022/12/IGCSE_ComputerScience_2023.pdf
- Cambridge 2027–2029 official syllabus: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- Cambridge 2027–2029 official pseudocode guide: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf

### Remaining research before Chapter 1 notes
- Check the remaining June/November 2024–2025 Paper 2 variants for any additional direct decomposition, stepwise-refinement, IPO and flowchart/structured-English evidence, and classify each as direct, integrated or out-of-scope.
- Verify the exact 2025 identifier-table mark expectations from the corresponding public question/mark scheme.
- Complete the cross-check of all Section 9 bullets against the official syllabus and current pseudocode guide, then freeze the Chapter 1 research checklist.
- Only after those checks, draft Chapter 1 and perform the notes-only answerability audit with original questions and mark-point rubrics.


## 20. Further Section 9 evidence — June 2025 direct decomposition and identifier marking

The May/June 2025 Paper 21 Question 1 is especially useful because it directly assesses several Section 9 foundations in one stock-control scenario.

### Direct decomposition question and mark-scheme expectations

Question 1(c) asks candidates to describe decomposition in the context of a shop stock-control program (3 marks). The published Cambridge mark scheme gives four possible marking points, with a maximum of three:
1. breaking a problem down into sub-problems;
2. enabling the process/task (here, managing stock control) to be understood or explained in more detail;
3. leading to the program being designed as a series of modules/procedures/functions, or giving examples of stock-control modules;
4. making the program easier to test/debug.

The mark scheme caps the award at two if the answer does not mention the stock-control context. This is strong direct evidence that students must apply the concept to the scenario and connect decomposition to modular design; a generic one-line definition is not enough for full marks. It also gives a useful nuance for the notes: testing/debugging is a benefit of modular decomposition, but it should not replace the core explanation of sub-problems and modules.

The student notes should model a concise three-point response structure:
- identify the decomposition action (split the stock-control problem into sub-problems);
- give context-specific examples (e.g. maintain item records, record sales, update stock levels, generate stock reports);
- explain that these can become separate modules and can be tested/debugged independently.
Do not imply that these example module names are required wording; they are original contextual illustrations.

### Identifier table: exact 2025 marking standard

Question 1(a) asks candidates to complete four rows with a variable name and data type, where the example value and purpose are already supplied. The Cambridge mark scheme awards one mark per row for the pair of a suitable identifier and correct data type:
- stock category: meaningful name such as Category; STRING;
- date on which an item was sold: DateSold; DATE;
- item cost: ItemCost or Price; REAL;
- whether the item is in stock: ItemInStock or InStock; BOOLEAN.

The June 2025 examiner report clarifies the identifier-quality standard:
- the name must convey the purpose (e.g. DateSold, not a generic Date);
- it must represent the specific data item (ItemCost/Price for cost; InStock for a Boolean status);
- candidates sometimes entered additional data items or repeated types instead of identifiers;
- there is a balance between meaningful names and unnecessarily long names.

This evidence means the identifier-table lesson should teach the difference between a data type, a value/example and an identifier. Students should practise naming variables from a purpose statement, not merely guess a type from a literal. Include the full four-column table format: example value, explanation/purpose, variable name, data type.

### Further flowchart evidence: June 2025 Paper 21 Question 2

The paper includes a flowchart for a bonus-calculation function. The question asks candidates to identify and explain a correction to the order/conditions of two decision boxes. The mark scheme identifies that the two decision boxes are in the wrong order and that the first must check for values greater than or equal to 2000; the second checks values above 4000. This reinforces that:
- a flowchart is assessed for the logic and order of its decisions, not just the shapes;
- decision order can change whether all cases are handled correctly;
- threshold conditions must match the wording exactly (including inclusive versus exclusive boundaries);
- a candidate should explain the actual correction, not merely say “the flowchart is wrong”.

Together, June 2024 Paper 21 Q2(a) and June 2025 Paper 21 Q2 provide two complementary flowchart question forms: completing missing process/decision/loop/output logic, and finding/correcting faulty decision logic.

### Updated Section 9 evidence matrix

| Requirement | Strongest evidence now recorded | Classification |
|---|---|---|
| Abstraction and task-relevant model | June 2026 Paper 22 Q2(a)–(c), with examiner feedback on vague definitions and irrelevant/overlapping data | Direct |
| Decomposition into sub-problems/modules | June 2025 Paper 21 Q1(c), 3 marks, context cap and module/testing points | Direct |
| Identifier table and meaningful identifiers | June 2025 Paper 21 Q1(a), exact variable-name/data-type pairs and examiner report; June 2024 Paper 22 Q1(c) asks what an identifier table records | Direct |
| IPO and ordered processing | June 2024 Paper 21 Q2(a) flowchart; June 2026 Paper 22 Q3 structured English and Paper 21 Q4 scenario-to-steps | Integrated/direct algorithm design evidence |
| Sequence/selection/iteration | June 2025 Paper 21 Q1(b) classifies pseudocode constructs; June 2026 Paper 21 Q1–Q2 recognition, tracing and Boolean conditions | Direct |
| Structured English | June 2026 Paper 22 Q3; examiner feedback on precision, coherence and clear algorithm flow | Direct |
| Flowchart construction/interpretation/correction | June 2024 Paper 21 Q2(a); June 2025 Paper 21 Q2 | Direct |
| Stepwise refinement | No standalone named question confirmed in the sampled recent variants; teach as an explicit syllabus outcome and assess with original progressive-detail tasks | Syllabus-required; limited direct sample evidence |
| Logic statements | June 2026 Paper 21 Q2(a)(ii)–(iii), exact AND/OR syntax and bracket grouping | Direct/integrated |

### Research interpretation and guardrails

- The June 2025 decomposition mark scheme is now the primary direct question anchor for that syllabus bullet. It corrects the earlier evidence gap: decomposition is not merely inferred from integrated design questions.
- The 2025 identifier question is particularly strong because the examiner report comments on variable-name quality, not just the correct data types.
- The 2025 flowchart question makes threshold ordering and boundary operators part of flowchart interpretation. The notes should explicitly teach that decision conditions are not interchangeable.
- The 2024 flowchart completion question and 2025 flowchart correction question should be represented by original, non-copied practice tasks in StudyHub.
- Do not copy the original Cambridge questions or mark schemes into the product. Use their assessment patterns to create fresh scenarios and original model answers.

### Sources added/checked
- Cambridge May/June 2025 Paper 21 question paper (public mirror of Cambridge paper): https://dynamicpapers.com/paper/2015/09/9618_s25_qp_21/
- Cambridge May/June 2025 Paper 21 mark scheme (public mirror of published Cambridge mark scheme): https://dynamicpapers.com/paper/2015/09/9618_s25_ms_21/
- Cambridge May/June 2025 examiner report (public mirror of Cambridge report): https://dynamicpapers.com/paper/2015/09/9618_s25_er/
- Cambridge May/June 2024 Paper 22 mark scheme (identifier-table purpose/elements): https://dynamicpapers.com/wp-content/uploads/2015/09/9618_s24_ms_22.pdf

### Remaining Chapter 1 research
- Inspect at least one additional November 2024 or November 2025 variant for Section 9 evidence, especially whether any direct stepwise-refinement or IPO question appears.
- Complete a final audit of each Section 9 bullet against the official 2027–2029 syllabus and Paper 2-relevant parts of the official pseudocode guide.
- Freeze the Chapter 1 research checklist only after that audit; then draft notes and run the notes-only answerability test.


## 21. November 2025 variant cross-check — flowcharts and syllabus boundaries

### Direct Section 9 evidence: October/November 2025 Paper 21 Question 2

Paper 21 Question 2 asks candidates to complete a flowchart for an algorithm that outputs every non-blank element in a 1D string array and the final number of elements output (5 marks). The published mark scheme awards one mark each for:
1. initialising the variables used for the array index and count;
2. looping through exactly the 30 array elements;
3. testing whether the current element is empty/non-empty;
4. incrementing the count when appropriate inside the loop;
5. producing both required outputs under the correct conditions.

This is direct Section 9 evidence for representing an algorithm as a flowchart, IPO, sequence, selection and iteration. It also demonstrates that a correct diagram must show the full algorithm: initialisation before the loop, a bounded traversal, a condition for each element, a count update only when the condition is met, and both requested outputs in the correct position. Teach students to read the problem statement and convert each requirement into a distinct flowchart action/decision, rather than guessing a diagram from the symbols.

### Direct Section 9 evidence: October/November 2025 Paper 22 Question 2

Paper 22 Question 2 asks candidates to complete a flowchart for an algorithm that:
- inputs real values one at a time;
- stores each accepted value in consecutive positions of a 1D array, beginning at index 1;
- stops when the sentinel value 99.9 is entered or when all 20 array positions have been assigned;
- does not store the sentinel value.

The published mark scheme awards five distinct points:
1. initialise the array index;
2. input a number in a loop;
3. test the termination value 99.9 and end correctly;
4. test whether the array is full / enforce at most 20 iterations and end correctly;
5. assign the accepted number to the current array element and increment the index.

This is particularly useful for teaching combined loop-termination logic: two independent stopping conditions must both be represented, and the sentinel value must not be stored. It provides a strong original-practice template for flowchart-to-pseudocode translation and loop design. Do not present the sentinel-value pattern as a separate named Section 9 syllabus bullet; use it as a context for practising the listed constructs and representation skills.

### Explicit scope boundary in November 2025 Paper 21 Question 7

Question 7 describes a state-transition diagram and a structure chart. These are useful evidence for later Paper 2 material, but they are not reasons to expand Chapter 1:
- the state-transition diagram is Section 12.2 and belongs in Chapter 4;
- the structure chart and its module interfaces/parameters are Section 12.1 and Section 11.3 territory, to be handled in their relevant later chapters.
The Section 9 notes may explain decomposition's relationship to modules, but should not teach state-transition diagrams or full structure-chart/module-header syntax.

### Updated judgement after November-series check

- Flowchart assessment is not confined to one series: June 2024 Paper 21 Q2(a), May/June 2025 Paper 21 Q2, October/November 2025 Paper 21 Q2 and October/November 2025 Paper 22 Q2 provide direct completion/correction or construction evidence.
- The 2025 November variants reinforce the need to represent exact loop bounds, loop conditions, sentinel handling, initialisation, selective updates and output placement.
- The November 2025 Paper 21 state-transition and structure-chart questions have been explicitly classified outside Chapter 1 to avoid syllabus drift.
- No standalone stepwise-refinement question has been confirmed in this sample. It remains an explicit syllabus outcome and must be taught directly with a high-level-to-implementable worked example and original practice.

### Sources added/checked
- Cambridge October/November 2025 Paper 21 question paper (public mirror): https://dynamicpapers.com/paper/2015/09/9618_w25_qp_21/
- Cambridge October/November 2025 Paper 21 mark scheme (public mirror of published mark scheme): https://dynamicpapers.com/paper/2015/09/9618_w25_ms_21/
- Cambridge October/November 2025 Paper 22 question paper (public mirror): https://dynamicpapers.com/paper/2015/09/9618_w25_qp_22/
- Cambridge October/November 2025 Paper 22 mark scheme (public mirror of published mark scheme): https://dynamicpapers.com/paper/2015/09/9618_w25_ms_22/

### Remaining before Chapter 1 drafting
- Complete the final official syllabus-to-notes-plan and pseudocode-guide scope cross-audit.
- Check whether a published November 2024 variant adds any distinct Section 9 evidence; if not, record the sample as sufficient and stop broadening research without a clear gap.
- Freeze the Section 9 research checklist; only then begin student-facing Chapter 1 notes.


## 22. Final Chapter 1 scope cross-audit — official syllabus, guide and November 2024

### November 2024 gap check: additional direct abstraction evidence

October/November 2024 Paper 22 Question 7 provides another direct Section 9.1 abstraction example:
- The scenario describes a loyalty-card system and a module that selects customers who have not visited recently and generates personalised emails with voucher codes.
- Q7(a) asks candidates to identify three items of customer information used by the module and justify each choice.
- Q7(b) asks candidates to identify the computational-thinking skill used in answering part (a).
- The published mark scheme identifies the skill as abstraction and awards one mark per relevant item plus justification in Q7(a). Examples include customer ID to reference customer details, email address to send the message, name to personalise it, date of last visit to select eligible customers, and a unique voucher code/method of generation for the message.

This reinforces the correct teaching method for abstraction: begin with a task-specific requirement, identify the subset of stored information needed by that task, and justify each selection by its role. The whole database contains other information, but the algorithm does not need every field to perform this task. The notes should explicitly distinguish abstraction from simply simplifying code or making information easier to read.

Q7(c) asks for other design-stage artefacts, including data structures, data dictionary, identifier tables, validation rules, data-flow diagram, state-transition diagram, user interface, testing method/data, language and development environment. This is useful cross-topic context, but only the identifier-table item is Section 9.2 material. Q7(d)'s structure chart and module hierarchy are in Section 12.2 and should remain in Chapter 4. Do not pull structure-chart construction into Chapter 1.

### Final official syllabus cross-audit — Section 9

The official 2027–2029 syllabus Section 9.1 and 9.2 has now been checked against the planned Chapter 1 coverage, including the exact listed requirements:
- abstraction: need, benefits, purpose and an abstract model containing only essential details;
- decomposition: break a problem into sub-problems leading to the concept of program modules (procedures/functions);
- algorithm definition as a solution expressed as a sequence of defined steps;
- suitable identifiers and identifier tables;
- pseudocode containing input, process and output;
- sequence, selection and iteration;
- document a simple algorithm in structured English, flowchart or pseudocode;
- write pseudocode from structured English and from a flowchart;
- draw a flowchart from structured English and pseudocode;
- stepwise refinement to a level of detail from which the task may be programmed;
- logic statements to define parts of an algorithm solution.

All of these have a corresponding planned note section or worked exercise. Every listed skill is either linked to direct past-paper evidence or, in the case of stepwise refinement, explicitly identified as a syllabus-required skill for which original practice must be created because a standalone named question was not confirmed in the sampled recent variants.

### Official pseudocode-guide scope cross-audit

The official 2027–2029 pseudocode guide is a whole-qualification guide, not a Chapter 1 syllabus checklist. For Chapter 1, use only the relevant portions as needed:
- Section 1: examined pseudocode presentation (monospaced font, indentation, keyword case, line numbering, comments);
- Section 2: data types/literals/identifiers/declarations where needed to explain identifier tables and pseudocode variables;
- Section 5.1: INPUT and OUTPUT;
- Sections 5.2–5.4: arithmetic, relational and logical operations;
- Section 6: selection syntax;
- Section 7: iteration syntax.
- Section 8 (procedures/functions) may be referenced conceptually when decomposition introduces modules, but full headers, calls, return values and BYVAL/BYREF belong to Chapter 3 / Section 11.3.
- Section 3 arrays and Section 9 file handling are not general Chapter 1 content; use only as context if a problem requires existing data, and teach their syllabus content in Chapter 2.
- Section 4's enumerated/pointer/set/class content and Section 9.2 random-file handling are A2 or otherwise outside this AS Chapter 1 scope; do not import them into the chapter.
- The guide's supplied functions/operators are to be used as the authority for syntax; the exam Insert supplies built-ins/operators during Paper 2. Notes should teach candidates to read and apply the Insert, not memorise a large library of functions.

### Chapter 1 research completion decision

The targeted Section 9 research is now complete to the agreed standard:
- all official syllabus bullets have been mapped to a planned teaching section or exercise;
- direct question evidence has been gathered for abstraction, decomposition, identifier tables, constructs/logic, structured English and flowchart completion/correction;
- stepwise refinement's weaker standalone-paper evidence is explicitly acknowledged and addressed through original syllabus-aligned practice;
- flowchart symbols and conventions have been verified against an endorsed computing text and actual Cambridge Paper 2 question/mark-scheme evidence;
- boundaries to Sections 10, 11 and 12 have been checked to prevent content drift;
- no copyrighted question text, mark scheme text or diagrams will be copied into StudyHub.

**Important sequencing note:** This closes the Chapter 1 targeted research only. The overall Paper 2 research document remains open until the wider Sections 9–12 examiner-evidence and source audit is formally completed. Do not start student-facing notes yet if the overall research gate remains open. Once the overall research gate is signed off, Chapter 1 is ready to draft without another broad research cycle.

### Sources added/checked
- Cambridge October/November 2024 Paper 22 question paper (public mirror): https://dynamicpapers.com/paper/2015/09/9618_w24_qp_22/
- Cambridge October/November 2024 Paper 22 mark scheme (public mirror of published mark scheme): https://dynamicpapers.com/paper/2015/09/9618_w24_ms_22/
- Official Cambridge 2027–2029 syllabus, Section 9 and neighbouring sections: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- Official Cambridge 2027–2029 pseudocode guide: https://www.cambridgeinternational.org/Images/721401-2027-2029-pseudocode-guide.pdf

### Next research task
Resume the overall Paper 2 audit (not Chapter 1 notes drafting): formally close the global Section 9–12 syllabus-to-question/mark-scheme matrix, then verify any remaining examiner-report coverage and the source inventory. Once that gate is closed, begin Chapter 1 notes using the completed Section 9 research.

## 23. Sections 10–12 targeted assessment research — May/June 2026 and October/November 2025 evidence

This is a cross-chapter research entry. It records assessment patterns and syllabus boundaries; it is not a student-notes draft. Papers from 2026 are useful recent assessment evidence, but must be checked against the exact 2027–2029 syllabus before importing any requirement.

### Section 10 — Data Types and Structures

#### 10.1 Data types and records

**Recent question forms**
- May/June 2026 Paper 21 Q2(a)(i) asks candidates to identify BOOLEAN for status variables. The linked mark scheme gives the single expected type.
- May/June 2026 Paper 22 Q1(a)(i) asks candidates to declare a password variable; the rest of the question uses STRING and CHAR processing. This supports choosing types from the nature and allowed values of the data, not from variable names alone.
- May/June 2026 Paper 23 Q8(b)(i) asks candidates to define a record structure BinData. The published mark scheme awards marks for correct field names and field types; it explicitly shows Size: STRING, Active: BOOLEAN, StockCode: STRING, StockLevel: INTEGER. Q8(b)(ii) then accesses fields within a 2D array of records using dot notation.
- October/November 2025 Paper 22 Q1(b) asks candidates to identify data types from sample values, including REAL, STRING and DATE. Q8 uses an array of loan records with STRING and BOOLEAN fields.

**Teaching implications**
- Teach all six syllabus types (INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE) by meaning, valid examples and selection in a problem.
- Explicitly contrast CHAR (one character) and STRING (sequence of characters); distinguish INTEGER and REAL; teach BOOLEAN as TRUE/FALSE and DATE as a date value.
- Records group related fields that may have different types. Teach TYPE/ENDTYPE definition, record declaration/use, field read/write and dot notation, including arrays of records.
- Use scenario-led record design: choose a field name and correct type from the meaning/range/format of the stored item.
- Do not confuse a record with an array: an array stores a fixed collection of same-typed elements; a record groups named fields that can have different types.

#### 10.2 Arrays

**Recent question forms**
- October/November 2025 Paper 22 Q3: declare and initialise a 1D BOOLEAN array, then use nested FOR loops to populate valid quiz totals. The mark scheme distinguishes array declaration/bounds, correct initialisation, nested iteration, and correct index calculation/assignment.
- October/November 2025 Paper 22 Q8: process a global array of 7000 records; count loans matching a StudentID and locate an unused record. The mark scheme credits a correct loop over all 7000 entries (or valid early exit where specified), indexed dot notation, the correct unused-record test, updates to the record fields and correct Boolean return behaviour.
- May/June 2025 Paper 22 Q1: identify an array's number of dimensions, total elements and declaration; Q2 uses a 1D array to store 100 integers and outputs them in reverse order; Q7 searches a sorted 2D array of customer IDs/loyalty points and processes the data to produce a report.
- May/June 2026 Paper 22 Q6: declare a 5×5 2D CHAR array and write nested-loop pseudocode to populate and output it. The mark scheme accepts bounds [1:5, 1:5] or [0:4, 0:4], awards separate marks for correct bounds and declaration, then assesses index generation, nested loops, correct MID extraction and output of each row.
- May/June 2026 Paper 21 Q9: declare and process a 3×15 2D array representing room availability; the mark scheme separates variable declarations, input, a 15-iteration loop, array test, count/update and final output outside the loop.
- May/June 2026 Paper 23 Q8: declare and process a 3×120 2D array of records (three levels, 120 bins each), including nested loops, field access, Boolean tests, reports and test data. The mark scheme separately credits outer and inner loop bounds, correct 2D array syntax/field access, output and count.

**Teaching implications**
- Teach index/subscript, lower bound, upper bound, dimension, element, fixed length, homogeneous element type, and explicit declaration bounds.
- Students need to calculate total elements correctly from bounds, not confuse the upper bound with the number of elements (e.g. [0:4] has five elements).
- Teach 1D vs 2D choice from the relationship between data items; 2D row/column interpretation; nested traversal; row/column indices; and careful loop bounds.
- Include array initialisation, reading/writing, tracing, searching, counting, filtering, totals/averages where they are natural algorithm practice.
- Bubble sort and linear search are the named AS algorithms. Binary search is not Section 10.2; it belongs to A-level Section 19.1. Do not make it a Chapter 2 learning objective.
- Include records inside arrays because recent questions combine these structures.

#### 10.2 Bubble sort and linear search

- May/June 2026 Paper 22 Q5 directly compares two bubble-sort algorithms and asks how to reverse the sort order. The mark scheme expects changing the comparison operator in the selection condition (e.g. greater-than to less-than), not changing the array traversal or swap operation. This is a useful reminder that sort direction is controlled by the comparison.
- May/June 2025 Paper 22 Q7 asks for an efficient search of a sorted 2D loyalty array and a report. Because the array is sorted and the search should stop once found and deal efficiently with absence, this may look like binary search; however, check the exact syllabus version and paper scope before teaching the technique as an AS requirement. For the 2027–2029 syllabus, Section 10.2 explicitly names linear search, while binary search is an A-level objective. Treat this as a historical/variant assessment pattern and do not silently add binary search to AS core.
- Teach bubble sort with pass-by-pass tracing, adjacent comparison, conditional swap, correct loop limits, and ascending/descending comparison changes.
- Teach linear search with sequential inspection, found/not-found handling, correct bounds and early stopping when the target is found. Avoid assuming the array is sorted unless the question states so.

#### 10.3 Files

**Recent question forms**
- October/November 2025 Paper 22 Q2 asks candidates to convert a file containing three separate lines per member into one line per member using a separator, and explain why the separator is suitable. The follow-up asks how to adapt the design when later fields may themselves contain the separator, requiring an unambiguous encoding/escaping or length-based design.
- May/June 2026 Paper 22 Q3 is a text-file search task over a large file; the 2026 Paper 23 Q5 uses a text file containing data packets and a search procedure. The published 2026 Paper 23 mark scheme awards marks for opening the file in READ mode, reading each line, extracting the required fields using supplied string functions, comparing the correct parts, outputting found/not-found messages, stopping on success or EOF, and closing the file.
- The official guide's text-file syntax and exam Insert are the syntax authorities; notes should cover READ, WRITE, APPEND, READFILE, EOF and CLOSEFILE as relevant to text files.

**Teaching implications**
- Explain why persistent files are needed: data must remain available after program execution ends and can be reused/updated.
- Teach text-file workflows as a complete lifecycle: open in the correct mode, read/write line(s), test EOF appropriately, process data, close the file.
- Distinguish file contents from in-memory variables; a line read from a file is typically a STRING that may need parsing.
- Teach separators/delimiters, when they are safe, and why delimiter collisions make a naïve format ambiguous. Use original examples; do not reproduce copyrighted question wording.
- Teach file-search loops with correct EOF handling and the distinction between stopping at first match vs reading all records.

#### 10.4 Abstract Data Types (ADT)

**Recent question forms**
- May/June 2026 Paper 21 Q7 asks for a suitable real-world application of a queue and justification, then tests circular-queue representation using a 1D array and front/rear pointers. The paper includes state updates after enqueue/dequeue operations and an initialisation procedure.
- May/June 2026 Paper 22 Q4 uses browser history back/forward stacks. The mark scheme accepts queue or linked list for an ADT-identification subpart and expects relevant features: for a queue, front/rear pointers, insertion at rear and removal at front/FIFO; for a linked list, nodes with data and next pointer, a start pointer, null pointer at the final node and pointer updates for insertion/deletion.
- May/June 2026 Paper 23 Q6 directly assesses linked-list representation using data and pointer arrays plus a start pointer; null pointer meaning; deletion and insertion, including special cases. The question explicitly instructs candidates not to write pseudocode for the insertion description.
- The 2027–2029 syllabus explicitly states that candidates are not required to write pseudocode for stack, queue and linked-list structures, but must be able to add, edit and delete data and describe array implementations. The notes must honour this current syllabus wording. Teach conceptual operations, traces, pointer/index updates and array representation; do not set full ADT implementation pseudocode as a required learning outcome.

**Important version/scope warning**
- Recent 2026 papers are valuable for question styles, but the 2027–2029 syllabus wording is authoritative. Some older papers ask for more explicit implementation detail than the current syllabus requires. Do not over-teach old requirements as mandatory. For example, teach how array-backed queue/linked-list states change and how pointers are updated; do not require students to write full enqueue/dequeue or linked-list insertion/deletion pseudocode when the current syllabus excludes pseudocode for these structures.
- A candidate may still need ordinary array pseudocode in a question about data stored in arrays; distinguish that from writing the implementation algorithms for the ADT itself.

### Section 11 and 12 evidence surfaced while reviewing integrated questions

- May/June 2026 Paper 22 Q1 is a substantial integrated scenario: password validation using STRING/CHAR, loops, Boolean flags, supplied string functions and boundary conditions; it then moves into state-transition diagrams, testing and development lifecycle. This supports teaching validation loops and exact condition construction in Section 11, with state-transition diagrams/testing/lifecycle in Section 12.
- May/June 2026 Paper 22 Q5 bubble-sort comparison is integrated with a Swap procedure; teach the sorting algorithm in Section 10, but teach procedure structure/parameter handling in Section 11.3.
- May/June 2026 Paper 23 Q5 text-file search uses a procedure and supplied string functions. The file-handling concept is Section 10.3; the procedure header/parameter/return conventions belong to Section 11.3.
- May/June 2026 Paper 23 Q8 combines 2D arrays of records with a function that searches across levels and returns a result; array/record design is Section 10, function syntax and modular code are Section 11.
- October/November 2025 Paper 22 Q7 asks candidates to identify lifecycle stages from activities and distinguish the customer testing stage after alpha/beta; Paper 22 Q8 is a large record-array and subroutine scenario. These show how Cambridge combines lifecycle vocabulary, data structures and programming in one paper.

### Evidence-to-syllabus matrix status

| Syllabus area | Direct evidence currently recorded | Current research status |
|---|---|---|
| Section 9 | June 2024–June 2026 and Nov 2024–Nov 2025 samples; abstraction, decomposition, identifiers, flowcharts, structured English, constructs and logic | Targeted research complete |
| Section 10.1 | Data type identification and record definition/field access in 2025–2026 variants | Substantial; more examiner-report mapping pending |
| Section 10.2 | 1D/2D declarations, bounds, traversal, nested loops, bubble sort, search, arrays of records across 2025–2026 | Substantial; bubble sort/linear search mark-point audit pending |
| Section 10.3 | File conversion, delimiter design, text-file search, EOF and close-file behaviour across 2025–2026 | Substantial; exact examiner-report error patterns pending |
| Section 10.4 | Queue, stack and linked-list use/features/array representation in 2026 variants | Substantial; current 2027–2029 pseudocode exclusion explicitly captured |
| Section 11 | Validation, constructs, loop justification, subroutines and supplied functions integrated in 2025–2026 variants | Not yet fully audited |
| Section 12 | Lifecycle, structure charts, state-transition diagrams, testing and maintenance integrated in 2025–2026 variants | Not yet fully audited |

### Sources added/checked
- Cambridge May/June 2026 Paper 21 question paper and mark scheme: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2021/ and https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2021/
- Cambridge May/June 2026 Paper 22 question paper and mark scheme: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2022/ and https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2022/
- Cambridge May/June 2026 Paper 23 question paper and mark scheme: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2023/ and https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2023/
- Cambridge October/November 2025 Paper 22 question paper and mark scheme: https://dynamicpapers.com/paper/2015/09/9618_w25_qp_22/ and https://dynamicpapers.com/paper/2015/09/9618_w25_ms_22/
- Cambridge May/June 2025 Paper 22 question paper: https://dynamicpapers.com/paper/2015/09/9618_s25_qp_22/
- Official Cambridge 2027–2029 syllabus Sections 10–12: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf


## 24. May/June 2026 examiner-report findings — Sections 10–12 and cross-cutting pseudocode

The May/June 2026 Principal Examiner Report for Teachers was reviewed for Paper 2 variants 21 and 22. These are examiner observations, not syllabus additions. Use them to shape explanations, worked examples, error checks and marking rubrics.

### Paper 21 — examiner observations

**General answer quality**
- Candidates often lacked correct technical terminology. The report stresses using the command word to judge response depth: state/name may need a short phrase, while explain/describe require developed detail.
- Candidates should use the supplied Insert actively and practise its functions/operators.
- If a pseudocode solution has become heavily amended and unclear, candidates should rewrite a clean final solution rather than leave multiple competing attempts.

**Iteration, Boolean logic and design**
- Some candidates called a count-controlled loop merely a FOR loop; teach the construct's purpose as well as its syntax.
- STEP caused iteration-count errors; include tracing with non-unit increments.
- Use Cambridge pseudocode AND rather than language-specific alternatives. Parentheses around compound Boolean clauses matter.
- For scenario algorithms, candidates confused totals with counts, omitted where loops begin/end and the terminating condition, and repeated the scenario wording rather than describing processing. Require a precise step sequence that shows what is processed on each iteration.

**Functions and supplied operations**
- A function question required an INTEGER quantity parameter, pack/remainder calculations using DIV and MOD, a REAL return value and a correct function call. The report notes that CALL is not used when a function is called as part of an assignment/expression.
- Candidates should read the supplied Insert rather than invent functions or use incorrect names.

**ADT queue**
- A suitable application must be followed by the defining FIFO justification: the first item added is the first item removed.
- Some candidates wrote enqueue/dequeue modules when the question only asked for declaration statements. Read the requested task before writing code.
- Queue declarations lost accuracy through omission of ARRAY, reversed identifier/type order, and incorrect brackets/ranges.
- Correct queue traces require both data positions and Front/Rear pointer values.
- Candidates often did not understand circular behaviour or how wrap-around reuses storage.
- Initialisation required a loop assigning the empty string to every array element and setting both pointers to initial values.

**Arrays and records**
- Array declaration syntax must be exact: correct brackets, bounds and data type.
- For an array of records, use correct field access after the array indices (e.g. indexed element followed by a named field); use nested loops for 2D traversal.
- In output, convert/concatenate numeric values correctly when building text.
- The report explicitly notes that binary search is an A2 topic even when a binary-search algorithm is supplied for tracing. Do not promote it to AS 10.2 core.

### Paper 22 — examiner observations

**Data types and string processing**
- VARCHAR is not a syllabus data type for Paper 2; use the listed pseudocode types such as STRING.
- Candidates substituted incorrect functions for LENGTH, MID and IS_NUM, used literal values where the length should be calculated, extracted more than one character when one was required, and set Boolean flags incorrectly.
- Teach function signatures, parameter types, return types and exact supplied function names.

**State-transition diagrams and test data**
- Candidates confused states with events and gave states unrelated to the scenario.
- Test-data questions may require each example to break exactly one validation rule. The reason must match the specific rule broken; use the exact character constraints and case stated in the question.
- A design artefact question accepted examples such as flowchart and identifier table; do not repeat items already supplied in the stem.
- Testing-method names alone may not earn full marks if the question asks for a description; students need to explain the method correctly and in enough detail.

**Abstraction, structured English and ADTs**
- Abstraction answers such as “simplify the program” or “make data easier to understand” were too vague; explain filtering out data unnecessary for the specific task.
- Data items must be distinct and relevant to the scenario.
- Structured-English solutions need coherent ordering, precise actions and clear algorithm flow; repeating the question is insufficient.
- Stack traces require accurate state changes.
- ADT answers should identify the ADT and then describe distinct, technically correct features; two similar statements do not make two distinct features.

**Bubble sort and procedures**
- When comparing sort efficiency, identify the inner and outer loops and use precise terms such as iterations/comparisons and early termination when already sorted.
- Explaining a BYVAL/BYREF difference requires saying that BYVAL passes a copy/value so the original argument is not changed by the subroutine, whereas BYREF allows the subroutine to affect the caller's variable. Merely naming the keywords without explaining the effect may be insufficient.
- When asked to amend a procedure to use BYREF, amend the header/parameter mode as requested; do not replace the procedure with a function or introduce globals when the question forbids them.

**Arrays and nested loops**
- For a 2D CHAR array, use CHAR rather than STRING and exact dimension bounds.
- String padding solutions need loops that update/recalculate the length after appending characters; failing to update the condition can create a non-terminating loop.
- Nested loops must use the correct row/column structure and update the index used to extract each character.

### Teaching and assessment design decisions from the report

1. Include a “common mark-losing errors” box or inline note where it prevents recurring errors: exact ARRAY declaration syntax, CHAR vs STRING, field dot notation, correct pointer tracking, EOF/file closing, function call vs procedure CALL, BYVAL/BYREF effects.
2. Include deliberate trace activities for FOR STEP, 2D arrays, stack/queue states and pointer-based linked lists.
3. Model concise but developed explain/describe answers using scenario-specific technical terms.
4. Build test-data exercises where each invalid example violates only one stated rule and the reason is tied to that rule.
5. Include efficiency comparisons that name the loop(s), iterations/comparisons and the condition that stops work early.
6. Ensure notes-only assessment includes pseudocode completion, trace tables, scenario explanations and debugging/correction—not just definitions.

### Sources added/checked
- Cambridge May/June 2026 Principal Examiner Report for Teachers, Paper 21 and Paper 22 sections: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Examiner%20Report/
- Cambridge May/June 2026 Paper 21 question paper/mark scheme: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2021/ and https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2021/
- Cambridge May/June 2026 Paper 22 question paper/mark scheme: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Question%20Paper%20%2022/ and https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2022/


## 25. Sections 11–12 syllabus-to-assessment map — current 2027–2029 scope

This entry formalises the Section 11 and 12 evidence already surfaced in Sections 18, 23 and 24. It distinguishes the exact syllabus objectives from integrated past-paper tasks.

### Section 11 — Programming

#### 11.1 Programming Basics

**Syllabus requirements**
- Translate a given design in a flowchart or structured English into pseudocode.
- Declare and initialise constants; declare variables; assign values; write arithmetic/logical expressions; input from keyboard; output to console.
- Use built-in functions and library routines. Functions not included in the pseudocode guide will be supplied; string manipulation functions will always be supplied.

**Assessment evidence and mark expectations**
- May/June 2026 Paper 21 Q2 tests Boolean variables, AND logic, a compound expression and assignment to a status variable. The examiner report notes candidates substituted language-specific logical operators for Cambridge pseudocode AND and omitted grouping brackets.
- May/June 2026 Paper 22 Q1 tests STRING declaration, password-length checks, per-character extraction and classification using supplied functions. The examiner report records wrong data types (VARCHAR), incorrect function names instead of LENGTH/MID/IS_NUM, hard-coded length values and incorrect flag logic.
- May/June 2026 Paper 23 Q5 tests file input and string parsing in a procedure; the mark scheme requires opening the text file, reading lines, extracting substrings, comparing the correct fields, handling EOF and closing the file. The string/file content is Section 10, while the subroutine framework is Section 11.3.
- May/June 2026 Paper 22 Q6 tests a function with input validation, a returned padded string and a 2D array population procedure; the examiner report highlights loops, correct character extraction and exact CHAR array syntax.
- May/June 2026 Paper 21 Q5 expects use of DIV and MOD for pack/remainder calculations, with a REAL result. The report explicitly notes the need to use the Insert and not use CALL for a function in an expression/assignment.

**Teaching implications**
- Teach exact Cambridge pseudocode vocabulary and syntax, not a mixture of Python/C-like constructs.
- Distinguish assignment from comparison; explain when parentheses are needed to preserve Boolean meaning.
- Teach how to read the Insert's function name, parameters, argument types, return type and examples; don't require memorising supplied functions.
- Model the complete path from a design to pseudocode: variables, initial values, inputs, processing, decisions/loops, outputs.
- Include tracing and correction of syntax/type/function errors as well as writing from scratch.

#### 11.2 Constructs

**Syllabus requirements**
- IF with ELSE and nested IF; CASE.
- Count-controlled, post-condition and pre-condition loops.
- Justify why one loop structure may be better suited than another.

**Assessment evidence**
- June 2026 Paper 21 Q1 and Paper 23 Q1 test identifying and tracing loop types, including count-controlled loops with STEP and post-condition loops.
- June 2026 Paper 21 Q2 and Paper 23 Q2 test IF and Boolean conditions.
- June 2026 Paper 22 Q1 uses nested validation logic and a loop over password characters.
- June 2026 Paper 22 Q6 uses a post-condition loop to validate plaintext length and a nested-loop 2D-array fill.
- October/November 2025 Paper 22 Q3 uses nested FOR loops to populate a Boolean lookup array.
- The June 2026 examiner report says candidates often failed to distinguish a count-controlled loop from simply naming a FOR loop; STEP caused trace errors. It also identifies missing loop boundaries/termination conditions, Boolean operator substitutions, and incorrect use of functions.

**Teaching implications**
- Teach loop selection by control requirement: known number of repetitions, condition checked before entry, or condition checked after at least one execution.
- Compare pre-condition vs post-condition and show zero-iteration vs at-least-one-iteration behaviour.
- Teach FOR bounds as inclusive and STEP effects; trace start/end/step explicitly.
- For every loop, students should identify initialisation, repeated work, update and termination condition.
- Teach nested IF/CASE where they simplify multi-way decisions; avoid using CASE for conditions that cannot be expressed as a selector/value match.

#### 11.3 Structured Programming

**Syllabus requirements**
- Define and use procedures; explain when they are appropriate.
- Use zero, one or more parameters passed by value or reference.
- Define and use functions; explain when appropriate.
- Use terminology: header, interface, parameter, argument, return value.
- Write efficient pseudocode.

**Assessment evidence**
- June 2026 Paper 21 Q5 tests a function returning a calculated price and a call in an assignment; the examiner report explicitly says CALL is not used for a function call in an expression.
- June 2026 Paper 22 Q5 integrates bubble sort with a Swap procedure and asks about parameter passing; the examiner report says many candidates failed to explain BYVAL vs BYREF effects and incorrectly introduced globals when asked to change a procedure's parameter mode.
- June 2026 Paper 23 Q5 requires a procedure with parameters and file operations; Q8 requires a function using a 2D array of records and returning a result.
- October/November 2025 Paper 22 Q6 requires a four-parameter string-comparison function; Q7 asks candidates to explain a structure-chart interface symbol and write module headers with parameters; Q8 uses a module over an array of records.

**Teaching implications**
- Procedure: performs an action; call with CALL; may have parameters; no return value.
- Function: computes and returns a value; used in an expression/assignment; one return value; no CALL prefix.
- Distinguish parameter (formal name in header) from argument (actual value supplied at call).
- Teach header/interface syntax, local declarations, parameter types, return type and return statement.
- BYVAL passes a value/copy; BYREF allows the subroutine to change the caller's variable. Use examples that visibly compare before/after values.
- Teach efficient design: avoid redundant passes/loops, use appropriate data structures and terminate searches when possible. Keep efficiency explanation tied to the actual algorithm, not vague claims such as “faster”.

### Section 12 — Software Development

#### 12.1 Program Development Life Cycle

**Syllabus requirements**
- Purpose of a development life cycle.
- Need for different lifecycles depending on program; waterfall, iterative and RAD.
- Principles, benefits and drawbacks of each.
- Analysis, design, coding, testing and maintenance stages.

**Assessment evidence**
- October/November 2025 Paper 22 Q7 asks candidates to identify the lifecycle stage for specific activities (structure chart production, adapting software to new hardware, gathering customer requirements, IDE auto-complete) and name the customer testing stage after alpha and beta.
- May/June 2026 Paper 21 Q3 uses a business system replacement scenario and asks about feasibility study, stages and testing. May/June 2026 Paper 22 Q1 asks for lifecycle stages and design-stage outputs in an alarm-system scenario.
- The 2026 examiner report warns candidates to identify the stage actually described: for example, an analysis-stage activity should not be answered with testing or feasibility-study terms when the question asks for a different activity. It also emphasises exact testing-method terminology.

**Teaching implications**
- Teach each stage with purpose, typical inputs/activities and outputs, not just a memorised list.
- Compare waterfall, iterative and RAD in terms of sequence, customer feedback, flexibility, speed/prototyping, documentation/control and suitability. Each advantage/disadvantage must be tied to the model.
- Use scenario classification exercises where students match an activity to the stage and justify the match.
- Distinguish alpha, beta and acceptance testing; customer-run final acceptance is not interchangeable with developer testing.

#### 12.2 Program Design

**Syllabus requirements**
- Use structure charts to decompose a problem into sub-tasks and show parameters passed between modules/procedures/functions.
- Describe purpose; construct a structure chart; derive equivalent pseudocode.
- Understand purpose of state-transition diagrams to document an algorithm.

**Assessment evidence**
- October/November 2025 Paper 22 Q7 asks candidates to interpret a curved arrow on a structure chart and write module headers for named modules with given data requirements.
- May/June 2026 Paper 22 Q1 asks candidates to identify states and events in an alarm-system state-transition diagram and Q1(d) asks for design-stage artefacts.
- June 2026 examiner report notes candidates confused a state with an event, suggested states unrelated to the scenario, or repeated events already provided.
- June 2024/2025 and November 2025 Paper 21/22 examples show that structure charts can be used as design artefacts alongside identifier tables and flowcharts; keep the chart's purpose, module hierarchy and parameter/interface notation distinct from a flowchart's control-flow notation.

**Teaching implications**
- Structure chart: hierarchy of modules/subtasks and their relationships/interfaces/parameters; it is not a flowchart and does not show step-by-step control flow.
- Teach module decomposition from a scenario, parameter passing directions where shown, and how the chart maps to procedure/function headers and calls.
- State-transition diagram: states are the system's conditions/modes; events trigger transitions; transitions may have conditions/actions as appropriate. Keep the example scenario consistent and distinguish state names from events.
- Teach deriving equivalent pseudocode from a small structure chart, while reserving detailed procedure/function syntax for Section 11.3.

#### 12.3 Program Testing and Maintenance

**Syllabus requirements**
- Expose and avoid faults; locate, identify and correct syntax, logic and run-time errors.
- Understand and select testing methods: dry run, walkthrough, white-box, black-box, integration, alpha, beta, acceptance, stub.
- Understand need/content of a test strategy and test plan.
- Choose normal, abnormal and extreme/boundary data.
- Explain continuing maintenance and distinguish perfective, adaptive and corrective.
- Analyse an existing program and amend it to enhance functionality.

**Assessment evidence**
- May/June 2026 Paper 22 Q1(c) asks for invalid test data where each example violates one validation rule but satisfies the other two. Examiner feedback says some candidates violated more than one rule, used the wrong character case or gave a reason inconsistent with the tested rule.
- May/June 2026 Paper 22 Q1(f) asks for integration testing and a method to replace a module that does not work as expected so testing can continue; the mark scheme describes a stub as a simple/dummy replacement module that returns an expected value or output.
- May/June 2026 Paper 21 Q3 tests development stages and testing vocabulary; October/November 2025 Paper 22 Q7 tests the customer acceptance stage after alpha and beta.
- The June 2026 examiner report says testing-method names alone may not be enough when a description is requested; test-data examples need precise, isolated rule violations and reasons.
- The 2026 Paper 22 examiner report also records confusion between states and events, relevant to Section 12.2 rather than testing itself.

**Teaching implications**
- Define each error type and show how it appears: syntax (invalid language form), logic (runs but wrong result), run-time (failure during execution).
- Teach a systematic debugging path: reproduce, locate, identify error category, correct, re-test relevant cases.
- Compare testing methods by who performs them, when, what is examined and why selected.
- Distinguish a test strategy (overall approach/coverage) from a test plan (specific tests, data, expected results, execution).
- Test data should include normal, abnormal and extreme/boundary values; a good test isolates the condition being tested and states the expected result/reason.
- Maintenance: corrective fixes faults; adaptive changes to a changed environment; perfective improves/enhances performance or functionality. Tie each to a concrete scenario.

### Current global audit judgement

- Section 9 is fully researched and closed.
- Section 10 has a substantial evidence map and a dedicated 2026 examiner-report review; the remaining step is a final checklist against all 2027–2029 bullets and any gaps in 2024–2025 examiner evidence.
- Sections 11 and 12 now have full syllabus-to-question-form maps and recent examiner-report observations. The remaining step is a final mark-scheme spot-check for any unsupported claims and a cross-check against the 2027–2029 guide and syllabus.
- The overall Paper 2 research gate is not yet closed. No student notes should be drafted until the remaining cross-audit and source inventory are complete.


## 26. Final mark-scheme spot-check and global research quality gate — 4 December 2026

This section records the final targeted spot-check for the outstanding Sections 10–12 questions, plus a source-inventory audit. It is research documentation, not student-facing notes.

### 26.1 Syllabus-version correction (important source-control fix)

A recheck of Cambridge's official syllabus-update PDF found that the latest published version for the 2027–2029 9618 syllabus is **version 2, published December 2025**. The update clarifies paper entry and calculator information; it does not add a new Paper 2 topic. The earlier header in this research file incorrectly said version 3 (October 2026). That statement is corrected here and in the file header. Do not repeat the earlier version-3 claim.

The official syllabus PDF currently linked by Cambridge still displays Version 1 on its cover, while the official update PDF identifies Version 2 as the latest update. For teaching scope, retain the PDF's Sections 9–12 objectives and apply the update's entry/calculator clarification. Recheck Cambridge's qualification page before final notes sign-off in case a newer document is published.

### 26.2 Section 11–12 mark-scheme spot-check

#### Section 12.1 — lifecycle choice, stages and maintenance

- **May/June 2025 Paper 22 Q1(a)(i):** a lifecycle-choice explanation can earn credit by linking the chosen approach to the method required, or naming a relevant selection factor. Mark-scheme examples include prototype need, complexity, team skills/size, time/budget/resources, client involvement, flexibility of requirements and whether requirements are fixed at the outset. Teach students to connect the factor to the scenario and the lifecycle's characteristics, rather than list generic advantages.
- **October/November 2025 Paper 22 Q5:** direct stage-classification evidence: producing a structure chart is Design; adapting software for new hardware is Maintenance; identifying customer requirements is Analysis; IDE auto-complete is associated with Coding. The final customer testing after alpha and beta is Acceptance testing.
- **May/June 2026 Paper 21 Q3:** a scenario maps analysis activities (investigating current systems, interviewing/consulting users, observing use, producing requirements) to the Analysis stage; design must be completed before programming; a large task can be divided into modules/subtasks; completed modules are integration-tested; alpha testing is in-house; beta testing occurs at the initial real-world site; extra features not originally agreed are classified as Adaptive maintenance in that scenario.
- **Teaching decision:** explain each lifecycle stage through purpose, activities and deliverables; compare Waterfall, Iterative and RAD by sequence, feedback/prototyping, ability to revisit/change requirements, speed, documentation/control and suitability. Do not teach the 2025 M/J Q1(b)(ii) maintenance mark as reliable evidence: the published mark scheme itself states that all candidates received full marks for Q1(a)(ii) and Q1(b)(ii) because of a series-specific issue, and those mark-scheme answers were not used by examiners. Use other clean evidence for maintenance classification.

#### Section 12.2 — structure charts and state-transition diagrams

- **October/November 2025 Paper 22 Q7:** the curved arrow in a structure chart represents repetition: the calling module repeatedly invokes the named modules in the shown order. The mark scheme expects the candidate to identify repetition and state/name the modules and sequence. It also directly tests module headers: a procedure with an INTEGER parameter, a function with a STRING parameter and INTEGER return type, and a procedure with a BYREF BOOLEAN parameter. This confirms that students must read the chart's module names, relationships, repeated calls and parameter/interface information, then derive appropriate headers.
- **May/June 2025 Paper 22 Q5(a):** state-transition-diagram marking separately credits correctly named states, then events labelled on arrows connecting the correct states in the correct direction; full credit requires the complete set of required transitions, without adding irrelevant ones. Teach state as a system mode/condition and event as the trigger that moves the system between states.
- **Teaching decision:** make the structure-chart vs flowchart distinction explicit. A structure chart communicates hierarchy, module decomposition, interfaces/parameters and any shown repetition; it does not describe the algorithm's full statement-by-statement control flow. Practise constructing a chart from a scenario, interpreting parameter flow, writing matching module headers, and deriving pseudocode at an appropriate level. For state-transition diagrams, practise state/event identification, arrow direction and complete transition coverage.

#### Section 12.3 — errors, testing, test strategy/plan and maintenance

- **May/June 2025 Paper 22 Q2(b)(ii):** a stub is a simple/dummy module used in place of an unfinished or unavailable module so the rest of the program can be tested; the scheme credits that it returns an expected value or outputs a message showing it was called.
- **May/June 2025 Paper 22 Q2(b)(iii):** when asked to identify an error type and describe it, the mark scheme awards separate credit for the type and the matching description. Logic error: the program does not behave as expected/gives the wrong result. Run-time error: the program performs an illegal operation. Notes must teach both recognition and correction, not definitions alone.
- **May/June 2025 Paper 22 Q2(b)(i):** test data must cover the combinations of the two decision conditions and their expected outputs; students should build a small, systematic table rather than select arbitrary values.
- **May/June 2026 Paper 22 Q1(c):** invalid test examples must isolate the specific validation rule being tested while satisfying the other stated rules; the reason must accurately identify the one failed condition.
- **May/June 2026 Paper 22 Q1(f):** integration testing checks modules working together; a stub allows testing to continue when a module is unfinished or not working as expected.
- **Testing-plan coverage gap:** the sampled recent mark schemes do not provide a sufficiently direct, complete question on the likely contents of a test strategy versus a test plan. This remains an explicit syllabus requirement and must be taught, but notes must label the detail as syllabus-derived rather than claim it is a recent recurring question. Teach a strategy as the overall testing approach/scope/levels/resources/responsibilities/environment; teach a plan as specific test cases, data, expected results, actual results, pass/fail and relevant execution details. Explain that schools/projects may use different templates.
- **Maintenance distinction:** corrective = fix an identified fault; adaptive = modify the system for a changed environment or requirement; perfective = improve performance, usability or functionality. Use scenario classification and explain why the example belongs to that category. The 2026/21 question supplies direct evidence for adaptive maintenance when new features are required after deployment.
- **Teaching decision:** include syntax, logic and run-time error diagnosis/correction; dry runs and walkthroughs; white-box vs black-box; integration; alpha, beta and acceptance; stub; test-data selection and expected results; test strategy/plan; and all three maintenance types. A method name alone is not enough when the command word asks for explanation.

### 26.3 Final Section 10 syllabus-to-assessment cross-audit

The official 2027–2029 syllabus text at Sections 10.1–10.4 was checked line by line. Every listed objective now has a defined teaching and practice requirement:

- **10.1 Data types:** select and use INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE; understand pseudocode ARRAY and FILE types; choose types from the data's meaning and constraints. Contrast CHAR/STRING and INTEGER/REAL. **Records:** explain why a record groups different data types under one identifier; define a record; read and write its fields; use dot notation; apply records within arrays where appropriate.
- **10.2 Arrays:** define and use index, lower bound and upper bound; calculate element counts correctly; choose 1D or 2D arrays for a data relationship; declare, initialise, read, write, traverse and process arrays; use nested loops for 2D arrays. **Bubble sort:** compare adjacent elements, conditionally swap, trace passes and loop limits, and reverse sort order by changing the comparison. **Linear search:** inspect elements sequentially, compare against the target, handle found/not-found outcomes, stop when found where appropriate, and respect array bounds. Do not silently add binary search or insertion sort as AS objectives; they are A Level scope.
- **10.3 Files:** explain persistence and why files are needed; write pseudocode for text files with one or more lines. Teach complete open/read-or-write/EOF/process/close lifecycle and the relevant READ, WRITE and APPEND modes and Insert-defined syntax. Teach parsing lines and delimiter suitability/collision using original examples.
- **10.4 ADTs:** define ADT as data plus operations; explain stack, queue and linked-list features and use-case suitability; perform/trace add, edit and delete operations; describe array-based implementations (including indices/pointers and empty/end conditions). The current syllabus explicitly excludes a requirement to write pseudocode for these ADT structures. Keep this boundary visible in notes and practice.

**Section 10 marking/teaching controls**
- A declaration mark can depend on both correct bounds and the rest of the exact ARRAY declaration; do not treat a correct dimension count as a complete declaration.
- For 2D arrays and arrays of records, use correct row/column loop bounds and indexed field access.
- Bubble-sort explanations should name the relevant comparisons, passes/loops and any early-stop condition actually present; vague claims that one version is “faster” are insufficient.
- Linear-search solutions must not assume sorting; explain the sequence of checks and termination.
- File answers need correct mode, file name, READFILE/WRITEFILE syntax, EOF behaviour and CLOSEFILE. Do not omit the final close or accidentally skip/duplicate a line.
- ADT explanations must use distinct defining features (e.g. FIFO, LIFO, node/data/next pointer/start/null pointer), not two paraphrases of the same feature.

### 26.4 Examiner-report and source inventory — what was and was not checked

The evidence base is deliberately recorded with its limits:
- May/June 2026 Principal Examiner Report: Paper 2 variants 21 and 22 reviewed. No claim is made here that the 2026/23 report section was reviewed.
- May/June 2025 Principal Examiner Report: variants 21, 22 and 23 commentary is recorded in the earlier research. The May/June 2025 Paper 22 mark scheme was additionally spot-checked directly for lifecycle choice, stepwise refinement, stub, error definitions and state-transition-diagram marking.
- 2024 examiner-report commentary and Paper 2 samples are recorded in the earlier research where available; they are supporting historical evidence, not a complete report-by-report inventory of every variant.
- October/November 2025 Paper 22 question paper and mark scheme were reviewed directly for lifecycle stages, acceptance testing, structure-chart repetition/parameters, arrays/records and module design. An October/November 2025 Principal Examiner Report was not verified in this audit.
- May/June 2026 Papers 21/22/23 and mark schemes were reviewed in the existing evidence map; 2026 examiner-report commentary is specifically limited to variants 21 and 22.
- Cambridge School Support Hub materials remain access-controlled and were not claimed as reviewed. Public endorsed textbooks and openly accessible teaching resources are supplementary; official syllabus and pseudocode guide remain authoritative.

### 26.5 Global research gate decision

- Section 9 targeted research: closed.
- Section 10 syllabus coverage and recent question/mark-scheme evidence: closed for drafting purposes, with older-paper scope boundaries preserved.
- Section 11: syllabus and recent question-form evidence mapped; direct mark-scheme checks support the key syntax, constructs and subroutine teaching points.
- Section 12: syllabus and question-form evidence mapped; direct mark-scheme checks now support lifecycle stages, structure-chart repetition/parameters, state-transition diagrams, stubs, error descriptions and testing data.
- Remaining limitations are explicitly logged: not every examiner-report variant is available/reviewed, and the sampled recent papers do not give a complete direct test-strategy/test-plan question. These are not reasons to omit syllabus objectives; notes must teach them and create original practice.
- **Overall Sections 9–12 research gate: closed for beginning Chapter 1 notes.** Continue using the saved research and preserve the distinction between direct exam evidence and syllabus-required original teaching. Do not delay notes indefinitely in pursuit of every inaccessible report or repeat completed research without a specific evidence gap.
- Chapter 1 notes may now begin. The notes-only answerability audit remains mandatory before moving to Chapter 2. No pseudocode interpreter/workshop until all four chapters are complete.

### Sources checked for this update
- Official Cambridge 2027–2029 syllabus and Section 9–12 content: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- Official Cambridge 2027–2029 syllabus update, latest version 2 (December 2025): https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf
- May/June 2025 Paper 22 mark scheme: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_ms_22.pdf
- October/November 2025 Paper 22 question paper and mark scheme: https://ciebuddy.com/mark-schemes/9618/w25-22
- May/June 2026 Paper 21 mark scheme and paper: https://ciebuddy.com/mark-schemes/9618/s26-21
- May/June 2026 Paper 22 mark scheme and examiner report: https://dynamicpapers.com/paper/2026/11/9618%20Computer%20Science%20June%202026%20Examiner%20Report/


## 27. Section 9 first complete teaching draft saved — internal audit pending — 4 December 2026

**Paper 2 branch:** `cs/paper2-notes`  
**Notes draft:** `cs/paper2/section-9-notes.md`  
**Current notes blob:** `57f58fcad583519f57f78d57a72b5c03c1a8c119`

### Draft contents
- Created a full original teaching draft for Section 9 (Paper 2 Chapter 1).
- Covers abstraction and abstract models; decomposition; algorithms; identifiers and identifier tables; IPO; sequence, selection and iteration; structured English; flowcharts; pseudocode; representation translation; stepwise refinement; and Boolean logic.
- Includes a coherent worked design, a complete three-representation translation example, trace checks, exam-answer technique, common mistakes, a quick revision sheet and a syllabus checklist.
- Includes 13 original exam-style questions with suggested answers and marking guidance. No Cambridge question text or mark-scheme passages are reproduced.
- Includes three Mermaid flowchart diagrams. Assignment operations in flowchart process boxes use assignment arrows rather than comparison symbols.

### Automated first-pass checks
- Draft size: 62,650 characters; 1,823 lines.
- 13 original practice questions.
- 21 syllabus checklist items.
- 3 Mermaid diagrams.
- 52 Markdown code-fence delimiters; count is even, so fences are balanced.
- Automated term/coverage checks passed for abstraction, decomposition, algorithm, identifiers, IPO, sequence/selection/iteration, structured English, flowcharts, pseudocode, stepwise refinement and logic.
- Syllabus version references are reconciled to the official Version 2 update notice (December 2025), with the served PDF's Version 1 metadata discrepancy recorded.

### Important status
- This is a **complete first teaching draft**, not yet approved as final notes.
- The notes-only answerability audit has **not** yet passed. Next, independently test the draft against every Section 9 syllabus bullet and representative theory, structured-English, flowchart, pseudocode, translation and logic question forms. Fix any weakness before moving to Section 10.
- The draft is saved as Markdown in the Paper 2 branch. It has not yet been integrated into the StudyHub page/navigation; keep Paper 1 frozen and integrate the Paper 2 chapters only through the separate Paper 2 workstream.
- Do not start Section 10 student notes until Section 9's content audit and answerability audit are passed.
- No pseudocode workshop/interpreter work until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 at Section 27: audit the saved Section 9 teaching draft for completeness and notes-only answerability, fix issues, then prepare its StudyHub page before moving to Section 10.


## 28. Section 9 notes-only answerability audit and first StudyHub page QA — 4 December 2026

### 28.1 Syllabus-to-notes coverage matrix

The Section 9 draft was checked against every objective in the current syllabus and against the question forms documented in Sections 17–22.

| Current syllabus objective / skill | Notes coverage | Original practice / evidence | Internal verdict |
|---|---|---|---|
| Explain abstraction | Section 1.1 | Q1 and Q11; recent abstraction scenario evidence in Section 22 | Covered |
| Explain need, benefits and purpose of abstraction | Section 1.1 | Q1 and Q11; answer pattern links details to the task | Covered |
| Produce an abstract model containing essential details | Section 1.1 and worked design | Q1; worked school event model | Covered |
| Describe and use decomposition | Section 1.2 | Q2; June 2025/21 direct decomposition evidence in Section 20 | Covered |
| Break a problem into sub-problems leading to modules | Section 1.2 | Q2; school event and sports-centre examples | Covered |
| Define an algorithm as a sequence of defined steps | Section 2.1 | Q3 | Covered |
| Choose suitable identifier names | Section 2.2 | Q4 | Covered |
| Represent identifiers in an identifier table | Section 2.3 | Q4; June 2025/21 identifier-table evidence in Section 20 | Covered |
| Write an algorithm containing input, process and output | Section 2.4 and complete worked design | Q3 and worked event-eligibility design | Covered |
| Use sequence, selection and iteration | Section 3.1–3.3 | Q5, Q6, Q13 | Covered |
| Document an algorithm using structured English | Section 4.1 | Q6; sentinel-controlled count example | Covered |
| Document an algorithm using a flowchart | Section 4.2 | Q7 and multiple complete diagrams | Covered |
| Document an algorithm using pseudocode | Section 4.3 | Q5 and Q8 | Covered |
| Write pseudocode from structured English | Section 4.4 | Q8 and complete three-representation example | Covered |
| Write pseudocode from a flowchart | Section 4.4 | Q14 | Covered |
| Draw a flowchart from structured English | Section 4.4 | Complete three-representation example | Covered |
| Draw a flowchart from pseudocode | Section 4.4 | Q13 | Covered |
| Use stepwise refinement to make an algorithm sufficiently detailed to program | Section 5 | Q9; progressive three-level worked example | Covered |
| Use logic statements to define parts of an algorithm | Section 6 | Q10, Q12 and Q15 | Covered |

### 28.2 Question-form answerability audit

The draft was then checked against the representative Section 9 question forms recorded in the research:

- **Abstraction in a scenario:** the notes teach retaining and excluding fields with task-specific reasons; Q1 and Q11 practise it.
- **Decomposition in a scenario:** the notes require naming actual sub-problems and explaining why separate parts help; Q2 practises this.
- **Identifier table:** the notes explain names, types and purpose; Q4 requires a completed table.
- **IPO:** the notes separate input, processing and output; Q3 and the full worked design apply it.
- **Structured English:** the notes teach ordered, precise English steps; Q6 uses a sentinel-controlled algorithm and explicitly prohibits pseudocode.
- **Flowchart completion/drawing:** the notes cover symbols, labelled branches, loop structure, initialisation, updates and outputs; Q7 and Q13 practise flowchart reasoning/drawing.
- **Flowchart error correction:** the notes explain branch and boundary errors; Q15 practises a wrong comparison and reversed branch.
- **Pseudocode writing:** the notes show sequence, selection and iteration; Q5 and Q8 practise writing it.
- **Representation translation:** the notes give a complete equivalent structured-English, flowchart and pseudocode solution; Q8, Q13 and Q14 test both translation directions.
- **Stepwise refinement:** the notes show progressive refinement to implementable detail; Q9 tests the definition and process.
- **Boolean logic and boundaries:** the notes teach AND, OR, NOT, brackets and inclusive/exclusive comparisons; Q10, Q12 and Q15 practise these.
- **Algorithm design as a whole:** the worked school-event scenario combines abstraction, decomposition, IPO, identifiers, logic, constructs, pseudocode and a sample trace.

**Internal result:** every current Section 9 syllabus bullet has a teaching location, and every representative question family in the saved research has an explanation or practice task. The notes-only answerability audit passes this first internal review.

**Validation boundary:** external teacher review is not available. The chapter has been independently cross-checked against the official 2027–2029 syllabus and pseudocode guide, publicly available recent Paper 2 question papers, mark schemes, Inserts and examiner-report observations. This is stronger source triangulation, not external teacher approval or a timed student trial. Live browser acceptance is intentionally deferred at the owner's request.

### 28.3 StudyHub page created and static QA

- Created `cs/paper2/index.html` as a separate Paper 2 overview.
- Created `cs/paper2/section-9.html` as the rendered Section 9 notes page.
- Kept the Markdown source `cs/paper2/section-9-notes.md` as the authoritative editable content source.
- The page uses the existing CS stylesheet plus chapter-specific responsive styles; Mermaid diagrams render through a pinned CDN library with readable source fallback if the library does not load.
- Improved heading hierarchy to one page-level H1 followed by section H2/H3/H4 headings.
- Added a skip link, labelled navigation, responsive table wrappers, semantic table headers, native expandable answer sections and non-interactive accessible checklist markers.

Static checks on the generated page:
- One page-level H1; heading IDs are unique.
- All nine in-page navigation links resolve to an existing heading ID.
- 15 details/summary answer sections are balanced.
- 30 tables are balanced.
- 28 preformatted code/diagram blocks are balanced, including four Mermaid diagrams.
- Responsive CSS and a skip link are present.
- The Paper 2 overview links to the Section 9 page.

**Not yet verified:** a live browser render, keyboard interaction in a real browser, and Mermaid rendering with the CDN loaded. No Vercel preview or production deployment was initiated. The main Paper 1 dashboard has intentionally not been modified; the new Paper 2 pages remain in their own folder until all four chapters are complete and ready for integration.

### 28.4 Current status and next step

- Section 9 first teaching draft: complete.
- Section 9 syllabus coverage audit: passed internally.
- Section 9 notes-only answerability audit: passed internally against the sampled question families.
- Section 9 standalone StudyHub page and Paper 2 overview: created; static structural checks passed.
- Remaining Section 9 work: careful editorial proofreading and any corrections found; browser-level visual acceptance is still outstanding.
- Do not start Section 10 notes until Section 9 is accepted after the remaining editorial pass.
- Keep Paper 1 frozen; no production merge, deployment or promotion.


## 29. Section 9 editorial pass completed; Section 10 notes may begin — 4 December 2026

### Final editorial corrections
- Reviewed all pseudocode text blocks and all four flowchart diagrams.
- Corrected the last flowchart initialisation labels to use the Cambridge assignment operator `←`, not the equality symbol.
- Re-synchronised the rendered HTML page after the Markdown source correction.
- Removed the duplicate rendered page title; retained one page-level H1 and a logical section heading hierarchy.
- Replaced disabled unlabeled checklist inputs with accessible static checklist markers.
- Added a direct text-source fallback link.

### Final Section 9 status
- Full teaching draft: complete.
- Syllabus coverage matrix: passed internally.
- Notes-only answerability audit against the saved representative Section 9 question families: passed internally.
- 15 original practice questions and suggested solutions: present.
- Four flowchart diagrams: present; assignment and decision notation checked.
- Markdown and rendered HTML are synchronised at this checkpoint:
  - Markdown blob: `ff52e74be24b601ce79fc7ac303af7a21032b5d2`
  - HTML blob: `faabb5d112fb9e1641547458fea410a7be15e9e0`
- Page static checks: one H1, unique heading IDs, no broken in-page navigation targets, balanced 15 details/summary blocks, 30 tables, 28 preformatted blocks, four Mermaid diagrams, responsive CSS and skip link.
- No live browser visual/keyboard acceptance or Mermaid CDN runtime test; no preview or deployment.
- Paper 1 remains unchanged. Paper 2 files are isolated under `cs/paper2/`.

### Research basis for Section 10 drafting
- Section 10 source map and examiner-report findings: RESEARCH.md Sections 23–24 and 26.
- Official Cambridge 2027–2029 pseudocode guide re-opened and checked for:
  - array declarations and indexing (guide Sections 3.1–3.2);
  - record type declaration and dot notation (Sections 4.1–4.2);
  - text-file OPENFILE / READFILE / EOF / WRITEFILE / CLOSEFILE syntax (Section 9.1).
- Exact official syntax is to be used in Chapter 2 notes. Do not copy the guide's example passages; create original examples.
- Keep the 2027–2029 scope boundary visible: no binary-search or insertion-sort AS requirement; no requirement to write ADT implementation pseudocode.

### Next work
Begin Section 10 student notes using the preserved Section 10 research and the official guide syntax. Draft the chapter fully, then run the same syllabus coverage and notes-only answerability audit before moving to Section 11. Keep the Markdown source and rendered page synchronised. Do not start the pseudocode workshop.


## 30. Section 10 first complete teaching draft and internal coverage audit — 4 December 2026

**Markdown source:** `cs/paper2/section-10-notes.md`  
**Current Markdown blob:** `1c07136bc57525325998b8ff7fead0b565179618`  
**Rendered page:** `cs/paper2/section-10.html`  
**Current HTML blob:** `dfc4aec63f81ee01e256d4c90a7878272c03b309`

### 30.1 Syllabus-to-notes coverage matrix

| Current syllabus requirement | Notes location | Original practice | Internal verdict |
|---|---|---|---|
| Select and use INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE | Sections 1.1–1.3 | Q1–2 | Covered |
| Recognise pseudocode ARRAY and FILE types | Sections 1.2, 3 and 6 | Q5–7, Q13–16 | Covered |
| Explain purpose of records | Section 2.1 | Q3, Q21 | Covered |
| Define records with fields of different types | Section 2.2 | Q3, Q8, Q27 | Covered |
| Read/write record fields and use dot notation | Sections 2.3–2.5 | Q4, Q8, Q21, Q27 | Covered |
| Use arrays of records | Sections 2.6–2.7 | Q8, Q27 | Covered |
| Explain index, lower bound and upper bound | Sections 3.1–3.2 | Q5 | Covered |
| Choose suitable 1D and 2D arrays | Sections 3.3–3.5 | Q6–7 | Covered |
| Declare, initialise, access, traverse and process arrays | Sections 3.3–3.6 | Q6–7, Q29 | Covered |
| Process 2D arrays with nested loops | Section 3.5 | Q7 | Covered |
| Write/trace bubble sort | Sections 4.1–4.7 | Q9–10 | Covered |
| Change bubble sort to descending order | Section 4.5 | Q11 | Covered |
| Explain bubble-sort efficiency and early termination | Section 4.7 | Q26 | Covered |
| Write/trace linear search, including not-found handling | Sections 5.1–5.7 | Q12 | Covered |
| Explain why files are needed | Section 6.1 | Q13 | Covered |
| Read/write text files containing one or more lines | Sections 6.2–6.11 | Q14–15, Q25 | Covered |
| Explain delimiter design and collision | Section 6.12 | Q16 | Covered |
| Define ADTs and explain stack, queue and linked-list features/use | Sections 7–11 | Q17, Q21 | Covered |
| Add/edit/delete data in stack, queue and linked list | Sections 8.3, 9.3, 10.4 | Q22–24, Q28, Q30 | Covered |
| Describe array implementation of stack, queue and linked list | Sections 8.4, 9.4, 10.5 | Q18–20, Q24, Q28, Q30 | Covered |

### 30.2 Notes-only answerability audit

The draft was checked against the question patterns and mark-scheme observations preserved in Sections 23–24:

- Data-type selection, especially INTEGER/REAL and CHAR/STRING distinctions: covered with examples and original selection practice.
- Record declarations, mixed field types, dot notation and arrays of records: covered, including a two-dimensional array of records.
- Array declarations, bounds, element counts, 1D/2D traversal, nested loops, totals and counters: covered with worked examples and practice.
- Bubble-sort pass tracing, adjacent swaps, inner/outer loop bounds, descending comparison and efficiency: covered with a full algorithm, trace and practice.
- Linear search, first-match behaviour, bounds, early stopping and not-found handling: covered with algorithm and practice.
- Text-file READ/WRITE/APPEND, EOF, READFILE, WRITEFILE, CLOSEFILE, file search and delimiter collision: covered with full examples and practice.
- Stack LIFO, queue FIFO, linked-list nodes/links, Start/NULL and array representations: covered with explanations, diagrams and operation traces.
- Add/edit/delete operations are explained for all three ADTs and practised without requiring implementation pseudocode.

**Internal result:** all current Section 10 syllabus requirements have a teaching location, and the representative question families recorded in the saved research have an explanation or original practice task. The first internal notes-only answerability review passes.

### 30.3 Scope controls checked

- Binary search and insertion sort remain explicitly identified as A Level scope, not Section 10 AS requirements.
- Random-file handling is not taught as a Section 10 AS requirement.
- ADT implementation pseudocode is not taught as required exam content; conceptual behaviour, operations and array implementation are taught instead.
- The official Cambridge 2027–2029 pseudocode guide was re-opened for array declarations/indexing, record TYPE/ENDTYPE and dot notation, and text-file OPENFILE/READFILE/EOF/WRITEFILE/CLOSEFILE syntax.
- Built-in string function signatures are not memorised; students are directed to the examination Insert.

### 30.4 Static StudyHub page QA

- Created `cs/paper2/section-10.html` and linked it from `cs/paper2/index.html`.
- Markdown source remains the editable source of truth.
- 30 original practice questions with expandable suggested answers.
- 51 syllabus checklist items.
- 142 Markdown code-fence delimiters; balanced.
- 30 details/summary pairs; balanced.
- Rendered page has one page-level H1, unique heading IDs, all in-page navigation targets valid, 19 tables and 71 balanced preformatted code blocks.
- Responsive CSS, skip link, semantic table headers, accessible static checklist markers and text-source fallback are present.
- Section 9 and Section 10 are both linked from the standalone Paper 2 overview.

**Not yet verified:** live browser visual/keyboard acceptance and actual deployment rendering. No Vercel preview or production deployment was initiated. Main CS/Paper 1 dashboard remains untouched; integration is deferred until all four Paper 2 chapters are complete.

### 30.5 Next step

Perform a final editorial review of the Section 10 pseudocode, examples and mark-scheme alignment. Fix any issue found and keep Markdown/HTML synchronised. Then proceed to Section 11 notes and repeat the full coverage/answerability audit before Section 12.


## 31. Section 10 editorial pass complete; Section 11 notes authorised — 4 December 2026

### Editorial checks completed
- Reviewed Section 10 pseudocode blocks, array declarations, record declarations, bubble-sort passes/swaps, linear-search bounds and text-file operations.
- Ensured complete algorithm examples declare their variables and that snippets relying on previously declared arrays are presented in context.
- Added a two-dimensional array-of-records example to match recent integrated-paper patterns.
- Added explicit ADT add/edit/delete explanations and original operation-trace questions for stack, queue and linked list.
- Added practice for file searching, bubble-sort efficiency, 2D records, linked-list insertion/deletion/editing and array totals/counting.
- Clarified that queue editing must preserve FIFO order and that the array representation can update an occupied position without moving the item.
- Clarified WRITEFILE data must be in the required text form; numeric-to-text formatting should follow the method supplied in the question or Insert.
- Removed an empty placeholder and simplified formula rendering for the static page.

### Final Section 10 status
- Syllabus coverage matrix: passed internally.
- Notes-only answerability review: passed internally against the representative Section 10 question families in Sections 23–24.
- 30 original practice questions and suggested solutions.
- 51 syllabus checklist items.
- Markdown blob: `f278ef8125f10524bd5b2a0de626d653c7453fc9`.
- HTML blob: `0b18f51d20d9cd58f95ac4a214ecbe7bec40324d`.
- Static QA: 142 Markdown code-fence delimiters balanced; 30 details/summary pairs balanced; rendered page one H1, unique IDs, no broken navigation targets, 19 tables and 71 balanced preformatted blocks; responsive styles, skip link and text-source fallback present.
- Paper 2 overview links both Section 9 and Section 10.
- No live browser/keyboard acceptance, Vercel preview or production deployment.
- Paper 1 remains untouched.

### Section 11 drafting gate
Section 11 research is preserved in RESEARCH.md Section 25 and global audit Section 26. Chapter 3 notes may now begin using the official Cambridge pseudocode guide and the saved evidence map. Cover declarations, constants, assignment, expressions, input/output, Insert-provided library functions, selection, iteration, procedures/functions, parameters, BYVAL/BYREF and efficient pseudocode. Keep Section 12 lifecycle/design/testing content for the next chapter.


## 32. Section 11 first complete teaching draft and internal coverage audit — 4 December 2026

**Markdown source:** `cs/paper2/section-11-notes.md`  
**Markdown blob:** `ebd90fc07948dfb48c8b856936afd0f1a0f01d52`  
**Rendered page:** `cs/paper2/section-11.html`  
**HTML blob:** `6f87a35d65effd7645d47a3899a3f6612dd5472c`

### 32.1 Syllabus-to-notes coverage matrix

| Current syllabus requirement | Notes location | Original practice | Internal verdict |
|---|---|---|---|
| Declare variables with suitable data types | Sections 1.1–1.3 | Q1, Q6 | Covered |
| Declare constants | Section 2 | Q2 | Covered |
| Use assignment statements | Section 3 | Q3, Q24 | Covered |
| Construct and evaluate expressions | Section 4 | Q4–5, Q24 | Covered |
| Use input and output | Section 5 | Q6, Q24 | Covered |
| Use built-in/library functions supplied in the Insert | Section 6 | Q7 | Covered |
| Use IF and IF/ELSE | Section 7.1–7.2 | Q8 | Covered |
| Use nested IF statements | Section 7.3 | Q9 | Covered |
| Use CASE statements, ranges and OTHERWISE | Section 7.4 | Q10–11 | Covered |
| Use FOR loops and STEP | Section 8.1 | Q12, Q14–15 | Covered |
| Use REPEAT loops | Section 8.2 | Q13–14 | Covered |
| Use WHILE loops | Section 8.3 | Q13–14 | Covered |
| Choose and justify an appropriate loop | Section 8.4 | Q13–15 | Covered |
| Define and call procedures with/without parameters | Section 9 | Q16–17 | Covered |
| Explain procedure interfaces | Sections 9.5–9.6 | Q16–17 | Covered |
| Define and use functions with/without parameters | Section 10 | Q18, Q25 | Covered |
| Explain function interfaces and return values | Sections 10.2–10.6 | Q18–19, Q23, Q25 | Covered |
| Distinguish parameters and arguments | Section 9.5 | Q17 | Covered |
| Explain and use BYVAL/BYREF | Section 11 | Q20–22 | Covered |
| Write clear and efficient pseudocode | Section 12 and integrated example | Q24 | Covered |

### 32.2 Notes-only answerability audit

The draft was checked against the question patterns and mark-scheme observations recorded in RESEARCH.md Sections 25–26:

- Variable declarations, constants, assignment and Boolean expressions: covered with examples and original practice.
- DIV/MOD, REAL division, expression precedence and string concatenation: covered with worked examples.
- Built-in functions and function signatures from the examination Insert: covered; the notes explicitly say not to memorise signatures.
- IF/ELSE, nested IF, CASE, OTHERWISE and CASE ranges: covered with worked examples and practice.
- FOR/STEP tracing, REPEAT versus WHILE, nested loops and loop-choice justification: covered with examples, diagrams and practice.
- Procedure/function definitions, headers, interfaces, parameters/arguments, CALL, RETURN and OUTPUT-versus-RETURN: covered.
- BYVAL and BYREF effects on the caller's variables, including Swap: covered and practised.
- Functions operating on record data selected from a 2D array of records: covered with an original worked example and practice question, matching a recent integrated-paper question form.
- Efficient pseudocode: covers suitable structures, initialisation, code reuse, subroutines, avoiding unnecessary repetition and clear interfaces.

**Internal result:** every current Section 11 syllabus objective has a teaching location, and each representative question family in the saved research has an explanation or original practice task. The first internal notes-only answerability review passes.

### 32.3 Official syntax spot-check

The official Cambridge 2027–2029 pseudocode guide was re-opened and checked for:
- arithmetic, relational and Boolean operators;
- string and numeric functions, including RAND's exclusive upper bound;
- IF and CASE syntax, range cases and OTHERWISE placement;
- FOR inclusivity, STEP and negative increments;
- REPEAT and WHILE condition behaviour;
- procedure/function definitions and calls;
- immediate RETURN behaviour;
- BYVAL default and BYREF rules, including the prohibition on BYREF function parameters.

The notes use original examples rather than reproducing the guide's example passages.

### 32.4 Static StudyHub page QA

- Created `cs/paper2/section-11.html` and linked it from `cs/paper2/index.html`.
- 26 original practice questions with expandable suggested answers.
- 34 syllabus checklist items.
- 200 Markdown code-fence delimiters; balanced.
- 26 details/summary pairs; balanced.
- Three Mermaid diagrams for IF, REPEAT and WHILE control flow.
- Rendered page: one H1, unique heading IDs, no broken in-page navigation, 13 tables and 100 balanced preformatted blocks.
- Responsive CSS, skip link, semantic table headers, accessible static checklist markers and text-source fallback are present.
- Paper 2 overview links Sections 9, 10 and 11.

**Not yet verified:** live browser visual/keyboard acceptance and actual deployment rendering. No Vercel preview or production deployment was initiated. Main CS/Paper 1 dashboard remains untouched; integration is deferred until all four chapters are complete.

### 32.5 Next step

Perform the final editorial pass on Section 11, then begin Section 12 notes using the preserved research in RESEARCH.md Section 25 and the global audit in Section 26. Repeat the same syllabus coverage and notes-only answerability audits before considering the four chapters complete.


## 33. Section 12 first complete teaching draft and internal coverage audit — 4 December 2026

**Markdown source:** `cs/paper2/section-12-notes.md`  
**Markdown blob:** `c9742e063483ba23554255855b80ebe9f88f0e99`  
**Rendered page:** `cs/paper2/section-12.html`  
**HTML blob:** `9274432fec06ec65e86658fa452bdfefd2018626`

### 33.1 Syllabus-to-notes coverage matrix

| Current syllabus requirement | Notes location | Original practice | Internal verdict |
|---|---|---|---|
| Purpose of the program development life cycle | Section 1 | Q1 | Covered |
| Waterfall model, principles, benefits and drawbacks | Section 2.1 | Q4–5 | Covered |
| Iterative model, principles, benefits and drawbacks | Section 2.2 | Q5–6 | Covered |
| RAD, principles, benefits and drawbacks | Section 2.3 | Q5–6 | Covered |
| Compare and select a suitable life cycle model | Sections 2.4–2.5 | Q5–6 | Covered |
| Analysis, Design, Coding, Testing and Maintenance stages | Section 1 | Q2–3 | Covered |
| Structure chart purpose and module decomposition | Section 3 | Q7, Q27 | Covered |
| Structure-chart parameters and module relationships | Sections 3.5–3.8 | Q9, Q24, Q30 | Covered |
| Curved-arrow repetition notation | Section 3.6 | Q8 | Covered |
| Derive procedure/function headers and pseudocode from a chart | Sections 3.7–3.8 | Q9, Q24, Q30 | Covered |
| State-transition diagrams, states, events and transitions | Section 4 | Q10–11, Q28 | Covered |
| Syntax, logic and run-time errors | Section 5 | Q12 | Covered |
| Debugging and error correction | Section 5.6 | Q12–13 | Covered |
| Dry run and walkthrough | Section 5.7 | Q13, Q26 | Covered |
| White-box and black-box testing | Section 6.2–6.4 | Q14, Q22 | Covered |
| Integration testing and stubs | Sections 6.5–6.6 | Q15, Q22 | Covered |
| Alpha, beta and acceptance testing | Sections 6.7–6.9 | Q16 | Covered |
| Test strategy and test plan | Section 7 | Q17, Q29 | Covered |
| Normal, abnormal and extreme/boundary test data | Section 8 | Q18–19 | Covered |
| Corrective, adaptive and perfective maintenance | Section 9 | Q20, Q23 | Covered |
| Analyse and amend a program to enhance functionality | Section 10 | Q21, Q25, Q31 | Covered |

### 33.2 Notes-only answerability audit

The draft was checked against the saved Section 12 assessment map and mark-scheme observations in RESEARCH.md Sections 25–26:

- Lifecycle model comparisons are tied to requirement stability, change, user involvement, speed, documentation and project constraints rather than generic claims.
- Lifecycle stage classification covers feasibility, structure charts, IDE/coding activities, testing and post-release adaptation.
- Structure-chart explanations cover module hierarchy, parameter flow, curved-arrow repetition, headers and deriving pseudocode. Original practice includes a complete modular pseudocode solution with BYREF input parameters, a returning function and a display procedure.
- State-transition diagrams distinguish states from events, label transitions and include construction practice.
- Syntax, logic and run-time errors are distinguished with corrections.
- Fault-prevention and fault-exposure practices are explicitly taught and practised.
- Dry run, walkthrough, white-box, black-box, integration, alpha, beta, acceptance and stub are explained and practised.
- Test strategy versus test plan, expected/actual results, pass/fail, normal/abnormal/extreme-boundary data and single-rule isolation are covered.
- Corrective, adaptive and perfective maintenance are distinguished with scenario-based examples.
- Program amendment and regression retesting are included.

**Internal result:** every current Section 12 syllabus objective has a teaching location, and each representative question family in the saved research has an explanation or original practice task. The first internal notes-only answerability review passes.

### 33.3 Final mark-scheme detail checks

- 2025 Paper 22 structure-chart curved-arrow notation is explained as repeated module calls in the shown order.
- Module headers match module names, parameter names/types, passing method where needed and return type.
- Test-data examples isolate the one validation rule being tested, matching examiner-report advice.
- Test strategy is distinguished from the specific test cases and results in a test plan.
- Maintenance categories are classified by the reason for the change: fault correction, environment adaptation or system improvement.
- The absence of a recent complete direct test-strategy/test-plan question is disclosed in the notes; the content is taught because it is in the syllabus.

### 33.4 Static StudyHub page QA

- Created `cs/paper2/section-12.html` and linked it from `cs/paper2/index.html`.
- 31 original practice questions and suggested answers.
- 47 syllabus checklist items.
- 31 balanced details/summary answer sections.
- 7 Mermaid diagrams; 50 Markdown code-fence delimiters balanced.
- Rendered page has one H1, unique heading IDs, no broken in-page navigation, 13 tables and 25 balanced preformatted blocks.
- Responsive CSS, skip link, semantic table headers, accessible static checklist markers and text-source fallback are present.
- Paper 2 overview links Sections 9, 10, 11 and 12.

**Not yet verified:** live browser visual/keyboard acceptance and actual deployment rendering. No Vercel preview or production deployment was initiated. Main CS/Paper 1 dashboard remains untouched.

### 33.5 Editorial corrections and current source state

The Section 12 editorial pass added and clarified the following:
- explicit ways to prevent and expose faults, with original practice;
- worked corrections for syntax, logic and run-time errors;
- a clearer purpose for both the test strategy and test plan;
- a concrete explanation of parameter data flow and returned values on structure charts;
- an original RAD feedback-cycle diagram;
- a full modular pseudocode question derived from a structure chart.

Latest source blobs:
- Section 12 Markdown: `c9742e063483ba23554255855b80ebe9f88f0e99`.
- Section 12 HTML: `9274432fec06ec65e86658fa452bdfefd2018626`.
- Section 11 Markdown after editorial corrections: `ebd90fc07948dfb48c8b856936afd0f1a0f01d52`.
- Section 11 HTML after synchronisation: `6f87a35d65effd7645d47a3899a3f6612dd5472c`.

Section 11 editorial corrections include one-variable-per-declaration syntax consistent with the official guide, and explicit input initialisation in standalone WHILE/selection examples. Its Markdown and rendered HTML are synchronised.

### 33.6 Next step

The global cross-chapter audit is complete. The next phase is to design the Cambridge AS pseudocode workshop specification, using the official 2027–2029 guide and the question patterns already researched. Do not begin implementation until the workshop requirements, supported syntax subset, execution-safety model, trace/debug experience and acceptance tests are documented.


## 34. Global four-chapter Paper 2 notes audit — 4 December 2026

### 34.1 Chapter inventory

| Chapter | Markdown source | Rendered page | Practice questions | Syllabus checklist | Internal status |
|---|---|---|---:|---:|---|
| Section 9 — Algorithm design and problem-solving | `section-9-notes.md` | `section-9.html` | 15 | 21 | Coverage and answerability review passed |
| Section 10 — Data types and structures | `section-10-notes.md` | `section-10.html` | 30 | 51 | Coverage and answerability review passed |
| Section 11 — Programming | `section-11-notes.md` | `section-11.html` | 26 | 34 | Coverage and answerability review passed |
| Section 12 — Software development | `section-12-notes.md` | `section-12.html` | 31 | 49 | Coverage and answerability review passed |

**Total:** 102 original practice questions and 155 syllabus checklist items across the four chapters.

Latest content references:
- Section 9 Markdown blob: `ff52e74be24b601ce79fc7ac303af7a21032b5d2`; HTML blob: `faabb5d112fb9e1641547458fea410a7be15e9e0`.
- Section 10 Markdown blob: `f278ef8125f10524bd5b2a0de626d653c7453fc9`; HTML blob: `0b18f51d20d9cd58f95ac4a214ecbe7bec40324d`.
- Section 11 Markdown blob: `ebd90fc07948dfb48c8b856936afd0f1a0f01d52`; HTML blob: `6f87a35d65effd7645d47a3899a3f6612dd5472c`.
- Section 12 Markdown blob: `c9742e063483ba23554255855b80ebe9f88f0e99`; HTML blob: `9274432fec06ec65e86658fa452bdfefd2018626`.
- Paper 2 overview blob: `600a4a437e5729981b3de8d06da224aa6b88d5f3`.

### 34.2 Cross-chapter syllabus and scope audit

The four chapters collectively cover Sections 9–12 of the 2027–2029 syllabus:

- Section 9: abstraction, decomposition, algorithms, identifiers, IPO, sequence/selection/iteration, structured English, flowcharts, pseudocode, translation, stepwise refinement and logic statements.
- Section 10: data types, records, arrays, bubble sort, linear search, text files, stack, queue and linked list.
- Section 11: declarations, constants, assignment, expressions, input/output, Insert-provided functions, IF/CASE, FOR/REPEAT/WHILE, procedures, functions, parameters, BYVAL/BYREF and efficient pseudocode.
- Section 12: development life cycle, Waterfall/Iterative/RAD, structure charts, state-transition diagrams, errors, debugging, testing methods, test strategy/plan, test data and maintenance.

Boundary and consistency checks:
- State-transition diagrams are taught in Section 12, not Section 9.
- Bubble sort and linear search are Section 10 AS requirements.
- Binary search and insertion sort are not taught as Section 10 AS requirements.
- Stack/queue/linked-list behaviour and array implementation are taught, but ADT implementation pseudocode is not treated as required AS content.
- Random-file handling and OOP are kept outside these AS chapter requirements.
- The exam Insert remains the authority for built-in function signatures.
- Functions return values and are not called using CALL; procedures use CALL.
- BYVAL is the default parameter method; BYREF is used where a procedure must update the caller's variable; functions do not use BYREF parameters.
- FOR endpoints are inclusive; REPEAT tests after its body; WHILE tests before its body.
- Division using / produces a REAL result; DIV and MOD are distinguished.
- Chapter boundaries are consistent: Section 9 introduces algorithm design, Section 10 structures/data, Section 11 programming syntax/subroutines, and Section 12 development/testing/maintenance.

### 34.3 Cross-chapter answerability result

The internal review checked that:
- each syllabus objective has a teaching location;
- each representative question family in the saved research has a worked explanation, example or original practice question;
- students can move from problem analysis in Section 9 through data structures in Section 10 to executable pseudocode in Section 11 and testing/maintenance in Section 12;
- repeated concepts use consistent terminology and pseudocode conventions;
- original practice is used rather than copied Cambridge question or mark-scheme text.

**Internal result:** the four first teaching drafts pass the current internal syllabus coverage and notes-only answerability review.

### 34.4 Static page and repository QA

Latest cross-chapter check:
- All four Markdown files have balanced code fences and balanced details/summary answer sections.
- All four rendered pages have one H1, unique heading IDs, no broken in-page navigation targets, responsive styles and text-source fallbacks.
- All four pages are linked from `cs/paper2/index.html`.
- Section 9: 15 details; 4 Mermaid diagrams.
- Section 10: 30 details; text/ASCII diagrams and tables.
- Section 11: 26 details; 3 Mermaid diagrams.
- Section 12: 31 details; 7 Mermaid diagrams.
- The Paper 2 branch is 90 commits ahead and 0 behind `cs/notes-quality-upgrade` at the time of this audit. Changed paths are confined to `cs/paper2/` and its research/index files.
- No merge to the Paper 1 branch or production main.
- No Vercel preview or production deployment was initiated.

### 34.5 Remaining quality gates

The internal pass does not replace:
- an external teacher review;
- a timed student attempt using notes alone;
- live browser visual, responsive, keyboard and accessibility acceptance;
- a verified preview deployment.

The next task is a final editorial proofread of all four chapters, followed by the design and implementation plan for the Cambridge AS pseudocode workshop. The workshop must implement only the 2027–2029 AS subset and must not copy proprietary code or bypass any paid/access-controlled service.

## 34. Global four-chapter Paper 2 notes audit complete — 4 December 2026

### 34.1 Current chapter inventory

| Chapter | Latest Markdown blob | Latest HTML blob | Original questions | Checklist items |
|---|---|---|---:|---:|
| Section 9 — Algorithm Design and Problem-solving | `e71ea25e74b2c2001137ba662236d5801054029a` | `f76e5a9e09749f412c14328d463f6fd85c442e61` | 15 | 21 |
| Section 10 — Data Types and Structures | `7fe52cb7742d269d25e849343ebe38f5df11a5b7` | `2a42934593859bc64f56f101d31747fb71c203a8` | 30 | 51 |
| Section 11 — Programming | `ebd90fc07948dfb48c8b856936afd0f1a0f01d52` | `6f87a35d65effd7645d47a3899a3f6612dd5472c` | 26 | 34 |
| Section 12 — Software Development | `c9742e063483ba23554255855b80ebe9f88f0e99` | `9274432fec06ec65e86658fa452bdfefd2018626` | 31 | 49 |

**Combined:** 102 original practice questions, 155 syllabus checklist items, 224 balanced Markdown code blocks, 102 expandable answer sections and 14 Mermaid diagrams.

### 34.2 Cross-chapter scope and consistency checks

- Sections 9–12 map to all four current Paper 2 syllabus sections.
- Section 9 covers abstraction, decomposition, algorithms, IPO, representations, stepwise refinement and logic; detailed procedures/functions remain in Section 11, arrays/search/sort in Section 10, and state-transition diagrams in Section 12.
- Section 10 covers the current AS data types, records, arrays, bubble sort, linear search, text files and ADTs. Binary search/insertion sort and random-file handling are not presented as AS requirements. ADT implementation pseudocode is explicitly not required by the current syllabus.
- Section 11 covers declarations, constants, assignment, expressions, I/O, Insert-provided functions, selection, iteration, procedures/functions and BYVAL/BYREF. OOP remains A Level scope.
- Section 12 covers life cycles, structure charts, state-transition diagrams, fault prevention/exposure, error correction, testing, test strategy/plan, test data, maintenance and program amendments.
- Cross-chapter pseudocode audit found grouped variable declarations in Section 10. Fourteen occurrences were changed to separate declaration statements, matching the official guide's `DECLARE identifier : data type` form. No grouped variable declarations remain in the four Markdown chapters.
- Section 11 standalone WHILE/selection examples now initialise values through input before using them. Its deliberately invalid constant declaration and deliberately incorrect function examples are clearly labelled as incorrect examples, not recommended syntax.
- Section 12's modular example uses BYREF consistently with the official guide's rule that one BYREF marker can apply to consecutive parameters passed by the same method.

### 34.3 Static page and source checks

- All four Markdown files have balanced code fences and answer details.
- All four HTML pages have one H1, unique IDs, valid in-page navigation, balanced details/summary and pre/code blocks, and valid code-language class markup.
- The Paper 2 overview links all four chapters; Section 11 links forward to Section 12.
- Static HTML counts: Section 9 = 28 pre blocks / 4 Mermaid diagrams; Section 10 = 71 / 0; Section 11 = 100 / 3; Section 12 = 25 / 7.
- The Section 12 page has 31 questions, 49 checklist items, 13 tables and 7 Mermaid diagrams.
- The Paper 2 branch compares 98 commits ahead and 0 behind `cs/notes-quality-upgrade`; the compare lists only the ten `cs/paper2/` files. No Paper 1 or production files were changed.

### 34.4 Internal quality decision and limitations

- All four chapter-level syllabus coverage and notes-only answerability reviews passed internally.
- The global scope, syntax and cross-chapter consistency audit passed after the Section 10 declaration corrections.
- This is not an external teacher review or timed student trial.
- Live browser visual/keyboard/accessibility acceptance remains outstanding.
- No Vercel preview or production deployment was initiated.
- The pseudocode workshop has not been built.

### 34.5 Next phase

Maintain the Cambridge AS pseudocode workshop against the exact 2027–2029 supported syntax subset, safe bounded local execution model, input/output behaviour, trace-table requirements, error reporting, syllabus-relevant examples and regression tests. Keep future additions targeted and verify them before publication.


## 2026-12-04 — Consolidation reconnaissance and documentation reconciliation

- The latest committed test sources contain 81 lexer, 123 parser and 167 semantic-analyser named direct cases. The latest recorded isolated execution is 81/81, 123/123 and 167/167 (371/371 total), documented in `pseudocode-paper2-conformance-audit.md`. This is not GitHub Actions/CI. No test suite was rerun in this branch-inventory pass.
- Updated stale summary counts and implementation descriptions in the grammar coverage, production traceability, semantic design/coverage, parser AST contract, grammar, parser test plan and workshop specification. Historical lower counts remain historical checkpoints; the latest status is explicit.
- Diagnostic-code contract corrected in the semantic design: SEM014 remains for file identifiers/lifecycle; SEM015 is now used for malformed active-Insert registry metadata. Numeric runtime overflow has no assigned code yet.
- The 68-production PR01–PR68 matrix still distinguishes direct, indirect and partial evidence. It is not an exhaustive conformance certificate. SEM01–SEM53 also retains partial/pending requirements. Static analysis is not runtime execution; virtual files, actual I/O, interpreter, worker, debugger and UI remain unimplemented.
- Compared all 12 Paper 1 source files against `cs/notes-quality-upgrade`. The 12 blobs on `cs/paper2-notes` now match exactly, including the Chapter 4 instruction-table correction. The Paper 2 notes branch contains newer Section 9–12 note content than this branch; do not overwrite those notes during consolidation.
- This branch has 17 workshop-specific implementation/design/test files not present on `cs/paper2-notes`. Preserve these files and preserve this more extensive workshop research log separately when integrating. The complete branch inventory and merge plan is in `STUDYHUB-WORKFLOW/BRANCH_INTEGRATION_PLAN.md` on `cs/paper2-notes`.
- The current Paper 2 branch also has a newer handover at `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md`; the older long handover on `ai-team/operating-handbook` must be reconciled or archived, not allowed to overwrite the current status.
- Vercel read-only inspection: production remains READY on `main` commit `8c084c09bd8a2d575c805c0f8bfde58489512356`. The latest READY preview found for `cs/notes-quality-upgrade` is 7 commits behind that branch. It is not suitable as final acceptance evidence. Browser QA is intentionally deferred; no new deployment was created.
- No merge, rebase, branch deletion, force update, Supabase migration or production change was performed.


## 2026-12-04 — Latest direct suites and chapter integration rerun

- Re-executed the committed lexer, parser and semantic-analyser sources with their direct test suites in an isolated JavaScript runtime: lexer **81/81**, parser **123/123**, semantic analyser **167/167** — **371/371 passed**, zero failures. This is a direct local JS execution, not GitHub Actions/CI.
- Re-fetched all four latest Paper 2 chapter Markdown files from `cs/paper2-notes` and re-ran syntax integration. The current extraction contains **214 text fences**: 170 complete programs, 13 standalone expressions, 3 expression lists and 28 excluded examples (data/diagrams, templates, incomplete fragments and one deliberately invalid constant-expression teaching example). All included source programs and expressions parse. This supersedes older 210/212/215 fence counts in earlier checkpoints.
- Diagnostic-only semantic sweep across the 170 complete-program fences produced 231 diagnostics across 85 snippets: SEM001 184, SEM003 7, SEM004 24, SEM014 5, SEM010 5, SEM013 5, SEM012 1. The blocks often intentionally rely on type/variable/procedure/function declarations in adjacent examples or show one file operation at a time; Question 23 in Section 11 intentionally demonstrates an invalid OUTPUT-instead-of-RETURN function. Do not treat this sweep as full semantic correctness proof, and do not auto-fix isolated diagnostics without restoring their context.
- Chapter 4 interrupt handling was updated to the Cambridge sequence: end-of-cycle flag check, identify source/priority, save registers, load ISR address into PC, execute ISR, restore registers, re-enable lower-priority interrupts. The fetch-cycle answer now matches the RTN sequence. Both corrected Processor Fundamentals files are synced across all three active CS branches.
- Five dashboard/chapter JS files passed isolated syntax compilation. Processor page has 87 unique IDs, zero duplicates; 62/62 JS ID references resolve; interrupt-step options match the JS order; structural HTML tag counts are balanced.
- The 68-production and SEM01–SEM53 evidence matrices remain open/partial where labelled; direct test counts are not a substitute for row-by-row conformance. No interpreter, virtual file system, actual I/O, worker, debugger or execution UI is implemented.
- No browser QA, merge, deployment, Supabase migration or production change.


## 2026-12-04 — Dashboard local-only fallback and backup validation

- Updated `cs/app.js` so the account view hides auth forms when `ASPSync.configured` is false or sync state is `off`, and explains the local-only state with a link to Progress & backup. Updated `cs/sync.js` with a defensive `requireCloud()` guard for auth/account methods; missing configuration and missing Supabase library now return distinct useful messages.
- Backup import now validates the known progress-key shapes before deleting or replacing any existing local data. The validation is intentionally compatibility-friendly for missing/null legacy keys while rejecting malformed object/array structures and overlong notes.
- Backup validation harness: **10/10** cases passed. Import-flow harness: **3/3** passed, including confirmation cancellation and proof that invalid data causes zero local deletions/writes. Updated app/sync scripts pass isolated JavaScript syntax compilation.
- The Vercel project has no environment-variable entries in the read-only project metadata, and the tracked branch does not contain the root `config.js` expected by the CS page. Cloud account sync is therefore not assumed available on the current preview; local progress remains available.
- No browser QA, merge, deployment, migration or production change.


## 2026-12-04 — Objective progress mapping regression fixed

A static comparison found the dashboard's learning-outcome code arrays and `sync.js` `LOC` map had drifted. Hardware's final logic-circuit objective `3.2.5` was missing from sync; CPU's `4.1.9` was missing and `4.2.6` was incorrectly present, shifting objective identity from that point onward. Regenerated LOC from the dashboard's code arrays, added an invariant comment, and copied the corrected `sync.js` to all three active CS branches. Validation now confirms exact arrays for all 62 learning outcomes and a simulated save/restore round trip passes 62/62. The migration remains unapplied; inspect any pre-existing cloud rows before enabling sync in case the old mapping was ever used.


## 2026-12-04 — Chapter progress registry cross-check

Compared dashboard lab registries with actual `markTool()` calls. Information Representation (generic `toolFor` map) 9/9, Communication 11/11, Hardware 8/8, Processor Fundamentals 10/11 before correction. Added the missing `bus-transfer` tool to the CPU dashboard list; all four registries now exactly match recorded tool IDs (9/9, 11/11, 8/8, 11/11). All section IDs and all 62 objective-to-section mappings resolve to HTML IDs. No browser QA.


## 2026-12-04 — Canonical Paper 2 content and live environment correction

- Synced Sections 9–12 Markdown notes and HTML from cs/paper2-notes, the branch carrying the latest audited content. All eight files now have identical blob SHAs across the Paper 2 notes and pseudocode workshop branches. The workshop implementation, grammar, tests and traceability documents were preserved.
- Fresh isolated test run: lexer 81/81, parser 123/123, semantic analyser 167/167. Fresh parse sweep: 214 current text fences; 170 complete programs, 13 expressions and 3 expression lists parse, with 28 intentional non-program/data/diagram/template fragments excluded.
- Corrected stale environment statements from earlier checkpoints. Root config.js is present on main and all three CS branches. Read-only Supabase checks show project ACTIVE_HEALTHY, migration 20261202150726 cs_tables applied, eight cs_* tables with RLS and four owner-scoped policies per table, plus the shared profiles table and auth sign-up trigger. Direct SQL metadata confirms the cs_paper_records fields marks_obtained and marks_total match the migration and sync payload. No migration or database writes were performed.
- No browser QA, merge, deployment or production setting change. Browser testing remains scheduled after the eventual merge.
- This entry supersedes earlier statements in this branch's history claiming the root config was absent or the CS migration unapplied.


## 2026-12-04 — Dashboard and shared-sync regression pass

- Synced the latest shared CS source from cs/notes-quality-upgrade. The Hardware fallback now includes objective 3.2.5; all 62 objective codes match sync LOC exactly across the four chapters.
- Fixed pre-auth edit capture and same-millisecond dirty timestamp collisions in sync.js. The restored same-user session path detects local edits before cloud pull; per-key dirty timestamps are monotonic. Isolated regression harness passed.
- Fixed cumulative MCQ accuracy in Communication, Hardware and Processor Fundamentals so each answer increments the saved chapter totals. Chapter 1 already behaved this way. Isolated accumulation checks passed.
- Pinned the Supabase browser SDK at 2.120.0 across all five CS pages; config → SDK → sync order verified. Browser acceptance remains deferred until after merge.
- Six shared JS files compile and are identical across all three CS branches. MCQ structures pass for all four chapters (80 questions total). Shift and mask spot checks pass.
- No merge, deployment or database write.


## 2026-12-04 — Paper 1 content precision and accessibility checks

- Corrected the Communication learning-outcome wording so CSMA/CD is described as collision detection, jam signalling and random back-off, not collision avoidance (which could be confused with CSMA/CA).
- Clarified the Processor Fundamentals software-interrupt example: a software interrupt is raised by a program/system instruction, while ordinary errors are not automatically software interrupts and many faults are exceptions.
- Executed the actual subnet and stream calculator functions in isolated harnesses; representative subnet outputs and invalid-input rejection pass, and 5 Mbit/s × 30 min gives 9000 Mbit / 1125 MB with 7.50 min ideal download at 20 Mbit/s. All six logic-gate truth tables and shift/mask spot checks pass.
- Static accessibility inspection found all 94 controls across the five CS pages associated with labels, all 51 buttons have accessible text, and no icon-only unlabeled buttons. Viewport metadata, shared responsive CSS, breakpoints, reduced-motion handling and horizontal scrolling for the wide F-E diagram are present. Browser/screen-reader QA remains deferred.
- All six shared JS files compile and remain byte-identical across the three product branches.


## 2026-12-04 — Correction: include tilde-fenced pseudocode blocks

The earlier 214-block parser sweep counted triple-backtick fences but missed tilde-fenced text examples. Re-running both fence styles against the current Markdown and HTML gives 222/222 text code blocks in exact order, plus 14/14 Mermaid diagrams. The parser classifies 175 complete programs, 13 standalone expressions and 3 expression lists as parseable (191 total); 31 remaining blocks are intentionally non-source templates, data, diagrams, incomplete fragments or deliberately invalid teaching examples. All 191 included cases parse successfully. This supersedes the earlier 214 / 170-program / 28-excluded checkpoint counts.


## 2026-12-04 — Grammar/semantic coverage closure and first automated 385-case run

### Regression additions
- Added PR04 negative INTEGER constant parser test.
- Added PR16 ASCII digit boundary tests: `0` and `9` are INTEGER token starts; Arabic-Indic `٣` and full-width `３` are rejected. The private digit helper remains unexported.
- Added four PR19 parser tests for assignment continuation after the assignment operator, multiline ARRAY bounds, multiline procedure parameters and multiline built-in arguments.
- Added SEM12/SEM13 tests for FOR control-variable, start/end-bound and STEP types, plus negative INTEGER STEP acceptance.
- Added SEM01/SEM03 tests proving INTEGER / INTEGER yields REAL, DIV/MOD with INTEGER operands yield INTEGER, and MOD rejects REAL operands.
- Corrected the assignment-continuation parser test to inspect the second AST statement after the declaration; the initial version accidentally inspected the declaration node.

### Exact traceability and semantic matrix
- PR01–PR68 exact-name appendix: 68/68 production rows, 205 test-name references, 163 unique referenced names, zero unmatched references. Repeated references are intentional. All 385 named tests are unique; the appendix is an evidence map rather than a list of every test.
- Corrected SEM09's stale TODO: parser suite already has `array slice assignment is rejected`.
- Added explicit SEM12 evidence and strengthened SEM01/SEM03 result-type evidence.
- Corrected SEM25/SEM26/SEM28 wording to describe existing routine/interprocedural static file-state propagation. Actual file reads/writes, truncation, append persistence, cursor movement and EOF runtime behaviour remain unimplemented.

### Automated execution
- Added branch-scoped `.github/workflows/pseudocode-workshop-tests.yml`, using `actions/checkout@v7.0.1` and `actions/setup-node@v7.2.0`, Node.js 20.20.2 and no third-party test dependencies.
- First run failed because the parser test inspected the wrong AST statement and the runner assumed every suite exposed `failed` as an array. Both issues were fixed.
- Successful run: workflow run **47348907907**, job `regression`, source commit `c25e28c643cd180deab3e892fe9a1694a18ce433`, conclusion **success**. Lexer **83/83**, parser **128/128**, semantic analyser **174/174**; **385/385 passed, zero failures**.
- The latest source/test files remain unchanged after the tested commit; subsequent commits updated documentation only. The current 385/385 result therefore applies to the current source/test inventory.
- This is direct regression execution in GitHub Actions, not browser QA or runtime interpreter/file-I/O testing.

### Remaining boundaries
The workshop remains a lexer, recursive-descent parser, AST and static semantic analyser with traceability and regression tests. Actual pseudocode execution, virtual/physical file I/O, input/output runtime, stepping/debugger, variable watch, editor/UI and browser acceptance remain future work. No merge, deployment, production promotion or database mutation was performed.


## 2026-12-04 — Core built-in and parameter-mode regression expansion

- Added seven SEM30 call-signature tests: RIGHT wrong arity; LENGTH extra argument; MID non-INTEGER position; LCASE/UCASE wrong arity; INT STRING argument; RAND wrong arity; EOF extra argument with a READ-open file.
- Added two SEM21/SEM38 mode-switching tests: BYVAL resets a prior BYREF group for subsequent parameters; BYREF continues after a BYVAL-to-BYREF transition and rejects a literal actual argument for the trailing BYREF parameter.
- Updated the semantic coverage matrix: SEM12 now reflects its tested static FOR checks; SEM24 notes existing nested IF/CASE, missing OTHERWISE, fall-through, REPEAT and WHILE return-path tests; SEM30 records positive/negative type and arity coverage across all eight core guide functions; SEM21/SEM38 record the explicit mode-switching evidence.
- Current named test inventory: lexer **83**, parser **128**, semantic analyser **183** (**394 total**). All 394 names are unique.
- Latest CI run **47349386421** on commit `03a373e58d019aabb3707608805e39f1826495e9`: lexer 83/83, parser 128/128, semantic 183/183; **394/394 passed, zero failures**.
- The PR01–PR68 appendix remains 68 production rows, 205 exact references, 163 unique referenced test names, zero unmatched references. The two new semantic tests do not change the grammar-production map.
- This pass still validates static signature/mode analysis only. Runtime BYVAL copying, BYREF aliasing, actual routine execution and core built-in result behaviour remain unimplemented.


## 2026-12-04 — Forward-call analysis coverage and 396-case regression pass

- Added SEM43 tests for a procedure calling a later-declared procedure and a function calling a later-declared function. These verify two-phase routine-signature collection and static resolution.
- Current test definitions: lexer **83**, parser **128**, semantic analyser **185** (**396 total**); all 396 test names are unique.
- Successful GitHub Actions run **47349632259**, tested source commit `03dd5e9f9ceec06fbeee9053723d5be804048fdc`: lexer 83/83, parser 128/128, semantic 185/185; **396/396 passed, zero failures**.
- Re-fetched the three implementation files and three test files at the tested commit and current branch head; all six blob SHAs are identical. Subsequent changes are documentation-only.
- PR01–PR68 exact-name appendix remains 68 rows, 205 references, 163 unique referenced names, zero unmatched references. SEM43 tests are semantic evidence and do not change the grammar-production map.
- Runtime recursion/call-stack behaviour, actual BYVAL/BYREF semantics, file I/O and browser UI remain unimplemented. The successful suite validates lexer/parser/static semantic regressions only.


## 2026-12-04 — Constant-bound semantics and 397-case regression pass

- Added SEM33 test proving INTEGER constants and arithmetic expressions can be used in ARRAY bounds, while constant declarations remain literal-only.
- Current named tests: lexer **83**, parser **128**, semantic analyser **186** (**397 total**); all 397 names are unique.
- Successful CI run **47349925175**, tested source commit `2879150d12feaee659ea3afbd317181e531b63f0`: lexer 83/83, parser 128/128, semantic 186/186; **397/397 passed, zero failures**.
- Re-fetched all six implementation/test source files at the tested commit and current branch head; all six blob SHAs match exactly. Later changes are documentation-only.
- PR01–PR68 appendix remains 68 production rows, 205 references, 163 unique referenced names, zero unmatched references.
- Static constant-bound analysis is covered; runtime evaluation and broader constant-expression contexts remain separate future work.


## 2026-12-04 — Official Cambridge source-version and scope clarification

A fresh check of the official Cambridge 2027–2029 documents confirms that the separate syllabus update notice identifies **Version 2, published December 2025**, as the latest update. It clarifies which papers are taken for each level and the use of calculators; it does not add or remove Paper 2 topics.
- The currently served syllabus PDF cover and its change-history page still display **Version 1, published September 2024**. The separate official update notice says Version 2 is current, so the two served documents contain a version-metadata discrepancy. Do not claim Version 3.
- The Version 2 update does not change the established Paper 2 Sections 9–12 content scope or the 2027–2029 pseudocode conventions.
- The official 2027–2029 Pseudocode Guide for Teachers remains **Version 1 (September 2024)**.
- The pseudocode guide says continuation lines should align and are not numbered; it does not prescribe every legal line-break position. Accordingly, the new parser tests for line breaks after an assignment operator and inside delimiters are recorded as implementation robustness/formatting support, not as claims that Cambridge explicitly requires those exact continuation positions.
- For SEM39, the guide says constants are normally declared at the start unless it is desirable to restrict their scope. It does not state a general same-name local/global variable shadowing or nested-block scope policy. Keep that convention unresolved; do not enforce a guessed shadowing rule.

Official sources: 2027–2029 syllabus PDF (change-history page 48); 2027–2029 Pseudocode Guide for Teachers (Version 1, cover and Section 1.4).


## 2026-12-04 — Routine-local constant scope and 400-case regression pass

- Added three SEM39 tests: routine-local CONSTANT is visible in its own ARRAY bounds; it does not leak into another routine; a global CONSTANT is visible inside a routine.
- Current named tests: lexer **83**, parser **128**, semantic analyser **189** (**400 total**); all 400 names are unique.
- Successful CI run **47350435770**, tested source commit `2410109edd9115906ed36b0a7e4dfb32abbf4121`: lexer 83/83, parser 128/128, semantic 189/189; **400/400 passed, zero failures**.
- Re-fetched all six lexer/parser/semantic implementation and test files at the tested commit and current branch head; all six blob SHAs match exactly. Later commits changed documentation only.
- SEM39 now documents routine-local/global variable and constant lookup. Same-name shadowing and nested-block scope remain unresolved because the official guide does not define those policies; no guessed rule is enforced.
- The PR01–PR68 appendix remains 68 production rows, 205 exact references, 163 unique referenced names, zero unmatched references.
- Cambridge source refresh: the official 2027–2029 syllabus update notice identifies Version 2 (December 2025) as latest, while the currently served syllabus PDF cover and change-history still display Version 1 (September 2024). This is a metadata discrepancy between the two official documents; no Version 3 claim is supported. The 2027–2029 Pseudocode Guide remains Version 1 (September 2024).
- PR19 line-wrap tests are implementation robustness tests; the guide only says continuation lines should align and are not numbered, not which exact break positions are allowed.
- The successful suite remains static lexer/parser/semantic regression testing, not actual runtime execution, file I/O, debugger, browser or accessibility acceptance.


## 2026-12-04 — Array/record compatibility matrix and 402-case pass

- Added SEM34 tests for 2D arrays with matching dimension sizes but different lower bounds, and whole-array assignment between arrays of the same declared record type.
- Together with existing 1D array equal-size/different-lower-bound acceptance, size mismatch rejection, element-type mismatch rejection, same/different record type assignment and arrays of different record types, the static compatibility matrix now directly reflects the guide's whole-array assignment rule (same size and data type).
- Current named test inventory: lexer **83**, parser **128**, semantic analyser **191** (**402 total**); all 402 names are unique.
- Successful CI run **47350799688**, tested source commit `3d984d110143eaeaffbbf4b780d2303deec6053e`: lexer 83/83, parser 128/128, semantic 191/191; **402/402 passed, zero failures**.
- Runtime copying of arrays/records remains unimplemented. The test suite validates static compatibility only.


## 2026-12-04 — Insert-supplied DATE signature coverage and 405-case pass

- Added three SEM50 tests around registered `MONTH(DATE) RETURNS INTEGER`: wrong argument type, wrong argument count and return-type assignment checking.
- Current test inventory: lexer **83**, parser **128**, semantic analyser **194** (**405 total**); all 405 names are unique.
- Successful CI run **47351363821**, tested source commit `611fe6c0f1b1a0c4273a64257b8cb5c29ea3342b`: lexer 83/83, parser 128/128, semantic 194/194; **405/405 passed, zero failures**.
- All six implementation/test blobs match between the tested commit and current workshop branch head; subsequent changes are documentation-only.
- The dynamic Insert function registry still receives metadata through analyser options; loading metadata from the active exam Insert and runtime date-function evaluation remain separate work.
- PR01–PR68 appendix remains 68 rows, 205 exact references, 163 unique referenced names, zero unmatched.


## 2026-12-04 — Active Insert registry evidence reconciliation

A source-to-test review found that the semantic matrix understated existing SEM49/SEM51/SEM52 evidence. The current suite already tests valid Insert function registration; malformed registry containers/names; missing required metadata; invalid return types; unsupported/empty parameter unions; protection against replacing core functions; custom LEFT registration; accepted/rejected union arguments; and active Insert return-type checking. The remaining gap is integration with actual paper data: automatically load the active exam Insert metadata and validate the complete per-paper signature catalogue.

The latest source/test inventory remains **405/405 passing** (83 lexer, 128 parser, 194 semantic; run `47351363821`). No source or test changes were made in this documentation reconciliation.


## 2026-12-04 — Function return-path edge audit and 409-case CI pass

- Expanded SEM48/SEM24 evidence with four tests: unconditional RETURN inside REPEAT satisfies completeness; a conditional REPEAT path that can fall through does not; RETURN inside WHILE does not prove completeness; and RETURN inside FOR does not prove completeness.
- The first run failed only because the new FOR fixture used `<-` instead of Cambridge's `←` assignment arrow. The fixture was corrected; no analyser implementation change was required.
- Successful CI run `47355445294` at commit `5709a07eb2a14e25d5e3c85a204751941359b634`: lexer 83/83, parser 128/128, semantic 198/198; **409/409 passed**.
- All 409 test names are unique. All six implementation/test blobs match the tested commit and current workshop branch head.
- Function return completeness remains a bounded static path analysis, not full control-flow analysis or runtime execution.


## 2026-12-05 — Section 12 checklist inventory reconciliation

The current `section-12-notes.md` contains **49** checklist entries, not 47. The latest four-chapter inventory and combined total above now use 49 for Section 12 and **155** checklist entries overall (21 + 51 + 34 + 49). The 47-item count in the earlier Section 33.4 audit is retained as a historical snapshot of that earlier file state, not the current count. The rendered Section 12 page status has also been synchronised: internal syllabus coverage and notes-only answerability review passed; external teacher, timed-student, live-browser and accessibility acceptance remain pending.


## 2026-12-05 — Subject experience and interactive-tool audit update

- Section 12 test-data explorer now treats empty numeric fields as invalid instead of coercing them to zero. It also writes the fixed result text through `textContent`, rejects reversed ranges, and records use without duplicate markers. Dedicated VM-based behaviour tests cover normal, boundary, abnormal, blank, non-numeric and reversed-range cases.
- Paper 2 progress totals now use the correct six available tools consistently. The pseudocode workshop records one `pseudocode-workshop` use rather than adding a separate phantom `pseudocode-runtime` tool. Section 10 first/last array navigation controls also record use.
- Paper 2 attempt logging now distinguishes Paper 1 records from Paper 2 records. The General Paper 2 option is explicitly tagged; section-linked attempts and legacy unassigned 9618/2x component entries are retained, while Paper 1 chapter-tagged entries and 9618/1x entries are excluded. Dynamic classifier tests cover these cases.
- Pseudocode execution trace rows now support keyboard focus and Enter/Space selection, with a visible focus indicator. This is a source-level accessibility improvement; full screen-reader and assistive-technology testing remains outstanding.
- Updated Paper 2 progress/research baseline to describe the implemented bounded runtime accurately. Historical entries below and above remain dated snapshots of earlier implementation states, not claims about the current branch.
- Successful GitHub Actions run **#234** at code head `f23e3442ca3b74131d4c0b39b3bb9056e0df3124`: all workflow steps passed, including the dedicated Section 12 behaviour suite and dashboard regression tests. Lexer/parser/semantic suites remain **414/414** passing assertions.
- PR #23 remains draft and unpublished. At this checkpoint the branch is 132 commits ahead of `main`, 0 behind, with 29 changed files; root `index.html` remains outside the PR diff. Live browser/mobile/accessibility acceptance, external teacher review, timed student trial, active Insert catalogue integration and true live debugger controls remain release gates.


## 2026-12-05 — Trace-control accessibility refinement

- Refined the execution trace selector from a clickable table row with a simulated button role to a native `button type="button"` inside the statement cell. This preserves table row semantics and gives keyboard users the browser's native Enter/Space activation behaviour.
- Added a visible `:focus-visible` outline to trace-selection buttons and source-level regression assertions for the native control and focus style.
- Successful GitHub Actions run **#239** at code head `0b14f13e7a566931c32d02de597b39120cdba7c2`: all workflow steps passed, including the Section 12 behaviour suite, Paper 2 dashboard regression suite, pseudocode checker/runtime and the 414/414 lexer/parser/semantic assertions.
- PR #23 remains draft and unpublished. At this checkpoint it is 136 commits ahead of `main`, 0 behind, with 29 changed files. No root `index.html`, production database, hosting or deployment changes were made.
- Keyboard-operable controls are now present in source, but screen-reader testing, mobile browser acceptance, external teacher review and timed student trial remain outstanding.


## 2026-12-05 — Paper 2 attempt-log and trace-focus regression pass

- Consolidated Paper 2 past-paper classification across the log, revision queue and progress totals. All three now use the same classifier: section-tagged Paper 2 records and unassigned 9618/2x records are included; Paper 1 chapter-tagged and 9618/1x records are excluded. Null and non-object records are ignored safely. The General Paper 2 form option stores an explicit `p2` tag.
- The workshop trace selector now uses a native button within each statement cell rather than assigning button semantics to a table row. Selection restores focus to the corresponding newly rendered button, preserving keyboard position; the focus indicator remains visible.
- The workshop records one available tool marker (`pseudocode-workshop`), while the embedded Section 11 checker records its own marker. No separate phantom runtime tool is counted. The six-tool denominator is consistent across dashboard and progress summary.
- Successful GitHub Actions run **#249** at code head `50b886a3121a382bb2d1fed25a43c413cfa231bc`: all workflow steps passed, including dashboard classifier assertions, Section 12 behaviour, pseudocode checker/runtime and 414/414 lexer/parser/semantic assertions.
- PR #23 remains a draft and is not published. Current branch comparison: 143 commits ahead of `main`, 0 behind, 29 changed files. Root `index.html`, production database, hosting and deployment configuration remain untouched.
- Source-level keyboard controls are implemented, but live mobile/browser acceptance, screen-reader testing, teacher review and timed student trial remain outstanding.


## 2026-12-05 — DATE runtime comparison correction

- Source review found that the semantic analyser permits relational comparisons between same-typed DATE expressions, while the runtime had been comparing their `dd/mm/yyyy` strings lexicographically. That produced incorrect ordering across month/year boundaries.
- Added calendar-date normalization to a sortable `YYYYMMDD` value for DATE-to-DATE relational operators. The runtime validates DATE input and assignment with the same calendar-date rule; variable, array-element, record-field and user-defined DATE-returning function operands can expose their DATE type to the comparison path.
- Added regression cases for comparisons across year boundaries in both directions, a user-defined function returning DATE, and rejection of an invalid DATE assignment. Existing leap-day, invalid-date, year-0001 and year-0000 cases remain.
- The official guide defines DATE as a valid calendar date and separately defines relational operators. Chronological ordering is the runtime's interpretation for comparing two DATE values, not a separately quoted worked example from the guide.
- Successful GitHub Actions run **#258** at code head `7f9dd0b2b490122eb7e8dc0cff1f44ada435423a`: all workflow steps passed, including runtime acceptance, dashboard and Section 12 tests, and 414/414 lexer/parser/semantic assertions.


## 2026-12-05 — DATE comparison coverage across composite values

- Extended chronological DATE comparison regression coverage beyond scalar variables and user-defined DATE-returning functions to DATE array elements and DATE fields inside records. All four expression forms now pass cross-year ordering tests.
- Successful GitHub Actions run **#261** at code head `9dce9cd2c90bbc265231a775953129518211ca60`: all workflow steps passed, including the runtime suite with the new array/record cases, Section 12 behaviour, dashboard regression and 414/414 lexer/parser/semantic assertions.


## 2026-12-05 — Paper 1 metrics and Paper 2 cloud-sync compatibility audit

- Source audit found that the Paper 1 dashboard computed both available-tool and used-tool counts, but displayed only the available count. The dashboard now shows both separately; the Paper 1 audit suite includes assertions for the display and count source.
- Read-only inspection of the connected Supabase project found that `cs_objective_progress.objective_code` accepts numeric three-part codes, while the Paper 2 local progress IDs use readable `P2-09-01`-style identifiers. Sending those local identifiers directly would violate the live table constraint and leave Paper 2 objective progress queued rather than saved.
- Updated `cs/sync.js` to translate the four Paper 2 sections into unique schema-compatible cloud codes (`9.1.x` through `9.4.x`) and reverse-map them on pull. Added a 41-objective round-trip regression test. Direct read-only SQL confirmed the four generated code families satisfy the current constraint and the old local format does not.
- Read-only Supabase checks confirm the `cs_*` tables have RLS enabled and authenticated-user SELECT/INSERT/UPDATE/DELETE policies scoped to `auth.uid()`. No database migration, schema mutation, user-data mutation or account-setting change was made. The security advisor still reports that leaked-password protection is disabled; this is a separate project setting and was not changed.
- Successful GitHub Actions run **#273** at code head `aff2ff2f14fd797f93affe0eb5ac911e93c69bb7`: all 14 workflow steps passed; lexer/parser/semantic suites **414/414**, Paper 1 source audit **343 checks**, and the new Paper 2 41-objective cloud-code round-trip test passed.
- PR #23 remains draft and unpublished. The branch is ahead of `main` with no divergence; root `index.html` remains outside the PR diff. No merge, GitHub Pages publication, intentional Vercel deployment or Supabase mutation occurred.
- Remaining release gates: live browser acceptance of the unpublished branch, mobile and assistive-technology acceptance, external teacher review, timed student trial, and disconnecting the still-linked Vercel Git project before merge. Section 12 remains a teaching draft; trace review is not live pause/resume debugging.
