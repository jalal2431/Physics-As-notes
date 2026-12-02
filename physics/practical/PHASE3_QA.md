# Phase 3 Validation Record

**Branch:** `physics/p3-phase-3-force-equilibrium`  
**Scope:** New Phase 3 practical work under `physics/practical/` only.  
**Validation date:** 2 December 2026.

## Implemented

- Lab 003 — Equilibrium of Forces.
- Lab 004 — Principle of Moments.
- Lab 005 — Flow Through a Tube.
- Searchable selected Paper 3 context catalogue covering 29 Q1/Q2 context pairs from 2024–2026.
- Updated Practical Lab navigation and phase documentation.

## Automated/static checks performed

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
- Git comparison confirms all Phase 3 changes are under `physics/practical/`; no root homepage, P1/P2, Maths, CS or Supabase files are changed.

## Not yet performed

- Full browser runtime testing in a real browser.
- Desktop and mobile visual QA.
- End-to-end testing of localStorage persistence after refresh.
- End-to-end CSV and JSON download verification.
- Accessibility review with keyboard and screen reader.
- Live Vercel preview and production deployment verification.

These are release gates. Passing model/static tests does not establish that the complete interface works in every browser.

## Model and content caveats

- All three investigations use deterministic virtual readings. Their assumptions and limitations are documented in each lab's `MODEL.md`.
- The flow-through-a-tube model is a simplified teaching approximation; it is not a general fluid-dynamics simulation.
- Written-response feedback is an indicative checklist, not Cambridge examiner-equivalent marking.
- The context catalogue is selected and non-exhaustive. Its 2024–2026 topic summaries are based on a third-party research index and must be checked against official Cambridge papers before being treated as definitive metadata.
- No Cambridge question-paper wording, diagrams or mark schemes are reproduced.
