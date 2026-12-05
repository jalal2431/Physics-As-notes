# Useful Tools — project progress and handover

Repository: jalal2431/StudyHub  
Live site: https://jalal2431.github.io/StudyHub/  
Useful Tools: https://jalal2431.github.io/StudyHub/useful-tools/  
Primary branch: main  
Last updated: 5 December 2026

This is the durable project ledger. Update it after every meaningful work session and every published milestone. Read it before resuming this work after a context change.

## Product direction

Create a top-level section named Useful Tools. Every tool has its own page and visual identity, while sharing StudyHub navigation and a common design foundation.

Build directly in the existing repository and publish incrementally to main. Do not develop all tools separately and merge everything at the end. Complete, test and publish each functional milestone before beginning the next.

## Agreed order

1. Grade & Component Calculator — first functional tool.
2. Workload Manager + integrated Mistake Bank — second functional tool.
3. Topical Past Paper Navigator — third functional tool.
4. Study Timer — final functional tool.

The proposed Practical Video Companion is dropped.

## Requirements

### Shared Useful Tools area
- Top-level navigation entry and a dedicated landing page.
- A separate route/page for every tool.
- Common design language, but each area has its own visual identity.
- Incomplete tools must be clearly marked as design previews, not working features.

### 1. Grade & Component Calculator
- Cambridge Mathematics 9709, Physics 9702 and Computer Science 9618.
- Valid component combinations for each syllabus route and exam series.
- Correct Cambridge component weighting factors.
- Published Cambridge thresholds for the selected exam series, with source and series shown.
- Distinguish raw marks, weighted totals, grade and PUM where applicable.
- AS and full A-level routes where official data exists.
- Target-grade mode to calculate required marks in remaining components.
- Future/unpublished thresholds clearly labelled estimates, never official results.
- Visual: colourful, cute/aesthetic calculator, fun but readable, subtle effects and grade feedback.

### 2. Workload Manager + Mistake Bank
- Select subject and paper, then expand full hierarchy: chapters → subtopics/individual syllabus objectives.
- Do not limit the list to broad chapter names. Expand all eight Maths P1 chapters into individual objectives and use similar depth for Physics and both CS papers.
- Follow the relevant Cambridge syllabus version; distinguish AS and A-level scope.
- Each topic has four independent checks:
  1. Syllabus coverage / learned.
  2. Revision.
  3. Topical questions — first attempt.
  4. Topical questions — second attempt.
- Show separate percentages and a transparent overall percentage.
- Aggregate topic → chapter → paper → subject with a documented method that reflects individual objectives, not only broad chapter counts.
- Colour-code states with text labels as well as colours.
- Integrated Mistake Bank linked to originating topic:
  - Silly/careless mistake.
  - Real/understanding mistake (question or concept not understood).
  - Record question reference, what went wrong, correct approach and retest status.
  - Workflow: New → Reviewed → Successfully retested.
  - Recurring understanding gaps highlight the topic for revision.
- Print/export the complete hierarchy. Do not truncate it to one page; allow two or more A4 pages with clean breaks, checkboxes, progress and optional notes.
- Plan safe account persistence/sync and local fallback; do not casually alter existing Supabase tables or RLS.

### 3. Topical Past Paper Navigator
- Navigate subject → paper → chapter → topic → question reference.
- Show year/session/component/question number and verified direct QP/MS PDFs.
- Build progressively by subject; verify each mapping against actual papers.
- Do not invent references/URLs or reproduce Cambridge question text.
- Link topical completion to Workload Manager and mistakes to Mistake Bank.

### 4. Study Timer
- Build last.
- Large centered timer.
- Custom practice duration, stopwatch and past-paper presets based on verified durations.
- Cozy and cool backgrounds.
- Start/pause/resume/reset, optional finish notification; session history only if core timer is stable.

## Boundaries
- Preserve current Maths, Physics and CS learning content and progress.
- No broad Supabase schema/RLS changes without separate design and review.
- Respect Cambridge syllabus versions and transitions.
- Do not reproduce copyrighted papers or mark schemes; use metadata and verified links.
- Validate desktop/mobile, accessibility, calculations, persistence, print layout, direct-route refresh.
- Never claim a live visual/PDF test unless it actually happened.

## Progress ledger

### Milestone 0 — research and specification
Status: Complete (5 Dec 2026).
- Feature order and requirements agreed.
- Practical Video Companion removed.
- Owner requested durable progress/handover notes to avoid context loss.

### Milestone 1 — Useful Tools interface and design foundation
Status: Initial implementation committed; static route checks passed; visual browser verification pending.
- Foundation commit: 8028811d305287da10cbdc95b0d66ade4ef81f48.
- Static checks: five HTML pages have balanced tag nesting; all internal links resolve to repository paths; shared CSS braces balance; root nav entries are present; subject switcher link is present and the switcher is loaded on Maths, Physics and CS entry pages.
- Live visual browser verification was not performed. Do not mark deployment/visual QA complete without a successful live check.
- Added /useful-tools/ landing page.
- Added individual design-area routes:
  - /useful-tools/grade-calculator/
  - /useful-tools/workload-manager/
  - /useful-tools/topical-navigator/
  - /useful-tools/study-timer/
- Added shared useful-tools/tools.css.
- Added Useful Tools navigation to root pages and the subject switcher.
- Added this ledger.
- All tool subpages are design previews only. No grade calculation, syllabus tracking, mistake persistence, topical index or timer interaction is active yet.

### Milestone 2 — Grade & Component Calculator
Status: Not started.
Next: research official component combinations, weightings and thresholds; define normalized sourced data; implement/test calculation engine; build selectors, mark entry, result and target-grade modes; verify representative results against Cambridge sources.

### Milestone 3 — Workload Manager + Mistake Bank
Status: Not started.
Next: gather/version official syllabus hierarchies for 9709, 9702 and 9618; create stable topic IDs; define percentage aggregation; design additive safe persistence; implement topic checks, mistake/retest workflow and complete print layout.

### Milestone 4 — Topical Past Paper Navigator
Status: Not started.
Next: define source/verification process; build auditable question/topic catalogue; add topic filters and verified QP/MS links; connect progress and mistakes.

### Milestone 5 — Study Timer
Status: Not started.
Next: implement/test a monotonic timer state machine; add custom countdown, stopwatch and verified paper presets; add themes and notifications; test background/resume behaviour.

## Session update protocol
1. Read this file before changes.
2. Update last-updated date, milestone status, completed work, test results, commit SHA and known limitations.
3. Publish completed milestones directly to main only after checks.
4. Check Actions/Pages deployment and distinguish commit, deployment and actual browser verification.
5. Never leave the next session dependent on chat memory alone.
