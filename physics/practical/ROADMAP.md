# Phase 0 Closeout and Phase 1 Delivery Plan

## Phase 0 — complete

- [x] Consolidate official 9702 2025–2027 Paper 3 scope.
- [x] Separate Paper 3 practical skills from Paper 5 planning requirements.
- [x] Define the Skills Academy learning map.
- [x] Build a preliminary, explicitly non-exhaustive past-paper experiment catalogue.
- [x] Review reference platforms and interaction patterns.
- [x] Inspect the current StudyHub Physics hub and repository layout.
- [x] Inspect the existing Supabase table/migration boundary.
- [x] Define additive implementation boundaries and future persistence direction.
- [x] Record the user's requirement that the root homepage remain unchanged.
- [x] Define the Physics-only two-route entry flow.
- [x] Establish a dedicated implementation branch and documentation package.

No application code, database schema or production deployment is changed in Phase 0.

## Phase 1 — standalone application and Skills Academy

### Deliverable A: Physics route choice

Within the Physics area only, present two distinct options:
1. **P1 & P2 Syllabus** — opens the existing Physics hub exactly as it works today.
2. **Paper 3 Practical Lab** — opens the new standalone Practical Lab.

Acceptance:
- Root `index.html` is unchanged.
- Existing chapter pages and their relative links still work.
- Existing P1/P2 progress remains available and is not reset or remapped.
- The new Practical Lab route works on direct navigation and refresh.
- No accidental changes to Maths, CS, About, Resources or Creator Image.

### Deliverable B: Practical Lab shell

- Distinct visual identity consistent with StudyHub and Physics blue.
- Responsive sidebar/top navigation with Overview and Skills Academy active.
- Future sections are labelled as planned, not falsely presented as complete.
- Clear route back to P1/P2 and to the StudyHub Physics choice.

### Deliverable C: complete Skills Academy

Implement all modules:
1. Measurement and instruments
2. Experimental technique
3. Tables and precision
4. Graph plotting
5. Gradient, intercept and tangent
6. Uncertainty
7. Analysis and conclusions
8. Limitations and improvements

Each module must include explanations, worked examples, interactive practice, exam-style tasks and useful feedback. A module is not complete merely because its title appears in navigation.

### Deliverable D: local progress

- Record module completion and practice attempts locally.
- Do not write to existing P1/P2 progress keys.
- Provide a safe export/import backup if practical progress is persisted locally.
- Defer Supabase integration until a separate design and RLS verification milestone.

## Phase 1 validation checklist

- [ ] Root homepage diff is empty.
- [ ] Physics selector displays exactly the two intended routes.
- [ ] P1/P2 route reaches the existing hub and existing chapters.
- [ ] Practical Lab route loads directly and on refresh.
- [ ] All eight Skills Academy modules have substantive content and functioning interactions.
- [ ] Numeric checks handle units, tolerances and rounding sensibly.
- [ ] Graph tasks validate axes, scales, points and line/gradient work.
- [ ] Feedback explains mistakes rather than only marking answers wrong.
- [ ] Local progress survives refresh and can be backed up.
- [ ] No practical progress is written into existing chapter IDs or tables.
- [ ] JavaScript syntax, HTML IDs, links and model checks pass.
- [ ] Manual browser checks performed and accurately reported.

## Later phases

### Phase 2 — guided practicals (implementation complete; deployment QA pending)
Two original guided practicals are implemented on stacked branches: spring oscillations (mechanics) and resistance of a wire (electricity). They include documented deterministic models, repeated virtual readings, raw and processed tables, student point-plotting, best-fit gradient analysis, physical interpretation, uncertainty tasks, written conclusion prompts and structured evaluation responses. Evaluation responses require students to identify a limitation, explain its effect on measurements, and propose a relevant improvement. Each lab saves readings and responses locally and exports a results CSV plus a complete JSON lab record.

