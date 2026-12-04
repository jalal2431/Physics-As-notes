# Cambridge 9618 Paper 2 Pseudocode Conformance Audit

**Target:** 2027–2029 syllabus, Paper 2, May/June 2027 preparation
**Scope:** Pseudocode syntax and the AS features needed by syllabus Sections 9–12
**Authority:** Official 2027–2029 syllabus (latest linked update: Version 2, December 2025) and official 2027–2029 Pseudocode Guide for Teachers (Version 1, September 2024)
**Status:** First-pass audit completed; one terminology mismatch remains unresolved. This is not a claim that the parser or interpreter has passed.

## 1. Assessment boundary

Paper 2 assesses Sections 9–12 and requires candidates to write pseudocode. The guide is a whole-qualification reference and contains A2 constructs as well. The workshop must implement the Paper 2 syntax subset, not every word in the guide's index.

Section 12 contributes program-development life cycle, program design and testing/maintenance knowledge. These topics belong in Paper 2 notes and learning materials, but do not introduce additional pseudocode keywords for this interpreter.

## 2. Paper 2 syntax inventory

| Area | Required syntax / terms | Current grammar status |
|---|---|---|
| Presentation | Uppercase keywords, mixed-case identifiers, indentation, line numbering, // comments | Comments and source locations supported by lexer; visual formatting/style lint remains a UI task |
| Scalar types | INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE; literals including TRUE, FALSE | Grammar/lexer supported |
| Identifiers | ASCII letters, digits, underscore; start with letter; case-insensitive identifier identity; no accented letters | Lexical form supported; symbol-table semantics await parser |
| Declarations | DECLARE, CONSTANT, TYPE, ENDTYPE; assignment arrow | Grammar supported; parser not implemented |
| Arrays | ARRAY, bounds, OF, square-bracket subscripts; 1D and 2D | Grammar supported; parser/runtime not implemented |
| Records | TYPE ... ENDTYPE, field declarations, dot field access | Grammar supported; parser/runtime not implemented |
| Input/output | INPUT, OUTPUT, comma-separated output values | Grammar supported |
| Arithmetic | +, -, *, /, DIV, MOD; / yields REAL | Grammar supported; arithmetic runtime pending |
| Comparison | >, <, >=, <=, =, <> | Grammar supported |
| Logic/string | AND, OR, NOT, & concatenation | Grammar supported; complete logical precedence is a workshop convention because guide advises parentheses but does not define a full precedence table |
| Selection | IF, THEN, ELSE, ENDIF; CASE OF, labels, TO ranges, OTHERWISE, ENDCASE | Grammar supported; non-empty CASE branches are the explicit workshop rule |
| Iteration | FOR, TO, optional STEP, NEXT; REPEAT, UNTIL; WHILE, ENDWHILE | Grammar supported |
| Procedures/functions | PROCEDURE, ENDPROCEDURE, FUNCTION, RETURNS, ENDFUNCTION, RETURN, CALL, BYVAL, BYREF | Grammar supported; parser/runtime pending |
| Text files | OPENFILE, FOR READ/WRITE/APPEND, READFILE, WRITEFILE, CLOSEFILE, EOF | Grammar supported; virtual-file runtime pending |
| Guide built-ins | RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND, EOF | Signatures documented; implementations pending |
| Exam Insert functions | Additional routines and signatures supplied for a specific exam | Extensible registry required; do not invent signatures or assume all functions are memorised |

### 2.1 Exact token classification checked against the guide index

- **45 reserved Paper 2 words:** DECLARE, CONSTANT, TYPE, ENDTYPE, ARRAY, INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, PROCEDURE, ENDPROCEDURE, FUNCTION, RETURNS, ENDFUNCTION, BYVAL, BYREF, CALL, RETURN, INPUT, OUTPUT, IF, THEN, ELSE, ENDIF, CASE, OF, OTHERWISE, ENDCASE, FOR, TO, STEP, NEXT, REPEAT, UNTIL, WHILE, ENDWHILE, OPENFILE, READ, WRITE, APPEND, READFILE, WRITEFILE, CLOSEFILE.
- **Five word operators:** DIV, MOD, AND, OR, NOT.
- **Twelve symbolic operators:** ←, +, -, *, /, >, <, >=, <=, =, <>, &.
- **Boolean literals:** TRUE and FALSE are literal tokens, not reserved-word tokens.
- **Built-in callable names:** RIGHT, LENGTH, MID, LCASE, UCASE, INT, RAND and EOF are identifier/function names, not statement keywords. Additional exam Insert routines remain dynamically defined by the question.
- **Presentation/comment symbols:** // starts a line comment; punctuation includes parentheses, square brackets, commas, colon and dot field access.
- **A2-only words left unreserved:** RANDOM, SEEK, GETRECORD, PUTRECORD, CLASS, ENDCLASS, PUBLIC, PRIVATE, NEW, INHERITS, SUPER, DEFINE, POINTER and SET. The A2 pointer caret operator is not part of the Paper 2 lexer.
- **FILE:** kept as an ordinary identifier pending resolution of the syllabus/guide wording mismatch in Section 4.

