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

    test("all six scalar data types parse in declarations", function () {
      var ast = parsed("DECLARE A : INTEGER\nDECLARE B : REAL\nDECLARE C : CHAR\nDECLARE D : STRING\nDECLARE E : BOOLEAN\nDECLARE F : DATE");
      return ast.body.length === 6 && ast.body.map(function (n) { return n.dataType.name; }).join(",") === "INTEGER,REAL,CHAR,STRING,BOOLEAN,DATE";
    });

    test("constant declaration accepts negative REAL literal", function () {
      var node = firstStatement("CONSTANT Rate = -3.5");
      return node.type === "ConstantDeclaration" && node.value.literalType === "REAL" &&
        node.value.value === -3.5;
    });

    test("constant declaration accepts negative INTEGER literal", function () {
      var node = firstStatement("CONSTANT Offset = -7");
      return node.type === "ConstantDeclaration" && node.value.literalType === "INTEGER" &&
        node.value.value === -7 && node.value.raw === "-7";
    });

    test("constant declarations accept STRING BOOLEAN CHAR and DATE literals", function () {
      var ast = parsed("CONSTANT A = \"text\"\nCONSTANT B = TRUE\nCONSTANT C = 'Q'\nCONSTANT D = 04/12/2026");
      return ast.body.length === 4 &&
        ast.body.map(function (n) { return n.value.literalType; }).join(",") === "STRING,BOOLEAN,CHAR,DATE";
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

    test("three-index array access is rejected for AS Paper 2", function () {
      return rejected("OUTPUT A[1, 2, 3]", "Only one-dimensional and two-dimensional array subscripts");
    });

    test("array bounds may use expressions and identifiers", function () {
      var node = firstStatement("DECLARE A : ARRAY[LowerBound:UpperBound + 1] OF INTEGER");
      return node.dataType.type === "ArrayType" &&
        node.dataType.dimensions[0].lower.name === "LowerBound" &&
        node.dataType.dimensions[0].upper.operator === "+";
    });

    test("two-dimensional array access parses two indices", function () {
      var node = firstStatement("OUTPUT Grid[Row, Column]");
      return node.values[0].type === "ArrayAccess" && node.values[0].indices.length === 2;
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

    test("function return type may continue after RETURNS", function () {
      var node = firstStatement("FUNCTION F() RETURNS\nINTEGER\nRETURN 1\nENDFUNCTION");
      return node.type === "FunctionDeclaration" && node.returnType.name === "INTEGER";
    });

    test("function definition and RETURN statement", function () {
      var node = firstStatement("FUNCTION Square(N : INTEGER) RETURNS INTEGER\nRETURN N * N\nENDFUNCTION");
      return node.type === "FunctionDeclaration" && node.returnType.name === "INTEGER" &&
        node.body[0].type === "ReturnStatement";
    });

    test("empty function body is rejected", function () {
      return rejected("FUNCTION F() RETURNS INTEGER\nENDFUNCTION", "body must contain");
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
        node.target.field.name === "Score";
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
      return node.type === "CaseStatement" && node.selector.type === "Identifier" && node.branches.length === 2 &&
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

    test("zero-argument procedure call parses", function () {
      var node = firstStatement("CALL Refresh()");
      return node.type === "ProcedureCall" && node.arguments.length === 0;
    });

    test("WRITEFILE parses a string file identifier and expression", function () {
      var node = firstStatement("WRITEFILE \"out.txt\", LineOfText");
      return node.type === "WriteFileStatement" &&
        node.file.literalType === "STRING" && node.value.name === "LineOfText";
    });

    test("invalid OPENFILE mode is rejected", function () {
      return rejected("OPENFILE FileName FOR RANDOM", "Expected READ, WRITE or APPEND");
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
      return result.ast && result.ast.type === "FieldAccess" && result.ast.field.name === "FieldName";
    });

    test("parseExpression accepts a standalone built-in call", function () {
      var result = PseudocodeParser.parseExpression("EOF(\"Students.txt\")");
      return result.ast && result.ast.type === "FunctionCall" && result.ast.name === "EOF";
    });

    test("IF condition may continue after a trailing operator", function () {
      var result = PseudocodeParser.parse("IF IsRegistered = TRUE AND\nYearGroup >= 10 THEN\nOUTPUT 1\nENDIF");
      return result.ast && result.ast.body[0].condition.operator === "AND";
    });

    test("assignment expression may continue after the assignment operator", function () {
      var ast = parsed("DECLARE Total : INTEGER\nTotal ←\n7");
      var node = ast && ast.body[1];
      return node && node.type === "AssignmentStatement" &&
        node.value.type === "Literal" && node.value.value === 7;
    });

    test("multiline array bounds parse inside square brackets", function () {
      var node = firstStatement("DECLARE Grid : ARRAY[\n1:2,\n1:3\n] OF INTEGER");
      return node && node.dataType.type === "ArrayType" &&
        node.dataType.dimensions.length === 2;
    });

    test("multiline procedure parameters parse inside parentheses", function () {
      var ast = parsed("PROCEDURE Add(\nA : INTEGER,\nB : INTEGER\n)\nOUTPUT A + B\nENDPROCEDURE");
      return ast && ast.body[0].type === "ProcedureDeclaration" &&
        ast.body[0].parameters.length === 2;
    });

    test("multiline built-in function arguments parse inside parentheses", function () {
      var node = firstStatement("OUTPUT MID(\n\"abcdef\",\n2,\n3\n)");
      return node && node.values[0].type === "FunctionCall" &&
        node.values[0].name === "MID" && node.values[0].arguments.length === 3;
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

    test("guide-style zero-argument CALL without parentheses parses", function () {
      var statement = firstStatement("CALL Beep");
      return statement && statement.type === "ProcedureCall" &&
        statement.name === "Beep" && statement.arguments.length === 0;
    });

    test("Cambridge guide CASE example with CALL Beep parses verbatim", function () {
      var source = "INPUT Move\nCASE OF Move\n    'W' : Position ← Position - 10\n    'S' : Position ← Position + 10\n    'A' : Position ← Position - 1\n    'D' : Position ← Position + 1\n    OTHERWISE : CALL Beep\nENDCASE";
      var result = PseudocodeParser.parse(source);
      return !!result.ast && result.diagnostics.length === 0;
    });

    test("Cambridge guide text-file example parses verbatim", function () {
      var source = "DECLARE LineOfText : STRING\nOPENFILE \"FileA.txt\" FOR READ\nOPENFILE \"FileB.txt\" FOR WRITE\nWHILE NOT EOF(\"FileA.txt\")\n    READFILE \"FileA.txt\", LineOfText\n    IF LineOfText = \"\" THEN\n        WRITEFILE \"FileB.txt\", \"------------------------------\"\n    ELSE\n        WRITEFILE \"FileB.txt\", LineOfText\n    ENDIF\nENDWHILE\nCLOSEFILE \"FileA.txt\"\nCLOSEFILE \"FileB.txt\"";
      var result = PseudocodeParser.parse(source);
      return !!result.ast && result.diagnostics.length === 0;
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

    test("FOR accepts NEXT without repeating the identifier", function () {
      var node = firstStatement("FOR I ← 1 TO 3\nOUTPUT I\nNEXT");
      return node && node.type === "ForStatement" && node.variable === "I" &&
        node.nextIdentifier === null;
    });

    test("mismatched NEXT identifier is preserved for semantic diagnostics", function () {
      var node = firstStatement("FOR I ← 1 TO 3\nOUTPUT I\nNEXT J");
      return node && node.type === "ForStatement" && node.variable === "I" &&
        node.nextIdentifier === "J";
    });

    test("unary minus parses in a general expression", function () {
      var result = PseudocodeParser.parseExpression("-A");
      return result.ast && result.ast.type === "UnaryExpression" &&
        result.ast.operator === "-" && result.diagnostics.length === 0;
    });

    test("empty parenthesised expression is rejected", function () {
      var result = PseudocodeParser.parseExpression("()");
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf("Expected an expression") !== -1;
    });

    test("procedure parameter list rejects a trailing comma", function () {
      return rejected("PROCEDURE P(A : INTEGER,)\nOUTPUT A\nENDPROCEDURE",
        "A parameter list cannot end with a comma");
    });

    test("CASE selector must be an identifier", function () {
      return rejected("CASE OF A + 1\n1 : OUTPUT \"one\"\nENDCASE", "Expected a line break between statements");
    });

    test("OTHERWISE must be the final CASE branch", function () {
      return rejected("CASE OF A\n1 : OUTPUT \"one\"\nOTHERWISE : OUTPUT \"other\"\n2 : OUTPUT \"two\"\nENDCASE",
        "Expected a statement");
    });

    test("READFILE destination must be an assignable target", function () {
      return rejected("READFILE \"data.txt\", 123", "Expected identifier");
    });

    test("CLOSEFILE requires a file identifier", function () {
      return rejected("CLOSEFILE", "Expected identifier");
    });

    test("blank and comment-only lines separate statements", function () {
      var result = PseudocodeParser.parse("OUTPUT 1\n\n// middle comment\nOUTPUT 2");
      return !!result.ast && result.diagnostics.length === 0;
    });

    test("procedure parameter list rejects a leading comma", function () {
      return rejected("PROCEDURE P(, A : INTEGER)\nOUTPUT A\nENDPROCEDURE", "Expected identifier");
    });

    test("procedure parameter list rejects doubled commas", function () {
      return rejected("PROCEDURE P(A : INTEGER,, B : INTEGER)\nOUTPUT A\nENDPROCEDURE", "Expected identifier");
    });

    test("function argument list rejects doubled commas", function () {
      var result = PseudocodeParser.parseExpression("F(A,,B)");
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf("Expected an expression") !== -1;
    });

    test("function call result is not an assignment target", function () {
      return rejected("F() ← 1", "Expected operator ←");
    });

    test("field access requires a field identifier", function () {
      return rejected("OUTPUT Student.", "Expected identifier");
    });

    test("NOT without an operand is rejected", function () {
      var result = PseudocodeParser.parseExpression("NOT");
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf("Expected an expression") !== -1;
    });

    test("AND and OR without right operands are rejected", function () {
      return ["A AND", "A OR"].every(function (source) {
        var result = PseudocodeParser.parseExpression(source);
        return result.ast === null && result.diagnostics.length === 1 &&
          result.diagnostics[0].message.indexOf("Expected an expression") !== -1;
      });
    });

    test("additive operator without right operand is rejected", function () {
      var result = PseudocodeParser.parseExpression("A +");
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf("Expected an expression") !== -1;
    });

    test("parser passes task-stated uppercase DATE format to the lexer", function () {
      var result = PseudocodeParser.parse("D ← 04/12/2026", { dateFormat: "DD/MM/YYYY" });
      return !!result.ast && result.diagnostics.length === 0;
    });

    test("missing NEXT is rejected", function () {
      return rejected("FOR I ← 1 TO 2\nOUTPUT I", "Expected keyword NEXT");
    });

    test("unexpected top-level token is rejected with a source location", function () {
      return rejected("THEN", "Expected a statement");
    });

    test("array declaration missing OF is rejected", function () {
      return rejected("DECLARE A : ARRAY[1:3] INTEGER", "Expected keyword OF");
    });

    test("empty record type is rejected", function () {
      return rejected("TYPE R\nENDTYPE", "must declare at least one field");
    });

    test("IF missing THEN is rejected at the condition boundary", function () {
      return rejected("IF TRUE\nOUTPUT 1\nENDIF", "Expected keyword THEN");
    });

    test("duplicate ELSE branch is rejected", function () {
      return rejected("IF TRUE THEN\nOUTPUT 1\nELSE\nOUTPUT 2\nELSE\nOUTPUT 3\nENDIF", "Expected a statement");
    });

    test("REPEAT missing UNTIL is rejected", function () {
      return rejected("REPEAT\nOUTPUT 1", "Expected keyword UNTIL");
    });

    test("WHILE missing ENDWHILE is rejected", function () {
      return rejected("WHILE TRUE\nOUTPUT 1", "Expected keyword ENDWHILE");
    });

    test("OPENFILE missing FOR mode is rejected", function () {
      return rejected("OPENFILE \"a.txt\"", "Expected keyword FOR");
    });

    test("OPENFILE missing filename is rejected", function () {
      return rejected("OPENFILE FOR READ", "Expected identifier");
    });

    test("READFILE missing destination is rejected", function () {
      return rejected("READFILE \"a.txt\"", "Expected ','");
    });

    test("WRITEFILE missing data expression is rejected", function () {
      return rejected("WRITEFILE \"a.txt\",", "Expected an expression");
    });

    test("CASE missing ENDCASE is rejected", function () {
      return rejected("CASE OF X\n1: OUTPUT 1\n", "Expected a statement");
    });

    test("function header missing RETURNS is rejected", function () {
      return rejected("FUNCTION F() INTEGER\nRETURN 1\nENDFUNCTION", "Expected keyword RETURNS");
    });

    test("procedure parameter missing colon is rejected", function () {
      return rejected("PROCEDURE P(X INTEGER)\nOUTPUT X\nENDPROCEDURE", "Expected ':'");
    });

    test("INPUT missing target is rejected", function () {
      return rejected("INPUT", "Expected identifier");
    });

    test("OUTPUT missing expression is rejected", function () {
      return rejected("OUTPUT", "Expected an expression");
    });

    test("array declaration missing element type is rejected", function () {
      return rejected("DECLARE A : ARRAY[1:3] OF", "Expected a scalar or record type");
    });

    test("two-dimensional array element is an assignable target", function () {
      var ast = parsed("DECLARE Grid : ARRAY[1:3, 1:3] OF INTEGER\nDECLARE Row : INTEGER\nDECLARE Column : INTEGER\nGrid[Row, Column] ← 7");
      var assignment = ast.body[3];
      return assignment.type === "AssignmentStatement" &&
        assignment.target.type === "ArrayAccess" &&
        assignment.target.indices.length === 2;
    });

    test("array-of-record field is an assignable target", function () {
      var ast = parsed("TYPE Student\nDECLARE Score : INTEGER\nENDTYPE\nDECLARE Students : ARRAY[1:3] OF Student\nDECLARE I : INTEGER\nStudents[I].Score ← 10");
      var assignment = ast.body[3];
      return assignment.type === "AssignmentStatement" &&
        assignment.target.type === "FieldAccess" &&
        assignment.target.target.type === "ArrayAccess";
    });

    test("whole array and record variables parse as assignment targets", function () {
      var ast = parsed("TYPE R\nDECLARE X : INTEGER\nENDTYPE\nDECLARE A : ARRAY[1:3] OF INTEGER\nDECLARE B : ARRAY[1:3] OF INTEGER\nDECLARE C : R\nDECLARE D : R\nA ← B\nC ← D");
      return ast.body[5].target.type === "Identifier" &&
        ast.body[6].target.type === "Identifier";
    });

    test("procedure call rejects a leading argument comma", function () {
      return rejected("CALL P(, 1)", "Expected an expression");
    });

    test("procedure call rejects doubled argument commas", function () {
      return rejected("CALL P(1,,2)", "Expected an expression");
    });

    test("function call rejects a leading argument comma", function () {
      return rejected("OUTPUT F(, 1)", "Expected an expression");
    });

    test("RETURN without a value is rejected", function () {
      return rejected("RETURN", "Expected an expression");
    });

    test("blank and comment-only lines are accepted between IF clauses", function () {
      var source = "IF Ready THEN\nOUTPUT 1\n\n// between branches\nELSE\n// else body follows\nOUTPUT 0\n\nENDIF";
      var node = firstStatement(source);
      return node.type === "IfStatement" && node.thenBody.length === 1 &&
        node.elseBody.length === 1;
    });

    test("blank and comment-only lines are accepted between CASE branches", function () {
      var source = "CASE OF Choice\n1: OUTPUT 1\n\n// second branch\n2: OUTPUT 2\n\nOTHERWISE: OUTPUT 0\n\nENDCASE";
      var node = firstStatement(source);
      return node.type === "CaseStatement" && node.branches.length === 2 &&
        node.otherwiseBody.length === 1;
    });

    test("blank and comment-only lines are accepted before loop terminators", function () {
      var source = "FOR I ← 1 TO 2\nOUTPUT I\n\n// end of body\nNEXT I\nREPEAT\nOUTPUT 1\n\n// post condition\nUNTIL TRUE";
      var ast = parsed(source);
      return ast.body[0].type === "ForStatement" &&
        ast.body[1].type === "RepeatStatement";
    });

    test("CLOSEFILE accepts both literal and variable file identifiers", function () {
      var ast = parsed("CLOSEFILE \"records.txt\"\nCLOSEFILE FileName");
      return ast.body.length === 2 &&
        ast.body[0].type === "CloseFileStatement" &&
        ast.body[0].file.literalType === "STRING" &&
        ast.body[1].file.name === "FileName";
    });

    test("READFILE accepts array-element and record-field destinations", function () {
      var ast = parsed("READFILE \"data.txt\", Values[Index]\nREADFILE \"data.txt\", Student.Score");
      return ast.body[0].target.type === "ArrayAccess" &&
        ast.body[1].target.type === "FieldAccess";
    });

    test("NEXT identifier is optional and preserved when supplied", function () {
      var withName = firstStatement("FOR I ← 1 TO 3\nOUTPUT I\nNEXT I");
      var withoutName = firstStatement("FOR I ← 1 TO 3\nOUTPUT I\nNEXT");
      return withName.nextIdentifier === "I" && withoutName.nextIdentifier === null;
    });

    test("CASE branch accepts its first statement on the following line", function () {
      var node = firstStatement("CASE OF Choice\n1:\nOUTPUT 1\nENDCASE");
      return node.type === "CaseStatement" && node.branches[0].body.length === 1;
    });

    test("CASE OTHERWISE accepts its first statement on the following line", function () {
      var node = firstStatement("CASE OF Choice\n1: OUTPUT 1\nOTHERWISE:\nOUTPUT 0\nENDCASE");
      return node.type === "CaseStatement" && node.otherwiseBody.length === 1;
    });

    test("CASE branch accepts blank and comment lines after its label", function () {
      var node = firstStatement("CASE OF Choice\n1:\n\n// first body statement\nOUTPUT 1\nENDCASE");
      return node.type === "CaseStatement" && node.branches[0].body.length === 1;
    });

    test("CASE OTHERWISE accepts blank and comment lines after its label", function () {
      var node = firstStatement("CASE OF Choice\n1: OUTPUT 1\nOTHERWISE:\n\n// fallback body\nOUTPUT 0\nENDCASE");
      return node.type === "CaseStatement" && node.otherwiseBody.length === 1;
    });

    test("top-level dispatcher accepts mixed declarations routines and executable statements", function () {
      var ast = parsed("TYPE ScoreRecord\nDECLARE Value : INTEGER\nENDTYPE\nPROCEDURE Reset(ByVal Item : ScoreRecord)\nOUTPUT Item.Value\nENDPROCEDURE\nFUNCTION GetScore() RETURNS INTEGER\nRETURN 1\nENDFUNCTION\nDECLARE Current : ScoreRecord\nOUTPUT GetScore()");
      return ast.body.map(function (item) { return item.type; }).join(",") ===
        "RecordTypeDeclaration,ProcedureDeclaration,FunctionDeclaration,VariableDeclaration,OutputStatement";
    });

    test("type references resolve syntactically to declared record names in parameters and returns", function () {
      var ast = parsed("TYPE ResultType\nDECLARE Score : INTEGER\nENDTYPE\nPROCEDURE Store(Item : ResultType)\nOUTPUT Item.Score\nENDPROCEDURE\nFUNCTION Make() RETURNS ResultType\nDECLARE Local : ResultType\nRETURN Local\nENDFUNCTION");
      return ast.body[1].parameters[0].dataType.type === "NamedType" &&
        ast.body[1].parameters[0].dataType.name === "ResultType" &&
        ast.body[2].returnType.type === "NamedType" &&
        ast.body[2].returnType.name === "ResultType";
    });

    test("record declaration accepts multiple independently typed fields", function () {
      var ast = parsed("TYPE Student\nDECLARE Name : STRING\nDECLARE Age : INTEGER\nDECLARE Active : BOOLEAN\nENDTYPE");
      return ast.body[0].fields.length === 3 &&
        ast.body[0].fields.map(function (field) { return field.name; }).join(",") === "Name,Age,Active";
    });

    test("multiplication binds more tightly than addition", function () {
      var ast = PseudocodeParser.parseExpression("A + B * C").ast;
      return ast.type === "BinaryExpression" && ast.operator === "+" &&
        ast.right.type === "BinaryExpression" && ast.right.operator === "*";
    });

    test("standalone-expression subtraction is left associative", function () {
      var ast = PseudocodeParser.parseExpression("A - B - C").ast;
      return ast.operator === "-" && ast.left.type === "BinaryExpression" &&
        ast.left.operator === "-" && ast.right.name === "C";
    });

    test("NOT binds less tightly than a relational comparison", function () {
      var ast = PseudocodeParser.parseExpression("NOT A = B").ast;
      return ast.type === "UnaryExpression" && ast.operator === "NOT" &&
        ast.operand.type === "BinaryExpression" && ast.operand.operator === "=";
    });

    test("AND binds more tightly than OR", function () {
      var ast = PseudocodeParser.parseExpression("A OR B AND C").ast;
      return ast.operator === "OR" && ast.right.type === "BinaryExpression" &&
        ast.right.operator === "AND";
    });

    test("unparenthesised chained relational comparisons are rejected", function () {
      var result = PseudocodeParser.parseExpression("A < B < C");
      return result.ast === null && result.diagnostics.length === 1 &&
        result.diagnostics[0].message.indexOf("Chained relational comparisons") !== -1;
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
