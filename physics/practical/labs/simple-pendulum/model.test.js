"use strict";
const assert=require("node:assert/strict"),m=require("./model.js");
assert.deepEqual(m.LENGTHS_M,[.3,.4,.5,.6,.7]);assert(Math.abs(m.periodAt(.4)-1.269)<.003);
const readings=Object.fromEntries(m.LENGTHS_M.map(L=>[L,[0,1,2].map(i=>m.readingFor(L,i))]));
const rows=m.processReadings(readings);assert.equal(rows.length,5);assert(rows.every(r=>r.period>0&&r.periodSquared>0&&r.readings.length===3));
const fit=m.linearFit(rows.map(r=>({x:r.lengthM,y:r.periodSquared}))),g=m.recoverG(fit);
assert(Math.abs(g-m.G_M_S2)/m.G_M_S2<.015);assert(m.pointMatches(.4,1.6,.4,1.6,.01,.01));assert(!m.pointMatches(.4,1.6,.5,1.6,.01,.01));
assert.throws(()=>m.periodAt(.35),RangeError);assert.throws(()=>m.readingFor(.4,3),RangeError);assert.throws(()=>m.processReadings({.3:[1,2]}),TypeError);assert.throws(()=>m.recoverG({gradient:0}),RangeError);
console.log("Simple pendulum model tests passed.");
