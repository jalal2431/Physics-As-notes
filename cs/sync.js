/* AS Computer Science: accounts and cloud sync (Supabase, tables cs_*). Loaded on every page.
   Works without any backend: when config.js has no keys, or the library cannot load,
   everything stays in this browser exactly as before. */
(function(){'use strict';
// Stable objective identifiers for Paper 1 and Paper 2 dashboards; local progress is stored by index.
const LOC={"ir":["1.1.1","1.1.2","1.1.3","1.1.4","1.1.5","1.1.6","1.1.7","1.2.1","1.2.2","1.2.3","1.2.4","1.2.5","1.2.6","1.2.7","1.3.1","1.3.2","1.3.3"],"com":["2.1.1","2.1.2","2.1.3","2.1.4","2.1.5","2.1.6","2.1.7","2.1.8","2.1.9","2.1.10","2.1.11","2.1.12","2.1.13","2.1.14","2.1.15"],"hw":["3.1.1","3.1.2","3.1.3","3.1.4","3.1.5","3.1.6","3.1.7","3.1.8","3.2.1","3.2.2","3.2.3","3.2.4","3.2.5"],"cpu":["4.1.1","4.1.2","4.1.3","4.1.4","4.1.5","4.1.6","4.1.7","4.1.8","4.1.9","4.2.1","4.2.2","4.2.3","4.2.4","4.2.5","4.3.1","4.3.2","4.3.3"],"p2s9":["P2-09-01","P2-09-02","P2-09-03","P2-09-04","P2-09-05","P2-09-06","P2-09-07","P2-09-08","P2-09-09","P2-09-10","P2-09-11"],"p2s10":["P2-10-01","P2-10-02","P2-10-03","P2-10-04","P2-10-05","P2-10-06","P2-10-07","P2-10-08","P2-10-09"],"p2s11":["P2-11-01","P2-11-02","P2-11-03","P2-11-04","P2-11-05","P2-11-06","P2-11-07","P2-11-08","P2-11-09","P2-11-10","P2-11-11"],"p2s12":["P2-12-01","P2-12-02","P2-12-03","P2-12-04","P2-12-05","P2-12-06","P2-12-07","P2-12-08","P2-12-09","P2-12-10"]};
// Paper 2 uses readable local IDs, but the existing CS table constraint accepts
// numeric three-part objective codes. Map those IDs at the cloud boundary only.
const P2GROUP={p2s9:1,p2s10:2,p2s11:3,p2s12:4};
function cloudObjectiveCode(chapter,code){
  const group=P2GROUP[chapter],parts=String(code).split('-');
  if(!group||parts.length!==3||parts[0]!=='P2'||parts[1]!==String(Number(chapter.slice(3))).padStart(2,'0')||!/^[0-9]{2}$/.test(parts[2]))return code;
  return '9.'+group+'.'+Number(parts[2]);
}
function localObjectiveCode(chapter,code){
  const group=P2GROUP[chapter],parts=String(code).split('.');
  if(!group||parts.length!==3||parts[0]!=='9'||Number(parts[1])!==group||!/^[0-9]{1,2}$/.test(parts[2]))return code;
  return 'P2-'+String(Number(chapter.slice(3))).padStart(2,'0')+'-'+String(Number(parts[2])).padStart(2,'0');
}
const CFG=window.ASP_CONFIG||{};
const SYNC_KEYS=['cs-lo','cs-sec','cs-sim','cs-quiz','cs-hq','cs-qh','cs-bm','cs-notes','cs-papers','cs-open','cs-last','cs-ws','cs-wslimit'];
const CHAPS=Object.keys(LOC);
const PK={objective_progress:['chapter','objective_code'],section_progress:['chapter','section_id','kind'],quiz_results:['chapter','source'],quiz_attempts:['id'],bookmarks:['item_id'],notes:['chapter'],paper_records:['id'],preferences:['key']};
const TABLES=Object.keys(PK);
const TN=t=>'cs_'+t;   // this site's own tables; the shared profiles table is used as is
const PREF={'cs-open':'opened','cs-last':'last','cs-ws':'worksheets','cs-wslimit':'worksheet_limit'};
const rawSet=Storage.prototype.setItem,rawRemove=Storage.prototype.removeItem;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{rawSet.call(localStorage,k,v)}catch(e){}},del(k){try{rawRemove.call(localStorage,k)}catch(e){}}};
const jget=(k,d)=>{try{const v=ls.get(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const configured=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&/^https:\/\//.test(CFG.SUPABASE_URL));
let sb=null,user=null,suppress=false,snap=new Map(),flushing=false,flushTimer=null,retryTimer=null,retryN=0,lastPull=0,booted=false;
let state={mode:'guest',msg:'',pending:0,lastSaved:null,needsImport:false};
let cloudVersions=Object.create(null);
const listeners=new Set();
function emit(){state.pending=Object.keys(getDirty()).length;listeners.forEach(f=>{try{f(state)}catch(e){}});paintPill();window.dispatchEvent(new CustomEvent('cs-status',{detail:state}));}
function setState(m,msg){state.mode=m;state.msg=msg||'';emit();}

/* ---------- canonical rows ---------- */
const iso=t=>new Date(t).toISOString();
function newId(){try{return crypto.randomUUID()}catch(e){return 'id-'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)}}
const isRecord=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const asRecord=v=>isRecord(v)?v:{};
const asArray=v=>Array.isArray(v)?v:[];
cloudVersions=readCloudVersions();
const safeInt=v=>Number.isSafeInteger(v)&&v>=0?v:0;
const safeOptionalInt=v=>{const n=typeof v==='string'&&/^\d+$/.test(v)?Number(v):v;return Number.isSafeInteger(n)&&n>=0?n:null;};
const safeString=(v,max=20000)=>typeof v==='string'?v.slice(0,max):'';
const safeStringArray=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'&&x.length<=256).slice(0,5000):[];
const safeTime=v=>typeof v==='number'&&Number.isFinite(v)&&v>0?v:Date.now();
function readCloudVersions(){
  const raw=asRecord(jget('cs-cloud-versions',{})),clean=Object.create(null);
  Object.keys(raw).forEach(k=>{if(k&&k.length<=512&&typeof raw[k]==='string'&&raw[k].length<=64)clean[k]=raw[k];});
  return clean;
}
function saveCloudVersions(){ls.set('cs-cloud-versions',JSON.stringify(cloudVersions));}

function ensureIds(){ // give old past-paper records and bookmarks stable ids
  const L=jget('cs-papers',null);if(Array.isArray(L)){let ch=false;L.forEach((p,i)=>{if(!isRecord(p))return;if(typeof p.id!=='string'||!p.id){p.id=newId();ch=true}if(typeof p.at!=='number'||!Number.isFinite(p.at)||p.at<=0){p.at=Date.now()+i;ch=true}});if(ch)ls.set('cs-papers',JSON.stringify(L));}
}
function localRows(){
  const m=new Map();const add=(k,t,row)=>m.set(k,{t,row});
  const lo=asRecord(jget('cs-lo',{})),validStatuses=new Set(['learning','practised','done','revise']);
  CHAPS.forEach(c=>{asArray(lo[c]).forEach((st,i)=>{const code=LOC[c][i];if(code&&validStatuses.has(st))add('lo|'+c+'|'+code,'objective_progress',{chapter:c,objective_code:cloudObjectiveCode(c,code),status:st});});});
  [['cs-sec','read'],['cs-sim','tool']].forEach(([key,kind])=>{const o=asRecord(jget(key,{}));CHAPS.forEach(c=>{asArray(o[c]).forEach(id=>{if(typeof id==='string'&&id.length<=128)add('sec|'+c+'|'+id+'|'+kind,'section_progress',{chapter:c,section_id:id,kind});});});});
  const q=asRecord(jget('cs-quiz',{}));CHAPS.forEach(c=>{const v=q[c];if(isRecord(v)){const answered=safeInt(v.answered),correct=safeInt(v.correct),total=safeInt(v.total);if(answered||correct||total)add('qr|'+c+'|chapter','quiz_results',{chapter:c,source:'chapter',answered,correct,total,attempts:0,best:null,last:null,wrong_ids:[]});}});
  const h=asRecord(jget('cs-hq',{}));CHAPS.forEach(c=>{const v=h[c];if(isRecord(v)){const attempts=safeInt(v.attempts),best=safeInt(v.best),last=safeString(v.last,12),wrong=safeStringArray(v.wrong);if(attempts||best||last||wrong.length)add('qr|'+c+'|hub','quiz_results',{chapter:c,source:'hub',answered:0,correct:0,total:0,attempts,best,last:last||null,wrong_ids:wrong});}});
  asArray(jget('cs-qh',[])).forEach(a=>{if(isRecord(a)&&typeof a.id==='string'&&a.id&&CHAPS.includes(a.ch)){const total=safeInt(a.total),score=Math.min(safeInt(a.score),total);if(total>0)add('qa|'+a.id,'quiz_attempts',{id:a.id,chapter:a.ch,score,total,wrong_ids:safeStringArray(a.wrong),taken_at:iso(safeTime(a.at))});}});
  asArray(jget('cs-bm',[])).forEach(b=>{if(isRecord(b)&&typeof b.id==='string'&&b.id)add('bm|'+b.id,'bookmarks',{item_id:b.id,label:safeString(b.label,200)||b.id.slice(0,200)});});
  const n=asRecord(jget('cs-notes',{}));CHAPS.forEach(c=>{if(typeof n[c]==='string'&&n[c].trim())add('nt|'+c,'notes',{chapter:c,body:n[c].slice(0,20000)});});
  asArray(jget('cs-papers',[])).forEach(p=>{if(isRecord(p)&&typeof p.id==='string'&&p.id)add('pp|'+p.id,'paper_records',{id:p.id,paper:safeString(p.paper,120),session:safeString(p.session,80),question:safeString(p.q,80),chapter:CHAPS.includes(p.ch)?p.ch:null,objective_code:safeString(p.obj,32)||null,marks_obtained:safeOptionalInt(p.mo),marks_total:safeOptionalInt(p.mt),needs_revision:!!p.rev,notes:safeString(p.notes,1000),created_at:iso(safeTime(p.at))});});
  Object.entries(PREF).forEach(([k,pk])=>{const v=jget(k,undefined);if(v===undefined||v===null)return;let value;
    if(pk==='opened')value=safeStringArray(v);
    else if(pk==='last')value=typeof v==='string'&&CHAPS.includes(v)?v:null;
    else if(pk==='worksheets')value=Array.isArray(v)?v.filter(isRecord).slice(0,5000):null;
    else if(pk==='worksheet_limit')value=safeOptionalInt(v);
    if(value!==undefined&&value!==null)add('pf|'+pk,'preferences',{key:pk,value});
  });
  return m;
}
function cloudKey(t,r){switch(t){
  case 'objective_progress':return 'lo|'+r.chapter+'|'+localObjectiveCode(r.chapter,r.objective_code);
  case 'section_progress':return 'sec|'+r.chapter+'|'+r.section_id+'|'+r.kind;
  case 'quiz_results':return 'qr|'+r.chapter+'|'+r.source;
  case 'quiz_attempts':return 'qa|'+r.id;case 'bookmarks':return 'bm|'+r.item_id;case 'notes':return 'nt|'+r.chapter;
  case 'paper_records':return 'pp|'+r.id;case 'preferences':return 'pf|'+r.key;}}
function applyRows(map){ // rebuild local keys from merged rows
  const lo={},sec={},sim={},qz={},hq={},qh=[],bm=[],nt={},pp=[],pf={};
  CHAPS.forEach(c=>{lo[c]=LOC[c].map(()=>'none');});
  map.forEach(({t,row,ts,at})=>{
    if(t==='objective_progress'){const code=localObjectiveCode(row.chapter,row.objective_code),i=(LOC[row.chapter]||[]).indexOf(code);if(i>=0)lo[row.chapter][i]=row.status;}
    else if(t==='section_progress'){const o=row.kind==='read'?sec:sim;(o[row.chapter]=o[row.chapter]||[]).push(row.section_id);}
    else if(t==='quiz_results'){if(row.source==='chapter')qz[row.chapter]={answered:row.answered,correct:row.correct,total:row.total};else hq[row.chapter]={attempts:row.attempts,best:row.best||0,last:row.last,wrong:row.wrong_ids||[]};}
    else if(t==='quiz_attempts')qh.push({id:row.id,ch:row.chapter,score:row.score,total:row.total,wrong:row.wrong_ids||[],at:Date.parse(row.taken_at)||ts});
    else if(t==='bookmarks')bm.push({id:row.item_id,label:row.label,at:at||ts});
    else if(t==='notes')nt[row.chapter]=row.body;
    else if(t==='paper_records')pp.push({id:row.id,paper:row.paper||'',session:row.session||'',q:row.question||'',ch:row.chapter||'',obj:row.objective_code||'',mo:row.marks_obtained==null?'':row.marks_obtained,mt:row.marks_total==null?'':row.marks_total,rev:!!row.needs_revision,notes:row.notes||'',at:Date.parse(row.created_at)||ts});
    else if(t==='preferences')pf[row.key]=row.value;
  });
  const desired=new Map();
  const w=(k,v)=>desired.set(k,JSON.stringify(v));
  w('cs-lo',lo);w('cs-sec',sec);w('cs-sim',sim);w('cs-quiz',qz);w('cs-hq',hq);
  qh.sort((a,b)=>a.at-b.at);w('cs-qh',qh);bm.sort((a,b)=>a.at-b.at);w('cs-bm',bm);w('cs-notes',nt);pp.sort((a,b)=>a.at-b.at);w('cs-papers',pp);
  Object.entries(PREF).forEach(([k,pk])=>{if(pk in pf)desired.set(k,JSON.stringify(pf[pk]));else desired.set(k,null);});
  const previous=new Map(SYNC_KEYS.map(k=>[k,ls.get(k)]));
  const wasSuppress=suppress;suppress=true;
  try{
    desired.forEach((value,k)=>{if(value===null)rawRemove.call(localStorage,k);else rawSet.call(localStorage,k,value);});
    desired.forEach((value,k)=>{if(ls.get(k)!==value)throw new Error('Storage verification failed for '+k+'.');});
  }catch(error){
    let rollbackError=null;
    previous.forEach((value,k)=>{try{if(value===null)rawRemove.call(localStorage,k);else rawSet.call(localStorage,k,value);}catch(e){rollbackError=e;}});
    previous.forEach((value,k)=>{if(ls.get(k)!==value)rollbackError=rollbackError||new Error('Rollback verification failed for '+k+'.');});
    if(rollbackError)throw new Error('CRITICAL: Cloud progress could not be safely restored to this browser, and rollback could not be verified. Do not close this page. Export or copy any progress still visible before trying again.');
    throw new Error('Cloud progress could not be applied to this browser. Your previous local progress was restored; check available browser storage and try again.');
  }finally{suppress=wasSuppress;}
  snap=localRows();
}

/* ---------- dirty list (unsynced changes) ---------- */
function getDirty(){
  const raw=jget('cs-dirty',{}),clean=Object.create(null);
  if(isRecord(raw))Object.keys(raw).forEach(k=>{
    if(!k||k.length>512||['__proto__','prototype','constructor'].includes(k))return;
    const v=raw[k],prefix=k.split('|',1)[0];
    if(!isRecord(v)||!Number.isSafeInteger(v.ts)||v.ts<0)return;
    if(!['lo','sec','qr','qa','bm','nt','pp','pf'].includes(prefix))return;
    if(v.op==='up')clean[k]={op:'up',ts:v.ts,base:typeof v.base==='string'&&v.base.length<=64?v.base:null};
    else if(v.op==='del'&&TABLES.includes(v.t)&&isRecord(v.row)&&PK[v.t].every(col=>typeof v.row[col]==='string'&&v.row[col].length>0&&v.row[col].length<=256)&&cloudKey(v.t,v.row)===k)clean[k]={op:'del',ts:v.ts,base:typeof v.base==='string'&&v.base.length<=64?v.base:null,t:v.t,row:v.row};
  });
  const serialized=JSON.stringify(clean);
  if(ls.get('cs-dirty')!==serialized)ls.set('cs-dirty',serialized);
  return clean;
}
const setDirty=d=>ls.set('cs-dirty',JSON.stringify(d));
function onLocalChange(){
  if(!user||suppress||state.needsImport)return;
  const now=localRows(),d=getDirty();let ch=false;
  now.forEach((v,k)=>{const o=snap.get(k);if(!o||JSON.stringify(o.row)!==JSON.stringify(v.row)){d[k]={op:'up',ts:Math.max(Date.now(),(d[k]&&d[k].ts||0)+1),base:d[k]?d[k].base:(typeof cloudVersions[k]==='string'?cloudVersions[k]:null)};ch=true;}});
  snap.forEach((v,k)=>{if(!now.has(k)){d[k]={op:'del',ts:Math.max(Date.now(),(d[k]&&d[k].ts||0)+1),base:d[k]?d[k].base:(typeof cloudVersions[k]==='string'?cloudVersions[k]:null),t:v.t,row:v.row};ch=true;}});
  snap=now;
  if(ch){setDirty(d);setState('pending','Saving soon');clearTimeout(flushTimer);flushTimer=setTimeout(flush,1800);}
}
Storage.prototype.setItem=function(k,v){rawSet.call(this,k,v);if(this===window.localStorage&&SYNC_KEYS.includes(k)){if(user)onLocalChange();}};
Storage.prototype.removeItem=function(k){rawRemove.call(this,k);if(this===window.localStorage&&SYNC_KEYS.includes(k)){if(user)onLocalChange();}};

/* ---------- talking to the database ---------- */
function friendly(err){const m=(err&&(err.message||err.error_description||''))+'';const s=err&&err.status;
  if(/failed to fetch|networkerror|load failed|network request/i.test(m))return "Can't reach the server. Check your internet connection.";
  if(/invalid login/i.test(m))return 'That email and password do not match an account.';
  if(/email not confirmed/i.test(m))return 'Please confirm your email first. Check your inbox for the link.';
  if(/already registered|already been registered/i.test(m))return 'An account with this email already exists. Try logging in instead.';
  if(/password should be at least|weak/i.test(m))return 'Choose a longer password (at least 8 characters).';
  if(s===429||/rate limit|too many/i.test(m))return 'Too many attempts. Please wait a minute and try again.';
  if(/valid email|invalid email|unable to validate email/i.test(m))return 'Please enter a valid email address.';
  if(/same password|different from the old/i.test(m))return 'Your new password must be different from the old one.';
  if(/session|jwt|not authenticated|expired/i.test(m))return 'Your login has expired. Please log in again.';
  return m||'Something went wrong. Please try again.';}
async function fetchAll(){
  const cloud=new Map(),pageSize=1000;
  // Supabase/PostgREST may cap a response below the requested row count. Fetch
  // stable, primary-key-ordered pages so older records are never silently omitted.
  for(const t of TABLES){
    let offset=0;
    while(true){
      let query=sb.from(TN(t)).select('*').order('user_id',{ascending:true});
      PK[t].forEach(column=>{query=query.order(column,{ascending:true});});
      const {data,error}=await query.range(offset,offset+pageSize-1);
      if(error)throw error;
      if(!Array.isArray(data))throw new Error('The cloud library returned an invalid response for '+TN(t)+'.');
      data.forEach(row=>{const k=cloudKey(t,row);cloud.set(k,{t,row:cleanRowKeep(t,row),ts:Date.parse(row.updated_at)||0,version:typeof row.updated_at==='string'?row.updated_at:null,at:Date.parse(row.created_at||row.taken_at||'')||0});});
      if(data.length<pageSize)break;
      offset+=pageSize;
    }
  }
  return cloud;
}
function cleanRowKeep(t,r){const o={};Object.keys(r).forEach(k=>{if(k!=='user_id'&&k!=='updated_at')o[k]=r[k];});return o;}
function chooseImportRow(k,cloudRow,localRow,dirty,out){
  if(cloudRow){out.set(k,Object.assign({},cloudRow));delete dirty[k];}
  else if(localRow){const ts=Date.now();out.set(k,{t:localRow.t,row:localRow.row,ts});dirty[k]={op:'up',ts,base:null};}
  else delete dirty[k];
}
function resolveDirtyRow(k,cloudRow,localRow,dirtyEntry,dirty,out,versions){
  const hasBase=typeof dirtyEntry.base==='string'&&dirtyEntry.base.length>0;
  const cloudChanged=!!cloudRow&&(!hasBase||!localRow||cloudRow.version!==dirtyEntry.base);
  if(cloudChanged){out.set(k,cloudRow);delete dirty[k];versions[k]=cloudRow.version;return 'cloud';}
  if(cloudRow&&hasBase)versions[k]=dirtyEntry.base;
  else if(!cloudRow&&dirtyEntry.op==='del')delete versions[k];
  if(dirtyEntry.op==='up'&&localRow)out.set(k,{t:localRow.t,row:localRow.row,ts:dirtyEntry.ts});
  return 'local';
}
async function pull(importMode){
  const cloud=await fetchAll();const local=localRows();const dirty=getDirty();const out=new Map();const versions=Object.assign(Object.create(null),cloudVersions);
  const keys=new Set([...cloud.keys(),...local.keys()]);
  keys.forEach(k=>{const c=cloud.get(k),l=local.get(k),d=dirty[k];
    if(importMode){chooseImportRow(k,c,l,dirty,out);if(c)versions[k]=c.version;else delete versions[k];return;}
    if(d)resolveDirtyRow(k,c,l,d,dirty,out,versions);
    else if(c){out.set(k,c);versions[k]=c.version;}
    else delete versions[k];
  });
  Object.keys(dirty).forEach(k=>{if(!keys.has(k)){delete dirty[k];delete versions[k];}});
  Object.keys(versions).forEach(k=>{if(!keys.has(k))delete versions[k];});
  // Client and database clocks are not comparable. Dirty entries carry the last
  // server version observed when the local edit began; only a changed server
  // version can win a conflict.
  const before=SYNC_KEYS.map(k=>ls.get(k)).join('|');
  applyRows(out);setDirty(dirty);cloudVersions=versions;saveCloudVersions();
  const changed=before!==SYNC_KEYS.map(k=>ls.get(k)).join('|');
  lastPull=Date.now();
  return changed;}
async function flush(){
  if(!user||!sb||flushing)return;
  const d=getDirty(),keys=Object.keys(d);if(!keys.length){setState('saved');state.lastSaved=Date.now();emit();return;}
  if(navigator.onLine===false){setState('offline',"You're offline. Changes are kept on this device and will be saved when you reconnect.");return;}
  flushing=true;setState('saving','Saving…');
  const now=localRows(),ups={},dels=[];
  keys.forEach(k=>{const e=d[k];if(e.op==='up'){const l=now.get(k);if(l){(ups[l.t]=ups[l.t]||[]).push({k,row:Object.assign({user_id:user.id},l.row,{updated_at:iso(e.ts)})});}}else dels.push({k,t:e.t,row:e.row});});
  try{
    for(const t of Object.keys(ups)){
      const rows=ups[t].map(x=>{const r=x.row;if(t==='quiz_attempts'||t==='paper_records'||t==='bookmarks'){/* keep created/taken stamps */}return r;});
      for(let i=0;i<rows.length;i+=200){const batch=rows.slice(i,i+200);const {data,error}=await sb.from(TN(t)).upsert(batch,{onConflict:['user_id'].concat(PK[t]).join(',')}).select();if(error)throw error;if(!Array.isArray(data)||data.length!==batch.length||data.some(row=>typeof row.updated_at!=='string'||row.updated_at.length>64))throw new Error('The cloud save did not return complete server-version metadata. Your changes remain queued on this device and will be retried.');data.forEach(row=>{const k=cloudKey(t,row);if(k)cloudVersions[k]=row.updated_at;});}
    }
    for(const x of dels){let q=sb.from(TN(x.t)).delete().eq('user_id',user.id);PK[x.t].forEach(c=>{q=q.eq(c,x.row[c]);});const {error}=await q;if(error)throw error;delete cloudVersions[x.k];}
    saveCloudVersions();
    const cur=getDirty();keys.forEach(k=>{if(cur[k]&&cur[k].ts===d[k].ts)delete cur[k];});setDirty(cur);
    retryN=0;state.lastSaved=Date.now();setState(Object.keys(cur).length?'pending':'saved');
    if(Object.keys(cur).length){clearTimeout(flushTimer);flushTimer=setTimeout(flush,1500);}
  }catch(e){
    setState('error',"Couldn't save to the cloud: "+friendly(e)+' Your changes are safe on this device and will be retried.');
    clearTimeout(retryTimer);retryTimer=setTimeout(flush,Math.min(120000,5000*Math.pow(2,retryN++)));
  }finally{flushing=false;}
}

/* ---------- session handling ---------- */
function clearLocal(){suppress=true;try{Object.keys(localStorage).filter(k=>k.indexOf('cs-')===0).forEach(k=>ls.del(k));}catch(e){}finally{suppress=false;}snap=new Map();cloudVersions=Object.create(null);}
function hasGuestData(){return localRows().size>0;}
async function onSession(session){
  const u=session&&session.user;
  if(!u){user=null;snap=localRows();setState('guest');return;}
  if(user&&user.id===u.id){user=u;return;}
  user=u;state.email=u.email;state.name=(u.user_metadata&&u.user_metadata.display_name)||'';
  ensureIds();
  const owner=ls.get('cs-owner');
  if(owner&&owner!==u.id){clearLocal();}   // a different student used this browser before: never mix accounts
  else if(owner===u.id){onLocalChange();}   // capture edits made before the restored session callback arrived
  if(!owner&&hasGuestData()){state.needsImport=true;snap=localRows();setState('guest-data','Choose whether to import the progress saved on this device.');const ask=ASP.onImportPrompt||window.ASP_onImport;if(!ask)return;
    const yes=await ask(localRows().size);state.needsImport=false;
    if(yes)return syncNow(true,u.id);clearLocal();}
  return syncNow(false,u.id);
}
async function syncNow(importMode,uid){
  setState('syncing','Loading your saved progress…');
  try{
    const changed=await pull(!!importMode);ls.set('cs-owner',uid||user.id);
    snap=localRows();state.lastSaved=Date.now();
    window.dispatchEvent(new CustomEvent('cs-synced',{detail:{changed}}));
    if(changed&&!window.ASP_HUB)ASP.refreshHint=true;
    await flush();if(state.mode==='syncing')setState('saved');
  }catch(e){setState('error',"Couldn't load your cloud progress: "+friendly(e)+' You are seeing what is saved on this device.');}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&user&&Date.now()-lastPull>120000&&!flushing&&!Object.keys(getDirty()).length)syncNow(false);});
