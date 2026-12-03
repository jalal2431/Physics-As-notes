# StudyHub — ChatGPT Recovery Handover

**Last updated:** 3 December 2026  
**Owner:** StudyHub project owner  
**Workflow:** Independent ChatGPT + Claude work  
**Repository:** jalal2431/StudyHub  
**Canonical instructions:** STUDYHUB-WORKFLOW/README.md  
**Recovery phrase:** "Resume StudyHub from the latest ChatGPT checkpoint."

> This is the single current checkpoint. Update it after meaningful milestones and before planned context switches. Verify live GitHub before acting.

## 1. Permanent working rules

- ChatGPT is an active independent researcher, developer, debugger, tester and contributor.
- Claude is an independent assistant assigned work directly by the owner.
- The owner assigns tasks, resolves overlaps and approves consequential actions.
- No Cursor-agent workflow, AlphaCode, orchestration, automatic delegation or assumed agent-to-agent communication.
- Rs 0 budget: no paid APIs, subscriptions, trials, metered calls, credits or payment-dependent automation.
- No direct edits to `main`; no merge, production deployment, rollback, destructive Git operation, billing/domain change or Supabase schema/auth/RLS/data change without separate explicit owner approval.
- Never overwrite another assistant's or the owner's work. Report only actions and tests actually completed.

## 2. Active task: Computer Science notes quality upgrade

The owner wants the existing AS Level Computer Science Paper 1 notes improved, not discarded or rebuilt.

**Required order:**
1. Chapter 1 — Information representation.
2. Chapter 2 — Communication.
3. Chapter 3 — Hardware.
4. Chapter 4 — Processor fundamentals.

Quality is the priority. Preserve useful content and existing working features. Improve explanations, worked examples, meaningful interactions, visual teaching aids and annotated diagrams. Add colour-coded diagrams where they genuinely clarify difficult processes. The Fetch–Decode–Execute visual in Chapter 4 is an example of the desired approach, but the agreed sequence starts with Chapter 1.

**Phase 1:** Review, improve and validate each chapter in order. Finish one before beginning the next.

**Phase 2:** Expand the CS master Definitions and Formulas tabs to cover all four chapters, add chapter-specific cheat sheets, repair filters/navigation, then run the broader test and QA pass.

**Mathematics and Physics:** Reference only. Do not edit either subject. Claude's Mathematics Chapter 4 work is outside this task and must not be disturbed.

## 3. Repository baseline and task branch

- Repository: `jalal2431/StudyHub` (private).
- Default/production branch: `main`.
- Baseline main commit at task start: `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Production URL: https://studyhub001.vercel.app/
- Task branch created from `main`: `cs/notes-quality-upgrade`.
- No Computer Science application files have been changed yet.
- No open pull requests were returned by the open-PR search at task start.
- Workflow documentation remains on `ai-team/operating-handbook`, not merged into `main`.
- Do not modify homepage, shared subject switcher, Maths/Physics files, Supabase schema/auth/RLS/data or production configuration in this task.

## 4. Initial audit of the existing CS pages

| Chapter | Page | Syllabus objectives | Tracked interactive tools | Structural visual count |
|---|---|---:|---:|---|
| 1. Information representation | `cs/information-representation.html` | 17 | 8 | 3 inline SVGs, 5 tables |
| 2. Communication | `cs/communication.html` | 15 | 11 | 4 inline SVGs, 3 figures, 6 tables |
| 3. Hardware | `cs/hardware.html` | 12 | 8 | 8 inline SVGs, 8 tables |
| 4. Processor fundamentals | `cs/processor-fundamentals.html` | 17 | 9 tracked in dashboard | 1 inline SVG, 12 tables |

Counts are structural observations, not a judgement of teaching quality. Tool quantity alone does not measure whether an activity teaches effectively.

### Concrete issues found

- `cs/index.html` currently has only **6 master formulas** and **23 definitions**, all for Chapter 1.
- Master Formula and Definition filters currently expose only Information Representation.
- Hub-level MCQ practice enables Chapter 1 only; Chapters 2–4 are disabled there and point students to chapter practice.
- The CS chapter pages inspected do not show the chapter-specific one-page cheat sheets and exam-trap sections present in the Mathematics Functions and Physics reference chapters. The CS Revise cards link to `#cheat` and `#traps`; verify and repair these destinations in the approved phase.
- Chapter 4 already explains Fetch, Decode and Execute separately and has a fetch-cycle step-through. Cambridge's official term is **Fetch-Execute (F-E) cycle**; a student-friendly Fetch–Decode–Execute diagram should be presented as an explanation of the stages within the official F-E cycle, not as a replacement syllabus term.
- Existing CS source guidance says interactive tools belong beside the explanation or worked example they support.
- Existing CS practice questions are original StudyHub questions. Do not reproduce Cambridge question wording, mark schemes or diagrams.

### Reference notes inspected

- Mathematics Functions: 8 interactive tools, 5 inline SVGs, 11 sections, worked chains, exam traps, structured practice and a cheat sheet.
- Physics: five chapters with 22 tracked tools total (2, 3, 4, 6 and 7 per chapter). Individual chapter pages include worked examples, examiner traps, structured practice, one-page cheat sheets and richer SVG/figure-based visual explanations.
- Use these as quality references, not templates to copy. CS needs its own visual language for abstract systems, data flows, logic, hardware and algorithms.

### Official syllabus research

- The current authority is Cambridge International 9618 for exams in 2027–2029, **Version 3, published October 2026**. Version 3's listed change is an updated weblink; Version 2 clarified assessment routes and calculator use.
- Paper 1 covers syllabus sections 1–8 and assesses knowledge, understanding and application through short and longer written answers.
- Use official past papers, specimen materials and mark schemes to understand assessment demands, but check topics against the current syllabus because Cambridge warns selected past papers may not reflect current syllabus content.
- Secondary teaching resources are supplementary and never override the official syllabus.
- Do not copy protected questions, mark schemes or diagrams. Write original StudyHub examples and practice.

## 5. Chapter-by-chapter quality workflow

For each chapter:
1. Map every note section and learning objective against the current official syllabus.
2. Check factual accuracy, terminology, depth, examples and missing/unnecessary material.
3. Review the learning flow: explanation → visual/example → interaction → feedback → exam application.
4. Identify where a diagram, labelled schematic, sequence, comparison, flowchart, animation-like state change or interactive model would genuinely clarify the topic.
5. Preserve useful existing content and tools; make the smallest coherent improvements.
6. Check exam readiness: precise definitions, explain/describe/compare/justify tasks, misconceptions, worked examples and original structured practice.
7. Consider keyboard access, screen-reader labels, contrast, mobile layout and reduced-motion preferences.
8. Run available checks, inspect the actual diff and clearly report untested areas.
9. Update this checkpoint at the milestone before beginning the next chapter.

## 6. Phase 2 checklist

- Expand the master Formula tab for all four chapters, with symbols, units/meaning, conditions and common mistakes where useful.
- Expand the master Definition tab for all four chapters, with precise syllabus-aligned wording and chapter filters.
- Add concise chapter-specific cheat sheets for all four chapters.
- Repair chapter filters, search, bookmark/revision navigation and Revise links.
- Verify there are no broken anchors or empty chapter filters.
- Run CS regression tests and a separate browser/device QA checklist where possible.

## 7. Validation and reporting

At each milestone record exact branch and commit SHAs, files inspected/changed, syllabus mapping, research sources, features added and why, tests actually run/results, accessibility/mobile checks, untested areas, risks and next action.

A syntax check is not browser QA. A successful build is not visual/accessibility acceptance. Do not merge or deploy without explicit owner approval.

## 8. Latest progress and next action

**Status:** Initial repository audit and research in progress; no application code changed.

**Completed:**
- Verified repository default branch and baseline main commit `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Created `cs/notes-quality-upgrade` from `main`.
- Inspected the four CS chapter pages, CS dashboard/app data and CS build README.
- Inspected Mathematics Functions and the five Physics chapter pages as design references.
- Identified the master Formula/Definition coverage gap and chapter revision-sheet navigation gap.
- Checked the current Cambridge 9618 Version 3 syllabus and Paper 1 scope.

**Not completed:** Detailed Chapter 1 audit, design plan, implementation and tests; Chapters 2–4; Phase 2; full regression/browser/mobile/accessibility QA. No code has been merged or deployed.

**Exact next action:** Finish the detailed Chapter 1 audit on `cs/notes-quality-upgrade`, then improve Chapter 1 only. Do not begin Chapter 2 until Chapter 1 has been reviewed, implemented and validated.

## 9. Recovery protocol

The owner can start a new ChatGPT conversation and say:

**"Resume StudyHub from the latest ChatGPT checkpoint."**

The new session must read this file and `STUDYHUB-WORKFLOW/README.md`, verify live branches/commits and newer changes, inspect the named task files, and resume from the exact next action without asking the owner to repeat recorded information.


## 10. Chapter 1 detailed review — completed, implementation next

**Page:** `cs/information-representation.html`  
**Script:** `cs/chapter.js`  
**Styles:** `cs/cs.css`  
**Starting file SHAs:** HTML `1e0409c6b1f065fc39125c422b272f1811a54f27`; JS `becdfe0bcabf623e2bd3b4ff9901ec368f502bc5`; CSS `87e5f1ce04e5ec8530fb43b9381fde99f496f798`.

### Strengths to preserve
- The page maps 17 StudyHub objectives to the current syllabus sections 1.1–1.3 and explicitly clarifies that the fine-grained objective numbers are StudyHub labels.
- Explanations are generally accurate and detailed, including decimal/binary prefixes, number conversion, BCD, one's/two's complement, overflow, ASCII/extended ASCII/Unicode, bitmap and vector graphics, sampling, compression and RLE.
- Worked examples cover conversions, BCD, signed arithmetic, overflow, bitmap size and sound size.
- The page has 8 existing tools, 15 original MCQs and 5 original structured questions.
- The sound tool already has an interactive waveform/sample-point visualiser; preserve it unless testing reveals a problem.
- The page's source section identifies Cambridge Version 3 as the syllabus authority and supplementary technical references.

### Chapter 1 issues and improvements approved by the task scope
1. The base converter outputs converted values but not a visible place-value breakdown. Add a clear positional-weight breakdown for the selected base.
2. The signed-integer explorer gives textual values but does not visually teach the inversion and +1 stages. Add colour-coded bit rows for magnitude, inverted bits and final two's-complement result.
3. BCD output is currently plain text. Render each decimal digit and its 4-bit nibble as separate aligned visual groups.
4. The bitmap calculator is mostly a numeric output. Add a concise visual data-size flow showing width × height → pixel count → bits per pixel → total bits/bytes.
5. The bitmap/vector section has a one-select recommendation tool but no strong visual comparison. Add an annotated, accessible diagram showing a bitmap pixel grid versus vector objects/properties/drawing list.
6. The RLE tool is labelled “encoder and decoder” but currently only encodes. It also compares the length of a delimiter-heavy teaching string, which can misleadingly suggest RLE is ineffective. Add a clear encode/decode round trip and explain that real storage depends on the chosen representation; remove the misleading length comparison.
7. Tool labels are out of sequence (for example, the two's-complement tool is numbered before the character tool). Renumber them in reading order.
8. No CS chapter currently has a `#cheat` or `#traps` anchor. The hub's Revise links therefore point to missing destinations for all four chapters. Add a useful Chapter 1 exam-traps section in Phase 1; add chapter cheat sheets and repair all chapter destinations in Phase 2 as requested.

**Do not remove existing notes or tools.** Keep the sound visualiser. Keep original StudyHub practice questions; do not copy Cambridge questions, mark schemes or diagrams.

**Implementation plan:** Make the above Chapter 1 improvements only on `cs/notes-quality-upgrade`. Then inspect the diff and run the available checks. Do not begin Chapter 2 until Chapter 1 has passed its review and validation.

**Current status:** Detailed Chapter 1 audit complete. Implementation has not yet begun.

## 11. Chapter 1 implementation milestone — committed to task branch

**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `1a2b137d40597ca1691e0cd3aae0ebcdc78a26d8`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 8 commits ahead, 0 behind. Only three application files differ from the baseline:
- `cs/information-representation.html`
- `cs/chapter.js`
- `cs/cs.css`

### Implemented on Chapter 1

- Added a colour-coded place-value breakdown to the number-base converter.
- Rendered BCD digit-to-4-bit-nibble groups visually.
- Added three visual stages for negative two's-complement conversion: magnitude, inverted bits and add one.
- Added bit-column visualisation for fixed-width signed addition and overflow.
- Added a bitmap data-size flow: pixel count → bits per pixel → total bits → bytes.
- Added responsive, accessible bitmap-pixel-grid versus vector-object diagrams.
- Corrected tool numbering to follow reading order.
- Reworked RLE to show consecutive runs, encoded count-symbol pairs and the reconstructed text. Removed the misleading delimiter-heavy encoded-length comparison.
- Added a Chapter 1 Common Exam Traps section with the `#traps` anchor.

Existing explanations, all eight tools, the sound waveform visualiser and the original 15 MCQs / 5 structured questions were preserved. No Chapter 2–4 files were edited.

### Validation actually performed

- Static HTML audit: no duplicate IDs; all JavaScript `$('id')` targets exist; all eight tool containers exist; 13 opening/closing section tags, 110 opening/closing div tags, 3 figure pairs and 5 SVG pairs are balanced.
- Static accessibility/style checks: SVG diagrams have title/description labels; keyboard focus styling and reduced-motion CSS remain present; bit-cell CSS classes match generated markup.
- Executed the changed calculation/visualisation function snippets in a V8 test harness with stub elements:
  - `11010110₂ → 214 denary → D6 hexadecimal`, with positional breakdown.
  - BCD `5907 → 0101 1001 0000 0111`.
  - 8-bit two's complement `−5 → 11111011`.
  - 4-bit signed addition `7 + 3 → stored pattern 1010`, overflow correctly reported.
  - Bitmap `800 × 600 × 24 → 11,520,000 bits → 1,440,000 bytes`.
  - RLE `AAAAABBBCCDDDD` grouped into 4 runs and reconstructed exactly.
- GitHub compare confirms only the three listed CS Chapter 1 files changed.
- Vercel automatically produced a **READY preview deployment** from branch `cs/notes-quality-upgrade`, commit `1a2b137d40597ca1691e0cd3aae0ebcdc78a26d8`. Preview URL: https://studyhub-git-cs-notes-quality-upgrade-jalal2431.vercel.app
- No production deployment, merge or change to `main` occurred.

### Not yet performed

- `node --check` on the complete `cs/chapter.js` file in the owner's local environment.
- Real browser interaction/visual QA, including narrow mobile layout, keyboard navigation and screen-reader behaviour.
- Owner acceptance of Chapter 1 preview.
- Chapter 2–4 work and Phase 2 master tabs/cheat sheets.

**Next exact action:** Ask the owner to open the preview and check the Chapter 1 visuals/interactions on their device. Resolve any reported issue, then complete Chapter 1 acceptance before starting Chapter 2. Do not merge or deploy to production without explicit approval.


## 12. Chapter 1 syllabus and functional QA completed; Chapter 2 audit started

**Current CS task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `e7935090871ccadd43008a13942c4eaf95b112f8`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 13 commits ahead, 0 behind. The complete diff from main contains only these four CS files:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/cs.css`
- `cs/information-representation.html`

### Chapter 1 — Information representation: syllabus coverage confirmed

Compared against the official Cambridge International AS & A Level Computer Science 9618 syllabus for examinations 2027–2029, including the official Version 2 update published December 2025. The official subject-content checklist in sections 1.1–1.3 is covered:
- 1.1 Data representation: binary magnitudes; decimal/binary prefixes (kibi/kilo, mebi/mega, gibi/giga, tebi/tera); binary, denary and hexadecimal; BCD; one’s and two’s complement; conversions; positive/negative binary addition and subtraction; overflow; practical uses of BCD and hexadecimal; ASCII, extended ASCII and Unicode.
- 1.2 Multimedia: bitmap encoding, pixels, file headers, image and screen resolution, colour depth/bit depth, bitmap file-size calculations and effects on quality/size; vector drawing objects, properties and drawing lists; choosing bitmap/vector for a task; analogue-to-digital sound, sampling, sampling rate, sampling resolution and effects on accuracy/file size.
- 1.3 Compression: need/examples; lossy versus lossless and justified choice; text, bitmap, vector and sound compression, including RLE.

The page has 17 mapped learning objectives, 15 original MCQs and 5 structured questions. No Cambridge past-paper text was copied into the notes.

### Chapter 1 — implementation and fixes

- Place-value breakdown, BCD nibble groups, three-stage two’s-complement visual, signed arithmetic visual, bitmap-size calculation flow, responsive bitmap/vector diagrams, and RLE encode/decode view.
- Added an addition/subtraction selector; subtraction explicitly shows the two’s-complement conversion of the subtrahend and the fixed-width result.
- Fixed tool-use progress persistence: `markTool` now writes to local storage and refreshes the progress display.
- Explicitly names sampled sound values as digital data.
- Corrected the syllabus reference from the erroneous “Version 3” label and linked the official Version 2 update.

### Chapter 1 — tests actually run

- Complete `cs/chapter.js` syntax compilation with `new Function`: passed.
- HTML IDs: no duplicates; all JavaScript element references exist.
- Executed the actual `setupTools` function from the repository source in a V8 harness with stub DOM/localStorage elements. Passed checks for:
  - binary/denary/hex conversion and invalid-input rejection;
  - BCD digit encoding;
  - ASCII and a non-ASCII Unicode character’s UTF-8 bytes;
  - two’s-complement output and its three visual stages;
  - positive and negative signed overflow;
  - subtraction `3 − 5 = −2`, including four visual steps;
  - bitmap and sound size calculations;
  - RLE round-trip and a no-repeated-runs example;
  - bitmap/vector recommendation;
  - saved tool-use progress.
- Representative results included 8-bit `−5 → 11111011`, 4-bit `7 + 3` overflow, 4-bit `3 − 5 → 1110` without overflow, 800×600×24-bit bitmap = 1,440,000 bytes, and 22,050 Hz × 16-bit × 10 s × stereo = 882,000 bytes.
- Full browser visual/mobile/keyboard/screen-reader QA has **not** been completed.

### Preview/deployment status

- The latest verified READY Vercel preview deployment is `dpl_DApm9Di1Fxrci1eHZgF1koF3XeUM`, built from commit `4edf89f5345d6d268a9e4863fcaedfb06c85ce63`. It predates the latest HTML citation/markup edits and must not be treated as the current branch preview.
- A manual preview deployment request for the latest commit was rejected by Vercel with HTTP 402: the free daily API-deployment limit (more than 100 deployments) has been reached; retry is available after one day.
- No billing/plan change or quota bypass was attempted. Do not try another deployment today. Do not use the older preview as proof of the newest markup.

### Chapter 2 — Communication: audit and first corrections

Compared the existing `cs/communication.html` and `cs/communication.js` against official Cambridge 9618 section 2.1. All 15 mapped learning objectives are represented:
- networking-device purposes/benefits; LAN/WAN;
- client-server and peer-to-peer roles, advantages/disadvantages and subnetwork models; thin/thick clients;
- bus/star/mesh/hybrid topologies, packet paths and topology justification;
- public/private cloud and trade-offs;
- wired/wireless and copper, fibre-optic, radio/Wi-Fi, microwave and satellite media;
- LAN hardware (switch, server, NIC, WNIC, WAP, cables, bridge, repeater) and router;
- Ethernet and CSMA/CD collision detection/back-off/retransmission;
- real-time/on-demand streaming and bit-rate/broadband implications;
- internet versus WWW and internet access infrastructure (modem, PSTN, dedicated lines, cellular network);
- IPv4/IPv6, subnetting, IP/interface association, public/private and static/dynamic IPs, URL and DNS.
- Added explicit wording about the purpose/benefits of NICs, switches and routers; clarified that IP addresses identify network interfaces; included the syllabus term “Domain Name Service”; corrected “Dedicated lines” terminology.

Chapter 2 currently has 15 mapped objectives, 15 MCQs, 7 structured questions and 11 interactive labs. Its JavaScript syntax compiles, all referenced HTML IDs exist, and there are no duplicate HTML IDs.

### Chapter 2 — interactive test run

Executed the actual `setupLabs` function from repository source in a V8 harness with stub DOM/localStorage elements. Exercised:
- 4 network-scenario choices;
- 4 client/model choices;
- 4 topology choices and generated diagrams;
- 3 cloud scenarios;
- 5 transmission-media choices;
- 7 hardware-device choices;
- stream-size/download-time calculator with normal, slow-connection and invalid inputs;
- subnet calculator for /24, /8, /31, /32 and invalid IPv4 input;
- public/private IPv4 classifier;
- DNS and CSMA/CD step-through controls, including completion and reset.
- The tool-progress store recorded 11 distinct Chapter 2 lab interactions.

### Next action

Continue Chapter 2’s detailed accuracy/quality review, make targeted improvements only where they add learning value, then re-run its tests and checkpoint. Keep the work on `cs/notes-quality-upgrade`. Do not merge, deploy production, alter main, or touch Mathematics content. Chapter 3 then Chapter 4 follow the user's chapter-by-chapter order. Phase 2 definitions/formulas/cheat sheets remains after the chapter content review.


## 13. Chapter 2 packet-journey visual interaction milestone

**Latest task-branch commit:** `eebba08e0b860caaca4cffe4b95753cdce5068cf`

- Added a step-through packet/frame journey to the topology lab with Previous, Next and Reset controls.
- The diagram now shows a high-contrast yellow marker moving through the current stage.
- The step sequence adapts to star, bus, mesh and hybrid topologies.
- Corrected an important hybrid-topology distinction: Host C is in the same local star segment as Host A, so its frame does not need to cross the interconnection; Host D is in the other segment and does cross it.
- Added responsive styling for the controls on narrow screens.

### Chapter 2 stepper tests

- The actual `setupLabs` function was run in a V8 harness with stub DOM/localStorage elements.
- Star topology: 3 steps; marker moved from Host A to switch to Host C.
- Bus topology: shared-backbone route shown.
- Mesh topology: direct link and alternate-route explanation shown.
- Hybrid to Host D: 5 steps; marker ended at Host D.
- Hybrid to Host C: 3 steps; explanation correctly states that the interconnection is not needed.
- Previous/Next/Reset controls and disabled states behaved as expected.
- Chapter 2 tool-use progress was saved.

Latest static checks: complete `communication.js` syntax compilation passed; all referenced element IDs exist in the HTML; no duplicate HTML IDs. Chapter 2 has 11 interactive labs, 15 mapped learning objectives, 15 MCQs and 7 structured questions.

### Current repository boundary

At this checkpoint, branch `cs/notes-quality-upgrade` is 16 commits ahead and 0 behind `main`. The only changed paths compared with `main` are:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/information-representation.html`

