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
if (typeof window !== 'undefined') window.StudyHubPaperCatalogue = CATALOGUE;
const SUBJECTS = {
 maths:{label:'Mathematics',code:'9709',components:[['11','Pure Mathematics 1'],['12','Pure Mathematics 1'],['13','Pure Mathematics 1'],['21','Pure Mathematics 2'],['22','Pure Mathematics 2'],['23','Pure Mathematics 2'],['31','Pure Mathematics 3'],['32','Pure Mathematics 3'],['33','Pure Mathematics 3'],['41','Mechanics 1'],['42','Mechanics 1'],['43','Mechanics 1'],['51','Probability & Statistics 1'],['52','Probability & Statistics 1'],['53','Probability & Statistics 1'],['61','Probability & Statistics 2'],['62','Probability & Statistics 2'],['63','Probability & Statistics 2']]},
 physics:{label:'Physics',code:'9702',components:[['11','Multiple Choice'],['12','Multiple Choice'],['13','Multiple Choice'],['21','AS Structured Questions'],['22','AS Structured Questions'],['23','AS Structured Questions'],['31','Advanced Practical Skills'],['32','Advanced Practical Skills'],['33','Advanced Practical Skills'],['34','Advanced Practical Skills'],['41','A Level Structured Questions'],['42','A Level Structured Questions'],['43','A Level Structured Questions'],['51','Planning, Analysis and Evaluation'],['52','Planning, Analysis and Evaluation'],['53','Planning, Analysis and Evaluation']]},
 cs:{label:'Computer Science',code:'9618',components:[['11','Paper 1 · Theory Fundamentals'],['12','Paper 1 · Theory Fundamentals'],['13','Paper 1 · Theory Fundamentals'],['21','Paper 2 · Problem-solving and Programming'],['22','Paper 2 · Problem-solving and Programming'],['23','Paper 2 · Problem-solving and Programming'],['31','Paper 3 · Advanced Theory'],['32','Paper 3 · Advanced Theory'],['33','Paper 3 · Advanced Theory'],['41','Paper 4 · Practical'],['42','Paper 4 · Practical'],['43','Paper 4 · Practical']]}
};
if (typeof window !== 'undefined') window.StudyHubPaperSubjects = SUBJECTS;

