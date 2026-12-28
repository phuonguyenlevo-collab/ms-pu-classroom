# Thu giọng Heart/Bella cho góc collocation. node tools/collo/speech.js > /tmp/collo.json ; python3 tools/collo/tts.py /tmp/collo.json
# Thêm --thoai: thu lại mọi câu hội thoại (khi đổi cảm xúc `em`).
# Ra ielts/collo/audio/<mã>.mp3 và ielts/collo/audio.js: {mã: 1 | "chuỗi miệng 0-9, 20 mức/giây"} (câu hội thoại có chuỗi miệng để nhân vật 3D nhép theo).
import emo,json,os,sys,subprocess,re,numpy as np
from multiprocessing import Pool
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ielts/collo');A=R+'/audio';kk=os.path.expanduser('~/kk')
V={'h':'af_heart','b':'af_bella'}
def init():
    global K
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    o=ort.SessionOptions();o.intra_op_num_threads=1
    K=Kokoro.from_session(ort.InferenceSession(kk+'/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),kk+'/voices-v1.0.bin');emo.K=K
def job(j):
    h,t,v,s,e=j[:5];f=f'{A}/{h}.mp3'
    
    if len(j)>5:x,sr=emo.line([(q,c,.16) for q,c in j[5]],v,0),24000
    else:x,sr=K.create(t,voice=V[v],speed=s,lang='en-us')
    x=np.concatenate([np.zeros(int(.04*sr)),x,np.zeros(int(.12*sr))]).astype('float32')
    long=len(x)/sr>1.6 and not e
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','24000','-b:a','32k' if long else '48k','-compression_level','0',f],input=x.tobytes(),check=True)
    if not e:return h,1
    n=sr//20;L=[float(np.sqrt(np.mean(x[i:i+n]**2))) for i in range(0,len(x),n)];m=np.percentile(L,95) or 1
    return h,''.join(str(min(9,int(9*min(1,(q/m))**.8))) for q in L)
if __name__=='__main__':
    J=json.load(open(sys.argv[1]));p=R+'/audio.js';old=json.loads(re.search(r'\{.*\}',open(p).read(),re.S)[0]) if os.path.exists(p) else {}
    os.makedirs(A,exist_ok=True);todo=[j for j in J if (j[4] and '--thoai' in sys.argv) or j[0] not in old]  # mã đã có trong audio.js thì mp3 nằm trong repo hoặc trên kho R2
    def ghi(d):open(p,'w').write('window.COLLO_AUDIO='+json.dumps(d,separators=(',',':'))+';\n')
    with Pool(4,init) as P:
        for i,(h,e) in enumerate(P.imap_unordered(job,todo)):
            old[h]=e
            if i%40==0:print(i,len(todo),flush=True);ghi(old)
    keep={j[0]:old[j[0]] for j in J};ghi(keep)
    for f in os.listdir(A):
        if f[:-4] not in keep:os.remove(f'{A}/{f}')
    print('xong',len(todo),'mới /',len(keep))
