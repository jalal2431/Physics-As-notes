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
assert.equal(papers.length, 47, 'seven Cambridge-direct records plus 40 additional PapaCambridge component records are indexed');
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
      assert.ok(['www.cambridgeinternational.org','pastpapers.papacambridge.com'].includes(url.hostname), 'PDFs point only to Cambridge or PapaCambridge direct files');
      assert.match(url.pathname, /\.pdf$/i, 'resource is a direct PDF URL');
    }
  }
}
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert), 'Computer Science Paper 2 insert is indexed');
assert.equal(subjects.maths.components.find(([code]) => code === '42')[1], 'Mechanics 1', '42 is Mechanics 1, variant 2');
assert.ok(subjects.cs.components.some(([code]) => code === '22'), 'Computer Science Paper 2 variant 2 is selectable');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '31' && p.ms), 'PapaCambridge Physics listing supplies a direct practical mark scheme');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '35'), 'Physics variant 35 is selectable from the source listing');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '22' && p.insert?.endsWith('/9618_s24_in_22.pdf')), 'Computer Science insert uses the direct PDF filename');
const papa = papers.filter(p => p.source === 'PapaCambridge');
assert.equal(papa.length, 40, 'only additional files from the published PapaCambridge listings are added');
for (const paper of papa) {
  for (const key of ['qp', 'ms', 'insert']) {
    if (paper[key]) {
      const url = new URL(paper[key]);
      assert.equal(url.hostname, 'pastpapers.papacambridge.com');
      assert.ok(url.pathname.includes("/directories/CAIE/CAIE-pastpapers/upload/"));
      assert.match(url.pathname, /\d{4}_s24_(qp|ms|in)_\d{2}\.pdf$/);
    }
  }
}
assert.ok(!source.includes('externalArchiveCard'), 'archive landing-page links are not rendered as paper results');
assert.ok(!source.includes('getExternalArchiveLinks'), 'archive-page routing is removed');
assert.ok(!papers.some(p => p.year === '27'), 'unlisted future year 2027 is not fabricated');
console.log('Past-paper catalogue tests passed: ' + papers.length + ' direct PDF records checked; no archive-page fallback exists.');
