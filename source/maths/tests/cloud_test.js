const {chromium}=require('playwright');const {createBackend,BROWSER_STUB}=require('./mock_supabase.js');
const BASE='http://localhost:8765/maths/';let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;console.log('  PASS',m)}else{fail++;console.log('  FAIL',m)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,ms=6000){const t=Date.now();while(Date.now()-t<ms){try{if(await f())return true}catch(e){}await sleep(80)}return false}
(async()=>{
const B=createBackend();const br=await chromium.launch();const errs=[];
async function device(name){const c=await br.newContext({viewport:{width:400,height:900}});
  await c.exposeFunction('__sb',B.handle);
  await c.route('**/supabase-js@*/**',r=>r.fulfill({contentType:'application/javascript',body:BROWSER_STUB}));
  await c.route('**/config.js',r=>r.fulfill({contentType:'application/javascript',body:'window.ASP_CONFIG={SUPABASE_URL:"https://mock.supabase.co",SUPABASE_ANON_KEY:"anon"};'}));
  await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const p=await c.newPage();p.on('pageerror',e=>errs.push(name+': '+e.message));return {c,p};}
const pill=p=>p.textContent('.mpill').catch(()=>'');const pilltitle=p=>p.getAttribute('.mpill','title').catch(()=>'');
const lo=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('maths-lo')||'{}'));
const hub=async(p,h)=>{await p.goto(BASE+'index.html#'+(h||'home'));await p.waitForTimeout(400);};
const A=await device('A'),pa=A.p;

console.log('1. Guest mode');
await hub(pa,'syllabus');
ok(await pa.locator('#acctlink').isVisible(),'Sign in button visible when configured');
await pa.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
await pa.selectOption('select[data-c="q"][data-i="0"]','done');
ok((await pill(pa)).includes('Guest'),'pill says guest / device only: '+await pill(pa));
ok(B.log.filter(x=>x.startsWith('q')).length===0,'no database calls as a guest');

console.log('2. Create account, import guest progress');
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(300);
await pa.click('[data-tab="up"]');
await pa.fill('#su0','Alice');await pa.fill('#su1','alice@example.com');await pa.fill('#su2','short');
await pa.click('form[data-f=up] button[type=submit]');await pa.waitForTimeout(300);
ok(B.users.size===0,'too-short password blocked by the form (no account created)');
await pa.fill('#su2','correct-horse-9');await pa.click('form[data-f=up] button[type=submit]');
ok(await until(()=>pa.locator('[data-a=imp-yes]').isVisible()),'import prompt shown for guest progress');
await pa.click('[data-a=imp-yes]');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_objective_progress').length===1),'guest objective imported to cloud');
ok(await until(async()=>(await pill(pa)).includes('Saved to your account')),'pill shows saved after real success: '+await pill(pa));
ok(B.rowsOf('alice@example.com','profiles')[0].display_name==='Alice','profile row created with name');

console.log('3. Device B logs in and receives data');
const Bd=await device('B'),pb=Bd.p;await pb.goto(BASE+'index.html#account');await pb.waitForTimeout(300);
await pb.fill('#li1','alice@example.com');await pb.fill('#li2','wrong-password');await pb.click('form[data-f=in] button[type=submit]');
ok(await until(async()=>(await pb.textContent('#acct')).includes('do not match')),'wrong password gives friendly error');
ok((await pb.inputValue('#li1'))==='alice@example.com','email kept after a failed login');await pb.fill('#li2','correct-horse-9');await pb.click('form[data-f=in] button[type=submit]');
ok(await until(async()=>(await lo(pb)).q&&(await lo(pb)).q[0]==='done'),'device B pulled objective status from cloud');
ok(await until(()=>pb.locator('#acct:has-text("Alice")').count()),'account page shows name');

