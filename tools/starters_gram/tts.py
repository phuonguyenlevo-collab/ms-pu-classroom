import json,os,re,subprocess,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/kk/kokoro-v1.0.onnx','/home/user/kk/voices-v1.0.bin')
d=json.load(open('speech.json'))
def clean(t):
    t=re.sub(r'\([^)]*[^\x00-\x7f’‘–—…][^)]*\)','',t)   # bỏ ngoặc có tiếng Việt
    t=t.replace('→',', ').replace('–',', ').replace('✓','').replace('✗','').replace('…','...').replace('’',"'")
    t=re.sub(r'\bblank\b','...',t)
    t=re.sub(r'\s+',' ',t).strip(' ,')
    return t or '...'
for lid,items in d.items():
    R=f'/home/user/ms-pu-classroom/bai/{lid}/audio/'
    done=[]
    for i,(h,t) in enumerate(items):
        f=R+h+'.mp3'
        if not os.path.exists(f):
            try:
                s,sr=k.create(clean(t),voice='bf_emma',speed=0.9,lang='en-gb')
                sf.write('/tmp/a.wav',s,sr)
                subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-ac','1','-b:a','48k',f],check=True)
            except Exception as e:
                print('ERR',t,e);continue
        done.append(h)
        if i%50==0:print(lid,i,flush=True)
    open(f'/home/user/ms-pu-classroom/bai/{lid}/audio.js','w').write('window.T_AUDIO='+json.dumps(sorted(set(done)))+';')
print('DONE')
