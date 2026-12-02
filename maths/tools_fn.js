/* Chapter 2 (Functions) interactive tools: composite machine, inverse grapher, transformation explorer.
   Uses window.MP (tex, fmt) from chapter.js. All numbers are computed here; nothing is hard-coded per setting. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{},fmt:v=>String(v)};const tex=MP.tex,fmt=MP.fmt;
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;if(d===1)return String(n);return (n<0?'-':'')+'\\tfrac{'+Math.abs(n)+'}{'+d+'}';};
/* robust curve drawing: breaks at asymptotes and outside the window */
function curve(f,x0,x1,y0,y1,X,Y,color,w,dash,N){let d='',pen=false,py=null;N=N||700;const H=y1-y0;
  for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=f(x);if(!isFinite(y)||y>y1+H||y<y0-H){pen=false;py=null;continue;}
    if(py!==null&&Math.abs(y-py)>H*1.2){pen=false;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;py=y;}
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w||2.4}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;}
function grid(W,H,x0,x1,y0,y1,X,Y){let o='';for(let g=Math.ceil(x0);g<=x1;g++)o+=`<line x1="${X(g)}" y1="0" x2="${X(g)}" y2="${H}" stroke="var(--line)" stroke-width="${g===0?1.6:.5}"/>`;
  for(let g=Math.ceil(y0);g<=y1;g++)o+=`<line x1="0" y1="${Y(g)}" x2="${W}" y2="${Y(g)}" stroke="var(--line)" stroke-width="${g===0?1.6:.5}"/>`;return o;}