Automated model, syntax, HTML-ID, selector, persistence and export checks are required before review. Live browser/mobile QA is still a release gate: the current Vercel deployment is rate-limited, so Phase 2 must not be described as fully release-verified until a preview can be opened and tested.

### Phase 3 — Past Paper Labs (15-lab library implemented; release QA pending)
Expand original paper-style practical tasks using a verified catalogue of paper contexts. Do not copy Cambridge paper text or diagrams.

Lab 003 — Equilibrium of Forces is being added as an original virtual investigation, selected from the May/June 2026 9702/32 equilibrium-of-forces context. It uses a distinct force-component model, paired repeated sensor readings, processed vertical/horizontal components, a student-plotted graph, gradient analysis, a written conclusion and a limitation/effect/improvement evaluation. It is not a reproduction of the Cambridge task. Lab 004 — Principle of Moments is also in development, based on the balanced-metre-rule context identified in 9702/35, May/June 2026, Question 1. It models the moment balance of a uniform rule, repeated pivot-distance readings, reciprocal-distance processing, a student-plotted graph and recovery of the rule mass from gradient/intercept. This is an original activity, not a reproduction of the paper. Lab 005 — Flow Through a Tube is implemented as an original investigation inspired by the 9702/34, May/June 2026, Question 2 context. It uses repeated collection-time readings at five starting heads, mean-time and volume-flow processing, a student-plotted graph, gradient/intercept analysis and a written evaluation of the falling-head limitation. Its linear flow model is explicitly documented as a simplified teaching approximation, not a general fluid-dynamics law. Lab 006 — LDR Response to Distance is now implemented as an original voltage-divider investigation inspired by the broad LDR-and-distance context indexed for 9702/32, May/June 2025, Question 1. Students collect 18 repeated voltage readings across six distances, calculate LDR resistance, plot mean resistance against distance squared, estimate gradient/intercept and evaluate ambient-light limitations. Its calibrated (R=700+2.40d^2) teaching model is explicitly not presented as a universal LDR law. Lab 007 — Torsional Oscillations is an original rotational-oscillator investigation inspired by the broad twisting-masses-on-a-rubber-cord context indexed for 9702/32, May/June 2025, Question 2. Students plot T² against r², recover the torsion constant and central/support inertia, and evaluate the limitations of a real rubber cord. Lab 008 — Mass–Spring Systems in Series and Parallel is an original comparison inspired by the broad context indexed for 9702/31, October/November 2025, Question 1. It compares one spring, two identical springs in series and two in parallel, using five masses, three repeat timings of ten oscillations per mass/arrangement (45 timings), separate T²-against-mass graphs and effective spring constants recovered from gradients. Each spring is modelled as 18.0 N m⁻¹, giving ideal effective constants of 18.0, 9.0 and 36.0 N m⁻¹. Lab 009 — Simple Pendulum is an original investigation using five lengths from 0.30 to 0.70 m, three timings of ten oscillations at each length, a T²-against-L graph and estimation of g from the gradient. It uses the small-angle ideal-pendulum relationship and documents the point-bob, light-string, negligible-damping assumptions and timing/length limitations. The selected context catalogue contains 29 Q1/Q2 entries from 2024–2026 and remains non-exhaustive. The page clearly distinguishes third-party context summaries from official Cambridge papers and links to Cambridge’s official past-paper portal. Lab 010 — EMF and Internal Resistance is an original cell-characterisation investigation. It varies the external load, collects three paired terminal-voltage/current readings at each of five loads, plots V against I, and estimates emf from the vertical intercept and internal resistance from the magnitude of the negative gradient. Its ideal-cell model uses E = 1.50 V and r = 2.00 Ω; cell polarisation, heating, meter loading and lead/contact resistance are explicitly treated as limitations. It is a StudyHub-authored virtual activity, not a reproduction of a Cambridge question. Lab 011 — Filament Lamp I–V Characteristic is an original non-ohmic component investigation. It uses a documented steady-state empirical model V = I(R₀ + aI²) to represent increasing filament resistance with current. Students collect 30 paired readings across ten voltage settings, calculate static resistance V/I, plot I against V, inspect the changing curve gradient and estimate dynamic resistance from a tangent. The model is a simplified teaching relationship, not a detailed thermal simulation or a reproduction of a Cambridge question. Lab 012 — Stability and Toppling is an original centre-of-mass investigation. It varies centre-of-mass height, collects three critical-angle readings at each of five heights, plots tan θc against 1/h and estimates the base half-width from the gradient. A configured friction threshold is checked to ensure toppling occurs before sliding. Lab 013 — Specific Heat Capacity is an original electrical-heating investigation. Students vary heater voltage, collect three final-temperature readings at each of five settings, calculate E = V²t/R and plot electrical energy against temperature rise. The gradient estimates mc, allowing the specific heat capacity to be calculated. Heat-loss and temperature-uniformity assumptions are explicitly evaluated. Lab 014 — Young Modulus is an original virtual tensile-extension investigation. Students collect 15 repeated extension readings across five forces, plot extension against force and estimate Young modulus using the wire length, cross-sectional area and graph gradient. The model assumes a uniform wire in the linear-elastic region and highlights diameter uncertainty. Lab 015 — Focal Length of a Converging Lens is an original virtual geometrical-optics investigation. Students collect 15 image-distance readings across five object distances, plot 1/v against 1/u and estimate focal length from the vertical intercept. Both investigations are simulation-only and document assumptions, limitations and model boundaries. Automated and browser QA remain required before release.