// External archive indexes broaden historical coverage without copying or rehosting papers.
// E2A session pages list the available components and resources; opening some PDFs may
// require a free E2A account. These links are deliberately labelled as archive pages,
// not direct PDF URLs.
const ARCHIVES = {
 maths:{code:'9709',label:'Mathematics',firstYear:2001,lastYear:2025,url:'https://educateachange.com/past-papers/as-a-level/mathematics-9709/',e2a:true},
 physics:{code:'9702',label:'Physics',firstYear:2002,lastYear:2025,url:'https://educateachange.com/past-papers/as-a-level/physics-9702/',e2a:true},
 cs:{code:'9618',label:'Computer Science',firstYear:2021,lastYear:2025,url:'https://educateachange.com/past-papers/as-a-level/computer-science-for-first-examination-in-2021-9618/',e2a:true},
 csLegacy:{code:'9608',label:'Computer Science · previous syllabus',firstYear:2015,lastYear:2020,url:'https://educateachange.com/past-papers/as-a-level/computer-science-9608/',e2a:false}
};
if (typeof window !== 'undefined') window.StudyHubPaperArchives = ARCHIVES;
const $=id=>document.getElementById(id);
let resource='qp';
function updateComponents(){const subject=$('subject').value,select=$('component');select.innerHTML='<option value="all">All available papers</option>'+SUBJECTS[subject].components.map(([code,label])=>'<option value="'+code+'">'+code+' · '+label+'</option>').join('');}
function resourceLinks(p){const docs=[['qp','Question paper'],['ms','Mark scheme'],['insert','Insert']];return docs.filter(([key])=>p[key]&&(resource==='all'||resource===key||(resource==='in'&&key==='insert'))).map(([key,label])=>'<a class="pp-doc '+(key==='qp'?'primary':'')+'" href="'+p[key]+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join('')+(p.qp&&p.ms&&(resource==='all'||resource==='qp'||resource==='ms')?'<button class="pp-doc" type="button" data-open-both="'+p.subject+'-'+p.component+'">Open both ↗</button>':'');}
function getExternalArchiveLinks(subject,year,session,component){
 const numericYear=2000+Number(year);
 const archive=subject==='cs'&&numericYear>=ARCHIVES.csLegacy.firstYear&&numericYear<=ARCHIVES.csLegacy.lastYear?ARCHIVES.csLegacy:ARCHIVES[subject];
 if(!archive||numericYear<archive.firstYear||numericYear>archive.lastYear)return null;
 const sessionPath={m:'fm',s:'mj',w:'on'}[session];
 const sessionSlug={m:'feb-mar',s:'may-june',w:'oct-nov'}[session];
 if(!sessionPath||!sessionSlug)return null;
 const yearUrl=archive.url+numericYear+'/';
 const sessionUrl=yearUrl+sessionSlug+'/';
 const componentUrl=component==='all'?sessionUrl:sessionUrl+'component-'+component+'/';
 const e2aUrl=archive.e2a?'https://e2alearning.com/past-papers/caie/as-a-level/'+archive.code+'/'+numericYear+'/'+sessionPath:'';
 return {yearUrl,sessionUrl,componentUrl,e2aUrl,legacy:archive.code==='9608'};
}
if (typeof window !== 'undefined') window.StudyHubPaperArchiveLinks = getExternalArchiveLinks;
function externalArchiveCard(subject,year,session,component){
 const numericYear=2000+Number(year),links=getExternalArchiveLinks(subject,year,session,component);
 if(!links)return '';
 const archive=links.legacy?ARCHIVES.csLegacy:ARCHIVES[subject];
 const sessionLabel={m:'February / March',s:'May / June',w:'October / November'}[session];
 const componentLabel=component==='all'?'all components':'component '+component;
 const primaryLabel=component==='all'?'Open session archive ↗':'Open selected component ↗';
 const warning=links.legacy?'<strong>Legacy syllabus notice:</strong> this is 9608, not the current 9618 syllabus. Use it only as additional practice; content and assessment may differ. ':'');
 return '<article class="pp-result pp-external" data-subject="'+subject+'"><div class="pp-result-top"><div><div class="pp-code">EDUCATE A CHANGE · '+archive.code+'</div><h3>'+archive.label+' · '+numericYear+'</h3></div><span class="pp-pill">EXTERNAL SOURCE</span></div><p>'+warning+sessionLabel+' · '+componentLabel+'. The component page groups the matching question paper and mark scheme, with inserts or other resources where listed. If that exact component is not indexed, use the session page. These are archive pages, not Cambridge-hosted direct PDF URLs.</p><div class="pp-docs">'+(component==='all'?'':'<a class="pp-doc primary" href="'+links.componentUrl+'" target="_blank" rel="noopener noreferrer">'+primaryLabel+'</a>')+'<a class="pp-doc '+(component==='all'?'primary':'')+'" href="'+links.sessionUrl+'" target="_blank" rel="noopener noreferrer">Browse this session ↗</a>'+(links.e2aUrl?'<a class="pp-doc" href="'+links.e2aUrl+'" target="_blank" rel="noopener noreferrer">Alternative archive ↗</a>':'')+'<a class="pp-doc" href="'+archive.url+'" target="_blank" rel="noopener noreferrer">Full subject archive ↗</a></div></article>';
}
function search(e){if(e)e.preventDefault();const subject=$('subject').value,year=$('year').value.trim(),session=$('session').value,component=$('component').value;const s=SUBJECTS[subject];if(!/^\d{2}$/.test(year)){$('year').setAttribute('aria-invalid','true');$('result-summary').textContent='Enter the last two digits of the year, for example 24.';$('results').innerHTML='<div class="pp-empty"><h3>Check the year</h3><p>Please enter exactly two digits, such as 24 for 2024.</p></div>';$('year').focus();return;}$('year').removeAttribute('aria-invalid');
 const resourceKey=resource==='in'?'insert':resource;const matches=CATALOGUE.filter(p=>p.subject===subject&&p.year===year&&p.session===session&&(component==='all'||p.component===component)&&(resource==='all'||Boolean(p[resourceKey])));
 const sessionLabel={s:'May / June',w:'October / November',m:'February / March',spec:'Specimen'}[session];
 $('result-summary').textContent=s.label+' · '+s.code+' · 20'+year+' · '+sessionLabel+' · '+(component==='all'?'All components':'Component '+component);
 const archiveCard=externalArchiveCard(subject,year,session,component);
 const officialCards=matches.map(p=>'<article class="pp-result" data-subject="'+p.subject+'"><div class="pp-result-top"><div><div class="pp-code">'+s.code+' / '+p.component+'</div><h3>'+p.title+'</h3></div><span class="pp-pill">M/J 20'+p.year+'</span></div><p>Cambridge International · Official direct PDF links</p><div class="pp-docs">'+resourceLinks(p)+'</div></article>').join('');
 const noOfficial=matches.length?'':'<div class="pp-empty"><h3>No direct Cambridge PDF is indexed in StudyHub yet</h3><p>This does not mean the paper is unavailable. The external archive card below may list the selected exam series and its components. You can also check Cambridge’s official resource centre; some materials require School Support Hub access.</p><p><a href="https://www.cambridgeinternational.org/resource-centre/" target="_blank" rel="noopener noreferrer">Open Cambridge Resource Centre ↗</a></p></div>';
 $('results').innerHTML=officialCards+noOfficial+archiveCard;
 $('result-summary').textContent+=' · '+matches.length+' direct Cambridge component'+(matches.length===1?'':'s')+' indexed'+(archiveCard?' · external archive link available':' · outside current archive coverage');
}
document.addEventListener('DOMContentLoaded',()=>{const requestedSubject=window.location&&new URLSearchParams(window.location.search).get('subject');if(SUBJECTS[requestedSubject])$('subject').value=requestedSubject;updateComponents();$('subject').addEventListener('change',updateComponents);$('finder').addEventListener('submit',search);document.querySelectorAll('[data-resource]').forEach(b=>b.addEventListener('click',()=>{resource=b.dataset.resource;document.querySelectorAll('[data-resource]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if($('results').querySelector('.pp-result'))search();}));$('results').addEventListener('click',e=>{const b=e.target.closest('[data-open-both]');if(!b)return;const p=CATALOGUE.find(x=>x.subject+'-'+x.component===b.dataset.openBoth);if(p&&p.qp&&p.ms){window.open(p.qp,'_blank','noopener');window.open(p.ms,'_blank','noopener');}});search();});
})();