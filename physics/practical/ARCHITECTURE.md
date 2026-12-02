# Practical Lab Technical Architecture

## 1. Product boundary

The Practical Lab is a self-contained application area under `physics/practical/`. It must not become a replacement for the existing P1/P2 syllabus hub.

The current Physics hub is a large single-page HTML application containing its own navigation, chapter data, progress, practice and account integration. Keep its current experience intact. The Phase 1 Physics selector should be an additive entry screen in the Physics area:

- **P1 & P2 Syllabus** opens the existing Physics hub.
- **Paper 3 Practical Lab** opens `physics/practical/index.html`.

The root StudyHub homepage is explicitly out of scope. Its existing Physics link should continue to enter the Physics area without any homepage layout or content changes.

## 2. Proposed directory layout

```text
physics/
  index.html                  # Existing P1/P2 hub; Phase 1 adds the Physics choice gate here
  practical/
    index.html                # Practical Lab standalone landing
    styles.css                # Scoped visual system
    app.js                    # Navigation and application state
    data/
      skills.js               # Skills Academy content
      instruments.js          # Instrument definitions and reading rules
      rubrics.js              # Feedback criteria and marking guidance
    academy/
      measurement.js
      technique.js
      tables.js
      graphs.js
      uncertainty.js
      analysis.js
      evaluation.js
    labs/
      spring-oscillation/
        model.js
        view.js
        assessment.js
    open-lab/
      apparatus/
      models/
    notebook/
      notebook.js
    tests/
      content-checks.js
      model-checks.js
```

The exact file split can be adjusted during implementation if the existing static-site deployment favours fewer files. Avoid unnecessary frameworks or dependencies; match the repository's current HTML/CSS/JavaScript approach.

## 3. Application navigation

- Overview
- Skills Academy
- Past Paper Labs
- Open Laboratory
- Apparatus Library
- Lab Notebook
- My Progress

The Phase 1 shell may show later areas as clearly labelled planned/coming soon, but must not make inert controls look operational.

## 4. Skills Academy modules

Each module follows a consistent learning loop:

1. Short explanation with a clear learning objective.
2. Worked example.
3. Interactive demonstration or trainer.
4. Guided practice.
5. Exam-style challenge.
6. Feedback explaining the principle and the error.
7. Completion state.

Initial modules:
- Measurement and instruments
- Experimental technique
- Tables and precision
- Graph plotting
- Gradient, intercept and tangent
- Uncertainty
- Analysis and conclusions
- Limitations and improvements

## 5. Simulation model principles

- Use explicit scientific relationships and documented assumptions.
- Instrument resolution must be modelled.
- Measurement variation must be plausible and bounded by the model.
- Keep the physical model separate from its user interface.
- Allow deterministic/reproducible data sets for assessment and bug reproduction.
- Do not use arbitrary random numbers that do not correspond to a physical measurement process.
- Store raw readings separately from derived values.
- Ensure displayed readings, tables, graph points and calculated answers all derive from the same data.
- Explain ideal values versus measured values.
- A student must be able to repeat a run and understand what changed.

## 6. Graphing and assessment architecture

Graphing should support:
- Axis selection and quantity/unit labels.
- Scale and range selection.
- Point plotting and adjustment.
- Best-fit line/curve.
- Gradient and intercept.
- Tangent for a curve.
- Anomaly identification.
- Assessment checks for common errors.

Feedback types:
- Exact validation for numeric/instrument/table fields.
- Rule-based validation for graph properties.
- Rubric-guided feedback for open written conclusions and evaluations.

Open responses should be described as indicative feedback, not guaranteed examiner-equivalent marking. Retain the student's response and show why a suggested improvement is stronger.

## 7. Data and persistence

Phase 1 should work without any database migration. Use local progress first, with a clear export/import backup route if needed.

Potential future additive tables, only after a separate schema/RLS review:
- `physics_practical_progress`
- `physics_practical_sessions`
- `physics_practical_notebooks`

Do not alter existing Physics tables, chapter identifiers, shared auth, Maths tables, CS tables or account configuration. Practical identifiers must be separate from existing Physics IDs (`u`, `kin`, `dyn`, `stat`, `wep`).

If cloud persistence is later approved:
- Use authenticated user ownership via `auth.uid()`.
- Enable RLS on every exposed table.
- Provide explicit SELECT/INSERT/UPDATE/DELETE policies as required.
- UPDATE policies must include both USING and WITH CHECK ownership predicates.
- Never use user-editable user metadata for authorization.
- Never expose service-role credentials in browser code.
- Verify policies with tests for own-user access and cross-user denial.

## 8. First complete virtual lab

Recommended first lab: **spring oscillations**.

It provides a coherent progression through:
- apparatus and safe setup visualisation,
- measurement of time for multiple oscillations,
- repeated readings,
- calculation of period,
- data table,
- graph,
- gradient/relationship analysis,
- conclusion and evaluation.

