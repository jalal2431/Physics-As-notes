# StudyHub Open Laboratory — Phase 4

## Purpose

The Open Laboratory is a student-directed virtual experiment sandbox inside the Cambridge 9702 Paper 3 Practical Lab. Students select an investigation, add the required virtual apparatus to a workbench, create the required apparatus relationships, vary experimental controls, take measurements, build a results table and export their session.

This is a virtual learning environment. It is not a substitute for supervised hands-on laboratory work, and the diagrams are not instructions for assembling physical equipment.

## Current implementation — seven guided Open Laboratory investigations

**Status:** Implemented on `physics/p4-open-laboratory`; automated syntax and deterministic model checks pass; real-browser/mobile QA remains outstanding.

### Current investigations

1. **Spring extension (mechanics)**
   - Required virtual equipment: retort stand, boss and clamp, steel spring, mass hanger, slotted masses and metre rule.
   - Student changes suspended mass from 50 g to 250 g in 50 g steps.
   - Model: F = mg and x = F/k, with k = 25.0 N m⁻¹ and g = 9.81 m s⁻².
   - Metre-rule reading is quantised to 1 mm.
   - Small bounded repeat offsets are deterministic, so the same sequence can be reproduced.
   - Results record mass, force and measured extension.

2. **Current and potential difference (electricity)**
   - Required virtual equipment: 1.5 V cell, connecting leads, switch, fixed resistor, rheostat, ammeter and voltmeter.
   - Student varies rheostat resistance from 0 Ω to 40 Ω and opens/closes the virtual switch.
   - Model: I = ε/(R + r), with ε = 1.50 V, fixed R = 10.0 Ω and internal resistance r = 0.35 Ω.
   - Ammeter resolution is 0.1 mA; voltmeter resolution is 0.001 V.
   - Voltmeter reports the potential difference across the fixed resistor.
   - Results record rheostat resistance, total resistance, current and voltage.

3. **Balancing a metre rule (mechanics)**
   - Variable added mass from 50 g to 250 g; fixed load position at 0.850 m.
   - Uniform 1.00 m rule model mass = 0.120 kg; balance point is the combined centre of mass.
   - Metre-rule resolution is 1 mm.

4. **Equilibrium of forces (mechanics)**
   - Two virtual 0–5 N force sensors support a 1.20 N load through a central ring.
   - Left angle varies from 25° to 55°; right angle remains at 55°.
   - Sensor resolution is 0.01 N; model reports force components, vertical resultant and horizontal/vertical equilibrium residuals.

5. **Simple pendulum (mechanics)**
   - Length varies from 0.30 m to 0.70 m; ten oscillations are timed per reading.
   - Model: T = 2π√(L/g), with g = 9.81 m s⁻² and small-angle assumptions.
   - Stopwatch resolves total time to 0.01 s; graph plots T² against length.

6. **Filament lamp I–V (electricity)**
   - A 1.50 V source, 0.35 Ω internal resistance, 0–20 Ω rheostat and non-ohmic lamp model.
   - Empirical lamp characteristic: V_lamp = I(8.0 + 30.0I²).
   - Ammeter resolution is 0.1 mA; voltmeter resolution is 1 mV.

7. **Parallel resistor network (electricity)**
   - 15.0 Ω and 30.0 Ω fixed branches, split/return junctions and a 0–20 Ω series rheostat.
   - Ammeter measures total current before the split; branch currents are calculated model values.
   - Topology validation requires both branches independently and the voltmeter across the network.

### Apparatus library

The catalogue currently contains 29 virtual apparatus items. It includes the apparatus required by the seven implemented investigations, plus selected measurement equipment reserved for later models. This virtual catalogue is designed around Cambridge 9702 practical skills; it is not a claim that every investigation is an official prescribed practical.

### Session behaviour

- Session state and readings are saved under the isolated browser key `studyhub.physics.openlab.v1`.
- No Phase 1 progress key is reused.
- No Supabase, shared authentication, account data or other subject progress is accessed.
- CSV export is available for recorded readings; JSON export includes the complete current session.
- Switching investigations clears the workbench but retains the other investigation's readings.
- Bench and reading reset controls affect only the Open Laboratory session.

## Architecture

- `apparatus.js`: apparatus catalogue and investigation definitions.
- `models.js`: pure deterministic physics functions and model self-checks.
- `connections.js`: typed ports, compatibility and required-relationship inspection.
- `topology.js`: constrained mechanical support and electrical network validation.
- `geometry.js`: apparatus-specific visual port anchors.
- `placement.js`: normalized positions, snapping and overlap-aware placement.
- `open-lab.js`: UI rendering, state, measurement collection, session recovery and export.
- `open-lab.css`: scoped responsive styles.

