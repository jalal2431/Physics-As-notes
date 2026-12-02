(function(root){"use strict";
const HEADS_CM=Object.freeze([10,20,30,40,50]),VOLUME_ML=20,FLOW_COEFFICIENT=.42,MEAN_HEAD_FACTOR=.92;
const OFFSETS_S=Object.freeze([[-.1,0,.1],[0,.1,-.1],[.1,-.1,0],[-.1,.1,0],[0,-.1,.1]]);
function idealTime(head){const h=Number(head);if(!HEADS_CM.includes(h))throw new RangeError("Unsupported starting head.");return VOLUME_ML/(FLOW_COEFFICIENT*h*MEAN_HEAD_FACTOR)}
function readingFor(head,repeat){const i=HEADS_CM.indexOf(Number(head));if(i<0||!Number.isInteger(repeat)||repeat<0||repeat>2)throw new RangeError("Unknown head or repeat.");return Math.round((idealTime(head)+OFFSETS_S[i][repeat])*10)/10}
function processReadings(readings){return HEADS_CM.filter(h=>Array.isArray(readings[h])&&readings[h].length===3).map(h=>{const a=readings[h].map(Number);if(a.some(x=>!Number.isFinite(x)||x<=0))throw new TypeError("Times must be finite and positive.");const meanTime=a.reduce((s,x)=>s+x,0)/3,halfRange=(Math.max(...a)-Math.min(...a))/2,flowRate=VOLUME_ML/meanTime;return {headCm:h,readings:a,meanTime,halfRange,flowRate}})}
function linearFit(points){if(!Array.isArray(points)||points.length<2)return null;const xs=points.map(p=>Number(p.x)),ys=points.map(p=>Number(p.y));if([...xs,...ys].some(v=>!Number.isFinite(v)))throw new TypeError("Graph coordinates must be finite.");const xm=xs.reduce((s,x)=>s+x,0)/xs.length,ym=ys.reduce((s,y)=>s+y,0)/ys.length,d=xs.reduce((s,x)=>s+(x-xm)**2,0);if(!d)throw new RangeError("Head values must differ.");const gradient=xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0)/d;return {gradient,intercept:ym-gradient*xm}}
function plotPointMatches(ex,ey,x,y,xt,yt){return [ex,ey,x,y,xt,yt].every(Number.isFinite)&&Math.abs(ex-x)<=xt&&Math.abs(ey-y)<=yt}
const api=Object.freeze({HEADS_CM,VOLUME_ML,FLOW_COEFFICIENT,MEAN_HEAD_FACTOR,OFFSETS_S,idealTime,readingFor,processReadings,linearFit,plotPointMatches});
root.TubeFlowModel=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
