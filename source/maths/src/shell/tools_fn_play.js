/* Chapter 2 (Functions): game-style tools. Needs tools_fn.js (window.MPT) and chapter.js (window.MP). */
(function(){
const M=window.MPT,MP=window.MP;if(!M||!MP)return;
const $=id=>document.getElementById(id),tex=MP.tex,fmt=MP.fmt;
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
function rat(v){for(let d=1;d<=12;d++){const n=Math.round(v*d);if(Math.abs(n/d-v)<1e-9)return [n,d];}return null;}
const rt=v=>{const r=rat(v);if(!r)return fmt(v);return M.fr(r[0],r[1]);};
const sgn=(v,first)=>first?rt(v):(v<0?'-'+rt(-v):'+'+rt(v));

/* ============ 1. Mystery machine ============ */
const RULES=[{tx:'x+4',f:x=>x+4},{tx:'2x-1',f:x=>2*x-1},{tx:'3x+2',f:x=>3*x+2},{tx:'x^2+1',f:x=>x*x+1},{tx:'x^2-3',f:x=>x*x-3},{tx:'(x-2)^2',f:x=>(x-2)**2},{tx:'5-x',f:x=>5-x},{tx:'10-2x',f:x=>10-2*x},{tx:'x^2-2x',f:x=>x*x-2*x},{tx:'2x^2',f:x=>2*x*x}];
const mm={h:null,opts:[],hist:[],streak:0,best:0,done:false};
function mmNew(){mm.h=RULES[rnd(RULES.length)];const others=shuffle(RULES.filter(r=>r!==mm.h&&[-3,-2,-1,0,1,2,3,4,5].some(x=>r.f(x)!==mm.h.f(x)))).slice(0,3);
  mm.opts=shuffle([mm.h].concat(others));mm.hist=[];mm.done=false;mmDraw();}
function mmDraw(){const o=$('mm-out');
  $('mm-hist').innerHTML=mm.hist.length?'<div class="tablewrap"><table><tr><th>Input x</th><th>Output</th></tr>'+mm.hist.map(r=>`<tr><td>${fmt(r[0])}</td><td>${fmt(r[1])}</td></tr>`).join('')+'</table></div>':'<p class="sub">Feed the machine some numbers to see what comes out.</p>';
  $('mm-opts').innerHTML=mm.opts.map((r,i)=>`<button type="button" class="btn g" data-i="${i}"${mm.done?' disabled':''}>\\(f(x)=${r.tx}\\)</button>`).join('');tex($('mm-opts'));
  $('mm-streak').textContent='Streak: '+mm.streak+'   Best: '+mm.best;}
function mmFeed(){const v=$('mm-x').value;if(v===''||!isFinite(+v))return;const x=+v;if(mm.hist.length>=12)return;mm.hist.push([x,mm.h.f(x)]);$('mm-out').innerHTML='';mmDraw();}
function mmGuess(i){if(mm.done)return;const g=mm.opts[i],o=$('mm-out');
  if(g===mm.h){mm.done=true;mm.streak++;mm.best=Math.max(mm.best,mm.streak);o.innerHTML=`<p><b>Correct.</b> The machine was \\(f(x)=${mm.h.tx}\\). You used ${mm.hist.length} input${mm.hist.length===1?'':'s'}. Fewer is better: try to find a good test number such as 0, 1 or \\(-1\\).</p>`;}
  else{mm.streak=0;const bad=mm.hist.find(r=>g.f(r[0])!==r[1]);
    o.innerHTML=bad?`<p><b>Not that one.</b> If \\(f(x)=${g.tx}\\), then \\(f(${fmt(bad[0])})=${fmt(g.f(bad[0]))}\\), but the machine gave \\(${fmt(bad[1])}\\).</p>`:`<p><b>Not that one</b>, but your numbers so far cannot rule it out. Feed in a different input and compare.</p>`;}
  mmDraw();tex(o);}

/* ============ 2. Range finder ============ */
const RF={
 a:{lab:'f(x) = (x − 2)² − 3',tx:'(x-2)^2-3',f:x=>(x-2)**2-3},
 b:{lab:'f(x) = 5 − (x − 1)²',tx:'5-(x-1)^2',f:x=>5-(x-1)**2},
 c:{lab:'f(x) = 3 − x',tx:'3-x',f:x=>3-x},
 d:{lab:'f(x) = x³ − 3x',tx:'x^3-3x',f:x=>x**3-3*x}};
function rfRange(f,L,R){let mn=Infinity,mx=-Infinity,xmn=L,xmx=L;const N=4000;for(let i=0;i<=N;i++){const x=L+(R-L)*i/N,y=f(x);if(y<mn){mn=y;xmn=x;}if(y>mx){mx=y;xmx=x;}}return {mn,mx,xmn,xmx};}
function rangeFind(){const F=RF[$('rf-fn').value];let L=+$('rf-l').value,R=+$('rf-r').value;$('rf-lo').textContent=L;$('rf-ro').textContent=R;
  const o=$('rf-out'),svg=$('rf-svg');
  if(R<=L){svg.innerHTML='';o.innerHTML='<p>Move the right end of the domain above the left end.</p>';tex(o);return;}
  const W=360,H=300,x0=-5,x1=9,y0=-8,y1=10,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  const r=rfRange(F.f,L,R),fL=F.f(L),fR=F.f(R);
  let s=M.grid(W,H,x0,x1,y0,y1,X,Y);
  s+=`<rect x="${X(L)}" y="0" width="${X(R)-X(L)}" height="${H}" fill="var(--ac2)" opacity=".08"/>`;
  s+=M.curve(F.f,x0,x1,y0,y1,X,Y,'var(--mut)',1.6,'5 4');
  s+=M.curve(x=>x>=L&&x<=R?F.f(x):NaN,L,R,y0,y1,X,Y,'var(--ac)',3,null,600);
  s+=`<rect x="${W-16}" y="${Y(Math.min(r.mx,y1))}" width="10" height="${Math.max(2,Y(Math.max(r.mn,y0))-Y(Math.min(r.mx,y1)))}" fill="var(--ac2)" rx="3"/>`;
  s+=`<line x1="0" y1="${Y(r.mx)}" x2="${W}" y2="${Y(r.mx)}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".6"/><line x1="0" y1="${Y(r.mn)}" x2="${W}" y2="${Y(r.mn)}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".6"/>`;
  s+=M.dot(X(L),Y(fL),5,'var(--ac)')+M.dot(X(R),Y(fR),5,'var(--ac)');
  svg.innerHTML=s;
  const atEnd=(Math.abs(r.mn-Math.min(fL,fR))<1e-6&&Math.abs(r.mx-Math.max(fL,fR))<1e-6);
  const mn=fmt(r.mn),mx=fmt(r.mx);
  let msg=`<p>Domain: \\(${fmt(L)}\\le x\\le${fmt(R)}\\). Range: <b>\\(${mn}\\le f(x)\\le${mx}\\)</b>.</p>`;
  if(atEnd)msg+=`<p>The least and greatest values are both at the ends of the domain: \\(f(${fmt(L)})=${fmt(fL)}\\) and \\(f(${fmt(R)})=${fmt(fR)}\\).</p>`;
  else msg+=`<p><b>Trap.</b> A turning point is inside the domain, so one extreme value is <b>not</b> at an end. Using only the end values \\(${fmt(fL)}\\) and \\(${fmt(fR)}\\) would give \\(${fmt(Math.min(fL,fR))}\\le f(x)\\le${fmt(Math.max(fL,fR))}\\), which is wrong. The extreme value \\(${fmt(Math.abs(r.mn-Math.min(fL,fR))>1e-6?r.mn:r.mx)}\\) occurs at \\(x=${fmt(Math.abs(r.mn-Math.min(fL,fR))>1e-6?r.xmn:r.xmx)}\\).</p>`;
  o.innerHTML=msg+'<p class="sub">The bar on the right edge shows the range. Try moving the domain so the turning point is just inside, then just outside.</p>';tex(o);}

/* ============ 3. Undo the steps ============ */
const OPS=[{a:'× 2',f:x=>2*x,b:'÷ 2',g:x=>x/2},{a:'× 3',f:x=>3*x,b:'÷ 3',g:x=>x/3},{a:'+ 4',f:x=>x+4,b:'− 4',g:x=>x-4},{a:'− 5',f:x=>x-5,b:'+ 5',g:x=>x+5},{a:'+ 1',f:x=>x+1,b:'− 1',g:x=>x-1},{a:'÷ 2',f:x=>x/2,b:'× 2',g:x=>2*x}];
let us={chain:null,mode:'lin'};
function usNew(){const mode=$('us-mode').value;us.mode=mode;
  if(mode==='lin'){const picks=shuffle(OPS).slice(0,3);us.chain={steps:picks.map(o=>({a:o.a,f:o.f,b:o.b,g:o.g})),dom:()=>true,note:''};}
  else if(mode==='sq')us.chain={steps:[{a:'− 2',f:x=>x-2,b:'+ 2',g:x=>x+2},{a:'square',f:x=>x*x,b:'√ (positive root)',g:x=>Math.sqrt(x)},{a:'+ 1',f:x=>x+1,b:'− 1',g:x=>x-1}],dom:x=>x>=2,note:'The domain is \\(x\\ge2\\). Squaring can only be undone by a square root, and because the inputs were at least 2 we take the <b>positive</b> root. That is why the domain decides the sign.',fx:'(x-2)^2+1',ix:'2+\\sqrt{x-1}'};
  else us.chain={steps:[{a:'− 2',f:x=>x-2,b:'+ 2',g:x=>x+2},{a:'1 ÷ it',f:x=>1/x,b:'1 ÷ it',g:x=>1/x},{a:'+ 3',f:x=>x+3,b:'− 3',g:x=>x-3}],dom:x=>Math.abs(x-2)>1e-12,note:'The domain is \\(x\\ne2\\). "1 ÷ it" undoes itself. The number 3 can never come out of the machine, so \\(f^{-1}\\) cannot take 3 as an input.',fx:'\\dfrac1{x-2}+3',ix:'2+\\dfrac1{x-3}'};
  usDraw();}
function usDraw(){const C=us.chain,v=+$('us-v').value;$('us-vo').textContent=v;const o=$('us-out'),fl=$('us-flow');
  const box=(t,k)=>`<span class="stepbox ${k||''}">${esc(t)}</span>`,val=x=>`<span class="stepval">${fmt(x)}</span>`;
  if(!C.dom(v)){fl.innerHTML='';o.innerHTML=`<p>\\(x=${fmt(v)}\\) is not in the domain of this function. Choose another input.</p>`;tex(o);return;}
  let x=v,row1=val(x);C.steps.forEach(st=>{x=st.f(x);row1+='<span class="arr">&rarr;</span>'+box(st.a)+'<span class="arr">&rarr;</span>'+val(x);});
  const out=x;let y=out,row2=val(y);C.steps.slice().reverse().forEach(st=>{y=st.g(y);row2+='<span class="arr">&rarr;</span>'+box(st.b,'inv')+'<span class="arr">&rarr;</span>'+val(y);});
  fl.innerHTML=`<p class="sub">Forward: the machine \\(f\\)</p><div class="flow">${row1}</div><p class="sub">Backward: the inverse \\(f^{-1}\\) does the opposite steps, in the opposite order</p><div class="flow">${row2}</div>`;
  let formula='';
  if(C.fx)formula=`\\(f(x)=${C.fx}\\) and \\(f^{-1}(x)=${C.ix}\\).`;
  else{const B=C.steps.reduce((v2,st)=>st.f(v2),0),A=C.steps.reduce((v2,st)=>st.f(v2),1)-B;
    formula=`\\(f(x)=${A===1?'':A===-1?'-':rt(A)}x${B===0?'':sgn(B)}\\) and \\(f^{-1}(x)=${A===1?'':A===-1?'-':rt(1/A)}x${B===0?'':sgn(-B/A)}\\).`.replace(/x\+?$/,'x');}
  o.innerHTML=`<p>You put in \\(${fmt(v)}\\), got \\(${fmt(out)}\\), and the inverse took \\(${fmt(out)}\\) back to \\(${fmt(y)}\\).</p><p>${formula}</p>${C.note?'<p>'+C.note+'</p>':''}`;tex(fl);tex(o);}

/* ============ 4. Match the curve ============ */
const mt={t:null,hint:0,streak:0,best:0,base:'q',done:false};
const sl=id=>+$(id).value;
function gOf(T,p){return x=>{const u=p.b*x+p.c;if(T.start&&u<0)return NaN;return p.a*T.f(u)+p.d;};}
function same(g1,g2){for(let x=-6;x<=6;x+=0.173){const u=g1(x),v=g2(x);if(isNaN(u)!==isNaN(v))return false;if(!isNaN(u)&&Math.abs(u-v)>1e-6*Math.max(1,Math.abs(u)))return false;}return true;}
function mtNew(){const lvl=+$('mt-lvl').value;mt.base=pick(lvl===1?['q','c']:['q','c','r','s']);const p={a:1,b:1,c:0,d:0};
  const nz=a=>pick(a.filter(v=>v!==0)),SC=[-3,-2,-1,-.5,.5,2,3];
  if(lvl===1)p.d=nz([-4,-3,-2,-1,1,2,3,4]);
  else if(lvl===2){p.c=nz([-4,-3,-2,-1,1,2,3,4]);if(Math.random()<.5)p.d=nz([-3,-2,-1,1,2,3]);}
  else if(lvl===3){if(Math.random()<.5)p.a=pick(SC);else p.b=pick(SC);}
  else{const ks=shuffle(['a','b','c','d']).slice(0,2+rnd(3));ks.forEach(k=>{p[k]=(k==='a'||k==='b')?pick(SC):nz([-3,-2,-1,1,2,3]);});}
  mt.t=p;mt.hint=0;mt.done=false;['a','b'].forEach(k=>$('mt-'+k).value=1);['c','d'].forEach(k=>$('mt-'+k).value=0);$('mt-out').innerHTML='<p>Match the bold target curve by moving the sliders, then press Check.</p>';mtDraw();}
function mtDraw(){const T=M.TB[mt.base],p={a:sl('mt-a'),b:sl('mt-b'),c:sl('mt-c'),d:sl('mt-d')};['a','b','c','d'].forEach(k=>$('mt-'+k+'o').textContent=p[k]);
  const W=360,H=300,x0=-8,x1=8,y0=-8,y1=8,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  let s=M.grid(W,H,x0,x1,y0,y1,X,Y);
  const f0=x=>(T.start&&x<0)?NaN:T.f(x);
  s+=M.curve(f0,x0,x1,y0,y1,X,Y,'var(--mut)',1.6,'5 4');
  s+=M.curve(gOf(T,mt.t),x0,x1,y0,y1,X,Y,'var(--ac2)',5,null,900);
  if(p.a!==0&&p.b!==0)s+=M.curve(gOf(T,p),x0,x1,y0,y1,X,Y,'var(--ac)',2.4,null,900);
  if(mt.hint>=1){const P=(T.kp[0]-mt.t.c)/mt.t.b,Q=mt.t.a*T.kp[1]+mt.t.d;s+=M.dot(X(P),Y(Q),6,'none','var(--ac2)');}
  $('mt-svg').innerHTML=s;$('mt-streak').textContent='Streak: '+mt.streak+'   Best: '+mt.best;
  $('mt-base').innerHTML='Base curve \\(f(x)='+T.tx+'\\) (grey, dashed).';tex($('mt-base'));}
function mtCheck(){const T=M.TB[mt.base],p={a:sl('mt-a'),b:sl('mt-b'),c:sl('mt-c'),d:sl('mt-d')},o=$('mt-out');
  if(p.a===0||p.b===0){o.innerHTML='<p>\\(a\\) and \\(b\\) cannot be 0.</p>';tex(o);return;}
  if(mt.done){return;}
  if(same(gOf(T,p),gOf(T,mt.t))){mt.done=true;mt.streak++;mt.best=Math.max(mt.best,mt.streak);const D=M.describe(mt.t.a,mt.t.b,mt.t.c,mt.t.d),st=D.st.concat(D.vec?[D.vec]:[]);
    o.innerHTML=`<p><b>Match.</b> The target was \\(${M.eqn(T,mt.t.a,mt.t.b,mt.t.c,mt.t.d)}\\). In words: ${st.join(', then ')}.</p>`;mtDraw();}
  else{mt.streak=0;mt.hint=Math.max(mt.hint,0);o.innerHTML=`<p><b>Not yet.</b> Compare the two curves: where is the turning point, asymptote or starting point of the target, and where is yours? Use <b>Hint</b> if you are stuck.</p>`;mtDraw();}
  tex(o);}
function mtHint(){const T=M.TB[mt.base],o=$('mt-out');mt.hint++;const P=(T.kp[0]-mt.t.c)/mt.t.b,Q=mt.t.a*T.kp[1]+mt.t.d;
  o.innerHTML=mt.hint===1?`<p>Hint 1: the ring on the graph marks where the target's ${T.kpn} \\((${fmt(T.kp[0])},\\ ${fmt(T.kp[1])})\\) has moved to. It is at \\((${fmt(P)},\\ ${fmt(Q)})\\).</p>`:`<p>Hint 2: the target uses ${['a','b','c','d'].filter(k=>mt.t[k]!==(k==='a'||k==='b'?1:0)).length} of the four sliders. Try the one that changes the picture most clearly first.</p>`;mtDraw();tex(o);}

/* ============ 5. Name that transformation ============ */
const nm={q:null,streak:0,best:0,right:0,asked:0,done:false};
function nmGen(){const base=pick(['q','c']);const types=['tx','ty','sx','sy','rx','ry'];let type=pick(types);let B=base;if(type==='rx'||type==='ry')B='q';
  const v={tx:pick([-3,-2,-1,1,2,3]),ty:pick([-3,-2,-1,1,2,3]),sx:pick([2,3,.5]),sy:pick([2,3,.5])}[type];
  const mk=(t,x)=>({tx:{a:1,b:1,c:x,d:0},ty:{a:1,b:1,c:0,d:x},sx:{a:1,b:x,c:0,d:0},sy:{a:x,b:1,c:0,d:0},rx:{a:-1,b:1,c:0,d:0},ry:{a:1,b:-1,c:0,d:0}}[t]);
  const correct=mk(type,v);const T=M.TB[B],gT=gOf(T,correct);
  const cand=[];const add=p=>{if(!p||p.a===0||p.b===0)return;if(same(gOf(T,p),gT))return;cand.push(p);};
  if(type==='tx'){add(mk('tx',-v));add(mk('ty',v));add(mk('ty',-v));}
  if(type==='ty'){add(mk('ty',-v));add(mk('tx',v));add(mk('tx',-v));}
  if(type==='sx'){add(mk('sx',1/v));add(mk('sy',v));add(mk('sy',1/v));}
  if(type==='sy'){add(mk('sy',1/v));add(mk('sx',v));add(mk('sx',1/v));}
  if(type==='rx'){add(mk('ry',1));add({a:-1,b:-1,c:0,d:0});}
  if(type==='ry'){add(mk('rx',1));add({a:-1,b:-1,c:0,d:0});}
  [mk('tx',2),mk('ty',-2),mk('sx',2),mk('sy',3),mk('rx',1),mk('ry',1)].forEach(add);
  const seen=new Set([JSON.stringify(M.describe(correct.a,correct.b,correct.c,correct.d))]);const wrong=[];
  for(const p of cand){const d=M.describe(p.a,p.b,p.c,p.d),k=JSON.stringify(d);if(seen.has(k))continue;seen.add(k);wrong.push(p);if(wrong.length===3)break;}
  const optsP=shuffle([correct].concat(wrong));nm.q={B,T,correct,opts:optsP,ans:optsP.indexOf(correct)};nm.done=false;}
const dtext=p=>{const D=M.describe(p.a,p.b,p.c,p.d);return D.st.concat(D.vec?[D.vec]:[]).join(', then ');};
function nmDraw(){const q=nm.q,T=q.T,W=360,H=300,x0=-8,x1=8,y0=-8,y1=8,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  let s=M.grid(W,H,x0,x1,y0,y1,X,Y);const f0=x=>(T.start&&x<0)?NaN:T.f(x);
  s+=M.curve(f0,x0,x1,y0,y1,X,Y,'var(--mut)',1.8,'5 4');s+=M.curve(gOf(T,q.correct),x0,x1,y0,y1,X,Y,'var(--ac)',2.8,null,900);$('nm-svg').innerHTML=s;
  const c=q.correct;$('nm-q').innerHTML=`<p>The grey dashed curve is \\(y=f(x)\\) with \\(f(x)=${T.tx}\\). The bold curve is ${$('nm-eq').checked?'\\('+M.eqn(T,c.a,c.b,c.c,c.d)+'\\)':'a transformation of it'}. Which description takes the grey curve onto the bold curve?</p>`;
  $('nm-opts').innerHTML=q.opts.map((p,i)=>`<button type="button" class="btn g optbtn" data-i="${i}">${String.fromCharCode(65+i)}. ${dtext(p)}</button>`).join('');
  $('nm-fb').innerHTML='';$('nm-score').textContent=`Score: ${nm.right} of ${nm.asked}   Streak: ${nm.streak}   Best: ${nm.best}`;tex($('nm-q'));tex($('nm-opts'));}
function nmNew(){nmGen();nmDraw();}
function nmAnswer(i){if(nm.done)return;nm.done=true;nm.asked++;const q=nm.q,ok=i===q.ans;if(ok){nm.right++;nm.streak++;nm.best=Math.max(nm.best,nm.streak);}else nm.streak=0;
  const c=q.correct;document.querySelectorAll('#nm-opts .btn').forEach((b,k)=>{b.disabled=true;if(k===q.ans)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
  $('nm-fb').innerHTML=`<p><b>${ok?'Correct.':'Not quite.'}</b> The bold curve is \\(${M.eqn(q.T,c.a,c.b,c.c,c.d)}\\), which is: ${dtext(c)}.</p><button type="button" class="btn" id="nm-next">Next question</button>`;
  $('nm-score').textContent=`Score: ${nm.right} of ${nm.asked}   Streak: ${nm.streak}   Best: ${nm.best}`;tex($('nm-fb'));$('nm-next').addEventListener('click',nmNew);}

ready(function(){
  if($('mm-x')){mmNew();$('mm-go').addEventListener('click',mmFeed);$('mm-x').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();mmFeed();}});$('mm-opts').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)mmGuess(+b.dataset.i);});$('mm-new').addEventListener('click',mmNew);}
  if($('rf-fn')){$('rf-fn').innerHTML=Object.keys(RF).map(k=>`<option value="${k}">${RF[k].lab}</option>`).join('');['rf-l','rf-r'].forEach(i=>$(i).addEventListener('input',rangeFind));$('rf-fn').addEventListener('change',rangeFind);rangeFind();}
  if($('us-mode')){$('us-mode').addEventListener('change',usNew);$('us-new').addEventListener('click',usNew);$('us-v').addEventListener('input',usDraw);usNew();}
  if($('mt-svg')){['a','b','c','d'].forEach(k=>$('mt-'+k).addEventListener('input',mtDraw));$('mt-lvl').addEventListener('change',mtNew);$('mt-new').addEventListener('click',mtNew);$('mt-check').addEventListener('click',mtCheck);$('mt-hint').addEventListener('click',mtHint);mtNew();}
  if($('nm-svg')){$('nm-eq').addEventListener('change',nmDraw);$('nm-opts').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)nmAnswer(+b.dataset.i);});nmNew();}
});
window.MPG={mm,mt,nm,RULES,gOf,same,nmGen,mtNew,usNew,RF,rfRange};
})();
