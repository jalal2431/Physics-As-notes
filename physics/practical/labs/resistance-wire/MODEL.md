# Resistance of a Wire — Virtual Model Notes

## Purpose and status

This is an original StudyHub guided investigation designed to practise Cambridge AS Physics 9702 Paper 3 skills. It is not copied from a Cambridge question paper and is not presented as an official past-paper task.

Students investigate how the resistance of a uniform wire depends on its length. They collect paired voltage and current readings, calculate resistance for each pair, process a results table, plot a graph, estimate a gradient, write a conclusion and evaluate a limitation.

## Physical relationship

For a uniform wire:

`R = ρL/A`

where `ρ` is resistivity, `L` is the length and `A` is the cross-sectional area. If the material and cross-sectional area remain constant, and temperature is controlled, resistance is proportional to length.

A graph of mean resistance `R` against length `L` should be approximately linear. Its gradient represents resistance per unit length.

## Fixed model parameters

- Resistance per unit length: `4.00 Ω m⁻¹`.
- Wire lengths: `0.20, 0.40, 0.60, 0.80, 1.00 m`.
- Nominal supply voltage: `0.50 V`.
- Repeats: three paired voltage/current readings for each length.
- Simulated voltmeter resolution: `0.01 V`.
- Simulated ammeter resolution: `0.001 A`.

## Deterministic readings

Each simulated voltmeter reading adds a fixed voltage offset to the nominal supply voltage. The corresponding ideal current is calculated using the configured resistance for that wire length, then a fixed current offset is added. Values are rounded to the simulated meter resolution.

The offsets are bounded and documented in `model.js`. They are intentionally deterministic so a run is reproducible; they are not a statistical model of a particular real instrument.

## Processing

For each repeat:

1. Keep the voltmeter and ammeter values paired.
2. Calculate resistance using `R = V/I`.
3. Calculate the mean of the three resistance values for each length.
4. Plot mean `R` against `L`.
5. Plot the five measured points manually and inspect the least-squares line after all points are correctly placed.
6. Estimate the gradient from two well-separated points on the best-fit line.
7. Interpret the gradient as resistance per unit length.

For each length, the model also calculates the half-range of the three resistance values and its percentage of the mean. This estimates repeat variation. It separately estimates the combined percentage contribution from the stated half-resolution of the digital voltmeter and ammeter:
- Repeat estimate: (half-range of R / mean R) × 100%.
- Meter-resolution estimate for R = V/I: (0.005/V̄ + 0.0005/Ī) × 100%.
These are distinct indicators, not quantities to add automatically. The meter estimate uses mean displayed V and I as an approximate propagation calculation; it does not model calibration error, contact resistance, temperature drift or all systematic effects.

The CSV export includes all paired raw readings, individual resistance calculations, processed means and both uncertainty estimates. The JSON export also includes the model assumptions and student analysis checkpoints.

## Reference fit

The fixed data produces a least-squares gradient of approximately `3.9920 Ω m⁻¹`, close to the configured `4.00 Ω m⁻¹`. The small non-zero intercept is a consequence of rounded simulated meter readings.

## Assumptions and limitations

- The wire is uniform and has constant cross-sectional area.
- The wire material and resistivity remain constant.
- Temperature is treated as constant in the model.
- Contact resistance is neglected.
- The simulation offsets are fixed, bounded teaching values and do not represent every real measurement uncertainty.
- The repeat half-range is a simple estimate of spread from only three readings; it is not a complete statistical uncertainty analysis.
- The meter-resolution estimate assumes half a display increment as the absolute reading uncertainty and uses first-order percentage propagation for division.
- In a real experiment, current can heat the wire and alter its resistance. A suitable evaluation should identify this effect and propose a directly relevant improvement, such as reducing current and allowing cooling between readings.
- The circuit drawing is schematic; the activity is virtual and does not require a physical circuit.

## Feedback boundaries

- Numeric graph-gradient and resistance-per-metre checks use tolerances around the simulated fit.
- Conclusion feedback is a keyword-guided checklist only; it is not semantic examiner marking.
- Evaluation feedback checks whether the student identifies the intended heating limitation and a relevant improvement.
- The interface must not claim Cambridge examiner equivalence.

## Model checks

Run the deterministic model checks with Node.js from this directory:

`node model.test.js`

The tests check reference readings, repeatability, positive processed values, graph fit, recovery of resistance per metre and graph-point validation.
