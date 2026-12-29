# Thu giọng cho các từ trong giao/tu.js chưa có mp3 ở đâu cả. Chạy sau tu.js (tu.js ghi danh sách /tmp/thieu.txt), rồi chạy lại tu.js.
# Chỉ Heart/Bella (từ lẻ giọng George hay bị méo). mp3 ở voice/giao/ → đẩy lên kho R2 (tools/kho_r2/day_len.py --lam) trước khi push main.
import json,os,re,subprocess,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');os.chdir(R)
def hx(t):
    k=re.sub(r"[^a-z0-9']+",' ',re.sub('[’‘]',"'",t.lower())).strip();h=5381
    for c in k:h=((h*33)^ord(c))&0xffffffff
    s='';D='0123456789abcdefghijklmnopqrstuvwxyz'
    while h:s=D[h%36]+s;h//=36
    return s
def doc(t):
    for a,b in[(r"\bsb's\b","somebody's"),(r'\bsb/sth\b','somebody or something'),(r'\bsb\b','somebody'),(r'\bsth\b','something'),(r'\bV-ing\b','doing something'),(r'^take part$','take part')]:t=re.sub(a,b,t)
    return t
L=[x for x in open('/tmp/thieu.txt').read().split('\n') if x]
J=[[f'voice/giao/{hx(t)}.mp3',doc(t),'hb'[int(hx(t),36)%2]] for t in L];json.dump(J,open('/tmp/giao-jobs.json','w'))
n=4;P=[subprocess.Popen([sys.executable,'tools/giong/gen.py','/tmp/giao-jobs.json',str(i),str(n)]) for i in range(n)];[p.wait() for p in P]
f='voice/giao/list.js';S=set(re.findall(r'"([a-z0-9]+)"',open(f).read())) if os.path.exists(f) else set()
for o,_,_ in J:
    if os.path.exists(o+'.new'):os.replace(o+'.new',o)
    if os.path.exists(o):S.add(os.path.basename(o)[:-4])
open(f,'w').write('window.PU_VOICE='+json.dumps(sorted(S),separators=(',',':'))+';\n');print('có',len(S))
