"""Build the Maths environment into <out>/ (default: dist/maths). Run: python3 build.py [out_dir]
Source of truth: src/ (shell, data, chapters, sync). Output is plain static files."""
import json,os,sys,shutil,glob
b=os.path.dirname(os.path.abspath(__file__))+'/'
out=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else os.path.abspath(b+'../../maths')
os.makedirs(out,exist_ok=True)
ch=json.load(open(b+'src/data/chapters.json'))
qb=json.load(open(b+'src/data/qbank.json'));sq=json.load(open(b+'src/data/sq.json'))
rd=lambda p:open(b+p,encoding='utf-8').read()
css=rd('src/shell/hub.css')
open(out+'/maths.css','w').write(css)
data='const CHAPTERS='+json.dumps(ch,ensure_ascii=False)+';\nconst QBANK='+json.dumps(qb,ensure_ascii=False)+';\nconst SQ='+json.dumps(sq,ensure_ascii=False)+';\n'+rd('src/shell/data.js')
# hub page
t=rd('src/shell/index.tpl.html')
i=t.index('<style>') if '<style>' in t else None
full='<!doctype html>\n<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}body{margin:0}img{max-width:100%}</style>\n'
j=t.index('<main')
head,body=t[:j],t[j:]
# the template starts with <title>...; skip-link/header are body content: split after the last head-only tag (link rel stylesheet)
k=head.index('<a class="skip"')
full+=head[:k]+'</head><body>'+head[k:]+body.replace('/*DATA*/',data).replace('/*APP*/',rd('src/shell/app.js'))+'</body></html>'
open(out+'/index.html','w',encoding='utf-8').write(full)
# chapter pages
chdata='window.CHAPTER=%s;window.QBANK=%s;window.SQ=%s;'
for c in ch:
    if not c['built']:continue
    tpl=rd('src/shell/chapter.tpl.html')
    body=rd('src/chapters/%s.body.html'%c['slug'])
    page=tpl.replace('/*TITLE*/',c['title']).replace('/*N*/',str(c['n'])).replace('/*BLURB*/',c['blurb']).replace('/*BODY*/',body)
    tl=sorted(glob.glob(b+'src/shell/tools_%s*.js'%c['code']))
    for f in tl:shutil.copy(f,out+'/'+os.path.basename(f))
    page=page.replace('/*TOOLS*/',''.join('<script defer src="%s"></script>'%os.path.basename(f) for f in tl))
    page=page.replace('/*DATA*/',chdata%(json.dumps(c,ensure_ascii=False),json.dumps(qb,ensure_ascii=False),json.dumps(sq,ensure_ascii=False)))
    open(out+'/'+c['page'],'w',encoding='utf-8').write(page)
shutil.copy(b+'src/shell/chapter.js',out+'/chapter.js')
# sync engine with objective-code map
loc={c['code']:[l.split(' ')[0] for l in c['los']] for c in ch}
open(out+'/sync.js','w').write(rd('src/sync/sync.js').replace('/*LOC*/{}',json.dumps(loc)))
# vendored KaTeX (woff2 fonts only)
kd='/opt/npm-tools/node_modules/katex/'
if os.path.isdir(kd) and not os.path.exists(out+'/katex/katex.min.js'):
    os.makedirs(out+'/katex/fonts',exist_ok=True)
    for f in ['dist/katex.min.js','dist/katex.min.css','dist/contrib/auto-render.min.js','LICENSE']:
        shutil.copy(kd+f,out+'/katex/'+os.path.basename(f))
    for f in glob.glob(kd+'dist/fonts/*.woff2'):shutil.copy(f,out+'/katex/fonts/')
print('built',out)
