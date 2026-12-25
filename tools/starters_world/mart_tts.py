# Thu giọng câu thoại Siêu thị mới (mart-data.js): mỗi câu 1 giọng (Heart/Bella luân phiên theo mã), game tự dùng giọng còn lại nếu thiếu.
# node -e "global.window={};require('./bai/starters-world/mart-data.js');require('fs').writeFileSync('/tmp/mart_speech.json',JSON.stringify(window.SW_MART.all()))"
# python3 tools/starters_world/mart_tts.py /tmp/mart_speech.json
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../bai/starters-world/')
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
def hsh(t):
    h=5381
    for c in t: h=((h*33)^ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s,h
VO={'h':'af_heart','b':'af_bella'}
L=json.load(open(sys.argv[1]))
PART=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,1)  # chạy song song: <json> <phần> <tổng>
for i,t in enumerate(L):
    if i%PART[1]!=PART[0]: continue
    hs,_=hsh(t)
    if any(os.path.exists(R+'audio/'+v+'/'+hs+'.mp3') for v in 'hb'): continue
    v='hb'[int(hs,36)%2]
    s,sr=k.create(t.replace('T-shirt','tee shirt'),voice=VO[v],speed=.9,lang='en-us')
    w='/tmp/mt_'+str(os.getpid())+'.wav';sf.write(w,s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',R+'audio/'+v+'/'+hs+'.mp3'],check=True)
    if i%50==0: print(i,len(L),flush=True)
au={v:sorted(x[:-4] for x in os.listdir(R+'audio/'+v) if x.endswith('.mp3')) for v in 'hbg' if os.path.isdir(R+'audio/'+v)}
open(R+'audio.js','w').write('window.SW_AUDIO='+json.dumps(au,separators=(',',':'))+';')
print('DONE',{v:len(a) for v,a in au.items()})