console.log('4. Edits on B sync back to A (notes, bookmark, paper, quiz history, chapter page)');
await hub(pb,'formulas');await pb.click('details.fc summary >> nth=0');await pb.click('.bm >> nth=0');
await hub(pb,'papers');await pb.fill('#pform [name=paper]','9709/12');await pb.fill('#pform [name=session]','Oct/Nov 2024');await pb.fill('#pform [name=qn]','7');await pb.fill('#pform [name=mo]','1');await pb.fill('#pform [name=mt]','2');await pb.fill('#pform [name=pnotes]','careful with units');await pb.click('#pform button[type=submit]');
await pb.goto(BASE+'quadratics.html');await pb.waitForTimeout(500);
await pb.evaluate(()=>{const s=document.querySelector('#maplist select[data-i="2"]');s.value='done';s.dispatchEvent(new Event('change',{bubbles:true}));});
await pb.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-notes')||'{}');o.q='my kin note';localStorage.setItem('maths-notes',JSON.stringify(o));localStorage.setItem('maths-qh',JSON.stringify([{id:'qh-test-1',ch:'q',score:7,total:10,wrong:['kin:1'],at:Date.now()}]));});
ok(await until(async()=>B.rowsOf('alice@example.com','maths_bookmarks').length===1),'bookmark saved');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_paper_records').length===1&&B.rowsOf('alice@example.com','maths_paper_records')[0].notes==='careful with units'),'past-paper record saved with notes');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_notes').length===1),'personal note saved from chapter page');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_quiz_attempts').length===1),'quiz attempt saved');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_objective_progress').length>=2),'objective ticked on chapter page saved ('+B.rowsOf('alice@example.com','maths_objective_progress').length+' rows)');
await hub(pa,'home');ok(await until(async()=>true),'');
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(500);await pa.click('[data-a=sync]');
ok(await until(async()=>(await pa.evaluate(()=>JSON.parse(localStorage.getItem('maths-bm')||'[]').length))===1),'device A received bookmark after Sync now');
ok((await pa.evaluate(()=>JSON.parse(localStorage.getItem('maths-papers')||'[]')[0]?.notes))==='careful with units','device A received paper record');
await hub(pa,'home');ok((await pa.textContent('#bmlist')).includes('Formula'),'dashboard lists bookmark');

console.log('5. Failed save is never reported as saved; retries later');
B.failWrites=true;
await hub(pa,'syllabus');await pa.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
await pa.selectOption('select[data-c="fn"][data-i="0"]','practised');
ok(await until(async()=>(await pill(pa)).includes("Can't sync")),'error shown on failed save: '+await pill(pa));
ok(!(await pill(pa)).includes('Saved to your account'),'does not claim saved');
ok(Object.keys(await pa.evaluate(()=>JSON.parse(localStorage.getItem('maths-dirty')||'{}'))).length>=1,'change kept in pending queue');
ok((await lo(pa)).fn[0]==='practised','change still safe on device');
B.failWrites=false;await pa.evaluate(()=>window.dispatchEvent(new Event('online')));
ok(await until(async()=>B.rowsOf('alice@example.com','maths_objective_progress').some(r=>r.chapter==='fn'),8000),'retry succeeds once back online');

console.log('6. Conflict: newer cloud change wins over stale local edit; deletes propagate');
await pb.goto(BASE+'index.html#syllabus');await pb.waitForTimeout(400);await pb.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
await pb.selectOption('select[data-c="q"][data-i="0"]','revise');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_objective_progress').find(r=>r.objective_code==='1.1.1')?.status==='revise'),'B change saved');
await hub(pa,'papers');await pa.waitForTimeout(300);
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(400);await pa.click('[data-a=sync]');
ok(await until(async()=>(await lo(pa)).q[0]==='revise'),'A shows newer value from B');
await pb.goto(BASE+'index.html#papers');await pb.waitForTimeout(400);await pb.click('[data-del="0"]');
ok(await until(async()=>B.rowsOf('alice@example.com','maths_paper_records').length===0),'deleted paper record removed from cloud');
await pa.click('[data-a=sync]');ok(await until(async()=>(await pa.evaluate(()=>JSON.parse(localStorage.getItem('maths-papers')||'[]').length))===0),'deletion reaches device A');

console.log('7. Another account on the same browser never sees Alice\'s data');
await pa.click('[data-a=out]');
ok(await until(async()=>(await pa.evaluate(()=>localStorage.getItem('maths-lo')))===null),'local progress cleared on sign out');
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(300);await pa.click('[data-tab="up"]');
await pa.fill('#su1','bob@example.com');await pa.fill('#su2','another-pass-77');await pa.click('form[data-f=up] button[type=submit]');
ok(await until(async()=>(await pa.textContent('#acct')).includes('SIGNED IN')),'Bob signed up (no guest data => no import prompt)');

