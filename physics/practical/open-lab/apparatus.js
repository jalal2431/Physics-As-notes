/* Apparatus catalogue for the StudyHub virtual laboratory.
 * The catalogue is mapped to the Cambridge 9702 2025–2027 practical equipment list.
 * All equipment here exists only inside the simulation.
 */
(() => {
  "use strict";
  const apparatus = [
    { id:"stand", name:"Retort stand", icon:"▥", group:"Support", detail:"Stable virtual support for suspended equipment.", tags:["mechanics"] },
    { id:"boss", name:"Boss and clamp", icon:"⊣", group:"Support", detail:"Adjustable virtual clamp that holds the spring assembly.", tags:["mechanics"] },
    { id:"spring", name:"Steel spring", icon:"↝", group:"Mechanics", detail:"Elastic element with a documented model spring constant.", tags:["mechanics"] },
    { id:"hanger", name:"Mass hanger", icon:"⚖", group:"Mechanics", detail:"Carries the selected virtual load.", tags:["mechanics"] },
    { id:"masses", name:"Slotted masses", icon:"▤", group:"Mechanics", detail:"Selectable calibrated masses for the Hooke's law investigation.", tags:["mechanics"] },
    { id:"rule", name:"Metre rule", icon:"📏", group:"Measurement", detail:"Millimetre scale; displayed readings are quantised to 1 mm.", tags:["mechanics"] },
    { id:"pivot", name:"Knife-edge pivot", icon:"⌃", group:"Mechanics", detail:"Virtual low-friction support for balancing the metre rule.", tags:["mechanics"] },
    { id:"force-board", name:"Force board", icon:"⊞", group:"Mechanics", detail:"Virtual frame that supports two force sensors.", tags:["mechanics"] },
    { id:"force-sensor-left", name:"Force sensor A", icon:"↗", group:"Measurement", detail:"0–5 N virtual force sensor; 0.01 N display resolution.", tags:["mechanics"] },
    { id:"force-sensor-right", name:"Force sensor B", icon:"↖", group:"Measurement", detail:"0–5 N virtual force sensor; 0.01 N display resolution.", tags:["mechanics"] },
    { id:"force-ring", name:"Force ring", icon:"◉", group:"Mechanics", detail:"Virtual central ring joining two support tensions and a hanging load.", tags:["mechanics"] },
    { id:"newton-meter", name:"Newton meter", icon:"↕", group:"Measurement", detail:"Force measurement instrument; reserved for a future investigation.", tags:["mechanics"], status:"planned" },
    { id:"stopwatch", name:"Stopwatch", icon:"◷", group:"Measurement", detail:"Digital stopwatch; total-time display resolves 0.01 s.", tags:["mechanics"] },
    { id:"pendulum-string", name:"Light pendulum string", icon:"╱", group:"Mechanics", detail:"Virtual light, inextensible string for a small-angle pendulum model.", tags:["mechanics"] },
    { id:"pendulum-bob", name:"Pendulum bob", icon:"●", group:"Mechanics", detail:"Virtual compact bob; model assumes a point mass.", tags:["mechanics"] },
    { id:"cell", name:"1.5 V cell", icon:"▣", group:"Electricity", detail:"Low-voltage virtual DC source with modelled internal resistance.", tags:["electricity"] },
    { id:"leads", name:"Connecting leads", icon:"⌁", group:"Electricity", detail:"Represented by the typed connection links on the workbench; no separate item is needed.", tags:["electricity"], status:"integrated" },
    { id:"switch", name:"Switch", icon:"⏻", group:"Electricity", detail:"Opens or closes the simulated circuit.", tags:["electricity"] },
    { id:"resistor", name:"Fixed resistor", icon:"Ω", group:"Electricity", detail:"10.0 Ω nominal load in the first circuit model.", tags:["electricity"] },
    { id:"rheostat", name:"Rheostat", icon:"↗", group:"Electricity", detail:"Adjustable series resistance from 0 Ω to 40 Ω.", tags:["electricity"] },
    { id:"ammeter", name:"Digital ammeter", icon:"A", group:"Measurement", detail:"0–200 mA range; 0.1 mA display resolution.", tags:["electricity"] },
    { id:"voltmeter", name:"Digital voltmeter", icon:"V", group:"Measurement", detail:"0–2 V range; 0.001 V display resolution.", tags:["electricity"] },
    { id:"lamp", name:"Filament lamp", icon:"◉", group:"Electricity", detail:"Non-ohmic virtual component with a documented steady-state model.", tags:["electricity"] },
    { id:"resistor-a", name:"Branch resistor A", icon:"Ω", group:"Electricity", detail:"15.0 Ω fixed resistor in the first parallel branch.", tags:["electricity"] },
    { id:"resistor-b", name:"Branch resistor B", icon:"Ω", group:"Electricity", detail:"30.0 Ω fixed resistor in the second parallel branch.", tags:["electricity"] },
    { id:"junction-in", name:"Split junction", icon:"⑂", group:"Electricity", detail:"Virtual node that divides current between two parallel branches.", tags:["electricity"] },
    { id:"junction-out", name:"Return junction", icon:"⑁", group:"Electricity", detail:"Virtual node that recombines current from both branches.", tags:["electricity"] },
    { id:"balance", name:"Digital balance", icon:"⚖", group:"Measurement", detail:"0.1 g display resolution; reserved for a future investigation.", tags:["mechanics","thermal"], status:"planned" },
    { id:"thermometer", name:"Thermometer", icon:"🌡", group:"Measurement", detail:"1 °C display resolution; reserved for a future thermal investigation.", tags:["thermal"], status:"planned" }
  ];
  const experiments = {
    hooke: {
      id:"hooke", title:"Spring extension", family:"Mechanics",
      description:"Investigate how the extension of a spring changes with applied load.",
      question:"How does the extension of a spring depend on the applied force?",
      relationship:"F = kx  (within the model's linear-elastic range)",
      required:["stand","boss","spring","hanger","masses","rule"],
      requiredConnections:[{from:"stand",fromPort:"boss",to:"boss",toPort:"stand",label:"Mount boss and clamp on stand"},{from:"boss",fromPort:"spring",to:"spring",toPort:"boss",label:"Suspend spring from clamp"},{from:"spring",fromPort:"hanger",to:"hanger",toPort:"spring",label:"Attach mass hanger to spring"},{from:"hanger",fromPort:"masses",to:"masses",toPort:"hanger",label:"Place load on hanger"},{from:"stand",fromPort:"rule",to:"rule",toPort:"stand",label:"Align metre rule with spring"}],
      variables:["mass","spring constant"],
      modelNotes:"Ideal Hooke's-law model with k = 25.0 N m⁻¹ and g = 9.81 m s⁻². The mass control represents the total suspended load, including the hanger. The metre rule displays to 1 mm. Small bounded repeat offsets represent reading scatter; they are deterministic so results can be reproduced.",
      output:"Force against extension; estimate the spring constant from the gradient."
    },
    moments: {
      id:"moments", title:"Balancing a metre rule", family:"Mechanics",
      description:"Investigate how an added load changes the balance point of a uniform metre rule.",
      question:"How does the added mass affect the position of the balance point?",
      relationship:"x = (M_rule × x_rule + m × x_load) / (M_rule + m)",
      required:["stand","boss","pivot","rule","hanger","masses"],
      requiredConnections:[{from:"stand",fromPort:"boss",to:"boss",toPort:"stand",label:"Mount boss on stand"},{from:"boss",fromPort:"pivot",to:"pivot",toPort:"support",label:"Attach pivot support to boss"},{from:"pivot",fromPort:"rule",to:"rule",toPort:"pivot",label:"Support metre rule on pivot"},{from:"rule",fromPort:"hanger",to:"hanger",toPort:"rule",label:"Suspend hanger from rule"},{from:"hanger",fromPort:"masses",to:"masses",toPort:"hanger",label:"Load the hanger"}],
      variables:["added mass","balance-point position"],
      modelNotes:"Uniform 1.00 m rule mass = 0.120 kg, rule centre of mass at 0.500 m, and added load position = 0.850 m. The mass control represents the total suspended load, including the hanger. The balance point is the centre of mass of the combined rule-and-load system. The metre rule display resolves 1 mm. Small bounded repeat offsets represent reading scatter and are deterministic.",
      output:"Balance-point position against added mass; use the model relationship to interpret the trend."
    },
    forceBalance: {
      id:"forceBalance", title:"Equilibrium of forces", family:"Mechanics",
      description:"Investigate the tensions required to keep a loaded ring in equilibrium between two supports.",
      question:"How do the support tensions change when the angle of one force is varied?",
      relationship:"ΣF_x = 0; ΣF_y = 0",
      required:["force-board","force-sensor-left","force-sensor-right","force-ring","hanger","masses"],
      requiredConnections:[{from:"force-board",fromPort:"sensorLeft",to:"force-sensor-left",toPort:"mount",label:"Mount sensor A on force board"},{from:"force-sensor-left",fromPort:"ring",to:"force-ring",toPort:"sensorLeft",label:"Connect sensor A to force ring"},{from:"force-board",fromPort:"sensorRight",to:"force-sensor-right",toPort:"mount",label:"Mount sensor B on force board"},{from:"force-sensor-right",fromPort:"ring",to:"force-ring",toPort:"sensorRight",label:"Connect sensor B to force ring"},{from:"force-ring",fromPort:"hanger",to:"hanger",toPort:"spring",label:"Suspend the load from the force ring"},{from:"hanger",fromPort:"masses",to:"masses",toPort:"hanger",label:"Add the calibrated load"}],
      variables:["left support angle","support tensions"],
      modelNotes:"A 1.20 N downward load (representing the complete hanging load) is balanced by two ideal support tensions. The right support angle is fixed at 55° above the horizontal; the left angle varies from 25° to 55°. The force sensors resolve 0.01 N. The model assumes static equilibrium, massless connectors and ideal force sensors; bounded deterministic offsets represent display scatter.",
      output:"Left and right support tension against left support angle; compare horizontal and vertical force components with equilibrium."
    },
    lamp: {
      id:"lamp", title:"Filament lamp I–V", family:"Electricity",
      description:"Investigate how the current through a filament lamp changes with its potential difference.",
      question:"How does the current through a filament lamp depend on the potential difference across it?",
      relationship:"V = I(R₀ + aI²)  (empirical teaching model)",
      required:["cell","switch","lamp","rheostat","ammeter","voltmeter"],
      requiredConnections:[{from:"cell",fromPort:"positive",to:"switch",toPort:"input",label:"Cell positive to switch input"},{from:"switch",fromPort:"output",to:"rheostat",toPort:"input",label:"Switch output to rheostat input"},{from:"rheostat",fromPort:"output",to:"ammeter",toPort:"input",label:"Rheostat output to ammeter input"},{from:"ammeter",fromPort:"output",to:"lamp",toPort:"input",label:"Ammeter output to lamp input"},{from:"lamp",fromPort:"output",to:"cell",toPort:"negative",label:"Lamp output to cell negative"},{from:"lamp",fromPort:"input",to:"voltmeter",toPort:"positive",label:"Voltmeter positive probe across lamp input"},{from:"lamp",fromPort:"output",to:"voltmeter",toPort:"negative",label:"Voltmeter negative probe across lamp output"}],
      variables:["series rheostat resistance","lamp current","lamp potential difference"],
      modelNotes:"A 1.50 V cell with 0.35 Ω internal resistance drives a filament lamp through a 0–20 Ω series rheostat. The lamp uses the empirical steady-state relationship V_lamp = I(8.0 + 30.0I²), with resistance in ohms and current in amperes. The ammeter resolves 0.1 mA and the voltmeter 0.001 V. The empirical curve represents increasing filament resistance; it is not a thermal simulation.",
      output:"Current against lamp potential difference; calculate static resistance V/I and observe its increase."
    },
    parallel: {
      id:"parallel", title:"Parallel resistor network", family:"Electricity",
      description:"Investigate how current divides between two resistors connected in parallel.",
      question:"How does the total current relate to the currents in two parallel branches?",
      relationship:"I_total = I₁ + I₂; 1/R_p = 1/R₁ + 1/R₂",
      required:["cell","switch","rheostat","ammeter","voltmeter","junction-in","junction-out","resistor-a","resistor-b"],
      requiredConnections:[{from:"cell",fromPort:"positive",to:"switch",toPort:"input",label:"Cell positive to switch input"},{from:"switch",fromPort:"output",to:"rheostat",toPort:"input",label:"Switch output to rheostat input"},{from:"rheostat",fromPort:"output",to:"ammeter",toPort:"input",label:"Rheostat output to ammeter input"},{from:"ammeter",fromPort:"output",to:"junction-in",toPort:"input",label:"Ammeter output to split junction"},{from:"junction-in",fromPort:"branchA",to:"resistor-a",toPort:"input",label:"Split junction to branch A resistor"},{from:"junction-in",fromPort:"branchB",to:"resistor-b",toPort:"input",label:"Split junction to branch B resistor"},{from:"resistor-a",fromPort:"output",to:"junction-out",toPort:"branchA",label:"Branch A resistor to return junction"},{from:"resistor-b",fromPort:"output",to:"junction-out",toPort:"branchB",label:"Branch B resistor to return junction"},{from:"junction-out",fromPort:"output",to:"cell",toPort:"negative",label:"Return junction to cell negative"},{from:"junction-in",fromPort:"input",to:"voltmeter",toPort:"positive",label:"Voltmeter positive probe across network input"},{from:"junction-out",fromPort:"output",to:"voltmeter",toPort:"negative",label:"Voltmeter negative probe across network output"}],
      variables:["rheostat resistance","total current","branch currents"],
      modelNotes:"A 1.50 V cell with 0.35 Ω internal resistance supplies 15.0 Ω and 30.0 Ω resistors in parallel. The equivalent parallel resistance is 10.0 Ω. The rheostat adds 0–20 Ω in series. The ammeter measures total current before the split; the voltmeter measures the potential difference across the parallel network. Branch currents are model-derived values, not separate meter readings. Displays resolve 0.1 mA and 1 mV.",
      output:"Compare total current with the sum of the two branch currents; investigate how the branch resistances affect current division."
    },
    pendulum: {
      id:"pendulum", title:"Simple pendulum", family:"Mechanics",
      description:"Investigate how the period of a simple pendulum depends on its length.",
      question:"How does the period of a simple pendulum change when its length is varied?",
      relationship:"T = 2π√(L/g)",
      required:["stand","boss","pendulum-string","pendulum-bob","stopwatch","rule"],
      requiredConnections:[{from:"stand",fromPort:"boss",to:"boss",toPort:"stand",label:"Mount boss on stand"},{from:"boss",fromPort:"pendulum",to:"pendulum-string",toPort:"top",label:"Suspend pendulum string from boss"},{from:"pendulum-string",fromPort:"bottom",to:"pendulum-bob",toPort:"string",label:"Attach bob to string"},{from:"stand",fromPort:"rule",to:"rule",toPort:"stand",label:"Align metre rule for length measurement"}],
      variables:["pendulum length","period"],
      modelNotes:"Ideal small-angle pendulum model with g = 9.81 m s⁻². Length varies from 0.30 m to 0.70 m in 0.05 m steps. The stopwatch times ten oscillations and resolves total time to 0.01 s; the period is calculated by dividing by ten. Small bounded deterministic offsets represent timing scatter. Assumptions: point bob, light inextensible string, small angular displacement and negligible damping.",
      output:"Plot T² against length; use the least-squares gradient and its uncertainty summary to estimate g. The live graph displays the measured points, fitted line, gradient and intercept; this remains a model-assisted analysis rather than a replacement for a student's own graph evaluation."
    },
    circuit: {
      id:"circuit", title:"Current and potential difference", family:"Electricity",
      description:"Explore how changing a series resistance affects current and the potential difference across a fixed resistor.",
      question:"How does the total series resistance affect current in a low-voltage DC circuit?",
      relationship:"I = ε / (R + r)",
      required:["cell","switch","resistor","rheostat","ammeter","voltmeter"],
      requiredConnections:[{from:"cell",fromPort:"positive",to:"switch",toPort:"input",label:"Cell positive to switch input"},{from:"switch",fromPort:"output",to:"rheostat",toPort:"input",label:"Switch output to rheostat input"},{from:"rheostat",fromPort:"output",to:"ammeter",toPort:"input",label:"Rheostat output to ammeter input"},{from:"ammeter",fromPort:"output",to:"resistor",toPort:"input",label:"Ammeter output to resistor input"},{from:"resistor",fromPort:"output",to:"cell",toPort:"negative",label:"Resistor output to cell negative"},{from:"resistor",fromPort:"input",to:"voltmeter",toPort:"positive",label:"Voltmeter positive probe across resistor input"},{from:"resistor",fromPort:"output",to:"voltmeter",toPort:"negative",label:"Voltmeter negative probe across resistor output"}],
      variables:["rheostat resistance","switch state"],
      modelNotes:"Ideal DC series circuit with ε = 1.50 V, cell internal resistance r = 0.35 Ω and fixed load R = 10.0 Ω. The rheostat adds 0–40 Ω in series. The ammeter display resolves 0.1 mA and the voltmeter resolves 0.001 V. The voltmeter reports the potential difference across the fixed resistor.",
      output:"Current against total resistance; compare measured values with the series-circuit model."
    }
  };
  window.StudyHubOpenLabApparatus = Object.freeze({ apparatus, experiments });
})();