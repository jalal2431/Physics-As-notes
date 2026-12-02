# Equilibrium of Forces — Virtual Model Notes

## Purpose and provenance

This is an original StudyHub virtual investigation for Cambridge AS Physics 9702 Paper 3 practical skills. It was selected after identifying equilibrium of forces as a recent Paper 3 practical context (9702/32, May/June 2026, Question 1). This activity does not reproduce the Cambridge question, wording, apparatus diagram or mark scheme.

Students investigate a junction in static equilibrium. Two tension sensors support a junction at fixed angles while a hanging load acts vertically downwards. They collect repeated sensor readings, resolve forces into components, compare the vertical support force with the weight, plot a graph and evaluate measurement limitations.

## Physical model

The supporting strings make angles alpha = 30 degrees and beta = 60 degrees above the horizontal. The hanging mass is m and its weight is W = mg, using g = 9.81 m s^-2.

For static equilibrium:
- Horizontal: T_A cos(alpha) = T_B cos(beta)
- Vertical: T_A sin(alpha) + T_B sin(beta) = mg

Solving:
- T_A = mg cos(beta) / sin(alpha + beta)
- T_B = mg cos(alpha) / sin(alpha + beta)

The vertical support resultant is F_v = T_A sin(alpha) + T_B sin(beta) and should equal mg. The horizontal residual is |T_A cos(alpha) - T_B cos(beta)| and should be zero in the ideal model.

A graph of measured vertical support resultant F_v against weight W should be approximately a straight line through the origin with gradient 1.

## Model parameters

- g = 9.81 m s^-2.
- alpha = 30 degrees and beta = 60 degrees.
- Masses: 0.050, 0.100, 0.150, 0.200 and 0.250 kg.
- Three repeated readings on each of two virtual force sensors per mass.
- Display resolution: 0.01 N.
- Fixed offsets are listed in model.js; readings are deterministic and reproducible.

The offsets are bounded teaching perturbations, not a statistical model of real force sensors. The model does not simulate calibration drift, friction, oscillation of the junction or angular misalignment.

## Data processing

For each mass:
1. Find the mean of the three readings from sensor A and sensor B separately.
2. Resolve each mean tension into horizontal and vertical components.
3. Add the upward vertical components to obtain F_v.
4. Calculate the horizontal residual.
5. Compare F_v with W = mg and calculate percentage difference.
6. Plot F_v against W and estimate the gradient from the best-fit line.

The CSV export retains repeated raw readings and processed values. JSON export includes the model parameters, readings, processed results and student checkpoints.

## Reference checks

The ideal component equations exactly satisfy both horizontal and vertical equilibrium. The rounded deterministic readings produce a fitted F_v-versus-W gradient close to 1; the test suite checks that it remains within 0.02 of unity.

## Assumptions and limitations

- The junction is stationary and in static equilibrium.
- Strings are light and inextensible.
- Angles are fixed at their stated values.
- Force sensors are correctly zeroed and aligned with the strings.
- The hanging load acts vertically.
- Virtual readings include only documented small offsets and display rounding.
- Real setups may have angle-reading uncertainty, sensor zero error, friction at supports, string mass, and small movement of the junction.

## Safety and feedback

The apparatus is entirely virtual. No physical rig or suspended masses are required.

Numeric checks use tolerances around the deterministic model. Written conclusion and evaluation feedback is an indicative checklist, not Cambridge examiner-equivalent marking.
