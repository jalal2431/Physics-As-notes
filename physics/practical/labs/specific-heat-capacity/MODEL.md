# Specific Heat Capacity — Virtual Model Notes

## Purpose and provenance

An original StudyHub virtual investigation of the specific heat capacity of a solid block using electrical heating. It is not attributed to a particular Cambridge question and does not reproduce Cambridge question wording, diagrams or mark schemes.

Students vary the heater potential difference while keeping the heating duration and block mass fixed. They record final temperatures, calculate electrical energy supplied and temperature rise, then plot electrical energy against temperature rise to estimate the block's specific heat capacity.

## Physical model

Electrical energy supplied by a heater of constant resistance R at potential difference V for time t is:

- P = V²/R
- E = Pt = V²t/R

For a block of mass m and specific heat capacity c, assuming all supplied energy heats the block:

- E = mcΔT
- E = (mc)ΔT

A graph of E (vertical axis) against ΔT (horizontal axis) should be linear. Its gradient is mc, so c = gradient/m.

## Fixed model parameters

- Block mass: 0.200 kg.
- Heater resistance: 10.0 Ω (treated as constant).
- Heating duration: 60 s for every run.
- Initial block temperature: 20.0 °C.
- Reference specific heat capacity: 900 J kg⁻¹ K⁻¹.
- Heater voltages: 4, 5, 6, 7 and 8 V.
- Three final-temperature readings per voltage.
- Temperature display resolution: 0.1 °C.
- Deterministic bounded offsets are fixed to keep the same virtual run reproducible.

## Data processing

1. Calculate electrical energy for each voltage using E = V²t/R.
2. Calculate the mean final temperature from three readings.
3. Calculate temperature rise ΔT = mean final temperature − initial temperature.
4. Plot E against ΔT.
5. Estimate the gradient of the best-fit line.
6. Divide the gradient by the block mass to estimate c.
7. Use the half-range of the three final-temperature readings to describe repeat spread.

## Assumptions and limitations

- The heater resistance remains constant during each run.
- The potential difference across the heater is constant.
- All electrical energy supplied is transferred to the block; heat loss to surroundings, heater, insulation and thermometer is neglected.
- The block has a uniform temperature; temperature gradients within the block are ignored.
- The temperature sensor is assumed to be correctly positioned and calibrated.
- Deterministic offsets are teaching values, not a statistical model of real thermometer behaviour.
- In a real experiment, heat loss makes the measured temperature rise smaller than the ideal prediction. Insulation, a lid, thermal paste for the sensor and a suitable correction/energy-loss method could improve the method.
- Electrical energy is calculated from the nominal voltage, fixed resistance and fixed time. Their uncertainties are not modelled in the current activity.

## Safety and feedback

This is a virtual-only investigation. No physical heater, power supply or heated block is required. Do not construct or operate a real heating circuit as part of this activity. Automated feedback is an indicative learning checklist, not Cambridge examiner-equivalent marking.
