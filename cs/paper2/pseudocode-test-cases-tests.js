'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({console,Set,Map,Math,Number,String,Array,Object,Date,RegExp,BigInt,JSON,Error,TypeError,parseInt,parseFloat,isFinite});
context.globalThis=context;
for(const file of ['pseudocode-lexer.js','pseudocode-parser.js','pseudocode-semantic-analyser.js','pseudocode-runtime.js','pseudocode-test-cases.js']){
 vm.runInContext(fs.readFileSync('cs/paper2/'+file,'utf8'),context,{filename:file});
}
const tests=context.PseudocodeTestCases;
const examples={
 'Running total':`DECLARE Total : INTEGER
DECLARE Counter : INTEGER
Total ← 0
FOR Counter ← 1 TO 5
 Total ← Total + Counter
NEXT Counter
OUTPUT "Total = ", Total`,
 'Interactive input':`DECLARE StudentName : STRING
DECLARE Score : INTEGER
INPUT StudentName
INPUT Score
IF Score >= 50 THEN
 OUTPUT StudentName, " passed."
ELSE
 OUTPUT StudentName, " needs more practice."
ENDIF`,
 'Array traversal':`DECLARE Values : ARRAY[0:4] OF INTEGER
DECLARE Index : INTEGER
DECLARE Total : INTEGER
Total ← 0
Values[0] ← 5
Values[1] ← 8
Values[2] ← 2
Values[3] ← 9
Values[4] ← 6
FOR Index ← 0 TO 4
 Total ← Total + Values[Index]
NEXT Index
OUTPUT "Sum = ", Total`,
 'Procedure and BYREF':`PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)
 DECLARE Temp : INTEGER
 Temp ← First
 First ← Second
 Second ← Temp
ENDPROCEDURE
DECLARE A : INTEGER
DECLARE B : INTEGER
A ← 4
B ← 9
CALL Swap(A, B)
OUTPUT A, " | ", B`,
 'Function':`FUNCTION Square(Number : INTEGER) RETURNS INTEGER
 RETURN Number * Number
ENDFUNCTION
DECLARE Answer : INTEGER
Answer ← Square(7)
OUTPUT Answer`,
 'Text-file writing':`OPENFILE "Report.txt" FOR WRITE
WRITEFILE "Report.txt", "StudyHub pseudocode workshop"
WRITEFILE "Report.txt", "Virtual files stay in this run only."
CLOSEFILE "Report.txt"
OUTPUT "Two lines written to the virtual file."`
};
assert.deepEqual(Array.from(tests.names),Object.keys(examples));
for(const [name,source] of Object.entries(examples)){
 const result=tests.run(name,source,context.PseudocodeRuntime);
 assert.equal(result.available,true,name+' test profile should be available');
 assert.equal(result.passed,result.total,name+' example cases should pass');
}
const mismatch=tests.run('Running total','OUTPUT "wrong"',context.PseudocodeRuntime);
assert.equal(mismatch.passed,0,'Incorrect output must fail an example test');
assert.equal(tests.run('Unknown','',context.PseudocodeRuntime).available,false,'Unknown examples must not invent tests');
console.log('Workshop example test cases: all six profiles pass; incorrect and unknown profiles are handled.');
