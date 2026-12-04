# Paper 1 question-bank coverage audit

**Audit date:** 4 December 2026  
**Qualification:** Cambridge International AS & A Level Computer Science 9618  
**Syllabus target:** examinations in 2027–2029  
**Version note:** The official December 2025 syllabus update is Version 2; it clarifies assessment routes and calculator guidance. It does not change the AS content coverage used in this audit.  
**Scope:** current StudyHub Paper 1 question banks for AS content sections 1–4

## 1. Official scope and limits

Cambridge Paper 1 assesses syllabus sections **1–8**. The current StudyHub build has four developed Paper 1 chapters: Information representation, Communication, Hardware and Processor Fundamentals. Sections 5–8 (System Software, Security/Privacy/Data Integrity, Ethics/Ownership and Databases) are not represented by completed chapter banks in this audit. This document therefore records **partial Paper 1 coverage**, not a complete Paper 1 course or mock paper.

Official sources:
- [9618 syllabus for 2027–2029](https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf)
- [Official 2027–2029 syllabus update (Version 2)](https://www.cambridgeinternational.org/Images/747147-2027-2029-syllabus-update.pdf)
- [9618 qualification page and syllabus downloads](https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/)
- [9618 past papers, examiner reports and specimen materials](https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/past-papers/)

The syllabus specifies Paper 1 as a 75-mark, 1 hour 30 minute written paper assessing sections 1–8. The question-bank marks below are **practice-bank marks**, not a proposed Cambridge paper weighting or exam blueprint.

## 2. Current source inventory

| Chapter bank | Source | MCQs | Structured questions | Labelled structured marks |
|---|---|---:|---:|---:|
| Information representation | `cs/chapter.js` | 16 | 14 | 51 |
| Communication | `cs/communication.js` | 26 | 17 | 72 |
| Hardware | `cs/hardware.js` | 30 | 20 | 88 |
| Processor Fundamentals | `cs/processor-fundamentals.js` | 26 | 17 | 75 |
| **Total** | 4 source files | **98** | **68** | **286** |

The banks contain original StudyHub-authored questions and suggested answers. They are not copied from Cambridge papers.

## 3. Topic coverage map

This is a source-level presence map. A topic being represented by one or more questions does not mean that every possible exam demand, misconception or command-word variation has been exhaustively tested.

### 1. Information representation

The Chapter 1 bank includes: one’s- and two’s-complement representations, including a direct one’s-complement MCQ and a structured conversion/range comparison.
- Binary/denary/hexadecimal conversion, BCD, binary prefixes, signed two's complement, overflow and minimum bit-width calculations.
- ASCII/extended ASCII/Unicode, bitmap resolution and colour depth, vector objects/properties/drawing lists.
- Sound sampling rate/resolution, channels and raw data-size calculations.
- Lossy/lossless compression and RLE.

Evidence is present in the 16 MCQs and 14 structured questions in `cs/chapter.js`. The interactive chapter tools and its practice bank are separate from the three array-based chapter banks.

### 2. Communication

The expanded bank now includes:
- LAN/WAN; client-server and peer-to-peer; thin and thick clients.
- Bus, star, mesh and hybrid topologies; packet/frame forwarding.
- Public/private cloud and benefits/drawbacks; wired/wireless networking and copper, fibre, radio, microwave and satellite media.
- Switches, routers, NICs, WNICs, WAPs, bridges, repeaters and modems.
- Ethernet and CSMA/CD; real-time/on-demand streaming and bit-rate calculations.
- Internet versus WWW; PSTN, dedicated lines and cellular access; IPv4/IPv6, subnetting, interface addressing, public/private and static/dynamic addresses, URLs and DNS.

The recent additions specifically target previously thin coverage of LAN interface hardware, WAPs/bridges/repeaters, thick clients, public/private cloud benefits and drawbacks, remote transmission media and internet access technologies.

### 3. Hardware

The expanded bank includes:
- Input/output, primary memory, secondary/removable storage and embedded systems.
- Principal operation of laser printers, 3D printers, microphones, speakers, HDDs, SSDs/flash, optical drives, touchscreens and VR headsets.
- Buffers and transfer-rate differences.
- RAM/ROM, SRAM/DRAM, PROM/EPROM/EEPROM.
- Monitoring/control, temperature, pressure, infrared and sound sensing, actuators and feedback.
- NOT, AND, OR, NAND, NOR and XOR gates; truth tables, expressions and circuit construction.

The latest additions strengthen explicit RAM-versus-ROM practice, NOT/OR/NAND truth-table coverage, and pressure/sound sensor examples.

### 4. Processor Fundamentals

The expanded bank includes:
- Von Neumann/stored-program model; general- and special-purpose registers; PC, MAR, MDR, ACC, IX, CIR and status register.
- ALU, CU, IAS and system clock.
- Address, data and control buses; processor type, cores, bus width, clock speed and cache.
- USB, HDMI and VGA.
- Fetch–Execute cycle, register-transfer notation and interrupt handling/ISR.
- Assembly language, two-pass assemblers, instruction groups, program tracing and immediate/direct/indirect/indexed/relative addressing. New structured practice directly classifies data movement, input/output, arithmetic, conditional and compare instructions.
- Logical, arithmetic and cyclic shifts in both directions; AND/OR/XOR bit manipulation, masks, testing and setting bits. New structured practice covers logical and cyclic left shifts.

The latest additions strengthen explicit ALU/CU/IAS, bus, VGA and general-purpose/special-purpose register practice.

## 4. Structural audit

`cs/paper1-audit-tests.js` checks:
- Expected MCQ and structured-question counts for all four current source banks.
- Four non-empty, unique options and a valid answer index for each MCQ.
- Duplicate MCQ and structured-question prompt detection within each chapter bank.
- Non-empty question text and explanation/suggested answer.
- Structured-question field shape and positive mark labels/values.
- Expected structured-mark totals.

For Chapter 1, the audit handles its object-based MCQ/structured format; the other three banks use their existing array-based format.

Latest CI result: **341 Paper 1 source-audit and targeted answer-key checks passed** on workflow run `47387287405`, tested source SHA `2396cb40a2d2a6c6ca795f306c9efc50c90538ce`. The run also passed 83/83 lexer, 128/128 parser and 203/203 semantic tests (414/414 combined), 19 transactional backup tests, 26 chapter-storage and redirect-path tests across all four chapter pages, and 12 local sync-state resilience tests. Targeted answer-key checks cover binary/denary/hexadecimal and BCD conversions, signed ranges, Unicode, sound sampling, bitmap/animation data sizes, CSMA/CD jam signalling, IPv4 subnetting, buffer-capacity arithmetic, processor traces, indexed addressing and register-transfer fetch notation.

A source-level review has now inspected the selected correct answers and explanations for all 98 MCQs and all 68 structured suggested answers in the four current banks. One CSMA/CD answer was clarified to include jam signalling. This is not independent examiner approval of every distractor, command-word choice or mark allocation; teacher review of those aspects remains a separate quality step.

**Important:** these checks validate source structure and inventory, not subject correctness. They cannot prove that the selected MCQ answer is right, that every distractor is unambiguous, that each suggested marking point deserves the stated mark, or that the question demand is appropriate for the current syllabus. Those require item-by-item examiner-style review.

## 5. Remaining review and release work

1. Complete independent item-by-item review of all 98 MCQs and 68 structured questions against the current syllabus and official subject terminology.
2. Check every calculation, answer index, distractor, explanation and suggested marking point; record corrections and unresolved judgement calls.
3. Check topic balance and command-word variety without treating practice-bank totals as a Cambridge paper blueprint.
4. Add dedicated question banks for sections 5–8 before describing StudyHub as complete for Paper 1.
5. Run browser acceptance at desktop and mobile sizes for all four chapter practice interfaces, including answer feedback, progress persistence, bookmarks and retry behaviour.
6. Re-run the structural audit and CI after any source edits.
7. Keep all work on isolated branches. The GitHub Pages publishing source is `main`; do not merge/push to it without explicit owner approval for a public release.

## 6. Current release status

This is an audit/workbench record, not a release sign-off. The four existing chapters and their question banks are a useful partial Paper 1 foundation. Full Paper 1 coverage, complete examiner-style verification and browser acceptance remain outstanding.
