(() => {
"use strict";
const KEY="studyhub.physics.p3.springlab.v1";
const MODEL=window.SpringOscillationModel, K=MODEL.SPRING_CONSTANT_N_PER_M, masses=MODEL.MASSES_KG;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fresh=()=>({readings:{},plottedMasses:[],gradientAnswer:"",springConstantAnswer:"",uncertaintyAnswer:"",conclusionText:"",evaluationChoice:"",gradientChecked:false,kChecked:false,uncertaintyChecked:false,conclusionReviewed:false,evaluationChecked:false});
const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));if(!x||!x.readings)return fresh();if(!Array.isArray(x.plottedMasses))x.plottedMasses=[];return x}catch{return fresh()}};
let state=load(),stage="setup",lastReading=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const fmt=(v,d=3)=>Number(v).toFixed(d);
const rows=()=>masses.map((m,i)=>({m,index:i,values:state.readings[m]||[]}));
const allCollected=()=>rows().every(r=>r.values.length===3);
const countReadings=()=>rows().reduce((a,r)=>a+r.values.length,0);
const processed=()=>MODEL.processReadings(state.readings).map(p=>({m:p.mass,values:p.readings,mean:p.meanTime,T:p.period,T2:p.periodSquared,deltaT10:p.halfRangeTime,deltaT:p.periodUncertainty,deltaT2:p.periodSquaredUncertainty,percentageT2:p.percentagePeriodSquaredUncertainty}));
const regression=()=>{const d=processed();return MODEL.linearFit(d.map(p=>({x:p.m,y:p.T2}))) };
function showStage(id){stage=id;$$(".lab-stage").forEach(s=>s.classList.toggle("active",s.id==="stage-"+id));$$(".step").forEach(b=>{b.classList.toggle("active",b.dataset.step===id);b.classList.toggle("done",stageOrder.indexOf(b.dataset.step)<stageOrder.indexOf(id))});window.scrollTo({top:0,behavior:"smooth"});if(id==="process")renderProcessed();if(id==="graph")renderGraph();if(id==="conclude")renderCompletion()}
const stageOrder=["setup","collect","process","graph","conclude"];
function renderRaw(){const body=$("#raw-table");body.innerHTML=rows().map(r=>{const v=[0,1,2].map(i=>r.values[i]===undefined?"—":fmt(r.values[i],2));const complete=r.values.length===3;return`<tr><td>${fmt(r.m,3)}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td><td class="${complete?"status":"pending"}">${complete?"COMPLETE":r.values.length+"/3"}</td></tr>`}).join("");const n=countReadings();$("#reading-count").textContent=n+" / 15 readings";$("#collect-status").textContent=n+"/15";$("#to-process").disabled=!allCollected();$("#collect-hint").textContent=allCollected()?"All readings recorded. Continue to process your results.":`You have recorded ${n} of 15 readings. Complete all three repeats for each mass.`;renderRepeatTrack()}
function renderRepeatTrack(){const m=$("#mass-select").value,arr=state.readings[m]||[];$("#repeat-track").innerHTML=[0,1,2].map(i=>`<i class="${i<arr.length?"filled":""}"></i>`).join("");$("#repeat-label").textContent=arr.length>=3?"All repeats recorded":`Repeat ${arr.length+1} of 3`;$("#take-reading").disabled=arr.length>=3}
function collect(){const m=Number($("#mass-select").value),arr=state.readings[m]||[];if(arr.length>=3)return;const reading=MODEL.readingFor(m,arr.length);arr.push(reading);state.readings[m]=arr;lastReading=reading;save();$("#time-display").innerHTML=fmt(reading,2)+' <em>s</em>';$("#reading-feedback").textContent=`Reading ${arr.length} recorded for ${Math.round(m*1000)} g: ${fmt(reading,2)} s for 10 oscillations.`;renderRaw();if(allCollected())$("#reading-feedback").textContent+=" All 15 readings are complete."}
function renderProcessed(){const d=processed();$("#processed-table").innerHTML=d.map(p=>`<tr><td>${fmt(p.m,3)}</td><td>${fmt(p.mean,2)}</td><td>${fmt(p.deltaT10,3)}</td><td>${fmt(p.T,3)}</td><td>${fmt(p.deltaT,4)}</td><td>${fmt(p.T2,4)}</td></tr>`).join("")}
function graphSvg(){
 const d=processed(),fit=regression(),plotted=state.plottedMasses||[],complete=plotted.length===masses.length;
 if(d.length<2)return '<p class="helper">Collect all readings to generate your graph.</p>';
 const W=760,H=410,L=83,R=28,T=24,B=67,gw=W-L-R,gh=H-T-B,xmax=.275,ymax=Math.max(...d.map(p=>p.T2))*1.15;
 const px=x=>L+x/xmax*gw,py=y=>T+gh-y/ymax*gh;
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Interactive graph plotting area for squared period against suspended mass"><rect x="0" y="0" width="'+W+'" height="'+H+'" rx="9" fill="#081727"/>';
 for(let i=0;i<=5;i++){
  const x=i*xmax/5,y=i*ymax/5,X=px(x),Y=py(y);
  s+='<path d="M'+X+' '+T+' V'+(T+gh)+' M'+L+' '+Y+' H'+(L+gw)+'" stroke="#203750" stroke-width="1"/><text x="'+X+'" y="'+(T+gh+22)+'" fill="#93a9c2" font-size="11" text-anchor="middle" font-family="DM Mono">'+x.toFixed(2)+'</text><text x="'+(L-12)+'" y="'+(Y+4)+'" fill="#93a9c2" font-size="11" text-anchor="end" font-family="DM Mono">'+y.toFixed(2)+'</text>';
 }
 s+='<path d="M'+L+' '+T+' V'+(T+gh)+' H'+(L+gw)+'" fill="none" stroke="#b8c9dd" stroke-width="2"/><rect id="plot-hit" x="'+L+'" y="'+T+'" width="'+gw+'" height="'+gh+'" fill="transparent" style="cursor:crosshair" pointer-events="all"/>';
 if(complete)s+='<path d="M'+px(0)+' '+py(fit.intercept)+' L'+px(xmax)+' '+py(fit.gradient*xmax+fit.intercept)+'" stroke="#a18cff" stroke-width="2.5" fill="none" pointer-events="none"/>';
 for(const p of d.filter(p=>plotted.includes(p.m)))s+='<circle cx="'+px(p.m)+'" cy="'+py(p.T2)+'" r="6" fill="#43c9f5" stroke="#e4f8ff" stroke-width="1.5" pointer-events="none"><title>m='+p.m.toFixed(3)+' kg, T²='+p.T2.toFixed(4)+' s²</title></circle>';
 s+='<text x="'+(L+gw/2)+'" y="'+(H-12)+'" fill="#c1d2e6" font-size="13" text-anchor="middle" font-family="DM Sans">Suspended mass, m / kg</text><text x="20" y="'+(T+gh/2)+'" fill="#c1d2e6" font-size="13" text-anchor="middle" transform="rotate(-90 20 '+(T+gh/2)+')" font-family="DM Sans">Squared period, T² / s²</text></svg>';
 return s;
}
function renderGraph(){
 const f=regression(),complete=(state.plottedMasses||[]).length===masses.length;
 $("#graph-holder").innerHTML=graphSvg();
 $("#plot-progress").textContent=(state.plottedMasses||[]).length+" / 5 points plotted";
 const select=$("#plot-mass-select"),available=masses.filter(m=>!state.plottedMasses.includes(m));
 select.innerHTML=masses.map(m=>'<option value="'+m+'" '+(state.plottedMasses.includes(m)?"disabled":"")+'>'+m.toFixed(3)+' kg '+(state.plottedMasses.includes(m)?"· plotted":"")+'</option>').join("");
 if(available.length)select.value=String(available[0]);
 select.disabled=complete;
 $("#fit-gradient").textContent=complete?fmt(f.gradient,3):"—";
 $("#fit-intercept").textContent=complete?fmt(f.intercept,4):"—";
 $("#check-gradient").disabled=!complete;
 $("#check-k").disabled=!state.gradientChecked;
 const hit=$("#plot-hit");if(hit)hit.addEventListener("click",plotPoint);
}
function plotPoint(event){
 const mass=Number($("#plot-mass-select").value);
 if(state.plottedMasses.includes(mass))return;
 const row=processed().find(p=>p.m===mass),hit=event.currentTarget,box=hit.getBoundingClientRect();
 const d=processed(),xmax=.275,ymax=Math.max(...d.map(p=>p.T2))*1.15;
 const x=(event.clientX-box.left)/box.width*xmax,y=(1-(event.clientY-box.top)/box.height)*ymax;
 const xTolerance=xmax*12/box.width,yTolerance=ymax*12/box.height;
 const xOk=Math.abs(x-mass)<=xTolerance,yOk=Math.abs(y-row.T2)<=yTolerance,accepted=MODEL.plotPointMatches(mass,row.T2,x,y,xTolerance,yTolerance);
 if(accepted){
  state.plottedMasses.push(mass);state.gradientChecked=false;state.kChecked=false;save();
  feedback("#plot-feedback","Correct point for "+mass.toFixed(3)+" kg. "+state.plottedMasses.length+" of 5 points plotted.",true);
  renderGraph();renderCompletion();
 }else{
  const reasons=[];if(!xOk)reasons.push("Check the horizontal position for the selected mass.");if(!yOk)reasons.push("Check the vertical position using the T² value in your processed table.");
  feedback("#plot-feedback",reasons.join(" "),false);
 }
}
function feedback(id,msg,good){const el=$(id);el.textContent=msg;el.className="feedback show "+(good?"good":"try")}
function checkGradient(){state.gradientAnswer=$("#gradient-answer").value;const f=regression(),v=Number(state.gradientAnswer);if((state.plottedMasses||[]).length!==masses.length){feedback("#gradient-feedback","Plot all five data points on the graph before estimating the gradient.",false);return}if(!f||!Number.isFinite(v)){feedback("#gradient-feedback","Enter a numerical gradient after plotting all five points.",false);return}const err=Math.abs(v-f.gradient)/Math.abs(f.gradient);const ok=err<=.06;state.gradientChecked=ok;save();feedback("#gradient-feedback",ok?`Correct. Your value is within 6% of the best-fit gradient (${fmt(f.gradient,3)} s² kg⁻¹). Use well-separated points on the line and show your subtraction.`:`Not quite. The best-fit gradient is approximately ${fmt(f.gradient,3)} s² kg⁻¹. Use ΔT² / Δm with two well-separated points on the line.`,ok);renderGraph();renderCompletion()}
function checkK(){state.springConstantAnswer=$("#spring-constant-answer").value;const f=regression(),v=Number(state.springConstantAnswer);if(!state.gradientChecked){feedback("#k-feedback","Check your graph gradient first, then calculate the spring constant.",false);return}if(!f||!Number.isFinite(v)||v<=0){feedback("#k-feedback","Enter a positive calculated spring constant.",false);return}const expected=4*Math.PI*Math.PI/f.gradient,err=Math.abs(v-expected)/expected,ok=err<=.07;state.kChecked=ok;save();feedback("#k-feedback",ok?`Correct. k = 4π² / gradient ≈ ${fmt(expected,2)} N m⁻¹. Your answer is within 7%.`:`Check the rearrangement: k = 4π² / gradient. Using the fitted gradient gives approximately ${fmt(expected,2)} N m⁻¹.`,ok);renderCompletion()}
function checkUncertainty(){state.uncertaintyAnswer=$("#uncertainty-answer").value;const p=processed().find(row=>row.m===0.15),v=Number(state.uncertaintyAnswer);if(state.uncertaintyAnswer.trim()===""||!Number.isFinite(v)){feedback("#uncertainty-feedback","Enter your percentage uncertainty as a number.",false);return}const expected=p.percentageT2,ok=Math.abs(v-expected)<=0.15;state.uncertaintyChecked=ok;save();feedback("#uncertainty-feedback",ok?`Correct. For 0.150 kg, Δt₁₀ = 0.025 s, ΔT = 0.0025 s and percentage uncertainty in T² ≈ ${fmt(expected,2)}%. This uses the first-order rule 2(ΔT/T) × 100%.`:`Recheck the propagation: ΔT = Δt₁₀/10, then percentage uncertainty in T² ≈ 2(ΔT/T) × 100%. The expected value is about ${fmt(expected,2)}%.`,ok);renderCompletion()}
function reviewConclusion(){state.conclusionText=$("#conclusion-answer").value;const v=state.conclusionText.trim().toLowerCase();const hasGraph=/straight|linear|line/.test(v),hasVars=/mass|m\b/.test(v)&&(/period|t²|period squared/.test(v)),hasEvidence=/increas|proportional|gradient|data|graph|value/.test(v),limited=/range|measured|investigat|tested/.test(v);const score=[hasGraph,hasVars,hasEvidence,limited].filter(Boolean).length;state.conclusionReviewed=score>=3;save();feedback("#conclusion-feedback",`Indicative checklist: ${score}/4 features found. Include the graph form, name both quantities, support the trend with evidence, and limit your claim to the range investigated. This is guidance, not examiner-equivalent marking.`,score>=3);renderCompletion()}
function checkEvaluation(){state.evaluationChoice=$("#evaluation-answer").value;const ok=state.evaluationChoice==="a";state.evaluationChecked=ok;save();feedback("#evaluation-feedback",ok?"Correct. The limitation identifies reaction time; the improvement changes the timing method and uses repeats to improve the period estimate.":"A strong evaluation links a real limitation to a specific improvement that directly reduces its effect.",ok);renderCompletion()}
function renderCompletion(){const checks=[["15 raw readings",allCollected()],["Processed results table",allCollected()],["Five graph points plotted",(state.plottedMasses||[]).length===masses.length],["Graph and best-fit line",(state.plottedMasses||[]).length===masses.length],["Gradient checked",state.gradientChecked],["Spring constant checked",state.kChecked],["Uncertainty estimate checked",state.uncertaintyChecked],["Conclusion reviewed",state.conclusionReviewed],["Evaluation checked",state.evaluationChecked]];$("#completion-list").innerHTML=checks.map(([t,ok])=>`<div class="${ok?"done":""}"><i>${ok?"✓":"○"}</i>${t}</div>`).join("");const n=checks.filter(x=>x[1]).length;$("#completion-title").textContent=n===checks.length?"Investigation completed":"Investigation in progress";$("#completion-copy").textContent=`${n} of ${checks.length} investigation checkpoints completed. Your lab record is saved in this browser.`}
function exportCsv(){if(!allCollected())return;const lines=[["Mass / kg","t10 repeat 1 / s","t10 repeat 2 / s","t10 repeat 3 / s","Mean t10 / s","Half-range Δt10 / s","Period T / s","ΔT / s","T squared / s squared","Δ(T squared) / s squared","Percentage uncertainty in T squared / %"].join(",")];for(const p of processed())lines.push([p.m,...p.values,p.mean,p.deltaT10,p.T,p.deltaT,p.T2,p.deltaT2,p.percentageT2].map(x=>Number(x).toFixed(5)).join(","));download(lines.join("\n"),"studyhub-spring-oscillation-results.csv","text/csv")}
function download(text,name,type){const a=document.createElement("a"),u=URL.createObjectURL(new Blob([text],{type}));a.href=u;a.download=name;a.click();URL.revokeObjectURL(u)}
function exportLab(){const payload={experiment:"StudyHub Spring Oscillations",version:1,model:{springConstant_N_per_m:K,period:"T=2π√(m/k)",timedOscillations:10,stopwatchResolution_s:.01,deterministicOffsets_s:MODEL.OFFSETS_SECONDS},readings:state.readings,plottedMasses:state.plottedMasses,processed:processed(),analysis:{bestFit:regression(),gradientChecked:state.gradientChecked,springConstantChecked:state.kChecked,uncertaintyAnswer:state.uncertaintyAnswer,uncertaintyChecked:state.uncertaintyChecked,conclusionText:state.conclusionText,evaluationChoice:state.evaluationChoice,conclusionReviewed:state.conclusionReviewed,evaluationChecked:state.evaluationChecked},exportedAt:new Date().toISOString()};download(JSON.stringify(payload,null,2),"studyhub-spring-oscillation-lab-record.json","application/json")}
$("#gradient-answer").value=state.gradientAnswer||"";$("#spring-constant-answer").value=state.springConstantAnswer||"";$("#uncertainty-answer").value=state.uncertaintyAnswer||"";$("#conclusion-answer").value=state.conclusionText||"";$("#evaluation-answer").value=state.evaluationChoice||"";
$("#gradient-answer").addEventListener("input",()=>{state.gradientAnswer=$("#gradient-answer").value;state.gradientChecked=false;state.kChecked=false;save();if(stage==="graph")renderGraph();renderCompletion()});
$("#spring-constant-answer").addEventListener("input",()=>{state.springConstantAnswer=$("#spring-constant-answer").value;state.kChecked=false;save();renderCompletion()});
$("#uncertainty-answer").addEventListener("input",()=>{state.uncertaintyAnswer=$("#uncertainty-answer").value;state.uncertaintyChecked=false;save();renderCompletion()});
$("#conclusion-answer").addEventListener("input",()=>{state.conclusionText=$("#conclusion-answer").value;state.conclusionReviewed=false;save();renderCompletion()});
$("#evaluation-answer").addEventListener("change",()=>{state.evaluationChoice=$("#evaluation-answer").value;state.evaluationChecked=false;save();renderCompletion()});
$("#mass-select").addEventListener("change",()=>{$("#mass-visual-label").textContent=Math.round(Number($("#mass-select").value)*1000)+" g";$("#time-display").innerHTML="—.—— <em>s</em>";$("#reading-feedback").textContent="Mass selected. Take the next repeat reading.";renderRepeatTrack()});
$("#take-reading").addEventListener("click",collect);
$("#to-process").addEventListener("click",()=>showStage("process"));
$("#reset-run").addEventListener("click",()=>{if(!confirm("Reset all readings and analysis for this spring experiment?"))return;state=fresh();lastReading=null;save();$("#time-display").innerHTML="—.—— <em>s</em>";$("#reading-feedback").textContent="Experiment reset. Begin collecting readings.";$("#gradient-answer").value="";$("#spring-constant-answer").value="";$("#uncertainty-answer").value="";$("#conclusion-answer").value="";$("#evaluation-answer").value="";["#gradient-feedback","#k-feedback","#uncertainty-feedback","#conclusion-feedback","#evaluation-feedback"].forEach(id=>$(id).className="feedback");renderRaw();renderProcessed();renderCompletion();showStage("collect")});
$("#download-csv").addEventListener("click",exportCsv);$("#check-gradient").addEventListener("click",checkGradient);$("#check-k").addEventListener("click",checkK);$("#check-uncertainty").addEventListener("click",checkUncertainty);$("#review-conclusion").addEventListener("click",reviewConclusion);$("#check-evaluation").addEventListener("click",checkEvaluation);$("#export-lab").addEventListener("click",exportLab);
document.addEventListener("click",e=>{const step=e.target.closest("[data-step]");if(step){const target=step.dataset.step;if(target==="process"||target==="graph"||target==="conclude"){if(!allCollected()){alert("Complete all 15 readings first.");return}}showStage(target);return}const next=e.target.closest("[data-next]");if(next){const target=next.dataset.next;if(target!=="collect"&&!allCollected()){alert("Complete all 15 readings first.");return}showStage(target);return}const prev=e.target.closest("[data-prev]");if(prev)showStage(prev.dataset.prev)});
$("#mass-visual-label").textContent="50 g";renderRaw();renderProcessed();renderCompletion();
})();