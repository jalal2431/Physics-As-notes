// Chapter 4 (Circular measure) browser test. Run: NODE_PATH=$(npm root -g) node cm_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
const SHOT='/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent;},id);
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},[id,v]);
let p=await open('maths/circular_measure.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===11,'section nav has 10 sections + checklist');
ok(await p.locator('[data-tool]').count()===8,'8 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[|\\\)/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters left on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
// ---- unwrap
ok(await p.evaluate(()=>{let good=true;for(let r=1;r<=8;r+=.5)for(let n=0;n<=6.25;n+=.25){for(const [id,v] of [['uw-r',r],['uw-n',n]]){const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}
  const u=window.MPC.uw;if(Math.abs(u.s-n*r)>1e-12||Math.abs(u.theta-n)>1e-12||Math.abs(u.deg-n*180/Math.PI)>1e-9||Math.abs(u.frac-n/(2*Math.PI))>1e-12)good=false;}return good;}),'unwrap: arc = n r, angle = n radians whatever the radius (corner and interior settings)');
await setv(p,'uw-r',4);await setv(p,'uw-n',1);ok(/57\.3/.test(await txt(p,'uw-out')),'unwrap: one string is 57.3 degrees');
// ---- dashboard: every angle and radius
ok(await p.evaluate(()=>{let good=true;for(let r=1;r<=8;r+=.5)for(let d=5;d<=360;d+=5){for(const [id,v] of [['da-deg',d],['da-r',r]]){const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}
  const u=window.MPC.da,th=d*Math.PI/180;if(Math.abs(u.s-r*th)>1e-9||Math.abs(u.A-0.5*r*r*th)>1e-9||Math.abs(u.per-(2*r+r*th))>1e-9||Math.abs(u.frac-d/360)>1e-12)good=false;
  if(Math.abs(u.sC.n/u.sC.d*Math.PI-r*th)>1e-9||Math.abs(u.aC.n/u.aC.d*Math.PI-0.5*r*r*th)>1e-9||Math.abs(u.piq.n/u.piq.d*Math.PI-th)>1e-12)good=false;}return good;}),'dashboard: s, A, perimeter, fraction and exact pi forms agree for all 72 angles x 15 radii');
await setv(p,'da-deg',360);await setv(p,'da-r',5);ok(Math.abs((await p.evaluate(()=>window.MPC.da.A))-Math.PI*25)<1e-9&&Math.abs((await p.evaluate(()=>window.MPC.da.s))-10*Math.PI)<1e-9,'dashboard: 360 degrees gives the whole circle');
ok(await p.locator('#da-svg circle').count()>=2,'dashboard: full circle is drawn at 360 degrees');
// ---- convert game
let cvOk=true,cvDistinct=true,cvFb=true;
for(let i=0;i<300;i++){
  const info=await p.evaluate(()=>{const q=window.MPC.cv.q;const parse=s=>{let m=s.match(/Convert \\\((\d+)\^\\circ\\\) to radians/);if(m)return {k:'d2r',t:+m[1]*Math.PI/180};
      m=s.match(/Convert \\\((\\dfrac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi)\\\) radians/);if(m){const n=m[2]!==undefined?(m[2]===''?1:+m[2]):(m[4]===''?1:+m[4]);const d=m[3]?+m[3]:1;return {k:'r2d',t:n/d*180};}
      if(/1 radian/.test(s))return {k:'one',t:180/Math.PI};return null;};
    const pr=parse(q.prompt);const tx=q.opts.map(o=>o.tx);
    return {pr,ans:q.ans,n:q.opts.length,uniq:new Set(tx).size,okV:Math.abs(q.opts[q.ans].v-q.target)<(pr&&pr.k==='one'?0.05:1e-9),othersDiff:q.opts.every((o,k)=>k===q.ans||Math.abs(o.v-q.target)>(pr&&pr.k==='one'?0.05:1e-9)),tgtMatches:pr&&Math.abs(pr.t-q.target)<1e-9};});
  if(!info.pr||!info.tgtMatches||!info.okV||!info.othersDiff)cvOk=false;if(info.n!==4||info.uniq!==4)cvDistinct=false;
  const wrong=i%2===1;const idx=wrong?(info.ans+1)%4:info.ans;await p.click(`#cv-opts button[data-i="${idx}"]`);const fb=await txt(p,'cv-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))cvFb=false;
  if(wrong)await p.click(`#cv-opts button[data-i="${info.ans}"]`);await p.evaluate(()=>{const b=document.getElementById('cv-next');if(b)b.click();});}
ok(cvOk,'convert: the question parses to the same target as the answer key, correct option matches, wrong ones do not');ok(cvDistinct,'convert: 4 distinct options every time');ok(cvFb,'convert: right and wrong answers are marked correctly');
ok(await p.evaluate(()=>window.MPC.cv.best>=1),'convert: streak counted');
// ---- wrap game
let wrOk=true,wrBad=true;
await p.evaluate(()=>document.getElementById('wr-new').click());
await p.locator('#wr-svg').scrollIntoViewIfNeeded();let bb=await p.locator('#wr-svg').boundingBox();
const clickAt=async a=>{const x=bb.x+(180+90*Math.cos(a))/360*bb.width,y=bb.y+(150-90*Math.sin(a))/300*bb.height;await p.mouse.click(x,y);};
await p.click('#wr-check');ok(/Click on the circle first/.test(await txt(p,'wr-out')),'wrap: checking with no marker asks you to click first');
for(let i=0;i<45;i++){const t=await p.evaluate(()=>window.MPC.wr.t.v);
  if(i%3===0){await clickAt(t+Math.PI);await p.click('#wr-check');if(!/Not quite/.test(await txt(p,'wr-out')))wrBad=false;}
  else{await clickAt(t+0.1);await p.click('#wr-check');if(!/Yes\./.test(await txt(p,'wr-out')))wrOk=false;}
  await p.click('#wr-new');}
ok(wrOk,'wrap: a marker placed within 0.1 rad of the target is accepted for every target');ok(wrBad,'wrap: a marker on the opposite side is rejected');
ok(await p.evaluate(()=>window.MPC.help.WTARGETS.every(([t,v])=>v>0&&v<2*Math.PI)),'wrap: all targets lie within one turn');
// ---- segment builder
ok(await p.evaluate(()=>{let good=true;for(let r=1;r<=8;r+=1.5)for(let d=10;d<=350;d+=10){for(const [id,v] of [['sg-deg',d],['sg-r',r]]){const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}
  const u=window.MPC.sg,th=d*Math.PI/180;
  const A=[r*Math.cos(-th/2),r*Math.sin(-th/2)],B=[r*Math.cos(th/2),r*Math.sin(th/2)];const chordD=Math.hypot(A[0]-B[0],A[1]-B[1]);
  const triSigned=0.5*(A[0]*B[1]-A[1]*B[0]);                                  // signed area of triangle O A B
  const x0=r*Math.cos(th/2),N=40000;let cap=0;for(let i=0;i<N;i++){const xa=x0+(r-x0)*i/N,xb=x0+(r-x0)*(i+1)/N;cap+=(r-x0)/N*(Math.sqrt(Math.max(r*r-xa*xa,0))+Math.sqrt(Math.max(r*r-xb*xb,0)));}
  if(Math.abs(u.chord-chordD)>1e-9||Math.abs(u.tri-triSigned)>1e-9||Math.abs(u.sector-0.5*r*r*th)>1e-9||Math.abs(u.seg-cap)>2e-3*Math.max(1,r*r)||Math.abs(u.segPer-(r*th+chordD))>1e-9||Math.abs(u.secPer-(2*r+r*th))>1e-9)good=false;}
  return good;}),'segment builder: chord, triangle, sector, segment (vs numerical integration) and perimeters agree for 35 angles x 5 radii');
await setv(p,'sg-deg',180);ok(/semicircle/.test(await txt(p,'sg-out')),'segment builder: 180 degrees reported as a semicircle');
await setv(p,'sg-deg',250);ok(/outside the sector/.test(await txt(p,'sg-out'))&&await p.evaluate(()=>window.MPC.sg.seg>window.MPC.sg.sector),'segment builder: above 180 degrees the segment exceeds the sector');
await p.evaluate(()=>{const s=document.getElementById('sg-show');for(const v of ['sec','tri','seg']){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));}});
// ---- sorter
let soOk=true,soFb=true;const seen=new Set();
for(let i=0;i<60;i++){const id=await p.evaluate(()=>window.MPC.so.q.id);seen.add(id);
  const names=await p.evaluate(()=>[...document.querySelectorAll('#so-opts button')].map(b=>b.dataset.id));if(names.length!==6||new Set(names).size!==6)soOk=false;
  const other=names.find(n=>n!==id);await p.click(`#so-opts button[data-id="${other}"]`);if(!/Not that one/.test(await txt(p,'so-fb')))soFb=false;
  await p.click(`#so-opts button[data-id="${id}"]`);if(!/Yes:/.test(await txt(p,'so-fb')))soFb=false;await p.click('#so-next');}
ok(soOk&&soFb,'sorter: six distinct buckets, wrong buckets rejected, right bucket accepted');ok(seen.size===6,'sorter: all six quantities appear ('+[...seen]+')');
// ---- guess
let guOk=true,guFb=true;const gc=(a,b)=>b?gc(b,a%b):a;
for(let i=0;i<60;i++){const info=await p.evaluate(()=>{const q=window.MPC.gu.q;return {deg:q.deg,ans:q.ans,tx:q.opts.map(o=>o.tx),dg:q.opts.map(o=>o.deg)};});
  const g=gc(info.deg,360),n=info.deg/g,d=360/g;const want=d===1?String(n):`\\dfrac{${n}}{${d}}`;
  if(info.tx[info.ans]!==want||new Set(info.tx).size!==4||info.dg.some((x,k)=>k!==info.ans&&Math.abs(x-info.deg)<30))guOk=false;
  const wrong=i%2===1;await p.click(`#gu-opts button[data-i="${wrong?(info.ans+1)%4:info.ans}"]`);const fb=await txt(p,'gu-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))guFb=false;
  if(wrong)await p.click(`#gu-opts button[data-i="${info.ans}"]`);await p.click('#gu-next');}
ok(guOk,'guess: correct option is the reduced fraction of the circle, 4 distinct options, wrong ones at least 30 degrees away');ok(guFb,'guess: right and wrong answers are marked correctly');
// ---- detective
let mdOk=true,mdWrong=true;const nItems=await p.evaluate(()=>window.MPC.help.MD_ITEMS.length);
for(let i=0;i<nItems;i++){const bad=await p.evaluate(()=>window.MPC.md.cur.bad),nl=await p.evaluate(()=>window.MPC.md.cur.l.length);
  await p.click(`#md-lines button[data-i="${(bad+1)%nl}"]`);if(!/fine/.test(await txt(p,'md-fb')))mdWrong=false;await p.click(`#md-lines button[data-i="${bad}"]`);if(!/Found it/.test(await txt(p,'md-fb')))mdOk=false;await p.click('#md-next');}
ok(mdOk&&mdWrong,'detective: all '+nItems+' cases accept the planted error and reject other lines');
// ---- progress, mark read, mcq
ok(await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-sim')||'{}');return (o.cm||[]).length===8;}),'all 8 tools recorded as used (maths-sim)');
await p.click('#radian .readbtn');ok(await p.evaluate(()=>(JSON.parse(localStorage.getItem('maths-sec'))||{}).cm.includes('radian')),'mark-as-read saves under chapter cm');
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
for(const [id,n] of [['uw-svg','uw'],['wr-svg','wr'],['da-svg','da'],['gu-svg','gu'],['sg-svg','sg'],['so-svg','so']]){await p.locator('#'+id).locator('xpath=ancestor::div[contains(@class,"lab")]').screenshot({path:SHOT+'cm_'+n+'.png'});}
await p.locator('[data-tool=convert]').screenshot({path:SHOT+'cm_cv.png'});
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
const m=await open('maths/circular_measure.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'circular measure page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===4,'hub: 4 chapters in progress');
ok(await h.locator('#cards a[href="circular_measure.html"]').count()>=1,'hub: link to the Circular measure chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='cm').length===9&&DEFS.filter(d=>d.ch==='cm').length===8),'hub: Circular measure formulas (9) and definitions (8)');
ok(h._errs.length===0,'hub no js errors '+h._errs);
for(const pg of ['quadratics','functions','coordinate_geometry']){const q=await open('maths/'+pg+'.html');ok(q._errs.length===0,pg+' chapter unaffected, no errors');}
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
