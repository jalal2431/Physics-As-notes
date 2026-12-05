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
const archives = window.StudyHubPaperArchives;
assert.equal(archives.maths.firstYear, 2001, 'Mathematics external archive exposes the full indexed historical range');
assert.equal(archives.physics.firstYear, 2002, 'Physics external archive exposes the full indexed historical range');
assert.equal(archives.physics.lastYear, 2025, 'Physics external archive includes the latest indexed year');
assert.equal(archives.cs.firstYear, 2021, '9618 current syllabus archive starts with its first examination year');
assert.equal(archives.cs.lastYear, 2025, '9618 archive includes 2025');
assert.equal(archives.csLegacy.code, '9608', 'legacy Computer Science uses its own syllabus code');
assert.equal(archives.csLegacy.firstYear, 2015);
assert.equal(archives.csLegacy.lastYear, 2020);
assert.match(archives.maths.url, /^https:\/\/educateachange\.com\//, 'external archive index is clearly external');
const archiveLink = window.StudyHubPaperArchiveLinks('maths', '24', 's', '12');
assert.equal(archiveLink.componentUrl, 'https://educateachange.com/past-papers/as-a-level/mathematics-9709/2024/may-june/component-12/');
assert.equal(archiveLink.e2aUrl, 'https://e2alearning.com/past-papers/caie/as-a-level/9709/2024/mj');
assert.equal(window.StudyHubPaperArchiveLinks('cs', '20', 's', '22').legacy, true, 'older Computer Science papers are clearly routed to the legacy syllabus');
assert.equal(window.StudyHubPaperArchiveLinks('cs', '21', 's', '22').legacy, false, '2021 onward uses the current 9618 syllabus');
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
console.log('Past-paper catalogue tests passed: ' + papers.length + ' verified direct records and external archive coverage metadata checked.');
