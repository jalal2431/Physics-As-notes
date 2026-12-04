(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');return v==null?fallback:v;}catch(e){return fallback;}};
const put=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch(e){}};
const STATUS=[['none','Not started'],['learning','In progress'],['practised','Practised'],['done','Completed'],['revise','Needs revision']];
const SECTIONS=[
{id:'p2s9',n:9,title:'Algorithm Design and Problem-solving',href:'section-9.html',anchor:'11-original-exam-style-practice',desc:'Analyse a problem, identify the essential information, design an algorithm and express it using structured English, flowcharts and pseudocode.',outcomes:[
'Explain abstraction and create an abstract model for a stated purpose.',
'Decompose a problem into manageable sub-problems.',
'Explain what an algorithm is and describe a solution as ordered steps.',
'Choose meaningful identifiers and construct identifier tables.',
'Identify inputs, processing and outputs in a problem.',
'Use sequence, selection and iteration in an algorithm.',
'Document algorithms using structured English.',
'Construct and interpret flowcharts, including decisions and loops.',
'Write pseudocode and translate between representations.',
'Use stepwise refinement to develop a detailed solution.',
'Construct and interpret Boolean logic statements.'
],tools:['flowchart-studio']},
{id:'p2s10',n:10,title:'Data Types and Structures',href:'section-10.html',anchor:'13-original-exam-style-practice',desc:'Choose suitable data types, organise related information in records, process arrays, sort and search data, use text files and understand abstract data types.',outcomes:[
'Select suitable scalar data types for a problem.',
'Define records and access their fields, including arrays of records.',
'Explain ARRAY and FILE terminology and the stated syntax boundaries.',
'Explain array indexes, lower bounds, upper bounds and element counts.',
'Declare, initialise, access and process one-dimensional and two-dimensional arrays.',
'Trace and write a bubble sort, including paired data.',
'Trace and write a linear search, including not-found cases.',
'Explain and use text files, including READ, WRITE, APPEND and EOF.',
'Explain stacks, queues and linked lists, their operations and array implementations.'
],tools:['array-inspector','bubble-sort-stepper']},
{id:'p2s11',n:11,title:'Programming',href:'section-11.html',anchor:'15-original-exam-style-practice',desc:'Write accurate Cambridge pseudocode using declarations, expressions, input/output, selection, iteration, procedures, functions and parameter passing.',outcomes:[
'Declare variables and constants and use assignment statements.',
'Construct and evaluate arithmetic, relational and logical expressions.',
'Use INPUT and OUTPUT correctly.',
'Read and apply built-in and examination Insert functions.',
'Use IF, ELSE and nested IF selection.',
'Use CASE selection, including OTHERWISE and ranges.',
'Use FOR, REPEAT and WHILE loops correctly.',
'Choose and justify an appropriate loop.',
'Define and call procedures and functions.',
'Explain parameters, arguments, return values, BYVAL and BYREF.',
'Write clear, efficient and structured pseudocode.'
],tools:['pseudocode-checker']},
{id:'p2s12',n:12,title:'Software Development',href:'section-12.html',anchor:'12-original-exam-style-practice',desc:'Understand development life cycles, design models, structure charts, state-transition diagrams, testing, debugging and maintenance.',outcomes:[
'Explain the purpose and stages of a program development life cycle.',
'Compare Waterfall, Iterative and RAD models and select a suitable model.',
'Interpret and construct structure charts, including parameters and repetition.',
'Interpret and construct state-transition diagrams.',
'Identify syntax, logic and run-time errors and explain debugging.',
'Compare white-box, black-box, integration, alpha, beta and acceptance testing.',
'Explain the purpose and contents of a test strategy and test plan.',
'Choose normal, abnormal and extreme test data for stated validation rules.',
'Explain corrective, adaptive and perfective maintenance and regression testing.',
'Explain how test and debugging activities expose and help avoid faults.'
],tools:['test-data-explorer'],draft:true}
];
const TOOL_NAMES={'flowchart-studio':'Flowchart studio','array-inspector':'Array inspector','bubble-sort-stepper':'Bubble sort stepper'};
const read=()=>get('cs-sec',{}),used=()=>get('cs-sim',{}),statuses=()=>get('cs-lo',{});
function stateFor(id){const a=statuses()[id]||[];return a;}
function doneCount(s){return (stateFor(s.id).filter(x=>x==='done').length);}
function markRead(id,section){const o=read();o[id]=Array.isArray(o[id])?o[id]:[];if(!o[id].includes(section))o[id].push(section);put('cs-sec',o);renderStats();renderCards();renderProgress();}
function markTool(id,tool){const o=used();o[id]=Array.isArray(o[id])?o[id]:[];if(!o[id].includes(tool))o[id].push(tool);put('cs-sim',o);renderStats();renderCards();renderProgress();}
function setStatus(id,index,value){const o=statuses();o[id]=Array.isArray(o[id])?o[id]:[];o[id][index]=value;put('cs-lo',o);renderStats();renderCards();renderRevision();renderProgress();}
function progress(s){const done=doneCount(s);return {done,total:s.outcomes.length,pct:Math.round(done/s.outcomes.length*100)};}
function renderStats(){
 const total=SECTIONS.reduce((n,s)=>n+s.outcomes.length,0),done=SECTIONS.reduce((n,s)=>n+doneCount(s),0),readN=SECTIONS.filter(s=>(read()[s.id]||[]).length>0).length,usedN=SECTIONS.reduce((n,s)=>n+(used()[s.id]||[]).length,0);
 $('p2-stats').innerHTML=[[Math.round(done/total*100)+'%','Syllabus outcomes completed'],[done+' / '+total,'Learning outcomes completed'],[readN+' / 4','Sections opened'],[usedN+' / 5','Interactive tools used']].map(x=>'<div class="stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
}
function renderCards(){
 $('p2-cards').innerHTML=SECTIONS.map(s=>{const p=progress(s),r=(read()[s.id]||[]).length,u=(used()[s.id]||[]).length;
 return '<article class="card" data-section-card="'+s.id+'"><div class="n">SECTION '+s.n+(s.draft?' · DRAFT':'')+'</div><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><div class="pb" role="img" aria-label="'+p.done+' of '+p.total+' outcomes completed"><i class="d" style="width:'+p.pct+'%"></i></div><div class="meta"><span>'+p.done+'/'+p.total+' outcomes completed</span><span>'+p.pct+'%</span></div><div class="meta"><span>Tools available: '+s.tools.length+'</span><span>Tools used: '+u+'</span></div><div class="meta"><span>'+(r?'Section opened':'Not opened yet')+'</span><span>'+(s.draft?'Teaching draft':'Teaching notes')+'</span></div><a class="btn" data-open-section="'+s.id+'" href="'+s.href+'">'+(s.draft?'Open draft':'Open section')+' →</a></article>';
 }).join('');
}
function renderSyllabus(){
 $('p2-syllabus').innerHTML=SECTIONS.map(s=>{const p=progress(s),arr=stateFor(s.id);
 return '<details class="p2-sec"><summary><span>Section '+s.n+' · '+esc(s.title)+'</span><span class="tag">'+p.done+'/'+p.total+' completed</span></summary><div class="inside">'+s.outcomes.map((o,i)=>'<div class="p2-lo"><label for="p2lo-'+s.id+'-'+i+'"><span class="tag">'+s.n+'.'+String(i+1).padStart(2,'0')+'</span> '+esc(o)+'</label><select id="p2lo-'+s.id+'-'+i+'" data-objective="'+s.id+'" data-index="'+i+'" aria-label="Progress for '+esc(o)+'">'+STATUS.map(([v,l])=>'<option value="'+v+'"'+((arr[i]||'none')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></div>').join('')+'<p class="sub">'+(s.draft?'Section 12 is a first teaching draft and still requires a deeper content review.':'Use the linked notes and practice to verify each outcome.')+'</p><a class="btn g" data-open-section="'+s.id+'" href="'+s.href+'">Open Section '+s.n+' →</a></div></details>';
 }).join('');
}
function renderPractice(){
 $('p2-practice').innerHTML=SECTIONS.map(s=>'<article class="card"><div class="n">SECTION '+s.n+(s.draft?' · DRAFT':'')+'</div><h3>'+esc(s.title)+'</h3><p>Original exam-style questions with worked guidance and syllabus-linked practice.</p><span class="tag">'+(s.n===9?'15':s.n===10?'31':s.n===11?'26':'31')+' questions in the current draft</span><a class="btn" data-open-section="'+s.id+'" href="'+s.href+'#'+s.anchor+'">Open Section '+s.n+' practice →</a></article>').join('');
}
function renderRevision(){
 const items=[];SECTIONS.forEach(s=>s.outcomes.forEach((o,i)=>{if((stateFor(s.id)[i]||'none')==='revise')items.push('<li><span class="tag">Section '+s.n+'</span> '+esc(o)+' <a href="'+s.href+'">Review notes →</a></li>');}));
 $('p2-revision').innerHTML=items.length?'<ul>'+items.join('')+'</ul>':'<div class="empty">Nothing in your revision queue yet. Mark an outcome “Needs revision” in the syllabus tracker to add it here.</div>';
}
function renderProgress(){
 const total=SECTIONS.reduce((n,s)=>n+s.outcomes.length,0),done=SECTIONS.reduce((n,s)=>n+doneCount(s),0),readN=SECTIONS.filter(s=>(read()[s.id]||[]).length>0).length,toolN=SECTIONS.reduce((n,s)=>n+(used()[s.id]||[]).length,0);
 $('p2-progress-stats').innerHTML=[[done+' / '+total,'Learning outcomes completed'],[readN+' / 4','Sections opened'],[toolN+' / 5','Interactive tools used']].map(x=>'<div class="stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
 $('p2-progress-table').innerHTML='<div style="overflow-x:auto"><table><thead><tr><th>Section</th><th>Objectives</th><th>Read</th><th>Tools available</th><th>Tools used</th></tr></thead><tbody>'+SECTIONS.map(s=>'<tr><td>'+s.n+'. '+esc(s.title)+(s.draft?' · Draft':'')+'</td><td>'+doneCount(s)+' / '+s.outcomes.length+'</td><td>'+(read()[s.id]||[]).length+'</td><td>'+s.tools.length+'</td><td>'+(used()[s.id]||[]).length+'</td></tr>').join('')+'</tbody></table></div>';
}
function renderAll(){renderStats();renderCards();renderSyllabus();renderPractice();renderRevision();renderProgress();syncPill();}
function syncPill(){const box=$('p2-sync');if(!box)return;const A=window.ASPSync;if(!A){box.textContent='Local progress is available. Account sync service is loading.';return;}const s=A.state();box.textContent=s.mode==='cloud'?'Account sync active · '+(s.pending||0)+' pending changes':s.mode==='syncing'?'Synchronising your Computer Science progress…':s.mode==='error'?'Cloud sync needs attention · '+(s.msg||'Local progress remains saved'):'Progress saves on this device. Sign in from Account to enable cross-device sync.';}
function showView(name){const allowed=['home','syllabus','tools','practice','revise','progress','help'];if(!allowed.includes(name))name='home';document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+name));document.querySelectorAll('nav.tabs [data-view]').forEach(a=>a.classList.toggle('on',a.dataset.view===name));history.replaceState(null,'','#'+name);if(name==='syllabus')renderSyllabus();if(name==='progress')renderProgress();window.scrollTo({top:0,behavior:'instant'});}
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showView(el.dataset.view);}));
['p2-cards','p2-practice'].forEach(id=>$(id).addEventListener('click',e=>{const a=e.target.closest('[data-open-section]');if(a){const s=SECTIONS.find(x=>x.id===a.dataset.openSection);if(s)markRead(s.id,'overview');}}));

