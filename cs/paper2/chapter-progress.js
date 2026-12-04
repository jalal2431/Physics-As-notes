(function(){
'use strict';
const body=document.body,section=body.dataset.p2Section,total=Number(body.dataset.objectiveCount)||0,tools=Number(body.dataset.toolCount)||0;
if(!section)return;
const read=()=>{try{return JSON.parse(localStorage.getItem('cs-sec')||'{}')}catch(e){return {}}};
const used=()=>{try{return JSON.parse(localStorage.getItem('cs-sim')||'{}')}catch(e){return {}}};
const lo=()=>{try{return JSON.parse(localStorage.getItem('cs-lo')||'{}')}catch(e){return {}}};
const el=id=>document.getElementById(id);
function paint(){
 const r=read(),u=used(),l=lo(),done=Array.isArray(l[section])?l[section].filter(x=>x==='done').length:0,opened=Array.isArray(r[section])&&r[section].includes('overview'),usedCount=Array.isArray(u[section])?u[section].length:0;
 const pct=total?Math.round(done/total*100):0;
 const bar=el('p2-chapter-bar');if(bar)bar.style.width=pct+'%';
 const summary=el('p2-chapter-summary');if(summary)summary.textContent=done+' / '+total+' learning outcomes completed · '+(opened?'Section opened and marked read':'Not yet marked as read')+' · '+usedCount+' / '+tools+' interactive tools used';
 const btn=el('p2-chapter-mark');if(btn){btn.textContent=opened?'✓ Section marked as read':'Mark this section as read';btn.setAttribute('aria-pressed',String(opened));}
}
const btn=el('p2-chapter-mark');
if(btn)btn.addEventListener('click',()=>{const o=read();o[section]=Array.isArray(o[section])?o[section]:[];if(!o[section].includes('overview'))o[section].push('overview');localStorage.setItem('cs-sec',JSON.stringify(o));paint();});
window.addEventListener('storage',paint);window.addEventListener('cs-status',paint);window.addEventListener('p2-tool-used',paint);paint();
})();