Model code is separate from presentation. The UI does not invent readings independently: displayed meter values and recorded values are derived from the same model functions.

## Current limitations and release gates

The current implementation is a **constrained virtual workbench**, not a universal freeform laboratory. It supports seven documented investigations with typed apparatus ports, experiment-specific topology validators, a spatial workbench, deterministic physics models, results tables, live graphs and CSV/JSON session export.

The following capabilities are intentionally not claimed as complete:
- Arbitrary user-defined electrical networks or a general-purpose circuit solver.
- General mechanical constraint solving or physical apparatus dynamics.
- Detailed cable routing, physical apparatus geometry or a general CAD-style editor.
- Thermal investigations and cloud notebooks.
- Replacement for supervised hands-on practical work.

### Implemented interaction and model layers

- Typed support, hook and electrical terminal/probe ports with compatibility validation.
- Experiment-specific mechanical support graphs and constrained series, lamp and parallel-circuit topology checks.
- Pointer/touch drag handling, keyboard repositioning, 5% snapping, quarter-turn icon rotation and overlap-aware placement.
- Port-anchored schematic relationship connectors; these are not detailed cable simulations.
- Seven independent models with documented equations, assumptions, supported ranges, instrument resolution and repeatability.
- Experiment-specific result tables, live SVG plots, CSV reading export and JSON session export.
- Isolated local session persistence under `studyhub.physics.openlab.v1`, with legacy migration and malformed-record recovery.

### Release gates still open

- Real desktop browser execution for all seven investigations.
- Actual native CSV and JSON download verification.
- Real mobile touch, drag, viewport, graph-scroll and responsive-layout testing.
- Keyboard-only and screen-reader review.
- Browser refresh/persistence testing, including legacy sessions and unavailable storage.
- Browser console, network and performance inspection.
- Regression checks for Physics P1/P2, Maths, Computer Science, authentication and the main homepage.
- A fresh Vercel preview for the exact branch tip.

Do not describe these release gates as passed until the corresponding checks have actually been run. Do not merge, open a release PR or deploy without the owner's explicit approval.

## Build history — incremental implementation notes

The first Build 02 increment replaces generic apparatus-to-apparatus links with typed virtual connection endpoints. Each endpoint has an apparatus identity, port identity and compatibility family. The current families are support mounts, mechanical hooks, electrical terminals and electrical meter probes. Meter probes may connect to electrical terminals; incompatible families are rejected before a connection is saved.

The Hooke's-law investigation now requires five explicit port-to-port relationships. The series-circuit investigation requires seven: five series-path connections plus separate positive and negative voltmeter probe connections across the fixed resistor. A valid setup must match the required endpoint pairs; merely linking the correct two apparatus items through the wrong ports does not unlock measurements.

Legacy saved links without port identities are discarded when the session loads. This is intentional: the new engine does not silently treat old generic links as correctly wired. Students can reconnect the setup using the typed-port selectors.

This remains a constrained connection engine, not freeform wire drawing or a general circuit solver. The spatial workbench is implemented: apparatus can be repositioned with pointer/touch dragging or keyboard arrow keys, positions snap to a 5% grid, and the apparatus icon can be rotated in quarter turns. Relationship lines use port-anchored schematic connectors to visualise saved relationships; they are not detailed electrical cable simulations. Arbitrary wire routing and general circuit topology remain out of scope.


## Build 02 typed-port validation record

Automated checks run against the current branch implementation:
- JavaScript syntax compilation passed for apparatus, model, connection and UI modules.
- Connection-engine checks passed for compatible ports, incompatible-port rejection and rejection of legacy untyped connections.
- Hooke's-law integration harness assembled all six required apparatus items, created all five typed relationships, unlocked the experiment and recorded a reading.
- Series-circuit integration harness assembled all seven required apparatus items, created all seven typed relationships (including both voltmeter probes), unlocked the experiment and recorded a reading.
- Existing physics model regression checks all passed.
- The local session storage key remains isolated as `studyhub.physics.openlab.v1`.

These are automated/fake-DOM integration checks, not real-browser acceptance. Real desktop/mobile browser testing, keyboard and screen-reader checks, visual inspection, refresh persistence in a browser, and actual CSV/JSON download testing remain outstanding.


## Build 02 progress — spatial workbench

The virtual workbench now places selected apparatus as individual items on a gridded stage. Items can be moved with pointer/touch dragging or with the arrow keys while the move handle is focused. Positions are normalized to the stage, bounded within the usable area and snapped to a 5% grid. A rotate control turns the apparatus icon in 90° increments while keeping its text controls upright. Relationship lines are rendered beneath the items from the saved connection records.

