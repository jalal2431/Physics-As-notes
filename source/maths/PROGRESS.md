# Maths environment: progress log
Platform decision (1 Dec 2026): one unified platform in one repo (this one), not three sites. Maths lives in `source/maths/` and builds to `maths/`.

## Done
- Phase 0 syllabus check (9709 v5, 34 objectives, our numbering). Live DB audit and backup. Migration `maths_tables` applied live (8 `maths_*` tables, RLS, tested locally incl. rollback). Physics unchanged.
- Portal homepage, shared login, subject switcher, Physics moved to `physics/`, CS placeholder.
- Maths hub (dashboard, 34-objective tracker, formulas, definitions, practice, worksheet log, past-paper log with marks, revise, progress, account, search) with dark violet theme.
- Chapter 1 Quadratics: notes, 13 verified examples, 3 tools, 12 MCQ, 3 structured questions, cheat sheet.
- Tests: ui_test (56), cloud_test (52, schema-strict mock), portal_test (11); Physics own suite still 52/52 at the new path.

## Next
- Chapters 2 to 8, one at a time (follow CONTENT_STANDARDS.md).
- Computer Science: separate approved migration (`cs_*`), then build.
- Owner steps: add redirect URL in Supabase; custom SMTP before inviting many students; enable leaked-password protection.
