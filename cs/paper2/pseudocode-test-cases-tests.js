'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({console,Set,Map,Math,Number,String,Array,Object,Date,RegExp,BigInt,JSON,Error,TypeError,parseInt,parseFloat,isFinite});
context.globalThis=context;
for(const file of ['pseudocode-lexer.js','pseudocode-parser.js','pseudocode-semantic-analyser.js','pseudocode-runtime.js','pseudocode-examples.js','pseudocode-test-cases.js']){
 vm.runInContext(fs.readFileSync('cs/paper2/'+file,'utf8'),context,{filename:file});
}
const tests=context.PseudocodeTestCases;
const examples=context.PseudocodeExamples;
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
