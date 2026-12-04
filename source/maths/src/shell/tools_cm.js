/* Chapter 4 (Circular measure) interactive tools and games.
   Uses window.MP (tex) from chapter.js. Angles are drawn anticlockwise from the positive x-axis.
   Exact values (multiples of pi) use small integer fractions; decimals come from the same numbers. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};const tex=MP.tex;
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function R(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
const rv=r=>r.n/r.d;
const sg3=v=>String(Number(v.toPrecision(3)));
const sg4=v=>String(Number(v.toPrecision(4)));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const TAU=2*Math.PI;
function frac(q){return q.d===1?String(q.n):'\\dfrac{'+q.n+'}{'+q.d+'}';}
function rpi(q){ // rational q times pi, as tex
  if(q.n===0)return '0';if(q.d===1)return (q.n===1?'':q.n)+'\\pi';return '\\dfrac{'+(q.n===1?'':q.n)+'\\pi}{'+q.d+'}';}
function outs(pairs){pairs.forEach(([id,v])=>{const e=$(id);if(e)e.textContent=v;});}
const S={};window.MPC=S;

/* ---------- drawing ---------- */
const W=360,H=300,CX=180,CY=150,PR=105;
const P=(a,rad)=>[CX+(rad===undefined?PR:rad)*Math.cos(a),CY-(rad===undefined?PR:rad)*Math.sin(a)];
const f1=v=>v.toFixed(1);
function arcD(a0,a1,rad){ // anticlockwise from a0 to a1 (a1>a0), as a path segment starting at the first point
  const [x0,y0]=P(a0,rad),[x1,y1]=P(a1,rad);const large=(a1-a0)>Math.PI?1:0;return `M${f1(x0)} ${f1(y0)}A${rad} ${rad} 0 ${large} 0 ${f1(x1)} ${f1(y1)}`;}
function wedge(a0,a1,fill,stroke){if(a1-a0>=TAU-1e-9)return `<circle cx="${CX}" cy="${CY}" r="${PR}" fill="${fill}" stroke="${stroke||'none'}" stroke-width="2.5"/>`;const [x0,y0]=P(a0);const [x1,y1]=P(a1);const large=(a1-a0)>Math.PI?1:0;
  return `<path d="M${CX} ${CY}L${f1(x0)} ${f1(y0)}A${PR} ${PR} 0 ${large} 0 ${f1(x1)} ${f1(y1)}Z" fill="${fill}" stroke="${stroke||'none'}" stroke-width="2.5" stroke-linejoin="round"/>`;}
function baseCircle(){return `<circle cx="${CX}" cy="${CY}" r="${PR}" fill="none" stroke="var(--line)" stroke-width="1.5"/><circle cx="${CX}" cy="${CY}" r="3.5" fill="var(--fg)"/><text x="${CX-12}" y="${CY+14}" style="font-size:10px" fill="var(--mut)">O</text>`;}
function ray(a,color,w,dash,len){const [x,y]=P(a,len);return `<line x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${f1(y)}" stroke="${color}" stroke-width="${w||2}"${dash?` stroke-dasharray="${dash}"`:''}/>`;}
const dotAt=(a,fill)=>{const [x,y]=P(a);return `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${fill||'var(--ac)'}"/>`;};

