(function(){
'use strict';
const $=id=>document.getElementById(id);
const sample='DECLARE Total : INTEGER\nDECLARE Counter : INTEGER\nTotal ← 0\nFOR Counter ← 1 TO 5\n    Total ← Total + Counter\nNEXT Counter\nOUTPUT Total';
const input=$('p2-code-input'),run=$('p2-code-check'),out=$('p2-code-result');
if(!input||!run||!out)return;
input.value=sample;
function show(items){out.textContent='';if(!items.length){const p=document.createElement('p');p.textContent='No syntax or static semantic errors found. The program is structurally valid, but this preview does not execute it.';out.appendChild(p);return;}items.forEach(d=>{const p=document.createElement('p');p.className=d.severity==='error'?'warn':'sub';p.textContent=(d.severity||'info').toUpperCase()+' · Line '+(d.line||1)+', column '+(d.column||1)+' · '+(d.message||d.code||'Diagnostic');out.appendChild(p);});}
run.addEventListener('click',()=>{
 if(!window.PseudocodeParser||!window.PseudocodeSemanticAnalyzer){show([{severity:'error',message:'The syntax checker libraries did not load. Check your connection and refresh.'}]);return;}
 const parsed=window.PseudocodeParser.parse(input.value);
 const diagnostics=[...(parsed.diagnostics||[])];
 if(parsed.ast){const result=window.PseudocodeSemanticAnalyzer.analyze(parsed.ast);diagnostics.push(...(result.diagnostics||[]));}
 show(diagnostics);
 try{const o=JSON.parse(localStorage.getItem('cs-sim')||'{}');o.p2s11=Array.isArray(o.p2s11)?o.p2s11:[];if(!o.p2s11.includes('pseudocode-checker'))o.p2s11.push('pseudocode-checker');localStorage.setItem('cs-sim',JSON.stringify(o));window.dispatchEvent(new Event('p2-tool-used'));}catch(e){}
});
$('p2-code-sample').addEventListener('click',()=>{input.value=sample;out.textContent='Example loaded. Select Check pseudocode to analyse it.';});
})();