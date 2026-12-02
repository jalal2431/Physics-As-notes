# Simple Pendulum — Virtual Model Notes

## Context and originality
This is an original StudyHub virtual investigation of the simple pendulum. It is not a reproduction of a Cambridge question or mark scheme, and it is not claimed to reproduce any particular paper variant.

## Physical model
For a simple pendulum of length L undergoing small angular oscillations, the period is approximated by T = 2π√(L/g). Squaring gives T² = (4π²/g)L. A graph of T² against L should therefore be linear, with gradient G = 4π²/g and g = 4π²/G.

The length is measured from the pivot to the centre of mass of the bob. The model uses g = 9.81 m s⁻².

## Configured virtual apparatus
- Lengths: 0.30, 0.40, 0.50, 0.60 and 0.70 m.
- Three timings of ten complete oscillations at each length (15 readings).
- Stopwatch display resolution: 0.01 s.
- Fixed deterministic timing offsets are applied before rounding; they are teaching values, not random noise.

## Student processing
1. Record three times for ten complete oscillations at each length.
2. Calculate mean time and divide by ten to obtain T.
3. Calculate T² and plot T² against L.
4. Estimate the gradient and calculate g = 4π²/G.
5. Compare the result with the configured model value and discuss uncertainty.

## Assumptions and limitations
The model assumes a point-like bob, a light inextensible string, a fixed pivot, negligible air resistance and pivot friction, and small angular displacement. For larger amplitudes the small-angle approximation becomes less accurate. The effective length must be measured to the bob's centre, not merely to its top. Real timing is affected by reaction time and identifying the same phase point on each oscillation.

A useful improvement is to time a larger number of oscillations, repeat measurements, use a fiducial reference point and measure the pivot-to-bob-centre distance carefully. The virtual model does not provide instructions for constructing or suspending physical apparatus.

## Scope
Numeric feedback is based on the deterministic virtual model. Written evaluation feedback is indicative, not Cambridge examiner-equivalent marking.

## Test
Run node model.test.js. Tests cover period prediction, deterministic readings, repeat processing, regression recovery and invalid input handling.