### Phase 4 — Open Laboratory (active; Builds 01–04 source implementation complete; release QA outstanding)

Phase 4 turns the guided-lab foundation into a student-directed virtual apparatus environment. The first build is a controlled workbench, not a claim that a universal freeform laboratory is already complete.

**Build 01 — apparatus workbench and two working investigations**
- [x] Add a separate Open Laboratory implementation branch: `physics/p4-open-laboratory`.
- [x] Create a syllabus-mapped apparatus catalogue.
- [x] Add a deterministic Hooke's-law model and a low-voltage series-circuit model.
- [x] Let students add/remove required virtual apparatus and create required apparatus relationships before measurements unlock.
- [x] Let students vary suspended mass and rheostat resistance.
- [x] Model metre-rule, ammeter and voltmeter resolution.
- [x] Record readings in a results table; export CSV and JSON.
- [x] Save the session locally under an isolated Open Laboratory storage key.
- [x] Keep model code separate from the interface and document assumptions.
- [ ] Complete real-browser, mobile, keyboard/accessibility and refresh-persistence QA.
- [ ] Open and test a current Vercel preview for the exact branch tip.

**Build 02 — reusable apparatus interaction engine**
- [x] First increment: typed virtual ports, compatibility rules and invalid-port rejection.
- [x] First increment: experiment-specific endpoint validation for the Hooke's-law and series-circuit setups.
- [x] First increment: separate positive and negative voltmeter probe connections across the fixed resistor.
- [x] First spatial workbench increment: pointer/touch dragging, keyboard arrow-key repositioning, 5% grid snapping and quarter-turn icon rotation.
- [x] Draw saved apparatus relationships on the workbench stage.
- [x] Apparatus-specific virtual port anchors and port-anchored SVG relationship connectors.
- [x] Dimension-aware nearest-free-grid placement to prevent workbench card overlap.
- [x] Apparatus-specific virtual port anchors and schematic connectors; detailed cable routing and physical apparatus geometry are explicitly deferred.
- [x] Constrained support graph for the Hooke apparatus, including load path and metre-rule support validation.
- [x] Constrained support/force validation for the enabled Hooke, moments and two-support force investigations; a general mechanical solver is explicitly deferred.
- [x] A constrained terminal graph built from user-created typed-port connections; validate the cell-to-cell series path and voltmeter branch, and pass the result into the circuit model.
- [x] Constrained graph validation for series, filament-lamp and fixed two-branch parallel circuits; arbitrary user-defined circuit solving is explicitly deferred.
- [x] Keep apparatus catalogue, typed connection rules, topology validators, physics models and UI rendering in separate modules.

