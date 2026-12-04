var PseudocodeLexerTests = (function () {
  "use strict";

  function tokenSummary(tokens) {
    return tokens.map(function (token) {
      return token.type + ":" + (token.value === null ? "null" : String(token.value));
    });
  }

  function equalArrays(actual, expected) {
    return JSON.stringify(actual) === JSON.stringify(expected);
  }

  function run() {
    var results = [];
    function test(name, fn) {
      try {
        var result = fn();
        results.push({ name: name, pass: result === true, detail: result === true ? "" : String(result) });
      } catch (error) {
        results.push({ name: name, pass: false, detail: error.message });
      }
    }

    function tokens(source, expected, options) {
      return equalArrays(tokenSummary(PseudocodeLexer.lex(source, options)), expected);
    }

    function throws(source, messagePart, line, column) {
      try {
        PseudocodeLexer.lex(source);
        return "Expected an error but lexing succeeded";
      } catch (error) {
        return error.name === "PseudocodeLexError" &&
          error.message.indexOf(messagePart) !== -1 &&
          error.line === line && error.column === column;
      }
    }

    test("declaration and type keyword", function () {
      return tokens("DECLARE Total : INTEGER", [
        "KEYWORD:DECLARE", "IDENTIFIER:Total", "PUNCTUATION::",
        "KEYWORD:INTEGER", "EOF:null"
      ]);
    });

    test("FILE remains an ordinary identifier in the guide text-file syntax", function () {
      return tokens("DECLARE FILE : STRING", [
        "KEYWORD:DECLARE", "IDENTIFIER:FILE", "PUNCTUATION::",
        "KEYWORD:STRING", "EOF:null"
      ]);
    });

    test("complete Paper 2 keyword inventory", function () {
      var words = [
        "DECLARE", "CONSTANT", "TYPE", "ENDTYPE", "ARRAY",
        "INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN", "DATE",
        "PROCEDURE", "ENDPROCEDURE", "FUNCTION", "RETURNS", "ENDFUNCTION",
        "BYVAL", "BYREF", "CALL", "RETURN", "INPUT", "OUTPUT",
        "IF", "THEN", "ELSE", "ENDIF", "CASE", "OF", "OTHERWISE", "ENDCASE",
        "FOR", "TO", "STEP", "NEXT", "REPEAT", "UNTIL", "WHILE", "ENDWHILE",
        "OPENFILE", "READ", "WRITE", "APPEND", "READFILE", "WRITEFILE", "CLOSEFILE"
      ];
      var actual = PseudocodeLexer.lex(words.join(" "));
      return actual.length === words.length + 1 &&
        words.every(function (word, index) {
          return actual[index].type === "KEYWORD" && actual[index].value === word;
        }) && actual[actual.length - 1].type === "EOF";
    });

    test("complete Paper 2 operator inventory", function () {
      return tokens("← + - * / DIV MOD > < >= <= = <> AND OR NOT &", [
        "OPERATOR:←", "OPERATOR:+", "OPERATOR:-", "OPERATOR:*", "OPERATOR:/",
        "OPERATOR:DIV", "OPERATOR:MOD", "OPERATOR:>", "OPERATOR:<", "OPERATOR:>=",
        "OPERATOR:<=", "OPERATOR:=", "OPERATOR:<>", "OPERATOR:AND", "OPERATOR:OR",
        "OPERATOR:NOT", "OPERATOR:&", "EOF:null"
      ]);
    });

    test("guide built-in names remain callable identifiers", function () {
      return tokens("RIGHT LENGTH MID LCASE UCASE INT RAND EOF", [
        "IDENTIFIER:RIGHT", "IDENTIFIER:LENGTH", "IDENTIFIER:MID", "IDENTIFIER:LCASE",
        "IDENTIFIER:UCASE", "IDENTIFIER:INT", "IDENTIFIER:RAND", "IDENTIFIER:EOF", "EOF:null"
      ]);
    });

    test("A2-only guide words are not reserved by the Paper 2 lexer", function () {
      return tokens("RANDOM SEEK GETRECORD PUTRECORD CLASS ENDCLASS PUBLIC PRIVATE NEW INHERITS SUPER POINTER SET DEFINE", [
        "IDENTIFIER:RANDOM", "IDENTIFIER:SEEK", "IDENTIFIER:GETRECORD", "IDENTIFIER:PUTRECORD",
        "IDENTIFIER:CLASS", "IDENTIFIER:ENDCLASS", "IDENTIFIER:PUBLIC", "IDENTIFIER:PRIVATE",
        "IDENTIFIER:NEW", "IDENTIFIER:INHERITS", "IDENTIFIER:SUPER", "IDENTIFIER:POINTER",
        "IDENTIFIER:SET", "IDENTIFIER:DEFINE", "EOF:null"
      ]);
    });

    test("assignment and REAL", function () {
      return tokens("A ← 3.5", [
        "IDENTIFIER:A", "OPERATOR:←", "REAL_LITERAL:3.5", "EOF:null"
      ]);
    });

    test("DATE literal", function () {
      return tokens("BirthDate ← 04/12/2026", [
        "IDENTIFIER:BirthDate", "OPERATOR:←", "DATE_LITERAL:04/12/2026", "EOF:null"
      ]);
    });

    test("case-insensitive keywords", function () {
      return tokens("declare total : integer", [
        "KEYWORD:DECLARE", "IDENTIFIER:total", "PUNCTUATION::",
        "KEYWORD:INTEGER", "EOF:null"
      ]);
    });

    test("Boolean and word operators", function () {
      return tokens("IF A >= 3 AND NOT FALSE THEN", [
        "KEYWORD:IF", "IDENTIFIER:A", "OPERATOR:>=", "INTEGER_LITERAL:3",
        "OPERATOR:AND", "OPERATOR:NOT", "BOOLEAN_LITERAL:false",
        "KEYWORD:THEN", "EOF:null"
      ]);
    });

    test("array-of-record chained access tokens", function () {
      return tokens("Students[Index].Score", [
        "IDENTIFIER:Students", "PUNCTUATION:[", "IDENTIFIER:Index",
        "PUNCTUATION:]", "PUNCTUATION:.", "IDENTIFIER:Score", "EOF:null"
      ]);
    });

    test("comment is ignored and newline retained", function () {
      return tokens("A ← 1 // note\nOUTPUT A", [
        "IDENTIFIER:A", "OPERATOR:←", "INTEGER_LITERAL:1", "NEWLINE:\n",
        "KEYWORD:OUTPUT", "IDENTIFIER:A", "EOF:null"
      ]);
    });

    test("CRLF newline", function () {
      return tokens("A ← 1\r\nB ← 2", [
        "IDENTIFIER:A", "OPERATOR:←", "INTEGER_LITERAL:1", "NEWLINE:\n",
        "IDENTIFIER:B", "OPERATOR:←", "INTEGER_LITERAL:2", "EOF:null"
      ]);
    });

    test("newline inside array brackets is suppressed", function () {
      return tokens("DECLARE Grid : ARRAY[1:3,\n1:3] OF INTEGER", [
        "KEYWORD:DECLARE", "IDENTIFIER:Grid", "PUNCTUATION::",
        "KEYWORD:ARRAY", "PUNCTUATION:[", "INTEGER_LITERAL:1",
        "PUNCTUATION::", "INTEGER_LITERAL:3", "PUNCTUATION:,",
        "INTEGER_LITERAL:1", "PUNCTUATION::", "INTEGER_LITERAL:3",
        "PUNCTUATION:]", "KEYWORD:OF", "KEYWORD:INTEGER", "EOF:null"
      ]);
    });

    test("newline inside parameter parentheses is suppressed", function () {
      var result = PseudocodeLexer.lex("FUNCTION Add(\nA : INTEGER,\nB : INTEGER\n) RETURNS INTEGER");
      return result.filter(function (token) { return token.type === "NEWLINE"; }).length === 0;
    });

    test("source positions advance across suppressed newlines", function () {
      return throws("Call(\n @)", "Unexpected character", 2, 2);
    });

    test("empty STRING literal", function () {
      return tokens('OUTPUT ""', [
        "KEYWORD:OUTPUT", "STRING_LITERAL:", "EOF:null"
      ]);
    });

    test("single-character CHAR literal", function () {
      return tokens("A ← 'Z'", [
        "IDENTIFIER:A", "OPERATOR:←", "CHAR_LITERAL:Z", "EOF:null"
      ]);
    });

    test("single Unicode code point CHAR literal", function () {
      return tokens("A ← '😀'", [
        "IDENTIFIER:A", "OPERATOR:←", "CHAR_LITERAL:😀", "EOF:null"
      ]);
    });

    test("DIV MOD AND OR NOT tokens", function () {
      return tokens("A DIV B MOD C AND D OR NOT E", [
        "IDENTIFIER:A", "OPERATOR:DIV", "IDENTIFIER:B", "OPERATOR:MOD",
        "IDENTIFIER:C", "OPERATOR:AND", "IDENTIFIER:D", "OPERATOR:OR",
        "OPERATOR:NOT", "IDENTIFIER:E", "EOF:null"
      ]);
    });

    test("two-character relational operators", function () {
      return tokens("A <> B <= C >= D", [
        "IDENTIFIER:A", "OPERATOR:<>", "IDENTIFIER:B", "OPERATOR:<=",
        "IDENTIFIER:C", "OPERATOR:>=", "IDENTIFIER:D", "EOF:null"
      ]);
    });

    test("identifier with underscore and digits", function () {
      return tokens("Student_Record2 ← 1", [
        "IDENTIFIER:Student_Record2", "OPERATOR:←", "INTEGER_LITERAL:1", "EOF:null"
      ]);
    });

    test("valid leap DATE", function () {
      return tokens("D ← 29/02/2024", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:29/02/2024", "EOF:null"
      ]);
    });

    test("negative REAL is unary minus plus REAL token", function () {
      return tokens("Rate ← -3.2", [
        "IDENTIFIER:Rate", "OPERATOR:←", "OPERATOR:-",
        "REAL_LITERAL:3.2", "EOF:null"
      ]);
    });

    test("multi-character CHAR rejected", function () {
      return throws("'AB'", "exactly one character", 1, 1);
    });

    test("empty CHAR rejected", function () {
      return throws("''", "exactly one character", 1, 1);
    });

    test("unterminated STRING rejected", function () {
      return throws('"hello', "Unterminated STRING", 1, 1);
    });

    test("REAL without fractional digit rejected", function () {
      return throws("3.", "digit after the decimal point", 1, 1);
    });

    test("invalid calendar DATE rejected", function () {
      return throws("31/02/2026", "Invalid calendar DATE", 1, 1);
    });

    test("invalid leap DATE rejected", function () {
      return throws("29/02/2023", "Invalid calendar DATE", 1, 1);
    });

    test("year zero DATE rejected", function () {
      return throws("01/01/0000", "Invalid calendar DATE", 1, 1);
    });

    test("unexpected character reports its source position", function () {
      return throws("A @ B", "Unexpected character", 1, 3);
    });

    test("second-line source position", function () {
      return throws("A ← 1\n    @", "Unexpected character", 2, 5);
    });


    test("CR-only newline", function () {
      return tokens("A ← 1\rB ← 2", [
        "IDENTIFIER:A", "OPERATOR:←", "INTEGER_LITERAL:1", "NEWLINE:\n",
        "IDENTIFIER:B", "OPERATOR:←", "INTEGER_LITERAL:2", "EOF:null"
      ]);
    });

    test("comment ends correctly at CR-only newline", function () {
      return tokens("A ← 1 // note\rOUTPUT A", [
        "IDENTIFIER:A", "OPERATOR:←", "INTEGER_LITERAL:1", "NEWLINE:\n",
        "KEYWORD:OUTPUT", "IDENTIFIER:A", "EOF:null"
      ]);
    });

    test("century leap DATE is valid in year 2000", function () {
      return tokens("D ← 29/02/2000", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:29/02/2000", "EOF:null"
      ]);
    });

    test("century non-leap DATE is invalid in year 1900", function () {
      return throws("29/02/1900", "Invalid calendar DATE", 1, 1);
    });

    test("first supported positive DATE year", function () {
      return tokens("D ← 01/01/0001", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:01/01/0001", "EOF:null"
      ]);
    });

    test("DATE followed by punctuation remains a DATE token", function () {
      return tokens("OUTPUT 04/12/2026, 1", [
        "KEYWORD:OUTPUT", "DATE_LITERAL:04/12/2026", "PUNCTUATION:,",
        "INTEGER_LITERAL:1", "EOF:null"
      ]);
    });

    test("DATE prefix followed by identifier is not accepted as a DATE token", function () {
      return tokens("D ← 04/12/2026X", [
        "IDENTIFIER:D", "OPERATOR:←", "INTEGER_LITERAL:4", "OPERATOR:/",
        "INTEGER_LITERAL:12", "OPERATOR:/", "INTEGER_LITERAL:2026",
        "IDENTIFIER:X", "EOF:null"
      ]);
    });

    test("DATE prefix followed by underscore identifier is not accepted as DATE", function () {
      return throws("D ← 04/12/2026_name", "Unexpected character", 1, 15);
    });


    test("task-stated mm/dd/yyyy DATE format is configurable", function () {
      return tokens("D ← 12/31/2026", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:12/31/2026", "EOF:null"
      ], { dateFormat: "mm/dd/yyyy" });
    });

    test("task-stated yyyy-mm-dd DATE format is configurable", function () {
      return tokens("D ← 2026-12-04", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:2026-12-04", "EOF:null"
      ], { dateFormat: "yyyy-mm-dd" });
    });

    test("all supported task-stated DATE format patterns tokenize", function () {
      var cases = [
        ["04-12-2026", "dd-mm-yyyy"],
        ["12-31-2026", "mm-dd-yyyy"],
        ["2026/12/04", "yyyy/mm/dd"]
      ];
      return cases.every(function (item) {
        var result = PseudocodeLexer.lex(item[0], { dateFormat: item[1] });
        return result.length === 2 && result[0].type === "DATE_LITERAL" && result[0].raw === item[0];
      });
    });

    test("task-stated dotted DATE format is configurable", function () {
      return tokens("D ← 04.12.2026", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:04.12.2026", "EOF:null"
      ], { dateFormat: "dd.mm.yyyy" });
    });

    test("DATE format accepts each component order with supported separators", function () {
      var cases = [
        ["04/12/2026", "dd/mm/yyyy"],
        ["12/04/2026", "mm/dd/yyyy"],
        ["2026/12/04", "yyyy/mm/dd"],
        ["04-12-2026", "dd-mm-yyyy"],
        ["12-04-2026", "mm-dd-yyyy"],
        ["2026-12-04", "yyyy-mm-dd"],
        ["04.12.2026", "dd.mm.yyyy"],
        ["12.04.2026", "mm.dd.yyyy"],
        ["2026.12.04", "yyyy.mm.dd"]
      ];
      return cases.every(function (item) {
        var result = PseudocodeLexer.lex(item[0], { dateFormat: item[1] });
        return result.length === 2 && result[0].type === "DATE_LITERAL";
      });
    });

    test("configured DATE format validates real calendar dates", function () {
      try {
        PseudocodeLexer.lex("31/04/2026", { dateFormat: "dd/mm/yyyy" });
        return "Expected invalid calendar date";
      } catch (error) {
        return error.name === "PseudocodeLexError" && error.message.indexOf("Invalid calendar DATE") !== -1;
      }
    });

    test("default DATE format remains dd/mm/yyyy", function () {
      return tokens("D ← 04/12/2026", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:04/12/2026", "EOF:null"
      ]);
    });

    test("unsupported DATE format is rejected explicitly", function () {
      try {
        PseudocodeLexer.lex("D ← 2026.12.04", { dateFormat: "yyyy.mm.dd" });
        return "Expected unsupported DATE format error";
      } catch (error) {
        return error.message.indexOf("Unsupported DATE format") !== -1;
      }
    });

    test("TRUE and FALSE are BOOLEAN_LITERAL tokens", function () {
      return tokens("OUTPUT TRUE, false", [
        "KEYWORD:OUTPUT", "BOOLEAN_LITERAL:true", "PUNCTUATION:,",
        "BOOLEAN_LITERAL:false", "EOF:null"
      ]);
    });

    test("maximum safe INTEGER literal is accepted exactly", function () {
      return tokens("9007199254740991", [
        "INTEGER_LITERAL:9007199254740991", "EOF:null"
      ]);
    });

    test("INTEGER literal beyond safe range is rejected", function () {
      return throws("9007199254740992", "safe integer range", 1, 1);
    });

    test("REAL literal overflow is rejected", function () {
      return throws("9".repeat(400) + ".0", "outside the supported numeric range", 1, 1);
    });

    test("REAL literal underflow is rejected", function () {
      return throws("0." + "0".repeat(400) + "1", "too small to represent", 1, 1);
    });

    test("keyword raw spelling is preserved for exam-style case lint", function () {
      var token = PseudocodeLexer.lex("declare")[0];
      return token.type === "KEYWORD" && token.value === "DECLARE" && token.raw === "declare";
    });

    test("style lint warns for lowercase keywords without blocking lexing", function () {
      var diagnostics = PseudocodeLexer.lintStyle("declare Total : integer");
      return diagnostics.length === 2 &&
        diagnostics[0].code === "STYLE_KEYWORD_UPPERCASE" &&
        diagnostics[0].severity === "warning" &&
        diagnostics[0].line === 1 && diagnostics[0].column === 1 &&
        diagnostics[1].column === 17;
    });

    test("style lint warns for non-mixed-case multi-character identifiers", function () {
      var diagnostics = PseudocodeLexer.lintStyle("studentname ← 1");
      return diagnostics.length === 1 &&
        diagnostics[0].code === "STYLE_IDENTIFIER_MIXED_CASE" &&
        diagnostics[0].severity === "warning" &&
        diagnostics[0].column === 1;
    });

    test("style lint accepts PascalCase, camelCase and conventional single-letter identifiers", function () {
      return PseudocodeLexer.lintStyle("StudentName ← studentCount + i").length === 0;
    });

    test("style lint exempts guide-defined uppercase built-in function names", function () {
      return PseudocodeLexer.lintStyle("OUTPUT LENGTH(Name), RIGHT(Text, 2), EOF(FileName)").length === 0;
    });

    test("style lint warns for all-uppercase multi-character identifiers", function () {
      var diagnostics = PseudocodeLexer.lintStyle("TOTAL ← 1");
      return diagnostics.length === 1 && diagnostics[0].code === "STYLE_IDENTIFIER_MIXED_CASE";
    });

    test("style lint accepts uppercase keywords", function () {
      return PseudocodeLexer.lintStyle("DECLARE Total : INTEGER").length === 0;
    });

    test("style lint preserves permissive parsing of mixed keyword case", function () {
      var tokens = PseudocodeLexer.lex("DeClArE Total : InTeGeR");
      return tokens[0].type === "KEYWORD" && tokens[3].type === "KEYWORD" &&
        PseudocodeLexer.lintStyle("DeClArE Total : InTeGeR").length === 2;
    });

    test("mixed-case identifier spelling is preserved", function () {
      var token = PseudocodeLexer.lex("StudentName_2")[0];
      return token.type === "IDENTIFIER" && token.value === "StudentName_2" && token.raw === "StudentName_2";
    });

    test("accented identifier characters are rejected", function () {
      return throws("Café", "Unexpected character", 1, 4);
    });

    test("DATE literal and slash-division sequences remain distinct", function () {
      return tokens("04/12/2026 A / B / C", [
        "DATE_LITERAL:04/12/2026", "IDENTIFIER:A", "OPERATOR:/",
        "IDENTIFIER:B", "OPERATOR:/", "IDENTIFIER:C", "EOF:null"
      ]);
    });

    return {
      total: results.length,
      passed: results.filter(function (result) { return result.pass; }).length,
      failed: results.filter(function (result) { return !result.pass; }),
      results: results
    };
  }

  return { run: run };
}());

      try {
        PseudocodeLexer.lex("31/04/2026", { dateFormat: "dd/mm/yyyy" });
        return "Expected invalid calendar date";
      } catch (error) {
        return error.name === "PseudocodeLexError" && error.message.indexOf("Invalid calendar DATE") !== -1;
      }
    });

    test("default DATE format remains dd/mm/yyyy", function () {
      return tokens("D ← 04/12/2026", [
        "IDENTIFIER:D", "OPERATOR:←", "DATE_LITERAL:04/12/2026", "EOF:null"
      ]);
    });

    test("unsupported DATE format is rejected explicitly", function () {
      try {
        PseudocodeLexer.lex("D ← 2026.12.04", { dateFormat: "yyyy.mm.dd" });
        return "Expected unsupported DATE format error";
      } catch (error) {
        return error.message.indexOf("Unsupported DATE format") !== -1;
      }
    });

    test("TRUE and FALSE are BOOLEAN_LITERAL tokens", function () {
      return tokens("OUTPUT TRUE, false", [
        "KEYWORD:OUTPUT", "BOOLEAN_LITERAL:true", "PUNCTUATION:,",
        "BOOLEAN_LITERAL:false", "EOF:null"
      ]);
    });

    test("maximum safe INTEGER literal is accepted exactly", function () {
      return tokens("9007199254740991", [
        "INTEGER_LITERAL:9007199254740991", "EOF:null"
      ]);
    });

    test("INTEGER literal beyond safe range is rejected", function () {
      return throws("9007199254740992", "safe integer range", 1, 1);
    });

    test("REAL literal overflow is rejected", function () {
      return throws("9".repeat(400) + ".0", "outside the supported numeric range", 1, 1);
    });

    test("REAL literal underflow is rejected", function () {
      return throws("0." + "0".repeat(400) + "1", "too small to represent", 1, 1);
    });

    test("keyword raw spelling is preserved for exam-style case lint", function () {
      var token = PseudocodeLexer.lex("declare")[0];
      return token.type === "KEYWORD" && token.value === "DECLARE" && token.raw === "declare";
    });

    test("style lint warns for lowercase keywords without blocking lexing", function () {
      var diagnostics = PseudocodeLexer.lintStyle("declare Total : integer");
      return diagnostics.length === 2 &&
        diagnostics[0].code === "STYLE_KEYWORD_UPPERCASE" &&
        diagnostics[0].severity === "warning" &&
        diagnostics[0].line === 1 && diagnostics[0].column === 1 &&
        diagnostics[1].column === 17;
    });

    test("style lint warns for non-mixed-case multi-character identifiers", function () {
      var diagnostics = PseudocodeLexer.lintStyle("studentname ← 1");
      return diagnostics.length === 1 &&
        diagnostics[0].code === "STYLE_IDENTIFIER_MIXED_CASE" &&
        diagnostics[0].severity === "warning" &&
        diagnostics[0].column === 1;
    });

    test("style lint accepts PascalCase, camelCase and conventional single-letter identifiers", function () {
      return PseudocodeLexer.lintStyle("StudentName ← studentCount + i").length === 0;
    });

    test("style lint exempts guide-defined uppercase built-in function names", function () {
      return PseudocodeLexer.lintStyle("OUTPUT LENGTH(Name), RIGHT(Text, 2), EOF(FileName)").length === 0;
    });

    test("style lint warns for all-uppercase multi-character identifiers", function () {
      var diagnostics = PseudocodeLexer.lintStyle("TOTAL ← 1");
      return diagnostics.length === 1 && diagnostics[0].code === "STYLE_IDENTIFIER_MIXED_CASE";
    });

    test("style lint accepts uppercase keywords", function () {
      return PseudocodeLexer.lintStyle("DECLARE Total : INTEGER").length === 0;
    });

    test("style lint preserves permissive parsing of mixed keyword case", function () {
      var tokens = PseudocodeLexer.lex("DeClArE Total : InTeGeR");
      return tokens[0].type === "KEYWORD" && tokens[3].type === "KEYWORD" &&
        PseudocodeLexer.lintStyle("DeClArE Total : InTeGeR").length === 2;
    });

    test("mixed-case identifier spelling is preserved", function () {
      var token = PseudocodeLexer.lex("StudentName_2")[0];
      return token.type === "IDENTIFIER" && token.value === "StudentName_2" && token.raw === "StudentName_2";
    });

    test("accented identifier characters are rejected", function () {
      return throws("Café", "Unexpected character", 1, 4);
    });

    test("DATE literal and slash-division sequences remain distinct", function () {
      return tokens("04/12/2026 A / B / C", [
        "DATE_LITERAL:04/12/2026", "IDENTIFIER:A", "OPERATOR:/",
        "IDENTIFIER:B", "OPERATOR:/", "IDENTIFIER:C", "EOF:null"
      ]);
    });

    return {
      total: results.length,
      passed: results.filter(function (result) { return result.pass; }).length,
      failed: results.filter(function (result) { return !result.pass; }),
      results: results
    };
  }

  return { run: run };
}());
