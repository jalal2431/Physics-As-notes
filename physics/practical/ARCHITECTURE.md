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

## 10. Explicit non-goals for Phase 1

- No homepage redesign or homepage code changes.
- No rewrite of existing P1/P2 content.
- No changes to Maths or CS.
- No Supabase migration or auth changes.
- No exhaustive past-paper catalogue.
- No claim that Paper 5 planning is part of Paper 3.
- No full Open Laboratory before the Skills Academy and first guided lab foundations are sound.
