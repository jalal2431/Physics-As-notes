"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function createSync(seed) {
  class TestStorage {
    constructor(values) { this.values = new Map(Object.entries(values || {})); this.writeCount = 0; this.failWrites = new Set(); }
    getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
    setItem(key, value) { this.writeCount++; if (this.failWrites.has(this.writeCount)) throw new Error("simulated storage quota failure"); this.values.set(key, String(value)); }
    removeItem(key) { this.values.delete(key); }
  }
  const storage = new TestStorage(seed);
  const win = {
    localStorage: storage, ASP_CONFIG: {}, ASP_HUB: true,
    addEventListener() {}, dispatchEvent() {}
  };
  const doc = { readyState: "loading", body: null, addEventListener() {} };
  const context = {
    window: win, document: doc, localStorage: storage, Storage: TestStorage,
    navigator: { onLine: true },
    CustomEvent: function (type, options) { this.type = type; this.detail = options && options.detail; },
    setTimeout: () => 1, clearTimeout() {},
    crypto: { randomUUID: () => "sync-test-id" },
    Date, Math, JSON, Object, Array, String, Number, Map, Set, Promise, console
  };
  vm.runInNewContext(fs.readFileSync(__dirname + "/sync.js", "utf8"), context, { filename: "sync.js" });
  return { api: win.ASPSync, storage, boot: win.ASP_BOOT };
}

function run(name, fn) {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}

run("maps valid local progress into canonical sync rows", () => {
  const x = createSync({
    "cs-lo": JSON.stringify({ ir: ["done"], com: ["learning"] }),
    "cs-sec": JSON.stringify({ ir: ["intro"] }),
    "cs-sim": JSON.stringify({ cpu: ["fetch"] }),
    "cs-quiz": JSON.stringify({ ir: { answered: 2, correct: 1, total: 15 } }),
    "cs-hq": JSON.stringify({ ir: { attempts: 1, best: 50, last: "1/2", wrong: ["ir-q02"] } }),
    "cs-qh": JSON.stringify([{ id: "attempt-1", ch: "ir", score: 1, total: 2, wrong: ["ir-q02"], at: 1000 }]),
    "cs-bm": JSON.stringify([{ id: "bm-1", label: "Binary prefixes" }]),
    "cs-notes": JSON.stringify({ ir: "My revision notes" }),
    "cs-papers": JSON.stringify([{ id: "paper-1", paper: "P1", session: "M/J", q: "1", ch: "ir", mo: "2", mt: "3", at: 1000 }]),
    "cs-open": JSON.stringify(["intro"]), "cs-last": JSON.stringify("ir"),
    "cs-ws": JSON.stringify([{ topic: "Teacher worksheet" }]), "cs-wslimit": "10"
  });
  const rows = x.api._test.localRows();
  assert.equal(rows.get("lo|ir|1.1.1").row.status, "done");
  assert.equal(rows.get("sec|ir|intro|read").row.section_id, "intro");
  assert.equal(rows.get("sec|cpu|fetch|tool").row.kind, "tool");
  assert.equal(rows.get("qr|ir|chapter").row.answered, 2);
  assert.deepEqual(Array.from(rows.get("qa|attempt-1").row.wrong_ids), ["ir-q02"]);
  assert.equal(rows.get("bm|bm-1").row.label, "Binary prefixes");
  assert.equal(rows.get("nt|ir").row.body, "My revision notes");
  assert.equal(rows.get("pp|paper-1").row.marks_obtained, 2);
  assert.equal(rows.get("pp|paper-1").row.marks_total, 3);
  assert.equal(rows.get("pf|last").row.value, "ir");
});

