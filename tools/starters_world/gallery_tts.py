# Thu giọng Art Gallery: Heart/Bella luân phiên theo mã câu ('hb'[int(mã,36)%2]) → bai/starters-world/gallery-audio/<mã>.mp3 + gallery-audio.js
# node -e "global.window=global;const fs=require('fs');for(const f of ['','2'])(0,eval)(fs.readFileSync('bai/starters-world/gallery-data'+f+'.js','utf8'));fs.writeFileSync('/tmp/ga.json',JSON.stringify(GA_SPEECH()))"; python3 tools/starters_world/gallery_tts.py /tmp/ga.json
import json,os,subprocess,sys
here=os.path.dirname(os.path.abspath(__file__));D=os.path.join(here,'../../bai/starters-world/');O=D+'gallery-audio/'
def hsh(t):
    h=5381
    for c in t: h=((h*33)&0xffffffff)^ord(c)
    s=''
    while h: s='0123456789abcdefghijklmnopqrstuvwxyz'[h%36]+s;h//=36
    return s
L=json.load(open(sys.argv[1]));J=[]
for t in L:
    k=hsh(t)
    if not os.path.exists(O+k+'.mp3'): J.append([O+k+'.mp3',t,'hb'[int(k,36)%2]])
os.makedirs(O,exist_ok=True);json.dump(J,open('/tmp/ga-jobs.json','w'))
n=int(os.environ.get('N','3'));ps=[subprocess.Popen([sys.executable,here+'/../giong/gen.py','/tmp/ga-jobs.json',str(i),str(n)]) for i in range(n)]
for p in ps: p.wait()
for f in os.listdir(O):
    if f.endswith('.new'): os.replace(O+f,O+f[:-4])
open(D+'gallery-audio.js','w').write('window.GA_AUDIO=new Set('+json.dumps(sorted(f[:-4] for f in os.listdir(O) if f.endswith('.mp3')),separators=(',',':'))+');\n')
print('xong',len(J))
