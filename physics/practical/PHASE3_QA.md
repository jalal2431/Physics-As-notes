# Phase 3 Validation Record

**Branch:** `physics/p3-phase-3-force-equilibrium`  
**Scope:** New Phase 3 practical work under `physics/practical/` only.  
**Validation date:** 3 December 2026.

## Implemented

- Lab 003 — Equilibrium of Forces.
- Lab 004 — Principle of Moments.
- Lab 005 — Flow Through a Tube.
- Lab 006 — LDR Response to Distance.
- Lab 007 — Torsional Oscillations.
- Lab 008 — Mass–Spring Systems in Series and Parallel.
- Lab 009 — Simple Pendulum.
- Lab 010 — EMF and Internal Resistance.
- Lab 011 — Filament Lamp I–V Characteristic.
- Lab 012 — Stability and Toppling.
- Lab 013 — Specific Heat Capacity.
- Lab 014 — Young Modulus.
- Lab 015 — Focal Length of a Converging Lens.
- Searchable selected Paper 3 context catalogue covering 29 Q1/Q2 context pairs from 2024–2026.
- Updated Practical Lab navigation and phase documentation.

## Lab 014 model specification

- Original virtual tensile-extension investigation; wire length 1.50 m, diameter 0.200 mm, area πd²/4, reference Young modulus 2.00 × 10¹¹ Pa.
- Five forces from 0.5 N to 2.5 N, three extension readings per force (15 readings); display resolution 0.01 mm.
- Students plot mean extension against force. Gradient = L/(AY), hence Y = L/(A × gradient).
- Linear-elastic, uniform-wire and constant-diameter assumptions are documented. Diameter uncertainty is highlighted because area depends on d².

## Lab 014 validation status

- Model, test and workflow JavaScript syntax passed parsing.
- Deterministic dataset regression estimates Young modulus to within 0.6% of the configured 2.00 × 10¹¹ Pa.
- Static HTML/selector audit: 26 IDs, no duplicates and no missing selectors.
- Browser interaction, mobile layout, localStorage refresh, CSV/JSON end-to-end and accessibility remain unverified.

## Lab 015 model specification

- Original virtual thin-lens investigation with reference focal length 0.150 m and five object distances from 0.200 m to 0.400 m.
- Three image-distance readings per object distance (15 readings); all object distances exceed focal length and produce real images.
- Students plot 1/v against 1/u. Ideal gradient = −1 and vertical intercept = 1/f; focal length = reciprocal of intercept.
- Thin-lens/paraxial assumptions, alignment, image-focus judgement and distance zero/parallax limitations are documented.

## Lab 015 validation status

- Model, test and workflow JavaScript syntax passed parsing.
- Deterministic regression returns gradient −1.000 and focal length 0.1500 m against configured 0.1500 m.
- Static HTML/selector audit: 26 IDs, no duplicates and no missing selectors.
- Browser interaction, mobile layout, localStorage refresh, CSV/JSON end-to-end and accessibility remain unverified.

## Lab 013 model specification

- Original electrical-heating investigation with a 0.200 kg block, 10.0 Ω constant-resistance heater, 60 s heating interval and five voltage settings from 4 V to 8 V.
- Three final-temperature readings per setting (15 readings total), with 0.1 °C display resolution.
- Electrical energy E = V²t/R; temperature rise ΔT = mean final temperature − initial temperature.
- Students plot E against ΔT. Gradient = mc, so c = gradient/m. Reference c = 900 J kg⁻¹ K⁻¹.
- Ideal model neglects heat losses, internal temperature gradients and uncertainty in voltage, resistance and time; these are explicit evaluation points.

## Lab 013 validation status

- Model, test and workflow JavaScript source passed syntax parsing.
- Deterministic model calculation gives a regression gradient of 180.0 J K⁻¹ and intercept approximately zero; dividing by 0.200 kg recovers 900 J kg⁻¹ K⁻¹.
- Static HTML/JavaScript selector audit checked 30 HTML IDs and 28 selector references: no duplicate IDs and no missing selectors.
- Browser runtime, persistence after refresh, download end-to-end, responsive layout and accessibility remain unverified.

