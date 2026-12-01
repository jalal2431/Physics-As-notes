// A small in-memory imitation of Supabase (auth + row-level-security tables) for testing sync.js.
// It is NOT the real service; it only lets us exercise the website's own logic.
const crypto=require('crypto');
const PK0={objective_progress:['chapter','objective_code'],section_progress:['chapter','section_id','kind'],quiz_results:['chapter','source'],quiz_attempts:['id'],bookmarks:['item_id'],notes:['chapter'],paper_records:['id'],preferences:['key']};
const PK=Object.fromEntries(Object.entries(PK0).map(([k,v])=>['maths_'+k,v]));
// Column whitelist copied from supabase/migrations/20261201000000_maths_tables.sql (columns a client may send)
const COLS0={maths_objective_progress:['user_id','chapter','objective_code','status'],maths_section_progress:['user_id','chapter','section_id','kind'],maths_quiz_results:['user_id','chapter','source','answered','correct','total','attempts','best','last','wrong_ids'],maths_quiz_attempts:['user_id','id','chapter','score','total','wrong_ids','taken_at'],maths_bookmarks:['user_id','item_id','label','created_at'],maths_notes:['user_id','chapter','body'],maths_paper_records:['user_id','id','paper','session','question','chapter','objective_code','marks_obtained','marks_total','needs_revision','notes','created_at'],maths_preferences:['user_id','key','value']};
const COLS=Object.fromEntries(Object.entries(COLS0).map(([k,v])=>[k,v.concat(['updated_at'])]));
function createBackend(){
  const B={users:new Map(),tokens:new Map(),rows:{},log:[],net:true,failWrites:false,resets:[],requireConfirm:false};
  Object.keys(PK).forEach(t=>B.rows[t]=[]);B.rows.profiles=[];
  const uid=tok=>B.tokens.get(tok);
  B.handle=async function(msg){
    const {op,a,tok}=JSON.parse(msg);B.log.push(op+(a&&a.t?':'+a.t+':'+a.kind:''));
    if(!B.net)return {error:{message:'Failed to fetch'}};
    if(op==='signUp'){if([...B.users.values()].some(u=>u.email===a.email))return{error:{message:'User already registered'}};
      if(a.password.length<8)return{error:{message:'Password should be at least 8 characters'}};
      const u={id:crypto.randomUUID(),email:a.email,password:a.password,meta:a.data||{}};B.users.set(u.id,u);B.rows.profiles.push({id:u.id,display_name:u.meta.display_name||null});
      if(B.requireConfirm)return{data:{session:null,user:{id:u.id}}};const t=crypto.randomUUID();B.tokens.set(t,u.id);return{data:{session:{token:t,user:{id:u.id,email:u.email,user_metadata:u.meta}}}};}
    if(op==='signIn'){const u=[...B.users.values()].find(u=>u.email===a.email&&u.password===a.password);if(!u)return{error:{message:'Invalid login credentials',status:400}};const t=crypto.randomUUID();B.tokens.set(t,u.id);return{data:{session:{token:t,user:{id:u.id,email:u.email,user_metadata:u.meta}}}};}
    if(op==='signOut'){B.tokens.delete(tok);return{};}
    if(op==='reset'){B.resets.push(a.email);return{};}
    if(op==='updateUser'){const id=uid(tok);if(!id)return{error:{message:'Auth session missing'}};const u=B.users.get(id);if(a.password){if(a.password===u.password)return{error:{message:'New password should be different from the old password.'}};u.password=a.password;}if(a.data)u.meta=Object.assign(u.meta,a.data);return{data:{user:{id,email:u.email,user_metadata:u.meta}}};}
    if(op==='session'){const id=uid(tok);if(!id)return{data:{session:null}};const u=B.users.get(id);return{data:{session:{token:tok,user:{id,email:u.email,user_metadata:u.meta}}}};}
    // ---- table access: emulate Row Level Security (a row is visible/writable only to its owner) ----
    const id=uid(tok);if(!id)return{error:{message:'JWT expired',status:401}};
    const t=a.t,owner=t==='profiles'?'id':'user_id';
    if(!B.rows[t])return{error:{message:'relation does not exist'}};
    const match=r=>r[owner]===id&&(a.eq||[]).every(([c,v])=>r[c]===v);
    if(a.kind==='select')return{data:B.rows[t].filter(r=>r[owner]===id&&(a.eq||[]).every(([c,v])=>r[c]===v)).map(r=>JSON.parse(JSON.stringify(r)))};
    if(B.failWrites)return{error:{message:'Failed to fetch'}};
    if(a.kind==='upsert'){for(const row of a.rows){const bad=Object.keys(row).filter(k=>!(COLS[t]||[]).includes(k));if(bad.length)return{error:{message:'column '+bad[0]+' of relation '+t+' does not exist',status:400}};if(t==='maths_paper_records'&&row.marks_obtained!=null&&(row.marks_total==null||row.marks_obtained>row.marks_total))return{error:{message:'check constraint violated',status:400}};if(row.user_id!==id)return{error:{message:'new row violates row-level security policy for table "'+t+'"',status:403}};
        const i=B.rows[t].findIndex(r=>r.user_id===id&&PK[t].every(c=>r[c]===row[c]));
        if(i>=0)B.rows[t][i]=Object.assign({},B.rows[t][i],row);else B.rows[t].push(Object.assign({created_at:new Date().toISOString()},row));}return{data:null};}
    if(a.kind==='delete'){B.rows[t]=B.rows[t].filter(r=>!match(r));return{data:null};}
    if(a.kind==='update'){B.rows[t].forEach(r=>{if(match(r))Object.assign(r,a.patch);});return{data:null};}
    return{error:{message:'unsupported'}};
  };
  B.rowsOf=(email,t)=>{const u=[...B.users.values()].find(u=>u.email===email);return u?B.rows[t].filter(r=>r[t==='profiles'?'id':'user_id']===u.id):[];};
  return B;
}
// browser-side stand-in for window.supabase
const BROWSER_STUB=`(function(){
const call=(op,a)=>window.__sb(JSON.stringify({op,a,tok:localStorage.getItem('mock-tok')}));
const ls=localStorage;
function session(){try{return JSON.parse(ls.getItem('mock-session'))}catch(e){return null}}
const L=[];window.__mockEmit=(ev,s)=>L.forEach(f=>f(ev,s===undefined?session():s));
function setSess(s){if(s){ls.setItem('mock-tok',s.token);ls.setItem('mock-session',JSON.stringify(s));}else{ls.removeItem('mock-tok');ls.removeItem('mock-session');}}
function err(e){return {message:e.message||String(e)}}
async function rpc(op,a){try{return await call(op,a)}catch(e){return {error:err(e)}}}
function Q(t){const q={t,kind:'select',eq:[]};
  const api={select(){q.kind=q.kind==='update'?'update':'select';return api},limit(){return api},eq(c,v){q.eq.push([c,v]);return api},
   upsert(rows){q.kind='upsert';q.rows=rows;return api},delete(){q.kind='delete';return api},update(p){q.kind='update';q.patch=p;return api},
   maybeSingle(){q.single=true;return api},
   then(res,rej){return rpc('q',q).then(r=>{if(q.single&&r.data)r={data:r.data[0]||null,error:r.error};return {data:r.data===undefined?null:r.data,error:r.error||null}}).then(res,rej)}};
  return api;}
window.supabase={createClient:()=>({
 auth:{
  onAuthStateChange(cb){L.push(cb);setTimeout(async()=>{const s=session();if(s){const r=await rpc('session',{});if(r.data&&r.data.session)return cb('INITIAL_SESSION',r.data.session);setSess(null);}cb('INITIAL_SESSION',null);},0);return {data:{subscription:{unsubscribe(){}}}}},
  async signUp({email,password,options}){const r=await rpc('signUp',{email,password,data:options&&options.data});if(r.error)return{data:{},error:r.error};if(r.data.session){setSess(r.data.session);setTimeout(()=>L.forEach(f=>f('SIGNED_IN',r.data.session)),0);}return{data:r.data,error:null}},
  async signInWithPassword({email,password}){const r=await rpc('signIn',{email,password});if(r.error)return{data:{},error:r.error};setSess(r.data.session);setTimeout(()=>L.forEach(f=>f('SIGNED_IN',r.data.session)),0);return{data:r.data,error:null}},
  async getSession(){const s=session();if(!s)return{data:{session:null}};const r=await rpc('session',{});return {data:{session:r.data&&r.data.session||null}}},
  async signOut(){await rpc('signOut',{});setSess(null);L.forEach(f=>f('SIGNED_OUT',null));return{error:null}},
  async resetPasswordForEmail(email){const r=await rpc('reset',{email});return{error:r.error||null}},
  async updateUser(p){const r=await rpc('updateUser',p);return{data:r.data,error:r.error||null}}
 },
 from:Q})};
})();`;
module.exports={createBackend,BROWSER_STUB};
