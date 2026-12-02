(function(root){
"use strict";
const RULE_MASS_G=100,FIXED_MASS_G=10;
const MASSES_G=Object.freeze([60,100,140,180,220,260]);
const OFFSETS_CM=Object.freeze([[-.1,0,.1],[0,.1,-.1],[.1,-.1,0],[-.1,.1,0],[0,-.1,.1],[.1,0,-.1]]);
function idealDistance(massG){
 const m=Number(massG);if(!Number.isFinite(m)||m<=0)throw new RangeError("Load mass must be finite and positive.");
 return (900+45*RULE_MASS_G)/(m+FIXED_MASS_G+RULE_MASS_G);
}
function readingFor(massG,repeatIndex){
 const i=MASSES_G.indexOf(Number(massG));if(i<0||!Number.isInteger(repeatIndex)||repeatIndex<0||repeatIndex>2)throw new RangeError("Unknown mass or repeat index.");
 return Math.round((idealDistance(Number(massG))+OFFSETS_CM[i][repeatIndex])*10)/10;
}
function processReadings(readings){
 return MASSES_G.filter(m=>Array.isArray(readings[m])&&readings[m].length===3).map(m=>{
  const values=readings[m].map(Number);if(values.some(v=>!Number.isFinite(v)||v<=0))throw new TypeError("Pivot distances must be finite and positive.");
  const mean=values.reduce((s,v)=>s+v,0)/3,halfRange=(Math.max(...values)-Math.min(...values))/2,n=m/FIXED_MASS_G,inverseDistance=1/mean;
  return {massG:m,n,readings:values,meanDistance:mean,halfRange,inverseDistance};
 });
}
function linearFit(points){
 if(!Array.isArray(points)||points.length<2)return null;const xs=points.map(p=>Number(p.x)),ys=points.map(p=>Number(p.y));
 if([...xs,...ys].some(v=>!Number.isFinite(v)))throw new TypeError("Graph coordinates must be finite.");
 const xm=xs.reduce((s,v)=>s+v,0)/xs.length,ym=ys.reduce((s,v)=>s+v,0)/ys.length,d=xs.reduce((s,x)=>s+(x-xm)**2,0);
 if(d===0)throw new RangeError("Graph x-values must not all be equal.");
 const gradient=xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0)/d;return {gradient,intercept:ym-gradient*xm};
}
function estimateRuleMass(fit){if(!fit||!Number.isFinite(fit.gradient)||fit.gradient===0)return null;return FIXED_MASS_G*fit.intercept/fit.gradient-FIXED_MASS_G;}
function plotPointMatches(ex,ey,x,y,xt,yt){return [ex,ey,x,y,xt,yt].every(Number.isFinite)&&Math.abs(ex-x)<=xt&&Math.abs(ey-y)<=yt;}
const api=Object.freeze({RULE_MASS_G,FIXED_MASS_G,MASSES_G,OFFSETS_CM,idealDistance,readingFor,processReadings,linearFit,estimateRuleMass,plotPointMatches});
root.MomentsBalanceModel=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
