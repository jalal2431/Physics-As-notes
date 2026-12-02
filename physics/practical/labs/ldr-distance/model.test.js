"use strict";
const assert=require("node:assert/strict"),m=require("./model.js");
assert.deepEqual(m.DISTANCES_CM,[10,15,20,25,30,35]);
assert.equal(m.resistanceAt(10),940);
assert.equal(m.resistanceAt(20),1660);
assert.equal(m.resistanceAt(35),3640);
for(const d of m.DISTANCES_CM){const a=[0,1,2].map(i=>m.readingFor(d,i));assert.equal(a.length,3);assert(a.every(v=>v>0&&v<m.SUPPLY_V));assert.equal(m.readingFor(d,1),m.readingFor(d,1));}
const readings=Object.fromEntries(m.DISTANCES_CM.map(d=>[d,[0,1,2].map(i=>m.readingFor(d,i))]));
const rows=m.processReadings(readings);assert.equal(rows.length,6);assert(rows.every(r=>r.meanResistance>0&&r.halfRange>=0));
const fit=m.linearFit(rows.map(r=>({x:r.distanceSquaredCm2,y:r.meanResistance})));
assert(Math.abs(fit.gradient-m.OHM_PER_CM2)<0.08, "processed graph should recover configured gradient");
assert(Math.abs(fit.intercept-m.DARK_OFFSET_OHM)<35, "intercept should recover dark offset");
assert(m.pointMatches(100,940,100,940,1,1));
assert(!m.pointMatches(100,940,120,940,1,1));
assert.throws(()=>m.readingFor(12,0),RangeError);
assert.throws(()=>m.readingFor(10,3),RangeError);
assert.throws(()=>m.resistanceFromVoltage(5),RangeError);
assert.throws(()=>m.processReadings({10:[1,2]}),TypeError);
console.log("LDR distance model tests passed.");