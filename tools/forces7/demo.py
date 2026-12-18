# Dựng bản demo 1 file (artifact) cho bài Forces 1+2: nhúng CSS/JS, three.js, mp3 base64. Không có pu-kit.
import base64,json,os,re,sys
R='/home/user/ms-pu-classroom/bai/HFwYjTcToynpJg1xTH3UYy/'
h=open(R+'index.html').read()
def js(f):return open(R+f).read().replace('</script','<\\/script')
aud={x[:-4]:base64.b64encode(open(R+'audio/'+x,'rb').read()).decode() for x in os.listdir(R+'audio') if x.endswith('.mp3')}
for f in ['graph.js','phys.js','data.js','audio.js','app.js']:
    h=h.replace(f'<script src="{f}"></script>',f'<script>{js(f)}</script>'+(f"<script>window.RP_AUDB={json.dumps(aud)};</script>" if f=='audio.js' else ''))
three=js('three.module.min.js')
i=three.rindex('export{');body=three[i+7:three.rindex('}')]
pairs=[p.split(' as ') for p in body.split(',')]
three=three[:i]+'window.THREE={'+','.join(f'{b}:{a}' for a,b in pairs)+'};'
f3=js('f3d.js').replace("import * as THREE from './three.module.min.js';","const THREE=window.THREE;")
h=h.replace('<script type="module" src="f3d.js"></script>',f'<script>(function(){{{three}}})();</script><script>(function(){{{f3}}})();</script>')
h=re.sub(r'<script src="\.\./\.\./pu-kit\.js"[^>]*></script>','',h)
open(sys.argv[1],'w').write(h);print(len(h)/1e6,'MB')
