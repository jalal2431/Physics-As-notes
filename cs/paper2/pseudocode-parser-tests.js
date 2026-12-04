var PseudocodeParserTests = (function () {
  "use strict";

  function run(PseudocodeParser) {
    var results = [];
    function test(name, fn) {
      try {
        var value = fn();
        results.push({ name: name, pass: value === true, detail: value === true ? "" : String(value) });
      } catch (error) {
        results.push({ name: name, pass: false, detail: error.message });
      }
    }
    function parsed(source, options) {
      var result = PseudocodeParser.parse(source, options);
      return result.ast && result.diagnostics.length === 0 ? result.ast : result;
    }
    function rejected(source, messagePart) {
      var result = PseudocodeParser.parse(source);
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf(messagePart) !== -1 &&
        result.diagnostics[0].line >= 1 && result.diagnostics[0].column >= 1;
    }
    function firstStatement(source) {
      var ast = parsed(source);
      return ast && ast.body ? ast.body[0] : null;
    }

    test("empty program is valid", function () {
      var ast = parsed("");
      return ast.type === "Program" && ast.body.length === 0;
    });

    test("variable declaration and scalar type", function () {
      var node = firstStatement("DECLARE Total : INTEGER");
      return node.type === "VariableDeclaration" && node.name === "Total" &&
        node.dataType.type === "ScalarType" && node.dataType.name === "INTEGER";
    });

    test("constant declaration accepts negative REAL literal", function () {
      var node = firstStatement("CONSTANT Rate = -3.5");
      return node.type === "ConstantDeclaration" && node.value.literalType === "REAL" &&
        node.value.value === -3.5;
    });

    test("constant declaration rejects expression value", function () {
      return rejected("CONSTANT Bad = 2 + 3", "single literal");
    });

    test("array type supports one and two dimensions", function () {
      var node = firstStatement("DECLARE Grid : ARRAY[0:2, 1:3] OF INTEGER");
      return node.dataType.type === "ArrayType" && node.dataType.dimensions.length === 2 &&
        node.dataType.elementType.name === "INTEGER";
    });

    test("array element type cannot be a nested ARRAY", function () {
      return rejected("DECLARE A : ARRAY[1:2] OF ARRAY[1:2] OF INTEGER", "Expected a scalar or record type");
    });

    test("three-dimensional arrays are rejected for AS Paper 2", function () {
      return rejected("DECLARE A : ARRAY[1:2, 1:2, 1:2] OF INTEGER", "Only one-dimensional and two-dimensional");
    });

    test("record type and fields", function () {
      var ast = parsed("TYPE Student\nDECLARE Name : STRING\nDECLARE Score : INTEGER\nENDTYPE");
      return ast.body[0].type === "RecordTypeDeclaration" &&
        ast.body[0].fields.length === 2 && ast.body[0].fields[1].name === "Score";
    });

    test("procedure parameters inherit BYREF and BYVAL modes", function () {
      var node = firstStatement("PROCEDURE P(BYREF A : INTEGER, B : INTEGER, BYVAL C : INTEGER, D : INTEGER)\nA ← B\nENDPROCEDURE");
      return node.type === "ProcedureDeclaration" &&
        node.parameters.map(function (p) { return p.mode; }).join(",") === "BYREF,BYREF,BYVAL,BYVAL";
    });

    test("function definition and RETURN statement", function () {
      var node = firstStatement("FUNCTION Square(N : INTEGER) RETURNS INTEGER\nRETURN N * N\nENDFUNCTION");
      return node.type === "FunctionDeclaration" && node.returnType.name === "INTEGER" &&
        node.body[0].type === "ReturnStatement";
    });

    test("empty procedure body is rejected", function () {
      return rejected("PROCEDURE P()\nENDPROCEDURE", "body must contain");
    });

    test("assignment parses target and expression", function () {
      var node = firstStatement("A ← A + B * C");
      return node.type === "AssignmentStatement" && node.value.operator === "+" &&
        node.value.right.operator === "*";
    });

    test("INPUT accepts a record field target", function () {
      var node = firstStatement("INPUT Student.Score");
      return node.type === "InputStatement" && node.target.type === "FieldAccess" &&
        node.target.field === "Score";
    });

    test("OUTPUT parses comma-separated expressions", function () {
      var node = firstStatement("OUTPUT A, B + 1, \"done\"");
      return node.type === "OutputStatement" && node.values.length === 3;
    });

    test("IF with nested IF and ELSE parses", function () {
      var node = firstStatement("IF A > 0 THEN\nIF B > 0 THEN\nOUTPUT A\nELSE\nOUTPUT B\nENDIF\nELSE\nOUTPUT 0\nENDIF");
      return node.type === "IfStatement" && node.thenBody[0].type === "IfStatement" &&
        node.elseBody.length === 1;
    });

    test("CASE supports same-line statements, ranges and OTHERWISE", function () {
      var node = firstStatement("CASE OF Move\n1 TO 3: OUTPUT 1\n4: OUTPUT 2\nOTHERWISE: OUTPUT 0\nENDCASE");
      return node.type === "CaseStatement" && node.branches.length === 2 &&
        node.branches[0].values[0].upper.value === 3 &&
        node.otherwiseBody.length === 1;
    });

    test("CASE empty branch is rejected", function () {
      return rejected("CASE OF X\n1:\n2: OUTPUT 2\nENDCASE", "Expected a statement");
    });

    test("FOR loop parses inclusive bounds and STEP", function () {
      var node = firstStatement("FOR I ← 3 TO 1 STEP -1\nOUTPUT I\nNEXT I");
      return node.type === "ForStatement" && node.variable === "I" &&
        node.step.type === "UnaryExpression" && node.nextIdentifier === "I";
    });

    test("REPEAT loop parses post-condition", function () {
      var node = firstStatement("REPEAT\nOUTPUT 1\nUNTIL Done = TRUE");
      return node.type === "RepeatStatement" && node.body.length === 1 &&
        node.condition.operator === "=";
    });

    test("WHILE loop parses pre-condition", function () {
      var node = firstStatement("WHILE Ready\nOUTPUT 1\nENDWHILE");
      return node.type === "WhileStatement" && node.body.length === 1;
    });

    test("text-file operations parse literal and variable file identifiers", function () {
      var ast = parsed("OPENFILE \"in.txt\" FOR READ\nREADFILE \"in.txt\", Line\nCLOSEFILE FileName");
      return ast.body.length === 3 && ast.body[0].type === "OpenFileStatement" &&
        ast.body[1].type === "ReadFileStatement" && ast.body[2].file.name === "FileName";
    });

    test("function call is an expression, not a procedure statement", function () {
      var node = firstStatement("OUTPUT MID(Text, 2, 3)");
      return node.values[0].type === "FunctionCall" && node.values[0].arguments.length === 3;
    });

    test("array of records supports chained field access", function () {
      var node = firstStatement("OUTPUT Students[Index].Score");
      return node.values[0].type === "FieldAccess" &&
        node.values[0].target.type === "ArrayAccess";
    });

    test("multiplication has higher precedence than addition", function () {
      var value = firstStatement("A ← A + B * C").value;
      return value.operator === "+" && value.right.operator === "*";
    });

    test("parentheses override precedence", function () {
      var value = firstStatement("A ← (A + B) * C").value;
      return value.operator === "*" && value.left.type === "ParenthesizedExpression" &&
        value.left.expression.operator === "+";
    });

    test("subtraction is left associative", function () {
      var value = firstStatement("A ← A - B - C").value;
      return value.operator === "-" && value.left.operator === "-" &&
        value.left.left.name === "A";
    });

    test("DIV and MOD are left associative at multiplicative precedence", function () {
      var value = firstStatement("A ← A DIV B MOD C").value;
      return value.operator === "MOD" && value.left.operator === "DIV";
    });

    test("NOT applies to a relational expression before AND", function () {
      var value = firstStatement("A ← NOT A = B AND C").value;
      return value.operator === "AND" && value.left.operator === "NOT" &&
        value.left.operand.operator === "=";
    });

    test("AND has higher precedence than OR", function () {
      var value = firstStatement("A ← A OR B AND C").value;
      return value.operator === "OR" && value.right.operator === "AND";
    });

    test("chained relational comparisons are rejected", function () {
      return rejected("A ← A < B < C", "Chained relational");
    });

    test("parseExpressionList accepts multiple standalone examples", function () {
      var result = PseudocodeParser.parseExpressionList("Total + Price\nNumberOfHours * HourlyRate\nMark >= PassMark");
      return result.ast && result.ast.type === "ExpressionList" &&
        result.ast.expressions.length === 3 &&
        result.ast.expressions[1].operator === "*";
    });

    test("parseExpressionList rejects adjacent expressions without a line break", function () {
      var result = PseudocodeParser.parseExpressionList("A + B C + D");
      return result.ast === null && result.diagnostics.length === 1;
    });

    test("parseExpression accepts a standalone Boolean condition", function () {
      var result = PseudocodeParser.parseExpression("Mark >= 50 AND Attendance >= 80");
      return result.ast && result.ast.type === "BinaryExpression" &&
        result.ast.operator === "AND" && result.diagnostics.length === 0;
    });

    test("parseExpression accepts a standalone field access", function () {
      var result = PseudocodeParser.parseExpression("RecordIdentifier.FieldName");
      return result.ast && result.ast.type === "FieldAccess" && result.ast.field === "FieldName";
    });

    test("parseExpression accepts a standalone built-in call", function () {
      var result = PseudocodeParser.parseExpression("EOF(\"Students.txt\")");
      return result.ast && result.ast.type === "FunctionCall" && result.ast.name === "EOF";
    });

    test("IF condition may continue after a trailing operator", function () {
      var result = PseudocodeParser.parse("IF IsRegistered = TRUE AND\nYearGroup >= 10 THEN\nOUTPUT 1\nENDIF");
      return result.ast && result.ast.body[0].condition.operator === "AND";
    });

    test("missing right operand is rejected with source location", function () {
      return rejected("A ← A +", "Expected an expression");
    });

    test("unclosed parenthesis is rejected", function () {
      return rejected("A ← (A + B", "Expected ')'");
    });

    test("DATE format option is passed through to lexer", function () {
      var ast = parsed("DECLARE D : DATE\nD ← 2026-12-04", { dateFormat: "yyyy-mm-dd" });
      return ast.body[1].value.literalType === "DATE";
    });

    test("invalid DATE calendar value becomes a lexical diagnostic", function () {
      var result = PseudocodeParser.parse("D ← 31/02/2026");
      return result.ast === null && result.diagnostics[0].code === "LEX_ERROR";
    });

    test("source spans are one-based and end-exclusive", function () {
      var node = firstStatement("A ← 1 + 2");
      return node.span.start.line === 1 && node.span.start.column === 1 &&
        node.span.end.line === 1 && node.span.end.column === 10 &&
        node.value.span.start.column === 5 && node.value.span.end.column === 10;
    });

    test("array slice assignment is rejected", function () {
      return rejected("A[1 TO 5] ← 0", "Expected ']'");
    });

    test("procedure call uses CALL statement", function () {
      var node = firstStatement("CALL Update(A, B)");
      return node.type === "ProcedureCall" && node.arguments.length === 2;
    });

    test("function call with trailing comma is rejected", function () {
      return rejected("OUTPUT F(A,)", "cannot end with a comma");
    });

    test("OUTPUT with trailing comma is rejected", function () {
      return rejected("OUTPUT A,", "Expected an expression");
    });

    test("block terminator must be on a separate line", function () {
      return rejected("IF A THEN\nOUTPUT A ENDIF", "line break before the block terminator");
    });

    test("ENDCASE must follow a branch on a new line", function () {
      return rejected("CASE OF A\n1: OUTPUT 1 ENDCASE", "line break before the next CASE branch");
    });

    test("missing ENDIF is rejected", function () {
      return rejected("IF A THEN\nOUTPUT A", "Expected keyword ENDIF");
    });

    test("missing NEXT is rejected", function () {
      return rejected("FOR I ← 1 TO 2\nOUTPUT I", "Expected keyword NEXT");
    });

    return {
      total: results.length,
      passed: results.filter(function (x) { return x.pass; }).length,
      failed: results.filter(function (x) { return !x.pass; }),
      results: results
    };
  }

  return { run: run };
}());

      var ast = parsed("TYPE Student\nDECLARE Name : STRING\nDECLARE Score : INTEGER\nENDTYPE");
      return ast.body[0].type === "RecordTypeDeclaration" &&
        ast.body[0].fields.length === 2 && ast.body[0].fields[1].name === "Score";
    });

    test("procedure parameters inherit BYREF and BYVAL modes", function () {
      var node = firstStatement("PROCEDURE P(BYREF A : INTEGER, B : INTEGER, BYVAL C : INTEGER, D : INTEGER)\nA ← B\nENDPROCEDURE");
      return node.type === "ProcedureDeclaration" &&
        node.parameters.map(function (p) { return p.mode; }).join(",") === "BYREF,BYREF,BYVAL,BYVAL";
    });

    test("function definition and RETURN statement", function () {
      var node = firstStatement("FUNCTION Square(N : INTEGER) RETURNS INTEGER\nRETURN N * N\nENDFUNCTION");
      return node.type === "FunctionDeclaration" && node.returnType.name === "INTEGER" &&
        node.body[0].type === "ReturnStatement";
    });

    test("empty procedure body is rejected", function () {
      return rejected("PROCEDURE P()\nENDPROCEDURE", "body must contain");
    });

    test("assignment parses target and expression", function () {
      var node = firstStatement("A ← A + B * C");
      return node.type === "AssignmentStatement" && node.value.operator === "+" &&
        node.value.right.operator === "*";
    });

    test("INPUT accepts a record field target", function () {
      var node = firstStatement("INPUT Student.Score");
      return node.type === "InputStatement" && node.target.type === "FieldAccess" &&
        node.target.field === "Score";
    });

    test("OUTPUT parses comma-separated expressions", function () {
      var node = firstStatement("OUTPUT A, B + 1, \"done\"");
      return node.type === "OutputStatement" && node.values.length === 3;
    });

    test("IF with nested IF and ELSE parses", function () {
      var node = firstStatement("IF A > 0 THEN\nIF B > 0 THEN\nOUTPUT A\nELSE\nOUTPUT B\nENDIF\nELSE\nOUTPUT 0\nENDIF");
      return node.type === "IfStatement" && node.thenBody[0].type === "IfStatement" &&
        node.elseBody.length === 1;
    });

    test("CASE supports same-line statements, ranges and OTHERWISE", function () {
      var node = firstStatement("CASE OF Move\n1 TO 3: OUTPUT 1\n4: OUTPUT 2\nOTHERWISE: OUTPUT 0\nENDCASE");
      return node.type === "CaseStatement" && node.branches.length === 2 &&
        node.branches[0].values[0].upper.value === 3 &&
        node.otherwiseBody.length === 1;
    });

    test("CASE empty branch is rejected", function () {
      return rejected("CASE OF X\n1:\n2: OUTPUT 2\nENDCASE", "Expected a statement");
    });

    test("FOR loop parses inclusive bounds and STEP", function () {
      var node = firstStatement("FOR I ← 3 TO 1 STEP -1\nOUTPUT I\nNEXT I");
      return node.type === "ForStatement" && node.variable === "I" &&
        node.step.type === "UnaryExpression" && node.nextIdentifier === "I";
    });

    test("REPEAT loop parses post-condition", function () {
      var node = firstStatement("REPEAT\nOUTPUT 1\nUNTIL Done = TRUE");
      return node.type === "RepeatStatement" && node.body.length === 1 &&
        node.condition.operator === "=";
    });

    test("WHILE loop parses pre-condition", function () {
      var node = firstStatement("WHILE Ready\nOUTPUT 1\nENDWHILE");
      return node.type === "WhileStatement" && node.body.length === 1;
    });

    test("text-file operations parse literal and variable file identifiers", function () {
      var ast = parsed("OPENFILE \"in.txt\" FOR READ\nREADFILE \"in.txt\", Line\nCLOSEFILE FileName");
      return ast.body.length === 3 && ast.body[0].type === "OpenFileStatement" &&
        ast.body[1].type === "ReadFileStatement" && ast.body[2].file.name === "FileName";
    });

    test("function call is an expression, not a procedure statement", function () {
      var node = firstStatement("OUTPUT MID(Text, 2, 3)");
      return node.values[0].type === "FunctionCall" && node.values[0].arguments.length === 3;
    });

    test("array of records supports chained field access", function () {
      var node = firstStatement("OUTPUT Students[Index].Score");
      return node.values[0].type === "FieldAccess" &&
        node.values[0].target.type === "ArrayAccess";
    });

    test("multiplication has higher precedence than addition", function () {
      var value = firstStatement("A ← A + B * C").value;
      return value.operator === "+" && value.right.operator === "*";
    });

    test("parentheses override precedence", function () {
      var value = firstStatement("A ← (A + B) * C").value;
      return value.operator === "*" && value.left.type === "ParenthesizedExpression" &&
        value.left.expression.operator === "+";
    });

    test("subtraction is left associative", function () {
      var value = firstStatement("A ← A - B - C").value;
      return value.operator === "-" && value.left.operator === "-" &&
        value.left.left.name === "A";
    });

    test("DIV and MOD are left associative at multiplicative precedence", function () {
      var value = firstStatement("A ← A DIV B MOD C").value;
      return value.operator === "MOD" && value.left.operator === "DIV";
    });

    test("NOT applies to a relational expression before AND", function () {
      var value = firstStatement("A ← NOT A = B AND C").value;
      return value.operator === "AND" && value.left.operator === "NOT" &&
        value.left.operand.operator === "=";
    });

    test("AND has higher precedence than OR", function () {
      var value = firstStatement("A ← A OR B AND C").value;
      return value.operator === "OR" && value.right.operator === "AND";
    });

    test("chained relational comparisons are rejected", function () {
      return rejected("A ← A < B < C", "Chained relational");
    });

    test("parseExpressionList accepts multiple standalone examples", function () {
      var result = PseudocodeParser.parseExpressionList("Total + Price\nNumberOfHours * HourlyRate\nMark >= PassMark");
      return result.ast && result.ast.type === "ExpressionList" &&
        result.ast.expressions.length === 3 &&
        result.ast.expressions[1].operator === "*";
    });

    test("parseExpressionList rejects adjacent expressions without a line break", function () {
      var result = PseudocodeParser.parseExpressionList("A + B C + D");
      return result.ast === null && result.diagnostics.length === 1;
    });

    test("parseExpression accepts a standalone Boolean condition", function () {
      var result = PseudocodeParser.parseExpression("Mark >= 50 AND Attendance >= 80");
      return result.ast && result.ast.type === "BinaryExpression" &&
        result.ast.operator === "AND" && result.diagnostics.length === 0;
    });

    test("parseExpression accepts a standalone field access", function () {
      var result = PseudocodeParser.parseExpression("RecordIdentifier.FieldName");
      return result.ast && result.ast.type === "FieldAccess" && result.ast.field === "FieldName";
    });

    test("parseExpression accepts a standalone built-in call", function () {
      var result = PseudocodeParser.parseExpression("EOF(\"Students.txt\")");
      return result.ast && result.ast.type === "FunctionCall" && result.ast.name === "EOF";
    });

    test("IF condition may continue after a trailing operator", function () {
      var result = PseudocodeParser.parse("IF IsRegistered = TRUE AND\nYearGroup >= 10 THEN\nOUTPUT 1\nENDIF");
      return result.ast && result.ast.body[0].condition.operator === "AND";
    });

    test("missing right operand is rejected with source location", function () {
      return rejected("A ← A +", "Expected an expression");
    });

    test("unclosed parenthesis is rejected", function () {
      return rejected("A ← (A + B", "Expected ')'");
    });

    test("DATE format option is passed through to lexer", function () {
      var ast = parsed("DECLARE D : DATE\nD ← 2026-12-04", { dateFormat: "yyyy-mm-dd" });
      return ast.body[1].value.literalType === "DATE";
    });

    test("invalid DATE calendar value becomes a lexical diagnostic", function () {
      var result = PseudocodeParser.parse("D ← 31/02/2026");
      return result.ast === null && result.diagnostics[0].code === "LEX_ERROR";
    });

    test("source spans are one-based and end-exclusive", function () {
      var node = firstStatement("A ← 1 + 2");
      return node.span.start.line === 1 && node.span.start.column === 1 &&
        node.span.end.line === 1 && node.span.end.column === 10 &&
        node.value.span.start.column === 5 && node.value.span.end.column === 10;
    });

    test("array slice assignment is rejected", function () {
      return rejected("A[1 TO 5] ← 0", "Expected ']'");
    });

    test("procedure call uses CALL statement", function () {
      var node = firstStatement("CALL Update(A, B)");
      return node.type === "ProcedureCall" && node.arguments.length === 2;
    });

    test("function call with trailing comma is rejected", function () {
      return rejected("OUTPUT F(A,)", "cannot end with a comma");
    });

    test("OUTPUT with trailing comma is rejected", function () {
      return rejected("OUTPUT A,", "Expected an expression");
    });

    test("block terminator must be on a separate line", function () {
      return rejected("IF A THEN\nOUTPUT A ENDIF", "line break before the block terminator");
    });

    test("ENDCASE must follow a branch on a new line", function () {
      return rejected("CASE OF A\n1: OUTPUT 1 ENDCASE", "line break before the next CASE branch");
    });

    test("missing ENDIF is rejected", function () {
      return rejected("IF A THEN\nOUTPUT A", "Expected keyword ENDIF");
    });

    test("missing NEXT is rejected", function () {
      return rejected("FOR I ← 1 TO 2\nOUTPUT I", "Expected keyword NEXT");
    });

    return {
      total: results.length,
      passed: results.filter(function (x) { return x.pass; }).length,
      failed: results.filter(function (x) { return !x.pass; }),
      results: results
    };
  }

  return { run: run };
}());
