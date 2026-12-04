(function (root) {
  "use strict";

  var SCALAR_TYPES = ["INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN", "DATE"];
  var UNKNOWN = { kind: "unknown", name: "UNKNOWN" };

  function key(name) {
    return String(name || "").toUpperCase();
  }

  function scalar(name) {
    return { kind: "scalar", name: key(name) };
  }

  function typeLabel(type) {
    if (!type || type.kind === "unknown") return "unknown type";
    if (type.kind === "scalar") return type.name;
    if (type.kind === "record") return type.name;
    if (type.kind === "array") return "ARRAY OF " + typeLabel(type.elementType);
    return "unknown type";
  }

  function isUnknown(type) {
    return !type || type.kind === "unknown";
  }

  function isNumeric(type) {
    return !!type && type.kind === "scalar" && (type.name === "INTEGER" || type.name === "REAL");
  }

  function sameType(a, b) {
    if (isUnknown(a) || isUnknown(b)) return true;
    if (a.kind !== b.kind) return false;
    if (a.kind === "scalar") return a.name === b.name;
    if (a.kind === "record") return key(a.name) === key(b.name);
    if (a.kind === "array") {
      if (a.dimensions.length !== b.dimensions.length) return false;
      if (!sameType(a.elementType, b.elementType)) return false;
      for (var i = 0; i < a.dimensions.length; i += 1) {
        var ad = a.dimensions[i];
        var bd = b.dimensions[i];
        if (ad.size !== null && bd.size !== null && ad.size !== bd.size) return false;
      }
      return true;
    }
    return false;
  }

  function makeScope(parent) {
    return { parent: parent || null, symbols: Object.create(null) };
  }

  function lookup(scope, name) {
    var k = key(name);
    var current = scope;
    while (current) {
      if (Object.prototype.hasOwnProperty.call(current.symbols, k)) return current.symbols[k];
      current = current.parent;
    }
    return null;
  }

  function Analyzer(ast, options) {
    this.ast = ast;
    this.options = options || {};
    this.diagnostics = [];
    this.expressionTypes = [];
    this.globalScope = makeScope(null);
    this.recordNames = Object.create(null);
    this.recordTypes = Object.create(null);
    this.routines = [];
    this.currentScope = this.globalScope;
    this.currentRoutine = null;
    this.functionRegistry = Object.create(null);
    this.installCoreFunctions();
    this.installInsertFunctions(this.options.insertFunctions || []);
  }

  Analyzer.prototype.addDiagnostic = function (code, message, node, severity) {
    var span = node && node.span ? node.span : null;
    var start = span && span.start ? span.start : null;
    this.diagnostics.push({
      code: code,
      severity: severity || "error",
      message: message,
      span: span,
      line: start ? start.line : null,
      column: start ? start.column : null
    });
  };

  Analyzer.prototype.addSymbol = function (scope, symbol, node) {
    var k = key(symbol.name);
    if (Object.prototype.hasOwnProperty.call(scope.symbols, k)) {
      this.addDiagnostic("SEM002", "Duplicate declaration of '" + symbol.name + "' (identifier lookup is case-insensitive).", node);
      return false;
    }
    scope.symbols[k] = symbol;
    return true;
  };

  Analyzer.prototype.installCoreFunctions = function () {
    var self = this;
    function add(name, params, result) {
      self.functionRegistry[key(name)] = { name: name, parameters: params, returnType: scalar(result), source: "guide" };
    }
    add("RIGHT", [scalar("STRING"), scalar("INTEGER")], "STRING");
    add("LENGTH", [scalar("STRING")], "INTEGER");
    add("MID", [scalar("STRING"), scalar("INTEGER"), scalar("INTEGER")], "STRING");
    add("LCASE", [scalar("CHAR")], "CHAR");
    add("UCASE", [scalar("CHAR")], "CHAR");
    add("INT", [scalar("REAL")], "INTEGER");
    add("RAND", [scalar("INTEGER")], "REAL");
    self.functionRegistry.EOF = {
      name: "EOF",
      parameters: [{ kind: "fileIdentifier" }],
      returnType: scalar("BOOLEAN"),
      source: "guide"
    };
  };

  Analyzer.prototype.installInsertFunctions = function (functions) {
    var self = this;
    if (!Array.isArray(functions)) {
      this.addDiagnostic("SEM015", "Insert function metadata must be supplied as an array.", null);
      return;
    }
    functions.forEach(function (fn, index) {
      function invalid(reason) {
        self.addDiagnostic("SEM015", "Invalid Insert function metadata at index " + index + ": " + reason, null);
      }
      if (!fn || typeof fn !== "object") {
        invalid("expected a function metadata object.");
        return;
      }
      if (typeof fn.name !== "string" || !/^[A-Za-z][A-Za-z0-9_]*$/.test(fn.name)) {
        invalid("name must be a valid non-empty identifier.");
        return;
      }
      if (!Array.isArray(fn.parameters)) {
        invalid("parameters must be an array.");
        return;
      }
      if (typeof fn.returnType !== "string" || SCALAR_TYPES.indexOf(key(fn.returnType)) === -1) {
        invalid("returnType must be one of the supported scalar types: " + SCALAR_TYPES.join(", ") + ".");
        return;
      }
      var params = [];
      for (var i = 0; i < fn.parameters.length; i += 1) {
        var parameter = fn.parameters[i];
        if (parameter && parameter.kind === "fileIdentifier") {
          params.push({ kind: "fileIdentifier" });
          continue;
        }
        var types = parameter && (parameter.types || parameter.type);
        if (!Array.isArray(types)) types = [types];
        if (!types.length || types.some(function (name) {
          return typeof name !== "string" || SCALAR_TYPES.indexOf(key(name)) === -1;
        })) {
          invalid("parameter " + (i + 1) + " must declare a supported scalar type or a non-empty types array of supported scalar types.");
          return;
        }
        params.push({ types: types.map(function (name) { return scalar(name); }) });
      }
      var k = key(fn.name);
      if (self.functionRegistry[k]) {
        self.addDiagnostic("SEM013", "Insert function '" + fn.name + "' conflicts with an existing guide/Insert function signature.", null);
        return;
      }
      self.functionRegistry[k] = {
        name: fn.name,
        parameters: params,
        returnType: scalar(fn.returnType),
        source: "insert"
      };
    });
  };

  Analyzer.prototype.resolveType = function (node, scope) {
    if (!node) return UNKNOWN;
    if (node.type === "ScalarType") {
      if (SCALAR_TYPES.indexOf(key(node.name)) === -1) {
        this.addDiagnostic("SEM003", "Unsupported scalar type '" + node.name + "'.", node);
        return UNKNOWN;
      }
      return scalar(node.name);
    }
    if (node.type === "NamedType") {
      var name = key(node.name);
      if (name === "FILE") {
        this.addDiagnostic("SEM003", "FILE is listed in the AS syllabus, but the pseudocode guide does not define a FILE-typed declaration form. Use the documented filename STRING literal/variable form; do not assume DECLARE X : FILE.", node);
        return UNKNOWN;
      }
      if (!this.recordTypes[name]) {
        this.addDiagnostic("SEM003", "Unknown record type '" + node.name + "'.", node);
        return UNKNOWN;
      }
      return this.recordTypes[name];
    }
    if (node.type === "ArrayType") {
      var dimensions = [];
      var self = this;
      (node.dimensions || []).forEach(function (dimension) {
        var lowerType = self.inferExpression(dimension.lower, scope);
        var upperType = self.inferExpression(dimension.upper, scope);
        if (!isUnknown(lowerType) && lowerType.name !== "INTEGER") {
          self.addDiagnostic("SEM005", "Array lower bound must have type INTEGER.", dimension.lower);
        }
        if (!isUnknown(upperType) && upperType.name !== "INTEGER") {
          self.addDiagnostic("SEM005", "Array upper bound must have type INTEGER.", dimension.upper);
        }
        var lower = self.constantValue(dimension.lower, scope);
        var upper = self.constantValue(dimension.upper, scope);
        if (lower !== null && upper !== null && lower > upper) {
          self.addDiagnostic("SEM005", "Array lower bound cannot be greater than its upper bound.", dimension.lower);
        }
        dimensions.push({
          lower: lower,
          upper: upper,
          size: lower !== null && upper !== null ? upper - lower + 1 : null
        });
      });
      var elementType = this.resolveType(node.elementType, scope);
      if (elementType.kind === "array") {
        this.addDiagnostic("SEM005", "Nested arrays are not supported in Paper 2.", node.elementType);
        return UNKNOWN;
      }
      return { kind: "array", dimensions: dimensions, elementType: elementType };
    }
    this.addDiagnostic("SEM003", "Unrecognised type declaration.", node);
    return UNKNOWN;
  };

  Analyzer.prototype.constantValue = function (node, scope) {
    if (!node) return null;
    if (node.type === "Literal" && node.literalType === "INTEGER") return node.value;
    if (node.type === "Identifier") {
      var symbol = lookup(scope, node.name);
      if (symbol && symbol.kind === "constant" && symbol.constantValueType === "INTEGER") return symbol.value;
    }
    if (node.type === "ParenthesizedExpression") return this.constantValue(node.expression, scope);
    if (node.type === "UnaryExpression" && node.operator === "-") {
      var inner = this.constantValue(node.operand, scope);
      return inner === null ? null : -inner;
    }
    if (node.type === "BinaryExpression") {
      var left = this.constantValue(node.left, scope);
      var right = this.constantValue(node.right, scope);
      if (left === null || right === null) return null;
      if (node.operator === "+") return left + right;
      if (node.operator === "-") return left - right;
      if (node.operator === "*") return left * right;
      if (node.operator === "DIV" && right !== 0) return Math.trunc(left / right);
      if (node.operator === "MOD" && right !== 0) return left - Math.trunc(left / right) * right;
    }
    return null;
  };

  Analyzer.prototype.collectRecordNames = function (body) {
    var self = this;
    body.forEach(function (item) {
      if (item.type !== "RecordTypeDeclaration") return;
      var k = key(item.name);
      if (self.recordNames[k]) {
        self.addDiagnostic("SEM002", "Duplicate record type '" + item.name + "'.", item);
      } else {
        self.recordNames[k] = item;
        self.recordTypes[k] = { kind: "record", name: item.name, fields: Object.create(null) };
      }
    });
  };

  Analyzer.prototype.collectConstants = function (body, scope) {
    var self = this;
    body.forEach(function (item) {
      if (item.type !== "ConstantDeclaration") return;
      var value = item.value;
      var type = value && value.literalType ? scalar(value.literalType) : UNKNOWN;
      self.addSymbol(scope, {
        name: item.name,
        kind: "constant",
        type: type,
        value: value ? value.value : null,
        constantValueType: value ? value.literalType : null
      }, item);
    });
  };

  Analyzer.prototype.resolveRecordFields = function (body) {
    var self = this;
    body.forEach(function (item) {
      if (item.type !== "RecordTypeDeclaration") return;
      var record = self.recordTypes[key(item.name)];
      if (!record) return;
      (item.fields || []).forEach(function (field) {
        var k = key(field.name);
        if (Object.prototype.hasOwnProperty.call(record.fields, k)) {
          self.addDiagnostic("SEM002", "Duplicate field '" + field.name + "' in record '" + item.name + "'.", field);
          return;
        }
        record.fields[k] = self.resolveType(field.dataType, self.globalScope);
      });
    });
  };

  Analyzer.prototype.collectGlobalVariables = function (body) {
    var self = this;
    body.forEach(function (item) {
      if (item.type !== "VariableDeclaration") return;
      var type = self.resolveType(item.dataType, self.globalScope);
      self.addSymbol(self.globalScope, { name: item.name, kind: "variable", type: type }, item);
    });
  };

  Analyzer.prototype.collectRoutineSignatures = function (body) {
    var self = this;
    body.forEach(function (item) {
      if (item.type !== "ProcedureDeclaration" && item.type !== "FunctionDeclaration") return;
      var isFunction = item.type === "FunctionDeclaration";
      if (self.functionRegistry[key(item.name)]) {
        self.addDiagnostic("SEM010", "Routine name '" + item.name + "' conflicts with a guide/Insert function name.", item);
        return;
      }
      var params = (item.parameters || []).map(function (parameter) {
        var type = self.resolveType(parameter.dataType, self.globalScope);
        if (isFunction && parameter.mode === "BYREF") {
          self.addDiagnostic("SEM011", "Function parameters cannot use BYREF.", parameter);
        }
        return { name: parameter.name, type: type, mode: parameter.mode || "BYVAL" };
      });
      var returnType = isFunction ? self.resolveType(item.returnType, self.globalScope) : null;
      var symbol = {
        name: item.name,
        kind: isFunction ? "function" : "procedure",
        parameters: params,
        returnType: returnType,
        declaration: item
      };
      if (self.addSymbol(self.globalScope, symbol, item)) self.routines.push(symbol);
    });
  };

  Analyzer.prototype.collectLocalDeclarations = function (body, scope) {
    var self = this;
    function visit(statements) {
      (statements || []).forEach(function (item) {
        if (item.type === "VariableDeclaration") {
          self.addSymbol(scope, { name: item.name, kind: "variable", type: self.resolveType(item.dataType, scope) }, item);
        } else if (item.type === "ConstantDeclaration") {
          var value = item.value;
          self.addSymbol(scope, {
            name: item.name,
            kind: "constant",
            type: value && value.literalType ? scalar(value.literalType) : UNKNOWN,
            value: value ? value.value : null,
            constantValueType: value ? value.literalType : null
          }, item);
        } else if (item.type === "IfStatement") {
          visit(item.thenBody); visit(item.elseBody);
        } else if (item.type === "CaseStatement") {
          (item.branches || []).forEach(function (branch) { visit(branch.body); });
          visit(item.otherwiseBody);
        } else if (item.type === "ForStatement" || item.type === "WhileStatement" || item.type === "RepeatStatement") {
          visit(item.body);
        }
      });
    }
    visit(body);
  };

  Analyzer.prototype.lookupType = function (scope, name, node) {
    var symbol = lookup(scope, name);
    if (!symbol) {
      this.addDiagnostic("SEM001", "Identifier '" + name + "' has not been declared.", node);
      return UNKNOWN;
    }
    if (symbol.kind === "procedure" || symbol.kind === "function") {
      this.addDiagnostic("SEM001", "Routine name '" + name + "' must be used with a valid call.", node);
      return UNKNOWN;
    }
    return symbol.type || UNKNOWN;
  };

  Analyzer.prototype.recordExpressionType = function (node, type) {
    if (node && node.span) this.expressionTypes.push({ span: node.span, type: typeLabel(type) });
    return type;
  };

  Analyzer.prototype.inferExpression = function (node, scope) {
    if (!node) return UNKNOWN;
    var left, right, type, symbol, targetType, args;
    switch (node.type) {
      case "Literal":
        return this.recordExpressionType(node, scalar(node.literalType));
      case "Identifier":
        symbol = lookup(scope, node.name);
        if (!symbol) {
          this.addDiagnostic("SEM001", "Identifier '" + node.name + "' has not been declared.", node);
          return this.recordExpressionType(node, UNKNOWN);
        }
        if (symbol.kind === "procedure" || symbol.kind === "function") {
          this.addDiagnostic("SEM001", "Routine name '" + node.name + "' must be used with a valid call.", node);
          return this.recordExpressionType(node, UNKNOWN);
        }
        return this.recordExpressionType(node, symbol.type || UNKNOWN);
      case "ParenthesizedExpression":
        return this.recordExpressionType(node, this.inferExpression(node.expression, scope));
      case "ArrayAccess":
        targetType = this.inferExpression(node.target, scope);
        (node.indices || []).forEach(function (index) {
          var indexType = this.inferExpression(index, scope);
          if (!isUnknown(indexType) && indexType.name !== "INTEGER") {
            this.addDiagnostic("SEM005", "Array indexes must have type INTEGER.", index);
          }
        }, this);
        if (isUnknown(targetType)) return this.recordExpressionType(node, UNKNOWN);
        if (targetType.kind !== "array") {
          this.addDiagnostic("SEM005", "Subscripted expression is not an ARRAY.", node.target);
          return this.recordExpressionType(node, UNKNOWN);
        }
        if ((node.indices || []).length !== targetType.dimensions.length) {
          this.addDiagnostic("SEM005", "Array access supplies " + (node.indices || []).length + " index(es), but the array has " + targetType.dimensions.length + " dimension(s).", node);
        }
        (node.indices || []).forEach(function (index, indexPosition) {
          var value = this.constantValue(index, scope);
          var dimension = targetType.dimensions[indexPosition];
          if (value !== null && dimension && dimension.lower !== null && dimension.upper !== null &&
              (value < dimension.lower || value > dimension.upper)) {
            this.addDiagnostic("SEM005", "Constant array index " + value + " is outside the declared bounds " + dimension.lower + " to " + dimension.upper + ".", index);
          }
        }, this);
        return this.recordExpressionType(node, targetType.elementType);
      case "FieldAccess":
        targetType = this.inferExpression(node.target, scope);
        if (isUnknown(targetType)) return this.recordExpressionType(node, UNKNOWN);
        if (targetType.kind !== "record") {
          this.addDiagnostic("SEM006", "Field access requires a RECORD value, not " + typeLabel(targetType) + ".", node);
          return this.recordExpressionType(node, UNKNOWN);
        }
        var fieldType = targetType.fields[key(node.field.name)];
        if (!fieldType) {
          this.addDiagnostic("SEM006", "Record '" + targetType.name + "' has no field named '" + node.field.name + "'.", node.field);
          return this.recordExpressionType(node, UNKNOWN);
        }
        return this.recordExpressionType(node, fieldType);
      case "FunctionCall":
        return this.recordExpressionType(node, this.checkFunctionCall(node.name, node.arguments || [], node, scope));
      case "UnaryExpression":
        type = this.inferExpression(node.operand, scope);
        if (node.operator === "NOT") {
          if (!isUnknown(type) && type.name !== "BOOLEAN") this.addDiagnostic("SEM007", "NOT requires a BOOLEAN operand.", node.operand);
          return this.recordExpressionType(node, scalar("BOOLEAN"));
        }
        if (node.operator === "-") {
          if (!isUnknown(type) && !isNumeric(type)) this.addDiagnostic("SEM007", "Unary minus requires an INTEGER or REAL operand.", node.operand);
          return this.recordExpressionType(node, type);
        }
        return this.recordExpressionType(node, UNKNOWN);
      case "BinaryExpression":
        left = this.inferExpression(node.left, scope);
        right = this.inferExpression(node.right, scope);
        var op = key(node.operator);
        if (op === "AND" || op === "OR") {
          if (!isUnknown(left) && left.name !== "BOOLEAN") this.addDiagnostic("SEM007", op + " requires BOOLEAN operands.", node.left);
          if (!isUnknown(right) && right.name !== "BOOLEAN") this.addDiagnostic("SEM007", op + " requires BOOLEAN operands.", node.right);
          return this.recordExpressionType(node, scalar("BOOLEAN"));
        }
        if (op === "&") {
          if (!isUnknown(left) && left.name !== "STRING") this.addDiagnostic("SEM007", "String concatenation & requires STRING operands.", node.left);
          if (!isUnknown(right) && right.name !== "STRING") this.addDiagnostic("SEM007", "String concatenation & requires STRING operands.", node.right);
          return this.recordExpressionType(node, scalar("STRING"));
        }
        if (["=", "<>", "<", ">", "<=", ">="].indexOf(op) !== -1) {
          if (!isUnknown(left) && !isUnknown(right)) {
            var comparable = left.kind === "scalar" && right.kind === "scalar" &&
              ((isNumeric(left) && isNumeric(right)) || sameType(left, right));
            if (!comparable) this.addDiagnostic("SEM007", "Relational operands have incompatible types " + typeLabel(left) + " and " + typeLabel(right) + ".", node);
          }
          return this.recordExpressionType(node, scalar("BOOLEAN"));
        }
        if (op === "DIV" || op === "MOD") {
          if (!isUnknown(left) && left.name !== "INTEGER") this.addDiagnostic("SEM007", op + " requires INTEGER operands.", node.left);
          if (!isUnknown(right) && right.name !== "INTEGER") this.addDiagnostic("SEM007", op + " requires INTEGER operands.", node.right);
          return this.recordExpressionType(node, scalar("INTEGER"));
        }
        if (op === "+" || op === "-" || op === "*") {
          if (!isUnknown(left) && !isNumeric(left)) this.addDiagnostic("SEM007", op + " requires numeric operands.", node.left);
          if (!isUnknown(right) && !isNumeric(right)) this.addDiagnostic("SEM007", op + " requires numeric operands.", node.right);
          if (isUnknown(left) || isUnknown(right) || !isNumeric(left) || !isNumeric(right)) return this.recordExpressionType(node, UNKNOWN);
          return this.recordExpressionType(node, left.name === "REAL" || right.name === "REAL" ? scalar("REAL") : scalar("INTEGER"));
        }
        if (op === "/") {
          if (!isUnknown(left) && !isNumeric(left)) this.addDiagnostic("SEM007", "/ requires numeric operands.", node.left);
          if (!isUnknown(right) && !isNumeric(right)) this.addDiagnostic("SEM007", "/ requires numeric operands.", node.right);
          if (isUnknown(left) || isUnknown(right) || !isNumeric(left) || !isNumeric(right)) return this.recordExpressionType(node, UNKNOWN);
          return this.recordExpressionType(node, scalar("REAL"));
        }
        this.addDiagnostic("SEM007", "Unsupported binary operator '" + node.operator + "'.", node);
        return this.recordExpressionType(node, UNKNOWN);
      default:
        this.addDiagnostic("SEM007", "Unsupported expression node '" + node.type + "'.", node);
        return this.recordExpressionType(node, UNKNOWN);
    }
  };

  Analyzer.prototype.checkFunctionCall = function (name, args, node, scope) {
    var k = key(name);
    var symbol = lookup(scope, name);
    var signature = this.functionRegistry[k];
    if (!signature && symbol && symbol.kind === "function") signature = symbol;
    if (!signature) {
      if (symbol && symbol.kind === "procedure") this.addDiagnostic("SEM010", "Procedure '" + name + "' cannot be used as an expression.", node);
      else this.addDiagnostic("SEM013", "Unknown function '" + name + "'. Check the guide and the active examination Insert.", node);
      args.forEach(function (arg) { this.inferExpression(arg, scope); }, this);
      return UNKNOWN;
    }
    this.checkArguments(signature, args, node, scope, false);
    return signature.returnType || UNKNOWN;
  };

  Analyzer.prototype.checkArguments = function (signature, args, node, scope, procedureCall) {
    var params = signature.parameters || [];
    if (args.length !== params.length) {
      this.addDiagnostic("SEM010", "Call to '" + signature.name + "' supplies " + args.length + " argument(s); " + params.length + " required.", node);
    }
    for (var i = 0; i < Math.min(args.length, params.length); i += 1) {
      var parameter = params[i];
      var argument = args[i];
      var argType;
      if (parameter.kind === "fileIdentifier") {
        this.checkFileIdentifier(argument, scope);
        continue;
      }
      if (procedureCall && parameter.mode === "BYREF" && !this.isAssignableExpression(argument, scope)) {
        this.addDiagnostic("SEM011", "BYREF argument for parameter '" + parameter.name + "' must be assignable.", argument);
      }
      argType = this.inferExpression(argument, scope);
      var accepted;
      if (parameter && parameter.kind === "scalar") accepted = [parameter];
      else if (parameter && parameter.kind === "record") accepted = [parameter];
      else if (parameter && parameter.types) accepted = parameter.types;
      else accepted = [parameter.type];
      var matches = accepted.some(function (expected) { return sameType(expected, argType); });
      if (!matches && !isUnknown(argType)) {
        this.addDiagnostic("SEM010", "Argument " + (i + 1) + " of '" + signature.name + "' must be " + accepted.map(typeLabel).join(" or ") + ", not " + typeLabel(argType) + ".", argument);
      }
    }
    // Arity errors must not suppress semantic checks inside surplus arguments.
    for (var extraIndex = params.length; extraIndex < args.length; extraIndex += 1) {
      this.inferExpression(args[extraIndex], scope);
    }
  };

  Analyzer.prototype.isAssignableExpression = function (node, scope) {
    if (!node) return false;
    if (node.type === "Identifier") {
      var symbol = lookup(scope, node.name);
      return !!symbol && (symbol.kind === "variable" || symbol.kind === "parameter");
    }
    if (node.type === "ArrayAccess" || node.type === "FieldAccess") {
      return this.isAssignableExpression(node.target, scope);
    }
    return false;
  };

  Analyzer.prototype.resolveAssignable = function (node, scope) {
    if (!node) return UNKNOWN;
    if (node.type === "Identifier") {
      var symbol = lookup(scope, node.name);
      if (!symbol) {
        this.addDiagnostic("SEM001", "Identifier '" + node.name + "' has not been declared.", node);
        return UNKNOWN;
      }
      if (symbol.kind !== "variable" && symbol.kind !== "parameter") {
        this.addDiagnostic("SEM004", "'" + node.name + "' is not an assignable variable.", node);
        return UNKNOWN;
      }
      return symbol.type || UNKNOWN;
    }
    if (node.type === "ArrayAccess" || node.type === "FieldAccess") {
      if (!this.isAssignableExpression(node, scope)) {
        this.addDiagnostic("SEM004", "Assignment target is not assignable.", node);
        return UNKNOWN;
      }
      return this.inferExpression(node, scope);
    }
    this.addDiagnostic("SEM004", "Expression is not an assignable target.", node);
    return UNKNOWN;
  };

  Analyzer.prototype.checkFileIdentifier = function (node, scope) {
    if (!node || (node.type !== "Literal" && node.type !== "Identifier")) {
      this.inferExpression(node, scope);
      this.addDiagnostic("SEM014", "File identifier must be a filename STRING literal or STRING variable.", node);
      return;
    }
    if (node.type === "Literal") {
      if (node.literalType !== "STRING") this.addDiagnostic("SEM014", "File identifier literal must be a STRING.", node);
      return;
    }
    var symbol = lookup(scope, node.name);
    if (!symbol) {
      this.inferExpression(node, scope);
      return;
    }
    if (symbol.kind !== "variable" && symbol.kind !== "constant" && symbol.kind !== "parameter") {
      this.inferExpression(node, scope);
      return;
    }
    var type = symbol.type || UNKNOWN;
    if (!isUnknown(type) && type.name !== "STRING") {
      this.addDiagnostic("SEM014", "File identifier variable must have type STRING.", node);
    }
  };

  Analyzer.prototype.analyzeStatement = function (node, scope, routine) {
    if (!node) return;
    var type, targetType, valueType;
    switch (node.type) {
      case "VariableDeclaration":
      case "ConstantDeclaration":
      case "RecordTypeDeclaration":
      case "ProcedureDeclaration":
      case "FunctionDeclaration":
        return;
      case "AssignmentStatement":
        targetType = this.resolveAssignable(node.target, scope);
        valueType = this.inferExpression(node.value, scope);
        if (!sameType(targetType, valueType) && !isUnknown(targetType) && !isUnknown(valueType)) {
          this.addDiagnostic("SEM004", "Cannot assign " + typeLabel(valueType) + " to " + typeLabel(targetType) + "; the guide requires the same data type.", node);
        }
        return;
      case "InputStatement":
        this.resolveAssignable(node.target, scope);
        return;
      case "OutputStatement":
        (node.values || []).forEach(function (value) { this.inferExpression(value, scope); }, this);
        return;
      case "IfStatement":
        type = this.inferExpression(node.condition, scope);
        if (!isUnknown(type) && type.name !== "BOOLEAN") this.addDiagnostic("SEM007", "IF condition must have type BOOLEAN.", node.condition);
        this.analyzeBlock(node.thenBody, scope, routine);
        this.analyzeBlock(node.elseBody, scope, routine);
        return;
      case "WhileStatement":
        type = this.inferExpression(node.condition, scope);
        if (!isUnknown(type) && type.name !== "BOOLEAN") this.addDiagnostic("SEM007", "WHILE condition must have type BOOLEAN.", node.condition);
        this.analyzeBlock(node.body, scope, routine);
        return;
      case "RepeatStatement":
        this.analyzeBlock(node.body, scope, routine);
        type = this.inferExpression(node.condition, scope);
        if (!isUnknown(type) && type.name !== "BOOLEAN") this.addDiagnostic("SEM007", "UNTIL condition must have type BOOLEAN.", node.condition);
        return;
      case "ForStatement":
        targetType = this.resolveAssignable(typeof node.variable === "string" ? { type: "Identifier", name: node.variable, span: node.span } : node.variable, scope);
        if (!isUnknown(targetType) && targetType.name !== "INTEGER") this.addDiagnostic("SEM009", "FOR control variable must be an INTEGER variable.", node);
        [node.start, node.end, node.step].forEach(function (expr) {
          if (!expr) return;
          var exprType = this.inferExpression(expr, scope);
          if (!isUnknown(exprType) && exprType.name !== "INTEGER") this.addDiagnostic("SEM009", "FOR start, end and STEP values must be INTEGER.", expr);
        }, this);
        if (node.step && this.constantValue(node.step, scope) === 0) this.addDiagnostic("SEM009", "FOR STEP cannot be zero (workshop safety rule).", node.step);
        if (node.nextIdentifier && key(node.nextIdentifier) !== key(typeof node.variable === "string" ? node.variable : node.variable.name)) {
          this.addDiagnostic("SEM009", "NEXT identifier does not match the FOR control variable.", node, "warning");
        }
        this.analyzeBlock(node.body, scope, routine);
        return;
      case "CaseStatement":
        var selectorType = this.inferExpression(node.selector, scope);
        if (!isUnknown(selectorType) && selectorType.kind !== "scalar") {
          this.addDiagnostic("SEM008", "CASE selector must be a scalar value.", node.selector);
        }
        (node.branches || []).forEach(function (branch) {
          (branch.values || []).forEach(function (value) {
            var lowType = this.inferExpression(value.lower, scope);
            var highType = value.upper ? this.inferExpression(value.upper, scope) : lowType;
            if (!sameType(selectorType, lowType) || !sameType(selectorType, highType)) {
              if (!isUnknown(selectorType) && !isUnknown(lowType) && !isUnknown(highType)) this.addDiagnostic("SEM008", "CASE labels/range endpoints must match the selector type.", value);
            }
            var low = this.constantValue(value.lower, scope);
            var high = value.upper ? this.constantValue(value.upper, scope) : low;
            if (low !== null && high !== null && low > high) this.addDiagnostic("SEM008", "CASE range lower value cannot exceed its upper value.", value);
          }, this);
          this.analyzeBlock(branch.body, scope, routine);
        }, this);
        this.analyzeBlock(node.otherwiseBody, scope, routine);
        return;
      case "ProcedureCall":
        this.checkProcedureCall(node, scope);
        return;
      case "ReturnStatement":
        if (!routine || routine.kind !== "function") {
          this.addDiagnostic("SEM012", "RETURN is valid only inside a FUNCTION.", node);
          if (node.value) this.inferExpression(node.value, scope);
          return;
        }
        valueType = this.inferExpression(node.value, scope);
        if (!sameType(routine.returnType, valueType) && !isUnknown(routine.returnType) && !isUnknown(valueType)) {
          this.addDiagnostic("SEM012", "RETURN value must be " + typeLabel(routine.returnType) + ", not " + typeLabel(valueType) + ".", node.value || node);
        }
        return;
      case "OpenFileStatement":
        this.checkFileIdentifier(node.file, scope);
        return;
      case "ReadFileStatement":
        this.checkFileIdentifier(node.file, scope);
        targetType = this.resolveAssignable(node.target, scope);
        if (!isUnknown(targetType) && targetType.name !== "STRING") this.addDiagnostic("SEM014", "READFILE destination must be a STRING variable.", node.target);
        return;
      case "WriteFileStatement":
        this.checkFileIdentifier(node.file, scope);
        valueType = this.inferExpression(node.value, scope);
        if (!isUnknown(valueType) && valueType.name !== "STRING") {
          this.addDiagnostic("SEM014", "WRITEFILE data must be a STRING value; convert other types explicitly if the active Insert supplies a conversion function.", node.value);
        }
        return;
      case "CloseFileStatement":
        this.checkFileIdentifier(node.file, scope);
        return;
      default:
        this.addDiagnostic("SEM007", "Unsupported statement node '" + node.type + "'.", node);
    }
  };

  Analyzer.prototype.checkProcedureCall = function (node, scope) {
    var symbol = lookup(scope, node.name);
    if (!symbol) {
      this.addDiagnostic("SEM010", "Procedure '" + node.name + "' has not been declared.", node);
      (node.arguments || []).forEach(function (arg) { this.inferExpression(arg, scope); }, this);
      return;
    }
    if (symbol.kind !== "procedure") {
      this.addDiagnostic("SEM010", "'" + node.name + "' is not a procedure and cannot be used with CALL.", node);
      (node.arguments || []).forEach(function (arg) { this.inferExpression(arg, scope); }, this);
      return;
    }
    this.checkArguments(symbol, node.arguments || [], node, scope, true);
  };

  Analyzer.prototype.analyzeBlock = function (body, scope, routine) {
    (body || []).forEach(function (statement) {
      this.analyzeStatement(statement, scope, routine);
    }, this);
  };

  Analyzer.prototype.statementAlwaysReturns = function (statement) {
    if (!statement) return false;
    if (statement.type === "ReturnStatement") return true;
    if (statement.type === "IfStatement") {
      return this.returnsOnAllPaths(statement.thenBody) &&
        statement.elseBody && statement.elseBody.length > 0 &&
        this.returnsOnAllPaths(statement.elseBody);
    }
    if (statement.type === "CaseStatement") {
      if (!statement.otherwiseBody || statement.otherwiseBody.length === 0) return false;
      var all = this.returnsOnAllPaths(statement.otherwiseBody);
      (statement.branches || []).forEach(function (branch) {
        if (!this.returnsOnAllPaths(branch.body)) all = false;
      }, this);
      return all;
    }
    // REPEAT executes its body at least once. If every path through that
    // first execution returns from the function, the loop condition is never
    // reached and the function's return requirement is satisfied.
    if (statement.type === "RepeatStatement") {
      return this.returnsOnAllPaths(statement.body);
    }
    return false;
  };

  Analyzer.prototype.returnsOnAllPaths = function (body) {
    if (!body || body.length === 0) return false;
    for (var i = 0; i < body.length; i += 1) {
      if (this.statementAlwaysReturns(body[i])) return true;
    }
    return false;
  };

  Analyzer.prototype.analyzeRoutine = function (routineSymbol) {
    var declaration = routineSymbol.declaration;
    var scope = makeScope(this.globalScope);
    (routineSymbol.parameters || []).forEach(function (parameter) {
      this.addSymbol(scope, {
        name: parameter.name,
        kind: "parameter",
        type: parameter.type,
        mode: parameter.mode
      }, declaration);
    }, this);
    this.collectLocalDeclarations(declaration.body || [], scope);
    var previousScope = this.currentScope;
    var previousRoutine = this.currentRoutine;
    this.currentScope = scope;
    this.currentRoutine = routineSymbol;
    this.analyzeBlock(declaration.body || [], scope, routineSymbol);
    if (routineSymbol.kind === "function" && !this.returnsOnAllPaths(declaration.body || [])) {
      this.addDiagnostic("SEM012", "FUNCTION '" + routineSymbol.name + "' does not return a value on every control-flow path.", declaration);
    }
    this.currentScope = previousScope;
    this.currentRoutine = previousRoutine;
  };

  Analyzer.prototype.filenameValueKey = function (node, scope, context) {
    var identifierKey = key(node && node.name);
    if (context && Object.prototype.hasOwnProperty.call(scope.symbols, identifierKey)) {
      return "$VALUE$V:" + context.frameId + ":" + identifierKey;
    }
    return "$VALUE$V:" + identifierKey;
  };

  Analyzer.prototype.fileKey = function (node, scope, context, state) {
    if (!node) return null;
    if (node.type === "Literal" && node.literalType === "STRING") return "L:" + node.value;
    if (node.type === "Identifier") {
      var identifierKey = key(node.name);
      if (context && context.aliases && Object.prototype.hasOwnProperty.call(context.aliases, identifierKey)) {
        var aliasStateKey = context.aliases[identifierKey];
        return state && Object.prototype.hasOwnProperty.call(state, aliasStateKey) ? state[aliasStateKey] : null;
      }
      var symbol = lookup(scope, node.name);
      if (!symbol || !symbol.type || symbol.type.name !== "STRING") return null;
      if (symbol.kind === "constant" && typeof symbol.value === "string") return "L:" + symbol.value;
      var valueKey = this.filenameValueKey(node, scope, context);
      if (state && Object.prototype.hasOwnProperty.call(state, valueKey)) return state[valueKey];
      if (context && Object.prototype.hasOwnProperty.call(scope.symbols, identifierKey)) {
        return "V:" + context.frameId + ":" + identifierKey;
      }
      return "V:" + identifierKey;
    }
    return null;
  };

  Analyzer.prototype.setFilenameIdentity = function (target, resolved, state, scope, context) {
    if (!target || target.type !== "Identifier") return;
    var identifierKey = key(target.name);
    var symbol = lookup(scope, target.name);
    if (!symbol || !symbol.type || symbol.type.name !== "STRING" || symbol.kind === "constant") return;
    if (context && context.aliases && Object.prototype.hasOwnProperty.call(context.aliases, identifierKey)) {
      state[context.aliases[identifierKey]] = resolved || null;
      var outerTarget = context.byRefTargets && context.byRefTargets[identifierKey];
      if (outerTarget) this.setFilenameIdentity(outerTarget.node, resolved, state, outerTarget.scope, outerTarget.context);
      return;
    }
    var valueKey = this.filenameValueKey(target, scope, context);
    if (resolved) state[valueKey] = resolved;
    else delete state[valueKey];
  };

  Analyzer.prototype.fileState = function (state, fileKey) {
    if (state.__ALL_UNKNOWN__) return Object.prototype.hasOwnProperty.call(state, fileKey) ? state[fileKey] : "UNKNOWN";
    return Object.prototype.hasOwnProperty.call(state, fileKey) ? state[fileKey] : "CLOSED";
  };

  Analyzer.prototype.createFileCallContext = function (routine, args, callerScope, callerContext, callNode, state) {
    var routineKey = key(routine.name);
    var stack = callerContext ? callerContext.callStack.slice() : [];
    if (stack.indexOf(routineKey) !== -1) {
      state.__ALL_UNKNOWN__ = true;
      Object.keys(state).forEach(function (fileKey) {
        if (fileKey !== "__ALL_UNKNOWN__") state[fileKey] = "UNKNOWN";
      });
      this.addDiagnostic("SEM014", "Recursive routine call involving '" + routine.name + "' prevents a definite file-lifecycle proof; affected file state is treated as UNKNOWN.", callNode, "warning");
      return null;
    }
    stack.push(routineKey);
    var frameId = (callerContext ? callerContext.frameId : "MAIN") + "/" + routineKey + "@" +
      (callNode && callNode.span && callNode.span.start ? callNode.span.start.line + ":" + callNode.span.start.column : "0:0");
    var scope = makeScope(this.globalScope);
    var aliases = Object.create(null);
    var byRefTargets = Object.create(null);
    (routine.parameters || []).forEach(function (parameter, index) {
      this.addSymbol(scope, {
        name: parameter.name,
        kind: "parameter",
        type: parameter.type,
        mode: parameter.mode
      }, routine.declaration);
      if (parameter.type && parameter.type.name === "STRING" && args[index]) {
        var parameterKey = key(parameter.name);
        var aliasStateKey = "$ALIAS$V:" + frameId + ":" + parameterKey;
        aliases[parameterKey] = aliasStateKey;
        state[aliasStateKey] = this.fileKey(args[index], callerScope, callerContext, state);
        if (parameter.mode === "BYREF" && args[index].type === "Identifier") {
          byRefTargets[parameterKey] = { node: args[index], scope: callerScope, context: callerContext };
        }
      }
    }, this);
    this.collectLocalDeclarations(routine.declaration.body || [], scope);
    return { routine: routine, scope: scope, aliases: aliases, byRefTargets: byRefTargets, frameId: frameId, callStack: stack };
  };

  Analyzer.prototype.analyzeFileRoutineCall = function (name, args, state, callerScope, callerContext, callNode, expectedKind) {
    var routine = lookup(callerScope, name);
    if (!routine || routine.kind !== expectedKind) return;
    var context = this.createFileCallContext(routine, args || [], callerScope, callerContext, callNode, state);
    if (!context) return;
    this.analyzeFileBlock(routine.declaration.body || [], state, context.scope, context);
  };

  Analyzer.prototype.cloneFileState = function (state) {
    var copy = Object.create(null);
    Object.keys(state).forEach(function (k) { copy[k] = state[k]; });
    return copy;
  };

  Analyzer.prototype.mergeFileStates = function (states, node) {
    var merged = Object.create(null);
    var keys = Object.create(null);
    var anyUnknown = states.some(function (state) { return !!state.__ALL_UNKNOWN__; });
    states.forEach(function (state) {
      Object.keys(state).forEach(function (k) { if (k !== "__ALL_UNKNOWN__") keys[k] = true; });
    });
    Object.keys(keys).forEach(function (k) {
      if (k.indexOf("$VALUE$") === 0 || k.indexOf("$ALIAS$") === 0) {
        var firstValue = states.length && Object.prototype.hasOwnProperty.call(states[0], k) ? states[0][k] : null;
        var sameValue = states.every(function (state) {
          return (Object.prototype.hasOwnProperty.call(state, k) ? state[k] : null) === firstValue;
        });
        if (sameValue && firstValue !== null) merged[k] = firstValue;
        return;
      }
      var first = states.length ? (Object.prototype.hasOwnProperty.call(states[0], k) ? states[0][k] : "CLOSED") : "CLOSED";
      var same = states.every(function (state) {
        return (Object.prototype.hasOwnProperty.call(state, k) ? state[k] : "CLOSED") === first;
      });
      if (same && first !== "CLOSED") merged[k] = first;
      else if (!same) {
        merged[k] = "UNKNOWN";
        this.addDiagnostic("SEM014", "File '" + k.slice(2) + "' has different open/closed states across control-flow paths; later operations cannot be proven safe.", node, "warning");
      }
    }, this);
    if (anyUnknown) merged.__ALL_UNKNOWN__ = true;
    return merged;
  };

  Analyzer.prototype.replaceFileState = function (target, source) {
    Object.keys(target).forEach(function (k) { delete target[k]; });
    Object.keys(source).forEach(function (k) { target[k] = source[k]; });
  };

  Analyzer.prototype.analyzeFileExpression = function (node, state, scope, context) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(function (item) { this.analyzeFileExpression(item, state, scope, context); }, this);
      return;
    }
    if (node.type === "FunctionCall") {
      var args = node.arguments || [];
      args.forEach(function (argument) { this.analyzeFileExpression(argument, state, scope, context); }, this);
      if (key(node.name) === "EOF") {
        var fileKey = args.length ? this.fileKey(args[0], scope, context, state) : null;
        var mode = fileKey ? this.fileState(state, fileKey) : "UNKNOWN";
        if (mode !== "READ") {
          this.addDiagnostic("SEM014", "EOF can only be used when the identified file is definitely open FOR READ.", node, mode === "UNKNOWN" ? "warning" : "error");
        }
      } else {
        this.analyzeFileRoutineCall(node.name, args, state, scope, context, node, "function");
      }
      return;
    }
    Object.keys(node).forEach(function (property) {
      if (property === "span" || property === "type") return;
      var value = node[property];
      if (value && typeof value === "object") this.analyzeFileExpression(value, state, scope, context);
    }, this);
  };

  Analyzer.prototype.analyzeFileBlock = function (body, state, scope, context) {
    var terminated = false;
    (body || []).forEach(function (node) {
      if (terminated || !node) return;
      var fileKey, mode, nextState, branchStates;
      switch (node.type) {
        case "OpenFileStatement":
          this.analyzeFileExpression(node.file, state, scope, context);
          fileKey = this.fileKey(node.file, scope, context, state);
          if (!fileKey) return;
          mode = this.fileState(state, fileKey);
          if (mode !== "CLOSED") {
            this.addDiagnostic("SEM014", "OPENFILE cannot reopen a file that may already be open.", node);
          } else {
            state[fileKey] = node.mode;
          }
          return;
        case "ReadFileStatement":
          this.analyzeFileExpression(node.file, state, scope, context);
          fileKey = this.fileKey(node.file, scope, context, state);
          if (fileKey && this.fileState(state, fileKey) !== "READ") {
            this.addDiagnostic("SEM014", "READFILE requires the file to be definitely open FOR READ.", node);
          }
          return;
        case "WriteFileStatement":
          this.analyzeFileExpression(node.file, state, scope, context);
          this.analyzeFileExpression(node.value, state, scope, context);
          fileKey = this.fileKey(node.file, scope, context, state);
          mode = fileKey ? this.fileState(state, fileKey) : "UNKNOWN";
          if (fileKey && mode !== "WRITE" && mode !== "APPEND") {
            this.addDiagnostic("SEM014", "WRITEFILE requires the file to be definitely open FOR WRITE or APPEND.", node);
          }
          return;
        case "CloseFileStatement":
          this.analyzeFileExpression(node.file, state, scope, context);
          fileKey = this.fileKey(node.file, scope, context, state);
          if (!fileKey) return;
          mode = this.fileState(state, fileKey);
          if (mode === "CLOSED" || mode === "UNKNOWN") {
            this.addDiagnostic("SEM014", "CLOSEFILE requires the file to be definitely open.", node);
          } else {
            delete state[fileKey];
          }
          return;
        case "IfStatement":
          this.analyzeFileExpression(node.condition, state, scope, context);
          var thenState = this.cloneFileState(state);
          var elseState = this.cloneFileState(state);
          this.analyzeFileBlock(node.thenBody, thenState, scope, context);
          this.analyzeFileBlock(node.elseBody, elseState, scope, context);
          this.replaceFileState(state, this.mergeFileStates([thenState, elseState], node));
          if (this.statementAlwaysReturns(node)) terminated = true;
          return;
        case "CaseStatement":
          this.analyzeFileExpression(node.selector, state, scope, context);
          branchStates = [];
          (node.branches || []).forEach(function (branch) {
            this.analyzeFileExpression(branch.values || [], state, scope, context);
            var branchState = this.cloneFileState(state);
            this.analyzeFileBlock(branch.body, branchState, scope, context);
            branchStates.push(branchState);
          }, this);
          if (!node.otherwiseBody || node.otherwiseBody.length === 0) branchStates.push(this.cloneFileState(state));
          else {
            var otherwiseState = this.cloneFileState(state);
            this.analyzeFileBlock(node.otherwiseBody, otherwiseState, scope, context);
            branchStates.push(otherwiseState);
          }
          this.replaceFileState(state, this.mergeFileStates(branchStates, node));
          if (this.statementAlwaysReturns(node)) terminated = true;
          return;
        case "WhileStatement":
          this.analyzeFileExpression(node.condition, state, scope, context);
          if (node.condition && node.condition.type === "Literal" &&
              node.condition.literalType === "BOOLEAN" && node.condition.value === false) return;
          nextState = this.cloneFileState(state);
          this.analyzeFileBlock(node.body, nextState, scope, context);
          // A WHILE condition is evaluated again after each completed body.
          // Revisit it in the post-body state so file side effects in a called
          // function are not silently treated as one-time operations.
          this.analyzeFileExpression(node.condition, nextState, scope, context);
          this.replaceFileState(state, this.mergeFileStates([state, nextState], node));
          return;
        case "ForStatement":
          this.analyzeFileExpression(node.start, state, scope, context);
          this.analyzeFileExpression(node.end, state, scope, context);
          this.analyzeFileExpression(node.step, state, scope, context);
          nextState = this.cloneFileState(state);
          this.analyzeFileBlock(node.body, nextState, scope, context);
          this.replaceFileState(state, this.mergeFileStates([state, nextState], node));
          return;
        case "RepeatStatement":
          nextState = this.cloneFileState(state);
          this.analyzeFileBlock(node.body, nextState, scope, context);
          // REPEAT executes its body at least once. If every path through the
          // body returns, neither the UNTIL condition nor following statements
          // can execute, so do not analyse their file operations.
          if (this.returnsOnAllPaths(node.body || [])) {
            this.replaceFileState(state, nextState);
            terminated = true;
            return;
          }
          this.analyzeFileExpression(node.condition, nextState, scope, context);
          if (node.condition && node.condition.type === "Literal" &&
              node.condition.literalType === "BOOLEAN" && node.condition.value === true) {
            this.replaceFileState(state, nextState);
          } else {
            var repeatedState = this.cloneFileState(nextState);
            this.analyzeFileBlock(node.body, repeatedState, scope, context);
            this.analyzeFileExpression(node.condition, repeatedState, scope, context);
            this.replaceFileState(state, this.mergeFileStates([nextState, repeatedState], node));
          }
          return;
        case "AssignmentStatement":
          this.analyzeFileExpression(node.value, state, scope, context);
          if (node.target && node.target.type === "Identifier") {
            var targetNameKey = key(node.target.name);
            var targetSymbol = lookup(scope, node.target.name);
            var isFormal = context && targetSymbol && targetSymbol.kind === "parameter" &&
              Object.prototype.hasOwnProperty.call(context.aliases, targetNameKey);
            fileKey = this.fileKey(node.target, scope, context, state);
            var assignedFileIdentity = this.fileKey(node.value, scope, context, state);
            if (!(isFormal && targetSymbol.mode === "BYVAL") &&
                fileKey && this.fileState(state, fileKey) !== "CLOSED") {
              this.addDiagnostic("SEM014", "Do not change a filename variable while its file may be open.", node.target);
            }
            this.setFilenameIdentity(node.target, assignedFileIdentity, state, scope, context);
          }
          return;
        case "OutputStatement":
          this.analyzeFileExpression(node.values || [], state, scope, context);
          return;
        case "ProcedureCall":
          this.analyzeFileExpression(node.arguments || [], state, scope, context);
          this.analyzeFileRoutineCall(node.name, node.arguments || [], state, scope, context, node, "procedure");
          return;
        case "ReturnStatement":
          this.analyzeFileExpression(node.value, state, scope, context);
          terminated = true;
          return;
        default:
          return;
      }
    }, this);
  };

  Analyzer.prototype.reportOpenFilesAtEnd = function (state) {
    if (state.__ALL_UNKNOWN__) {
      this.addDiagnostic("SEM014", "One or more file states may remain open because a recursive routine call prevented complete analysis.", null, "warning");
    }
    Object.keys(state).forEach(function (fileKey) {
      if (fileKey === "__ALL_UNKNOWN__" || fileKey.indexOf("$VALUE$") === 0 || fileKey.indexOf("$ALIAS$") === 0) return;
      if (state[fileKey] === "UNKNOWN") {
        this.addDiagnostic("SEM014", "File '" + fileKey.slice(2) + "' may still be open at the end of the program.", null, "warning");
      } else {
        this.addDiagnostic("SEM014", "File '" + fileKey.slice(2) + "' is still open at the end of the program; CLOSEFILE is required.", null);
      }
    }, this);
  };

  Analyzer.prototype.run = function () {
    if (!this.ast || this.ast.type !== "Program") {
      this.addDiagnostic("SEM000", "Semantic analysis requires a Program AST.", this.ast);
      return this.result();
    }
    var body = this.ast.body || [];
    this.collectRecordNames(body);
    this.collectConstants(body, this.globalScope);
    this.resolveRecordFields(body);
    this.collectGlobalVariables(body);
    this.collectRoutineSignatures(body);
    this.analyzeBlock(body, this.globalScope, null);
    this.routines.forEach(function (routine) { this.analyzeRoutine(routine); }, this);
    var fileState = Object.create(null);
    this.analyzeFileBlock(body, fileState, this.globalScope);
    this.reportOpenFilesAtEnd(fileState);
    return this.result();
  };

  Analyzer.prototype.result = function () {
    var globalSymbols = [];
    Object.keys(this.globalScope.symbols).forEach(function (k) {
      var symbol = this.globalScope.symbols[k];
      globalSymbols.push({
        name: symbol.name,
        kind: symbol.kind,
        type: typeLabel(symbol.type || symbol.returnType || UNKNOWN)
      });
    }, this);
    return {
      diagnostics: this.diagnostics,
      symbols: globalSymbols,
      expressionTypes: this.expressionTypes,
      coverage: {
        declarations: true,
        expressionTypes: true,
        statementTypeChecks: true,
        routineSignaturesAndReturns: true,
        fileIdentifierTypes: true,
        topLevelFileLifecycle: true,
        routineFileLifecycle: true,
        fullRuntimeSemantics: false,
        runtimeExecution: false
      }
    };
  };

  function analyze(ast, options) {
    return new Analyzer(ast, options).run();
  }

  root.PseudocodeSemanticAnalyzer = {
    analyze: analyze,
    typeLabel: typeLabel
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
