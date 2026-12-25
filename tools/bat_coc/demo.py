# Gom bản demo (artifact nhiều file) vào thư mục: python3 tools/bat_coc/demo.py <thư mục ra>
import os,sys,shutil,re,json,base64
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/bai/';O=sys.argv[1]
os.makedirs(O+'/voice',exist_ok=True);os.makedirs(O+'/w',exist_ok=True)
h=open(R+'bat-coc/index.html').read().replace('../starters-world/','')
h=re.sub(r"<script>/\* chọn bộ từ.*?</script>'\)</script>|<script>/\* chọn bộ từ[\s\S]*?\\/script>'\)</script>",'<script src="g9u7.js"></script><script src="audio-data.js"></script><script>window.BC_NOBACK=1</script>',h)
assert 'audio-data.js' in h
open(O+'/index.html','w').write(h)
for f in ['game.css','game.js','art.js','art2.js']:shutil.copy(R+'bat-coc/'+f,O)
for f in ['avatar.js','sw-bgm.js']:shutil.copy(R+'starters-world/'+f,O)
d=open(R+'bat-coc/g9u7.js').read();b=json.loads(d[d.index('window.BC_DATA=')+15:].strip().rstrip(';'))
open(O+'/g9u7.js','w').write(d.replace(b['audio'],'w/'))
for f in os.listdir(R+'bat-coc/voice'):shutil.copy(R+'bat-coc/voice/'+f,O+'/voice')
def hs(t):
    x=5381
    for c in t:x=((x*33)^ord(c))&0xffffffff
    s=''
    while x:s='0123456789abcdefghijklmnopqrstuvwxyz'[x%36]+s;x//=36
    return s
W={r[0] for r in b['fam']}|{re.sub(r'\s*\(.*?\)','',w).strip() for r in b['fam'] for c in r[1:] for w in re.split('[·≠]',c)}-{'−'}
miss=[]
for w in W:
    f=R+b['audio'][3:]+hs(w)+'.mp3'
    shutil.copy(f,O+'/w') if os.path.exists(f) else miss.append(w)
print(sum(len(f) for _,_,f in os.walk(O)),'file; thiếu:',miss)
A={d+'/'+f:base64.b64encode(open(O+'/'+d+'/'+f,'rb').read()).decode() for d in ('voice','w') for f in os.listdir(O+'/'+d)}
open(O+'/audio-data.js','w').write('window.BC_AUD='+json.dumps(A)+';')
shutil.rmtree(O+'/voice');shutil.rmtree(O+'/w');print(os.listdir(O),len(A))