Keep it a virtual model. Do not require the student to construct or load physical apparatus.

## 9. Quality and accessibility

- Responsive layout for desktop, tablet and mobile.
- Keyboard-accessible controls and visible focus.
- Clear labels, units and feedback.
- Avoid colour-only status communication.
- Keep graph values available in a readable table.
- Validate HTML structure, JavaScript syntax, internal links and unique IDs.
- Test model invariants and reproducibility.
- Test the two Physics entry routes.
- Confirm existing P1/P2 chapter links and progress behaviours remain unchanged.
- Do not claim visual/browser testing unless actually performed in a browser.

## 10. Phase 4 — Open Laboratory architecture

Phase 4 is an additive application area under `physics/practical/open-lab/`. It must not rewrite the Skills Academy or guided-lab implementations.

Build 01 files:
- `apparatus.js`: syllabus-mapped apparatus metadata and experiment requirements.
- `models.js`: pure, deterministic physics functions with explicit parameters and self-checks.
- `connections.js`: typed virtual port definitions, compatibility checks and required relationship validation.
- `placement.js`: normalized workbench coordinates, bounds, grid snapping, rotation and placement state helpers.
- `open-lab.js`: apparatus selection, workbench state, connection checks, variable controls, readings, local save and export.
- `open-lab.css`: scoped responsive presentation.
- `README.md`: model assumptions, current capabilities, limitations and next build targets.

### Simulation boundaries
- Model values are authoritative; the UI must not fabricate readings.
- Instrument resolution is applied before values are shown or recorded.
- Repeated-reading variation must be bounded, documented and reproducible.
- Keep raw instrument readings separate from any future derived calculations.
- The first spring model uses F = mg and x = F/k in its stated linear range.
- The first electrical model uses a low-voltage DC series circuit, internal resistance and explicit meter resolutions.
- The workbench unlocks readings only when the selected experiment's required virtual apparatus is present and the required apparatus relationships have been created.
- All manipulation is virtual. Do not present the schematic as a guide for physical assembly.

### Future reusable interaction engine
The current workbench includes typed apparatus ports, compatibility validation, pointer/touch and keyboard repositioning, 5% grid snapping, quarter-turn icon rotation, collision-aware placement and port-anchored SVG relationship lines. These lines visualise saved relationships only; they are not freeform wire routing or a physical cable simulation. Constrained topology validators cover the supported series, lamp and fixed parallel electrical models plus the supported mechanical support graphs. The system is not a general circuit solver or general mechanical constraint solver.

### Persistence
Build 01 uses only `studyhub.physics.openlab.v1` in browser localStorage. It does not access or alter Phase 1 progress, existing subject progress, authentication or Supabase. Cloud notebook work remains Phase 5 and requires a separate schema/RLS design and explicit approval.

### Phase 4 acceptance gates
- Deterministic model checks cover known physical cases and meter quantisation.
- Changing a control updates live outputs before a reading is stored.
- Invalid/incomplete apparatus does not permit measurements.
- CSV and JSON exports match the visible recorded readings.
- Local session survives refresh and reset is isolated to Open Laboratory.
- Desktop, mobile, keyboard and accessibility checks are performed in a real browser before release.

## 11. Explicit non-goals for Phase 1

- No homepage redesign or homepage code changes.
- No rewrite of existing P1/P2 content.
- No changes to Maths or CS.
- No Supabase migration or auth changes.
- No exhaustive past-paper catalogue.
- No claim that Paper 5 planning is part of Paper 3.
- No full Open Laboratory before the Skills Academy and first guided lab foundations are sound.


## Phase 4 Build 02 — circuit topology graph

`open-lab/topology.js` converts saved typed-port connections into a terminal graph. Wire edges come from the student's connection records; internal conductive edges represent the switch, rheostat, ammeter and fixed resistor. Breadth-first path validation checks the supported series path between the cell terminals. A separate probe check verifies that the voltmeter spans the fixed resistor with the expected polarity.

The UI passes the validation result into the electrical models, so live readings and recorded data are gated by the graph rather than by the switch toggle alone. An open switch is a valid configured experiment with no conducting loop and therefore zero current. The series graph is limited to one series path and one voltmeter across the fixed resistor; lamp and parallel validators each enforce their own supported topology. Individual connecting leads are represented by typed graph edges and are not a separate required bench item.


## Phase 4 Build 02 — visual port geometry and collision handling

`open-lab/geometry.js` maps each supported apparatus port to a visual anchor on its workbench card. The SVG relationship layer uses those anchors to draw curved connections between the selected ports. `placement.js` now provides a dimension-aware nearest-free-grid placement helper used by pointer and keyboard repositioning. It approximates each card as a rectangle with a small clearance gap. This prevents ordinary card overlap but does not simulate physical apparatus geometry or cable routing.


## Phase 4 Build 02 — mechanical support graph