## Lab 012 model specification

- Original stability investigation with fixed base width 0.100 m and five centre-of-mass heights from 0.080 m to 0.160 m.
- Three deterministic critical-angle readings per height (15 readings total), displayed to 0.1°.
- Toppling model: tan(θc) = b/h. Students plot tan(θc) against 1/h; the gradient estimates the base half-width b = 0.0500 m.
- Static-friction coefficient is configured as 0.80. The sliding threshold is approximately 38.7°, above the largest toppling threshold in the selected range, so toppling occurs first in this model.
- Assumptions, repeat half-range, deterministic offsets and real-world limitations are documented in MODEL.md.

## Lab 012 validation status

- `node --check` passed for the model and test files; `node model.test.js` passed all assertions against a local copy of the committed sources.
- The deterministic regression returned gradient 0.0498689 m and intercept 0.0015623, recovering the configured 0.0500 m base half-width within 0.3%.
- Sliding threshold is 38.6598°; the highest ideal toppling threshold is approximately 32.0°, so toppling precedes sliding for all configured heights.
- Static HTML/JavaScript selector audit checked 31 HTML IDs and 29 selector references: no duplicate IDs and no missing selectors.
- The model, test and lab workflow JavaScript sources passed syntax parsing. Browser runtime and real interaction have not yet been verified.
- Browser interaction, responsive layout, localStorage refresh, CSV/JSON download and accessibility checks remain outstanding.

## Lab 011 model specification

- Original non-ohmic filament-lamp investigation; not attributed to a specific Cambridge question.
- Ten voltage settings from 0.5 V to 5.0 V in 0.5 V increments; three current readings per setting (30 readings).
- Simplified steady-state model: V = I(R₀ + aI²), with R₀ = 5.0 Ω and a = 30.0 Ω A⁻². Current is solved numerically by bisection.
- Students calculate mean current, static resistance V/I, plot I against V, estimate a tangent gradient and calculate dynamic resistance as 1/(dI/dV).
- Model explicitly distinguishes static from dynamic resistance. Thermal transients, explicit filament temperature, supply internal resistance, lead resistance and meter loading are omitted.
- Current display resolution is 0.001 A; deterministic offsets are fixed teaching values rather than random measurement noise.

## Lab 011 validation status

- `node --check` passed for `model.js` and `model.test.js`; `node model.test.js` passed all assertions for the implicit V–I relation, monotonicity, increasing static resistance, deterministic readings, processing, tangent gradients and invalid inputs.
- The deterministic readings produce mean static resistance increasing from approximately 5.26 Ω at 0.5 V to 11.09 Ω at 5.0 V.
- The model tangent gradient decreases from approximately 0.1314 A V⁻¹ at 1.0 V to 0.0430 A V⁻¹ at 5.0 V, consistent with the curve becoming less steep as the filament heats.
- The test was run against a local copy of the exact committed model and test sources. Lab page JavaScript syntax and browser runtime remain unverified.
- Browser interaction, responsive layout, persistence refresh, CSV/JSON download and accessibility checks remain outstanding.

## Lab 010 model specification

- Ideal cell configured with emf E = 1.50 V and internal resistance r = 2.00 Ω.
- Five external load resistances: 2, 3, 4, 6 and 10 Ω.
- Three paired terminal-voltage/current readings per load (15 pairs total); display resolutions are 0.01 V and 0.001 A.
- Students calculate mean V and I, plot terminal voltage V against current I, estimate gradient/intercept, then recover r = −gradient and E = intercept.
- Deterministic offsets are fixed teaching values, not a statistical model of a real cell. Repeat half-ranges for V and I are shown separately.
- Model assumptions and limitations include constant emf/internal resistance, ideal resistive load, and neglected polarisation, heating, meter loading and lead/contact resistance.
- The investigation is original StudyHub content and is not attributed to a particular Cambridge paper.

