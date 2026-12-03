(function(){
'use strict';
const $=id=>document.getElementById(id);
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CH='ir';
const LOS=[
'Explain binary magnitudes and distinguish decimal prefixes from binary prefixes',
'Convert between binary, denary and hexadecimal representations',
'Convert integers to and from Binary Coded Decimal (BCD)',
'Perform binary addition and subtraction using positive and negative integers',
'Explain how overflow occurs in fixed-width binary arithmetic',
'Describe practical applications of BCD and hexadecimal',
'Represent character data using ASCII, extended ASCII and Unicode concepts',
'Explain bitmap encoding using pixels, file headers, image and screen resolution, and colour depth',
'Calculate estimated uncompressed bitmap file sizes',
'Explain how image resolution and colour depth affect image quality and file size',
'Explain vector graphics using drawing objects, properties and drawing lists',
'Justify bitmap or vector representation for a given task',
'Explain sound encoding using sampling, sampling rate, sampling resolution, analogue and digital data',
'Explain how sampling rate and sampling resolution affect sound accuracy and file size',
'Explain the need for compression and give examples of its use',
'Compare lossy and lossless compression and justify a suitable method',
'Explain how text, bitmap, vector and sound files can be compressed, including RLE'
];
const CODES=['1.1.1','1.1.2','1.1.3','1.1.4','1.1.5','1.1.6','1.1.7','1.2.1','1.2.2','1.2.3','1.2.4','1.2.5','1.2.6','1.2.7','1.3.1','1.3.2','1.3.3'];
const STATUS=[['none','Not started'],['learning','In progress'],['practised','Practised'],['done','Completed'],['revise','Needs revision']];
function lo(){return get('cs-lo',{})}
function writeLo(i,v){const o=lo();o[CH]=o[CH]||[];o[CH][i]=v;set('cs-lo',o);paintProgress();}
function readList(){const o=get('cs-sec',{});return o[CH]||[]}
function markRead(id){const o=get('cs-sec',{});o[CH]=o[CH]||[];if(!o[CH].includes(id))o[CH].push(id);set('cs-sec',o)}
function markTool(id){const o=get('cs-sim',{});o[CH]=o[CH]||[];if(!o[CH].includes(id))o[CH].push(id)}
function bookmarks(){return get('cs-bm',[])}
function toggleBookmark(id,label,btn){let a=bookmarks();const i=a.findIndex(x=>x.id===id);if(i>=0)a.splice(i,1);else a.push({id,label,at:Date.now()});set('cs-bm',a);if(btn){btn.setAttribute('aria-pressed',String(i<0));btn.textContent=i<0?'★ Bookmarked':'☆ Bookmark';}}
function paintProgress(){
 const a=lo()[CH]||[];const done=LOS.filter((_,i)=>a[i]==='done').length;const read=readList().length;
 const tools=(get('cs-sim',{})[CH]||[]).length;
 const p=$('chapter-progress');if(p)p.textContent=done+' / '+LOS.length+' objectives completed · '+read+' sections read · '+tools+' interactive tools used';
}
function buildMap(){
 const box=$('maplist');if(!box)return;const a=lo()[CH]||[];
 box.innerHTML=LOS.map((t,i)=>'<div class="lo s-'+(a[i]||'none')+'"><span><b class="tag">'+CODES[i]+'</b> '+esc(t)+'</span><select data-lo="'+i+'" aria-label="Status for objective '+CODES[i]+'">'+STATUS.map(x=>'<option value="'+x[0]+'"'+((a[i]||'none')===x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></div>').join('');
}
function setupSections(){
 document.querySelectorAll('main section[id]').forEach(sec=>{
  const id=sec.id;if(['map','references','practice','tools','intro','syllabus-map'].includes(id))return;
  const row=document.createElement('div');row.className='row';
  const b=document.createElement('button');b.className='btn g';b.type='button';b.textContent=readList().includes(id)?'✓ Section read':'Mark section as read';
  b.addEventListener('click',()=>{markRead(id);b.textContent='✓ Section read';paintProgress();});
  const bm=document.createElement('button');bm.className='btn g bm';bm.type='button';bm.textContent='☆ Bookmark section';bm.dataset.bm='ir:'+id;bm.dataset.label=sec.querySelector('h2')?.textContent||id;bm.setAttribute('aria-pressed','false');
  row.append(b,bm);sec.append(row);
 });
}
function setupBookmarks(){
 document.querySelectorAll('[data-bm]').forEach(b=>{
  const id=b.dataset.bm,label=b.dataset.label||id;
  const yes=bookmarks().some(x=>x.id===id);
  b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'★ Bookmarked':'☆ Bookmark';
  b.addEventListener('click',()=>toggleBookmark(id,label,b));
 });
}
function setupTools(){
 const updateBase=()=>{const v=$('base-in').value.trim(),from=+$('base-from').value,out=$('base-out'),steps=$('base-steps');try{if(!v)throw Error('Enter a value.');if(from===2&&!/^[01]+$/.test(v))throw Error('Binary accepts only 0 and 1.');if(from===16&&!/^[0-9a-f]+$/i.test(v))throw Error('Hexadecimal accepts 0–9 and A–F.');if(from===10&&!/^\d+$/.test(v))throw Error('Denary accepts non-negative whole numbers.');const n=parseInt(v,from);if(!Number.isSafeInteger(n))throw Error('Use an integer within the safe calculation range.');out.innerHTML='<span>Denary: '+n.toLocaleString('en-US')+'</span><span>Binary: '+n.toString(2)+'</span><span>Hex: '+n.toString(16).toUpperCase()+'</span>';const digits=Array.from(v.toUpperCase()),big=from===10?BigInt(v):BigInt((from===2?'0b':'0x')+v),parts=digits.map((digit,i)=>{const power=digits.length-i-1,weight=BigInt(from)**BigInt(power),value=BigInt(parseInt(digit,from)),part=value*weight;return '<span class="place-chip"><b>'+esc(digit)+'</b><small>'+from+'^'+power+' = '+weight.toString()+'</small><strong>'+part.toString()+'</strong></span>';});steps.innerHTML='<div class="visual-heading">Place-value breakdown · base '+from+'</div><div class="place-grid">'+parts.join('')+'</div><p class="small">Add the contributions: '+big.toString()+' in denary. Each digit is multiplied by its positional weight.</p>';}catch(e){out.textContent=e.message;steps.innerHTML='';}};
 const updateBcd=()=>{const v=$('bcd-in').value.trim(),out=$('bcd-out'),visual=$('bcd-visual');if(!/^\d+$/.test(v)){out.textContent='Enter denary digits only.';visual.innerHTML='';return;}const groups=Array.from(v).map(d=>({digit:d,bits:Number(d).toString(2).padStart(4,'0')}));out.innerHTML='<span>BCD: '+groups.map(g=>g.bits).join(' ')+'</span><span>Digits: '+groups.map(g=>g.digit).join(' · ')+'</span>';visual.innerHTML='<div class="visual-heading">Encode each decimal digit separately</div><div class="bcd-groups">'+groups.map(g=>'<div class="bcd-group"><b>Digit '+g.digit+'</b><div class="bit-row">'+Array.from(g.bits).map(bit=>'<span class="bit-cell bit-'+bit+'">'+bit+'</span>').join('')+'</div></div>').join('')+'</div><p class="small">Each digit becomes its own 4-bit nibble. Do not convert the entire number as one binary value.</p>';};
 const updateChar=()=>{const chars=Array.from($('char-in').value),out=$('char-out');if(chars.length!==1){out.textContent='Enter exactly one character.';return;}const cp=chars[0].codePointAt(0),utf=Array.from(new TextEncoder().encode(chars[0])).map(b=>b.toString(16).padStart(2,'0').toUpperCase()).join(' ');out.innerHTML='<span>Unicode code point: U+'+cp.toString(16).toUpperCase().padStart(4,'0')+'</span><span>Denary: '+cp+'</span><span>Binary: '+cp.toString(2).padStart(8,'0')+'</span><span>'+(cp<=127?'ASCII: '+cp.toString(2).padStart(7,'0'):'Not in standard ASCII')+'</span><span>UTF-8 bytes: '+utf+'</span>';};
 const toBits=(n,w)=>{const v=n<0?2**w+n:n;return v.toString(2).padStart(w,'0');};
 const updateTw=()=>{const w=+$('tw-width').value,n=+$('tw-value').value,min=-(2**(w-1)),max=2**(w-1)-1,out=$('tw-out'),visual=$('tw-visual');if(!Number.isInteger(n)||n<min||n>max){out.textContent='Out of range. '+w+'-bit two’s complement range: '+min+' to '+max+'.';visual.innerHTML='';return;}const bits=toBits(n,w),mag=Math.abs(n).toString(2).padStart(w,'0'),ones=n<0?mag.split('').map(x=>x==='0'?'1':'0').join(''):bits,bitRow=(value,kind)=>'<div class="bit-row">'+Array.from(value).map(bit=>'<span class="bit-cell bit-'+bit+' '+(kind||'')+'">'+bit+'</span>').join('')+'</div>',row=(label,value,kind)=>'<div class="bit-step"><b>'+label+'</b>'+bitRow(value,kind)+'</div>';out.innerHTML='<span>Range: '+min+' to '+max+'</span><span>Two’s complement: '+bits+'</span><span>'+(n<0?'One’s complement: '+ones:'Positive values use ordinary binary with leading zeroes')+'</span>';if(n<0){let carry=1,result=Array(w);for(let i=w-1;i>=0;i--){const sum=Number(ones[i])+carry;result[i]=String(sum%2);carry=Math.floor(sum/2);}visual.innerHTML='<div class="visual-heading">Two’s complement · three clear steps</div>'+row('1 · Write the positive magnitude',mag,'')+row('2 · Invert every bit (0 ↔ 1)',ones,'flipped')+row('3 · Add 1 from the right',result.join(''),'result')+'<p class="small">The final row is the fixed-width representation of '+n+'. The rightmost bit is processed first when adding 1.</p>';}else{visual.innerHTML='<div class="visual-heading">Positive value · ordinary binary</div>'+row('Stored '+w+'-bit pattern',bits,'result')+'<p class="small">Positive values use ordinary binary with leading zeroes to fill the selected bit width.</p>';}};
 const updateAdd=()=>{const w=+$('tw-width').value,a=+$('add-a').value,b=+$('add-b').value,min=-(2**(w-1)),max=2**(w-1)-1,out=$('add-out'),visual=$('add-visual');if(!Number.isInteger(a)||!Number.isInteger(b)||a<min||a>max||b<min||b>max){out.textContent='Both operands must fit in the selected '+w+'-bit signed range ('+min+' to '+max+').';visual.innerHTML='';return;}const sum=a+b,stored=((sum%(2**w))+(2**w))%(2**w),bits=stored.toString(2).padStart(w,'0'),overflow=sum<min||sum>max,bitRow=value=>'<div class="bit-row">'+Array.from(value).map(bit=>'<span class="bit-cell bit-'+bit+'">'+bit+'</span>').join('')+'</div>';out.innerHTML='<span>'+a+' + '+b+' = '+sum+'</span><span>Stored pattern: '+bits+'</span><span style="color:'+(overflow?'#fbbf24':'#34d399')+'">'+(overflow?'Overflow: true result is outside '+min+' to '+max:'No overflow')+'</span>';visual.innerHTML='<div class="visual-heading">Fixed-width binary addition</div><div class="bit-step"><b>First operand · '+a+'</b>'+bitRow(toBits(a,w))+'</div><div class="bit-step"><b>Second operand · '+b+'</b>'+bitRow(toBits(b,w))+'</div><div class="bit-step"><b>Stored result</b>'+bitRow(bits)+'</div><p class="small">'+(overflow?'The mathematical result is outside the signed range '+min+' to '+max+'.':'The mathematical result fits in the signed range '+min+' to '+max+'.')+'</p>';};
 const updateBitmap=()=>{const w=+$('bm-w').value,h=+$('bm-h').value,d=+$('bm-d').value,out=$('bm-out'),visual=$('bm-visual');if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1){out.textContent='Width and height must be positive whole numbers within the safe calculation range.';visual.innerHTML='';return;}const pixels=w*h,bits=pixels*d,bytes=bits/8;if(!Number.isSafeInteger(pixels)||!Number.isSafeInteger(bits)){out.textContent='Use smaller dimensions so the calculation stays within the safe integer range.';visual.innerHTML='';return;}out.innerHTML='<span>Pixels: '+pixels.toLocaleString('en-US')+'</span><span>Pixel data: '+bits.toLocaleString('en-US')+' bits</span><span>'+bytes.toLocaleString('en-US')+' bytes</span><span>'+(bytes/1024).toFixed(2)+' KiB</span>';visual.innerHTML='<div class="visual-heading">How the bitmap data size is built</div><div class="calc-flow"><div><b>1 · Pixel count</b><strong>'+w.toLocaleString('en-US')+' × '+h.toLocaleString('en-US')+' = '+pixels.toLocaleString('en-US')+'</strong><small>width × height</small></div><div><b>2 · Bits per pixel</b><strong>'+d+' bits</strong><small>colour depth</small></div><div><b>3 · Total pixel data</b><strong>'+bits.toLocaleString('en-US')+' bits</strong><small>pixels × colour depth</small></div><div><b>4 · Bytes</b><strong>'+bytes.toLocaleString('en-US')+' bytes</strong><small>divide bits by 8</small></div></div>';};
 const drawSound=()=>{const n=+$('snd-points').value,svg=$('snd-plot');if(!svg)return;const mid=75,amp=53,y=t=>mid-Math.sin(t*Math.PI*4)*amp;let path='';for(let i=0;i<=180;i++){const x=20+i*(520/180),v=y(i/180);path+=(i?'L':'M')+x.toFixed(1)+' '+v.toFixed(1)+' ';}let stems='',dots='';for(let i=0;i<n;i++){const x=20+i*(520/(n-1)),v=y(i/(n-1));stems+='<line x1="'+x.toFixed(1)+'" y1="'+mid+'" x2="'+x.toFixed(1)+'" y2="'+v.toFixed(1)+'" stroke="#a3e635" stroke-dasharray="3 3" opacity=".7"/>';dots+='<circle cx="'+x.toFixed(1)+'" cy="'+v.toFixed(1)+'" r="4.2" fill="#a3e635"/>';}svg.innerHTML='<line x1="15" y1="'+mid+'" x2="545" y2="'+mid+'" stroke="#315c41"/><path d="'+path+'" fill="none" stroke="#4ade80" stroke-width="2.5"/>'+stems+dots+'<text x="18" y="142" fill="#a4bcae" font-size="11">Analogue waveform</text><text x="430" y="142" fill="#a3e635" font-size="11">'+n+' samples</text>';};
 const updateSound=()=>{const r=+$('snd-rate').value,d=+$('snd-depth').value,t=+$('snd-duration').value,c=+$('snd-ch').value,out=$('snd-out');if(!Number.isFinite(r)||!Number.isFinite(t)||r<=0||t<=0){out.textContent='Sampling rate and duration must be greater than zero.';return;}const bits=r*d*t*c,bytes=bits/8;out.innerHTML='<span>Samples per channel: '+Math.round(r*t).toLocaleString('en-US')+'</span><span>Raw data: '+Math.round(bits).toLocaleString('en-US')+' bits</span><span>'+Math.round(bytes).toLocaleString('en-US')+' bytes</span><span>'+(bytes/1024).toFixed(2)+' KiB</span>';drawSound();};
 const updateRle=()=>{const v=$('rle-in').value,out=$('rle-out');if(!v){out.textContent='Enter some text.';return;}const chars=Array.from(v),pairs=[];let i=0;while(i<chars.length){let j=i+1;while(j<chars.length&&chars[j]===chars[i])j++;pairs.push({count:j-i,symbol:chars[i]});i=j;}const coded=pairs.map(p=>p.count+':'+JSON.stringify(p.symbol)).join(' | '),decoded=pairs.map(p=>p.symbol.repeat(p.count)).join(''),runs=pairs.map(p=>'<span class="rle-run"><b>'+p.count+' ×</b><strong>'+esc(p.symbol)+'</strong></span>').join('');out.innerHTML='<div class="visual-heading">Consecutive runs</div><div class="rle-runs">'+runs+'</div><p><b>Encoded count-symbol pairs:</b> <code>'+esc(coded)+'</code></p><p><b>Decoded again:</b> <code>'+esc(decoded)+'</code></p><p class="small">The decoder repeats each stored symbol by its count and reconstructs the original text exactly. This is a teaching notation; actual file size depends on how counts and symbols are stored. Long repeated runs are useful, while short runs may add overhead.</p>';};
 const choices={photo:['Bitmap','A photograph contains detailed pixel colours and texture.'],logo:['Vector','A logo needs to scale cleanly to many sizes; object-based shapes are suitable.'],chart:['Vector','A diagram made from shapes and text can be stored as drawing objects and resized.'],texture:['Bitmap','Complex painted textures are naturally represented as many coloured pixels.']};
 const updateFormat=()=>{const a=choices[$('format-task').value];$('format-out').innerHTML='<span>Suggested representation: '+a[0]+'</span><span>'+a[1]+'</span>';};
 const pairs=[['base-in','input',updateBase],['base-from','change',updateBase],['bcd-in','input',updateBcd],['char-in','input',updateChar],['tw-width','change',()=>{updateTw();updateAdd();}],['tw-value','input',updateTw],['add-a','input',updateAdd],['add-b','input',updateAdd],['bm-w','input',updateBitmap],['bm-h','input',updateBitmap],['bm-d','change',updateBitmap],['snd-rate','input',updateSound],['snd-depth','change',updateSound],['snd-duration','input',updateSound],['snd-ch','change',updateSound],['snd-points','input',drawSound],['rle-in','input',updateRle],['format-task','change',updateFormat]];
 const toolFor={'base-in':'base','base-from':'base','bcd-in':'bcd','char-in':'character','tw-width':'signed','tw-value':'signed','add-a':'signed','add-b':'signed','bm-w':'bitmap','bm-h':'bitmap','bm-d':'bitmap','snd-rate':'sound','snd-depth':'sound','snd-duration':'sound','snd-ch':'sound','snd-points':'sound','rle-in':'rle','format-task':'format'};
 pairs.forEach(([id,ev,fn])=>$(id)?.addEventListener(ev,()=>{fn();markTool(toolFor[id]);}));
 [updateBase,updateBcd,updateChar,updateTw,updateAdd,updateBitmap,updateSound,updateRle,updateFormat].forEach(f=>f());
}
const MCQ=[
{q:'Which is the correct value of 1 MiB?',o:['1,000,000 bytes','1,024 bytes','1,048,576 bytes','1,000,000,000 bytes'],a:2,e:'Mebi is a binary prefix: 1 MiB = 2²⁰ bytes = 1,048,576 bytes.'},
{q:'Convert 101101₂ to denary.',o:['41','43','45','47'],a:2,e:'32 + 8 + 4 + 1 = 45.'},
{q:'What is the hexadecimal equivalent of 1110 1011₂?',o:['DB','EB','ED','FE'],a:1,e:'1110 is E and 1011 is B, so the answer is EB₁₆.'},
{q:'How is denary 42 represented in BCD?',o:['00101010','0100 0010','0010 1010','0101 0010'],a:1,e:'Encode each denary digit separately: 4 → 0100 and 2 → 0010. Ordinary binary 42 is 00101010.'},
{q:'What is the 8-bit two’s-complement representation of −6?',o:['11111001','11111010','10000110','00000110'],a:1,e:'+6 = 00000110; invert to 11111001; add 1 to get 11111010.'},
{q:'Which statement about signed 4-bit two’s complement is correct?',o:['Range is −7 to +7','Range is −8 to +7','Range is 0 to 15','Range is −8 to +8'],a:1,e:'For n bits the range is −2ⁿ⁻¹ to +2ⁿ⁻¹ − 1. For 4 bits this is −8 to +7.'},
{q:'Which situation causes signed overflow in 4-bit two’s complement?',o:['3 + 2','−3 + 2','7 + 1','−4 + 1'],a:2,e:'7 + 1 = 8, which is outside the 4-bit signed range −8 to +7.'},
{q:'How many different colour values can a pixel represent at 8-bit colour depth?',o:['8','16','128','256'],a:3,e:'The number of possible values is 2ⁿ. At 8 bits, 2⁸ = 256.'},
{q:'A bitmap is 100 × 50 pixels with 8-bit colour depth. What is the pixel-data size?',o:['5,000 bits','40,000 bits','50,000 bits','400,000 bits'],a:1,e:'100 × 50 × 8 = 40,000 bits.'},
{q:'What happens if the sampling rate is increased while all other sound settings stay the same?',o:['Fewer samples are stored','File size decreases','More samples are stored each second and file size increases','Sampling resolution increases automatically'],a:2,e:'A higher sampling rate means more samples per second, so raw file size increases.'},
{q:'Which is a suitable use of a vector graphic?',o:['A detailed photograph','A logo that must be resized repeatedly','A scanned handwritten page','A textured landscape painting'],a:1,e:'A vector logo is described by objects and properties and can be scaled without pixelation.'},
{q:'Which statement about lossless compression is correct?',o:['Some original information is discarded','The original data can be reconstructed exactly','It always makes every file smaller','It is suitable only for sound'],a:1,e:'Lossless compression preserves enough information to reconstruct the original data exactly.'},
{q:'What is RLE designed to exploit?',o:['Repeated consecutive values','Random values','High colour depth','Large screen resolution'],a:0,e:'RLE stores a run length and the repeated value. It is effective when long consecutive runs occur.'},
{q:'Which is true of Unicode?',o:['It is a fixed 7-bit code','It is identical to extended ASCII','It is a character standard that can use several encoding forms','It always stores every character in 16 bits'],a:2,e:'Unicode defines a large character repertoire; UTF-8, UTF-16 and UTF-32 encode its code points differently.'},
{q:'A stereo sound file uses the same sampling settings as a mono file. What happens to the raw sample data size?',o:['It halves','It stays the same','It doubles','It quadruples'],a:2,e:'Stereo has two channels, so it stores two sets of samples per time interval.'}
];
function buildMCQ(){
 const box=$('mcq-list');box.innerHTML=MCQ.map((q,i)=>'<article class="mcq" data-q="'+i+'"><div class="meta"><span>Question '+(i+1)+'</span><span class="tag">Original · 1 mark</span></div><p><b>'+esc(q.q)+'</b></p><div class="opts">'+q.o.map((o,j)=>'<button type="button" data-opt="'+j+'">'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>').join('')+'</div><div class="row"><button type="button" class="btn g" data-reveal="'+i+'">Reveal explanation</button><span class="small" data-result></span></div><div class="answer">'+esc(q.e)+'</div></article>').join('');
 let answered=0,correct=0,wrong=[];
 box.addEventListener('click',e=>{
  const b=e.target.closest('[data-opt]');if(!b)return;const card=b.closest('[data-q]');if(card.dataset.done)return;
  const i=+card.dataset.q,q=MCQ[i],pick=+b.dataset.opt;card.dataset.done='1';answered++;const ok=pick===q.a;if(ok)correct++;else wrong.push('ir-q'+String(i+1).padStart(2,'0'));
  card.querySelectorAll('[data-opt]').forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('right');else if(j===pick)x.classList.add('wrong');});
  card.querySelector('[data-result]').textContent=ok?'Correct':'Not quite';card.classList.add('done');
  const quiz=get('cs-quiz',{});quiz[CH]={answered:(quiz[CH]?.answered||0)+1,correct:(quiz[CH]?.correct||0)+(ok?1:0),total:MCQ.length};set('cs-quiz',quiz);
  const hq=get('cs-hq',{});hq[CH]=hq[CH]||{attempts:0,best:0,last:'',wrong:[]};const qid='ir-q'+String(i+1).padStart(2,'0');hq[CH].wrong=ok?hq[CH].wrong.filter(id=>id!==qid):Array.from(new Set(hq[CH].wrong.concat(qid)));set('cs-hq',hq);
  if(answered===MCQ.length){finishQuiz(correct,MCQ.length,wrong);}
 });
 box.addEventListener('click',e=>{const b=e.target.closest('[data-reveal]');if(b)b.closest('.mcq').classList.add('done');});
}
function finishQuiz(score,total,wrong){
 const hq=get('cs-hq',{});hq[CH]=hq[CH]||{attempts:0,best:0,last:'',wrong:[]};hq[CH].attempts++;hq[CH].best=Math.max(hq[CH].best||0,Math.round(score/total*100));hq[CH].last=score+'/'+total;set('cs-hq',hq);
 const hist=get('cs-qh',[]);hist.push({id:'cs-'+Date.now().toString(36),ch:CH,score,total,wrong,at:Date.now()});set('cs-qh',hist.slice(-100));
 const el=document.createElement('div');el.className='note';el.innerHTML='<b>Quiz complete:</b> '+score+' / '+total+' correct ('+Math.round(score/total*100)+'%). '+(wrong.length?'You can retry missed questions from the dashboard.':'Excellent — no missed questions in this attempt.');$('mcq-list').prepend(el);
}
const STRUCT=[
{q:'A 6-bit unsigned binary value is 101101₂. Convert it to denary and hexadecimal.',m:3,a:'Denary: 32 + 8 + 4 + 1 = 45. For hexadecimal, group from the right: 0010 1101₂ = 2D₁₆. Award 1 mark for 45 and 1 mark for correct nibble grouping / leading zero, 1 mark for 2D.'},
{q:'A processor stores signed integers using 8-bit two’s complement. State the minimum and maximum values. Explain why 130 cannot be represented.',m:3,a:'The range is −128 to +127. There are 8 bits, so the range is −2⁷ to +2⁷−1. 130 is greater than +127, so it is outside the representable range and would cause overflow if treated as an 8-bit signed result.'},
{q:'An uncompressed bitmap is 640 × 480 pixels with a colour depth of 16 bits. Calculate the pixel-data size in bytes and explain one effect of increasing the colour depth to 24 bits.',m:4,a:'640 × 480 × 16 = 4,915,200 bits. Divide by 8 = 614,400 bytes. Increasing to 24 bits means 2²⁴ possible colour values instead of 2¹⁶, which can represent more colours / smoother colour variation; file size increases by a factor of 24/16 = 1.5 if dimensions stay fixed.'},
{q:'A 12-second sound recording is sampled at 8,000 Hz using 8-bit sampling resolution in mono. Calculate the raw data size in bytes. State one effect of doubling the sampling rate.',m:4,a:'8,000 × 8 × 12 × 1 = 768,000 bits. Divide by 8 = 96,000 bytes. Doubling the sampling rate doubles the number of samples per second and therefore doubles the raw data size (with other values unchanged); it can improve representation of faster changes.'},
{q:'Explain the difference between lossy and lossless compression. Recommend a suitable type for a program source-code file and justify your choice. Explain when RLE is likely to be effective.',m:5,a:'Lossless compression allows the exact original data to be reconstructed; lossy compression permanently discards some information. A program source-code file needs lossless compression because even a small change to a character or instruction can alter the program. RLE is effective when the data contain long runs of repeated consecutive values, because the run can be stored as a count and one value.'}
];
function buildStructured(){
 $('structured-list').innerHTML=STRUCT.map((x,i)=>'<details class="fc"><summary>Question '+(i+1)+' · '+x.m+' marks</summary><p>'+esc(x.q)+'</p><div class="row"><span class="tag">'+x.m+' marks</span><button type="button" class="btn g bm" data-bm="ir:sq'+i+'" data-label="Structured question '+(i+1)+'">☆ Bookmark</button><button type="button" class="btn g" data-sq-reveal="'+i+'">Reveal suggested answer</button></div><div class="answer"><b>Suggested marking points</b><p>'+esc(x.a)+'</p></div></details>').join('');
 $('structured-list').addEventListener('click',e=>{const b=e.target.closest('[data-sq-reveal]');if(!b)return;const card=b.closest('.fc');card.querySelector('.answer').style.display='block';b.disabled=true;b.textContent='Answer revealed';});
}
function boot(){
 setupSections();buildMap();setupTools();buildMCQ();buildStructured();setupBookmarks();paintProgress();
 $('maplist').addEventListener('change',e=>{const s=e.target.closest('[data-lo]');if(s)writeLo(+s.dataset.lo,s.value);});
 document.querySelectorAll('[data-bm]').forEach(b=>{const id=b.dataset.bm,yes=bookmarks().some(x=>x.id===id);b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'★ Bookmarked':'☆ Bookmark';});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();