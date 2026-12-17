# Thu giọng cho BÀI MỚI theo chuẩn 3 giọng (Heart · Bella · George luân phiên).
# Dùng: python3 tools/giong/tts3.py speech.json <thư mục audio>
#   speech.json = [[mã_file, câu], ...]  (mã_file = djb2 base36 như bài đang dùng)
# Giọng chọn theo mã file: 'hbg'[int(mã,36)%3] → h=af_heart (Mỹ, ấm áp), b=af_bella (Mỹ, tươi vui), g=bm_george (Anh, nam).
# Cần model Kokoro: ~/kk/kokoro-v1.0.onnx + ~/kk/voices-v1.0.bin (GitHub release thewh1teagle/kokoro-onnx, tag model-files-v1.0).
import json,os,sys,subprocess
here=os.path.dirname(os.path.abspath(__file__))
L=json.load(open(sys.argv[1])); out=sys.argv[2].rstrip('/')
jobs=[[f'{out}/{h}.mp3',t,'hbg'[int(h,36)%3]] for h,t in L if not os.path.exists(f'{out}/{h}.mp3')]
json.dump(jobs,open('/tmp/tts3-jobs.json','w'))
subprocess.run([sys.executable,os.path.join(here,'gen.py'),'/tmp/tts3-jobs.json'],check=True)
for f in os.listdir(out):
    if f.endswith('.mp3.new'): os.replace(f'{out}/{f}',f'{out}/{f[:-4]}')
print('xong',len(jobs))
