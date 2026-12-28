import sys,subprocess,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/root/kk/kokoro-v1.0.onnx','/root/kk/voices-v1.0.bin')
L=json.load(open('/tmp/chao.json'));o='/home/user/demo3/v/'
V={'ong':('bm_george','en-gb',.92,1),'ba':('af_heart','en-us',.88,.97),'trai':('af_bella','en-us',.9,1.2),'gai':('af_heart','en-us',.92,1.2)}
for w,ls in L.items():
    v,l,s,p=V[w]
    for i,t in enumerate(ls):
        a,r=k.create(t,voice=v,speed=s/p*1.0,lang=l)
        sf.write('/tmp/x.wav',a,r)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-af',f'asetrate={int(r*p)},aresample=44100,loudnorm=I=-16:TP=-1.5','-ac','1','-b:a','48k',f'{o}ch-{w}-{i}.mp3'],check=True)
