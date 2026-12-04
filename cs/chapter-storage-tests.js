"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const pages = ["chapter.js", "communication.js", "hardware.js", "processor-fundamentals.js"];
const names = ["isRecord", "normaliseQuizRecord", "normaliseHistoryRecord", "normaliseHistoryArray"];
let tests = 0;
function run(name, fn) {
  try { fn(); tests++; console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}
for (const page of pages) {
  const source = fs.readFileSync(__dirname + "/" + page, "utf8");
  const extracted = names.map(name => {
    const line = source.split(/\r?\n/).find(item => item.startsWith("function " + name + "("));
    assert.ok(line, page + " is missing helper " + name);
    return line;
  });
  const context = {};
  vm.runInNewContext(extracted.join("\n") + "\nglobalThis.api = { isRecord, normaliseQuizRecord, normaliseHistoryRecord, normaliseHistoryArray };", context);
  const api = context.api;
  run(page + ": malformed quiz root and nested chapter are repaired", () => {
    const result = api.normaliseQuizRecord("bad-root", "ir", 16);
    assert.deepEqual({ ...result.ir }, { answered: 0, correct: 0, total: 16 });
  });
  run(page + ": valid quiz counters are retained and invalid counters reset", () => {
    const result = api.normaliseQuizRecord({ ir: { answered: 4, correct: 2, total: 99 } }, "ir", 16);
    assert.deepEqual({ ...result.ir }, { answered: 4, correct: 2, total: 16 });
    const invalid = api.normaliseQuizRecord({ ir: { answered: "many", correct: -2 } }, "ir", 16);
    assert.deepEqual({ ...invalid.ir }, { answered: 0, correct: 0, total: 16 });
  });
  run(page + ": malformed history entry and wrong-question collection are repaired", () => {
    const result = api.normaliseHistoryRecord({ ir: { attempts: "many", best: 500, last: 7, wrong: "ir-q01" } }, "ir");
    assert.deepEqual({ ...result.ir, wrong: Array.from(result.ir.wrong) }, { attempts: 0, best: 100, last: "", wrong: [] });
  });
  run(page + ": valid missed-question IDs and history counters are preserved", () => {
    const result = api.normaliseHistoryRecord({ ir: { attempts: 3, best: 75, last: "3/4", wrong: ["ir-q01", 7, "x".repeat(129), "ir-q02"] } }, "ir");
    assert.deepEqual({ ...result.ir, wrong: Array.from(result.ir.wrong) }, { attempts: 3, best: 75, last: "3/4", wrong: ["ir-q01", "ir-q02"] });
  });
  run(page + ": malformed quiz-history root is replaced and malformed entries are filtered", () => {
    assert.deepEqual(Array.from(api.normaliseHistoryArray("bad-root")), []);
    const valid = api.normaliseHistoryArray([null, "bad", { id: "ok" }, []]);
    assert.equal(valid.length, 1);
    assert.equal(valid[0].id, "ok");
  });
  run(page + ": quiz, missed-question and attempt writes use normalisers", () => {
    assert.ok(source.includes("normaliseQuizRecord(get('cs-quiz',{}),CH,MCQ.length)"));
    assert.ok(source.includes("normaliseHistoryRecord(get('cs-hq',{}),CH)"));
    assert.ok(source.includes("normaliseHistoryArray(get('cs-qh',[]))"));
  });
}
const syncSource = fs.readFileSync(__dirname + "/sync.js", "utf8");
const siteLine = syncSource.split(/\r?\n/).find(item => item.startsWith("const SITE="));
assert.ok(siteLine, "sync.js must define the path-aware Supabase return URL");
function siteFor(pathname) {
  const context = { location: { origin: "https://jalal2431.github.io", pathname } };
  vm.runInNewContext(siteLine + "\nglobalThis.result = SITE();", context);
  return context.result;
}
run("root portal callback stays under the GitHub Pages project path", () => {
  assert.equal(siteFor("/StudyHub/index.html"), "https://jalal2431.github.io/StudyHub/index.html");
});
run("CS chapter callbacks return to the CS hub under the project path", () => {
  assert.equal(siteFor("/StudyHub/cs/communication.html"), "https://jalal2431.github.io/StudyHub/cs/index.html");
  assert.equal(siteFor("/StudyHub/cs/processor-fundamentals.html"), "https://jalal2431.github.io/StudyHub/cs/index.html");
});
console.log("CHAPTER STORAGE SAFETY: " + tests + " tests completed");
