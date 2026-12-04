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
initFlow();initArray();initSort();initTestData();
})();