# Principle of Moments — Virtual Model Notes

## Purpose and provenance

This is an original StudyHub virtual investigation for Cambridge AS Physics 9702 Paper 3 practical skills. It was selected from the balanced-metre-rule/moments context identified in 9702/35, May/June 2026, Question 1. The activity uses an original deterministic data model and does not reproduce Cambridge wording, diagrams or mark-scheme text.

Students vary a load at one position on a metre rule, adjust the pivot until the rule balances, measure the pivot distance, calculate its reciprocal, plot a graph and estimate the mass of the rule.

## Physical model

A uniform metre rule has mass S = 100 g and its weight acts at the 50 cm mark. A fixed 10 g mass is at the 95 cm mark. A variable mass M is placed at the 5 cm mark. The pivot is at (5 + d) cm, where d is measured from the variable-mass position to the pivot.

At balance, clockwise and anticlockwise moments are equal. Cancelling g and rearranging gives:

M d = 10(90 − d) + S(45 − d)

Therefore:

d = (900 + 45S) / (M + 10 + S)

where masses are in grams and d is in centimetres.

Define n = M / 10. Rearranging gives:

1/d = Pn + Q

with P = 10/(45S + 900) and Q = (S + 10)/(45S + 900). Therefore S = 10Q/P − 10.

## Model parameters

- Rule mass S = 100 g (the unknown students estimate).
- Fixed mass = 10 g.
- Variable masses = 60, 100, 140, 180, 220 and 260 g.
- Three repeated pivot-distance readings per variable mass.
- Virtual metre-rule resolution = 0.1 cm.
- Fixed offsets are listed in model.js; the readings are deterministic and reproducible.

The offsets are bounded teaching perturbations, not a statistical model of a real pivot or ruler.

## Data processing

For each variable mass:
1. Calculate n = M / 10.
2. Calculate the mean of the three pivot-distance readings d.
3. Calculate 1/d in cm^-1.
4. Plot 1/d against n and draw/inspect a best-fit line.
5. Estimate P from the gradient and Q from the intercept.
6. Calculate S = 10Q/P − 10 g.

## Reference checks

The ideal model gives d = 20.769 cm for M = 150 g. The fixed readings use 0.1 cm resolution and deterministic offsets. The model test checks the reference distance, repeatability, linear fit and recovery of the 100 g rule mass within 2 g.

## Assumptions and limitations

- The rule is uniform, so its weight acts at its midpoint.
- The rule is horizontal at balance.
- The pivot acts as a narrow support with negligible friction.
- Masses act vertically at their stated centre positions.
- The rule does not bend appreciably.
- Real measurements may be affected by pivot friction, finite pivot width, uncertainty in locating mass centres, parallax when reading d and difficulty deciding when the rule is exactly horizontal.

## Safety and feedback

This is a virtual model; no physical apparatus or suspended loads are required. Numeric checks use tolerances around the deterministic model. Written conclusion/evaluation feedback is indicative, not Cambridge examiner-equivalent marking.