**Build 03 — expand physical model families**
- [x] First additional mechanics investigation: balancing a metre rule with a variable added mass and a validated pivot/support graph.
- [x] Second additional mechanics investigation: two-support force equilibrium with two virtual force sensors and a validated force-ring graph.
- [x] Electricity: non-ohmic filament-lamp I–V investigation with graph-validated lamp circuit and instrument models.
- [x] Electricity: two-branch parallel resistor network with independent branch-path validation and current-conservation model.
- [x] Add live experiment-specific SVG graphs for all seven investigations, with labelled axes, series legends and measured points.
- [x] Add least-squares fit summaries with gradient/intercept units for Hooke's law and the simple pendulum; retain scatter plots for the other five investigations.
- [x] Results notebook columns, live mass control and CSV schema for the balance-point investigation.
- [x] Additive local-session migration that preserves older Hooke and circuit records.
- [x] Mechanics: spring extension, moments, force equilibrium and small-angle oscillations.
- [x] Electricity: resistance, series/parallel networks and non-ohmic components.
- Thermal equipment only after the first two families pass their scientific and interaction QA.
- Every model must state equations, assumptions, valid operating range, measurement resolution, repeatability model and regression cases.

**Release gates**
- Every enabled measurement must be traceable to a documented model and instrument.
- Missing or invalid apparatus must prevent a misleading measurement.
- Changing a variable must update the model before a reading is recorded.
- Raw readings and derived values must remain distinct.
- No cloud sync or Supabase changes in Phase 4 Build 01.
- No physical construction guidance; all apparatus manipulation remains virtual.
- Do not merge or deploy without the owner's explicit approval.

### Phase 5 — Notebook and cloud progress
Add a student lab notebook and consider separate Supabase tables only after schema review, RLS design, documentation check and user approval.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| P1/P2 regression | Keep existing hub and chapter content intact; test both routes and old deep links |
| Progress collision | Separate practical namespace and no reuse of existing chapter keys |
| Paper 3 / Paper 5 confusion | Keep separate curriculum map and labels |
| Superficial simulations | Use documented physical models and consistent raw/derived data |
| Overclaiming marking | Use exact checks where possible and transparent rubric feedback for open responses |
| Copyright | Create original tasks and explanations; cite official paper metadata |
| Scope creep | Complete Academy and one strong lab before expanding apparatus catalogue |
| Unsafe practical imitation | Virtual-first design and safe educational framing |


**Build 02 — circuit topology increment complete (automated validation only):** a terminal graph now represents the student's wire connections and internal conductive component paths. The supported series-loop path and voltmeter polarity are checked before readings are enabled. The switch's open state breaks the conducting loop while leaving the configured setup valid. This is a constrained series-circuit graph, not a general network solver. Real-browser/mobile QA remains a release gate.


**Build 02 — workbench geometry increment complete (automated validation only):** connection lines now terminate at the selected apparatus ports, and drag/keyboard placement resolves overlapping card positions to the nearest available grid cell. Collision checks use approximate rectangular UI-card bounds, not physical apparatus geometry. Browser/mobile visual QA remains outstanding.


**Build 02 — mechanical support graph increment complete (automated validation only):** Hooke's-law measurements now require graph-validated load support and metre-rule support. Broken load paths and a detached rule are rejected. This is not a general mechanical solver. Browser/mobile QA remains outstanding.