## Lab 010 validation status

- The model equations were independently checked against the configured ideal cell values.
- The Node-executed deterministic dataset gives a least-squares gradient of approximately −2.0095 V A⁻¹ and intercept 1.5036 V, recovering r ≈ 2.0095 Ω and E ≈ 1.5036 V.
- `node --check` passed for `model.js` and `model.test.js`; `node model.test.js` passed all assertions for paired readings, processing, regression, parameter recovery, point tolerances and invalid inputs.
- Static syntax, HTML-selector, browser interaction, localStorage refresh and CSV/JSON end-to-end checks remain outstanding.

## Lab 006 model specification

- Six source distances: 10, 15, 20, 25, 30 and 35 cm.
- Three deterministic voltmeter readings per distance (18 readings total).
- 5.00 V virtual supply and 1.00 kΩ series resistor; voltage measured across the LDR.
- Educational model: (R_{LDR}=700+2.40d^2) Ω, with (d) in cm.
- Student calculates resistance from the divider equation, processes means and half-ranges, and plots mean resistance against (d^2).
- The LDR relationship is explicitly described as a simplified calibrated teaching model, not a universal LDR law.
- Ambient illumination, source output/orientation and point-source assumptions are discussed as controls/limitations.
- Local progress uses a lab-specific key; CSV and JSON exports are included.

## Automated/static checks performed for Labs 003–005 and catalogue

- Force-equilibrium, moments-balance and tube-flow model test suites executed; all passed.
- JavaScript syntax parsing passed for the three lab workflows, their model files/tests and the catalogue script.
- New lab pages checked for duplicate HTML IDs and missing static JavaScript selectors; none found.
- Catalogue JavaScript syntax checked after adding the 2025/32 Q1 cross-link to Lab 006; the selected context now points directly to the LDR investigation. Earlier catalogue DOM behaviour was checked with a lightweight test harness:
  - 29 context cards render.
  - Q1 filter hides Q2 descriptions.
  - Q2 filter hides Q1 descriptions.
  - Search and session filtering operate.
  - Related links resolve to the relevant StudyHub labs; the series/parallel context now links to Lab 008.
- Practical Lab navigation now lists fifteen guided lab entries and the context catalogue; Lab 006 is linked directly from its May/June 2025 variant 32 context card.
- Git comparison confirmed the prior Phase 3 changes were under `physics/practical/`.

## Lab 009 model specification

- Ideal simple pendulum with configured g = 9.81 m s⁻².
- Five lengths: 0.30, 0.40, 0.50, 0.60 and 0.70 m.
- Three deterministic timings of ten oscillations per length (15 readings).
- Students calculate mean time, period and T²; plot T² against L; estimate g = 4π²/gradient.
- Small-angle approximation, point-like bob, light inextensible string, fixed pivot and negligible damping are documented assumptions.
- Original StudyHub investigation; not claimed to reproduce a specific Cambridge question.

## Lab 009 validation status

- Deterministic model checks passed across all five lengths.
- Regression recovered g = 9.816 m s⁻² against configured 9.81 m s⁻² (relative difference about 0.07%).
- Lab JavaScript syntax and static selector audit passed; no missing selectors or duplicate IDs.
- Browser interaction, persistence refresh and export E2E remain unverified.

## Lab 008 model specification

- Two identical ideal springs, each configured at 18.0 N m⁻¹.
- Three arrangements: single (18.0 N m⁻¹), series (9.0 N m⁻¹) and parallel (36.0 N m⁻¹).
- Five suspended masses: 0.100–0.300 kg.
- Three deterministic timings of ten oscillations per mass and arrangement (45 readings).
- Students calculate mean time, period and T²; plot T² against mass for each arrangement; recover effective spring constants from gradients.
- Assumptions include identical massless springs, Hooke’s law, small oscillations and negligible damping.
- Inspired by broad 9702/31 October/November 2025 Q1 context metadata; no Cambridge question content is reproduced.

