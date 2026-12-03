/* Chapter 3 (Coordinate geometry) interactive tools and games.
   Uses window.MP (tex) from chapter.js. All results are computed from the slider values with exact integer / fraction
   arithmetic (sliders only take values that are multiples of 1/4), so checks never depend on pixels. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};const tex=MP.tex;
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
function R(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
const radd=(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d),rsub=(a,b)=>R(a.n*b.d-b.n*a.d,a.d*b.d),rmul=(a,b)=>R(a.n*b.n,a.d*b.d),rdiv=(a,b)=>R(a.n*b.d,a.d*b.n);
const req=(a,b)=>a.n===b.n&&a.d===b.d;
const rt=r=>r.d===1?String(r.n):(r.n<0?'-':'')+'\\tfrac{'+Math.abs(r.n)+'}{'+r.d+'}';
const rv=r=>r.n/r.d;
const Q4=v=>R(Math.round(v*4),4);              // slider value -> exact fraction
const sg3=v=>{if(!isFinite(v))return String(v);const s=Number(v.toPrecision(3));return String(s);};
function simp(n){let p=1,q=n;for(let k=2;k*k<=q;k++){while(q%(k*k)===0){q/=k*k;p*=k;}}return [p,q];}
function surd(n){const [p,q]=simp(n);if(q===1)return String(p);return (p===1?'':p)+'\\sqrt{'+q+'}';}
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function term(c,v,first){if(c===0)return '';const a=Math.abs(c);const s=c<0?'-':(first?'':'+');return s+(a===1&&v?'':a)+v;}
function eqABC(a,b,c){const s=term(a,'x',true)+term(b,'y',a===0)+(c===0?'':(c>0?'+':'-')+Math.abs(c));return s+'=0';}
function normABC(m,c){ // y=mx+c with rational m,c -> integers a,b,c0 with a x + b y + c0 = 0
  const L=lcm(m.d,c.d);let a=-m.n*(L/m.d),b=L,c0=-c.n*(L/c.d);const g=gcd(gcd(a,b),c0)||1;a/=g;b/=g;c0/=g;if(a<0||(a===0&&b<0)){a=-a;b=-b;c0=-c0;}return [a,b,c0];}
function eqY(m,c){let s='y=';if(m.n===0)return s+rt(c);s+=(m.n===1&&m.d===1)?'x':(m.n===-1&&m.d===1)?'-x':rt(m)+'x';if(c.n>0)s+='+'+rt(c);else if(c.n<0)s+=rt(c);return s;}
function ptS(x,y){return '('+rt(x)+',\\ '+rt(y)+')';}

/* ----- drawing ----- */
const W=360,H=300,X=x=>(x+9)*20,Y=y=>150-y*20;
function grid(){let o='';for(let g=-9;g<=9;g++)o+=`<line x1="${X(g)}" y1="0" x2="${X(g)}" y2="${H}" stroke="var(--line)" stroke-width="${g===0?1.6:.5}"/>`;
  for(let g=-7;g<=7;g++)o+=`<line x1="0" y1="${Y(g)}" x2="${W}" y2="${Y(g)}" stroke="var(--line)" stroke-width="${g===0?1.6:.5}"/>`;
  for(let g=-8;g<=8;g+=2)if(g)o+=`<text x="${X(g)}" y="${Y(0)+11}" style="font-size:8px" text-anchor="middle" fill="var(--mut)">${g}</text>`;
  for(let g=-6;g<=6;g+=2)if(g)o+=`<text x="${X(0)-4}" y="${Y(g)+3}" style="font-size:8px" text-anchor="end" fill="var(--mut)">${g}</text>`;return o;}
function lineSvg(m,c,color,w,dash){ // y=mx+c, m,c numbers
  const x0=-10,x1=10;return `<line x1="${X(x0)}" y1="${Y(m*x0+c)}" x2="${X(x1)}" y2="${Y(m*x1+c)}" stroke="${color}" stroke-width="${w||2.6}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;}
const dot=(x,y,r,fill,stroke)=>`<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${r}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="2"`:''}/>`;
const label=(x,y,t,dx,dy)=>`<text x="${(X(x)+(dx||8)).toFixed(1)}" y="${(Y(y)+(dy||-8)).toFixed(1)}" font-size="12" font-weight="700" fill="var(--fg)">${t}</text>`;
function star(x,y){const cx=X(x),cy=Y(y);let p='';for(let i=0;i<10;i++){const r=i%2?3.6:8,a=-Math.PI/2+i*Math.PI/5;p+=(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)+' ';}return `<polygon points="${p}" fill="var(--ac2)" stroke="var(--bg)" stroke-width="1"/>`;}
function drag(svg,handles){ // handles: [{xi,yi}] slider ids; snap to slider steps
  svg.style.touchAction='none';let cur=null;
  const pos=e=>{const r=svg.getBoundingClientRect();return [((e.clientX-r.left)/r.width*W)/20-9,(150-((e.clientY-r.top)/r.height*H))/20];};
  const val=h=>[+$(h.xi).value,+$(h.yi).value];
  svg.addEventListener('pointerdown',e=>{const [px,py]=pos(e);let best=null,bd=1e9;handles.forEach(h=>{const [x,y]=val(h);const d=Math.hypot(x-px,y-py);if(d<bd){bd=d;best=h;}});if(bd<1.6){cur=best;svg.setPointerCapture(e.pointerId);e.preventDefault();}});
  svg.addEventListener('pointermove',e=>{if(!cur)return;const [px,py]=pos(e);[[cur.xi,px],[cur.yi,py]].forEach(([id,v])=>{const el=$(id),st=+el.step||1,mn=+el.min,mx=+el.max;let nv=Math.round(v/st)*st;nv=Math.max(mn,Math.min(mx,nv));if(+el.value!==nv){el.value=nv;el.dispatchEvent(new Event('input',{bubbles:true}));}});});
  const end=()=>{cur=null;};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);}
