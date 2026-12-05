/* Shared subject switcher bar. Added to every Maths, Physics and Computer Science page.
   It is a static strip above each page's own header, so it never changes a subject's own layout. */
(function(){
var s=document.currentScript;if(!s||document.getElementById('plt-bar'))return;
var base=s.src.replace(/platform\/switcher\.js.*$/,'');
var p=location.pathname,cur=p.indexOf('/maths/')>-1?'maths':p.indexOf('/physics/')>-1?'physics':p.indexOf('/cs/')>-1?'cs':'';
var subs=[['maths','Mathematics','#a78bfa'],['physics','Physics','#38bdf8'],['cs','Computer Science','#4ade80']];
var st=document.createElement('style');
st.textContent='#plt-bar{background:#080a12;border-bottom:1px solid #262b44;color:#cfd4ea;font:500 13px/1.2 Inter,system-ui,sans-serif;padding:0 max(12px,env(safe-area-inset-left,0px));}'+
'#plt-bar .in{max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:.25rem;overflow-x:auto;white-space:nowrap;min-height:38px;scrollbar-width:none}'+
'#plt-bar a{color:inherit;text-decoration:none;padding:.4rem .7rem;border-radius:999px;display:inline-flex;align-items:center;gap:.4rem}'+
'#plt-bar a:hover{background:#1a1f36}#plt-bar a:focus-visible{outline:2px solid #e8eaf6;outline-offset:1px}'+
'#plt-bar a[aria-current]{background:#1e2340;color:#fff}#plt-bar i{width:8px;height:8px;border-radius:50%;display:inline-block}#plt-bar .sp{flex:1}'+
'#plt-bar .home{font-weight:700;color:#fff}';
document.head.appendChild(st);
var b=document.createElement('nav');b.id='plt-bar';b.setAttribute('aria-label','Switch subject');
var h='<div class="in"><a class="home" href="'+base+'index.html">◂ All subjects</a><a href="'+base+'useful-tools/index.html">Useful Tools</a><span class="sp"></span>';
subs.forEach(function(x){h+='<a href="'+base+x[0]+'/index.html"'+(cur===x[0]?' aria-current="page"':'')+'><i style="background:'+x[2]+'"></i>'+x[1]+'</a>';});
b.innerHTML=h+'</div>';
function put(){document.body.insertBefore(b,document.body.firstChild);}
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