/* Search across section cards and syllabus objective text. */
$('p2search').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-section-card]').forEach(card=>{const s=SECTIONS.find(x=>x.id===card.dataset.sectionCard);card.hidden=!!q&&!([s.title,s.desc,...s.outcomes].join(' ').toLowerCase().includes(q));});if(q){showView('home');document.querySelectorAll('[data-section-card]').forEach(card=>{const s=SECTIONS.find(x=>x.id===card.dataset.sectionCard);card.hidden=!([s.title,s.desc,...s.outcomes].join(' ').toLowerCase().includes(q));});}});
$('p2-syllabus').addEventListener('change',e=>{const t=e.target;if(!t.matches('[data-objective]'))return;setStatus(t.dataset.objective,Number(t.dataset.index),t.value);});
$('p2-syllabus').addEventListener('click',e=>{const a=e.target.closest('[data-open-section]');if(a)markRead(a.dataset.openSection,'overview');});

/* Interactive flowchart studio: input and comparison are user-controlled; each step highlights the executed path. */
let flowStep=-1,flowResult=null;
function flowData(){const mark=Math.max(0,Math.min(100,Number($('flow-mark').value)||0)),threshold=Math.max(0,Math.min(100,Number($('flow-threshold').value)||0)),op=$('flow-op').value,pass=op==='>='?mark>=threshold:mark>threshold;return {mark,threshold,op,pass};}
function renderFlow(){
 const d=flowData(),step=flowStep,branch=d.pass?'PASS':'REFER';
 const active=n=>step>=n?' active':'';
 $('flow-svg').innerHTML='<defs><marker id="flow-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="#4ade80"/></marker></defs>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M180 56 V82 M180 132 V154 M180 226 V250 M180 300 V326"/>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M180 190 H292 V274 H260 M180 190 H68 V274 H100"/>'+
 '<rect class="flow-node'+active(0)+'" x="125" y="12" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="39">START</text>'+
 '<rect class="flow-node'+active(1)+'" x="110" y="82" width="140" height="50" rx="8"/><text class="flow-label" x="180" y="103">INPUT Mark</text><text class="flow-small" x="180" y="119">Mark = '+d.mark+'</text>'+
 '<path class="flow-node'+active(2)+'" d="M180 154 L260 190 L180 226 L100 190 Z"/><text class="flow-label" x="180" y="187">Mark '+(d.op==='>='?'≥':'>')+' '+d.threshold+'?</text>'+
 '<text class="flow-small" x="72" y="256">YES</text><text class="flow-small" x="288" y="256">NO</text>'+
 '<rect class="flow-node'+(step>=3&&d.pass?' active':'')+'" x="30" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="90" y="301">OUTPUT Pass</text>'+
 '<rect class="flow-node'+(step>=3&&!d.pass?' active':'')+'" x="210" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="270" y="301">OUTPUT Refer</text>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M90 318 V346 H180 V366 M270 318 V346 H180"/>'+
 '<rect class="flow-node'+active(4)+'" x="125" y="366" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="393">END</text>';
 $('flow-output').textContent=step<0?'Change the inputs, then run the algorithm.':step===0?'Step 1: Start the algorithm.':step===1?'Step 2: Read Mark = '+d.mark+'.':step===2?'Step 3: Evaluate '+d.mark+' '+d.op+' '+d.threshold+' → '+d.pass+'.':step===3?'Step 4: Follow the '+(d.pass?'YES':'NO')+' branch and output "'+branch+'".':'Finished. Result: '+branch+'.';
 $('flow-next').disabled=step<0||step>=4;
 $('flow-code').innerHTML='INPUT Mark<br>IF Mark '+(d.op==='>='?'≥':'>')+' '+d.threshold+' THEN<br>&nbsp;&nbsp;OUTPUT "Pass"<br>ELSE<br>&nbsp;&nbsp;OUTPUT "Refer"<br>ENDIF';
}
['flow-mark','flow-threshold','flow-op'].forEach(id=>$(id).addEventListener('input',()=>{flowStep=-1;renderFlow();}));
$('flow-run').addEventListener('click',()=>{flowStep=0;flowResult=flowData();renderFlow();});
$('flow-next').addEventListener('click',()=>{if(flowStep>=0&&flowStep<4){flowStep++;renderFlow();if(flowStep===4)markTool('p2s9','flowchart-studio');}});
$('flow-reset').addEventListener('click',()=>{flowStep=-1;flowResult=null;renderFlow();});

