# LDR Response to Distance — Virtual Model Notes

## Purpose and originality
This is an original StudyHub virtual investigation for Cambridge AS Physics 9702 Paper 3 skills. It is inspired by the broad LDR-and-distance context indexed for May/June 2025 variant 32, Question 1. It does not reproduce Cambridge question wording, diagrams, data or mark schemes.

## Model
A point-like light source is directed at an LDR. For a fixed source and unchanged surroundings, the teaching model assumes illuminance varies as the inverse square of distance, so the LDR resistance is represented by:

- R_LDR = R_dark + k d²
- R_dark = 700 Ω
- k = 2.40 Ω cm⁻²
- d is the source-to-LDR distance in cm.

This is an intentionally simplified calibrated relationship. Real LDR response can be nonlinear, depends on device characteristics and spectrum, and is affected by ambient light and source geometry. The model must not be presented as a universal LDR law.

## Circuit and readings
- Supply: 5.00 V (virtual, isolated circuit).
- Series resistor: 1.00 kΩ.
- The voltmeter measures the voltage across the LDR.
- Distances: 10, 15, 20, 25, 30 and 35 cm.
- Three deterministic voltage readings at each distance.
- Display resolution: 0.01 V.
- Small fixed offsets are applied to ideal divider voltages before rounding; they make repeat data reproducible, not statistically random.

The voltage divider relationship is V_LDR = V_s R_LDR / (R_s + R_LDR). Students recover resistance using R_LDR = R_s V_LDR / (V_s − V_LDR).

## Student processing
For each distance:
1. Record three voltage readings.
2. Calculate R_LDR for each repeat.
3. Calculate mean resistance and half-range.
4. Calculate d² and plot mean R_LDR against d².
5. Estimate gradient and intercept from the best-fit line.

The expected gradient is approximately 2.40 Ω cm⁻² and the expected intercept approximately 700 Ω. Rounding the simulated voltage to 0.01 V causes small deviations.

## Important controls and evaluation
Keep source output, source orientation, LDR orientation, ambient illumination and circuit components unchanged. The source-to-sensitive-surface distance should be measured from the LDR's active surface, not its casing.

A strong evaluation can identify ambient light as a limitation, explain that it changes the LDR illumination and therefore its resistance, and propose shielding the setup from ambient light while keeping the source position fixed. Another relevant limitation is that the source may not behave as a point source at small distances; increasing the minimum distance or using a more compact source can reduce this effect.

## Scope and feedback
The experiment is virtual and does not require a physical circuit or bright-light apparatus. Numeric feedback checks graph work against the deterministic teaching model. Written-response feedback is an indicative checklist, not Cambridge examiner-equivalent marking.

## Test
Run `node model.test.js` in this directory. The tests cover valid ranges, deterministic readings, resistance processing, regression recovery and invalid inputs.