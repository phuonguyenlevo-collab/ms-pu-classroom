# Thu giọng Kokoro cho bài Theoretical Probability (Toán 8). Chỉ 2 giọng nữ Heart, Bella.
# Dùng: python3 tools/prob8/tts.py says.json [phần] [tổng số phần]   (says.json = window.RP_SAYS() của bài; chạy nhiều phần song song)
#       python3 tools/prob8/tts.py --list   → ghi audio.js từ các mp3 đang có (sau khi thu xong hết)
# Câu từ 40 ký tự nén 32 kbps, từ lẻ 48 kbps (tools/nen_audio/README.md).
import json,os,subprocess,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../bai/Pr8xThQb7mVd2KsYw5NcEa/')
if sys.argv[1]=='--list':
    have=sorted(x[:-4] for x in os.listdir(R+'audio') if x.endswith('.mp3'))
    open(R+'audio.js','w').write('window.RP_AUDIO='+json.dumps(have,separators=(',',':'))+';');print(len(have));sys.exit()
import soundfile as sf, onnxruntime as ort
from kokoro_onnx import Kokoro
o=ort.SessionOptions();o.intra_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession('/home/user/kk/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'/home/user/kk/voices-v1.0.bin')
def hsh(t):
    h=5381
    for c in t: h=(h*33+ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
a,n=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,1)
os.makedirs(R+'audio',exist_ok=True);m=0
for t in sorted(json.load(open(sys.argv[1])),key=len)[a::n]:
    h=hsh(t);f=R+'audio/'+h+'.mp3'
    if os.path.exists(f): continue
    say=t.replace('T, T','tails, tails').replace('H, H','heads, heads').replace('T, H','tails, heads').replace('H, T','heads, tails').replace('H H, H T, T H and T T','heads heads, heads tails, tails heads, and tails tails').replace('P of not E','the probability of not E').replace('P equals','the probability equals').replace(' blank','')
    s,sr=k.create(say,voice=('af_heart','af_bella')[int(h,36)%2],speed=.9,lang='en-us')
    w=f'/tmp/pr{a}.wav';sf.write(w,s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar','24000','-b:a','32k' if len(t)>=40 else '48k',f],check=True);m+=1
print('xong phần',a,m)
