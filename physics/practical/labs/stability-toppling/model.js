(function(root){"use strict";
const G=9.81,BASE_WIDTH_M=0.10,HALF_WIDTH_M=BASE_WIDTH_M/2,FRICTION_COEFFICIENT=0.80;
const HEIGHTS_M=Object.freeze([0.080,0.100,0.120,0.140,0.160]);
const ANGLE_OFFSETS_DEG=Object.freeze([[-.1,0,.1],[0,.1,-.1],[.1,-.1,0],[-.1,.1,0],[0,-.1,.1]]);
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
function idealCriticalAngle(height){const h=Number(height);if(!HEIGHTS_M.includes(h))throw new RangeError("Unsupported centre-of-mass height.");const ratio=HALF_WIDTH_M/h;if(ratio>=FRICTION_COEFFICIENT)throw new RangeError("Sliding would occur before toppling for these parameters.");return deg(Math.atan(ratio))}
function slidingAngle(){return deg(Math.atan(FRICTION_COEFFICIENT))}
function readingFor(height,repeatIndex){const i=HEIGHTS_M.indexOf(Number(height));if(i<0||!Number.isInteger(repeatIndex)||repeatIndex<0||repeatIndex>2)throw new RangeError("Unknown height or repeat index.");return Math.round((idealCriticalAngle(height)+ANGLE_OFFSETS_DEG[i][repeatIndex])*10)/10}
function processReadings(readings){return HEIGHTS_M.filter(h=>Array.isArray(readings[h])&&readings[h].length===3).map(h=>{const a=readings[h].map(Number);if(a.some(v=>!Number.isFinite(v)||v<=0||v>=slidingAngle()))throw new TypeError("Critical-angle readings must be finite, positive and below the sliding threshold.");const mean=a.reduce((s,v)=>s+v,0)/3,halfRange=(Math.max(...a)-Math.min(...a))/2;return{heightM:h,readings:a,meanAngleDeg:mean,halfRangeDeg:halfRange,tanMeanAngle:Math.tan(rad(mean)),inverseHeightPerM:1/h,baseHalfWidthFromPoint:h*Math.tan(rad(mean))}})}
function linearFit(points){if(!Array.isArray(points)||points.length<2)return null;const xs=points.map(p=>Number(p.x)),ys=points.map(p=>Number(p.y));if([...xs,...ys].some(v=>!Number.isFinite(v)))throw new TypeError("Graph coordinates must be finite.");const xm=xs.reduce((s,v)=>s+v,0)/xs.length,ym=ys.reduce((s,v)=>s+v,0)/ys.length,d=xs.reduce((s,x)=>s+(x-xm)**2,0);if(d===0)throw new RangeError("Graph x-values must not all be equal.");const gradient=xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0)/d;return{gradient,intercept:ym-gradient*xm}}
function estimateHalfWidth(fit){return fit&&Number.isFinite(fit.gradient)?fit.gradient:null}
const api=Object.freeze({G,BASE_WIDTH_M,HALF_WIDTH_M,FRICTION_COEFFICIENT,HEIGHTS_M,ANGLE_OFFSETS_DEG,idealCriticalAngle,slidingAngle,readingFor,processReadings,linearFit,estimateHalfWidth});
root.StabilityTopplingModel=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
