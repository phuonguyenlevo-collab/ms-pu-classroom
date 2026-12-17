# Thu giọng Kokoro bf_emma cho các unit Starters game course.
# Dùng: python3 tools/starters_gr/tts.py speech.json  (speech.json = list câu, lấy từ window.__speechList() của mỗi unit)
import json,os,re,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
R='/home/user/ms-pu-classroom/bai/starters-gr/'
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
def hsh(t):
    h=5381
    for c in t: h=((h*33)^ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
LET={'a':'ay','b':'bee','c':'see','d':'dee','e':'ee','f':'eff','g':'jee','h':'aitch','i':'eye','j':'jay','k':'kay','l':'el','m':'em','n':'en','o':'oh','p':'pee','q':'cue','r':'ar','s':'ess','t':'tee','u':'you','v':'vee','w':'double-you','x':'ex','y':'why','z':'zed'}
def clean(t):
    m=re.match(r'^((?:[a-z], )+[a-z])\. (.+)$',t)   # đánh vần "c, a, t. cat"
    if m: return ', '.join(LET[c] for c in m.group(1).split(', '))+'. ... '+m.group(2)+'.'
    t=t.replace('’',"'").replace('–',', ')
    return t
os.makedirs(R+'audio',exist_ok=True)
L=json.load(open(sys.argv[1]))
for i,t in enumerate(L):
    f=R+'audio/'+hsh(t)+'.mp3'
    if os.path.exists(f): continue
    s,sr=k.create(clean(t),voice='bf_emma',speed=0.85,lang='en-gb')
    sf.write('/tmp/a.wav',s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',f],check=True)
    if i%40==0: print(i,len(L),flush=True)
have=sorted(x[:-4] for x in os.listdir(R+'audio') if x.endswith('.mp3'))
open(R+'audio.js','w').write('window.T_AUDIO='+json.dumps(have,separators=(',',':'))+';')
print('DONE',len(have))
