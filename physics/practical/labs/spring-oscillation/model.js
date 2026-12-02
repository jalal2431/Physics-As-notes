(function(root){
"use strict";
const SPRING_CONSTANT_N_PER_M=20.0;
const MASSES_KG=Object.freeze([0.05,0.10,0.15,0.20,0.25]);
const OFFSETS_SECONDS=Object.freeze([
 Object.freeze([-0.03,0.02,0.00]),
 Object.freeze([0.01,-0.02,0.03]),
 Object.freeze([-0.01,0.03,-0.02]),
 Object.freeze([0.02,-0.01,0.00]),
 Object.freeze([-0.02,0.01,0.02])
]);
const idealPeriod=mass=>2*Math.PI*Math.sqrt(mass/SPRING_CONSTANT_N_PER_M);
function readingFor(mass,repeatIndex){
 const i=MASSES_KG.indexOf(Number(mass));
 if(i<0||!Number.isInteger(repeatIndex)||repeatIndex<0||repeatIndex>2)throw new RangeError("Unknown mass or repeat index.");
 const idealTime=10*idealPeriod(Number(mass));
 return Math.round((idealTime+OFFSETS_SECONDS[i][repeatIndex])*100)/100;
}
function processReadings(readings){
 return MASSES_KG.filter(m=>Array.isArray(readings[m])&&readings[m].length===3).map(m=>{
  const values=readings[m].map(Number);
  if(values.some(v=>!Number.isFinite(v)))throw new TypeError("Readings must be finite numbers.");
  const mean=values.reduce((a,b)=>a+b,0)/3;
  const period=mean/10;
  const halfRangeTime=(Math.max(...values)-Math.min(...values))/2;
  const periodUncertainty=halfRangeTime/10;
  const periodSquared=period*period;
  const periodSquaredUncertainty=2*period*periodUncertainty;
  const percentagePeriodSquaredUncertainty=periodSquared===0?0:100*periodSquaredUncertainty/periodSquared;
  return {mass:m,readings:values,meanTime:mean,period,periodSquared,halfRangeTime,periodUncertainty,periodSquaredUncertainty,percentagePeriodSquaredUncertainty};
 });
}
function linearFit(points){
 if(!Array.isArray(points)||points.length<2) return null;
 const xs=points.map(p=>Number(p.x)),ys=points.map(p=>Number(p.y));
 if(xs.some(v=>!Number.isFinite(v))||ys.some(v=>!Number.isFinite(v)))throw new TypeError("Graph points must be finite numbers.");
 const xMean=xs.reduce((a,b)=>a+b,0)/xs.length,yMean=ys.reduce((a,b)=>a+b,0)/ys.length;
 const denominator=xs.reduce((a,x)=>a+(x-xMean)**2,0);
 if(denominator===0)throw new RangeError("Graph x-values must not all be equal.");
 const gradient=xs.reduce((a,x,i)=>a+(x-xMean)*(ys[i]-yMean),0)/denominator;
 return {gradient,intercept:yMean-gradient*xMean};
}
function plotPointMatches(expectedMass,expectedPeriodSquared,plottedMass,plottedPeriodSquared,xTolerance,yTolerance){return [expectedMass,expectedPeriodSquared,plottedMass,plottedPeriodSquared,xTolerance,yTolerance].every(Number.isFinite)&&Math.abs(expectedMass-plottedMass)<=xTolerance&&Math.abs(expectedPeriodSquared-plottedPeriodSquared)<=yTolerance;}
const api=Object.freeze({SPRING_CONSTANT_N_PER_M,MASSES_KG,OFFSETS_SECONDS,idealPeriod,readingFor,processReadings,linearFit,plotPointMatches});
root.SpringOscillationModel=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
