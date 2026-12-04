'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({console,Set,Map,Math,Number,String,Array,Object,Date,RegExp,BigInt,JSON,Error,TypeError,parseInt,parseFloat,isFinite});
context.globalThis=context;
for(const file of ['pseudocode-lexer.js','pseudocode-parser.js','pseudocode-semantic-analyser.js','pseudocode-runtime.js']){
 vm.runInContext(fs.readFileSync('cs/paper2/'+file,'utf8'),context,{filename:file});
}
function run(source,inputs,files){return context.PseudocodeRuntime.executeSource(source,{inputs:inputs||[],files:files||{}});}
function ok(source,expected,inputs){
 const r=run(source,inputs);assert.equal(r.ok,true,JSON.stringify(r.error));assert.deepEqual(Array.from(r.output),expected);return r;
}
ok('DECLARE A : INTEGER\nDECLARE B : INTEGER\nDECLARE Q : REAL\nDECLARE Whole : INTEGER\nDECLARE R : INTEGER\nA ← 7\nB ← 2\nQ ← A / B\nWhole ← A DIV B\nR ← A MOD B\nOUTPUT Q, "|", Whole, "|", R',['3.5|3|1']);
ok('DECLARE Total : INTEGER\nDECLARE I : INTEGER\nTotal ← 0\nFOR I ← 1 TO 5\n Total ← Total + I\nNEXT I\nOUTPUT Total',['15']);
ok('DECLARE Score : INTEGER\nINPUT Score\nIF Score >= 50 THEN\n OUTPUT "Pass"\nELSE\n OUTPUT "Fail"\nENDIF',[ 'Pass' ],['50']);
ok('DECLARE Move : CHAR\nDECLARE Position : INTEGER\nMove ← \'D\'\nPosition ← 5\nCASE OF Move\n \'W\' : Position ← Position - 10\n \'D\' : Position ← Position + 1\n OTHERWISE : OUTPUT "Invalid"\nENDCASE\nOUTPUT Position',['6']);
ok('DECLARE I : INTEGER\nFOR I ← 1 TO 3 STEP -1\n OUTPUT I\nNEXT I\nOUTPUT "Done"',['Done']);
ok('PROCEDURE Increase(BYVAL Number : INTEGER)\n Number ← Number + 1\nENDPROCEDURE\nDECLARE Value : INTEGER\nValue ← 5\nCALL Increase(Value)\nOUTPUT Value',['5']);
ok('PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)\n DECLARE Temp : INTEGER\n Temp ← First\n First ← Second\n Second ← Temp\nENDPROCEDURE\nDECLARE A : INTEGER\nDECLARE B : INTEGER\nA ← 4\nB ← 9\nCALL Swap(A, B)\nOUTPUT A, "|", B',['9|4']);
ok('FUNCTION Square(Number : INTEGER) RETURNS INTEGER\n RETURN Number * Number\nENDFUNCTION\nDECLARE Answer : INTEGER\nAnswer ← Square(4)\nOUTPUT Answer',['16']);
ok('DECLARE Values : ARRAY[0:2] OF INTEGER\nValues[0] ← 4\nValues[1] ← 7\nValues[2] ← 9\nOUTPUT Values[0], "|", Values[1], "|", Values[2]',['4|7|9']);
ok('TYPE StudentRecord\n DECLARE Name : STRING\n DECLARE Score : INTEGER\nENDTYPE\nDECLARE Students : ARRAY[1:2] OF StudentRecord\nStudents[1].Name ← "Amina"\nStudents[1].Score ← 82\nStudents[2].Name ← "Bilal"\nStudents[2].Score ← 76\nOUTPUT Students[2].Name, "|", Students[2].Score',['Bilal|76']);
ok('DECLARE Count : INTEGER\nDECLARE Rate : REAL\nDECLARE Initial : CHAR\nDECLARE Name : STRING\nDECLARE Active : BOOLEAN\nDECLARE StartDate : DATE\nINPUT Count\nINPUT Rate\nINPUT Initial\nINPUT Name\nINPUT Active\nINPUT StartDate\nOUTPUT Count, "|", Rate, "|", Initial, "|", Name, "|", Active, "|", StartDate',['12|3.5|Q|Hello|TRUE|04/12/2026'],['12','3.5','Q','Hello','TRUE','04/12/2026']);
const zeroAst=context.PseudocodeParser.parse('DECLARE A : INTEGER\nA ← 5 / 0\nOUTPUT A').ast;const zero=context.PseudocodeRuntime.create(zeroAst).run();assert.equal(zero.ok,false);assert.equal(zero.error.code,'RUNTIME_DIV_ZERO');
const boundsAst=context.PseudocodeParser.parse('DECLARE Values : ARRAY[1:3] OF INTEGER\nOUTPUT Values[4]').ast;const bounds=context.PseudocodeRuntime.create(boundsAst).run();assert.equal(bounds.ok,false);assert.equal(bounds.error.code,'RUNTIME_ARRAY_BOUNDS');
const missing=run('DECLARE Number : INTEGER\nINPUT Number');assert.equal(missing.ok,false);assert.equal(missing.error.code,'RUNTIME_INPUT_REQUIRED');
const trace=run('DECLARE N : INTEGER\nN ← 2\nOUTPUT N');assert.equal(trace.ok,true);assert.ok(trace.trace.length>=3);assert.ok(trace.trace.some(x=>x.statement==='OutputStatement'));

