"use strict";
const assert = require("node:assert/strict");
const Backup = require("./backup.js");
const KEYS = ["cs-lo", "cs-sec", "cs-sim", "cs-quiz", "cs-hq", "cs-qh", "cs-bm", "cs-notes", "cs-papers", "cs-open", "cs-last", "cs-ws", "cs-wslimit"];
function storage(seed) {
  const values = new Map(Object.entries(seed || {}));
  return { values, getItem(k) { return values.has(k) ? values.get(k) : null; }, setItem(k,v) { values.set(k,String(v)); }, removeItem(k) { values.delete(k); } };
}
function run(name, fn) { try { fn(); console.log("PASS " + name); } catch (e) { console.error("FAIL " + name + ": " + e.message); process.exitCode = 1; } }
run("accepts valid backup", () => assert.equal(Backup.validate({ "cs-lo": { ir: ["done"] }, "cs-qh": [] }, KEYS), true));
run("rejects non-object backup", () => { assert.equal(Backup.validate([], KEYS), false); assert.equal(Backup.validate(null, KEYS), false); });
run("rejects unknown keys", () => assert.equal(Backup.validate({ "cs-l0": {} }, KEYS), false));
run("rejects malformed objective progress", () => assert.equal(Backup.validate({ "cs-lo": { ir: "done" } }, KEYS), false));
run("rejects malformed quiz history", () => assert.equal(Backup.validate({ "cs-qh": [null] }, KEYS), false));
run("rejects quiz history with malformed missed-question data", () => assert.equal(Backup.validate({ "cs-qh": [{ id: "q1", ch: "ir", score: 1, total: 2, wrong: "q2", at: 1 }] }, KEYS), false));
run("rejects malformed per-chapter retry records", () => assert.equal(Backup.validate({ "cs-hq": { ir: { attempts: 1, best: 50, wrong: "ir-1" } } }, KEYS), false));
run("accepts a complete valid quiz history record", () => assert.equal(Backup.validate({ "cs-qh": [{ id: "q1", ch: "ir", score: 1, total: 2, wrong: ["ir-2"], at: 1 }] }, KEYS), true));
run("rejects oversized notes", () => assert.equal(Backup.validate({ "cs-notes": { ir: "x".repeat(20001) } }, KEYS), false));
run("rejects oversized nested preference values", () => assert.equal(Backup.validate({ "cs-open": { payload: "x".repeat(20001) } }, KEYS), false));
run("rejects excessive nesting", () => { let value = "end"; for (let i = 0; i < 12; i++) value = { child: value }; assert.equal(Backup.validate({ "cs-open": value }, KEYS), false); });
run("rejects oversized collections", () => assert.equal(Backup.validate({ "cs-ws": Array.from({ length: 5001 }, () => ({})) }, KEYS), false));
run("rejects non-finite numbers", () => assert.equal(Backup.validate({ "cs-wslimit": NaN }, KEYS), false));
run("rejects prototype-sensitive object keys", () => assert.equal(Backup.validate(JSON.parse('{"cs-open":{"__proto__":{"polluted":true}}}'), KEYS), false));
run("rejects a backup that exceeds the total size budget", () => {
  const large = {}; for (let i = 0; i < 100; i++) large["field" + i] = "x".repeat(20000);
  assert.equal(Backup.validate({ "cs-open": large }, KEYS), false);
});
run("replaces CS allowlist and clears omitted CS keys", () => {
  const db = storage({ "cs-lo": '{"ir":["done"]}', "cs-ws": "[]", "maths-progress": "keep" });
  Backup.replace(db, KEYS, { "cs-notes": { ir: "new note" } });
  assert.equal(db.getItem("cs-lo"), null); assert.equal(db.getItem("cs-ws"), null);
  assert.equal(db.getItem("cs-notes"), '{"ir":"new note"}'); assert.equal(db.getItem("maths-progress"), "keep");
});
run("restores exact previous state when a write fails", () => {
  const db = storage({ "cs-lo": '{"ir":["done"]}', "cs-bm": '[{"id":"x"}]', "maths-progress": "keep" });
  let writes = 0, failing = true; const set = db.setItem;
  db.setItem = function (k,v) { if (failing && ++writes === 2) { failing = false; throw new Error("simulated quota exceeded"); } set.call(db,k,v); };
  assert.throws(() => Backup.replace(db, KEYS, { "cs-lo": { ir: ["none"] }, "cs-notes": { ir: "replacement" } }), /previous local progress has been restored/);
  assert.equal(db.getItem("cs-lo"), '{"ir":["done"]}'); assert.equal(db.getItem("cs-bm"), '[{"id":"x"}]');
  assert.equal(db.getItem("cs-notes"), null); assert.equal(db.getItem("maths-progress"), "keep");
});
run("reports an explicit critical error when rollback cannot be verified", () => {
  const db = storage({ "cs-lo": '{"ir":["done"]}' });
  const set = db.setItem; let firstFailure = false;
  db.setItem = function (k, v) {
    if (k === "cs-notes" && !firstFailure) { firstFailure = true; throw new Error("simulated write failure"); }
    if (firstFailure && k === "cs-lo") throw new Error("simulated rollback failure");
    set.call(db, k, v);
  };
  assert.throws(() => Backup.replace(db, KEYS, { "cs-notes": { ir: "replacement" } }), /automatic rollback could not be verified/);
});
run("verifies persisted values before reporting success", () => {
  const db = storage({}); db.setItem = function () {};
  assert.throws(() => Backup.replace(db, KEYS, { "cs-notes": { ir: "x" } }), /previous local progress has been restored/);
});