function outs(pairs){pairs.forEach(([id,v])=>{const e=$(id);if(e)e.textContent=v;});}

const S={}; // state exposed for tests
window.MPC=S;

/* ================= 1. two-point playground ================= */
function points(){
  const x1=+$('pt-x1').value,y1=+$('pt-y1').value,x2=+$('pt-x2').value,y2=+$('pt-y2').value;
  outs([['pt-x1o',x1],['pt-y1o',y1],['pt-x2o',x2],['pt-y2o',y2]]);
  const dx=x2-x1,dy=y2-y1,d2=dx*dx+dy*dy;
  let s=grid();
  s+=`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y1)}" stroke="var(--ac2)" stroke-width="2.4"/><line x1="${X(x2)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="var(--ac2)" stroke-width="2.4"/>`;
  s+=`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="var(--ac)" stroke-width="3"/>`;
  s+=`<text x="${((X(x1)+X(x2))/2).toFixed(1)}" y="${(Y(y1)+(dy>=0?14:-6)).toFixed(1)}" style="font-size:10px" text-anchor="middle" fill="var(--ac2)">run ${dx}</text>`;
  s+=`<text x="${(X(x2)+(dx>=0?6:-6)).toFixed(1)}" y="${(((Y(y1)+Y(y2))/2)+4).toFixed(1)}" style="font-size:10px" text-anchor="${dx>=0?'start':'end'}" fill="var(--ac2)">rise ${dy}</text>`;
  s+=dot((x1+x2)/2,(y1+y2)/2,4.5,'var(--bg)','var(--fg)')+dot(x1,y1,7,'var(--ac)')+dot(x2,y2,7,'var(--ac)')+label(x1,y1,'A')+label(x2,y2,'B');
  $('pt-svg').innerHTML=s;
  const o=$('pt-out');
  if(d2===0){o.innerHTML='<p>The two points are the same, so there is no line. Move one of them.</p>';return;}
  const mid=[R(x1+x2,2),R(y1+y2,2)];
  let g,eq;
  if(dx===0){g='\\text{undefined (a vertical line)}';eq=`x=${x1}`;}
  else{const m=R(dy,dx),c=rsub(R(y1),rmul(m,R(x1)));g=rt(m);const [a,b,c0]=normABC(m,c);eq=`${eqY(m,c)}\\quad\\text{or}\\quad ${eqABC(a,b,c0)}`;}
  S.pt={dx,dy,d2,m:dx===0?null:R(dy,dx),mid};
  o.innerHTML=`<p>Run \\(=${x2}-${x1<0?'('+x1+')':x1}=${dx}\\), rise \\(=${y2}-${y1<0?'('+y1+')':y1}=${dy}\\).</p>`+
   `<p>Gradient \\(=${g}\\). Midpoint \\(=${ptS(mid[0],mid[1])}\\).</p>`+
   `<p>Length \\(=\\sqrt{${dx}^2+${dy}^2}=\\sqrt{${d2}}${simp(d2)[1]!==d2?'='+surd(d2):''}\\approx${sg3(Math.sqrt(d2))}\\).</p>`+
   `<p>Line \\(AB\\): \\(${eq}\\).</p>`;tex(o);}

/* ================= 2. line runner (game) ================= */
const RU={streak:0,best:0};S.ru=RU;
function ruGen(){
  const lvl=+$('ru-lvl').value;RU.lvl=lvl;RU.done=false;
  for(let t=0;t<500;t++){
    if(lvl===1||lvl===2){
      let m,q=1;if(lvl===1){m=R(pick([-3,-2,-1,1,2,3]));}else{q=pick([2,4]);const p=pick([1,3,-1,-3,5,-5].filter(p=>Math.abs(p/q)<=4));m=R(p,q);}
      if(lvl===2&&m.d===1)continue;
      const step=m.d,b0=-4+rnd(3),xa=b0,xb=b0+step,xc=b0+2*step;
      const ya0=-5+rnd(11),cr=rsub(R(ya0),rmul(m,R(xa)));
      const ys=[xa,xb,xc].map(x=>radd(rmul(m,R(x)),cr));
      if(ys.some(y=>y.d!==1||Math.abs(y.n)>6)||xc>7||Math.abs(rv(cr))>8)continue;
      RU.target={m,c:cr};RU.stars=[xa,xb,xc].map((x,i)=>[x,ys[i].n]);RU.ref=null;return;
    }else{
      const refs=lvl===3?[-2,-1,-.5,.5,1,1.5,2]:[-4,-2,-1,-.5,-.25,.25,.5,1,2,4];
      const mr=Q4(pick(refs));const m=lvl===3?mr:rdiv(R(-1),mr);
      if(Math.abs(rv(m))>4||(m.d!==1&&4%m.d!==0))continue;
      const sx=-5+rnd(9),sy=-5+rnd(9);const c=rsub(R(sy),rmul(m,R(sx)));
      if(Math.abs(rv(c))>8||4%c.d!==0)continue;
      const cr=R(rnd(9)-4);if(cr.n===0)continue;                  // grey line intercept
      if(Math.abs(rv(mr)*sx+cr.n-sy)<1e-9)continue;                    // star not on grey line
      RU.target={m,c};RU.stars=[[sx,sy]];RU.ref={m:mr,c:cr};return;
    }
  }
}
function ruRender(){
  const m=+$('ru-m').value,c=+$('ru-c').value;outs([['ru-mo',m],['ru-co',c]]);
  let s=grid();if(RU.ref)s+=lineSvg(rv(RU.ref.m),rv(RU.ref.c),'var(--mut)',2.2,'6 5');
  if(RU.done)s+=lineSvg(rv(RU.target.m),rv(RU.target.c),'var(--ac2)',1.6,'3 4');
  s+=lineSvg(m,c,'var(--ac)',3);RU.stars.forEach(p=>s+=star(p[0],p[1]));
  $('ru-svg').innerHTML=s;}
