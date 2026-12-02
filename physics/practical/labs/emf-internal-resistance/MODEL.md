# EMF and Internal Resistance — Virtual Model Notes

## Purpose and originality
An original StudyHub electrical investigation for practising paired meter readings, data processing, graph analysis and evaluation. It is not a reproduction of a Cambridge question or mark scheme and is not attributed to a specific paper variant.

## Physical model
A cell of electromotive force E and internal resistance r supplies a variable external load resistance R. In the ideal series model, I = E/(R+r) and terminal potential difference V = IR = E - Ir. A graph of terminal potential difference V (vertical axis) against current I (horizontal axis) is linear: its y-intercept is E and its gradient is -r.

The virtual cell is configured with E = 1.50 V and r = 2.00 Ω. Load resistances are 2, 3, 4, 6 and 10 Ω.

## Data collection
For each load, collect three paired readings of terminal voltage and current. The virtual voltmeter resolution is 0.01 V and ammeter resolution is 0.001 A. Small fixed offsets are applied before rounding. These deterministic offsets are teaching values, not random noise or a statistical model of a real cell.

## Processing and analysis
1. Keep each voltmeter reading paired with its corresponding ammeter reading.
2. Calculate mean terminal voltage and mean current for each load.
3. Plot mean V against mean I.
4. Estimate the gradient and vertical intercept of a best-fit straight line.
5. Calculate r = -gradient and E = intercept, with units.

The model reports half-ranges of repeated voltage and current readings separately. They are indicators of repeat spread and should not be combined without justification.

## Assumptions and limitations
- The cell is represented by a constant ideal emf and constant internal resistance.
- The external load is purely resistive and its resistance is treated as fixed during each set of readings.
- Connecting leads, contact resistance, meter loading, polarisation, heating and time-dependent cell chemistry are neglected.
- Real cells may not maintain constant emf or internal resistance throughout a long measurement sequence.
- The fixed offsets make the dataset reproducible and do not represent every uncertainty source.

A suitable evaluation should identify one limitation, explain how it could affect the readings or graph, and propose a relevant improvement. This is a virtual-only investigation; it does not require students to construct or alter a physical cell circuit.

## Test
Run `node model.test.js`. Tests cover configured ideal values, deterministic paired readings, processing, linear regression, recovery of E and r, point tolerance and invalid inputs.