**Build 03 — moments investigation implementation (automated checks passed; browser/export E2E pending):** added a third Open Laboratory experiment with its own apparatus item, typed support relationships, graph validation, centre-of-mass model, mass control, balance-point reading table and CSV schema. The model uses a uniform metre rule and fixed load position; it is a constrained balance-point investigation, not a general moments solver. The fake-DOM integration checks passed for Hooke, circuit and moments; an invalid moments support path remains locked. Real-browser testing and actual CSV/JSON file-download E2E are still release gates.


**Build 03 validation record:** syntax and all module self-checks pass. The moments graph accepts the complete setup and rejects a broken pivot-to-rule support connection. The model refuses invalid topology, obeys the 1 mm reading resolution, and predicts a balance point that shifts toward the load as added mass increases. Fake-DOM integration passed for all three investigations; old local-session migration was updated to preserve existing Hooke/circuit data. No browser QA, preview deployment or production release has been completed.


**Build 03 — force-equilibrium investigation implementation (automated checks passed; browser/export E2E pending):** added a two-support force-balance model, dedicated virtual force-board/sensor/ring apparatus, typed connection graph, adjustable support-angle control and paired sensor readings. The model enforces the 0–5 N sensor range and 25°–55° adjustable-angle range, with the second support fixed at 55°. This is a constrained two-support model, not a general force-network solver. Real-browser testing and actual CSV/JSON file-download E2E remain release gates.


**Build 03 validation record — force equilibrium:** all seven JavaScript modules compile. Model checks pass for horizontal/vertical equilibrium, angle sensitivity, 0.01 N resolution and operating-range enforcement. Topology accepts the complete setup and rejects a missing sensor branch. Fake-DOM integration passes for Hooke, circuit, moments and force equilibrium, including an invalid force-balance setup remaining locked. No deployment or browser QA has been performed.


**Build 03 — filament-lamp investigation implementation (automated checks passed; browser/export E2E pending):** added a dedicated non-ohmic lamp model, circuit topology validator, lamp terminals, rheostat control, meter displays, static-resistance calculation and result export. The model includes bounded deterministic repeat offsets and is a constrained empirical single-lamp model. Real-browser testing and actual download E2E remain release gates.


**Build 03 — parallel network implementation (automated checks passed; browser/export E2E pending):** added a two-branch network, split/return junction apparatus, two resistor branches, a parallel-specific graph validator, branch-current model, rheostat control and export schema. The topology validator proves both branches independently; a single valid path through only one branch is insufficient. Automated model, topology, syntax and fake-DOM integration checks pass. Real-browser and actual download E2E remain release gates.


**Build 03 validation record — parallel circuit and graphs:** the model verifies equivalent resistance, current conservation and open-switch behaviour. Topology tests accept the complete network and independently reject either missing resistor branch. Fake-DOM integration records a valid network reading, renders the branch-current table and exports the correct CSV schema. Two-reading graph integration passed for all seven investigations; single- and multi-series SVG plots render with axes and measured points. The Build 04 graph-analysis update supersedes this earlier point-joining description: Hooke's law and the pendulum now display least-squares fits; the other five investigations remain scatter plots. Browser/mobile QA remains outstanding.


**Build 03 — consolidated implementation status (historical; graph note superseded by Build 04):** seven investigations are implemented: Hooke's law, series-circuit resistance, metre-rule balance, two-support force equilibrium, simple pendulum, filament-lamp I–V, and a fixed two-branch parallel network. Each has a dedicated model, apparatus requirements, typed connections, a constrained topology validator, controls, results table, CSV/JSON session export and a live SVG graph. Model regression checks and fake-DOM integration checks pass. The current graph policy is least-squares fits for Hooke's law and the pendulum, with scatter plots for the other five.

