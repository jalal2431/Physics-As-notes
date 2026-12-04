/* StudyHub Cambridge 9618 AS pseudocode interpreter.
 * Interprets the parser AST only. Student source is never evaluated as JavaScript.
 * Runtime is bounded and isolated from browser, network, storage and DOM APIs.
 */
(function(root){
'use strict';
function key(s){return String(s||'').toUpperCase();}
function clone(v){if(v===null||typeof v!=='object')return v;if(Array.isArray(v))return v.map(clone);var o=Object.create(Object.getPrototypeOf(v)===null?null:Object.prototype);Object.keys(v).forEach(k=>o[k]=clone(v[k]));return o;}
function copyValue(v,t){
 if(!v||!t)return clone(v);
 if(t.kind==='array'&&v.kind==='array'){
  var sourceDims=v.dimensions||[],targetDims=t.dimensions||[];
  if(sourceDims.length!==targetDims.length)return clone(v);
  var values=Object.create(null);
  function copyDimension(dim,sourceIndex,targetIndex){
   if(dim===sourceDims.length){
    var sourceCell=v.values[sourceIndex.join(',')];
    if(sourceCell)values[targetIndex.join(',')]=cell(copyValue(sourceCell.value,t.elementType),t.elementType,sourceCell.constant);
    return;
   }
   var sd=sourceDims[dim],td=targetDims[dim],count=sd.upper-sd.lower+1;
   for(var offset=0;offset<count;offset++)copyDimension(dim+1,sourceIndex.concat(sd.lower+offset),targetIndex.concat(td.lower+offset));
  }
  copyDimension(0,[],[]);
  return {kind:'array',dimensions:clone(targetDims),values:values,elementType:clone(t.elementType)};
 }
 return clone(v);
}
function RuntimeError(message,node,code){this.name='PseudocodeRuntimeError';this.message=message;this.code=code||'RUNTIME_ERROR';this.line=node&&node.span&&node.span.start?node.span.start.line:1;this.column=node&&node.span&&node.span.start?node.span.start.column:1;}
RuntimeError.prototype=Object.create(Error.prototype);RuntimeError.prototype.constructor=RuntimeError;
function env(parent){return {parent:parent||null,cells:Object.create(null)};}
function lookup(e,name){var k=key(name);for(var p=e;p;p=p.parent)if(Object.prototype.hasOwnProperty.call(p.cells,k))return p.cells[k];return null;}
function define(e,name,c){var k=key(name);if(Object.prototype.hasOwnProperty.call(e.cells,k))throw new RuntimeError('Identifier '+name+' has already been declared.');e.cells[k]=c;return c;}
function scalarDefault(t){switch(key(t)){case'INTEGER':case'REAL':return 0;case'CHAR':return '';case'STRING':return '';case'BOOLEAN':return false;case'DATE':return null;default:return null;}}
function cell(value,type,constant){return {value:value,type:type||{kind:'scalar',name:'UNKNOWN'},constant:!!constant};}
function format(v){if(v===true)return'TRUE';if(v===false)return'FALSE';if(v===null||v===undefined)return'';if(typeof v==='number'&&!Number.isFinite(v))return String(v);return String(v);}
function safeNumber(n,node){if(!Number.isFinite(n)||Math.abs(n)>Number.MAX_SAFE_INTEGER)throw new RuntimeError('The numeric result is outside the supported range.',node,'RUNTIME_NUMERIC_RANGE');return n;}
function dateOrder(value){if(typeof value!=='string')return null;var p=value.split('/');if(p.length!==3||p[0].length!==2||p[1].length!==2||p[2].length!==4||!p.every(x=>/^[0-9]+$/.test(x)))return null;var day=Number(p[0]),month=Number(p[1]),year=Number(p[2]);if(year<1)return null;var d=new Date(0);d.setUTCFullYear(year,month-1,day);d.setUTCHours(0,0,0,0);if(d.getUTCFullYear()!==year||d.getUTCMonth()!==month-1||d.getUTCDate()!==day)return null;return year*10000+month*100+day;}
function createRuntime(ast,options){
 options=options||{};
 var maxSteps=Math.min(50000,Math.max(100,Number(options.maxSteps)||10000));
 var maxOutput=Math.min(5000,Math.max(10,Number(options.maxOutput)||1000));
 var maxArray=Math.min(20000,Math.max(10,Number(options.maxArray)||10000));
 var maxDepth=Math.min(200,Math.max(5,Number(options.maxDepth)||50));
 var inputValues=Array.isArray(options.inputs)?options.inputs.slice():[];
 var inputIndex=0,steps=0,output=[],trace=[],files=Object.create(null),handles=Object.create(null);
 if(options.files&&typeof options.files==='object')Object.keys(options.files).forEach(n=>{var v=options.files[n];files[key(n)]=Array.isArray(v)?v.map(String):String(v).split(/\r?\n/);});
 var global=env(null),types=Object.create(null),procedures=Object.create(null),functions=Object.create(null),callDepth=0;
 function fail(message,node,code){throw new RuntimeError(message,node,code);}
 function evaluate(node,e){
  if(!node)fail('Missing expression.');
  switch(node.type){
   case'Literal':return node.value;
   case'Identifier':{var c=lookup(e,node.name);if(!c)fail('Identifier '+node.name+' has not been declared.',node,'RUNTIME_UNDECLARED');return c.value;}
   case'ParenthesizedExpression':return evaluate(node.expression,e);
   case'UnaryExpression':{var u=evaluate(node.operand,e);if(node.operator==='NOT')return !Boolean(u);return safeNumber(-Number(u),node);}
   case'ArrayAccess':case'FieldAccess':return getCell(node,e).value;
   case'FunctionCall':return callFunction(node.name,node.arguments||[],e,node);
   case'BinaryExpression':{
    var op=String(node.operator).toUpperCase(),a=evaluate(node.left,e);
    if(op==='AND'&&!a)return false;if(op==='OR'&&a)return true;
    var b=evaluate(node.right,e);
    if(['=','<>','<','>','<=','>='].indexOf(op)!==-1){var leftCell=expressionCell(node.left,e),rightCell=expressionCell(node.right,e);if(leftCell&&rightCell&&leftCell.type&&rightCell.type&&leftCell.type.name==='DATE'&&rightCell.type.name==='DATE'){var leftDate=dateOrder(a),rightDate=dateOrder(b);if(leftDate===null||rightDate===null)fail('DATE values must be valid calendar dates before comparison.',node,'RUNTIME_DATE');switch(op){case'=':return leftDate===rightDate;case'<>':return leftDate!==rightDate;case'<':return leftDate<rightDate;case'>':return leftDate>rightDate;case'<=':return leftDate<=rightDate;case'>=':return leftDate>=rightDate;}}}
    switch(op){
     case'+':return safeNumber(Number(a)+Number(b),node);
     case'-':return safeNumber(Number(a)-Number(b),node);
     case'*':return safeNumber(Number(a)*Number(b),node);
     case'/':if(Number(b)===0)fail('Division by zero.',node,'RUNTIME_DIV_ZERO');return safeNumber(Number(a)/Number(b),node);
     case'DIV':if(Number(b)===0)fail('DIV cannot use zero as its divisor.',node,'RUNTIME_DIV_ZERO');return Math.trunc(Number(a)/Number(b));
     case'MOD':if(Number(b)===0)fail('MOD cannot use zero as its divisor.',node,'RUNTIME_DIV_ZERO');return Number(a)-Math.trunc(Number(a)/Number(b))*Number(b);
     case'&':return format(a)+format(b);
     case'=':return a===b;
     case'<>':return a!==b;
     case'<':return a<b;case'>':return a>b;case'<=':return a<=b;case'>=':return a>=b;
     case'AND':return Boolean(a)&&Boolean(b);case'OR':return Boolean(a)||Boolean(b);
     default:fail('Unsupported operator '+op+'.',node,'RUNTIME_OPERATOR');
    }
   }
   default:fail('Unsupported expression node '+node.type+'.',node,'RUNTIME_AST');
  }
 }
 function typeOfNode(t,e){
  if(!t)return {kind:'scalar',name:'UNKNOWN'};
  if(t.type==='ScalarType')return {kind:'scalar',name:key(t.name)};
  if(t.type==='NamedType')return {kind:'record',name:t.name};
  if(t.type==='ArrayType'){
   var dims=t.dimensions.map(d=>({lower:Number(evaluate(d.lower,e)),upper:Number(evaluate(d.upper,e))}));
   var count=dims.reduce((n,d)=>n*(d.upper-d.lower+1),1);
   if(dims.some(d=>!Number.isInteger(d.lower)||!Number.isInteger(d.upper)||d.upper<d.lower)||count>maxArray)fail('Array bounds are invalid or the array exceeds the '+maxArray+' element safety limit.',t,'RUNTIME_ARRAY_LIMIT');
   return {kind:'array',dimensions:dims,elementType:typeOfNode(t.elementType,e)};
  }
  return {kind:'scalar',name:'UNKNOWN'};
 }
 function defaultValue(t,node){
  if(!t)return null;
  if(t.kind==='scalar')return scalarDefault(t.name);
  if(t.kind==='record'){
   var def=types[key(t.name)];if(!def)fail('Record type '+t.name+' is not defined.',node,'RUNTIME_TYPE');
   var fields=Object.create(null);def.fields.forEach(f=>fields[key(f.name)]=cell(defaultValue(typeOfNode(f.dataType,global),node),typeOfNode(f.dataType,global)));
   return {kind:'record',name:t.name,fields:fields};
  }
  if(t.kind==='array'){
   var values=Object.create(null),d=t.dimensions;
   function fill(dim,idx){if(dim===d.length){values[idx.join(',')]=cell(defaultValue(t.elementType,node),t.elementType);return;}for(var i=d[dim].lower;i<=d[dim].upper;i++)fill(dim+1,idx.concat(i));}
   fill(0,[]);return {kind:'array',dimensions:d,values:values,elementType:t.elementType};
  }
  return null;
 }
 function getCell(target,e){
  if(target.type==='Identifier'){var c=lookup(e,target.name);if(!c)fail('Identifier '+target.name+' has not been declared.',target,'RUNTIME_UNDECLARED');return c;}
  if(target.type==='ArrayAccess'){
   var base=getCell(target.target,e),arr=base.value;if(!arr||arr.kind!=='array')fail('The selected identifier is not an array.',target,'RUNTIME_TYPE');
   var indices=target.indices.map(x=>Number(evaluate(x,e)));
   if(indices.length!==arr.dimensions.length)fail('The number of array indexes does not match its dimensions.',target,'RUNTIME_ARRAY_BOUNDS');
   indices.forEach((v,i)=>{var d=arr.dimensions[i];if(!Number.isInteger(v)||v<d.lower||v>d.upper)fail('Array index '+v+' is outside the valid range '+d.lower+' to '+d.upper+'.',target,'RUNTIME_ARRAY_BOUNDS');});
   var item=arr.values[indices.join(',')];if(!item)fail('Array element does not exist.',target,'RUNTIME_ARRAY_BOUNDS');return item;
  }
  if(target.type==='FieldAccess'){
   var owner=getCell(target.target,e).value;if(!owner||owner.kind!=='record')fail('Field access requires a record.',target,'RUNTIME_TYPE');
   var field=owner.fields[key(target.field.name)];if(!field)fail('Record has no field named '+target.field.name+'.',target,'RUNTIME_FIELD');return field;
  }
  fail('Invalid assignment target.',target,'RUNTIME_TARGET');
 }
 function expressionCell(node,e){if(!node)return null;if(node.type==='ParenthesizedExpression')return expressionCell(node.expression,e);if(node.type==='Identifier'||node.type==='ArrayAccess'||node.type==='FieldAccess')return getCell(node,e);if(node.type==='FunctionCall'){var routine=functions[key(node.name)];if(routine&&routine.returnType)return {type:typeOfNode(routine.returnType,global)};}return null;}
 function assign(target,value,e,node){
  var c=getCell(target,e);if(c.constant)fail('A CONSTANT cannot be changed.',node||target,'RUNTIME_CONSTANT');
  var t=c.type&&c.type.name;
  if(t==='INTEGER'&&(!Number.isInteger(value)||!Number.isFinite(value)))fail('An INTEGER variable requires a whole-number value.',node||target,'RUNTIME_TYPE');
  if(t==='REAL'&&(typeof value!=='number'||!Number.isFinite(value)))fail('A REAL variable requires a numeric value.',node||target,'RUNTIME_TYPE');
  if(t==='BOOLEAN'&&typeof value!=='boolean')fail('A BOOLEAN variable requires TRUE or FALSE.',node||target,'RUNTIME_TYPE');
  if(t==='CHAR'&&(typeof value!=='string'||value.length!==1))fail('A CHAR variable requires exactly one character.',node||target,'RUNTIME_TYPE');
  if(t==='STRING'&&typeof value!=='string')fail('A STRING variable requires text.',node||target,'RUNTIME_TYPE');
  if(t==='DATE'&&value!==null&&dateOrder(value)===null)fail('A DATE variable requires a valid calendar date in dd/mm/yyyy form.',node||target,'RUNTIME_TYPE');
  c.value=copyValue(value,c.type);
 }
 function fileName(node,e){var v=node.type==='Literal'?node.value:evaluate(node,e);if(typeof v!=='string'||!v)fail('A text-file identifier must resolve to a non-empty STRING.',node,'RUNTIME_FILE');return v;}
 function fileHandle(node,e){var n=fileName(node,e),h=handles[key(n)];if(!h)fail('File '+n+' is not open.',node,'RUNTIME_FILE');return h;}
 function callFunction(name,args,e,node){
  var k=key(name),vals=args.map(a=>evaluate(a,e));
  function arity(expected){if(vals.length!==expected)fail(k+' expects '+expected+' argument'+(expected===1?'':'s')+'.',node,'RUNTIME_FUNCTION_ARGUMENT');}
  switch(k){
   case'LENGTH':arity(1);if(typeof vals[0]!=='string')fail('LENGTH requires a STRING.',node,'RUNTIME_FUNCTION_ARGUMENT');return vals[0].length;
   case'RIGHT':{
    arity(2);if(typeof vals[0]!=='string')fail('RIGHT requires a STRING as its first argument.',node,'RUNTIME_FUNCTION_ARGUMENT');
    var rightCount=Number(vals[1]);if(!Number.isInteger(rightCount)||rightCount<0)fail('RIGHT requires a non-negative INTEGER character count.',node,'RUNTIME_FUNCTION_ARGUMENT');
    return rightCount===0?'':vals[0].slice(-rightCount);
   }
   case'MID':{
    arity(3);if(typeof vals[0]!=='string')fail('MID requires a STRING as its first argument.',node,'RUNTIME_FUNCTION_ARGUMENT');
    var midStart=Number(vals[1]),midLength=Number(vals[2]);if(!Number.isInteger(midStart)||midStart<1||!Number.isInteger(midLength)||midLength<0)fail('MID requires a positive INTEGER start position and a non-negative INTEGER length.',node,'RUNTIME_FUNCTION_ARGUMENT');
    return vals[0].slice(midStart-1,midStart-1+midLength);
   }
   case'LCASE':arity(1);if(typeof vals[0]!=='string'||vals[0].length!==1)fail('LCASE requires a CHAR.',node,'RUNTIME_FUNCTION_ARGUMENT');return vals[0].toLowerCase();
   case'UCASE':arity(1);if(typeof vals[0]!=='string'||vals[0].length!==1)fail('UCASE requires a CHAR.',node,'RUNTIME_FUNCTION_ARGUMENT');return vals[0].toUpperCase();
   case'INT':arity(1);if(typeof vals[0]!=='number'||!Number.isFinite(vals[0]))fail('INT requires a REAL value.',node,'RUNTIME_FUNCTION_ARGUMENT');return Math.trunc(vals[0]);
   case'RAND':arity(1);if(!Number.isInteger(vals[0])||vals[0]<0)fail('RAND requires a non-negative INTEGER upper bound.',node,'RUNTIME_FUNCTION_ARGUMENT');return Math.random()*vals[0];
   case'EOF':{arity(1);var h=fileHandle(args[0],e);if(h.mode!=='READ')fail('EOF can only be used with a file opened in READ mode.',node,'RUNTIME_FILE');return h.position>=h.lines.length;}
   default:{
    var fn=functions[k];if(!fn)fail('Function '+name+' is not defined or supported by this workshop.',node,'RUNTIME_FUNCTION');
    return invoke(fn,vals,args,e,node,true);
   }
  }
 }
 function invoke(routine,values,argNodes,e,node,isFunction){
  if(++callDepth>maxDepth){callDepth--;fail('The routine call-depth safety limit was reached.',node,'RUNTIME_RECURSION');}
  var local=env(global),params=routine.parameters||[];
  try{
   params.forEach((p,i)=>{
    var mode=p.mode||'BYVAL',arg=argNodes&&argNodes[i];
    if(mode==='BYREF'){
     if(!arg)fail('BYREF requires a variable argument.',node);
     local.cells[key(p.name)]=getCell(arg,e);
    }else{
     var pt=typeOfNode(p.dataType,local),v=copyValue(values[i],pt);
     local.cells[key(p.name)]=cell(v,pt);
    }
   });
   executeStatements(routine.body,local);
   if(isFunction)fail('Function '+routine.name+' finished without RETURN.',node,'RUNTIME_RETURN');
   return null;
  }catch(ex){if(ex&&ex.__returnValue!==undefined)return ex.__returnValue;throw ex;}
  finally{callDepth--;}
 }
 function snapshot(e){
  var all=[],seen=Object.create(null);
  for(var p=e;p;p=p.parent)Object.keys(p.cells).forEach(k=>{if(!seen[k]){seen[k]=true;all.push([k,formatValue(p.cells[k].value)]);}});
  all.sort((a,b)=>a[0].localeCompare(b[0]));return all;
 }
 function formatValue(v){
  if(v&&v.kind==='array')return '[ARRAY '+v.dimensions.map(d=>d.lower+':'+d.upper).join(',')+']';
  if(v&&v.kind==='record')return '[RECORD '+v.name+']';
  return format(v);
 }
 function tick(node,e){
  steps++;if(steps>maxSteps)fail('Execution stopped at the '+maxSteps+'-step safety limit. Check for an infinite or unexpectedly large loop.',node,'RUNTIME_STEP_LIMIT');
  var event={step:steps,line:node&&node.span&&node.span.start?node.span.start.line:1,statement:node.type,beforeVariables:snapshot(e),variables:null};
  trace.push(event);return event;
 }
 function executeStatements(list,e){
  for(var i=0;i<list.length;i++)executeStatement(list[i],e);
 }
 function executeStatement(n,e){
  var event=tick(n,e);
  try{
   switch(n.type){
   case'VariableDeclaration':{var t=typeOfNode(n.dataType,e);define(e,n.name,cell(defaultValue(t,n),t));return;}
   case'ConstantDeclaration':{var ct={kind:'scalar',name:n.value.literalType};define(e,n.name,cell(n.value.value,ct,true));return;}
   case'AssignmentStatement':assign(n.target,evaluate(n.value,e),e,n);return;
   case'InputStatement':{
    if(inputIndex>=inputValues.length)fail('INPUT is waiting for a value. Add the next value to the input list and run again.',n,'RUNTIME_INPUT_REQUIRED');
    var target=getCell(n.target,e),raw=inputValues[inputIndex++],v=convertInput(raw,target.type,n);
    assign(n.target,v,e,n);return;
   }
   case'OutputStatement':{
    if(output.length>=maxOutput)fail('Output stopped at the '+maxOutput+'-line safety limit.',n,'RUNTIME_OUTPUT_LIMIT');
    output.push(n.values.map(x=>format(evaluate(x,e))).join(''));return;
   }
   case'IfStatement':executeStatements(evaluate(n.condition,e)?n.thenBody:n.elseBody,e);return;
   case'CaseStatement':{
    var selected=evaluate(n.selector,e),done=false;
    for(var b=0;b<n.branches.length&&!done;b++){var br=n.branches[b];for(var j=0;j<br.values.length;j++){var cv=br.values[j],lo=cv.lower.value,hi=cv.upper?cv.upper.value:lo;if(selected>=lo&&selected<=hi){executeStatements(br.body,e);done=true;break;}}}
    if(!done&&n.otherwiseBody)executeStatements(n.otherwiseBody,e);return;
   }
   case'ForStatement':{
    var start=Number(evaluate(n.start,e)),end=Number(evaluate(n.end,e)),step=n.step?Number(evaluate(n.step,e)):1;
    if(!Number.isInteger(start)||!Number.isInteger(end)||!Number.isInteger(step)||step===0)fail('FOR requires integer bounds and a non-zero integer STEP.',n,'RUNTIME_FOR');
    var control=lookup(e,n.variable);if(!control)control=define(e,n.variable,cell(0,{kind:'scalar',name:'INTEGER'}));
    for(var v=start;(step>0?v<=end:v>=end);v+=step){if(!Number.isSafeInteger(v))fail('FOR counter exceeded the supported integer range.',n);assign({type:'Identifier',name:n.variable},v,e,n);executeStatements(n.body,e);if(steps>maxSteps)fail('Execution step limit reached.',n);}
    return;
   }
   case'WhileStatement':{var guard=0;while(Boolean(evaluate(n.condition,e))){if(++guard>maxSteps)fail('WHILE loop exceeded the execution safety limit.',n);executeStatements(n.body,e);}return;}
   case'RepeatStatement':{var rep=0;do{if(++rep>maxSteps)fail('REPEAT loop exceeded the execution safety limit.',n);executeStatements(n.body,e);}while(!Boolean(evaluate(n.condition,e)));return;}
   case'ProcedureCall':{var proc=procedures[key(n.name)];if(!proc)fail('Procedure '+n.name+' is not defined.',n,'RUNTIME_PROCEDURE');var vals=n.arguments.map(a=>evaluate(a,e));invoke(proc,vals,n.arguments,e,n,false);return;}
   case'ReturnStatement':{var ret={__returnValue:evaluate(n.value,e)};throw ret;}
   case'OpenFileStatement':{
    var name=fileName(n.file,e),k=key(name),mode=n.mode;
    if(handles[k])fail('File '+name+' is already open.',n,'RUNTIME_FILE');
    if(mode==='READ'&&!Object.prototype.hasOwnProperty.call(files,k))fail('File '+name+' does not exist in the virtual file system.',n,'RUNTIME_FILE');
    if(mode==='WRITE')files[k]=[];
    if(mode==='APPEND'&&!files[k])files[k]=[];
    handles[k]={name:name,mode:mode,position:0,lines:files[k]};return;
   }
   case'ReadFileStatement':{var rh=fileHandle(n.file,e);if(rh.mode!=='READ')fail('The file must be open in READ mode.',n,'RUNTIME_FILE');if(rh.position>=rh.lines.length)fail('READFILE cannot read beyond EOF.',n,'RUNTIME_EOF');assign(n.target,rh.lines[rh.position++],e,n);return;}
   case'WriteFileStatement':{var wh=fileHandle(n.file,e);if(wh.mode!=='WRITE'&&wh.mode!=='APPEND')fail('The file must be open in WRITE or APPEND mode.',n,'RUNTIME_FILE');if(wh.lines.length>=5000)fail('Virtual file exceeded the 5000-line safety limit.',n,'RUNTIME_FILE_LIMIT');wh.lines.push(format(evaluate(n.value,e)));return;}
   case'CloseFileStatement':{var ch=fileHandle(n.file,e);files[key(ch.name)]=ch.lines;delete handles[key(ch.name)];return;}
    default:fail('Unsupported statement node '+n.type+'.',n,'RUNTIME_AST');
   }
  }finally{event.variables=snapshot(e);}
 }
 function convertInput(raw,t,node){
  var s=String(raw);
  switch(t&&t.name){
   case'INTEGER':if(!/^[+-]?\d+$/.test(s.trim()))fail('Input "'+s+'" is not a valid INTEGER.',node,'RUNTIME_INPUT_TYPE');return safeNumber(Number(s),node);
   case'REAL':if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s.trim()))fail('Input "'+s+'" is not a valid REAL.',node,'RUNTIME_INPUT_TYPE');return safeNumber(Number(s),node);
   case'BOOLEAN':if(/^TRUE$/i.test(s.trim()))return true;if(/^FALSE$/i.test(s.trim()))return false;fail('Input must be TRUE or FALSE for a BOOLEAN variable.',node,'RUNTIME_INPUT_TYPE');break;
   case'CHAR':if(s.length!==1)fail('Input must contain exactly one character for a CHAR variable.',node,'RUNTIME_INPUT_TYPE');return s;
   case'DATE':if(dateOrder(s)===null)fail('DATE input must be a valid calendar date in dd/mm/yyyy form.',node,'RUNTIME_INPUT_TYPE');return s;
   case'STRING':return s;
   default:return s;
  }
 }
 function execute(){
  var initialVariables=[];
  try{
   if(!ast||ast.type!=='Program')fail('A parsed Program AST is required.');
   ast.body.forEach(n=>{if(n.type==='RecordTypeDeclaration')types[key(n.name)]=n;if(n.type==='ProcedureDeclaration')procedures[key(n.name)]=n;if(n.type==='FunctionDeclaration')functions[key(n.name)]=n;});
   ast.body.forEach(n=>{if(n.type==='VariableDeclaration'||n.type==='ConstantDeclaration')executeStatement(n,global);});
   initialVariables=snapshot(global);
   ast.body.forEach(n=>{if(['RecordTypeDeclaration','ProcedureDeclaration','FunctionDeclaration','VariableDeclaration','ConstantDeclaration'].indexOf(n.type)===-1)executeStatement(n,global);});
   Object.keys(handles).forEach(k=>{files[k]=handles[k].lines;});
   return {ok:true,output:output.slice(),trace:trace.slice(),initialVariables:initialVariables,variables:snapshot(global),files:clone(files),steps:steps,inputsUsed:inputIndex};
  }catch(error){
   return {ok:false,output:output.slice(),trace:trace.slice(),initialVariables:initialVariables,variables:snapshot(global),files:clone(files),steps:steps,inputsUsed:inputIndex,error:{code:error.code||'RUNTIME_ERROR',message:error.message||String(error),line:error.line||1,column:error.column||1}};
  }
 }
 return {run:execute};
}
function executeSource(source,options){
 if(!root.PseudocodeLexer||!root.PseudocodeParser) return {ok:false,error:{code:'LIBRARY_MISSING',message:'The pseudocode lexer or parser has not loaded.',line:1,column:1},output:[],trace:[],variables:[]};
 var parsed=root.PseudocodeParser.parse(source,options);
 if(!parsed.ast)return {ok:false,error:parsed.diagnostics[0],diagnostics:parsed.diagnostics,output:[],trace:[],variables:[]};
 var diagnostics=[];
 if(root.PseudocodeSemanticAnalyzer){var semantic=root.PseudocodeSemanticAnalyzer.analyze(parsed.ast,options);diagnostics=semantic.diagnostics||[];var errors=diagnostics.filter(d=>d.severity==='error');if(errors.length)return {ok:false,error:errors[0],diagnostics:diagnostics,output:[],trace:[],variables:[]};}
 var result=createRuntime(parsed.ast,options).run();result.diagnostics=diagnostics;return result;
}
root.PseudocodeRuntime={create:createRuntime,executeSource:executeSource,RuntimeError:RuntimeError};
})(typeof window!=='undefined'?window:globalThis);
