# Câu bài tập điền dạng từ cho game Bắt cóc: tools/bat_coc/cau_<id>.txt → bai/bat-coc/<id>-cau.js + danh sách thu giọng.
# Chạy: python3 tools/bat_coc/cau.py ; thu giọng: python3 tools/giong/gen.py /tmp/cau.json rồi đổi *.new → bỏ đuôi .new
# mp3: bai/bat-coc/voice/s/<mã>.mp3 (Bella đọc câu có chữ "blank", Heart đọc câu đầy đủ), mã = djb2 XOR của chữ được đọc.
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(H))
def hs(t):
    x=5381
    for c in t:x=((x*33)^ord(c))&0xffffffff
    o=''
    while x:o='0123456789abcdefghijklmnopqrstuvwxyz'[x%36]+o;x//=36
    return o
def infl(w):  # các dạng chia hợp lệ của 1 từ trong bảng
    s={w,w+'s',w+'es',w+'ed',w+'d',w+w[-1]+'ed'}
    if w.endswith('y'):s|={w[:-1]+'ies',w[:-1]+'ied'}
    return s
jobs=[]
for b in ('g9u7','g8u7'):
    D=json.loads(re.search(r'window\.BC_DATA=(.*);\s*$',open(f'{R}/bai/bat-coc/{b}.js').read(),re.S).group(1))
    roots=[f[0] for f in D['fam']];out=[];seen=set();col=dict(v=[1],n=[2],p=[3],a=[4],r=[5],o=[1,2,3,4,5])
    for ln,l in enumerate(open(f'{H}/cau_{b}.txt'),1):
        l=l.strip()
        if not l or l[0]=='#':continue
        p=l.split('|');assert len(p) in(5,6),(b,ln,l)
        root,k,q,a,why=p[:5];giv=p[5] if len(p)>5 else root;hard=k.endswith('+');k=k.rstrip('+');A=a.split(' / ')
        i=roots.index(root);cells={c:[w.strip() for w in re.split(r'·|≠',re.sub(r'\s*\(.*?\)','',D['fam'][i][c]))] for c in range(1,6)}
        fam={w for c in cells.values() for w in c}|{root}
        ok={x for c in col[k] for w in cells[c] for x in infl(w)}
        assert q.count('___')==1 and A[0] in ok and A[0] not in(giv,) and giv in fam and q not in seen,(b,ln,l,sorted(ok))
        assert os.path.exists(f'{R}/bai/bat-coc/{D["audio"]}{hs(giv)}.mp3'),('thiếu mp3 từ',giv)
        seen.add(q);base=A[0] in fam
        v={'v':20,'n':20,'a':20,'r':30,'p':30,'o':40}[k]+(0 if base else 10)+(10 if len(A[0])>=12 else 0)-(10 if len(A[0])<=6 and base else 0)+(20 if hard else 0)
        bl=q.replace('___','blank');fu=q.replace('___',A[0])
        out.append([i,k,q,A,why,giv,max(10,min(60,v)),hs(bl),hs(fu)])
        for t,vo in((bl,'b'),(fu,'h')):
            f=f'{R}/bai/bat-coc/voice/s/{hs(t)}.mp3'
            if not os.path.exists(f):jobs.append([f,t,vo])
    assert {o[0] for o in out}==set(range(len(roots)))
    open(f'{R}/bai/bat-coc/{b}-cau.js','w').write('/* Câu điền dạng từ (sinh bằng tools/bat_coc/cau.py): [họ từ, loại, câu, đáp án, giải thích, từ cho sẵn, xu, mp3 câu có "blank", mp3 câu đủ] */\nwindow.BC_CAU='+json.dumps(out,ensure_ascii=False).replace('], [','],\n[')+';\n')
    from collections import Counter
    print(b,len(out),'câu; xu',sorted(Counter(o[6] for o in out).items()))
json.dump(jobs,open('/tmp/cau.json','w'));print('cần thu',len(jobs))