run("Paper 2 objective IDs round-trip through the existing cloud code constraint", () => {
  const seed = { "cs-lo": JSON.stringify({
    p2s9: Array(11).fill("done"),
    p2s10: Array(9).fill("learning"),
    p2s11: Array(11).fill("practised"),
    p2s12: Array(10).fill("revise")
  }) };
  const x = createSync(seed);
  const rows = x.api._test.localRows();
  const p2Rows = Array.from(rows.entries()).filter(([, value]) => value.t === "objective_progress" && value.row.chapter.startsWith("p2s"));
  assert.equal(p2Rows.length, 41, "all 41 Paper 2 objectives are included");
  for (const [key, value] of p2Rows) {
    const { chapter, objective_code } = value.row;
    assert.match(objective_code, /^[1-9]\\.[0-9]{1,2}\\.[0-9]{1,2}$/, "cloud code satisfies the existing database constraint");
    assert.equal(x.api._test.cloudKey("objective_progress", value.row), key, "cloud rows map back to their local stable IDs");
  }
  x.api._test.applyRows(new Map(p2Rows.map(([key, value]) => [key, value])));
  const restored = JSON.parse(x.storage.getItem("cs-lo"));
  assert.equal(restored.p2s9[0], "done");
  assert.equal(restored.p2s10[0], "learning");
  assert.equal(restored.p2s11[0], "practised");
  assert.equal(restored.p2s12[0], "revise");
  assert.equal(x.api._test.localRows().size, 41, "restored Paper 2 objectives retain all 41 stable IDs");
});

run("malformed root values and chapter collections do not crash sync mapping", () => {
  const x = createSync({
    "cs-lo": JSON.stringify({ ir: "done", com: ["learning"], hw: { bad: true } }),
    "cs-sec": JSON.stringify({ ir: "intro", com: ["networks"] }),
    "cs-sim": JSON.stringify({ hw: { invalid: true }, cpu: ["fetch"] }),
    "cs-quiz": JSON.stringify("not an object"),
    "cs-hq": JSON.stringify({ ir: "not a record", com: { attempts: "many", wrong: "bad" } }),
    "cs-qh": JSON.stringify("not an array"),
    "cs-bm": JSON.stringify({ id: "not-an-array" }),
    "cs-notes": JSON.stringify("not an object"),
    "cs-papers": JSON.stringify("not an array")
  });
  const rows = x.api._test.localRows();
  assert.equal(rows.has("lo|ir|1.1.1"), false);
  assert.equal(rows.get("lo|com|2.1.1").row.status, "learning");
  assert.equal(rows.has("sec|ir|intro|read"), false);
  assert.equal(rows.get("sec|com|networks|read").row.section_id, "networks");
  assert.equal(rows.get("sec|cpu|fetch|tool").row.kind, "tool");
  assert.equal(rows.has("qr|ir|chapter"), false);
  assert.equal(rows.has("qr|com|hub"), false);
  assert.equal(rows.has("nt|ir"), false);
});

run("malformed nested history, bookmarks and paper records are skipped safely", () => {
  const x = createSync({
    "cs-qh": JSON.stringify([null, "bad", { id: "bad", ch: "unknown", score: 1, total: 2 }, { id: "good", ch: "ir", score: 2, total: 3, wrong: "bad", at: "invalid" }]),
    "cs-bm": JSON.stringify([null, { id: 4, label: {} }, { id: "good-bm", label: 9 }]),
    "cs-papers": JSON.stringify([null, "bad", { id: "good-paper", paper: {}, session: "M/J", ch: "not-a-chapter", at: "invalid" }])
  });
  const rows = x.api._test.localRows();
  assert.equal(rows.has("qa|bad"), false);
  assert.equal(rows.get("qa|good").row.total, 3);
  assert.deepEqual(Array.from(rows.get("qa|good").row.wrong_ids), []);
  assert.equal(rows.has("bm|4"), false);
  assert.equal(rows.get("bm|good-bm").row.label, "good-bm");
  assert.equal(rows.get("pp|good-paper").row.paper, "");
  assert.equal(rows.get("pp|good-paper").row.chapter, null);
  assert.ok(Number.isFinite(Date.parse(rows.get("pp|good-paper").row.created_at)));
});

