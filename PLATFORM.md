# A-Level Study Hub: platform notes

## Layout
- `index.html`, `platform/` : subject-selection portal, login/sign-up (shared Supabase session), subject switcher bar (`switcher.js`, added to every subject page).
- `physics/` : the existing Physics hub and five chapters (moved here unchanged except for script paths and the switcher bar).
- `maths/` : AS Maths P1 hub and Chapter 1 (built from `source/maths/`).
- `cs/` : placeholder until the Computer Science environment is built.
- `config.js` : public Supabase URL and publishable key, shared by all pages.

## One account, separate progress
All pages use the same Supabase project and session. Progress goes to separate tables (`maths_*`; Physics tables unchanged), each protected by row level security so a user sees only their own rows.

## Deploying
Hosted on GitHub Pages at https://jalal2431.github.io/StudyHub/ (public GitHub repo `jalal2431/StudyHub`, deployed from `main`; plain static files, no build step; the old Vercel host https://studyhub001.vercel.app hit a deployment limit). Supabase Auth, Redirect URLs must include `https://jalal2431.github.io/StudyHub/**` (the owner must add this in Supabase; not changed from here). Never commit secrets: the repo is public.