Placement state is stored in the isolated Open Laboratory local session. Older sessions are upgraded with default positions, and invalid coordinates/rotation values are normalized. Removing apparatus also removes its position and any relationships involving it. Current placement includes overlap-aware nearest-free-grid selection, port-anchored schematic connectors and experiment-specific support/topology validation. It is not a physical collision engine.

Automated fake-DOM integration validation covers placement bounds, default positions, grid snapping, rotation normalization, pointer-drag state updates, keyboard arrow-key movement, local persistence across app reinitialization, and successful setup/measurement in both experiments. Existing physics and typed-connection regression checks also pass. Browser-based touch/keyboard accessibility testing remains outstanding.


## Build 02 progress — graph-validated circuit topology

The circuit setup now has a dedicated graph-validation module. Each user-created typed-port connection becomes an undirected wire edge between terminal nodes. The switch, rheostat, ammeter and fixed resistor contribute internal component edges. The validator searches the resulting graph from the cell's positive terminal to its negative terminal and checks that the supported path passes through the switch, rheostat, ammeter and resistor in series.

The validator separately checks voltmeter polarity and placement: the positive probe must be connected to the fixed-resistor input and the negative probe to its output. The switch's open/closed state changes whether the actual graph has a conducting loop. Opening the switch therefore preserves a valid apparatus setup but produces no closed-loop current; it does not falsely invalidate the rest of the setup.

The circuit UI now passes the graph-validation result into the series-circuit model. The model refuses a supplied invalid topology and derives whether current flows from the validated loop state. The solver remains deliberately constrained to this one supported series arrangement; it is not a general-purpose circuit solver, does not model arbitrary parallel branches, and does not calculate unknown networks. The connecting-leads item represents the virtual lead kit; each selected port-to-port connection is represented as a graph wire edge rather than a separately draggable lead object.

Automated topology checks cover a valid closed loop, a valid but open switch, a broken series path and incorrect voltmeter probe polarity. Real-browser and mobile QA remain outstanding.


## Build 02 progress — port-anchored connectors and placement collision avoidance

Relationship connectors now start and end at apparatus-specific virtual port anchors instead of apparatus-card centres. The geometry module defines the anchor side for each currently supported mechanical and electrical port. Curved SVG paths and terminal dots make the selected relationship easier to interpret. These are schematic UI connectors, not detailed electrical cable geometry.

Apparatus placement now checks the available stage dimensions and card footprints when an item is dropped or repositioned with the keyboard. If the requested grid cell overlaps another item, the placement helper selects the nearest available 5% grid position. The mobile apparatus cards are narrower so the default three-column arrangement remains usable on typical phone widths. The collision model uses conservative rectangular card bounds; it is not a physical collision engine.


## Build 02 progress — mechanical support graph

The topology module now also validates the Hooke's-law apparatus as a support graph. Student-created typed-port connections form graph edges; the stand, boss, spring and hanger contribute their internal support paths. The validator checks that the load path reaches the slotted masses and that the metre rule is separately supported by the stand. The Hooke's-law model receives this validation result and rejects a supplied invalid support topology. This is a constrained support graph for the current investigation, not a general mechanical constraint solver.


## Build 03 — moments investigation

A third Open Laboratory investigation, **Balancing a metre rule**, extends the mechanics family. Students assemble a virtual stand, boss, knife-edge pivot, metre rule, mass hanger and slotted masses. The typed support graph must validate before measurements unlock. Students vary the added mass at a fixed 0.850 m position and record the balance point of a uniform 1.00 m rule. The model uses a 0.120 kg rule with its centre of mass at 0.500 m, a 1 mm rule resolution and deterministic bounded repeat scatter.

The model applies the centre-of-mass relationship for the combined rule-and-load system. It is a constrained static balance model, not a general multi-force or multi-pivot solver. This investigation is independent of the guided Principle of Moments lab and does not reproduce a Cambridge paper question.


## Build 03 — balancing a metre rule (automated checks passed)

The Open Laboratory now offers a third investigation: balancing a uniform metre rule on a virtual knife-edge pivot. Students add the stand, boss, pivot, rule, hanger and masses; create five typed support/load connections; vary the added mass from 50 g to 250 g; and record the balance-point position. The model uses a 0.120 kg uniform 1.00 m rule (centre at 0.500 m), a load at 0.850 m and a 1 mm rule resolution. It calculates the combined centre of mass and applies bounded deterministic repeat offsets. The results notebook includes added mass, rule mass and balance point, with CSV export fields for the same quantities.

