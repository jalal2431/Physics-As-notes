/* Chapter page logic. Storage keys and shapes match the hub and sync.js (prefix maths-). */
(function(){
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const J=(k,d)=>{try{const v=JSON.parse(store.get(k)||'null');return v==null?d:v}catch(e){return d}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=window.CHAPTER,CODE=C.code;
const ST=[['none','Not started'],['learning','In progress'],['practised','Practised'],['done','Completed'],['revise','Needs revision']];
const TEXD=[{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}];
function tex(el){if(window.renderMathInElement){try{renderMathInElement(el||document.body,{delimiters:TEXD,throwOnError:false});}catch(e){}}}
/* opened + last */
(function(){const o=J('maths-open',{});o[CODE]=1;store.set('maths-open',JSON.stringify(o));store.set('maths-last',JSON.stringify(CODE));})();
function addTo(key,id){const o=J(key,{});const a=o[CODE]=o[CODE]||[];if(!a.includes(id)){a.push(id);store.set(key,JSON.stringify(o));}}
function has(key,id){return (J(key,{})[CODE]||[]).includes(id);}
/* mark-as-read buttons */
document.querySelectorAll('.csec').forEach(sec=>{const id=sec.id;if(!C.secs.some(s=>s[0]===id))return;
  const b=document.createElement('button');b.type='button';b.className='btn g readbtn';
  const paint=()=>{const r=has('maths-sec',id);b.textContent=r?'\u2713 Read':'Mark this section as read';b.setAttribute('aria-pressed',r);};
  b.addEventListener('click',()=>{if(has('maths-sec',id)){const o=J('maths-sec',{});o[CODE]=(o[CODE]||[]).filter(x=>x!==id);store.set('maths-sec',JSON.stringify(o));}else addTo('maths-sec',id);paint();paintNav();});
  paint();sec.appendChild(b);});
/* section nav */
const nav=$('secnav');
function paintNav(){nav.innerHTML=C.secs.map(s=>`<a href="#${s[0]}">${has('maths-sec',s[0])?'\u2713 ':''}${esc(s[1])}</a>`).join('')+'<a href="#map">Checklist</a>';}
paintNav();
/* objective checklist */
function paintMap(){const lo=J('maths-lo',{});const arr=lo[CODE]||[];
  $('maplist').innerHTML=C.los.map((t,i)=>{const code=t.split(' ')[0],s=arr[i]||'none';return `<div class="lo s-${s}"><span><b class="tag">${code}</b> ${esc(t.slice(code.length+1))} <a href="#${C.lomap[i]}" style="font-size:.8rem">Notes</a></span><select aria-label="Status of ${code}" data-i="${i}">${ST.map(x=>`<option value="${x[0]}"${x[0]===s?' selected':''}>${x[1]}</option>`).join('')}</select></div>`;}).join('');}
$('maplist').addEventListener('change',e=>{const s=e.target.closest('select[data-i]');if(!s)return;const lo=J('maths-lo',{});const a=lo[CODE]=lo[CODE]||[];for(let i=0;i<C.los.length;i++)a[i]=a[i]||'none';a[+s.dataset.i]=s.value;store.set('maths-lo',JSON.stringify(lo));paintMap();});
paintMap();
/* bookmark */
function bmList(){return J('maths-bm',[]);}
function paintBm(){const on=bmList().some(b=>b.id==='c:'+CODE);$('bmslot').innerHTML=`<button class="btn g" id="bmbtn" aria-pressed="${on}">${on?'\u2605 Bookmarked':'\u2606 Bookmark this cheat sheet'}</button>`;$('bmbtn').onclick=()=>{let L=bmList();if(L.some(b=>b.id==='c:'+CODE))L=L.filter(b=>b.id!=='c:'+CODE);else L.push({id:'c:'+CODE,label:'Chapter '+C.n+' cheat sheet',at:Date.now()});store.set('maths-bm',JSON.stringify(L));paintBm();};}
paintBm();
/* tool usage */
document.querySelectorAll('[data-tool]').forEach(t=>{t.addEventListener('input',()=>addTo('maths-sim',t.dataset.tool),{once:true});t.addEventListener('change',()=>addTo('maths-sim',t.dataset.tool),{once:true});t.addEventListener('click',e=>{if(e.target.closest('button'))addTo('maths-sim',t.dataset.tool);},{once:true});});
/* ---- plotting helper ---- */
const fmt=v=>{if(Math.abs(v)<1e-9)v=0;let s=(Math.round(v*1000)/1000).toString();return s;};
const sg=(v,first)=>first?fmt(v):(v<0?'\u2212 '+fmt(-v):'+ '+fmt(v));
function plot(svg,W,H,x0,x1,y0,y1,fns,extra){
  const X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;let out='';
  for(let gx=Math.ceil(x0);gx<=x1;gx++)out+=`<line x1="${X(gx)}" y1="0" x2="${X(gx)}" y2="${H}" stroke="var(--line)" stroke-width="${gx===0?1.4:.5}"/>`;
  for(let gy=Math.ceil(y0);gy<=y1;gy++)out+=`<line x1="0" y1="${Y(gy)}" x2="${W}" y2="${Y(gy)}" stroke="var(--line)" stroke-width="${gy===0?1.4:.5}"/>`;
  out+=(extra&&extra.before?extra.before(X,Y):'');
  fns.forEach(f=>{let d='',pen=false;for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=f.fn(x);if(y>y1+30||y<y0-30){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}out+=`<path d="${d}" fill="none" stroke="${f.color}" stroke-width="2.4"/>`;});
  out+=(extra&&extra.after?extra.after(X,Y):'');
  svg.innerHTML=out;}
/* ---- tool 1: explorer ---- */
function explorer(){const a=+$('ex-a').value,b=+$('ex-b').value,c=+$('ex-c').value;$('ex-ao').textContent=a;$('ex-bo').textContent=b;$('ex-co').textContent=c;
  const o=$('ex-out');
  if(a===0){$('ex-svg').innerHTML='';o.innerHTML='<p>When \\(a=0\\) the expression is not a quadratic. Move the \\(a\\) slider away from 0.</p>';tex(o);return;}
  const p=b/(2*a),q=c-b*b/(4*a),D=b*b-4*a*c;let roots=[];if(D>=0){const s=Math.sqrt(D);roots=[...new Set([(-b-s)/(2*a),(-b+s)/(2*a)].map(r=>Math.round(r*1e9)/1e9))].sort((m,n)=>m-n);}
  plot($('ex-svg'),360,240,-8,8,-12,12,[{fn:x=>a*x*x+b*x+c,color:'var(--ac)'}],{after:(X,Y)=>`<line x1="${X(-p)}" y1="0" x2="${X(-p)}" y2="240" stroke="var(--ac2)" stroke-dasharray="4 4"/><circle cx="${X(-p)}" cy="${Y(q)}" r="5" fill="var(--ac2)"/>${roots.map(r=>`<circle cx="${X(r)}" cy="${Y(0)}" r="4.5" fill="var(--fg)"/>`).join('')}`});
  const nat=D>0?'two distinct real roots':D===0?'one repeated real root':'no real roots';
  const form=(a===1?'':a===-1?'-':fmt(a))+'(x'+(p===0?'':(p>0?'+':'-')+fmt(Math.abs(p)))+')^2'+(q===0?'':(q>0?'+':'-')+fmt(Math.abs(q)));
  o.innerHTML=`<p>\\(y=${a===1?'':a===-1?'-':fmt(a)}x^2${b===0?'':(b>0?'+':'-')+(Math.abs(b)===1?'':fmt(Math.abs(b)))+'x'}${c===0?'':(c>0?'+':'-')+fmt(Math.abs(c))}\\)</p><p>Completed square: \\(y=${form}\\)</p><p>Vertex: \\((${fmt(-p)},\\ ${fmt(q)})\\), which is the ${a>0?'least':'greatest'} value point. Line of symmetry \\(x=${fmt(-p)}\\).</p><p>Discriminant \\(b^2-4ac=${fmt(D)}\\): ${nat}${roots.length?': \\(x='+roots.map(fmt).join(',\\ ')+'\\)':''}.</p>`;tex(o);}
/* ---- tool 2: inequality ---- */
function ineq(){const r1=+$('in-r1').value,r2=+$('in-r2').value,s=+$('in-a').value,op=$('in-op').value;$('in-r1o').textContent=r1;$('in-r2o').textContent=r2;
  const lo=Math.min(r1,r2),hi=Math.max(r1,r2),f=x=>s*(x-lo)*(x-hi)/ (Math.max(1,(hi-lo)/4));
  const strict=op==='lt'||op==='gt',want=(op==='lt'||op==='le')?-1:1; // sign wanted
  const ok=x=>{const v=s*(x-lo)*(x-hi);return want<0?(strict?v<-1e-9:v<=1e-9):(strict?v>1e-9:v>=-1e-9);};
  const W=360,H=200,x0=-8,x1=8,y0=-6,y1=6;
  plot($('in-svg'),W,H,x0,x1,y0,y1,[{fn:f,color:'var(--ac)'}],{before:(X,Y)=>{let r='';for(let i=0;i<W;i++){const x=x0+(x1-x0)*(i+.5)/W;if(ok(x))r+=`<rect x="${i}" y="${Y(0)-5}" width="1.2" height="10" fill="var(--ac2)"/>`;}return r;},after:(X,Y)=>`<circle cx="${X(lo)}" cy="${Y(0)}" r="5" fill="${strict?'var(--bg)':'var(--ac2)'}" stroke="var(--ac2)" stroke-width="2"/>${lo!==hi?`<circle cx="${X(hi)}" cy="${Y(0)}" r="5" fill="${strict?'var(--bg)':'var(--ac2)'}" stroke="var(--ac2)" stroke-width="2"/>`:''}`});
  const sy={lt:'\\lt',le:'\\le',gt:'>',ge:'\\ge'}[op];let ans;
  if(lo===hi){const sq=s>0;
    ans=want<0?(sq?(strict?'no real value of \\(x\\)':'\\(x='+lo+'\\)'):(strict?'all real \\(x\\) except \\(x='+lo+'\\)':'all real \\(x\\)')):(sq?(strict?'all real \\(x\\) except \\(x='+lo+'\\)':'all real \\(x\\)'):(strict?'no real value of \\(x\\)':'\\(x='+lo+'\\)'));
  }else{
    const between=(s>0)===(want<0);const le=strict?'\\lt':'\\le',ge=strict?'>':'\\ge';
    ans=between?`\\(${lo}\\ ${le}\\ x\\ ${le}\\ ${hi}\\)`:`\\(x\\ ${le}\\ ${lo}\\) or \\(x\\ ${ge}\\ ${hi}\\)`;}
  const eq=`${s>0?'':'-'}(x${lo<0?'+'+(-lo):lo>0?'-'+lo:''})(x${hi<0?'+'+(-hi):hi>0?'-'+hi:''})`;
  $('in-out').innerHTML=`<p>\\(f(x)=${eq}\\), roots \\(x=${lo}\\) and \\(x=${hi}\\) (the graph is scaled to fit).</p><p>Solution of \\(f(x)\\ ${sy}\\ 0\\): ${ans}.</p>`;tex($('in-out'));}
/* ---- tool 3: line meets curve ---- */
function line(){const m=+$('ln-m').value,k=+$('ln-k').value;$('ln-mo').textContent=m;$('ln-ko').textContent=k;
  const B=-(4+m),Cc=5-k,D=B*B-4*Cc;let pts=[];if(D>=0){const s=Math.sqrt(D);[...new Set([(-B-s)/2,(-B+s)/2].map(r=>Math.round(r*1e9)/1e9))].forEach(x=>pts.push([x,m*x+k]));}
  plot($('ln-svg'),360,240,-4,10,-4,14,[{fn:x=>x*x-4*x+5,color:'var(--ac)'},{fn:x=>m*x+k,color:'var(--ac2)'}],{after:(X,Y)=>pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="var(--fg)"/>`).join('')});
  const res=D>0?'two intersection points':D===0?'a tangent: one point of contact':'no intersection';
  $('ln-out').innerHTML=`<p>Setting \\(x^2-4x+5=${m===1?'':m===-1?'-':fmt(m)}x${k<0?'-':'+'}${fmt(Math.abs(k))}\\) and collecting terms gives \\(x^2${B<0?'-':'+'}${fmt(Math.abs(B))}x${Cc<0?'-':'+'}${fmt(Math.abs(Cc))}=0\\).</p><p>Discriminant \\(=${fmt(D)}\\): ${res}${pts.length?': '+pts.map(p=>'\\(('+fmt(p[0])+',\\ '+fmt(p[1])+')\\)').join(' and '):''}.</p>`;tex($('ln-out'));}
if($('ex-a')){['ex-a','ex-b','ex-c'].forEach(i=>$(i).addEventListener('input',explorer));
['in-r1','in-r2'].forEach(i=>$(i).addEventListener('input',ineq));['in-a','in-op'].forEach(i=>$(i).addEventListener('change',ineq));
['ln-m','ln-k'].forEach(i=>$(i).addEventListener('input',line));}
window.MP={tex,plot,fmt,sg};
/* ---- practice ---- */
const Q=window.QBANK[CODE]||[];let qs=J('maths-quiz',{})[CODE]||{answered:0,correct:0,total:Q.length};const done={};
function paintScore(){$('mcq-score').textContent=qs.answered?`Chapter quiz so far: ${qs.correct} correct out of ${qs.answered} answered (${Q.length} questions in this chapter).`:`${Q.length} questions. Answer any of them to start your chapter quiz record.`;}
$('mcq').innerHTML=Q.map((q,i)=>`<div class="rw" data-q="${i}"><p class="qq"><b>${i+1}.</b> ${esc(q.stem)}</p>${q.o.map((o,j)=>`<button type="button" class="qo" data-q="${i}" data-j="${j}"><b>${'ABCD'[j]}</b> ${esc(o)}</button>`).join('')}<div class="fb" hidden role="status"></div></div>`).join('');
paintScore();
$('mcq').addEventListener('click',e=>{const b=e.target.closest('.qo');if(!b)return;const i=+b.dataset.q,j=+b.dataset.j;if(done[i]!==undefined)return;const q=Q[i];done[i]=j;
  const box=b.closest('.rw');box.querySelectorAll('.qo').forEach((x,k)=>{x.disabled=true;if(k===q.a)x.classList.add('right');else if(k===j)x.classList.add('wrong');});
  const fb=box.querySelector('.fb');fb.hidden=false;fb.innerHTML=`<b>${j===q.a?'Correct.':'Not quite. The answer is '+'ABCD'[q.a]+'.'}</b> ${esc(q.w)}`;tex(box);
  const all=J('maths-quiz',{});const cur=all[CODE]||{answered:0,correct:0,total:Q.length};cur.total=Q.length;cur.answered=Math.min(Q.length,cur.answered+1);if(j===q.a)cur.correct=Math.min(cur.answered,cur.correct+1);all[CODE]=cur;store.set('maths-quiz',JSON.stringify(all));qs=cur;paintScore();});
const SQ=(window.SQ||[]).filter(x=>x.ch===CODE);
$('sqs').innerHTML=SQ.map(x=>`<article class="rw"><div class="row" style="margin:0"><span class="tag">${x.parts.reduce((s,p)=>s+p[1],0)} marks</span><span class="badge-orig">original</span><b>${esc(x.title)}</b></div><p>${esc(x.q)}</p>${x.parts.map((p,i)=>`<details><summary>(${'abcd'[i]}) ${esc(p[0])} <span class="tag">${p[1]} mark${p[1]===1?'':'s'}</span></summary><p style="margin:.5rem 0 0">${p[2]}</p></details>`).join('')}</article>`).join('');
window.addEventListener('DOMContentLoaded',()=>{if($('ex-a')){explorer();ineq();line();}tex();});
window.addEventListener('maths-synced',()=>{paintMap();paintNav();document.querySelectorAll('.readbtn').forEach(b=>{});});
window.ASP_CHAPTER=true;
})();