An automated token-level test now checks the complete 45-word Paper 2 reserved-word inventory, all 17 operators, built-in name classification and A2-word exclusion. The saved lexer suite passes 46/46.

## 3. Out-of-scope guide material

These are present in the wider guide but map to A Level Sections 13–20, not Paper 2's Sections 9–12:
- Random-file operations/mode: RANDOM, SEEK, GETRECORD, PUTRECORD.
- A2 user-defined types: enumerated, pointer and set types.
- Object-oriented syntax: classes, methods/properties, access modifiers, constructors, inheritance and SUPER.
- A2 file organisation/access and other advanced programming material.

The AS syllabus Section 10.4 does include stack, queue and linked-list ADTs, but explicitly says candidates are not required to write pseudocode for these structures. Keep conceptual ADT operations and array implementation knowledge in the notes; do not add their implementation syntax to this interpreter.

## 4. Unresolved syllabus/guide wording mismatch: FILE

The AS syllabus §10.1 parenthetically lists INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE, ARRAY, FILE as pseudocode data types. The guide §2.1 lists six basic scalar types, while §9.1 says a text-file identifier is a filename string literal or a STRING variable. It does not show a DECLARE Handle : FILE form.

Current conservative implementation decision:
- ARRAY is supported as a structural type.
- FILE is not currently accepted as a declared scalar type.
- FILE remains a legal ordinary identifier spelling in the lexer.
- The mismatch remains open for checking against official exam Inserts and any Cambridge clarification. Do not silently claim FILE is absent from the syllabus.

## 5. Style and permissiveness

The guide states keywords are presented in uppercase and identifiers in mixed case. The current lexer accepts keyword spelling case-insensitively for convenience. This is more permissive than the published presentation convention. Keep examples uppercase and add a non-blocking style diagnostic for non-uppercase keywords before release. Identifier identity itself must remain case-insensitive.

## 6. Existing implementation evidence

- Lexer prototype exists.
- Saved lexer regression suite: 46/46 passed on direct isolated execution.
- Static grammar reference scan: 68 productions; the quick scan must account for illustrative A ... Z / a ... z character-class notation and documented semantic aliases.
- Parser, AST builder, semantic analyser, interpreter, execution worker, editor UI and debugger are not implemented.
- The 31 end-to-end vectors are acceptance criteria only and have not been executed.

## 7. Required next gates

1. Resolve or explicitly retain the FILE terminology question after checking official exam Inserts.
2. Add an exam-style keyword-case lint while preserving forgiving editor parsing.
3. Reconcile every grammar production with positive and negative parser tests.
4. Add token-level tests for the full Paper 2 keyword/operator inventory. (Completed: 46-case lexer suite now includes full keyword/operator inventory, built-in-name classification and A2-word exclusion.)
5. Implement parser and AST tests before interpreter work.
6. Implement and test arithmetic, arrays/records, control flow, routines and virtual text files independently.
7. Compare representative Paper 2 questions, mark schemes and examiner reports against the completed grammar and notes.
8. Keep all Paper 4/A2 syntax excluded unless explicitly requested as a separate feature.

## 8. Routine-body grammar audit

A final syntax pass found that the draft grammar allowed empty procedure and function bodies, while the guide describes each body as containing statement(s). Both productions now require a non-empty statementSequence. The parser test plan adds RT01–RT12 for routine definitions, parameter modes, procedure/function calls, expression use, and rejection of empty routine bodies. These are planned parser cases only; no parser exists yet.

## 9. Paper 2 chapter pseudocode sample scan

A heuristic scan of fenced code examples in the four Paper 2 chapter Markdown files covered 224 code blocks and approximately 1,362 code lines (Section 9: 28 blocks; Section 10: 71; Section 11: 100; Section 12: 25). No matches were found for common non-Cambridge or out-of-scope patterns checked: WHILE ... DO, BYVALUE, ELSEIF, prompt arguments embedded in INPUT, multiple identifiers in one DECLARE, RANDOM-file syntax, OOP declarations, or DECLARE ... : FILE.

This is a targeted static pattern scan, not a full parse or proof that every example is semantically correct. The workshop parser does not yet exist. Manual and automated parser validation remains a future gate.