The latest Vercel preview is still older than the latest branch commit. The daily free deployment limit blocked a new preview build; do not attempt another build or change billing today. No merge, production deployment or `main` modification has occurred.


## 14. Chapter 2 exam-practice expansion and syllabus-reference verification

**Latest task-branch commit:** `74a3aee465b090789c5932d55117240e5e730342`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 19 commits ahead, 0 behind. Only the following paths differ from main:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/information-representation.html`

### Chapter 2 practice improvements

- Expanded original multiple-choice practice from 15 to 20 questions, adding IPv4 format, CIDR prefix meaning, dynamic IP assignment, modem function and URL path identification.
- Expanded structured practice from 7 to 8 questions with an original IPv4/private-address/subnet-mask/network-ID/interface-addressing problem.
- Verified all 20 MCQ answer indices point to an existing option and every question has an explanation; all 8 structured entries have question text, answer guidance and a mark value.
- Chapter 2 now has 15 learning objectives, 20 MCQs, 8 structured questions and 11 interactive labs.

### Official syllabus source verification

The source links in both Chapter 1 and Chapter 2 now distinguish the original 2027–2029 syllabus PDF (September 2024) from the official Version 2 update (December 2025). The update clarifies paper routes and calculator wording; the relevant subject-content sections 1.1–1.3 and 2.1 remain the basis for these notes.

### Latest static validation

- Chapter 1 and Chapter 2 JavaScript syntax compilation: passed.
- Chapter 1: 0 missing JavaScript element references; 0 duplicate HTML IDs.
- Chapter 2: 0 missing JavaScript element references; 0 duplicate HTML IDs.
- Chapter 2 stepper controls and CSS are present; topology route tests passed for star, bus, mesh and hybrid (both Host C and Host D destinations).
- Latest interactive tests are recorded above. No production deployment or merge occurred.

### Remaining Chapter 2 work

Continue the careful content/accuracy review and targeted polish. Re-run the complete checks after the final Chapter 2 changes. Do not attempt another Vercel deployment today: the free daily API deployment quota has been reached. Do not bypass it or change billing. Browser-based visual/mobile/accessibility QA remains pending until a fresh preview can be obtained without changing the user's plan.


## 15. Chapter 2 Communication — completed; Chapter 3 next

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `cb037562c45ab601c7089517a67fabf60b29b6f2`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 20 commits ahead, 0 behind. The only paths differing from main remain:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/information-representation.html`

### Chapter 2 final content status

- Completed the section 2.1 syllabus review; all 15 mapped StudyHub learning objectives are represented.
- Improved explanations of networking purpose/benefits, network-interface IP addressing, DNS terminology, dedicated lines, topology packet/frame paths, and the hybrid-topology local-versus-inter-segment route.
- Added the topology journey stepper with Previous/Next/Reset, visible stage marker and four topology modes.
- Expanded original practice to 20 MCQs and 8 structured questions.
- Final MCQ review: all answer indices valid and all 20 questions have explanations.
- Added a final terminology polish to the IPv4 classifier: non-private results now say “outside the RFC 1918 private ranges”, avoiding the ambiguous former label “non-RFC1918-private”.
- Chapter 2 now contains 15 mapped objectives, 20 original MCQs, 8 structured questions and 11 interactive labs.

### Chapter 2 validation actually performed

- Complete `communication.js` syntax compilation after the final wording edit: passed.
- HTML ID audit: 67 IDs, zero duplicates.
- Static JavaScript DOM-reference audit: zero missing IDs.
- MCQ data extraction: 20 questions; zero invalid answer indices.
- Structured question data extraction: 8 entries.
- Earlier in this chapter milestone, the actual `setupLabs` function was executed in an isolated V8 harness with stub DOM/localStorage. Covered network scenarios, client/server models, all four topologies, cloud cases, transmission media, hardware choices, streaming calculations, subnet calculations, IP-range classification, DNS and CSMA/CD steppers, and topology-stepper navigation/reset states.
- Earlier topology-stepper tests specifically covered star, bus, mesh, hybrid-to-Host-C and hybrid-to-Host-D routes. Hybrid-to-C correctly stays in its local star segment; hybrid-to-D crosses the interconnection.
- No real-browser visual, mobile, keyboard, screen-reader or full accessibility QA has been completed for the latest branch source.

### Preview and deployment boundary

- Vercel's free daily API deployment limit previously rejected a fresh preview build with HTTP 402 after more than 100 deployments that day.
- Do not retry or bypass the quota, change billing, or use an older preview as proof of the latest branch source.
- Wait until a fresh preview can be obtained within the existing free allowance before browser-based QA.
- No production deployment, merge, main-branch edit, billing change or quota workaround occurred.

### Chapter 1 and Chapter 2 status

- Chapter 1 Information Representation: syllabus coverage and functional source checks completed; 17 objectives, 15 MCQs and 5 structured questions. Browser/mobile/accessibility QA remains pending for the same preview limitation.
- Chapter 2 Communication: content review, targeted improvements and available source/function checks completed; browser/mobile/accessibility QA remains pending.
- Mathematics and Physics remain untouched.

### Next exact action

Begin the detailed Chapter 3 Hardware audit on `cs/notes-quality-upgrade`. Read the current official 9618 syllabus coverage for Chapter 3, inspect the existing page and script, preserve useful notes/tools, then improve only Chapter 3. Do not start Chapter 4 until Chapter 3 is reviewed, implemented and validated. Keep Phase 2 definitions/formulas/cheat sheets until all four chapter content passes are complete. Do not merge or deploy without the owner's explicit approval.


## 16. Chapter 3 Hardware — audit and first improvement milestone in progress

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `e18ad7bcacde93b3a98b27240640dee55f0fdaa4`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 27 commits ahead, 0 behind. The only paths differing from main are:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/hardware.html`
- `cs/hardware.js`
- `cs/information-representation.html`

### Official syllabus review

Chapter 3 is based on Cambridge International 9618, 2027–2029, AS sections 3.1 and 3.2:
- 3.1: need for input/output/primary memory/secondary (including removable) storage; embedded systems and trade-offs; operations of laser printer, 3D printer, microphone, speakers, magnetic HDD, solid-state flash, optical disc reader/writer, touchscreen and VR headset; buffers; RAM/ROM; SRAM/DRAM and their uses; PROM/EPROM/EEPROM; monitoring/control, sensors, actuators and feedback.
- 3.2: symbols and functions of NOT, AND, OR, NAND, NOR and XOR; two inputs for every gate except NOT; truth tables; constructing circuits, truth tables and expressions from each of the other representations and from problem statements.
- Official reference: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
- Official syllabus update link added to the page: https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf

### Chapter 3 first improvements implemented

- Explicit removable-secondary-storage note with examples (USB flash drive, memory card, external HDD, optical disc), non-volatility and selection considerations.
- Laser-printer stepper now includes a responsive six-stage visual sequence; current stage is highlighted and exposed through an updated accessible label.
- Added an accessible closed-loop monitoring/control diagram: sensor → controller → actuator → process, with a feedback path.
- Added a worked XOR example deriving an expression and circuit from the truth-table rows where Q=1.
- Added a reverse-reading explanation for the existing three-input circuit, including the full eight-row truth table with intermediate output X.
- Expanded original MCQs from 15 to 20 and structured questions from 7 to 10.
- Corrected the initial quiz counter from 15 to 20.
- Split the combined logic-conversion objective into separate, precise objectives for constructing a truth table and constructing a logic expression. Chapter 3 now has 13 mapped StudyHub objectives; the hero count and objective-code array match.

### Chapter 3 validation actually performed

- Complete `hardware.js` syntax compilation: passed.
- HTML ID audit: 61 IDs, zero duplicates.
- Static JavaScript DOM-reference audit: zero missing IDs.
- In-page anchor audit: zero broken anchors.
- HTML section opening/closing counts: balanced (11 each); SVG opening/closing counts: balanced (10 each); all 10 SVGs have `role="img"` and `aria-label`.
- MCQ extraction: 20 questions; all answer indices valid and explanations present.
- Structured practice extraction: 10 questions; each has question text, indicative answer and mark value.
- The three-input circuit truth table has all 8 combinations and its intermediate/output values were checked.
- Executed the actual `hardware.js` boot and lab functions in an isolated V8 harness with stub DOM/localStorage:
  - all 13 objective rows rendered and progress display showed 0/13;
  - laser-printer stepper advanced and highlighted stage 2;
  - all six gate functions passed all four two-input combinations (NOT checked for both values of A while B was varied);
  - XOR truth-table check passed;
  - device classification, memory selection and circuit scenario feedback passed;
  - buffer simulation reached 5/6 occupancy after eight steps, with 13 blocks sent and 8 processed;
  - interactive-use progress was persisted.
- No browser-based visual/mobile/keyboard/screen-reader QA has been completed.

### Remaining Chapter 3 work

- Continue the detailed accuracy and teaching-flow review of all 3.1 and 3.2 sections.
- Check the named-device explanations, RAM/ROM examples, monitoring/control terminology, logic symbol rendering and practice coverage once more.
- Re-run the final static and functional checks after any additional edits.
- Real-browser visual/mobile/accessibility QA remains pending until a fresh Vercel preview can be obtained under the existing free quota. Do not retry or bypass the previous HTTP 402 daily limit; no billing change or production deployment.
- Do not begin Chapter 4 until Chapter 3 is complete and validated.

**Next exact action:** Continue the Chapter 3 accuracy review on `cs/notes-quality-upgrade`, make only targeted syllabus-aligned improvements, then complete final tests and checkpoint. Mathematics and Physics remain untouched. Phase 2 definitions/formulas/cheat sheets remains after all four chapter reviews.


## 17. Chapter 3 Hardware — device examples and practice expansion

**Latest task-branch commit:** `82212411790ef229c570f1b8fb4670d00ba15702`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 30 commits ahead, 0 behind. The only changed paths compared with main are the seven paths listed in Section 16.

### Follow-up improvements

- Added concrete RAM/ROM examples: laptop RAM holding the operating system, open applications and current data; embedded-controller non-volatile firmware and RAM for sensor readings/temporary calculations.
- Expanded device-operation practice with original questions on fused-filament 3D printing, optical-disc reading, capacitive touchscreens, loudspeakers and magnetic HDDs.
- Chapter 3 practice now contains **25 original MCQs** and **13 structured questions**.
- Updated the static and dynamic quiz counter to 25.
- Chapter 3 remains at **13 mapped learning objectives** and 8 existing interactive labs, with the laser-stage visual added to its existing sequence tool.

### Latest checks

- JavaScript syntax compilation passed.
- 13 learning objectives and 13 objective codes.
- 25 MCQs with valid answer indices and explanations; 13 structured questions with question, indicative answer and mark value.
- 61 HTML IDs; no duplicates, missing JavaScript DOM references or broken in-page anchors.
- 10 SVGs; all have accessible role/name attributes.
- 11 HTML sections have balanced opening/closing tags.
- Full 8-row truth table for `Q = (A AND B) OR C` checked.
- Actual page boot in a V8 harness: quiz counter rendered “Question 1 of 25”; 13 objective rows and 13 structured questions rendered; all six gate functions passed all two-input combinations; XOR truth-table check passed; laser stepper highlighted stage 2; buffer simulation and progress persistence passed.
- No browser visual/mobile/accessibility QA completed; preview quota limitation from Section 15/16 remains.

**Status remains:** Chapter 3 audit and targeted improvements are underway, not yet signed off. Continue the detailed content review, run final regression checks, then checkpoint Chapter 3 completion before starting Chapter 4. Do not edit Mathematics or Physics; do not merge or deploy.


## 18. Chapter 3 Hardware — source review and validation complete

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `b91566d3acdda3dc326db29fbf963fc86b0b6b7c`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 31 commits ahead, 0 behind. The only paths differing from main remain:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/hardware.html`
- `cs/hardware.js`
- `cs/information-representation.html`

### Final Chapter 3 teaching/accuracy correction

- Separated the NOT truth table from the two-input gate tables. NOT now has its own two-row table; AND, OR, NAND, NOR and XOR share a separate four-row table. This avoids suggesting that NOT has a second input.
- Added explicit wording showing how a problem statement (“both sensors must be active”) maps to an AND expression and its truth table.
- Verified the NOT table values `0→1`, `1→0` and all four rows of each two-input gate table.

### Chapter 3 final source status

- **13** precise mapped objectives, with separate items for constructing a circuit, constructing a truth table, and constructing a logic expression.
- **25** original MCQs and **13** original structured questions.
- **8** existing interactive labs; the laser-printer stepper now also renders a six-stage visual.
- New material includes removable-storage examples, RAM/ROM examples in laptop and embedded systems, the laser-printer stage visual, a closed-loop feedback diagram, a worked truth-table-to-XOR-expression/circuit example, and an eight-row truth table for `Q = (A AND B) OR C`.
- Named-device notes cover all syllabus devices: laser printer, 3D printer, microphone, speakers, magnetic HDD, solid-state flash memory, optical disc reader/writer, touchscreen and VR headset.
- Monitoring/control notes include the required temperature, pressure, infra-red and sound sensors, actuators, and feedback.

### Final checks performed

- Complete `hardware.js` syntax compilation: passed.
- 61 HTML IDs; no duplicate IDs, missing static JavaScript references or broken in-page anchors.
- 10 SVGs; all have accessible role/name attributes.
- 13 objectives and codes; 25 MCQs with valid answer indices and explanations; 13 structured questions with indicative answers and mark values.
- NOT truth table and all five two-input gate truth tables checked against expected outputs.
- Three-input circuit truth table has all eight input combinations and correct intermediate/output values.
- Actual page boot/lab code exercised in isolated V8 harness: 13 objectives rendered; quiz counter rendered “Question 1 of 25”; 13 structured questions rendered; all six gate functions passed all input combinations; XOR table check, laser stepper, buffer simulation and progress persistence passed.
- No real-browser visual/mobile/keyboard/screen-reader QA completed because no current preview deployment was available. The previous Vercel free daily quota rejection remains a hard stop; do not bypass or change billing.

### Chapter 3 sign-off and next step

**Chapter 3 source review and available static/functional validation are complete.** Browser-based visual/mobile/accessibility acceptance remains pending until a fresh preview is available under the existing free plan. No merge, production deployment or main-branch change occurred.

**Next exact action:** Begin the Chapter 4 Processor Fundamentals audit on `cs/notes-quality-upgrade`, preserving the existing content and improving it against AS syllabus sections 4.1–4.3. The requested highly visual, colour-coded annotated Fetch–Decode–Execute cycle is a key target. Do not touch Mathematics or Physics. Phase 2 definitions/formulas/cheat sheets remains after Chapter 4 is complete.


## 19. Chapter 4 Processor Fundamentals — first improvement milestone in progress

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `aba5ff5aa9ddf07a6e3c58a4dbcaa4efb89a2c1e`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 36 commits ahead, 0 behind. The only paths differing from main are:
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/hardware.html`
- `cs/hardware.js`
- `cs/information-representation.html`
- `cs/processor-fundamentals.html`
- `cs/processor-fundamentals.js`

### Official syllabus basis

Cambridge International 9618, 2027–2029, AS Processor Fundamentals:
- 4.1 CPU architecture: Von Neumann/stored-program model; general-purpose and special-purpose registers; PC, MDR, MAR, ACC, IX, CIR and status register; ALU, CU, clock, IAS; address/data/control buses; processor type/cores/bus width/clock/cache; USB, HDMI and VGA; Fetch–Execute cycle and register-transfer notation; interrupts, causes, applications, ISR, timing and handling.
- 4.2 Assembly: relationship to machine code; two-pass assembler; trace simple programs; instruction groups; immediate, direct, indirect, indexed and relative addressing.
- 4.3 Bit manipulation: logical, arithmetic and cyclic left/right shifts; AND/OR/XOR operations; monitor/control a device; test and set bits using masks.
- Official sources:
  - https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf
  - Section 4.1: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf#page=19
  - Section 4.2: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf#page=20
  - Section 4.3: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf#page=22

### Chapter 4 improvements implemented so far

- Added a large, colour-coded, annotated Fetch–Decode–Execute diagram with separate Fetch (blue), Decode (purple) and Execute (green) panels, annotated register/bus movements, and a repeat-cycle arrow.
- Preserved Cambridge's official term **Fetch–Execute (F–E) cycle** and explicitly explained that Fetch, Decode and Execute are the three teaching stages within that cycle.
- Connected the diagram to the interactive fetch stepper: the active stage is highlighted and the live stage label updates.
- Expanded the fetch stepper from 5 compressed states to 7 clear states: initial PC state, PC→MAR, memory→MDR, PC increment, MDR→CIR, Decode, Execute. Added a live step counter.
- Added arithmetic-left to the 8-bit shift visualiser. The tool now checks signed 8-bit overflow (−128 to 127) and explains the resulting bit pattern; this completes the left/right shift-type coverage already described in the notes.
- Expanded original practice from 15 to 20 MCQs and from 8 to 11 structured questions, covering processor cores, HDMI, relative addressing, arithmetic right shift, XOR masks, performance factors, ports and assembly tracing.
- Updated the static and dynamic quiz counter to 20.

### Chapter 4 checks performed so far

- Complete `processor-fundamentals.js` syntax compilation: passed.
- 17 mapped objectives and 17 objective codes.
- 20 MCQs with valid answer indices and explanations; 11 structured questions with question text, indicative answer and marks.
- 78 HTML IDs; no duplicate IDs, missing static JavaScript references or broken in-page anchors.
- 19 HTML sections and 70 div elements have balanced opening/closing counts.
- Both SVGs have accessible role/name attributes.
- Actual page boot/lab code exercised in isolated V8 harness:
  - quiz counter rendered “Question 1 of 20”;
  - F-E stepper advanced through all seven states, highlighted Fetch/Decode/Execute correctly, disabled Next at the end and reset to Fetch;
  - arithmetic-left overflow and non-overflow cases passed;
  - arithmetic-right sign extension and cyclic-left rotation passed;
  - bit-mask test/set/clear/toggle passed;
  - architecture check, bus check, first interrupt-order step, addressing-mode explorer, assembly trace, and two-pass assembler Pass 1/Pass 2/reset passed.
- No real-browser visual/mobile/keyboard/screen-reader QA completed.

### Remaining Chapter 4 work

- Continue detailed content/accuracy review of all 4.1–4.3 sections, especially register roles, bus transfers, interrupts, assembler examples, addressing modes, and bit-manipulation explanations.
- Run final regression checks after any further changes.
- Browser-based visual/mobile/accessibility QA remains pending until a fresh Vercel preview can be obtained within the existing free quota. Do not bypass the previous HTTP 402 daily deployment limit or change billing.
- Do not merge or deploy.

**Next exact action:** Continue the Chapter 4 detailed review on `cs/notes-quality-upgrade`, preserve existing material, make targeted syllabus-aligned improvements, then complete final tests and checkpoint before Phase 2 definitions/formulas/cheat sheets. Mathematics and Physics remain untouched.


## 20. Chapter 4 Processor Fundamentals — source review and available validation complete

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `2b25aac3bfe4902078db277d27eef92876be5be8`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 40 commits ahead, 0 behind. The only paths differing from main are the nine paths listed in Section 19.

### Final Chapter 4 corrections and content status

- The Fetch–Decode–Execute diagram now distinguishes internal CPU transfers from external bus transfers:
  - PC → MAR is an internal register transfer.
  - MAR → memory carries the address on the address bus.
  - READ is a control-bus signal.
  - Memory → MDR carries the instruction on the data bus.
  - PC increments, then MDR → CIR copies the instruction for decoding.
- The diagram order now matches the seven-step interactive sequence.
- Execute panel explains that the instruction may involve the ALU, memory or I/O; the example `LDM #25` loads 25 into ACC, while a jump may change PC.
- The performance structured question now explicitly includes processor type/design as well as clock speed, cores, bus width and cache.
- Chapter 4 source review covers all 17 mapped objectives across 4.1–4.3.
- Chapter 4 now has 20 original MCQs, 11 structured questions and 11 interactive learning tools (architecture check, register explorer, bus identification, fetch stepper, interrupt-order exercise, two-pass assembler, addressing explorer, trace practice, shift visualiser, mask workbench and device-control scenario).

### Final validation performed

- `processor-fundamentals.js` syntax compilation: passed.
- 17 objectives and 17 objective codes; 20 MCQs with valid answer indices/explanations; 11 structured questions with question, answer guidance and marks.
- 78 HTML IDs; no duplicates, missing static DOM references or broken in-page anchors.
- HTML section/div opening and closing counts balanced; both SVGs have accessible role/name attributes; SVG element nesting checked and valid.
- F-E stepper and visual harness: all seven states, Fetch/Decode/Execute stage highlighting, live counter, disabled final Next and Reset all passed.
- Shift harness: arithmetic-left overflow and non-overflow, arithmetic-right sign extension, cyclic-left rotation passed.
- Mask harness: test, set, clear and toggle passed.
- Other interactions: architecture, bus, interrupt ordering, addressing mode, assembly trace, and two-pass assembler Pass 1/Pass 2/reset passed.
- No real-browser visual/mobile/keyboard/screen-reader QA completed. The Vercel Free daily deployment-limit HTTP 402 remains a hard stop; no bypass, billing change, merge or deployment.

### Chapter 4 sign-off and next phase

**Chapter 4 source review and available static/functional validation are complete.** Browser-based visual/mobile/accessibility acceptance remains pending until a fresh preview is available under the existing free allowance.

**Next phase:** Begin Phase 2. Audit the Computer Science definitions and formulas tabs across all CS chapters, improve their syllabus alignment and usability, then add the CS cheat sheets. Preserve the completed chapter notes. Do not edit Mathematics or Physics. After Phase 2, run comprehensive cross-chapter regression checks. Do not merge or deploy without explicit approval.


## 21. Phase 2 — definitions, formulas and CS cheat sheets complete

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Latest task-branch commit:** `37001ec3d49aab1dc31394778f22fa19f97215ba`  
**Baseline main:** `8c084c09bd8a2d575c805c0f8bfde58489512356`  
**Branch comparison:** 49 commits ahead, 0 behind. Exactly 11 paths differ from main, all within `cs/`:
- `cs/app.js`
- `cs/chapter.js`
- `cs/communication.html`
- `cs/communication.js`
- `cs/cs.css`
- `cs/hardware.html`
- `cs/hardware.js`
- `cs/index.html`
- `cs/information-representation.html`
- `cs/processor-fundamentals.html`
- `cs/processor-fundamentals.js`

