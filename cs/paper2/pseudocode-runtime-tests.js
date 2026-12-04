'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({console,Set,Map,Math,Number,String,Array,Object,Date,RegExp,BigInt,JSON,Error,TypeError,parseInt,parseFloat,isFinite});
context.globalThis=context;
for(const file of ['pseudocode-lexer.js','pseudocode-parser.js','pseudocode-semantic-analyser.js','pseudocode-runtime.js']){
 vm.runInContext(fs.readFileSync('cs/paper2/'+file,'utf8'),context,{filename:file});
}
function run(source,inputs,files){return context.PseudocodeRuntime.executeSource(source,{inputs:inputs||[],files:files||{}});}
function runRuntime(source,inputs,files){const parsed=context.PseudocodeParser.parse(source);assert.ok(parsed.ast,JSON.stringify(parsed.diagnostics));return context.PseudocodeRuntime.create(parsed.ast,{inputs:inputs||[],files:files||{}}).run();}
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
ok(`DECLARE Original : ARRAY[1:2] OF INTEGER
DECLARE Saved : ARRAY[1:2] OF INTEGER
Original[1] ← 7
Saved ← Original
Original[1] ← 9
OUTPUT Saved[1], "|", Original[1]`,['7|9']);
ok(`DECLARE Source : ARRAY[1:2] OF INTEGER
DECLARE Destination : ARRAY[0:1] OF INTEGER
Source[1] ← 4
Source[2] ← 9
Destination ← Source
OUTPUT Destination[0], "|", Destination[1]`,['4|9']);
ok(`PROCEDURE ChangeFirst(BYVAL Data : ARRAY[0:1] OF INTEGER)
 Data[0] ← 99
ENDPROCEDURE
DECLARE Values : ARRAY[1:2] OF INTEGER
Values[1] ← 7
CALL ChangeFirst(Values)
OUTPUT Values[1]`,['7']);
ok(`TYPE StudentRecord
 DECLARE Score : INTEGER
ENDTYPE
DECLARE Original : StudentRecord
DECLARE Saved : StudentRecord
Original.Score ← 7
Saved ← Original
Original.Score ← 9
OUTPUT Saved.Score, "|", Original.Score`,['7|9']);
ok(`PROCEDURE ChangeFirst(BYVAL Data : ARRAY[1:2] OF INTEGER)
 Data[1] ← 99
ENDPROCEDURE
DECLARE Values : ARRAY[1:2] OF INTEGER
Values[1] ← 7
CALL ChangeFirst(Values)
OUTPUT Values[1]`,['7']);
ok(`TYPE StudentRecord
 DECLARE Score : INTEGER
ENDTYPE
PROCEDURE ChangeScore(BYVAL Item : StudentRecord)
 Item.Score ← 99
ENDPROCEDURE
DECLARE Pupil : StudentRecord
Pupil.Score ← 7
CALL ChangeScore(Pupil)
OUTPUT Pupil.Score`,['7']);
ok('DECLARE Count : INTEGER\nDECLARE Rate : REAL\nDECLARE Initial : CHAR\nDECLARE Name : STRING\nDECLARE Active : BOOLEAN\nDECLARE StartDate : DATE\nINPUT Count\nINPUT Rate\nINPUT Initial\nINPUT Name\nINPUT Active\nINPUT StartDate\nOUTPUT Count, "|", Rate, "|", Initial, "|", Name, "|", Active, "|", StartDate',['12|3.5|Q|Hello|TRUE|04/12/2026'],['12','3.5','Q','Hello','TRUE','04/12/2026']);
const zeroAst=context.PseudocodeParser.parse('DECLARE A : INTEGER\nA ← 5 / 0\nOUTPUT A').ast;const zero=context.PseudocodeRuntime.create(zeroAst).run();assert.equal(zero.ok,false);assert.equal(zero.error.code,'RUNTIME_DIV_ZERO');
const boundsAst=context.PseudocodeParser.parse('DECLARE Values : ARRAY[1:3] OF INTEGER\nOUTPUT Values[4]').ast;const bounds=context.PseudocodeRuntime.create(boundsAst).run();assert.equal(bounds.ok,false);assert.equal(bounds.error.code,'RUNTIME_ARRAY_BOUNDS');
const missing=run('DECLARE Number : INTEGER\nINPUT Number');assert.equal(missing.ok,false);assert.equal(missing.error.code,'RUNTIME_INPUT_REQUIRED');
const trace=run('DECLARE N : INTEGER\nN ← 2\nOUTPUT N');assert.equal(trace.ok,true);assert.ok(trace.trace.length>=3);assert.ok(trace.trace.some(x=>x.statement==='OutputStatement'));const assignmentTrace=trace.trace.find(x=>x.statement==='AssignmentStatement');assert.ok(assignmentTrace);assert.deepEqual(Array.from(assignmentTrace.beforeVariables[0]),['N','0']);assert.deepEqual(Array.from(assignmentTrace.variables[0]),['N','2']);

