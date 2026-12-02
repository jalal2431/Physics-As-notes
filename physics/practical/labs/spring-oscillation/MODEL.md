# Spring Oscillations — Virtual Model Notes

## Purpose and status

This is an original StudyHub guided investigation designed to practise Cambridge AS Physics 9702 Paper 3 skills. It is not copied from a Cambridge question paper and is not presented as an official past-paper task.

The experiment investigates the relationship between total suspended mass and the period of a vertical mass–spring oscillator. Students collect simulated repeated timings, process the results, inspect a graph, estimate a gradient, calculate a spring constant, write a conclusion and evaluate the timing method.

## Physical relationship

For a linear spring undergoing small oscillations, with the spring mass neglected:

`T = 2π√(m/k)`

where:
- `T` is the period in seconds,
- `m` is the total oscillating mass in kilograms,
- `k` is the spring constant in newtons per metre.

Squaring:

`T² = (4π²/k)m`

A graph of `T²` (vertical axis) against `m` (horizontal axis) should be linear. Its gradient is `4π²/k`, so:

`k = 4π² / gradient`

## Fixed model parameters

- Spring constant: `k = 20.0 N m⁻¹`.
- Total suspended masses: 0.050, 0.100, 0.150, 0.200 and 0.250 kg.
- Timed events: 10 complete oscillations per reading.
- Repeats: 3 readings for each mass.
- Virtual stopwatch display resolution: 0.01 s.
- Ideal time for ten oscillations: `10 × 2π√(m/k)`.

## Deterministic measurement offsets

To provide reproducible practice data, each reading adds a fixed, bounded offset to the ideal ten-oscillation time. The offsets are in seconds, are all within ±0.03 s, and are rounded to the virtual stopwatch resolution after addition.

| Mass / kg | Repeat 1 / s | Repeat 2 / s | Repeat 3 / s |
|---:|---:|---:|---:|
| 0.050 | -0.03 | +0.02 | 0.00 |
| 0.100 | +0.01 | -0.02 | +0.03 |
| 0.150 | -0.01 | +0.03 | -0.02 |
| 0.200 | +0.02 | -0.01 | 0.00 |
| 0.250 | -0.02 | +0.01 | +0.02 |

These offsets are a transparent teaching device, not a statistically validated model of human reaction time or a real stopwatch. They are intentionally fixed so the same run is repeatable and bug reports can refer to the same data.

## Calculations and graph

For each mass:
1. Calculate the mean of the three recorded times for ten oscillations.
2. Divide by 10 to obtain the period.
3. Estimate the absolute uncertainty in the mean ten-oscillation time from the half-range of the repeats: `Δt₁₀ = (maximum − minimum)/2`.
4. Divide by 10 to obtain the period uncertainty: `ΔT = Δt₁₀/10`.
5. Square the period and estimate its absolute uncertainty using first-order propagation: `Δ(T²) ≈ 2TΔT`. The percentage uncertainty is therefore approximately `2(ΔT/T) × 100%`.
6. Plot the five `T²` values against the corresponding masses.
5. Plot each measured point manually on the interactive graph. The app checks the selected mass and plotted vertical coordinate against the processed result, using a small screen-scaled tolerance.
6. After all five points are plotted, inspect the least-squares best-fit line and estimate its gradient and intercept.
7. Estimate the gradient independently from the graph and calculate `k = 4π²/gradient`.

The app retains raw readings separately from derived values. CSV export includes both raw and processed columns. JSON export includes the model assumptions, raw data, processed results and analysis checkpoints.

## Reference run / invariant

With the fixed data model, expected ten-oscillation readings are:

| Mass / kg | Repeat 1 / s | Repeat 2 / s | Repeat 3 / s |
|---:|---:|---:|---:|
| 0.050 | 3.11 | 3.16 | 3.14 |
| 0.100 | 4.45 | 4.42 | 4.47 |
| 0.150 | 5.43 | 5.47 | 5.42 |
| 0.200 | 6.30 | 6.27 | 6.28 |
| 0.250 | 7.00 | 7.03 | 7.04 |

For the 0.150 kg row, the repeated ten-oscillation times are 5.43 s, 5.47 s and 5.42 s. The half-range is 0.025 s, so `ΔT = 0.0025 s`. The percentage uncertainty in `T²` is approximately 0.92% using `2(ΔT/T) × 100%`. This is a repeat-spread estimate for the simulated readings, not a full uncertainty budget.

The least-squares fit to the processed values is approximately:
- Gradient: `1.97369 s² kg⁻¹`.
- Intercept: `-0.0000283 s²`.
- Spring constant inferred from the fitted gradient: approximately `20.00 N m⁻¹`.

Small differences may occur if displayed values are rounded before being transcribed manually. The model itself uses full-precision values for calculations.

## Assumptions and limitations

- The spring obeys a linear force-extension relationship in the simulated range.
- Oscillations are small enough for the ideal mass–spring period model.
- Spring mass is negligible compared with the suspended mass.
- Damping is neglected.
- The same spring and timing method are used for all mass values.
- The deterministic offsets are bounded and reproducible but do not model all real sources of uncertainty.
- The half-range of three repeats estimates spread in the simulated timing readings. It does not include every instrument, calibration, alignment or systematic uncertainty that could affect a real experiment.
- The propagated uncertainty in `T²` uses the first-order approximation `Δ(T²) ≈ 2TΔT`; it is an estimate suitable for this introductory activity.
- The displayed graph uses a least-squares straight-line fit; in an examination, students should draw and use an appropriate best-fit line and select well-separated points on that line.

## Feedback boundaries

- Numeric gradient and spring-constant checks use a tolerance around the simulation's fitted values.
- Conclusion feedback is a keyword-guided checklist only; it is not semantic examiner marking.
- Evaluation feedback checks whether the student identifies the intended timing limitation and a directly relevant improvement.
- The interface must not claim Cambridge examiner equivalence.

## Safety

The apparatus is virtual. Students do not need to construct, load, suspend or operate any physical equipment to complete this activity.


## Model checks

Run the deterministic model checks with Node.js from this directory:

`node model.test.js`

The test checks fixed reference readings, repeatability, positive derived periods, uncertainty propagation, the fitted gradient and recovery of the configured spring constant. The browser interface also keeps graph-point interaction and written-response feedback separate from the pure model functions.
