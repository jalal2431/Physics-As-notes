# Computer Science (9618) build notes

## Scope
The current implementation covers AS Level Paper 1, Section 1: Information representation (syllabus sections 1.1–1.3), Section 2: Communication (syllabus section 2.1), and Section 3: Hardware (syllabus sections 3.1–3.2). Section 4: Processor Fundamentals remains mapped on the dashboard and is in progress.

## Supabase setup
The CS account-sync layer uses its own `cs_*` tables. It does not reuse or alter the Maths or Physics tables.

Before cloud sync can work, apply:
`source/cs/supabase/migrations/20261202000000_cs_tables.sql`

Run the SQL once in the Supabase SQL Editor for the StudyHub project. Do not run it more than once unless the migration is deliberately made idempotent. Guest/local progress works without this migration; account sign-in may still authenticate, but CS cloud reads/writes will fail until the tables and row-level security policies exist.

## Important boundaries
- Do not change the shared subject switcher or the Maths/Physics pages when editing CS.
- The public homepage currently has its own Computer Science "in development" copy; it was intentionally left unchanged to respect the request not to modify other pages.
- Chapter 1, Chapter 2 and Chapter 3 practice questions are original StudyHub questions, not reproduced Cambridge examination questions.
- Interactive tools should be embedded immediately after the related explanation or worked example, rather than collected in a separate end-of-chapter lab section.
- Chapter 2 uses the `com` progress key and 15 objective-code slots; Chapter 3 uses the `hw` progress key and 12 objective-code slots already defined in `sync.js`. Do not renumber these without updating the sync mapping.
- The official Cambridge syllabus is the authority for examinable content.