### Definitions and formulas tabs

- Expanded the formula sheet from Chapter 1 only to all four chapters: **21 formulas total**.
  - Chapter 1 Information Representation: 6
  - Chapter 2 Communication: 6
  - Chapter 3 Hardware: 2
  - Chapter 4 Processor Fundamentals: 7
- Expanded the definition sheet to **159 definitions total**.
  - Chapter 1: 23
  - Chapter 2: 52
  - Chapter 3: 39
  - Chapter 4: 45
- Added chapter filters to both tabs and dynamic chapter labels to each result.
- Formula search now includes the conditions/limitations text; definitions filter by their stored chapter code. Existing Chapter 1 definitions without an explicit chapter field continue to default to Chapter 1.
- Added accurate caveats for IPv4 subnet host counts (/31 and /32), address-bus capacity, signed overflow, relative branch-address conventions and shifts.
- Corrected the syllabus tracker metadata: Chapter 2 now has 15 objective codes; Chapter 3 has 13 separate objectives/codes and 13 section mappings; Chapter 4 tracks all 10 marked tools.

### CS cheat sheets

- Added a dedicated **Cheat sheets** navigation tab and static view with four expandable chapter sheets.
- Chapter 1 covers bases, BCD, character encodings, two’s complement, multimedia calculations and compression.
- Chapter 2 covers network models/topologies/devices/media, cloud, streaming, IP/subnetting, DNS/URL and internet access.
- Chapter 3 covers memory, storage, buffers, monitoring/control, gates, truth-table construction and named device examples.
- Chapter 4 covers registers, buses, Fetch–Decode–Execute within the F–E cycle, interrupts, assembly/addressing, shifts and masks.
- Added responsive details-card styling; all four cards link back to their chapter notes/practice.

### Phase 2 and cross-chapter validation performed

- `cs/app.js` syntax compilation passed.
- Formula entries: 21 total, all required fields present, no duplicate chapter/name pairs.
- Definition entries: 159 total, all required fields/chapter codes valid, no duplicate terms.
- Executed the actual `renderF` and `renderD` functions in an isolated harness: all-chapter and individual chapter filters returned the expected counts; searches for subnet formulas and EEPROM definitions returned matches.
- Verified all four cheat-sheet cards, navigation link, view registration, chapter filters and responsive styles.
- The central syllabus tracker matches each chapter page:
  - Chapter 1: 17 objectives/codes/section mappings
  - Chapter 2: 15 objectives/codes/section mappings
  - Chapter 3: 13 objectives/codes/section mappings
  - Chapter 4: 17 objectives/codes/section mappings
- All four chapter JavaScript files compile. Their objective, MCQ and structured-question data were checked; no invalid answers or missing answer guidance/marks.
- All four chapter HTML pages have no duplicate IDs or missing static JavaScript references.
- Chapter-specific functional checks from Sections 14–20 remain passed: conversions/arithmetic/media calculations/progress; communication scenarios, subnetting and packet stepper; hardware device/memory/logic labs; processor F-E sequence, shifts, masks, addressing, assembler and trace interactions.
- `cs/index.html`: 56 IDs, no duplicates; section/div/details tag counts balanced; all navigation targets resolve to registered views.
- No Maths or Physics files changed.

### Remaining limitation and next action

