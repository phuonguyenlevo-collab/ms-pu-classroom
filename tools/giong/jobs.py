import json,sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from recover import hsh
from cands import cands,key
R='/home/user/ms-pu-classroom/'
def vk(h): return 'hbg'[int(h,36)%3]
def revoice(lid,texts):   # texts: {hash: text}
    return [[f'{R}bai/{lid}/audio/{h}.mp3',t,vk(h)] for h,t in texts.items()]
def webspeech(p):
    lid=os.path.basename(p).replace('.html','')
    fs=[p] if p.endswith('.html') else [os.path.join(d,f) for d,_,F in os.walk(p) for f in F if f.endswith(('.js','.html')) and 'three' not in f]
    c=cands(fs); jobs=[];hs=[]
    for k_,t in c.items():
        h=hsh(k_); hs.append(h); jobs.append([f'{R}voice/{lid}/{h}.mp3',t,vk(h)])
    return lid,jobs,sorted(set(hs))
if __name__=='__main__':
    rec=json.load(open('/tmp/rv/recovered.json'))
    J=revoice('79RcdqGEHXhkptVQv2xSvz',rec['79RcdqGEHXhkptVQv2xSvz'])
    lid,j2,hs=webspeech(R+'bai/C8x4mbBggZeGzxF5L8aWGb'); J+=j2
    json.dump(hs,open('/tmp/rv/C8x4.hs.json','w'))
    json.dump(J,open('/tmp/rv/demo.json','w'),ensure_ascii=False); print(len(J))