function ruCheck(){
  const mm=Math.round(+$('ru-m').value*4),cc=Math.round(+$('ru-c').value*4);const o=$('ru-out');
  const miss=RU.stars.filter(p=>mm*p[0]+cc!==4*p[1]);
  let msg='',ok=false;
  if(RU.lvl<=2){ok=miss.length===0;
    if(ok)msg=`Every star is on your line. Solution: \\(${eqY(RU.target.m,RU.target.c)}\\).`;
    else{const hit=RU.stars.length-miss.length;msg=hit===0?'No star is on your line yet. Use two stars to find the rise and the run, then divide.':`${hit} of ${RU.stars.length} stars are on your line. Fix the ${hit===1?'gradient or the intercept':'intercept'}.`;}}
  else{const m4=RU.ref.m.n*4/RU.ref.m.d;const gradOk=RU.lvl===3?mm===m4:mm*m4===-16;const star=miss.length===0;ok=gradOk&&star;
    if(ok)msg=`Correct: gradient \\(${rt(RU.target.m)}\\) and the star is on the line. Solution: \\(${eqY(RU.target.m,RU.target.c)}\\).`;
    else if(!gradOk)msg=RU.lvl===3?'The gradient is not the same as the grey line, so the lines are not parallel.':'The gradients do not multiply to \\(-1\\), so the lines are not perpendicular.';
    else msg='The gradient is right, but your line misses the star. Change \\(c\\).';}
  if(ok){RU.done=true;RU.streak++;RU.best=Math.max(RU.best,RU.streak);}else RU.streak=0;
  RU.last=ok;ruStreak();ruRender();o.innerHTML=`<p><b>${ok?'Yes.':'Not yet.'}</b> ${msg}</p>`;tex(o);}
function ruStreak(){$('ru-streak').textContent='Streak: '+RU.streak+'   Best: '+RU.best;}
function ruHint(){const o=$('ru-out');let h;
  if(RU.lvl<=2){const [a,b]=RU.stars;const dx=b[0]-a[0],dy=b[1]-a[1];h=`Two stars are \\((${a[0]},${a[1]})\\) and \\((${b[0]},${b[1]})\\). Rise \\(=${dy}\\), run \\(=${dx}\\), so the gradient is \\(${rt(R(dy,dx))}\\). Then use \\(c=y-mx\\) with one star.`;}
  else if(RU.lvl===3)h=`Parallel lines have the same gradient. The grey line has \\(m=${rt(RU.ref.m)}\\). Set \\(m\\) to that, then adjust \\(c\\) until the line goes through the star.`;
  else{const pm=rdiv(R(-1),RU.ref.m);h=`The grey line has \\(m=${rt(RU.ref.m)}\\). Flip it and change the sign: \\(${rt(pm)}\\). Set \\(m\\) to that, then adjust \\(c\\).`;}
  o.innerHTML=`<p>${h}</p>`;tex(o);}
function ruNew(){ruGen();$('ru-m').value=0;$('ru-c').value=0;$('ru-out').innerHTML='';ruRender();ruStreak();}

