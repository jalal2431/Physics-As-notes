(() => {
'use strict';
const CATALOGUE = [
 {subject:'maths',year:'24',session:'s',component:'11',title:'Pure Mathematics 1',qp:'https://www.cambridgeinternational.org/Images/567744-june-2024-question-paper-11.pdf',ms:'https://www.cambridgeinternational.org/Images/567738-june-2024-mark-scheme-paper-11.pdf'},
 {subject:'maths',year:'24',session:'s',component:'41',title:'Mechanics 1',qp:'https://www.cambridgeinternational.org/Images/673793-june-2024-question-paper-41.pdf',ms:'https://www.cambridgeinternational.org/Images/673787-june-2024-mark-scheme-paper-41.pdf'},
 {subject:'physics',year:'24',session:'s',component:'11',title:'Multiple Choice',qp:'https://www.cambridgeinternational.org/Images/567870-june-2024-question-paper-11.pdf',ms:'https://www.cambridgeinternational.org/Images/567865-june-2024-mark-scheme-paper-11.pdf'},
 {subject:'physics',year:'24',session:'s',component:'21',title:'AS Level Structured Questions',qp:'https://www.cambridgeinternational.org/Images/567868-june-2024-question-paper-21.pdf',ms:'https://www.cambridgeinternational.org/Images/567863-june-2024-mark-scheme-paper-21.pdf'},
 {subject:'physics',year:'24',session:'s',component:'31',title:'Advanced Practical Skills',qp:'https://www.cambridgeinternational.org/Images/567869-june-2024-question-paper-31.pdf'},
 {subject:'cs',year:'24',session:'s',component:'11',title:'Paper 1 · Theory Fundamentals',qp:'https://www.cambridgeinternational.org/Images/673628-june-2024-question-paper-11.pdf',ms:'https://www.cambridgeinternational.org/Images/673620-june-2024-mark-scheme-paper-11.pdf'},
 {subject:'cs',year:'24',session:'s',component:'21',title:'Paper 2 · Problem-solving and Programming',qp:'https://www.cambridgeinternational.org/Images/673630-june-2024-question-paper-21.pdf',ms:'https://www.cambridgeinternational.org/Images/673622-june-2024-mark-scheme-paper-21.pdf',insert:'https://www.cambridgeinternational.org/Images/673618-june-2024-insert-paper-21.pdf'}

];

// PapaCambridge files below are drawn from its published 2024 May/June
// session listings. Only listed filenames are added; no component URLs are guessed.
const PAPACAMBRIDGE_BASE='https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/';
const PAPACAMBRIDGE_2024={
 maths:{code:'9709',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 physics:{code:'9702',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms'],inserts:['ci31','ci32','ci33','ci34','ci35']},
 cs:{code:'9618',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['in21','in22','in23']}
};
for(const [subject,manifest] of Object.entries(PAPACAMBRIDGE_2024)){
 for(const component of manifest.components){
  const existing=CATALOGUE.find(p=>p.subject===subject&&p.year==='24'&&p.session==='s'&&p.component===component);
  const title=SUBJECTS[subject].components.find(([code])=>code===component)?.[1]||'Examination paper';
  const record=existing||{subject,year:'24',session:'s',component,title,source:'PapaCambridge'};
  for(const kind of manifest.resources){
   const key=kind==='qp'?'qp':'ms';
   if(!record[key])record[key]=PAPACAMBRIDGE_BASE+manifest.code+'_s24_'+kind+'_'+component+'.pdf';
  }
  if(manifest.inserts?.includes('in'+component))record.insert=PAPACAMBRIDGE_BASE+manifest.code+'_s24_in_'+component+'.pdf';
  if(manifest.inserts?.includes('ci'+component))record.insert=PAPACAMBRIDGE_BASE+manifest.code+'_s24_ci_'+component+'.pdf';
  if(!existing)CATALOGUE.push(record);
 }
}
if (typeof window !== 'undefined') window.StudyHubPaperCatalogue = CATALOGUE;
const SUBJECTS = {
 maths:{label:'Mathematics',code:'9709',components:[['11','Pure Mathematics 1'],['12','Pure Mathematics 1'],['13','Pure Mathematics 1'],['21','Pure Mathematics 2'],['22','Pure Mathematics 2'],['23','Pure Mathematics 2'],['31','Pure Mathematics 3'],['32','Pure Mathematics 3'],['33','Pure Mathematics 3'],['41','Mechanics 1'],['42','Mechanics 1'],['43','Mechanics 1'],['51','Probability & Statistics 1'],['52','Probability & Statistics 1'],['53','Probability & Statistics 1'],['61','Probability & Statistics 2'],['62','Probability & Statistics 2'],['63','Probability & Statistics 2']]},
 physics:{label:'Physics',code:'9702',components:[['11','Multiple Choice'],['12','Multiple Choice'],['13','Multiple Choice'],['21','AS Structured Questions'],['22','AS Structured Questions'],['23','AS Structured Questions'],['31','Advanced Practical Skills'],['32','Advanced Practical Skills'],['33','Advanced Practical Skills'],['34','Advanced Practical Skills'],['41','A Level Structured Questions'],['42','A Level Structured Questions'],['43','A Level Structured Questions'],['51','Planning, Analysis and Evaluation'],['52','Planning, Analysis and Evaluation'],['53','Planning, Analysis and Evaluation']]},
 cs:{label:'Computer Science',code:'9618',components:[['11','Paper 1 · Theory Fundamentals'],['12','Paper 1 · Theory Fundamentals'],['13','Paper 1 · Theory Fundamentals'],['21','Paper 2 · Problem-solving and Programming'],['22','Paper 2 · Problem-solving and Programming'],['23','Paper 2 · Problem-solving and Programming'],['31','Paper 3 · Advanced Theory'],['32','Paper 3 · Advanced Theory'],['33','Paper 3 · Advanced Theory'],['41','Paper 4 · Practical'],['42','Paper 4 · Practical'],['43','Paper 4 · Practical']]}
};
if (typeof window !== 'undefined') window.StudyHubPaperSubjects = SUBJECTS;

const $=id=>document.getElementById(id);
let resource='qp';
function updateComponents(){const subject=$('subject').value,select=$('component');select.innerHTML='<option value="all">All available papers</option>'+SUBJECTS[subject].components.map(([code,label])=>'<option value="'+code+'">'+code+' · '+label+'</option>').join('');}
function resourceLinks(p){const docs=[['qp','Question paper'],['ms','Mark scheme'],['insert','Insert']];return docs.filter(([key])=>p[key]&&(resource==='all'||resource===key||(resource==='in'&&key==='insert'))).map(([key,label])=>'<a class="pp-doc '+(key==='qp'?'primary':'')+'" href="'+p[key]+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join('')+(p.qp&&p.ms&&(resource==='all'||resource==='qp'||resource==='ms')?'<button class="pp-doc" type="button" data-open-both="'+p.subject+'-'+p.component+'">Open both ↗</button>':'');}
function search(e){if(e)e.preventDefault();const subject=$('subject').value,year=$('year').value.trim(),session=$('session').value,component=$('component').value;const s=SUBJECTS[subject];if(!/^\d{2}$/.test(year)){$('year').setAttribute('aria-invalid','true');$('result-summary').textContent='Enter the last two digits of the year, for example 24.';$('results').innerHTML='<div class="pp-empty"><h3>Check the year</h3><p>Please enter exactly two digits, such as 24 for 2024.</p></div>';$('year').focus();return;}$('year').removeAttribute('aria-invalid');
 const resourceKey=resource==='in'?'insert':resource;const matches=CATALOGUE.filter(p=>p.subject===subject&&p.year===year&&p.session===session&&(component==='all'||p.component===component)&&(resource==='all'||Boolean(p[resourceKey])));
 const sessionLabel={s:'May / June',w:'October / November',m:'February / March',spec:'Specimen'}[session];
 $('result-summary').textContent=s.label+' · '+s.code+' · 20'+year+' · '+sessionLabel+' · '+(component==='all'?'All components':'Component '+component);
 const sessionCode={s:'M/J',w:'O/N',m:'F/M',spec:'Specimen'}[session];
 const officialCards=matches.map(p=>'<article class="pp-result" data-subject="'+p.subject+'"><div class="pp-result-top"><div><div class="pp-code">'+s.code+' / '+p.component+'</div><h3>'+p.title+'</h3></div><span class="pp-pill">'+sessionCode+' 20'+p.year+'</span></div><p>'+(p.source==='PapaCambridge'?'PapaCambridge · direct PDF files':'Cambridge International · direct PDF files')+'</p><div class="pp-docs">'+resourceLinks(p)+'</div></article>').join('');
 const noDirect=matches.length?'':'<div class="pp-empty"><h3>No verified direct PDF for this selection yet</h3><p>StudyHub only lists a paper when it has a verified direct PDF URL. We will not send you to an archive page, folder, search result, sign-in screen or unverified redirect instead. Try another component or session, or check with your teacher for school-access resources.</p></div>';
 $('results').innerHTML=officialCards+noDirect;
 $('result-summary').textContent+=' · '+matches.length+' component'+(matches.length===1?'':'s')+' with verified direct PDFs';
}
document.addEventListener('DOMContentLoaded',()=>{const requestedSubject=window.location&&new URLSearchParams(window.location.search).get('subject');if(SUBJECTS[requestedSubject])$('subject').value=requestedSubject;updateComponents();$('subject').addEventListener('change',updateComponents);$('finder').addEventListener('submit',search);document.querySelectorAll('[data-resource]').forEach(b=>b.addEventListener('click',()=>{resource=b.dataset.resource;document.querySelectorAll('[data-resource]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if($('results').querySelector('.pp-result'))search();}));$('results').addEventListener('click',e=>{const b=e.target.closest('[data-open-both]');if(!b)return;const p=CATALOGUE.find(x=>x.subject+'-'+x.component===b.dataset.openBoth);if(p&&p.qp&&p.ms){window.open(p.qp,'_blank','noopener');window.open(p.ms,'_blank','noopener');}});search();});
})();