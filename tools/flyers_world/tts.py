# Thu giọng câu Flyers World: python3 tools/flyers_world/tts.py /tmp/fw_speech.json [phần k] [số phần n]
# mỗi câu 1 giọng (Heart/Bella theo mã), bỏ qua câu đã có ở Starters World; cuối cùng chạy với k=done để ghi audio.js
import json,os,subprocess,sys
B=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../bai/')
R=B+'flyers-world/';S=B+'starters-world/'
def hsh(t):
    h=5381
    for c in t: h=((h*33)^ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
def write_js():
    au={v:sorted(x[:-4] for x in os.listdir(R+'audio/'+v) if x.endswith('.mp3')) for v in 'hb' if os.path.isdir(R+'audio/'+v)}
    open(R+'audio.js','w').write('window.SW_AUDIO='+json.dumps(au,separators=(',',':'))+';')
    print('DONE',{v:len(a) for v,a in au.items()})
if len(sys.argv)>2 and sys.argv[2]=='done': write_js();sys.exit()
import soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
VO={'h':'af_heart','b':'af_bella'}
for v in 'hb': os.makedirs(R+'audio/'+v,exist_ok=True)
L=json.load(open(sys.argv[1]))
part=int(sys.argv[2]) if len(sys.argv)>2 else 0;n=int(sys.argv[3]) if len(sys.argv)>3 else 1
for i,t in enumerate(L):
    if i%n!=part: continue
    hs=hsh(t)
    if any(os.path.exists(D+'audio/'+v+'/'+hs+'.mp3') for D in (R,S) for v in 'hb'): continue
    v='hb'[int(hs,36)%2]
    s,sr=k.create(t.replace('T-shirt','tee shirt'),voice=VO[v],speed=.9,lang='en-us')
    w='/tmp/fw_'+str(os.getpid())+'.wav';sf.write(w,s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',R+'audio/'+v+'/'+hs+'.mp3'],check=True)
    if i%200<n: print(part,i,len(L),flush=True)
print('part done',part)
