// Browser UI test for the platform (run with: NODE_PATH=$(npm root -g) node ui_test.js [baseUrl])
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c){passes++;}else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function page(path,vp){const ctx=await br.newContext({viewport:vp||{width:1280,height:900}});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await p.goto(base+path);await p.waitForLoadState('load');p._errs=errs;p._ctx=ctx;return p;}
// ---------- portal
let p=await page('index.html');
ok(await p.locator('.sc').count()===3,'portal has 3 subject cards');
ok((await p.locator('.sc').evaluateAll(a=>a.map(x=>x.getAttribute('href')))).join()==='maths/index.html,physics/index.html,cs/index.html','portal card links');
ok(p._errs.length===0,'portal js errors '+p._errs);
await p.screenshot({path:'/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/portal.png'});
let m=await page('index.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'portal no horizontal scroll at 390px');
await m.screenshot({path:'/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/portal_m.png',fullPage:true});
// ---------- maths hub
p=await page('maths/index.html');
await p.waitForTimeout(300);
ok(p._errs.length===0,'maths hub js errors '+p._errs);
ok(await p.locator('#plt-bar').count()===1,'switcher bar on maths hub');
ok(await p.locator('#cards .card').count()===8,'8 chapter cards');
ok(await p.locator('#cards .card.soon').count()===6,'6 chapters flagged in progress');
await p.screenshot({path:'/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/hub.png',fullPage:true});
await p.click('nav.tabs a[href="#syllabus"]');await p.waitForTimeout(150);
await p.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
ok(await p.locator('#sylbox select[data-c]').count()===34,'34 objective selectors');
await p.selectOption('select[data-c="q"][data-i="0"]','done');
let lo=await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-lo')));
ok(lo.q&&lo.q[0]==='done','objective status saved to maths-lo');
ok(await p.evaluate(()=>!Object.keys(localStorage).some(k=>k.startsWith('asp-'))),'no physics keys written by maths');
await p.click('nav.tabs a[href="#formulas"]');await p.waitForTimeout(150);
ok(await p.locator('#flist details').count()===14,'14 formulas (6 quadratics + 8 functions)');
ok(await p.locator('#flist .katex').count()>0,'KaTeX rendered in formulas');
await p.click('nav.tabs a[href="#definitions"]');await p.waitForTimeout(150);ok(await p.locator('#dlist article').count()===17,'17 definitions (7 quadratics + 10 functions)');
// practice quiz
await p.click('nav.tabs a[href="#practice"]');await p.waitForTimeout(150);
await p.selectOption('#qch','q');await p.selectOption('#qn','all');
ok((await p.textContent('#qinfo')).startsWith('12 questions'),'12 questions in bank: '+await p.textContent('#qinfo'));
await p.click('#qstart');
for(let i=0;i<12;i++){await p.click('#qopts .qo >> nth=0');await p.click('#qsub');await p.click('#qsub');}
ok((await p.textContent('#qrun')).includes('Result:'),'quiz result shown');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-hq')).q.attempts===1),'hub quiz recorded');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-qh')).length===1),'attempt history recorded');
await p.click('#tabs');ok(await p.locator('#slist .rw').count()===8,'8 structured questions (3 quadratics + 5 functions)');
ok(await p.locator('#slist .katex').count()>0,'KaTeX in structured questions');
// papers form validation + save
await p.click('nav.tabs a[href="#papers"]');await p.waitForTimeout(150);
await p.fill('#pform [name=paper]','9709/12');await p.fill('#pform [name=mo]','7');await p.fill('#pform [name=mt]','5');await p.click('#pform button[type=submit]');
ok((await p.textContent('#pmsg')).includes('whole number'),'rejects marks gained > available');
await p.fill('#pform [name=mo]','4');await p.fill('#pform [name=mt]','6');await p.click('#pform button[type=submit]');
ok((await p.textContent('#plist')).includes('4 / 6 (67%)'),'paper saved with marks');
ok(await p.evaluate(()=>{const r=JSON.parse(localStorage.getItem('maths-papers'))[0];return r.mo===4&&r.mt===6}),'paper stored with mo/mt');
// worksheet safe url
await p.click('nav.tabs a[href="#worksheets"]');await p.waitForTimeout(150);await p.fill('#wsform [name=wtopic]','T1');await p.fill('#wsform [name=wurl]','https://example.com/x');await p.click('#wsform button[type=submit]');
ok(await p.locator('#wslist a[href="https://example.com/x"]').count()===1,'worksheet link shown');
// search
await p.fill('#q','discriminant');ok(await p.locator('#sr button').count()>0,'search finds results');
// export/import
await p.click('nav.tabs a[href="#progress"]');await p.waitForTimeout(150);await p.click('#expb');ok((await p.inputValue('#io')).includes('maths-lo'),'export contains maths keys');
// ---------- chapter page
await p.goto(base+'maths/quadratics.html');await p.waitForTimeout(400);
ok(p._errs.length===0,'chapter js errors '+p._errs);
ok(await p.locator('.katex').count()>20,'KaTeX rendered in chapter');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok((await p.textContent('#ex-out')).includes('Vertex'),'explorer output');
await p.evaluate(()=>{const i=document.getElementById('ex-b');i.value=-6;i.dispatchEvent(new Event('input',{bubbles:true}))});
await p.evaluate(()=>{const i=document.getElementById('ex-a');i.value=1;i.dispatchEvent(new Event('input',{bubbles:true}))});
await p.evaluate(()=>{const i=document.getElementById('ex-c');i.value=10;i.dispatchEvent(new Event('input',{bubbles:true}))});
let txt=await p.textContent('#ex-out');
ok(/\(3,\\ 1\)/.test(txt),'explorer x^2-6x+10 vertex (3,1): '+txt.replace(/\s+/g,' ').slice(0,200));
ok(txt.includes('-4')&&txt.includes('no real roots'),'explorer discriminant -4, no real roots');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-sim')).q.includes('explorer')),'tool use recorded');
await p.evaluate(()=>{const i=document.getElementById('in-op');i.value='le';i.dispatchEvent(new Event('change',{bubbles:true}))});
txt=(await p.textContent('#in-out')).replace(/\s+/g,' ');ok(txt.includes('-3')&&txt.includes('4'),'inequality output '+txt);
await p.evaluate(()=>{const i=document.getElementById('ln-k');i.value=1;i.dispatchEvent(new Event('input',{bubbles:true}));const m=document.getElementById('ln-m');m.value=-4;m.dispatchEvent(new Event('input',{bubbles:true}))});
txt=(await p.textContent('#ln-out')).replace(/\s+/g,' ');ok(txt.includes('tangent')||txt.includes('two')||txt.includes('no intersection'),'line tool output '+txt.slice(0,160));
await p.click('.qo[data-q="0"] >> nth=0');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-quiz')).q.answered===1),'chapter quiz answered counted once');
await p.click('.qo[data-q="0"] >> nth=1',{force:true}).catch(()=>{});
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-quiz')).q.answered===1),'cannot double-count a question');
await p.click('#sq .readbtn');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-sec')).q.includes('sq')),'section read recorded');
await p.selectOption('#maplist select[data-i="1"]','practised');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-lo')).q[1]==='practised'),'checklist saved');
await p.screenshot({path:'/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/chapter.png',fullPage:true});
await p.goto(base+'maths/index.html#progress');await p.waitForTimeout(200);
ok((await p.textContent('#stable')).includes('1 / 9')||(await p.textContent('#stable')).includes('1 /'),'hub shows sections read');
// mobile chapter
let mc=await page('maths/quadratics.html',{width:390,height:800});await mc.waitForTimeout(300);
ok(await mc.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'chapter no horizontal scroll at 390px (scrollWidth '+0+')');
let mh=await page('maths/index.html',{width:390,height:800});await mh.waitForTimeout(200);
ok(await mh.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'maths hub no horizontal scroll at 390px');
// ---------- physics preserved
let ph=await page('physics/index.html');await ph.waitForTimeout(300);
ok(ph._errs.length===0,'physics hub js errors '+ph._errs);
ok(await ph.locator('#plt-bar').count()===1,'switcher bar on physics');
ok(await ph.locator('#cards .card').count()===5,'physics 5 chapter cards');
for(const f of ['units','kinematics','dynamics','statics','work_energy']){const c=await page('physics/'+f+'.html');ok(c._errs.length===0,'physics '+f+' errors '+c._errs);ok(await c.locator('#plt-bar').count()===1,f+' switcher');await c._ctx.close();}
let cs=await page('cs/index.html');ok((await cs.textContent('h1')).includes('Computer Science'),'cs placeholder');
console.log(`passed ${passes}, failed ${fails}`);
await br.close();process.exit(fails?1:0);
})();
