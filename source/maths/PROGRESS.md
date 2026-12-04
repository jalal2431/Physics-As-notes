# Maths environment: progress log
Platform decision (1 Dec 2026): one unified platform in one repo (this one), not three sites. Maths lives in `source/maths/` and builds to `maths/`.

## Done
- Phase 0 syllabus check (9709 v5, 34 objectives, our numbering). Live DB audit and backup. Migration `maths_tables` applied live (8 `maths_*` tables, RLS, tested locally incl. rollback). Physics unchanged.
- Portal homepage, shared login, subject switcher, Physics moved to `physics/`, CS placeholder.
- Maths hub (dashboard, 34-objective tracker, formulas, definitions, practice, worksheet log, past-paper log with marks, revise, progress, account, search) with dark violet theme.
- Chapter 1 Quadratics: notes, 13 verified examples, 3 tools, 12 MCQ, 3 structured questions, cheat sheet.
- Chapter 2 Functions: 11 sections, 33 verified worked examples (3,840 transformation checks), 8 interactive tools (composite machine, inverse grapher, transformation explorer, plus games: mystery machine, range finder, undo the steps, match the curve, name that transformation), 16 MCQ, 5 structured questions, 8 formulas, 10 definitions, cheat sheet. Verified by `scripts/ch2_content.py`; browser-tested by `tests/fn_test.js` (78 checks).
- Chapter 3 Coordinate geometry (lines AND circles, as in syllabus 1.3): 11 sections, 24 verified worked examples, 8 interactive tools (two-point playground, line runner game, name that line quiz, perpendicular bisector builder, tangent slider for parabolas and a circle, circle builder, triangle area checker, mistake detective), 16 MCQ, 5 structured questions, 9 formulas, 10 definitions, cheat sheet. Verified by `scripts/ch3_content.py` (exact fractions); browser-tested by `tests/cg_test.js` (random-setting checks against independent arithmetic). Also fixed `\\sqrt` rendering inside tool panels (CSS).
- Chapter 4 Circular measure: 10 sections, 17 verified worked examples, 8 interactive tools (unwrap the radius, wrap-the-number-line game, convert-the-angle game, angle dashboard, how-much-of-the-circle game, segment builder, which-quantity sorter, mistake detective), 16 MCQ, 5 structured questions, 9 formulas, 8 definitions, cheat sheet. Verified by `scripts/ch4_content.py` (including numerical integration of segment and sector areas); browser-tested by `tests/cm_test.js`.
- Tests: ui_test (56), cloud_test (52, schema-strict mock), portal_test (11); Physics own suite still 52/52 at the new path.

## Next
- Chapters 5 to 8, one at a time (follow CONTENT_STANDARDS.md).
- Computer Science: separate approved migration (`cs_*`), then build.
- Owner steps: add redirect URL in Supabase; custom SMTP before inviting many students; enable leaked-password protection.
