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

## 8. Current progress checkpoint

- Paper 1 remains frozen at final release-readiness checkpoint Section 52; no deployment or merge has occurred.
- New Paper 2 branch created: `cs/paper2-notes`, based on `cs/notes-quality-upgrade`.
- Official 2027–2029 Paper 2 section map established.
- Initial review of three recent Paper 2 variant-21 papers and the June 2025 Paper 2 examiner report completed.
- Pseudocode Pro public features and stated execution architecture reviewed; source reuse not authorised.
- No Paper 2 source code or chapter notes have been implemented yet.
- Next task: continue the research matrix and compare syllabus/pseudocode guide requirements with recent papers and endorsed/teacher resources. Do not start drafting chapter notes until the research coverage is sufficiently broad and the chapter boundaries are signed off.