ok('FUNCTION AddOne(N : INTEGER) RETURNS INTEGER
 RETURN N + 1
ENDFUNCTION
FUNCTION Twice(N : INTEGER) RETURNS INTEGER
 RETURN AddOne(AddOne(N))
ENDFUNCTION
DECLARE Answer : INTEGER
Answer ← Twice(4)
OUTPUT Answer',['6']);
const readFile=run('DECLARE FileName : STRING
DECLARE LineOfText : STRING
FileName ← "TimeTaken.txt"
OPENFILE FileName FOR READ
WHILE NOT EOF(FileName)
 READFILE FileName, LineOfText
 OUTPUT LineOfText
ENDWHILE
CLOSEFILE FileName',[],{'TimeTaken.txt':['first','second']});
assert.equal(readFile.ok,true,JSON.stringify(readFile.error));assert.deepEqual(Array.from(readFile.output),['first','second']);
const emptyFile=run('OPENFILE "Empty.txt" FOR READ
IF EOF("Empty.txt") THEN
 OUTPUT "Empty"
ENDIF
CLOSEFILE "Empty.txt"',[],{'Empty.txt':[]});
assert.equal(emptyFile.ok,true,JSON.stringify(emptyFile.error));assert.deepEqual(Array.from(emptyFile.output),['Empty']);
const appendFile=run('OPENFILE "Log.txt" FOR APPEND
WRITEFILE "Log.txt", "third"
CLOSEFILE "Log.txt"',[],{'Log.txt':['first','second']});
assert.equal(appendFile.ok,true,JSON.stringify(appendFile.error));assert.deepEqual(Array.from(appendFile.files.LOG),['first','second','third']);
const overwriteFile=run('OPENFILE "Log.txt" FOR WRITE
WRITEFILE "Log.txt", "replacement"
CLOSEFILE "Log.txt"',[],{'Log.txt':['old','content']});
assert.equal(overwriteFile.ok,true,JSON.stringify(overwriteFile.error));assert.deepEqual(Array.from(overwriteFile.files.LOG),['replacement']);
const missingFile=run('OPENFILE "Missing.txt" FOR READ');
assert.equal(missingFile.ok,false);assert.equal(missingFile.error.code,'RUNTIME_FILE');
const eofFile=run('DECLARE Line : STRING
OPENFILE "Input.txt" FOR READ
READFILE "Input.txt", Line
READFILE "Input.txt", Line
CLOSEFILE "Input.txt"',[],{'Input.txt':['only one']});
assert.equal(eofFile.ok,false);assert.equal(eofFile.error.code,'RUNTIME_EOF');
const leapDate=run('DECLARE StartDate : DATE
INPUT StartDate
OUTPUT StartDate',['29/02/2024']);
assert.equal(leapDate.ok,true,JSON.stringify(leapDate.error));assert.deepEqual(Array.from(leapDate.output),['29/02/2024']);
const invalidDate=run('DECLARE StartDate : DATE
INPUT StartDate',['29/02/2025']);
assert.equal(invalidDate.ok,false);assert.equal(invalidDate.error.code,'RUNTIME_INPUT_TYPE');
const invalidInteger=run('DECLARE Count : INTEGER
INPUT Count',['12.5']);
assert.equal(invalidInteger.ok,false);assert.equal(invalidInteger.error.code,'RUNTIME_INPUT_TYPE');
const wrongFileMode=run('OPENFILE "Input.txt" FOR READ
WRITEFILE "Input.txt", "no"',[],{'Input.txt':['line']});
assert.equal(wrongFileMode.ok,false);assert.equal(wrongFileMode.error.code,'RUNTIME_FILE');
const unclosedWrite=run('OPENFILE "New.txt" FOR WRITE
WRITEFILE "New.txt", "saved"');
assert.equal(unclosedWrite.ok,true,JSON.stringify(unclosedWrite.error));assert.deepEqual(Array.from(unclosedWrite.files.NEW),['saved']);

console.log('Pseudocode runtime tests passed: core execution, nested calls, virtual-file lifecycle, date/input validation, safety guards and trace assertions.');
