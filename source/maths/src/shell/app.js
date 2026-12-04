const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=(k,d)=>{try{const v=JSON.parse(store.get(k)||'null');return v??d}catch(e){return d}};
let acctEmail='',acctTab='in',amsg=null,importResolve=null,confirmOut=false,delArmed=false,busy=false;
const uid=()=>(window.ASPSync&&ASPSync.id)?ASPSync.id():'id-'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const bmList=()=>J('maths-bm',[]);
const bmHas=id=>bmList().some(b=>b.id===id);
const bmBtn=(id,label)=>`<button class="btn g bm" data-bm="${esc(id)}" data-label="${esc(label)}" aria-pressed="${bmHas(id)}">${bmHas(id)?'★ Bookmarked':'☆ Bookmark'}</button>`;
const TEXKEY=/\\\(|\\\[/;
const ST=[['none','Not started'],['learning','In progress'],['practised','Practised'],['done','Completed'],['revise','Needs revision']];
const ICON={q:'x²',fn:'ƒ(x)',cg:'(x, y)',cm:'rad',tr:'sin θ',se:'Σ',di:'dy/dx',in:'∫'};
const BLURB=Object.fromEntries(CHAPTERS.map(c=>[c.code,c.blurb]));
const CH=CHAPTERS.map(c=>({...c,secs:c.secs||[],labs:c.labs||[],lomap:c.lomap||[]})); // injected at build
const TEXD=[{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}];
function tex(el){el=el||document.body;if(window.renderMathInElement){try{renderMathInElement(el,{delimiters:TEXD,throwOnError:false});}catch(e){}}}
window.addEventListener('DOMContentLoaded',()=>tex());
const byCode=Object.fromEntries(CH.map(c=>[c.code,c]));
let LO=J('maths-lo',{});
const stat=(c,i)=>(LO[c]||[])[i]||'none';
function reloadLO(){LO=J('maths-lo',{});}
function counts(c){const t=c.los.length,k={none:0,learning:0,practised:0,done:0,revise:0};c.los.forEach((_,i)=>k[stat(c.code,i)]++);return{t,...k};}
function secRead(c){return ((J('maths-sec',{})[c.code])||[]).filter(x=>c.secs.some(s=>s[0]===x)).length;}
function simUsed(c){return ((J('maths-sim',{})[c.code])||[]).filter(x=>c.labs.includes(x)).length;}
function quiz(){return J('maths-quiz',{});}
function bar(k){const t=k.t;const w=x=>(x/t*100).toFixed(1)+'%';return `<div class="pb" role="img" aria-label="${k.done} of ${t} completed"><i class="d" style="width:${w(k.done)}"></i><i class="p" style="width:${w(k.practised)}"></i><i class="l" style="width:${w(k.learning)}"></i><i class="r" style="width:${w(k.revise)}"></i></div>`;}
/* ---- routing ---- */
const VIEWS=['home','syllabus','formulas','definitions','practice','worksheets','papers','revise','progress','help','account'];
let firstRoute=true;
function route(){let h=(location.hash||'#home').slice(1);if(!VIEWS.includes(h))h='home';
  VIEWS.forEach(v=>{$('v-'+v).classList.toggle('on',v===h);});
  document.querySelectorAll('nav.tabs a').forEach(a=>{const on=a.getAttribute('href')==='#'+h;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  reloadLO();render(h);window.scrollTo(0,0);if(!firstRoute){const t=$('v-'+h).querySelector('h1,h2');if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}}firstRoute=false;}
window.addEventListener('hashchange',route);
function go(v){if(location.hash==='#'+v)route();else location.hash=v;}
/* ---- home ---- */
function renderHome(){
  const q=quiz(),op=J('maths-open',{}),all=CH.map(c=>({c,k:counts(c)}));
  const T=all.reduce((s,x)=>s+x.k.t,0),D=all.reduce((s,x)=>s+x.k.done,0);
  const doneCh=all.filter(x=>x.k.done===x.k.t).length;
  const studying=all.filter(x=>x.k.learning+x.k.practised>0).map(x=>'Ch '+x.c.n);
  const rev=all.reduce((s,x)=>s+x.k.revise,0);
  let qa=0,qc=0;Object.values(q).forEach(v=>{qa+=v.answered||0;qc+=v.correct||0;});
  $('stats').innerHTML=[[Math.round(D/T*100)+'%','Syllabus objectives completed'],[D+' / '+T,'Objectives ticked complete'],[doneCh+' / 8','Chapters fully completed'],[qa?Math.round(qc/qa*100)+'%':'–','Quiz accuracy'+(qa?' ('+qc+'/'+qa+' answered)':' (no quiz answered yet)')]].map(a=>`<div class="stat"><b>${a[0]}</b><span>${a[1]}</span></div>`).join('');
  $('cards').innerHTML=all.map(({c,k})=>{const qq=q[c.code];if(!c.built)return `<article class="card soon"><div class="n">CHAPTER ${c.n}</div><h3><span aria-hidden="true">${ICON[c.code]}</span> ${esc(c.title)}</h3><p>${esc(BLURB[c.code])}</p>${bar(k)}<div class="meta"><span>${k.done} of ${k.t} objectives completed</span></div><div class="meta"><span class="tag">Notes in progress</span><a href="#syllabus">Track objectives</a></div></article>`;return `<article class="card"><div class="n">CHAPTER ${c.n}</div><h3><span aria-hidden="true">${ICON[c.code]}</span> ${esc(c.title)}</h3><p>${esc(BLURB[c.code])}</p>${bar(k)}<div class="meta"><span>${k.done} completed</span><span>${k.t-k.done} remaining</span><span>${Math.round(k.done/k.t*100)}%</span></div><div class="meta"><span>Read: ${secRead(c)}/${c.secs.length}</span><span>Tools used: ${simUsed(c)}/${c.labs.length}</span></div><div class="meta"><span>${qq&&qq.answered?'Quiz: '+qq.correct+'/'+qq.answered+' correct':'Quiz: not started'}</span>${op[c.code]?'<span class="tag">opened</span>':''}</div><a class="btn" href="${c.page}" data-open="${c.code}">Enter chapter</a></article>`;}).join('');
  const last=J('maths-last',null);
  $('cont').innerHTML=last&&byCode[last]&&byCode[last].built?`<a class="btn" href="${byCode[last].page}" data-open="${last}">Continue: Chapter ${byCode[last].n}, ${esc(byCode[last].title)}</a>`:'<div class="empty">Open a chapter and it will appear here. Opening a chapter is recorded as "opened" only. It never counts as mastered.</div>';
  const hqq=HQ();const missed=Object.entries(hqq).filter(([c,v])=>(v.wrong||[]).length).map(([c,v])=>`<li><span class="tag wa">Ch ${byCode[c].n}</span> ${v.wrong.length} quiz question${v.wrong.length===1?'':'s'} missed. <a href="#practice">Practise them</a>.</li>`);
  const revItems=[];all.forEach(({c})=>c.los.forEach((t,i)=>{if(stat(c.code,i)==='revise')revItems.push(`<li><span class="tag wa">Ch ${c.n}</span> ${esc(t)}</li>`);}));
  const weak=all.filter(({c})=>{const v=q[c.code];return v&&v.answered>=5&&v.correct/v.answered<0.6;}).map(({c})=>`<li><span class="tag wa">Ch ${c.n}</span> Quiz accuracy is under 60%. Redo the practice questions.</li>`);
  $('rev').innerHTML=(revItems.length||weak.length||missed.length)?'<ul style="margin:0;padding-left:1.1rem;display:grid;gap:.35rem">'+missed.join('')+weak.join('')+revItems.join('')+'</ul>':'<div class="empty">Nothing flagged yet. Mark an objective as "Needs revision" in the Syllabus tab, or answer at least 5 quiz questions in a chapter.</div>';
  renderCloudbar();renderBM();
  $('studying').textContent=studying.length?'Currently in progress: '+studying.join(', ')+'. Needs revision: '+rev+' objective'+(rev===1?'':'s')+'.':'No objectives in progress yet.';
}
/* hero quadratic lab */
function proj(){const c=+$('pc').value;$('pcu').textContent=c;const W=360,H=190,sx=W/12,sy=H/16,X=x=>W/2+(x-2)*sx*1.0,Y=y=>H-30-(y+4)*sy*0.9;
  let d='';for(let i=0;i<=120;i++){const x=-2+i*0.1,y=x*x-4*x+c;const py=Y(y);d+=(i?'L':'M')+X(x).toFixed(1)+' '+Math.max(-20,Math.min(H+20,py)).toFixed(1);}
  const D=16-4*c,vy=c-4,r=D>=0?[2-Math.sqrt(D)/2,2+Math.sqrt(D)/2]:[];
  $('pv').innerHTML=`<line class="axis" x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}"/><line class="axis" x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}"/><path class="crv" d="${d}"/><circle class="dot" cx="${X(2)}" cy="${Y(vy)}" r="4.5"/>${r.map(x=>`<circle class="dot" cx="${X(x)}" cy="${Y(0)}" r="4.5" style="fill:var(--ac)"/>`).join('')}`;
  $('pr').innerHTML=`<span class="tag">\u0394 = b\u00b2 \u2212 4ac = ${D}</span> <span class="tag">${D>0?'two real roots':D===0?'one repeated root':'no real roots'}</span> <span class="tag">vertex (2, ${vy})</span>`;}






/* ---- syllabus ---- */
function renderSyl(){
  const f=$('sf').value,notes=J('maths-notes',{});const wasOpen=new Set([...document.querySelectorAll('#sylbox details[open]')].map(d=>d.id));
  $('sylbox').innerHTML=CH.map(c=>{const k=counts(c);
    const items=c.los.map((t,i)=>{const s=stat(c.code,i);if(f!=='all'&&s!==f)return'';const code=t.split(' ')[0],txt=t.slice(code.length+1);
      const link=c.built&&c.lomap[i]?` <a href="${c.page}#${c.lomap[i]}" data-open="${c.code}" style="font-size:.8rem">Notes</a>`:'';
      return `<div class="lo s-${s}"><span><b class="tag">${code}</b> ${esc(txt)}${link}</span><select aria-label="Status of ${code}" data-c="${c.code}" data-i="${i}">${ST.map(x=>`<option value="${x[0]}"${x[0]===s?' selected':''}>${x[1]}</option>`).join('')}</select></div>`;}).join('');
    return `<details class="ch" id="syl-${c.code}" ${(f!=='all'||wasOpen.has('syl-'+c.code))?'open':''}><summary><b>Chapter ${c.n}: ${esc(c.title)}</b>${bar(k)}<span class="meta"><span>${k.done} of ${k.t} completed (${Math.round(k.done/k.t*100)}%)</span><span>${k.practised} practised \u00b7 ${k.learning} in progress \u00b7 ${k.revise} revise</span></span></summary>${items||'<div class="lo"><span>No objectives with this status.</span></div>'}<div style="padding:.8rem 1rem;border-top:1px solid var(--line)"><label style="font-size:.82rem;color:var(--mut)">Your notes for this chapter<textarea data-note="${c.code}" maxlength="20000" placeholder="Anything you want to remember">${esc(notes[c.code]||'')}</textarea></label>${c.built?`<div class="row"><a class="btn g" href="${c.page}#map" data-open="${c.code}">Open chapter checklist</a></div>`:''}</div></details>`;}).join('');
  const T=CH.reduce((s,c)=>s+c.los.length,0),D=CH.reduce((s,c)=>s+counts(c).done,0);
  $('sylall').textContent=D+' of '+T+' objectives completed ('+Math.round(D/T*100)+'%)';
}












const FSEC=[['q',/completed square|vertex/i,'sq'],['q',/discriminant|tangent|meets/i,'disc'],['q',/formula/i,'solve'],['fn',/composite/i,'composite'],['fn',/inverse function|undoes/i,'inverse'],['fn',/graph of the inverse|self-inverse/i,'graphs'],['fn',/translation|stretch|point map/i,'transform'],['cg',/gradient|midpoint and length/i,'points'],['cg',/equation of a straight line/i,'lines'],['cg',/parallel|bisector/i,'parallel'],['cg',/line meets curve/i,'meets'],['cg',/circle/i,'circle'],['cg',/area/i,'area'],['cm',/radian measure|degrees and radians/i,'convert'],['cm',/arc length/i,'arc'],['cm',/sector/i,'sector'],['cm',/chord|segment|triangle/i,'segment']];
const DSEC=[['q',/completing|vertex|turning/i,'sq'],['q',/discriminant|repeated|tangent|root/i,'disc'],['q',/disguise|substitution|quadratic in/i,'disguise'],['fn',/^(function|domain|range|one-one|many-one)/i,'terms'],['fn',/inverse/i,'inverse'],['fn',/composite/i,'composite'],['fn',/translation|reflection|stretch/i,'transform'],['cg',/^(gradient|midpoint)/i,'points'],['cg',/parallel|perpendicular|bisector/i,'parallel'],['cg',/chord|tangent|normal|radius/i,'linecircle'],['cg',/intersection/i,'meets'],['cm',/^(radian|subtend|full turn)/i,'radian'],['cm',/^arc|minor/i,'arc'],['cm',/sector/i,'sector'],['cm',/chord|segment/i,'segment']];








function noteLink(rules,ch,name){const r=rules.find(x=>x[0]===ch&&x[1].test(name));if(!r)return '';const c=byCode[ch];if(!c.secs.some(s=>s[0]===r[2]))return '';return `<a class="btn g" style="margin-top:.5rem;padding:.4rem .8rem;font-size:.85rem" href="${c.page}#${r[2]}" data-open="${ch}">Open the notes</a>`;}
/* ---- formulas / definitions ---- */
function hl(s,q){s=esc(s);if(!q)return s;const re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');return s.replace(re,'<mark>$1</mark>');}
function rearr(n){const k=Object.keys(REARR).find(k=>n.startsWith(k));return k?REARR[k]:'';}
function renderF(){const q=$('fq').value.trim(),c=$('fc').value;
  const L=FORMULAS.filter(x=>(c==='all'||x.ch===c)&&(!q||(x.name+x.eq+x.sym+x.use).toLowerCase().includes(q.toLowerCase())));
  $('flist').innerHTML=L.length?L.map(x=>`<details class="fc"><summary><b>${hl(x.name,q)}</b><span class="tag">Ch ${byCode[x.ch].n}</span></summary><div style="padding:0 .9rem"><div class="eq">${hl(x.eq,q)}</div></div><dl><dt>Symbols</dt><dd>${hl(x.sym,q)}</dd><dt>Units</dt><dd>${esc(x.units)}</dd><dt>Rearranged</dt><dd>${esc(rearr(x.name))}</dd><dt>Conditions</dt><dd>${esc(x.cond)}</dd><dt>Use it when</dt><dd>${hl(x.use,q)}</dd><dt>Common mistake</dt><dd>${esc(x.mistake)}</dd></dl><div style="padding:0 .9rem .9rem" class="row">${noteLink(FSEC,x.ch,x.name)}${bmBtn('f:'+x.name,'Formula: '+x.name)}</div></details>`).join(''):'<div class="empty">No formula matches.</div>';
  tex($('flist'));$('fcount').textContent=L.length+' of '+FORMULAS.length+' formulas';}
function renderD(){const q=$('dq').value.trim(),c=$('dc').value;
  const L=DEFS.filter(x=>(c==='all'||x.ch===c)&&(!q||(x.term+x.def).toLowerCase().includes(q.toLowerCase())));
  $('dlist').innerHTML=L.length?L.map(x=>`<article class="fc" style="padding:.8rem .9rem"><div class="row" style="margin:0;justify-content:space-between"><b>${hl(x.term,q)}</b><span class="tag">Ch ${byCode[x.ch].n}</span></div><p style="margin:.4rem 0">${hl(x.def,q)}</p><p style="margin:0;color:var(--mut);font-size:.88rem">${esc(x.note)}</p>${noteLink(DSEC,x.ch,x.term)}<div style="margin-top:.4rem">${bmBtn('d:'+x.term,'Definition: '+x.term)}</div></article>`).join(''):'<div class="empty">No definition matches.</div>';
  tex($('dlist'));$('dcount').textContent=L.length+' of '+DEFS.length+' definitions';}
/* ---- past-paper organiser ---- */
function renderP(){const L=J('maths-papers',[]);
  $('plist').innerHTML=L.length?`<div class="tablewrap"><table><tr><th>Paper</th><th>Session</th><th>Q</th><th>Chapter</th><th>Marks</th><th>Status</th><th>Mistakes and notes</th><th></th></tr>${L.map((p,i)=>{const hm=p.mo!==''&&p.mo!=null&&p.mt;return `<tr><td>${esc(p.paper)}</td><td>${esc(p.session)}</td><td>${esc(p.q)}</td><td>${esc(p.ch&&byCode[p.ch]?'Ch '+byCode[p.ch].n:'')} ${esc(p.obj||'')}</td><td>${hm?esc(p.mo)+' / '+esc(p.mt)+' ('+Math.round(p.mo/p.mt*100)+'%)':''}</td><td>${p.rev?'<span class="tag wa">revise</span>':'<span class="tag ok">done</span>'}</td><td>${esc(p.notes)}</td><td><button class="btn g" data-del="${i}" aria-label="Delete entry ${i+1}">Delete</button></td></tr>`;}).join('')}</table></div>`:'<div class="empty">No attempts recorded yet.</div>';
  $('psrc').innerHTML=SOURCES.map(s=>`<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td></tr>`).join('');}


/* ---- progress ---- */
function renderPr(){const q=quiz();
  const QH=J('maths-qh',[]).slice(-10).reverse();$('qhtable').innerHTML=QH.length?QH.map(x=>`<tr><td>${new Date(x.at).toLocaleDateString()}</td><td>${x.ch==='all'?'Mixed':'Ch '+byCode[x.ch].n}</td><td>${x.score} / ${x.total} (${Math.round(x.score/x.total*100)}%)</td><td>${(x.wrong||[]).length}</td></tr>`).join(''):'<tr><td colspan="4">No quizzes finished yet.</td></tr>';
  $('stable').innerHTML=CH.map(c=>`<tr><td>Ch ${c.n}</td><td>${secRead(c)} / ${c.secs.length}</td><td>${simUsed(c)} / ${c.labs.length}</td></tr>`).join('');
  $('qtable').innerHTML=CH.map(c=>{const v=q[c.code];return `<tr><td>Ch ${c.n}</td><td>${esc(c.title)}</td><td>${v?v.answered+' / '+v.total:'0'}</td><td>${v&&v.answered?v.correct+' ('+Math.round(v.correct/v.answered*100)+'%)':'–'}</td></tr>`;}).join('');
  const hq=HQ();$('hqtable').innerHTML=CH.map(c=>{const v=hq[c.code];return `<tr><td>Ch ${c.n}</td><td>${v?v.attempts:0}</td><td>${v&&v.last?v.last:'–'}</td><td>${v?v.best+'%':'–'}</td><td>${v?(v.wrong||[]).length:0}</td></tr>`;}).join('');const op=J('maths-open',{});$('opened').textContent=Object.keys(op).length?'Chapters opened: '+Object.keys(op).map(k=>'Ch '+byCode[k].n).join(', '):'No chapter opened yet.';}
function exportData(){const o={};['maths-lo','maths-quiz','maths-papers','maths-notes','maths-open','maths-last','maths-hq','maths-ws','maths-wslimit','maths-sec','maths-sim','maths-qh','maths-bm'].forEach(k=>{o[k]=J(k,null);});return JSON.stringify(o);}

/* ---- search ---- */
function search(q){q=q.trim().toLowerCase();const box=$('sr');if(q.length<2){box.classList.remove('on');box.innerHTML='';return;}
  const R=[];
  CH.forEach(c=>{c.los.forEach((t,i)=>{if(t.toLowerCase().includes(q))R.push({k:'Objective · Ch '+c.n,t,a:()=>{go('syllabus');setTimeout(()=>{const d=$('syl-'+c.code);if(d){d.open=true;d.scrollIntoView();}},50);}});});
    c.secs.forEach(([id,t])=>{if(t.toLowerCase().includes(q))R.push({k:'Notes · Ch '+c.n,t,a:()=>{markOpen(c.code);location.href=c.page+'#'+id;}});});});
  FORMULAS.forEach(x=>{if((x.name+x.eq+x.sym).toLowerCase().includes(q))R.push({k:'Formula · Ch '+byCode[x.ch].n,t:x.name,a:()=>{go('formulas');$('fq').value=x.name;renderF();}});});
  DEFS.forEach(x=>{if((x.term+x.def).toLowerCase().includes(q))R.push({k:'Definition · Ch '+byCode[x.ch].n,t:x.term,a:()=>{go('definitions');$('dq').value=x.term;renderD();}});});
  CH.forEach(c=>(QBANK[c.code]||[]).forEach(x=>{if(x.stem.toLowerCase().includes(q))R.push({k:'Question · Ch '+c.n,t:x.stem.slice(0,110),a:()=>{go('practice');setTimeout(()=>{$('qch').value=c.code;updInfo();},60);}});}));
  if('examable worksheet worksheets topical'.includes(q)||q.includes('worksheet')||q.includes('examable'))R.push({k:'Tool',t:'Worksheets from Examable',a:()=>go('worksheets')});
  window._sr=R.slice(0,25);box.innerHTML=_sr.length?_sr.map((r,i)=>`<button data-i="${i}"><small>${esc(r.k)}</small>${esc(r.t)}</button>`).join(''):'<button disabled>No results</button>';box.classList.add('on');}
function markOpen(c){const o=J('maths-open',{});o[c]=1;store.set('maths-open',JSON.stringify(o));store.set('maths-last',JSON.stringify(c));}

/* ---- practice: quiz mode ---- */
const HQ=()=>J('maths-hq',{});
let QS=null;
function qid(c,i){return c+':'+i;}
function poolFor(){const c=$('qch').value,mode=$('qmode').value,hq=HQ();let ids=[];
  CH.forEach(ch=>{if(c!=='all'&&ch.code!==c)return;(QBANK[ch.code]||[]).forEach((q,i)=>{ids.push(qid(ch.code,i));});});
  if(mode==='missed'){const miss=new Set(Object.values(hq).flatMap(v=>v.wrong||[]));ids=ids.filter(x=>miss.has(x));}
  return ids;}
function qget(id){const [c,i]=id.split(':');return QBANK[c][+i];}
function renderPractice(){
  if(!$('qch').options.length){$('qch').innerHTML='<option value="all">All chapters</option>'+CH.map(c=>`<option value="${c.code}">Ch ${c.n} ${esc(c.title)} (${(QBANK[c.code]||[]).length})</option>`).join('');}
  updInfo();renderSQ();if(!$('sch').options.length){$('sch').innerHTML='<option value="all">All chapters</option>'+CH.map(c=>`<option value="${c.code}">Ch ${c.n} ${esc(c.title)}</option>`).join('');renderSQ();}}
function updInfo(){const n=poolFor().length;$('qinfo').textContent=n+' question'+(n===1?'':'s')+' in this set.';$('qstart').disabled=n===0;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startQuiz(){let ids=shuffle(poolFor());const n=$('qn').value;if(n!=='all')ids=ids.slice(0,+n);if(!ids.length)return;
  QS={ids,i:0,ans:[],submitted:false,sel:null};$('qsetup').hidden=true;$('qrun').hidden=false;showQ();}

const figHTML=()=>'';






function showQ(){const q=qget(QS.ids[QS.i]);const tot=QS.ids.length;
  $('qrun').innerHTML=`<div class="meta"><span>Question ${QS.i+1} of ${tot}</span><span class="tag">${esc(q.t)}</span></div><div class="pb" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${QS.i}"><i class="p" style="width:${QS.i/tot*100}%"></i></div><p class="qq">${esc(q.stem)}</p>${figHTML(q)}<div id="qopts">${q.o.map((o,j)=>`<button class="qo" data-j="${j}"><b>${'ABCD'[j]}</b> ${esc(o)}</button>`).join('')}</div><div id="qfb" role="status" aria-live="polite"></div><div class="row"><button class="btn" id="qsub" disabled>Submit answer</button><button class="btn g" id="qquit">Stop quiz</button></div>`;
  tex($('qrun'));
  QS.submitted=false;QS.sel=null;}
function submitQ(){const q=qget(QS.ids[QS.i]);if(QS.sel===null||QS.submitted)return;QS.submitted=true;QS.ans[QS.i]=QS.sel;
  document.querySelectorAll('#qopts .qo').forEach((b,j)=>{b.disabled=true;b.classList.remove('sel');if(j===q.a)b.classList.add('right');else if(j===QS.sel)b.classList.add('wrong');});
  const ok=QS.sel===q.a;$('qfb').innerHTML=`<div class="fb"><b>${ok?'Correct.':'Not quite. The answer is '+'ABCD'[q.a]+'.'}</b> ${esc(q.w)}</div>`;
  tex($('qfb'));
  const last=QS.i===QS.ids.length-1;$('qsub').textContent=last?'See results':'Next question';$('qsub').disabled=false;$('qsub').dataset.next='1';}
function finishQuiz(){const hq=HQ(),by={};QS.ids.forEach((id,k)=>{const c=id.split(':')[0];(by[c]=by[c]||[]).push([id,QS.ans[k]===qget(id).a]);});
  let right=0;QS.ids.forEach((id,k)=>{if(QS.ans[k]===qget(id).a)right++;});
  Object.entries(by).forEach(([c,arr])=>{const h=hq[c]=hq[c]||{attempts:0,best:0,last:null,wrong:[]};const w=new Set(h.wrong||[]);arr.forEach(([id,ok])=>{if(ok)w.delete(id);else w.add(id);});h.wrong=[...w];h.attempts++;const cr=arr.filter(x=>x[1]).length;h.last=cr+'/'+arr.length;h.best=Math.max(h.best||0,Math.round(cr/arr.length*100));});
  store.set('maths-hq',JSON.stringify(hq));
  const wrongIdx=QS.ids.map((id,k)=>[id,k]).filter(([id,k])=>QS.ans[k]!==qget(id).a);
  {const qh=J('maths-qh',[]);const cs=Object.keys(by);qh.push({id:uid(),ch:cs.length===1?cs[0]:'all',score:right,total:QS.ids.length,wrong:wrongIdx.map(x=>x[0]),at:Date.now()});store.set('maths-qh',JSON.stringify(qh.slice(-200)));}
  $('qrun').innerHTML=`<h3>Result: ${right} / ${QS.ids.length} (${Math.round(right/QS.ids.length*100)}%)</h3><p class="sub">${wrongIdx.length?'Review your '+wrongIdx.length+' incorrect answer'+(wrongIdx.length===1?'':'s')+' below.':'No incorrect answers. Well done.'}</p><div class="row"><button class="btn" id="qretry">Retry this set</button><button class="btn g" id="qnew">New quiz</button></div><div id="qrev">${wrongIdx.map(([id,k])=>{const q=qget(id);return `<div class="rw"><b>${esc(q.stem)}</b>${figHTML(q)}<p>Your answer: <span class="tag wa">${'ABCD'[QS.ans[k]]} ${esc(q.o[QS.ans[k]])}</span><br>Correct: <span class="tag ok">${'ABCD'[q.a]} ${esc(q.o[q.a])}</span></p><div class="fb">${esc(q.w)}</div></div>`;}).join('')}</div>`;
  tex($('qrun'));
  QS.done=true;}
function renderSQ(){const c=$('sch').value||'all';const L=SQ.filter(x=>c==='all'||x.ch===c);
  $('slist').innerHTML=L.length?L.map(x=>`<article class="rw"><div class="row" style="margin:0"><span class="tag">Ch ${byCode[x.ch].n}</span><span class="tag">${x.parts.reduce((s,p)=>s+p[1],0)} marks</span><span class="badge-orig">original</span><b>${esc(x.title)}</b></div><p>${esc(x.q)}</p>${x.parts.map((p,i)=>`<details><summary>(${'abcd'[i]}) ${esc(p[0])} <span class="tag">${p[1]} mark${p[1]===1?'':'s'}</span></summary><p style="margin:.5rem 0 0">${p[2]}</p></details>`).join('')}</article>`).join(''):'<div class="empty">No structured questions for this chapter yet.</div>';tex($('slist'));}


document.addEventListener('click',e=>{
  if(['tabq','tabs'].includes(e.target.id)){const w=e.target.id;$('pq').hidden=w!=='tabq';$('ps2').hidden=w!=='tabs';['tabq','tabs'].forEach(i=>{$(i).className='btn'+(i===w?'':' g');$(i).setAttribute('aria-pressed',i===w);});}
  if(e.target.id==='qstart')startQuiz();
  const o=e.target.closest('#qopts .qo');if(o&&!QS.submitted){QS.sel=+o.dataset.j;document.querySelectorAll('#qopts .qo').forEach(b=>{b.classList.toggle('sel',b===o);b.setAttribute('aria-pressed',b===o);});$('qsub').disabled=false;}
  if(e.target.id==='qsub'){if(!QS.submitted)submitQ();else{if(QS.i===QS.ids.length-1)finishQuiz();else{QS.i++;showQ();}}}
  if(e.target.id==='qquit'){if(QS.ans.length){QS.ids=QS.ids.slice(0,QS.ans.length);finishQuiz();}else{QS=null;$('qrun').hidden=true;$('qsetup').hidden=false;updInfo();}}
  if(e.target.id==='qretry'){$('qrun').hidden=true;startQuiz();}
  if(e.target.id==='qnew'){QS=null;$('qrun').hidden=true;$('qsetup').hidden=false;updInfo();}
});
document.addEventListener('change',e=>{if(['qch','qmode'].includes(e.target.id))updInfo();if(e.target.id==='sch')renderSQ();});


/* ---- revise ---- */
function renderRev(){$('revgrid').innerHTML=CH.filter(c=>c.built).map(c=>`<article class="card"><div class="n">CHAPTER ${c.n}</div><h3>${esc(c.title)}</h3><div class="row"><a class="btn" href="${c.page}#cheat" data-open="${c.code}">Cheat sheet</a><a class="btn g" href="${c.page}#traps" data-open="${c.code}">Exam traps</a></div><div class="row" style="margin:0"><a class="btn g" href="${c.page}#worked" data-open="${c.code}">Worked examples</a><a class="btn g" href="${c.page}#practice" data-open="${c.code}">Practice</a></div><div style="margin-top:.5rem">${bmBtn('c:'+c.code,'Chapter '+c.n+' cheat sheet')}</div></article>`).join('')||'<div class="empty">No chapter is written yet.</div>';}
/* ---- worksheets (Examable) ---- */
function safeUrl(u){try{const x=new URL(u);return (x.protocol==='https:'||x.protocol==='http:')?x.href:'';}catch(e){return '';}}
function renderWS(){const L=J('maths-ws',[]);
  $('wslist').innerHTML=L.length?`<div class="tablewrap"><table><tr><th>Date</th><th>Chapter</th><th>Source</th><th>Qs</th><th>Score</th><th>Status</th><th>Notes</th><th></th></tr>${L.map((w,i)=>{const u=w.url?safeUrl(w.url):'';return `<tr><td>${esc(w.date)}</td><td>${esc(w.ch&&byCode[w.ch]?'Ch '+byCode[w.ch].n:'')}</td><td>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(w.topic||u)}</a>`:esc(w.topic)}</td><td>${esc(w.q)}</td><td>${esc(w.score)}</td><td>${w.rev?'<span class="tag wa">revise</span>':'<span class="tag ok">done</span>'}</td><td>${esc(w.notes)}</td><td><button class="btn g" data-wdel="${i}" aria-label="Delete worksheet ${i+1}">Delete</button></td></tr>`;}).join('')}</table></div>`:'<div class="empty">No worksheets logged yet.</div>';}
document.addEventListener('click',e=>{const d=e.target.closest('[data-wdel]');if(d){const L=J('maths-ws',[]);L.splice(+d.dataset.wdel,1);store.set('maths-ws',JSON.stringify(L));renderWS();}});






/* ---- events ---- */
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');if(o)markOpen(o.dataset.open);
  const sr=e.target.closest('#sr button[data-i]');if(sr){window._sr[+sr.dataset.i].a();$('sr').classList.remove('on');$('q').value='';}
  else if(!e.target.closest('.sw'))$('sr').classList.remove('on');
  const d=e.target.closest('[data-del]');if(d){const L=J('maths-papers',[]);L.splice(+d.dataset.del,1);store.set('maths-papers',JSON.stringify(L));renderP();}
});
document.addEventListener('change',e=>{
  const s=e.target.closest('select[data-c]');if(s){reloadLO();LO[s.dataset.c]=LO[s.dataset.c]||[];const n=byCode[s.dataset.c].los.length;for(let i=0;i<n;i++)LO[s.dataset.c][i]=LO[s.dataset.c][i]||'none';LO[s.dataset.c][+s.dataset.i]=s.value;store.set('maths-lo',JSON.stringify(LO));renderSyl();}
});
document.addEventListener('input',e=>{const t=e.target.closest('textarea[data-note]');if(t){const n=J('maths-notes',{});n[t.dataset.note]=t.value;store.set('maths-notes',JSON.stringify(n));}});
$('q').addEventListener('input',e=>search(e.target.value));
$('q').addEventListener('keydown',e=>{if(e.key==='Escape'){$('sr').classList.remove('on');}});
$('pc').addEventListener('input',proj);
$('sf').addEventListener('change',renderSyl);
['fq','fc'].forEach(i=>$(i).addEventListener('input',renderF));
['dq','dc'].forEach(i=>$(i).addEventListener('input',renderD));
$('pform').addEventListener('submit',e=>{e.preventDefault();const f=e.target,L=J('maths-papers',[]),mo=f.mo.value.trim(),mt=f.mt.value.trim(),m=$('pmsg');m.textContent='';
  if((mo!==''&&mt==='')||(mo===''&&mt!=='')){m.textContent='Enter both marks gained and marks available, or leave both empty.';return;}
  if(mo!==''&&(!(+mt>0)||+mo<0||+mo>+mt||!Number.isInteger(+mo)||!Number.isInteger(+mt))){m.textContent='Marks gained must be a whole number from 0 up to the marks available.';return;}
  L.push({id:uid(),at:Date.now(),paper:f.paper.value.trim(),session:f.session.value.trim(),q:f.qn.value.trim(),ch:f.pch.value,obj:f.pobj.value,mo:mo===''?'':+mo,mt:mt===''?'':+mt,rev:f.rev.checked,notes:f.pnotes.value.trim()});
  store.set('maths-papers',JSON.stringify(L));f.reset();renderP();});
$('expb').addEventListener('click',()=>{const t=$('io');t.value=exportData();t.select();let ok=false;try{navigator.clipboard.writeText(t.value).then(()=>{$('iomsg').textContent='Copied to your clipboard. Paste it into a file to back it up.';},()=>{$('iomsg').textContent='Selected. Press copy on your keyboard.';});ok=true;}catch(e){}if(!ok)$('iomsg').textContent='Selected. Copy it manually.';});
$('impb').addEventListener('click',()=>{try{const o=JSON.parse($('io').value);Object.keys(o).forEach(k=>{if(/^maths-/.test(k)&&o[k]!==null)store.set(k,JSON.stringify(o[k]));});$('iomsg').textContent='Imported. Progress updated.';reloadLO();route();}catch(e){$('iomsg').textContent='That text is not valid progress data.';}});
let armed=false;$('rstb').addEventListener('click',()=>{if(!armed){armed=true;$('rstb').textContent='Click again to erase ALL progress'+((window.ASPSync&&ASPSync.user())?' (also from your account)':'');setTimeout(()=>{armed=false;$('rstb').textContent='Reset all progress';},5000);return;}
  ['maths-lo','maths-quiz','maths-papers','maths-notes','maths-open','maths-last','maths-hq','maths-ws','maths-wslimit','maths-sec','maths-sim','maths-qh','maths-bm'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});armed=false;$('rstb').textContent='Reset all progress';$('iomsg').textContent='All progress erased.';route();});
function render(h){({home:()=>{renderHome();proj();},syllabus:renderSyl,formulas:renderF,definitions:renderD,practice:renderPractice,worksheets:renderWS,papers:renderP,revise:renderRev,progress:renderPr,help:()=>{},account:renderAccount})[h]();}
$('pch').addEventListener('input',()=>{const c=byCode[$('pch').value];$('pobj').innerHTML='<option value="">Objective</option>'+(c?c.los.map(l=>`<option value="${l.split(' ')[0]}">${esc(l.slice(0,70))}</option>`).join(''):'');});
$('wch').innerHTML='<option value="">Chapter</option>'+CH.map(c=>`<option value="${c.code}">Ch ${c.n} ${esc(c.title)}</option>`).join('');
$('wsform').addEventListener('submit',e=>{e.preventDefault();const f=e.target,L=J('maths-ws',[]),u=f.wurl.value.trim();L.push({date:new Date().toISOString().slice(0,10),ch:f.wch.value,topic:f.wtopic.value.trim(),url:u&&safeUrl(u)?safeUrl(u):'',q:f.wq.value,score:f.wscore.value.trim(),rev:f.wrev.checked,notes:f.wnotes.value.trim()});store.set('maths-ws',JSON.stringify(L));f.reset();renderWS();});

$('pch').innerHTML='<option value="">Chapter</option>'+CH.map(c=>`<option value="${c.code}">Ch ${c.n} ${esc(c.title)}</option>`).join('');
['fc','dc'].forEach(i=>{$(i).innerHTML='<option value="all">All chapters</option>'+CH.map(c=>`<option value="${c.code}">Ch ${c.n} ${esc(c.title)}</option>`).join('');});
window.addEventListener('pageshow',()=>route());
route();

/* ---- bookmarks ---- */
function toggleBM(id,label){const L=bmList();const i=L.findIndex(b=>b.id===id);if(i>=0)L.splice(i,1);else L.push({id,label,at:Date.now()});store.set('maths-bm',JSON.stringify(L));}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bm]');if(b){toggleBM(b.dataset.bm,b.dataset.label);const on=bmHas(b.dataset.bm);document.querySelectorAll('[data-bm]').forEach(x=>{if(x.dataset.bm===b.dataset.bm){x.setAttribute('aria-pressed',on);x.textContent=on?'★ Bookmarked':'☆ Bookmark';}});renderBM();return;}
  const g=e.target.closest('[data-bmgo]');if(g){const id=g.dataset.bmgo;if(id[0]==='f'){$('fc').value='all';$('fq').value=id.slice(2);go('formulas');}else if(id[0]==='d'){$('dc').value='all';$('dq').value=id.slice(2);go('definitions');}}});
function renderBM(){const el=$('bmlist');if(!el)return;const L=bmList();
  el.innerHTML=L.length?'<ul style="margin:0;padding-left:1.1rem;display:grid;gap:.35rem">'+L.map(b=>{const k=b.id[0],c=byCode[b.id.slice(2)];return `<li>${k==='c'&&c&&c.built?`<a href="${c.page}#cheat" data-open="${c.code}">${esc(b.label)}</a>`:`<a href="#${k==='f'?'formulas':'definitions'}" data-bmgo="${esc(b.id)}">${esc(b.label)}</a>`} <button class="btn g bm" data-bm="${esc(b.id)}" data-label="${esc(b.label)}" aria-label="Remove bookmark ${esc(b.label)}" style="padding:.1rem .5rem">Remove</button></li>`;}).join('')+'</ul>':'<div class="empty">No bookmarks yet. Press ☆ Bookmark on a formula, definition or cheat sheet to save it here.</div>';}
/* ---- accounts ---- */
function SY(){return window.ASPSync;}
function renderCloudbar(){const el=$('cloudbar');if(!el)return;const A=SY();
  if(!A||!A.configured){el.innerHTML='';return;}
  const u=A.user(),S=A.state();
  el.innerHTML=u?`<div class="note" style="margin:0">Signed in as <b>${esc(S.name||u.email)}</b>. Your progress is saved to your account and follows you to other devices. <a href="#account">Account</a></div>`:`<div class="note" style="margin:0">You are browsing as a guest, so progress stays on this device only. <a href="#account">Create a free account</a> to save it across devices.</div>`;}
function paintAcctLink(){const l=$('acctlink');if(!l)return;const A=SY();if(!A||!A.configured){l.hidden=true;return;}l.hidden=false;const u=A.user();l.textContent=u?(A.state().name||u.email||'Account').split('@')[0].slice(0,14):'Sign in';l.setAttribute('aria-label',u?'Your account':'Sign in or create an account');}
function fld(id,label,type,extra){return `<label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra||''} required>`;}
function renderAccount(){const el=$('acct');if(!el)return;const A=SY();
  if(!A||!A.configured){el.innerHTML=`<div class="note"><b>Cloud saving is not switched on for this copy of the site.</b> Everything still works and is saved in this browser. To add accounts, the site owner connects a free Supabase project. The steps are in the SETUP.md file.</div>`;return;}
  const S=A.state(),u=A.user();
  if(S.mode==='off'){el.innerHTML=`<div class="note bad"><b>Accounts are unavailable right now.</b> ${esc(S.msg)} Your progress is still saved on this device.</div>`;return;}
  const msg=amsg?`<div class="${amsg.ok?'note':'note bad'}" role="${amsg.ok?'status':'alert'}">${esc(amsg.t)}</div>`:'';
  if(importResolve){el.innerHTML=`<div class="note"><b>Import your guest progress?</b> This device has progress saved from before you signed in. If you import it, anything your account does not already have is added. Anything already in your account is kept and never overwritten.</div><div class="row"><button class="btn" data-a="imp-yes">Import it</button><button class="btn g" data-a="imp-no">No, start from my account</button></div><p class="sub">Choosing "No" removes the guest progress from this device. Use Export on the Progress page first if you want a copy.</p>`;return;}
  if(S.recovery&&u){el.innerHTML=msg+`<h3>Choose a new password</h3><form data-f="newpw" class="acf">${fld('np1','New password','password','autocomplete="new-password" minlength="8"')}<button class="btn" type="submit">Save new password</button></form>`;return;}
  if(u){
    const mode={saved:'Everything is saved to your account.',saving:'Saving…',pending:'Changes are waiting to be saved.',syncing:'Loading your progress…',offline:'You are offline. Changes are kept on this device.',error:S.msg,'guest-data':S.msg}[S.mode]||'';
    el.innerHTML=msg+`<div class="card" style="padding:1rem"><div class="n">SIGNED IN</div><h3 style="margin:.2rem 0">${esc(S.name||'Your account')}</h3><p class="sub" style="margin:0">${esc(u.email||'')}</p>
    <p class="sub" role="status"><b>${esc(mode)}</b>${S.lastSaved?' Last synced '+new Date(S.lastSaved).toLocaleTimeString()+'.':''}${S.pending?' '+S.pending+' change'+(S.pending===1?'':'s')+' not yet saved.':''}</p>
    <div class="row"><button class="btn g" data-a="sync">Sync now</button><a class="btn g" href="#progress">Export my progress</a></div></div>
    <h3>Your details</h3><form data-f="name" class="acf"><label for="an">Display name</label><input id="an" name="an" type="text" maxlength="60" value="${esc(S.name||'')}" autocomplete="nickname"><button class="btn g" type="submit">Save name</button></form>
    <form data-f="email" class="acf"><label for="ae">Change email</label><input id="ae" name="ae" type="email" autocomplete="email" placeholder="${esc(u.email||'')}"><button class="btn g" type="submit">Change email</button><p class="sub">A confirmation link is sent to the new address.</p></form>
    <form data-f="chpw" class="acf"><label for="ap">Change password</label><input id="ap" name="ap" type="password" minlength="8" autocomplete="new-password"><button class="btn g" type="submit">Change password</button></form>
    <h3>Sign out and data</h3>
    ${confirmOut?`<div class="note bad" role="alert">Some changes are not saved to your account yet. If you sign out now they are lost.</div><div class="row"><button class="btn bad" data-a="out-force">Sign out anyway</button><button class="btn g" data-a="out-cancel">Cancel</button></div>`:`<div class="row"><button class="btn" data-a="out">Sign out</button></div>`}
    <p class="sub">Signing out also clears the saved progress from this device, so the next person on a shared computer cannot see it.</p>
    <div class="row"><button class="btn bad" data-a="del">${delArmed?'Click again to erase everything saved in my account':'Delete all my saved progress'}</button></div>
    <p class="sub">This removes your progress, notes, bookmarks and quiz history from the cloud and from this device. It does not delete the login itself. To delete the login, the site owner removes your user in the Supabase dashboard.</p>`;
    return;}
  const tabs=`<div class="row" role="group" aria-label="Account actions"><button class="btn${acctTab==='in'?'':' g'}" data-tab="in" aria-pressed="${acctTab==='in'}">Log in</button><button class="btn${acctTab==='up'?'':' g'}" data-tab="up" aria-pressed="${acctTab==='up'}">Create account</button><button class="btn${acctTab==='rs'?'':' g'}" data-tab="rs" aria-pressed="${acctTab==='rs'}">Forgot password</button></div>`;
  const form=acctTab==='in'?`<form data-f="in" class="acf">${fld('li1','Email','email','autocomplete="email" value="'+esc(acctEmail)+'"')}${fld('li2','Password','password','autocomplete="current-password"')}<button class="btn" type="submit">Log in</button></form>`
   :acctTab==='up'?`<form data-f="up" class="acf"><label for="su0">Display name (optional)</label><input id="su0" name="su0" type="text" maxlength="60" autocomplete="nickname">${fld('su1','Email','email','autocomplete="email" value="'+esc(acctEmail)+'"')}${fld('su2','Password (at least 8 characters)','password','autocomplete="new-password" minlength="8"')}<button class="btn" type="submit">Create account</button><p class="sub">Free. Any progress already on this device can be imported after you sign in.</p></form>`
   :`<form data-f="rs" class="acf">${fld('rs1','Email','email','autocomplete="email" value="'+esc(acctEmail)+'"')}<button class="btn" type="submit">Send reset link</button><p class="sub">We email a link that lets you choose a new password.</p></form>`;
  el.innerHTML=`<p class="sub">You do not need an account to read notes, use the labs or practise. An account saves your progress across devices.</p>`+tabs+msg+form;}
document.addEventListener('click',async e=>{const A=SY();if(!A)return;
  const tb=e.target.closest('[data-tab]');if(tb){acctTab=tb.dataset.tab;amsg=null;renderAccount();return;}
  const b=e.target.closest('[data-a]');if(!b)return;const x=b.dataset.a;
  if(x==='imp-yes'||x==='imp-no'){const r=importResolve;importResolve=null;if(r)r(x==='imp-yes');amsg={ok:true,t:x==='imp-yes'?'Importing your guest progress…':'Guest progress discarded.'};renderAccount();return;}
  if(x==='sync'){await A.syncNow();renderAccount();return;}
  if(x==='out'||x==='out-force'){try{await A.signOut(x==='out-force');confirmOut=false;amsg={ok:true,t:'You are signed out.'};}catch(er){if(er.message==='unsynced'){confirmOut=true;}else amsg={ok:false,t:er.message};}renderAccount();return;}
  if(x==='out-cancel'){confirmOut=false;renderAccount();return;}
  if(x==='del'){if(!delArmed){delArmed=true;renderAccount();setTimeout(()=>{delArmed=false;if(location.hash==='#account')renderAccount();},6000);return;}delArmed=false;try{await A.deleteMyData();amsg={ok:true,t:'All your saved progress was erased.'};}catch(er){amsg={ok:false,t:er.message};}renderAccount();route();}});
document.addEventListener('submit',async e=>{const f=e.target.closest('form[data-f]');if(!f)return;e.preventDefault();const A=SY();if(!A||busy)return;
  const k=f.dataset.f,v=n=>f.elements[n]?f.elements[n].value.trim():'',btn=f.querySelector('button[type=submit]');
  busy=true;if(btn){btn.disabled=true;btn.textContent='Please wait…';}amsg=null;
  try{
    if(k==='in'){await A.signIn(v('li1'),f.elements.li2.value);amsg={ok:true,t:'Logged in.'};}
    else if(k==='up'){const r=await A.signUp(v('su1'),f.elements.su2.value,v('su0'));amsg={ok:true,t:r.needsConfirm?'Almost done. We sent a confirmation link to '+v('su1')+'. Open it, then log in here.':'Account created. You are logged in.'};if(r.needsConfirm)acctTab='in';}
    else if(k==='rs'){await A.resetPassword(v('rs1'));amsg={ok:true,t:'If that email has an account, a reset link is on its way. Check your inbox and spam folder.'};}
    else if(k==='newpw'){await A.setPassword(f.elements.np1.value);A.state().recovery=false;amsg={ok:true,t:'Password changed.'};}
    else if(k==='chpw'){await A.setPassword(f.elements.ap.value);amsg={ok:true,t:'Password changed.'};f.reset();}
    else if(k==='name'){await A.setName(v('an'));amsg={ok:true,t:'Name saved.'};}
    else if(k==='email'){await A.setEmail(v('ae'));amsg={ok:true,t:'Check the new address for a confirmation link.'};}
  }catch(er){amsg={ok:false,t:er.message||'Something went wrong.'};acctEmail=v('li1')||v('su1')||v('rs1');}
  busy=false;renderAccount();});
window.addEventListener('maths-status',()=>{paintAcctLink();renderCloudbar();if(location.hash==='#account'&&!busy&&!document.activeElement?.closest?.('#acct input'))renderAccount();});
window.addEventListener('maths-synced',()=>{reloadLO();const h=(location.hash||'#home').slice(1);render(VIEWS.includes(h)?h:'home');});
window.addEventListener('maths-recovery',()=>{location.hash='account';});
window.ASP_HUB=true;
window.ASP_onImport=n=>new Promise(res=>{importResolve=res;location.hash='account';renderAccount();});
paintAcctLink();renderCloudbar();renderBM();