The topology validator checks the exact supported stand → boss → pivot → rule → hanger → masses path. Missing support edges prevent measurement, and the model rejects a supplied invalid topology. Automated fake-DOM integration confirmed the complete setup, measurement, local save, slider update and results rendering. The existing Hooke and series-circuit integrations were also rerun. This is a constrained balance-point model, not a general static-equilibrium solver. Real-browser QA and export-download E2E remain release gates.

**Backward compatibility:** local-session migration now adds the new `moments` arrays without discarding pre-existing Hooke or circuit readings and connections from older version-1 local sessions.


## Build 03 — force equilibrium investigation

A fourth Open Laboratory investigation, **Equilibrium of forces**, uses a virtual force board, two 0–5 N force sensors, a central force ring, hanger and slotted masses. Students complete six typed connections, vary the left support angle from 25° to 55° while the right angle remains at 55°, and record both sensor tensions and the vertical resultant. Sensor display resolution is 0.01 N.

The model solves the two-dimensional static equilibrium equations for a 1.20 N downward load. It reports ideal and quantised sensor tensions plus horizontal and vertical residuals. Assumptions include massless connectors, ideal sensors and static equilibrium. The model is a two-support equilibrium case, not a general force-network solver.


## Build 03 — force equilibrium (automated checks passed)

The Open Laboratory now also includes **Equilibrium of forces**. Students assemble a force board, two 0–5 N force sensors, a force ring, hanger and slotted masses. Six typed connections are required, including both sensor mounts and both sensor-to-ring branches. The left support angle can be varied from 25° to 55° while the right support angle remains fixed at 55°. The load is 1.20 N downward.

The model solves the two-dimensional static equilibrium equations, reports both ideal and 0.01 N-quantised support tensions, and calculates vertical resultant plus horizontal and vertical equilibrium residuals. It assumes massless connectors, ideal sensors and static equilibrium. The operating range is explicitly bounded. This is a constrained two-support model, not a general force-network solver.

Automated checks verify horizontal and vertical equilibrium, angle sensitivity, sensor resolution and operating-range enforcement. The topology graph accepts the complete sensor/ring/load arrangement and rejects a missing sensor branch. Fake-DOM integration confirms apparatus assembly, control unlock, reading capture and results table columns. Real-browser QA and actual download verification remain release gates.


## Build 03 — filament-lamp I–V investigation

A fifth Open Laboratory investigation, **Filament lamp I–V**, uses the low-voltage cell, switch, rheostat, ammeter, voltmeter and filament lamp. The student changes the series rheostat from 0 Ω to 20 Ω and records lamp voltage, current and static resistance. The lamp's non-ohmic behaviour is represented by the empirical steady-state relationship V = I(8.0 + 30.0I²). The model solves the source/load equation including 0.35 Ω cell internal resistance. Instrument resolutions remain 0.1 mA and 1 mV.

The circuit graph validates the cell–switch–rheostat–ammeter–lamp loop and the voltmeter branch across the lamp. The model is an empirical teaching curve, not a filament-temperature simulation or a universal lamp law.


## Build 03 — two-branch parallel resistor network

A sixth investigation, **Parallel resistor network**, introduces two resistor branches connected through virtual split and return junctions. Students assemble a low-voltage cell, switch, rheostat, ammeter, voltmeter, two junctions and 15.0 Ω / 30.0 Ω branch resistors. The ammeter is placed before the split and the voltmeter spans the network. The model uses a 1.50 V source with 0.35 Ω internal resistance and a 0–20 Ω series rheostat. It calculates equivalent resistance, network voltage, total current and each branch current. The network obeys current conservation, I_total = I_A + I_B.

The topology validator explicitly checks that both branches connect the split and return junctions and that the voltmeter spans the complete network. This is a fixed two-branch arrangement, not an arbitrary circuit solver.


## Build 03 — live relationship graphs

Every Open Laboratory investigation displays a live SVG plot derived from its recorded readings. The graph configuration is experiment-specific: force against extension for Hooke's law; current against total resistance for the series circuit; balance point against added mass for the metre rule; both support tensions against angle for force equilibrium; current against lamp potential difference for the filament lamp; T² against length for the pendulum; and total/branch currents against rheostat resistance for the parallel network. Axes, tick labels, legends and measured points update after each reading. Hooke's law and the pendulum display least-squares straight-line fits with gradient/intercept summaries and derived k or g; the other five investigations display measured scatter without an inappropriate linear fit. The notebook remains the numerical record, and CSV/JSON export remains available.


## Build 03 — simple pendulum investigation

