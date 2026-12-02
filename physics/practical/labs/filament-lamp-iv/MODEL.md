# Filament Lamp I–V Characteristic — Virtual Model Notes

## Purpose and originality
An original StudyHub investigation for exploring a non-ohmic component, repeated current readings, resistance calculations, a curved I–V graph and tangent interpretation. It is not attributed to or copied from a specific Cambridge question.

## Physical model
A filament lamp is non-ohmic: as current increases, the filament heats and its resistance rises. The virtual model uses a deliberately simplified steady-state empirical relationship:

V = I(R₀ + aI²)

where R₀ = 5.0 Ω and a = 30.0 Ω A⁻². Thus V = R₀I + aI³. For each selected voltage, current is found numerically by bisection. The model is monotonic and produces a smooth curve with decreasing dI/dV as current rises. This is a teaching approximation, not a detailed thermal model or a universal law for tungsten lamps.

The differential gradient is dI/dV = 1/(R₀ + 3aI²). Its reciprocal is the dynamic resistance at that operating point. This differs from the static resistance V/I.

## Virtual readings
- Ten voltage settings from 0.5 V to 5.0 V in 0.5 V steps.
- Three paired voltage/current readings per setting (30 readings).
- Current display resolution: 0.001 A; voltage setting/display resolution: 0.01 V.
- Small fixed offsets are applied to current before rounding. They are deterministic teaching values, not random noise or a statistical description of real meters.

## Student work
1. Collect three current readings at each voltage setting, keeping voltage and current paired.
2. Calculate mean current and the static resistance R = V/I for each setting.
3. Plot current I on the vertical axis against potential difference V on the horizontal axis.
4. Draw a smooth curve through the points and describe how its gradient changes.
5. Estimate a tangent gradient at a chosen operating point and calculate dynamic resistance as 1/(dI/dV).
6. Compare static resistance V/I with dynamic resistance and explain why they differ.

## Assumptions and limitations
- The lamp is represented by a steady-state algebraic relationship; thermal lag and warm-up/cool-down transients are not modelled.
- The supply is ideal, with no internal resistance or lead/contact resistance.
- The filament is treated as a single lumped element with one effective temperature; temperature is not calculated explicitly.
- Meter loading, calibration error, parallax and ambient conditions are omitted.
- The fixed repeat offsets are for reproducible practice and should not be interpreted as real random measurement uncertainty.

A real investigation should avoid prolonged high-power operation and use a suitable low-voltage educational supply and teacher-supervised apparatus. This StudyHub activity is virtual and does not require constructing a circuit.

## Tests
Run `node model.test.js`. Tests cover the implicit voltage-current relationship, monotonicity, increasing static resistance, deterministic paired readings, processing, tangent gradients, dynamic resistance and invalid inputs.
