/* Positioning helpers for the virtual workbench. Coordinates are normalized to the stage. */
(() => {
"use strict";
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const snap=n=>Math.round(n/5)*5;
function defaultPosition(index){
 const slots=[[20,15],[50,15],[80,15],[20,38],[50,38],[80,38],[20,62],[50,62],[80,62],[20,85],[50,85],[80,85]];
 const slot=slots[((Math.max(0,Math.floor(index))%slots.length)+slots.length)%slots.length];
 return {x:slot[0],y:slot[1],rotation:0};
}
function sanitize(value,bench){
 const out={};
 bench.forEach((id,i)=>{
  const p=value&&value[id]||defaultPosition(i);
  const rotation=Number(p.rotation),safeRotation=Number.isFinite(rotation)?Math.round(rotation):0;
  out[id]={x:snap(clamp(Number.isFinite(Number(p.x))?Number(p.x):defaultPosition(i).x,20,80)),y:snap(clamp(Number.isFinite(Number(p.y))?Number(p.y):defaultPosition(i).y,15,85)),rotation:((safeRotation%360)+360)%360};
 });
 return out;
}
function move(placements,id,x,y){if(!placements[id])return placements;return Object.assign({},placements,{[id]:{...placements[id],x:snap(clamp(x,20,80)),y:snap(clamp(y,15,85))}});}
function moveSafe(placements,id,x,y,bench=[],stageWidth=400,stageHeight=330,cardWidth=92,cardHeight=90){
 if(!placements[id])return placements;
 const gap=8;
 const minX=(cardWidth+gap)/Math.max(1,stageWidth)*100,minY=(cardHeight+gap)/Math.max(1,stageHeight)*100;
 const others=bench.filter(other=>other!==id&&placements[other]).map(other=>placements[other]);
 const free=(cx,cy)=>others.every(p=>Math.abs(cx-p.x)>=minX||Math.abs(cy-p.y)>=minY);
 const tx=snap(clamp(x,20,80)),ty=snap(clamp(y,15,85));
 if(free(tx,ty))return move(placements,id,tx,ty);
 let best=null,bestDistance=Infinity;
 for(let cy=15;cy<=85;cy+=5)for(let cx=20;cx<=80;cx+=5){
  if(!free(cx,cy))continue;
  const distance=Math.pow((cx-tx)*stageWidth/100,2)+Math.pow((cy-ty)*stageHeight/100,2);
  if(distance<bestDistance){best={x:cx,y:cy};bestDistance=distance;}
 }
 return best?move(placements,id,best.x,best.y):placements;
}
function rotate(placements,id){if(!placements[id])return placements;return Object.assign({},placements,{[id]:{...placements[id],rotation:(placements[id].rotation+90)%360}});}
function add(placements,id,index){return Object.assign({},placements,{[id]:defaultPosition(index)});}
function remove(placements,id){const out=Object.assign({},placements);delete out[id];return out;}
function runChecks(){
 const p=sanitize({x:{x:200,y:-20,rotation:450},bad:{x:"oops"},infinite:{x:50,y:50,rotation:Infinity}},["x","bad","infinite"]);
 const m=move(p,"x",43,57),r=rotate(m,"x"),safe=moveSafe({a:{x:20,y:18,rotation:0},b:{x:50,y:18,rotation:0}},"a",50,18,["a","b"],400,330);
 return {bounds:p.x.x<=90&&p.x.y>=8,normalizesRotation:p.x.rotation===90,snapsMove:m.x.x%5===0&&m.x.y%5===0,rotatesByQuarterTurn:r.x.rotation===180,defaultsMissing:!!p.bad,nonFiniteRotationNormalized:p.infinite.rotation===0,avoidsCardOverlap:Math.abs(safe.a.x-safe.b.x)>=25.5||Math.abs(safe.a.y-safe.b.y)>=29.7};
}
window.StudyHubOpenLabPlacement=Object.freeze({defaultPosition,sanitize,move,moveSafe,rotate,add,remove,runChecks});
})();