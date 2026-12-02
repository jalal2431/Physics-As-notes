/* Port anchor metadata for workbench relationship connectors. */
(() => {
"use strict";
const anchors={stand:{boss:[1,-.35],rule:[1,.4]},boss:{stand:[-1,-.35],spring:[1,.35],pivot:[1,.55]},pivot:{support:[-1,0],rule:[1,0]},spring:{boss:[-1,-.35],hanger:[1,.35]},hanger:{spring:[-1,-.35],masses:[1,.35],rule:[-1,-.55]},masses:{hanger:[0,-1]},rule:{stand:[-1,0],pivot:[-1,.35],hanger:[1,.4]},cell:{positive:[1,0],negative:[-1,0]},switch:{input:[-1,0],output:[1,0]},rheostat:{input:[-1,0],output:[1,0]},ammeter:{input:[-1,0],output:[1,0]},resistor:{input:[-1,0],output:[1,0]},voltmeter:{positive:[-.55,-1],negative:[.55,-1]},leads:{a:[-1,0],b:[1,0]}};
function portAnchor(apparatus,port){const p=anchors[apparatus]&&anchors[apparatus][port]||[0,0];return {x:p[0],y:p[1]};}
function runChecks(){const pivot=portAnchor("pivot","rule"),a=portAnchor("switch","input"),b=portAnchor("switch","output"),v=portAnchor("voltmeter","positive");return {pivotRuleAnchorExists:pivot.x===1,switchPortsOpposed:a.x===-1&&b.x===1,voltmeterProbeAnchoredAbove:v.y===-1,unknownPortFallsBackToCenter:portAnchor("unknown","x").x===0};}
window.StudyHubOpenLabGeometry=Object.freeze({portAnchor,runChecks});
})();