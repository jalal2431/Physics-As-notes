(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');return v==null?fallback:v;}catch(e){return fallback;}};
const asArray=value=>Array.isArray(value)?value:[];
const put=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch(e){}};
const STATUS=[['none','Not started'],['learning','In progress'],['practised','Practised'],['done','Completed'],['revise','Needs revision']];
const SECTIONS=[
{id:'p2s9',n:9,title:'Algorithm Design and Problem-solving',href:'section-9.html',anchor:'11-original-exam-style-practice',desc:'Analyse a problem, identify the essential information, design an algorithm and express it using structured English, flowcharts and pseudocode.',outcomes:[
'Explain abstraction and create an abstract model for a stated purpose.',
'Decompose a problem into manageable sub-problems.',
'Explain what an algorithm is and describe a solution as ordered steps.',
'Choose meaningful identifiers and construct identifier tables.',
'Identify inputs, processing and outputs in a problem.',
'Use sequence, selection and iteration in an algorithm.',
'Document algorithms using structured English.',
'Construct and interpret flowcharts, including decisions and loops.',
'Write pseudocode and translate between representations.',
'Use stepwise refinement to develop a detailed solution.',
'Construct and interpret Boolean logic statements.'
],tools:['flowchart-studio']},
{id:'p2s10',n:10,title:'Data Types and Structures',href:'section-10.html',anchor:'13-original-exam-style-practice',desc:'Choose suitable data types, organise related information in records, process arrays, sort and search data, use text files and understand abstract data types.',outcomes:[
'Select suitable scalar data types for a problem.',
'Define records and access their fields, including arrays of records.',
'Explain ARRAY and FILE terminology and the stated syntax boundaries.',
'Explain array indexes, lower bounds, upper bounds and element counts.',
'Declare, initialise, access and process one-dimensional and two-dimensional arrays.',
'Trace and write a bubble sort, including paired data.',
'Trace and write a linear search, including not-found cases.',
'Explain and use text files, including READ, WRITE, APPEND and EOF.',
'Explain stacks, queues and linked lists, their operations and array implementations.'
],tools:['array-inspector','bubble-sort-stepper']},
{id:'p2s11',n:11,title:'Programming',href:'section-11.html',anchor:'15-original-exam-style-practice',desc:'Write accurate Cambridge pseudocode using declarations, expressions, input/output, selection, iteration, procedures, functions and parameter passing.',outcomes:[
'Declare variables and constants and use assignment statements.',
'Construct and evaluate arithmetic, relational and logical expressions.',
'Use INPUT and OUTPUT correctly.',
'Read and apply built-in and examination Insert functions.',
'Use IF, ELSE and nested IF selection.',
'Use CASE selection, including OTHERWISE and ranges.',
'Use FOR, REPEAT and WHILE loops correctly.',
'Choose and justify an appropriate loop.',
'Define and call procedures and functions.',
'Explain parameters, arguments, return values, BYVAL and BYREF.',
'Write clear, efficient and structured pseudocode.'
],tools:['pseudocode-checker','pseudocode-workshop']},
{id:'p2s12',n:12,title:'Software Development',href:'section-12.html',anchor:'12-original-exam-style-practice',desc:'Understand development life cycles, design models, structure charts, state-transition diagrams, testing, debugging and maintenance.',outcomes:[
'Explain the purpose and stages of a program development life cycle.',
'Compare Waterfall, Iterative and RAD models and select a suitable model.',
'Interpret and construct structure charts, including parameters and repetition.',
'Interpret and construct state-transition diagrams.',
'Identify syntax, logic and run-time errors and explain debugging.',
'Compare white-box, black-box, integration, alpha, beta and acceptance testing.',
'Explain the purpose and contents of a test strategy and test plan.',
'Choose normal, abnormal and extreme test data for stated validation rules.',
'Explain corrective, adaptive and perfective maintenance and regression testing.',
'Explain how test and debugging activities expose and help avoid faults.'
],tools:['test-data-explorer','scenario-practice'],draft:true}
];
const TOOL_NAMES={'flowchart-studio':'Flowchart studio','array-inspector':'Array inspector','bubble-sort-stepper':'Bubble sort stepper','pseudocode-checker':'Pseudocode syntax checker','pseudocode-workshop':'Pseudocode workshop','test-data-explorer':'Test-data explorer','scenario-practice':'Scenario practice'};
const REFERENCE=[
/* Presentation and foundational syntax */
['Conventions','//','Start a comment; the rest of the line is ignored.','// explain the purpose of this step'],
['Conventions','Identifier','A programmer-chosen name. Begin with a letter; use meaningful names and consistent mixed case.','TotalMarks'],
['Conventions','←','Assignment arrow. Evaluate the right-hand expression and store the result in the left-hand variable.','Total ← Total + Mark'],
['Conventions','Literals','Fixed values written directly in the program: integer, real, character, string, Boolean and date values.','42 · 3.5 · "Hello" · TRUE · 25/12/2026'],
['Declarations','DECLARE','Declares a variable and its data type.','DECLARE Score : INTEGER'],
['Declarations','CONSTANT','Declares a named value that must not be reassigned.','CONSTANT PassMark = 50'],
['Declarations','TYPE','Begins a user-defined record type declaration.','TYPE Student'],
['Declarations','ENDTYPE','Ends a TYPE declaration.','ENDTYPE'],
['Declarations','ARRAY','Declares an indexed collection of elements of one element type.','DECLARE Marks : ARRAY[1:30] OF INTEGER'],
['Declarations','OF','Introduces the element type in an array declaration; also appears in CASE OF.','ARRAY[1:5] OF STRING'],
['Data types','INTEGER','Whole-number values.','DECLARE Count : INTEGER'],
['Data types','REAL','Numbers that may contain a fractional part.','DECLARE Average : REAL'],
['Data types','CHAR','A single character.','DECLARE Initial : CHAR'],
['Data types','STRING','A sequence of characters.','DECLARE Name : STRING'],
['Data types','BOOLEAN','A logical value: TRUE or FALSE.','DECLARE Passed : BOOLEAN'],
['Data types','DATE','A calendar date using Cambridge pseudocode date conventions.','DECLARE DueDate : DATE'],
['Data types','FILE','The AS syllabus lists FILE in its pseudocode data-type list. The guide describes text-file identifiers as filename strings; see the scope note below.','OPENFILE "Data.txt" FOR READ'],
['Data types','TRUE / FALSE','Boolean literals representing true and false.','IsValid ← (Score >= 50)'],
['Records and arrays','Record fields','A record groups fields of different types; access a field using dot notation.','StudentRecord.Name ← "Amina"'],
['Records and arrays','Array index','Select one element using square brackets; 2D arrays use two indexes.','Grid[Row, Column] ← "X"'],
/* Input, output and control flow */
['Input and output','INPUT','Reads a value from the keyboard into a variable.','INPUT StudentName'],
['Input and output','OUTPUT','Displays one or more values or expressions.','OUTPUT "Total: ", Total'],
['Selection','IF','Begins a conditional statement.','IF Score >= PassMark THEN'],
['Selection','THEN','Separates an IF condition from its true branch.','IF Found THEN'],
['Selection','ELSE','Begins the alternative branch of an IF statement.','ELSE'],
['Selection','ENDIF','Ends an IF statement, including nested IF blocks.','ENDIF'],
['Selection','CASE','Begins a multi-way selection structure.','CASE OF Grade'],
['Selection','OTHERWISE','Provides the default CASE branch when no listed label matches.','OTHERWISE : OUTPUT "Invalid"'],
['Selection','ENDCASE','Ends a CASE structure.','ENDCASE'],
['Iteration','FOR','Begins a count-controlled loop.','FOR Index ← 1 TO 10'],
['Iteration','TO','Sets the end value of a FOR loop; also introduces a CASE range.','FOR Index ← 1 TO 10'],
['Iteration','STEP','Sets the increment or decrement for a FOR loop.','FOR Index ← 10 TO 1 STEP -1'],
['Iteration','NEXT','Ends a FOR loop and advances its control variable.','NEXT Index'],
['Iteration','WHILE','Begins a pre-condition loop; Cambridge 9618 writes the condition on the WHILE line without DO. The body may execute zero times.','WHILE Count < 10'],
['Iteration','ENDWHILE','Ends a WHILE loop.','ENDWHILE'],
['Iteration','REPEAT','Begins a post-condition loop; its body runs at least once.','REPEAT'],
['Iteration','UNTIL','Ends a REPEAT loop when the condition becomes TRUE.','UNTIL InputValue >= 1'],
/* Subroutines */
['Procedures and functions','PROCEDURE','Defines a named routine that performs an action and does not return a value.','PROCEDURE ShowTotal(Amount : INTEGER)'],
['Procedures and functions','ENDPROCEDURE','Ends a procedure definition.','ENDPROCEDURE'],
['Procedures and functions','CALL','Calls a procedure.','CALL ShowTotal(Total)'],
['Procedures and functions','FUNCTION','Defines a routine that returns a value.','FUNCTION Double(Value : INTEGER) RETURNS INTEGER'],
['Procedures and functions','RETURNS','Declares the return type in a function header.','FUNCTION GetScore() RETURNS INTEGER'],
['Procedures and functions','RETURN','Returns a value from a function.','RETURN Value * 2'],
['Procedures and functions','ENDFUNCTION','Ends a function definition.','ENDFUNCTION'],
['Procedures and functions','BYVAL','Passes a copy of an argument value to a parameter.','PROCEDURE Display(BYVAL Value : INTEGER)'],
['Procedures and functions','BYREF','Passes a reference; changes through the parameter affect the original variable.','PROCEDURE Update(BYREF Score : INTEGER)'],
/* Operators: the guide's full Paper 2 operator inventory */
['Arithmetic operators','+','Addition; also used with strings only where the guide defines the relevant operation.','Total ← A + B'],
['Arithmetic operators','-','Subtraction or unary negative sign.','Difference ← A - B'],
['Arithmetic operators','*','Multiplication.','Area ← Width * Height'],
['Arithmetic operators','/','Division; produces a real-number result.','Average ← Total / Count'],
['Arithmetic operators','DIV','Integer division: quotient without the fractional part.','Groups ← Items DIV GroupSize'],
['Arithmetic operators','MOD','Remainder after integer division.','IF Number MOD 2 = 0 THEN'],
['Relational operators','=','Tests whether two values are equal.','IF Answer = "Y" THEN'],
['Relational operators','<>','Tests whether two values are not equal.','IF Choice <> "Q" THEN'],
['Relational operators','<','Tests whether the left value is less than the right value.','IF Score < PassMark THEN'],
['Relational operators','<=','Tests whether the left value is less than or equal to the right value.','IF Index <= UpperBound THEN'],
['Relational operators','>','Tests whether the left value is greater than the right value.','IF Age > 17 THEN'],
['Relational operators','>=','Tests whether the left value is greater than or equal to the right value.','IF Mark >= 50 THEN'],
['Logical operators','AND','TRUE only when both conditions are TRUE.','IF Age >= 16 AND Age <= 18 THEN'],
['Logical operators','OR','TRUE when at least one condition is TRUE.','IF Choice = "Y" OR Choice = "y" THEN'],
['Logical operators','NOT','Reverses a Boolean condition.','IF NOT Found THEN'],
['String operator','&','Joins strings (concatenation).','FullName ← FirstName & " " & LastName'],
['Assignment and notation','←','Assignment symbol; not an equality test.','Counter ← Counter + 1'],
['Grouping and indexing','( )','Group expressions, pass arguments and write function calls.','Result ← (A + B) * C'],
['Grouping and indexing','[ ]','Declare array bounds and access array elements.','Marks[3]'],
['Grouping and indexing',',','Separates parameters, arguments, array indexes and output items.','OUTPUT Name, Score'],
['Grouping and indexing',':','Separates a declared identifier from its type.','DECLARE Age : INTEGER'],
['Grouping and indexing','.','Selects a named field in a record.','Student.Name'],
/* Guide functions: exam Insert still takes precedence */
['Guide built-in functions','LENGTH','Returns the number of characters in a string.','NameLength ← LENGTH(Name)'],
['Guide built-in functions','MID','Returns part of a string; use the exact argument order supplied by the guide/Insert.','Part ← MID(Text, Start, Count)'],
['Guide built-in functions','RIGHT','Returns characters from the right-hand end of a string.','Suffix ← RIGHT(Code, 2)'],
['Guide built-in functions','LCASE','Returns the lowercase equivalent of a CHAR; a non-uppercase character is returned unchanged.','LowerInitial ← LCASE(Initial)'],
['Guide built-in functions','UCASE','Returns the uppercase equivalent of a CHAR; a non-lowercase character is returned unchanged.','UpperInitial ← UCASE(Initial)'],
['Guide built-in functions','INT','Returns the integer part of a REAL value.','WholePart ← INT(Value)'],
['Guide built-in functions','RAND','Returns a random REAL in the range 0 to the supplied INTEGER limit, not including that limit.','RandomValue ← RAND(87)'],
/* Exam Insert examples: these appeared in 2025/2026 Inserts; exact signatures vary by paper and the current Insert is authoritative. */
['Exam Insert examples','LEFT','Returns the leftmost requested number of characters from a string.','Prefix ← LEFT(Code, 3)'],
['Exam Insert examples','NUM_TO_STR','Converts an INTEGER or REAL to its string representation.','TextValue ← NUM_TO_STR(Total)'],
['Exam Insert examples','STR_TO_NUM','Converts a numeric string/CHAR to an INTEGER or REAL.','NumericValue ← STR_TO_NUM(TextValue)'],
['Exam Insert examples','TO_UPPER','Converts a CHAR or STRING to uppercase.','UpperText ← TO_UPPER(InputText)'],
['Exam Insert examples','TO_LOWER','Converts a CHAR or STRING to lowercase.','LowerText ← TO_LOWER(InputText)'],
['Exam Insert examples','IS_NUM','Returns TRUE when a CHAR or STRING represents a valid numeric value.','IF IS_NUM(InputText) THEN'],
['Exam Insert examples','ASC','Returns the ASCII integer code for a CHAR.',"Code ← ASC('A')"],
['Exam Insert examples','CHR','Returns the CHAR represented by an ASCII integer code.','Letter ← CHR(65)'],
['Exam Insert examples','DAY','Returns the day number from a DATE.','DayNumber ← DAY(Birthday)'],
['Exam Insert examples','MONTH','Returns the month number from a DATE.','MonthNumber ← MONTH(Birthday)'],
['Exam Insert examples','YEAR','Returns the year number from a DATE.','YearNumber ← YEAR(Birthday)'],
['Exam Insert examples','DAYINDEX','Returns the day-of-week index for a DATE.','Weekday ← DAYINDEX(Birthday)'],
['Exam Insert examples','SETDATE','Constructs a DATE from day, month and year integer values.','StartDate ← SETDATE(1, 1, 2027)'],
['Exam Insert examples','TODAY','Returns the current date.','CurrentDate ← TODAY()'],
/* AS text-file operations */
['Text-file operations','OPENFILE','Opens a text file in one mode before file operations.','OPENFILE "Input.txt" FOR READ'],
['Text-file operations','READ','File mode for reading existing text-file lines.','OPENFILE FileName FOR READ'],
['Text-file operations','WRITE','File mode for writing; existing file contents are replaced.','OPENFILE FileName FOR WRITE'],
['Text-file operations','APPEND','File mode for adding data after existing contents.','OPENFILE FileName FOR APPEND'],
['Text-file operations','READFILE','Reads the next line of an open text file into a STRING variable.','READFILE FileName, LineText'],
['Text-file operations','WRITEFILE','Writes data as a line to an open text file.','WRITEFILE FileName, LineText'],
['Text-file operations','EOF','Returns TRUE when no more lines remain to be read from the open text file.','WHILE NOT EOF(FileName)'],
['Text-file operations','CLOSEFILE','Closes an open text file when file operations are complete.','CLOSEFILE FileName']
];
const DEFINITIONS=[
['Abstraction','Removing irrelevant detail while keeping the information needed for a stated purpose.'],
['Decomposition','Breaking a complex problem into smaller, manageable sub-problems.'],
['Algorithm','A finite, ordered set of unambiguous steps that solves a problem.'],
['Input–Process–Output (IPO)','A way to describe the data entering a system, the processing performed and the results produced.'],
['Identifier','A name used to identify a variable, constant, procedure, function or other program element.'],
['Array','A data structure containing multiple elements of the same declared type, accessed using an index.'],
['Record','A data structure that groups related fields, which can have different data types.'],
['Bubble sort','A sorting algorithm that repeatedly compares adjacent elements and swaps them when they are in the wrong order.'],
['Linear search','A search that checks elements in sequence until the target is found or the collection ends.'],
['Stack','An abstract data type that follows last-in, first-out (LIFO) order.'],
['Queue','An abstract data type that follows first-in, first-out (FIFO) order.'],
['Linked list','A collection of nodes where each node stores data and a link to the next node.'],
['Parameter and argument','A parameter is named in a subroutine definition; an argument is the value or variable supplied when the subroutine is called.'],
['BYVAL','Passes a copy of the argument value to a subroutine parameter.'],
['BYREF','Passes a reference so changes made through the parameter affect the original variable.'],
['Structure chart','A diagram showing a program’s modules, their hierarchy and the relationships between them.'],
['State-transition diagram','A model showing the states of a system and the events that cause transitions between states.'],
['Normal test data','Valid data that should be accepted by the system.'],
['Abnormal test data','Invalid data that should be rejected by the system.'],
['Extreme test data','Valid data at or near the limits of the accepted range.'],
['Syntax error','A violation of the language’s grammar or writing rules.'],
['Logic error','A fault where a program runs but produces an incorrect result.'],
['Run-time error','An error that occurs while a program is executing.'],
['Regression testing','Testing again after a change to check that existing features still work.']
];
const read=()=>get('cs-sec',{}),used=()=>get('cs-sim',{}),statuses=()=>get('cs-lo',{});
function stateFor(id){const a=statuses()[id]||[];return a;}
function doneCount(s){return (stateFor(s.id).filter(x=>x==='done').length);}
function markRead(id,section){const o=read();o[id]=Array.isArray(o[id])?o[id]:[];if(!o[id].includes(section))o[id].push(section);put('cs-sec',o);renderStats();renderCards();renderProgress();}
function markTool(id,tool){const o=used();o[id]=Array.isArray(o[id])?o[id]:[];if(!o[id].includes(tool))o[id].push(tool);put('cs-sim',o);renderStats();renderCards();renderProgress();}
function setStatus(id,index,value){const o=statuses();o[id]=Array.isArray(o[id])?o[id]:[];o[id][index]=value;put('cs-lo',o);renderStats();renderCards();renderRevision();renderProgress();}
function progress(s){const done=doneCount(s);return {done,total:s.outcomes.length,pct:Math.round(done/s.outcomes.length*100)};}
function renderStats(){
 const total=SECTIONS.reduce((n,s)=>n+s.outcomes.length,0),done=SECTIONS.reduce((n,s)=>n+doneCount(s),0),readN=SECTIONS.filter(s=>(read()[s.id]||[]).length>0).length,usedN=SECTIONS.reduce((n,s)=>n+(used()[s.id]||[]).length,0);
 $('p2-stats').innerHTML=[[Math.round(done/total*100)+'%','Syllabus outcomes completed'],[done+' / '+total,'Learning outcomes completed'],[readN+' / 4','Sections opened'],[usedN+' / 6','Interactive tools used']].map(x=>'<div class="stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
}
function renderCards(){
 $('p2-cards').innerHTML=SECTIONS.map(s=>{const p=progress(s),r=(read()[s.id]||[]).length,u=(used()[s.id]||[]).length;
 return '<article class="card" data-section-card="'+s.id+'"><div class="n">SECTION '+s.n+(s.draft?' · DRAFT':'')+'</div><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><div class="pb" role="img" aria-label="'+p.done+' of '+p.total+' outcomes completed"><i class="d" style="width:'+p.pct+'%"></i></div><div class="meta"><span>'+p.done+'/'+p.total+' outcomes completed</span><span>'+p.pct+'%</span></div><div class="meta"><span>Tools available: '+s.tools.length+'</span><span>Tools used: '+u+'</span></div><div class="meta"><span>'+(r?'Section opened':'Not opened yet')+'</span><span>'+(s.draft?'Teaching draft':'Teaching notes')+'</span></div><div class="row"><a class="btn" data-open-section="'+s.id+'" href="'+s.href+'">'+(s.draft?'Open draft':'Open section')+' →</a><button class="btn g" type="button" data-bookmark-section="'+s.id+'">'+(asArray(get('cs-bm',[])).some(b=>b&&b.id===s.id+'-overview')?'★ Bookmarked':'☆ Bookmark')+'</button></div></article>';
 }).join('');
}
function renderSyllabus(){
 $('p2-syllabus').innerHTML=SECTIONS.map(s=>{const p=progress(s),arr=stateFor(s.id);
 return '<details class="p2-sec"><summary><span>Section '+s.n+' · '+esc(s.title)+'</span><span class="tag">'+p.done+'/'+p.total+' completed</span></summary><div class="inside">'+s.outcomes.map((o,i)=>'<div class="p2-lo"><label for="p2lo-'+s.id+'-'+i+'"><span class="tag">'+s.n+'.'+String(i+1).padStart(2,'0')+'</span> '+esc(o)+'</label><select id="p2lo-'+s.id+'-'+i+'" data-objective="'+s.id+'" data-index="'+i+'" aria-label="Progress for '+esc(o)+'">'+STATUS.map(([v,l])=>'<option value="'+v+'"'+((arr[i]||'none')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></div>').join('')+'<p class="sub">'+(s.draft?'Section 12 is a first teaching draft and still requires a deeper content review.':'Use the linked notes and practice to verify each outcome.')+'</p><a class="btn g" data-open-section="'+s.id+'" href="'+s.href+'">Open Section '+s.n+' →</a></div></details>';
 }).join('');
}
function renderPractice(){
 $('p2-practice').innerHTML=SECTIONS.map(s=>'<article class="card"><div class="n">SECTION '+s.n+(s.draft?' · DRAFT':'')+'</div><h3>'+esc(s.title)+'</h3><p>Original exam-style questions with worked guidance and syllabus-linked practice.</p><span class="tag">'+(s.n===9?'15':s.n===10?'31':s.n===11?'26':'31')+' questions in the current draft</span><a class="btn" data-open-section="'+s.id+'" href="'+s.href+'#'+s.anchor+'">Open Section '+s.n+' practice →</a></article>').join('');
}
function renderReference(){
 const q=($('p2-ref-search').value||'').trim().toLowerCase();
 const rows=REFERENCE.filter(x=>!q||x.join(' ').toLowerCase().includes(q));
 const groups=[];
 rows.forEach(x=>{let g=groups.find(y=>y.name===x[0]);if(!g){g={name:x[0],items:[]};groups.push(g);}g.items.push(x);});
 $('p2-reference-list').innerHTML=groups.map(g=>'<section class="section ref-group"><h3>'+esc(g.name)+' <span class="tag">'+g.items.length+'</span></h3><div class="grid">'+g.items.map(x=>'<article class="card"><h4>'+esc(x[1])+'</h4><p><code>'+esc(x[2])+'</code></p><p>'+esc(x[3])+'</p></article>').join('')+'</div></section>').join('')||'<div class="empty">No matching syntax items.</div>';
}
function renderDefinitions(){
 $('p2-definitions').innerHTML=DEFINITIONS.map(x=>'<article class="card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('');
}
function renderWorksheets(){
 $('p2-worksheets').innerHTML=SECTIONS.map(s=>'<article class="card"><div class="n">SECTION '+s.n+'</div><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><span class="tag">'+(s.n===9?'15':s.n===10?'31':s.n===11?'26':'31')+' original questions</span><a class="btn" href="'+s.href+'#'+s.anchor+'">Open practice pack →</a></article>').join('');
}
function isPaper2Attempt(x){if(!x||typeof x!=='object')return false;const ch=String(x.ch||''),component=String(x.paper||'').split('/')[1]||'';return ch.startsWith('p2')||(!ch&&component.startsWith('2'));}
function renderPapers(){
 const rows=asArray(get('cs-papers',[])).filter(x=>x&&typeof x==='object'&&typeof x.paper==='string'&&isPaper2Attempt(x));
 $('p2-paper-list').innerHTML=rows.length?'<div class="panel"><div style="overflow-x:auto"><table><thead><tr><th>Paper</th><th>Session</th><th>Question</th><th>Section</th><th>Marks</th><th>Status</th><th></th></tr></thead><tbody>'+rows.slice().reverse().map(x=>'<tr><td>'+esc(x.paper)+'</td><td>'+esc(x.session)+'</td><td>'+esc(x.q||'—')+'</td><td>'+esc(SECTIONS.find(s=>s.id===x.ch)?.title||'General')+'</td><td>'+(x.mo!==''&&x.mt?esc(x.mo)+' / '+esc(x.mt):'—')+'</td><td>'+(x.rev?'Needs revision':'Recorded')+'</td><td><button class="btn g" type="button" data-delete-paper="'+esc(x.id)+'">Delete</button></td></tr>').join('')+'</tbody></table></div></div>':'<div class="empty">No Paper 2 past-paper attempts logged yet.</div>';
}
function renderBookmarks(){
 const rows=asArray(get('cs-bm',[])).filter(x=>x&&typeof x==='object'&&String(x.id||'').startsWith('p2'));
 $('p2-bookmarks').innerHTML=rows.length?rows.map(x=>{const sec=SECTIONS.find(s=>String(x.id).startsWith(s.id));return '<div class="row panel"><span style="flex:1">'+esc(x.label||'Paper 2 bookmark')+'</span>'+(sec?'<a class="btn g" href="'+sec.href+'">Open</a>':'')+'<button class="btn g" data-remove-p2-bookmark="'+esc(x.id)+'">Remove</button></div>';}).join(''):'<div class="empty">No Paper 2 bookmarks yet. Bookmark a section from its chapter page or dashboard card.</div>';
}
function renderAccount(){
 const A=window.ASPSync,box=$('p2-account-state');if(!box)return;
 if(!A){box.textContent='Account service is loading. Your progress remains stored locally.';return;}
 const st=A.state();box.textContent=st.mode==='cloud'?'Cloud sync active for Computer Science · '+(st.pending||0)+' pending changes':st.mode==='syncing'?'Synchronising Computer Science progress…':st.mode==='error'?'Cloud sync needs attention: '+(st.msg||'Local progress remains saved.'):'Progress is saved locally. Sign in through Computer Science account settings to enable cross-device sync.';
}
function addBookmark(id,label){
 const list=asArray(get('cs-bm',[])).filter(x=>x&&typeof x==='object');if(list.some(x=>x.id===id))return;
 list.push({id,label,at:Date.now()});put('cs-bm',list);renderBookmarks();renderCards();
}
function renderRevision(){const items=[];SECTIONS.forEach(s=>s.outcomes.forEach((o,i)=>{if((stateFor(s.id)[i]||'none')==='revise')items.push('<li><span class="tag">Section '+s.n+'</span> '+esc(o)+' <a href="'+s.href+'">Review notes →</a></li>');}));
 asArray(get('cs-papers',[])).filter(x=>x&&x.rev&&isPaper2Attempt(x)).forEach(x=>items.push('<li><span class="tag">Past paper</span> '+esc(x.paper)+' '+esc(x.session)+' '+esc(x.q||'')+' — '+esc(x.notes||'Flagged for revision')+'</li>'));
 $('p2-revision').innerHTML=items.length?'<ul>'+items.join('')+'</ul>':'<div class="empty">Nothing in your revision queue yet. Mark an outcome “Needs revision” or flag a past-paper attempt.</div>';
}
function renderProgress(){
 const total=SECTIONS.reduce((n,s)=>n+s.outcomes.length,0),done=SECTIONS.reduce((n,s)=>n+doneCount(s),0),readN=SECTIONS.filter(s=>(read()[s.id]||[]).length>0).length,toolN=SECTIONS.reduce((n,s)=>n+(used()[s.id]||[]).length,0),paperN=asArray(get('cs-papers',[])).filter(isPaper2Attempt).length,bookmarkN=asArray(get('cs-bm',[])).filter(x=>x&&String(x.id||'').startsWith('p2')).length;
 $('p2-progress-stats').innerHTML=[[done+' / '+total,'Learning outcomes completed'],[readN+' / 4','Sections opened'],[toolN+' / 6','Interactive tools used'],[paperN,'Past-paper attempts'],[bookmarkN,'Bookmarks']].map(x=>'<div class="stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
 $('p2-progress-table').innerHTML='<div style="overflow-x:auto"><table><thead><tr><th>Section</th><th>Objectives</th><th>Read</th><th>Tools available</th><th>Tools used</th></tr></thead><tbody>'+SECTIONS.map(s=>'<tr><td>'+s.n+'. '+esc(s.title)+(s.draft?' · Draft':'')+'</td><td>'+doneCount(s)+' / '+s.outcomes.length+'</td><td>'+(read()[s.id]||[]).length+'</td><td>'+s.tools.length+'</td><td>'+(used()[s.id]||[]).length+'</td></tr>').join('')+'</tbody></table></div>';
}
function renderAll(){renderStats();renderCards();renderSyllabus();renderReference();renderDefinitions();renderWorksheets();renderPractice();renderPapers();renderBookmarks();renderRevision();renderProgress();renderAccount();syncPill();}
function syncPill(){const box=$('p2-sync');if(!box)return;const A=window.ASPSync;if(!A){box.textContent='Local progress is available. Account sync service is loading.';return;}const s=A.state();box.textContent=s.mode==='cloud'?'Account sync active · '+(s.pending||0)+' pending changes':s.mode==='syncing'?'Synchronising your Computer Science progress…':s.mode==='error'?'Cloud sync needs attention · '+(s.msg||'Local progress remains saved'):'Progress saves on this device. Sign in from Account to enable cross-device sync.';}
function showView(name){const allowed=['home','syllabus','reference','definitions','tools','practice','worksheets','papers','revise','bookmarks','progress','account','help'];if(!allowed.includes(name))name='home';document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+name));document.querySelectorAll('nav.tabs [data-view]').forEach(a=>a.classList.toggle('on',a.dataset.view===name));history.replaceState(null,'','#'+name);if(name==='syllabus')renderSyllabus();if(name==='progress')renderProgress();window.scrollTo(0,0);}
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showView(el.dataset.view);}));
['p2-cards','p2-practice'].forEach(id=>$(id).addEventListener('click',e=>{const a=e.target.closest('[data-open-section]');if(a){const s=SECTIONS.find(x=>x.id===a.dataset.openSection);if(s)markRead(s.id,'overview');}}));

/* Search across section cards and syllabus objective text. */
$('p2search').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-section-card]').forEach(card=>{const s=SECTIONS.find(x=>x.id===card.dataset.sectionCard);card.hidden=!!q&&!([s.title,s.desc,...s.outcomes].join(' ').toLowerCase().includes(q));});if(q){showView('home');document.querySelectorAll('[data-section-card]').forEach(card=>{const s=SECTIONS.find(x=>x.id===card.dataset.sectionCard);card.hidden=!([s.title,s.desc,...s.outcomes].join(' ').toLowerCase().includes(q));});}});
$('p2-syllabus').addEventListener('change',e=>{const t=e.target;if(!t.matches('[data-objective]'))return;setStatus(t.dataset.objective,Number(t.dataset.index),t.value);});
$('p2-syllabus').addEventListener('click',e=>{const a=e.target.closest('[data-open-section]');if(a)markRead(a.dataset.openSection,'overview');});

