# Cambridge AS Physics 9702 Paper 3 Practical Lab

**Status:** Phases 0–2 are merged into main. Phase 3 is in development; Labs 003–015, including force equilibrium, moments, tube flow, LDR response, torsional oscillations, spring combinations, a simple pendulum, EMF/internal resistance, the filament-lamp I–V characteristic, stability/toppling, specific heat capacity, Young modulus and converging-lens focal length are original virtual investigations. A searchable, selected 2024–2026 Paper 3 context catalogue is also in development. Live preview/browser QA and release verification remain pending.  
**Target syllabus:** Cambridge International AS & A Level Physics 9702, 2025–2027.  
**Target exam window:** May/June 2027.

## Purpose

Build a standalone, interactive Paper 3 practical-skills learning environment inside StudyHub. It will teach the practical and data-handling skills Cambridge assesses, then let students practise them in realistic virtual experiments.

This is a distinct learning area from the existing Physics P1/P2 syllabus hub. Paper 3 is Advanced Practical Skills; it must not be confused with Paper 5 Planning, Analysis and Evaluation.

## Entry and navigation decision

The **main StudyHub homepage must not be changed**.

The intended student journey is:

1. Student selects **Physics** from the existing StudyHub homepage.
2. A Physics landing/choice screen presents two clear routes:
   - **P1 & P2 Syllabus** — the existing Physics syllabus hub, chapters, notes, MCQs and structured questions.
   - **Paper 3 Practical Lab** — the new standalone practical-skills environment.
3. Each route has its own navigation and progress experience.

Implementation must preserve the existing P1/P2 experience and its current progress data. Phase 1 will add the selector within the Physics area only. It must not add a new top-level homepage card, modify the homepage layout, or silently replace existing chapter content.

## Core learning areas

- Measurement, instruments, scales and resolution
- Experimental technique and data collection
- Repeated readings and data quality
- Tables, units, precision and calculated quantities
- Graph plotting, scales, best-fit lines and curves
- Gradients, intercepts and tangents
- Absolute and percentage uncertainty
- Analysis, conclusions and comparison with uncertainty
- Evaluation: limitations and realistic improvements

## Planned navigation

- Overview
- Skills Academy
- Past Paper Labs
- Open Laboratory
- Apparatus Library
- Lab Notebook
- My Progress

Phase 1 delivers the standalone shell and complete Skills Academy first. Past Paper Labs and Open Laboratory are phased additions; they are not to be represented as complete before they are built.

## Important assessment boundary

Paper 3 has two practical questions. Candidates collect and handle data, present results, analyse and draw conclusions; the second question includes evaluation of an intentionally imperfect method. Paper 3 is not the independent experiment-planning paper.

Do not present Paper 5 planning requirements as mandatory Paper 3 content. Optional Paper 5 extension material, if ever added, must be clearly labelled and separated.

## Content integrity

- Use the official 9702 2025–2027 syllabus as the controlling source.
- Write original teaching explanations, virtual experiments and practice questions.
- Do not reproduce Cambridge question-paper wording, diagrams or mark schemes wholesale.
- Link or cite official paper references where appropriate.
- Clearly distinguish official syllabus requirements, StudyHub explanations and approximate automated feedback.
- Never claim StudyHub automated marking is identical to Cambridge examiner marking.

## Safety and realism

All virtual experiments are simulated. Physical apparatus guidance is educational and must not invite unsupervised hazardous experiments. Use safe virtual models for electricity, heating, loads and moving apparatus. Do not provide hazardous build instructions.

## Repository boundaries

- New work belongs under `physics/practical/`.
- Existing P1/P2 chapters and `physics/sync.js` remain intact.
- Do not reuse existing chapter IDs (`u`, `kin`, `dyn`, `stat`, `wep`) for practical progress.
- No shared-auth changes and no changes to Maths, CS, homepage, Creator Image, or unrelated resources.
- Any database persistence must use additive, separately named practical tables with ownership-based RLS.
- Work on a dedicated branch and submit a PR; do not merge without explicit approval.

## Phase status

| Phase | Scope | Status |
|---|---|---|
| 0 | Research consolidation, architecture, repository/data boundaries, acceptance criteria | Complete |
| 1 | Standalone Practical Lab shell, Physics choice flow, complete Skills Academy | Merged into main; deployment QA pending |
| 2 | Guided Paper 3 virtual labs and assessment workflow | Two original guided labs implemented with structured written evaluation, local persistence and CSV/JSON exports; automated checks pass; live preview/browser QA pending |
| 3 | Past Paper Labs catalogue and additional experiment models | 15 original guided labs merged into main; user smoke-check confirmed; broader browser/accessibility QA remains outstanding |
| 4 | Open Laboratory and apparatus interactions | Active on `physics/p4-open-laboratory`; Build 01 workbench implemented, QA outstanding |
| 5 | Lab Notebook, progress and optional cloud persistence | Planned |

See [CONTENT_MAP.md](CONTENT_MAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [ROADMAP.md](ROADMAP.md), and [PHASE3_QA.md](PHASE3_QA.md) for the latest validation record and outstanding release gates.
