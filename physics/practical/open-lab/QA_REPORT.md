# StudyHub Open Laboratory — Phase 4 QA Report

**Branch:** `physics/p4-open-laboratory`  
**QA pass:** 2026-12-03  
**Scope:** `physics/practical/open-lab/` plus the Open Laboratory mount in `physics/practical/index.html`  
**Release status:** Not release-ready. Automated and fake-DOM checks pass; real-browser acceptance remains outstanding.

## 1. Executive result

The seven current investigations pass the executed source-level, module self-check and isolated fake-DOM integration suite. The apparatus catalogue and all experiment-specific required apparatus/port definitions were audited. Several defects and confusing states were found and corrected during this pass.

This report distinguishes three levels of verification:

- **Source/module checks:** JavaScript parsed and each module's own deterministic checks executed in an isolated V8 context.
- **Fake-DOM integration:** the actual Open Laboratory UI script ran against a controlled DOM/storage/download harness. This tests application logic and generated markup, not a browser's rendering or native download stack.
- **Real-browser acceptance:** not yet performed. No claim is made that desktop, mobile, screen-reader or native file-download QA has passed.

## 2. Apparatus audit

- Catalogue entries: **29**.
- Unique apparatus IDs required across all seven experiments: **25**.
- Missing required catalogue IDs: **0**.
- Duplicate catalogue IDs: **0**.
- Planned/reference-only entries: Newton meter, digital balance, thermometer (**3**).
- Integrated rather than separately placed: connecting leads (**1**). Typed workbench links represent leads, so old electrical sessions are migrated without requiring a redundant leads card.
- Every investigation's required apparatus and every required connection endpoint exists.

| Investigation | Required apparatus | Required typed connections |
|---|---:|---:|
| Hooke's law / spring extension | 6 | 5 |
| Balancing a metre rule | 6 | 5 |
| Equilibrium of forces | 6 | 6 |
| Filament lamp I–V | 6 | 7 |
| Parallel resistor network | 9 | 11 |
| Simple pendulum | 6 | 4 |
| Series circuit | 6 | 7 |
| **Total** | **45 apparatus placements across setups** | **45** |

The 25 unique active apparatus IDs are shared between investigations; the per-experiment counts above are not unique-item totals. All 45 required connection definitions pass typed-port compatibility checks.

The apparatus panel now focuses on the selected investigation. Planned and integrated entries are labelled and disabled rather than appearing to be fully addable equipment. The constrained setup validator rejects unrelated apparatus instead of silently treating it as part of a valid setup.

## 3. Automated module checks

All seven JavaScript modules passed fresh syntax parsing:

- `apparatus.js`
- `models.js`
- `connections.js`
- `topology.js`
- `geometry.js`
- `placement.js`
- `open-lab.js`

All **92** deterministic module self-checks passed (including follow-up assertions for force-equilibrium residual reporting, duplicate-connection rejection and non-finite placement rotation recovery):

| Module | Checks passed |
|---|---:|
| Physics models | 48 / 48 |
| Typed connections | 11 / 11 |
| Topology validators | 19 / 19 |
| Port geometry | 7 / 7 |
| Workbench placement | 7 / 7 |
| **Total** | **92 / 92** |

Coverage includes model equations, repeat determinism/variation, instrument resolution, current conservation, force equilibrium, moments balance, pendulum relationship, invalid topology, missing branches/supports, open switches, invalid ports, duplicate-connection rejection, placement bounds, quarter-turn rotation and overlap avoidance.

Additional numerical edge checks reject NaN, infinity and invalid repeat indices; zero-emf electrical cases also cannot produce negative quantised meter readings. Documented lower/upper control boundaries are accepted. Circuit models obey the topology's open/closed-loop state, and modelled current/voltage values stay within the stated meter ranges for the supported setups.

## 4. Fake-DOM integration tests

Each investigation was assembled using its required apparatus and typed connections. The harness verified:

- Setup unlocks only after all required apparatus and relationships are present.
- Experiment controls update the correct state.
- A valid measurement is recorded.
- Results table headers and row cells remain aligned.
- The graph SVG renders.
- CSV output contains a header and data rows with matching column counts.
- JSON session export parses and contains the active session.
- Saved readings survive application reinitialization.

Hooke's law and the pendulum were each tested with multiple distinct settings so the linear-fit path was exercised. The other five investigations rendered their measured scatter plots.

### Graph analysis

A least-squares straight-line fit is shown only for the two investigations whose displayed relationships are linear:

- Hooke's law: force against extension. A five-setting test estimated **k = 24.76 N m⁻¹**, close to the model value of 25.0 N m⁻¹.
- Simple pendulum: T² against length. A five-setting test estimated **g = 9.793 m s⁻²**, close to the model value of 9.81 m s⁻².

Both graph summaries show gradient and intercept with units. The other investigations remain scatter plots; the UI does not claim that a straight-line fit is appropriate for their nonlinear relationships.

### Electrical switch tests

For the series circuit, lamp and parallel network:

- Opening the switch sets modelled meter readings to zero.
- The measure control becomes disabled.
- A direct simulated attempt to record while open adds no reading.
- Closing the switch restores the normal measurement path.

### Workbench interaction tests

Fake-DOM event tests verified pointer dragging, keyboard-arrow movement, quarter-turn rotation, apparatus removal, associated-connection removal, invalid-port rejection and extra-apparatus lockout. All 12 default placement slots are distinct.

These tests exercise event handlers and placement helpers, but do not replace touch testing on a physical mobile device.

## 5. Persistence, exports and recovery

