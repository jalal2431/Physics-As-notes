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
    this.listeners = {};
  }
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
  'ch-test-output': new Element('ch-test-output')
};
const store = new Map();
const localStorage = {
  getItem(key) { return store.has(key) ? store.get(key) : null; },
  setItem(key, value) { store.set(key, String(value)); }
};
const window = { dispatchEvent() {} };
const context = {
  document: { getElementById(id) { return elements[id] || null; } },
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
console.log('Section 12 test-data explorer behaviour checks passed.');
