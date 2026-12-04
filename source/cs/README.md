# Computer Science (9618) build notes

## Scope
The current implementation covers AS Level Paper 1, Section 1: Information representation (syllabus sections 1.1–1.3), Section 2: Communication (syllabus section 2.1), Section 3: Hardware (syllabus sections 3.1–3.2), and Section 4: Processor Fundamentals (syllabus sections 4.1–4.3).

## Supabase setup
The CS account-sync layer uses its own eight `cs_*` tables. It does not reuse or alter the Maths or Physics subject tables.

**Current StudyHub project status (read-only audit, 4 December 2026):**
- The `cs_tables` migration is already recorded in the live Supabase migration history as version `20261202150726`.
- All eight `cs_*` tables exist. Row-level security is enabled and forced on each table, with owner-scoped SELECT/INSERT/UPDATE/DELETE policies and grants for the authenticated role only.
- The shared `public.profiles` table, owner-scoped RLS policies and Auth sign-up trigger already exist. Do not create a duplicate profile table or trigger.
- The source SQL is retained at `source/cs/supabase/migrations/20261202150726_cs_tables.sql` so its version matches the applied migration history. It is a reference for a fresh environment; **do not run it again against the existing StudyHub project**.

The tracked root `config.js` contains the project's public Supabase URL and active publishable key. This key is intended for browser use and is not a service-role/secret key. The Vercel project currently has no environment-variable entries, but the tracked static config supplies the browser configuration. RLS remains essential: never place a Supabase service-role or secret key in frontend files.

Guest/local progress remains available if the config or Supabase client library is unavailable. Cloud account sync should be accepted only after the planned browser-level sign-in, save, reload and cross-device checks.

## Important boundaries
- Do not change the shared subject switcher or the Maths/Physics pages when editing CS.
- The public homepage currently has its own Computer Science "in development" copy; it was intentionally left unchanged to respect the request not to modify other pages.
- Chapter 1, Chapter 2 and Chapter 3 practice questions are original StudyHub questions, not reproduced Cambridge examination questions.
- Interactive tools should be embedded immediately after the related explanation or worked example, rather than collected in a separate end-of-chapter lab section.
- Chapter 2 uses the `com` progress key and 15 objective-code slots; Chapter 3 uses the `hw` progress key and 13 objective-code slots; Chapter 4 uses the `cpu` progress key and 17 objective-code slots already defined in `sync.js`. Do not renumber these without updating the sync mapping.
- The official Cambridge syllabus is the authority for examinable content.

## Chapter 4 research and content boundaries
- `cs/processor-fundamentals.html` and `cs/processor-fundamentals.js` cover Cambridge 9618 2027–2029 Section 4: CPU architecture, assembly language and bit manipulation.
- The official Cambridge syllabus is the authority for examinable content. The page cross-checks teacher notes, endorsed-resource information, topical-question indexes and public past-paper/mark-scheme examples; external material is supplementary and may be older or broader than the current syllabus.
- Practice questions are original StudyHub questions. Do not copy Cambridge question wording, mark schemes or diagrams into the site.
- Chapter 4 reuses the existing `cpu` objective slots in `sync.js`; no Supabase schema or shared-auth changes are required.
