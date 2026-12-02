# Computer Science (9618) build notes

## Scope
The current implementation covers AS Level Paper 1, Section 1: Information representation (syllabus sections 1.1–1.3), Section 2: Communication (syllabus section 2.1), Section 3: Hardware (syllabus sections 3.1–3.2), and Section 4: Processor Fundamentals (syllabus sections 4.1–4.3).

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
- Chapter 2 uses the `com` progress key and 15 objective-code slots; Chapter 3 uses the `hw` progress key and 12 objective-code slots; Chapter 4 uses the `cpu` progress key and 17 objective-code slots already defined in `sync.js`. Do not renumber these without updating the sync mapping.
- The official Cambridge syllabus is the authority for examinable content.

## Chapter 4 research and content boundaries
- `cs/processor-fundamentals.html` and `cs/processor-fundamentals.js` cover Cambridge 9618 2027–2029 Section 4: CPU architecture, assembly language and bit manipulation.
- The official Cambridge syllabus is the authority for examinable content. The page cross-checks teacher notes, endorsed-resource information, topical-question indexes and public past-paper/mark-scheme examples; external material is supplementary and may be older or broader than the current syllabus.
- Practice questions are original StudyHub questions. Do not copy Cambridge question wording, mark schemes or diagrams into the site.
- Chapter 4 reuses the existing `cpu` objective slots in `sync.js`; no Supabase schema or shared-auth changes are required.
