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
const representation = extractArray(fs.readFileSync(__dirname + "/chapter.js", "utf8"), "STRUCT");
const binaryHex = representation.find(item => /6-bit unsigned binary value is 101101/.test(item.q));
assert.ok(binaryHex, "Representation bank includes binary-to-denary/hexadecimal calculation");
assert.match(binaryHex.a, /45/);
assert.match(binaryHex.a, /2D/);
checks += 3;
const twosRange = representation.find(item => /8-bit two’s complement/.test(item.q));
assert.ok(twosRange, "Representation bank includes signed two's-complement range");
assert.match(twosRange.a, /−128 to \+127/);
assert.match(twosRange.a, /130/);
checks += 3;
const minBits = representation.find(item => /minimum number of bits needed/.test(item.q));
assert.ok(minBits, "Representation bank includes minimum-width calculation");
assert.match(minBits.a, /6 bits/);
assert.match(minBits.a, /−32 to \+31/);
checks += 3;
const sampleResolution = representation.find(item => /2 bytes per sample/.test(item.q));
assert.ok(sampleResolution, "Representation bank includes sampling-resolution conversion");
assert.match(sampleResolution.a, /16 bits per sample/);
checks += 2;
const stereoRate = representation.find(item => /44\.1 kHz/.test(item.q));
assert.ok(stereoRate, "Representation bank includes stereo sample-rate calculation");
assert.match(stereoRate.a, /88,200/);
checks += 2;
const unicode = representation.find(item => /U\+0041/.test(item.q));
assert.ok(unicode, "Representation bank includes Unicode code-point conversion");
assert.match(unicode.a, /denary 65/);
assert.match(unicode.a, /01000001/);
checks += 3;
const bcd = representation.find(item => /Convert denary 45/.test(item.q));
assert.ok(bcd, "Representation bank includes BCD conversion");
assert.match(bcd.a, /101101/);
assert.match(bcd.a, /2D/);
assert.match(bcd.a, /0100 0101/);
checks += 4;
const bitmap = representation.find(item => /640 × 480 pixels/.test(item.q));
assert.ok(bitmap, "Representation bank includes bitmap byte-size calculation");
assert.match(bitmap.a, /614,400 bytes/);
assert.match(bitmap.a, /1\.5/);
checks += 3;
const sound = representation.find(item => /12-second sound recording/.test(item.q));
assert.ok(sound, "Representation bank includes raw sound-size calculation");
assert.match(sound.a, /96,000 bytes/);
checks += 2;
const animation = representation.find(item => /10 uncompressed bitmap frames/.test(item.q));
assert.ok(animation, "Representation bank includes combined animation/audio calculation");
assert.match(animation.a, /1,209,000 bytes/);
assert.match(animation.a, /1\.209 MB/);
checks += 3;
const dashboard = fs.readFileSync(__dirname + "/app.js", "utf8");
assert.ok(dashboard.includes("function toolCount(c){return Array.isArray(c.labs)?c.labs.length:0;}"), "Paper 1 dashboard counts tools available from chapter metadata");
assert.ok(dashboard.includes("Tools available: '+toolCount(c)+'</span><span>Tools used: '+toolsUsed(c)+'</span>"), "Paper 1 dashboard displays available and used tool counts separately");
checks += 2;
console.log("PAPER 1 SOURCE AUDIT: " + checks + " checks passed");