run("startup ID repair ignores malformed paper entries", () => {
  const x = createSync({ "cs-papers": JSON.stringify([null, "bad", {}, { id: "existing", at: 123 }]) });
  assert.doesNotThrow(() => x.boot());
  const papers = JSON.parse(x.storage.getItem("cs-papers"));
  assert.equal(papers[0], null);
  assert.equal(papers[1], "bad");
  assert.equal(papers[2].id, "sync-test-id");
  assert.equal(papers[3].id, "existing");
});




run("dirty local rows are not discarded merely because the server clock is ahead", () => {
  const x = createSync({});
  const dirty = { "nt|ir": { op: "up", ts: 1000, base: "2026-12-04T16:00:00.123456+00:00" } };
  const out = new Map(), versions = Object.create(null);
  const cloud = { t: "notes", row: { chapter: "ir", body: "older cloud value" }, ts: 5000, version: "2026-12-04T16:00:00.123456+00:00" };
  const local = { t: "notes", row: { chapter: "ir", body: "new local value" } };
  const result = x.api._test.resolveDirtyRow("nt|ir", cloud, local, dirty["nt|ir"], dirty, out, versions);
  assert.equal(result, "local");
  assert.equal(out.get("nt|ir").row.body, "new local value");
  assert.equal(dirty["nt|ir"].op, "up");
  assert.equal(versions["nt|ir"], "2026-12-04T16:00:00.123456+00:00");
});

run("a genuinely newer cloud row wins over a dirty local row", () => {
  const x = createSync({});
  const dirty = { "nt|ir": { op: "up", ts: 9000, base: "2026-12-04T16:00:00.123456+00:00" } };
  const out = new Map(), versions = Object.create(null);
  const cloud = { t: "notes", row: { chapter: "ir", body: "new cloud value" }, ts: 6000, version: "2026-12-04T16:00:00.123457+00:00" };
  const local = { t: "notes", row: { chapter: "ir", body: "stale local value" } };
  const result = x.api._test.resolveDirtyRow("nt|ir", cloud, local, dirty["nt|ir"], dirty, out, versions);
  assert.equal(result, "cloud");
  assert.equal(out.get("nt|ir").row.body, "new cloud value");
  assert.equal(dirty["nt|ir"], undefined);
  assert.equal(versions["nt|ir"], "2026-12-04T16:00:00.123457+00:00");
});

run("an unknown cloud baseline does not let an untracked local edit overwrite an account row", () => {
  const x = createSync({});
  const dirty = { "nt|ir": { op: "up", ts: 9000, base: null } };
  const out = new Map(), versions = Object.create(null);
  const cloud = { t: "notes", row: { chapter: "ir", body: "account value" }, ts: 6000, version: "2026-12-04T16:00:00.123457+00:00" };
  const local = { t: "notes", row: { chapter: "ir", body: "untracked local value" } };
  x.api._test.resolveDirtyRow("nt|ir", cloud, local, dirty["nt|ir"], dirty, out, versions);
  assert.equal(out.get("nt|ir").row.body, "account value");
  assert.equal(dirty["nt|ir"], undefined);
});

run("cloud restore serializes preferences once and clears absent preference keys", () => {
  const x = createSync({ "cs-ws": JSON.stringify([{ topic: "old worksheet" }]) });
  const rows = new Map([
    ["pf|opened", { t: "preferences", row: { key: "opened", value: ["ir", "com"] } }],
    ["pf|last", { t: "preferences", row: { key: "last", value: "ir" } }],
    ["pf|worksheet_limit", { t: "preferences", row: { key: "worksheet_limit", value: 20 } }]
  ]);
  x.api._test.applyRows(rows);
  assert.equal(x.storage.getItem("cs-open"), JSON.stringify(["ir", "com"]));
  assert.equal(x.storage.getItem("cs-last"), JSON.stringify("ir"));
  assert.equal(x.storage.getItem("cs-wslimit"), "20");
  assert.equal(x.storage.getItem("cs-ws"), null);
  assert.deepEqual(Array.from(x.api._test.localRows().get("pf|opened").row.value), ["ir", "com"]);
});

