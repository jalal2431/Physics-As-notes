'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({ console, Set, Map, Math, Number, String, Array, Object, Date, RegExp, BigInt, JSON, Error, TypeError, parseInt, parseFloat, isFinite });
context.globalThis = context;
for (const file of ['pseudocode-lexer.js','pseudocode-parser.js','pseudocode-semantic-analyser.js']) {
  vm.runInContext(fs.readFileSync('cs/paper2/' + file, 'utf8'), context, { filename: file });
}
const source = [
  'DECLARE Total : INTEGER',
  'DECLARE Counter : INTEGER',
  'Total ← 0',
  'FOR Counter ← 1 TO 5',
  '    Total ← Total + Counter',
  'NEXT Counter',
  'OUTPUT Total'
].join('\n');
const parsed = context.PseudocodeParser.parse(source);
assert.ok(parsed.ast, 'The Section 11 example should parse successfully');
assert.equal(parsed.diagnostics.length, 0, 'The Section 11 example should have no syntax diagnostics');
const semantic = context.PseudocodeSemanticAnalyzer.analyze(parsed.ast);
const errors = semantic.diagnostics.filter(d => d.severity === 'error');
assert.equal(errors.length, 0, 'The Section 11 example should have no static semantic errors: ' + JSON.stringify(errors));
const invalid = context.PseudocodeParser.parse('IF Score > 50 THEN\nOUTPUT "Pass"');
assert.ok(invalid.diagnostics.length > 0, 'An incomplete IF block should produce a syntax diagnostic');
console.log('Pseudocode checker integration sample passed: valid program accepted, invalid program diagnosed.');
