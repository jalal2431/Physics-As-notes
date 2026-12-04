/* StudyHub workshop example test cases. Runs only through the bounded pseudocode interpreter. */
(function(root){
'use strict';
const tasks={
 'Running total':{level:'Beginner',cases:[
  {name:'Default five-number total',inputs:[],output:['Total = 15']}
 ]},
 'Interactive input':{level:'Beginner',cases:[
  {name:'Passing student',inputs:['Amina','72'],output:['Amina passed.']},
  {name:'Student below threshold',inputs:['Bilal','49'],output:['Bilal needs more practice.']}
 ]},
 'Array traversal':{level:'Intermediate',cases:[
  {name:'Sum all five array elements',inputs:[],output:['Sum = 30']}
 ]},
 'Procedure and BYREF':{level:'Intermediate',cases:[
  {name:'Swap two values by reference',inputs:[],output:['9 | 4']}
 ]},
 'Function':{level:'Intermediate',cases:[
  {name:'Square a positive integer',inputs:[],output:['49']}
 ]},
 'Text-file writing':{level:'Advanced',cases:[
  {name:'Write two lines to a virtual file',inputs:[],output:['Two lines written to the virtual file.'],files:{'REPORT.TXT':['StudyHub pseudocode workshop','Virtual files stay in this run only.']}}
 ]}
};
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function run(name,source,runtime){
 const task=tasks[name];
 if(!task)return {available:false,results:[],passed:0,total:0};
 if(!runtime||typeof runtime.executeSource!=='function')return {available:false,error:'The pseudocode runtime is unavailable.',results:[],passed:0,total:task.cases.length};
 const results=task.cases.map(test=>{
  const actual=runtime.executeSource(source,{inputs:test.inputs.slice(),files:{},maxSteps:10000,maxOutput:1000});
  const output=actual.output||[];
  const actualFiles=actual.files||{};
  const expectedFiles=test.files||{};
  const outputPass=actual.ok&&same(output,test.output);
  const filePass=Object.keys(expectedFiles).every(k=>same(actualFiles[k],expectedFiles[k]));
  return {name:test.name,pass:outputPass&&filePass,expected:test.output,actual:output,detail:!actual.ok?(actual.error&&actual.error.message||'Program did not complete'):!outputPass?'Output did not match the expected result':!filePass?'Virtual file contents did not match the expected result':'Output and file results matched'};
 });
 return {available:true,level:task.level,results:results,passed:results.filter(x=>x.pass).length,total:results.length};
}
root.PseudocodeTestCases={get:function(name){return tasks[name]||null;},run:run,names:Object.keys(tasks)};
})(typeof window!=='undefined'?window:globalThis);