/* ================= 1. unwrap the radius ================= */
function unwrap(){
  const r=+$('uw-r').value,n=+$('uw-n').value;outs([['uw-ro',r],['uw-no',n]]);
  let s=baseCircle()+ray(0,'var(--fg)',2.5,null,PR)+`<text x="${CX+PR/2-6}" y="${CY-6}" style="font-size:11px" fill="var(--fg)">r = ${r}</text>`;
  let rem=n,a=0,i=0;
  while(rem>1e-9){const step=Math.min(1,rem);const col=i%2?'var(--ac2)':'var(--ac)';s+=`<path d="${arcD(a,a+step,PR+7)}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="butt"/>`;a+=step;rem-=step;i++;}
  if(n>0)s+=ray(n,'var(--ac)',1.8,'5 4',PR+14);
  $('uw-svg').innerHTML=s;
  const arcLen=n*r,theta=arcLen/r;const deg=theta*180/Math.PI;
  S.uw={r,n,s:arcLen,theta,deg,frac:theta/TAU};
  const o=$('uw-out');
  o.innerHTML=`<p>Arc length \\(s=${n}\\times${r}=${sg3(arcLen)}\\). Angle \\(\\theta=\\dfrac sr=\\dfrac{${sg3(arcLen)}}{${r}}=${sg3(theta)}\\) ${theta===1?'radian':'radians'} \\(=${sg3(deg)}^\\circ\\).</p>`+
   `<p>Fraction of the circle: \\(\\dfrac{${sg3(theta)}}{2\\pi}=${sg3(theta/TAU)}\\). ${n>=6.25?'Six strings and a bit more go round: the full circle is \\(2\\pi\\approx6.283\\) strings.':'The full circle needs \\(2\\pi\\approx6.283\\) strings.'}</p>`+
   `<p class="sub">Change the radius and watch: the arc changes, the angle does not. The angle is a ratio, so it is just the number of strings.</p>`;tex(o);}

/* ================= 2. angle dashboard ================= */
function dash(){
  const deg=+$('da-deg').value,r=+$('da-r').value;outs([['da-dego',deg],['da-ro',r]]);
  const th=deg*Math.PI/180;
  let s=baseCircle()+wedge(0,th,'var(--ac)')+ray(0,'var(--fg)',1.5,'4 3')+ray(th,'var(--fg)',1.5,'4 3');
  s=s.replace('fill="var(--ac)" stroke="none"','fill="var(--ac)" fill-opacity=".35" stroke="var(--ac)"');
  $('da-svg').innerHTML=s+`<path d="${arcD(0,Math.min(th,TAU-1e-6),PR)}" fill="none" stroke="var(--ac)" stroke-width="5"/>`;
  const q=R(deg,180);const sC=R(2*r*deg,360);const aC=R((2*r)*(2*r)*deg,1440);const fr=R(deg,360);
  const arcL=r*th,area=0.5*r*r*th,per=2*r+arcL;
  S.da={deg,r,th,s:arcL,A:area,per,frac:deg/360,piq:q,sC,aC};
  const o=$('da-out');
  o.innerHTML=`<p>Angle: \\(${deg}^\\circ=${rpi(q)}\\approx${sg4(th)}\\) radians. Fraction of the circle \\(=${frac(fr)}\\).</p>`+
   `<p>Arc \\(s=r\\theta=${rpi(sC)}\\approx${sg3(arcL)}\\). Sector area \\(A=\\tfrac12r^2\\theta=${rpi(aC)}\\approx${sg3(area)}\\). Perimeter \\(=2r+s\\approx${sg3(per)}\\).</p>`+
   `<div class="bar" style="height:14px;border:1px solid var(--line);border-radius:7px;overflow:hidden;max-width:420px"><div style="height:100%;width:${(100*deg/360).toFixed(1)}%;background:var(--ac)"></div></div><p class="sub">Shaded bar: fraction of the full circle (area \\(\\pi r^2\\approx${sg3(Math.PI*r*r)}\\)).</p>`;tex(o);}