window.addEventListener('online',()=>{if(user)flush();});
window.addEventListener('offline',()=>{if(user)setState('offline',"You're offline. Changes stay on this device until you reconnect.");});
window.addEventListener('beforeunload',()=>{if(user&&Object.keys(getDirty()).length&&!flushing)flush();});

/* ---------- public API ---------- */
const SITE=()=>location.origin+location.pathname.replace(/[^/]*$/,'')+'index.html';
function requireCloud(){if(!configured)throw new Error('Cloud sign-in is not configured on this copy. Your progress remains saved locally.');if(!sb)throw new Error('The cloud library could not load. Your progress remains saved locally; check your connection and reload.');}
const ASP=window.ASPSync={
  configured,onImportPrompt:null,refreshHint:false,
  state:()=>state,user:()=>user,
  subscribe(f){listeners.add(f);f(state);return()=>listeners.delete(f);},
  async signUp(email,password,name){requireCloud();const {data,error}=await sb.auth.signUp({email,password,options:{data:{display_name:name||''},emailRedirectTo:SITE()}});if(error)throw new Error(friendly(error));return {needsConfirm:!data.session};},
  async signIn(email,password){requireCloud();const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw new Error(friendly(error));},
  async resetPassword(email){requireCloud();const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:SITE()});if(error)throw new Error(friendly(error));},
  async setPassword(pw){requireCloud();const {error}=await sb.auth.updateUser({password:pw});if(error)throw new Error(friendly(error));},
  async setEmail(email){requireCloud();const {error}=await sb.auth.updateUser({email},{emailRedirectTo:SITE()});if(error)throw new Error(friendly(error));},
  async setName(name){requireCloud();const {error}=await sb.from('profiles').update({display_name:name||null,updated_at:iso(Date.now())}).eq('id',user.id);if(error)throw new Error(friendly(error));await sb.auth.updateUser({data:{display_name:name||''}});state.name=name;emit();},
  async getName(){if(!user)return'';requireCloud();const {data}=await sb.from('profiles').select('display_name').eq('id',user.id).maybeSingle();return data&&data.display_name||'';},
  async signOut(force){if(!user)return;requireCloud();clearTimeout(flushTimer);try{await flush();}catch(e){}if(!force&&state.mode==='error'&&localRows().size)throw new Error('Cloud sync has not completed. Your CS progress is still on this device. Apply the CS database migration, sync successfully, and export a backup before signing out.');if(!force&&Object.keys(getDirty()).length)throw new Error('unsynced');await sb.auth.signOut();user=null;clearLocal();ls.del('cs-owner');setState('guest');window.dispatchEvent(new CustomEvent('cs-synced',{detail:{changed:true}}));},
  syncNow:()=>user?syncNow(false):Promise.resolve(),
  runLocalTransaction(fn){
    if(typeof fn!=='function')throw new Error('A local transaction callback is required.');
    const was=suppress,prior=snap;
    suppress=true;
    try{return fn();}
    finally{suppress=was;snap=prior;onLocalChange();}
  },
  async deleteMyData(){ // removes every saved row from the cloud and clears this device
    if(!user)return;requireCloud();for(const t of TABLES){const {error}=await sb.from(TN(t)).delete().eq('user_id',user.id);if(error)throw new Error(friendly(error));}
    suppress=true;clearLocal();suppress=false;ls.set('cs-owner',user.id);snap=new Map();state.lastSaved=Date.now();setState('saved');window.dispatchEvent(new CustomEvent('cs-synced',{detail:{changed:true}}));},
  id:newId,ensureIds,
  _test:{localRows,getDirty,chooseImportRow,applyRows,resolveDirtyRow,cloudKey,cloudObjectiveCode,localObjectiveCode}
};

