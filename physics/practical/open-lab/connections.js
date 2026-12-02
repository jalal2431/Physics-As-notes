/* Generic, deterministic apparatus connection validation for Open Laboratory. */
(() => {
"use strict";
const key=(a,b)=>[a,b].sort().join("::");
function inspect(experiment,bench,connections){
 const required=experiment.requiredConnections||[];
 const present=new Set(bench);
 const apparatusReady=experiment.required.every(id=>present.has(id));
 const usable=connections.filter(c=>present.has(c.from)&&present.has(c.to)&&c.from!==c.to);
 const actual=new Set(usable.map(c=>key(c.from,c.to)));
 const missing=required.filter(c=>!actual.has(key(c.from,c.to)));
 const expected=new Set(required.map(c=>key(c.from,c.to)));
 const unexpected=usable.filter(c=>!expected.has(key(c.from,c.to)));
 return {apparatusReady,missing,unexpected,ready:apparatusReady&&missing.length===0&&unexpected.length===0};
}
function add(connections,from,to){
 if(!from||!to||from===to)throw new Error("Choose two different apparatus items.");
 if(connections.some(c=>key(c.from,c.to)===key(from,to)))return connections.slice();
 return connections.concat([{from,to}]);
}
function remove(connections,index){return connections.filter((_,i)=>i!==index);}
function runChecks(){
 const e={required:["a","b","c"],requiredConnections:[{from:"a",to:"b"},{from:"b",to:"c"}]};
 const partial=inspect(e,["a","b","c"],[{from:"a",to:"b"}]);
 const complete=inspect(e,["a","b","c"],[{from:"a",to:"b"},{from:"b",to:"c"}]);
 const extra=inspect(e,["a","b","c"],[{from:"a",to:"b"},{from:"b",to:"c"},{from:"a",to:"c"}]);
 return {missingConnectionBlocks:!partial.ready&&partial.missing.length===1,validGraphUnlocks:complete.ready,unexpectedConnectionBlocks:!extra.ready&&extra.unexpected.length===1,apparatusMissingBlocks:!inspect(e,["a","b"],[{from:"a",to:"b"}]).ready};
}
window.StudyHubOpenLabConnections=Object.freeze({key,inspect,add,remove,runChecks});
})();