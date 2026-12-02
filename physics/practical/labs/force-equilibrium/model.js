(function(root){
"use strict";
const G=9.81,ANGLE_A_DEG=30,ANGLE_B_DEG=60;
const MASSES_KG=Object.freeze([0.05,0.10,0.15,0.20,0.25]);
const OFFSETS_N=Object.freeze([
 Object.freeze([[0,.01,-.01],[.01,0,-.01]]),
 Object.freeze([[-.01,.01,0],[0,-.01,.01]]),
 Object.freeze([[.01,0,-.01],[-.01,.01,0]]),
 Object.freeze([[0,-.01,.01],[.01,0,-.01]]),
 Object.freeze([[-.01,0,.01],[0,.01,-.01]])
]);
const rad=d=>d*Math.PI/180;
function idealTensions(mass){
 const m=Number(mass);if(!MASSES_KG.includes(m))throw new RangeError("Unsupported mass.");
 const a=rad(ANGLE_A_DEG),b=rad(ANGLE_B_DEG),weight=m*G,den=Math.sin(a+b);
 return {weight,tensionA:weight*Math.cos(b)/den,tensionB:weight*Math.cos(a)/den};
}
function readingFor(mass,sensor,repeatIndex){
 const i=MASSES_KG.indexOf(Number(mass));
 if(i<0||!Number.isInteger(repeatIndex)||repeatIndex<0||repeatIndex>2||!["A","B"].includes(sensor))throw new RangeError("Unknown mass, sensor or repeat index.");
 const j=sensor==="A"?0:1,p=idealTensions(Number(mass));
 return Math.max(0,Math.round((p[sensor==="A"?"tensionA":"tensionB"]+OFFSETS_N[i][j][repeatIndex])*100)/100);
}
function processReadings(readings){
 return MASSES_KG.filter(m=>Array.isArray(readings[m]?.A)&&readings[m].A.length===3&&Array.isArray(readings[m]?.B)&&readings[m].B.length===3).map(m=>{
  const A=readings[m].A.map(Number),B=readings[m].B.map(Number);
  if([...A,...B].some(v=>!Number.isFinite(v)||v<0))throw new TypeError("Force readings must be finite and non-negative.");
  const meanA=A.reduce((s,v)=>s+v,0)/3,meanB=B.reduce((s,v)=>s+v,0)/3;
  const halfRangeA=(Math.max(...A)-Math.min(...A))/2,halfRangeB=(Math.max(...B)-Math.min(...B))/2;
  const weight=m*G,verticalSupport=meanA*Math.sin(rad(ANGLE_A_DEG))+meanB*Math.sin(rad(ANGLE_B_DEG));
  const horizontalResidual=Math.abs(meanA*Math.cos(rad(ANGLE_A_DEG))-meanB*Math.cos(rad(ANGLE_B_DEG)));
  return {mass:m,weight,readingsA:A,readingsB:B,meanA,meanB,halfRangeA,halfRangeB,verticalSupport,horizontalResidual,percentageDifference:Math.abs(verticalSupport-weight)/weight*100};
 });
}
function linearFit(points){
 if(!Array.isArray(points)||points.length<2)return null;
 const xs=points.map(p=>Number(p.x)),ys=points.map(p=>Number(p.y));
 if([...xs,...ys].some(v=>!Number.isFinite(v)))throw new TypeError("Graph coordinates must be finite.");
 const xm=xs.reduce((s,v)=>s+v,0)/xs.length,ym=ys.reduce((s,v)=>s+v,0)/ys.length,d=xs.reduce((s,x)=>s+(x-xm)**2,0);
 if(d===0)throw new RangeError("Graph x-values must not all be equal.");
 const gradient=xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0)/d;
 return {gradient,intercept:ym-gradient*xm};
}
function plotPointMatches(ex,ey,x,y,xt,yt){return [ex,ey,x,y,xt,yt].every(Number.isFinite)&&Math.abs(ex-x)<=xt&&Math.abs(ey-y)<=yt;}
const api=Object.freeze({G,ANGLE_A_DEG,ANGLE_B_DEG,MASSES_KG,OFFSETS_N,idealTensions,readingFor,processReadings,linearFit,plotPointMatches});
root.ForceEquilibriumModel=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
