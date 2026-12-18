# Thu giọng Kokoro cho bài Forces 1+2 (Science 7). Dùng: python3 tools/forces7/tts.py speech.json
# speech.json = window.RP_SAYS() của bài. Tên file = djb2 (cộng) base36 như app.js. 3 giọng cô chọn luân phiên: Heart, Bella (en-us), George (en-gb).
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
R='/home/user/ms-pu-classroom/bai/HFwYjTcToynpJg1xTH3UYy/'
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
def hsh(t):
    h=5381
    for c in t: h=(h*33+ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
VO={'h':('af_heart','en-us',.9),'b':('af_bella','en-us',.9),'g':('bm_george','en-gb',.88)}
os.makedirs(R+'audio',exist_ok=True)
L=json.load(open(sys.argv[1]))
for i,t in enumerate(L):
    h=hsh(t);f=R+'audio/'+h+'.mp3'
    if os.path.exists(f): continue
    v=VO['hbg'[int(h,36)%3]]
    s,sr=k.create(t.replace('’',"'"),voice=v[0],speed=v[2],lang=v[1])
    sf.write('/tmp/fa.wav',s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/fa.wav','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',f],check=True)
    if i%40==0: print(i,len(L),flush=True)
have=sorted(x[:-4] for x in os.listdir(R+'audio') if x.endswith('.mp3'))
open(R+'audio.js','w').write('window.RP_AUDIO='+json.dumps(have,separators=(',',':'))+';')
print('DONE',len(have))
