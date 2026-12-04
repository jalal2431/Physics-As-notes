"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(__dirname + "/chapter.js", "utf8");
const names = ["isRecord", "normaliseQuizRecord", "normaliseHistoryRecord", "normaliseHistoryArray"];
const extracted = [];
for (const name of names) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "Missing " + name + " in chapter.js");
  const brace = source.indexOf("{", start);
  let depth = 0, quote = null, escaped = false, end = -1;
  for (let i = brace; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") { quote = ch; continue; }
    if (ch === "{") depth++;
    if (ch === "}") { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  assert.ok(end > start, "Could not extract " + name);
  extracted.push(source.slice(start, end));
}
const context = {};
vm.runInNewContext(extracted.join("\\n") + "\\nglobalThis.api = { isRecord, normaliseQuizRecord, normaliseHistoryRecord, normaliseHistoryArray };", context);
const api = context.api;
function run(name, fn) {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}
run("malformed quiz root and nested chapter are repaired", () => {
  const result = api.normaliseQuizRecord("bad-root", "ir", 16);
  assert.deepEqual({ ...result.ir }, { answered: 0, correct: 0, total: 16 });
});
run("valid quiz counters are retained and invalid counters reset", () => {
  const result = api.normaliseQuizRecord({ ir: { answered: 4, correct: 2, total: 99 } }, "ir", 16);
  assert.deepEqual({ ...result.ir }, { answered: 4, correct: 2, total: 16 });
  const invalid = api.normaliseQuizRecord({ ir: { answered: "many", correct: -2 } }, "ir", 16);
  assert.deepEqual({ ...invalid.ir }, { answered: 0, correct: 0, total: 16 });
});
run("malformed history entry and wrong-question collection are repaired", () => {
  const result = api.normaliseHistoryRecord({ ir: { attempts: "many", best: 500, last: 7, wrong: "ir-q01" } }, "ir");
  assert.deepEqual({ ...result.ir }, { attempts: 0, best: 100, last: "", wrong: [] });
});
run("valid missed-question IDs and history counters are preserved", () => {
  const result = api.normaliseHistoryRecord({ ir: { attempts: 3, best: 75, last: "3/4", wrong: ["ir-q01", 7, "x".repeat(129), "ir-q02"] } }, "ir");
  assert.deepEqual({ ...result.ir }, { attempts: 3, best: 75, last: "3/4", wrong: ["ir-q01", "ir-q02"] });
});
run("malformed quiz-history root is replaced and malformed entries are filtered", () => {
  const result = api.normaliseHistoryArray("bad-root");
  assert.deepEqual(Array.from(result), []);
  const valid = api.normaliseHistoryArray([null, "bad", { id: "ok" }, []]);
  assert.equal(valid.length, 1);
  assert.equal(valid[0].id, "ok");
});
console.log("CHAPTER STORAGE SAFETY: 5 tests completed");