A seventh investigation, **Simple pendulum**, adds a light string, bob and stopwatch. Students vary length from 0.30 m to 0.70 m, time ten oscillations and record total time, period and period squared. The model uses T = 2π√(L/g), g = 9.81 m s⁻², 0.01 s total-time resolution and bounded deterministic timing scatter. It assumes a point bob, light inextensible string, small angular displacement and negligible damping. The live graph plots T² against length and displays a least-squares fit with gradient/intercept and a derived estimate of g.

## Build 03 — model repeatability and graph semantics

All enabled investigations now document their supported model ranges, instrument resolutions and repeat-reading behaviour. Electrical series, filament-lamp and parallel-network meter readings include bounded deterministic offsets before display quantisation. The parallel network's branch currents are calculated from the model; only the total current and network potential difference are meter readings. The live graph labels these branch series as calculated, and the results notebook keeps measured and derived quantities distinguishable.


## Build 04 — source-level hardening follow-up

The parallel-network readings now preserve current conservation in the recorded dataset. The ammeter is the only current meter in the setup; calculated branch currents are split from its displayed total using the two branch conductances. Ideal branch-current values remain available separately in the model result. This avoids presenting independently rounded or model-only branch values as though they were separate meter readings.

Saved-session recovery now filters reading rows against the numeric fields required by each investigation, drops malformed rows, caps retained rows at 5,000 per investigation, removes duplicate apparatus IDs and rejects null/invalid saved connections. This is defensive recovery logic; refresh and corrupted-storage behaviour still require real-browser verification.

The duplicate moments CSV-export condition has been removed. All seven JavaScript modules pass a fresh V8 syntax-parse check after these changes. This is a source-level check, not a substitute for executing the models in a browser or verifying downloaded files.


## Build 04 — seven-investigation integration verification (fake DOM)

A fresh isolated JavaScript harness loaded all seven modules and executed the model, typed-connection, topology, geometry and placement self-checks; every returned check was true. Each of the seven investigations was then assembled with its full required apparatus and typed relationships, unlocked, and used to record a reading. The harness confirmed that the results table and live graph rendered for each investigation, CSV output contained a header and data row, and JSON output parsed with the session payload.

The same harness reinitialised the application from local session storage and confirmed that readings for all seven investigations survived. A deliberately corrupted session was then loaded: duplicate apparatus IDs, a null connection and a malformed reading were removed while the valid reading was retained. A separate interaction pass verified that all seven experiment sliders update their state and that the series, lamp and parallel switches toggle correctly.

This is automated fake-DOM integration, not real-browser acceptance. It does not verify native download dialogs/files, actual mobile touch behaviour, visual layout, screen-reader output or browser console/network behaviour.


## Build 04 — full apparatus and feature audit (2026-12-03)

The current apparatus catalogue contains 29 entries: 25 unique apparatus IDs are used by the seven active investigations, three items (Newton meter, digital balance and thermometer) are marked as planned, and connecting leads are represented by typed workbench links. All 25 required IDs exist with no duplicate IDs; all 45 required typed connection definitions pass port-compatibility checks. Each experiment now shows only its relevant apparatus plus planned/integrated reference entries. Unrelated apparatus is rejected by the constrained setup validator. The 12-slot workbench layout supports the largest current setups without reusing default positions.

Model validation now rejects non-finite values and invalid repeat indices, and all electrical models follow the topology's open/closed-loop state. Repeat scatter is indexed per experiment. Saved legacy electrical sessions are migrated to the current apparatus requirements while retaining readings. If local storage is unavailable, the interface reports that state and points to JSON export.

The graph behaviour has also been upgraded: Hooke's law and the pendulum display least-squares straight-line fits, gradient/intercept with units, and derived spring constant or gravitational field strength. Other investigations use measured scatter points without an inappropriate straight-line fit. Five-setting integration tests estimated k = 24.76 N m⁻¹ and g = 9.793 m s⁻² against model values 25.0 N m⁻¹ and 9.81 m s⁻².

**QA evidence:** see [QA_REPORT.md](QA_REPORT.md). Seven JavaScript modules parse; all 92 module self-checks pass (48 model, 11 connection, 19 topology, 7 geometry, 7 placement). Fake-DOM integration covers all seven setups, sliders, switches, measurements, tables, graphs, CSV/JSON payloads, local persistence, malformed-session recovery, legacy migration, drag/keyboard movement, rotation, removal and save-unavailable feedback. Native browser downloads and real-browser/mobile/accessibility/console/network testing are still open release gates. This Build 04 graph analysis supersedes the earlier Build 03 notes that described the graph as points joined without regression.
