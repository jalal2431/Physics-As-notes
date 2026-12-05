'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = path => fs.readFileSync(path, 'utf8');

const home = read('index.html');
const chooser = read('cs/index.html');
const p1 = read('cs/paper1.html');
const p1App = read('cs/app.js');
const p2 = read('cs/paper2/index.html');
const p2App = read('cs/paper2/app.js');
const sync = read('cs/sync.js');

assert.ok(chooser.includes('href="paper1.html"') && chooser.includes('href="paper2/index.html"'), 'Computer Science entry must offer separate Paper 1 and Paper 2 choices');
assert.ok(chooser.includes('Choose your paper'), 'Computer Science entry must explain the paper choice');
assert.ok(home.includes('href="cs/index.html"'), 'Homepage Computer Science card must open the Paper 1 / Paper 2 chooser');
assert.ok(p1.includes('id="v-syllabus"') && p1.includes('id="v-practice"') && p1.includes('id="v-progress"'), 'Paper 1 must retain the full subject dashboard');
assert.ok(p1App.includes("function toolCount(c){return Array.isArray(c.labs)?c.labs.length:0;}"), 'Paper 1 chapter cards must count available tools, not previously used tools');

const p2Tabs = ['Dashboard', 'Syllabus tracker', 'Pseudocode reference', 'Pseudocode workshop', 'Definitions', 'Interactive tools', 'Practice', 'Worksheets', 'Past papers', 'Revise', 'Bookmarks', 'Progress &amp; backup', 'Account'];
for (const label of p2Tabs) assert.ok(p2.includes(label), 'Paper 2 dashboard missing tab: ' + label);
const referenceSource = p2App.slice(p2App.indexOf('const REFERENCE=['), p2App.indexOf('const DEFINITIONS='));
assert.ok(referenceSource.length > 0, 'Paper 2 must define a dedicated pseudocode reference catalogue');
const referenceKeywords = ['DECLARE','CONSTANT','TYPE','ENDTYPE','ARRAY','INTEGER','REAL','CHAR','STRING','BOOLEAN','DATE','PROCEDURE','ENDPROCEDURE','FUNCTION','RETURNS','ENDFUNCTION','BYVAL','BYREF','CALL','RETURN','INPUT','OUTPUT','IF','THEN','ELSE','ENDIF','CASE','OF','OTHERWISE','ENDCASE','FOR','TO','STEP','NEXT','REPEAT','UNTIL','WHILE','ENDWHILE','OPENFILE','READ','WRITE','APPEND','READFILE','WRITEFILE','CLOSEFILE'];
for (const keyword of referenceKeywords) assert.ok(referenceSource.includes(",'"+keyword+"'"), 'Pseudocode reference missing Paper 2 keyword: '+keyword);
const referenceOperators = ['+','-','*','/','DIV','MOD','=','<>','<','<=','>','>=','AND','OR','NOT','&','←'];
for (const operator of referenceOperators) assert.ok(referenceSource.includes(",'"+operator+"'"), 'Pseudocode reference missing operator: '+operator);
for (const fn of ['LENGTH','MID','RIGHT','LCASE','UCASE','INT','RAND','EOF']) assert.ok(referenceSource.includes(",'"+fn+"'"), 'Pseudocode reference missing guide function: '+fn);
for (const fn of ['LEFT','NUM_TO_STR','STR_TO_NUM','TO_UPPER','TO_LOWER','IS_NUM','ASC','CHR','DAY','MONTH','YEAR','DAYINDEX','SETDATE','TODAY']) assert.ok(referenceSource.includes("['Exam Insert examples','"+fn+"'"), 'Reference should include this illustrative exam Insert function: '+fn);
assert.ok(referenceSource.split(/\\r?\\n/).filter(line=>line.startsWith("['")).length >= 95, 'Pseudocode reference should remain a broad searchable catalogue, not a short sample list');
assert.ok(referenceSource.includes('RAND(x : INTEGER)')===false && referenceSource.includes('random REAL'), 'RAND must be described as returning a REAL, not an integer');
assert.ok(referenceSource.includes('WHILE Count < 10') && !referenceSource.includes('WHILE Count < 10 DO'), 'WHILE example must follow the 2027–2029 9618 guide format');
assert.ok(referenceSource.includes('LCASE(Initial)') && referenceSource.includes('UCASE(Initial)'), 'Guide LCASE/UCASE examples must use CHAR arguments as defined');
assert.ok(referenceSource.includes('Exam Insert examples') && referenceSource.includes('exact signatures vary by paper'), 'Insert functions must be labelled as variable per examination, not a memorisation list');
assert.ok(referenceSource.includes(",'FILE'") && referenceSource.includes("syllabus lists FILE"), 'Reference must transparently explain the syllabus/guide FILE terminology mismatch');
assert.ok(p2.includes('Official 2027–2029 pseudocode guide') && p2.includes('Official 2027–2029 syllabus'), 'Pseudocode reference must link its primary Cambridge sources');
assert.ok(p2.includes('not required to write pseudocode for stack, queue or linked-list structures'), 'Reference must not imply AS candidates must write ADT implementation pseudocode');
assert.ok(p2App.includes('groups.map(g=>') && p2App.includes('x[3]'), 'Pseudocode reference must render grouped searchable entries with explanations');
for (const path of ['section-9.html','section-10.html','section-11.html','section-12.html']) {
  assert.ok(fs.existsSync('cs/paper2/' + path), 'Missing Paper 2 section page: ' + path);
  assert.ok(p2App.includes("href:'" + path + "'"), 'Paper 2 dashboard data must link to ' + path);
}
const ids = [...sync.matchAll(/P2-(?:09|10|11|12)-\d{2}/g)].map(x => x[0]);
assert.equal(new Set(ids).size, 41, 'Paper 2 sync map must contain 41 unique learning-outcome IDs');
assert.ok(['p2s9','p2s10','p2s11','p2s12'].every(x => sync.includes('"'+x+'"')), 'All four Paper 2 sections must be included in CS cloud progress mapping');