**Build 04 — source-level release hardening (implemented; release QA not complete):**
- [x] Audit all 29 catalogue entries, 25 active apparatus IDs and 45 required typed connection definitions.
- [x] Run seven module syntax/execution checks and 92 deterministic module self-checks (48 model checks, 11 connection checks, 19 topology checks, 7 geometry checks and 7 placement checks).
- [x] Refresh seven-investigation fake-DOM integration smoke tests for valid setup, two readings, notebook/CSV column alignment, JSON export, open-switch measurement lockout and the two expected graph-fit paths.
- [x] Verify all seven investigations retain readings across application reinitialization; verify malformed-session recovery and targeted legacy force-balance residual migration.
- [x] Add vertical equilibrium residual to force-balance reading capture, results table, CSV and legacy-session migration.
- [x] Reject duplicate saved apparatus links so duplicated required relationships cannot silently unlock an investigation.
- [x] Add the fixed load-position field to the moments results table so it matches the CSV schema.
- [x] Harden parallel-network recorded branch-current values so the calculated branch values sum to the displayed total current.
- [x] Reconcile Open Lab README, apparatus descriptions, QA report and this roadmap with current implementation.

**Build 04 — remaining release QA (not complete):**
- [x] Confirm that Vercel generated a READY preview for the latest feature-branch head (`f8621c73bd6638d3bc90af94dca122371fa2fe07`); browser acceptance of that preview remains pending.
- [ ] Real-browser desktop smoke tests for all seven investigations.
- [ ] Real mobile touch, drag, viewport, graph scrolling and apparatus layout tests.
- [ ] Keyboard-only and screen-reader review, including focus order and status announcements.
- [ ] Refresh/persistence tests with all seven experiment records and backward compatibility with old version-1 sessions.
- [ ] Actual CSV and JSON downloads opened and checked for every experiment.
- [ ] Verify open-switch behaviour, invalid connection lockouts, range boundaries and repeat-reading behaviour in browser.
- [ ] Run existing Physics P1/P2, Maths, CS, auth and root-homepage regression checks.
- [ ] Review browser console, network errors, responsive overflow and accessibility findings; fix all release-blocking defects.
- [ ] Update the release checklist and obtain explicit user approval before any merge or production deployment.

**Scope boundaries:** detailed cable physics, arbitrary circuit solving, general mechanical constraint solving and thermal investigations are not silently claimed as complete. Thermal apparatus is considered only after the current mechanics and electricity families pass manual scientific and interaction QA. Phase 4 is not release-complete until Build 04 gates are passed.


**Build 03 — simple pendulum implementation (automated checks passed; browser/export E2E pending):** added a dedicated string/bob apparatus pair, stopwatch and metre-rule support, typed support graph, bounded simple-pendulum model, length control, ten-oscillation timing, period/T² result columns, CSV export and T²-versus-length live graph. The model is limited to small angular displacement, a point bob and negligible damping. The topology validator rejects a missing string-to-bob connection. Fake-DOM integration confirms the apparatus setup, timing record, slider persistence and graph update.


**Build 04 source-level hardening update (2026-12-03; browser QA still pending):**
- Parallel network: branch currents in the recorded dataset are now derived from the displayed total current using the conductance ratio, preserving I_total = I_A + I_B. The model retains ideal branch currents separately.
- Session recovery: validate each stored reading against the experiment's required numeric fields, discard malformed rows, cap history at 5,000 readings per investigation, deduplicate apparatus IDs and filter null/invalid connections.
- CSV export: remove a duplicate unreachable moments-export condition.
- Syntax validation: all seven Open Laboratory JavaScript modules parse successfully in a fresh V8 check.
- Not yet verified: real browser execution, actual downloads, mobile interaction, screen-reader behaviour, browser persistence and full subject regression tests.

**Repository synchronization note (2026-12-03):** the Phase 4 branch remains substantially ahead of `main` and is currently 3 commits behind. The three post-base commits were reviewed: the unrelated Maths/homepage update is not part of Phase 4; the parallel-current clarification is already reflected in this feature branch; and the removal of `physics/practical/open-lab/apparatus.js` from `main` deliberately undoes an unintended production-branch file and must not be propagated into this feature branch. The branch remains intentionally divergent pending reviewed release integration. Do not force-sync, merge into `main`, or deploy without explicit approval.