$('p2-ref-search').addEventListener('input',renderReference);
$('p2-paper-form').addEventListener('submit',e=>{e.preventDefault();const paper=$('p2-paper').value.trim(),session=$('p2-session').value.trim(),q=$('p2-question').value.trim(),ch=$('p2-chapter').value,mo=$('p2-marks').value,mt=$('p2-total').value,notes=$('p2-paper-notes').value.trim();if(!paper||!session){$('p2-paper-msg').textContent='Paper and session are required.';return;}if((mo!==''||mt!=='')&&(mo===''||mt===''||Number(mo)<0||Number(mt)<1||Number(mo)>Number(mt))){$('p2-paper-msg').textContent='Enter valid marks obtained and total marks, with obtained not greater than total.';return;}const rows=get('cs-papers',[]);rows.push({id:'p2-'+Date.now().toString(36),paper,session,q,ch,mo:mo===''?'':Number(mo),mt:mt===''?'':Number(mt),rev:$('p2-paper-revise').checked,notes,at:Date.now()});put('cs-papers',rows);$('p2-paper-form').reset();$('p2-paper-msg').textContent='Past-paper attempt saved.';renderPapers();renderRevision();renderProgress();});
$('p2-paper-list').addEventListener('click',e=>{const b=e.target.closest('[data-delete-paper]');if(!b)return;put('cs-papers',asArray(get('cs-papers',[])).filter(x=>x&&x.id!==b.dataset.deletePaper));renderPapers();renderRevision();renderProgress();});
$('p2-bookmarks').addEventListener('click',e=>{const b=e.target.closest('[data-remove-p2-bookmark]');if(!b)return;put('cs-bm',asArray(get('cs-bm',[])).filter(x=>x&&x.id!==b.dataset.removeP2Bookmark));renderBookmarks();renderProgress();});
$('p2-cards').addEventListener('click',e=>{const b=e.target.closest('[data-bookmark-section]');if(!b)return;e.preventDefault();e.stopPropagation();const sec=SECTIONS.find(x=>x.id===b.dataset.bookmarkSection);if(sec)addBookmark(sec.id+'-overview','Paper 2 · Section '+sec.n+' · '+sec.title);});
/* Interactive flowchart studio: input and comparison are user-controlled; each step highlights the executed path. */
let flowStep=-1,flowResult=null;
function flowData(){const mark=Math.max(0,Math.min(100,Number($('flow-mark').value)||0)),threshold=Math.max(0,Math.min(100,Number($('flow-threshold').value)||0)),op=$('flow-op').value,pass=op==='>='?mark>=threshold:mark>threshold;return {mark,threshold,op,pass};}
function renderFlow(){
 const d=flowData(),step=flowStep,branch=d.pass?'PASS':'REFER';
 const active=n=>step>=n?' active':'';
 $('flow-svg').innerHTML='<defs><marker id="flow-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="#4ade80"/></marker></defs>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M180 56 V82 M180 132 V154 M180 226 V250 M180 300 V326"/>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M180 190 H292 V274 H260 M180 190 H68 V274 H100"/>'+
 '<rect class="flow-node'+active(0)+'" x="125" y="12" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="39">START</text>'+
 '<rect class="flow-node'+active(1)+'" x="110" y="82" width="140" height="50" rx="8"/><text class="flow-label" x="180" y="103">INPUT Mark</text><text class="flow-small" x="180" y="119">Mark = '+d.mark+'</text>'+
 '<path class="flow-node'+active(2)+'" d="M180 154 L260 190 L180 226 L100 190 Z"/><text class="flow-label" x="180" y="187">Mark '+(d.op==='>='?'≥':'>')+' '+d.threshold+'?</text>'+
 '<text class="flow-small" x="72" y="256">YES</text><text class="flow-small" x="288" y="256">NO</text>'+
 '<rect class="flow-node'+(step>=3&&d.pass?' active':'')+'" x="30" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="90" y="301">OUTPUT Pass</text>'+
 '<rect class="flow-node'+(step>=3&&!d.pass?' active':'')+'" x="210" y="274" width="120" height="44" rx="8"/><text class="flow-label" x="270" y="301">OUTPUT Refer</text>'+
 '<path class="flow-link" marker-end="url(#flow-arrow)" d="M90 318 V346 H180 V366 M270 318 V346 H180"/>'+
 '<rect class="flow-node'+active(4)+'" x="125" y="366" width="110" height="44" rx="22"/><text class="flow-label" x="180" y="393">END</text>';
 $('flow-output').textContent=step<0?'Change the inputs, then run the algorithm.':step===0?'Step 1: Start the algorithm.':step===1?'Step 2: Read Mark = '+d.mark+'.':step===2?'Step 3: Evaluate '+d.mark+' '+d.op+' '+d.threshold+' → '+d.pass+'.':step===3?'Step 4: Follow the '+(d.pass?'YES':'NO')+' branch and output "'+branch+'".':'Finished. Result: '+branch+'.';
 $('flow-next').disabled=step<0||step>=4;
 $('flow-code').innerHTML='INPUT Mark<br>IF Mark '+(d.op==='>='?'≥':'>')+' '+d.threshold+' THEN<br>&nbsp;&nbsp;OUTPUT "Pass"<br>ELSE<br>&nbsp;&nbsp;OUTPUT "Refer"<br>ENDIF';
}
['flow-mark','flow-threshold','flow-op'].forEach(id=>$(id).addEventListener('input',()=>{flowStep=-1;renderFlow();}));
$('flow-run').addEventListener('click',()=>{flowStep=0;flowResult=flowData();renderFlow();});
$('flow-next').addEventListener('click',()=>{if(flowStep>=0&&flowStep<4){flowStep++;renderFlow();if(flowStep===4)markTool('p2s9','flowchart-studio');}});
$('flow-reset').addEventListener('click',()=>{flowStep=-1;flowResult=null;renderFlow();});

