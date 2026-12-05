"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");

const read = path => fs.readFileSync(path, "utf8");
const home = read("index.html");
const maths = read("maths/index.html");
const physics = read("physics/p1-p2.html");
const cs = read("cs/paper1.html");

function check(name, fn) {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
}

check("homepage has an accessible side-button and native date-sheet dialog", () => {
  assert.match(home, /id="exam-date-open"[^>]*aria-haspopup="dialog"/);
  assert.match(home, /<dialog[^>]*id="exam-date-dialog"/);
  assert.match(home, /id="exam-date-title"/);
  assert.match(home, /id="exam-date-close"/);
  assert.match(home, /d\.showModal\(\)/);
});

check("May/June 2027 Zone 4 timetable includes the user's Maths components", () => {
  assert.match(home, /9709[\s\S]{0,100}Pure Mathematics 1 · 12[\s\S]{0,100}Wed 28 Apr 2027[\s\S]{0,80}PM[\s\S]{0,40}1h 50m/);
  assert.match(home, /9709[\s\S]{0,100}Mechanics · 42[\s\S]{0,100}Fri 07 May 2027[\s\S]{0,80}PM[\s\S]{0,40}1h 15m/);
});

check("May/June 2027 Zone 4 timetable includes Physics theory and both practical variants", () => {
  for (const item of [
    ["Practical · 33", "Thu 29 Apr 2027", "AM", "2h"],
    ["Structured · 22", "Wed 12 May 2027", "AM", "1h 15m"],
    ["Multiple Choice · 12", "Thu 10 Jun 2027", "AM", "1h 15m"],
    ["Practical · 34", "Tue 18 May 2027", "AM", "2h"]
  ]) {
    const [component, date, session, duration] = item;
    assert.ok(home.includes(component) && home.includes(date) && home.includes(session) && home.includes(duration), component + " row is incomplete");
  }
});

check("May/June 2027 Zone 4 timetable includes both Computer Science papers", () => {
  assert.match(home, /9618[\s\S]{0,100}Paper 1 · 12[\s\S]{0,100}Mon 10 May 2027[\s\S]{0,80}PM[\s\S]{0,40}1h 30m/);
  assert.match(home, /9618[\s\S]{0,100}Paper 2 · 22[\s\S]{0,100}Thu 13 May 2027[\s\S]{0,80}PM[\s\S]{0,40}2h/);
  assert.match(home, /766282-june-2027-zone-4-timetable\.pdf/);
  assert.match(home, /Confirm the clock time[\s\S]{0,100}practical variant/);
});

check("Maths hub links the supplied MF19 list and explains its combined scope", () => {
  assert.match(maths, /697427-2026-2027-syllabus\.pdf#page=43/);
  assert.match(maths, /MF19[\s\S]{0,220}supplied for 9709 examinations/);
  assert.match(maths, /Further Mathematics \(9231\)/);
});

check("Physics hub links the official data/formula list and distinguishes Paper 3", () => {
  assert.match(physics, /664565-2025-2027-syllabus\.pdf#page=58/);
  assert.match(physics, /page 2 of Papers 1 and 2/);
  assert.match(physics, /<b>not<\\/b> printed for the Paper 3 practical examination/);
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
});

console.log("StudyHub exam-reference checks complete.");
