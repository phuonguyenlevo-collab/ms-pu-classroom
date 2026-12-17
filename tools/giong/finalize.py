# đổi *.mp3.new -> *.mp3 ; viết voice/<id>/list.js
import os,sys,json,glob
R='/home/user/ms-pu-classroom/'
n=0
for f in glob.glob(R+'bai/*/audio/*.mp3.new')+glob.glob(R+'voice/*/*.mp3.new'):
    os.replace(f,f[:-4]);n+=1
for d in glob.glob(R+'voice/*/'):
    hs=sorted(x[:-4] for x in os.listdir(d) if x.endswith('.mp3'))
    open(d+'list.js','w').write('window.PU_VOICE='+json.dumps(hs,separators=(',',':'))+';')
print('renamed',n)
