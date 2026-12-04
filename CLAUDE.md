# Project instructions (read first)

One static platform hosted on GitHub Pages at https://jalal2431.github.io/StudyHub/ (public repo `jalal2431/StudyHub`, publishes from `main`; Vercel is the retired host): `index.html` (subject portal), `physics/`, `maths/`, `cs/` (active Computer Science environment in development), shared `platform/` and `config.js`. One Supabase project, one login. Physics tables are existing unprefixed tables, Maths tables are `maths_*`, and the eight Computer Science tables are `cs_*`. Local storage prefixes: `asp-` (Physics), `maths-`, `cs-`.

## Rules for every change
1. Never rename, delete, reorganize or duplicate files without need. No `*_new` copies.
2. Keep modified files complete and keep all existing functionality.
3. Do not change database structure, auth, Supabase settings, policies or API config unless the owner explicitly approves. Never disable RLS. Never put secret or service-role keys in the repo (only the public URL and publishable key in `config.js`).
4. Physics is a live site: do not redesign or rewrite it. Only additive, minimal edits.
5. Maths source is in `source/maths/`; run `python3 source/maths/build.py` to regenerate `maths/`. Edit source, not output.
6. Do not reproduce Cambridge questions, mark schemes or textbook text. Practice questions are original and labelled "original".
7. Every worked answer or question answer must be verified by calculation (`source/maths/scripts/`) before it is published.
8. Test before reporting: `source/maths/tests/ui_test.js`, `cloud_test.js`, `portal_test.js` (serve the repo root on port 8765). Never claim something was tested if it was not.
9. GitHub Pages publishes from `main`. Never push to `main` or trigger Pages publication without explicit owner approval; any such change is a public release. Do not create Vercel previews or deployments.
10. The owner has added the GitHub Pages URL to Supabase Auth Redirect URLs and retained the old Vercel redirect. Do not assume the Supabase Site URL was changed; do not modify Supabase settings without explicit approval.
11. Finish each task with a short summary: files changed, tests run, what was not tested.

Content standards for new chapters: see `source/maths/CONTENT_STANDARDS.md`.
