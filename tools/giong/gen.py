# python3 gen.py jobs.json [shard n] : jobs = [[out_mp3, text, voicekey], ...]
import json,os,re,subprocess,sys,soundfile as sf,hashlib
from kokoro_onnx import Kokoro
import onnxruntime as ort
VOX={'h':('af_heart','en-us'),'b':('af_bella','en-us'),'g':('bm_george','en-gb')}
k=Kokoro(os.path.expanduser('~/kk/kokoro-v1.0.onnx'),os.path.expanduser('~/kk/voices-v1.0.bin'))
J=json.load(open(sys.argv[1])); sh=int(sys.argv[2]) if len(sys.argv)>2 else 0; n=int(sys.argv[3]) if len(sys.argv)>3 else 1
LET={'a':'ay','b':'bee','c':'see','d':'dee','e':'ee','f':'eff','g':'jee','h':'aitch','i':'eye','j':'jay','k':'kay','l':'el','m':'em','n':'en','o':'oh','p':'pee','q':'cue','r':'ar','s':'ess','t':'tee','u':'you','v':'vee','w':'double-you','x':'ex','y':'why','z':'zed'}
def clean(t):
    m=re.match(r'^((?:[a-z], )+[a-z])\. (.+)$',t)
    if m: return ', '.join(LET[c] for c in m.group(1).split(', '))+'. ... '+m.group(2)+'.'
    t=re.sub(r'<[^>]+>',' ',t)
    t=re.sub(r'\([^)]*[^\x00-\x7f’‘–—…“”][^)]*\)','',t)
    t=t.replace('’',"'").replace('‘',"'").replace('“','').replace('”','').replace('…','...').replace('→',', ').replace(' – ',', ').replace(' — ',', ').replace('✓','').replace('✗','')
    t=re.sub(r'_{2,}',' ... ',t).replace(' / ',' or ').replace('/',' or ')
    t=re.sub(r'\s+',' ',t).strip(' ,')
    return t or '...'
os.makedirs('/tmp/giong-cache',exist_ok=True)
done=0
for i,(out,t,v) in enumerate(J):
    if i%n!=sh: continue
    if os.path.exists(out+'.new') or (os.path.exists(out) and out.endswith('.keep')): continue
    voice,lang=VOX[v]; tmp=f'/tmp/g{sh}.wav'
    ck='/tmp/giong-cache/'+hashlib.md5((v+'|'+clean(t)[:2000]).encode()).hexdigest()+'.mp3'
    if os.path.exists(ck):
        import shutil;os.makedirs(os.path.dirname(out),exist_ok=True);shutil.copy(ck,out+'.new');continue
    try:
        s,sr=k.create(clean(t)[:2000],voice=voice,speed=0.9,lang=lang)
        sf.write(tmp,s,sr)
        os.makedirs(os.path.dirname(out),exist_ok=True)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','48k','-f','mp3',ck+'.t'],check=True)
        os.replace(ck+'.t',ck); import shutil; shutil.copy(ck,out+'.new')
    except Exception as e: print('ERR',out,t[:60],e,flush=True);continue
    done+=1
    if done%50==0: print(sh,i,len(J),flush=True)
print('SHARD DONE',sh,done)
