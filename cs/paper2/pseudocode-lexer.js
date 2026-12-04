var PseudocodeLexer = (function () {
  "use strict";

  var KEYWORDS = new Set([
    "DECLARE", "CONSTANT", "TYPE", "ENDTYPE", "ARRAY",
    "INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN", "DATE",
    "PROCEDURE", "ENDPROCEDURE", "FUNCTION", "RETURNS", "ENDFUNCTION",
    "BYVAL", "BYREF", "CALL", "RETURN",
    "INPUT", "OUTPUT",
    "IF", "THEN", "ELSE", "ENDIF",
    "CASE", "OF", "OTHERWISE", "ENDCASE",
    "FOR", "TO", "STEP", "NEXT",
    "REPEAT", "UNTIL", "WHILE", "ENDWHILE",
    "OPENFILE", "READ", "WRITE", "APPEND", "READFILE", "WRITEFILE", "CLOSEFILE"
  ]);

  var WORD_OPERATORS = new Set(["DIV", "MOD", "AND", "OR", "NOT"]);
  var BUILT_IN_FUNCTIONS = new Set(["RIGHT", "LENGTH", "MID", "LCASE", "UCASE", "INT", "RAND", "EOF"]);

  function isDigit(ch) {
    return ch >= "0" && ch <= "9";
  }

  function isLetter(ch) {
    return (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z");
  }

  function isIdentifierPart(ch) {
    return isLetter(ch) || isDigit(ch) || ch === "_";
  }

  function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }

  function isSupportedDateFormat(format) {
    if (typeof format !== "string") return false;
    var parts = format.match(/dd|mm|yyyy/g);
    if (!parts || parts.length !== 3) return false;
    if (new Set(parts).size !== 3) return false;
    var separators = format.replace(/dd|mm|yyyy/g, "");
    return separators.length === 2 && separators[0] === separators[1] && (separators[0] === "/" || separators[0] === "-" || separators[0] === ".");
  }

  function datePattern(format) {
    return format.replace(/\./g, "\\.")
      .replace("dd", "([0-9]{2})")
      .replace("mm", "([0-9]{2})")
      .replace("yyyy", "([0-9]{4})");
  }
  function isValidDate(raw, format) {
    var match = raw.match(new RegExp("^" + datePattern(format) + "$"));
    if (!match) return false;
    var tokens = format.match(/dd|mm|yyyy/g);
    var values = {};
    tokens.forEach(function (token, index) { values[token] = Number(match[index + 1]); });
    var day = values.dd;
    var month = values.mm;
    var year = values.yyyy;
    if (year < 1 || month < 1 || month > 12 || day < 1) return false;
    var monthDays = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return day <= monthDays[month - 1];
  }

  function makeError(message, line, column) {
    var error = new Error(message + " (line " + line + ", column " + column + ")");
    error.name = "PseudocodeLexError";
    error.kind = "syntax";
    error.line = line;
    error.column = column;
    return error;
  }

  function lex(sourceText, options) {
    options = options || {};
    var requestedDateFormat = options.dateFormat || "dd/mm/yyyy";
    // Format tokens are case-insensitive: the guide uses dd/mm/yyyy while
    // examination Inserts may display DD/MM/YYYY.
    var dateFormat = typeof requestedDateFormat === "string"
      ? requestedDateFormat.toLowerCase()
      : requestedDateFormat;
    if (!isSupportedDateFormat(dateFormat)) {
      throw new Error("Unsupported DATE format '" + requestedDateFormat + "'");
    }
    var source = String(sourceText == null ? "" : sourceText);
    var tokens = [];
    var index = 0;
    var delimiterDepth = 0;
    var line = 1;
    var column = 1;

    function current(offset) {
      return source.charAt(index + (offset || 0));
    }

    function advance() {
      var ch = current();
      index += 1;
      if (ch === "\n") {
        line += 1;
        column = 1;
      } else {
        column += 1;
      }
      return ch;
    }

    function add(type, value, raw, startLine, startColumn) {
      tokens.push({
        type: type,
        value: value,
        raw: raw,
        line: startLine,
        column: startColumn,
        endLine: line,
        endColumn: column
      });
    }

    function fail(message, atLine, atColumn) {
      throw makeError(message, atLine == null ? line : atLine, atColumn == null ? column : atColumn);
    }

    while (index < source.length) {
      var ch = current();

      if (ch === " " || ch === "\t" || ch === "\f") {
        advance();
        continue;
      }

      if (ch === "\r" || ch === "\n") {
        var nlLine = line;
        var nlColumn = column;
        if (ch === "\r") {
          index += 1;
          if (current() === "\n") index += 1;
          line += 1;
          column = 1;
        } else {
          advance();
        }
        var previousToken = tokens[tokens.length - 1];
        var continuedAfterOperator = previousToken && previousToken.type === "OPERATOR";
        var continuedAfterComma = previousToken && previousToken.type === "PUNCTUATION" && previousToken.value === ",";
        var continuedAfterKeyword = previousToken && previousToken.type === "KEYWORD" &&
          ["TO", "STEP", "RETURNS"].indexOf(previousToken.value) !== -1;
        if (delimiterDepth === 0 && !continuedAfterOperator && !continuedAfterComma && !continuedAfterKeyword) {
          add("NEWLINE", "\n", "\n", nlLine, nlColumn);
        }
        continue;
      }

      if (ch === "/" && current(1) === "/") {
        while (index < source.length && current() !== "\n" && current() !== "\r") {
          advance();
        }
        continue;
      }

      var startLine = line;
      var startColumn = column;
      var rest = source.slice(index);

      // A task may state a DATE format. The default is dd/mm/yyyy;
      // only the configured exact shape takes priority over operators.
      var dateMatch = rest.match(new RegExp("^" + datePattern(dateFormat) + "(?![A-Za-z0-9_])"));
      if (dateMatch) {
        var dateRaw = dateMatch[0];
        if (!isValidDate(dateRaw, dateFormat)) {
          fail("Invalid calendar DATE literal '" + dateRaw + "' for format " + dateFormat, startLine, startColumn);
        }
        for (var d = 0; d < dateRaw.length; d += 1) advance();
        add("DATE_LITERAL", dateRaw, dateRaw, startLine, startColumn);
        continue;
      }

      if (ch === '"') {
        var stringRaw = advance();
        var stringValue = "";
        var closedString = false;
        while (index < source.length) {
          var stringChar = current();
          if (stringChar === "\n" || stringChar === "\r") {
            fail("STRING literal cannot cross a line break", startLine, startColumn);
          }
          if (stringChar === '"') {
            stringRaw += advance();
            closedString = true;
            break;
          }
          stringValue += advance();
          stringRaw += stringChar;
        }
        if (!closedString) fail("Unterminated STRING literal", startLine, startColumn);
        add("STRING_LITERAL", stringValue, stringRaw, startLine, startColumn);
        continue;
      }

      if (ch === "'") {
        var charRaw = advance();
        var charValue = "";
        var closedChar = false;
        while (index < source.length) {
          var charChar = current();
          if (charChar === "\n" || charChar === "\r") {
            fail("CHAR literal cannot cross a line break", startLine, startColumn);
          }
          if (charChar === "'") {
            charRaw += advance();
            closedChar = true;
            break;
          }
          charValue += advance();
          charRaw += charChar;
        }
        if (!closedChar) fail("Unterminated CHAR literal", startLine, startColumn);
        if (Array.from(charValue).length !== 1) fail("CHAR literal must contain exactly one character", startLine, startColumn);
        add("CHAR_LITERAL", charValue, charRaw, startLine, startColumn);
        continue;
      }

      if (isDigit(ch)) {
        var numberMatch = rest.match(/^\d+\.\d+/);
        if (numberMatch) {
          var realRaw = numberMatch[0];
          var realValue = Number(realRaw);
          if (!Number.isFinite(realValue)) {
            fail("REAL literal is outside the supported numeric range", startLine, startColumn);
          }
          if (realValue === 0 && /[1-9]/.test(realRaw)) {
            fail("REAL literal is too small to represent", startLine, startColumn);
          }
          for (var r = 0; r < realRaw.length; r += 1) advance();
          add("REAL_LITERAL", realValue, realRaw, startLine, startColumn);
          continue;
        }
        var integerMatch = rest.match(/^\d+/);
        var integerRaw = integerMatch[0];
        var integerValue = Number(integerRaw);
        if (!Number.isSafeInteger(integerValue)) {
          fail("INTEGER literal exceeds the supported safe integer range", startLine, startColumn);
        }
        for (var n = 0; n < integerRaw.length; n += 1) advance();
        if (current() === ".") {
          fail("REAL literal must have at least one digit after the decimal point", startLine, startColumn);
        }
        add("INTEGER_LITERAL", integerValue, integerRaw, startLine, startColumn);
        continue;
      }

      if (isLetter(ch)) {
        var identifierMatch = rest.match(/^[A-Za-z][A-Za-z0-9_]*/);
        var identifierRaw = identifierMatch[0];
        for (var a = 0; a < identifierRaw.length; a += 1) advance();
        var upper = identifierRaw.toUpperCase();
        if (upper === "TRUE" || upper === "FALSE") {
          add("BOOLEAN_LITERAL", upper === "TRUE", identifierRaw, startLine, startColumn);
        } else if (WORD_OPERATORS.has(upper)) {
          add("OPERATOR", upper, identifierRaw, startLine, startColumn);
        } else if (KEYWORDS.has(upper)) {
          add("KEYWORD", upper, identifierRaw, startLine, startColumn);
        } else {
          add("IDENTIFIER", identifierRaw, identifierRaw, startLine, startColumn);
        }
        continue;
      }

      var twoChar = source.slice(index, index + 2);
      if (twoChar === ">=" || twoChar === "<=" || twoChar === "<>") {
        advance();
        advance();
        add("OPERATOR", twoChar, twoChar, startLine, startColumn);
        continue;
      }

      if (ch === "←" || ch === "+" || ch === "-" || ch === "*" || ch === "/" ||
          ch === "&" || ch === "=" || ch === "<" || ch === ">" ) {
        advance();
        add("OPERATOR", ch, ch, startLine, startColumn);
        continue;
      }

      if (ch === ":" || ch === "," || ch === "." || ch === "[" || ch === "]" ||
          ch === "(" || ch === ")") {
        advance();
        if (ch === "[" || ch === "(") delimiterDepth += 1;
        if ((ch === "]" || ch === ")") && delimiterDepth > 0) delimiterDepth -= 1;
        add("PUNCTUATION", ch, ch, startLine, startColumn);
        continue;
      }

      fail("Unexpected character '" + ch + "'", startLine, startColumn);
    }

    tokens.push({
      type: "EOF",
      value: null,
      raw: "",
      line: line,
      column: column,
      endLine: line,
      endColumn: column
    });

    return tokens;
  }

  function lintStyle(sourceText, options) {
    var tokens = lex(sourceText, options);
    var diagnostics = [];
    tokens.forEach(function (token) {
      if (token.type === "KEYWORD" && token.raw !== token.value) {
        diagnostics.push({
          code: "STYLE_KEYWORD_UPPERCASE",
          severity: "warning",
          message: "Cambridge pseudocode keywords should be written in uppercase.",
          line: token.line,
          column: token.column
        });
      }
      if (token.type === "IDENTIFIER" && token.raw.length > 1 && !BUILT_IN_FUNCTIONS.has(token.value.toUpperCase())) {
        var hasUppercase = /[A-Z]/.test(token.raw);
        var hasLowercase = /[a-z]/.test(token.raw);
        if (!hasUppercase || !hasLowercase) {
          diagnostics.push({
            code: "STYLE_IDENTIFIER_MIXED_CASE",
            severity: "warning",
            message: "Cambridge pseudocode identifiers should use mixed case (camelCase or PascalCase).",
            line: token.line,
            column: token.column
          });
        }
      }
    });
    return diagnostics;
  }

  return {
    lex: lex,
    lintStyle: lintStyle,
    keywords: Array.from(KEYWORDS).sort(),
    operators: Array.from(WORD_OPERATORS).sort()
  };
}());