/* Array inspector */
function arrayValues(){return $('array-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,20);}
function renderArray(){const a=arrayValues();if(!a.length){$('array-cells').innerHTML='';$('array-output').textContent='Enter at least one numeric array element.';return;}const i=Math.max(0,Math.min(a.length-1,Number($('array-index').value)||0));$('array-index').max=String(a.length-1);$('array-index').value=String(i);$('array-cells').innerHTML=a.map((v,j)=>'<div class="array-cell '+(j===i?'selected':'')+'"><small>Index '+j+'</small><b>'+v+'</b></div>').join('');$('array-output').textContent='Array['+i+'] = '+a[i]+' · '+a.length+' element'+(a.length===1?'':'s')+' · valid indexes 0 to '+(a.length-1)+'.';}
$('array-values').addEventListener('input',()=>{renderArray();markTool('p2s10','array-inspector');});$('array-index').addEventListener('input',()=>{renderArray();markTool('p2s10','array-inspector');});
$('array-first').addEventListener('click',()=>{$('array-index').value='0';renderArray();});
$('array-last').addEventListener('click',()=>{$('array-index').value=String(Math.max(0,arrayValues().length-1));renderArray();});

/* Bubble sort: one adjacent comparison per click. */
let sortA=[],sortI=0,sortJ=0,sortFinished=false,lastPair=null;
function resetSort(){sortA=$('sort-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,16);sortI=0;sortJ=0;sortFinished=sortA.length<2;lastPair=null;renderSort();}
function renderSort(){ $('sort-cells').innerHTML=sortA.map((v,i)=>'<div class="array-cell '+(lastPair&&lastPair.includes(i)?'swap':'')+'"><small>Index '+i+'</small><b>'+v+'</b></div>').join('');$('sort-output').textContent=sortFinished?'Sorted: '+sortA.join(', '):lastPair?'Compared indexes '+lastPair[0]+' and '+lastPair[1]+'. Current array: '+sortA.join(', '):'Ready. Press Next comparison to begin.';$('sort-next').disabled=sortFinished;}
$('sort-values').addEventListener('change',resetSort);
$('sort-reset').addEventListener('click',resetSort);
$('sort-next').addEventListener('click',()=>{if(sortFinished)return;if(sortJ>=sortA.length-1-sortI){sortI++;sortJ=0;if(sortI>=sortA.length-1){sortFinished=true;lastPair=null;renderSort();markTool('p2s10','bubble-sort-stepper');return;}}const j=sortJ,k=j+1;let swapped=false;if(sortA[j]>sortA[k]){const t=sortA[j];sortA[j]=sortA[k];sortA[k]=t;swapped=true;}lastPair=[j,k];sortJ++;if(sortJ>=sortA.length-1-sortI&&sortI>=sortA.length-2)sortFinished=true;renderSort();$('sort-output').textContent='Compare '+sortA[j]+' and '+sortA[k]+'. '+(swapped?'They are in the wrong order, so swap them.':'They are already in order; do not swap.')+' Array: '+sortA.join(', ');markTool('p2s10','bubble-sort-stepper');});

/* Shared CS backup: Paper 1 and Paper 2 progress remain in the same backup. */
const BACKUP_KEYS=['cs-lo','cs-sec','cs-sim','cs-quiz','cs-hq','cs-qh','cs-bm','cs-notes','cs-papers','cs-open','cs-last','cs-ws','cs-wslimit'];
$('p2-export').addEventListener('click',()=>{const data={};BACKUP_KEYS.forEach(k=>data[k]=get(k,null));const backup={format:'studyhub-cs-backup',version:1,exported:new Date().toISOString(),data};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='studyhub-computer-science-backup.json';a.click();URL.revokeObjectURL(url);$('p2-backup-msg').textContent='Computer Science backup exported.';});
$('p2-import').addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{if(file.size>1500000)throw new Error('This backup is larger than the supported limit.');const parsed=JSON.parse(await file.text());if(parsed.format!=='studyhub-cs-backup'||parsed.version!==1||!window.StudyHubBackup||!window.StudyHubBackup.validate(parsed.data,BACKUP_KEYS))throw new Error('This is not a valid StudyHub Computer Science backup.');if(!confirm('Replace the Computer Science progress saved in this browser with this backup?'))return;const apply=()=>window.StudyHubBackup.replace(localStorage,BACKUP_KEYS,parsed.data);if(window.ASPSync&&typeof window.ASPSync.runLocalTransaction==='function')window.ASPSync.runLocalTransaction(apply);else apply();$('p2-backup-msg').textContent='Backup restored. Refreshing…';setTimeout(()=>location.reload(),250);}catch(err){$('p2-backup-msg').textContent=err.message||'Could not import this backup.';}finally{e.target.value='';}});
window.addEventListener('cs-status',syncPill);window.addEventListener('storage',renderAll);
if(location.hash&&location.hash.length>1)showView(location.hash.slice(1));
renderAll();renderFlow();renderArray();resetSort();syncPill();
})();