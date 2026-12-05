(function(){
'use strict';
const $=id=>document.getElementById(id);
function mark(section,tool){try{const o=JSON.parse(localStorage.getItem('cs-sim')||'{}');o[section]=Array.isArray(o[section])?o[section]:[];if(!o[section].includes(tool))o[section].push(tool);localStorage.setItem('cs-sim',JSON.stringify(o));window.dispatchEvent(new Event('p2-tool-used'));}catch(e){}}
function initFlow(){
 const ids=['ch-flow-mark','ch-flow-pass','ch-flow-op','ch-flow-svg','ch-flow-output','ch-flow-run','ch-flow-next','ch-flow-reset','ch-flow-code'];
 if(!ids.every(id=>$(id)))return;
 let step=-1;
 const data=()=>{const markValue=Math.max(0,Math.min(100,Number($('ch-flow-mark').value)||0)),passValue=Math.max(0,Math.min(100,Number($('ch-flow-pass').value)||0)),op=$('ch-flow-op').value;return {markValue,passValue,op,pass:op==='>='?markValue>=passValue:markValue>passValue};};
 function paint(){const d=data(),active=n=>step>=n?' active':'';
 $('ch-flow-svg').innerHTML='<defs><marker id="ch-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="#4ade80"/></marker></defs><path class="flow-link" marker-end="url(#ch-arr)" d="M180 56 V82 M180 132 V154 M180 226 V250 M180 300 V326"/><path class="flow-link" marker-end="url(#ch-arr)" d="M180 190 H292 V274 H260 M180 190 H68 V274 H100"/><rect class="flow-node'+active(0)+'" x="125" y="12" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="39">START</text><rect class="flow-node'+active(1)+'" x="110" y="82" width="140" height="50" rx="8"/><text class="flow-label" x="180" y="103">INPUT Mark</text><text class="flow-small" x="180" y="119">'+d.markValue+'</text><path class="flow-node'+active(2)+'" d="M180 154 L260 190 L180 226 L100 190 Z"/><text class="flow-label" x="180" y="187">Mark '+(d.op==='>='?'≥':'>')+' '+d.passValue+'?</text><text class="flow-small" x="72" y="256">YES</text><text class="flow-small" x="288" y="256">NO</text><rect class="flow-node'+(step>=3&&d.pass?' active':'')+'" x="30" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="90" y="301">OUTPUT Pass</text><rect class="flow-node'+(step>=3&&!d.pass?' active':'')+'" x="210" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="270" y="301">OUTPUT Refer</text><path class="flow-link" marker-end="url(#ch-arr)" d="M90 318 V346 H180 V366 M270 318 V346 H180"/><rect class="flow-node'+active(4)+'" x="125" y="366" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="393">END</text>';
 $('ch-flow-output').textContent=step<0?'Adjust the values and run the flowchart.':step===0?'Step 1 · Start.':step===1?'Step 2 · Read Mark = '+d.markValue+'.':step===2?'Step 3 · Evaluate '+d.markValue+' '+d.op+' '+d.passValue+' → '+d.pass+'.':step===3?'Step 4 · Follow the '+(d.pass?'YES':'NO')+' branch; output '+(d.pass?'Pass':'Refer')+'.':'Finished · '+(d.pass?'Pass':'Refer')+'.';
 $('ch-flow-next').disabled=step<0||step>=4;
 $('ch-flow-code').innerHTML='INPUT Mark<br>IF Mark '+(d.op==='>='?'≥':'>')+' '+d.passValue+' THEN<br>&nbsp;&nbsp;OUTPUT "Pass"<br>ELSE<br>&nbsp;&nbsp;OUTPUT "Refer"<br>ENDIF';
 }
 ['ch-flow-mark','ch-flow-pass','ch-flow-op'].forEach(id=>$(id).addEventListener('input',()=>{step=-1;paint();}));
 $('ch-flow-run').addEventListener('click',()=>{step=0;paint();});
 $('ch-flow-next').addEventListener('click',()=>{if(step>=0&&step<4){step++;paint();if(step===4)mark('p2s9','flowchart-studio');}});
 $('ch-flow-reset').addEventListener('click',()=>{step=-1;paint();});
 paint();
}
function initArray(){
 if(!$('ch-array-values')||!$('ch-array-index'))return;
 const values=()=>$('ch-array-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,20);
 function paint(){const a=values();if(!a.length){$('ch-array-cells').innerHTML='';$('ch-array-output').textContent='Enter at least one numeric value.';return;}const i=Math.max(0,Math.min(a.length-1,Number($('ch-array-index').value)||0));$('ch-array-index').max=String(a.length-1);$('ch-array-index').value=String(i);$('ch-array-cells').innerHTML=a.map((v,j)=>'<div class="array-cell '+(i===j?'selected':'')+'"><small>Index '+j+'</small><b>'+v+'</b></div>').join('');$('ch-array-output').textContent='Array['+i+'] = '+a[i]+'. Valid indexes: 0 to '+(a.length-1)+'.';}
 $('ch-array-values').addEventListener('input',()=>{paint();mark('p2s10','array-inspector');});
 $('ch-array-index').addEventListener('input',()=>{paint();mark('p2s10','array-inspector');});
 $('ch-array-first').addEventListener('click',()=>{$('ch-array-index').value='0';paint();mark('p2s10','array-inspector');});
 $('ch-array-last').addEventListener('click',()=>{$('ch-array-index').value=String(Math.max(0,values().length-1));paint();mark('p2s10','array-inspector');});
 paint();
}
function initSort(){
 if(!$('ch-sort-values'))return;
 let a=[],i=0,j=0,done=false,pair=null;
 function reset(){a=$('ch-sort-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,16);i=0;j=0;done=a.length<2;pair=null;paint();}
 function paint(){$('ch-sort-cells').innerHTML=a.map((v,k)=>'<div class="array-cell '+(pair&&pair.includes(k)?'swap':'')+'"><small>Index '+k+'</small><b>'+v+'</b></div>').join('');$('ch-sort-output').textContent=done?'Sorted array: '+a.join(', '):pair?'Compared indexes '+pair[0]+' and '+pair[1]+'. Current array: '+a.join(', '):'Press Next comparison to begin.';$('ch-sort-next').disabled=done;}
 $('ch-sort-next').addEventListener('click',()=>{if(done)return;if(j>=a.length-1-i){i++;j=0;if(i>=a.length-1){done=true;pair=null;paint();mark('p2s10','bubble-sort-stepper');return;}}const x=j,y=j+1,left=a[x],right=a[y];let swapped=false;if(left>right){a[x]=right;a[y]=left;swapped=true;}pair=[x,y];j++;if(j>=a.length-1-i&&i>=a.length-2)done=true;paint();$('ch-sort-output').textContent='Compare '+left+' and '+right+'. '+(swapped?'Swap the adjacent values.':'No swap is needed.')+' Current array: '+a.join(', ');mark('p2s10','bubble-sort-stepper');});
 $('ch-sort-reset').addEventListener('click',reset);$('ch-sort-values').addEventListener('change',reset);reset();
}
function initTestData(){
 if(!$('ch-test-min'))return;
 const readNumber=id=>{const raw=$(id).value.trim();return raw===''?NaN:Number(raw);};
 function paint(){const min=readNumber('ch-test-min'),max=readNumber('ch-test-max'),v=readNumber('ch-test-value');let category,why;if(![min,max,v].every(Number.isFinite)||min>max){$('ch-test-output').textContent='Enter valid limits with minimum no greater than maximum.';return;}if(v<min||v>max){category='Abnormal';why='The value is outside the accepted range and should be rejected.';}else if(v===min||v===max){category='Extreme / boundary';why='The value is on an allowed boundary. It checks whether the boundary is handled correctly.';}else{category='Normal';why='The value is within the accepted range and away from the boundaries.';}$('ch-test-output').textContent=category+' test data — '+why;}
 ['ch-test-min','ch-test-max','ch-test-value'].forEach(id=>$(id).addEventListener('input',()=>{paint();mark('p2s12','test-data-explorer');}));paint();
}

function initScenarioPractice(){
 const root=$('scenario-practice');if(!root)return;
 const questions=[
  {topic:'Life-cycle models',q:'A hospital has fixed legal requirements, formal approval at each stage and a detailed specification that is unlikely to change. Which model is the strongest fit?',opts:['Waterfall','RAD','Iterative','No life-cycle model is suitable'],a:0,why:'Waterfall fits stable, well-understood requirements and projects where formal stages, documentation and approval are important. The justification comes from the scenario, not simply from calling the project “large”.'},
  {topic:'Life-cycle models',q:'A client wants to see a working prototype quickly, give frequent feedback and refine the interface in short, time-limited cycles. Which approach best matches this?',opts:['Waterfall','RAD','A strict one-pass sequence','Maintenance only'],a:1,why:'RAD emphasises rapid prototypes, short time-boxed cycles and close user involvement. Iterative development also uses feedback, but the rapid-prototyping emphasis points specifically to RAD.'},
  {topic:'Program design',q:'A structure chart shows that a module calls either CalculateDiscount or KeepFullPrice, depending on a condition. Which notation represents this choice?',opts:['A repetition arrow','A state-transition arrow','A selection diamond','A data-return marker'],a:2,why:'The selection diamond indicates that one alternative module is chosen. It does not mean both modules are called sequentially.'},
  {topic:'Program design',q:'A system can be Locked or Unlocked. “Correct code entered” changes it from Locked to Unlocked. What is “Correct code entered”?',opts:['A state','An event','A module','A test strategy'],a:1,why:'A state describes the current condition (Locked or Unlocked). An event is what happens and triggers the transition.'},
  {topic:'Errors',q:'A program runs but calculates an average using Total / (Count + 1), producing an incorrect answer. What type of error is this?',opts:['Syntax error','Logic error','Run-time error','Integration error'],a:1,why:'The statements are syntactically valid and execute, but the algorithm produces the wrong result. That is a logic error.'},
  {topic:'Errors',q:'An algorithm accesses Values[6], but the array is declared with indexes 1 to 5. What is the most likely error type?',opts:['Run-time error','Perfective error','Syntax error','A beta-testing error'],a:0,why:'Index 6 is outside the declared bounds. The invalid access occurs during execution, so it is a run-time error.'},
  {topic:'Testing',q:'A tester checks that both the TRUE and FALSE branches of an IF statement execute. Which method is being used?',opts:['Black-box testing','Acceptance testing','White-box testing','Beta testing'],a:2,why:'White-box testing examines internal code structure, including branches, loops and paths.'},
  {topic:'Testing',q:'Two modules work correctly separately, but the value passed from the first module is interpreted incorrectly by the second. Which testing level is most relevant?',opts:['Integration testing','Alpha testing','Boundary testing','Acceptance testing'],a:0,why:'Integration testing checks whether combined modules communicate and exchange data correctly.'},
  {topic:'Testing',q:'The development team uses a simple temporary module that returns a known value because the real module is unfinished. What is this temporary module?',opts:['A test plan','A stub','A prototype of the final interface only','A regression test'],a:1,why:'A stub is a dummy replacement module that provides a predictable response so other modules can be tested before the real module is ready.'},
  {topic:'Testing',q:'Which item belongs most directly in a test plan rather than a high-level test strategy?',opts:['Overall testing objectives','Team-wide testing responsibilities','A specific input and its expected result','The general test environment'],a:2,why:'A test plan records specific test cases, including inputs and expected results. A strategy describes the overall approach, scope, methods and organisation.'},
  {topic:'Maintenance',q:'A program is changed so it works with a newly installed operating system. Which type of maintenance is this?',opts:['Corrective','Adaptive','Perfective','Regression'],a:1,why:'Adaptive maintenance responds to a changed operating or hardware/software environment.'},
  {topic:'Maintenance',q:'A developer adds a requested search filter to improve an existing application. Which type of maintenance is this?',opts:['Corrective','Adaptive','Perfective','Alpha'],a:2,why:'Perfective maintenance improves or enhances an existing system. No fault is being fixed and no changed environment is specified.'}
 ];
 let index=0,score=0,answered=0,locked=false,missed=[];
 const letters=['A','B','C','D'];
 function paint(){
  const q=questions[index];locked=false;
  $('s12-practice-count').textContent='Question '+(index+1)+' of '+questions.length+' · Score '+score+'/'+answered+' correct';
  $('s12-practice-progress').setAttribute('aria-valuenow',String(index));
  $('s12-practice-bar').style.width=(index/questions.length*100)+'%';
  $('s12-practice-question').textContent=q.q;
  $('s12-practice-feedback').innerHTML='';
  $('s12-practice-options').innerHTML=q.opts.map((v,i)=>'<button type="button" class="practice-option" data-answer="'+i+'"><span class="practice-letter">'+letters[i]+'</span><span>'+v+'</span></button>').join('');
  $('s12-practice-options').querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>choose(Number(btn.dataset.answer))));
  $('s12-practice-next').disabled=true;
  $('s12-practice-next').textContent=index===questions.length-1?'See results →':'Next question →';
 }
 function choose(choice){
  if(locked)return;locked=true;answered++;
  const q=questions[index],correct=choice===q.a;if(correct)score++;else missed.push(index);
  $('s12-practice-options').querySelectorAll('button').forEach((btn,i)=>{btn.disabled=true;if(i===q.a)btn.classList.add('correct');else if(i===choice)btn.classList.add('incorrect');});
  const box=document.createElement('div');box.className='practice-feedback '+(correct?'good':'bad');
  const heading=document.createElement('strong');heading.textContent=correct?'Correct — '+q.topic:'Not quite — '+q.topic;
  const explanation=document.createElement('p');explanation.textContent=q.why;
  box.append(heading,explanation);$('s12-practice-feedback').append(box);
  $('s12-practice-count').textContent='Question '+(index+1)+' of '+questions.length+' · Score '+score+'/'+answered+' correct';
  $('s12-practice-next').disabled=false;
 }
 function finish(){
  $('s12-practice-progress').setAttribute('aria-valuenow',String(questions.length));
  $('s12-practice-bar').style.width='100%';
  $('s12-practice-count').textContent='Practice complete · '+score+' / '+questions.length+' correct';
  $('s12-practice-question').textContent='Your session result';
  $('s12-practice-options').innerHTML='';
  const result=document.createElement('div');result.className='practice-result';
  const title=document.createElement('h3');title.textContent=Math.round(score/questions.length*100)+'% · '+(score>=10?'Strong command':score>=7?'Good progress':'Review and try again');
  const detail=document.createElement('p');detail.textContent=score+' correct out of '+questions.length+'. '+(missed.length?('Review the explanations for '+missed.length+' missed question(s), then restart to practise again.'):'You answered every question correctly. Try explaining each choice without looking at the feedback next time.');
  result.append(title,detail);$('s12-practice-feedback').innerHTML='';$('s12-practice-feedback').append(result);
  $('s12-practice-next').disabled=true;$('s12-practice-next').textContent='Practice complete';
  mark('p2s12','scenario-practice');
 }
 $('s12-practice-next').addEventListener('click',()=>{if(!locked)return;if(index===questions.length-1){finish();return;}index++;paint();});
 $('s12-practice-restart').addEventListener('click',()=>{index=0;score=0;answered=0;missed=[];paint();});
 paint();
}

initFlow();initArray();initSort();initTestData();initScenarioPractice();
})();