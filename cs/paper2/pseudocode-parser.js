var PseudocodeParser = (function () {
  "use strict";

  function ParseError(message, token, code) {
    this.name = "PseudocodeParseError";
    this.code = code || "PARSE_UNEXPECTED_TOKEN";
    this.message = message;
    this.line = token && token.line ? token.line : 1;
    this.column = token && token.column ? token.column : 1;
  }
  ParseError.prototype = Object.create(Error.prototype);
  ParseError.prototype.constructor = ParseError;

  function Parser(tokens) {
    this.tokens = tokens;
    this.index = 0;
  }

  Parser.prototype.current = function () {
    return this.tokens[Math.min(this.index, this.tokens.length - 1)];
  };
  Parser.prototype.peek = function (offset) {
    return this.tokens[Math.min(this.index + (offset || 0), this.tokens.length - 1)];
  };
  Parser.prototype.is = function (type, value) {
    var token = this.current();
    return token.type === type && (value === undefined || token.value === value);
  };
  Parser.prototype.consume = function () {
    var token = this.current();
    if (token.type !== "EOF") this.index += 1;
    return token;
  };
  Parser.prototype.fail = function (message, code) {
    throw new ParseError(message, this.current(), code);
  };
  Parser.prototype.expect = function (type, value, description) {
    if (!this.is(type, value)) {
      this.fail("Expected " + (description || value || type) + " but found " + this.describe(this.current()));
    }
    return this.consume();
  };
  Parser.prototype.describe = function (token) {
    if (!token || token.type === "EOF") return "end of input";
    if (token.type === "NEWLINE") return "line break";
    return "'" + String(token.raw || token.value) + "'";
  };
  Parser.prototype.expectKeyword = function (value) {
    return this.expect("KEYWORD", value, "keyword " + value);
  };
  Parser.prototype.expectPunctuation = function (value) {
    return this.expect("PUNCTUATION", value, "'" + value + "'");
  };
  Parser.prototype.expectOperator = function (value) {
    return this.expect("OPERATOR", value, "operator " + value);
  };
  Parser.prototype.skipNewlines = function () {
    var count = 0;
    while (this.is("NEWLINE")) {
      this.consume();
      count += 1;
    }
    return count;
  };
  Parser.prototype.requireNewlines = function () {
    if (this.skipNewlines() === 0) this.fail("Expected a line break between statements");
  };
  Parser.prototype.node = function (type, fields, start, end) {
    var result = { type: type };
    Object.keys(fields || {}).forEach(function (key) { result[key] = fields[key]; });
    result.span = {
      start: { line: start.line, column: start.column },
      end: { line: end.endLine, column: end.endColumn }
    };
    return result;
  };
  Parser.prototype.finishNode = function (type, fields, start) {
    var end = this.tokens[Math.max(0, this.index - 1)] || start;
    return this.node(type, fields, start, end);
  };
  Parser.prototype.isStop = function (stopWords) {
    return this.is("EOF") || (this.is("KEYWORD") && stopWords.indexOf(this.current().value) !== -1);
  };

  Parser.prototype.parseProgram = function () {
    var start = this.current();
    var body = [];
    this.skipNewlines();
    while (!this.is("EOF")) {
      body.push(this.parseTopLevelItem());
      if (!this.is("EOF")) this.requireNewlines();
      this.skipNewlines();
    }
    var end = this.current();
    return this.node("Program", { body: body }, start, end);
  };

  Parser.prototype.parseTopLevelItem = function () {
    if (this.is("KEYWORD", "TYPE")) return this.parseRecordTypeDeclaration();
    if (this.is("KEYWORD", "PROCEDURE")) return this.parseProcedureDefinition();
    if (this.is("KEYWORD", "FUNCTION")) return this.parseFunctionDefinition();
    return this.parseStatement();
  };

  Parser.prototype.parseIdentifier = function () {
    return this.expect("IDENTIFIER", undefined, "identifier");
  };

  Parser.prototype.parseConstantLiteral = function () {
    var start = this.current();
    var negative = false;
    if (this.is("OPERATOR", "-")) {
      negative = true;
      this.consume();
    }
    var token = this.current();
    var literalType;
    if (token.type === "INTEGER_LITERAL") literalType = "INTEGER";
    else if (token.type === "REAL_LITERAL") literalType = "REAL";
    else if (token.type === "CHAR_LITERAL") literalType = "CHAR";
    else if (token.type === "STRING_LITERAL") literalType = "STRING";
    else if (token.type === "BOOLEAN_LITERAL") literalType = "BOOLEAN";
    else if (token.type === "DATE_LITERAL") literalType = "DATE";
    else this.fail("Expected a literal value");
    if (negative && literalType !== "INTEGER" && literalType !== "REAL") {
      this.fail("A minus sign can only precede an INTEGER or REAL literal");
    }
    this.consume();
    var value = negative ? -token.value : token.value;
    var raw = (negative ? "-" : "") + token.raw;
    return this.node("Literal", { literalType: literalType, value: value, raw: raw }, start, token);
  };

  Parser.prototype.parseConstantDeclaration = function () {
    var start = this.expectKeyword("CONSTANT");
    var name = this.parseIdentifier();
    this.expectOperator("=");
    var value = this.parseConstantLiteral();
    if (this.is("OPERATOR") && ["+", "-", "*", "/", "DIV", "MOD", "&", "=", "<>", "<", ">", "<=", ">="].indexOf(this.current().value) !== -1) {
      this.fail("A constant value must be a single literal; expressions are not allowed");
    }
    return this.finishNode("ConstantDeclaration", { name: name.value, value: value }, start);
  };

  Parser.prototype.parseVariableDeclaration = function () {
    var start = this.expectKeyword("DECLARE");
    var name = this.parseIdentifier();
    this.expectPunctuation(":");
    var dataType = this.parseTypeReference();
    return this.finishNode("VariableDeclaration", { name: name.value, dataType: dataType }, start);
  };

  Parser.prototype.parseTypeReference = function () {
    if (this.is("KEYWORD", "ARRAY")) return this.parseArrayType();
    var token = this.current();
    if (token.type === "KEYWORD" && ["INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN", "DATE"].indexOf(token.value) !== -1) {
      this.consume();
      return this.node("ScalarType", { name: token.value }, token, token);
    }
    if (token.type === "IDENTIFIER") {
      this.consume();
      return this.node("NamedType", { name: token.value }, token, token);
    }
    this.fail("Expected a data type");
  };

  Parser.prototype.parseArrayType = function () {
    var start = this.expectKeyword("ARRAY");
    this.expectPunctuation("[");
    var dimensions = [];
    var lower = this.parseExpression();
    this.expectPunctuation(":");
    var upper = this.parseExpression();
    dimensions.push({ lower: lower, upper: upper });
    if (this.is("PUNCTUATION", ",")) {
      this.consume();
      lower = this.parseExpression();
      this.expectPunctuation(":");
      upper = this.parseExpression();
      dimensions.push({ lower: lower, upper: upper });
      if (this.is("PUNCTUATION", ",")) this.fail("Only one-dimensional and two-dimensional arrays are supported in AS Paper 2");
    }
    this.expectPunctuation("]");
    this.skipNewlines();
    this.expectKeyword("OF");
    var elementType = this.parseArrayElementType();
    return this.finishNode("ArrayType", { dimensions: dimensions, elementType: elementType }, start);
  };

  Parser.prototype.parseArrayElementType = function () {
    var token = this.current();
    if (token.type === "KEYWORD" && ["INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN", "DATE"].indexOf(token.value) !== -1) {
      this.consume();
      return this.node("ScalarType", { name: token.value }, token, token);
    }
    if (token.type === "IDENTIFIER") {
      this.consume();
      return this.node("NamedType", { name: token.value }, token, token);
    }
    this.fail("Expected a scalar or record type for ARRAY elements");
  };

  Parser.prototype.parseRecordTypeDeclaration = function () {
    var start = this.expectKeyword("TYPE");
    var name = this.parseIdentifier();
    this.requireNewlines();
    var fields = [];
    this.skipNewlines();
    while (!this.is("KEYWORD", "ENDTYPE")) {
      if (this.is("EOF")) this.fail("Missing ENDTYPE for record declaration", "PARSE_UNCLOSED_RECORD");
      fields.push(this.parseVariableDeclaration());
      this.requireNewlines();
      this.skipNewlines();
    }
    if (fields.length === 0) this.fail("A record type must declare at least one field");
    this.expectKeyword("ENDTYPE");
    return this.finishNode("RecordTypeDeclaration", { name: name.value, fields: fields }, start);
  };

  Parser.prototype.parseParameterList = function () {
    var parameters = [];
    var currentMode = "BYVAL";
    if (this.is("PUNCTUATION", ")")) return parameters;
    do {
      var start = this.current();
      if (this.is("KEYWORD", "BYVAL") || this.is("KEYWORD", "BYREF")) currentMode = this.consume().value;
      var mode = currentMode;
      var name = this.parseIdentifier();
      this.expectPunctuation(":");
      var dataType = this.parseTypeReference();
      parameters.push(this.node("Parameter", { name: name.value, dataType: dataType, mode: mode }, start, this.tokens[this.index - 1]));
      if (!this.is("PUNCTUATION", ",")) break;
      this.consume();
      if (this.is("PUNCTUATION", ")")) this.fail("A parameter list cannot end with a comma");
    } while (true);
    return parameters;
  };

  Parser.prototype.parseProcedureDefinition = function () {
    var start = this.expectKeyword("PROCEDURE");
    var name = this.parseIdentifier();
    this.expectPunctuation("(");
    var parameters = this.parseParameterList();
    this.expectPunctuation(")");
    this.requireNewlines();
    this.skipNewlines();
    var body = this.parseStatementSequence(["ENDPROCEDURE"]);
    if (body.length === 0) this.fail("A procedure body must contain at least one statement");
    this.expectKeyword("ENDPROCEDURE");
    return this.finishNode("ProcedureDeclaration", { name: name.value, parameters: parameters, body: body }, start);
  };

  Parser.prototype.parseFunctionDefinition = function () {
    var start = this.expectKeyword("FUNCTION");
    var name = this.parseIdentifier();
    this.expectPunctuation("(");
    var parameters = this.parseParameterList();
    this.expectPunctuation(")");
    this.expectKeyword("RETURNS");
    var returnType = this.parseTypeReference();
    this.requireNewlines();
    this.skipNewlines();
    var body = this.parseStatementSequence(["ENDFUNCTION"]);
    if (body.length === 0) this.fail("A function body must contain at least one statement");
    this.expectKeyword("ENDFUNCTION");
    return this.finishNode("FunctionDeclaration", { name: name.value, parameters: parameters, returnType: returnType, body: body }, start);
  };

  Parser.prototype.parseStatementSequence = function (stopWords) {
    var statements = [];
    if (this.isStop(stopWords)) return statements;
    statements.push(this.parseStatement());
    while (true) {
      var newlines = this.skipNewlines();
      if (this.isStop(stopWords)) {
        if (!this.is("EOF") && newlines === 0) {
          this.fail("Expected a line break before the block terminator");
        }
        break;
      }
      if (newlines === 0) this.fail("Expected a line break between statements");
      statements.push(this.parseStatement());
    }
    return statements;
  };

  Parser.prototype.parseStatement = function () {
    if (this.is("KEYWORD", "CONSTANT")) return this.parseConstantDeclaration();
    if (this.is("KEYWORD", "DECLARE")) return this.parseVariableDeclaration();
    if (this.is("KEYWORD", "INPUT")) return this.parseInputStatement();
    if (this.is("KEYWORD", "OUTPUT")) return this.parseOutputStatement();
    if (this.is("KEYWORD", "IF")) return this.parseIfStatement();
    if (this.is("KEYWORD", "CASE")) return this.parseCaseStatement();
    if (this.is("KEYWORD", "FOR")) return this.parseForStatement();
    if (this.is("KEYWORD", "REPEAT")) return this.parseRepeatStatement();
    if (this.is("KEYWORD", "WHILE")) return this.parseWhileStatement();
    if (this.is("KEYWORD", "CALL")) return this.parseProcedureCall();
    if (this.is("KEYWORD", "RETURN")) return this.parseReturnStatement();
    if (this.is("KEYWORD", "OPENFILE")) return this.parseOpenFileStatement();
    if (this.is("KEYWORD", "READFILE")) return this.parseReadFileStatement();
    if (this.is("KEYWORD", "WRITEFILE")) return this.parseWriteFileStatement();
    if (this.is("KEYWORD", "CLOSEFILE")) return this.parseCloseFileStatement();
    if (this.is("IDENTIFIER")) return this.parseAssignmentStatement();
    this.fail("Expected a statement");
  };

  Parser.prototype.parseAssignmentStatement = function () {
    var start = this.current();
    var target = this.parseAssignable();
    this.expectOperator("←");
    var value = this.parseExpression();
    return this.finishNode("AssignmentStatement", { target: target, value: value }, start);
  };

  Parser.prototype.parseInputStatement = function () {
    var start = this.expectKeyword("INPUT");
    var target = this.parseAssignable();
    return this.finishNode("InputStatement", { target: target }, start);
  };

  Parser.prototype.parseOutputStatement = function () {
    var start = this.expectKeyword("OUTPUT");
    var values = [this.parseExpression()];
    while (this.is("PUNCTUATION", ",")) {
      this.consume();
      values.push(this.parseExpression());
    }
    return this.finishNode("OutputStatement", { values: values }, start);
  };

  Parser.prototype.parseIfStatement = function () {
    var start = this.expectKeyword("IF");
    var condition = this.parseExpression();
    this.expectKeyword("THEN");
    this.requireNewlines();
    this.skipNewlines();
    var thenBody = this.parseStatementSequence(["ELSE", "ENDIF"]);
    if (thenBody.length === 0) this.fail("IF branch must contain at least one statement");
    var elseBody = [];
    if (this.is("KEYWORD", "ELSE")) {
      this.consume();
      this.requireNewlines();
      this.skipNewlines();
      elseBody = this.parseStatementSequence(["ENDIF"]);
      if (elseBody.length === 0) this.fail("ELSE branch must contain at least one statement");
    }
    this.expectKeyword("ENDIF");
    return this.finishNode("IfStatement", { condition: condition, thenBody: thenBody, elseBody: elseBody }, start);
  };

  Parser.prototype.isCaseLabelStart = function () {
    var t = this.current();
    return t.type === "INTEGER_LITERAL" || t.type === "REAL_LITERAL" ||
      t.type === "CHAR_LITERAL" || t.type === "STRING_LITERAL" ||
      t.type === "BOOLEAN_LITERAL" || t.type === "DATE_LITERAL" ||
      (t.type === "OPERATOR" && t.value === "-" &&
        (this.peek(1).type === "INTEGER_LITERAL" || this.peek(1).type === "REAL_LITERAL"));
  };

  Parser.prototype.parseCaseValue = function () {
    var start = this.current();
    var lower = this.parseConstantLiteral();
    var upper = null;
    if (this.is("KEYWORD", "TO")) {
      this.consume();
      upper = this.parseConstantLiteral();
    }
    return this.node("CaseValue", { lower: lower, upper: upper }, start, this.tokens[this.index - 1]);
  };

  Parser.prototype.parseCaseStatement = function () {
    var start = this.expectKeyword("CASE");
    this.expectKeyword("OF");
    var selectorToken = this.parseIdentifier();
    var selector = this.node("Identifier", { name: selectorToken.value }, selectorToken, selectorToken);
    this.requireNewlines();
    this.skipNewlines();
    var branches = [];
    var otherwiseBody = null;
    while (!this.is("KEYWORD", "OTHERWISE") && !this.is("KEYWORD", "ENDCASE")) {
      if (this.is("EOF")) this.fail("Missing ENDCASE", "PARSE_UNCLOSED_CASE");
      var branchStart = this.current();
      var value = this.parseCaseValue();
      this.expectPunctuation(":");
      this.skipNewlines();
      var body = [this.parseStatement()];
      while (true) {
        var newlines = this.skipNewlines();
        if (this.is("KEYWORD", "OTHERWISE") || this.is("KEYWORD", "ENDCASE") || this.isCaseLabelStart()) {
          if (newlines === 0) this.fail("Expected a line break before the next CASE branch or ENDCASE");
          break;
        }
        if (newlines === 0) this.fail("Expected a line break after a CASE branch statement");
        body.push(this.parseStatement());
      }
      branches.push(this.node("CaseBranch", { values: [value], body: body }, branchStart, this.tokens[this.index - 1]));
    }
    if (branches.length === 0) this.fail("CASE must contain at least one branch");
    if (this.is("KEYWORD", "OTHERWISE")) {
      this.consume();
      this.expectPunctuation(":");
      this.skipNewlines();
      otherwiseBody = [this.parseStatement()];
      while (true) {
        var otherNewlines = this.skipNewlines();
        if (this.is("KEYWORD", "ENDCASE")) {
          if (otherNewlines === 0) this.fail("Expected a line break before ENDCASE");
          break;
        }
        if (otherNewlines === 0) this.fail("Expected a line break after an OTHERWISE statement");
        otherwiseBody.push(this.parseStatement());
      }
    }
    this.expectKeyword("ENDCASE");
    return this.finishNode("CaseStatement", { selector: selector, branches: branches, otherwiseBody: otherwiseBody }, start);
  };

  Parser.prototype.parseForStatement = function () {
    var start = this.expectKeyword("FOR");
    var variable = this.parseIdentifier();
    this.expectOperator("←");
    var initial = this.parseExpression();
    this.expectKeyword("TO");
    var end = this.parseExpression();
    var step = null;
    if (this.is("KEYWORD", "STEP")) {
      this.consume();
      step = this.parseExpression();
    }
    this.requireNewlines();
    this.skipNewlines();
    var body = this.parseStatementSequence(["NEXT"]);
    if (body.length === 0) this.fail("FOR loop body must contain at least one statement");
    this.expectKeyword("NEXT");
    // Repeating the loop identifier is good practice in the guide, not mandatory syntax.
    var nextIdentifier = this.is("IDENTIFIER") ? this.parseIdentifier().value : null;
    return this.finishNode("ForStatement", { variable: variable.value, start: initial, end: end, step: step, body: body, nextIdentifier: nextIdentifier }, start);
  };

  Parser.prototype.parseRepeatStatement = function () {
    var start = this.expectKeyword("REPEAT");
    this.requireNewlines();
    this.skipNewlines();
    var body = this.parseStatementSequence(["UNTIL"]);
    if (body.length === 0) this.fail("REPEAT body must contain at least one statement");
    this.expectKeyword("UNTIL");
    var condition = this.parseExpression();
    return this.finishNode("RepeatStatement", { body: body, condition: condition }, start);
  };

  Parser.prototype.parseWhileStatement = function () {
    var start = this.expectKeyword("WHILE");
    var condition = this.parseExpression();
    this.requireNewlines();
    this.skipNewlines();
    var body = this.parseStatementSequence(["ENDWHILE"]);
    if (body.length === 0) this.fail("WHILE body must contain at least one statement");
    this.expectKeyword("ENDWHILE");
    return this.finishNode("WhileStatement", { condition: condition, body: body }, start);
  };

  Parser.prototype.parseProcedureCall = function () {
    var start = this.expectKeyword("CALL");
    var name = this.parseIdentifier();
    var args = [];
    // The guide's CASE example uses "CALL Beep" without parentheses.
    // Retain the documented parenthesised form too, including zero arguments.
    if (this.is("PUNCTUATION", "(")) {
      this.consume();
      args = this.parseArgumentList();
      this.expectPunctuation(")");
    }
    return this.finishNode("ProcedureCall", { name: name.value, arguments: args }, start);
  };

  Parser.prototype.parseArgumentList = function () {
    var args = [];
    if (this.is("PUNCTUATION", ")")) return args;
    args.push(this.parseExpression());
    while (this.is("PUNCTUATION", ",")) {
      this.consume();
      if (this.is("PUNCTUATION", ")")) this.fail("An argument list cannot end with a comma");
      args.push(this.parseExpression());
    }
    return args;
  };

  Parser.prototype.parseReturnStatement = function () {
    var start = this.expectKeyword("RETURN");
    var value = this.parseExpression();
    return this.finishNode("ReturnStatement", { value: value }, start);
  };

  Parser.prototype.parseFileIdentifier = function () {
    if (this.is("STRING_LITERAL")) {
      var token = this.consume();
      return this.node("Literal", { literalType: "STRING", value: token.value, raw: token.raw }, token, token);
    }
    var id = this.parseIdentifier();
    return this.node("Identifier", { name: id.value }, id, id);
  };

  Parser.prototype.parseOpenFileStatement = function () {
    var start = this.expectKeyword("OPENFILE");
    var file = this.parseFileIdentifier();
    this.expectKeyword("FOR");
    var mode = this.current();
    if (mode.type !== "KEYWORD" || ["READ", "WRITE", "APPEND"].indexOf(mode.value) === -1) {
      this.fail("Expected READ, WRITE or APPEND file mode");
    }
    this.consume();
    return this.finishNode("OpenFileStatement", { file: file, mode: mode.value }, start);
  };

  Parser.prototype.parseReadFileStatement = function () {
    var start = this.expectKeyword("READFILE");
    var file = this.parseFileIdentifier();
    this.expectPunctuation(",");
    var target = this.parseAssignable();
    return this.finishNode("ReadFileStatement", { file: file, target: target }, start);
  };

  Parser.prototype.parseWriteFileStatement = function () {
    var start = this.expectKeyword("WRITEFILE");
    var file = this.parseFileIdentifier();
    this.expectPunctuation(",");
    var value = this.parseExpression();
    return this.finishNode("WriteFileStatement", { file: file, value: value }, start);
  };

  Parser.prototype.parseCloseFileStatement = function () {
    var start = this.expectKeyword("CLOSEFILE");
    var file = this.parseFileIdentifier();
    return this.finishNode("CloseFileStatement", { file: file }, start);
  };

  Parser.prototype.parseAssignable = function () {
    var start = this.parseIdentifier();
    var target = this.node("Identifier", { name: start.value }, start, start);
    while (true) {
      if (this.is("PUNCTUATION", "[")) {
        this.consume();
        var indices = [this.parseExpression()];
        if (this.is("PUNCTUATION", ",")) {
          this.consume();
          indices.push(this.parseExpression());
          if (this.is("PUNCTUATION", ",")) this.fail("Only one-dimensional and two-dimensional array subscripts are supported in AS Paper 2");
        }
        var close = this.expectPunctuation("]");
        target = this.node("ArrayAccess", { target: target, indices: indices }, start, close);
      } else if (this.is("PUNCTUATION", ".")) {
        this.consume();
        var fieldToken = this.parseIdentifier();
        var field = this.node("Identifier", { name: fieldToken.value }, fieldToken, fieldToken);
        target = this.node("FieldAccess", { target: target, field: field }, start, fieldToken);
      } else {
        break;
      }
    }
    return target;
  };

  Parser.prototype.parseExpression = function () {
    return this.parseOrExpression();
  };
  Parser.prototype.binary = function (operator, left, right) {
    var end = this.tokens[this.index - 1];
    return {
      type: "BinaryExpression",
      operator: operator,
      left: left,
      right: right,
      span: {
        start: { line: left.span.start.line, column: left.span.start.column },
        end: { line: end.endLine, column: end.endColumn }
      }
    };
  };
  Parser.prototype.parseOrExpression = function () {
    var left = this.parseAndExpression();
    while (this.is("OPERATOR", "OR")) {
      var op = this.consume().value;
      left = this.binary(op, left, this.parseAndExpression());
    }
    return left;
  };
  Parser.prototype.parseAndExpression = function () {
    var left = this.parseNotExpression();
    while (this.is("OPERATOR", "AND")) {
      var op = this.consume().value;
      left = this.binary(op, left, this.parseNotExpression());
    }
    return left;
  };
  Parser.prototype.parseNotExpression = function () {
    if (this.is("OPERATOR", "NOT")) {
      var start = this.consume();
      var operand = this.parseNotExpression();
      return this.node("UnaryExpression", { operator: "NOT", operand: operand }, start, this.tokens[this.index - 1]);
    }
    return this.parseRelationalExpression();
  };
  Parser.prototype.parseRelationalExpression = function () {
    var left = this.parseAdditiveExpression();
    if (this.is("OPERATOR") && ["=", "<>", "<", ">", "<=", ">="].indexOf(this.current().value) !== -1) {
      var operator = this.consume().value;
      var right = this.parseAdditiveExpression();
      left = this.binary(operator, left, right);
      if (this.is("OPERATOR") && ["=", "<>", "<", ">", "<=", ">="].indexOf(this.current().value) !== -1) {
        this.fail("Chained relational comparisons must be parenthesised");
      }
    }
    return left;
  };
  Parser.prototype.parseAdditiveExpression = function () {
    var left = this.parseMultiplicativeExpression();
    while (this.is("OPERATOR") && ["+", "-", "&"].indexOf(this.current().value) !== -1) {
      var operator = this.consume().value;
      var right = this.parseMultiplicativeExpression();
      left = this.binary(operator, left, right, this.tokens[this.index - 1]);
    }
    return left;
  };
  Parser.prototype.parseMultiplicativeExpression = function () {
    var left = this.parseUnaryExpression();
    while (this.is("OPERATOR") && ["*", "/", "DIV", "MOD"].indexOf(this.current().value) !== -1) {
      var operator = this.consume().value;
      var right = this.parseUnaryExpression();
      left = this.binary(operator, left, right, this.tokens[this.index - 1]);
    }
    return left;
  };
  Parser.prototype.parseUnaryExpression = function () {
    if (this.is("OPERATOR", "-")) {
      var start = this.consume();
      var operand = this.parseUnaryExpression();
      return this.node("UnaryExpression", { operator: "-", operand: operand }, start, this.tokens[this.index - 1]);
    }
    return this.parsePrimaryExpression();
  };
  Parser.prototype.parsePrimaryExpression = function () {
    var token = this.current();
    if (["INTEGER_LITERAL", "REAL_LITERAL", "CHAR_LITERAL", "STRING_LITERAL", "BOOLEAN_LITERAL", "DATE_LITERAL"].indexOf(token.type) !== -1) {
      this.consume();
      var literalType = token.type.replace("_LITERAL", "");
      return this.node("Literal", { literalType: literalType, value: token.value, raw: token.raw }, token, token);
    }
    if (this.is("PUNCTUATION", "(")) {
      var start = this.consume();
      var expression = this.parseExpression();
      this.expectPunctuation(")");
      return this.node("ParenthesizedExpression", { expression: expression }, start, this.tokens[this.index - 1]);
    }
    if (this.is("IDENTIFIER")) {
      var id = this.consume();
      if (this.is("PUNCTUATION", "(")) {
        this.consume();
        var args = this.parseArgumentList();
        this.expectPunctuation(")");
        return this.finishNode("FunctionCall", { name: id.value, arguments: args }, id);
      }
      var target = this.node("Identifier", { name: id.value }, id, id);
      while (true) {
        if (this.is("PUNCTUATION", "[")) {
          this.consume();
          var indices = [this.parseExpression()];
          if (this.is("PUNCTUATION", ",")) {
            this.consume();
            indices.push(this.parseExpression());
            if (this.is("PUNCTUATION", ",")) this.fail("Only one-dimensional and two-dimensional array subscripts are supported in AS Paper 2");
          }
          this.expectPunctuation("]");
          target = this.node("ArrayAccess", { target: target, indices: indices }, id, this.tokens[this.index - 1]);
        } else if (this.is("PUNCTUATION", ".")) {
          this.consume();
          var fieldToken = this.parseIdentifier();
          var field = this.node("Identifier", { name: fieldToken.value }, fieldToken, fieldToken);
          target = this.node("FieldAccess", { target: target, field: field }, id, fieldToken);
        } else {
          break;
        }
      }
      return target;
    }
    this.fail("Expected an expression");
  };

  function parseExpressionList(sourceText, options) {
    var tokens;
    try {
      tokens = PseudocodeLexer.lex(sourceText, options);
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "LEX_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
    try {
      var parser = new Parser(tokens);
      var expressions = [];
      parser.skipNewlines();
      while (!parser.is("EOF")) {
        expressions.push(parser.parseExpression());
        if (!parser.is("EOF") && parser.skipNewlines() === 0) {
          parser.fail("Expected a line break between standalone expressions");
        }
        parser.skipNewlines();
      }
      return {
        ast: {
          type: "ExpressionList",
          expressions: expressions,
          span: expressions.length ? {
            start: expressions[0].span.start,
            end: expressions[expressions.length - 1].span.end
          } : {
            start: { line: 1, column: 1 },
            end: { line: 1, column: 1 }
          }
        },
        diagnostics: []
      };
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "PARSE_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
  }

  function parseExpression(sourceText, options) {
    var tokens;
    try {
      tokens = PseudocodeLexer.lex(sourceText, options);
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "LEX_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
    try {
      var parser = new Parser(tokens);
      var ast = parser.parseExpression();
      parser.skipNewlines();
      if (!parser.is("EOF")) parser.fail("Unexpected token after expression");
      return { ast: ast, diagnostics: [] };
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "PARSE_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
  }

  function parse(sourceText, options) {
    var tokens;
    try {
      tokens = PseudocodeLexer.lex(sourceText, options);
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "LEX_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
    try {
      var parser = new Parser(tokens);
      var ast = parser.parseProgram();
      return { ast: ast, diagnostics: [] };
    } catch (error) {
      return {
        ast: null,
        diagnostics: [{
          code: error.code || "PARSE_ERROR",
          severity: "error",
          message: error.message,
          line: error.line || 1,
          column: error.column || 1
        }]
      };
    }
  }

  return { parse: parse, parseExpression: parseExpression, parseExpressionList: parseExpressionList };
}());
