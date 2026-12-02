# Phase 3 Validation Record

**Branch:** `physics/p3-phase-3-force-equilibrium`  
**Scope:** New Phase 3 practical work under `physics/practical/` only.  
**Validation date:** 2 December 2026.

## Implemented

- Lab 003 — Equilibrium of Forces.
- Lab 004 — Principle of Moments.
- Lab 005 — Flow Through a Tube.
- Lab 006 — LDR Response to Distance.
- Searchable selected Paper 3 context catalogue covering 29 Q1/Q2 context pairs from 2024–2026.
- Updated Practical Lab navigation and phase documentation.

## Lab 006 model specification

- Six source distances: 10, 15, 20, 25, 30 and 35 cm.
- Three deterministic voltmeter readings per distance (18 readings total).
- 5.00 V virtual supply and 1.00 kΩ series resistor; voltage measured across the LDR.
- Educational model: (R_{LDR}=700+2.40d^2) Ω, with (d) in cm.
- Student calculates resistance from the divider equation, processes means and half-ranges, and plots mean resistance against (d^2).
- The LDR relationship is explicitly described as a simplified calibrated teaching model, not a universal LDR law.
- Ambient illumination, source output/orientation and point-source assumptions are discussed as controls/limitations.
- Local progress uses a lab-specific key; CSV and JSON exports are included.

## Automated/static checks performed before Lab 006

- Force-equilibrium, moments-balance and tube-flow model test suites executed; all passed.
- JavaScript syntax parsing passed for the three lab workflows, their model files/tests and the catalogue script.
- New lab pages checked for duplicate HTML IDs and missing static JavaScript selectors; none found.
- Catalogue DOM behaviour checked with a lightweight test harness:
  - 29 context cards render.
  - Q1 filter hides Q2 descriptions.
  - Q2 filter hides Q1 descriptions.
  - Search and session filtering operate.
  - Related links resolve to the three relevant StudyHub labs.
- Navigation checked for the five guided lab entries and the catalogue page.
- Git comparison confirmed the prior Phase 3 changes were under `physics/practical/`.

## Lab 006 validation status

- Model test file added: `labs/ldr-distance/model.test.js`.
- Model and browser workflow have not yet been executed in a local browser/runtime after the latest commits.
- HTML selector/ID audit, responsive visual QA, keyboard/accessibility review, localStorage refresh test and CSV/JSON download E2E test remain outstanding.
- Full regression comparison against `main` must be rerun after this addition.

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
