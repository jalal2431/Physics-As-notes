/* Portal sign-in. Uses the same Supabase project, PKCE flow and session storage as the subject pages,
   so one login is shared by Mathematics, Physics and Computer Science. Only the public URL and publishable key are used. */
(function(){
var $=function(i){return document.getElementById(i)};
var CFG=window.ASP_CONFIG||{};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function start(){
  if(!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY||!window.supabase)return;
  var sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  var SITE=location.origin+location.pathname.replace(/[^/]*$/,'')+'index.html';
  var user=null,tab='in',msg=null,confirmOut=false,recovery=false,busy=false;
  var dlg=$('dlg');
  var KEYS=['asp-','maths-','cs-','pp-','wep-pp'];
  function dirty(){try{return ['asp-dirty','maths-dirty','cs-dirty'].some(function(k){var v=JSON.parse(localStorage.getItem(k)||'{}');return v&&Object.keys(v).length})}catch(e){return false}}
  function clearLocal(){try{Object.keys(localStorage).forEach(function(k){if(KEYS.some(function(p){return k.indexOf(p)===0}))localStorage.removeItem(k)})}catch(e){}}
  function friendly(e){var m=(e&&e.message)||'';if(/invalid login/i.test(m))return 'Wrong email or password.';if(/already registered|already exists/i.test(m))return 'That email already has an account. Try logging in.';if(/password/i.test(m)&&/6|8|short|weak/i.test(m))return 'Choose a longer password (at least 8 characters).';if(/rate|too many/i.test(m))return 'Too many attempts. Wait a minute and try again.';if(/confirm/i.test(m))return 'Please confirm your email first. Check your inbox.';return m||'Something went wrong. Please try again.'}
  function paint(){
    var b=$('authbar');
    if(user){var n=(user.user_metadata&&user.user_metadata.display_name)||user.email||'Account';b.innerHTML='<span class="who">'+esc(String(n).split('@')[0].slice(0,18))+'</span> <button class="btn" id="acct" type="button">Account</button>';$('acct').onclick=function(){openDlg()};$('who').textContent='Signed in as '+(user.email||'')+'. Your account works in every subject.';}
    else{b.innerHTML='<button class="btn" id="login" type="button">Log in</button> <button class="btn p" id="signup" type="button">Sign up</button>';$('login').onclick=function(){tab='in';msg=null;openDlg()};$('signup').onclick=function(){tab='up';msg=null;openDlg()};$('who').textContent='';}
  }
  function field(id,l,t,x){return '<label for="'+id+'">'+l+'</label><input id="'+id+'" name="'+id+'" type="'+t+'" '+(x||'')+' required>'}
  function openDlg(){render();if(!dlg.open)dlg.showModal();}
  function render(){
    var m=msg?'<div class="msg '+(msg.ok?'ok':'bad')+'" role="'+(msg.ok?'status':'alert')+'">'+esc(msg.t)+'</div>':'';
    var h;
    if(recovery&&user){$('dt').textContent='Choose a new password';h=m+'<form data-f="newpw">'+field('np','New password','password','autocomplete="new-password" minlength="8"')+'<button class="btn p" type="submit">Save password</button></form>';}
    else if(user){$('dt').textContent='Your account';h=m+'<p>'+esc(user.email||'')+'</p><p class="who">You are signed in to all subjects.</p>'+(confirmOut?'<div class="msg bad" role="alert">Some progress has not finished saving to your account. Open the subject and wait for "Saved to your account", or sign out anyway and lose those changes.</div><button class="btn" data-a="forceout" type="button">Sign out anyway</button> <button class="btn" data-a="cancel" type="button">Cancel</button>':'<button class="btn" data-a="out" type="button">Sign out</button>')+'<p class="who">Signing out clears saved progress from this device so the next person cannot see it.</p>';}
    else{$('dt').textContent=tab==='in'?'Log in':tab==='up'?'Create an account':'Reset password';
      h='<div class="tabs" role="group" aria-label="Account actions"><button class="btn" data-tab="in" aria-pressed="'+(tab==='in')+'" type="button">Log in</button><button class="btn" data-tab="up" aria-pressed="'+(tab==='up')+'" type="button">Sign up</button><button class="btn" data-tab="rs" aria-pressed="'+(tab==='rs')+'" type="button">Forgot?</button></div>'+m+
      (tab==='in'?'<form data-f="in">'+field('e1','Email','email','autocomplete="email"')+field('p1','Password','password','autocomplete="current-password"')+'<button class="btn p" type="submit">Log in</button></form>'
      :tab==='up'?'<form data-f="up"><label for="n0">Display name (optional)</label><input id="n0" type="text" maxlength="60" autocomplete="nickname">'+field('e2','Email','email','autocomplete="email"')+field('p2','Password (at least 8 characters)','password','autocomplete="new-password" minlength="8"')+'<button class="btn p" type="submit">Create account</button></form>'
      :'<form data-f="rs">'+field('e3','Email','email','autocomplete="email"')+'<button class="btn p" type="submit">Send reset link</button></form>');}
    $('dbody').innerHTML=h;
  }
  dlg.addEventListener('click',function(e){
    var t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;msg=null;render();return}
    var a=e.target.closest('[data-a]');if(!a)return;
    if(a.dataset.a==='cancel'){confirmOut=false;render();return}
    if(a.dataset.a==='out'||a.dataset.a==='forceout'){if(a.dataset.a==='out'&&dirty()){confirmOut=true;render();return}
      sb.auth.signOut().then(function(){user=null;clearLocal();confirmOut=false;msg={ok:true,t:'You are signed out of all subjects.'};paint();render();});}
  });
  $('dclose').onclick=function(){dlg.close()};
  dlg.addEventListener('submit',function(e){
    var f=e.target.closest('form[data-f]');if(!f)return;e.preventDefault();if(busy)return;busy=true;var k=f.dataset.f,btn=f.querySelector('button[type=submit]');btn.disabled=true;
    var done=function(m){busy=false;msg=m;render()};
    var v=function(i){return f.elements[i].value.trim()};
    if(k==='in')sb.auth.signInWithPassword({email:v('e1'),password:f.elements.p1.value}).then(function(r){if(r.error)throw r.error;user=r.data.user;paint();done({ok:true,t:'Logged in. Choose a subject to continue.'});}).catch(function(er){done({ok:false,t:friendly(er)})});
    else if(k==='up')sb.auth.signUp({email:v('e2'),password:f.elements.p2.value,options:{data:{display_name:v('n0')},emailRedirectTo:SITE}}).then(function(r){if(r.error)throw r.error;if(r.data.session){user=r.data.user;paint();done({ok:true,t:'Account created. You are logged in.'});}else{tab='in';done({ok:true,t:'Almost done. We sent a confirmation link to '+v('e2')+'. Open it, then log in here.'});}}).catch(function(er){done({ok:false,t:friendly(er)})});
    else if(k==='rs')sb.auth.resetPasswordForEmail(v('e3'),{redirectTo:SITE}).then(function(){done({ok:true,t:'If that email has an account, a reset link is on its way. Check your inbox and spam folder.'})}).catch(function(er){done({ok:false,t:friendly(er)})});
    else if(k==='newpw')sb.auth.updateUser({password:f.elements.np.value}).then(function(r){if(r.error)throw r.error;recovery=false;done({ok:true,t:'Password changed.'});}).catch(function(er){done({ok:false,t:friendly(er)})});
  });
  sb.auth.onAuthStateChange(function(ev,s){user=s?s.user:null;if(ev==='PASSWORD_RECOVERY'){recovery=true;openDlg();}paint();});
  sb.auth.getSession().then(function(r){user=r.data.session?r.data.session.user:null;paint();});
  window.__portalSb=sb;
}
function boot(){if(window.supabase)start();else setTimeout(boot,50)}
window.addEventListener('DOMContentLoaded',boot);
})();
