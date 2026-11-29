# AS Physics Hub: project progress file (read this first when resuming)

Objective: a complete interactive Cambridge AS Physics (9702) learning site from the five chapter lab pages.
Syllabus: Cambridge 9702 2025-2027, Topics 1-5 (official PDF 664565). Objectives in the tracker are editorial summaries, not official wording.
Chapters: 1 Physical quantities and units (units, code u) | 2 Kinematics (kin) | 3 Dynamics (dyn) | 4 Forces, density and pressure (statics, stat) | 5 Work, energy and power (work_energy, wep)

## Architecture
- Static site, no backend. src/ (hub.css, data.js, app.js, index.tpl.html) -> build.py -> dist/index.html (single inlined file).
- chapters/*.html are the five standalone chapter pages (dark, data-theme=dark), copied into dist/ for publishing.
- chapters_meta.json = chapter titles, objectives, section ids (used by hub search). Regenerate if chapter sections change.
- Published as ONE Artifact: page = dist/index.html, files = the five chapter pages (flat paths).
- localStorage keys: asp-lo {code:[status...]}, asp-quiz {code:{answered,correct,total}}, asp-papers, asp-notes, asp-open, asp-last, plus pp-units/pp-kinematics/pp-dynamics/pp-statics/wep-pp (chapter quiz answers).
- Status values: none, learning, practised, done, revise. Progress % counts only "done".

## Done
Stage 1 audit: 54 objectives (11/9/10/13/11) mapped; coverage map and must-know statements on every chapter page.
Stage 2 foundation: hub dashboard, search, syllabus tracker (5 statuses, synced with each chapter checklist), formula sheet (31), definition sheet (38), past-paper log, progress/export/import/reset.
Chapters 1-5: lab notes, checklists, cheat sheets, practice, past-paper MCQs (ch1-4 reworded, "my working"; ch5 32 incl. 8 official keys), Paper 2 structured questions with official mark scheme (2/2/3/3/2 incl. train).
Tested: 400px width, no JS errors, tracker<->chapter sync, search, log, export.

## Remaining (honest gaps vs the big brief)
1. Worked examples: DONE (5 per chapter, numbers verified in we.py). Could add more graph-interpretation examples.
2. Quiz mode: DONE in hub Practice tab (one at a time, submit then feedback, retry, review wrong, missed-question set). Bank = 119 MCQs (22/20/22/23/32). 40 new original ones (qnew.py), rest reworded topical or official-key.
3. Real-world questions: DONE (15, three per chapter, rw.json, verified).
4. Per-chapter "section completed" and "simulation explored" tracking. NOT done (only opened, objectives, quiz).
5. Intro/prerequisite blocks per chapter; per-chapter Related links notes<->formulas. Partial (search only).
6. Verify exact official wording of objectives and add syllabus codes. NOT done.
7. Chapter pages use the older sticky chapter nav; hub link is a floating back button.

## Next task
Track sections read and simulations explored; verify exact official objective wording and add codes; more graph-interpretation questions; chapter intro/prerequisite blocks; consider linking notes to related formulas. Rebuild with python3 build.py, copy chapters to dist, test with test.js/sync.js, republish the same artifact.

## Update (syllabus alignment, done)
- Tracker now uses 58 objectives with official-style numbering (1.1.1 ... 5.2.4) from SYLLABUS_OUTLINE.md (condensed wording, not verbatim). Chapter pages and hub use the same list. Old saved statuses may be misaligned (indexes shifted), only matters for test data.
- Base quantities fixed to five at AS (mass, length, time, current, temperature).
- Verified by search of page text: derivations for SUVAT, dp=rho g dh, P=Fv, dEp, Ek exist; vector triangle, subtract vectors, estimates, drag, centre of gravity exist.
- Examable worksheets tab added (links + log + counter).
- Syllabus update PDF 766563 still unread.
- Syllabus update 766563 read: only a weblink on p63 changed; no change to AS Topics 1-5 or papers.
- Done: "Before you start" intro card on each chapter; per-section "Mark as read" buttons (asp-sec) and lab-used tracking on slider use (asp-sim); hub shows Read x/y and Labs used on chapter cards and in Progress tab. Tested.
- Remaining: more graph-interpretation questions; link notes sections to related formulas; verify the 24 "my working" chapter 5 answers against official keys if found; full accessibility pass.
- Done: 8 graph-interpretation MCQs with drawn SVG figures (fig field, figHTML in app.js); bank now 23/23/24/24/33 = 127.
- Done: "Open the notes" links from every formula and definition to the matching chapter section; accessibility pass on hub (skip link, focus to heading on view change, aria-live feedback, aria-pressed on quiz options, reduced motion).
- Tried again to fetch official MS for Oct/Nov 2024, Feb/Mar 2024, May/Jun 2024 Paper 12: URLs not on allowlist. The 24 "my working" ch5 answers remain unverified against official keys (they were calculated and checked).
- Done: chapter-page accessibility fixes (skip link, focus outline, reduced motion, duplicate id in units fixed: past-paper section is now #pastq, reset button no longer a fake flip card). Audit script aud.js: no unlabeled inputs/buttons, no duplicate ids, svgs labelled. Colour contrast not machine-checked.

## Final stage (done)
- Structured questions tab (15 original, marked), syllabus subtopic grouping + per-subtopic %, Notes links per objective,
  formula "Rearranged" field, past-paper objective field, Revise view, Help/deploy/backup view, chapter pages link to index.html.
- Fixed: syllabus accordion collapsing on status change.
- QA: 400px no overflow on all 10 hub views, no JS errors (only blocked Google Fonts offline), tracker<->chapter sync, a11y audit clean.
- Known limits: official MS for 3 Paper 12 sessions not fetched (24 ch5 answers are "my working"); relative links hub<->chapters not verified on live URL.

## Cloud accounts stage (done, 29 Nov 2026)
- Supabase schema + RLS: supabase/migrations/20260101000000_init.sql (profiles, objective_progress, section_progress, quiz_results, quiz_attempts, bookmarks, notes, paper_records, preferences). RLS forced; anon has no access.
- Sync engine src/sync.js (+ config.js public values), auth UI in hub (#account): sign up, log in/out, reset password, change details, export, delete my data, guest import, sync pill, offline/error states. Chapter pages load the same engine.
- Docs: SETUP.md (14 steps, cost/limits, security, backup), README.md, .env.example, make_config.py.
- Tests: supabase/tests/run_rls_tests.sh = ALL SECURITY TESTS PASSED (real local PostgreSQL, two users); tests/cloud_test.js = 52 passed, 0 failed (simulated Supabase); layout and regression checks re-run OK.
- NOT tested: a real Supabase project, real emails, real cross-device sync. Follow SETUP.md section 12 before telling students it works.
- Architecture note: kept plain HTML/JS + Supabase + GitHub Pages instead of React/Vercel (reasons in SETUP.md).