run("cloud restore rolls back all local keys when a storage write fails", () => {
  const x = createSync({
    "cs-lo": JSON.stringify({ ir: ["learning"] }),
    "cs-notes": JSON.stringify({ ir: "keep this note" }),
    "cs-open": JSON.stringify(["old"])
  });
  x.storage.failWrites.add(2);
  const rows = new Map([
    ["lo|ir|1.1.1", { t: "objective_progress", row: { chapter: "ir", objective_code: "1.1.1", status: "done" } }],
    ["nt|ir", { t: "notes", row: { chapter: "ir", body: "cloud note" } }]
  ]);
  assert.throws(() => x.api._test.applyRows(rows), /previous local progress was restored/);
  assert.equal(x.storage.getItem("cs-lo"), JSON.stringify({ ir: ["learning"] }));
  assert.equal(x.storage.getItem("cs-notes"), JSON.stringify({ ir: "keep this note" }));
  assert.equal(x.storage.getItem("cs-open"), JSON.stringify(["old"]));
});

run("cloud restore reports a critical warning if rollback cannot be verified", () => {
  const x = createSync({
    "cs-lo": JSON.stringify({ ir: ["learning"] }),
    "cs-notes": JSON.stringify({ ir: "keep this note" })
  });
  x.storage.failWrites.add(2);
  x.storage.failWrites.add(3);
  const rows = new Map([
    ["lo|ir|1.1.1", { t: "objective_progress", row: { chapter: "ir", objective_code: "1.1.1", status: "done" } }],
    ["nt|ir", { t: "notes", row: { chapter: "ir", body: "cloud note" } }]
  ]);
  assert.throws(() => x.api._test.applyRows(rows), /CRITICAL: Cloud progress could not be safely restored/);
});

run("guest import preserves cloud rows and clears stale local deletions", () => {
  const x = createSync({});
  const dirty = {
    "notes|ir": { op: "del", ts: 200, t: "notes", row: { chapter: "ir" } },
    "notes|com": { op: "up", ts: 300, t: "notes", row: { chapter: "com", body: "guest copy" } },
    "notes|hw": { op: "del", ts: 400, t: "notes", row: { chapter: "hw" } }
  };
  const out = new Map();
  const cloud = { t: "notes", row: { chapter: "ir", body: "account copy" }, ts: 100 };
  x.api._test.chooseImportRow("notes|ir", cloud, null, dirty, out);
  assert.equal(out.get("notes|ir").row.body, "account copy");
  assert.equal(dirty["notes|ir"], undefined);
  x.api._test.chooseImportRow("notes|com", null, { t: "notes", row: { chapter: "com", body: "guest copy" } }, dirty, out);
  assert.equal(out.get("notes|com").row.body, "guest copy");
  assert.equal(dirty["notes|com"].op, "up");
  x.api._test.chooseImportRow("notes|hw", null, null, dirty, out);
  assert.equal(dirty["notes|hw"], undefined);
});

run("dirty queue drops malformed roots and invalid operations before use", () => {
  const malformed = createSync({ "cs-dirty": JSON.stringify("not-an-object") });
  assert.equal(Object.keys(malformed.api._test.getDirty()).length, 0);
  assert.equal(malformed.storage.getItem("cs-dirty"), "{}");

  const valid = createSync({ "cs-dirty": JSON.stringify({
    "lo|ir|1.1.1": { op: "up", ts: 100 },
    "nt|ir": { op: "del", ts: 101, t: "notes", row: { chapter: "ir" } },
    "nt|com": { op: "del", ts: 102, t: "notes", row: { chapter: "ir" } },
    "bad|key": { op: "up", ts: 103 },
    "qr|ir|chapter": { op: "remove", ts: 104 }
  }) });
  const dirty = valid.api._test.getDirty();
  assert.equal(dirty["lo|ir|1.1.1"].op, "up");
  assert.equal(dirty["nt|ir"].op, "del");
  assert.equal(dirty["nt|com"], undefined);
  assert.equal(dirty["bad|key"], undefined);
  assert.equal(dirty["qr|ir|chapter"], undefined);
  assert.equal(JSON.parse(valid.storage.getItem("cs-dirty"))["nt|ir"].t, "notes");
});
