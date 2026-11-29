# SETUP.md: turning on accounts and cloud saving

The website works with no setup at all (progress is saved in each student's browser).
Follow this guide to add **accounts, login, password reset and progress that syncs across devices**.
It uses **Supabase** (database + authentication) and keeps the site a plain static website, hosted on GitHub Pages.

> **Status of this feature.** The code, database schema and security rules are written.
> The security rules were tested on a local PostgreSQL. The browser sync logic was tested against a
> simulated Supabase. **It has not been tested against a real Supabase project yet.**
> Section 12 shows you how to verify it with your own project. Do not tell students that cross-device
> sync works until you have done that check.

## Why this architecture (and not React + Vercel)

You asked for React, Supabase and Vercel if compatible. I kept **Supabase** exactly as asked, but kept the
front end as plain HTML/JavaScript and the hosting on GitHub Pages. Reasons:

* The finished site is about 160 KB of tested HTML with five chapter pages. Rewriting it in React would risk breaking
  working content, and there is no build tooling in the environment I work in.
* The Supabase part (database, login, row-level security) is **identical** whichever front end is used.
  The security does not depend on React.
* No build step means it is easier for a beginner to maintain: edit, upload, done.
* If you want React later, the database and `supabase/migrations` stay unchanged.

You can host the same `dist` folder on Vercel or Netlify instead of GitHub Pages. They accept a plain folder of files.

## 0. What you need

* A free GitHub account (you already have one) and the repository with the site.
* A free Supabase account: https://supabase.com
* Python 3 on your computer (only to run `make_config.py` and `build.py`; optional, see step 8).

## 1. Create the backend account
1. Go to https://supabase.com and click **Start your project**.
2. Sign up (GitHub login is the quickest).
3. Create an **organization** when asked (any name, Free plan).

## 2. Create the database project
1. Click **New project**.
2. Name: `as-physics`. Choose a **region near your students** (for Pakistan, a South Asia or Singapore region is closest if offered).
3. Set a **database password**, save it in a password manager. You will rarely need it. **Never put it in the website.**
4. Click **Create new project** and wait about 2 minutes.

## 3. Get the public configuration values
1. In the project, click **Project Settings** (gear icon), then **API Keys** (or open **Connect** at the top).
2. Copy the **Project URL**, like `https://abcdxyz.supabase.co`.
3. Copy the **publishable key** (starts `sb_publishable_`). If your project only shows the older **anon** key (a long text starting `eyJ`), that works too.

| Value | Safe in the website? |
|---|---|
| Project URL | Yes (public) |
| Publishable key / `anon` key | Yes. It is designed to be public. Your data is protected by the row-level security rules in step 5, not by hiding this key. |
| **Secret key** (`sb_secret_...`) / **`service_role`** key | **NO. Never.** It bypasses all security. Never put it in the website, GitHub, a chat or an email. |
| Database password | **NO.** |

`make_config.py` refuses to write a secret key into the site, as a safety net.

## 4. Environment variables (`.env.local`)
The site is static, so there is no server to read environment variables. A tiny script turns your file into the site's config:

1. Copy the example: `cp .env.example .env.local`
2. Edit `.env.local`:
   ```
   SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
   SUPABASE_ANON_KEY=sb_publishable_xxxxxxxx      # or the anon key
   ```
3. Run `python3 make_config.py`. It writes `config.js`.
4. `.env.local` is listed in `.gitignore` so it is not uploaded. (`config.js` contains only the two public values and **is** meant to be uploaded.)

`.env.example` holds placeholders only. There are no real credentials in this repository.

## 5. Apply the database migration
1. In Supabase, open **SQL Editor**, then **New query**.
2. Open `supabase/migrations/20260101000000_init.sql` from this project, copy **all** of it, paste, press **Run**.
3. It should say *Success. No rows returned.*
4. Check **Table Editor**: you should see `profiles`, `objective_progress`, `section_progress`, `quiz_results`, `quiz_attempts`, `bookmarks`, `notes`, `paper_records`, `preferences`. Each should show **RLS enabled**.
   If any table shows "RLS disabled", do not go live; re-run the migration.

(With the Supabase CLI instead: `supabase link --project-ref YOUR-REF` then `supabase db push`.)

### What the schema does
* Every table has a `user_id` that points to the signed-in student (`auth.users`).
* **Row Level Security** is on and forced for every table. Policies allow a student to select, insert, update and delete **only rows whose `user_id` is their own**. Signed-out visitors (`anon`) have no access.
* Passwords are **never** stored by us; Supabase Auth stores them securely.
* Deleting a user in Supabase automatically deletes all of that student's rows (cascade).
* Revision priorities are derived (objectives marked "revise", papers marked needs-revision, missed quiz ids), not stored twice.
* Checks (`check` constraints) limit lengths and allowed values, so a bad client cannot store junk.
* A student can edit their own scores. That is acceptable, because the data is private study progress, not an exam.

## 6. Configure authentication
1. **Authentication → Providers → Email**: make sure Email is **enabled**.
2. **Confirm email**: decide.
   * **ON (recommended)**: new students must click a link in their email before logging in.
   * OFF: students are logged in straight after sign-up. Simpler, but anyone can sign up with someone else's address.
3. **Authentication → Sign In / Providers → Password requirements** (wording varies): set the minimum length to **8**.
4. **Authentication → URL Configuration**:
   * **Site URL**: `https://jalal2431.github.io/Physics-As-notes/` (use your real GitHub Pages address)
   * **Redirect URLs**: add `https://jalal2431.github.io/Physics-As-notes/**` and, for local testing, `http://localhost:8000/**`.
   The site sends `.../index.html` as the return address. If it is not on this list, confirmation and reset links will not work.

## 7. Configure password recovery (and email!)
Password recovery works as soon as the redirect URLs above are set. The flow is: student presses **Forgot password**, gets an email, clicks the link, lands on the site's Account page, and chooses a new password.

> **Important: the built-in Supabase email is not enough for real students.**
> According to Supabase's current documentation, the default email service only sends to **your organisation's team members**, is limited to about **2 messages per hour**, and has no delivery guarantee. It is for testing only. For students you need **custom SMTP**.
> 1. Create a free account with an email-sending service (examples: Brevo, Resend, or any SMTP provider).
> 2. In Supabase: **Authentication → Emails → SMTP Settings**, enable custom SMTP and enter the host, port, username, password and sender address from that provider.
> 3. After this the default limit is 30 emails per hour; it can be raised on the Rate Limits page.
> Until you do this, only addresses of people on your Supabase team can sign up or reset passwords.
> If you turn **Confirm email** off you avoid sign-up emails, but password reset still needs SMTP.

## 8. Connect the front end to the database
You already did this in step 4. Run:
```
python3 make_config.py
python3 build.py
```
`build.py` writes the finished website into the `dist` folder (including `config.js` and `sync.js`).
(No Python? Open `config.js` in the project folder and type the two values between the quotes yourself, then copy that file into the `dist` folder.)

## 9. Run the website locally
```
cd dist
python3 -m http.server 8000
```
Open http://localhost:8000/index.html. Accounts need a real web address (http://localhost works); opening the file by double-click (`file://`) will not allow login.

## 10. Test account creation and login
1. Click **Sign in** (top of the page), then **Create account**.
2. Enter a name, email and password (8+ characters). If confirmation is on, open the email and click the link.
3. Log in. The small badge at the bottom left should change to **Saved to your account**.
4. Check the badge honesty: it must say **Saved to your account** only after the database accepted the save.
5. Log out. Log in again. Your progress should still be there.
6. Test **Forgot password**: request a link, open it, set a new password, log in with it.

## 11. Deploy
1. Upload the **contents of the `dist` folder** (all `.html` files, `sync.js`, `config.js`) to the root of your GitHub repository. Overwrite the old files.
2. GitHub Pages rebuilds in 1 to 2 minutes.
3. Make sure the Site URL and Redirect URLs from step 6 use your real GitHub Pages address.
4. Vercel/Netlify also work: upload the same `dist` folder, then add that address to the Redirect URLs.

## 12. Verify that synchronisation really works
Do this once with two devices (for example your phone and laptop):
1. On device A, create an account and tick two objectives, bookmark a formula, add a note in the chapter page.
2. In Supabase **Table Editor**, open `objective_progress`, `bookmarks`, `notes`. You should see rows with your user id.
3. On device B, open the site and log in with the same account. The two objectives, bookmark and note should appear.
4. On device B tick another objective. On device A press **Account → Sync now**. It should appear.
5. Turn on airplane mode on device A and tick an objective. The badge should say **Offline**. Turn it off. Within a few seconds it should say **Saved**.
6. Create a second account and confirm it sees none of the first account's data.
Only after all six work should you tell students that cross-device saving works.

### Automated tests included
```
bash supabase/tests/run_rls_tests.sh        # needs PostgreSQL installed; proves user A cannot read/change user B's data
node tests/cloud_test.js                     # browser sync logic against a simulated backend (needs Playwright; serve dist on port 8771)
```
These do not replace step 12 because they do not use real Supabase.

## 13. Keeping the database secure
* Keep **RLS enabled** on every table. Never click "Disable RLS".
* Never share or commit the **secret / service_role** key or the database password. If one leaks, rotate it in Supabase immediately.
* Keep **Confirm email** on if students use real email addresses.
* Add new tables only with RLS and the same four policies. Copy the pattern in the migration.
* Review **Authentication → Users** occasionally and delete spam accounts.
* Supabase's built-in security advisor (Dashboard → Advisors) will flag tables without RLS. Check it after any change.

## 14. Back up important data
* **Students:** **Progress and backup → Export** copies all their progress as text. Tell students to paste it into a note now and then.
* **You:** your own copy of the database can be taken with the Supabase CLI, e.g. `supabase db dump --linked -f backup.sql` (add `--data-only` for data), or `pg_dump` with the connection string from **Project Settings → Database**. Keep that file private: it contains student data.
* Check the current Supabase documentation for which automatic backups your plan includes. Do not assume a free project has restorable backups.
* The database schema is in `supabase/migrations`, so the structure can always be recreated.

## Cost, limits and things that could eventually cost money
Checked against Supabase's pricing page on 29 November 2026 (limits change, so check https://supabase.com/pricing before relying on them):
* **Free plan:** 50,000 monthly active users, 500 MB database, 1 GB file storage, 5 GB egress, 2 active projects.
* **Free projects pause after 1 week of inactivity.** A paused project stops working until you click **Restore** in the dashboard. Visit it weekly, or pay for the Pro plan, if students rely on it.
* This site stores small text rows, so 500 MB is a lot of students.
* **Custom SMTP** is needed for real students (see step 7). Many providers have a free tier, but check their limits.
* GitHub Pages hosting is free for public repositories.

## What is deliberately not included
* **Deleting the login itself from the website.** The "Delete all my saved progress" button erases the student's data from the cloud and the device. Removing the login needs a server-side admin key, which must never be in a website. To delete a login, open **Authentication → Users** in Supabase and delete it (this also deletes all their rows).
* **Real-time live updates.** Other devices fetch changes at sign-in, when the tab becomes visible again after 2 minutes, and when pressing **Sync now**.
* Social logins (Google etc.). They can be added in Supabase later.

## How sync works (for the curious)
* The site always keeps a working copy in the browser. Signed in or not, it never blocks learning.
* Each change is recorded as "unsynced" and sent to the database after about 2 seconds. It is removed from the unsynced list only when the database confirms success. A failure shows **Can't sync** and is retried (5 s, 10 s, 20 s, up to 2 minutes, and when the network returns).
* At login the site loads the cloud data. A row changed on this device and not yet saved is kept unless the cloud row is newer. Rows deleted on another device are removed here.
* **Guest to account:** if progress exists on the device when someone signs in for the first time, they are asked: *Import* (adds only what the account does not already have; the account's existing data is never overwritten) or *Don't import* (guest data is discarded).
* **Shared computers:** signing out clears the saved progress from that device. If a different account signs in on the same browser, the previous account's data is cleared first and is never merged.
* Conflicts use "newest change wins" per item, using each device's clock. A device with a very wrong clock could lose an edit race.