for (const tool of ['flowchart-studio','array-inspector','bubble-sort-stepper','pseudocode-checker','pseudocode-workshop','test-data-explorer']) {
  assert.ok(p2App.includes(tool), 'Paper 2 dashboard must track available tool: ' + tool);
}
assert.ok(p2App.includes("usedN+' / 6'"), 'Paper 2 dashboard must report the correct total available tool count');
assert.ok(p2App.includes("toolN+' / 6'"), 'Paper 2 progress summary must use the same six-tool total');
assert.ok(p2App.includes("$('array-first').addEventListener('click',()=>{$('array-index').value='0';renderArray();markTool('p2s10','array-inspector');});") && p2App.includes("$('array-last').addEventListener('click',()=>{$('array-index').value=String(Math.max(0,arrayValues().length-1));renderArray();markTool('p2s10','array-inspector');});"), 'Array first/last controls must count as tool use');
assert.ok(fs.existsSync('cs/paper2/workshop.html'), 'Student-facing pseudocode workshop page must be published');
assert.ok(read('cs/paper2/workshop.html').includes('id="pw-test"') && read('cs/paper2/workshop.html').includes('pseudocode-test-cases.js'), 'Workshop must expose the local example test runner');
assert.ok(read('cs/paper2/workshop.html').includes('pseudocode-examples.js') && read('cs/paper2/pseudocode-workshop.js').includes('window.PseudocodeExamples'), 'Workshop UI and regression tests must share one source of truth for example programs');
assert.ok(read('cs/paper2/pseudocode-test-cases-tests.js').includes("'pseudocode-examples.js'") && read('cs/paper2/pseudocode-test-cases-tests.js').includes('context.PseudocodeExamples'), 'Workshop example tests must execute the same source displayed to students');
assert.ok(read('cs/paper2/pseudocode-workshop.js').includes('runExampleTests') && read('cs/paper2/pseudocode-workshop.js').includes('updateExampleMeta'), 'Workshop must report example difficulty and run selected test cases');
assert.ok(p2.includes('href="workshop.html"'), 'Paper 2 navigation must expose the pseudocode workshop');
assert.ok(p2.includes('Use the pseudocode workshop to write, run and trace complete programs.'), 'Paper 2 help must accurately describe the published pseudocode workshop');
assert.ok(p2.includes('separate workshop to execute supported Paper 2 pseudocode') && p2.includes('href="workshop.html">Open executable workshop</a>'), 'Paper 2 dashboard must link to the executable workshop and describe its bounded runtime');
assert.ok(!p2.includes('execution engine and debugger are still in development') && !p2.includes('Preview · no program execution yet'), 'Paper 2 dashboard must not show obsolete pre-runtime status');
assert.ok(read('cs/paper2/section-11.html').includes('The separate <a href="workshop.html">Pseudocode Workshop</a> now provides bounded execution'), 'Section 11 must point students to the published runtime workshop');
assert.ok(!p2.includes('The pseudocode workshop is not yet available'), 'Paper 2 help must not describe the published workshop as unavailable');
assert.ok(read('cs/paper2/section-11.html').includes('href="workshop.html"'), 'Section 11 must link to the full pseudocode workshop');
assert.ok(p2.includes('103 original exam-style questions'), 'Paper 2 dashboard must disclose the total original practice bank size');
assert.ok(p2.includes('<option value="p2">General Paper 2</option>'), 'General Paper 2 attempts must be tagged separately from Paper 1');
assert.ok(p2App.includes('function isPaper2Attempt(x)') && p2App.includes('&&isPaper2Attempt(x)'), 'Paper 2 attempt log must exclude Paper 1 entries and retain unassigned Paper 2 component entries');
assert.ok(p2App.includes("x=>x&&x.rev&&isPaper2Attempt(x)") && p2App.includes('filter(isPaper2Attempt).length'), 'Paper 2 revision queue and progress totals must use the same attempt classifier as the log');
const matcherStart = p2App.indexOf('function isPaper2Attempt(x){');
const matcherEnd = p2App.indexOf('\n', matcherStart);
const matcherSource = matcherStart >= 0 ? p2App.slice(matcherStart, matcherEnd) : '';
assert.ok(matcherSource, 'Paper 2 attempt classifier must be present');
const isPaper2Attempt = vm.runInNewContext('(' + matcherSource + ')');
assert.equal(isPaper2Attempt({ ch: 'p2s12', paper: '9618/22' }), true, 'Section-linked Paper 2 attempts must be included');
assert.equal(isPaper2Attempt({ ch: 'p2', paper: '9618/22' }), true, 'General Paper 2 attempts must be included');
assert.equal(isPaper2Attempt({ ch: '', paper: '9618/22' }), true, 'Legacy unassigned Paper 2 component attempts must be included');
assert.equal(isPaper2Attempt({ ch: 'ir', paper: '9618/12' }), false, 'Paper 1 attempts must not appear in the Paper 2 log');
assert.equal(isPaper2Attempt({ ch: 'com', paper: '9618/22' }), false, 'A Paper 1 chapter tag must take precedence over a component-like paper label');
assert.equal(isPaper2Attempt({ ch: '', paper: '9618/12' }), false, 'Unassigned Paper 1 attempts must not appear in the Paper 2 log');
assert.equal(isPaper2Attempt(null), false, 'Malformed null records must be ignored safely');
assert.equal(isPaper2Attempt('9618/22'), false, 'Non-object records must be ignored safely');
const workshopSource = read('cs/paper2/pseudocode-workshop.js');
const runtimeSource = read('cs/paper2/pseudocode-runtime.js');
assert.ok(workshopSource.includes("o.p2s11.push('pseudocode-workshop')") && !workshopSource.includes("'pseudocode-runtime'"), 'Running the workshop must count as one available tool, not create a seventh phantom tool');
assert.ok(workshopSource.includes('renderVariables(result.initialVariables||[],result.variables||[])'), 'Workshop variable panel must compare initial and final snapshots');
assert.ok(workshopSource.includes('function markWorkshopUsed()') && workshopSource.includes('markWorkshopUsed();'), 'Running programs and example tests must record pseudocode workshop use through the shared progress helper');
assert.ok(workshopSource.includes("testResults.textContent='';renderVariables([],[]);renderTrace()"), 'Reset results must also clear stale example test feedback');
assert.ok(runtimeSource.includes('initialVariables:initialVariables'), 'Runtime must expose initial variable snapshots on both success and failure');
assert.ok(workshopSource.includes("button.className='pw-trace-select'") && workshopSource.includes("button.type='button'") && workshopSource.includes("button.addEventListener('click'"), 'Execution trace events must use native keyboard-operable buttons');
assert.ok(workshopSource.includes('selectTrace(i,true)') && workshopSource.includes('buttons[i].focus()'), 'Selecting a trace event must restore focus to the selected native button');
assert.ok(read('cs/paper2/workshop.html').includes('.pw-trace-select:focus-visible{outline:2px solid var(--ac)'), 'Keyboard-focused trace buttons must have a visible focus indicator');
const workshopHtml = read('cs/paper2/workshop.html');
assert.ok(workshopHtml.includes('id="pw-test"') && /<div id="pw-test-results"[^>]*aria-live="polite"/.test(workshopHtml), 'Example test runner must expose a live region for accessible result announcements');
assert.ok(workshopHtml.includes('id="pw-example-level"'), 'Workshop must expose the selected example difficulty');
assert.ok(workshopHtml.indexOf('src="pseudocode-examples.js"') < workshopHtml.indexOf('src="pseudocode-test-cases.js"') && workshopHtml.indexOf('src="pseudocode-test-cases.js"') < workshopHtml.indexOf('src="pseudocode-workshop.js"'), 'Example data and test profiles must load before the workshop controller');
assert.ok(workshopSource.includes("source.addEventListener('input'") && workshopSource.includes("testResults.textContent='Code changed."), 'Editing source must invalidate stale example-test feedback');
assert.ok(workshopSource.includes("$('pw-example').addEventListener('change'") && workshopSource.includes("updateExampleMeta()"), 'Changing the example must refresh its difficulty metadata and test feedback');

