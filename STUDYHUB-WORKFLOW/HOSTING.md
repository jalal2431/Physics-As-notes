# StudyHub Hosting — GitHub Pages

**Status date:** 4 December 2026  
**Canonical site URL:** https://jalal2431.github.io/StudyHub/  
**Repository:** `jalal2431/StudyHub` (public)  
**Publishing source selected by owner:** `main` in GitHub Pages settings  
**Publishing folder:** expected to be `/(root)`; the owner has confirmed the branch but the selected folder has not yet been independently checked.

## 1. Current hosting model

StudyHub's canonical website host is **GitHub Pages**. The supplied URL is a GitHub Pages **project site**, so the repository path `/StudyHub/` is part of the site's base path.

- Canonical URL: https://jalal2431.github.io/StudyHub/
- Repository: https://github.com/jalal2431/StudyHub
- Publishing branch: `main`
- Expected publishing folder: `/(root)`, because the application entry page is the repository-root `index.html`.
- Supabase remains the backend for authentication and cloud progress. GitHub Pages serves the static HTML, CSS, JavaScript and assets; it does not run server-side application code.

The owner reports that the repository is public and that Pages was configured to publish from `main`. The URL above is owner-supplied. It was not independently loaded by the available browser inspection, so live availability and the exact selected publishing folder remain unverified here.

## 2. Important publishing safety rule

Because Pages publishes from `main`, a change pushed or merged to the selected publishing source can update the public website automatically. Treat every change to `main` as a production release.

- Do not push, merge, cherry-pick or otherwise update `main` for a website change without the owner's explicit approval to publish that change.
- Work on isolated branches and run local checks / GitHub Actions CI there.
- Do not create Vercel preview deployments or GitHub Pages deployments during the audit phase.
- Do not change Pages settings, repository visibility, domains, or Supabase production configuration unless separately authorised.
- Do not disconnect or delete the Vercel project merely because GitHub Pages is now canonical. Vercel may remain connected as an unused fallback until the owner decides otherwise.

## 3. GitHub Pages project-site path

The public site is served below `/StudyHub/`, not from the domain root. Internal site links and asset references must preserve that path.

The root `index.html` currently uses relative paths for its local navigation and assets (for example, `maths/index.html`, `platform/platform.css`, and `config.js`). The Maths page uses parent-relative references such as `../config.js`. These patterns are compatible with the project-site path when the pages are served from their intended directories.

Avoid introducing root-absolute local references such as `/assets/app.js` or `/maths/`, because those resolve from `https://jalal2431.github.io/` and would omit the `/StudyHub/` prefix. Prefer page-relative paths or a carefully tested project base path.

The root account portal and the Computer Science account client both compute their Supabase email/reset return URLs from the current page directory using:
`location.origin + location.pathname.replace(/[^/]*$/, '') + 'index.html'`.
This produces two distinct required redirect destinations:
- Root portal: `https://jalal2431.github.io/StudyHub/index.html`
- Computer Science hub: `https://jalal2431.github.io/StudyHub/cs/index.html`
A CS chapter page such as `/StudyHub/cs/communication.html` also returns to the CS hub at `/StudyHub/cs/index.html`. Preserve this path-aware behaviour unless a replacement is tested against the project-site path.

## 4. Supabase Auth URL checklist

The owner confirms that the GitHub Pages redirect URL was added and the previous redirect was retained. No Supabase setting was changed by this work, and the exact Auth URL allowlist has not been read back or independently verified. In particular, confirm that both the root portal and CS hub return URLs below are allowed.

When reviewing the Supabase Auth URL Configuration, check:

1. **Site URL** is set to the canonical project URL:
   `https://jalal2431.github.io/StudyHub/`
2. **Additional Redirect URLs** allow both application return URLs:
   - Root portal: `https://jalal2431.github.io/StudyHub/index.html`
   - CS hub: `https://jalal2431.github.io/StudyHub/cs/index.html`
3. If a wildcard is used, confirm it follows Supabase's supported redirect-URL syntax and is scoped to the StudyHub project path; do not replace the explicit URLs without checking.
4. Keep any still-needed development URLs only if the owner uses them. Do not remove existing redirect entries blindly.
5. Test root and CS sign-up confirmation and password-reset flows after the owner has verified the settings.

The tracked `config.js` contains the public Supabase project URL and publishable client key. Never place a Supabase `service_role` key or other secret in a Pages-published file or repository.

## 5. Vercel status

Vercel is no longer the canonical StudyHub host. Historical Vercel deployment IDs, aliases, build-rate-limit observations and preview links in older audit notes are retained as historical records only; they are not evidence of the current GitHub Pages site.

No disconnection, deletion, project-setting change or deployment action in Vercel is required for GitHub Pages to operate. Keep the existing Vercel project as-is unless the owner later requests a separate cleanup or fallback decision.

## 6. Checks for future code changes

Before a proposed release:

- Check that local HTML/CSS/JS paths work under the `/StudyHub/` prefix.
- Search for newly introduced root-absolute local URLs and fix or explicitly justify them.
- Confirm the root publishing source contains `index.html` at its top level.
- Check that the GitHub Pages source remains `main` and the intended folder remains `/(root)`.
- Run available source tests and GitHub Actions CI on the isolated branch.
- Have the owner approve the exact change before it reaches `main`.
- After an approved publication, smoke-test the homepage, Maths, Physics, Computer Science, Resources, sign-up confirmation and password-reset return paths.

A successful source test is not browser acceptance, and a commit on an isolated branch is not a live release.

## 7. Official references

- [GitHub Pages: What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Troubleshooting GitHub Pages 404 errors](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)
- [Supabase Auth URL Configuration](https://supabase.com/docs/guides/auth/redirect-urls)
