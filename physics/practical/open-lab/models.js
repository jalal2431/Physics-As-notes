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
    if (![massKg,springConstant,resolutionM,repeat].every(Number.isFinite) || !Number.isInteger(repeat) || repeat<0 || !(massKg >= 0.05 && massKg <= 0.25) || !(springConstant > 0) || !(resolutionM > 0)) throw new RangeError("Suspended mass must be 0.05–0.25 kg and model constants/resolution must be positive.");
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

  function momentsBalance({ massKg, ruleMassKg = 0.120, ruleLengthM = 1.000, ruleCentreM = 0.500, loadPositionM = 0.850, resolutionM = 0.001, repeat = 0, topology = null }) {
    if (topology && !topology.setupReady) throw new RangeError("The moments apparatus support topology has not passed validation.");
    if (![massKg,ruleMassKg,ruleLengthM,ruleCentreM,loadPositionM,resolutionM,repeat].every(Number.isFinite) || !Number.isInteger(repeat) || repeat<0 || massKg < 0.05 || massKg > 0.25 || !(ruleMassKg > 0) || !(ruleLengthM > 0) || !(resolutionM > 0) || loadPositionM < 0 || loadPositionM > ruleLengthM || ruleCentreM < 0 || ruleCentreM > ruleLengthM) {
      throw new RangeError("Masses and apparatus dimensions are outside the supported model.");
    }
    const totalMassKg = ruleMassKg + massKg;
    const idealBalancePositionM = (ruleMassKg * ruleCentreM + massKg * loadPositionM) / totalMassKg;
    const repeatOffsetsMm = [-0.45, 0.45, 0.10, -0.25, 0.30];
    const offsetM = repeatOffsetsMm[((repeat % repeatOffsetsMm.length) + repeatOffsetsMm.length) % repeatOffsetsMm.length] / 1000;
    const measuredBalancePositionM = roundTo(clamp(idealBalancePositionM + offsetM, 0, ruleLengthM), resolutionM);
    return { massKg, ruleMassKg, totalMassKg, idealBalancePositionM, measuredBalancePositionM, measuredBalancePositionMm: measuredBalancePositionM * 1000, loadPositionM, ruleCentreM, resolutionM, topologyValidated: !!topology, repeat: repeat + 1 };
  }

  function simplePendulum({lengthM,g=9.81,timingCount=10,resolutionS=.01,repeat=0,topology=null}={}){
    if(topology&&!topology.setupReady)throw new RangeError("The pendulum support and measurement setup has not passed validation.");
    if(![lengthM,g,timingCount,resolutionS,repeat].every(Number.isFinite)||!Number.isInteger(repeat)||repeat<0||lengthM<.30||lengthM>.70||!(g>0)||timingCount!==10||!(resolutionS>0))throw new RangeError("Pendulum values are outside the supported investigation range.");
    const idealPeriodS=2*Math.PI*Math.sqrt(lengthM/g),idealTotalTimeS=idealPeriodS*timingCount,offsets=[-.004,.004,.001,-.002,.003],offsetS=offsets[((repeat%5)+5)%5],measuredTotalTimeS=roundTo(idealTotalTimeS+offsetS,resolutionS),measuredPeriodS=measuredTotalTimeS/timingCount;
    return {lengthM,g,timingCount,idealPeriodS,idealTotalTimeS,measuredTotalTimeS,measuredPeriodS,measuredPeriodSquaredS2:measuredPeriodS*measuredPeriodS,resolutionS,topologyValidated:!!topology,repeat:repeat+1};
  }

  function forceBalance({ weightN = 1.20, leftAngleDeg = 35, rightAngleDeg = 55, resolutionN = 0.01, repeat = 0, topology = null }) {
    if (topology && !topology.setupReady) throw new RangeError("The force-balance apparatus topology has not passed validation.");
    if (![weightN,leftAngleDeg,rightAngleDeg,resolutionN,repeat].every(Number.isFinite) || !Number.isInteger(repeat) || repeat<0 || !(weightN > 0) || weightN > 5 || !(resolutionN > 0) || leftAngleDeg < 25 || leftAngleDeg > 55 || rightAngleDeg !== 55) {
      throw new RangeError("Force-balance values are outside the supported equilibrium model.");
    }
    const left = leftAngleDeg * Math.PI / 180, right = rightAngleDeg * Math.PI / 180, denominator = Math.sin(left + right);
    const idealLeftTensionN = weightN * Math.cos(right) / denominator;
    const idealRightTensionN = weightN * Math.cos(left) / denominator;
    const leftOffset = [-0.004,0.004,0.001,-0.002,0.003][((repeat%5)+5)%5];
    const rightOffset = [0.003,-0.003,0.001,0.004,-0.002][((repeat%5)+5)%5];
    const measuredLeftTensionN = roundTo(idealLeftTensionN + leftOffset, resolutionN);
    const measuredRightTensionN = roundTo(idealRightTensionN + rightOffset, resolutionN);
    const horizontalResidualN = measuredLeftTensionN*Math.cos(left) - measuredRightTensionN*Math.cos(right);
    const verticalResultantN = measuredLeftTensionN*Math.sin(left) + measuredRightTensionN*Math.sin(right);
    return {weightN,leftAngleDeg,rightAngleDeg,idealLeftTensionN,idealRightTensionN,measuredLeftTensionN,measuredRightTensionN,horizontalResidualN,verticalResultantN,verticalResidualN:verticalResultantN-weightN,resolutionN,topologyValidated:!!topology,repeat:repeat+1};
  }

  function filamentLamp({ emfV=1.50, internalResistanceOhm=0.35, rheostatOhm=0, baseResistanceOhm=8.0, nonlinearityOhmPerA2=30.0, closed=true, repeat=0, topology=null }) {
    if(topology&&!topology.setupReady)throw new RangeError("The filament-lamp circuit topology has not passed validation.");
    if(![emfV,internalResistanceOhm,rheostatOhm,baseResistanceOhm,nonlinearityOhmPerA2,repeat].every(Number.isFinite)||!Number.isInteger(repeat)||repeat<0||emfV<0||internalResistanceOhm<0||rheostatOhm<0||rheostatOhm>20||baseResistanceOhm<=0||nonlinearityOhmPerA2<0)throw new RangeError("Filament-lamp values are outside the supported model.");
    const circuitClosed=topology?!!topology.closedLoop:!!closed;
    if(!circuitClosed)return {closed:false,topologyValidated:!!topology,currentA:0,measuredCurrentA:0,lampVoltageV:0,measuredVoltageV:0,staticResistanceOhm:Infinity};
    let low=0,high=0.2;
    for(let i=0;i<64;i++){const mid=(low+high)/2,required=mid*(internalResistanceOhm+rheostatOhm+baseResistanceOhm+nonlinearityOhmPerA2*mid*mid);if(required>emfV)high=mid;else low=mid;}
    const currentA=(low+high)/2,lampResistanceOhm=baseResistanceOhm+nonlinearityOhmPerA2*currentA*currentA,lampVoltageV=currentA*lampResistanceOhm;
    const currentOffset=[-.00006,.00006,.00001,-.00003,.00004][((repeat%5)+5)%5],voltageOffset=[-.0006,.0006,.0001,-.0003,.0004][((repeat%5)+5)%5];
    const measuredCurrentA=roundTo(Math.max(0,currentA+currentOffset),0.0001),measuredVoltageV=roundTo(Math.max(0,lampVoltageV+voltageOffset),0.001);
    return {closed:true,topologyValidated:!!topology,currentA,measuredCurrentA,lampVoltageV,measuredVoltageV,staticResistanceOhm:measuredVoltageV>0?measuredVoltageV/measuredCurrentA:Infinity,lampResistanceOhm,rheostatOhm,repeat:repeat+1};
  }

  function parallelCircuit({emfV=1.50,internalResistanceOhm=.35,resistanceAOhm=15,resistanceBOhm=30,rheostatOhm=0,closed=true,repeat=0,topology=null}={}){
    if(topology&&!topology.setupReady)throw new RangeError("The parallel-circuit topology has not passed validation.");
    if(![emfV,internalResistanceOhm,resistanceAOhm,resistanceBOhm,rheostatOhm,repeat].every(Number.isFinite)||!Number.isInteger(repeat)||repeat<0||emfV<0||internalResistanceOhm<0||resistanceAOhm<=0||resistanceBOhm<=0||rheostatOhm<0||rheostatOhm>20)throw new RangeError("Parallel-circuit values are outside the supported model.");
    const circuitClosed=topology?!!topology.closedLoop:!!closed;
     if(!circuitClosed)return {closed:false,topologyValidated:!!topology,equivalentResistanceOhm:Infinity,totalResistanceOhm:Infinity,currentA:0,measuredCurrentA:0,networkVoltageV:0,measuredVoltageV:0,branchCurrentAA:0,branchCurrentBA:0};
    const equivalentResistanceOhm=1/(1/resistanceAOhm+1/resistanceBOhm),totalResistanceOhm=internalResistanceOhm+rheostatOhm+equivalentResistanceOhm,currentA=emfV/totalResistanceOhm,networkVoltageV=currentA*equivalentResistanceOhm,branchCurrentAA=networkVoltageV/resistanceAOhm,branchCurrentBA=networkVoltageV/resistanceBOhm;
    const currentOffset=[-.00006,.00006,.00001,-.00003,.00004][((repeat%5)+5)%5],voltageOffset=[-.0006,.0006,.0001,-.0003,.0004][((repeat%5)+5)%5];
    const measuredCurrentA=roundTo(Math.max(0,currentA+currentOffset),.0001),measuredVoltageV=roundTo(Math.max(0,networkVoltageV+voltageOffset),.001);
    // The ammeter is the only current meter in this setup. Branch currents are
    // calculated from its displayed total using the conductance ratio, so KCL
    // remains true in the recorded dataset without pretending branch meters exist.
    const branchFractionA=(1/resistanceAOhm)/(1/resistanceAOhm+1/resistanceBOhm);
    const measuredBranchCurrentAA=measuredCurrentA*branchFractionA,measuredBranchCurrentBA=measuredCurrentA*(1-branchFractionA);
    return {closed:true,topologyValidated:!!topology,equivalentResistanceOhm,totalResistanceOhm,currentA,measuredCurrentA,networkVoltageV,measuredVoltageV,branchCurrentAA:measuredBranchCurrentAA,branchCurrentBA:measuredBranchCurrentBA,idealBranchCurrentAA:branchCurrentAA,idealBranchCurrentBA:branchCurrentBA,currentSumA:measuredBranchCurrentAA+measuredBranchCurrentBA,rheostatOhm,repeat:repeat+1};
  }

  function seriesCircuit({ emfV = 1.5, internalResistanceOhm = 0.35, fixedResistanceOhm = 10, rheostatOhm = 0, closed = true, repeat = 0, topology = null }) {
    if (![emfV,internalResistanceOhm,fixedResistanceOhm,rheostatOhm,repeat].every(Number.isFinite) || !Number.isInteger(repeat) || repeat<0 || emfV < 0 || internalResistanceOhm < 0 || fixedResistanceOhm <= 0 || rheostatOhm < 0 || rheostatOhm > 40) {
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
    const currentOffset=[-.00006,.00006,.00001,-.00003,.00004][((repeat%5)+5)%5],voltageOffset=[-.0006,.0006,.0001,-.0003,.0004][((repeat%5)+5)%5];
    return {
      closed: true,
      topologyValidated: !!topology,
      currentA,
      measuredCurrentA: roundTo(Math.max(0,currentA+currentOffset), 0.0001),
      loadVoltageV,
      measuredVoltageV: roundTo(Math.max(0,loadVoltageV+voltageOffset), 0.001),
      repeat: repeat+1,
      totalResistanceOhm
    };
  }

  function runChecks() {
    const h = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 0 });
    const same = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 0 });
    const next = hookeLaw({ massKg: 0.1, springConstant: 25, repeat: 1 });
    const moments = momentsBalance({massKg:0.1}), heavierMoments = momentsBalance({massKg:0.2});
    const pendulum=simplePendulum({lengthM:.5}),longPendulum=simplePendulum({lengthM:.7}),pendulumRepeat=simplePendulum({lengthM:.5,repeat:1});
    const balanced = forceBalance({}), steeper = forceBalance({leftAngleDeg:50});
    const lampLow=filamentLamp({rheostatOhm:0}),lampHigh=filamentLamp({rheostatOhm:15});
    const parallel=parallelCircuit({}),parallelOpen=parallelCircuit({closed:false}),parallelRepeat=parallelCircuit({repeat:1}),lampOpen=filamentLamp({closed:false}),lampRepeat=filamentLamp({repeat:1}),seriesRepeat=seriesCircuit({repeat:1});
    let forceRangeRejected=false;try{forceBalance({leftAngleDeg:70});}catch(e){forceRangeRejected=true;}
    let hookeRangeRejected=false;try{hookeLaw({massKg:.30});}catch(e){hookeRangeRejected=true;}
    let momentsRangeRejected=false;try{momentsBalance({massKg:.30});}catch(e){momentsRangeRejected=true;}
    let seriesRangeRejected=false;try{seriesCircuit({rheostatOhm:41});}catch(e){seriesRangeRejected=true;}
    const rejectsAll=cases=>cases.every(fn=>{try{fn();return false;}catch(e){return true;}});
    const nanRejected=rejectsAll([()=>hookeLaw({massKg:NaN}),()=>momentsBalance({massKg:NaN}),()=>simplePendulum({lengthM:NaN}),()=>forceBalance({leftAngleDeg:NaN}),()=>filamentLamp({rheostatOhm:NaN}),()=>parallelCircuit({rheostatOhm:NaN}),()=>seriesCircuit({rheostatOhm:NaN})]);
    const infinityRejected=rejectsAll([()=>hookeLaw({massKg:Infinity}),()=>momentsBalance({ruleMassKg:Infinity}),()=>simplePendulum({g:Infinity}),()=>forceBalance({weightN:Infinity}),()=>filamentLamp({emfV:Infinity}),()=>parallelCircuit({resistanceAOhm:Infinity}),()=>seriesCircuit({fixedResistanceOhm:Infinity})]);
    const repeatRejected=rejectsAll([()=>hookeLaw({massKg:.1,repeat:NaN}),()=>momentsBalance({massKg:.1,repeat:-1}),()=>simplePendulum({lengthM:.5,repeat:1.5}),()=>forceBalance({repeat:Infinity}),()=>filamentLamp({repeat:NaN}),()=>parallelCircuit({repeat:-1}),()=>seriesCircuit({repeat:1.2})]);
    const openTopology={setupReady:true,closedLoop:false};
    const topologyOpenGates= !filamentLamp({topology:openTopology}).closed && !parallelCircuit({topology:openTopology}).closed && !seriesCircuit({topology:openTopology}).closed;
    const boundariesAccepted=hookeLaw({massKg:.05}).forceN>0&&hookeLaw({massKg:.25}).forceN>0&&momentsBalance({massKg:.05}).measuredBalancePositionM>0&&momentsBalance({massKg:.25}).measuredBalancePositionM<1&&simplePendulum({lengthM:.30}).idealPeriodS>0&&simplePendulum({lengthM:.70}).idealPeriodS>0&&forceBalance({leftAngleDeg:25}).idealLeftTensionN>0&&forceBalance({leftAngleDeg:55}).idealLeftTensionN>0&&filamentLamp({rheostatOhm:0}).measuredCurrentA>0&&filamentLamp({rheostatOhm:20}).measuredCurrentA>0&&parallelCircuit({rheostatOhm:0}).measuredCurrentA>0&&parallelCircuit({rheostatOhm:20}).measuredCurrentA>0&&seriesCircuit({rheostatOhm:0}).measuredCurrentA>0&&seriesCircuit({rheostatOhm:40}).measuredCurrentA>0;
    const meterRangesRespected=filamentLamp({}).measuredCurrentA<=.2&&parallelCircuit().measuredCurrentA<=.2&&seriesCircuit({}).measuredCurrentA<=.2&&filamentLamp({}).measuredVoltageV<=2&&parallelCircuit().measuredVoltageV<=2&&seriesCircuit({}).measuredVoltageV<=2&&forceBalance({weightN:5,leftAngleDeg:25}).measuredRightTensionN<=5;
    const zeroEmfReadingsNonNegative=[filamentLamp({emfV:0}),parallelCircuit({emfV:0}),seriesCircuit({emfV:0})].every(r=>r.measuredCurrentA>=0&&r.measuredVoltageV>=0);
    const c = seriesCircuit({ emfV: 1.5, internalResistanceOhm: 0.35, fixedResistanceOhm: 10, rheostatOhm: 0 });
    const highR = seriesCircuit({ rheostatOhm: 40 });
    const open = seriesCircuit({ closed: false });
    return {
      hookeForce: Math.abs(h.forceN - 0.981) < 1e-10,
      hookeRangeEnforced: hookeRangeRejected,
      momentsRangeEnforced: momentsRangeRejected,
      seriesRheostatRangeEnforced: seriesRangeRejected,
      nonFiniteInputsRejected: nanRejected,
      infiniteInputsRejected: infinityRejected,
      invalidRepeatIndicesRejected: repeatRejected,
      openTopologyGatesAllCircuitModels: topologyOpenGates,
      allDocumentedBoundariesAccepted: boundariesAccepted,
      instrumentRangesRespected: meterRangesRespected,
      zeroEmfReadingsNonNegative,
      parallelEquivalentResistance: Math.abs(parallel.equivalentResistanceOhm-10)<1e-12,
      parallelCurrentConservation: Math.abs(parallel.currentA-parallel.idealBranchCurrentAA-parallel.idealBranchCurrentBA)<1e-12,
      parallelMeasuredCurrentConservation: Math.abs(parallel.measuredCurrentA-parallel.branchCurrentAA-parallel.branchCurrentBA)<1e-12,
      parallelBranchRatio: Math.abs(parallel.branchCurrentAA/parallel.branchCurrentBA-2)<1e-12,
      parallelOpenSwitch: parallelOpen.currentA===0&&parallelOpen.networkVoltageV===0,
      parallelRepeatDeterminism: parallelCircuit({repeat:0}).measuredCurrentA===parallelCircuit({repeat:0}).measuredCurrentA,
      parallelRepeatVariation: parallel.measuredCurrentA!==parallelRepeat.measuredCurrentA,
      lampRepeatDeterminism: filamentLamp({repeat:0}).measuredCurrentA===filamentLamp({repeat:0}).measuredCurrentA,
      lampRepeatVariation: lampLow.measuredCurrentA!==lampRepeat.measuredCurrentA,
      seriesRepeatDeterminism: seriesCircuit({repeat:0}).measuredCurrentA===seriesCircuit({repeat:0}).measuredCurrentA,
      seriesRepeatVariation: c.measuredCurrentA!==seriesRepeat.measuredCurrentA,
      lampOhmLawCurve: lampLow.currentA>0&&Math.abs(1.5-(lampLow.currentA*(.35+8+30*lampLow.currentA*lampLow.currentA)))<1e-9,
      lampResistanceRises: lampLow.lampResistanceOhm>8&&lampLow.lampResistanceOhm>filamentLamp({rheostatOhm:15}).lampResistanceOhm,
      lampMeterResolution: Math.abs(lampLow.measuredCurrentA/.0001-Math.round(lampLow.measuredCurrentA/.0001))<1e-10&&Math.abs(lampLow.measuredVoltageV/.001-Math.round(lampLow.measuredVoltageV/.001))<1e-10,
      lampOpenSwitch: lampOpen.currentA===0&&lampOpen.lampVoltageV===0,
      forceBalanceHorizontal: Math.abs(balanced.idealLeftTensionN*Math.cos(35*Math.PI/180)-balanced.idealRightTensionN*Math.cos(55*Math.PI/180)) < 1e-10,
      forceBalanceVertical: Math.abs(balanced.idealLeftTensionN*Math.sin(35*Math.PI/180)+balanced.idealRightTensionN*Math.sin(55*Math.PI/180)-1.2) < 1e-10,
      forceBalanceVerticalResidualIdentity: Math.abs(balanced.verticalResidualN-(balanced.verticalResultantN-balanced.weightN)) < 1e-12,
      forceBalanceMeasuredResidual: Math.abs(balanced.verticalResidualN) < 0.02 && Math.abs(balanced.horizontalResidualN) < 0.02,
      forceBalanceAngleSensitivity: steeper.idealLeftTensionN !== balanced.idealLeftTensionN,
      forceBalanceResolution: Math.abs(balanced.measuredLeftTensionN/.01-Math.round(balanced.measuredLeftTensionN/.01)) < 1e-10,
      forceBalanceRangeEnforced: forceRangeRejected,
      pendulumEquation: Math.abs(pendulum.idealPeriodS-2*Math.PI*Math.sqrt(.5/9.81))<1e-12,
      pendulumLengthTrend: longPendulum.idealPeriodS>pendulum.idealPeriodS,
      pendulumTimingResolution: Math.abs(pendulum.measuredTotalTimeS/.01-Math.round(pendulum.measuredTotalTimeS/.01))<1e-10,
      pendulumRepeatVariation: pendulum.measuredTotalTimeS!==pendulumRepeat.measuredTotalTimeS,
      momentsCentreOfMass: Math.abs(moments.idealBalancePositionM - ((0.12*0.5+0.1*0.85)/0.22)) < 1e-12,
      momentsMassTrend: heavierMoments.idealBalancePositionM > moments.idealBalancePositionM,
      momentsResolution: Math.abs(moments.measuredBalancePositionM / 0.001 - Math.round(moments.measuredBalancePositionM / 0.001)) < 1e-10,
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

  window.StudyHubOpenLabModels = Object.freeze({ roundTo, clamp, hookeLaw, momentsBalance, simplePendulum, forceBalance, filamentLamp, parallelCircuit, seriesCircuit, runChecks, G });
})();