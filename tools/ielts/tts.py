# Thu giọng đọc tự nhiên (Kokoro, 2 giọng nữ Heart/Bella luân phiên theo mã, chị chọn 25/12/2026) cho mục IELTS: python3 tools/ielts/tts.py speech.json
# Từ lẻ (<1,3 giây) 48 kbps, câu dài 32 kbps cho nhẹ web
import json,os,re,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(os.path.expanduser('~/kk/kokoro-v1.0.onnx'),os.path.expanduser('~/kk/voices-v1.0.bin'))
R=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'ielts')
L=json.load(open(sys.argv[1]))
def clean(t):
    t=t.replace('…','...').replace(' / ',', or ').replace('’',"'").replace('–',', ')
    t=re.sub(r'\s+',' ',t).strip()
    return t
done=[]
for i,(h,t) in enumerate(L):
    f=f'{R}/audio/{h}.mp3'
    if not os.path.exists(f):
        try:
            s,sr=k.create(clean(t),voice=['af_heart','af_bella'][int(h,36)%2],speed=0.9,lang='en-us')
            sf.write('/tmp/ie.wav',s,sr)
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ie.wav','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-c:a','libmp3lame','-compression_level','0','-b:a','32k' if len(s)/sr>=1.3 else '48k',f],check=True)
        except Exception as e:
            print('ERR',t,e,flush=True);continue
    done.append(h)
    if i%50==0:print(i,flush=True)
open(f'{R}/audio.js','w').write('window.IE_AUDIO='+json.dumps(sorted(set(done)))+';')
print('DONE',len(done))
