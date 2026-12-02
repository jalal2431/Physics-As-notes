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
 const internal=[["rheostat","input","output"],["ammeter","input","output"],["resistor","input","output"],["lamp","input","output"],["resistor-a","input","output"],["resistor-b","input","output"]];
 if(switchClosed)internal.push(["switch","input","output"]);
 if(bench.includes("junction-in")){internal.push(["junction-in","input","branchA"],["junction-in","input","branchB"],["junction-out","branchA","output"],["junction-out","branchB","output"]);}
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
function supportGraph(bench,connections){
 const adj=new Map();
 const link=(a,b)=>{if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);};
 connections.filter(c=>C.validConnection(c,bench)).forEach(c=>link(node(c.from,c.fromPort),node(c.to,c.toPort)));
 const internal=[["stand","boss","rule"],["boss","stand","spring"],["spring","boss","hanger"],["hanger","spring","masses"]];
 internal.forEach(([id,a,b])=>{if(bench.includes(id))link(node(id,a),node(id,b));});
 if(bench.includes("pendulum-string")){[["boss","stand","pendulum"],["pendulum-string","top","bottom"]].forEach(([id,a,b])=>{if(bench.includes(id))link(node(id,a),node(id,b));});}
 if(bench.includes("pivot")){[["boss","stand","pivot"],["pivot","support","rule"],["rule","pivot","hanger"],["hanger","rule","masses"]].forEach(([id,a,b])=>{if(bench.includes(id))link(node(id,a),node(id,b));});}
 if(bench.includes("force-board")){[["force-sensor-left","mount","ring"],["force-sensor-right","mount","ring"],["force-ring","sensorLeft","sensorRight"],["force-ring","sensorLeft","hanger"]].forEach(([id,a,b])=>{if(bench.includes(id))link(node(id,a),node(id,b));});}
 return adj;
}
function connected(adj,start,finish){
 const queue=[start],seen=new Set([start]);
 while(queue.length){const here=queue.shift();if(here===finish)return true;for(const next of adj.get(here)||[]){if(!seen.has(next)){seen.add(next);queue.push(next);}}}
 return false;
}
function validateHooke({bench=[],connections=[]}={}){
 const required=["stand","boss","spring","hanger","masses","rule"];
 const missingApparatus=required.filter(x=>!bench.includes(x));
 const adj=supportGraph(bench,connections);
 const springLoadPath=connected(adj,node("stand","boss"),node("masses","hanger"));
 const ruleSupportPath=connected(adj,node("stand","rule"),node("rule","stand"));
 const setupReady=!missingApparatus.length&&springLoadPath&&ruleSupportPath;
 const reasons=[];
 if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));
 if(!springLoadPath)reasons.push("The stand-to-spring-to-hanger-to-load support path is incomplete.");
 if(!ruleSupportPath)reasons.push("The metre rule is not connected to the stand's rule support.");
 return {validated:true,setupReady:!!setupReady,springLoadPath,ruleSupportPath,missingApparatus,reasons};
}
function validateMoments({bench=[],connections=[]}={}){
 const required=["stand","boss","pivot","rule","hanger","masses"];
 const missingApparatus=required.filter(x=>!bench.includes(x));
 const validRows=connections.filter(c=>C.validConnection(c,bench));
 const expected=A.experiments.moments.requiredConnections;
 const actual=new Set(validRows.map(c=>[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::")));
 const missing=expected.filter(c=>!actual.has([node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::")));
 const unexpected=validRows.filter(c=>!expected.some(x=>[node(x.from,x.fromPort),node(x.to,x.toPort)].sort().join("::")===[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::")));
 const supportPath=pathBetween(supportGraph(bench,validRows),node("stand","boss"),node("masses","hanger"));
 const sequence=componentSequence(supportPath);
 const expectedSequence=["stand","boss","pivot","rule","hanger","masses"];
 const pathValid=sequence.length===expectedSequence.length&&sequence.every((x,i)=>x===expectedSequence[i]);
 const setupReady=!missingApparatus.length&&!missing.length&&!unexpected.length&&pathValid;
 const reasons=[];
 if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));
 if(missing.length)reasons.push("Complete all five required support and load connections.");
 if(!pathValid)reasons.push("The stand-to-pivot-to-rule-to-load support path is incomplete.");
 if(unexpected.length)reasons.push("Remove unsupported connections from this investigation.");
 return {validated:true,setupReady:!!setupReady,pathValid,missingApparatus,missing,reasons};
}
function validatePendulum({bench=[],connections=[]}={}){
 const required=A.experiments.pendulum.required,missingApparatus=required.filter(x=>!bench.includes(x)),validRows=connections.filter(c=>C.validConnection(c,bench)),expected=A.experiments.pendulum.requiredConnections;
 const key=c=>[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::"),actual=new Set(validRows.map(key)),missing=expected.filter(c=>!actual.has(key(c))),unexpected=validRows.filter(c=>!expected.some(x=>key(x)===key(c)));
 const adj=supportGraph(bench,validRows),path=pathBetween(adj,node("stand","boss"),node("pendulum-bob","string")),sequence=componentSequence(path),want=["stand","boss","pendulum-string","pendulum-bob"],pathValid=sequence.length===want.length&&sequence.every((x,i)=>x===want[i]);
 const ruleSupported=validRows.some(c=>(c.from==="stand"&&c.fromPort==="rule"&&c.to==="rule"&&c.toPort==="stand")||(c.to==="stand"&&c.toPort==="rule"&&c.from==="rule"&&c.fromPort==="stand"));
 const setupReady=!missingApparatus.length&&!missing.length&&!unexpected.length&&pathValid&&ruleSupported;
 const reasons=[];if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));if(!pathValid||missing.length)reasons.push("Complete the stand-to-string-to-bob support path.");if(!ruleSupported)reasons.push("Connect the metre rule to the stand to measure pendulum length.");if(unexpected.length)reasons.push("Remove unsupported connections from this investigation.");
 return {validated:true,setupReady:!!setupReady,pathValid,ruleSupported,missingApparatus,missing,reasons};
}
function validateForceBalance({bench=[],connections=[]}={}){
 const required=A.experiments.forceBalance.required,missingApparatus=required.filter(x=>!bench.includes(x)),validRows=connections.filter(c=>C.validConnection(c,bench)),expected=A.experiments.forceBalance.requiredConnections;
 const key=c=>[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::"),actual=new Set(validRows.map(key)),missing=expected.filter(c=>!actual.has(key(c))),unexpected=validRows.filter(c=>!expected.some(x=>key(x)===key(c)));
 const path=pathBetween(supportGraph(bench,validRows),node("force-board","sensorLeft"),node("masses","hanger")),sequence=componentSequence(path),want=["force-board","force-sensor-left","force-ring","hanger","masses"];
 const pathValid=sequence.length===want.length&&sequence.every((x,i)=>x===want[i]);
 const setupReady=!missingApparatus.length&&!missing.length&&!unexpected.length&&pathValid;
 const reasons=[];if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));if(missing.length)reasons.push("Complete both force-sensor connections and the hanging-load connections.");if(!pathValid)reasons.push("The force-board-to-ring-to-load path is incomplete.");if(unexpected.length)reasons.push("Remove unsupported connections from this investigation.");
 return {validated:true,setupReady:!!setupReady,pathValid,missingApparatus,missing,reasons};
}
function validateParallel({bench=[],connections=[],switchClosed=true}={}){
 const required=A.experiments.parallel.required,missingApparatus=required.filter(x=>!bench.includes(x)),validRows=connections.filter(c=>C.validConnection(c,bench)),expected=A.experiments.parallel.requiredConnections;
 const key=c=>[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::"),actual=new Set(validRows.map(key)),missing=expected.filter(c=>!actual.has(key(c))),unexpected=validRows.filter(c=>!expected.some(x=>key(x)===key(c))),adj=graph(bench,validRows,true);
 const sourcePath=pathBetween(adj,node("cell","positive"),node("cell","negative"));
 const branchA=connected(adj,node("junction-in","branchA"),node("junction-out","branchA")),branchB=connected(adj,node("junction-in","branchB"),node("junction-out","branchB"));
 const meterAcrossNetwork=hasWire(validRows,"junction-in","input","voltmeter","positive")&&hasWire(validRows,"junction-out","output","voltmeter","negative");
 const setupReady=!missingApparatus.length&&!missing.length&&!unexpected.length&&!!sourcePath&&branchA&&branchB&&meterAcrossNetwork;
 const reasons=[];if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));if(!branchA||!branchB||missing.length)reasons.push("Complete both resistor branches between the split and return junctions.");if(!meterAcrossNetwork)reasons.push("Connect the voltmeter across the complete parallel network.");if(unexpected.length)reasons.push("Remove unsupported connections from this investigation.");
 return {validated:true,setupReady:!!setupReady,closedLoop:!!(setupReady&&switchClosed),branchA,branchB,meterAcrossNetwork,missingApparatus,missing,reasons};
}
function validateLamp({bench=[],connections=[],switchClosed=true}={}){
 const required=A.experiments.lamp.required,missingApparatus=required.filter(x=>!bench.includes(x)),validRows=connections.filter(c=>C.validConnection(c,bench));
 const meterAcrossLamp=hasWire(validRows,"lamp","input","voltmeter","positive")&&hasWire(validRows,"lamp","output","voltmeter","negative");
 const path=pathBetween(graph(bench,validRows,true),node("cell","positive"),node("cell","negative")),want=["cell","switch","rheostat","ammeter","lamp","cell"],pathValid=componentSequence(path).length===want.length&&componentSequence(path).every((x,i)=>x===want[i]);
 const expected=A.experiments.lamp.requiredConnections,key=c=>[node(c.from,c.fromPort),node(c.to,c.toPort)].sort().join("::"),actual=new Set(validRows.map(key)),missing=expected.filter(c=>!actual.has(key(c))),unexpected=validRows.filter(c=>!expected.some(x=>key(x)===key(c)));
 const setupReady=!missingApparatus.length&&!missing.length&&!unexpected.length&&pathValid&&meterAcrossLamp;
 const reasons=[];if(missingApparatus.length)reasons.push("Missing apparatus: "+missingApparatus.join(", "));if(!pathValid||missing.length)reasons.push("Complete the supported cell–switch–rheostat–ammeter–lamp loop.");if(!meterAcrossLamp)reasons.push("Connect the voltmeter probes across the lamp with correct polarity.");if(unexpected.length)reasons.push("Remove unsupported connections from this investigation.");
 const closedLoop=!!switchClosed&&pathValid;
 return {validated:true,setupReady:!!setupReady,closedLoop:!!closedLoop&&!!setupReady,pathValid,meterAcrossLamp,missingApparatus,missing,reasons};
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
 const le=A.experiments.lamp,lb=le.required.slice(),lr=le.requiredConnections.map(x=>Object.assign({},x)),lamp=validateLamp({bench:lb,connections:lr,switchClosed:true}),lampBroken=validateLamp({bench:lb,connections:lr.filter((x,i)=>i!==3),switchClosed:true}),lampOpen=validateLamp({bench:lb,connections:lr,switchClosed:false});
 const pe=A.experiments.parallel,pb=pe.required.slice(),pr=pe.requiredConnections.map(x=>Object.assign({},x)),parallel=validateParallel({bench:pb,connections:pr,switchClosed:true}),parallelBroken=validateParallel({bench:pb,connections:pr.filter((x,i)=>i!==6),switchClosed:true}),parallelOpen=validateParallel({bench:pb,connections:pr,switchClosed:false});
 const h=A.experiments.hooke,hbench=h.required.slice(),hrows=h.requiredConnections.map(x=>Object.assign({},x));
 const good=validate({bench,connections:rows,switchClosed:true});
 const open=validate({bench,connections:rows,switchClosed:false});
 const broken=validate({bench,connections:rows.filter((x,i)=>i!==4),switchClosed:true});
 const wrongMeter=rows.map((x,i)=>i===5?Object.assign({},x,{toPort:"negative"}):x);
 const wrong=validate({bench,connections:wrongMeter,switchClosed:true});
 const support=validateHooke({bench:hbench,connections:hrows}),brokenSupport=validateHooke({bench:hbench,connections:hrows.filter((x,i)=>i!==3)}),detachedRule=validateHooke({bench:hbench,connections:hrows.filter((x,i)=>i!==4)});
 const m=A.experiments.moments,mb=m.required.slice(),mr=m.requiredConnections.map(x=>Object.assign({},x)),moments=validateMoments({bench:mb,connections:mr}),brokenMoments=validateMoments({bench:mb,connections:mr.filter((x,i)=>i!==2)});
 const f=A.experiments.forceBalance,fb=f.required.slice(),fr=f.requiredConnections.map(x=>Object.assign({},x)),force=validateForceBalance({bench:fb,connections:fr}),brokenForce=validateForceBalance({bench:fb,connections:fr.filter((x,i)=>i!==3)});
 const pend=A.experiments.pendulum,pendulumBench=pend.required.slice(),pendulumRows=pend.requiredConnections.map(x=>Object.assign({},x)),pendulum=validatePendulum({bench:pendulumBench,connections:pendulumRows}),brokenPendulum=validatePendulum({bench:pendulumBench,connections:pendulumRows.filter((x,i)=>i!==1)});
 return {validParallelBranches:parallel.setupReady&&parallel.branchA&&parallel.branchB,openParallelKeepsSetup:parallelOpen.setupReady&&!parallelOpen.closedLoop,brokenParallelBranchRejected:!parallelBroken.setupReady,validLampLoop:lamp.setupReady&&lamp.closedLoop,openLampKeepsSetup:lampOpen.setupReady&&!lampOpen.closedLoop,brokenLampLoopRejected:!lampBroken.setupReady,validSeriesLoop:good.setupReady&&good.closedLoop,openSwitchKeepsSetupButOpensLoop:open.setupReady&&!open.closedLoop,brokenLoopRejected:!broken.setupReady,wrongVoltmeterPolarityRejected:!wrong.setupReady,validMechanicalSupport:support.setupReady,brokenLoadSupportRejected:!brokenSupport.setupReady,detachedRuleRejected:!detachedRule.setupReady,validMomentsSupport:moments.setupReady,brokenPivotRulePathRejected:!brokenMoments.setupReady,validPendulumSupport:pendulum.setupReady,brokenPendulumStringRejected:!brokenPendulum.setupReady,validForceBalanceSupport:force.setupReady,brokenSecondSensorRejected:!brokenForce.setupReady};
}
window.StudyHubOpenLabTopology=Object.freeze({validate,validatePendulum,validateParallel,validateLamp,validateHooke,validateMoments,validateForceBalance,runChecks});
})();