- Real-browser visual, mobile, keyboard and screen-reader acceptance is still pending. A fresh Vercel preview attempt previously returned HTTP 402 because the Free daily deployment/API quota was exhausted. Do not retry or bypass this limit; no billing changes.
- No merge or deployment occurred. Production `main` remains at `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- **Phase 2 source work and available regression checks are complete.** Next, wait until a preview can be created within the existing free quota and perform browser QA. Present the branch/checkpoint for user review; do not merge or deploy without explicit approval.


## 22. Preview deployment created and build verified

**Status date:** 3 December 2026  
**Task branch:** `cs/notes-quality-upgrade`  
**Task commit deployed:** `37001ec3d49aab1dc31394778f22fa19f97215ba` (`Complete chapter cheat-sheet coverage`)  
**Vercel project:** `studyhub` (`prj_dq7DJErSvHCypTnWid7Rj7Wut98S`)  
**Preview deployment:** `dpl_AvUsnWsuwxYVXJ1c3b3R6H29tQe2`  
**Preview URL:** https://studyhub-cwmhire3e-jalal2431.vercel.app  
**Stable branch alias:** https://studyhub-git-cs-notes-quality-upgrade-jalal2431.vercel.app  
**Preview status:** READY

### Deployment verification

- Vercel deployment metadata confirms target branch `cs/notes-quality-upgrade`, commit `37001ec`, and preview target.
- Build events confirm Vercel cloned the expected GitHub branch/commit, ran `vercel build`, reported `Build Completed in /vercel/output`, and ended with `Deployment completed`.
- Recent preview runtime log query for warnings/errors (30-minute window) returned no matching records.
- A 1-hour runtime-log query exceeded Hobby's retention window and was rejected; corrected to 30 minutes. Do not interpret the failed query as an absence of logs.
- Production deployment was separately inspected and remains READY on `main` commit `8c084c09bd8a2d575c805c0f8bfde58489512356`, alias `studyhub001.vercel.app`.
- No merge, promotion, production deployment, billing change or quota bypass occurred.
- The task branch remains 49 commits ahead and 0 behind `main`, with the same 11 changed paths, all within `cs/`.

### Browser QA status

- The public web retrieval tool could not access the preview URL, so it did not provide a rendered-page/browser inspection.
- No browser automation or computer-use tool is available in this workflow without creating a Vercel Sandbox desktop; that would be a metered resource and was not created because the user's standing preference is to avoid metered usage/billing.
- Therefore real-browser visual QA, mobile layout, keyboard navigation, screen-reader checks and hands-on interactive acceptance remain **pending**. A READY build and empty recent runtime warning/error query do not prove those checks passed.
- Next action: have the user open the preview URL in their existing browser and report whether it loads. Then guide a short, low-screenshot acceptance pass: navigate to CS; open the four chapter pages; test formula/definition chapter filters and search; open each cheat sheet; test one key interactive tool in each chapter; check the layout at desktop and a narrow/mobile viewport; check tab/keyboard focus. Record actual observations and any defects in this handover before fixing.
- Do not merge or promote until the user has reviewed the preview and explicitly approves release.


## 23. Assistant-led QA update — 4 December 2026

**Owner instruction:** The owner explicitly asked ChatGPT to perform all available checks independently and continue the work, rather than asking the owner to click through the site or report each test result. Do not ask for step-by-step manual acceptance checks. Perform source, repository, deployment and automated checks directly wherever possible.

### Live branch and preview verification

- Task branch remains `cs/notes-quality-upgrade`, latest commit `37001ec3d49aab1dc31394778f22fa19f97215ba`.
- Vercel deployment `dpl_AvUsnWsuwxYVXJ1c3b3R6H29tQe2` is **READY** and its metadata identifies the exact task branch and exact commit above.
- Build events confirm Vercel cloned `cs/notes-quality-upgrade` at commit `37001ec`, ran `vercel build`, reported `Build Completed`, and ended with `Deployment completed`.
- Preview URL: https://studyhub-cwmhire3e-jalal2431.vercel.app
- The branch comparison still reports 49 commits ahead and 0 behind `main`; exactly 11 changed paths, all under `cs/`.
- Production `main` remains at `8c084c09bd8a2d575c805c0f8bfde58489512356`. No merge, promotion or production deployment occurred.

### Assistant-run source and regression checks

- JavaScript syntax compilation passed for all five CS scripts: `app.js`, `chapter.js`, `communication.js`, `hardware.js`, and `processor-fundamentals.js`.
- Per-chapter static HTML checks passed:
  - Information Representation: 66 IDs; Communication: 67; Hardware: 61; Processor Fundamentals: 78.
  - No duplicate IDs in any chapter.
  - All statically referenced chapter-script DOM IDs resolve.
  - All chapter in-page hash links resolve.
  - All inline SVGs have an accessible role/name; no image tags without alt text were found.
  - Section and div opening/closing counts balance on every chapter page.
- CS hub source audit: 56 IDs, no duplicate IDs; all 11 navigation links map to registered views (the account view is an additional route). Formula/definition filters and chapter counts remain covered by the earlier Phase 2 functional tests in Section 21.
- CSS contains visible keyboard focus styling, reduced-motion handling and seven responsive media-query blocks.
- Vercel runtime-log query for the preview's latest 30-minute window returned no records. This is only a serverless runtime-log observation; it does not prove the absence of client-side browser console errors.

### Browser QA limitation — accurately recorded

- The preview URL cannot be opened by the available public web retrieval path. Vercel project metadata shows SSO protection is enabled for non-custom domains, which includes the preview hostname.
- No currently running browser desktop/session was available. The existing QA-related sandbox sessions found in the project were stopped; the inspected runner session only checked Node/npm and did not contain a browser. Creating or resuming a Vercel Sandbox desktop would consume a metered team resource, so none was created or resumed under the standing Rs 0 / no-metered-usage rule.
- Therefore actual rendered-page visual inspection, responsive viewport screenshots, keyboard interaction, screen-reader behavior and live browser interaction are **not verified**. Do not claim these passed. Do not disable SSO or weaken deployment protection to make the preview publicly accessible.
- Continue assistant-led source and automated QA without asking the owner to perform individual clicks. If a real-browser pass later becomes essential, first identify a genuinely non-metered, already-authorized browser path; do not incur a charge or alter access controls.

### Scope and next action

- No application files were changed during this QA pass; task-branch commit remains `37001ec3d49aab1dc31394778f22fa19f97215ba`.
- No Maths or Physics files were changed. No main-branch, production, billing, Supabase or access-control changes were made.
- Phase 1 and Phase 2 source work and available automated checks remain complete. Browser-only acceptance is the outstanding limitation. Preserve the branch for owner review; do not merge or deploy without explicit approval.


## 24. Independent source-integrity audit — 4 December 2026

**Scope:** Read-only verification of the latest `cs/notes-quality-upgrade` source after Section 23.

- Re-fetched all 11 paths that differ from `main`; every file was readable and none contained a Unicode replacement character or Git conflict markers.
- Confirmed the CS hub declares the 12 expected routes (`home`, `syllabus`, `formulas`, `definitions`, `practice`, `worksheets`, `papers`, `revise`, `cheatsheets`, `progress`, `help`, `account`), and `cs/index.html` contains the corresponding 12 `v-*` view containers. All 56 hub IDs are unique.
- Rechecked the Phase 2 source data directly from the current branch:
  - 21 formulas: Ch1 6, Ch2 6, Ch3 2, Ch4 7; no duplicate chapter/name pairs or unknown chapter codes.
  - 159 definitions: Ch1 23, Ch2 52, Ch3 39, Ch4 45; no duplicate terms or unknown chapter codes.
- Rechecked chapter page IDs: Information Representation 66, Communication 67, Hardware 61, Processor Fundamentals 78; no duplicate IDs and no unresolved in-page hash links.
- Confirmed the current Vercel deployment remains READY on commit `37001ec3d49aab1dc31394778f22fa19f97215ba`; GitHub's combined commit status reports the Vercel check as success. Build events still show the expected branch/commit clone and successful build/deployment.
- The latest 30-minute preview runtime-log query returned no warning/error records. This is not browser-console evidence and does not substitute for client-side testing.
- Branch comparison remains 49 commits ahead / 0 behind `main`; only the same 11 `cs/` paths differ. Production `main` remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- No application source was modified in this audit. No Maths/Physics, production, billing, Supabase, SSO or access-control changes were made.

### Remaining limitation / next action

- All source-integrity checks available through GitHub and Vercel connectors remain clean. Actual rendered-browser QA is still unverified because the preview is SSO-protected and there is no non-metered authorized browser session available. Do not disable SSO or create a metered desktop/sandbox under the user's no-cost constraint.
- Continue with any further assistant-run static or data-integrity checks that can be performed without changing scope. Keep the CS branch isolated. Do not merge or promote without the user's explicit release approval.


## 25. Communication progress-map listener fix — 4 December 2026

**Finding:** During a further review of the chapter scripts, Communication's `buildMap()` attached a new `change` listener each time it rebuilt the syllabus progress map. Unlike the Hardware and Processor implementations, it did not guard against duplicate registration. Repeated status changes could therefore accumulate listeners and repeat writes/renders.

**Change made:**
- Updated only `cs/communication.js` on `cs/notes-quality-upgrade`.
- Added a `box.dataset.bound` guard so the map's change listener is attached once, matching the existing Hardware and Processor pattern.
- No other application file was changed.

**Verification:**
- Compiled all five CS JavaScript files with the JavaScript parser: `app.js`, `chapter.js`, `communication.js`, `hardware.js`, `processor-fundamentals.js` — all passed.
- Executed the actual extracted Communication `buildMap()` function in an isolated mock-DOM harness. Two consecutive map builds registered exactly one listener. Two separate objective status changes each caused exactly one storage write and one progress refresh; listener count remained one.
- Vercel automatically created a new preview deployment for commit `fd807648f400cabb351a51b859cb51a4a90341bf`; deployment `dpl_FD4egvCBEKCUURLX1cfFfKX359TR` is READY. Build events confirm the expected branch and commit were cloned and deployment completed. GitHub's Vercel commit status is success.
- The latest 30-minute preview runtime warning/error query returned no records; this does not test browser-side errors.
- Task branch now compares as 50 commits ahead / 0 behind `main`; the same 11 changed paths remain, all under `cs/`. Production `main` is unchanged at `8c084c09bd8a2d575c805c0f8bfde58489512356`.

**Updated preview URL:** https://studyhub-gs7wtpzhv-jalal2431.vercel.app

**Scope:** No Maths/Physics changes, merge, production deployment, billing change, SSO/access-control change or metered resource use.


## 26. Question-bank and objective-map regression pass — 4 December 2026

After the Communication listener fix, additional source-level regression checks were run against the current task branch:

- JavaScript parser checks passed for all five CS scripts.
- Question-bank integrity:
  - Chapter 1: 15 MCQs and 5 structured questions.
  - Chapter 2: 20 MCQs and 8 structured questions.
  - Chapter 3: 25 MCQs and 13 structured questions.
  - Chapter 4: 20 MCQs and 11 structured questions.
- All 80 MCQ answer indices were checked against their option counts; no invalid answer indices were found.
- All 37 structured-question entries contain their expected marks/marking metadata.
- All four chapter objective maps have matching objective and syllabus-code counts: 17, 15, 13 and 17 respectively. No duplicate syllabus codes were found.
- The Communication progress-map listener fix was also behaviorally checked in an isolated mock-DOM harness: repeated rebuilds kept one event listener, and each status change caused exactly one storage write and one progress refresh.
- No source files were changed during this additional test pass. The latest task-branch commit remains `fd807648f400cabb351a51b859cb51a4a90341bf`; the current preview deployment remains READY.
- Browser-only visual, responsive, keyboard and screen-reader acceptance remains unverified for the reasons recorded in Section 23.

No Maths/Physics, production, billing, SSO or access-control changes were made. No merge or promotion occurred.


## 27. Worksheet external-link scheme hardening — 4 December 2026

**Finding:** The CS Worksheets tracker rendered a user-entered optional resource URL directly into an anchor after HTML escaping. HTML escaping protects the attribute syntax but does not restrict URL schemes. A crafted non-web scheme could therefore be stored and later exposed as a clickable link.

**Change made:**
- Updated only `cs/app.js` on `cs/notes-quality-upgrade`.
- Added `safeExternalUrl()`, which trims the value, requires an explicit HTTP(S) scheme, parses it with the browser URL parser, and returns a normalized URL only when its protocol is `http:` or `https:`.
- The worksheet renderer now emits the external link only for a validated URL and uses `rel="noopener noreferrer"` with `target="_blank"`. Unsafe or malformed legacy values remain stored but are not rendered as clickable links.
- No database, authentication, Maths, Physics, production or deployment configuration was changed.

**Verification:**
- The updated `cs/app.js` passed JavaScript parser compilation.
- Isolated helper tests passed for valid HTTP and HTTPS links and rejection of JavaScript, data, protocol-relative, empty, malformed and incomplete URLs. The harness supplied a URL-parser mock because the isolated V8 runner does not expose the browser's native `URL` global; the deployed browser uses the standard native URL parser.
- Task branch compares as 51 commits ahead / 0 behind `main`. Current main SHA: `8c084c09bd8a2d575c805c0f8bfde58489512356`. Current task-branch head: `see GitHub branch`.
- GitHub's Vercel check for the new commit reports failure with a build-rate-limit/upgrade notice. Vercel's latest deployment listing still shows the previous commit `fd807648f400cabb351a51b859cb51a4a90341bf` as READY; there is no verified preview deployment containing this link-hardening change yet. Do not claim the latest code is deployed.
- No attempt was made to bypass the limit, change plan/billing, create a metered desktop, or promote to production. Retry preview deployment only when the platform permits it under the existing no-cost constraints.

**Current source commit:** `88ec5c20695fa35f9df17353e759bdf1ca7e003e`.
**Previous READY preview:** https://studyhub-gs7wtpzhv-jalal2431.vercel.app (does not include this latest commit).

Browser visual, responsive, keyboard and screen-reader acceptance remains unverified.


## 28. Post-fix link-rendering regression audit — 4 December 2026

- Re-scanned all five CS JavaScript files for dynamic `href`, `location.href`, `window.open` and new-tab link generation. The Worksheets resource URL was the user-controlled external-link sink found; it is now guarded by `safeExternalUrl()`. Other identified links are internal chapter/navigation destinations derived from the fixed chapter configuration or fixed route prefixes.
- Executed the actual `safeExternalUrl()` and `renderWS()` functions in an isolated mock-DOM harness. A valid HTTPS resource generated a link; a stored `javascript:` value generated no anchor and was not inserted into rendered output.
- The earlier helper cases also passed: HTTP and HTTPS accepted; JavaScript, data, protocol-relative, incomplete, malformed and empty values rejected.
- No further source changes were made during this scan. Task branch remains 51 commits ahead / 0 behind `main`; main remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Preview build for the latest source commit is still blocked by the Vercel build-rate-limit notice. The prior READY preview is not evidence that this latest change is deployed. No billing or access-control change, bypass, merge or production promotion was attempted.


## 29. Hub quiz-engine interaction regression — 4 December 2026

Executed the actual hub quiz functions (`startQuiz`, `answerQuestion`, `finishQuiz`) and the current 15-question Chapter 1 bank in an isolated JavaScript harness with mock DOM and local storage:

- Full-bank mode started with all 15 Chapter 1 questions and completed with a correct 15/15 score recorded in quiz history and aggregate quiz totals.
- Empty missed-question mode did not start an empty quiz and displayed the intended guidance message.
- Incorrect-answer flow added the question to the missed list; missed-only mode then produced a one-question retry pool containing exactly that question.
- Answering the retry correctly removed it from the missed list. Both quiz attempts were recorded in history.
- The earlier Chapter 1/other-chapter hub gating remains intentional: only Chapter 1 is enabled in the central quiz selector; the other chapters direct students to their own chapter practice pages.

No source files were changed in this test pass. Latest task-branch source commit remains `88ec5c20695fa35f9df17353e759bdf1ca7e003e`; branch comparison is 51 ahead / 0 behind `main`. The combined GitHub check still reports the Vercel build-rate-limit/upgrade failure; no preview containing the latest source commit has been verified. Production main remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.

No Maths/Physics, database, auth, billing, production or access-control changes were made. No merge, promotion, metered browser resource or rate-limit bypass was attempted.

## 30. Interactive visual-learning upgrade — first pass — 4 December 2026

The user approved a sequential visual-learning upgrade across all four CS chapters, with a preference for controllable, variable-driven simulations that show inputs, internal processing and outputs. Work remains confined to cs/notes-quality-upgrade; no Maths or Physics files were changed.

**Chapter 1 — Information Representation**
- Expanded the digital-sound sampling visualiser so the analogue waveform, sample positions and quantised sample levels are shown together.
- The visualiser now uses the selected sampling resolution to display the number of possible amplitude levels (2, 4, 8, 16 or 24 bits), while the file-size calculation continues to use the entered sampling rate, duration, channel count and bit depth.
- Updated the wording to distinguish the illustrative number of plotted samples from the actual sampling rate used in the size calculation.
- Tested the actual extracted draw function: 2-bit mode displayed four possible levels; 24-bit mode displayed 16,777,216 possible levels; both retained the selected ten sample markers.

**Chapter 2 — Communication**
- Improved the topology journey SVG so the selected Host A → destination route is highlighted with a yellow dashed path over the selected topology, in addition to the existing step marker and step-by-step explanation.
- Executed the actual topology-rendering function in an isolated harness for star, bus, mesh and hybrid topologies with Host D as the destination. All four rendered a route polyline and the correct destination label. Hybrid route retained its five-step cross-segment journey.

**Chapter 3 — Hardware**
- Replaced the fixed-rate buffer demonstration with a variable-controlled producer–buffer–consumer simulation.
- Students can choose producer blocks per time step, consumer blocks per time step and buffer capacity. The visual updates accepted blocks, processed blocks, rejected/blocked blocks, occupancy and the producer → buffer → consumer diagram.
- The model explicitly documents its time-step assumption and the fact that buffering does not make either device faster.
- Actual extracted simulation code was exercised:
  - Producer faster than consumer fills the queue and eventually blocks new data.
  - Consumer faster than producer leaves the queue empty rather than inventing data.
  - Reducing capacity below current occupancy is rejected and the existing capacity retained until the queue is reset.
  - Occupancy and counters remained consistent in tested scenarios.

**Chapter 4 — Processor Fundamentals**
- Added an interactive CPU–memory bus transfer diagram.
- Students can choose memory read or memory write and step through the address, data and control bus transfers. A moving marker indicates the active bus and transfer direction.
- Actual extracted simulator code was exercised through all four steps of both read and write operations; both completed with the correct final MDR/read or memory-store explanation.

**Regression checks**
- All four chapter JavaScript files passed parser compilation.
- Static ID audit: CS hub 56 IDs, Information Representation 66, Communication 67, Hardware 71, Processor Fundamentals 86; no duplicate IDs.
- Static JavaScript-to-HTML ID-reference audit found no unresolved static references in the four chapter scripts.
- Confirmed the new sound quantisation, topology route overlay, hardware buffer diagram and processor bus diagram are present in the latest source.
- The branch comparison against main reports 60 commits ahead / 0 behind. Main remains 8c084c09bd8a2d575c805c0f8bfde58489512356. The compare response lists changes only in the cs/ directory.
- Latest source commit at checkpoint: 2fbf9e20b58203d384369fa712d929147d32cf4f.
- GitHub's Vercel check remains failed with the build-rate-limit/upgrade notice. No new preview containing this latest source has been verified. Do not claim these changes are deployed.
- Browser-only visual/responsive/keyboard/screen-reader acceptance remains unverified. No metered desktop, rate-limit bypass, billing change, merge, production deployment or promotion was attempted.

**Next work:** Continue the four-chapter visual pass. Add or improve meaningful annotated diagrams where the current notes remain text-heavy; enhance interactive controls only when they teach a distinct syllabus concept; then audit each topic against the official Cambridge 9618 syllabus and relevant past-paper question styles. Check that students can answer representative questions from the notes, identify gaps, and improve notes with worked examples and diagrams. Preserve all existing working content and keep the scope restricted to the CS task branch.

## 31. Bitmap resolution and colour-depth visualiser — 4 December 2026

Further extended the Chapter 1 bitmap calculator:
- Added a scaled pixel-grid preview to the existing live bitmap file-size calculator.
- The preview grid grows as image pixel count increases (within a safe display limit), preserves a representative aspect ratio for ordinary dimensions, and quantises a sample grayscale pattern to the selected colour depth.
- The visual labels explicitly state that this is a scaled teaching illustration, not a rendering of every pixel in the user's full-size image.
- Actual extracted updateBitmap() code was executed in an isolated harness:
  - 800 × 600 at 1 bit produced 480,000 pixels, 480,000 bits, 60,000 bytes, a 8 × 6 preview and two possible shades.
  - 1600 × 1200 at 24 bits produced 1,920,000 pixels, 46,080,000 bits, 5,760,000 bytes, a 15 × 11 preview and 16,777,216 possible shades.
- All four CS chapter scripts passed parser compilation after the change. Static HTML ID audit found no duplicate IDs (hub 56; Ch1 67; Ch2 67; Ch3 71; Ch4 86), and static JS-to-HTML reference audit found no unresolved references.
- Latest source commit: e4f4a373e1567f7a8df902a9e0d80fdb3677de4b. Branch comparison: 62 ahead / 0 behind main; all changed paths remain within cs/. Main SHA remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Vercel status remains failed with the build-rate-limit/upgrade notice; no deployment containing this latest source is verified. No billing change, metered desktop, rate-limit bypass, merge or production promotion occurred.
- Browser visual, responsive, keyboard and screen-reader acceptance remains pending.

Next: continue visual/interaction improvements across the remaining topics in all four chapters, then perform a Cambridge syllabus and past-paper coverage audit to ensure the notes enable students to answer representative questions.

## 32. Live logic-gate diagram and mesh-link failure simulation — 4 December 2026

**Chapter 3 — Hardware**
- Added a live input/output diagram to the logic-gate explorer. Selecting NOT, AND, OR, NAND, NOR or XOR and changing A/B now updates the gate block, input-wire states, output-wire state, output indicator and accessible SVG description.
- The NOT gate correctly hides the B input control; two-input gates show both inputs.
- Tested the actual gate-value and gate-rendering functions for all six gate types and all four A/B combinations (24 cases). Every displayed diagram output matched the computed truth-table output.

**Chapter 2 — Communication**
- Added a mesh-only direct-link availability control to the topology simulator.
- With the direct link available, Host A uses the direct route to the destination. When the direct link is marked failed, the simulator demonstrates an alternate route through intermediate hosts. The alternate path and number of steps change correctly for both Host C and Host D destinations.
- Executed the actual topology-rendering function for both direct-link states and both destinations. Results: available link → two route vertices / three instructional steps; failed link to D → three route vertices / three steps; failed link to C → four route vertices / four steps. The route overlay and alternate-route explanation were present in each failure case.

**Regression checks**
- All four CS chapter scripts passed parser compilation.
- Static IDs: hub 56, Chapter 1 67, Chapter 2 69, Chapter 3 72, Chapter 4 86; no duplicate IDs.
- Static JS-to-HTML ID-reference scan found no unresolved references in the four chapter scripts.
- Latest source commit: 8684716455d6cbc550d40c7694d5ebda0223b9d8. Branch comparison: 67 ahead / 0 behind main; compare lists only cs/ paths. Main SHA remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Vercel status still reports the build-rate-limit/upgrade notice. No preview containing this source has been verified. No metered desktop, bypass, billing change, merge, production deployment or promotion occurred.
- Browser visual/responsive/keyboard/screen-reader acceptance remains pending.

Next: continue adding carefully chosen diagrams and controllable demonstrations across the chapters, then perform the syllabus and past-paper answerability audit.

## 33. Cambridge paper-style audit and targeted exam-readiness upgrades — 4 December 2026

This milestone follows the user's instruction to improve all four AS CS chapters using diagrams, variable-controlled demonstrations and exam-question answerability. Work remains on cs/notes-quality-upgrade only.

**Sources and audit scope**
- Checked the Cambridge International 9618 syllabus for 2027–2029 and the December 2025 Version 2 update. The update clarifies examination routes and calculator wording; no changes were made to the relevant AS content topics 1.1–4.3.
- Reviewed question/topic summaries for 9618/13 May/June 2026 and Oct/Nov 2025 as representative Paper 1 question styles. The third-party index was used to identify topic coverage and question formats; the Cambridge syllabus remains authoritative. No Cambridge question text or mark-scheme wording was copied into StudyHub.
- May/June 2026 variant 13 included Information Representation questions on sound sampling resolution stated in bytes and matching denary values to binary/hexadecimal/BCD; Hardware questions on logic-circuit truth tables and PROM/EPROM/EEPROM plus microphone operation; and Processor Fundamentals addressing-mode identification.
- Oct/Nov 2025 variant 13 included a Communication question asking candidates to state advantages of wireless networking compared with wired networking. This was used as a practice-style gap check.

**Chapter 1 — Information Representation**
- Added an explicit unit-conversion note: 2 bytes per sample = 16 bits per sample; distinguishes sampling resolution (bits/sample) from sampling rate (samples/second).
- Added a static annotated multimedia timeline diagram showing bitmap animation frames displayed sequentially while a separate sampled sound track plays alongside them.
- Added a controllable minimum-bit-width explorer for unsigned maxima and signed two's-complement ranges. It calculates the smallest valid width, representable range and number of possible bit patterns; it checks invalid ranges and safe integer input.
- Added original structured practice for minimum unsigned/signed bit widths, sound resolution given in bytes, and matching ordinary binary/hexadecimal/BCD representations.
- Added two formula-sheet entries: minimum unsigned bit width and minimum signed bit width. Updated the Chapter 1 cheat sheet with the minimum-width method and bytes-to-bits sampling-resolution conversion.
- Chapter 1 structured question bank now has 8 questions.

**Chapter 2 — Communication**
- Added original structured practice asking for three advantages of wireless networking over wired networking, based on the Oct/Nov 2025 question style.
- Earlier mesh-link failure control remains in place: students can mark the direct mesh route unavailable and watch an alternate route through intermediate hosts.

**Chapter 3 — Hardware**
- Added original structured practice comparing PROM, EPROM and EEPROM erasing/reprogramming methods, complementing the existing memory comparison notes/table and memory selector.
- Earlier live logic-gate diagram and variable-controlled producer–buffer–consumer simulation remain in place.

**Chapter 4 — Processor Fundamentals**
- Added original structured practice identifying immediate, direct, indirect, indexed and relative addressing from operand descriptions, complementing the existing addressing-mode table/explorer.
- Earlier CPU–memory bus read/write stepper and annotated Fetch–Execute cycle remain in place.

**Regression checks at latest source commit**
- Latest source commit: `8107996f79a2cac027c9aeb72171b9150acec1fa`.
- All five CS JavaScript files (hub app plus four chapter scripts) passed parser compilation.
- Structured question banks: Chapter 1 = 8, Chapter 2 = 9, Chapter 3 = 14, Chapter 4 = 12. Every entry has a prompt, answer/marking guidance and marks metadata.
- Master formula sheet = 23 entries, including the two minimum-bit-width formulas; no duplicate chapter/name pairs. Master definitions = 159.
- Minimum-bit-width function tested for unsigned 37, unsigned zero, signed -20..27, signed -10..-1, signed +5..+27, one-bit signed range and reversed invalid range; all expected outputs passed.
- Static IDs: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 72, Chapter 4 86; no duplicate IDs.
- Static JavaScript-to-HTML reference audit found no unresolved static references in the four chapter scripts.
- Exam-style coverage presence checked for sampling-resolution bytes, animation/audio timeline, minimum-bit-width practice, wireless advantages, ROM-type comparison and addressing-mode identification.
- Branch comparison: 84 commits ahead / 0 behind main. All changed paths are within cs/. Production main remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- GitHub Vercel check still reports the build-rate-limit/upgrade notice. No preview containing this latest source is verified. No rate-limit bypass, metered desktop, billing change, merge, production deployment or promotion occurred.
- Real-browser visual/responsive/keyboard/screen-reader acceptance remains pending.

**Next work:** Continue comparing other recent Paper 1 variants and sessions to the four chapters; identify gaps in application-style questions and answerability; improve notes with original worked examples/diagrams where needed; test all interactive tools and regression paths; keep the scope restricted to the CS branch. Do not claim deployment until a READY preview built from the latest source SHA is verified.

## 34. Multi-variant Paper 1 audit and application-practice expansion — 4 December 2026

Continued the exam-readiness audit using question/topic summaries for the May/June 2026 Paper 1 variants 11, 12 and 13, plus Oct/Nov 2025 variant 11. This is an additional cross-check, not a claim that one paper predicts future questions. Official Cambridge syllabus remains the content authority; question text has not been copied.

**Additional question styles found**
- May/June 2026 variant 11: Unicode character-value conversion; bitmap versus vector logo choice; logic-circuit expression construction; assembly instruction-set interpretation; register roles and processor cores; thin-client game hosted on a school LAN.
- May/June 2026 variant 12: pixel definition; sampling-rate meaning and sampling resolution expressed in bytes; denary/binary/hexadecimal/BCD conversions; a wearable monitor transmitting sensor readings to a smartphone; logic-circuit truth table.
- Oct/Nov 2025 variant 11: binary-to-hex, denary-to-BCD and signed binary conversion; logic-expression-to-circuit; bitwise AND instruction interpretation; ACC/CIR register roles and processor cores; public/static IP descriptions and invalid IPv4 notation; monitoring versus control; 3D printing and buffers.

**Further targeted improvements**
- Chapter 1 — Information Representation:
  - Added original structured practice for interpreting 44.1 kHz, pixel definition and the difference between image and screen resolution, selecting vector graphics for a resizable logo and describing drawing objects/properties/drawing lists, and converting a supplied Unicode code point to denary and binary.
  - Chapter 1 structured bank now contains 12 questions. Earlier sound-resolution-in-bytes, minimum-bit-width, and BCD matching practice remains.
- Chapter 2 — Communication:
  - Added original structured practice for a thin-client networked game scenario, requiring server/client role, benefit and drawback.
  - Added original structured practice distinguishing public and static IPv4 addresses and explaining why 256.0.0.A is invalid.
  - Chapter 2 structured bank now contains 11 questions. Earlier wireless-advantages practice remains.
- Chapter 3 — Hardware:
  - Added an annotated wearable-monitor data-flow diagram: sensor → processor → temporary buffer → radio link → smartphone app.
  - The caption distinguishes monitoring/data transfer from closed-loop control: displaying readings alone does not operate an actuator to change the measured condition.
  - Added original structured practice requiring the roles of the sensor, processor, buffer and radio link, plus the monitoring/control distinction.
  - Chapter 3 structured bank now contains 15 questions.
- Chapter 4 — Processor Fundamentals:
  - The existing 12-question bank includes both explanation and identification practice for the five addressing modes, as well as register roles, performance, assembly tracing, interrupts and bit manipulation.

**Latest regression results**
- Latest source commit: `8f6fc321d201c89e9326d1c6315f07e8b5973a9b`.
- All five CS JavaScript files passed parser compilation.
- Structured banks: Ch1 12, Ch2 11, Ch3 15, Ch4 12; every entry has a prompt, answer/marking guidance and marks metadata.
- Master formula sheet remains 23 entries; master definitions remain 159; no duplicate formula chapter/name pairs.
- Static IDs: hub 56, Ch1 74, Ch2 69, Ch3 73, Ch4 86; no duplicates.
- Static JS-to-HTML reference scan found no unresolved references in the four chapter scripts.
- Exam-style coverage checks passed for all newly added question categories: sampling rate, pixel/image/screen resolution, vector choice, supplied Unicode code point, thin-client scenario, invalid IPv4/public/static IP, wearable monitor data path, and addressing modes.
- Branch comparison: 90 commits ahead / 0 behind main. All changed paths remain within cs/. Production main remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Vercel status still reports the build-rate-limit/upgrade notice. No preview containing this latest source is verified; no bypass, metered desktop, billing change, merge, production deployment or promotion occurred.
- Real-browser visual/responsive/keyboard/screen-reader acceptance remains pending.

**Next:** Continue past-paper comparison across additional sessions and variants; check notes for answerability on applied scenarios and questions requiring comparisons, calculations, justifications or diagram construction. Improve any remaining gaps with original examples and diagrams, run functional/regression tests, and preserve the CS-only branch boundary.

## 35. Final additions from Oct/Nov 2025 variant 11 audit — 4 December 2026

After Section 34, reviewed the Oct/Nov 2025 Paper 1 variant 11 question-style summary. Additional areas checked included base conversion/BCD/signed binary, logic expression to circuit, bitwise AND, ACC/CIR roles, public/static IP definitions and IPv4 validity, monitoring versus control, and 3D printing/buffers.

**Further additions**
- Chapter 1 — Information Representation: added original structured practice defining a pixel and distinguishing image resolution from screen resolution; choosing vector graphics for a resizable logo and describing drawing objects/properties/drawing lists; converting a supplied Unicode code point to denary and binary. Chapter 1 structured bank is now 12 questions.
- Chapter 2 — Communication: added original structured practice explaining public and static IPv4 addresses and rejecting invalid dotted-decimal notation such as 256.0.0.A. Chapter 2 structured bank is now 11 questions.
- The previous Chapter 3 wearable-monitor flow diagram/question and Chapter 4 addressing-mode identification practice remain in place.

**Latest verification**
- Latest source commit: `8f6fc321d201c89e9326d1c6315f07e8b5973a9b`.
- All five CS JavaScript files passed parser compilation.
- Structured banks: Ch1 12, Ch2 11, Ch3 15, Ch4 12; every question has a prompt, answer/marking guidance and marks metadata.
- Formula sheet 23 entries; definitions 159; no duplicate formula chapter/name pairs.
- HTML IDs: hub 56, Ch1 74, Ch2 69, Ch3 73, Ch4 86; all unique.
- Static JS-to-HTML reference audit remains clear.
- Actual extracted IPv4 subnet calculator function tested: valid 192.168.4.37/24 returned the correct subnet mask/network/broadcast/host range; invalid 256.0.0.1, 256.0.0.A and malformed three-octet input were rejected with the intended validation message.
- Branch comparison: 90 ahead / 0 behind main; changed files remain limited to cs/. Production main remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Vercel build-rate-limit check remains failed; latest source is not verified as deployed. No rate-limit bypass, billing change, metered desktop, merge or production promotion.
- Browser visual/responsive/keyboard/screen-reader acceptance remains outstanding.

Next: continue examining other recent Paper 1 variants and test more integrated scenarios, then compare all four chapters against the syllabus objective map and ensure the practice banks collectively test explanation, calculation, interpretation, comparison, justification and diagram-construction skills.


## 36. Topology failure analysis and assembly-trace correction — 4 December 2026

Continued the CS Paper 1 answerability review and focused on applied network-design reasoning and instruction tracing. All source changes remain confined to `cs/` on `cs/notes-quality-upgrade`.

**Chapter 2 — Communication**
- Added a comparison table explaining the likely impact of a single device-link failure versus a shared or central component failure in bus, star, full-mesh and hybrid topologies.
- The comparison highlights the important distinction between a star's individual cable failures and central-switch failure, a bus backbone break, alternative paths in a mesh, and inter-segment dependencies in a hybrid.
- Added an original 5-mark applied question: a college has two buildings, each with a star LAN, connected as a hybrid network. Students must explain what continues working and what is interrupted if the inter-switch link fails, then justify the design.
- Chapter 2 structured practice now contains 12 questions.

**Chapter 4 — Processor Fundamentals**
- Reviewed the existing assembly-tracing practice and found that one branch example did not explicitly show instruction addresses. The answer depended on the intended address numbering, which could confuse students.
- Rewrote the question with explicit addresses 00–06 and changed the conditional branch target to address 05. The indicative trace now clearly shows that address 04 (LDM #0) is skipped, OUT at address 05 executes with ACC still equal to 12, and END follows at address 06.

**Verification**
- All five CS JavaScript files (hub app and four chapter scripts) passed parser compilation.
- Communication structured bank: 12 questions; Hardware: 15; Processor Fundamentals: 12. The new Communication and corrected Processor questions each have complete prompts, indicative answers and marks metadata.
- Communication HTML: 69 IDs, all unique; static JavaScript ID references all resolve.
- Confirmed the topology failure comparison and hybrid-network scenario are present, and the assembly-trace question explicitly labels the branch target and instruction addresses.
- Latest source commit: `2e0b1fe01606a03d10c5dba99fc72168cdef5035`.
- Branch comparison: 93 commits ahead / 0 behind `main`; all changed paths are within `cs/`. Production `main` remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Latest GitHub combined status still reports Vercel failure with the build-rate-limit/upgrade notice. No preview containing the latest source SHA is verified.
- No merge, production deployment, promotion, billing change, rate-limit bypass or metered desktop/browser use occurred. Browser visual/responsive/keyboard/screen-reader acceptance remains pending.

**Next:** Continue integrated question audits in Chapters 1, 3 and 4; inspect the interactive tools and persistence paths for state/answer correctness; compare coverage against the 2027–2029 syllabus and representative recent Paper 1 styles. Keep all changes on the CS task branch and record a checkpoint after the next substantial test milestone.


## 37. Integrated multimedia, indexed-addressing and buffer-rate practice — 4 December 2026

Continued the applied-question audit across Chapters 1, 3 and 4. Added three original structured questions designed to combine syllabus concepts and require multi-step calculations/tracing rather than isolated recall.

**Chapter 1 — Information Representation**
- Added a combined animation/audio file-size question.
- Scenario: 10 uncompressed 320 × 240 bitmap frames at 8 bits per pixel, plus 5 seconds of stereo audio sampled at 22,050 Hz and 16 bits per sample.
- Worked result: bitmap = 768,000 bytes; audio = 441,000 bytes; combined raw data = 1,209,000 bytes = 1.209 decimal MB (headers and compression excluded).
- Structured bank now 13 questions.

**Chapter 3 — Hardware**
- Added a quantitative producer–buffer–consumer scenario.
- Scenario: 12 kB/s incoming, 9 kB/s processed, 20 kB buffer; after two seconds occupancy is 6 kB. When 25 kB arrives in the next second, 14 kB is accepted, 11 kB rejected, then 9 kB processed, leaving 11 kB.
- This reinforces that buffers smooth temporary rate differences but finite capacity cannot prevent overflow when sustained or burst input exceeds available capacity.
- Structured bank now 16 questions.
- Independently evaluated all six logic-gate truth tables (AND, OR, NAND, NOR, XOR and NOT) against their expected outputs; all passed.

**Chapter 4 — Processor Fundamentals**
- Added a trace question combining immediate loading into IX, indexed addressing and addition.
- Memory[402] = 9 and Memory[403] = 4; LDR #2 sets IX=2, LDX 400 reads Memory[402], and ADD 403 produces ACC=13. Final values: IX=2, ACC=13.
- Structured bank now 13 questions.

**Regression verification**
- All five CS JavaScript files compile with the JavaScript parser.
- Structured question counts: Chapter 1 13, Chapter 2 12, Chapter 3 16, Chapter 4 13; total 54. All entries passed structural prompt/answer/marks validation.
- HTML IDs remain unique: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 86.
- All static element references in the four chapter scripts resolve to HTML IDs. The hub script also contains feedback and nextq references that are dynamically created by its quiz renderer, not missing static elements.
- Recalculated the new multimedia and buffer scenarios independently; all expected results match the answer guidance.
- Gate truth-table checks passed for all supported gates.
- Latest source commit: 20733cfd60cded4da16cc349d06055833dd57121.
- Branch comparison: 96 commits ahead / 0 behind main; all changed paths remain within cs/. Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Latest combined status remains Vercel build-rate-limit/upgrade failure. No preview from the latest source is verified.
- No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred. Browser visual/responsive/keyboard/screen-reader acceptance remains pending.

**Next:** Inspect and test the actual interaction/persistence paths (progress map, bookmarks, chapter tools, quiz history, backup export/import) with isolated harnesses. Continue auditing for any ambiguous technical wording or question-answer mismatches. Preserve the CS-only branch boundary.


## 38. Fetch-cycle sequence accuracy correction — 4 December 2026

During the deeper Processor Fundamentals audit, found a sequencing issue in the Fetch–Execute (F–E) cycle teaching material. The earlier visual and interactive stepper placed the memory read into MDR before incrementing the PC. The teaching sequence has now been corrected consistently to:

1. MAR ← [PC]
2. PC ← [PC] + 1
3. MDR ← [[MAR]]
4. CIR ← [MDR]

**Files updated**
- Chapter 4 SVG diagram: PC increment now appears before the memory read/MDR transfer.
- Register-transfer notation table: rows now use the same sequence.
- Interactive stepper: step 2 increments PC to 121 while MAR retains 120; step 3 reads the instruction at address 120 into MDR; step 4 copies MDR into CIR. Decode and execute remain unchanged.

**Verification**
- JavaScript parser compilation passed for the updated processor script.
- Extracted the actual stepper data and verified all four fetch actions and the register values at each step:
  - After step 1: PC=120, MAR=120.
  - After step 2: PC=121, MAR=120.
  - After step 3: PC=121, MAR=120, MDR=LDM #25.
  - After step 4: PC=121, MAR=120, MDR=LDM #25, CIR=LDM #25.
- SVG label order and RTN table order both match the stepper.
- This correction aligns the teaching sequence with the 9618 syllabus requirement to describe the F–E cycle and use register-transfer notation (official 2027–2029 syllabus, section 4.1, page 19: https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf).
- Latest source commit: 09941beaf05dde5f2b0131279923be101f0109ba.
- Branch comparison: 98 commits ahead / 0 behind main; changed paths remain confined to cs/. Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Combined status still reports Vercel build-rate-limit/upgrade failure; latest source is not verified in a preview. No merge, production deployment/promotion, billing change or quota bypass occurred.

**Next:** Continue reviewing Processor Fundamentals for other ordering/definition ambiguities, then extend isolated tests to quiz history, missed-question retries, local backup import/export, objective progress and bookmark persistence. Browser visual/accessibility acceptance remains pending.


## 39. Local progress, quiz-history and backup persistence tests — 4 December 2026

Continued the isolated interaction/persistence audit using controlled in-memory browser/storage mocks. No user data, production data or real browser storage was touched.

**Chapter progress and bookmarks**
- Executed the actual Chapter 1 progress/bookmark helper functions in an isolated harness.
- Marking an objective done and another in progress persisted to the correct chapter key.
- Marking the same section read twice did not create a duplicate.
- Marking the same interactive tool used twice did not create a duplicate.
- Bookmark add/remove correctly changed the stored list and button aria-pressed/text state.
- Progress display correctly reported 1/17 objectives complete, 1 section read and 1 tool used.

**Dashboard quiz / retry history**
- Executed the actual dashboard quiz answer and completion functions with a mocked question and DOM.
- Wrong answer: score remained 0, the question ID was added to the missed list, correct/wrong answer styles were applied, answer buttons were disabled, feedback appeared and Next became enabled.
- A second answer attempt on the same question was ignored.
- Completion wrote quiz totals, attempt count, best score, last score and a history entry containing the missed question ID.
- Retrying a previously missed question correctly removed it from the retry list; the attempt count increased to 2 and best score became 100%.

**Backup export/import**
- Executed the actual export/import functions against mocked localStorage.
- Export produced the expected format identifier studyhub-cs-backup, version 1, and all 13 supported CS progress keys.
- Declining the replacement confirmation preserved existing data.
- Confirming restored the backup, scheduled the normal page refresh, and restored progress/bookmarks.
- Invalid JSON produced an error message and did not mutate stored data.

**Known test boundaries**
- These were isolated functional tests of actual application functions with mocked DOM/storage, not a real browser session.
- Cross-device Supabase synchronization, visual/responsive behavior, keyboard-only use and screen-reader acceptance remain unverified in a live browser.
- Latest source remains 09941beaf05dde5f2b0131279923be101f0109ba; branch comparison is 98 ahead / 0 behind main. The only changed paths remain within cs/. Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Vercel status remains build-rate-limit/upgrade failure; no current preview is verified. No merge, deployment, promotion, billing change or quota bypass occurred.

**Next:** Continue targeted review of the chapter interactive labs and question banks for consistency, then consolidate a complete regression report. Do not claim live-browser or cloud-sync acceptance without executing those environments.


## 40. Sound sample-count and byte-size consistency — 4 December 2026

Continued the Chapter 1 interactive-tool audit and found a small numerical inconsistency in the digital sound calculator: the displayed sample count was rounded to a whole sample, but the data-size calculation used the unrounded product of sampling rate and duration. The stored-byte display also rounded to the nearest byte rather than ensuring that a partial byte occupied a whole storage byte.

**Correction — Chapter 1**
- The calculator now requires a positive whole-number sampling rate.
- It calculates a whole sample count from sampling rate × duration (rounded to the nearest sample), then uses that same count for the raw bit total.
- Stored sample data is rounded up to the next whole byte when the bit total is not byte-aligned.
- The output labels explain the sample-count rounding and byte rounding, and singular/plural byte wording is correct.
- The calculator rejects unsafe sample counts or bit totals instead of displaying imprecise results.
- The standard worked example remains unchanged: 22,050 Hz × 10 s × 16 bits × 2 channels = 7,056,000 bits = 882,000 bytes.

**Verification**
- Executed the actual updated sound-calculator function in an isolated harness with DOM-like input/output elements.
- Five cases passed: standard stereo calculation; fractional duration rounded to a whole sample; non-byte-aligned sample data rounded up to a whole byte; fractional sampling rate rejected; unsafe sample count rejected.
- All five CS JavaScript files passed parser compilation.
- All five CS HTML pages were checked: hub 56 IDs, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 86; no duplicate IDs found.
- Branch comparison: 101 commits ahead / 0 behind `main`; changed paths remain confined to `cs/`.
- Latest source commit: `ddea4f717102192018110a051ffe9b9ab46147db`.
- Production `main` remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- GitHub combined status still reports Vercel failure with the build-rate-limit/upgrade notice. No preview containing the latest source SHA is verified.
- No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred. Visual/responsive, keyboard-only, screen-reader and live cloud-sync acceptance remain outstanding.

**Next:** Continue the targeted interactive-tool and exam-answerability audit, then run a consolidated regression. Preserve the CS-only branch boundary and update this handover after the next substantial milestone.


## 41. Processor bus-write visual completion correction — 4 December 2026

Continued the Processor Fundamentals interactive-lab review and found that the bus-transfer stepper's final memory-write stage left its moving marker on the control bus. The explanatory text correctly said memory stored the data, but the visual marker implied that the control signal was still the active transfer.

**Correction — Chapter 4**
- The final write stage now moves the marker into the Main memory block (x=532, y=100) and labels it MEMORY.
- The label is positioned next to the marker inside the memory block.
- The preceding stages remain: address bus to memory, data bus to memory, WRITE control signal to memory, then memory stores the value.
- The read sequence remains unchanged and ends with the data marker at the CPU-side data-bus endpoint, representing receipt into the MDR.

**Verification**
- Executed the actual updated `showBusFlow` function in an isolated harness.
- All eight stages passed position/label checks: four read stages and four write stages. The final read stage ends at the CPU-side data bus; the final write stage ends inside Main memory with the MEMORY label.
- Processor JavaScript parser compilation passed.
- Latest source commit: `dab110698a626dbb8c89cb191b493c77ccd62fee`.
- The earlier Section 40 sound-calculator tests remain passing at source commit `ddea4f717102192018110a051ffe9b9ab46147db`; the bus-stepper change is isolated to `cs/processor-fundamentals.js`.
- No production, Maths or Physics files were changed. No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred.

**Next:** Continue the targeted tool review and perform a consolidated regression across the full CS branch. Browser visual/accessibility and live cloud-sync acceptance remain outstanding.


## 42. Bitmap packed-byte calculation and consolidated CS regression — 4 December 2026

Continued the Chapter 1 calculator review and found that the bitmap tool could display fractional bytes for small images whose total pixel bit count was not divisible by eight. Since the calculator explicitly excludes row padding and treats pixel data as a packed bitstream, a final partial byte must still occupy one whole byte.

**Correction — Chapter 1**
- Bitmap storage bytes are now calculated with a ceiling operation: `ceil(total pixel bits / 8)`.
- The output explicitly says when the final partial byte has been rounded up.
- The calculator note now clarifies the packed-bitstream assumption and exclusions: headers, metadata, palettes, row padding and compression.
- Byte singular/plural wording is correct.
- The standard worked example remains unchanged: 800 × 600 × 24 = 11,520,000 bits = 1,440,000 bytes = 1,406.25 KiB.

**Targeted tests**
- Actual bitmap calculator function passed four cases: standard 800×600×24; 3 pixels at 1 bpp (3 bits → 1 byte); 3 pixels at 4 bpp (12 bits → 2 bytes); and byte-aligned 2×4×1 (8 bits → 1 byte).
- Actual sound calculator function passed standard stereo, fractional-duration whole-sample rounding and fractional-rate rejection cases. The five-case test suite recorded in Section 40 also passed, including unsafe sample-count rejection and byte ceiling.
- Actual Processor bus-stepper function passed all eight stage checks (four read and four write stages), as recorded in Section 41.

**Consolidated regression**
- All five CS JavaScript files passed parser compilation.
- All five CS HTML pages have unique IDs: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 86; no duplicates.
- MCQ banks validated structurally: Chapter 1 15, Chapter 2 20, Chapter 3 25, Chapter 4 20 (80 total). Every entry has a prompt, four options, a valid answer index and an explanation.
- Structured banks validated structurally: Chapter 1 13, Chapter 2 12, Chapter 3 16, Chapter 4 13 (54 total). Every entry has a prompt, answer/marking guidance and marks metadata.
- Latest source commit: `3d04bea3829622fa0dd09cf025698951775e8b86`.
- Branch comparison: 105 commits ahead / 0 behind `main`; all changed paths remain confined to `cs/`.
- Production `main` remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- GitHub combined status still reports Vercel failure with the build-rate-limit/upgrade notice. No preview containing the latest source SHA is verified.
- No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred. Live browser visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain outstanding.

**Next:** Continue checking interactive lab explanations against syllabus language and original exam-style tasks. Keep all changes on the CS branch and do not promote to production without explicit approval.


## 43. Static keyboard and accessible-name improvements — 4 December 2026

A static accessibility pass across the five CS HTML pages found that some buttons relied on the browser's implicit button type, and the four answer selectors in the Chapter 3 truth-table exercise had no explicit accessible names.

**Corrections**
- Added explicit `type="button"` to every existing non-submit button in the CS hub and four chapter pages. Existing worksheet and past-paper form submit buttons retain `type="submit"`.
- Added explicit accessible names to the four Hardware truth-table output selectors: one for each A/B input combination (00, 01, 10 and 11).
- No question text, calculation logic, progress data, Maths files, Physics files or production files were changed by this accessibility pass.

**Verification**
- Re-fetched the branch after the five HTML updates and confirmed all five file blobs are present on the same branch head (no parallel-write loss).
- Static audit: all 50 existing buttons across the five pages now have an explicit type; no chapter buttons remain without a type.
- All four truth-table selectors have explicit accessible names.
- HTML ID duplicate checks remain clean on all five pages.
- Latest source branch head: `d247fa60b642beb0e132f7271f9b4c08cac5c25f`.
- Branch comparison: 110 commits ahead / 0 behind `main`; changed paths remain confined to `cs/`.
- This is a static markup review only. Keyboard-only and screen-reader acceptance still require a live browser test; no such acceptance is claimed.
- No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred.

**Next:** Continue the static and functional CS audit. Keep live-browser visual/accessibility and cloud-sync checks explicitly marked pending until an available, permitted preview can be tested.


## 44. Definitions and formulas data integrity audit — 4 December 2026

Performed a further structural audit of the CS dashboard's shared definitions and formulas data after the interactive-tool and accessibility changes.

**Results**
- Definitions: 159 entries, all with a term, definition and topic grouping; chapter-specific entries also have valid chapter codes. Distribution: Chapter 1 = 23, Chapter 2 = 52, Chapter 3 = 39, Chapter 4 = 45.
- No duplicate definition terms were found.
- Formulas: 23 entries, all with chapter code, formula name, expression, use and condition/limitation fields. Distribution: Chapter 1 = 8, Chapter 2 = 6, Chapter 3 = 2, Chapter 4 = 7.
- No duplicate chapter/formula-name pairs were found.
- This was a read-only structural audit; no definitions or formulas were changed.

**Current branch state**
- Latest source head remains `d247fa60b642beb0e132f7271f9b4c08cac5c25f`.
- Branch comparison remains 110 commits ahead / 0 behind `main`; every changed path is under `cs/`.
- Production `main` remains `8c084c09bd8a2d575c805c0f8bfde58489512356`.
- Latest combined status reports the Vercel build-rate-limit/upgrade failure. No preview for the latest source SHA is verified.
- No merge, production deployment/promotion, billing change, quota bypass or metered desktop/browser use occurred.

**Next:** Continue only with verified CS improvements. Browser visual/responsive, keyboard-only, screen-reader and live cloud-sync checks remain pending until a permitted preview is available.


## 45. Bitmap/sound calculator output precision and wording — 4 December 2026

Continued the Chapter 1 calculator audit by executing the actual sound and bitmap calculation functions from the current task branch in an isolated DOM-like harness. The calculations were correct, but small-value presentation and singular/plural wording needed refinement.

**Corrections — Chapter 1 (cs/chapter.js)**
- Sound and bitmap KiB displays now use three decimal places for values below 1 KiB, so a one-byte result appears as approximately 0.001 KiB rather than 0.00 KiB.
- The bitmap calculation flow now uses singular “bit” for a one-bit colour depth and singular “byte” for a one-byte result.
- No calculation formulas, chapter notes, question banks, progress keys or other subject files were changed.

**Verification**
- Actual extracted sound-calculator function passed:
  - 22,050 samples/second × 10 seconds = 220,500 samples per channel.
  - 16-bit stereo = 7,056,000 bits = 882,000 bytes = 861.33 KiB.
  - One 1-bit sample = 1 byte after storage-byte rounding = 0.001 KiB display.
  - Fractional sampling rate is rejected with a clear validation message.
- Actual extracted bitmap-calculator function passed:
  - 800 × 600 × 24 = 11,520,000 bits = 1,440,000 bytes = 1406.25 KiB.
  - 3 pixels × 1 bit = 3 bits, stored as 1 byte, displayed as 0.001 KiB; the visual flow correctly says “1 bit” and “1 byte”.
- All five CS JavaScript files passed parser compilation using new Function.
- All five CS HTML pages passed duplicate-ID checks: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 86; no duplicates.
- GitHub compare: 111 commits ahead / 0 behind main; all changed paths remain under cs/.
- Latest source commit: d8f7a407f58fd17bf9a64d21b9c53fcebf72de8c.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- No preview of this source SHA has been verified. Vercel build-rate-limit/upgrade failure and live browser visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain outstanding.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Continue the Chapter 2–4 interactive-lab and question-bank consistency review, then run the full consolidated CS regression. Keep all changes on cs/notes-quality-upgrade.


## 46. Interrupt-order exercise reset and feedback — 4 December 2026

Continued the Chapter 4 interaction review. The interrupt-order exercise disabled its Check button after the four correct stages and told the learner to reload the page to try again, but there was no in-place reset control.

**Corrections — Chapter 4**
- Added a Reset sequence button beside Check stage.
- Reset returns the sequence index to the first stage, re-enables Check stage, clears the selected option and provides a clear reset message.
- Updated the completion feedback to direct the learner to the new Reset sequence control.
- Added aria-live=polite to the exercise feedback paragraph so status changes can be announced by assistive technology.

**Verification**
- Executed the actual interrupt-order event-handler code in an isolated DOM-like harness.
- All four correct stages passed in order: check pending interrupt/priority, save current register state, execute the ISR, restore state and resume.
- Completion correctly disabled Check stage and displayed the updated completion instruction.
- Reset correctly re-enabled Check stage, cleared the selection and restored the initial sequence state.
- All five CS JavaScript files passed parser compilation using new Function.
- All five CS HTML pages passed duplicate-ID checks: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 87; no duplicates.
- GitHub compare: 114 commits ahead / 0 behind main; changed paths remain confined to cs/.
- Latest source commit: 38dd245bda7442d97f701c84ef37a7797bc25820.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- No preview for this source SHA has been verified. Real-browser keyboard/screen-reader acceptance, responsive visual QA and cloud-sync acceptance remain outstanding.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Continue the Chapter 2–4 lab and exam-answerability review; run the consolidated CS regression and update the handover after the next meaningful milestone.


## 47. Processor shift and bit-mask interaction tests — 4 December 2026

Continued the Chapter 4 interactive-lab audit with direct tests of the actual shift and bit-mask event handlers from the task branch. This was a read-only test milestone; no application files changed.

**Shift visualiser results**
- Logical left: 10110010 → 01100100.
- Logical right: 10110010 → 01011001.
- Arithmetic right: 10110010 → 11011001, preserving the sign bit.
- Arithmetic left: -78 × 2 = -156; the displayed 8-bit result is 01100100 and signed overflow is correctly reported.
- Cyclic left: 10110010 → 01100101.
- Cyclic right: 00110011 → 10011001.
- Each case passed against the expected bit pattern and explanatory feedback.

**Bit-mask workbench results**
- Test a set bit: AND mask produced a non-zero result and reported SET.
- Test a clear bit: AND mask produced zero and reported CLEAR.
- Set bit: OR mask changed only the selected bit.
- Clear bit: AND with the inverted mask changed only the selected bit.
- Toggle bit: XOR changed only the selected bit.
- Invalid seven-bit input was rejected with a clear validation message.
- The UI explicitly defines bit position 0 as the rightmost bit; the tests used that convention.

**Verification boundaries**
- Tests executed the actual event-handler code with mocked DOM elements; no live-browser interaction was performed.
- No source changes were made after source commit 38dd245bda7442d97f701c84ef37a7797bc25820.
- Branch comparison at the preceding milestone was 114 commits ahead / 0 behind main, with changed paths confined to cs/.
- Live visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain pending.

**Next:** Continue checking Chapter 2 topology/subnet labs and Chapter 3 buffer/control labs, then run the consolidated CS regression and checkpoint the results.


## 48. IPv4 /31 and /32 subnet display accuracy — 4 December 2026

Continued the Chapter 2 subnet-calculator audit. The existing host counts were correct for /31 and /32, but the output still displayed a conventional Broadcast field for both cases. This was misleading: RFC 3021 specifies that both addresses in a /31 point-to-point link are interpreted as host addresses and that directed broadcast to that link is not possible; RFC 4632 identifies /32 as a one-address host route.

**Correction — Chapter 2 (cs/communication.js)**
- /31 now displays the point-to-point prefix, both endpoint addresses, two usable addresses and an explicit note that the link has no directed-broadcast address; it no longer labels either endpoint as a broadcast address.
- /32 now displays a host route and its single host address; it no longer labels that address as a subnet broadcast.
- Ordinary prefix lengths (/0 through /30) retain their network ID, broadcast, usable range and host-count output.
- Technical basis: RFC 3021, sections 2.1–2.2 (https://www.rfc-editor.org/rfc/rfc3021.html); RFC 4632, CIDR prefix table (https://www.rfc-editor.org/info/rfc4632/).

**Verification**
- Executed the actual updated subnet-calculator function and its actual IPv4 parser/formatter in an isolated harness.
- /24 case 192.168.4.37 returned mask 255.255.255.0, network 192.168.4.0, broadcast 192.168.4.255 and 254 usable addresses.
- /31 case 192.0.2.8 returned endpoints 192.0.2.8 and 192.0.2.9, two usable addresses and no misleading Broadcast field.
- /32 case 192.0.2.8 returned a single-host route and one host address, with no misleading Broadcast field.
- /0 calculation returned the expected 0.0.0.0 mask and 4,294,967,294 conventional usable addresses.
- Invalid IPv4 octet 256 was rejected.
- All five CS JavaScript files passed parser compilation using new Function.
- GitHub compare: 115 commits ahead / 0 behind main; changed paths remain confined to cs/.
- Latest source commit: 0fd66753cac87a8bc17d5755644e8f0e0240ae67.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Live browser visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain pending. No preview for this source SHA is verified.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Continue testing the Chapter 2 topology and packet journey and Chapter 3 producer-buffer/control labs, then run the consolidated CS regression and checkpoint the results.


## 49. Topology route marker fix and buffer-lab regression — 4 December 2026

Continued the Chapter 2 and Chapter 3 interactive-lab audit. The Chapter 2 mesh topology's direct-link-available route had three teaching steps but only two animation-marker positions. Reaching the third step attempted to read an undefined marker and could break the topology visualiser.

**Correction — Chapter 2 (cs/communication.js)**
- Added a midpoint marker for the direct mesh link so the three route stages map to Host A, the link in transit, and the destination host.
- Other topology paths were left unchanged.

**Topology tests**
- Executed the actual topology renderer and navigation handlers in a DOM-like harness.
- Star A→C: all 3 stages passed.
- Bus A→D: all 3 stages passed.
- Mesh A→C and A→D with direct link available: all 3 stages passed for each route; the previously failing final stage now renders.
- Mesh A→D with direct link failed: all 3 alternate-route stages passed.
- Mesh A→C with direct link failed: all 4 alternate-route stages passed.
- Hybrid A→C within one star segment: all 3 stages passed.
- Hybrid A→D across the inter-switch link: all 5 stages passed.
- Previous/Next disabled states and final stage text were checked; no route threw an exception.

**Chapter 3 buffer-lab tests**
- Executed the actual buffer-lab setup, rendering and event handlers with valid UI option values (capacity 12, producer 4 blocks/step, consumer 1 block/step).
- After three steps: occupancy 9/12, 12 accepted, 3 processed, 0 blocked.
- Fourth step: 3 accepted, 1 blocked, 1 processed; final occupancy 11/12, totals 15 accepted, 4 processed and 1 blocked.
- Attempting to reduce capacity below current occupancy was rejected and retained the existing capacity.
- Reset cleared occupancy and all counters; reducing capacity after reset then succeeded.

**Regression**
- All five CS JavaScript files passed parser compilation using new Function.
- All five CS HTML pages passed duplicate-ID checks: hub 56, Chapter 1 74, Chapter 2 69, Chapter 3 73, Chapter 4 87; no duplicates.
- GitHub compare: 116 commits ahead / 0 behind main; changed paths remain confined to cs/.
- Latest source commit: 3dc8ed99954e376ccea498a19437c01c70ce2493.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- No preview for this source SHA is verified. Live browser visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain pending.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Continue reviewing the remaining Chapter 2 and Chapter 3 interactions for state/feedback consistency, then perform the final structured-question, definitions/formulas and navigation regression. Keep all work on cs/notes-quality-upgrade.


## 50. Processor interactive feedback live regions — 4 December 2026

A static accessibility review of dynamic feedback elements across Chapters 2–4 found six Chapter 4 outputs that changed after learner actions but lacked polite live announcements.

**Correction — Chapter 4 (cs/processor-fundamentals.html)**
- Added aria-live=polite to the bus-transfer result, Fetch–Execute explanation and step counter, addressing-mode explanation, assembly-trace feedback and device-control feedback.
- Existing content and interaction logic were not changed.

**Verification**
- Re-fetched the updated HTML and confirmed all six targeted elements have aria-live=polite.
- Processor JavaScript parser compilation passed.
- Chapter 4 HTML has 87 IDs with no duplicates.
- GitHub compare: 117 commits ahead / 0 behind main; changed paths remain confined to cs/.
- Latest source commit: cdd19925b84c4f606a2a3a8e0ee6199e4dce637e.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- This was a static markup check, not a live screen-reader test. Browser visual/responsive, keyboard-only, screen-reader and cloud-sync acceptance remain pending; no preview for the latest source SHA is verified.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Continue the final CS question-bank, formula/definition, navigation and interactive-lab regression. Keep all work on cs/notes-quality-upgrade and do not promote to production without explicit owner approval.


## 51. CS content-bank and navigation regression — 4 December 2026

Performed a consolidated structural regression of the four CS chapter banks and the CS dashboard's master definitions, formulas and navigation after the recent interactive-lab fixes.

**Content-bank results**
- Definitions: 159 total; Chapter 1 = 23, Chapter 2 = 52, Chapter 3 = 39, Chapter 4 = 45. Every entry has a term, definition and grouping; chapter codes are valid; no duplicate terms.
- Formulas: 23 total; Chapter 1 = 8, Chapter 2 = 6, Chapter 3 = 2, Chapter 4 = 7. Every object has chapter, name, expression, symbols, use and conditions; no duplicate chapter/name pairs.
- Chapter MCQs: 15, 20, 25 and 20 respectively (80 total). Every question has a prompt, four options, valid answer index and explanation. The Chapter 1 bank uses objects; the other chapter banks use tuple records, and both shapes passed their respective checks.
- Structured questions: 13, 12, 16 and 13 respectively (54 total). All four chapter banks have valid prompts, answer/marking guidance and marks metadata; both object and tuple record shapes passed.

**Navigation and HTML structure**
- Dashboard has 12 registered views, including the Cheatsheets view; all navigation links resolve to a registered view or the main skip-link target.
- All five CS HTML pages have unique IDs and no duplicate IDs.
- Existing chapter cheat sheets are presented in the dashboard's dedicated Cheatsheets view; do not incorrectly expect a separate #cheat anchor in every chapter page.

**Verification boundaries and branch state**
- Structural data checks used the actual current JavaScript array declarations and validated both record formats.
- This was not a live browser test. Responsive layout, keyboard-only use, screen-reader acceptance and cloud sync remain pending.
- Latest source commit remains cdd19925b84c4f606a2a3a8e0ee6199e4dce637e.
- Branch comparison: 117 commits ahead / 0 behind main; changed paths remain confined to cs/.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit or metered desktop/browser use occurred.

**Next:** Finish a final pass over the remaining interactive state transitions and exam-answerability coverage, then record the consolidated completion state. Keep all work on cs/notes-quality-upgrade.


## 52. Final Computer Science release-readiness audit — 4 December 2026

The requested final audit of the four AS Computer Science chapters and the CS dashboard has been completed. No further source-code defects were found in this final pass, so no speculative changes were made. The CS task branch is now considered code-complete for the current scope and ready for owner review; it is not yet production-released.

**Repository and scope integrity**
- Source branch: cs/notes-quality-upgrade.
- Compare against main: 117 commits ahead / 0 behind.
- All changed paths are confined to the 11 CS files under cs/: app.js, chapter.js, communication.html/js, cs.css, hardware.html/js, index.html, information-representation.html, processor-fundamentals.html/js.
- Production main remains 8c084c09bd8a2d575c805c0f8bfde58489512356.
- Latest source commit: cdd19925b84c4f606a2a3a8e0ee6199e4dce637e (Announce processor lab feedback updates).
- No source changes were made during this final audit.

**Final static and structural audit**
- All five CS JavaScript files compile: app.js, chapter.js, communication.js, hardware.js, processor-fundamentals.js.
- Shared config.js, cs/sync.js, platform/switcher.js and the CS dashboard's inline script compile.
- All five CS HTML pages have one H1, main/nav/header landmarks, no duplicate IDs, no empty-name buttons, no unlabeled form controls, no unlabeled images and no heading-level jumps.
- Chapter pages' static JavaScript ID selectors resolve; the two dashboard selector references `feedback` and `nextq` are intentionally created by the quiz renderer.
- Local chapter CSS/script dependencies resolve to the repository paths; CSS braces balance and the stylesheet contains seven responsive media-query blocks.
- Dashboard navigation links resolve through the registered view router; its 12 views include Cheatsheets. Dashboard route links intentionally use the JS view router rather than literal element IDs, so the route names are validated against registered views.

**Final content-bank audit**
- Definitions: 159, distributed 23 / 52 / 39 / 45 across Chapters 1–4; no duplicate terms; required fields and chapter codes valid.
- Formulas: 23, distributed 8 / 6 / 2 / 7 across Chapters 1–4; all required fields valid; no duplicate chapter/name pairs.
- MCQs: 80 total (15 / 20 / 25 / 20); every question has a prompt, four options, a valid answer index and an explanation; no duplicate prompts within a chapter.
- Structured questions: 54 total (13 / 12 / 16 / 13); every entry has a prompt, answer/marking guidance and marks metadata; no duplicate prompts within a chapter.

**Functional test evidence carried forward and rechecked**
- The preceding checkpoints record direct isolated-harness tests of all four chapters' principal calculators and interactive labs, including number/base conversions, multimedia calculations, minimum bit width, subnetting, topology routing, logic-gate truth tables, buffer simulation, processor Fetch–Decode–Execute, addressing modes, assembly traces, shifts, masks and interrupt ordering.
- Progress/bookmark persistence, quiz answer/completion state, export/import backup behaviour and malformed-import protection were tested using actual application functions with mocked DOM/storage.
- Latest targeted fixes for sound/bitmap output precision, /31 and /32 subnet explanations, mesh route marker positioning, interrupt reset and polite live announcements were individually verified.
- These are source-level and isolated-harness tests, not full real-browser acceptance tests.

**Release blockers / explicit limitations**
- The Vercel status for the latest source commit is failure with the build-rate-limit/upgrade notice. No READY preview containing this source SHA has been verified.
- GitHub Actions push workflow lookup returned no runs for this source SHA.
- Live visual/responsive acceptance, keyboard-only interaction, real screen-reader behaviour, cross-device Supabase sync and real-browser end-to-end tests remain unverified.
- These remaining checks cannot be honestly marked passed from the available source-level test environment. Do not describe the project as production-deployed or fully browser-accepted.
- No merge, production deployment/promotion, billing change, quota bypass, Maths/Physics edit, or metered desktop/browser use occurred.

**Final status**
- CS code/content scope: COMPLETE for this iteration; no further code changes recommended absent new defects or browser findings.
- Owner review: READY.
- Production release: NOT APPROVED / NOT PERFORMED. Preserve the branch and request explicit approval before any merge or production action.

**Resume phrase:** Resume StudyHub from the final CS release-readiness checkpoint (Section 52). If continuing, first resolve the Vercel preview limitation and complete the outstanding real-browser, accessibility and cloud-sync acceptance checks; otherwise leave this CS branch frozen and move to the next requested project.


## 53. Paper 1 release paused; Paper 2 research started — 4 December 2026

The owner explicitly paused Paper 1 deployment/release work because the Vercel build/deployment limitation is still unresolved and said the release can be revisited after the limit resets. Paper 1 is not abandoned: retain its completed code branch and Section 52 release-readiness checkpoint. Do not merge, promote or deploy without explicit owner approval. Its remaining work is the Vercel preview/build availability plus live browser visual/responsive, keyboard, screen-reader and cross-device cloud-sync acceptance.

The active workstream has shifted to **Cambridge International AS & A Level Computer Science 9618 Paper 2**, for the user's May/June 2027 examination. Use the latest 2027–2029 syllabus (version 3, October 2026 update) and the official 2027–2029 pseudocode guide.

**New source branch:** `cs/paper2-notes`  
**Branch base:** `cs/notes-quality-upgrade` (preserves the existing CS Paper 1 source work; no production merge)  
**Initial Paper 2 research commit:** `67c2d64c564f23d73d1bf06cc566c9a8060cfb18`  
**Research file:** `cs/paper2/RESEARCH.md`  
**Latest handover checkpoint:** Section 53.

### Owner's requested sequence
1. Phase 1: research Paper 2 thoroughly, then produce complete chapter-wise notes for all four Paper 2 syllabus sections, one chapter at a time.
2. Phase 2 (only after notes are complete): design and build an original interactive Cambridge pseudocode environment inspired by the learning goals of Pseudocode Pro. It should be more responsive/interactive/easy to use, with execution and output, and reusable syllabus-relevant code patterns. Do not begin the interpreter during Phase 1.
3. Quality is the priority. Do not add diagrams, annotations, cheat sheets, calculators, animations or other widgets unless they genuinely improve understanding or exam preparation.
4. Keep the existing StudyHub visual/content quality standards. Do not change Mathematics or Physics files.

### Verified Paper 2 scope
Paper 2 = Fundamental Problem-solving and Programming Skills, 2 hours, 75 marks, written pseudocode paper, assessing sections 9–12:
- Chapter 1: Section 9, Algorithm Design and Problem-solving.
- Chapter 2: Section 10, Data Types and Structures.
- Chapter 3: Section 11, Programming.
- Chapter 4: Section 12, Software Development.

Important scope controls:
- The 2027–2029 syllabus explicitly says candidates are not required to write pseudocode for stack, queue and linked-list structures in AS 10.4; teach the conceptual ADT operations and array implementation understanding required by the syllabus, not A2-level implementation algorithms.
- Section 10.2 explicitly names bubble sort and linear search. Binary search and insertion sort belong to A Level section 19.1, not the Paper 2 AS array algorithm list.
- The full pseudocode guide includes random-file and OOP material for the whole qualification; do not incorrectly include A2-only sections in Paper 2 core notes. Paper 2 section 10.3 requires text-file handling.
- The latest syllabus update v3 (October 2026) states the only v3 change is a web-link update; v2 clarified paper entry and calculator information.

### Research completed so far (initial pass, not final research completion)
- Official syllabus sections 9–12 and the 2027–2029 pseudocode guide identified and mapped.
- Opened recent earlier-syllabus Paper 2 materials: June 2026 9618/21 variant 1 QP/MS; November 2025 9618/21 variant 1 QP/MS; June 2025 9618/21 variant 1 QP/MS.
- Reviewed June 2025 Principal Examiner Report for Paper 2 variants 21/22/23.
- Early examiner-report lessons: candidates often code before designing; weak decomposition/module/loop/selection decisions; syntax and terminator omissions; missing declarations/initialisation; OUTPUT vs RETURN confusion; incorrect array/file syntax; poor data type/identifier selection; failure to apply answers to the scenario; imprecise testing/maintenance terminology.
- Earlier papers are legacy evidence, not a definitive 2027 scope list. Every older-paper topic must be checked against the current 2027–2029 syllabus before inclusion.
- Pseudocode Pro home/editor pages reviewed. Its public pages advertise syntax highlighting, error locations, execution modes, trace tables, code saving/sharing, snippets/templates and other features; its FAQ says it tokenises, parses and transpiles pseudocode to JavaScript for in-browser execution. No public source repository/open-source licence was identified in the reviewed pages. Treat it as a product reference, not source code to copy.
- Library search for Paper 2 teacher notes/school mock papers did not find a relevant uploaded resource. If the owner later uploads teacher notes or school papers, inspect them as supplementary sources; Cambridge syllabus remains authoritative.

### Next actions
1. Continue Phase 1 research: sample Paper 2 variants 21/22/23 across recent sessions, compare mark schemes and examiner reports, and build a topic/task/skill-combination evidence matrix.
2. Inspect the Cambridge pseudocode guide in detail for Paper 2 syntax: declarations, assignment, operators, arrays, records, constructs, procedures/functions/parameters and text-file handling.
3. Compare endorsed coursebooks and reputable public teaching resources, tagging any older-syllabus material.
4. Reconfirm the complete 2027–2029 syllabus coverage and then draft the four notes chapters in order.
5. Update `cs/paper2/RESEARCH.md` and this handover at substantial milestones.

**Current status:** Paper 1 frozen; Paper 2 research in progress; no Paper 2 chapter notes or interpreter code implemented. Resume phrase: **Resume StudyHub Paper 2 from Section 53 and continue Phase 1 research before drafting the four chapter notes.**


## 54. Paper 2 research expansion — assessment weighting and resource audit — 4 December 2026

Continued Phase 1 research and updated `cs/paper2/RESEARCH.md`.

**Latest Paper 2 research commit:** `f2e7f2404215408729139c512676a781d45f60c9` on `cs/paper2-notes`.

### Important official assessment finding
The 2027–2029 syllabus states that Paper 2 is **60% AO3, 40% AO2, and 0% AO1**. AO3 assesses designing/programming/evaluating solutions; AO2 assesses applying knowledge and analysing problems computationally. This is a central content-design principle: notes must teach problem analysis, design, implementation and evaluation—not simply definitions or rote syntax.

### Additional resources reviewed
- Cambridge endorsed coursebooks: Cambridge University Press *Computer Science for Cambridge International AS & A Level* (2019) and Hachette *Cambridge International AS & A Level Computer Science: Student's Book* (2019); Cambridge lists accompanying teacher-resource support.
- CS with ZAK: dedicated Paper 2 book covering sections 9–12, free Chapter 10 preview, workbook and a broad collection of advertised learning tools. Full book/workbook are paid; no purchase is required or authorised.
- PapersDock / Sir Taha Ali: public A-Level platform describes compiled notes, past-paper resources and a pseudocode compiler; public site says the May/June 2027 batch registration is closed. Public YouTube material can supplement research. No public source repository/licence identified.
- Sir Aamir Iqbal / CS with Aamir: site advertises syllabus-topic-organised notes, slides and worksheets including an AS/A Level 9618 course map; verify individual 9618 resources and syllabus year, and do not confuse O Level materials with AS 9618.
- Wai Lin Htet: 9618 AS/A Level notes overview, but most sections are gated behind teacher approval. Public Section 9 overview includes binary search in its AS list, which is not an explicit AS 2027–2029 section 10.2 algorithm. This reinforces the need to audit every external resource against the current syllabus. Respect access controls.
- Save My Exams Paper 2 guide (updated 16 October 2026): useful secondary exam-technique material on the Insert, question types, pseudocode and trace tables; its 60/40 AO3/AO2 split matches Cambridge's official Paper 2 weighting.
- ZNotes: concise notes can be supplementary, but older CS material may have legacy section numbering/syllabus content and must be checked.
- User's own teacher handouts/mock papers remain unavailable in the searchable Library and prior context; no specific Paper 2 files were found.

### Research safeguards
- Official 2027–2029 syllabus version 3 and pseudocode guide remain authoritative.
- Do not copy copyrighted question text, paid book chapters, proprietary site code, diagrams or teaching material.
- Do not bypass teacher-gated content or access controls.
- Treat competitor tools as feature/learning-design references only.
- No Paper 2 notes or interpreter code have been built. Research remains in progress.

### Next
Continue reviewing recent Paper 2 variants 21/22/23, mark schemes and examiner reports, then create a structured topic-to-question evidence matrix. Inspect the pseudocode guide section-by-section and complete the syllabus scope audit before drafting Chapter 1. Keep Paper 1 frozen at Section 52 until the owner returns to release work.

**Resume phrase:** Resume StudyHub Paper 2 from Section 54 and continue Phase 1 research before drafting the four chapter notes.


## 55. Official pseudocode guide audit — 4 December 2026

**Latest Paper 2 research commit:** `ff45b2ac29314b6d8adf24b0e4d269162e332a15` on `cs/paper2-notes`.  
**Research document:** `cs/paper2/RESEARCH.md` (Sections 1–11).

Completed a focused audit of the 2027–2029 Cambridge pseudocode guide for Paper 2-relevant syntax:
- declarations, constants, assignment, data types, identifiers and literal conventions;
- 1D/2D arrays, index bounds and record fields;
- arithmetic/logical expressions, input/output and string concatenation;
- IF/CASE and FOR/REPEAT/WHILE structures;
- procedures/functions, parameters, return values and BYVAL/BYREF;
- text-file handling with OPENFILE, READFILE, WRITEFILE, EOF and CLOSEFILE.

Important scope controls reinforced:
- The full pseudocode guide serves the entire qualification; it contains A2-only features that must not leak into AS Paper 2 notes.
- AS Section 9.1 requires abstraction and decomposition; pattern recognition is not explicitly listed as a Paper 2 objective.
- AS Section 10.2 explicitly specifies bubble sort and linear search; binary search is A Level Section 19.1.
- AS Section 10.4 does not require candidates to write pseudocode for stack, queue or linked-list structures.
- AS 10.3 covers text files, not A2 random/direct file access.
- Paper 2 function/identifier syntax must be Cambridge-specific; supplied exam Insert takes precedence for built-in functions and their signatures.

**Current state:** Phase 1 research is still in progress. No chapter notes or pseudocode interpreter have been implemented. Continue sampling the recent 21/22/23 variants, map question styles to the exact 2027–2029 syllabus, then begin Chapter 1 only after research coverage is sufficiently broad.

**Resume phrase:** Resume StudyHub Paper 2 from Section 55 and continue Phase 1 research before drafting the four chapter notes.


## 56. Paper 2 examiner-report expansion and Pseudocode Pro review — 4 December 2026

**Latest Paper 2 research commit:** `aad2dce3b4549107dcd60fdbae1d9b0944f8d0d4` on `cs/paper2-notes`.

Expanded `cs/paper2/RESEARCH.md` with:
- May/June 2024 Paper 2 examiner-report findings for variants 21 and 22.
- October/November 2024 Paper 2 examiner-report findings for variants 21 and 22.
- Combined 2024–2026 examiner observations and a legacy-content filter.
- More exact Pseudocode Pro public-feature review and an explicit source-code/licence finding.

### Examiner patterns strengthened by 2024–2026 reports
- Analyse the scenario and requirements before writing pseudocode.
- Use exact conditions, data types, identifiers, parameters and module interfaces.
- Do not confuse literal values with identifiers, or OUTPUT with RETURN.
- Use functions by capturing their return values; do not call a function and then test an unrelated flag.
- Keep loop bounds safe for string/array access; initialise counters and totals.
- Use exact Cambridge syntax and only functions/operators listed in the exam Insert.
- File handling must use the correct mode, file identifier, EOF condition and close sequence.
- Answer the precise subpart and justify a design choice in the context of the scenario.

Older papers include ADT implementation and binary-search pseudocode. They are useful for general algorithmic reasoning but must be labelled legacy/out-of-current-AS scope where the 2027–2029 syllabus does not require those implementation algorithms.

### Pseudocode Pro source-code clarification
The public Pseudocode Pro site/editor/FAQ has now been reviewed directly. It advertises local browser execution, live/run-on-exit/run-on-click modes, syntax highlighting, error locations, trace tables, breakpoints, token/AST views, snippets/templates, pretty-printing, saving/sharing and language conversion. Its FAQ describes a tokenise → parse → transpile-to-JavaScript → browser execution pipeline and a default execution timeout. The product supports a broad set of IGCSE/O-Level/AS/A2 syntax and extensions.

No public source repository or open-source licence was identified on the public site/editor/FAQ. A public website is not itself an open-source code licence; do not copy its implementation or inspect proprietary bundles. Use the public product as a feature/learning-design reference only. The future StudyHub tool should focus on a fast, understandable, Cambridge AS 9618 2027–2029 subset rather than duplicating every advanced feature.

**Current status:** Paper 1 remains frozen; Paper 2 Phase 1 research continues. No chapter notes or interpreter code have been implemented. Next: complete the broader variant evidence matrix and remaining syllabus coverage audit, then draft Chapter 1.

**Resume phrase:** Resume StudyHub Paper 2 from Section 56 and continue Phase 1 research before drafting the four chapter notes.


## 57. Expanded Paper 2 syllabus, official pseudocode guide and multi-variant research — 4 December 2026

**Latest Paper 2 research commit:** `90cc6d7550e067abaa7f6d349738381d1af9dec8` on `cs/paper2-notes`.  
**Research file:** `cs/paper2/RESEARCH.md` (now Sections 1–16).

The owner reiterated the research-first sequence:
1. Overall research across the syllabus, official pseudocode guide, assessment, question papers, mark schemes, examiner reports and reputable resources.
2. Chapter-specific research for each of the four chapters.
3. Build notes chapter by chapter only after the relevant research is complete.
4. Validate every chapter against the syllabus and actual question styles, including theory/explanation questions. A student should be able to answer representative questions from the notes, not merely find each syllabus heading mentioned.
5. Include meaningful diagrams, annotations and interactions only where they improve understanding or practice.

### Official pseudocode guide confirmation
The Cambridge 2027–2029 Pseudocode Guide for Teachers is now directly reviewed as a core research source. It is Version 1 (September 2024), explicitly for 2027–2029 exams. Full contents:
1. Exam pseudocode presentation (font, indentation, case, line numbering, comments).
2. Variables/constants/data types.
3. Arrays.
4. User-defined data types.
5. Common operations.
6. Selection.
7. Iteration.
8. Procedures/functions and BYVAL/BYREF.
9. File handling (text and random).
10. OOP.

Paper 2-relevant guide content is filtered at subsection level:
- Relevant: Sections 1–3, record syntax from Section 4, applicable operations from Section 5, Sections 6–8 and text-file subsection 9.1.
- Do not import A2-only material into AS Paper 2 core: enumerated/pointer/set/class/object types, random-file handling and OOP. Record syntax is required even though it appears in a section containing A2-only types.
- Exam insert is supplied. Built-in functions/operators and signatures in the Insert control the exam; string manipulation functions are always provided. Notes should teach their use and interpretation, not rote memorisation of function names.
- Syntax details checked: declarations/literals/identifiers; array bounds/indexing; INPUT/OUTPUT; arithmetic and relational operators; AND/OR/NOT; CASE/OTHERWISE; inclusive FOR and STEP; post-condition REPEAT; pre-condition WHILE; procedures vs functions; RETURN; BYVAL/BYREF; text-file READ/WRITE/APPEND, READFILE, EOF, WRITEFILE and CLOSEFILE.

### Exact 2027–2029 Paper 2 syllabus audit
Rechecked all syllabus bullets for Sections 9–12. Full checklist is in `cs/paper2/RESEARCH.md` Section 14. Important refinements:
- Paper 2 is a written paper; candidates write pseudocode, not programming-language code, and receive an Insert of built-in functions/operators.
- Paper 2 weighting is AO1 0%, AO2 40%, AO3 60%. Do not confuse this with overall AS weighting (AO1 30%, AO2 40%, AO3 30%).
- Section 9 includes abstraction and decomposition, identifier tables, IPO, sequence/selection/iteration, structured English, flowcharts, pseudocode, translation among representations, stepwise refinement and logic statements.
- Section 10 includes appropriate types, records, 1D/2D arrays, bubble sort, linear search, text files and conceptual/operational understanding of stack/queue/linked-list ADTs. Candidates are not required to write pseudocode for these ADT structures.
- Section 11 includes program design translation, declarations, assignments, expressions, input/output, supplied built-ins, IF/CASE, FOR/REPEAT/WHILE and procedures/functions/parameters.
- Section 12 includes waterfall/iterative/RAD, lifecycle stages, structure charts, state-transition diagrams, error types, all named testing methods, test plans/strategies, normal/abnormal/extreme-boundary data, maintenance types and amending existing programs.

### Expanded question-paper sample
Added review of:
- May/June 2026 variants 21, 22 and 23.
- October/November 2025 variants 21, 22 and 23.
- June 2025 variant 21.
- June/November 2024 Paper 2 examiner-report commentary (21/22/23 where available).

Specific newly inspected material:
- 2026/22: integrated 27-mark alarm scenario combining pseudocode validation, state-transition diagrams, test data, lifecycle and testing; abstraction; file-search algorithm; ADT scenario; bubble sort/Swap; 2D-array cipher. Mark-scheme commentary highlights precise test-data isolation and naming concrete design artefacts.
- 2026/23: REPEAT-loop tracing, data types, assignment and Boolean logic; string/text-file search procedure; ADT scenario; algorithm trace; 2D arrays, records and report procedure.
- 2025/22: one variant had 46 marks on Data Types and Structures, 18 Programming, 6 Algorithm Design and Problem-solving, 5 Software Development. This is one paper's distribution, not a reliable prediction.
- 2025/23: library-routine and subroutine benefits, function-header terminology, evaluating supplied function calls, array-to-text-file output, stack/array operations, string extraction to array, array trace/processing and records.

Legacy filter: earlier papers may contain pseudocode implementation for stacks/linked lists. Current 2027–2029 AS Section 10.4 explicitly does not require writing pseudocode for stack, queue or linked-list structures; treat such older questions as legacy practice, not mandatory current-syllabus outcomes. Still teach the specified ADT concepts, use, operations and array-implementation understanding.

### Notes validation standard
Every chapter must have a traceable matrix:
- each official syllabus bullet → explanatory note section;
- each bullet → one or more relevant question types/representative past-paper references;
- theory/explanation coverage → model answer structure and mark-point expectations;
- algorithm/pseudocode coverage → worked example, trace/debug case and original practice;
- each external/older paper question tagged current-core, transferable-practice or legacy/out-of-scope.

The final chapter audit must explicitly answer: "Could a student who studied only this chapter's notes answer the representative theory and algorithm questions for this syllabus section?" Any gap must be fixed before moving on.

### Current status and next work
- Overall research is expanded but not declared complete.
- Chapter-specific research has not yet started.
- No Paper 2 notes or interpreter code have been implemented.
- Continue the overall question/mark-scheme/examiner evidence matrix, especially coverage of theory-style questions across 2024–2026 variants and all syllabus section 12 testing/software-development terms.
- Then perform Chapter 1 specific research (Section 9), build its coverage/question matrix, and draft only after that is complete.
- Keep Paper 1 frozen at Section 52; no merge or production release.

**Resume phrase:** Resume StudyHub Paper 2 from Section 57; continue overall research and question-to-syllabus coverage audit, then chapter-specific research before writing notes.


## 58. Chapter 1 specific research started — Section 9 — 4 December 2026

**Latest Paper 2 research commit:** `61908afe2706e56fe02a7c9d292d44238e803355` on `cs/paper2-notes`.  
**Research file:** `cs/paper2/RESEARCH.md` (Sections 1–18).

The owner confirmed the research → chapter-specific research → notes-writing sequence, with complete syllabus coverage and an explicit answerability audit against both algorithm and theory questions. The official Cambridge pseudocode guide remains a core reference now and later for the pseudocode workshop.

### Overall research update
- Re-opened the official Cambridge 2027–2029 syllabus and pseudocode guide directly.
- Confirmed Paper 2 is written pseudocode, not a requirement to write programming-language code; an exam Insert supplies built-in functions and operators.
- Reconfirmed component AO weights: AO1 0%, AO2 40%, AO3 60%; distinguish this from whole-AS qualification weights.
- Audited all syllabus bullets for Sections 9–12 and the full pseudocode-guide contents, filtering A2-only sub-sections.
- Expanded the paper sample to June 2026 variants 21/22/23 and November 2025 variants 21/22/23, with June 2025 variant 21 and 2024 examiner-report coverage already recorded.
- Examined 2026/22's integrated alarm scenario (pseudocode validation, state-transition diagram, test data, lifecycle/testing), abstraction, file-search, ADT, bubble sort and 2D array content; 2026/23's loop tracing, Boolean logic, file/string search, array/record and procedure tasks; 2025/22 and 2025/23's topic mixes and question formats.
- Older ADT implementation questions are now clearly tagged as legacy evidence where they exceed the current 2027–2029 AS requirement.

### Chapter 1 Section 9 research
- Started a targeted Section 9 evidence review, without drafting the student notes.
- Exact scope recorded: abstraction, decomposition, algorithm definition, meaningful identifiers/identifier tables, IPO, sequence/selection/iteration, structured English/flowcharts/pseudocode and translation between them, stepwise refinement, logic statements.
- Boundary controls: state-transition diagrams are Section 12.2; bubble sort and linear search are Section 10.2; full procedure/function syntax belongs in Section 11.3. Avoid mixing these into Chapter 1.
- Reviewed public Examplicity Section 9 teaching guide, Pastlit 2021–2023 Section 9.1 bank, and Tes Section 9 lesson-resource listing (paid materials not accessed).
- Findings include context-specific abstraction/decomposition answers, purposeful identifier tables, preserving logic across representation translations, correct flowchart branches/loops, and stepwise refinement to implementable detail.
- Additional patterns such as totals/averages/max/min/sentinel/validation loops are not separate named Section 9 outcomes; include as transferable examples only when they reinforce syllabus skills.
- Chapter 1 still needs per-bullet question-to-mark-scheme mapping, more 2024–2026 variant evidence and a reliable flowchart-convention check before drafting.

### Current status
- Overall research: expanded, not declared complete.
- Chapter 1: specific research started, not complete.
- Chapters 2–4: not yet individually researched.
- No Paper 2 notes or pseudocode interpreter code have been implemented.
- Paper 1 release remains paused at Section 52; do not merge or deploy without explicit owner approval.

**Next:** Continue Chapter 1 Section 9 research, complete the question-to-mark-scheme evidence map and flowchart conventions, then draft Chapter 1 only after the research is complete. Perform the notes-only answerability audit before moving to Chapter 2.

**Resume phrase:** Resume StudyHub Paper 2 from Section 58; finish Chapter 1 Section 9 research before writing its notes.


## 59. Section 9 question-to-assessment map and flowchart evidence — 4 December 2026

**Paper 2 research branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md`  
**Research update:** Section 19 added; it maps every Section 9 syllabus skill to representative question forms, examiner observations and expected answer qualities.