const dot=(cx,cy,r,fill,stroke)=>`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="2"`:''}/>`;

/* ---------------- composite machine ---------------- */
const CF=[
 {k:'lin',lab:'2x + 3',f:x=>2*x+3,ok:x=>true,dom:'all real x',tx:'2x+3'},
 {k:'sq',lab:'x² − 1',f:x=>x*x-1,ok:x=>true,dom:'all real x',tx:'x^2-1'},
 {k:'sqrt',lab:'√(x − 1), x ≥ 1',f:x=>Math.sqrt(x-1),ok:x=>x>=1,dom:'x ≥ 1',tx:'\\sqrt{x-1}'},
 {k:'rec',lab:'1 / (x − 2), x ≠ 2',f:x=>1/(x-2),ok:x=>Math.abs(x-2)>1e-12,dom:'x ≠ 2',tx:'\\dfrac1{x-2}'},
 {k:'q2',lab:'x² − 4x + 5',f:x=>x*x-4*x+5,ok:x=>true,dom:'all real x',tx:'x^2-4x+5'},
 {k:'l3',lab:'3x + 1',f:x=>3*x+1,ok:x=>true,dom:'all real x',tx:'3x+1'}];
function compose(){
  const f=CF.find(c=>c.k===$('cp-f').value),g=CF.find(c=>c.k===$('cp-g').value),x=+$('cp-x').value;$('cp-xo').textContent=x;
  function chain(first,second,name){ // name = e.g. gf ; apply `first` then `second`
    if(!first.ok(x))return `<p><b>\\(${name}(${fmt(x)})\\)</b>: not defined. The first function, \\(${first.tx}\\), cannot take \\(x=${fmt(x)}\\) (its domain is ${first.dom}).</p>`;
    const m=first.f(x);
    if(!second.ok(m))return `<p><b>\\(${name}(${fmt(x)})\\)</b>: the first step gives \\(${fmt(m)}\\), but the second function, \\(${second.tx}\\), needs ${second.dom}. So \\(${name}(${fmt(x)})\\) is not defined.</p>`;
    return `<p><b>\\(${name}(${fmt(x)})\\)</b>: first \\(${first.tx}\\) gives \\(${fmt(m)}\\); then \\(${second.tx}\\) gives \\(${fmt(second.f(m))}\\).</p>`;}
  const o=$('cp-out');
  o.innerHTML=chain(f,g,'gf')+chain(g,f,'fg')+'<p class="sub">Here \\(f(x)='+f.tx+'\\) and \\(g(x)='+g.tx+'\\). \\(gf\\) means apply \\(f\\) first. The order changes the answer.</p>';tex(o);}

/* ---------------- inverse grapher ---------------- */
const IV={
 quad:{lab:'f(x) = (x − 2)² + 1, domain x ≥ k',f:x=>(x-2)**2+1,kmin:-3,kmax:5,init:2,start:k=>k,oneone:k=>k>=2,
   inv:'2+\\sqrt{x-1}',fexp:'(x-2)^2+1',lo:k=>k,rg:k=>(k-2)**2+1,minAt:2},
 lin:{lab:'f(x) = 2x + 1, domain x ≥ k',f:x=>2*x+1,kmin:-3,kmax:5,init:0,start:k=>k,oneone:k=>true,inv:'\\dfrac{x-1}{2}',fexp:'2x+1',lo:k=>k,rg:k=>2*k+1},
 cub:{lab:'f(x) = x³ − 3x, domain x ≥ k',f:x=>x**3-3*x,kmin:-3,kmax:3,init:1,start:k=>k,oneone:k=>k>=1,inv:null,fexp:'x^3-3x',lo:k=>k,rg:k=>k*k*k-3*k},
 rec:{lab:'f(x) = 1/(x − 2) + 3, x ≠ 2',f:x=>1/(x-2)+3,kmin:-3,kmax:5,init:-3,start:k=>-14,fixed:true,oneone:k=>true,inv:'2+\\dfrac{1}{x-3}',fexp:'\\dfrac1{x-2}+3',lo:k=>k,rg:null},
 sqr:{lab:'f(x) = √(2x − 6) + 1, domain x ≥ k (k ≥ 3)',f:x=>Math.sqrt(2*x-6)+1,kmin:3,kmax:7,init:3,start:k=>Math.max(k,3),oneone:k=>true,inv:'\\tfrac12(x-1)^2+3',fexp:'\\sqrt{2x-6}+1',lo:k=>Math.max(k,3),rg:k=>Math.sqrt(2*Math.max(k,3)-6)+1}};
function preimages(f,y,lo,hi,skip){const out=[],N=6000;let px=lo,pv=f(px)-y;
  for(let i=1;i<=N;i++){const x=lo+(hi-lo)*i/N,v=f(x)-y;if(isFinite(pv)&&isFinite(v)&&(!skip||!skip(px,x))){if(pv===0)out.push(px);else if(pv*v<0){let a=px,b=x;for(let j=0;j<50;j++){const m=(a+b)/2;if((f(a)-y)*(f(m)-y)<=0)b=m;else a=m;}out.push((a+b)/2);}}px=x;pv=v;}
  return out.filter((v,i)=>i===0||Math.abs(v-out[i-1])>1e-6);}
function inverse(){
  const key=$('iv-fn').value,F=IV[key];const kmin=F.kmin,kmax=F.kmax;const kEl=$('iv-k');
  if(kEl.dataset.key!==key){kEl.min=kmin;kEl.max=kmax;kEl.value=F.init;kEl.dataset.key=key;}
  kEl.disabled=!!F.fixed;$('iv-kl').textContent=F.fixed?'Domain: all x except 2':'Domain starts at';
  const k=+kEl.value,t=+$('iv-t').value;$('iv-ko').textContent=k;$('iv-to').textContent=t;
  const W=300,H=300,x0=-4,x1=10,y0=-4,y1=10,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  const lo=F.start(k),f=F.f,one=F.oneone(k);const hi=x1+1;
  const skip=key==='rec'?((a,b)=>a<2&&b>=2):null;
  const fx=x=>(key==='rec'&&Math.abs(x-2)<1e-9)?NaN:f(x);
  const dom=x=>x>=lo&&(key!=='rec'||Math.abs(x-2)>1e-9);
  let s=grid(W,H,x0,x1,y0,y1,X,Y);
  s+=`<line x1="${X(x0)}" y1="${Y(x0)}" x2="${X(x1)}" y2="${Y(x1)}" stroke="var(--mut)" stroke-dasharray="5 4" stroke-width="1.3"/>`;
  s+=`<text x="${X(8.6)}" y="${Y(9.5)}" font-size="11" fill="var(--mut)">y = x</text>`;
  const fd=x=>dom(x)?f(x):NaN;
  s+=curve(fd,lo,hi,y0,y1,X,Y,'var(--ac)',2.6);
  if(one){ // reflection: plot (f(x), x) along the domain
    let d='',pen=false,pp=null;const N=900;for(let i=0;i<=N;i++){const x=lo+(hi-lo)*i/N;if(!dom(x)){pen=false;pp=null;continue;}const y=f(x);if(!isFinite(y)||Math.abs(y)>200){pen=false;continue;}
      if(pp!==null&&Math.abs(x-pp)>0.5&&key==='rec'&&((pp<2)!==(x<2)))pen=false;d+=(pen?'L':'M')+X(y).toFixed(1)+' '+Y(x).toFixed(1);pen=true;pp=x;}
    s+=`<path d="${d}" fill="none" stroke="var(--ac2)" stroke-width="2.6"/>`;}
  if(key==='rec'){s+=`<line x1="${X(2)}" y1="0" x2="${X(2)}" y2="${H}" stroke="var(--ac)" stroke-dasharray="3 3" opacity=".6"/><line x1="0" y1="${Y(3)}" x2="${W}" y2="${Y(3)}" stroke="var(--ac)" stroke-dasharray="3 3" opacity=".6"/>`;
    if(one)s+=`<line x1="${X(3)}" y1="0" x2="${X(3)}" y2="${H}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".6"/><line x1="0" y1="${Y(2)}" x2="${W}" y2="${Y(2)}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".6"/>`;}
  const tt=dom(t)&&isFinite(f(t))?t:null;let msg='';
  if(tt!==null){const yv=f(tt);
    if(yv>=y0&&yv<=y1){ // horizontal line test through the chosen point
      const xs=preimages(fx,yv,lo,hi,skip);
      s+=`<line x1="0" y1="${Y(yv)}" x2="${W}" y2="${Y(yv)}" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="6 3"/>`;
      xs.forEach(xv=>{s+=dot(X(xv),Y(yv),4.5,'var(--warn)');});
      if(one&&tt>=x0&&tt<=x1)s+=dot(X(yv),Y(tt),4.5,'var(--ac2)')+`<line x1="${X(tt)}" y1="${Y(yv)}" x2="${X(yv)}" y2="${Y(tt)}" stroke="var(--ac2)" stroke-width="1" opacity=".6"/>`;
      msg=xs.length>1?`<p>The horizontal line \\(y=${fmt(yv)}\\) meets the graph at \\(x=${xs.map(fmt).join(',\\ ')}\\): two inputs, one output.</p>`:`<p>The horizontal line \\(y=${fmt(yv)}\\) meets the graph once, at \\(x=${fmt(tt)}\\).</p>`;}
  }
  $('iv-svg').innerHTML=s;
  let t1;
  if(one){
    const rg=F.rg?F.rg(k):null;
    t1=`<p><b>One-one on this domain, so \\(f^{-1}\\) exists.</b></p>`+(key==='rec'?`<p>Range of \\(f\\): all real values except 3. \\(f^{-1}(x)=${F.inv}\\) for \\(x\\ne3\\). The asymptotes swap: \\(x=2,\\ y=3\\) become \\(y=2,\\ x=3\\).</p>`
      :key==='cub'?`<p>For \\(x\\ge${fmt(lo)}\\) the function is increasing, so it is one-one. Range of \\(f\\): \\(f(x)\\ge${fmt(rg)}\\). The domain of \\(f^{-1}\\) is \\(x\\ge${fmt(rg)}\\), but \\(f^{-1}\\) has no neat formula at this level, so the picture is what matters.</p>`
      :`<p>Domain of \\(f\\): \\(x\\ge${fmt(lo)}\\). Range of \\(f\\): \\(f(x)\\ge${fmt(rg)}\\). So \\(f^{-1}(x)=${F.inv}\\) with domain \\(x\\ge${fmt(rg)}\\) and range \\(f^{-1}(x)\\ge${fmt(lo)}\\).</p>`);
  }else{
    t1=`<p><b>Many-one on this domain: no inverse.</b> ${key==='quad'?'The vertex is at \\(x=2\\) and the domain includes numbers on both sides of it.':key==='cub'?'The turning point at \\(x=1\\) is inside the domain, so the graph goes down and then up.':''} Move the test point, or increase the start of the domain to ${key==='quad'?'2':'1'} or more, and the problem goes away.</p>`;
  }
  const o=$('iv-out');o.innerHTML=t1+msg+`<p class="sub">Dashed coloured line: the horizontal line test. The second bold curve is the inverse, a reflection of the first in the dashed line \\(y=x\\).</p>`;tex(o);}

/* ---------------- transformation explorer ---------------- */
const TB={
 q:{lab:'x² − 2x (vertex at (1, −1))',f:x=>x*x-2*x,tx:'x^2-2x',kp:[1,-1],kpn:'minimum point',asym:null},
 c:{lab:'x³ − 3x (turning points at (−1, 2) and (1, −2))',f:x=>x**3-3*x,tx:'x^3-3x',kp:[-1,2],kpn:'maximum point',asym:null},
 r:{lab:'1 / x (asymptotes x = 0 and y = 0)',f:x=>1/x,tx:'\\dfrac1x',kp:[1,1],kpn:'point',asym:[0,0]},
 s:{lab:'√x (starts at (0, 0))',f:x=>Math.sqrt(x),tx:'\\sqrt x',kp:[1,1],kpn:'point',asym:null,start:true}};
function describe(a,b,c,d){const st=[];
  if(b<0)st.push('a reflection in the \\(y\\)-axis');
  if(Math.abs(b)!==1)st.push('a stretch parallel to the \\(x\\)-axis with scale factor \\('+fr(2,2*Math.abs(b))+'\\)');
  if(a<0)st.push('a reflection in the \\(x\\)-axis');
  if(Math.abs(a)!==1)st.push('a stretch parallel to the \\(y\\)-axis with scale factor \\('+fr(Math.round(2*Math.abs(a)),2)+'\\)');
  const tx=-c/b,tyv=d;
  const vec=(tx===0&&tyv===0)?null:'a translation of \\(\\dbinom{'+fr(-2*c,Math.round(2*b))+'}{'+fr(Math.round(d),1)+'}\\)';
  return {st,vec};}
function eqn(T,a,b,c,d){const inner=(b===1?'x':b===-1?'-x':fmt(b)+'x')+(c===0?'':(c>0?'+':'-')+fmt(Math.abs(c)));
  const fcall='f('+inner+')';return 'y='+(a===1?'':a===-1?'-':fmt(a))+fcall+(d===0?'':(d>0?'+':'-')+fmt(Math.abs(d)));}
function transform(){
  const T=TB[$('tf-fn').value],a=+$('tf-a').value,b=+$('tf-b').value,c=+$('tf-c').value,d=+$('tf-d').value;
  $('tf-ao').textContent=a;$('tf-bo').textContent=b;$('tf-co').textContent=c;$('tf-do').textContent=d;
  const o=$('tf-out'),svg=$('tf-svg');
  if(a===0||b===0){svg.innerHTML='';o.innerHTML='<p>The numbers \\(a\\) and \\(b\\) cannot be 0 (the graph would collapse). Move the slider away from 0.</p>';tex(o);return;}
  const W=360,H=300,x0=-8,x1=8,y0=-8,y1=8,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  const g=x=>{const u=b*x+c;if(T.start&&u<0)return NaN;return a*T.f(u)+d;};
  let s=grid(W,H,x0,x1,y0,y1,X,Y);
  const f0=x=>(T.start&&x<0)?NaN:T.f(x);
  s+=curve(f0,x0,x1,y0,y1,X,Y,'var(--mut)',1.8,'5 4');
  if(T.asym){s+=`<line x1="${X(-c/b)}" y1="0" x2="${X(-c/b)}" y2="${H}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".7"/><line x1="0" y1="${Y(d)}" x2="${W}" y2="${Y(d)}" stroke="var(--ac2)" stroke-dasharray="3 3" opacity=".7"/>`;}
  s+=curve(g,x0,x1,y0,y1,X,Y,'var(--ac)',2.8,null,900);
  const p=T.kp[0],q=T.kp[1],P=(p-c)/b,Q=a*q+d;
  s+=dot(X(p),Y(q),4.5,'var(--mut)')+dot(X(P),Y(Q),5.5,'var(--ac2)');
  svg.innerHTML=s;
  const D=describe(a,b,c,d);
  const same=(a===1&&b===1&&c===0&&d===0);
  const steps=D.st.concat(D.vec?[D.vec]:[]);
  const eq=eqn(T,a,b,c,d);
  o.innerHTML=`<p>Curve: \\(${eq}\\), where \\(f(x)=${T.tx}\\).</p>`+
   (same?'<p>No change yet: the new curve lies on top of the original.</p>':`<p>Description (do the stretches and reflections first, then the translation): ${steps.join(', then ')}.</p>`)+
   `<p>The ${T.kpn} \\((${fmt(p)},\\ ${fmt(q)})\\) of \\(f\\) goes to \\((${fmt(P)},\\ ${fmt(Q)})\\), using \\((p,q)\\to\\left(\\dfrac{p-c}{b},\\ aq+d\\right)\\).</p>`+
   `<p class="sub">Faint dashed grey: \\(y=f(x)\\). Bold curve: the new curve. The bright dot is the image of the grey dot.</p>`;tex(o);}

ready(function(){
  if($('cp-f')){const opts=CF.map(c=>`<option value="${c.k}">${c.lab}</option>`).join('');$('cp-f').innerHTML=opts;$('cp-g').innerHTML=opts;$('cp-f').value='lin';$('cp-g').value='sq';
    ['cp-f','cp-g'].forEach(i=>$(i).addEventListener('change',compose));$('cp-x').addEventListener('input',compose);compose();}
  if($('iv-fn')){$('iv-fn').innerHTML=Object.keys(IV).map(k=>`<option value="${k}">${IV[k].lab}</option>`).join('');
    $('iv-fn').addEventListener('change',inverse);$('iv-k').addEventListener('input',inverse);$('iv-t').addEventListener('input',inverse);inverse();}
  if($('tf-fn')){$('tf-fn').innerHTML=Object.keys(TB).map(k=>`<option value="${k}">${TB[k].lab}</option>`).join('');
    $('tf-fn').addEventListener('change',transform);['tf-a','tf-b','tf-c','tf-d'].forEach(i=>$(i).addEventListener('input',transform));transform();}
});
window.MPT={describe,CF,IV,TB,curve,grid,dot,fr,eqn};
})();