## Lab 008 validation status

- Physical model and 45-reading design documented.
- Deterministic model checks passed for all three arrangements; regression recovered each effective spring constant within 0.2% of its configured value.
- Lab JavaScript and catalogue JavaScript syntax checks passed.
- Static audit checked 32 HTML IDs and 29 JavaScript ID selectors: no duplicate IDs and no missing selectors.
- Real-browser interaction, localStorage refresh persistence and CSV/JSON download E2E remain unverified.
- Browser/mobile, persistence and export end-to-end checks remain release gates.

## Lab 007 validation status

- Model and lab JavaScript passed syntax compilation.
- `model.test.js` executed successfully, covering deterministic timings, repeated-data processing, graph regression, torsion-constant/intercept recovery and invalid inputs.
- Static selector audit found no missing HTML IDs and no duplicate IDs (40 JavaScript selector references).
- Responsive visual QA, localStorage refresh test, graph interaction, CSV/JSON download E2E and keyboard/accessibility review remain outstanding for Lab 007.

## Current Phase 3 regression run

- Re-executed the five earlier Phase 3 model test suites (Labs 003–007) on the current branch: force equilibrium, moments, tube flow, LDR distance and torsional oscillations; all passed.
- Recompiled all four lab workflows and model scripts for JavaScript syntax; all passed.
- Lab 006 static HTML/JavaScript ID audit passed with no missing IDs or duplicate IDs.
- Lab 007 static HTML/JavaScript ID audit passed: 40 selector references, no missing IDs and no duplicate IDs.
- Lab 007's deterministic data recovered κ = 0.003998 N m rad⁻¹ and I₀ = 9.993 × 10⁻⁵ kg m², close to configured values 0.0040 N m rad⁻¹ and 1.00 × 10⁻⁴ kg m².

## Lab 006 validation status

- `model.test.js` was executed in an isolated JavaScript runtime; all assertions passed.
- `model.js` and `lab.js` passed JavaScript syntax compilation.
- The six-distance dataset produced 18 valid voltage readings; processed regression returned gradient 2.3885 Ω cm⁻² and intercept 703.5 Ω, close to configured values 2.40 Ω cm⁻² and 700 Ω.
- Static selector audit found no referenced IDs missing from the HTML and no duplicate HTML IDs (36 JavaScript ID references checked).
- Local progress restoration now validates saved distance arrays, reading ranges and plotted-point IDs before accepting stored data; malformed storage falls back to a clean state.
- Responsive visual QA, keyboard/accessibility review, localStorage refresh test and CSV/JSON download E2E test remain outstanding.
- The latest Git comparison against `main` reports 86 changed files, all under `physics/practical/`; no files outside the practical workspace are changed. The ahead/behind count is intentionally omitted because each documentation update adds another commit to this branch.

## Release gates still outstanding

- Full browser runtime testing in a real browser.
- Desktop and mobile visual QA.
- End-to-end testing of localStorage persistence after refresh.
- End-to-end CSV and JSON download verification.
- Accessibility review with keyboard and screen reader.
- Live Vercel preview and production deployment verification.

Passing model/static tests does not establish that the complete interface works in every browser.

## Model and content caveats

- All investigations use deterministic virtual readings. Their assumptions and limitations are documented in each lab's `MODEL.md`.
- The flow-through-a-tube model is a simplified teaching approximation; it is not a general fluid-dynamics simulation.
- The LDR distance model uses a deliberately simplified calibrated (R propto d^2) relationship; real LDR response depends on sensor and illumination characteristics.
- Written-response feedback is an indicative checklist, not Cambridge examiner-equivalent marking.
- The context catalogue is selected and non-exhaustive. Its 2024–2026 topic summaries are based on a third-party research index and must be checked against official Cambridge papers before being treated as definitive metadata.
- No Cambridge question-paper wording, diagrams or mark schemes are reproduced.