const s9 = read('cs/paper2/section-9.html');
const s10 = read('cs/paper2/section-10.html');
const s11 = read('cs/paper2/section-11.html');
const s12 = read('cs/paper2/section-12.html');
for (const [page, previous, next] of [
  [s9, null, 'section-10.html'],
  [s10, 'section-9.html', 'section-11.html'],
  [s11, 'section-10.html', 'section-12.html'],
  [s12, 'section-11.html', null]
]) {
  if (previous) assert.ok(page.includes('href="' + previous + '"'), 'Paper 2 section must link to its previous section');
  if (next) assert.ok(page.includes('href="' + next + '"'), 'Paper 2 section must link to its next section');
}
assert.ok(s9.includes('id="ch-flow-svg"') && s9.includes('id="ch-flow-next"'), 'Section 9 must contain a controllable step-through flowchart');
assert.ok(s10.includes('id="ch-array-index"') && s10.includes('id="ch-sort-next"'), 'Section 10 must contain an array inspector and bubble-sort stepper');
assert.ok(s11.includes('id="p2-code-input"') && s11.includes('pseudocode-parser.js') && s11.includes('pseudocode-semantic-analyser.js'), 'Section 11 must contain the syntax and semantic checker preview');
assert.ok(s11.includes('href="workshop.html"'), 'Section 11 must link to the full executable workshop');
assert.ok(s12.includes('id="ch-test-value"') && s12.includes('id="ch-test-output"'), 'Section 12 must contain the test-data explorer');
for (const page of [s9,s10,s11,s12]) {
  assert.ok(page.includes('id="p2-chapter-mark"'), 'Every Paper 2 chapter must support mark-as-read progress');
  assert.ok(page.includes('Paper 1 dashboard'), 'Every Paper 2 chapter must link back to Paper 1');
  assert.ok(page.includes('platform/switcher.js'), 'Every Paper 2 chapter must include the shared subject switcher');
}
console.log('Paper 2 dashboard, subject routing, progress mapping and interactive chapter tools checks passed.');
