(() => {
"use strict";
const A=window.StudyHubOpenLabApparatus, M=window.StudyHubOpenLabModels, C=window.StudyHubOpenLabConnections, T=window.StudyHubOpenLabTopology, G=window.StudyHubOpenLabGeometry, P=window.StudyHubOpenLabPlacement, root=document.getElementById("openlab-root");
if(!A||!M||!C||!T||!G||!P||!root)return;
const STORE="studyhub.physics.openlab.v1", $=s=>root.querySelector(s);
const fresh=()=>({experiment:"hooke",bench:[],placements:{},connections:{hooke:[],circuit:[],moments:[]},readings:{hooke:[],circuit:[],moments:[]},massKg:.1,momentMassKg:.1,rheostatOhm:5,switchClosed:true,repeat:0});
const load=()=>{try{const x=JSON.parse(localStorage.getItem(STORE));if(!x||!A.experiments[x.experiment]||!Array.isArray(x.bench)||!x.readings)return fresh();const base=fresh();if(!x.connections)x.connections=base.connections;if(!Array.isArray(x.connections.hooke)||!Array.isArray(x.connections.circuit)||!Array.isArray(x.connections.moments))x.connections=base.connections;if(!Array.isArray(x.readings.hooke)||!Array.isArray(x.readings.circuit)||!Array.isArray(x.readings.moments))x.readings=base.readings;const s0=Object.assign(base,x,{bench:x.bench.filter(id=>A.apparatus.some(a=>a.id===id))});s0.placements=P.sanitize(s0.placements,s0.bench);["hooke","circuit","moments"].forEach(k=>{s0.connections[k]=s0.connections[k].filter(c=>C.validConnection(c,s0.bench));});s0.massKg=Math.min(.25,Math.max(.05,Number(s0.massKg)||.1));s0.momentMassKg=Math.min(.25,Math.max(.05,Number(s0.momentMassKg)||.1));s0.rheostatOhm=Math.min(40,Math.max(0,Number(s0.rheostatOhm)||0));s0.switchClosed=!!s0.switchClosed;s0.repeat=Math.max(0,Number(s0.repeat)||0);return s0;}catch(e){return fresh();}};
let s=load();
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(s));}catch(e){}};
const exp=()=>A.experiments[s.experiment], rows=()=>s.readings[s.experiment], connectionRows=()=>s.connections[s.experiment], has=id=>s.bench.indexOf(id)>=0, setup=()=>{const base=C.inspect(exp(),s.bench,connectionRows());if(!base.ready)return base;const topology=s.experiment==="circuit"?T.validate({bench:s.bench,connections:connectionRows(),switchClosed:s.switchClosed}):s.experiment==="moments"?T.validateMoments({bench:s.bench,connections:connectionRows()}):T.validateHooke({bench:s.bench,connections:connectionRows()});return Object.assign({},base,{topology,ready:base.ready&&topology.setupReady});}, ready=()=>setup().ready, missing=()=>exp().required.filter(id=>!has(id)), item=id=>A.apparatus.find(a=>a.id===id);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function diagram(){
 if(s.experiment==="moments"){
  const last=rows().length?rows()[rows().length-1]:null, balance=last?last.balancePositionMm/1000:.659, x=55+balance*310;
  return "<svg viewBox='0 0 420 250' role='img' aria-label='Uniform metre rule balanced on a virtual knife edge'><path d='M55 176H365' stroke='#8fa7c1' stroke-width='5' stroke-linecap='round'/><path d='M"+x+" 176L"+(x-17)+" 211H"+(x+17)+"Z' fill='#6db9dc' stroke='#a8e4ff' stroke-width='2'/><rect x='55' y='159' width='310' height='15' rx='4' fill='#b6c9df' stroke='#e2efff'/><path d='M210 160V174' stroke='#263e5a' stroke-width='2'/><rect x='310' y='128' width='23' height='31' rx='4' fill='#d3a75f'/><path d='M321 159V164' stroke='#d3a75f' stroke-width='3'/><text x='321' y='116' text-anchor='middle' fill='#c5d7eb' font-size='11'>LOAD</text><text x='210' y='145' text-anchor='middle' fill='#a9c1d9' font-size='10'>RULE CENTRE</text><text x='"+x+"' y='230' text-anchor='middle' fill='#70d8ff' font-size='11'>BALANCE POINT</text><text x='28' y='245' fill='#7f98b5' font-size='10'>UNIFORM RULE · VIRTUAL MOMENTS BENCH</text></svg>";
 }
 if(s.experiment==="hooke"){
  const last=rows().length?rows()[rows().length-1]:null, y=last?118+Math.min(46,last.extensionMm*.75):118;
  let spring="";for(let i=0;i<7;i++){const a=52+i*(y-52)/7,b=52+(i+1)*(y-52)/7;spring+="<path d='M166 "+a+" L151 "+((a+b)/2)+" L166 "+b+"' fill='none' stroke='#70d8ff' stroke-width='3'/>";}
  return "<svg viewBox='0 0 420 250' role='img' aria-label='Virtual spring apparatus'><path d='M55 28V228 M55 28H205 M30 228H235 M55 46H166V52' stroke='#9bb2cc' stroke-width='7' fill='none' stroke-linecap='round'/>"+spring+"<path d='M166 "+y+"v13' stroke='#c1d2e6' stroke-width='3'/><rect x='145' y='"+(y+13)+"' width='42' height='26' rx='5' fill='#d5a85d'/><text x='166' y='"+(y+30)+"' text-anchor='middle' fill='#172334'>m</text><rect x='247' y='44' width='19' height='176' rx='3' fill='#d7e2ee'/><text x='278' y='66' fill='#a9c1d9' font-size='11'>mm scale</text><path d='M200 52V"+y+"' stroke='#6fd5fa' stroke-dasharray='4 4'/><text x='210' y='"+Math.max(80,y-5)+"' fill='#7edfff' font-size='11'>"+(last?last.extensionMm+" mm":"extension")+"</text><text x='28' y='245' fill='#7f98b5' font-size='10'>VIRTUAL MECHANICS BENCH</text></svg>";
 }
 return "<svg viewBox='0 0 420 250' role='img' aria-label='Low-voltage virtual series circuit'><path d='M82 58H146 M192 58H278 M324 58H350V198H82V58' fill='none' stroke='#77d8f5' stroke-width='3'/><circle cx='146' cy='58' r='4' fill='#e6f5ff'/><circle cx='192' cy='58' r='4' fill='#e6f5ff'/><path d='"+(s.switchClosed?"M150 55L188 55":"M150 55L180 38")+"' stroke='"+(s.switchClosed?"#63dba7":"#f4bd66")+"' stroke-width='3'/><text x='169' y='25' text-anchor='middle' fill='#a8bfd7'>SWITCH</text><rect x='278' y='45' width='46' height='26' rx='4' fill='#263e5a' stroke='#9ab0ca'/><text x='301' y='37' text-anchor='middle' fill='#a8bfd7'>RHEOSTAT</text><circle cx='216' cy='198' r='19' fill='#102c43' stroke='#73d5f5' stroke-width='2'/><text x='216' y='203' text-anchor='middle' fill='#dff8ff'>A</text><rect x='113' y='184' width='48' height='28' rx='4' fill='#263e5a' stroke='#9ab0ca'/><text x='137' y='174' text-anchor='middle' fill='#a8bfd7'>10 Ω</text><path d='M82 58V198 M70 116h24 M75 126h14' stroke='#77d8f5' stroke-width='3'/><text x='48' y='111' fill='#a8bfd7'>1.5 V</text><circle cx='216' cy='145' r='16' fill='#211c3b' stroke='#b58cff' stroke-width='2'/><text x='216' y='149' text-anchor='middle' fill='#e5dcff'>V</text><text x='28' y='245' fill='#7f98b5' font-size='10'>LOW-VOLTAGE VIRTUAL CIRCUIT</text></svg>";
}
function controls(){
 if(!ready())return "<div class='ol-locked'><b>Complete the apparatus setup</b><p>Measurement controls unlock only when the required apparatus and connections pass validation.</p></div>";
 if(s.experiment==="hooke")return "<label for='ol-mass'>Suspended mass <b id='ol-mass-value'>"+(s.massKg*1000).toFixed(0)+" g</b></label><input id='ol-mass' type='range' min='50' max='250' step='50' value='"+(s.massKg*1000)+"'><div class='ol-range-labels'><span>50 g</span><span>250 g</span></div><div class='ol-live-reading'><span>Applied force</span><b id='ol-force-live'>"+(s.massKg*M.G).toFixed(3)+" N</b><small>F = mg</small></div><button class='ol-primary' data-measure>Take extension reading →</button><p class='ol-muted'>Metre rule resolution: 1 mm. Repeat readings to observe reproducible reading scatter.</p>";
 if(s.experiment==="moments")return "<label for='ol-moment-mass'>Added mass <b id='ol-moment-mass-value'>"+(s.momentMassKg*1000).toFixed(0)+" g</b></label><input id='ol-moment-mass' type='range' min='50' max='250' step='50' value='"+(s.momentMassKg*1000)+"'><div class='ol-range-labels'><span>50 g</span><span>250 g</span></div><div class='ol-live-reading'><span>Model balance point</span><b id='ol-balance-live'>"+(M.momentsBalance({massKg:s.momentMassKg,topology:setup().topology}).measuredBalancePositionM*100).toFixed(1)+" cm</b><small>Metre rule resolution: 1 mm</small></div><button class='ol-primary' data-measure>Record balance-point reading →</button><p class='ol-muted'>The load is positioned at 0.850 m. Change the mass and repeat.</p>";
 const r=M.seriesCircuit({rheostatOhm:s.rheostatOhm,topology:setup().topology});
 return "<label for='ol-rheostat'>Rheostat resistance <b id='ol-rheostat-value'>"+s.rheostatOhm.toFixed(0)+" Ω</b></label><input id='ol-rheostat' type='range' min='0' max='40' step='1' value='"+s.rheostatOhm+"'><div class='ol-range-labels'><span>0 Ω</span><span>40 Ω</span></div><button class='ol-switch' data-toggle-switch>"+(s.switchClosed?"Switch closed":"Switch open")+"</button><div class='ol-meter-grid'><div class='ol-meter'><small>AMMETER</small><b id='ol-current-live'>"+(r.measuredCurrentA*1000).toFixed(1)+" mA</b></div><div class='ol-meter'><small>VOLTMETER</small><b id='ol-voltage-live'>"+r.measuredVoltageV.toFixed(3)+" V</b></div></div><button class='ol-primary' data-measure "+(s.switchClosed?"":"disabled")+">Record meter readings →</button><p class='ol-muted'>Voltmeter is across the fixed 10.0 Ω resistor. Displays use stated resolution.</p>";
}
function table(){
 if(!rows().length)return "<div class='ol-empty'>No readings yet. Complete the setup and take your first measurement.</div>";
 let head=s.experiment==="moments"?"<th>Reading</th><th>Added mass / g</th><th>Rule mass / g</th><th>Balance point / mm</th>":s.experiment==="hooke"?"<th>Reading</th><th>Mass / g</th><th>Force / N</th><th>Extension / mm</th>":"<th>Reading</th><th>Rheostat / Ω</th><th>Total R / Ω</th><th>Current / mA</th><th>Voltage / V</th>";
 let body=rows().map((r,i)=>s.experiment==="moments"?"<tr><td>"+(i+1)+"</td><td>"+r.massG.toFixed(0)+"</td><td>"+r.ruleMassG.toFixed(0)+"</td><td>"+r.balancePositionMm.toFixed(0)+"</td></tr>":s.experiment==="hooke"?"<tr><td>"+(i+1)+"</td><td>"+r.massG.toFixed(0)+"</td><td>"+r.forceN.toFixed(3)+"</td><td>"+r.extensionMm.toFixed(0)+"</td></tr>":"<tr><td>"+(i+1)+"</td><td>"+r.rheostatOhm.toFixed(0)+"</td><td>"+r.totalResistanceOhm.toFixed(2)+"</td><td>"+(r.currentA*1000).toFixed(1)+"</td><td>"+r.voltageV.toFixed(3)+"</td></tr>").join("");
 return "<div class='ol-table-scroll'><table class='ol-table'><thead><tr>"+head+"</tr></thead><tbody>"+body+"</tbody></table></div>";
}
function connectionPanel(){
 const options=C.endpointOptions(s.bench).map(x=>"<option value='"+esc(x.value)+"'>"+esc(item(x.value.split(".")[0]).name+" — "+x.label.split(" — ")[1])+"</option>").join("");
 const links=connectionRows().map((x,i)=>"<div class='ol-connection-row'><span>"+esc(item(x.from).name+" · "+C.endpointLabel(x.from,x.fromPort).split(" · ")[1])+"</span><b>↔</b><span>"+esc(item(x.to).name+" · "+C.endpointLabel(x.to,x.toPort).split(" · ")[1])+"</span><button data-remove-connection='"+i+"' aria-label='Remove connection'>×</button></div>").join("");
 return "<div class='ol-connection-builder'><b>Connect the apparatus</b><p>Choose compatible typed ports. Labels identify each connection point.</p>"+(s.bench.length<2?"<div class='ol-empty'>Add at least two apparatus items before connecting them.</div>":"<div class='ol-connect-controls'><select id='ol-from' aria-label='First apparatus'>"+options+"</select><span>to</span><select id='ol-to' aria-label='Second apparatus'>"+options+"</select><button data-connect>Add connection</button></div>")+(links?"<div class='ol-connections'>"+links+"</div>":"<div class='ol-muted'>No connections made yet.</div>")+"</div>";
}
function benchConnections(){
 const lines=connectionRows().map(x=>{
  const a=s.placements[x.from]||P.defaultPosition(Math.max(0,s.bench.indexOf(x.from)));
  const b=s.placements[x.to]||P.defaultPosition(Math.max(0,s.bench.indexOf(x.to)));
  const ap=G.portAnchor(x.from,x.fromPort),bp=G.portAnchor(x.to,x.toPort);
  const x1=a.x+ap.x*13,y1=a.y+ap.y*12,x2=b.x+bp.x*13,y2=b.y+bp.y*12,mx=(x1+x2)/2;
  return "<path d='M "+x1.toFixed(2)+" "+y1.toFixed(2)+" C "+mx.toFixed(2)+" "+y1.toFixed(2)+", "+mx.toFixed(2)+" "+y2.toFixed(2)+", "+x2.toFixed(2)+" "+y2.toFixed(2)+"' /><circle cx='"+x1.toFixed(2)+"' cy='"+y1.toFixed(2)+"' r='1.05'/><circle cx='"+x2.toFixed(2)+"' cy='"+y2.toFixed(2)+"' r='1.05'/>";
 }).join("");
 return "<svg class='ol-bench-wires' viewBox='0 0 100 100' preserveAspectRatio='none' aria-hidden='true'>"+lines+"</svg>";
}
function render(){
 const e=exp(),family=e.family.toLowerCase(),items=A.apparatus.filter(a=>a.tags.includes(family)),miss=missing(),st=setup();
 root.innerHTML="<div class='ol-intro'><div><div class='ol-kicker'>PHASE 4 · EXPERIMENTAL SANDBOX</div><h2>Build. Measure. Discover.</h2><p>Choose an investigation, assemble virtual apparatus, change a variable and collect your own measurements.</p></div><div class='ol-session'>LOCAL SESSION<br><b>Autosaved in this browser</b></div></div>"+
 "<div class='ol-experiment-switch'>"+Object.values(A.experiments).map(x=>"<button class='ol-experiment "+(x.id===s.experiment?"active":"")+"' data-experiment='"+x.id+"'><b>"+x.title+"</b><small>"+x.family+" investigation</small></button>").join("")+"</div>"+
 "<div class='ol-question'><span>INVESTIGATION QUESTION</span><b>"+esc(e.question)+"</b><small>"+esc(e.relationship)+"</small></div>"+
 "<div class='ol-workspace'><section class='ol-panel'><div class='ol-panel-head'><h3>01 / Apparatus library</h3><span>"+items.length+" ITEMS</span></div><div class='ol-equipment-list'>"+items.map(a=>"<article class='ol-equipment'><span class='ol-equipment-icon'>"+a.icon+"</span><div><b>"+esc(a.name)+"</b><small>"+esc(a.detail)+"</small></div><button data-add='"+a.id+"' "+(has(a.id)?"disabled":"")+">"+(has(a.id)?"Added":"Add +")+"</button></article>").join("")+"</div></section>"+
 "<section class='ol-panel'><div class='ol-panel-head'><h3>02 / Virtual workbench</h3><button class='ol-quiet-btn' data-clear-bench>Clear bench</button></div><div class='ol-bench-status "+(ready()?"ready":"waiting")+"'><b>"+(ready()?"✓ Setup complete":(!st.apparatusReady?"○ Apparatus incomplete":"○ Connections incomplete"))+"</b><small>"+(ready()?"All required apparatus relationships are valid.":(!st.apparatusReady?"Add: "+miss.map(id=>item(id).name).join(", "):"Connect: "+(st.missing.map(x=>x.label).join("; ")||((st.topology&&st.topology.reasons.join(" "))||"Review the required apparatus connections."))+(st.unexpected.length?". Remove invalid connections.":"")))+"</small></div><div class='ol-diagram-wrap'>"+diagram()+"</div><div class='ol-bench-stage' aria-label='Interactive virtual workbench'>"+benchConnections()+(s.bench.length?s.bench.map(id=>{const p=s.placements[id]||P.defaultPosition(0);return "<article class='ol-place-item' data-place='"+id+"' style='left:"+p.x+"%;top:"+p.y+"%;transform:translate(-50%,-50%);--turn:"+p.rotation+"deg'><button class='ol-drag-handle' data-drag-handle='"+id+"' aria-label='Move "+esc(item(id).name)+"; use arrow keys to reposition'>⠿ <span>"+esc(item(id).name)+"</span></button><div class='ol-place-icon'>"+item(id).icon+"</div><div class='ol-place-actions'><button data-rotate='"+id+"' aria-label='Rotate "+esc(item(id).name)+"'>↻</button><button data-remove='"+id+"' aria-label='Remove "+esc(item(id).name)+"'>×</button></div></article>";}).join(""):"<div class='ol-empty ol-stage-empty'>Add apparatus from the library. Drag items to arrange your virtual bench.</div>")+"</div>"+connectionPanel()+"</section>"+
 "<section class='ol-panel'><div class='ol-panel-head'><h3>03 / Experiment controls</h3><span>LIVE MODEL</span></div>"+controls()+"<div class='ol-model-note'><b>Model and assumptions</b><p>"+esc(e.modelNotes)+"</p></div></section></div>"+
 "<section class='ol-panel ol-results'><div class='ol-panel-head'><h3>04 / Results notebook</h3><div><button class='ol-quiet-btn' data-csv "+(rows().length?"":"disabled")+">Export CSV</button> <button class='ol-quiet-btn' data-json>Export JSON</button> <button class='ol-quiet-btn' data-clear-readings "+(rows().length?"":"disabled")+">Clear</button></div></div>"+table()+"</section>"+
 "<div class='ol-footnote'><b>Virtual learning environment</b><span>Simulations support practical-skills practice but do not replace supervised laboratory work. Diagrams are not instructions for assembling physical equipment.</span></div><p id='ol-feedback' class='ol-feedback' role='status' aria-live='polite'></p>";
}
function note(t){const x=$("#ol-feedback");if(x)x.textContent=t;}
function download(name,type,text){const u=URL.createObjectURL(new Blob([text],{type:type})),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function measure(){
 if(!ready())return;
 if(s.experiment==="moments"){const r=M.momentsBalance({massKg:s.momentMassKg,repeat:s.repeat++,topology:setup().topology});rows().push({massG:s.momentMassKg*1000,ruleMassG:r.ruleMassKg*1000,balancePositionMm:r.measuredBalancePositionMm,idealBalancePositionMm:r.idealBalancePositionM*1000,loadPositionM:r.loadPositionM});}
 else if(s.experiment==="hooke"){const r=M.hookeLaw({massKg:s.massKg,springConstant:25,repeat:s.repeat++,topology:setup().topology});rows().push({massG:s.massKg*1000,forceN:r.forceN,extensionMm:r.measuredExtensionMm,repeat:r.repeat});}
 else{const r=M.seriesCircuit({rheostatOhm:s.rheostatOhm,closed:s.switchClosed,topology:setup().topology});if(!r.closed)return;rows().push({rheostatOhm:s.rheostatOhm,totalResistanceOhm:r.totalResistanceOhm,currentA:r.measuredCurrentA,voltageV:r.measuredVoltageV});}
 save();render();note(s.experiment==="hooke"?"Reading recorded. Change the mass and repeat.":s.experiment==="moments"?"Balance-point reading recorded. Change the mass and repeat.":"Meter readings recorded. Change resistance and repeat.");
}
let activeDrag=null;
root.addEventListener("pointerdown",e=>{
 const handle=e.target.closest("[data-drag-handle]");if(!handle)return;
 const stage=handle.closest(".ol-bench-stage"),card=handle.closest("[data-place]");if(!stage||!card)return;
 const rect=stage.getBoundingClientRect(),id=handle.dataset.dragHandle;
 activeDrag={id,pointerId:e.pointerId,rect,card,cardRect:card.getBoundingClientRect(),stage};
 try{handle.setPointerCapture(e.pointerId);}catch(err){}
 e.preventDefault();
});
root.addEventListener("pointermove",e=>{
 if(!activeDrag||e.pointerId!==activeDrag.pointerId)return;
 const x=Math.max(20,Math.min(80,(e.clientX-activeDrag.rect.left)/activeDrag.rect.width*100));
 const y=Math.max(15,Math.min(85,(e.clientY-activeDrag.rect.top)/activeDrag.rect.height*100));
 activeDrag.card.style.left=x+"%";activeDrag.card.style.top=y+"%";
});
root.addEventListener("pointerup",e=>{
 if(!activeDrag||e.pointerId!==activeDrag.pointerId)return;
 const x=(parseFloat(activeDrag.card.style.left)||P.defaultPosition(0).x),y=(parseFloat(activeDrag.card.style.top)||P.defaultPosition(0).y);
 s.placements=P.moveSafe(s.placements,activeDrag.id,x,y,s.bench,activeDrag.rect.width,activeDrag.rect.height,activeDrag.cardRect.width,activeDrag.cardRect.height);activeDrag=null;save();render();
});
root.addEventListener("pointercancel",()=>{if(activeDrag){activeDrag=null;render();}});
root.addEventListener("keydown",e=>{
 const handle=e.target.closest("[data-drag-handle]");if(!handle)return;
 const id=handle.dataset.dragHandle,p=s.placements[id]||P.defaultPosition(0),stage=handle.closest(".ol-bench-stage"),card=handle.closest("[data-place]"),rect=stage?stage.getBoundingClientRect():{width:400,height:330},cardRect=card?card.getBoundingClientRect():{width:92,height:90};let x=p.x,y=p.y;
 if(e.key==="ArrowLeft")x-=5;else if(e.key==="ArrowRight")x+=5;else if(e.key==="ArrowUp")y-=5;else if(e.key==="ArrowDown")y+=5;else return;
 e.preventDefault();s.placements=P.moveSafe(s.placements,id,x,y,s.bench,rect.width,rect.height,cardRect.width,cardRect.height);save();render();
 const next=root.querySelector("[data-drag-handle='"+id+"']");if(next)next.focus();
});
root.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.experiment){s.experiment=b.dataset.experiment;s.bench=[];s.placements={};s.connections[s.experiment]=[];save();render();}
 else if(b.dataset.add){if(!has(b.dataset.add)){s.bench.push(b.dataset.add);s.placements=P.add(s.placements,b.dataset.add,s.bench.length-1);}save();render();}
 else if(b.dataset.remove){s.bench=s.bench.filter(x=>x!==b.dataset.remove);s.placements=P.remove(s.placements,b.dataset.remove);s.connections[s.experiment]=connectionRows().filter(x=>x.from!==b.dataset.remove&&x.to!==b.dataset.remove);save();render();}
 else if(b.dataset.rotate){s.placements=P.rotate(s.placements,b.dataset.rotate);save();render();}
 else if(b.dataset.removeConnection!==undefined){s.connections[s.experiment]=C.remove(connectionRows(),Number(b.dataset.removeConnection));save();render();}
 else if(b.hasAttribute("data-clear-bench")){s.bench=[];s.placements={};s.connections[s.experiment]=[];save();render();}
 else if(b.hasAttribute("data-connect")){try{const from=$("#ol-from").value,to=$("#ol-to").value;s.connections[s.experiment]=C.add(connectionRows(),from,to);save();render();note("Connection added. Complete the required relationships to unlock measurements.");}catch(err){note(err.message);}}
 else if(b.hasAttribute("data-measure"))measure();
 else if(b.hasAttribute("data-toggle-switch")){s.switchClosed=!s.switchClosed;save();render();}
 else if(b.hasAttribute("data-clear-readings")){s.readings[s.experiment]=[];save();render();}
 else if(b.hasAttribute("data-csv")){const r=rows();let lines;if(s.experiment==="moments")lines=["reading,added_mass_g,rule_mass_g,balance_position_mm,load_position_m",...r.map((x,i)=>[i+1,x.massG,x.ruleMassG,x.balancePositionMm,x.loadPositionM].join(","))];else if(s.experiment==="moments")lines=["reading,added_mass_g,rule_mass_g,balance_position_mm,load_position_m",...r.map((x,i)=>[i+1,x.massG,x.ruleMassG,x.balancePositionMm,x.loadPositionM].join(","))];else if(s.experiment==="hooke")lines=["reading,mass_g,force_N,extension_mm",...r.map((x,i)=>[i+1,x.massG,x.forceN,x.extensionMm].join(","))];else lines=["reading,rheostat_ohm,total_resistance_ohm,current_A,voltage_V",...r.map((x,i)=>[i+1,x.rheostatOhm,x.totalResistanceOhm,x.currentA,x.voltageV].join(","))];download("studyhub-open-lab-"+s.experiment+".csv","text/csv",lines.join("\n"));}
 else if(b.hasAttribute("data-json"))download("studyhub-open-lab-session.json","application/json",JSON.stringify({product:"StudyHub Open Laboratory",version:1,session:s},null,2));
});
root.addEventListener("input",e=>{
 if(e.target.id==="ol-moment-mass"){s.momentMassKg=Number(e.target.value)/1000;const v=$("#ol-moment-mass-value"),b=$("#ol-balance-live");const r=M.momentsBalance({massKg:s.momentMassKg,topology:setup().topology});if(v)v.textContent=e.target.value+" g";if(b)b.textContent=(r.measuredBalancePositionM*100).toFixed(1)+" cm";save();}
 if(e.target.id==="ol-mass"){s.massKg=Number(e.target.value)/1000;const v=$("#ol-mass-value"),f=$("#ol-force-live");if(v)v.textContent=e.target.value+" g";if(f)f.textContent=(s.massKg*M.G).toFixed(3)+" N";save();}
 if(e.target.id==="ol-rheostat"){s.rheostatOhm=Number(e.target.value);const v=$("#ol-rheostat-value"),m=M.seriesCircuit({rheostatOhm:s.rheostatOhm,closed:s.switchClosed}),a=$("#ol-current-live"),z=$("#ol-voltage-live");if(v)v.textContent=e.target.value+" Ω";if(a)a.textContent=(m.measuredCurrentA*1000).toFixed(1)+" mA";if(z)z.textContent=m.measuredVoltageV.toFixed(3)+" V";save();}
});
render();
window.StudyHubOpenLab=Object.freeze({getState:()=>JSON.parse(JSON.stringify(s)),reset:()=>{s=fresh();save();render();}});
})();