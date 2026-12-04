'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');

const read = path => fs.readFileSync(path, 'utf8');
const hub = read('cs/index.html');
const app = read('cs/app.js');
const paper2Index = read('cs/paper2/index.html');

const chapterValues = ['ir', 'com', 'hw', 'cpu', 'p2s9', 'p2s10', 'p2s11', 'p2s12'];
const practiceSelect = hub.match(/<select id="qch">([\\s\\S]*?)<\\/select>/)?.[1] || '';
const options = [...practiceSelect.matchAll(/<option value="(ir|com|hw|cpu|p2s9|p2s10|p2s11|p2s12)"([^>]*)>/g)];
assert.equal(options.length, chapterValues.length, 'Practice selector must include all four Paper 1 chapters and all four Paper 2 sections');
for (const [, value, attrs] of options) {
  assert.ok(chapterValues.includes(value), 'Unexpected chapter option: ' + value);
  assert.ok(!/\bdisabled\b/.test(attrs), 'Practice option must be selectable: ' + value);
}

assert.ok(hub.indexOf('href="paper2/index.html"') < hub.indexOf('href="#syllabus"'), 'Paper 2 must be prominent beside Dashboard');
assert.ok(hub.includes('id="paper2-overview"'), 'CS dashboard must contain a visible Paper 2 overview');
for (const file of ['section-9.html', 'section-10.html', 'section-11.html', 'section-12.html']) {
  assert.ok(hub.includes('href="paper2/' + file + '"'), 'Dashboard must link to ' + file);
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
  assert.ok(paper2Index.includes('href="' + file + '"'), 'Paper 2 index must link to ' + file);
}

assert.ok(paper2Index.includes('Draft in progress') && paper2Index.includes('Do not treat this section as final'), 'Section 12 must remain clearly labelled as a draft');
assert.ok(hub.includes('Section 12 · Draft') || hub.includes('Section 12 · Draft'), 'Dashboard must identify Section 12 as a draft');
console.log('Paper 2 discovery and practice navigation checks passed (' + (options.length + Object.keys(destinations).length + Object.keys(paper2Anchors).length + 6) + ' assertions).');
