/* Graph validation for the constrained Open Laboratory DC circuit.
 * User-created port connections are wire edges; component terminal pairs are
 * internal edges. This is a validated single-series-loop model, not a general
 * circuit simulator or arbitrary network solver.
 */
(() => {
"use strict";
const A=window.StudyHubOpenLabApparatus, C=window.StudyHubOpenLabConnections;
if(!A||!C)return;
const node=(a,p)=>a+"."+p;
function graph(bench,connections,switchClosed){
 const adj=new Map();
 const link=(a,b)=>{if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);};
 connections.filter(c=>C.validConnection(c,bench)).forEach(c=>link(node(c.from,c.fromPort),node(c.to,c.toPort)));
 const internal=[["rheostat","input","output"],["ammeter","input","output"],["resistor","input","output"]];
 if(switchClosed)internal.push(["switch","input","output"]);
 internal.forEach(([id,a,b])=>{if(bench.includes(id))link(node(id,a),node(id,b));});
 return adj;
}
function pathBetween(adj,start,finish){
 const queue=[start],previous=new Map([[start,null]]);
 while(queue.length){const here=queue.shift();if(here===finish)break;for(const next of adj.get(here)||[]){if(!previous.has(next)){previous.set(next,here);queue.push(next);}}}
 if(!previous.has(finish))return null;
 const path=[];for(let p=finish;p!==null;p=previous.get(p))path.push(p);return path.reverse();
}
function componentSequence(path){
 if(!path)return [];
 const out=[];path.forEach(n=>{const id=n.split(".")[0];if(out[out.length-1]!==id)out.push(id);});return out;
}
function sameSequence(path){
 const got=componentSequence(path),want=["cell","switch","rheostat","ammeter","resistor","cell"];
 return got.length===want.length&&got.every((x,i)=>x===want[i]);
}
function hasWire(rows,a,ap,b,bp){
 return rows.some(c=>(c.from===a&&c.fromPort===ap&&c.to===b&&c.toPort===bp)||(c.from===b&&c.fromPort===bp&&c.to===a&&c.toPort===ap));
}
function validate({bench=[],connections=[],switchClosed=true}={}){
 const required=["cell","leads","switch","rheostat","ammeter","resistor","voltmeter"];
 const missingApparatus=required.filter(x=>!bench.includes(x));
 const validRows=connections.filter(c=>C.validConnection(c,bench));
 const meterAcrossLoad=hasWire(validRows,"resistor","input","voltmeter","positive")&&hasWire(validRows,"resistor","output","voltmeter","negative");
 const intendedPath=pathBetween(graph(bench,validRows,true),node("cell","positive"),node("cell","negative"));
 const intendedSeriesPath=sameSequence(intendedPath);
 const actualPath=switchClosed?pathBetween(graph(bench,validRows,true),node("cell","positive"),node("cell","negative")):null;
 const closedLoop=!!switchClosed&&sameSequence(actualPath);
 const setupReady=!missingApparatus.length&&intendedSeriesPath&&meterAcrossLoad;
 const reasons=[];
 if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));
 if(!intendedSeriesPath)reasons.push("The connections do not form the supported cell–switch–rheostat–ammeter–resistor series path.");
 if(!meterAcrossLoad)reasons.push("Connect the voltmeter positive probe to the resistor input and its negative probe to the resistor output.");
 return {validated:true,setupReady:!!setupReady,closedLoop:!!(setupReady&&closedLoop),intendedSeriesPath,meterAcrossLoad,missingApparatus,path:intendedPath||[],reasons};
}
function runChecks(){
 const e=A.experiments.circuit,bench=e.required.slice(),rows=e.requiredConnections.map(x=>Object.assign({},x));
 const good=validate({bench,connections:rows,switchClosed:true});
 const open=validate({bench,connections:rows,switchClosed:false});
 const broken=validate({bench,connections:rows.filter((x,i)=>i!==4),switchClosed:true});
 const wrongMeter=rows.map((x,i)=>i===5?Object.assign({},x,{toPort:"negative"}):x);
 const wrong=validate({bench,connections:wrongMeter,switchClosed:true});
 return {validSeriesLoop:good.setupReady&&good.closedLoop,openSwitchKeepsSetupButOpensLoop:open.setupReady&&!open.closedLoop,brokenLoopRejected:!broken.setupReady,wrongVoltmeterPolarityRejected:!wrong.setupReady};
}
window.StudyHubOpenLabTopology=Object.freeze({validate,runChecks});
})();