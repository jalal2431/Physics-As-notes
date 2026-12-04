(function (root) {
  "use strict";

  function noErrors(result) {
    return result.diagnostics.filter(function (item) { return item.severity === "error"; }).length === 0;
  }

  function hasCode(result, code) {
    return result.diagnostics.some(function (item) { return item.code === code && item.severity === "error"; });
  }

  function hasWarning(result, code) {
    return result.diagnostics.some(function (item) { return item.code === code && item.severity === "warning"; });
  }

  function run(PseudocodeParser, PseudocodeSemanticAnalyzer) {
    var results = [];
    function analyze(source, options) {
      var parsed = PseudocodeParser.parse(source);
      if (!parsed.ast) {
        return { diagnostics: parsed.diagnostics.map(function (item) {
          return { code: "PARSE", severity: "error", message: item.message };
        }) };
      }
      return PseudocodeSemanticAnalyzer.analyze(parsed.ast, options);
    }
    function test(name, fn) {
      try {
        var outcome = fn();
        results.push({ name: name, passed: outcome === true, detail: outcome === true ? null : outcome });
      } catch (error) {
        results.push({ name: name, passed: false, detail: error.message });
      }
    }

    test("declared scalar variables and same-type assignment are accepted", function () {
      return noErrors(analyze("DECLARE Count : INTEGER\nCount ← 4"));
    });

    test("undeclared identifier is diagnosed", function () {
      return hasCode(analyze("Count ← 4"), "SEM001");
    });

    test("duplicate declarations are case-insensitive", function () {
      return hasCode(analyze("DECLARE Count : INTEGER\nDECLARE count : REAL"), "SEM002");
    });

    test("record declaration and valid field access are accepted", function () {
      return noErrors(analyze("TYPE Student\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE Pupil : Student\nPupil.Age ← 17"));
    });

    test("unknown record field is diagnosed", function () {
      return hasCode(analyze("TYPE Student\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE Pupil : Student\nOUTPUT Pupil.Mark"), "SEM006");
    });

    test("unknown named type is diagnosed", function () {
      return hasCode(analyze("DECLARE Item : MissingRecord"), "SEM003");
    });

    test("one-dimensional array with integer index is accepted", function () {
      return noErrors(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nA[2] ← 7"));
    });

    test("non-integer array index is diagnosed", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nOUTPUT A[1.5]"), "SEM005");
    });

    test("constant out-of-bounds array index is diagnosed", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nOUTPUT A[4]"), "SEM005");
    });

    test("array access with the wrong dimension count is diagnosed", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3,1:3] OF INTEGER\nOUTPUT A[1]"), "SEM005");
    });

    test("incompatible scalar assignment is diagnosed", function () {
      return hasCode(analyze("DECLARE Count : INTEGER\nCount ← \"hello\""), "SEM004");
    });

    test("implicit INTEGER-to-REAL assignment is rejected", function () {
      return hasCode(analyze("DECLARE Value : REAL\nValue ← 2"), "SEM004");
    });

    test("division of INTEGER operands is accepted into a REAL target", function () {
      return noErrors(analyze("DECLARE Result : REAL\nResult ← 4 / 2"));
    });

    test("DIV rejects REAL operands", function () {
      return hasCode(analyze("DECLARE Result : INTEGER\nResult ← 4.0 DIV 2"), "SEM007");
    });

    test("IF condition must be BOOLEAN", function () {
      return hasCode(analyze("IF 1 THEN\nOUTPUT 1\nENDIF"), "SEM007");
    });

    test("AND requires BOOLEAN operands", function () {
      return hasCode(analyze("IF 1 AND TRUE THEN\nOUTPUT 1\nENDIF"), "SEM007");
    });

    test("STRING concatenation is accepted", function () {
      return noErrors(analyze("DECLARE S : STRING\nS ← \"A\" & \"B\""));
    });

    test("STRING concatenation rejects numeric coercion", function () {
      return hasCode(analyze("DECLARE S : STRING\nS ← \"A\" & 2"), "SEM007");
    });

    test("core LENGTH signature accepts STRING", function () {
      return noErrors(analyze("OUTPUT LENGTH(\"abc\")"));
    });

    test("core LENGTH signature rejects INTEGER", function () {
      return hasCode(analyze("OUTPUT LENGTH(123)"), "SEM010");
    });

    test("user-defined function call with correct argument is accepted", function () {
      return noErrors(analyze("FUNCTION DoubleValue(X : INTEGER) RETURNS INTEGER\nRETURN X * 2\nENDFUNCTION\nDECLARE Result : INTEGER\nResult ← DoubleValue(3)"));
    });

    test("procedure call rejects wrong argument type", function () {
      return hasCode(analyze("PROCEDURE ShowValue(X : INTEGER)\nOUTPUT X\nENDPROCEDURE\nCALL ShowValue(\"x\")"), "SEM010");
    });

    test("BYREF procedure argument must be assignable", function () {
      return hasCode(analyze("PROCEDURE Increment(BYREF X : INTEGER)\nX ← X + 1\nENDPROCEDURE\nCALL Increment(1)"), "SEM011");
    });

    test("function BYREF parameter is rejected", function () {
      return hasCode(analyze("FUNCTION F(BYREF X : INTEGER) RETURNS INTEGER\nRETURN X\nENDFUNCTION"), "SEM011");
    });

    test("RETURN outside a function is rejected", function () {
      return hasCode(analyze("RETURN 1"), "SEM012");
    });

    test("function return type mismatch is diagnosed", function () {
      return hasCode(analyze("FUNCTION F() RETURNS INTEGER\nRETURN \"x\"\nENDFUNCTION"), "SEM012");
    });

    test("function missing a return path is diagnosed", function () {
      return hasCode(analyze("FUNCTION F(X : INTEGER) RETURNS INTEGER\nIF X > 0 THEN\nRETURN X\nENDIF\nENDFUNCTION"), "SEM012");
    });

    test("function returning from both IF branches is accepted", function () {
      return noErrors(analyze("FUNCTION F(X : INTEGER) RETURNS INTEGER\nIF X > 0 THEN\nRETURN X\nELSE\nRETURN 0\nENDIF\nENDFUNCTION"));
    });

    test("unconditional RETURN satisfies return-path analysis", function () {
      return noErrors(analyze("FUNCTION F() RETURNS INTEGER\nRETURN 1\nOUTPUT 2\nENDFUNCTION"));
    });

    test("FOR bounds must be INTEGER", function () {
      return hasCode(analyze("DECLARE I : INTEGER\nFOR I ← 1.5 TO 4\nOUTPUT I\nNEXT I"), "SEM009");
    });

    test("mismatched NEXT identifier produces a consistency warning", function () {
      return hasWarning(analyze("DECLARE I : INTEGER\nFOR I ← 1 TO 3\nOUTPUT I\nNEXT J"), "SEM009");
    });

    test("CASE label type must match selector", function () {
      return hasCode(analyze("DECLARE Choice : INTEGER\nCASE OF Choice\n'A' : OUTPUT 1\nENDCASE"), "SEM008");
    });

    test("INPUT cannot target a constant", function () {
      return hasCode(analyze("CONSTANT Limit = 5\nINPUT Limit"), "SEM004");
    });

    test("FILE-typed declaration remains explicitly unresolved", function () {
      return hasCode(analyze("DECLARE DataFile : FILE"), "SEM003");
    });

    test("Insert-supplied DATE function is accepted when registered", function () {
      var source = "DECLARE D : DATE\nDECLARE M : INTEGER\nM ← MONTH(D)";
      var options = { insertFunctions: [{ name: "MONTH", parameters: [{ type: "DATE" }], returnType: "INTEGER" }] };
      return noErrors(analyze(source, options));
    });

    test("historical Insert function is unknown when absent from active Insert", function () {
      return hasCode(analyze("DECLARE D : DATE\nOUTPUT MONTH(D)"), "SEM013");
    });

    test("Insert function union parameter types accept CHAR", function () {
      var source = "DECLARE C : CHAR\nOUTPUT IS_NUM(C)";
      var options = { insertFunctions: [{ name: "IS_NUM", parameters: [{ types: ["CHAR", "STRING"] }], returnType: "BOOLEAN" }] };
      return noErrors(analyze(source, options));
    });

    test("Insert function union parameter types reject INTEGER", function () {
      var source = "OUTPUT IS_NUM(12)";
      var options = { insertFunctions: [{ name: "IS_NUM", parameters: [{ types: ["CHAR", "STRING"] }], returnType: "BOOLEAN" }] };
      return hasCode(analyze(source, options), "SEM010");
    });

    test("file identifier must be a literal or STRING variable, not an expression", function () {
      return hasCode(analyze("OPENFILE (\"a\" & \".txt\") FOR READ"), "PARSE");
    });

    test("READFILE destination must be STRING", function () {
      return hasCode(analyze("DECLARE N : INTEGER\nOPENFILE \"a.txt\" FOR READ\nREADFILE \"a.txt\", N\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("WRITEFILE requires STRING data", function () {
      return hasCode(analyze("OPENFILE \"a.txt\" FOR WRITE\nWRITEFILE \"a.txt\", 42\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("routine names cannot collide with guide built-in function names", function () {
      return hasCode(analyze("FUNCTION LENGTH(X : STRING) RETURNS INTEGER\nRETURN 1\nENDFUNCTION"), "SEM010");
    });

    test("BYREF mode marker continues to following parameters", function () {
      var source = "PROCEDURE P(BYREF A : INTEGER, B : INTEGER)\nA ← A + B\nENDPROCEDURE\nDECLARE X : INTEGER\nCALL P(X, 2)";
      return hasCode(analyze(source), "SEM011");
    });

    test("file operations accept a literal filename", function () {
      return noErrors(analyze("DECLARE Line : STRING\nOPENFILE \"a.txt\" FOR READ\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("file operations accept a declared STRING filename variable", function () {
      return noErrors(analyze("DECLARE FileName : STRING\nDECLARE Line : STRING\nFileName ← \"a.txt\"\nOPENFILE FileName FOR READ\nREADFILE FileName, Line\nCLOSEFILE FileName"));
    });

    test("array assignment accepts matching shapes and element types", function () {
      return noErrors(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nDECLARE B : ARRAY[4:6] OF INTEGER\nA ← B"));
    });

    test("array assignment rejects different sizes", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nDECLARE B : ARRAY[1:4] OF INTEGER\nA ← B"), "SEM004");
    });

    test("record assignment accepts the same declared record type", function () {
      return noErrors(analyze("TYPE R\nDECLARE X : INTEGER\nENDTYPE\nDECLARE A : R\nDECLARE B : R\nA ← B"));
    });

    test("record assignment rejects a different record type", function () {
      return hasCode(analyze("TYPE R\nDECLARE X : INTEGER\nENDTYPE\nTYPE S\nDECLARE X : INTEGER\nENDTYPE\nDECLARE A : R\nDECLARE B : S\nA ← B"), "SEM004");
    });

    test("procedure cannot be used as an expression", function () {
      return hasCode(analyze("PROCEDURE P()\nOUTPUT 1\nENDPROCEDURE\nOUTPUT P()"), "SEM010");
    });

    test("function cannot be called with CALL", function () {
      return hasCode(analyze("FUNCTION F() RETURNS INTEGER\nRETURN 1\nENDFUNCTION\nCALL F()"), "SEM010");
    });

    test("routine can access a declared global variable", function () {
      return noErrors(analyze("DECLARE G : INTEGER\nPROCEDURE P()\nG ← G + 1\nENDPROCEDURE\nCALL P()"));
    });

    test("local variable does not leak into another routine", function () {
      return hasCode(analyze("PROCEDURE P()\nDECLARE LocalValue : INTEGER\nLocalValue ← 1\nENDPROCEDURE\nPROCEDURE Q()\nOUTPUT LocalValue\nENDPROCEDURE"), "SEM001");
    });

    test("array bound expressions must be INTEGER", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1.5:3] OF INTEGER"), "SEM005");
    });

    test("duplicate record fields are diagnosed", function () {
      return hasCode(analyze("TYPE R\nDECLARE X : INTEGER\nDECLARE x : REAL\nENDTYPE"), "SEM002");
    });

    test("EOF accepts a STRING filename literal", function () {
      return noErrors(analyze("OPENFILE \"a.txt\" FOR READ\nOUTPUT EOF(\"a.txt\")\nCLOSEFILE \"a.txt\""));
    });

    test("EOF rejects a non-STRING argument", function () {
      return hasCode(analyze("DECLARE N : INTEGER\nOUTPUT EOF(N)"), "SEM014");
    });

    test("FOR STEP zero is rejected as a workshop rule", function () {
      return hasCode(analyze("DECLARE I : INTEGER\nFOR I ← 1 TO 3 STEP 0\nOUTPUT I\nNEXT I"), "SEM009");
    });

    test("WHILE condition must be BOOLEAN", function () {
      return hasCode(analyze("WHILE 1\nOUTPUT 1\nENDWHILE"), "SEM007");
    });

    test("REPEAT UNTIL condition must be BOOLEAN", function () {
      return hasCode(analyze("REPEAT\nOUTPUT 1\nUNTIL 1"), "SEM007");
    });

    test("READFILE without an open file is rejected", function () {
      return hasCode(analyze("DECLARE Line : STRING\nREADFILE \"a.txt\", Line"), "SEM014");
    });

    test("READFILE requires READ mode", function () {
      return hasCode(analyze("DECLARE Line : STRING\nOPENFILE \"a.txt\" FOR WRITE\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("WRITEFILE is accepted in APPEND mode", function () {
      return noErrors(analyze("OPENFILE \"a.txt\" FOR APPEND\nWRITEFILE \"a.txt\", \"line\"\nCLOSEFILE \"a.txt\""));
    });

    test("WRITEFILE is rejected in READ mode", function () {
      return hasCode(analyze("OPENFILE \"a.txt\" FOR READ\nWRITEFILE \"a.txt\", \"line\"\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("CLOSEFILE without an open file is rejected", function () {
      return hasCode(analyze("CLOSEFILE \"a.txt\""), "SEM014");
    });

    test("opening an already-open file is rejected", function () {
      return hasCode(analyze("OPENFILE \"a.txt\" FOR READ\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("program must close files before exit", function () {
      return hasCode(analyze("OPENFILE \"a.txt\" FOR READ"), "SEM014");
    });

    test("EOF is accepted while a file is open FOR READ", function () {
      return noErrors(analyze("OPENFILE \"a.txt\" FOR READ\nOUTPUT EOF(\"a.txt\")\nCLOSEFILE \"a.txt\""));
    });

    test("EOF before OPENFILE is rejected", function () {
      return hasCode(analyze("OUTPUT EOF(\"a.txt\")"), "SEM014");
    });

    test("EOF is rejected for a file open FOR WRITE", function () {
      return hasCode(analyze("OPENFILE \"a.txt\" FOR WRITE\nOUTPUT EOF(\"a.txt\")\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("IF branches that both open the same file in READ mode merge safely", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nIF TRUE THEN\nOPENFILE F FOR READ\nELSE\nOPENFILE F FOR READ\nENDIF\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("file open in only one IF branch is uncertain after the branch", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nIF TRUE THEN\nOPENFILE F FOR READ\nELSE\nOUTPUT 1\nENDIF\nREADFILE F, Line";
      return hasCode(analyze(source), "SEM014");
    });

    test("both IF branches that open and close a file leave it closed", function () {
      var source = "IF TRUE THEN\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"\nELSE\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"\nENDIF\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"";
      return noErrors(analyze(source));
    });

    test("WHILE loop that opens and closes a file preserves closed state", function () {
      var source = "WHILE FALSE\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"\nENDWHILE\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"";
      return noErrors(analyze(source));
    });

    test("filename variable cannot be reassigned while its file is open", function () {
      var source = "DECLARE F : STRING\nF ← \"a.txt\"\nOPENFILE F FOR READ\nF ← \"b.txt\"\nCLOSEFILE F";
      return hasCode(analyze(source), "SEM014");
    });

    test("CASE selector must be scalar", function () {
      return hasCode(analyze("TYPE R\nDECLARE X : INTEGER\nENDTYPE\nDECLARE Item : R\nCASE OF Item\n1 : OUTPUT 1\nENDCASE"), "SEM008");
    });

    test("omitted NEXT identifier is accepted", function () {
      var result = analyze("DECLARE I : INTEGER\nFOR I ← 1 TO 3\nOUTPUT I\nNEXT");
      return noErrors(result) && !hasWarning(result, "SEM009");
    });

    return {
      total: results.length,
      passed: results.filter(function (item) { return item.passed; }).length,
      failed: results.filter(function (item) { return !item.passed; }).length,
      results: results
    };
  }

  root.PseudocodeSemanticTests = { run: run };
})(typeof globalThis !== "undefined" ? globalThis : this);
