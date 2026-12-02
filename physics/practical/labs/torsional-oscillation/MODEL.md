# Torsional Oscillations — Virtual Model Notes

## Context and originality
This original StudyHub investigation is inspired by the broad context of twisting oscillations of masses attached to a rubber cord, indexed for Cambridge 9702/32, May/June 2025, Question 2. It does not reproduce the paper's wording, diagrams, measurements or mark scheme.

## Physical model
Two equal point masses are attached symmetrically to a light horizontal support and rotate about a vertical axis when the support is twisted and released. For small angular displacements, the restoring torque is modelled as proportional to angular displacement:

- Restoring torque: τ = −κθ
- Rotational equation: I(d²θ/dt²) = −κθ
- Period: T = 2π√(I/κ)

Each mass has mass m and is placed a distance r from the axis. The total moment of inertia is approximated by I = I₀ + 2mr², where I₀ represents the support and central assembly. Therefore:

T² = (8π²m/κ)r² + (4π²I₀/κ)

A graph of T² against r² should be linear under these assumptions. The gradient can be used to estimate κ, and the intercept to estimate I₀.

## Configured virtual apparatus
- Each of the two equal masses: 0.050 kg.
- Mass radii: 0.030, 0.040, 0.050, 0.060 and 0.070 m.
- Torsion constant: 0.0040 N m rad⁻¹.
- Central/support moment of inertia: 1.00 × 10⁻⁴ kg m².
- Three repeat timings of ten complete oscillations for each radius.
- Stopwatch display resolution: 0.01 s.
- Small deterministic timing offsets are applied before rounding; they are fixed teaching offsets, not random noise or a claim about real stopwatch statistics.

## Student processing
1. Record three timings of ten oscillations at each radius.
2. Calculate the mean time and divide by ten to obtain period T.
3. Calculate r² and T².
4. Plot T² against r² and estimate the gradient and intercept.
5. Recover κ = 8π²m / gradient and I₀ = κ(intercept)/(4π²).

The values recovered from the rounded virtual readings should be close to the configured parameters. Small deviations are expected from 0.01 s timing resolution and the documented offsets.

## Controls and limitations
Keep the two masses equal, keep their positions symmetric, and use the same cord, support and initial angular displacement. The model assumes a linear torsional restoring torque, small oscillations, negligible damping, a light rigid support and point-like masses. A real rubber cord may show hysteresis, non-linear response, creep and temperature dependence. Mass-position measurement uncertainty and imperfect symmetry can also affect the moment of inertia.

A suitable improvement is to mark both mass positions and measure each radius from the rotation axis carefully; use a rigid symmetric support and repeat timings over more oscillations to reduce the fractional effect of reaction time. Do not claim that a real rubber cord has a perfectly constant torsion coefficient under all conditions.

## Scope and feedback
This is a virtual teaching model for practical data handling and rotational oscillations. Numeric checks compare student work with the deterministic model; written-response prompts provide indicative guidance, not Cambridge examiner-equivalent marking.

## Test
Run `node model.test.js` in this directory. Tests cover supported settings, deterministic readings, processing, parameter recovery and invalid input handling.