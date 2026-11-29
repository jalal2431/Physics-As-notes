import json,os,re,glob
b=os.path.dirname(os.path.abspath(__file__))+'/'
ch=json.load(open(b+'chapters_meta.json'))
css=open(b+'src/hub.css').read();data=open(b+'src/data.js').read()
data='const CHAPTERS='+json.dumps(ch,ensure_ascii=False)+';\nconst QBANK='+open(b+'qbank_all.json').read()+';\nconst RW='+open(b+'rw.json').read()+';\nconst SQ='+open(b+'sq_orig.json').read()+';\n'+data
app=open(b+'src/app.js').read()
t=open(b+'src/index.tpl.html').read().replace('/*CSS*/',css).replace('/*DATA*/',data).replace('/*APP*/',app)
os.makedirs(b+'dist',exist_ok=True);os.makedirs(b+'artifact',exist_ok=True)
open(b+'artifact/index.html','w').write(t)   # fragment: claude.ai wraps it in its own page skeleton
# standalone page for GitHub Pages / any static host: needs its own doctype, charset and viewport
i=t.index('</style>')+8
full='<!doctype html>\n<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}body{margin:0}img{max-width:100%}</style>\n'+t[:i]+'</head><body>'+t[i:]+'</body></html>'
open(b+'dist/index.html','w').write(full)
# sync engine, with the objective-code map injected
loc={c['code']:[l.split(' ')[0] for l in c['los']] for c in ch}
open(b+'dist/sync.js','w').write(open(b+'src/sync.js').read().replace('/*LOC*/{}',json.dumps(loc)))
# public configuration (safe to publish: URL + publishable/anon key only)
if not os.path.exists(b+'config.js'):
    open(b+'config.js','w').write('// Public configuration. Fill these two values (see SETUP.md). Never put a service_role / secret key here.\nwindow.ASP_CONFIG={SUPABASE_URL:"",SUPABASE_ANON_KEY:""};\n')
open(b+'dist/config.js','w').write(open(b+'config.js').read())
# chapter pages get the same sync scripts
tag='<script defer src="config.js"></script><script defer src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script><script defer src="sync.js"></script>'
for f in glob.glob(b+'chapters/*.html'):
    s=open(f).read()
    if 'sync.js' not in s: s=s.replace('</body>',tag+'</body>')
    open(b+'dist/'+os.path.basename(f),'w').write(s)
print(len(t))
