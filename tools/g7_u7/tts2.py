# Thu giọng chỉ 2 giọng nữ (chị chọn cho Unit 7): 'hb'[int(mã,36)%2] → Heart / Bella
import json,os,sys,subprocess
L=json.load(open(sys.argv[1])); out=sys.argv[2].rstrip('/'); os.makedirs(out,exist_ok=True)
jobs=[[f'{out}/{h}.mp3',t,'hb'[int(h,36)%2]] for h,t in L if not os.path.exists(f'{out}/{h}.mp3')]
json.dump(jobs,open('/tmp/tts2-jobs.json','w'))
G='/home/user/ms-pu-classroom/tools/giong/gen.py'
ps=[subprocess.Popen([sys.executable,G,'/tmp/tts2-jobs.json',str(i),'3']) for i in range(3)]
[p.wait() for p in ps]
for f in os.listdir(out):
    if f.endswith('.mp3.new'): os.replace(f'{out}/{f}',f'{out}/{f[:-4]}')
have=sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3') and not f.startswith('u7-'))
open(os.path.join(os.path.dirname(out),'audio.js'),'w').write('window.T_AUDIO='+json.dumps(have)+';\n')
print('xong',len(jobs),'tổng',len(have))
