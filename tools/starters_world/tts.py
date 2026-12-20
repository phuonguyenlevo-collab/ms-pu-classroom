# Thu 3 giọng Kokoro cho Thế giới game Starters: python3 tools/starters_world/tts.py /tmp/sw_speech.json [h|b|g ...]
# → bai/starters-world/audio/<h|b|g>/<djb2 base36>.mp3 + audio.js (window.SW_AUDIO = {h:[...],b:[...],g:[...]})
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
R=os.environ.get('SW_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../bai/starters-world/')  # SW_OUT=bai/movers-world/ cho Movers
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
def hsh(t):
    h=5381
    for c in t: h=((h*33)^ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
VO={'h':('af_heart','en-us'),'b':('af_bella','en-us'),'g':('bm_george','en-gb')}
L=json.load(open(sys.argv[1]));vs=sys.argv[2:] or ['h','b']  # 19/12: chị bỏ giọng George, chỉ 2 giọng nữ
for v in vs:
    os.makedirs(R+'audio/'+v,exist_ok=True)
    for i,t in enumerate(L):
        f=R+'audio/'+v+'/'+hsh(t)+'.mp3'
        if os.path.exists(f): continue
        txt=t.replace('T-shirt','tee shirt')
        s,sr=k.create(txt,voice=VO[v][0],speed=.9,lang=VO[v][1])
        w='/tmp/sw_'+v+'_'+str(os.getpid())+'.wav';sf.write(w,s,sr)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',f],check=True)
        if i%100==0: print(v,i,len(L),flush=True)
au={v:sorted(x[:-4] for x in os.listdir(R+'audio/'+v) if x.endswith('.mp3')) for v in 'hbg' if os.path.isdir(R+'audio/'+v)}
open(R+'audio.js','w').write('window.SW_AUDIO='+json.dumps(au,separators=(',',':'))+';')
print('DONE',{v:len(a) for v,a in au.items()})
