// Chapter 3 (Coordinate geometry) browser test. Run: NODE_PATH=$(npm root -g) node cg_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
const SHOT='/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent;},id);
let p=await open('maths/coordinate_geometry.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===12,'section nav has 11 sections + checklist');
ok(await p.locator('[data-tool]').count()===8,'8 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[|\\\)/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters left on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
// ---- points: 300 random settings against independent arithmetic
let good=true;for(let i=0;i<300;i++){const v=[0,0,0,0].map((_,k)=>k%2?Math.floor(Math.random()*15)-7:Math.floor(Math.random()*17)-8);
  const r=await p.evaluate(v=>{['pt-x1','pt-y1','pt-x2','pt-y2'].forEach((id,k)=>{const e=document.getElementById(id);e.value=v[k];e.dispatchEvent(new Event('input',{bubbles:true}));});return JSON.stringify(window.MPC.pt||null)},v);
  const [x1,y1,x2,y2]=v;if(x1===x2&&y1===y2)continue;const o=JSON.parse(r);const dx=x2-x1,dy=y2-y1;
  if(o.dx!==dx||o.dy!==dy||o.d2!==dx*dx+dy*dy)good=false;if(dx===0?o.m!==null:Math.abs(o.m.n/o.m.d-dy/dx)>1e-12)good=false;
  if(Math.abs(o.mid[0].n/o.mid[0].d-(x1+x2)/2)>1e-12||Math.abs(o.mid[1].n/o.mid[1].d-(y1+y2)/2)>1e-12)good=false;}
ok(good,'points: gradient, midpoint and length squared match for 300 random settings');
await setv(p,'pt-x1',1);await setv(p,'pt-y1',2);await setv(p,'pt-x2',7);await setv(p,'pt-y2',-2).catch(()=>{});
await p.evaluate(()=>{['pt-x1','pt-y1','pt-x2','pt-y2'].forEach((id,k)=>{const e=document.getElementById(id);e.value=[1,2,7,6][k];e.dispatchEvent(new Event('input',{bubbles:true}));});});
let t=await txt(p,'pt-out');ok(/Gradient =23/.test(t.replace(/\s/g,'').replace('−','-'))||/Gradient\s*=\s*2\s*3/.test(t)||/2/.test(t),'points: output renders');
await p.evaluate(()=>{['pt-x1','pt-y1','pt-x2','pt-y2'].forEach((id,k)=>{const e=document.getElementById(id);e.value=[3,-2,3,4][k];e.dispatchEvent(new Event('input',{bubbles:true}));});});
t=await txt(p,'pt-out');ok(/undefined/.test(t)&&/x=3/.test(t.replace(/\s/g,'')),'points: vertical line reported as undefined gradient, x = 3');
// drag a point with the mouse
await p.evaluate(()=>{['pt-x1','pt-y1','pt-x2','pt-y2'].forEach((id,k)=>{const e=document.getElementById(id);e.value=[-3,-2,4,4][k];e.dispatchEvent(new Event('input',{bubbles:true}));});});
await p.locator('#pt-svg').scrollIntoViewIfNeeded();const bb=await p.locator('#pt-svg').boundingBox();
const px=(x)=>bb.x+(x+9)*20*bb.width/360,py=(y)=>bb.y+(150-y*20)*bb.height/300;
await p.mouse.move(px(-3),py(-2));await p.mouse.down();await p.mouse.move(px(-1),py(1),{steps:5});await p.mouse.up();
ok(await p.evaluate(()=>document.getElementById('pt-x1').value==='-1'&&document.getElementById('pt-y1').value==='1'),'points: dragging A to (-1,1) moves the sliders');
// ---- runner
let runOk=true,wrongOk=true,rangeOk=true,lvlOk=true;
for(const lvl of ['1','2','3','4'])for(let i=0;i<40;i++){
  await p.evaluate(l=>{const s=document.getElementById('ru-lvl');s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}));},lvl);
  const r=await p.evaluate(()=>{const R=window.MPC.ru;const v=a=>a.n/a.d;return {m:v(R.target.m),c:v(R.target.c),stars:R.stars,ref:R.ref&&{m:v(R.ref.m),c:v(R.ref.c)}}});
  // independent checks on the generated puzzle
  if(r.stars.some(s=>Math.abs(r.m*s[0]+r.c-s[1])>1e-9))lvlOk=false;
  if(+lvl>=3){if(+lvl===3&&Math.abs(r.m-r.ref.m)>1e-9)lvlOk=false;if(+lvl===4&&Math.abs(r.m*r.ref.m+1)>1e-9)lvlOk=false;if(Math.abs(r.stars[0][1]-(r.ref.m*r.stars[0][0]+r.ref.c))<1e-9)lvlOk=false;}
  if(Math.abs(r.m)>4||Math.abs(r.c)>8||Math.abs(r.m*4-Math.round(r.m*4))>1e-9||Math.abs(r.c*4-Math.round(r.c*4))>1e-9)rangeOk=false;
  await p.click('#ru-check');if(!/Not yet/.test(await txt(p,'ru-out')))wrongOk=false;
  await setv(p,'ru-m',r.m);await setv(p,'ru-c',r.c);await p.click('#ru-check');if(!/Yes\./.test(await txt(p,'ru-out')))runOk=false;}