/* ================= 3. convert the angle (game) ================= */
const CV={score:0,total:0,streak:0,best:0};S.cv=CV;
const DEGS=[15,30,36,45,60,72,75,90,108,120,135,144,150,180,210,225,240,270,300,315,330,360];
function cvGen(){
  CV.answered=false;
  if(Math.random()<0.15){
    CV.q={kind:'one',prompt:'How many degrees is 1 radian (to 1 d.p.)?',target:180/Math.PI,opts:[{tx:'57.3^\\circ',v:57.3,ok:true},{tx:'180^\\circ',v:180},{tx:'1^\\circ',v:1},{tx:'3.1^\\circ',v:3.1}]};
    CV.q.opts=shuffle(CV.q.opts);CV.q.ans=CV.q.opts.findIndex(o=>o.ok);return;}
  const d=pick(DEGS),q=R(d,180);
  if(Math.random()<0.5){ // degrees -> radians
    const cands=[];const add=(x,t)=>{if(x.n>0&&!(x.n===q.n&&x.d===q.d)&&!cands.some(c=>c.v===x.n/x.d&&c.t===t))cands.push({tx:t==='pi'?rpi(x):frac(x),v:t==='pi'?Math.PI*x.n/x.d:x.n/x.d});};
    add(R(2*q.n,q.d),'pi');add(R(q.n,2*q.d),'pi');add(R(q.d-q.n,q.d),'pi');add(R(q.d,q.n),'pi');add(q,'plain');
    const seen=new Set([rpi(q)]);const wrong=[];shuffle(cands).forEach(c=>{if(!seen.has(c.tx)&&wrong.length<3){seen.add(c.tx);wrong.push(c);}});
    if(wrong.length<3){return cvGen();}
    const opts=shuffle([{tx:rpi(q),v:Math.PI*d/180,ok:true}].concat(wrong));
    CV.q={kind:'d2r',prompt:`Convert \\(${d}^\\circ\\) to radians.`,target:Math.PI*d/180,opts,ans:opts.findIndex(o=>o.ok)};
  }else{ // radians -> degrees
    const cands=[2*d,d/2,180-d,360-d,d+180].filter(x=>x>0&&Number.isInteger(x)&&x!==d&&x<=720);
    const wrong=shuffle([...new Set(cands)]).slice(0,3);if(wrong.length<3)return cvGen();
    const opts=shuffle([{tx:d+'^\\circ',v:d,ok:true}].concat(wrong.map(x=>({tx:x+'^\\circ',v:x}))));
    CV.q={kind:'r2d',prompt:`Convert \\(${rpi(q)}\\) radians to degrees.`,target:d,opts,ans:opts.findIndex(o=>o.ok)};}
}
function cvRender(){const q=CV.q;$('cv-q').innerHTML=`<p><b>${q.prompt}</b></p>`;
  $('cv-opts').innerHTML=q.opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${o.tx}\\)</button>`).join('');$('cv-fb').innerHTML='';
  $('cv-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>cvPick(+b.dataset.i)));tex($('cv-q'));tex($('cv-opts'));cvScore();}
function cvScore(){$('cv-score').textContent=`Score: ${CV.score} / ${CV.total}   Streak: ${CV.streak}   Best: ${CV.best}`;}
function cvPick(i){if(CV.answered)return;const q=CV.q,btns=$('cv-opts').querySelectorAll('button'),f=$('cv-fb');
  if(i===q.ans){CV.answered=true;CV.score++;CV.total++;CV.streak++;CV.best=Math.max(CV.best,CV.streak);btns[i].classList.add('right');
    f.innerHTML=`<p><b>Correct.</b> ${q.kind==='d2r'?'Fraction of a half-turn, times \\(\\pi\\).':q.kind==='r2d'?'The \\(\\pi\\) cancels with the \\(180^\\circ\\) of a half-turn.':'One radian is \\(\\dfrac{180}{\\pi}\\) degrees: a little less than \\(60^\\circ\\).'}</p><div class="row"><button type="button" class="btn" id="cv-next">Next</button></div>`;
    cvScore();tex(f);$('cv-next').addEventListener('click',()=>{cvGen();cvRender();});}
  else{CV.total++;CV.streak=0;btns[i].classList.add('wrong');btns[i].disabled=true;f.innerHTML='<p><b>Not quite.</b> Check it against a half-turn: \\(\\pi\\) radians is \\(180^\\circ\\).</p>';cvScore();tex(f);}}

/* ================= 4. wrap the number line (game) ================= */
const WR={score:0,total:0,mark:null};S.wr=WR;
const WTARGETS=[['1',1],['2',2],['3',3],['4',4],['5',5],['6',6],['0.5',0.5],['1.5',1.5],['\\pi',Math.PI],['\\tfrac{\\pi}{2}',Math.PI/2],['\\tfrac{\\pi}{3}',Math.PI/3],['\\tfrac{2\\pi}{3}',2*Math.PI/3],['\\tfrac{3\\pi}{2}',3*Math.PI/2],['\\tfrac{\\pi}{6}',Math.PI/6],['\\tfrac{5\\pi}{4}',5*Math.PI/4]];
function wrGen(){const t=pick(WTARGETS.filter(x=>!WR.t||x[1]!==WR.t.v));WR.t={tx:t[0],v:t[1]};WR.mark=null;WR.done=false;$('wr-target').innerHTML=`\\(${t[0]}\\)`;tex($('wr-target'));$('wr-out').innerHTML='';wrDraw();}
function wrDraw(){let s=baseCircle()+ray(0,'var(--fg)',2.5,null,PR+10)+`<text x="${CX+PR+12}" y="${CY+4}" style="font-size:10px" fill="var(--mut)">start</text>`;
  if(WR.done)s+=ray(WR.t.v,'var(--ac2)',2,'5 4',PR+10)+dotAt(WR.t.v,'var(--ac2)');
  if(WR.mark!==null)s+=ray(WR.mark,'var(--ac)',3,null,PR)+dotAt(WR.mark,'var(--ac)');
  $('wr-svg').innerHTML=s;}
function wrClick(e){const sv=$('wr-svg');const r=sv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*W-CX,y=CY-(e.clientY-r.top)/r.height*H;
  if(Math.hypot(x,y)<8||WR.done)return;let a=Math.atan2(y,x);if(a<0)a+=TAU;WR.mark=a;wrDraw();}
function wrCheck(){const o=$('wr-out');if(WR.mark===null){o.innerHTML='<p>Click on the circle first to place your marker.</p>';return;}
  if(WR.done)return;let d=Math.abs(WR.mark-WR.t.v)%TAU;d=Math.min(d,TAU-d);const ok=d<=0.25;WR.done=true;WR.total++;if(ok)WR.score++;wrDraw();
  const trueDeg=WR.t.v*180/Math.PI;
  o.innerHTML=`<p><b>${ok?'Yes.':'Not quite.'}</b> \\(${WR.t.tx}\\) radians is \\(${sg3(trueDeg)}^\\circ\\) round from the start line. You placed ${sg3(WR.mark*180/Math.PI)}\\(^\\circ\\). (Tolerance: about \\(14^\\circ\\).)</p>`;WR.last=ok;wrScore();tex(o);}
function wrScore(){$('wr-score').textContent=`Score: ${WR.score} / ${WR.total}`;}
function wrHint(){const o=$('wr-out');o.innerHTML='<p>Anchors: \\(\\pi\\) radians is half a turn (the far left). \\(\\dfrac\\pi2\\) is straight up. One radian is about \\(57^\\circ\\), a bit less than \\(60^\\circ\\). A full turn is \\(2\\pi\\approx6.28\\), so 6 is just short of a full turn.</p>';tex(o);}

/* ================= 5. segment builder ================= */
function segment(){
  const deg=+$('sg-deg').value,r=+$('sg-r').value,show=$('sg-show').value;outs([['sg-dego',deg],['sg-ro',r]]);
  const th=deg*Math.PI/180,a0=-th/2,a1=th/2;
  let s=baseCircle();const A=P(a0),B=P(a1);
  const tri=`<path d="M${CX} ${CY}L${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}Z" fill="var(--ac2)" fill-opacity=".45" stroke="var(--ac2)" stroke-width="2"/>`;
  const sec=wedge(a0,a1,'var(--ac)').replace('fill="var(--ac)" stroke="none"','fill="var(--ac)" fill-opacity=".35" stroke="var(--ac)"');
  const sgm=`<path d="M${f1(A[0])} ${f1(A[1])}A${PR} ${PR} 0 ${th>Math.PI?1:0} 0 ${f1(B[0])} ${f1(B[1])}Z" fill="var(--ac)" fill-opacity=".5" stroke="var(--ac)" stroke-width="2.5"/>`;
  if(show==='sec')s+=sec;else if(show==='tri')s+=tri;else s+=sgm;
  s+=`<line x1="${CX}" y1="${CY}" x2="${f1(A[0])}" y2="${f1(A[1])}" stroke="var(--fg)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="${CX}" y1="${CY}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="var(--fg)" stroke-width="1.4" stroke-dasharray="4 3"/>`+
     `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="var(--ac2)" stroke-width="3"/><path d="${arcD(a0,a1,PR)}" fill="none" stroke="var(--ac)" stroke-width="4"/>`+
     `<circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="4.5" fill="var(--fg)"/><circle cx="${f1(B[0])}" cy="${f1(B[1])}" r="4.5" fill="var(--fg)"/>`;
  $('sg-svg').innerHTML=s;
  const arc=r*th,chord=2*r*Math.sin(th/2),secA=0.5*r*r*th,triA=0.5*r*r*Math.sin(th),segA=secA-triA;
  S.sg={deg,r,th,arc,chord,sector:secA,tri:triA,seg:segA,segPer:arc+chord,secPer:2*r+arc};
  const o=$('sg-out');
  o.innerHTML=`<p>\\(\\theta=${deg}^\\circ=${sg4(th)}\\) radians. Arc \\(=${sg3(arc)}\\); chord \\(=2r\\sin\\dfrac\\theta2=${sg3(chord)}\\). ${arc>chord?'The arc is longer than the chord.':''}</p>`+
   `<p>Sector \\(=\\tfrac12r^2\\theta=${sg3(secA)}\\). Triangle \\(=\\tfrac12r^2\\sin\\theta=${sg3(triA)}\\)${deg>180?' (negative: the triangle is outside the sector)':''}.</p>`+
   `<p><b>Segment \\(=${sg3(secA)}-(${sg3(triA)})=${sg3(segA)}\\).</b> Segment perimeter \\(=\\text{arc}+\\text{chord}=${sg3(arc+chord)}\\). Sector perimeter \\(=2r+\\text{arc}=${sg3(2*r+arc)}\\).</p>`+
   (deg===180?'<p class="sub">At \\(180^\\circ\\) the chord is a diameter and the triangle has no area: the segment is a semicircle.</p>':'');tex(o);}

/* ================= 6. which quantity? (sorter game) ================= */
const SO_B=[
 {id:'arc',name:'Arc length',f:'s=r\\theta'},{id:'sector',name:'Sector area',f:'A=\\tfrac12r^2\\theta'},{id:'secper',name:'Sector perimeter',f:'2r+r\\theta'},
 {id:'chord',name:'Chord length',f:'2r\\sin\\dfrac\\theta2'},{id:'segarea',name:'Segment area',f:'\\tfrac12r^2(\\theta-\\sin\\theta)'},{id:'segper',name:'Segment perimeter',f:'r\\theta+2r\\sin\\dfrac\\theta2'}];
const SO={score:0,total:0};S.so=SO;
function soGen(){SO.answered=false;const b=pick(SO_B.filter(x=>!SO.q||x.id!==SO.q.id));
  const th=(70+rnd(81))*Math.PI/180,a0=rnd(360)*Math.PI/180;SO.q={id:b.id,a0,th};soDraw();
  $('so-q').innerHTML='<p><b>What does the highlighted part represent?</b></p>';
  $('so-opts').innerHTML=SO_B.map(x=>`<button type="button" class="btn g" data-id="${x.id}">${x.name}</button>`).join('');$('so-fb').innerHTML='';
  $('so-opts').querySelectorAll('button').forEach(bt=>bt.addEventListener('click',()=>soPick(bt.dataset.id)));$('so-score').textContent=`Score: ${SO.score} / ${SO.total}`;}
function soDraw(){const {id,a0,th}=SO.q,a1=a0+th;const A=P(a0),B=P(a1);let s=baseCircle()+ray(a0,'var(--line)',1.5,'4 3')+ray(a1,'var(--line)',1.5,'4 3');
  const chordL=`<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="var(--ac2)" stroke-width="5"/>`;
  const arcP=`<path d="${arcD(a0,a1,PR)}" fill="none" stroke="var(--ac)" stroke-width="5"/>`;
  const fillSeg=`<path d="M${f1(A[0])} ${f1(A[1])}A${PR} ${PR} 0 0 0 ${f1(B[0])} ${f1(B[1])}Z" fill="var(--ac)" fill-opacity=".55"/>`;
  if(id==='arc')s+=arcP;else if(id==='sector')s+=wedge(a0,a1,'var(--ac)').replace('fill="var(--ac)" stroke="none"','fill="var(--ac)" fill-opacity=".5" stroke="none"');
  else if(id==='secper')s+=`<path d="M${CX} ${CY}L${f1(A[0])} ${f1(A[1])}A${PR} ${PR} 0 0 0 ${f1(B[0])} ${f1(B[1])}Z" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linejoin="round"/>`;
  else if(id==='chord')s+=chordL;else if(id==='segarea')s+=fillSeg;else s+=arcP+chordL;
  $('so-svg').innerHTML=s;}
function soPick(id){if(SO.answered)return;const q=SO.q,f=$('so-fb');const b=SO_B.find(x=>x.id===q.id);const btns=$('so-opts').querySelectorAll('button');
  if(id===q.id){SO.answered=true;SO.score++;SO.total++;btns.forEach(x=>{if(x.dataset.id===id)x.classList.add('right');});
    f.innerHTML=`<p><b>Yes: ${b.name}.</b> Formula: \\(${b.f}\\), with \\(\\theta\\) in radians.</p><div class="row"><button type="button" class="btn" id="so-next">Next picture</button></div>`;$('so-next').addEventListener('click',soGen);}
  else{SO.total++;btns.forEach(x=>{if(x.dataset.id===id){x.classList.add('wrong');x.disabled=true;}});f.innerHTML='<p><b>Not that one.</b> Look at which edges are highlighted: curved or straight, and is it a length (a line) or an area (a region)?</p>';}
  $('so-score').textContent=`Score: ${SO.score} / ${SO.total}`;tex(f);}

/* ================= 7. how much of the circle? (estimation game) ================= */
const GU={score:0,total:0};S.gu=GU;
const GDEGS=[30,45,60,90,120,135,150,180,210,240,270,300,315,330];
function guGen(){GU.answered=false;const d=pick(GDEGS.filter(x=>!GU.q||x!==GU.q.deg)),r=2+rnd(8),a0=rnd(360)*Math.PI/180;
  const fr=R(d,360);const others=shuffle(GDEGS.filter(x=>Math.abs(x-d)>=30&&x!==d)).slice(0,3);
  const opts=shuffle([d].concat(others)).map(x=>({deg:x,tx:frac(R(x,360))}));
  GU.q={deg:d,r,a0,opts,ans:opts.findIndex(o=>o.deg===d)};
  const th=d*Math.PI/180;$('gu-svg').innerHTML=baseCircle()+wedge(a0,a0+th,'var(--ac)').replace('fill="var(--ac)" stroke="none"','fill="var(--ac)" fill-opacity=".5" stroke="var(--ac)"');
  $('gu-q').innerHTML='<p><b>What fraction of the whole circle is shaded?</b></p>';
  $('gu-opts').innerHTML=opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${o.tx}\\)</button>`).join('');$('gu-fb').innerHTML='';
  $('gu-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>guPick(+b.dataset.i)));tex($('gu-opts'));$('gu-score').textContent=`Score: ${GU.score} / ${GU.total}`;}
function guPick(i){if(GU.answered)return;const q=GU.q,f=$('gu-fb'),btns=$('gu-opts').querySelectorAll('button');
  if(i===q.ans){GU.answered=true;GU.score++;GU.total++;btns[i].classList.add('right');
    const qq=R(q.deg,180),sC=R(2*q.r*q.deg,360),aC=R(4*q.r*q.r*q.deg,1440);
    f.innerHTML=`<p><b>Correct.</b> The angle is \\(${q.deg}^\\circ=${rpi(qq)}\\) radians. If the radius were ${q.r}: arc \\(=${rpi(sC)}\\approx${sg3(q.r*q.deg*Math.PI/180)}\\), area \\(=${rpi(aC)}\\approx${sg3(0.5*q.r*q.r*q.deg*Math.PI/180)}\\).</p><div class="row"><button type="button" class="btn" id="gu-next">Next sector</button></div>`;tex(f);$('gu-next').addEventListener('click',guGen);}
  else{GU.total++;btns[i].classList.add('wrong');btns[i].disabled=true;f.innerHTML='<p><b>Not quite.</b> Compare with a quarter (a right angle) and a half (a straight line).</p>';}
  $('gu-score').textContent=`Score: ${GU.score} / ${GU.total}`;}

/* ================= 8. mistake detective ================= */
const MD_ITEMS=[
 {t:'The arc length when \\(r=5\\) and \\(\\theta=60^\\circ\\).',l:['Angle \\(\\theta=60^\\circ\\), radius \\(5\\)','\\(s=r\\theta=5\\times60=300\\)','So the arc is 300 cm long'],bad:1,why:'\\(s=r\\theta\\) needs \\(\\theta\\) in <b>radians</b>. \\(60^\\circ=\\dfrac\\pi3\\), so \\(s=\\dfrac{5\\pi}{3}\\approx5.24\\) cm.'},
 {t:'The area of a sector with \\(r=4\\) and \\(\\theta=1.5\\).',l:['\\(r=4\\), \\(\\theta=1.5\\)','\\(A=r^2\\theta=16\\times1.5=24\\)','So the area is 24 cm²'],bad:1,why:'The formula is \\(A=\\tfrac12r^2\\theta\\). The \\(\\tfrac12\\) was left out, so the area is \\(12\\) cm².'},
 {t:'The perimeter of a sector with \\(r=6\\) and \\(\\theta=0.5\\).',l:['The arc is \\(6\\times0.5=3\\)','The boundary of the sector is the arc','So the perimeter is 3 cm'],bad:1,why:'The boundary of a sector also includes the <b>two straight radii</b>. Perimeter \\(=3+6+6=15\\) cm.'},
 {t:'Convert \\(90^\\circ\\) to radians.',l:['To change degrees to radians multiply by \\(\\dfrac{180}{\\pi}\\)','\\(90\\times\\dfrac{180}{\\pi}=\\dfrac{16200}{\\pi}\\approx5157\\)','So \\(90^\\circ\\approx5157\\) radians'],bad:0,why:'Degrees to radians is \\(\\times\\dfrac{\\pi}{180}\\). Then \\(90^\\circ=\\dfrac\\pi2\\). A quarter turn is not thousands of radians!'},
 {t:'The arc of radius 3 and angle \\(\\dfrac\\pi3\\).',l:['\\(\\pi\\) radians is \\(180^\\circ\\), so \\(\\dfrac\\pi3\\) radians is \\(60^\\circ\\)','The radius is 3','\\(s=3\\times60=180\\) cm'],bad:2,why:'Do not mix the two: after converting to degrees you cannot use \\(s=r\\theta\\). Use the radian form: \\(s=3\\times\\dfrac\\pi3=\\pi\\approx3.14\\) cm.'},
 {t:'The area of the segment cut off by a chord, with \\(r=10\\) and \\(\\theta=1\\).',l:['Sector \\(=\\tfrac12(100)(1)=50\\)','Triangle \\(=\\tfrac12(100)\\sin1=42.07\\)','Segment \\(=50+42.07=92.07\\)'],bad:2,why:'A segment is the sector <b>minus</b> the triangle: \\(50-42.07=7.93\\) cm². The result must be smaller than the sector (50).'},
 {t:'The perimeter of the segment with \\(r=10\\) and \\(\\theta=1\\).',l:['Arc \\(=10\\times1=10\\)','Perimeter of the segment \\(=\\text{arc}+2r=10+20=30\\)','So the perimeter is 30 cm'],bad:1,why:'The straight edge of a segment is the <b>chord</b>, not two radii. Chord \\(=2(10)\\sin0.5=9.59\\), so the perimeter is \\(10+9.59=19.6\\) cm.'},
 {t:'The height \\(AC=10\\sin1.2\\) (angle 1.2 radians).',l:['The calculator is in degree mode','\\(\\sin1.2=0.0209\\), so \\(AC=0.209\\) cm','So \\(AC\\approx0.209\\) cm'],bad:0,why:'An angle of 1.2 <b>radians</b> needs radian mode. \\(\\sin1.2=0.932\\), so \\(AC=9.32\\) cm. A line of 0.2 cm in a circle of radius 10 should look suspicious.'},
 {t:'The area of a sector of radius 3 with arc length 7.',l:['\\(\\theta=\\dfrac73\\approx2.3\\)','\\(A=\\tfrac12(3)^2(2.3)=10.35\\)','So \\(A\\approx10.4\\) cm²'],bad:0,why:'Rounding \\(\\theta\\) early changes the answer. Keep \\(\\theta=\\dfrac73\\): \\(A=\\tfrac12(9)\\dfrac73=10.5\\) cm². (Or use \\(A=\\tfrac12rs=\\tfrac12(3)(7)=10.5\\).)'}];
const MD={score:0,total:0,order:[],i:-1};S.md=MD;
function mdNext(){if(!MD.order.length||MD.i>=MD.order.length-1){MD.order=shuffle(MD_ITEMS.map((_,i)=>i));MD.i=-1;}MD.i++;MD.cur=MD_ITEMS[MD.order[MD.i]];MD.answered=false;mdRender();}
function mdRender(){const it=MD.cur;$('md-q').innerHTML=`<p><b>${it.t}</b></p>`;
  $('md-lines').innerHTML=it.l.map((l,i)=>`<button type="button" class="btn g" data-i="${i}">${i+1}. ${l}</button>`).join('');$('md-fb').innerHTML='';
  $('md-lines').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>mdPick(+b.dataset.i)));tex($('md-q'));tex($('md-lines'));$('md-score').textContent='Found: '+MD.score+' / '+MD.total;}
