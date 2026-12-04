'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');

const read = path => fs.readFileSync(path, 'utf8');
const chooser = read('cs/index.html');
const hub = read('cs/paper1.html');
const app = read('cs/app.js');
const paper2Index = read('cs/paper2/index.html');
const paper2App = read('cs/paper2/app.js');

assert.ok(chooser.includes('href="paper1.html"') && chooser.includes('href="paper2/index.html"'), 'Computer Science entry must offer explicit Paper 1 and Paper 2 choices');
assert.ok(chooser.includes('Choose your paper'), 'Computer Science entry must identify the paper-selection step');

const chapterValues = ['ir', 'com', 'hw', 'cpu', 'p2s9', 'p2s10', 'p2s11', 'p2s12'];
const practiceSelect = hub.match(/<select id="qch">([\s\S]*?)<\/select>/)?.[1] || '';
const options = [...practiceSelect.matchAll(/<option value="(ir|com|hw|cpu|p2s9|p2s10|p2s11|p2s12)"([^>]*)>/g)];
assert.equal(options.length, chapterValues.length, 'Paper 1 dashboard practice selector must retain all eight enabled chapter destinations');
for (const [, value, attrs] of options) {
  assert.ok(chapterValues.includes(value), 'Unexpected chapter option: ' + value);
  assert.ok(!/\bdisabled\b/.test(attrs), 'Practice option must be selectable: ' + value);
}

assert.ok(hub.includes('id="v-syllabus"') && hub.includes('id="v-practice"') && hub.includes('id="v-progress"'), 'Paper 1 dashboard must retain its subject workflow');
for (const file of ['section-9.html', 'section-10.html', 'section-11.html', 'section-12.html']) {
  assert.ok(paper2App.includes("href:'" + file + "'"), 'Paper 2 dashboard data must link to ' + file);
}

const destinations = {
  com: 'communication.html#practice',
  hw: 'hardware.html#practice',
  cpu: 'processor-fundamentals.html#practice',
  p2s9: 'paper2/section-9.html#11-original-exam-style-practice',
  p2s10: 'paper2/section-10.html#13-original-exam-style-practice',
  p2s11: 'paper2/section-11.html#15-original-exam-style-practice',
  p2s12: 'paper2/section-12.html#12-original-exam-style-practice'
};
for (const [key, destination] of Object.entries(destinations)) {
  assert.ok(app.includes(key + ":'" + destination + "'"), 'Practice selector must route ' + key + ' to ' + destination);
}
assert.ok(app.includes('if(page){location.href=page;return;}'), 'Start practice must preserve the destination page’s exact practice anchor');
assert.ok(!app.includes("location.href=page+'#practice'"), 'Do not overwrite section-specific Paper 2 practice anchors');

const paper2Anchors = {
  'section-9.html': '11-original-exam-style-practice',
  'section-10.html': '13-original-exam-style-practice',
  'section-11.html': '15-original-exam-style-practice',
  'section-12.html': '12-original-exam-style-practice'
};
for (const [file, anchor] of Object.entries(paper2Anchors)) {
  const page = read('cs/paper2/' + file);
  assert.ok(page.includes('id="' + anchor + '"'), file + ' must contain the linked practice anchor');
  assert.ok(paper2App.includes("href:'" + file + "'"), 'Paper 2 dashboard data must link to ' + file);
}

const section12Page = read('cs/paper2/section-12.html');
assert.ok(paper2App.includes("draft:true") && section12Page.toLowerCase().includes('teaching draft') && section12Page.toLowerCase().includes('internal syllabus coverage and notes-only answerability audit passed'), 'Section 12 must retain its teaching-draft label and disclose its completed internal audit');
assert.ok(paper2Index.includes('103 original exam-style questions'), 'Paper 2 dashboard must disclose the original practice bank size');
console.log('Computer Science paper chooser, Paper 1 practice routing and Paper 2 section navigation checks passed.');
