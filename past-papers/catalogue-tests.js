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
assert.ok(papers.length > 100, 'expanded multi-year subject catalogue is indexed');
const keys = new Set();
for (const paper of papers) {
  assert.ok(['maths', 'physics', 'cs'].includes(paper.subject), 'known subject');
  assert.match(paper.year, /^\d{2}$/, 'two-digit year');
  assert.ok(['18','19','20','21','22','23','24','25'].includes(paper.year), 'indexed years are in the expanded multi-year set');
  assert.ok(['s','w'].includes(paper.session), 'indexed session is May/June or October/November');
  assert.match(paper.component, /^\d{2}$/, 'two-digit component');
  assert.equal(paper.source, 'PapaCambridge', 'single-source catalogue');
  const key = [paper.subject, paper.year, paper.session, paper.component].join(':');
  assert.ok(!keys.has(key), 'no duplicate subject/session/component record');
  keys.add(key);
  for (const resource of ['qp', 'ms', 'insert']) {
    if (paper[resource]) {
      const url = new URL(paper[resource]);
      assert.equal(url.protocol, 'https:');
      assert.equal(url.hostname, 'pastpapers.papacambridge.com', 'all papers use PapaCambridge');
      assert.ok(url.pathname.includes('/directories/CAIE/CAIE-pastpapers/upload/'));
      assert.match(url.pathname, /\.pdf$/i, 'resource is a direct PDF URL');
    }
  }
  assert.ok(paper.qp && paper.ms, 'each listed component has QP and MS links');
}
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert?.endsWith('/9618_s24_in_21.pdf')), 'Computer Science 2024 Paper 2 insert is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert?.endsWith('/9618_s25_in_21.pdf')), 'Computer Science 2025 Paper 2 insert is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '23' && p.session === 's' && p.component === '63'), 'Maths 2023 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '22' && p.session === 's' && p.component === '63'), 'Maths 2022 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '24' && p.session === 'w' && p.component === '36'), 'Physics 2024 Oct/Nov variant 36 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '23' && p.session === 'w' && p.component === '36'), 'Physics 2023 Oct/Nov variant 36 is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.session === 'w' && p.component === '65'), 'Maths 2025 October/November variant 65 is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '21' && p.session === 's' && p.component === '63'), 'Maths 2021 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '22' && p.session === 'w' && p.component === '63'), 'Maths 2022 October/November component is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '21' && p.session === 'w' && p.component === '36'), 'Physics 2021 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.session === 'w' && p.component === '38'), 'Physics 2025 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.component === '65'), 'Maths 2025 May/June variant 65 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.component === '38'), 'Physics 2025 May/June variant 38 is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.component === '15'), 'Maths 2025 May/June variant 15 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.component === '14'), 'Physics 2025 May/June variant 14 is indexed');
assert.equal(subjects.maths.components.find(([code]) => code === '42')[1], 'Mechanics 1', '42 is Mechanics 1, variant 2');
assert.ok(subjects.cs.components.some(([code]) => code === '22'), 'Computer Science Paper 2 variant 2 is selectable');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '31' && p.ms), 'Physics practical mark scheme is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '35'), 'Physics variant 35 is selectable');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '22' && p.insert?.endsWith('/9618_s24_in_22.pdf')), 'Computer Science insert uses direct PDF filename');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '21' && p.session === 's' && p.component === '43'), 'Computer Science 9618 first examination year is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '22' && p.session === 'w' && p.insert?.endsWith('/9618_w22_in_23.pdf')), 'Computer Science 2022 October/November insert is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '23' && p.session === 'w' && p.component === '33'), 'Computer Science 2023 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '24' && p.session === 'w' && p.component === '43'), 'Computer Science 2024 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '25' && p.session === 'w' && p.component === '43'), 'Computer Science 2025 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '21' && p.session === 'w' && p.component === '42'), 'Computer Science 2021 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '20' && p.session === 'w' && p.component === '63'), 'Maths 2020 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '20' && p.session === 'w' && p.component === '36'), 'Physics 2020 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '18' && p.session === 's' && p.component === '63'), 'Maths 2018 May/June is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '18' && p.session === 'w' && p.component === '36'), 'Physics 2018 October/November practical variant is indexed');
assert.ok(!source.includes('www.cambridgeinternational.org'), 'Cambridge-hosted URLs are removed');
assert.ok(!source.includes('externalArchiveCard'), 'archive landing-page links are not rendered as paper results');
assert.ok(!source.includes('getExternalArchiveLinks'), 'archive-page routing is removed');
assert.ok(!papers.some(p => p.year === '27'), 'unlisted future year 2027 is not fabricated');
console.log('Past-paper catalogue tests passed: ' + papers.length + ' PapaCambridge-only direct PDF component records checked.');