/* ---------- status pill ---------- */
let pill=null;
function paintPill(){
  if(!document.body)return;
  if(!pill){pill=document.createElement('a');pill.className='mpill';pill.setAttribute('role','status');pill.setAttribute('aria-live','polite');pill.href=(window.ASP_HUB?'':'index.html')+'#account';
    const st=document.createElement('style');st.textContent='.cspill{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:49;max-width:calc(100vw - 130px);background:#10251a;color:#e9f5ed;border:1px solid #315c41;padding:.45rem .8rem;border-radius:999px;font:600 12px Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 16px #0008;line-height:1.3}.cspill b{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:.45rem;background:#8a94b0}.cspill.ok b{background:#4ade80}.cspill.wa b{background:#fbbf24}.cspill.er b{background:#f87171}.cspill:focus-visible{outline:2px solid #f5b942;outline-offset:2px}';
    document.head.appendChild(st);document.body.appendChild(pill);}
  const m=state.mode;let t,c='';
  if(!configured)t='Saved on this device only';
  else if(m==='guest')t='Guest · saved on this device only';
  else if(m==='guest-data')t='Signed in · import needed';
  else if(m==='syncing'||m==='saving'){t=m==='saving'?'Saving to cloud…':'Syncing…';c='wa';}
  else if(m==='pending'){t='Changes waiting to save…';c='wa';}
  else if(m==='saved'){t='Saved to your account';c='ok';}
  else if(m==='offline'){t='Offline · will save later';c='wa';}
  else if(m==='error'){t="Can't sync · tap for details";c='er';}
  else if(m==='off')t='Saved on this device only';
  if(ASP.refreshHint&&!window.ASP_HUB&&m==='saved'){t='Newer progress loaded · refresh page';c='ok';}
  pill.className='cspill '+c;pill.innerHTML='<b aria-hidden="true"></b>'+t;pill.title=state.msg||t;
}

/* ---------- start-up ---------- */
function boot(){
  if(booted)return;booted=true;ensureIds();snap=localRows();
  if(!configured){setState('off','Cloud saving is not set up on this copy of the site.');return;}
  if(!window.supabase||!window.supabase.createClient){setState('off','The cloud library could not load, so progress is saved on this device only.');return;}
  try{sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});}
  catch(e){setState('off','Cloud sign-in could not start.');return;}
  sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='PASSWORD_RECOVERY'){state.recovery=true;emit();window.dispatchEvent(new CustomEvent('cs-recovery'));}
    if(ev==='INITIAL_SESSION'||ev==='SIGNED_IN'||ev==='TOKEN_REFRESHED'||ev==='USER_UPDATED'||ev==='SIGNED_OUT'){
      if(ev==='SIGNED_OUT'){user=null;setState('guest');return;}
      setTimeout(()=>onSession(session),0);   // never await supabase calls inside this callback
    }});
  setState('guest');
}
function start(){boot();paintPill();}
window.ASP_BOOT=boot;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