### Work completed
- Reviewed the Cambridge May/June 2024 Paper 21 question paper and official mark scheme. Question 2(a) is a direct five-mark flowchart-completion task. The mark scheme separately credits initialisation, input counting, comparison/conditional update, a correctly tested completion condition with labelled branches, and either output or looping back.
- Verified the basic flowchart symbols and their functions against the Cambridge-endorsed *Cambridge IGCSE and O Level Computer Science* second edition, Section 7.2, while treating the current 9618 paper and Cambridge mark scheme as the assessment authority.
- Inspected the May/June 2026 Paper 2 examiner report for variants 21 and 22. Added evidence for count-controlled iteration and STEP tracing; Boolean logic using exact Cambridge syntax and correct brackets; converting scenarios into ordered algorithm steps; abstraction and task-relevant data; identifier tables/design artefacts; structured-English coherence and precision.
- Added a per-skill map covering abstraction, abstract models, decomposition, algorithm definition, identifiers/identifier tables, IPO, sequence/selection/iteration, structured English, representation translation, stepwise refinement and logic statements.
- Explicitly distinguished direct assessment evidence from integrated evidence. Standalone recent-paper evidence for decomposition and stepwise refinement remains less direct; they remain mandatory syllabus objectives and will be taught and assessed with original scenarios rather than falsely presented as frequent recent standalone questions.

