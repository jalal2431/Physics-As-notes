/* Single source of truth for the six student-facing pseudocode workshop examples. */
(function(root){
'use strict';
root.PseudocodeExamples={
'Running total':[
'DECLARE Total : INTEGER','DECLARE Counter : INTEGER','Total ← 0','FOR Counter ← 1 TO 5',
'    Total ← Total + Counter','NEXT Counter','OUTPUT "Total = ", Total'
].join('\n'),
'Interactive input':[
'DECLARE StudentName : STRING','DECLARE Score : INTEGER','INPUT StudentName','INPUT Score',
'IF Score >= 50 THEN','    OUTPUT StudentName, " passed."','ELSE',
'    OUTPUT StudentName, " needs more practice."','ENDIF'
].join('\n'),
'Array traversal':[
'DECLARE Values : ARRAY[0:4] OF INTEGER','DECLARE Index : INTEGER','DECLARE Total : INTEGER',
'Total ← 0','Values[0] ← 5','Values[1] ← 8','Values[2] ← 2','Values[3] ← 9','Values[4] ← 6',
'FOR Index ← 0 TO 4','    Total ← Total + Values[Index]','NEXT Index','OUTPUT "Sum = ", Total'
].join('\n'),
'Procedure and BYREF':[
'PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)','    DECLARE Temp : INTEGER',
'    Temp ← First','    First ← Second','    Second ← Temp','ENDPROCEDURE','DECLARE A : INTEGER',
'DECLARE B : INTEGER','A ← 4','B ← 9','CALL Swap(A, B)','OUTPUT A, " | ", B'
].join('\n'),
'Function':[
'FUNCTION Square(Number : INTEGER) RETURNS INTEGER','    RETURN Number * Number','ENDFUNCTION',
'DECLARE Answer : INTEGER','Answer ← Square(7)','OUTPUT Answer'
].join('\n'),
'Text-file writing':[
'OPENFILE "Report.txt" FOR WRITE',
'WRITEFILE "Report.txt", "StudyHub pseudocode workshop"',
'WRITEFILE "Report.txt", "Virtual files stay in this run only."',
'CLOSEFILE "Report.txt"','OUTPUT "Two lines written to the virtual file."'
].join('\n')
};
})(typeof window!=='undefined'?window:globalThis);