/* ================= 3. name that line (quiz) ================= */
const NM={score:0,total:0};S.nm=NM;
function nmFmt(m,c,form){if(form==='y'){return eqY(m,c);}const [a,b,c0]=normABC(m,c);return eqABC(a,b,c0);}
function nmGen(){
  NM.answered=false;
  for(let t=0;t<500;t++){
    const q=pick([1,1,2,3]),p=pick([1,2,3,4]);let m=R(pick([-1,1])*p,q);if(m.n===0)continue;
    const c=R(pick([-4,-3,-2,-1,1,2,3,4]));
    const xa=-q*(1+rnd(2)),xb=q*(1+rnd(2));const ya=rv(m)*xa+rv(c),yb=rv(m)*xb+rv(c);
    if(Math.abs(xa)>8||Math.abs(xb)>8||Math.abs(ya)>6.5||Math.abs(yb)>6.5)continue;
    const form=pick(['y','abc']);
    const cands=[[rmul(m,R(-1)),c],[rdiv(R(1),m),c],[m,rmul(c,R(-1))],[rdiv(R(-1),m),c],[rmul(m,R(-1)),rmul(c,R(-1))],[rdiv(R(1),m),rmul(c,R(-1))]];
    const key=(mm,cc)=>normABC(mm,cc).join(',');const seen=new Set([key(m,c)]);const wrong=[];
    shuffle(cands).forEach(([mm,cc])=>{const k=key(mm,cc);if(mm.n!==0&&!seen.has(k)&&wrong.length<3){seen.add(k);wrong.push([mm,cc]);}});
    if(wrong.length<3)continue;
    const opts=shuffle([[m,c,true]].concat(wrong.map(w=>[w[0],w[1],false])));
    NM.q={m,c,form,pts:[[xa,ya],[xb,yb]],opts:opts.map(o=>({m:o[0],c:o[1],tx:nmFmt(o[0],o[1],form)})),ans:opts.findIndex(o=>o[2])};return;}
}
function nmRender(){
  const q=NM.q;let s=grid()+lineSvg(rv(q.m),rv(q.c),'var(--ac)',3);
  q.pts.forEach((p,i)=>{s+=dot(p[0],p[1],6.5,'var(--ac2)','var(--bg)')+label(p[0],p[1],'('+p[0]+', '+p[1]+')',8,-9);});
  $('nm-svg').innerHTML=s;
  $('nm-q').innerHTML=`<p>Which equation is this line${q.form==='abc'?' (in the form \\(ax+by+c=0\\))':''}?</p>`;
  $('nm-opts').innerHTML=q.opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${o.tx}\\)</button>`).join('');
  $('nm-fb').innerHTML='';tex($('nm-q'));tex($('nm-opts'));
  $('nm-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>nmPick(+b.dataset.i)));
  $('nm-score').textContent='Score: '+NM.score+' / '+NM.total;}
function nmPick(i){
  if(NM.answered)return;const q=NM.q;const f=$('nm-fb');const btns=$('nm-opts').querySelectorAll('button');
  if(i===q.ans){NM.answered=true;NM.score++;NM.total++;btns[i].classList.add('right');
    f.innerHTML=`<p><b>Correct.</b> The gradient is rise over run between the two marked points, and the line crosses the \\(y\\)-axis at \\(${rt(q.c)}\\).</p><div class="row"><button type="button" class="btn" id="nm-next">Next line</button></div>`;
    $('nm-score').textContent='Score: '+NM.score+' / '+NM.total;$('nm-next').addEventListener('click',()=>{nmGen();nmRender();});}
  else{const o=q.opts[i];NM.total++;btns[i].classList.add('wrong');btns[i].disabled=true;
    let why='This line has the wrong intercept.';if(!req(o.m,q.m)){why=req(o.m,rmul(q.m,R(-1)))?'The gradient has the wrong sign.':req(o.m,rdiv(R(1),q.m))||req(o.m,rdiv(R(-1),q.m))?'The gradient is upside down (or the perpendicular one).':'The gradient does not match.';}
    f.innerHTML=`<p><b>Not quite.</b> ${why} Check a marked point by substituting it.</p>`;$('nm-score').textContent='Score: '+NM.score+' / '+NM.total;}
  tex(f);}

/* ================= 4. perpendicular bisector builder ================= */
function perp(){
  const ax=+$('pb-ax').value,ay=+$('pb-ay').value,bx=+$('pb-bx').value,by=+$('pb-by').value,px=+$('pb-px').value,py=+$('pb-py').value;
  outs([['pb-axo',ax],['pb-ayo',ay],['pb-bxo',bx],['pb-byo',by],['pb-pxo',px],['pb-pyo',py]]);
  const o=$('pb-out');let s=grid();
  if(ax===bx&&ay===by){$('pb-svg').innerHTML=s+dot(ax,ay,7,'var(--ac)');o.innerHTML='<p>\\(A\\) and \\(B\\) are the same point. Move one of them.</p>';tex(o);return;}
  const dx=bx-ax,dy=by-ay,K=bx*bx+by*by-ax*ax-ay*ay;               // 2dx x + 2dy y = K
  const mx=R(ax+bx,2),my=R(ay+by,2);
  let aa=2*dx,bb=2*dy,cc=-K;const g=gcd(gcd(aa,bb),cc)||1;aa/=g;bb/=g;cc/=g;if(aa<0||(aa===0&&bb<0)){aa=-aa;bb=-bb;cc=-cc;}
  const onB=dx*(2*px)+dy*(2*py)===K;
  const pa2=R((2*px-2*ax)**2+(2*py-2*ay)**2,4),pb2=R((2*px-2*bx)**2+(2*py-2*by)**2,4);
  S.pb={eq:[aa,bb,cc],on:onB,pa2,pb2,mid:[mx,my]};
  // draw bisector through midpoint, direction (-dy,dx)
  const mxv=rv(mx),myv=rv(my);const L=14;
  s+=`<line x1="${X(ax)}" y1="${Y(ay)}" x2="${X(bx)}" y2="${Y(by)}" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 4"/>`;
  s+=`<line x1="${X(mxv-dy*L).toFixed(1)}" y1="${Y(myv+dx*L).toFixed(1)}" x2="${X(mxv+dy*L).toFixed(1)}" y2="${Y(myv-dx*L).toFixed(1)}" stroke="var(--ac)" stroke-width="3"/>`;
  s+=`<line x1="${X(px)}" y1="${Y(py)}" x2="${X(ax)}" y2="${Y(ay)}" stroke="var(--ac2)" stroke-width="1.6"/><line x1="${X(px)}" y1="${Y(py)}" x2="${X(bx)}" y2="${Y(by)}" stroke="var(--ac2)" stroke-width="1.6"/>`;
  s+=dot(mxv,myv,4.5,'var(--bg)','var(--fg)')+dot(ax,ay,6.5,'var(--ac)')+dot(bx,by,6.5,'var(--ac)')+dot(px,py,6,onB?'var(--ac2)':'var(--bg)','var(--ac2)')+label(ax,ay,'A')+label(bx,by,'B')+label(px,py,'P');
  $('pb-svg').innerHTML=s;
  let gAB,gP,step3;
  if(dx===0){gAB='\\text{undefined}';gP='0\\ (\\text{horizontal})';}else if(dy===0){gAB='0';gP='\\text{undefined (vertical)}';}
  else{const m=R(dy,dx);gAB=rt(m);gP=rt(rdiv(R(-1),m));}
  const cmp=req(pa2,pb2)?'equal':(rv(pa2)<rv(pb2)?'\\(P\\) is closer to \\(A\\)':'\\(P\\) is closer to \\(B\\)');
  o.innerHTML=`<p>1. Midpoint \\(M=${ptS(mx,my)}\\).</p><p>2. Gradient of \\(AB=${gAB}\\), so the perpendicular gradient is \\(${gP}\\).</p>`+
   `<p>3. Bisector: \\(${eqABC(aa,bb,cc)}\\).</p>`+
   `<p>Test point: \\(PA^2=${rt(pa2)}\\) and \\(PB^2=${rt(pb2)}\\): ${req(pa2,pb2)?'<b>equal, so \\(P\\) is on the bisector.</b>':cmp+', so \\(P\\) is <b>not</b> on the bisector.'}</p>`;tex(o);}