### Current status
- Overall Paper 2 research: expanded, not declared complete.
- Chapter 1 Section 9 research: substantial progress; not yet complete.
- No Paper 2 notes have been drafted and no pseudocode interpreter code has been built.
- Paper 1 remains frozen at Section 52; no merge, production deployment or promotion.

### Next work
1. Inspect remaining 2024–2025 variants for direct/integrated Section 9 evidence, especially decomposition, refinement, IPO and structured-English/flowchart tasks.
2. Verify June 2025 identifier-table question and mark expectations.
3. Complete the Section 9 syllabus/pseudocode-guide coverage cross-check and freeze the research checklist.
4. Only then draft Chapter 1 and perform the notes-only answerability audit before moving to Chapter 2.

**Resume phrase:** Resume StudyHub Paper 2 from Section 59; finish remaining 2024–2025 Section 9 evidence and identifier-table mark-scheme check before drafting Chapter 1.


## 60. Direct decomposition and identifier-table evidence added — 4 December 2026

**Paper 2 research branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Section 20 added).

### New findings
- June 2025 Paper 21 Question 1(c) directly assesses decomposition for 3 marks. The mark scheme expects breaking the stock-control problem into sub-problems, relating this to understanding/managing the task in more detail, and leading to modules/procedures/functions; an additional possible point is easier testing/debugging. Without stock-control context the mark scheme caps the answer at 2 marks.
- June 2025 Paper 21 Question 1(a) provides an exact identifier-table assessment standard: one mark per row for a suitable meaningful variable name and correct data type. The examiner report explains that identifiers must communicate purpose and be neither generic nor needlessly long.
- June 2024 Paper 22 Question 1(c) provides additional evidence that candidates may be asked what an identifier table records, including variable purpose/explanation or example values.
- June 2025 Paper 21 Question 2 provides a second direct flowchart question type: diagnose/correct the order and threshold conditions of decision boxes. Together with June 2024 Paper 21 Question 2(a), this supports both flowchart completion and flowchart error-correction practice.
- Updated the Section 9 evidence matrix; the earlier decomposition evidence gap is now resolved. Standalone stepwise-refinement evidence remains less direct, but it is an explicit syllabus outcome and will be taught and tested with original exercises.

