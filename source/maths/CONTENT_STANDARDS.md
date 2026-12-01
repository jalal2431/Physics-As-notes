# Content standards for Maths chapters
- Objectives follow the Cambridge 9709 Paper 1 syllabus (our own numbering 1.n.m, shown as "our numbering").
- Each chapter page: before you start, notes in small steps, worked examples of rising difficulty, exam traps, interactive tool(s), practice (MCQ + structured with M/A/B labels), cheat sheet, objective checklist.
- Every number in an example is asserted in `scripts/chNN_content.py` before the page is built.
- Escape `<` as `&lt;` inside maths in HTML; use `\lt` with spaces in JS-built LaTeX.
- Scientific calculator only; 3 significant figures unless exact; label questions "original".
- No copying from Cambridge papers, mark schemes or textbooks.
- Add the chapter to `src/data/chapters.json` (built: true, secs, labs, lomap), a body file in `src/chapters/`, and extend tests.