ok("FUNCTION AddOne(N : INTEGER) RETURNS INTEGER\n RETURN N + 1\nENDFUNCTION\nFUNCTION Twice(N : INTEGER) RETURNS INTEGER\n RETURN AddOne(AddOne(N))\nENDFUNCTION\nDECLARE Answer : INTEGER\nAnswer ← Twice(4)\nOUTPUT Answer",['6']);
const readFile=run("DECLARE FileName : STRING\nDECLARE LineOfText : STRING\nFileName ← \"TimeTaken.txt\"\nOPENFILE FileName FOR READ\nWHILE NOT EOF(FileName)\n READFILE FileName, LineOfText\n OUTPUT LineOfText\nENDWHILE\nCLOSEFILE FileName",[],{'TimeTaken.txt':['first','second']});
assert.equal(readFile.ok,true,JSON.stringify(readFile.error));assert.deepEqual(Array.from(readFile.output),['first','second']);
const emptyFile=run("OPENFILE \"Empty.txt\" FOR READ\nIF EOF(\"Empty.txt\") THEN\n OUTPUT \"Empty\"\nENDIF\nCLOSEFILE \"Empty.txt\"",[],{'Empty.txt':[]});
assert.equal(emptyFile.ok,true,JSON.stringify(emptyFile.error));assert.deepEqual(Array.from(emptyFile.output),['Empty']);
const appendFile=run("OPENFILE \"Log.txt\" FOR APPEND\nWRITEFILE \"Log.txt\", \"third\"\nCLOSEFILE \"Log.txt\"",[],{'Log.txt':['first','second']});
assert.equal(appendFile.ok,true,JSON.stringify(appendFile.error));assert.deepEqual(Array.from(appendFile.files['LOG.TXT']),['first','second','third']);
const overwriteFile=run("OPENFILE \"Log.txt\" FOR WRITE\nWRITEFILE \"Log.txt\", \"replacement\"\nCLOSEFILE \"Log.txt\"",[],{'Log.txt':['old','content']});
assert.equal(overwriteFile.ok,true,JSON.stringify(overwriteFile.error));assert.deepEqual(Array.from(overwriteFile.files['LOG.TXT']),['replacement']);
const missingFile=runRuntime("OPENFILE \"Missing.txt\" FOR READ\nCLOSEFILE \"Missing.txt\"");
assert.equal(missingFile.ok,false);assert.equal(missingFile.error.code,'RUNTIME_FILE');
const eofFile=run("DECLARE Line : STRING\nOPENFILE \"Input.txt\" FOR READ\nREADFILE \"Input.txt\", Line\nREADFILE \"Input.txt\", Line\nCLOSEFILE \"Input.txt\"",[],{'Input.txt':['only one']});
assert.equal(eofFile.ok,false);assert.equal(eofFile.error.code,'RUNTIME_EOF');
const leapDate=run("DECLARE StartDate : DATE\nINPUT StartDate\nOUTPUT StartDate",['29/02/2024']);
assert.equal(leapDate.ok,true,JSON.stringify(leapDate.error));assert.deepEqual(Array.from(leapDate.output),['29/02/2024']);
const invalidDate=run("DECLARE StartDate : DATE\nINPUT StartDate",['29/02/2025']);
assert.equal(invalidDate.ok,false);assert.equal(invalidDate.error.code,'RUNTIME_INPUT_TYPE');
const invalidDateAssignment=runRuntime('DECLARE StartDate : DATE\nStartDate ← "31/02/2025"');
assert.equal(invalidDateAssignment.ok,false);assert.equal(invalidDateAssignment.error.code,'RUNTIME_TYPE');
const invalidInteger=run("DECLARE Count : INTEGER\nINPUT Count",['12.5']);
assert.equal(invalidInteger.ok,false);assert.equal(invalidInteger.error.code,'RUNTIME_INPUT_TYPE');
ok(`OUTPUT RIGHT("ABC", 0)
OUTPUT RIGHT("ABC", 2)
OUTPUT LCASE('W'), UCASE('h')
OUTPUT INT(-3.9)`,['','BC','wH','-3']);
const randomValue=run("DECLARE Sample : REAL\nSample ← RAND(5)\nOUTPUT Sample");
assert.equal(randomValue.ok,true,JSON.stringify(randomValue.error));const randomNumber=Number(randomValue.output[0]);assert.ok(Number.isFinite(randomNumber)&&randomNumber>=0&&randomNumber<5);
const invalidRandom=run("OUTPUT RAND(-1)");
assert.equal(invalidRandom.ok,false);assert.equal(invalidRandom.error.code,'RUNTIME_FUNCTION_ARGUMENT');
ok(`OUTPUT LENGTH("Happy Days")
OUTPUT LENGTH("")
OUTPUT MID("ABCDEFGH", 2, 3)
OUTPUT MID("ABCDEFGH", 1, 3)`,['10','0','BCD','ABC']);
ok("DECLARE Counter : INTEGER\ncounter ← 5\nOUTPUT COUNTER",['5']);
ok(`CONSTANT Limit = 10
DECLARE Value : INTEGER
Value ← limit
OUTPUT VALUE`,['10']);
const constantMutation=runRuntime(`CONSTANT Limit = 10
Limit ← 11`);
assert.equal(constantMutation.ok,false);assert.equal(constantMutation.error.code,'RUNTIME_CONSTANT');
ok(`IF (TRUE AND (NOT FALSE)) OR FALSE THEN
 OUTPUT "logic"
ELSE
 OUTPUT "wrong"
ENDIF`,['logic']);
const zeroRandom=run("OUTPUT RAND(0)");
assert.equal(zeroRandom.ok,true,JSON.stringify(zeroRandom.error));assert.deepEqual(Array.from(zeroRandom.output),['0']);
const yearZero=run("DECLARE StartDate : DATE\nINPUT StartDate",['01/01/0000']);
assert.equal(yearZero.ok,false);assert.equal(yearZero.error.code,'RUNTIME_INPUT_TYPE');
const eofWrite=runRuntime(`OPENFILE "Output.txt" FOR WRITE
OUTPUT EOF("Output.txt")`);
assert.equal(eofWrite.ok,false);assert.equal(eofWrite.error.code,'RUNTIME_FILE');
const wrongFileMode=runRuntime("OPENFILE \"Input.txt\" FOR READ\nWRITEFILE \"Input.txt\", \"no\"",[],{'Input.txt':['line']});
assert.equal(wrongFileMode.ok,false);assert.equal(wrongFileMode.error.code,'RUNTIME_FILE');
const unclosedWrite=runRuntime("OPENFILE \"New.txt\" FOR WRITE\nWRITEFILE \"New.txt\", \"saved\"");
assert.equal(unclosedWrite.ok,true,JSON.stringify(unclosedWrite.error));assert.deepEqual(Array.from(unclosedWrite.files['NEW.TXT']),['saved']);
ok("DECLARE I : INTEGER\nFOR I ← 3 TO 1 STEP -1\n OUTPUT I\nNEXT I",['3','2','1']);
ok("DECLARE I : INTEGER\nDECLARE Total : INTEGER\nI ← 0\nTotal ← 0\nWHILE I < 3\n I ← I + 1\n Total ← Total + I\nENDWHILE\nOUTPUT Total",['6']);
ok("DECLARE I : INTEGER\nI ← 0\nREPEAT\n I ← I + 1\nUNTIL I = 3\nOUTPUT I",['3']);
ok("DECLARE Grid : ARRAY[1:2,1:2] OF INTEGER\nGrid[1,1] ← 3\nGrid[1,2] ← 4\nGrid[2,1] ← 5\nGrid[2,2] ← 6\nOUTPUT Grid[1,2], \"|\", Grid[2,1]",['4|5']);
ok("PROCEDURE Increase(BYREF Number : INTEGER)\n Number ← Number + 1\nENDPROCEDURE\nDECLARE Values : ARRAY[1:2] OF INTEGER\nValues[1] ← 10\nValues[2] ← 20\nCALL Increase(Values[2])\nOUTPUT Values[1], \"|\", Values[2]",['10|21']);
ok("FUNCTION Bigger(A : INTEGER, B : INTEGER) RETURNS INTEGER\n IF A > B THEN\n  RETURN A\n ELSE\n  RETURN B\n ENDIF\nENDFUNCTION\nOUTPUT Bigger(7, 9)",['9']);
const earlyDate=run("DECLARE StartDate : DATE\nINPUT StartDate\nOUTPUT StartDate",['01/01/0001']);
const chronologicalDates=run(`DECLARE Earlier : DATE
DECLARE Later : DATE
INPUT Earlier
INPUT Later
IF Earlier < Later THEN
 OUTPUT "Chronological"
ELSE
 OUTPUT "Wrong order"
ENDIF`,['31/12/2025','01/01/2026']);
assert.equal(chronologicalDates.ok,true,JSON.stringify(chronologicalDates.error));assert.deepEqual(Array.from(chronologicalDates.output),['Chronological']);
const reversedChronologicalDates=run(`DECLARE Earlier : DATE
DECLARE Later : DATE
INPUT Earlier
INPUT Later
IF Earlier > Later THEN
 OUTPUT "Chronological"
ELSE
 OUTPUT "Wrong order"
ENDIF`,['02/01/2025','31/12/2024']);
assert.equal(reversedChronologicalDates.ok,true,JSON.stringify(reversedChronologicalDates.error));assert.deepEqual(Array.from(reversedChronologicalDates.output),['Chronological']);
const dateFunctionComparison=run(`FUNCTION IdentityDate(Value : DATE) RETURNS DATE
 RETURN Value
ENDFUNCTION
DECLARE Earlier : DATE
DECLARE Later : DATE
INPUT Earlier
INPUT Later
IF IdentityDate(Earlier) < Later THEN
 OUTPUT "Function date"
ELSE
 OUTPUT "Wrong order"
ENDIF`,['31/12/2025','01/01/2026']);
assert.equal(dateFunctionComparison.ok,true,JSON.stringify(dateFunctionComparison.error));assert.deepEqual(Array.from(dateFunctionComparison.output),['Function date']);
const arrayDateComparison=run(`DECLARE Dates : ARRAY[1:2] OF DATE
INPUT Dates[1]
INPUT Dates[2]
IF Dates[1] < Dates[2] THEN
 OUTPUT "Array date"
ELSE
 OUTPUT "Wrong order"
ENDIF`,['31/12/2025','01/01/2026']);
assert.equal(arrayDateComparison.ok,true,JSON.stringify(arrayDateComparison.error));assert.deepEqual(Array.from(arrayDateComparison.output),['Array date']);
const recordDateComparison=run(`TYPE EventRecord
 DECLARE StartDate : DATE
ENDTYPE
DECLARE First : EventRecord
DECLARE Second : EventRecord
INPUT First.StartDate
INPUT Second.StartDate
IF First.StartDate < Second.StartDate THEN
 OUTPUT "Record date"
ELSE
 OUTPUT "Wrong order"
ENDIF`,['31/12/2025','01/01/2026']);
assert.equal(recordDateComparison.ok,true,JSON.stringify(recordDateComparison.error));assert.deepEqual(Array.from(recordDateComparison.output),['Record date']);
assert.equal(earlyDate.ok,true,JSON.stringify(earlyDate.error));assert.deepEqual(Array.from(earlyDate.output),['01/01/0001']);
const stepAst=context.PseudocodeParser.parse("WHILE TRUE\n OUTPUT \"x\"\nENDWHILE").ast;
const stepLimit=context.PseudocodeRuntime.create(stepAst,{maxSteps:100}).run();
assert.equal(stepLimit.ok,false);assert.equal(stepLimit.error.code,'RUNTIME_STEP_LIMIT');
const outputAst=context.PseudocodeParser.parse(Array.from({length:11},()=> 'OUTPUT \"x\"').join('\n')).ast;
const outputLimit=context.PseudocodeRuntime.create(outputAst,{maxOutput:10}).run();
assert.equal(outputLimit.ok,false);assert.equal(outputLimit.error.code,'RUNTIME_OUTPUT_LIMIT');
const recursionAst=context.PseudocodeParser.parse("FUNCTION Recurse(N : INTEGER) RETURNS INTEGER\n RETURN Recurse(N + 1)\nENDFUNCTION\nDECLARE Answer : INTEGER\nAnswer ← Recurse(0)").ast;
const recursionLimit=context.PseudocodeRuntime.create(recursionAst,{maxDepth:5}).run();
assert.equal(recursionLimit.ok,false);assert.equal(recursionLimit.error.code,'RUNTIME_RECURSION');


const initialState=run(`DECLARE Total : INTEGER
DECLARE Label : STRING
Total ← 0
Label ← "start"
Total ← Total + 5
Label ← "finished"
OUTPUT Total`);
assert.equal(initialState.ok,true,JSON.stringify(initialState.error));
assert.deepEqual(Array.from(initialState.initialVariables, pair => Array.from(pair)),[['LABEL',''],['TOTAL','0']]);
assert.deepEqual(Array.from(initialState.variables, pair => Array.from(pair)),[['LABEL','finished'],['TOTAL','5']]);
const failedAfterMutation=run(`DECLARE Count : INTEGER
Count ← 4
Count ← Count + 1
OUTPUT 1 / 0`);
assert.equal(failedAfterMutation.ok,false);
assert.deepEqual(Array.from(failedAfterMutation.initialVariables, pair => Array.from(pair)),[['COUNT','0']]);
assert.deepEqual(Array.from(failedAfterMutation.variables, pair => Array.from(pair)),[['COUNT','5']]);

console.log('Pseudocode runtime acceptance tests passed: loops, nested calls, multidimensional arrays, BYREF, virtual files, date/input validation and execution limits.');