### Status
- Section 9 targeted research is now substantially complete, pending one additional November-series evidence check and final syllabus/pseudocode-guide cross-audit.
- No Chapter 1 notes have been drafted; no Paper 2 notes or interpreter code have been built.
- Paper 1 remains frozen; no merge or production deployment.

### Next
1. Inspect a November 2024 or November 2025 Paper 2 variant for any direct Section 9 question, especially stepwise refinement/IPO.
2. Complete the official Section 9 syllabus and pseudocode-guide cross-audit.
3. Freeze the Chapter 1 research checklist, then draft Chapter 1 and run its notes-only answerability audit.

**Resume phrase:** Resume StudyHub Paper 2 from Section 60; check a November variant for Section 9 evidence and finish the syllabus/pseudocode-guide cross-audit before writing Chapter 1.


## 61. November 2025 flowchart cross-check completed — 4 December 2026

**Paper 2 research branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Section 21 added).

### Findings
- October/November 2025 Paper 21 Question 2 is a five-mark flowchart completion task. Its mark scheme awards marks for index/count initialisation, a complete 30-element traversal, the empty-string test, conditional count increment, and both outputs in the correct places.
- October/November 2025 Paper 22 Question 2 is a five-mark flowchart completion task involving sequential real-number input, a sentinel value, a 20-element array capacity limit, not storing the sentinel, and updating the index. The mark scheme separates initialisation, input loop, sentinel termination, full-array termination, and assignment/index update.
- These add two more direct flowchart assessment anchors and reinforce the importance of exact loop bounds, termination conditions, initialisation and output placement.
- November 2025 Paper 21 Question 7 includes state-transition diagrams and structure charts; these are explicitly classified outside Chapter 1 (Sections 12.2 and 12.1 respectively), avoiding syllabus drift.

### Current status
- Section 9 research is substantially complete. Remaining work is a final official syllabus/pseudocode-guide scope cross-audit and a check of November 2024 for any distinct evidence; do not continue broad searches without a specific gap.
- No Chapter 1 student notes have been drafted. No Paper 2 pseudocode interpreter code has been built.
- Paper 1 remains frozen; no merge or production release.

### Next
1. Finish the official Section 9 syllabus and pseudocode-guide cross-audit.
2. Check November 2024 only for any distinct Section 9 evidence.
3. Freeze the research checklist, then draft Chapter 1 and run the notes-only answerability audit.

**Resume phrase:** Resume StudyHub Paper 2 from Section 61; finish the official Section 9/pseudocode-guide cross-audit and November 2024 gap check before drafting Chapter 1.


## 62. Chapter 1 Section 9 research closed — overall Paper 2 gate remains open — 4 December 2026

**Paper 2 branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Section 22 added).

### Work completed
- Checked October/November 2024 Paper 22 Question 7. It directly assesses abstraction in a loyalty-card email scenario: candidates select and justify relevant data items, then identify abstraction as the computational-thinking skill. The mark scheme confirms the exact response pattern.
- Confirmed Q7(c)'s design artefacts are mixed-syllabus; identifier tables fit Section 9.2, while structure charts are Section 12.2. Do not move the structure-chart lesson into Chapter 1.
- Rechecked the official 2027–2029 syllabus Section 9.1/9.2 line by line and mapped every listed objective to the Chapter 1 plan.
- Rechecked the official pseudocode guide and filtered its whole-qualification scope: Chapter 1 uses presentation, identifiers/declarations as needed, I/O, arithmetic/relational/logic operations, selection and iteration. Full procedure/function syntax remains Chapter 3; arrays/files remain Chapter 2; A2-only types and random files remain out of scope.
- Confirmed flowchart symbol/convention coverage through an endorsed computing text and actual Cambridge Paper 2 question/mark-scheme evidence.
- Closed the targeted Chapter 1 Section 9 research checklist. Stepwise refinement remains mandatory even though no standalone named question was confirmed in the sampled recent variants; it will receive original syllabus-aligned teaching and practice.

### Gate status
- **Chapter 1 targeted research:** complete.
- **Overall Paper 2 research:** still open; do not start student-facing notes until the global Sections 9–12 research gate is formally signed off.
- **Paper 2 notes:** none drafted.
- **Pseudocode workshop/interpreter:** not implemented.
- **Paper 1:** remains frozen at Section 52; no merge or production release.

### Next
Resume the overall Paper 2 audit: formally close the global Sections 9–12 syllabus-to-question/mark-scheme matrix, verify remaining examiner-report coverage and source inventory, then begin Chapter 1 notes once that gate is closed.

**Resume phrase:** Resume StudyHub Paper 2 from Section 62; Chapter 1 Section 9 research is complete—finish the overall Sections 9–12 research gate before drafting notes.


## 63. Sections 10–12 research expanded with 2026 papers and examiner report — 4 December 2026

**Paper 2 branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Sections 23–24 added).

### Work completed
- Reviewed May/June 2026 Paper 2 variants 21, 22 and 23, their published mark schemes, and October/November 2025 Paper 22 evidence.
- Added a detailed Section 10 evidence map for data types/records, 1D and 2D arrays, arrays of records, bubble sort, search, text-file operations and ADTs.
- Captured current 2027–2029 syllabus boundaries: binary search is A-level Section 19.1, not AS Section 10.2; full pseudocode implementation of stack/queue/linked-list structures is not required, though conceptual operations and array implementations are.
- Added examiner-report observations from May/June 2026 Paper 2 variants 21 and 22: exact pseudocode types/functions, CHAR vs STRING, ARRAY declaration syntax, record field access, nested loops, queue pointer tracing, FIFO justification, loop/STEP tracing, function call vs CALL, BYVAL/BYREF explanation, state vs event, test data isolating one validation rule, precise structured English, and using the Insert.
- Explicitly marked the 2026 papers as recent evidence, not a reason to override the 2027–2029 syllabus. In particular, do not teach binary search or full ADT pseudocode as AS core just because an older/recent paper includes it.

### Current research status
- Section 9 targeted research: complete.
- Section 10 targeted research: substantial evidence gathered; remaining examiner-report and syllabus cross-audit still needed.
- Sections 11–12: initial integrated evidence gathered; full requirement-by-requirement audit still pending.
- Overall Paper 2 research gate: open.
- No student-facing Paper 2 notes or pseudocode workshop/interpreter code has been built.
- Paper 1 remains frozen; no merge, production deployment or promotion.

### Next work
1. Complete the Section 10 examiner-report and 2027–2029 syllabus cross-audit; create a final question-form/mark-expectation matrix.
2. Audit Section 11.1–11.3 directly: declarations, assignment, supplied functions, selection/iteration, loop justification, procedures/functions and BYVAL/BYREF.
3. Audit Section 12.1–12.3: lifecycle models/stages, structure charts, state-transition diagrams, error types, testing methods/data/test plans and maintenance.
4. Then close the overall research gate only after all Section 9–12 bullets and recent examiner evidence are accounted for.

**Resume phrase:** Resume StudyHub Paper 2 from Section 63; finish the Section 10 examiner-report/syllabus cross-audit, then audit Sections 11 and 12 before drafting any notes.


## 64. Sections 11–12 syllabus-to-assessment map added — 4 December 2026

**Paper 2 branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Section 25 added).

### Work completed
- Mapped every current 2027–2029 Section 11 objective to recent Paper 2 question forms:
  - 11.1 declarations, assignment, I/O, expressions, built-in functions and using the Insert;
  - 11.2 IF/ELSE/nested IF, CASE, pre-/post-condition and count-controlled loops, loop justification;
  - 11.3 procedures/functions, headers/interfaces, parameters/arguments, return values, BYVAL/BYREF and efficient pseudocode.
- Mapped every Section 12 objective:
  - 12.1 waterfall, iterative and RAD; analysis/design/coding/testing/maintenance;
  - 12.2 structure charts, module parameters, state-transition diagrams, state vs event;
  - 12.3 syntax/logic/run-time errors, debugging, testing methods, test strategy/plan, normal/abnormal/boundary data and maintenance types.
- Added examiner-report-backed teaching implications: exact Insert function use, avoid language-specific syntax, use correct command-word depth, distinguish procedure CALL from function expressions, explain BYVAL/BYREF effects, isolate one validation rule per invalid test example, and distinguish a test strategy from a test plan.
- Checked the exact official 2027–2029 syllabus text for Sections 10–12. The source now directly supports the scope map.

### Current status
- Section 9 targeted research: complete.
- Section 10: substantial paper and examiner-report evidence gathered; final checklist/source gap audit remains.
- Sections 11–12: full syllabus-to-question-form maps now recorded; final mark-scheme/source cross-audit remains.
- Overall Paper 2 research gate: open.
- No student-facing Paper 2 notes or pseudocode workshop/interpreter code has been built.
- Paper 1 remains frozen; no merge or production deployment.

### Next
1. Perform a final mark-scheme spot-check for Sections 11–12, especially lifecycle-model comparisons, structure-chart notation/parameter flow, test plan contents and maintenance categories.
2. Finish the Section 10 checklist and examiner-report/source inventory.
3. Close the global Sections 9–12 research gate only after all current syllabus bullets have a verified teaching and assessment mapping.
4. Then begin Chapter 1 notes and run the notes-only answerability audit.

**Resume phrase:** Resume StudyHub Paper 2 from Section 64; spot-check Section 11–12 mark-scheme details and finish Section 10/global research cross-audit before drafting notes.


## 65. Paper 2 global research gate closed; Chapter 1 notes authorised — 4 December 2026

**Research branch:** `cs/paper2-notes`  
**Research file:** `cs/paper2/RESEARCH.md` (Sections 1–26; Section 26 closes the global audit).

### Work completed since Section 64
- Rechecked the official Cambridge 2027–2029 syllabus update. Corrected a source-version mistake: the latest published update is **version 2, December 2025**, not version 3/October 2026. The research-file header and Section 26 now state this accurately.
- Spot-checked the May/June 2025 Paper 22 mark scheme for lifecycle-choice factors, stepwise refinement, test data, stub modules, error-type descriptions and state-transition-diagram marking.
- Spot-checked October/November 2025 Paper 22 for exact lifecycle-stage classification, acceptance testing, structure-chart repetition notation, module call order and parameterised procedure/function headers.
- Cross-checked May/June 2026 Paper 21 lifecycle and testing questions for analysis activities, design before coding, modules, integration/alpha/beta testing and adaptive maintenance.
- Completed the final Section 10 syllabus audit: all data types and records, arrays, bubble sort, linear search, text files and ADTs have a mapped teaching/practice requirement. Preserved current-syllabus boundaries: no AS binary search/insertion sort requirement and no requirement to write ADT implementation pseudocode.
- Logged source-coverage limits honestly: 2026 examiner-report variants 21 and 22 checked, not 23; 2025 June report commentary 21–23 recorded; November 2025 report not verified in this pass; School Support Hub remains access-controlled.
- Added a clear distinction between direct recent exam evidence and syllabus-required teaching/practice where the sampled papers do not directly test an objective, especially test strategy/test plan contents.

### Gate decision
- Section 9 targeted research: complete.
- Section 10 targeted research and syllabus audit: complete for notes drafting.
- Sections 11–12 syllabus maps and mark-scheme spot-checks: complete for notes drafting.
- Overall Paper 2 Sections 9–12 research gate: **closed for beginning Chapter 1 notes**.
- No student-facing Paper 2 notes have yet been built.
- Chapter 1 Section 9 research remains preserved in RESEARCH.md Sections 17–22 and is ready to use. Do not reconstruct it from memory.
- Next work: begin Chapter 1 notes from the saved evidence. Build complete explanations, original examples, diagrams only where they improve understanding, worked algorithms, common errors and exam-style practice. Then perform the notes-only answerability audit against every Section 9 objective and representative theory/algorithm question forms before starting Chapter 2.
- Do not begin the pseudocode workshop until all four chapters are complete and audited.
- Paper 1 remains frozen at Section 52. No merge, production deployment or promotion.

### Resume phrase
Resume StudyHub Paper 2 at Section 65: the global Sections 9–12 research gate is closed; begin Chapter 1 notes using the saved Section 9 research, then run the notes-only answerability audit before Chapter 2.