The topology module now has a second graph validator for the spring-extension investigation. It checks the connected support path from the stand through the boss, spring and hanger to the load, plus the separate metre-rule support. The Hooke's-law UI passes this validation into the model before recording a measurement. Mechanical connectivity is represented as a constrained support graph; no force equilibrium or general rigid-body constraint solver is implied.


## Build 03 — moments investigation

The Open Laboratory now includes a second mechanics model: a uniform metre rule supported by a virtual knife-edge pivot with an added load at a fixed position. A typed-port support graph validates the stand/boss/pivot/rule/load path. The model calculates the combined centre-of-mass position and quantises the measured balance point to the metre-rule resolution. Repeated readings include a bounded deterministic reading offset. The model does not claim to solve arbitrary static-equilibrium systems.


## Build 03 — balancing a metre rule

The third Open Laboratory experiment is registered in the same experiment catalogue and reuses the typed apparatus, port, placement and results infrastructure. `momentsBalance` computes the combined centre-of-mass position for a uniform metre rule and a point load at a fixed position. The UI records the 1 mm-quantised balance point separately from the ideal model value. `validateMoments` requires the six apparatus items and the five exact typed relationships, then confirms the support path in the graph. Existing local sessions are migrated additively so adding the new experiment does not erase previous Hooke/circuit records.


## Build 03 — two-support force equilibrium

`forceBalance` is a constrained two-dimensional static equilibrium model. It solves the two support tensions for a fixed downward load and user-adjustable left angle, with a fixed right angle. Both force sensors are quantised to 0.01 N and deterministic bounded offsets are applied to repeat readings. A topology validator requires both sensor mounts, both sensor-to-ring connections and the ring-to-hanger-to-load path. It is not a general force-network solver.


## Build 03 — force-equilibrium investigation

`forceBalance` solves a two-dimensional static equilibrium case with a 1.20 N downward load, a fixed 55° right support and a student-adjustable 25°–55° left support. The two sensor outputs are quantised to 0.01 N after deterministic bounded offsets. The model reports horizontal residual and vertical resultant so students can compare measured values with equilibrium. `validateForceBalance` checks the six required apparatus items, all six exact typed connections and a connected board/sensor/ring/load graph. Model bounds reflect the 0–5 N sensors and supported angle interval. Arbitrary force networks and general vector-equilibrium solving are not supported.


## Build 03 — filament-lamp non-ohmic model

`filamentLamp` solves the source/load operating point by bounded bisection for a series circuit containing cell internal resistance, a variable rheostat and an empirical filament-lamp characteristic. The characteristic is V_lamp = I(8.0 + 30.0I²), so static resistance increases with current. The meter outputs are quantised to 0.1 mA and 1 mV. `validateLamp` checks the complete supported series path and the voltmeter's parallel measurement branch. This is a constrained single-lamp model; it does not model filament temperature or arbitrary circuits.


## Build 03 — constrained parallel network

`parallelCircuit` calculates the equivalent resistance of two fixed parallel branches, includes cell internal resistance and a series rheostat, and derives network voltage and total current. The ammeter measures total current before the split; branch currents are calculated from that displayed total using the branch conductance ratio so the recorded values preserve current conservation. `validateParallel` checks both branch paths independently, the source path and the voltmeter connection across the network. Junction nodes are represented as shared virtual terminals in the topology graph. The solver supports this fixed two-branch arrangement only; it is not a general network solver.


## Build 03 — live plotting layer

`graphPanel()` maps each experiment's stored reading schema into one x variable and one or more y series. It derives padded axis ranges and four grid intervals and renders a responsive SVG scatter plot. Hooke's law and the simple pendulum display a least-squares straight-line fit when at least two distinct x-values are available, with gradient, intercept and the derived spring constant or gravitational field strength. The other experiments retain scatter points without a straight-line fit because their displayed relationships are not treated as linear. No uncertainty analysis is claimed. All plotted values originate from the recorded session data.


## Build 03 — repeatability and measured/derived separation

Electrical meter models apply bounded deterministic offsets before quantisation to their stated resolutions. In the parallel model, total current and network voltage are simulated meter readings. The two branch currents are calculated from the displayed total current using the branch conductance ratio, preserving current conservation in the recorded dataset; they are not represented as separate meter readings. Ideal branch currents remain available separately in the model result. UI labels, graph legends, tables and CSV fields distinguish calculated branch currents from measured total current.


## Build 03 — simple pendulum

`simplePendulum` models the small-angle period T = 2π√(L/g) for lengths from 0.30 m to 0.70 m. It simulates timing ten oscillations, quantises total time to 0.01 s and applies bounded deterministic repeat scatter. The UI derives period and T² from the recorded total time. The support validator requires the stand/boss/string/bob path and a separately supported metre rule. The model assumes a point bob, light inextensible string, small angular displacement and negligible damping; it is not a nonlinear pendulum or damping simulation.
