#!/usr/bin/env python3
"""Gom bản chơi thử (hình thưởng + game) thành 1 thư mục để đăng artifact riêng tư: python3 tools/giao/demo.py <thư mục ra>
mp3 của từ mẫu lấy trên kho R2 theo mã băm (giống be.js hx), thiếu thì máy đọc bằng giọng máy."""
import os,re,shutil,sys,urllib.request
G=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));O=sys.argv[1];K='https://pu-kho.mspuclassroom.workers.dev/'
def cp(p):
    os.makedirs(os.path.dirname(os.path.join(O,p)) or O,exist_ok=True);shutil.copy(os.path.join(G,p),os.path.join(O,p))
os.makedirs(O,exist_ok=True);h=open(os.path.join(G,'tools/giao/demo.html')).read();open(os.path.join(O,'index.html'),'w').write(h)
for p in 'pen-kit.js pu-music.js ielts/nhac.js vuon/a/n-vuon.mp3 vuon/a/tn-vuon.mp3'.split():cp(p)
for f in 'be.css nhac.js theme.js theme2.js thuong.js trochoi.js game.js be.js'.split():cp('giao/'+f)
for d in('giao/3d','giao/img'):
    for f in os.listdir(os.path.join(G,d)):cp(d+'/'+f)
def b36(n):
    s=''
    while n:s='0123456789abcdefghijklmnopqrstuvwxyz'[n%36]+s;n//=36
    return s or '0'
def hx(t):
    n=5381
    for c in re.sub(r"[^a-z0-9']+",' ',t.lower()).strip():n=((n*33)^ord(c))&0xffffffff
    return b36(n)
for w,im in re.findall(r"\['([a-z]+)','/[^']*','[^']*'(?:,'([0-9a-f]+)')?\]",h):
    if im:cp(f'bai/starters-gr/img/{im}.svg')
    p=f'voice/chung/{hx(w)}.mp3';q=os.path.join(O,p);os.makedirs(os.path.dirname(q),exist_ok=True)
    if os.path.exists(q):continue
    try:open(q,'wb').write(urllib.request.urlopen(urllib.request.Request(K+p,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read())
    except Exception as e:print('chưa có giọng:',w,p,e)
# --goi: gộp hình + tiếng thành vài file js để đăng (mỗi lần đăng tối đa 256 file)
if '--goi' in sys.argv:
    import base64,json
    def d(p,m):return f'data:{m};base64,'+base64.b64encode(open(os.path.join(O,p),'rb').read()).decode()
    A={}
    for r,_,F in os.walk(O):
        for f in F:
            p=os.path.relpath(os.path.join(r,f),O)
            if f.endswith('.webp'):A[p]=d(p,'image/webp')
            elif f.endswith('.svg'):A[p]=d(p,'image/svg+xml')
            elif p.startswith('voice'):A[p]=d(p,'audio/mpeg')
    P=O.rstrip('/')+'-goi';os.makedirs(P,exist_ok=True);K=sorted(A);N=5
    for n in range(N):open(f'{P}/hinh{n+1}.js','w').write('window.ANH=Object.assign(window.ANH||{},'+json.dumps({k:A[k] for k in K[n::N]},indent=0)+');\n')
    def ghi(f,s):
        for a,b in s[1]:
            assert a in s[0],a
            s=(s[0].replace(a,b),s[1])
        open(f'{P}/{f}','w').write(s[0])
    R=lambda p:open(os.path.join(O,p)).read()
    ghi('theme.js',(R('giao/theme.js'),[('href="${G}${c}.svg"','href="${ANH[\'giao/img/\'+c+\'.svg\']}"')]))
    ghi('thuong.js',(R('giao/thuong.js'),[("=>G+[...e].map(c=>c.codePointAt(0).toString(16)).join('-')+'.webp'","=>ANH['giao/3d/'+[...e].map(c=>c.codePointAt(0).toString(16)).join('-')+'.webp']")]))
    ghi('be.js',(R('giao/be.js'),[("GOC+'giao/img/'+T.bits","GOC+'giao/img/'+T.bits"),("${GOC}giao/img/${T.mas}.svg","${ANH['giao/img/'+T.mas+'.svg']}"),("GOC+'voice/chung/'+hx(w.w)+'.mp3'","ANH['voice/chung/'+hx(w.w)+'.mp3']"),("new URL('../',document","new URL('./',document")]))
    for f in 'be.css theme2.js trochoi.js nhac.js game.js'.split():shutil.copy(f'{O}/giao/{f}',f'{P}/{f}')
    shutil.copy(f'{O}/pen-kit.js',P);shutil.copy(f'{O}/pu-music.js',P);shutil.copy(f'{O}/ielts/nhac.js',f'{P}/nhac-chung.js')
    os.makedirs(P+'/vuon/a',exist_ok=True)
    for f in('n-vuon','tn-vuon'):shutil.copy(f'{O}/vuon/a/{f}.mp3',P+'/vuon/a/')
    x=re.sub(r'(src|href)="giao/',r'\1="',h.replace('ielts/nhac.js','nhac-chung.js')).replace('im?I+im+\'.svg\'','im?ANH[I+im+\'.svg\']').replace('<script src="pen-kit.js">',''.join(f'<script src="hinh{n+1}.js"></script>' for n in range(N))+'<script src="pen-kit.js">')
    open(P+'/index.html','w').write(x)
print(sum(len(f) for _,_,f in os.walk(O)),'file')
