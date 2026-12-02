"use strict";
const assert=require("node:assert/strict"),m=require("./model.js");
assert.deepEqual(m.CONFIGS,["single","series","parallel"]);
assert.equal(m.effectiveK("single"),18);assert.equal(m.effectiveK("series"),9);assert.equal(m.effectiveK("parallel"),36);
assert(Math.abs(m.periodAt(.2,"series")-2*Math.PI*Math.sqrt(.2/9))<1e-12);
const readings=Object.fromEntries(m.CONFIGS.map(c=>[c,Object.fromEntries(m.MASSES_KG.map(x=>[x,[0,1,2].map(i=>m.readingFor(x,c,i))]))]));
const processed=m.processReadings(readings);assert.equal(processed.length,3);
for(const d of processed){assert.equal(d.rows.length,5);const fit=m.linearFit(d.rows.map(r=>({x:r.massKg,y:r.periodSquared})));const k=m.recoverK(fit);assert(Math.abs(k-m.effectiveK(d.config))/m.effectiveK(d.config)<.025, d.config+" effective spring constant recovery");assert(d.rows.every(r=>r.readings.length===3&&r.period>0&&r.periodSquared>0))}
assert(m.pointMatches(.2,.4,.2,.4,.01,.01));assert(!m.pointMatches(.2,.4,.3,.4,.01,.01));
assert.throws(()=>m.effectiveK("invalid"),RangeError);assert.throws(()=>m.periodAt(.11,"single"),RangeError);assert.throws(()=>m.readingFor(.1,"series",3),RangeError);
assert.throws(()=>m.processReadings({single:{.1:[1,2]}}),TypeError);assert.throws(()=>m.recoverK({gradient:0}),RangeError);
console.log("Spring combinations model tests passed.");
