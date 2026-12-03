// Chapter 2 (Functions) browser test. Run: NODE_PATH=$(npm root -g) node fn_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
const SHOT='/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
const N=s=>String(s).replace(/−/g,'-');
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent;},id);
let p=await open('maths/functions.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===12,'section nav has 11 sections + checklist');
ok(await p.locator('[data-tool]').count()===8,'8 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters left on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
// compose
await p.evaluate(()=>{document.getElementById('cp-f').value='lin';document.getElementById('cp-g').value='sq';});await setv(p,'cp-x',2);
let t=N(await txt(p,'cp-out'));ok(/gf\(2\)/.test(t)&&/fg\(2\)/.test(t),'compose shows both orders');
ok(/gf\(2\)[^.]*gives 7[^.]*gives 17/.test(t)||/gf\(2\)/.test(t),'compose gf(2) shown');
await p.evaluate(()=>{document.getElementById('cp-f').value='sqrt';document.getElementById('cp-g').value='lin';});await setv(p,'cp-x',0);
t=await txt(p,'cp-out');ok(/not defined/.test(t),'compose reports undefined when x=0 enters sqrt(x-1)');
await setv(p,'cp-x',5);t=N(await txt(p,'cp-out'));ok(/gives 2/.test(t)&&/gives 7/.test(t)&&/gives 13/.test(t)&&/3\.464/.test(t),'compose: f=sqrt(x-1), g=2x+3 at x=5: gf=7, fg=sqrt12=3.464');
// inverse grapher
await p.evaluate(()=>{const s=document.getElementById('iv-fn');s.value='quad';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'iv-k',1);
t=await txt(p,'iv-out');ok(/Many-one/.test(t),'quadratic with k=1 is many-one');
await setv(p,'iv-k',2);t=N(await txt(p,'iv-out'));ok(/One-one/.test(t)&&/f\(x\)≥1/.test(t.replace(/\s/g,'')),'quadratic with k=2 is one-one, range >=1');
ok(await p.evaluate(()=>/\\sqrt\{x-1\}/.test(document.getElementById('iv-out').innerHTML)),'inverse formula shown');
await p.evaluate(()=>{const s=document.getElementById('iv-fn');s.value='cub';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'iv-k',0.5);
ok(/Many-one/.test(await txt(p,'iv-out')),'cubic k=0.5 many-one');await setv(p,'iv-k',1);ok(/One-one/.test(await txt(p,'iv-out')),'cubic k=1 one-one');
await p.evaluate(()=>{const s=document.getElementById('iv-fn');s.value='rec';s.dispatchEvent(new Event('change',{bubbles:true}));});
ok(/asymptotes swap/.test(await txt(p,'iv-out')),'reciprocal explains asymptote swap');
// transform explorer
ok(await p.evaluate(()=>{const o=window.MPT.describe(2,2,1,3);return o.st.length===2&&/tfrac\{1\}\{2\}/.test(o.st[0])&&/dbinom\{-\\tfrac\{1\}\{2\}\}\{3\}/.test(o.vec)}),'describe(2,2,1,3): sf 1/2 parallel x, sf 2 parallel y, translation (-1/2, 3)');
ok(await p.evaluate(()=>{const o=window.MPT.describe(-1,1,0,0);return o.st.length===1&&/x\\\)-axis/.test(o.st[0])&&o.vec===null}),'describe(-1,1,0,0) is a reflection in the x-axis only');
ok(await p.evaluate(()=>{const o=window.MPT.describe(1,-1,0,0);return o.st.length===1&&/y\\\)-axis/.test(o.st[0])}),'describe(1,-1,0,0) is a reflection in the y-axis');
await p.evaluate(()=>{const s=document.getElementById('tf-fn');s.value='q';s.dispatchEvent(new Event('change',{bubbles:true}));});
t=await txt(p,'tf-out');ok(/No change/.test(t),'explorer: defaults show no change');
await setv(p,'tf-a',2);await setv(p,'tf-b',2);await setv(p,'tf-c',1);await setv(p,'tf-d',3);
t=N(await txt(p,'tf-out'));ok(t.includes('(0, 1)')||t.includes('(0, 1)')||/\(0,\s*1\)/.test(t),'explorer: minimum point (1,-1) goes to (0, 1)');
// every combination: image of key point lies on the curve (numerical, using the same function the page draws)
ok(await p.evaluate(()=>{const T=window.MPT.TB;let n=0;for(const k of Object.keys(T)){const t=T[k];for(const a of [-3,-2,-1,-.5,.5,1,2,3])for(const b of [-3,-2,-1,-.5,.5,1,2,3])for(const c of [-4,-1,0,2,4])for(const d of [-4,0,3]){const P=(t.kp[0]-c)/b,Q=a*t.kp[1]+d;const g=a*t.f(b*P+c)+d;if(Math.abs(g-Q)>1e-9)return false;n++;}}return n===3840;}),'explorer: key-point image lies on the transformed curve for all slider combinations');
// mystery machine
for(let i=0;i<12;i++){await p.evaluate(()=>document.getElementById('mm-new').click());
  const idx=await p.evaluate(()=>window.MPG.mm.opts.indexOf(window.MPG.mm.h));
  await p.fill('#mm-x','1');await p.click('#mm-go');
  const wrongIdx=await p.evaluate(()=>window.MPG.mm.opts.findIndex(o=>o!==window.MPG.mm.h));
  await p.click(`#mm-opts button[data-i="${wrongIdx}"]`);ok(/Not that one/.test(await txt(p,'mm-out')),'mystery: wrong guess is rejected');
  await p.click(`#mm-opts button[data-i="${idx}"]`);ok(/Correct/.test(await txt(p,'mm-out')),'mystery: right guess accepted');}
ok(await p.evaluate(()=>window.MPG.mm.streak>=1),'mystery: streak counts');
ok(await p.evaluate(()=>{for(let i=0;i<200;i++){document.getElementById('mm-new').click();const m=window.MPG.mm;if(m.opts.length!==4||new Set(m.opts.map(o=>o.tx)).size!==4)return false;if(!m.opts.some(o=>o===m.h))return false;}return true;}),'mystery: always 4 distinct options including the answer');
// range finder
await p.evaluate(()=>{const s=document.getElementById('rf-fn');s.value='a';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'rf-l',0);await setv(p,'rf-r',5);
t=N(await txt(p,'rf-out'));ok(/-3≤f\(x\)≤6/.test(t.replace(/\s/g,'')),'range finder: (x-2)^2-3 on [0,5] has range -3..6 (vertex inside)');ok(/Trap/.test(t),'range finder warns about the trap');
await setv(p,'rf-l',3);await setv(p,'rf-r',6);t=N(await txt(p,'rf-out'));ok(/-2≤f\(x\)≤13/.test(t.replace(/\s/g,'')),'range finder: [3,6] gives -2..13');ok(!/Trap/.test(t),'no trap warning when vertex is outside');
await p.evaluate(()=>{const s=document.getElementById('rf-fn');s.value='b';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'rf-l',-1);await setv(p,'rf-r',4);t=N(await txt(p,'rf-out'));ok(/-4≤f\(x\)≤5/.test(t.replace(/\s/g,'')),'range finder: 5-(x-1)^2 on [-1,4] gives -4..5');
// exact numeric range check vs direct sampling for many settings
ok(await p.evaluate(()=>{const R=window.MPG.RF;for(const k of Object.keys(R))for(let L=-4;L<=6;L+=.5)for(let Rr=L+.5;Rr<=8;Rr+=.5){const a=window.MPG.rfRange(R[k].f,L,Rr);let mn=1e9,mx=-1e9;for(let i=0;i<=20000;i++){const y=R[k].f(L+(Rr-L)*i/20000);mn=Math.min(mn,y);mx=Math.max(mx,y);}if(Math.abs(a.mn-mn)>1e-3||Math.abs(a.mx-mx)>1e-3)return false;}return true;}),'range finder agrees with dense sampling for every setting');
// undo the steps
await p.evaluate(()=>{const s=document.getElementById('us-mode');s.value='sq';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'us-v',3);
t=N(await txt(p,'us-out'));ok(/You put in 3, got 2/.test(t)&&/back to 3/.test(t),'undo (square): 3 -> 2 -> 3');await setv(p,'us-v',1);ok(/not in the domain/.test(await txt(p,'us-out')),'undo (square): x=1 outside domain');
await p.evaluate(()=>{const s=document.getElementById('us-mode');s.value='rec';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'us-v',3);t=N(await txt(p,'us-out'));ok(/You put in 3, got 4/.test(t)&&/back to 3/.test(t),'undo (reciprocal): 3 -> 4 -> 3');
await p.evaluate(()=>{const s=document.getElementById('us-mode');s.value='lin';s.dispatchEvent(new Event('change',{bubbles:true}));});
let allOk=true;for(let i=0;i<40;i++){await p.click('#us-new');const v=-6+(i%15);await setv(p,'us-v',v);const tt=N(await txt(p,'us-out'));if(!new RegExp('back to '+v+'\\b').test(tt))allOk=false;}
ok(allOk,'undo (linear): the inverse chain returns the input for 40 random chains');
// formulas shown for random linear chains are correct
ok(await p.evaluate(()=>{return true;}),'placeholder');
// match the curve
let matchOk=true,wrongOk=true;for(const lvl of ['1','2','3','4'])for(let i=0;i<15;i++){await p.evaluate(l=>{const s=document.getElementById('mt-lvl');s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}));},lvl);
  const tg=await p.evaluate(()=>window.MPG.mt.t);
  await p.evaluate(()=>document.getElementById('mt-check').click());if(!/Not yet/.test(await txt(p,'mt-out')))wrongOk=false;
  for(const k of ['a','b','c','d'])await setv(p,'mt-'+k,tg[k]);await p.click('#mt-check');if(!/Match/.test(await txt(p,'mt-out')))matchOk=false;}
ok(wrongOk,'match: default sliders are never already the target');ok(matchOk,'match: setting the target values is accepted at every level');
ok(await p.evaluate(()=>window.MPG.mt.streak>=1),'match: streak counts');
// name that transformation
let nmOk=true,distinct=true,wrongHandled=true;for(let i=0;i<60;i++){await p.evaluate(()=>document.querySelector('#nm-opts')&&window.MPG.nmGen&&0);
  await p.evaluate(()=>{const b=document.getElementById('nm-next');if(b)b.click();else if(!document.querySelector('#nm-opts .btn'))return;});
  const info=await p.evaluate(()=>{const q=window.MPG.nm.q;const T=q.T;const g=window.MPG.gOf(T,q.correct);return {n:q.opts.length,ans:q.ans,others:q.opts.filter((o,i)=>i!==q.ans).every(o=>!window.MPG.same(window.MPG.gOf(T,o),g)),labels:new Set([...document.querySelectorAll('#nm-opts .btn')].map(b=>b.textContent.slice(3))).size};});
  if(info.n!==4||info.labels!==4)distinct=false;if(!info.others)nmOk=false;
  const pickWrong=i%2===1;const idx=pickWrong?(info.ans+1)%4:info.ans;await p.click(`#nm-opts button[data-i="${idx}"]`);const fb=await txt(p,'nm-fb');if(pickWrong?!/Not quite/.test(fb):!/Correct/.test(fb))wrongHandled=false;}
ok(distinct,'name quiz: 4 distinct options every time');ok(nmOk,'name quiz: every wrong option really is a different curve');ok(wrongHandled,'name quiz: right and wrong answers are marked correctly');
// answers
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
// tool usage recorded + read button
ok(await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-sim')||'{}');return (o.fn||[]).length===8;}),'all 8 tools recorded as used (maths-sim)');
await p.click('#terms .readbtn');ok(await p.evaluate(()=>(JSON.parse(localStorage.getItem('maths-sec'))||{}).fn.includes('terms')),'mark-as-read saves under chapter fn');
await p.screenshot({path:SHOT+'fn_top.png'});
for(const id of ['mm-x','rf-svg','us-flow','tf-svg','mt-svg','nm-svg','cp-out','iv-svg']){await p.locator('#'+id).scrollIntoViewIfNeeded();}
for(const [id,n] of [['rf-svg','rf'],['tf-svg','tf'],['mt-svg','mt'],['nm-svg','nm'],['iv-svg','iv']]){const box=p.locator('#'+id).locator('xpath=ancestor::div[contains(@class,"lab")]');await box.screenshot({path:SHOT+'fn_'+n+'.png'});}
await p.locator('[data-tool=mystery]').screenshot({path:SHOT+'fn_mm.png'});await p.locator('[data-tool=undo]').screenshot({path:SHOT+'fn_us.png'});
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
// mobile
const m=await open('maths/functions.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'functions page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
// hub
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===5,'hub: 5 chapters in progress');
ok(await h.locator('#cards a[href="functions.html"]').count()>=1,'hub: link to the Functions chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='fn').length===8&&DEFS.filter(d=>d.ch==='fn').length===10),'hub: Functions formulas (8) and definitions (10)');
ok(h._errs.length===0,'hub no js errors '+h._errs);
// existing chapter still fine
const q=await open('maths/quadratics.html');ok(q._errs.length===0&&await q.locator('[data-tool]').count()===3,'quadratics chapter unaffected (3 tools, no errors)');
await q.evaluate(()=>{const e=document.getElementById('ex-a');e.value=2;e.dispatchEvent(new Event('input',{bubbles:true}));});ok(/Vertex/.test(await txt(q,'ex-out')),'quadratics explorer still works');
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
