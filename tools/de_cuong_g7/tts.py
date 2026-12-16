import json,re,sys,os,subprocess
import soundfile as sf
from kokoro_onnx import Kokoro
d=json.load(open('/home/user/g7w/secs.json'));secs=d['secs'];VOC=d['voc']
out=sys.argv[1]
def plain(t):return re.sub(r'<[^>]+>','',str(t))
def clean(t):
    t=plain(t).replace('…',' ');t=re.sub(r'\bsb\b','somebody',t);t=re.sub(r'\bsth\b','something',t);return re.sub(r'\s+',' ',t).strip()
def h(t):
    x=5381
    for c in t:x=((x*33)^ord(c))&0xffffffff
    dd='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=dd[x%36]+s;x//=36
        if x==0:break
    return s
texts=list(VOC.keys())
for s in secs:
    for m in re.findall(r'\[([^\]|]+)',s.get('passage','')):texts.append(m)
    for it in s['items']:
        if it['type']=='input':texts.append(it['a'][0])
        elif it['type']=='mcq':texts+=[plain(o) for o in it['o']]
k=Kokoro('/home/user/kok/kokoro-v1.0.onnx','/home/user/kok/voices-v1.0.bin')
names=[]
for t in texts:
    c=clean(t)
    if not c or c in ('Ø',):continue
    n=h(c);names.append(n);f=f'{out}/{n}.mp3'
    if os.path.exists(f):continue
    say=c.replace('/',' or ').replace('Ø','no article').replace('DIY (do-it-yourself)','D I Y, do it yourself').replace('DIY','D I Y').replace(' … ',' ')
    a,sr=k.create(say,voice='bf_emma',speed=0.85,lang='en-gb')
    sf.write('/tmp/t.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/t.wav','-ac','1','-b:a','64k',f])
names=sorted(set(names))
open(out+'/../audio.js','w').write('window.T_AUDIO='+json.dumps(names)+';\n')
print('done',len(names))