/* ================= 5. tangent slider ================= */
const MC={par:{lab:'y=x^2-2x+3',f:x=>x*x-2*x+3,
   quad:(m,k)=>[1,-(2+m),3-k],tan:m=>[3-(2+m)**2/4],two:(m,k)=>(2+m)**2-4*(3-k)},
  par2:{lab:'y=6-x^2',f:x=>6-x*x,quad:(m,k)=>[1,m,k-6],tan:m=>[6+m*m/4],two:(m,k)=>m*m-4*(k-6)},
  circ:{lab:'x^2+y^2=25',circle:true,quad:(m,k)=>[1+m*m,2*m*k,k*k-25],tan:m=>[-5*Math.sqrt(1+m*m),5*Math.sqrt(1+m*m)],two:(m,k)=>25*(1+m*m)-k*k}};
const fnum=v=>String(Number(v.toFixed(4)));
function meets(){
  const cv=MC[$('mc-curve').value],m=+$('mc-m').value,k=+$('mc-k').value;outs([['mc-mo',m],['mc-ko',k]]);
  const [A,B,C]=cv.quad(m,k);const Dd=cv.two(m,k);const D=cv.circle?4*Dd:Dd;   // true discriminant of the combined quadratic
  const exact=cv.circle?Dd:D;const n=exact>0?2:exact===0?1:0;
  S.mc={A,B,C,D,n,exact};
  let s=grid();
  if(cv.circle)s+=`<circle cx="${X(0)}" cy="${Y(0)}" r="100" fill="none" stroke="var(--mut)" stroke-width="2.4"/>`;
  else{let d='',pen=false;for(let i=0;i<=360;i++){const x=-9+i/20,y=cv.f(x);if(y>9||y<-9){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}s+=`<path d="${d}" fill="none" stroke="var(--mut)" stroke-width="2.4"/>`;}
  s+=lineSvg(m,k,n===1?'var(--ac2)':'var(--ac)',3);
  const pts=[];if(n>0){const sq=Math.sqrt(Math.max(D,0));[(-B+sq)/(2*A),(-B-sq)/(2*A)].slice(0,n===1?1:2).forEach(x=>pts.push([x,m*x+k]));}
  pts.forEach(p=>s+=dot(p[0],p[1],6,'var(--ac2)','var(--bg)'));
  $('mc-svg').innerHTML=s;
  $('mc-tag').textContent=n===2?'Two points':n===1?'Tangent: one point':'No points';
  const tk=cv.tan(m);const lo=tk.length===2?tk[0]:null;
  // k-bar: regions of k
  const bar=(()=>{const w=320,x=v=>10+(v+10)/20*(w-20);let r='';const t=tk;const seg=(a,b,col)=>`<rect x="${x(Math.max(a,-10)).toFixed(1)}" y="8" width="${Math.max(0,x(Math.min(b,10))-x(Math.max(a,-10))).toFixed(1)}" height="14" fill="${col}" opacity=".55"/>`;
    const two='var(--ac)',none='var(--line)';
    if(cv.circle){r=seg(-10,t[0],none)+seg(t[0],t[1],two)+seg(t[1],10,none);}else if($('mc-curve').value==='par'){r=seg(-10,t[0],none)+seg(t[0],10,two);}else{r=seg(-10,t[0],two)+seg(t[0],10,none);}
    const ticks=t.map(v=>`<line x1="${x(v).toFixed(1)}" y1="4" x2="${x(v).toFixed(1)}" y2="26" stroke="var(--ac2)" stroke-width="2"/>`).join('');
    return `<svg viewBox="0 0 ${w} 42" role="img" aria-label="Values of k with two points, a tangent, or no points" style="width:100%;max-width:420px;height:auto;display:block">${r}${ticks}<line x1="${x(k).toFixed(1)}" y1="2" x2="${x(k).toFixed(1)}" y2="30" stroke="var(--fg)" stroke-width="3"/><text x="10" y="40" font-size="10" fill="var(--mut)">k = -10</text><text x="${w-10}" y="40" font-size="10" text-anchor="end" fill="var(--mut)">10</text></svg>`;})();
  const a=fnum(A),b=fnum(B),c=fnum(C);
  const eqq=`${a==='1'?'':a}x^2${B>=0?'+':''}${b==='1'?'':b==='-1'?'-':b}x${C>=0?'+':''}${c}=0`.replace('+0x','').replace('x^2+-','x^2-');
  const info=cv.circle?`Distance from the centre to the line \\(=\\dfrac{|k|}{\\sqrt{1+m^2}}\\approx${sg3(Math.abs(k)/Math.sqrt(1+m*m))}\\), radius \\(=5\\).`:'';
  let chord='';if(cv.circle&&n===2){const x1=(-B+Math.sqrt(D))/(2*A),x2=(-B-Math.sqrt(D))/(2*A);chord=` The chord between the two points has length \\(\\approx${sg3(Math.hypot(x1-x2,m*(x1-x2)))}\\).`;}
  const tkTxt=cv.circle?`tangent when \\(k=\\pm5\\sqrt{1+m^2}\\approx\\pm${sg3(tk[1])}\\)`:`tangent when \\(k=${fnum(tk[0])}\\)`;
  const Dtex=cv.circle?`4\\bigl(25(1+m^2)-k^2\\bigr)=${fnum(D)}`:fnum(D);
  const o=$('mc-out');
  o.innerHTML=`<p>Substituting \\(y=${fnum(m)}x${k>=0?'+':''}${fnum(k)}\\) into the curve gives \\(${eqq.replace(/\\+-/g,'-')}\\).</p>`+
   `<p>Discriminant \\(b^2-4ac=${Dtex}\\), which is ${n===2?'<b>positive</b>: two points':n===1?'<b>zero</b>: a tangent, one point':'<b>negative</b>: no intersection'}.</p>`+
   `<p>For this \\(m\\): ${tkTxt}. ${info}${chord}</p><div>${bar}</div><p class="sub">The bold marker is the current \\(k\\). Brighter band: two points. The thin ticks mark the tangent values.</p>`;tex(o);}

/* ================= 6. circle builder ================= */
function circle(){
  const g=+$('ce-g').value,f=+$('ce-f').value,c=+$('ce-c').value,px=+$('ce-px').value,py=+$('ce-py').value;
  outs([['ce-go',g],['ce-fo',f],['ce-co',c],['ce-pxo',px],['ce-pyo',py]]);
  const r2=g*g+f*f-c,cx=-g,cy=-f;const d2=(px-cx)**2+(py-cy)**2;
  S.ce={cx,cy,r2,d2,where:d2<r2?'inside':d2===r2?'on':'outside'};
  let s=grid();
  if(r2>0)s+=`<circle cx="${X(cx)}" cy="${Y(cy)}" r="${(Math.sqrt(r2)*20).toFixed(1)}" fill="var(--ac)" fill-opacity=".12" stroke="var(--ac)" stroke-width="3"/>`;
  if(r2>=0)s+=dot(cx,cy,5,'var(--fg)');
  s+=`<line x1="${X(cx)}" y1="${Y(cy)}" x2="${X(px)}" y2="${Y(py)}" stroke="var(--ac2)" stroke-width="1.5" stroke-dasharray="4 3"/>`+dot(px,py,6.5,'var(--ac2)','var(--bg)');
  $('ce-svg').innerHTML=s;
  const sx=v=>v===0?'':(v>0?'+':'')+v;const o=$('ce-out');
  const expd=`x^2+y^2${term(2*g,'x',false)}${term(2*f,'y',false)}${c===0?'':(c>0?'+':'-')+Math.abs(c)}=0`;
  const bx=g===0?'x^2':`(x${sx(g)})^2`,by=f===0?'y^2':`(y${sx(f)})^2`;
  let res;
  if(r2>0)res=`<p>Completing the square: \\(${bx}+${by}=${g*g}+${f*f}-(${c})=${r2}\\). <b>Centre \\((${cx},${cy})\\), radius \\(${surd(r2)}\\)</b>${simp(r2)[1]===1?'':' (\\(\\approx'+sg3(Math.sqrt(r2))+'\\))'}.</p>`;
  else if(r2===0)res=`<p>Completing the square gives \\(${bx}+${by}=0\\): the radius is 0, so this is just the single point \\((${cx},${cy})\\).</p>`;
  else res=`<p>Completing the square gives \\(${bx}+${by}=${r2}\\), and a sum of squares cannot be negative. <b>There is no circle.</b> (You need \\(g^2+f^2-c>0\\).)</p>`;
  const pt=r2>0?`<p>Test point \\((${px},${py})\\): distance squared from the centre \\(=${d2}\\) and \\(r^2=${r2}\\), so it is <b>${S.ce.where}</b> the circle.</p>`:'';
  o.innerHTML=`<p>Equation: \\(${expd}\\).</p>`+res+pt;tex(o);}

/* ================= 7. triangle area checker ================= */
function area(){
  const v=['ax','ay','bx','by','cx','cy'].map(k=>+$('ar-'+k).value);outs(['ax','ay','bx','by','cx','cy'].map((k,i)=>['ar-'+k+'o',v[i]]));
  const [x1,y1,x2,y2,x3,y3]=v;const t1=x1*(y2-y3),t2=x2*(y3-y1),t3=x3*(y1-y2),Sm=t1+t2+t3,A2=Math.abs(Sm);
  const ab2=(x2-x1)**2+(y2-y1)**2;S.ar={sum:Sm,area2:A2,ab2};
  let s=grid()+`<polygon points="${X(x1)},${Y(y1)} ${X(x2)},${Y(y2)} ${X(x3)},${Y(y3)}" fill="var(--ac)" fill-opacity=".2" stroke="var(--ac)" stroke-width="3" stroke-linejoin="round"/>`+
   dot(x1,y1,6.5,'var(--ac)')+dot(x2,y2,6.5,'var(--ac)')+dot(x3,y3,6.5,'var(--ac)')+label(x1,y1,'A')+label(x2,y2,'B')+label(x3,y3,'C');
  $('ar-svg').innerHTML=s;
  const o=$('ar-out');const n=z=>z<0?'('+z+')':z;
  let h=`<p>Shoelace: \\(\\tfrac12\\left|${n(x1)}(${y2}-${n(y3)})+${n(x2)}(${y3}-${n(y1)})+${n(x3)}(${y1}-${n(y2)})\\right|=\\tfrac12|${t1}${t2<0?'':'+'}${t2}${t3<0?'':'+'}${t3}|=\\tfrac12|${Sm}|=${rt(R(A2,2))}\\).</p>`;
  if(A2===0)h+='<p><b>The area is 0: the three points are on one straight line.</b></p>';
  else if(ab2>0){const base=Math.sqrt(ab2),ht=A2/base;h+=`<p>Base \\(AB=${surd(ab2)}\\approx${sg3(base)}\\). Height from \\(C\\) \\(=\\dfrac{${A2}}{${surd(ab2)}}\\approx${sg3(ht)}\\). Half base times height \\(\\approx${sg3(0.5*base*ht)}\\), the same as \\(${sg3(A2/2)}\\).</p>`;}
  o.innerHTML=h;tex(o);}

/* ================= 8. mistake detective ================= */
const MD_ITEMS=[
 {t:'Gradient of the line through \\(A(2,5)\\) and \\(B(-1,-4)\\).',l:['\\(\\text{rise}=-4-5=-9\\)','\\(\\text{run}=-1-2=-3\\)','\\(m=\\dfrac{\\text{run}}{\\text{rise}}=\\dfrac{-3}{-9}=\\dfrac13\\)','So the line is \\(y-5=\\tfrac13(x-2)\\)'],bad:2,why:'Gradient is rise over run, not run over rise: \\(\\dfrac{-9}{-3}=3\\). The line is \\(y-5=3(x-2)\\).'},
 {t:'Find the gradient of a line perpendicular to \\(2x+3y=6\\).',l:['\\(3y=-2x+6\\)','\\(y=-\\tfrac23x+2\\), so the gradient is \\(-\\tfrac23\\)','The perpendicular gradient is \\(+\\tfrac23\\)','So the perpendicular through \\((3,1)\\) is \\(y-1=\\tfrac23(x-3)\\)'],bad:2,why:'Changing only the sign is not enough: you must also flip the fraction. The perpendicular gradient is \\(\\tfrac32\\), and \\(-\\tfrac23\\times\\tfrac32=-1\\).'},
 {t:'The midpoint of \\(A(-3,8)\\) and \\(B(5,-2)\\).',l:['\\(x=\\dfrac{-3+5}{2}=1\\)','\\(y=\\dfrac{8+2}{2}=5\\)','So the midpoint is \\((1,5)\\)'],bad:1,why:'The second \\(y\\)-value is \\(-2\\), so the sum is \\(8+(-2)=6\\) and \\(y=3\\). The midpoint is \\((1,3)\\).'},
 {t:'Centre and radius of \\(x^2+y^2-2x+6y-6=0\\).',l:['\\((x^2-2x)+(y^2+6y)=6\\)','\\((x-1)^2+(y+3)^2=6+1+9=16\\)','The centre is \\((1,-3)\\) and the radius is 16','So the point \\((1,13)\\) is on the circle'],bad:2,why:'The 16 is \\(r^2\\), so the radius is \\(\\sqrt{16}=4\\). The point \\((1,13)\\) is not on this circle: it is 16 above the centre, not 4.'},
 {t:'Centre of the circle \\((x+2)^2+(y-5)^2=9\\).',l:['The equation is \\((x+2)^2+(y-5)^2=9\\)','The centre is \\((2,-5)\\), copying the numbers with their signs','The radius is \\(\\sqrt9=3\\)','So the lowest point of the circle is at \\(y=-5-3=-8\\)'],bad:1,why:'\\((x+2)\\) means \\(x-(-2)\\), so the centre has \\(x=-2\\). The centre is \\((-2,5)\\), and the lowest point is at \\(y=5-3=2\\).'},
 {t:'Value of \\(k\\) for which \\(y=x+k\\) touches \\(y=x^2-2x+3\\).',l:['\\(x+k=x^2-2x+3\\)','\\(x^2-3x+(3-k)=0\\)','\\(b^2-4ac=9-4(3-k)=9-12-4k=-3-4k\\)','Tangent when \\(-3-4k=0\\), so \\(k=-\\tfrac34\\)'],bad:2,why:'\\(-4(3-k)=-12+4k\\), not \\(-12-4k\\). The discriminant is \\(4k-3\\), so \\(k=\\tfrac34\\).'},
 {t:'Where the line \\(y=x+1\\) meets the circle \\(x^2+y^2=25\\).',l:['Substitute: \\(x^2+(x+1)^2=25\\)','\\(x^2+x^2+1=25\\)','\\(2x^2=24\\), so \\(x=\\pm\\sqrt{12}\\)'],bad:1,why:'\\((x+1)^2=x^2+2x+1\\), not \\(x^2+1\\). The equation is \\(2x^2+2x-24=0\\), giving \\(x=3\\) or \\(x=-4\\).'},
 {t:'The tangent to the circle with centre \\(C(1,2)\\) at \\(P(4,6)\\).',l:['\\(P\\) is on the circle, and \\(C\\) is the centre','Gradient of the radius \\(CP=\\dfrac{6-2}{4-1}=\\dfrac43\\)','The tangent is parallel to the radius, so its gradient is \\(\\dfrac43\\)','\\(y-6=\\tfrac43(x-4)\\)'],bad:2,why:'A tangent is <b>perpendicular</b> to the radius, not parallel. Its gradient is \\(-\\tfrac34\\), and the tangent is \\(y-6=-\\tfrac34(x-4)\\).'},
 {t:'The distance between \\(A(1,-2)\\) and \\(B(-4,10)\\).',l:['\\(\\Delta x=-4-1=-5,\\quad \\Delta y=10-(-2)=12\\)','\\(AB=\\sqrt{-5+12}=\\sqrt7\\)','So \\(AB\\approx2.65\\)'],bad:1,why:'The two differences must be <b>squared</b> before adding: \\(\\sqrt{25+144}=\\sqrt{169}=13\\).'}];
const MD={score:0,total:0,order:[],i:-1};S.md=MD;
function mdNext(){if(!MD.order.length||MD.i>=MD.order.length-1){MD.order=shuffle(MD_ITEMS.map((_,i)=>i));MD.i=-1;}MD.i++;MD.cur=MD_ITEMS[MD.order[MD.i]];MD.answered=false;mdRender();}
function mdRender(){const it=MD.cur;$('md-q').innerHTML=`<p><b>${it.t}</b></p>`;
  $('md-lines').innerHTML=it.l.map((l,i)=>`<button type="button" class="btn g" data-i="${i}">${i+1}. ${l}</button>`).join('');$('md-fb').innerHTML='';
  $('md-lines').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>mdPick(+b.dataset.i)));tex($('md-q'));tex($('md-lines'));$('md-score').textContent='Found: '+MD.score+' / '+MD.total;}
