# Mass–Spring Systems in Series and Parallel — Model Notes

## Context and originality
This is an original StudyHub investigation inspired by the broad mass–spring systems in series and parallel context indexed for Cambridge 9702/31, October/November 2025, Question 1. It does not reproduce Cambridge question wording, diagrams, data or mark schemes.

## Physical model
Two identical ideal springs each have spring constant k = 18.0 N m⁻¹. The virtual investigation compares:
- One spring: k_eff = k.
- Two identical springs in series: 1/k_eff = 1/k + 1/k, hence k_eff = k/2.
- Two identical springs in parallel: k_eff = k + k, hence k_eff = 2k.

A mass m oscillates vertically with small displacement about its equilibrium position. For an ideal mass–spring oscillator, T = 2π√(m/k_eff), so T² = (4π²/k_eff)m. A graph of T² against m should be linear, with gradient G = 4π²/k_eff and k_eff = 4π²/G.

The equilibrium extension changes with arrangement, but the ideal period depends on the effective stiffness and oscillating mass, not the static extension.

## Configured virtual apparatus
- Each individual spring: 18.0 N m⁻¹.
- Five suspended masses: 0.100, 0.150, 0.200, 0.250 and 0.300 kg.
- Three arrangements: single spring, two identical springs in series, two identical springs in parallel.
- Three deterministic timings of ten oscillations for every mass and arrangement (45 timings).
- Stopwatch display resolution: 0.01 s.
- Small fixed offsets are applied before rounding to 0.01 s. They are deterministic teaching offsets, not random noise or a statistical model of real reaction time.

## Student processing
1. Record three timings of ten oscillations for each mass and arrangement.
2. Calculate the mean time and divide by ten to find T.
3. Calculate T² and plot T² against m separately for each arrangement.
4. Estimate each gradient and calculate k_eff = 4π²/G.
5. Compare the three measured effective spring constants with the expected series, single and parallel relationships.

## Assumptions and limitations
The model assumes identical ideal springs, Hooke's law over the displacement range, negligible spring mass, negligible damping, a fixed support and small oscillations. Real springs have mass, may not be perfectly identical, can exhibit hysteresis, and may not remain linear over all extensions. In a series arrangement the same force acts through both springs; in a parallel arrangement the load is shared. The virtual arrangement labels refer to ideal mechanical connections, not a build guide.

A useful improvement in a real, safely supervised demonstration would be to measure the individual spring constants first, check that springs are matched, and repeat timings over more oscillations. This StudyHub model remains virtual; no apparatus construction or unsupervised loading is required.

## Scope
Numeric feedback compares answers with this deterministic model. Written responses are indicative guidance, not Cambridge examiner-equivalent marking.

## Test
Run node model.test.js. Tests cover effective stiffness, deterministic readings, repeated-data processing, regression recovery and invalid inputs.
