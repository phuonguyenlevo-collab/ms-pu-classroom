import os,random,subprocess,re,json,difflib
import numpy as np
from multiprocessing import Pool
os.chdir('/home/user/ms-pu-classroom')
M='/tmp/w/asr/m/sherpa-onnx-whisper-base.en/base.en-'
V={'goc':None,'manh32':['-b:a','32k'],'manh32_du_dai':['-b:a','32k','-cutoff','11000']}
D={'Heart':('bai/starters-world/audio/h','bai/movers-world/audio/h','bai/flyers-world/audio/h'),'Bella':('bai/starters-world/audio/b','bai/movers-world/audio/b','bai/flyers-world/audio/b'),'George':('bai/HFwYjTcToynpJg1xTH3UYy/audio','bai/q9d5TAGv6yvj3auFbtM44h/audio','bai/oUvbetnUQUueUt6eqDlgIq/audio')}
random.seed(21);J=[]
for v,ds in D.items():
  L=[os.path.join(d,f) for d in ds for f in sorted(os.listdir(d)) if f.endswith('.mp3') and 9000<=os.path.getsize(os.path.join(d,f))<=45000 and (v!='George' or int(f[:-4],36)%3==2)]
  J+=[(v,f) for f in random.sample(L,40)]
def init():
  global R
  import sherpa_onnx
  R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',num_threads=1)
def run(j):
  v,f=j;o={}
  for n,op in V.items():
    b=open(f,'rb').read()
    if op:
      t=f'/tmp/w/p/{os.getpid()}.mp3';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-c:a','libmp3lame','-ar','24000','-ac','1',*op,'-compression_level','0',t],check=True);b=open(t,'rb').read()
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-ar','16000','-ac','1','-f','s16le','-'],input=b,capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s=R.create_stream();s.accept_waveform(16000,a);R.decode_stream(s);o[n]=re.sub(r"[^a-z0-9' ]",' ',s.result.text.lower()).split()
  return v,f,o
if __name__=='__main__':
  with Pool(4,init) as P: X=P.map(run,J,chunksize=5)
  for n in list(V)[1:]:
    for v in D:
      Y=[x for x in X if x[0]==v];w=sum(len(x[2]['goc']) for x in Y);d=0
      for x in Y:
        a,b=x[2]['goc'],x[2][n]
        if a!=b:
          e=sum(max(i2-i1,j2-j1) for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if t!='equal');d+=e;print('  ',n,v,x[1].split('/')[1][:9],os.path.basename(x[1]),'|',' '.join(a),'=>',' '.join(b))
      print(n,v,'cau',len(Y),'tu',w,'khac',d)
