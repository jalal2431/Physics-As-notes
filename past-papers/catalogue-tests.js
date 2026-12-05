const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('past-papers/catalogue.js', 'utf8');
const window = {};
const document = { addEventListener() {} };
vm.runInNewContext(source, { window, document });
const papers = window.StudyHubPaperCatalogue;
const subjects = window.StudyHubPaperSubjects;
assert.ok(Array.isArray(papers), 'catalogue is exposed for the finder');
assert.equal(papers.length, 7, 'the verified Cambridge-direct catalogue retains its seven confirmed records');
const keys = new Set();
for (const paper of papers) {
  assert.ok(['maths', 'physics', 'cs'].includes(paper.subject), 'known subject');
  assert.match(paper.year, /^\d{2}$/, 'two-digit year');
  assert.equal(paper.session, 's', 'initial catalogue is May/June');
  assert.match(paper.component, /^\d{2}$/, 'two-digit component');
  const key = [paper.subject, paper.year, paper.session, paper.component].join(':');
  assert.ok(!keys.has(key), 'no duplicate subject/session/component record');
  keys.add(key);
  for (const key of ['qp', 'ms', 'insert']) {
    if (paper[key]) {
      const url = new URL(paper[key]);
      assert.equal(url.protocol, 'https:');
      assert.equal(url.hostname, 'www.cambridgeinternational.org', 'PDFs point to Cambridge-hosted resources');
      assert.match(url.pathname, /\.pdf$/i, 'resource is a direct PDF URL');
    }
  }
}
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert), 'Computer Science Paper 2 insert is indexed');
assert.equal(subjects.maths.components.find(([code]) => code === '42')[1], 'Mechanics 1', '42 is Mechanics 1, variant 2');
assert.ok(subjects.cs.components.some(([code]) => code === '22'), 'Computer Science Paper 2 variant 2 is selectable');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '31' && !p.ms), 'missing practical mark scheme is not fabricated');
assert.equal(archives.maths.code, '9709');
assert.equal(archives.physics.code, '9702');
assert.equal(archives.cs.code, '9618');
assert.ok(!source.includes('externalArchiveCard'), 'archive landing-page links are not rendered as paper results');
assert.ok(!source.includes('getExternalArchiveLinks'), 'archive-page routing is removed');
console.log('Past-paper catalogue tests passed: ' + papers.length + ' direct PDF records checked; no archive-page fallback exists.');
