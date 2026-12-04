"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const expected = {
  "chapter.js": { mcq: 16, structured: 14, marks: 51 },
  "communication.js": { mcq: 26, structured: 17, marks: 72 },
  "hardware.js": { mcq: 30, structured: 20, marks: 88 },
  "processor-fundamentals.js": { mcq: 26, structured: 17, marks: 75 }
};

function extractArray(source, declaration) {
  const start = source.indexOf("const " + declaration + "=[");
  assert.notEqual(start, -1, "Missing " + declaration + " declaration");
  const open = source.indexOf("[", start);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch.charCodeAt(0) === 92) escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") { quote = ch; continue; }
    if (ch === "[") depth++;
    else if (ch === "]" && --depth === 0) {
      return vm.runInNewContext("(" + source.slice(open, i + 1) + ")");
    }
  }
  throw new Error("Unclosed " + declaration + " array");
}

let checks = 0;
for (const [file, target] of Object.entries(expected)) {
  const source = fs.readFileSync(__dirname + "/" + file, "utf8");
  const mcq = extractArray(source, "MCQ");
  const structured = extractArray(source, "STRUCT");
  assert.equal(mcq.length, target.mcq, file + " MCQ inventory");
  checks++;
  assert.equal(structured.length, target.structured, file + " structured-question inventory");
  checks++;
  const promptText = item => file === "chapter.js" ? item.q : item[0];
  const normalisePrompt = value => String(value || "").toLowerCase().replace(/[−–]/g, "-").replace(/[^a-z0-9-]+/g, " ").trim();
  const mcqPrompts = mcq.map(promptText).map(normalisePrompt);
  assert.equal(new Set(mcqPrompts).size, mcqPrompts.length, file + " duplicate MCQ prompts");
  checks++;
  const structuredPrompts = structured.map(promptText).map(normalisePrompt);
  assert.equal(new Set(structuredPrompts).size, structuredPrompts.length, file + " duplicate structured prompts");
  checks++;
  if (file === "chapter.js") {
    for (const [index, item] of mcq.entries()) {
      assert.ok(item && typeof item === "object" && !Array.isArray(item), file + " MCQ " + (index + 1) + " object");
      assert.ok(typeof item.q === "string" && item.q.trim().length > 0);
      assert.ok(Array.isArray(item.o) && item.o.length === 4, file + " MCQ " + (index + 1) + " must have four options");
      assert.ok(item.o.every(option => typeof option === "string" && option.trim().length > 0));
      assert.equal(new Set(item.o.map(normalisePrompt)).size, 4, file + " MCQ " + (index + 1) + " duplicate options");
      checks++;
      assert.ok(Number.isInteger(item.a) && item.a >= 0 && item.a <= 3, file + " MCQ " + (index + 1) + " answer index");
      assert.ok(typeof item.e === "string" && item.e.trim().length > 0, file + " MCQ " + (index + 1) + " explanation");
      checks++;
    }
    let marks = 0;
    for (const [index, item] of structured.entries()) {
      assert.ok(item && typeof item === "object" && !Array.isArray(item), file + " structured question " + (index + 1) + " object");
      assert.ok(typeof item.q === "string" && item.q.trim().length > 0);
      assert.ok(Number.isInteger(item.m) && item.m > 0, file + " structured question " + (index + 1) + " marks");
      assert.ok(typeof item.a === "string" && item.a.trim().length > 0, file + " structured question " + (index + 1) + " answer");
      marks += item.m;
      checks++;
    }
    assert.equal(marks, target.marks, file + " structured mark total");
    checks++;
    if (file === "chapter.js") {
      const oneComplement = mcq.find(item => /one’s-complement representation/.test(item.q));
      assert.ok(oneComplement, "Chapter 1 includes a direct one’s-complement MCQ");
      assert.equal(oneComplement.o[oneComplement.a], "11110010", "8-bit one’s-complement answer for −13");
      assert.match(oneComplement.e, /invert every bit/i);
      checks += 3;
      const signedQuestion = structured.find(item => /8-bit system uses one’s complement/.test(item.q));
      assert.ok(signedQuestion, "Chapter 1 includes a structured one’s-complement question");
      assert.match(signedQuestion.a, /11110010/);
      assert.match(signedQuestion.a, /−127 to \+127/);
      checks += 3;
    }
    if (file === "processor-fundamentals.js") {
      const groups = structured.find(item => /Classify each instruction into one of the five syllabus groups/.test(item[0]));
      assert.ok(groups, "Processor bank includes direct instruction-group classification");
      assert.match(groups[1], /LDD 300: data movement/i);
      assert.match(groups[0], /JMP 10, JPE 20/);
      assert.match(groups[1], /JMP 10 and JPE 20: unconditional and conditional instructions/i);
      const leftShift = structured.find(item => /logical left shift by one place/.test(item[0]));
      assert.ok(leftShift, "Processor bank includes left-shift practice");
      assert.match(leftShift[1], /01100010/);
      assert.match(leftShift[1], /01100011/);
      checks += 5;
    }
    console.log("PASS " + file + ": " + mcq.length + " MCQs, " + structured.length + " structured questions, " + marks + " marks");
    continue;
  }
  for (const [index, item] of mcq.entries()) {
    assert.equal(item.length, 4, file + " MCQ " + (index + 1) + " field count");
    assert.equal(typeof item[0], "string");
    assert.ok(item[0].trim().length > 0);
    assert.ok(Array.isArray(item[1]) && item[1].length === 4, file + " MCQ " + (index + 1) + " must have four options");
    assert.ok(item[1].every(option => typeof option === "string" && option.trim().length > 0));
    assert.equal(new Set(item[1].map(normalisePrompt)).size, 4, file + " MCQ " + (index + 1) + " duplicate options");
    checks++;
    assert.ok(Number.isInteger(item[2]) && item[2] >= 0 && item[2] <= 3, file + " MCQ " + (index + 1) + " answer index");
    assert.ok(typeof item[3] === "string" && item[3].trim().length > 0, file + " MCQ " + (index + 1) + " explanation");
    checks++;
  }
  let marks = 0;
  for (const [index, item] of structured.entries()) {
    assert.equal(item.length, 3, file + " structured question " + (index + 1) + " field count");
    assert.ok(typeof item[0] === "string" && item[0].trim().length > 0);
    assert.ok(typeof item[1] === "string" && item[1].trim().length > 0);
    const match = /^([0-9]+) marks$/.exec(item[2]);
    assert.ok(match, file + " structured question " + (index + 1) + " mark label");
    marks += Number(match[1]);
    checks++;
  }
  assert.equal(marks, target.marks, file + " structured mark total");
  checks++;
  console.log("PASS " + file + ": " + mcq.length + " MCQs, " + structured.length + " structured questions, " + marks + " marks");
}
// Targeted answer-key checks for calculations, addressing, collision handling and processor tracing.
const communication = extractArray(fs.readFileSync(__dirname + "/communication.js", "utf8"), "STRUCT");
const csma = communication.find(item => /Explain the sequence used by CSMA\/CD/.test(item[0]));
assert.ok(csma, "Communication bank includes a CSMA/CD sequence question");
assert.match(csma[1], /jam signal/i);
assert.match(csma[1], /random back-off/i);
checks += 3;
const stream = communication.find(item => /3\.5 Mbit\/s video/.test(item[0]));
assert.ok(stream, "Communication bank includes a bit-rate calculation");
assert.match(stream[1], /525 MB/);
checks += 2;
const subnet = communication.find(item => /192\.168\.4\.37\/24/.test(item[0]));
assert.ok(subnet, "Communication bank includes a subnetting calculation");
assert.match(subnet[1], /255\.255\.255\.0/);
assert.match(subnet[1], /192\.168\.4\.0/);
checks += 3;
const hardware = extractArray(fs.readFileSync(__dirname + "/hardware.js", "utf8"), "STRUCT");
const buffer = hardware.find(item => /buffer has a capacity of 20 kB/.test(item[0]));
assert.ok(buffer, "Hardware bank includes a buffer-capacity calculation");
assert.match(buffer[1], /occupancy after two seconds is 6 kB/);
assert.match(buffer[1], /14 kB of the 25 kB arriving is accepted and 11 kB is rejected/);
assert.match(buffer[1], /leaving 11 kB in the buffer/);
checks += 4;
const processor = extractArray(fs.readFileSync(__dirname + "/processor-fundamentals.js", "utf8"), "STRUCT");
const trace = processor.find(item => /Trace this program when memory\[300\] = 60/.test(item[0]));
assert.ok(trace, "Processor bank includes a conditional-branch trace");
assert.match(trace[1], /ACC remains 65/);
assert.match(trace[1], /address 04.*skipped/i);
assert.match(trace[1], /outputs the character.*A/);
checks += 4;
const indexed = processor.find(item => /Memory address 402 contains 9/.test(item[0]));
assert.ok(indexed, "Processor bank includes indexed-addressing trace");
assert.match(indexed[1], /IX = 2 and ACC = 13/);
checks += 2;
const transfer = processor.find(item => /Describe the fetch stage using register-transfer/.test(item[0]));
assert.ok(transfer, "Processor bank includes register-transfer fetch notation");
for (const term of ["PC → MAR", "PC ← PC + 1", "MDR ← M[MAR]", "CIR ← MDR"]) assert.ok(transfer[1].includes(term), "Fetch notation includes " + term);
checks += 5;
console.log("PAPER 1 SOURCE AUDIT: " + checks + " checks passed");
