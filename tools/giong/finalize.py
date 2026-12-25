# đổi *.mp3.new -> *.mp3 ; viết voice/<id>/list.js
import os,sys,json,glob
R='/home/user/ms-pu-classroom/'
n=0
for f in glob.glob(R+'bai/*/audio/*.mp3.new')+glob.glob(R+'voice/*/*.mp3.new'):
    os.replace(f,f[:-4]);n+=1
for d in glob.glob(R+'voice/*/'):
    hs=sorted(x[:-4] for x in os.listdir(d) if x.endswith('.mp3'))
    if d.endswith('voice/chung/') or not hs: continue
    if os.path.exists(d+'list.js'):  # bài đã gom vào voice/chung: giữ mã cũ, thêm mã mới (rồi chạy ap_dung.py gom)
        t=open(d+'list.js').read()
        if 'PU_VOICE_RIENG=' in t:
            a=json.loads(t.split('window.PU_VOICE=')[1].split(';')[0]); al=sorted(set(a)|set(hs))
            open(d+'list.js','w').write('window.PU_VOICE='+json.dumps(al,separators=(',',':'))+';\nwindow.PU_VOICE_RIENG='+json.dumps(hs,separators=(',',':'))+';\n'); continue
    open(d+'list.js','w').write('window.PU_VOICE='+json.dumps(hs,separators=(',',':'))+';')
print('renamed',n)
