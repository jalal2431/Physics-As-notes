"use strict";
const assert=require("node:assert/strict"),model=require("./model.js");
for(const mass of model.MASSES_KG){
 const p=model.idealTensions(mass),a=model.ANGLE_A_DEG*Math.PI/180,b=model.ANGLE_B_DEG*Math.PI/180;
 const vertical=p.tensionA*Math.sin(a)+p.tensionB*Math.sin(b),horizontal=p.tensionA*Math.cos(a)-p.tensionB*Math.cos(b);
 assert.ok(Math.abs(vertical-p.weight)<1e-10,"vertical forces balance");
 assert.ok(Math.abs(horizontal)<1e-10,"horizontal forces balance");
}
const readings={};
for(const m of model.MASSES_KG)readings[m]={A:[0,1,2].map(i=>model.readingFor(m,"A",i)),B:[0,1,2].map(i=>model.readingFor(m,"B",i))};
const rows=model.processReadings(readings);
assert.equal(rows.length,5);
assert.deepEqual(readings["0.05"].A,[0.25,0.26,0.24]);
assert.deepEqual(readings["0.05"].B,[0.43,0.42,0.41]);
const fit=model.linearFit(rows.map(r=>({x:r.weight,y:r.verticalSupport})));
assert.ok(Math.abs(fit.gradient-1)<0.02,"support force gradient should be close to unity");
assert.ok(Math.abs(fit.intercept)<0.01,"intercept should be close to zero");
assert.equal(model.plotPointMatches(1,2,1,2,.01,.01),true);
assert.equal(model.plotPointMatches(1,2,1.2,2,.01,.01),false);
assert.throws(()=>model.readingFor(.075,"A",0),RangeError);
assert.throws(()=>model.readingFor(.05,"C",0),RangeError);
assert.throws(()=>model.readingFor(.05,"A",3),RangeError);
assert.throws(()=>model.processReadings({0.05:{A:[1,2,NaN],B:[1,2,3]}}),TypeError);
console.log("Force-equilibrium model checks passed.");
