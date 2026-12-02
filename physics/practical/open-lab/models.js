/* StudyHub Open Laboratory — deterministic, testable physics models.
 * These are educational virtual models, not instructions for physical construction.
 */
(() => {
  "use strict";
  const roundTo = (value, resolution) => Math.round(value / resolution) * resolution;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const G = 9.81;

  function hookeLaw({ massKg, springConstant = 25, resolutionM = 0.001, repeat = 0, topology = null }) {
    if (topology && !topology.setupReady) throw new RangeError("The mechanical support topology has not passed validation.");
    if (!(massKg > 0) || !(springConstant > 0)) throw new RangeError("Mass and spring constant must be positive.");
    const forceN = massKg * G;
    const idealExtensionM = forceN / springConstant;
    // Small, bounded, deterministic variation models reading scatter without random drift.
    const repeatOffsetsMm = [-0.60, 0.60, 0.10, -0.30, 0.40];
    const offsetM = repeatOffsetsMm[((repeat % repeatOffsetsMm.length) + repeatOffsetsMm.length) % repeatOffsetsMm.length] / 1000;
    const measuredExtensionM = roundTo(Math.max(0, idealExtensionM + offsetM), resolutionM);
    return {
      forceN,
      idealExtensionM,
      measuredExtensionM,
      measuredExtensionMm: measuredExtensionM * 1000,
      resolutionM,
      topologyValidated: !!topology,
      repeat: repeat + 1
    };
  }

  function seriesCircuit({ emfV = 1.5, internalResistanceOhm = 0.35, fixedResistanceOhm = 10, rheostatOhm = 0, closed = true, topology = null }) {
    if (emfV < 0 || internalResistanceOhm < 0 || fixedResistanceOhm <= 0 || rheostatOhm < 0) {
      throw new RangeError("Circuit values are outside the supported model.");
    }
    if (topology && !topology.setupReady) throw new RangeError("The circuit topology has not passed validation.");
    const circuitClosed = topology ? !!topology.closedLoop : !!closed;
    if (!circuitClosed) return {
      closed: false, topologyValidated: !!topology, currentA: 0, measuredCurrentA: 0, loadVoltageV: 0,
      measuredVoltageV: 0, totalResistanceOhm: Infinity
    };
    const totalResistanceOhm = internalResistanceOhm + fixedResistanceOhm + rheostatOhm;
    const currentA = emfV / totalResistanceOhm;
    const loadVoltageV = currentA * fixedResistanceOhm;
    return {
      closed: true,
      topologyValidated: !!topology,
      currentA,
      measuredCurrentA: roundTo(currentA, 0.0001),
      loadVoltageV,
      measuredVoltageV: roundTo(loadVoltageV, 0.001),
      totalResistanceOhm
    };
  }

  function runChecks() {
    const h = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 0 });
    const same = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 0 });
    const next = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 1 });
    const c = seriesCircuit({ emfV: 1.5, internalResistanceOhm: 0.35, fixedResistanceOhm: 10, rheostatOhm: 0 });
    const highR = seriesCircuit({ rheostatOhm: 40 });
    const open = seriesCircuit({ closed: false });
    return {
      hookeForce: Math.abs(h.forceN - 0.981) < 1e-10,
      hookeResolution: Math.abs(h.measuredExtensionM / 0.001 - Math.round(h.measuredExtensionM / 0.001)) < 1e-10,
      repeatDeterminism: h.measuredExtensionMm === same.measuredExtensionMm,
      repeatVariation: h.measuredExtensionMm !== next.measuredExtensionMm,
      circuitOhmLaw: Math.abs(c.currentA - 1.5 / 10.35) < 1e-12,
      ammeterResolution: Math.abs(c.measuredCurrentA / 0.0001 - Math.round(c.measuredCurrentA / 0.0001)) < 1e-8,
      voltmeterResolution: Math.abs(c.measuredVoltageV / 0.001 - Math.round(c.measuredVoltageV / 0.001)) < 1e-8,
      circuitMonotonic: c.measuredCurrentA > highR.measuredCurrentA,
      openSwitch: open.currentA === 0 && open.loadVoltageV === 0
    };
  }

  window.StudyHubOpenLabModels = Object.freeze({ roundTo, clamp, hookeLaw, seriesCircuit, runChecks, G });
})();