# A-Level Study Hub: platform notes

## Layout
- `index.html`, `platform/`: subject-selection portal, login/sign-up (shared Supabase session), subject switcher bar (`switcher.js`, added to every subject page).
- `physics/`: the existing Physics hub and five chapters.
- `maths/`: AS Maths P1 hub; Chapters 1–4 of 8 are now written, with chapter content built from `source/maths/`.
- `cs/`: active Computer Science environment in development. The current Paper 1 banks cover syllabus sections 1–4 (Information Representation, Communication, Hardware and Processor Fundamentals); sections 5–8 are not yet developed. Paper 2 notes and the pseudocode workshop are a separate workstream.
- `config.js`: public Supabase URL and publishable key, shared by all pages. Never put service-role or secret keys in browser files.

## One account, separate progress
All pages use the same Supabase project and session. Progress is separated by subject: existing unprefixed Physics tables, `maths_*` tables, and eight `cs_*` tables. Row-level security scopes account data to its owner. The shared `public.profiles` table and Auth sign-up trigger already exist; do not create duplicates.

## Hosting and release controls
The canonical website is GitHub Pages: https://jalal2431.github.io/StudyHub/ . The public repository is `jalal2431/StudyHub`, and Pages publishes from `main`. The site is static HTML/CSS/JavaScript; Supabase remains the backend. Vercel at https://studyhub001.vercel.app is the retired host and must not be used for previews or deployments.

Any push or merge to `main` can publish publicly through GitHub Pages. Keep development on isolated branches and do not update `main` or trigger Pages publication without explicit owner approval.

## Supabase Auth URLs
The owner confirmed that the GitHub Pages URL has been added to Supabase Auth Redirect URLs and the old Vercel redirect has been retained. This confirms the redirect allow-list update only; the Supabase Site URL and full Auth configuration have not been independently read back. Do not change Supabase settings without explicit owner approval.
