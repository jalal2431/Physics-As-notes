"""Writes config.js from .env.local so you never edit JavaScript by hand.
Usage:  python3 make_config.py      then      python3 build.py
.env.local must contain SUPABASE_URL and SUPABASE_ANON_KEY (public values only)."""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__))
env={}
try:
    for line in open(os.path.join(d,'.env.local')):
        m=re.match(r'\s*([A-Z_]+)\s*=\s*(.*?)\s*$',line)
        if m and not line.lstrip().startswith('#'): env[m.group(1)]=m.group(2).strip('"\'')
except FileNotFoundError:
    sys.exit('Create .env.local first (copy .env.example).')
u,k=env.get('SUPABASE_URL',''),env.get('SUPABASE_ANON_KEY','')
if not u.startswith('https://') or not k: sys.exit('Fill SUPABASE_URL (https://...) and SUPABASE_ANON_KEY in .env.local')
if k.startswith('sb_secret_') or 'service_role' in k: sys.exit('STOP: that looks like a SECRET key. Use the anon / publishable key only.')
try:
    import base64,json
    p=k.split('.')[1]+'==';role=json.loads(base64.urlsafe_b64decode(p)).get('role')
    if role=='service_role': sys.exit('STOP: that is the service_role key. Use the anon key.')
except SystemExit: raise
except Exception: pass
open(os.path.join(d,'config.js'),'w').write('window.ASP_CONFIG={SUPABASE_URL:%r,SUPABASE_ANON_KEY:%r};\n'%(u,k))
print('config.js written. Now run: python3 build.py')
