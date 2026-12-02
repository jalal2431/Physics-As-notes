# Computer Science (9618) build notes

## Scope
The current implementation covers AS Level Paper 1, Section 1: Information representation (syllabus sections 1.1–1.3) and Section 2: Communication (syllabus section 2.1). Sections 3–4 remain mapped on the dashboard and are still in progress.

## Supabase setup
The CS account-sync layer uses its own `cs_*` tables. It does not reuse or alter the Maths or Physics tables.

Before cloud sync can work, apply:
`source/cs/supabase/migrations/20261202000000_cs_tables.sql`

Run the SQL once in the Supabase SQL Editor for the StudyHub project. Do not run it more than once unless the migration is deliberately made idempotent. Guest/local progress works without this migration; account sign-in may still authenticate, but CS cloud reads/writes will fail until the tables and row-level security policies exist.

## Important boundaries
- Do not change the shared subject switcher or the Maths/Physics pages when editing CS.
- The public homepage currently has its own Computer Science "in development" copy; it was intentionally left unchanged to respect the request not to modify other pages.
- Chapter 1 and Chapter 2 practice questions are original StudyHub questions, not reproduced Cambridge examination questions.
- Interactive tools should be embedded immediately after the related explanation or worked example, rather than collected in a separate end-of-chapter lab section.
- Chapter 2 uses the `com` progress key and the 15 objective-code slots already defined for `com` in `sync.js`; do not renumber these without updating the sync mapping.
- The official Cambridge syllabus is the authority for examinable content.