## 66. Section 9 first complete notes draft saved — quality audit is next — 4 December 2026

**Notes:** `cs/paper2/section-9-notes.md`  
**Notes blob SHA:** `57f58fcad583519f57f78d57a72b5c03c1a8c119`  
**Research update commit:** `5293121b6dd32c0fe67c5c14f59e313646c38af8`

### Work completed
- Created a substantial original Section 9 teaching draft from the preserved research. It covers all listed Section 9 syllabus areas, from abstraction/decomposition through algorithms, identifiers, IPO, constructs, representations, translations, stepwise refinement and logic.
- Added a full worked scenario, worked conversion among structured English/pseudocode/flowchart, three flowchart diagrams, trace checking, exam technique, common errors, a revision sheet and a syllabus checklist.
- Added 13 original exam-style questions with suggested answers and marking guidance.
- Ran first-pass automated checks: all key syllabus terms present, 13 questions found, 21 checklist items, three Mermaid diagrams, balanced Markdown code fences and no obsolete syllabus-version claim.
- Corrected flowchart process labels to use assignment arrows.

### Status and next work
- This is the first complete teaching draft, not a final approved chapter.
- Next: conduct a rigorous notes-only answerability audit against each Section 9 objective and representative theory, abstraction, decomposition, identifier-table, IPO, structured-English, flowchart, pseudocode, translation, stepwise-refinement and Boolean-logic question forms.
- Fix any missing explanation, misleading example, syntax issue or inadequate practice question before moving on.
- Then create and test the StudyHub Paper 2 page/navigation for this chapter, keeping Paper 1 untouched.
- Do not begin Section 10 notes until Section 9 passes its content and answerability audit.
- Pseudocode workshop remains deferred until all four chapters are complete.

**Resume phrase:** Resume StudyHub Paper 2 from Section 66; independently audit Section 9 notes for syllabus completeness and notes-only answerability, improve them, then integrate the Paper 2 page before Chapter 10.


## 67. Section 9 content audit passed internally; standalone Paper 2 page created — 4 December 2026

**Research update:** `96ae53ae95b16acc27cdce9a36eab499c3cfbd8e`  
**Notes source:** `cs/paper2/section-9-notes.md`  
**Rendered notes page:** `cs/paper2/section-9.html`  
**Paper 2 overview:** `cs/paper2/index.html`

### Work completed
- Added a syllabus-to-notes matrix for every Section 9 objective.
- Ran an internal notes-only answerability audit against the representative question forms preserved in Sections 17–22: abstraction, decomposition, identifier tables, IPO, structured English, flowcharts, pseudocode, translation, stepwise refinement and logic.
- The internal audit passed: every current syllabus bullet has a teaching location and every sampled question family has an explanation or original practice task.
- Added two further original practice questions for translating a flowchart into pseudocode and correcting flowchart boundary/branch errors; Section 9 now contains 15 original questions with suggested solutions.
- Created a separate Paper 2 overview and a rendered Section 9 notes page. Kept the Markdown file as the editable source of truth.
- Improved page heading hierarchy, navigation anchors, responsive tables, expandable answers, skip link and checklist accessibility.
- Static QA passed: unique heading IDs, no broken in-page navigation targets, balanced details/summary/table/pre tags, four Mermaid diagrams and responsive CSS.

### Limitations and remaining checks
- This is an internal review, not external teacher validation or a timed student trial.
- No live browser visual/keyboard acceptance has been performed; Mermaid's CDN rendering is not browser-verified.
- No Vercel preview or production deployment was triggered.
- The Paper 1 dashboard remains untouched. Paper 2 overview/page are separate and not yet linked into the main CS dashboard; integrate the full Paper 2 area after all four chapters are complete and audited.

### Next work
1. Perform a final editorial proofread of Section 9, fixing any confusing explanation, example or pseudocode issue.
2. Keep the Markdown source and rendered HTML synchronised after every correction.
3. Once Section 9 is accepted, begin Section 10 notes using the saved research, then repeat the same coverage and answerability audits.
4. Do not begin the pseudocode workshop until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 from Section 67: final-proofread Section 9 and keep its Markdown/HTML pages synchronised; then begin Section 10 only after Section 9 is accepted.


## 68. Section 9 final editorial pass complete; begin Section 10 notes — 4 December 2026

**Latest Section 9 Markdown blob:** `ff52e74be24b601ce79fc7ac303af7a21032b5d2`  
**Latest Section 9 HTML blob:** `faabb5d112fb9e1641547458fea410a7be15e9e0`  
**Research update commit:** `f6695d3eb84ec5b43fd6c0960b778100d7e7e594`

### Section 9 final status
- Editorially reviewed all pseudocode text blocks and four flowchart diagrams.
- Fixed final flowchart assignment labels to use `←`.
- Kept Markdown and rendered HTML synchronised.
- Removed duplicate title; page now has one H1, unique headings, working in-page navigation, accessible static checklist markers, skip link, text-source fallback and responsive tables.
- Internal syllabus coverage and notes-only answerability audits passed for the sampled Section 9 question families.
- 15 original questions and solutions; four diagrams.
- Static page checks passed: balanced HTML structures, tables and code blocks; 15 expandable answer sections; four Mermaid blocks; no broken navigation targets.
- No live browser/keyboard acceptance or Mermaid CDN runtime test. No Vercel preview or production deployment.
- Paper 1 remains untouched.

### Next work — Section 10
- Begin Section 10 notes from the preserved RESEARCH.md Sections 23–24, 26 and 29, and the official Cambridge pseudocode guide.
- The official guide has been re-opened for exact array, record and text-file syntax.
- Cover all current syllabus objectives: data types, records, 1D/2D arrays, bubble sort, linear search, text files, and ADTs with array implementations.
- Preserve current 2027–2029 boundaries: binary search/insertion sort are not AS requirements; candidates are not required to write pseudocode for stack, queue or linked-list structures.
- Use original worked examples and exam-style practice. Do not reproduce copyrighted questions or mark-scheme text.
- Complete the notes-only answerability audit before moving to Section 11.
- Do not start the pseudocode workshop until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 from Section 68: start Section 10 notes using saved research and the official pseudocode guide; complete and audit the chapter before Section 11.


## 69. Section 10 first complete notes draft and StudyHub page created — 4 December 2026

**Markdown source:** `cs/paper2/section-10-notes.md`  
**Markdown blob:** `1c07136bc57525325998b8ff7fead0b565179618`  
**Rendered page:** `cs/paper2/section-10.html`  
**HTML blob:** `dfc4aec63f81ee01e256d4c90a7878272c03b309`  
**Paper 2 overview:** `cs/paper2/index.html`  
**Research update commit:** `1215151899ce6430782d98e1a4eb536c33679f54`

### Work completed
- Created a comprehensive first teaching draft for all Section 10 areas: data types, records, 1D/2D arrays, bubble sort, linear search, text files and ADTs.
- Used official Cambridge pseudocode guide syntax for records, arrays and text-file operations.
- Included 30 original exam-style questions with suggested answers, worked examples, trace tables, common mistakes and a full syllabus checklist.
- Added specific practice for file searching, bubble-sort efficiency, 2D arrays of records, and stack/queue/linked-list add/edit/delete operations.
- Preserved current syllabus boundaries: no AS binary search/insertion sort requirement, no random-file requirement, and no requirement to write ADT implementation pseudocode.
- Created a standalone Section 10 StudyHub page and added it to the Paper 2 overview.

### Internal QA
- Section 10 syllabus-to-notes matrix completed.
- Internal notes-only answerability review passed against the saved representative question families.
- 30 practice questions, 51 checklist items, 30 expandable answer sections.
- Markdown code fences and details blocks balanced.
- HTML page has one H1, unique heading IDs, no broken in-page navigation, 19 tables and 71 balanced code/diagram blocks.
- Responsive styles, skip link, accessible checklist markers, semantic table headers and text-source fallback present.
- Section 9 and Section 10 are both linked from the standalone Paper 2 overview.

### Remaining limitations
- This is an internal review, not an external teacher review or timed student trial.
- Live browser visual/keyboard acceptance and deployment rendering have not been checked.
- No Vercel preview or production deployment was initiated.
- Main CS/Paper 1 dashboard remains untouched. Paper 2 is still isolated under `cs/paper2/`.

### Next work
1. Final editorial review of Section 10 syntax, explanations and mark-scheme alignment.
2. Correct any issue found and keep Markdown/HTML synchronised.
3. Then begin Section 11 notes and repeat the syllabus and notes-only answerability audit.
4. No pseudocode workshop until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 from Section 69: final-proofread Section 10, synchronise its HTML page, then begin Section 11 notes from the saved research.


## 70. Section 10 editorial pass complete; begin Section 11 notes — 4 December 2026

**Latest Section 10 Markdown blob:** `f278ef8125f10524bd5b2a0de626d653c7453fc9`  
**Latest Section 10 HTML blob:** `0b18f51d20d9cd58f95ac4a214ecbe7bec40324d`  
**Research update commit:** `a8364bc0c653bdeaaf88a501f077e6751fb93395`

### Section 10 final status
- Reviewed pseudocode blocks, array/record syntax, bubble sort, linear search, file operations and ADT explanations.
- Added two-dimensional arrays of records and more practice for file search, bubble-sort efficiency, array totals/counts, and ADT add/edit/delete operations.
- Corrected file output explanation and queue-editing explanation.
- 30 original practice questions and 51 syllabus checklist items.
- Internal syllabus coverage and notes-only answerability reviews passed.
- Static page QA passed: 1 H1, unique heading IDs, no broken navigation targets, 30 balanced details/summary answer sections, 19 balanced tables, 71 balanced pre blocks, responsive CSS, skip link and text-source fallback.
- Section 9 and Section 10 both linked from the standalone Paper 2 overview.
- No browser visual/keyboard acceptance or deployment rendering; no Vercel preview or production deployment.
- Main CS/Paper 1 dashboard remains untouched.

### Next work — Section 11
- Start Section 11 notes from the preserved Section 11 research in RESEARCH.md Section 25 and the global audit in Section 26.
- Cover declarations/constants/assignment/expressions/input/output, Insert-provided functions, IF/CASE, FOR/REPEAT/WHILE, procedures/functions, parameters, BYVAL/BYREF and efficient pseudocode.
- Use exact Cambridge syntax and original worked examples; do not reproduce Cambridge questions or mark schemes.
- Build a complete draft, then audit against every syllabus objective and representative question forms before Section 12.
- No pseudocode workshop until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 from Section 70: draft Section 11 programming notes using saved research and the official pseudocode guide, then run the coverage and notes-only answerability audit.


## 71. Section 11 first complete notes draft and StudyHub page created — 4 December 2026

**Markdown source:** `cs/paper2/section-11-notes.md`  
**Markdown blob:** `ebd90fc07948dfb48c8b856936afd0f1a0f01d52`  
**Rendered page:** `cs/paper2/section-11.html`  
**HTML blob:** `6f87a35d65effd7645d47a3899a3f6612dd5472c`  
**Paper 2 overview:** `cs/paper2/index.html`  
**Research update commit:** `d01c1840aaba9163fc90e5a21f9e14060ab568d2`

### Work completed
- Created a comprehensive first teaching draft for all Section 11 areas: declarations, constants, assignment, expressions, input/output, supplied functions, selection, iteration, procedures, functions and parameter passing.
- Used official Cambridge 2027–2029 pseudocode syntax.
- Included worked examples, three flow-control diagrams, common mistakes, an integrated program, 26 original practice questions and a full syllabus checklist.
- Added examples for functions with/without parameters, BYVAL/BYREF, Swap, and a function operating on a record selected from a 2D array of records.
- Preserved scope boundaries: OOP and Section 12 lifecycle/design/testing content are not mixed into Section 11.
- Created the rendered Section 11 page and linked it from the standalone Paper 2 overview.

### Internal QA
- Syllabus-to-notes coverage matrix completed.
- Notes-only answerability review passed internally against the saved representative question families.
- 26 practice questions and 34 checklist items.
- Markdown code fences and details blocks balanced.
- HTML page: one H1, unique heading IDs, no broken navigation targets, 26 balanced details/summary sections, 13 tables, 100 balanced pre blocks and three Mermaid diagrams.
- Responsive CSS, skip link, semantic table headers, accessible checklist markers and text-source fallback present.
- Paper 2 overview links Sections 9, 10 and 11.

### Remaining limitations
- Internal review only; not an external teacher review or timed student trial.
- No live browser visual/keyboard acceptance or deployment rendering.
- No Vercel preview or production deployment.
- Main CS/Paper 1 dashboard remains untouched. Paper 2 remains isolated under `cs/paper2/`.

### Next work
1. Final editorial proofread of Section 11 and synchronise its Markdown/HTML if corrections are made.
2. Begin Section 12 notes using the saved Section 12 research in RESEARCH.md Section 25 and global audit Section 26.
3. Complete the same syllabus and notes-only answerability audits for Section 12.
4. No pseudocode workshop until all four chapters are complete and audited.

**Resume phrase:** Resume StudyHub Paper 2 from Section 71: final-proofread Section 11, then draft Section 12 software-development notes from the saved research and audit them before moving to the pseudocode workshop.


## 72. Section 12 first complete notes draft and StudyHub page created — 4 December 2026

**Markdown source:** `cs/paper2/section-12-notes.md`  
**Markdown blob:** `c9742e063483ba23554255855b80ebe9f88f0e99`  
**Rendered page:** `cs/paper2/section-12.html`  
**HTML blob:** `9274432fec06ec65e86658fa452bdfefd2018626`  
**Paper 2 overview:** `cs/paper2/index.html`  
**Research update commit:** `38a7eb83c903901c19604617ce5d011b0203f13f`

### Work completed
- Created a comprehensive first teaching draft for Section 12: life cycle purpose and stages, Waterfall/Iterative/RAD, structure charts and parameters, state-transition diagrams, errors/debugging, testing methods, test strategy/plan, test data, maintenance and program amendments.
- Editorially expanded fault prevention/exposure, error correction, the rationale for test strategy/plans, structure-chart parameter flow and full modular pseudocode practice.
- Added a RAD feedback-cycle diagram and ensured all 31 practice questions are numbered sequentially.
- Used the saved mark-scheme and examiner-report research, including the curved-arrow repetition notation and advice to isolate validation rules in test data.
- Included worked diagrams, tables, 31 original practice questions, expandable suggested answers and a full syllabus checklist.
- Added practice for constructing a structure chart and state-transition diagram, deriving full modular pseudocode, test-plan contents, and fault prevention/exposure.
- Created the rendered Section 12 page and linked it from the Paper 2 overview.

### Internal QA
- Section 12 syllabus-to-notes coverage matrix completed.
- Notes-only answerability review passed internally against the saved representative question families.
- 31 practice questions and 47 checklist items.
- Markdown code fences and details blocks balanced.
- HTML page: one H1, unique heading IDs, no broken navigation targets, 31 balanced details/summary sections, 13 tables, 25 balanced pre blocks and seven Mermaid diagrams.
- Responsive CSS, skip link, semantic table headers, accessible checklist markers and text-source fallback present.
- Paper 2 overview links Sections 9, 10, 11 and 12.

### Remaining limitations
- Internal review only; not an external teacher review or timed student trial.
- No live browser visual/keyboard acceptance or deployment rendering.
- No Vercel preview or production deployment.
- Main CS/Paper 1 dashboard remains untouched. Paper 2 remains isolated under `cs/paper2/`.

### Section 11 editorial pass
- Split grouped variable declarations into individual declarations matching the official Cambridge guide's declaration form.
- Added explicit input initialisation to standalone WHILE and selection examples so students are not shown uninitialised values.
- Re-synchronised the Section 11 Markdown and HTML.
- Latest Section 11 Markdown blob: `ebd90fc07948dfb48c8b856936afd0f1a0f01d52`.
- Latest Section 11 HTML blob: `6f87a35d65effd7645d47a3899a3f6612dd5472c`.

### Next work — global four-chapter audit
1. Cross-audit Sections 9–12 against the current 2027–2029 syllabus and saved paper/mark-scheme evidence.
2. Check scope boundaries, contradictions, duplicated/missing explanations and consistent Cambridge pseudocode syntax.
3. Run a final notes-only answerability review across representative Paper 2 question families.
4. Only after the four chapters pass, plan the Cambridge AS pseudocode workshop.

**Resume phrase:** Resume StudyHub Paper 2 from Section 72: run the global four-chapter syllabus, syntax and notes-only answerability audit before designing the pseudocode workshop.


## 73. Global four-chapter Paper 2 notes audit complete — 4 December 2026

**Research file:** `cs/paper2/RESEARCH.md` Section 34  
**Research blob:** `113f32ec7dbdb17c86d7781d2b670b099aad0fbe` (before this Section 34 append; refresh after commit)  
**Paper 2 branch:** `cs/paper2-notes`

### Current chapter inventory

| Chapter | Latest Markdown blob | Latest HTML blob | Questions | Checklist |
|---|---|---|---:|---:|
| Section 9 | `e71ea25e74b2c2001137ba662236d5801054029a` | `f76e5a9e09749f412c14328d463f6fd85c442e61` | 15 | 21 |
| Section 10 | `7fe52cb7742d269d25e849343ebe38f5df11a5b7` | `2a42934593859bc64f56f101d31747fb71c203a8` | 30 | 51 |
| Section 11 | `ebd90fc07948dfb48c8b856936afd0f1a0f01d52` | `6f87a35d65effd7645d47a3899a3f6612dd5472c` | 26 | 34 |
| Section 12 | `c9742e063483ba23554255855b80ebe9f88f0e99` | `9274432fec06ec65e86658fa452bdfefd2018626` | 31 | 47 |

**Combined:** 102 original practice questions and 153 checklist items.

### Global audit completed
- All four current Paper 2 syllabus sections have complete teaching drafts.
- Chapter-level syllabus coverage and notes-only answerability reviews passed internally.
- Cross-chapter scope boundaries and Cambridge pseudocode conventions were checked.
- Fourteen grouped variable declarations in Section 10 were split into individual declarations to match the official pseudocode guide. No grouped variable declarations remain in the four Markdown chapters.
- Section 11 standalone examples now initialise values before use; intentionally incorrect examples are labelled clearly.
- Section 12 includes fault-prevention/exposure guidance, corrected error examples, test strategy/plan rationale, structure-chart parameter flow and a complete modular pseudocode practice question.
- Static checks: 224 balanced Markdown code blocks; 102 balanced expandable answer sections; 14 Mermaid diagrams; all four HTML pages have one H1, unique IDs, valid in-page navigation and balanced code/details structures.
- Paper 2 overview links all four chapters.
- The Paper 2 branch is 102 commits ahead / 0 behind `cs/notes-quality-upgrade`; compare results list only the ten `cs/paper2/` paths.
- Paper 1 and production files remain untouched. No Vercel preview or deployment was initiated.

### Remaining limitations
- Internal QA only; external teacher review and timed student trial remain outstanding.
- Live browser visual, keyboard and accessibility acceptance remains outstanding.
- No pseudocode workshop has been implemented.

### Next work — pseudocode workshop design
Design the specification before coding: exact Cambridge 2027–2029 syntax subset, safe bounded local execution, input/output, step-through execution, trace tables, error messages, syllabus-relevant examples/snippets and acceptance tests. Keep implementation isolated from production and do not merge or deploy without explicit approval.

**Resume phrase:** Resume StudyHub Paper 2 from Section 73: design the Cambridge AS pseudocode workshop specification using the saved official-guide and past-paper research; do not begin implementation until the specification and acceptance tests are complete.

## 74. Cambridge AS pseudocode workshop specification and grammar drafted — 4 December 2026

**Branch:** `cs/pseudocode-workshop`  
**Base:** `cs/paper2-notes`  
**Branch comparison:** 30 commits ahead / 5 behind `cs/paper2-notes`; only three design documents added. All four Section 9–12 Markdown note blobs match exactly across the branches; the five-behind delta is research metadata, not chapter content. No merge/rebase was performed. The one-behind difference is the research document update; no merge/rebase was performed.  
**Specification:** `cs/paper2/pseudocode-workshop-spec.md` — blob `3f050ef6d9cbbccf27bbea8d441efff0af0d72cb`.  
**Grammar:** `cs/paper2/pseudocode-workshop-grammar.md` — blob `e6255be1c1b91b8faa79727b941a419b8f329730`.  
**Test vectors:** `cs/paper2/pseudocode-workshop-test-vectors.md` — blob `33fd1dc47bea3d09e703c90cea5451e790bb44c6` (31 original regression/acceptance vectors).

### Design captured
- Cambridge AS 2027–2029 syntax subset and explicit A2 exclusions.
- A formal EBNF-style grammar and official guide crosswalk.
- Concrete test vectors covering arithmetic, strings, selection/loops, procedures/functions, BYVAL/BYREF, arrays/records, bubble sort, linear search, files, DATE, diagnostics, debugger and execution safety.
- Browser editor, execution/output, typed input, step-through, breakpoints, variables, trace table and call stack.
- AST interpreter, not JavaScript evaluation.
- Bounded execution, local-only storage, virtual text files and deterministic feedback.
- Reusable algorithms including bubble-sort variants, linear search, arrays, records, procedures/functions and file processing.
- Acceptance matrix for grammar, end-to-end algorithms, debugger, safety, responsiveness and accessibility.

### Current state
- Product specification, EBNF-style grammar and 31 original test vectors are drafted and linked.
- All four chapter-note blobs match the latest notes branch; the two-behind delta is research metadata only. No merge/rebase was performed.
- The grammar now supports chained array-of-record field access such as Form[Index].YearGroup, wrapped declarations, CASE statements on the branch-label line and literal-only constants. A manual grammar-to-notes audit confirmed the current Section 10–12 pseudocode forms; this is not yet an executed parser test.
- No interpreter, parser, editor, worker or execution engine has been implemented.
- No Supabase/schema/auth changes, no production integration, no merge or deployment.
- The workshop branch remains separate from `cs/paper2-notes` and Paper 1.

### Next work
Continue the syntax audit against the official guide and all four notes chapters. Verify the runtime conventions for negative DIV/MOD, NOT/AND/OR precedence, typed DATE/CHAR input, output formatting and statement-step granularity. Complete the acceptance suite before implementation.

**Resume phrase:** Resume StudyHub from Section 74: audit the Cambridge AS pseudocode grammar and semantics on `cs/pseudocode-workshop`; do not begin interpreter implementation until the design and tests are complete.