function mdPick(i){if(MD.answered)return;const it=MD.cur,btns=$('md-lines').querySelectorAll('button');
  if(i===it.bad){MD.answered=true;MD.score++;MD.total++;btns[i].classList.add('right');$('md-fb').innerHTML=`<p><b>Found it.</b> ${it.why}</p>`;}
  else{btns[i].classList.add('wrong');btns[i].disabled=true;MD.total++;$('md-fb').innerHTML=`<p><b>That line is fine.</b> Check the others, then look at which rule each line uses.</p>`;}
  $('md-score').textContent='Found: '+MD.score+' / '+MD.total;tex($('md-fb'));}

/* ================= init ================= */
ready(function(){
  if($('pt-x1')){['pt-x1','pt-y1','pt-x2','pt-y2'].forEach(i=>$(i).addEventListener('input',points));drag($('pt-svg'),[{xi:'pt-x1',yi:'pt-y1'},{xi:'pt-x2',yi:'pt-y2'}]);points();}
  if($('ru-m')){$('ru-lvl').addEventListener('change',ruNew);$('ru-new').addEventListener('click',ruNew);$('ru-m').addEventListener('input',ruRender);$('ru-c').addEventListener('input',ruRender);$('ru-check').addEventListener('click',ruCheck);$('ru-hint').addEventListener('click',ruHint);ruNew();}
  if($('nm-svg')){nmGen();nmRender();}
  if($('pb-ax')){['ax','ay','bx','by','px','py'].forEach(k=>$('pb-'+k).addEventListener('input',perp));
    drag($('pb-svg'),[{xi:'pb-ax',yi:'pb-ay'},{xi:'pb-bx',yi:'pb-by'},{xi:'pb-px',yi:'pb-py'}]);perp();}
  if($('mc-m')){['mc-curve','mc-m','mc-k'].forEach(i=>$(i).addEventListener(i==='mc-curve'?'change':'input',meets));meets();}
  if($('ce-g')){['g','f','c','px','py'].forEach(k=>$('ce-'+k).addEventListener('input',circle));drag($('ce-svg'),[{xi:'ce-px',yi:'ce-py'}]);circle();}
  if($('ar-ax')){['ax','ay','bx','by','cx','cy'].forEach(k=>$('ar-'+k).addEventListener('input',area));drag($('ar-svg'),[{xi:'ar-ax',yi:'ar-ay'},{xi:'ar-bx',yi:'ar-by'},{xi:'ar-cx',yi:'ar-cy'}]);area();}
  if($('md-q')){mdNext();$('md-next').addEventListener('click',mdNext);}
});
S.help={R,rt,normABC,eqY,eqABC,surd,MC,MD_ITEMS,nmGen,ruGen,mdNext};
})();
