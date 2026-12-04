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

    test("division of INTEGER operands produces a REAL result", function () {
      return hasCode(analyze("DECLARE Result : INTEGER\nResult ← 4 / 2"), "SEM004");
    });

    test("DIV and MOD with INTEGER operands produce INTEGER results", function () {
      return noErrors(analyze("DECLARE DivResult : INTEGER\nDECLARE ModResult : INTEGER\nDivResult ← 5 DIV 2\nModResult ← 5 MOD 2"));
    });

    test("MOD rejects REAL operands", function () {
      return hasCode(analyze("DECLARE Result : INTEGER\nResult ← 4.0 MOD 2"), "SEM007");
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

    test("procedure can call a later-declared procedure", function () {
      var source = "PROCEDURE First()\nCALL Second()\nENDPROCEDURE\nPROCEDURE Second()\nOUTPUT 1\nENDPROCEDURE\nCALL First()";
      return noErrors(analyze(source));
    });

    test("function can call a later-declared function", function () {
      var source = "FUNCTION First() RETURNS INTEGER\nRETURN Second()\nENDFUNCTION\nFUNCTION Second() RETURNS INTEGER\nRETURN 2\nENDFUNCTION\nDECLARE Result : INTEGER\nResult ← First()";
      return noErrors(analyze(source));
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

    test("FOR control variable must be INTEGER", function () {
      return hasCode(analyze("DECLARE I : REAL\nFOR I ← 1 TO 3\nOUTPUT I\nNEXT I"), "SEM009");
    });

    test("FOR end bound must be INTEGER", function () {
      return hasCode(analyze("DECLARE I : INTEGER\nFOR I ← 1 TO 3.5\nOUTPUT I\nNEXT I"), "SEM009");
    });

    test("FOR STEP must be INTEGER", function () {
      return hasCode(analyze("DECLARE I : INTEGER\nFOR I ← 1 TO 3 STEP 0.5\nOUTPUT I\nNEXT I"), "SEM009");
    });

    test("negative INTEGER STEP is accepted by static type analysis", function () {
      return noErrors(analyze("DECLARE I : INTEGER\nFOR I ← 3 TO 1 STEP -1\nOUTPUT I\nNEXT I"));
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

    test("registered Insert DATE function rejects an INTEGER argument", function () {
      var options = { insertFunctions: [{ name: "MONTH", parameters: [{ type: "DATE" }], returnType: "INTEGER" }] };
      return hasCode(analyze("OUTPUT MONTH(1)", options), "SEM010");
    });

    test("registered Insert DATE function rejects incorrect argument count", function () {
      var source = "DECLARE D : DATE\nOUTPUT MONTH(D, 1)";
      var options = { insertFunctions: [{ name: "MONTH", parameters: [{ type: "DATE" }], returnType: "INTEGER" }] };
      return hasCode(analyze(source, options), "SEM010");
    });

    test("registered Insert DATE function return type is checked on assignment", function () {
      var source = "DECLARE D : DATE\nDECLARE R : REAL\nR ← MONTH(D)";
      var options = { insertFunctions: [{ name: "MONTH", parameters: [{ type: "DATE" }], returnType: "INTEGER" }] };
      return hasCode(analyze(source, options), "SEM004");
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

    test("BYVAL marker switches following parameters back to value mode", function () {
      var source = "PROCEDURE P(BYREF A : INTEGER, BYVAL B : INTEGER, C : INTEGER)\nA ← A + B + C\nENDPROCEDURE\nDECLARE X : INTEGER\nCALL P(X, 2, 3)";
      return noErrors(analyze(source));
    });

    test("BYREF marker continues after a BYVAL-to-BYREF switch", function () {
      var source = "PROCEDURE P(BYVAL A : INTEGER, BYREF B : INTEGER, C : INTEGER)\nA ← A + B + C\nENDPROCEDURE\nDECLARE X : INTEGER\nCALL P(1, X, 2)";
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

    test("2D array assignment accepts matching dimension sizes with different lower bounds", function () {
      var source = "DECLARE A : ARRAY[1:2, 1:3] OF INTEGER\nDECLARE B : ARRAY[0:1, 4:6] OF INTEGER\nA ← B";
      return noErrors(analyze(source));
    });

    test("array assignment rejects different sizes", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nDECLARE B : ARRAY[1:4] OF INTEGER\nA ← B"), "SEM004");
    });

    test("record assignment accepts the same declared record type", function () {
      return noErrors(analyze("TYPE R\nDECLARE X : INTEGER\nENDTYPE\nDECLARE A : R\nDECLARE B : R\nA ← B"));
    });

    test("arrays of the same declared record type accept whole-array assignment", function () {
      var source = "TYPE R\nDECLARE X : INTEGER\nENDTYPE\nDECLARE A : ARRAY[1:2] OF R\nDECLARE B : ARRAY[3:4] OF R\nA ← B";
      return noErrors(analyze(source));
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

    test("routine-local CONSTANT is visible in its own array bounds", function () {
      var source = "PROCEDURE P()\nCONSTANT LocalLimit = 5\nDECLARE Values : ARRAY[1:LocalLimit] OF INTEGER\nOUTPUT Values[1]\nENDPROCEDURE\nCALL P()";
      return noErrors(analyze(source));
    });

    test("routine-local CONSTANT does not leak into another routine", function () {
      var source = "PROCEDURE P()\nCONSTANT LocalLimit = 5\nOUTPUT LocalLimit\nENDPROCEDURE\nPROCEDURE Q()\nDECLARE Values : ARRAY[1:LocalLimit] OF INTEGER\nENDPROCEDURE\nCALL P()\nCALL Q()";
      return hasCode(analyze(source), "SEM001");
    });

    test("global CONSTANT is visible inside a routine", function () {
      var source = "CONSTANT GlobalLimit = 5\nPROCEDURE P()\nDECLARE Values : ARRAY[1:GlobalLimit] OF INTEGER\nOUTPUT Values[1]\nENDPROCEDURE\nCALL P()";
      return noErrors(analyze(source));
    });

    test("array bound expressions must be INTEGER", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1.5:3] OF INTEGER"), "SEM005");
    });

    test("INTEGER constants and arithmetic expressions are accepted in array bounds", function () {
      var source = "CONSTANT FirstIndex = 1\nCONSTANT LastIndex = 4\nDECLARE Values : ARRAY[FirstIndex:LastIndex + 1] OF INTEGER";
      return noErrors(analyze(source));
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


    test("FILECALL01 procedure OPENFILE state reaches caller READFILE and CLOSEFILE", function () {
      return noErrors(analyze("PROCEDURE OpenInput()\nOPENFILE \"a.txt\" FOR READ\nENDPROCEDURE\nDECLARE Line : STRING\nCALL OpenInput()\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL02 procedure leaving a file open is diagnosed at program exit", function () {
      return hasCode(analyze("PROCEDURE OpenInput()\nOPENFILE \"a.txt\" FOR READ\nENDPROCEDURE\nCALL OpenInput()"), "SEM014");
    });

    test("FILECALL03 procedure CLOSEFILE state reaches caller", function () {
      return noErrors(analyze("PROCEDURE CloseInput()\nCLOSEFILE \"a.txt\"\nENDPROCEDURE\nOPENFILE \"a.txt\" FOR READ\nCALL CloseInput()"));
    });

    test("FILECALL04 filename and READFILE target parameters bind to caller", function () {
      return noErrors(analyze("PROCEDURE ReadLine(BYVAL F : STRING, BYREF Line : STRING)\nREADFILE F, Line\nENDPROCEDURE\nDECLARE Line : STRING\nOPENFILE \"a.txt\" FOR READ\nCALL ReadLine(\"a.txt\", Line)\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL05 WRITEFILE in a called procedure respects caller WRITE mode", function () {
      return noErrors(analyze("PROCEDURE WriteLine(BYVAL F : STRING)\nWRITEFILE F, \"hello\"\nENDPROCEDURE\nOPENFILE \"a.txt\" FOR WRITE\nCALL WriteLine(\"a.txt\")\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL06 conditional open in a routine is not treated as definite", function () {
      return hasCode(analyze("PROCEDURE MaybeOpen(BYVAL F : STRING)\nIF TRUE THEN\nOPENFILE F FOR READ\nELSE\nOUTPUT 1\nENDIF\nENDPROCEDURE\nDECLARE Line : STRING\nCALL MaybeOpen(\"a.txt\")\nREADFILE \"a.txt\", Line"), "SEM014");
    });

    test("FILECALL07 matching IF branch file states merge safely in a routine", function () {
      return noErrors(analyze("PROCEDURE OpenEither(BYVAL F : STRING)\nIF TRUE THEN\nOPENFILE F FOR READ\nELSE\nOPENFILE F FOR READ\nENDIF\nENDPROCEDURE\nDECLARE Line : STRING\nCALL OpenEither(\"a.txt\")\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL08 nested procedure calls propagate file state", function () {
      return noErrors(analyze("PROCEDURE Inner(BYVAL F : STRING)\nOPENFILE F FOR READ\nENDPROCEDURE\nPROCEDURE Outer(BYVAL G : STRING)\nCALL Inner(G)\nENDPROCEDURE\nDECLARE Line : STRING\nCALL Outer(\"a.txt\")\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL09 repeated routine OPENFILE is rejected", function () {
      return hasCode(analyze("PROCEDURE OpenAgain()\nOPENFILE \"a.txt\" FOR READ\nENDPROCEDURE\nCALL OpenAgain()\nCALL OpenAgain()\nCLOSEFILE \"a.txt\""), "SEM014");
    });

    test("FILECALL10 function EOF uses the caller's open file state", function () {
      return noErrors(analyze("FUNCTION More(BYVAL F : STRING) RETURNS BOOLEAN\nRETURN EOF(F)\nENDFUNCTION\nOPENFILE \"a.txt\" FOR READ\nOUTPUT More(\"a.txt\")\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL11 function EOF without an open caller file is rejected", function () {
      return hasCode(analyze("FUNCTION More(BYVAL F : STRING) RETURNS BOOLEAN\nRETURN EOF(F)\nENDFUNCTION\nOUTPUT More(\"a.txt\")"), "SEM014");
    });

    test("FILECALL12 BYREF filename parameter cannot be reassigned while open", function () {
      return hasCode(analyze("PROCEDURE Change(BYREF F : STRING)\nF ← \"b.txt\"\nENDPROCEDURE\nDECLARE F : STRING\nF ← \"a.txt\"\nOPENFILE F FOR READ\nCALL Change(F)\nCLOSEFILE F"), "SEM014");
    });

    test("FILECALL13 BYVAL filename reassignment does not mutate caller binding", function () {
      return noErrors(analyze("PROCEDURE Change(BYVAL F : STRING)\nF ← \"b.txt\"\nENDPROCEDURE\nDECLARE Line : STRING\nOPENFILE \"a.txt\" FOR READ\nCALL Change(\"a.txt\")\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL14 same-named locals in different routines have distinct file identities", function () {
      return noErrors(analyze("PROCEDURE First()\nDECLARE F : STRING\nF ← \"a.txt\"\nOPENFILE F FOR READ\nCLOSEFILE F\nENDPROCEDURE\nPROCEDURE Second()\nDECLARE F : STRING\nF ← \"b.txt\"\nOPENFILE F FOR READ\nCLOSEFILE F\nENDPROCEDURE\nCALL First()\nCALL Second()"));
    });

    test("FILECALL15 recursive routine calls terminate with an UNKNOWN-state warning", function () {
      var result = analyze("PROCEDURE Recurse()\nCALL Recurse()\nENDPROCEDURE\nCALL Recurse()");
      return noErrors(result) && hasWarning(result, "SEM014");
    });

    test("FILECALL16 file opened and closed entirely inside a routine leaves caller closed", function () {
      return noErrors(analyze("PROCEDURE LocalFile()\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"\nENDPROCEDURE\nCALL LocalFile()"));
    });

    test("FILECALL17 file state flows across multiple routine calls", function () {
      return noErrors(analyze("PROCEDURE OpenInputRoutine()\nOPENFILE \"a.txt\" FOR READ\nENDPROCEDURE\nPROCEDURE CloseInputRoutine()\nCLOSEFILE \"a.txt\"\nENDPROCEDURE\nDECLARE Line : STRING\nCALL OpenInputRoutine()\nREADFILE \"a.txt\", Line\nCALL CloseInputRoutine()"));
    });

    test("FILECALL18 EOF inside a routine IF condition uses the current file state", function () {
      return noErrors(analyze("PROCEDURE CheckEOF(BYVAL F : STRING)\nIF EOF(F) THEN\nOUTPUT TRUE\nELSE\nOUTPUT FALSE\nENDIF\nENDPROCEDURE\nOPENFILE \"a.txt\" FOR READ\nCALL CheckEOF(\"a.txt\")\nCLOSEFILE \"a.txt\""));
    });


    test("FILECALL19 file statements after an IF that returns on every path are unreachable", function () {
      return noErrors(analyze("FUNCTION Done() RETURNS BOOLEAN\nIF TRUE THEN\nRETURN TRUE\nELSE\nRETURN FALSE\nENDIF\nOPENFILE \"unreachable.txt\" FOR READ\nENDFUNCTION\nOUTPUT Done()"));
    });

    test("FILECALL20 file statements after a CASE that returns on every path are unreachable", function () {
      return noErrors(analyze("FUNCTION Done(X : INTEGER) RETURNS BOOLEAN\nCASE OF X\n1: RETURN TRUE\nOTHERWISE: RETURN FALSE\nENDCASE\nOPENFILE \"unreachable-case.txt\" FOR READ\nENDFUNCTION\nOUTPUT Done(1)"));
    });

    test("FILECALL21 STRING filename variable assigned a literal aliases the literal file identity", function () {
      return noErrors(analyze("DECLARE F : STRING\nDECLARE Line : STRING\nF ← \"a.txt\"\nOPENFILE F FOR READ\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\""));
    });

    test("FILECALL22 a literal-opened file can be read and closed through a variable assigned that literal", function () {
      return noErrors(analyze("DECLARE F : STRING\nDECLARE Line : STRING\nF ← \"a.txt\"\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F"));
    });

    test("FILECALL23 filename aliases propagate through STRING-to-STRING assignment", function () {
      return noErrors(analyze("DECLARE F : STRING\nDECLARE G : STRING\nDECLARE Line : STRING\nF ← \"a.txt\"\nG ← F\nOPENFILE \"a.txt\" FOR READ\nREADFILE G, Line\nCLOSEFILE G"));
    });

    test("FILECALL24 different branch filename values are not treated as one definite alias", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nIF TRUE THEN\nF ← \"a.txt\"\nELSE\nF ← \"b.txt\"\nENDIF\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE \"a.txt\"";
      return hasCode(analyze(source), "SEM014");
    });

    test("FILECALL25 changing a filename after opening does not erase the original open-file identity", function () {
      var source = "DECLARE F : STRING\nF ← \"a.txt\"\nOPENFILE F FOR READ\nF ← \"b.txt\"\nCLOSEFILE \"a.txt\"";
      var result = analyze(source);
      return hasCode(result, "SEM014") && !result.diagnostics.some(function (item) {
        return item.message.indexOf("File 'a.txt' is still open at the end") !== -1;
      });
    });

    test("FILECALL26 BYVAL filename reassignment establishes a callee-local literal identity", function () {
      var source = "PROCEDURE Switch(BYVAL F : STRING)\nDECLARE Line : STRING\nF ← \"b.txt\"\nOPENFILE F FOR READ\nREADFILE F, Line\nCLOSEFILE F\nENDPROCEDURE\nOPENFILE \"a.txt\" FOR READ\nCALL Switch(\"a.txt\")\nCLOSEFILE \"a.txt\"";
      return noErrors(analyze(source));
    });

    test("FILECALL27 identical filename assignments on both branches preserve a known alias", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nIF TRUE THEN\nF ← \"a.txt\"\nELSE\nF ← \"a.txt\"\nENDIF\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("FILECALL28 BYREF filename reassignment updates the caller's known literal value", function () {
      var source = "PROCEDURE Change(BYREF F : STRING)\nF ← \"b.txt\"\nENDPROCEDURE\nDECLARE F : STRING\nDECLARE Line : STRING\nF ← \"a.txt\"\nCALL Change(F)\nOPENFILE \"b.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("FILECALL29 nested BYREF filename reassignment propagates to the original caller", function () {
      var source = "PROCEDURE Inner(BYREF H : STRING)\nH ← \"b.txt\"\nENDPROCEDURE\nPROCEDURE Outer(BYREF G : STRING)\nCALL Inner(G)\nENDPROCEDURE\nDECLARE F : STRING\nF ← \"a.txt\"\nCALL Outer(F)\nOPENFILE \"b.txt\" FOR READ\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("FILECALL30 REPEAT with unconditional return skips its condition and following file statements", function () {
      var source = "FUNCTION Done() RETURNS BOOLEAN\nREPEAT\nRETURN TRUE\nUNTIL EOF(\"unopened.txt\")\nOPENFILE \"unreachable.txt\" FOR READ\nENDFUNCTION\nOUTPUT Done()";
      return noErrors(analyze(source));
    });

    test("FILECALL31 WHILE FALSE does not change file state", function () {
      var source = "DECLARE Line : STRING\nWHILE FALSE\nOPENFILE \"a.txt\" FOR READ\nENDWHILE\nOPENFILE \"a.txt\" FOR READ\nREADFILE \"a.txt\", Line\nCLOSEFILE \"a.txt\"";
      return noErrors(analyze(source));
    });

    test("FILECALL32 WHILE re-evaluates file side effects in its condition", function () {
      var source = "FUNCTION Check() RETURNS BOOLEAN\nOPENFILE \"a.txt\" FOR READ\nRETURN TRUE\nENDFUNCTION\nWHILE Check()\nOUTPUT 1\nENDWHILE\nCLOSEFILE \"a.txt\"";
      return hasCode(analyze(source), "SEM014");
    });


    test("array lower bound greater than upper bound is diagnosed", function () {
      return hasCode(analyze("DECLARE A : ARRAY[3:1] OF INTEGER"), "SEM005");
    });

    test("user-defined function call rejects the wrong number of arguments", function () {
      var source = "FUNCTION F(X : INTEGER) RETURNS INTEGER\nRETURN X\nENDFUNCTION\nOUTPUT F()";
      return hasCode(analyze(source), "SEM010");
    });

    test("procedure call rejects the wrong number of arguments", function () {
      var source = "PROCEDURE P(X : INTEGER)\nOUTPUT X\nENDPROCEDURE\nCALL P(1, Missing)";
      return hasCode(analyze(source), "SEM010");
    });

    test("computed filename values are not guessed to equal a literal path", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nF ← LEFT(\"abc\", 1)\nOPENFILE \"a\" FOR READ\nREADFILE F, Line\nCLOSEFILE \"a\"";
      return hasCode(analyze(source), "SEM014");
    });

    test("assignment to a CONSTANT is rejected", function () {
      return hasCode(analyze("CONSTANT Limit = 10\nLimit ← 20"), "SEM004");
    });

    test("whole-array assignment rejects a different element type", function () {
      return hasCode(analyze("DECLARE A : ARRAY[1:3] OF INTEGER\nDECLARE B : ARRAY[1:3] OF REAL\nA ← B"), "SEM004");
    });

    test("array-of-record field assignment is accepted", function () {
      var source = "TYPE Student\nDECLARE Score : INTEGER\nENDTYPE\nDECLARE Students : ARRAY[1:3] OF Student\nDECLARE I : INTEGER\nStudents[I].Score ← 10";
      return noErrors(analyze(source));
    });

    test("CASE branches that assign the same filename preserve the alias", function () {
      var source = "DECLARE Choice : INTEGER\nDECLARE F : STRING\nDECLARE Line : STRING\nCASE OF Choice\n1: F ← \"a.txt\"\nOTHERWISE: F ← \"a.txt\"\nENDCASE\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("CASE branches with different filename values discard the alias", function () {
      var source = "DECLARE Choice : INTEGER\nDECLARE F : STRING\nDECLARE Line : STRING\nCASE OF Choice\n1: F ← \"a.txt\"\nOTHERWISE: F ← \"b.txt\"\nENDCASE\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE \"a.txt\"";
      return hasCode(analyze(source), "SEM014");
    });

    test("REPEAT executes at least once and preserves a definite filename assignment", function () {
      var source = "DECLARE F : STRING\nDECLARE Line : STRING\nREPEAT\nF ← \"a.txt\"\nUNTIL TRUE\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("REPEAT file open-and-close effects remain safe across another iteration", function () {
      var source = "REPEAT\nOPENFILE \"a.txt\" FOR READ\nCLOSEFILE \"a.txt\"\nUNTIL FALSE";
      return noErrors(analyze(source));
    });

    test("REPEAT that may iterate again diagnoses reopening a still-open file", function () {
      var source = "REPEAT\nOPENFILE \"a.txt\" FOR READ\nUNTIL FALSE";
      return hasCode(analyze(source), "SEM014");
    });

    test("BYREF filename changes on one IF branch do not leak into the other branch", function () {
      var source = "PROCEDURE MaybeChange(BYREF F : STRING, BYVAL Flag : BOOLEAN)\nIF Flag THEN\nF ← \"b.txt\"\nELSE\nOUTPUT \"unchanged\"\nENDIF\nENDPROCEDURE\nDECLARE F : STRING\nDECLARE Flag : BOOLEAN\nDECLARE Line : STRING\nF ← \"a.txt\"\nCALL MaybeChange(F, Flag)\nOPENFILE \"a.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE \"a.txt\"";
      return hasCode(analyze(source), "SEM014");
    });

    test("BYREF filename changes to the same literal on every IF branch remain definite", function () {
      var source = "PROCEDURE Change(BYREF F : STRING, BYVAL Flag : BOOLEAN)\nIF Flag THEN\nF ← \"b.txt\"\nELSE\nF ← \"b.txt\"\nENDIF\nENDPROCEDURE\nDECLARE F : STRING\nDECLARE Flag : BOOLEAN\nDECLARE Line : STRING\nF ← \"a.txt\"\nCALL Change(F, Flag)\nOPENFILE \"b.txt\" FOR READ\nREADFILE F, Line\nCLOSEFILE F";
      return noErrors(analyze(source));
    });

    test("CASE range endpoints must match the selector type", function () {
      return hasCode(analyze("DECLARE Choice : INTEGER\nCASE OF Choice\n1.5 TO 3.5: OUTPUT 1\nENDCASE"), "SEM008");
    });

    test("CASE range lower value cannot exceed its upper value", function () {
      return hasCode(analyze("DECLARE Choice : INTEGER\nCASE OF Choice\n5 TO 2: OUTPUT 1\nENDCASE"), "SEM008");
    });

    test("IF non-BOOLEAN condition retains SEM007 after range checks", function () {
      return hasCode(analyze("IF 1 THEN\nOUTPUT 1\nENDIF"), "SEM007");
    });

    test("WHILE rejects STRING condition", function () {
      return hasCode(analyze("WHILE \"ready\"\nOUTPUT 1\nENDWHILE"), "SEM007");
    });

    test("UNTIL condition must be BOOLEAN", function () {
      return hasCode(analyze("REPEAT\nOUTPUT 1\nUNTIL 0"), "SEM007");
    });

    test("mixed INTEGER and REAL relational operands are accepted", function () {
      return noErrors(analyze("DECLARE Whole : INTEGER\nDECLARE Fraction : REAL\nIF Whole < Fraction THEN\nOUTPUT TRUE\nENDIF"));
    });

    test("function RETURN value must match its declared return type", function () {
      var source = "FUNCTION GetCount() RETURNS INTEGER\nRETURN \"many\"\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("function arguments must match the declared parameter type", function () {
      var source = "FUNCTION DoubleIt(Value : INTEGER) RETURNS INTEGER\nRETURN Value * 2\nENDFUNCTION\nOUTPUT DoubleIt(\"2\")";
      return hasCode(analyze(source), "SEM010");
    });

    test("BYREF procedure arguments must be assignable variables", function () {
      var source = "PROCEDURE Update(BYREF Value : INTEGER)\nValue ← Value + 1\nENDPROCEDURE\nCALL Update(3)";
      return hasCode(analyze(source), "SEM011");
    });

    test("nested IF and CASE branches returning on every path satisfy function completeness", function () {
      var source = "FUNCTION Decide(X : INTEGER, Flag : BOOLEAN) RETURNS INTEGER\nIF Flag THEN\nCASE OF X\n1: RETURN 1\nOTHERWISE: RETURN 2\nENDCASE\nELSE\nRETURN 3\nENDIF\nENDFUNCTION";
      return !hasCode(analyze(source), "SEM012");
    });

    test("CASE without OTHERWISE does not prove function return completeness", function () {
      var source = "FUNCTION Pick(X : INTEGER) RETURNS INTEGER\nCASE OF X\n1: RETURN 1\nENDCASE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("CASE with one branch that falls through does not prove completeness", function () {
      var source = "FUNCTION Pick(X : INTEGER) RETURNS INTEGER\nCASE OF X\n1: RETURN 1\nOTHERWISE: OUTPUT X\nENDCASE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("nested IF with a missing ELSE return does not prove completeness", function () {
      var source = "FUNCTION Decide(Flag : BOOLEAN) RETURNS INTEGER\nIF Flag THEN\nIF Flag THEN\nRETURN 1\nELSE\nOUTPUT 2\nENDIF\nELSE\nRETURN 3\nENDIF\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("REPEAT with an unconditional RETURN satisfies function completeness", function () {
      var source = "FUNCTION RepeatValue() RETURNS INTEGER\nREPEAT\nRETURN 1\nUNTIL TRUE\nENDFUNCTION";
      return !hasCode(analyze(source), "SEM012");
    });

    test("REPEAT with a conditional path that can fall through does not prove completeness", function () {
      var source = "FUNCTION MaybeRepeat(Flag : BOOLEAN) RETURNS INTEGER\nREPEAT\nIF Flag THEN\nRETURN 1\nELSE\nOUTPUT 2\nENDIF\nUNTIL TRUE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("WHILE containing RETURN does not prove function completeness", function () {
      var source = "FUNCTION MaybeWhile() RETURNS INTEGER\nWHILE TRUE\nRETURN 1\nENDWHILE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("FOR containing RETURN does not prove function completeness", function () {
      var source = "FUNCTION MaybeFor() RETURNS INTEGER\nDECLARE I : INTEGER\nFOR I ← 1 TO 3\nRETURN I\nNEXT I\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("a guaranteed return followed by unreachable statements still proves completeness", function () {
      var source = "FUNCTION Value() RETURNS INTEGER\nRETURN 7\nOUTPUT 99\nENDFUNCTION";
      return !hasCode(analyze(source), "SEM012");
    });

    test("nested record fields resolve through multiple levels", function () {
      var source = "TYPE Address\nDECLARE Street : STRING\nENDTYPE\nTYPE Person\nDECLARE Home : Address\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE P : Person\nP.Home.Street ← \"Main Road\"\nP.Age ← 17";
      return noErrors(analyze(source));
    });

    test("array elements can be records with assignable fields", function () {
      var source = "TYPE Student\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE Class : ARRAY[1:3] OF Student\nClass[1].Age ← 17";
      return noErrors(analyze(source));
    });

    test("arrays of different record types are incompatible", function () {
      var source = "TYPE Student\nDECLARE Age : INTEGER\nENDTYPE\nTYPE Teacher\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE Students : ARRAY[1:3] OF Student\nDECLARE Teachers : ARRAY[1:3] OF Teacher\nStudents ← Teachers";
      return hasCode(analyze(source), "SEM004");
    });

    test("records with different declared types are incompatible", function () {
      var source = "TYPE Student\nDECLARE Age : INTEGER\nENDTYPE\nTYPE Teacher\nDECLARE Age : INTEGER\nENDTYPE\nDECLARE S : Student\nDECLARE T : Teacher\nS ← T";
      return hasCode(analyze(source), "SEM004");
    });

    test("active Insert function accepts its declared parameter types", function () {
      var source = "OUTPUT MAKE_LABEL(\"Room\", 12)";
      var options = { insertFunctions: [{ name: "MAKE_LABEL", parameters: [{ type: "STRING" }, { type: "INTEGER" }], returnType: "STRING" }] };
      return noErrors(analyze(source, options));
    });

    test("active Insert function rejects an argument of the wrong type", function () {
      var source = "OUTPUT MAKE_LABEL(12, \"Room\")";
      var options = { insertFunctions: [{ name: "MAKE_LABEL", parameters: [{ type: "STRING" }, { type: "INTEGER" }], returnType: "STRING" }] };
      return hasCode(analyze(source, options), "SEM010");
    });

    test("active Insert function enforces its declared argument count", function () {
      var source = "OUTPUT MAKE_LABEL(\"Room\")";
      var options = { insertFunctions: [{ name: "MAKE_LABEL", parameters: [{ type: "STRING" }, { type: "INTEGER" }], returnType: "STRING" }] };
      return hasCode(analyze(source, options), "SEM010");
    });

    test("guide RIGHT signature accepts STRING and INTEGER", function () {
      return noErrors(analyze("OUTPUT RIGHT(\"StudyHub\", 3)"));
    });

    test("guide RIGHT signature rejects incorrect argument types", function () {
      return hasCode(analyze("OUTPUT RIGHT(3, \"three\")"), "SEM010");
    });

    test("guide MID signature accepts STRING and two INTEGER arguments", function () {
      return noErrors(analyze("OUTPUT MID(\"StudyHub\", 2, 3)"));
    });

    test("guide MID signature rejects an incorrect argument count", function () {
      return hasCode(analyze("OUTPUT MID(\"StudyHub\", 2)"), "SEM010");
    });

    test("guide LCASE and UCASE signatures accept CHAR", function () {
      return noErrors(analyze("OUTPUT LCASE('A'), UCASE('b')"));
    });

    test("guide LCASE and UCASE signatures reject STRING", function () {
      return hasCode(analyze("OUTPUT LCASE(\"ABC\")"), "SEM010");
    });

    test("guide INT and RAND signatures return their declared numeric types", function () {
      return noErrors(analyze("DECLARE Whole : INTEGER\nDECLARE RandomValue : REAL\nWhole ← INT(3.8)\nRandomValue ← RAND(10)"));
    });

    test("guide RAND rejects a REAL maximum", function () {
      return hasCode(analyze("OUTPUT RAND(10.5)"), "SEM010");
    });

    test("guide EOF accepts an opened text-file identifier", function () {
      var source = "OPENFILE \"data.txt\" FOR READ\nOUTPUT EOF(\"data.txt\")\nCLOSEFILE \"data.txt\"";
      return noErrors(analyze(source));
    });

    test("guide EOF rejects a non-file argument", function () {
      return hasCode(analyze("OUTPUT EOF(1)"), "SEM014");
    });

    test("guide RIGHT signature rejects incorrect argument count", function () {
      return hasCode(analyze("OUTPUT RIGHT(\"StudyHub\")"), "SEM010");
    });

    test("core LENGTH signature rejects incorrect argument count", function () {
      return hasCode(analyze("OUTPUT LENGTH(\"abc\", 1)"), "SEM010");
    });

    test("guide MID signature rejects non-INTEGER position arguments", function () {
      return hasCode(analyze("OUTPUT MID(\"StudyHub\", 2.5, 3)"), "SEM010");
    });

    test("guide LCASE and UCASE signatures reject incorrect argument count", function () {
      return hasCode(analyze("OUTPUT LCASE()"), "SEM010");
    });

    test("guide INT signature rejects STRING argument", function () {
      return hasCode(analyze("OUTPUT INT(\"3.5\")"), "SEM010");
    });

    test("guide RAND signature rejects incorrect argument count", function () {
      return hasCode(analyze("OUTPUT RAND()"), "SEM010");
    });

    test("guide EOF signature rejects incorrect argument count", function () {
      var source = "OPENFILE \"data.txt\" FOR READ\nOUTPUT EOF(\"data.txt\", 1)\nCLOSEFILE \"data.txt\"";
      return hasCode(analyze(source), "SEM010");
    });

    test("LEFT is not assumed to be a core guide function unless supplied by the Insert", function () {
      return hasCode(analyze("OUTPUT LEFT(\"StudyHub\", 3)"), "SEM013");
    });

    test("LEFT is accepted when the active Insert supplies its signature", function () {
      var source = "OUTPUT LEFT(\"StudyHub\", 3)";
      var options = { insertFunctions: [{ name: "LEFT", parameters: [{ type: "STRING" }, { type: "INTEGER" }], returnType: "STRING" }] };
      return noErrors(analyze(source, options));
    });

    test("active Insert function supports a parameter with multiple accepted types", function () {
      var source = "OUTPUT FORMAT_VALUE(12)";
      var options = { insertFunctions: [{ name: "FORMAT_VALUE", parameters: [{ types: ["INTEGER", "REAL"] }], returnType: "STRING" }] };
      return noErrors(analyze(source, options));
    });

    test("active Insert function rejects a value outside its accepted type union", function () {
      var source = "OUTPUT FORMAT_VALUE(TRUE)";
      var options = { insertFunctions: [{ name: "FORMAT_VALUE", parameters: [{ types: ["INTEGER", "REAL"] }], returnType: "STRING" }] };
      return hasCode(analyze(source, options), "SEM010");
    });

    test("active Insert return type is enforced in assignment", function () {
      var source = "DECLARE Count : INTEGER\nCount ← MAKE_LABEL(\"Room\", 12)";
      var options = { insertFunctions: [{ name: "MAKE_LABEL", parameters: [{ type: "STRING" }, { type: "INTEGER" }], returnType: "STRING" }] };
      return hasCode(analyze(source, options), "SEM004");
    });

    test("active Insert cannot silently replace a core guide function", function () {
      var source = "OUTPUT LENGTH(\"abc\")";
      var options = { insertFunctions: [{ name: "LENGTH", parameters: [{ type: "INTEGER" }], returnType: "STRING" }] };
      return hasCode(analyze(source, options), "SEM013");
    });
    
    test("malformed Insert registry container is diagnosed", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: {} }), "SEM015");
    });

    test("Insert metadata with an invalid return type is rejected", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: [{ name: "CUSTOM", parameters: [], returnType: "VOID" }] }), "SEM015");
    });

    test("Insert metadata with an unsupported parameter type is rejected", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: [{ name: "CUSTOM", parameters: [{ type: "BINARY" }], returnType: "INTEGER" }] }), "SEM015");
    });

    test("Insert metadata with an empty parameter type union is rejected", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: [{ name: "CUSTOM", parameters: [{ types: [] }], returnType: "INTEGER" }] }), "SEM015");
    });

    test("Insert metadata missing required fields is diagnosed instead of silently ignored", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: [{ name: "CUSTOM", parameters: [] }] }), "SEM015");
    });

    test("Insert metadata rejects malformed function names", function () {
      return hasCode(analyze("OUTPUT 1", { insertFunctions: [{ name: "CUSTOM NAME", parameters: [], returnType: "INTEGER" }] }), "SEM015");
    });

    test("extra function arguments are still semantically analysed", function () {
      var source = 'OUTPUT MAKE_LABEL("Room", Missing)';
      var options = { insertFunctions: [{ name: "MAKE_LABEL", parameters: [{ type: "STRING" }], returnType: "STRING" }] };
      var result = analyze(source, options);
      return hasCode(result, "SEM010") && hasCode(result, "SEM001");
    });

    test("extra procedure arguments are still semantically analysed", function () {
      var source = "PROCEDURE P(X : INTEGER)\nOUTPUT X\nENDPROCEDURE\nCALL P(1, Missing)";
      var result = analyze(source);
      return hasCode(result, "SEM010") && hasCode(result, "SEM001");
    });

    test("REPEAT body with an unconditional RETURN proves function completeness", function () {
      var source = "FUNCTION GetValue() RETURNS INTEGER\nREPEAT\nRETURN 5\nUNTIL TRUE\nENDFUNCTION";
      return !hasCode(analyze(source), "SEM012");
    });

    test("REPEAT body with all IF paths returning proves function completeness", function () {
      var source = "FUNCTION GetValue(Flag : BOOLEAN) RETURNS INTEGER\nREPEAT\nIF Flag THEN\nRETURN 1\nELSE\nRETURN 2\nENDIF\nUNTIL TRUE\nENDFUNCTION";
      return !hasCode(analyze(source), "SEM012");
    });

    test("REPEAT body without a guaranteed RETURN does not prove completeness", function () {
      var source = "FUNCTION GetValue() RETURNS INTEGER\nREPEAT\nOUTPUT 5\nUNTIL TRUE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
    });

    test("WHILE body RETURN does not prove function completeness", function () {
      var source = "FUNCTION GetValue(Flag : BOOLEAN) RETURNS INTEGER\nWHILE Flag\nRETURN 5\nENDWHILE\nENDFUNCTION";
      return hasCode(analyze(source), "SEM012");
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
