'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(id, value = '') {
    this.id = id;
    this.value = value;
    this.textContent = '';
    this.innerHTML = '';
    this.disabled = false;
    this.style = {};
    this.listeners = {};
    this.dataset = {};
    this.classList = { add: (...names) => { this.classes ||= new Set(); names.forEach(name => this.classes.add(name)); } };
    this.children = [];
  }
  set innerHTML(value) {
    this._innerHTML = String(value);
    this.children = [];
    const pattern = /<button type="button" class="practice-option" data-answer="(\\d+)">([\\s\\S]*?)<\\/button>/g;
    let match;
    while ((match = pattern.exec(this._innerHTML))) {
      const child = new Element('practice-option');
      child.dataset.answer = match[1];
      child.addEventListener = Element.prototype.addEventListener;
      this.children.push(child);
    }
  }
  get innerHTML() { return this._innerHTML || ''; }
  setAttribute(name, value) { (this.attributes ||= {})[name] = String(value); }
  append(...nodes) { this.children = [...(this.children || []), ...nodes]; }
  querySelectorAll(selector) { return selector === 'button' ? this.children : []; }
  addEventListener(type, callback) {
    (this.listeners[type] ||= []).push(callback);
  }
  dispatch(type) {
    for (const callback of this.listeners[type] || []) callback({ target: this });
  }
}

const elements = {
  'ch-test-min': new Element('ch-test-min', '1'),
  'ch-test-max': new Element('ch-test-max', '100'),
  'ch-test-value': new Element('ch-test-value', '50'),
  'ch-test-output': new Element('ch-test-output'),
  'scenario-practice': new Element('scenario-practice'),
  's12-practice-progress': Object.assign(new Element('s12-practice-progress'), { setAttribute(name,value){this.attributes ||= {};this.attributes[name]=String(value);} }),
  's12-practice-bar': new Element('s12-practice-bar'),
  's12-practice-count': new Element('s12-practice-count'),
  's12-practice-question': new Element('s12-practice-question'),
  's12-practice-options': Object.assign(new Element('s12-practice-options'), { querySelectorAll(){ return []; } }),
  's12-practice-feedback': Object.assign(new Element('s12-practice-feedback'), { append(...nodes){this.children=[...(this.children||[]),...nodes];} }),
  's12-practice-next': new Element('s12-practice-next'),
  's12-practice-restart': new Element('s12-practice-restart')
};
const store = new Map();
const localStorage = {
  getItem(key) { return store.has(key) ? store.get(key) : null; },
  setItem(key, value) { store.set(key, String(value)); }
};
const window = { dispatchEvent() {} };
const context = {
  document: { getElementById(id) { return elements[id] || null; }, createElement(tag) { return new Element(tag); } },
  localStorage,
  window,
  Event: function Event(type) { this.type = type; }
};
vm.runInNewContext(fs.readFileSync('cs/paper2/chapter-tools.js', 'utf8'), context);

const min = elements['ch-test-min'];
const max = elements['ch-test-max'];
const value = elements['ch-test-value'];
const output = elements['ch-test-output'];
function change(element, next) {
  element.value = next;
  element.dispatch('input');
  return output.textContent;
}

assert.match(output.textContent, /^Normal test data/, 'an interior value should be normal data');
assert.match(change(value, '1'), /^Extreme \/ boundary test data/, 'the minimum is an allowed boundary');
assert.match(change(value, '100'), /^Extreme \/ boundary test data/, 'the maximum is an allowed boundary');
assert.match(change(value, '0'), /^Abnormal test data/, 'a value below the range is abnormal');
assert.match(change(value, '101'), /^Abnormal test data/, 'a value above the range is abnormal');
assert.match(change(min, ''), /Enter valid limits/, 'an empty minimum must not be coerced to zero');
assert.match(change(min, '1'), /^Abnormal test data/, 'restoring the minimum should re-evaluate the current value');
assert.match(change(max, ''), /Enter valid limits/, 'an empty maximum must be rejected');
assert.match(change(max, '100'), /^Abnormal test data/, 'restoring the maximum should re-evaluate the current value');
assert.match(change(value, ''), /Enter valid limits/, 'an empty test value must be rejected');
assert.match(change(value, '<img src=x onerror=alert(1)>'), /Enter valid limits/, 'non-numeric input must be rejected as text');
assert.doesNotMatch(output.textContent, /<img/i, 'invalid user input must never be rendered as HTML');
min.value = '20';
max.value = '10';
value.value = '15';
min.dispatch('input');
assert.match(output.textContent, /minimum no greater than maximum/, 'reversed limits must be rejected');

const progress = JSON.parse(localStorage.getItem('cs-sim'));
assert.ok(progress.p2s12.includes('test-data-explorer'), 'interacting with the explorer must record its use');
assert.equal(progress.p2s12.filter(x => x === 'test-data-explorer').length, 1, 'tool-use tracking must not duplicate entries');
assert.match(elements['s12-practice-question'].textContent, /hospital has fixed legal requirements/, 'scenario trainer should load its first scenario');
assert.match(elements['s12-practice-count'].textContent, /Question 1 of 12/, 'scenario trainer should show session progress');
const correctAnswers = [0,1,2,1,1,0,2,0,1,2,1,2];
for (let i = 0; i < correctAnswers.length; i++) {
  const option = elements['s12-practice-options'].children[correctAnswers[i]];
  assert.ok(option, 'each question should render four answer buttons');
  option.dispatch('click');
  assert.match(elements['s12-practice-count'].textContent, new RegExp('Score ' + (i + 1) + '/' + (i + 1) + ' correct'), 'correct answer should update the session score');
  elements['s12-practice-next'].dispatch('click');
}
assert.match(elements['s12-practice-count'].textContent, /12 \/ 12 correct/, 'trainer should show the final score');
const completedProgress = JSON.parse(localStorage.getItem('cs-sim'));
assert.ok(completedProgress.p2s12.includes('scenario-practice'), 'finishing the trainer should record tool use');
console.log('Section 12 test-data explorer behaviour checks passed.');