/* Array inspector */
function arrayValues(){return $('array-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,20);}
function renderArray(){const a=arrayValues();if(!a.length){$('array-cells').innerHTML='';$('array-output').textContent='Enter at least one numeric array element.';return;}const i=Math.max(0,Math.min(a.length-1,Number($('array-index').value)||0));$('array-index').max=String(a.length-1);$('array-index').value=String(i);$('array-cells').innerHTML=a.map((v,j)=>'<div class="array-cell '+(j===i?'selected':'')+'"><small>Index '+j+'</small><b>'+v+'</b></div>').join('');$('array-output').textContent='Array['+i+'] = '+a[i]+' · '+a.length+' element'+(a.length===1?'':'s')+' · valid indexes 0 to '+(a.length-1)+'.';}
$('array-values').addEventListener('input',()=>{renderArray();markTool('p2s10','array-inspector');});$('array-index').addEventListener('input',()=>{renderArray();markTool('p2s10','array-inspector');});
$('array-first').addEventListener('click',()=>{$('array-index').value='0';renderArray();markTool('p2s10','array-inspector');});
$('array-last').addEventListener('click',()=>{$('array-index').value=String(Math.max(0,arrayValues().length-1));renderArray();markTool('p2s10','array-inspector');});

/* Bubble sort: one adjacent comparison per click. */
let sortA=[],sortI=0,sortJ=0,sortFinished=false,lastPair=null;
function resetSort(){sortA=$('sort-values').value.split(',').map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,16);sortI=0;sortJ=0;sortFinished=sortA.length<2;lastPair=null;renderSort();}
function renderSort(){ $('sort-cells').innerHTML=sortA.map((v,i)=>'<div class="array-cell '+(lastPair&&lastPair.includes(i)?'swap':'')+'"><small>Index '+i+'</small><b>'+v+'</b></div>').join('');$('sort-output').textContent=sortFinished?'Sorted: '+sortA.join(', '):lastPair?'Compared indexes '+lastPair[0]+' and '+lastPair[1]+'. Current array: '+sortA.join(', '):'Ready. Press Next comparison to begin.';$('sort-next').disabled=sortFinished;}
$('sort-values').addEventListener('change',resetSort);
$('sort-reset').addEventListener('click',resetSort);
$('sort-next').addEventListener('click',()=>{if(sortFinished)return;if(sortJ>=sortA.length-1-sortI){sortI++;sortJ=0;if(sortI>=sortA.length-1){sortFinished=true;lastPair=null;renderSort();markTool('p2s10','bubble-sort-stepper');return;}}const j=sortJ,k=j+1;let swapped=false;if(sortA[j]>sortA[k]){const t=sortA[j];sortA[j]=sortA[k];sortA[k]=t;swapped=true;}lastPair=[j,k];sortJ++;if(sortJ>=sortA.length-1-sortI&&sortI>=sortA.length-2)sortFinished=true;renderSort();$('sort-output').textContent='Compare '+sortA[j]+' and '+sortA[k]+'. '+(swapped?'They are in the wrong order, so swap them.':'They are already in order; do not swap.')+' Array: '+sortA.join(', ');markTool('p2s10','bubble-sort-stepper');});

/* Shared CS backup: Paper 1 and Paper 2 progress remain in the same backup. */
const BACKUP_KEYS=['cs-lo','cs-sec','cs-sim','cs-quiz','cs-hq','cs-qh','cs-bm','cs-notes','cs-papers','cs-open','cs-last','cs-ws','cs-wslimit'];
$('p2-export').addEventListener('click',()=>{const data={};BACKUP_KEYS.forEach(k=>data[k]=get(k,null));const backup={format:'studyhub-cs-backup',version:1,exported:new Date().toISOString(),data};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='studyhub-computer-science-backup.json';a.click();URL.revokeObjectURL(url);$('p2-backup-msg').textContent='Computer Science backup exported.';});
$('p2-import').addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{if(file.size>1500000)throw new Error('This backup is larger than the supported limit.');const parsed=JSON.parse(await file.text());if(parsed.format!=='studyhub-cs-backup'||parsed.version!==1||!window.StudyHubBackup||!window.StudyHubBackup.validate(parsed.data,BACKUP_KEYS))throw new Error('This is not a valid StudyHub Computer Science backup.');if(!confirm('Replace the Computer Science progress saved in this browser with this backup?'))return;const apply=()=>window.StudyHubBackup.replace(localStorage,BACKUP_KEYS,parsed.data);if(window.ASPSync&&typeof window.ASPSync.runLocalTransaction==='function')window.ASPSync.runLocalTransaction(apply);else apply();$('p2-backup-msg').textContent='Backup restored. Refreshing…';setTimeout(()=>location.reload(),250);}catch(err){$('p2-backup-msg').textContent=err.message||'Could not import this backup.';}finally{e.target.value='';}});
window.addEventListener('cs-status',()=>{syncPill();renderAccount();});window.addEventListener('p2-bookmark-change',()=>{renderBookmarks();renderProgress();});window.addEventListener('storage',renderAll);
if(location.hash&&location.hash.length>1)showView(location.hash.slice(1));
renderAll();renderFlow();renderArray();resetSort();syncPill();
})();