**Build 04 — refreshed seven-investigation fake-DOM integration pass (2026-12-03):** all 92 deterministic module self-checks pass. Each experiment was assembled with its full required apparatus and typed connections, unlocked, measured twice with a changed independent variable, and checked for results-table/CSV column alignment, graph rendering, CSV row shape and parseable JSON session payloads. Hooke's law and the pendulum displayed their least-squares fit after two distinct settings. The three electrical investigations blocked measurement while the switch was open. Reinitialization retained one reading per experiment; malformed-session recovery and the legacy force-balance residual migration were also tested. The moments notebook now includes its fixed load-position field. Duplicate saved connections are rejected. These are fake-DOM and isolated V8 tests only; real-browser, native file-download, mobile, accessibility, console/network and full subject regression gates remain open.


**Build 04 — full apparatus and feature audit (2026-12-03):**
- Apparatus audit: 29 catalogue entries; 25 unique active required IDs; 3 planned items; connecting leads integrated into typed links; no missing or duplicate IDs; all 45 required typed connection definitions valid.
- Experiment libraries now show relevant apparatus only; planned/integrated items are disabled and labelled; unrelated apparatus blocks setup. Legacy version-1 sessions migrate obsolete/extra bench items while preserving valid connections and reading history.
- Model validation rejects NaN, infinity and invalid repeat indices; documented boundaries and meter ranges pass; electrical models honour topology open/closed state; repeat variation is independent per experiment.
- Workbench now has 12 unique default positions; fake-DOM tests cover pointer dragging, keyboard movement, rotation, apparatus removal and associated-connection cleanup.
- Graphs show measured points; least-squares line, gradient/intercept with units and derived k/g are shown only for Hooke's law and the pendulum. Five-setting test estimates: k = 24.76 N m⁻¹ (model 25.0), g = 9.793 m s⁻² (model 9.81).
- Results tables and CSV include branch-current sum, horizontal and vertical force residuals, ideal balance position and the moments load-position field where relevant. Local-save failure is visible and JSON export remains available.
- Latest automated result: 7/7 module syntax checks and 92/92 module self-checks pass (48 models, 11 connections, 19 topology, 7 geometry, 7 placement). Refreshed fake-DOM integration passes for all seven investigations, including setup unlock, two readings per investigation, table/CSV column alignment, graphs, CSV/JSON payload shape, persistence, corrupted-session recovery, legacy force-residual migration and open-switch measurement lockout. Additional interaction tests cover drag, keyboard, rotation, duplicate/invalid ports, extra apparatus and clearing.
- Full details and limitations: `physics/practical/open-lab/QA_REPORT.md`.
- Still not passed: real desktop/mobile browser QA, native downloaded-file verification, screen-reader/keyboard review, browser console/network/performance checks, full subject regression and a browser acceptance of the READY Vercel preview. No merge, PR or production deployment.

**Build 04 — saved switch-state recovery follow-up (2026-12-03):** session loading now treats only the literal boolean `true` as a closed switch for the series, filament-lamp and parallel investigations. Malformed truthy strings such as `"false"` no longer restore a circuit as closed. Explicit false values remain open, and legacy sessions with the fields absent retain the fresh-session default. An isolated V8/fake-DOM regression check passed; browser storage QA remains outstanding.

**Build 04 — non-finite workbench rotation recovery (2026-12-03):** placement-session sanitization now checks that a saved rotation is finite before rounding/modulo normalization. Positive or negative infinity previously could become `NaN`; both now recover to 0°. The placement self-check covers this case. The current deterministic module suite is **92/92** (48 models, 11 connections, 19 topology, 7 geometry, 7 placement). Direct isolated V8 regression checks also confirm malformed saved switch strings fail closed. Real-browser persistence and visual checks remain outstanding.
