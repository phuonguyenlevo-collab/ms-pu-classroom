# Dựng bản demo 1 file (artifact): nhúng CSS/JS, three.js, mp3 base64, màu khu vườn. Không có pu-kit.
# Dùng: python3 tools/prob8/demo.py <file ra>
import base64,json,os,re,sys
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');R=G+'bai/Pr8xThQb7mVd2KsYw5NcEa/'
MAU={'#c8161d':'#b93a28','#8f0c12':'#8e2a1c','#2f7a34':'#3f7a40','#1f5a26':'#2c5a38','#e39a00':'#f0b03a','#fff3c4':'#fdf8ea','#ffdf7a':'#cfe8ea','#f6cd62':'#a9d5d8','#5a1a0a':'#3a3022','#ffe6da':'#fde7de','#fff8de':'#fdf8ea','#fff6dc':'#fdf8ea'}
def mau(s):
    for a,b in MAU.items(): s=re.sub(a,b,s,flags=re.I)
    return s
h=open(R+'index.html').read()
h=re.sub(r'<style>[\s\S]*?</style>',lambda m:mau(m[0]).replace('"Be Vietnam Pro",','Nunito,"Be Vietnam Pro",').replace('"Paytone One"','Fraunces,"Paytone One"'),h)
def js(f):return open(R+f).read().replace('</script','<\\/script')
aud={x[:-4]:base64.b64encode(open(R+'audio/'+x,'rb').read()).decode() for x in os.listdir(R+'audio') if x.endswith('.mp3')}
three=open(G+'bai/HFwYjTcToynpJg1xTH3UYy/three.module.min.js').read().replace('</script','<\\/script')
i=three.rindex('export{');body=three[i+7:three.rindex('}')]
three=three[:i]+'window.THREE={'+','.join(f'{b}:{a}' for a,b in (p.split(' as ') for p in body.split(',')))+'};'
f3=re.sub(r"import \* as THREE from '[^']+';","const THREE=window.THREE;",js('f3d.js'));assert 'import ' not in f3[:600]
S=lambda s:f'<script>{s}</script>'
h=h.replace('<script src="prob.js"></script>',S(js('prob.js')))
h=h.replace('<script type="module" src="f3d.js"></script>',S(f'(function(){{{three}}})();')+S(f'(function(){{{f3}}})();'))
bg=base64.b64encode(open(G+'vuon/img/nen-rau-sang.webp','rb').read()).decode()
h=h.replace('</head>','<meta name="claude:search" content="Bài học tương tác Toán lớp 8 Theoretical Probability: từ vựng có giọng đọc, mô hình xúc xắc, đồng xu, vòng quay, túi bi, cây xác suất, bài luyện tập và Final Test có key."><style>body::before{content:"";position:fixed;inset:0;z-index:-1;opacity:.28;background:url(data:image/webp;base64,'+bg+') center/cover}body{background:#fdf8ea}</style></head>',1)
h=re.sub(r'<script src="\.\./\.\./pu-kit\.js[^>]*></script>',lambda m:S(js('data.js'))+S(js('audio.js'))+S(f'window.RP_AUDB={json.dumps(aud)};')+S(js('app.js')),h)
assert 'pu-kit.js?' not in h
open(sys.argv[1],'w').write(h);print(round(len(h)/1e6,2),'MB',len(aud),'mp3')
