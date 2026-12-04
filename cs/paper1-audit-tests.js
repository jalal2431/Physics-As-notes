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
console.log("PAPER 1 SOURCE AUDIT: " + checks + " checks passed");
