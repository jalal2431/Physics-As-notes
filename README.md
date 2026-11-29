# AS Physics Hub (Cambridge 9702 AS Level)

An interactive study site: five chapters (units, kinematics, dynamics, forces/density/pressure, work/energy/power) with notes,
labs, worked examples, quizzes, Paper 2 questions, cheat sheets, formula and definition sheets, a syllabus tracker and a past-paper log.

* **Works with no setup.** Open `dist/index.html` (keep the `dist` files together). Progress is saved in the browser.
* **Accounts and cloud saving are optional.** See [SETUP.md](SETUP.md).

## Folders
| Path | What it is |
|---|---|
| `dist/` | **The finished website. Upload this to a host.** |
| `src/` | Source for the home hub (`app.js`, `sync.js`, `hub.css`, `data.js`, template) |
| `chapters/` | Source for the five chapter pages |
| `supabase/migrations/` | Database schema + security rules (run once in Supabase) |
| `supabase/tests/` | Security tests (`run_rls_tests.sh`) |
| `tests/` | Browser tests for sync (simulated backend) |
| `build.py` | Rebuilds `dist/` from the sources |
| `make_config.py`, `.env.example` | Turn your Supabase public values into `config.js` |
| `PROGRESS.md` | Work log, QA results and known limits |

## Publish on GitHub Pages
1. Create a **public** repository on github.com.
2. Upload the **contents** of `dist/` (not the folder itself) so `index.html` is at the top level.
3. **Settings, then Pages**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`, Save.
4. Open `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/` after a minute or two.

## Preserve your work
Keep the whole project folder (not just `dist`). The `src` and `chapters` folders and `build.py` are what let you change the site later.

## Back up student progress
Each student: **Progress and backup, then Export**. Site owner: see SETUP.md step 14.