ok(B.rowsOf('bob@example.com','maths_objective_progress').length===0&&B.rowsOf('bob@example.com','maths_notes').length===0,'Bob has an empty account');
await hub(pa,'home');ok((await pa.textContent('#stats')).includes('0%'),'Bob dashboard is empty-state (0%)');
ok((await pa.textContent('#bmlist')).includes('No bookmarks'),'Bob has no bookmarks');
// cross-account write attempt through the API is refused (emulated RLS)
const bad=await pa.evaluate(async()=>{const r=await window.__sb(JSON.stringify({op:'q',a:{t:'maths_notes',kind:'upsert',rows:[{user_id:'someone-else',chapter:'q',body:'x'}]},tok:localStorage.getItem('mock-tok')}));return r.error&&r.error.message});
ok(/row-level security/.test(bad||''),'forged user_id write rejected');

console.log('8. Unsynced sign out warning and delete my data');
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(500);
B.failWrites=true;await pa.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-notes')||'{}');o.q='pending note';localStorage.setItem('maths-notes',JSON.stringify(o));});
await pa.waitForTimeout(2300);await pa.click('[data-a=out]');
ok(await until(()=>pa.locator('[data-a=out-force]').isVisible()),'warns before discarding unsynced changes');
await pa.click('[data-a=out-cancel]');B.failWrites=false;await pa.click('[data-a=sync]');
ok(await until(async()=>B.rowsOf('bob@example.com','maths_notes').length===1),'note saved after reconnect');
await pa.click('[data-a=del]');await pa.click('[data-a=del]');
ok(await until(async()=>B.rowsOf('bob@example.com','maths_notes').length===0),'delete-my-data erased cloud rows');
ok((await pa.evaluate(()=>localStorage.getItem('maths-notes')))===null||(await pa.evaluate(()=>localStorage.getItem('maths-notes')))==='{}','and local copy');
ok(B.users.size===2,'login itself not deleted (documented)');

console.log('9. Password reset and recovery');
await pa.click('[data-a=out]');await pa.waitForTimeout(400);await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(300);
await pa.click('[data-tab="rs"]');await pa.fill('#rs1','alice@example.com');await pa.click('form[data-f=rs] button[type=submit]');
ok(await until(()=>B.resets.includes('alice@example.com')),'reset email requested');
ok((await pa.textContent('#acct')).includes('reset link is on its way')||await until(async()=>(await pa.textContent('#acct')).includes('reset link is on its way')),'neutral confirmation message');
// simulate arriving from the email link
await pa.goto(BASE+'index.html#account');await pa.waitForTimeout(300);await pa.click('[data-tab="in"]');
await pa.fill('#li1','alice@example.com');await pa.fill('#li2','correct-horse-9');await pa.click('form[data-f=in] button[type=submit]');
await until(()=>pa.locator('[data-a=sync]').isVisible());
await pa.evaluate(()=>window.__mockEmit('PASSWORD_RECOVERY'));
ok(await until(()=>pa.locator('form[data-f=newpw]').isVisible()),'recovery shows new-password form');
await pa.fill('#np1','brand-new-pass-1');await pa.click('form[data-f=newpw] button[type=submit]');
ok(await until(async()=>[...B.users.values()].find(u=>u.email==='alice@example.com').password==='brand-new-pass-1'),'password updated');

console.log('10. Persistence across refresh; layout');
await pa.reload();await pa.waitForTimeout(800);
ok(await until(async()=>(await pill(pa)).includes('Saved')||(await pill(pa)).includes('Sync')),'still signed in after refresh: '+await pill(pa));
for(const v of ['home','account','syllabus','progress','formulas']){await pa.evaluate(v=>location.hash=v,v);await pa.waitForTimeout(150);ok(!(await pa.evaluate(()=>document.documentElement.scrollWidth>innerWidth)),'no horizontal scroll: '+v);}
ok(errs.length===0,'no JS errors '+JSON.stringify(errs));
await br.close();console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);
})();
