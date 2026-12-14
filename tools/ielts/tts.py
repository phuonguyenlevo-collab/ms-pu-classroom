# Thu giọng đọc tự nhiên (Kokoro bf_emma, en-GB) cho mục IELTS: python3 tools/ielts/tts.py speech.json
import json,os,re,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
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
            s,sr=k.create(clean(t),voice='bf_emma',speed=0.9,lang='en-gb')
            sf.write('/tmp/ie.wav',s,sr)
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ie.wav','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-b:a','48k',f],check=True)
        except Exception as e:
            print('ERR',t,e,flush=True);continue
    done.append(h)
    if i%50==0:print(i,flush=True)
open(f'{R}/audio.js','w').write('window.IE_AUDIO='+json.dumps(sorted(set(done)))+';')
print('DONE',len(done))
