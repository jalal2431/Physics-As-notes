(function(){
'use strict';
const $=id=>document.getElementById(id);
const source=$('pw-source'),inputs=$('pw-inputs'),files=$('pw-files'),output=$('pw-output'),diagnostics=$('pw-diagnostics'),variables=$('pw-variables'),trace=$('pw-trace'),status=$('pw-status'),testResults=$('pw-test-results'),exampleLevel=$('pw-example-level');
if(!source||!window.PseudocodeRuntime)return;
const examples={
'Running total':['DECLARE Total : INTEGER','DECLARE Counter : INTEGER','Total ← 0','FOR Counter ← 1 TO 5','    Total ← Total + Counter','NEXT Counter','OUTPUT "Total = ", Total'].join('\n'),
'Interactive input':['DECLARE StudentName : STRING','DECLARE Score : INTEGER','INPUT StudentName','INPUT Score','IF Score >= 50 THEN','    OUTPUT StudentName, " passed."','ELSE','    OUTPUT StudentName, " needs more practice."','ENDIF'].join('\n'),
'Array traversal':['DECLARE Values : ARRAY[0:4] OF INTEGER','DECLARE Index : INTEGER','DECLARE Total : INTEGER','Total ← 0','Values[0] ← 5','Values[1] ← 8','Values[2] ← 2','Values[3] ← 9','Values[4] ← 6','FOR Index ← 0 TO 4','    Total ← Total + Values[Index]','NEXT Index','OUTPUT "Sum = ", Total'].join('\n'),
'Procedure and BYREF':['PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)','    DECLARE Temp : INTEGER','    Temp ← First','    First ← Second','    Second ← Temp','ENDPROCEDURE','DECLARE A : INTEGER','DECLARE B : INTEGER','A ← 4','B ← 9','CALL Swap(A, B)','OUTPUT A, " | ", B'].join('\n'),
'Function':['FUNCTION Square(Number : INTEGER) RETURNS INTEGER','    RETURN Number * Number','ENDFUNCTION','DECLARE Answer : INTEGER','Answer ← Square(7)','OUTPUT Answer'].join('\n'),
'Text-file writing':['OPENFILE "Report.txt" FOR WRITE','WRITEFILE "Report.txt", "StudyHub pseudocode workshop"','WRITEFILE "Report.txt", "Virtual files stay in this run only."','CLOSEFILE "Report.txt"','OUTPUT "Two lines written to the virtual file."'].join('\n')
};
function showMessage(target,message,kind){target.textContent=message;target.className=kind||'';}
function markWorkshopUsed(){try{const o=JSON.parse(localStorage.getItem('cs-sim')||'{}');o.p2s11=Array.isArray(o.p2s11)?o.p2s11:[];if(!o.p2s11.includes('pseudocode-workshop'))o.p2s11.push('pseudocode-workshop');localStorage.setItem('cs-sim',JSON.stringify(o));window.dispatchEvent(new Event('p2-tool-used'));}catch(e){}}
function updateExampleMeta(){
 const task=window.PseudocodeTestCases&&window.PseudocodeTestCases.get($('pw-example').value);
 if(exampleLevel)exampleLevel.textContent=task?task.level+' · difficulty':'No test profile available';
}
function runExampleTests(){
 if(!window.PseudocodeTestCases){testResults.textContent='Example test support did not load. Refresh the page and try again.';return;}
 const result=window.PseudocodeTestCases.run($('pw-example').value,source.value,window.PseudocodeRuntime);
 markWorkshopUsed();
 testResults.textContent='';
 if(!result.available){testResults.textContent=result.error||'No test cases are available for this example.';return;}
 const summary=document.createElement('p');
 summary.className=result.passed===result.total?'pass':'warning';
 summary.textContent=result.passed+' of '+result.total+' test cases passed · '+result.level+' difficulty';
 testResults.appendChild(summary);
 result.results.forEach(item=>{
  const p=document.createElement('p');
  p.className=item.pass?'pass':'error';
  p.textContent=(item.pass?'PASS':'CHECK')+' · '+item.name+' · '+item.detail;
  testResults.appendChild(p);
 });
}

function addRow(table,cells){const tr=document.createElement('tr');cells.forEach(v=>{const td=document.createElement('td');td.textContent=String(v);tr.appendChild(td);});table.appendChild(tr);}
let lastResult=null,traceIndex=-1;
function renderVariables(before,after){
 variables.textContent='';const head=document.createElement('tr');['Variable','Before','After'].forEach(v=>{const th=document.createElement('th');th.textContent=v;head.appendChild(th);});variables.appendChild(head);
 const previous=new Map(before||[]),current=new Map(after||[]),names=Array.from(new Set([...previous.keys(),...current.keys()])).sort();
 names.forEach(name=>addRow(variables,[name,previous.has(name)?previous.get(name):'—',current.has(name)?current.get(name):'—']));
 if(!names.length)addRow(variables,['—','No variables yet','No variables yet']);
}
function renderTrace(){
 trace.textContent='';const head=document.createElement('tr');['Step','Line','Statement'].forEach(v=>{const th=document.createElement('th');th.textContent=v;head.appendChild(th);});trace.appendChild(head);
 const rows=lastResult&&lastResult.trace||[];
 rows.forEach((r,i)=>{const tr=document.createElement('tr');if(i===traceIndex)tr.className='current';[r.step,r.line,r.statement].forEach((v,column)=>{const td=document.createElement('td');if(column===2){const button=document.createElement('button');button.type='button';button.className='pw-trace-select';button.textContent=String(v);button.setAttribute('aria-label','Review trace event '+r.step+', line '+r.line+': '+r.statement);button.addEventListener('click',()=>selectTrace(i,true));td.appendChild(button);}else td.textContent=String(v);tr.appendChild(td);});trace.appendChild(tr);});
 $('pw-trace-position').textContent=rows.length?('Trace event '+(traceIndex+1)+' of '+rows.length):'Run a program to create a trace.';
 $('pw-prev').disabled=traceIndex<=0;$('pw-next').disabled=traceIndex<0||traceIndex>=rows.length-1;
 if(rows[traceIndex])renderVariables(rows[traceIndex].beforeVariables,rows[traceIndex].variables);
}
function selectTrace(i,restoreFocus){traceIndex=i;renderTrace();if(restoreFocus){const buttons=trace.querySelectorAll('.pw-trace-select');if(buttons[i])buttons[i].focus();}}
function run(){
 output.textContent='';diagnostics.textContent='';variables.textContent='';trace.textContent='';
 const inputValues=inputs.value===''?[]:inputs.value.split(/\r?\n/);
 const virtualFiles={};files.value.split(/\r?\n/).forEach(line=>{const p=line.indexOf('=');if(p>0){const name=line.slice(0,p).trim();virtualFiles[name]=line.slice(p+1).split('|');}});
 const result=window.PseudocodeRuntime.executeSource(source.value,{inputs:inputValues,files:virtualFiles,maxSteps:10000,maxOutput:1000});
 lastResult=result;traceIndex=result.trace&&result.trace.length?0:-1;
 output.textContent=result.output&&result.output.length?result.output.join('\n'):(result.ok?'(Program completed without OUTPUT.)':'(No output produced.)');
 if(result.ok)showMessage(status,'Program completed · '+result.steps+' execution steps · '+result.trace.length+' trace events','success');
 else showMessage(status,'Program stopped · '+(result.error.code||'ERROR')+' · line '+(result.error.line||1)+', column '+(result.error.column||1),'error');
 const ds=(result.diagnostics||[]).slice();if(result.error)ds.unshift(Object.assign({severity:'error'},result.error));
 let style=[];try{style=window.PseudocodeLexer?window.PseudocodeLexer.lintStyle(source.value):[];}catch(e){}style.forEach(d=>ds.push(d));
 if(!ds.length)diagnostics.textContent='No syntax, semantic or style diagnostics.';else ds.forEach(d=>{const p=document.createElement('p');p.className=d.severity==='warning'?'warning':'error';p.textContent=(d.severity||'info').toUpperCase()+' · Line '+(d.line||1)+', column '+(d.column||1)+' · '+(d.message||d.code);diagnostics.appendChild(p);});
 renderVariables(result.initialVariables||[],result.variables||[]);renderTrace();
 const filesOut=$('pw-files-output');filesOut.textContent='';const saved=result.files||{};Object.keys(saved).forEach(name=>{const p=document.createElement('p');p.textContent=name+': '+saved[name].join('\n');filesOut.appendChild(p);});
 if(!Object.keys(saved).length)filesOut.textContent='No virtual files were created or changed.';
 markWorkshopUsed();
}
$('pw-run').addEventListener('click',run);
$('pw-test').addEventListener('click',runExampleTests);
$('pw-load').addEventListener('click',()=>{const name=$('pw-example').value;source.value=examples[name]||examples['Running total'];output.textContent='Example loaded. Add inputs if required, then run it.';testResults.textContent='Example loaded. Run its test cases to check this version.';showMessage(status,'Ready to run.','');});
source.addEventListener('input',()=>{testResults.textContent='Code changed. Run the example test cases again to check this version.';});
$('pw-reset').addEventListener('click',()=>{lastResult=null;traceIndex=-1;output.textContent='';diagnostics.textContent='';testResults.textContent='';renderVariables([],[]);renderTrace();$('pw-files-output').textContent='';showMessage(status,'Workspace results reset. Your source code is unchanged.','');});
$('pw-prev').addEventListener('click',()=>selectTrace(Math.max(0,traceIndex-1)));
$('pw-next').addEventListener('click',()=>selectTrace(Math.min((lastResult.trace||[]).length-1,traceIndex+1)));
$('pw-example').addEventListener('change',()=>{$('pw-load').click();updateExampleMeta();});
source.value=examples['Running total'];updateExampleMeta();renderVariables([],[]);renderTrace();
})();