function mdPick(i){if(MD.answered)return;const it=MD.cur,btns=$('md-lines').querySelectorAll('button');
  if(i===it.bad){MD.answered=true;MD.score++;MD.total++;btns[i].classList.add('right');$('md-fb').innerHTML=`<p><b>Found it.</b> ${it.why}</p>`;}
  else{btns[i].classList.add('wrong');btns[i].disabled=true;MD.total++;$('md-fb').innerHTML='<p><b>That line is fine.</b> Check the others, then look at which rule each line uses.</p>';}
  $('md-score').textContent='Found: '+MD.score+' / '+MD.total;tex($('md-fb'));}

/* ================= init ================= */
ready(function(){
  if($('uw-r')){['uw-r','uw-n'].forEach(i=>$(i).addEventListener('input',unwrap));unwrap();}
  if($('da-deg')){['da-deg','da-r'].forEach(i=>$(i).addEventListener('input',dash));dash();}
  if($('cv-q')){cvGen();cvRender();}
  if($('wr-svg')){$('wr-svg').addEventListener('click',wrClick);$('wr-check').addEventListener('click',wrCheck);$('wr-new').addEventListener('click',wrGen);$('wr-hint').addEventListener('click',wrHint);wrGen();wrScore();}
  if($('sg-deg')){['sg-deg','sg-r'].forEach(i=>$(i).addEventListener('input',segment));$('sg-show').addEventListener('change',segment);segment();}
  if($('so-svg')){soGen();}
  if($('gu-svg')){guGen();}
  if($('md-q')){mdNext();$('md-next').addEventListener('click',mdNext);}
});
S.help={R,rpi,MD_ITEMS,SO_B,GDEGS,WTARGETS};
})();