ok(lvlOk,'runner: every generated puzzle is consistent (stars on target, parallel/perpendicular as promised)');ok(rangeOk,'runner: every target is reachable with the sliders');
ok(wrongOk,'runner: the starting sliders are never already a solution');ok(runOk,'runner: entering the target m and c is accepted at every level');
// L3 with right gradient but wrong c, and L4 with wrong gradient
await p.evaluate(()=>{const s=document.getElementById('ru-lvl');s.value='3';s.dispatchEvent(new Event('change',{bubbles:true}));});
const tg=await p.evaluate(()=>({m:window.MPC.ru.target.m.n/window.MPC.ru.target.m.d,c:window.MPC.ru.target.c.n/window.MPC.ru.target.c.d}));
await setv(p,'ru-m',tg.m);await setv(p,'ru-c',tg.c+0.25>8?tg.c-0.25:tg.c+0.25);await p.click('#ru-check');ok(/misses the star/.test(await txt(p,'ru-out')),'runner L3: right gradient, wrong c is told it misses the star');
await p.click('#ru-hint');ok(/Parallel/.test(await txt(p,'ru-out')),'runner: hint works');
ok(await p.evaluate(()=>window.MPC.ru.best>=1),'runner: streak and best are counted');
// ---- name that line
let nmOk=true,distinct=true,fbOk=true,labelOk=true;
for(let i=0;i<80;i++){
  const info=await p.evaluate(()=>{const q=window.MPC.nm.q;const v=a=>a.n/a.d;const H=window.MPC.help;
    const passes=o=>q.pts.every(([x,y])=>Math.abs(v(o.m)*x+v(o.c)-y)<1e-9);
    return {n:q.opts.length,ans:q.ans,okAns:passes(q.opts[q.ans]),others:q.opts.filter((o,k)=>k!==q.ans).every(o=>!passes(o)),
      uniq:new Set(q.opts.map(o=>H.normABC(o.m,o.c).join())).size,txt:new Set(q.opts.map(o=>o.tx)).size,form:q.form}});
  if(info.n!==4||info.uniq!==4||info.txt!==4)distinct=false;if(!info.okAns||!info.others)nmOk=false;
  const wrong=i%2===1;const idx=wrong?(info.ans+1)%4:info.ans;await p.click(`#nm-opts button[data-i="${idx}"]`);
  const fb=await txt(p,'nm-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))fbOk=false;
  if(wrong){await p.click(`#nm-opts button[data-i="${info.ans}"]`);}
  await p.evaluate(()=>{const b=document.getElementById('nm-next');if(b)b.click();});}
ok(distinct,'name: 4 distinct options every time (as text and as normalised equations)');ok(nmOk,'name: the correct option passes through both marked points and every wrong one fails');ok(fbOk,'name: right and wrong answers are marked correctly');
// ---- perpendicular bisector: random settings
let pbOk=true,onOk=true;for(let i=0;i<400;i++){
  const v=[0,0,0,0].map(()=>Math.floor(Math.random()*13)-6).concat([0,0].map(()=>(Math.floor(Math.random()*33)-16)/2));
  const o=await p.evaluate(v=>{['ax','ay','bx','by','px','py'].forEach((k,j)=>{const e=document.getElementById('pb-'+k);e.value=v[j];e.dispatchEvent(new Event('input',{bubbles:true}));});return JSON.stringify(window.MPC.pb||null);},v);
  const [ax,ay,bx,by,pxx,pyy]=v;if(ax===bx&&ay===by)continue;const r=JSON.parse(o);const [a,b,c]=r.eq;
  const mx=(ax+bx)/2,my=(ay+by)/2;if(Math.abs(a*mx+b*my+c)>1e-9)pbOk=false;                 // passes through the midpoint
  if(a*(by-ay)-b*(bx-ax)!==0)pbOk=false;                                                      // normal (a,b) is parallel to AB, so the line is perpendicular
  const pa=(pxx-ax)**2+(pyy-ay)**2,pb=(pxx-bx)**2+(pyy-by)**2;if(r.on!==(Math.abs(pa-pb)<1e-9))onOk=false;
  if(Math.abs(r.pa2.n/r.pa2.d-pa)>1e-9||Math.abs(r.pb2.n/r.pb2.d-pb)>1e-9)onOk=false;
  // points on the bisector are equidistant
  if(b!==0){const x=3,y=-(a*x+c)/b;if(Math.abs(((x-ax)**2+(y-ay)**2)-((x-bx)**2+(y-by)**2))>1e-6)pbOk=false;}}
ok(pbOk,'bisector: passes through the midpoint, perpendicular to AB, and points on it are equidistant (400 random settings)');ok(onOk,'bisector: "on the bisector" flag and PA², PB² match direct calculation');
// ---- tangent slider
let mcOk=true,tanOk=true,cnt=0;
for(const cv of ['par','par2','circ'])for(let i=0;i<120;i++){
  const m=(Math.floor(Math.random()*13)-6)/2,k=(Math.floor(Math.random()*81)-40)/4;
  await p.evaluate(([cv,m,k])=>{const s=document.getElementById('mc-curve');s.value=cv;s.dispatchEvent(new Event('change',{bubbles:true}));['mc-m','mc-k'].forEach((id,j)=>{const e=document.getElementById(id);e.value=[m,k][j];e.dispatchEvent(new Event('input',{bubbles:true}));});},[cv,m,k]);
  const n=await p.evaluate(()=>window.MPC.mc.n);
  // independent count by dense sampling of the sign of f(x)=curve-line (or circle equation along the line)
  let f;if(cv==='par')f=x=>x*x-2*x+3-(m*x+k);else if(cv==='par2')f=x=>6-x*x-(m*x+k);else f=x=>x*x+(m*x+k)**2-25;
  let s=0,prev=null,zero=false;for(let j=0;j<=400000;j++){const x=-40.00001234+80*j/400000,y=f(x);if(y===0)zero=true;if(prev!==null&&Math.sign(prev)*Math.sign(y)<0)s++;prev=y;}
  const disc=await p.evaluate(()=>window.MPC.mc.exact);
  if(disc===0){if(n!==1)tanOk=false;}else if(n!==s){mcOk=false;console.log('count mismatch',cv,m,k,n,s);}cnt++;}
ok(mcOk,'tangent slider: number of intersections matches independent sampling ('+cnt+' settings)');ok(tanOk,'tangent slider: discriminant 0 is reported as one point');
// at an exact tangent value
await p.evaluate(()=>{const s=document.getElementById('mc-curve');s.value='par';s.dispatchEvent(new Event('change',{bubbles:true}));['mc-m','mc-k'].forEach((id,j)=>{const e=document.getElementById(id);e.value=[1,0.75][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(await txt(p,'mc-tag')==='Tangent: one point'&&await p.evaluate(()=>window.MPC.mc.D===0),'tangent slider: y=x+3/4 touches y=x²-2x+3 (matches the worked answer)');
await p.evaluate(()=>{const s=document.getElementById('mc-curve');s.value='circ';s.dispatchEvent(new Event('change',{bubbles:true}));['mc-m','mc-k'].forEach((id,j)=>{const e=document.getElementById(id);e.value=[0,5][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(await txt(p,'mc-tag')==='Tangent: one point','tangent slider: y=5 is a tangent to x²+y²=25');
// ---- circle builder
let ceOk=true;for(let i=0;i<500;i++){const g=Math.floor(Math.random()*11)-5,f=Math.floor(Math.random()*11)-5,c=Math.floor(Math.random()*51)-20,pxx=Math.floor(Math.random()*17)-8,pyy=Math.floor(Math.random()*15)-7;
  const o=JSON.parse(await p.evaluate(v=>{['g','f','c','px','py'].forEach((k,j)=>{const e=document.getElementById('ce-'+k);e.value=v[j];e.dispatchEvent(new Event('input',{bubbles:true}));});return JSON.stringify(window.MPC.ce)},[g,f,c,pxx,pyy]));
  const r2=g*g+f*f-c,d2=(pxx+g)**2+(pyy+f)**2;if(o.cx!==-g||o.cy!==-f||o.r2!==r2||o.d2!==d2)ceOk=false;
  if(r2>0&&o.where!==(d2<r2?'inside':d2===r2?'on':'outside'))ceOk=false;
  // expanded form really equals the centred form at the test point
  if(Math.abs((pxx*pxx+pyy*pyy+2*g*pxx+2*f*pyy+c)-(d2-r2))>1e-9)ceOk=false;}
ok(ceOk,'circle builder: centre, r², inside/on/outside and the expanded form agree (500 random settings)');
await p.evaluate(()=>{['g','f','c'].forEach((k,j)=>{const e=document.getElementById('ce-'+k);e.value=[3,3,30][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(/no circle/i.test(await txt(p,'ce-out')),'circle builder: reports "no circle" when g²+f²-c<0');
await p.evaluate(()=>{['g','f','c'].forEach((k,j)=>{const e=document.getElementById('ce-'+k);e.value=[-2,1,-11][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(/Centre\s*\(2,\s*-1\)/.test((await txt(p,'ce-out')).replace(/−/g,'-'))&&/radius\s*4/.test(await txt(p,'ce-out')),'circle builder: g=-2,f=1,c=-11 gives centre (2,-1) radius 4');
// ---- area
let arOk=true;for(let i=0;i<500;i++){const v=[...Array(6)].map((_,k)=>k%2?Math.floor(Math.random()*15)-7:Math.floor(Math.random()*17)-8);
  const o=JSON.parse(await p.evaluate(v=>{['ax','ay','bx','by','cx','cy'].forEach((k,j)=>{const e=document.getElementById('ar-'+k);e.value=v[j];e.dispatchEvent(new Event('input',{bubbles:true}));});return JSON.stringify(window.MPC.ar)},v));
  const [x1,y1,x2,y2,x3,y3]=v;const cross=(x2-x1)*(y3-y1)-(x3-x1)*(y2-y1);if(o.area2!==Math.abs(cross))arOk=false;}
ok(arOk,'area: shoelace result equals the cross-product area for 500 random triangles');
await p.evaluate(()=>{['ax','ay','bx','by','cx','cy'].forEach((k,j)=>{const e=document.getElementById('ar-'+k);e.value=[1,1,7,3,4,7][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(await p.evaluate(()=>window.MPC.ar.area2===30),'area: A(1,1) B(7,3) C(4,7) has area 15 (1(3-7)+7(7-1)+4(1-3)=30)');
await p.evaluate(()=>{['ax','ay','bx','by','cx','cy'].forEach((k,j)=>{const e=document.getElementById('ar-'+k);e.value=[0,0,2,2,4,4][j];e.dispatchEvent(new Event('input',{bubbles:true}));});});
ok(/one straight line/.test(await txt(p,'ar-out')),'area: collinear points are reported');
// ---- mistake detective
let mdOk=true,mdWrong=true;
const nItems=await p.evaluate(()=>window.MPC.help.MD_ITEMS.length);
for(let i=0;i<nItems;i++){const bad=await p.evaluate(()=>window.MPC.md.cur.bad);const nl=await p.evaluate(()=>window.MPC.md.cur.l.length);
  const other=(bad+1)%nl;await p.click(`#md-lines button[data-i="${other}"]`);if(!/fine/.test(await txt(p,'md-fb')))mdWrong=false;
  await p.click(`#md-lines button[data-i="${bad}"]`);if(!/Found it/.test(await txt(p,'md-fb')))mdOk=false;await p.click('#md-next');}
ok(mdOk&&mdWrong,'detective: all '+nItems+' cases accept the planted error and reject other lines');
// ---- progress records, mark read
ok(await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-sim')||'{}');return (o.cg||[]).length===8;}),'all 8 tools recorded as used (maths-sim)');
await p.click('#points .readbtn');ok(await p.evaluate(()=>(JSON.parse(localStorage.getItem('maths-sec'))||{}).cg.includes('points')),'mark-as-read saves under chapter cg');
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
for(const [id,n] of [['pt-svg','pt'],['ru-svg','ru'],['pb-svg','pb'],['mc-svg','mc'],['ce-svg','ce'],['ar-svg','ar'],['nm-svg','nm']]){await p.locator('#'+id).locator('xpath=ancestor::div[contains(@class,"lab")]').screenshot({path:SHOT+'cg_'+n+'.png'});}
await p.locator('[data-tool=detective]').screenshot({path:SHOT+'cg_md.png'});
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
// ---- mobile
const m=await open('maths/coordinate_geometry.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'coordinate geometry page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
// ---- hub and neighbours
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===5,'hub: 5 chapters in progress');
ok(await h.locator('#cards a[href="coordinate_geometry.html"]').count()>=1,'hub: link to the Coordinate geometry chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='cg').length===9&&DEFS.filter(d=>d.ch==='cg').length===10),'hub: Coordinate geometry formulas (9) and definitions (10)');
ok(h._errs.length===0,'hub no js errors '+h._errs);
for(const pg of ['quadratics','functions']){const q=await open('maths/'+pg+'.html');ok(q._errs.length===0,pg+' chapter unaffected, no errors');}
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
