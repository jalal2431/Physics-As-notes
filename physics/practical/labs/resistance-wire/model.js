(function(root){
"use strict";
const RESISTANCE_PER_METRE_OHM_PER_M=4.0;
const SUPPLY_VOLTAGE_V=0.50;
const LENGTHS_M=Object.freeze([0.20,0.40,0.60,0.80,1.00]);
const VOLTAGE_OFFSETS=Object.freeze([
 Object.freeze([0,-0.01,0.01]),
 Object.freeze([0.01,0,-0.01]),
 Object.freeze([-0.01,0.01,0]),
 Object.freeze([0,0.01,-0.01]),
 Object.freeze([0.01,-0.01,0])
]);
const CURRENT_OFFSETS=Object.freeze([
 Object.freeze([0,0.001,-0.001]),
 Object.freeze([-0.001,0,0.001]),
 Object.freeze([0.001,-0.001,0]),
 Object.freeze([0,-0.001,0.001]),
 Object.freeze([-0.001,0.001,0])
]);
function readingFor(length,repeatIndex){
 const i=LENGTHS_M.indexOf(Number(length));
 if(i<0||!Number.isInteger(repeatIndex)||repeatIndex<0||repeatIndex>2)throw new RangeError("Unknown wire length or repeat index.");
 const voltage=Math.round((SUPPLY_VOLTAGE_V+VOLTAGE_OFFSETS[i][repeatIndex])*100)/100;
 const idealCurrent=voltage/(RESISTANCE_PER_METRE_OHM_PER_M*Number(length));
 const current=Math.round((idealCurrent+CURRENT_OFFSETS[i][repeatIndex])*1000)/1000;
 return {voltage,current};
}
function processReadings(readings){
 return LENGTHS_M.filter(length=>Array.isArray(readings[length])&&readings[length].length===3).map(length=>{
  const values=readings[length].map(row=>({voltage:Number(row.voltage),current:Number(row.current)}));
  if(values.some(row=>!Number.isFinite(row.voltage)||!Number.isFinite(row.current)||row.voltage<=0||row.current<=0))throw new TypeError("Meter readings must be finite and positive.");
  const resistances=values.map(row=>row.voltage/row.current);
  const meanVoltage=values.reduce((sum,row)=>sum+row.voltage,0)/3;
  const meanCurrent=values.reduce((sum,row)=>sum+row.current,0)/3;
  const meanResistance=resistances.reduce((sum,value)=>sum+value,0)/3;
  const resistanceHalfRange=(Math.max(...resistances)-Math.min(...resistances))/2;
  const percentageRepeatUncertainty=resistanceHalfRange/meanResistance*100;
  const percentageMeterUncertainty=(0.005/meanVoltage+0.0005/meanCurrent)*100;
  return {length,readings:values,resistances,meanVoltage,meanCurrent,meanResistance,resistanceHalfRange,percentageRepeatUncertainty,percentageMeterUncertainty};
 });
}
function linearFit(points){
 if(!Array.isArray(points)||points.length<2)return null;
 const xs=points.map(point=>Number(point.x)),ys=points.map(point=>Number(point.y));
 if(xs.some(value=>!Number.isFinite(value))||ys.some(value=>!Number.isFinite(value)))throw new TypeError("Graph points must be finite numbers.");
 const xMean=xs.reduce((a,b)=>a+b,0)/xs.length,yMean=ys.reduce((a,b)=>a+b,0)/ys.length;
 const denominator=xs.reduce((sum,x)=>sum+(x-xMean)**2,0);
 if(denominator===0)throw new RangeError("Graph x-values must not all be equal.");
 const gradient=xs.reduce((sum,x,i)=>sum+(x-xMean)*(ys[i]-yMean),0)/denominator;
 return {gradient,intercept:yMean-gradient*xMean};
}
function plotPointMatches(expectedLength,expectedResistance,plottedLength,plottedResistance,xTolerance,yTolerance){
 return [expectedLength,expectedResistance,plottedLength,plottedResistance,xTolerance,yTolerance].every(Number.isFinite)&&Math.abs(expectedLength-plottedLength)<=xTolerance&&Math.abs(expectedResistance-plottedResistance)<=yTolerance;
}
const api=Object.freeze({RESISTANCE_PER_METRE_OHM_PER_M,SUPPLY_VOLTAGE_V,LENGTHS_M,VOLTAGE_OFFSETS,CURRENT_OFFSETS,readingFor,processReadings,linearFit,plotPointMatches});
root.ResistanceWireModel=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
