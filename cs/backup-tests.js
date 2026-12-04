"use strict";
const assert = require("node:assert/strict");
const Backup = require("./backup.js");
const KEYS = ["cs-lo", "cs-sec", "cs-sim", "cs-quiz", "cs-hq", "cs-qh", "cs-bm", "cs-notes", "cs-papers", "cs-open", "cs-last", "cs-ws", "cs-wslimit"];

function storage(seed) {
  const values = new Map(Object.entries(seed || {}));
  return {
    values,
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
}
function run(name, fn) {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}

run("accepts a valid version-one backup payload", function () {
  assert.equal(Backup.validate({ "cs-lo": { ir: ["done"] }, "cs-qh": [] }, KEYS), true);
});
run("rejects non-object backup data", function () {
  assert.equal(Backup.validate([], KEYS), false);
  assert.equal(Backup.validate(null, KEYS), false);
});
run("rejects unknown keys rather than silently ignoring them", function () {
  assert.equal(Backup.validate({ "cs-l0": {} }, KEYS), false);
});
run("rejects malformed objective progress", function () {
  assert.equal(Backup.validate({ "cs-lo": { ir: "done" } }, KEYS), false);
});
run("rejects malformed quiz history entries", function () {
  assert.equal(Backup.validate({ "cs-qh": [null] }, KEYS), false);
});
run("rejects oversized notes before mutation", function () {
  assert.equal(Backup.validate({ "cs-notes": { ir: "x".repeat(20001) } }, KEYS), false);
});
run("replaces only the CS allowlist and clears omitted CS keys", function () {
  const db = storage({ "cs-lo": '{"ir":["done"]}', "cs-ws": "[]", "maths-progress": "keep" });
  Backup.replace(db, KEYS, { "cs-notes": { ir: "new note" } });
  assert.equal(db.getItem("cs-lo"), null);
  assert.equal(db.getItem("cs-ws"), null);
  assert.equal(db.getItem("cs-notes"), '{"ir":"new note"}');
  assert.equal(db.getItem("maths-progress"), "keep");
});
run("restores the exact previous state when a write fails", function () {
  const db = storage({ "cs-lo": '{"ir":["done"]}', "cs-bm": '[{"id":"x"}]', "maths-progress": "keep" });
  let writes = 0, failing = true;
  const originalSet = db.setItem;
  db.setItem = function (key, value) {
    if (failing && ++writes === 2) { failing = false; throw new Error("simulated quota exceeded"); }
    originalSet.call(db, key, value);
  };
  assert.throws(function () { Backup.replace(db, KEYS, { "cs-lo": { ir: ["none"] }, "cs-notes": { ir: "replacement" } }); }, /previous local progress has been restored/);
  assert.equal(db.getItem("cs-lo"), '{"ir":["done"]}');
  assert.equal(db.getItem("cs-bm"), '[{"id":"x"}]');
  assert.equal(db.getItem("cs-notes"), null);
  assert.equal(db.getItem("maths-progress"), "keep");
});
run("verifies persisted values before reporting success", function () {
  const db = storage({});
  db.setItem = function () {};
  assert.throws(function () { Backup.replace(db, KEYS, { "cs-notes": { ir: "x" } }); }, /previous local progress has been restored/);
});
