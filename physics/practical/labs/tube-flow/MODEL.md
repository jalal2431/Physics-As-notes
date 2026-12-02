# Flow Through a Tube — Virtual Model Notes

## Purpose and provenance

An original StudyHub Paper 3-style investigation inspired by the flow-of-water-through-a-tube context listed for 9702/34, May/June 2026, Question 2. The public context catalogue is a third-party topic index, not an official Cambridge paper transcript. This activity does not reproduce Cambridge question wording, diagrams or mark-scheme content.

The student measures the time for a fixed volume of water to pass through a tube at different starting water heads. They calculate mean time and volume flow rate, plot flow rate against starting head and evaluate the method.

## Model

The teaching model uses a linear relationship between volume flow rate Q and starting head h over the limited investigated range:

Q = C h

The nominal coefficient is C = 0.42 ml s^-1 cm^-1. The collection volume is 20 ml. The method records the initial head only; the head falls during collection, so the model uses a documented mean-head factor of 0.92 to represent the lower average driving head during each run:

t = V / (C × 0.92h)

This is a simplified, deterministic teaching model. It is not a universal fluid-flow law and should not be extrapolated to other tube geometries or flow regimes.

## Parameters and readings

- Starting heads: 10, 20, 30, 40 and 50 cm.
- Collected volume: 20 ml.
- Three repeated time readings per head.
- Virtual stopwatch resolution: 0.1 s.
- Fixed repeat offsets are defined in model.js.
- The same settings reproduce the same readings on each run.

## Processing

For each starting head:
1. Calculate the mean time t for the three repeats.
2. Calculate volume flow rate Q = V/t in ml s^-1.
3. Plot Q against initial head h.
4. Estimate the gradient and intercept of a best-fit straight line.
5. Interpret the trend only over the tested range.

The CSV export retains all repeated times and processed values. JSON export includes raw readings, processed results, graph points and student responses.

## Evaluation focus

The supplied method records the starting head but does not keep the head constant during collection. As water leaves the reservoir, the driving head decreases, so the flow rate is not constant. A suitable improvement is to use a constant-head reservoir/overflow arrangement or to measure the head continuously and use a clearly defined mean head. Stopwatch reaction time and reading the measuring cylinder meniscus are additional limitations.

## Assumptions and feedback

The fixed mean-head factor is a bounded teaching simplification rather than a hydrodynamic simulation. The model does not calculate Reynolds number, viscosity changes, entrance effects or tube friction from first principles. Automated feedback is indicative and is not Cambridge examiner-equivalent marking. The apparatus is virtual; no physical water setup is required.
