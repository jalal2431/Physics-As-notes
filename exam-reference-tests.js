"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const read = path => fs.readFileSync(path, "utf8");
const home = read("index.html");
const maths = read("maths/index.html");
const mathsSource = read("source/maths/src/shell/index.tpl.html");
const physics = read("physics/p1-p2.html");
const cs = read("cs/paper1.html");
const csHome = read("cs/index.html");
const csPaper2 = read("cs/paper2/index.html");
function check(name, fn) {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}
check("homepage has accessible side-button and native date-sheet dialog", () => {
  assert.match(home, /id="exam-date-open"[^>]*aria-haspopup="dialog"/);
  assert.match(home, /<dialog[^>]*id="exam-date-dialog"/);
  assert.match(home, /id="exam-date-title"/);
  assert.match(home, /id="exam-date-close"/);
  assert.match(home, /d\.showModal\(\)/);
});
check("date sheet offers accessible subject-wise and date-wise views", () => {
  assert.match(home, /data-date-view="subject" aria-pressed="true">Subject-wise/);
  assert.match(home, /data-date-view="date" aria-pressed="false">Date-wise/);
  assert.match(home, /id="exam-date-rows"/);
  assert.match(home, /function render\(mode\)/);
  assert.match(home, /mode==='date'\?a\.sort\.localeCompare\(b\.sort\)/);
  assert.match(home, /switches\.forEach\(b=>b\.addEventListener\('click'/);
});
check("May/June 2027 Zone 4 timetable includes Maths components", () => {
  assert.ok(home.includes("component:'Pure Mathematics 1 · 12',date:'Wed 28 Apr 2027',sort:'2027-04-28',session:'PM',duration:'1h 50m'"));
  assert.ok(home.includes("component:'Mechanics · 42',date:'Fri 07 May 2027',sort:'2027-05-07',session:'PM',duration:'1h 15m'"));
});
check("May/June 2027 Zone 4 timetable includes Physics theory and both practical variants", () => {
  for (const item of [
    "component:'Practical · 33',date:'Thu 29 Apr 2027',sort:'2027-04-29',session:'AM',duration:'2h'",
    "component:'Structured · 22',date:'Wed 12 May 2027',sort:'2027-05-12',session:'AM',duration:'1h 15m'",
    "component:'Multiple Choice · 12',date:'Thu 10 Jun 2027',sort:'2027-06-10',session:'AM',duration:'1h 15m'",
    "component:'Practical · 34 (alternative)',date:'Tue 18 May 2027',sort:'2027-05-18',session:'AM',duration:'2h'"
  ]) assert.ok(home.includes(item), "missing " + item);
});
check("May/June 2027 Zone 4 timetable includes both Computer Science papers", () => {
  assert.ok(home.includes("code:'9618',component:'Paper 1 · 12',date:'Mon 10 May 2027',sort:'2027-05-10',session:'PM',duration:'1h 30m'"));
  assert.ok(home.includes("code:'9618',component:'Paper 2 · 22',date:'Thu 13 May 2027',sort:'2027-05-13',session:'PM',duration:'2h'"));
  assert.match(home, /766282-june-2027-zone-4-timetable\.pdf/);
  assert.match(home, /Confirm the clock time[\s\S]{0,100}practical variant/);
});
check("Maths hub links the supplied MF19 list and explains its combined scope", () => {
  assert.match(maths, /697427-2026-2027-syllabus\.pdf#page=43/);
  assert.match(maths, /MF19[\s\S]{0,220}supplied for 9709 examinations/);
  assert.match(maths, /Further Mathematics \(9231\)/);
  assert.match(maths, /class="exam-ref-tab" href="#formulas"/);
  assert.match(mathsSource, /class="exam-ref-tab" href="#formulas"/);
  assert.match(mathsSource, /697427-2026-2027-syllabus\.pdf#page=43/);
});
check("Physics hub links the official data/formula list and distinguishes Paper 3", () => {
  assert.match(physics, /664565-2025-2027-syllabus\.pdf#page=58/);
  assert.match(physics, /page 2 of Papers 1 and 2/);
  assert.match(physics, /<b>not<\/b> printed for the Paper 3 practical examination/);
  assert.match(physics, /class="exam-ref-tab" href="#formulas"/);
});
check("Computer Science Paper 1 includes the full example 9618 assembly set", () => {
  assert.match(cs, /Assembly instruction set · syllabus 4\.2/);
  assert.match(cs, /721397-2027-2029-syllabus\.pdf#page=21/);
  for (const opcode of ["LDM", "LDD", "LDI", "LDX", "LDR", "MOV", "STO", "ADD", "SUB", "INC", "DEC", "JMP", "CMP", "CMI", "JPE", "JPN", "IN", "OUT", "END"]) {
    assert.ok(new RegExp("<code>" + opcode + "<\\/code>").test(cs), "missing opcode " + opcode);
  }
  assert.match(cs, /example instruction set/);
  assert.match(cs, /question may provide its own instruction set/);
  assert.match(cs, /ACC/);
  assert.match(cs, /IX/);
  assert.match(cs, /class="exam-ref-tab" href="#cheatsheets"/);
  assert.match(cs, /target\.closest\('details'\)/);
  assert.match(cs, /target\.scrollIntoView\(\{block:'start'\}\)/);
});
check("Computer Science subject chooser links to both paper references", () => {
  assert.match(csHome, /paper1\.html#cheatsheets/);
  assert.match(csHome, /paper2\/index\.html#reference/);
});
check("Computer Science Paper 2 has a quick-access pseudocode reference", () => {
  assert.match(csPaper2, /class="exam-ref-tab" href="#reference"/);
  assert.match(csPaper2, /Cambridge pseudocode reference/);
});
console.log("StudyHub exam-reference checks complete.");
