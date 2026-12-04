# Pseudocode Parser — AST and API Contract

**Target:** Cambridge 9618 AS Paper 2 (2027–2029)  
**Status:** Implemented first recursive-descent parser slice; this document defines its AST/API contract and remaining scope  
**Depends on:** `pseudocode-lexer.js`, `pseudocode-workshop-grammar.md`, `pseudocode-workshop-parser-test-plan.md`

## 1. Public API

The parser is a pure, bounded syntax component. It does not execute source text.

```js
PseudocodeParser.parse(sourceText, options)
PseudocodeParser.parseExpression(sourceText, options)
PseudocodeParser.parseExpressionList(sourceText, options)
PseudocodeParser.parseExpressionList(sourceText, options)
```

- Uses `PseudocodeLexer.lex(sourceText, options)`.
- `options.dateFormat` is passed unchanged to the lexer.
- `parse` parses a complete program and returns `{ ast, diagnostics: [] }` on success.
- `parseExpression` parses one standalone expression fragment.
- `parseExpressionList` parses multiple standalone expressions separated by line breaks.
- `parseExpressionList` parses multiple standalone expressions separated by line breaks.
- On failure, returns `{ ast: null, diagnostics: [diagnostic] }`.
- A diagnostic contains `code`, `severity: "error"`, `message`, `line`, `column`.
- No `eval`, `Function`, browser APIs, DOM access, network access or dynamic execution.
- Initial release reports the first syntax error. Multi-error recovery is a later feature and must not be faked.

## 2. Source spans

Every AST node has:

```js
span: {
  start: { line: 1, column: 1 },
  end:   { line: 1, column: 8 }
}
```

- Lines and columns are one-based.
- End positions are exclusive, matching lexer token end positions.
- Composite nodes span from the first token of the construct through the final token consumed.
- Synthetic nodes are not introduced in the first parser version.
- Preserve original identifier spelling in `name`; case-insensitive symbol identity belongs to the semantic analyser.

## 3. Program and declarations

```js
Program                 { type, body: Node[], span }
ConstantDeclaration     { type, name, value: Literal, span }
VariableDeclaration     { type, name, dataType: TypeNode, span }
RecordTypeDeclaration   { type, name, fields: VariableDeclaration[], span }
ProcedureDeclaration    { type, name, parameters: Parameter[], body: Statement[], span }
FunctionDeclaration     { type, name, parameters: Parameter[], returnType: TypeNode, body: Statement[], span }
Parameter               { type, name, dataType: TypeNode, mode: "BYVAL" | "BYREF", span }
```

Type nodes:
- `ScalarType { type, name, span }` for INTEGER, REAL, CHAR, STRING, BOOLEAN, DATE.
- `NamedType { type, name, span }` for a user-defined record type.
- `ArrayType { type, dimensions: [{ lower: Expression, upper: Expression }], elementType: TypeNode, span }`.

The parser preserves declaration order. It does not resolve whether a NamedType exists or whether bounds evaluate to integers; those are semantic-analysis responsibilities.

## 4. Statements

```js
AssignmentStatement { type, target: Assignable, value: Expression, span }
InputStatement      { type, target: Assignable, span }
OutputStatement     { type, values: Expression[], span }
IfStatement         { type, condition, thenBody: Statement[], elseBody: Statement[], span }
CaseStatement       { type, selector: Identifier, branches: CaseBranch[], otherwiseBody: Statement[] | null, span }
CaseBranch          { type, values: CaseValue[], body: Statement[], span }
CaseValue           { type, lower: Literal, upper: Literal | null, span }
ForStatement        { type, variable, start, end, step: Expression | null, body, nextIdentifier, span }
RepeatStatement     { type, body, condition, span }
WhileStatement      { type, condition, body, span }
ProcedureCall       { type, name, arguments: Expression[], span }
ReturnStatement     { type, value: Expression, span }
OpenFileStatement   { type, file: FileIdentifier, mode: "READ" | "WRITE" | "APPEND", span }
ReadFileStatement   { type, file: FileIdentifier, target: Assignable, span }
WriteFileStatement  { type, file: FileIdentifier, value: Expression, span }
CloseFileStatement  { type, file: FileIdentifier, span }
```

`FileIdentifier` is either a string literal node or an identifier node. The parser does not resolve a variable's type.

## 5. Expressions

```js
Literal             { type, literalType, value, raw, span }
Identifier          { type, name, span }
ArrayAccess         { type, target: Assignable, indices: Expression[], span }
FieldAccess         { type, target: Assignable, field: Identifier, span }
FunctionCall        { type, name, arguments: Expression[], span }
ParenthesizedExpression { type, expression: Expression, span }
UnaryExpression     { type, operator: "-", operand: Expression, span }
BinaryExpression    { type, operator, left: Expression, right: Expression, span }
```

Binary operators retain their original normalized operator spelling. The AST shape must reflect the precedence and associativity in the grammar. Chained relational comparisons without parentheses are rejected.

## 6. Parser/semantic boundary

Parser responsibilities:
- Token structure, grammar productions, block terminators, comma/colon/bracket/parenthesis placement.
- AST node types, source spans, precedence and associativity.
- Syntax errors with exact source locations.

Semantic analyser responsibilities:
- Declared identifiers and record types, scopes, type compatibility, bounds and dimensions.
- CASE selector/range type compatibility and range ordering.
- FOR integer control/bounds/STEP, matching NEXT identifier and non-zero STEP.
- Routine parameter counts/types, BYVAL/BYREF rules, function return completeness.
- File identifier type and file lifecycle.
- Numeric limits and built-in signatures.

Do not put semantic checks into parser code merely to make a syntax test pass.

## 7. First implementation slices

1. Initial parser now includes token cursor, source spans, diagnostics, program parsing, declarations/types/arrays/records, statements, IF/CASE/loops, procedures/functions, file statements and expression precedence.
2. Standalone expression and expression-list APIs support learning snippets that are not complete programs.
3. Parser regression suite currently contains 46 executable tests; all pass.
4. Remaining work is broader production-level negative testing, AST-shape/source-span expansion, semantic analyser, interpreter, runtime tests and UI integration.
5. Run all 31 end-to-end vectors through the complete interpreter once it exists; parser-only checks cannot verify outputs.

Each slice must include executable positive and negative tests before moving to the next. This document is a contract, not evidence that any parser feature has been implemented.


## Line continuation

The lexer suppresses physical line breaks after an operator, a comma, or the continuation keywords TO, STEP and RETURNS. This allows a statement/expression to continue onto the next physical line without requiring parentheses. A line break after a completed statement remains a NEWLINE token. This is a targeted readability rule; it must be tested against Cambridge examples and must not merge independent statements.


The parser rejects more than two array dimensions and more than two indices in one array subscript. This is deliberate AS Paper 2 scope enforcement, not a generic parser limitation.