- All seven experiment reading histories survived a simulated reload.
- Corrupted-session recovery removed duplicate apparatus IDs, null/invalid connections and malformed/non-finite reading rows while retaining valid records.
- A legacy version-1 electrical session containing the old separate leads item and a now-planned extra apparatus was migrated: obsolete bench items were removed, valid required connections remained, previous readings were preserved and the setup became valid again.
- When local storage access is denied, the UI now reports that local saving is unavailable and points the user to JSON export as a fallback.
- CSV header/data column counts were checked for all seven experiments.
- JSON export payloads for all seven experiments parsed successfully.

**Important limitation:** the harness captures Blob payloads and checks their contents. It does not open a real browser download dialog or verify files saved by Chrome/Firefox/Android.

## 6. Improvements made during this QA pass

1. Hardened every physics model against non-finite inputs and invalid repeat indices.
2. Made electrical models respect the topology validator's open/closed state.
3. Removed the redundant connecting-leads requirement and documented that typed links represent leads.
4. Marked Newton meter, digital balance and thermometer as planned rather than active apparatus.
5. Rejected unrelated apparatus in a constrained experiment setup and narrowed each apparatus panel to relevant items.
6. Expanded the workbench to 12 unique default positions and increased stage height to accommodate larger setups.
7. Made repeat-reading variation independent for each experiment.
8. Added appropriate least-squares graph analysis for Hooke's law and the pendulum.
9. Added branch-current sum, force horizontal and vertical equilibrium residuals, and ideal moments balance columns to the results/export views.
10. Added local-save failure feedback and legacy-session migration.
11. Improved focus outlines, table header semantics, experiment pressed states, workbench group semantics and live-region scope.
12. Updated the visible Open Laboratory build label to Build 04.

## 7. Still required before release

These checks have **not** been passed and remain release gates:

- Real desktop-browser testing of all seven investigations.
- Real mobile viewport, touch, drag, rotation and scrolling tests.
- Native CSV/JSON downloads opened and checked in a real browser.
- Keyboard-only navigation and screen-reader review.
- Visual inspection of all seven setups, graphs, tables and narrow layouts.
- Browser console and network-error review.
- Performance and responsive-overflow review.
- Regression checks for the rest of Physics practical work, P1/P2, Maths, Computer Science, authentication and the main StudyHub homepage.
- Browser acceptance of the current feature-branch preview. A READY preview now exists for the latest branch head (`f8621c73bd6638d3bc90af94dca122371fa2fe07`): https://studyhub-32tohweor-jalal2431.vercel.app. It was created automatically by the Git-linked Vercel integration after source commits; no manual deployment action or production deployment was performed. The preview has not yet undergone browser acceptance.

## 8. Repository and release boundaries

All implementation work remains on `physics/p4-open-laboratory`. No merge to `main`, pull request or production deployment has been performed. Vercel has automatically generated a READY preview for the latest branch commit; this is not the production site. The feature branch remains divergent from `main`; the two missing mainline commits require a reviewed integration because one intentionally removes a file that Phase 4 requires.

**Do not treat this QA report as release approval.** Phase 4 remains in development until the real-browser gates are completed and the user explicitly approves integration and publication.


## 9. Follow-up patch after this QA pass — regression rerun required

The follow-up force-equilibrium patch now records and displays both vertical and horizontal residuals, adds the vertical residual to CSV, and derives it for older saved force-balance rows from the existing vertical resultant and the documented 1.20 N load. The current branch passes 92/92 module self-checks, including the new force-residual and duplicate-connection checks. Targeted fake-DOM regression verifies force-balance setup, measurement capture, residual calculation, table rendering, seven-column CSV export, legacy-session migration and JSON export. The refreshed seven-investigation smoke suite also passes after the force-residual and moments-table updates. These are application-logic checks, not real-browser acceptance.

## 10. Refreshed seven-investigation integration smoke suite

After the follow-up UI changes, the current branch was rerun in an isolated V8 fake-DOM harness using the actual application modules and Open Laboratory UI script. All seven experiments passed the following path: valid required apparatus and typed connections → first measurement → change the independent control → second measurement → notebook rendering → CSV export → JSON export. For every experiment, the notebook and CSV header have matching column counts, both recorded rows are present, and the exported JSON identifies the selected experiment. The three switch-controlled electrical investigations also reject measurement while the switch is open. Hooke's law and pendulum show the least-squares fit after two distinct settings. The moments table now includes the fixed load-position column, bringing its table and CSV schemas into alignment.

This refreshed suite is a controlled application-logic integration check. It does not verify actual browser rendering, pointer/touch behavior in a real browser, native file downloads, accessibility-tree output or performance. Those remain release gates.

## 11. Saved switch-state type recovery

A further session-recovery edge case was found during source review: malformed stored strings such as `"false"` are truthy in JavaScript and could previously be interpreted as a closed electrical switch. Session normalization now accepts only the boolean value `true` as closed for the series, lamp and parallel switches. Explicitly stored false values remain open, malformed values fail closed, and older sessions with the switch fields absent retain the fresh-session default. An isolated V8/fake-DOM regression check confirmed all three behaviours. Real-browser storage testing remains outstanding.

## 12. Non-finite saved workbench rotation recovery

The placement sanitizer previously normalized ordinary invalid strings but could allow positive or negative infinity through the modulo calculation, producing a `NaN` rotation. It now checks rotation finiteness before rounding and normalizes non-finite values to zero degrees. The placement module self-check now covers an infinite rotation, and a direct regression check confirmed both positive and negative infinity recover to zero. The module suite now totals **92/92** checks, including **7/7** placement checks. This remains source-level/session-harness coverage; browser rendering and real storage QA remain outstanding.
