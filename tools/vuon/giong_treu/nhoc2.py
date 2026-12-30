from nhoc import *;import json,re
A={w:{k:am(w,s,l) for k,s,l in (('ha','Ha!','en'),('hi','Hee!','en'))} for w in 'bg'}
C=[('vi','b','ngo','Hù! Hết hồn chưa!',0),('vi','g','ca','Ném cà chua nè!',0),('vi','b','ngong','Né ra, né ra, ngỗng tới nè!',0),('vi','g','kinh','Không không không, sai rồi nha!',0),('vi','b','treo','Ủa, sao lộn ngược hết trơn vậy?',0),
('en','g','ngo','Boo! I got you!',('Boo! I got you!','ha')),('en','b','ca','Tomato time! Splat!',0),('en','g','ngong','Honk honk! Out of my way!',0),('en','b','kinh','No, no, no! Not that one!',0),('en','g','treo','Look! I am upside down!',('Look! I am upside down!','hi'))]
D=json.load(open('/tmp/w/nhoc.json'));O={l:[[*x[:2]] for x in D[l][:8]] for l in D}
for l,w,p,s,c in C:
    N=noi(w,s,l) if not c else noi(w,c[0],l)
    N=trim(N);x=N
    if c:x=noitiep(N,cuoi(w,A[w][c[1]],5));s+={'ha':' Ha ha ha!','hi':' Hee hee hee!'}[c[1]]
    i=len(O[l]);O[l].append([w,s,p]);f=f'/home/user/demo-hieu-ung/a/n-{l}-{i}.mp3';xuat(nz(x),f)
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ar','44100','-f','f32le','-'],capture_output=True).stdout,'float32');print(l,i,round(len(y)/SR,2),f0(y,SR),s,'=>',asr(y,SR) if l=='vi' else '')
json.dump(O,open('/tmp/w/nhoc2.json','w'),ensure_ascii=False)
# tiếng bẹp mềm của cà chua
import importlib.util as u;src=open('/tmp/w/am.py').read().split('PK=')[0];ns={};exec(src,ns);t=ns['T'](.2);z=ns['bp'](ns['R'].standard_normal(len(t)),180,900)*np.exp(-t*30)+.6*np.sin(2*np.pi*np.cumsum(170-300*t)/44100)*np.exp(-t*22);z=ns['att'](z,5);z*=.14/np.abs(z).max()
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-b:a','80k','/home/user/demo-hieu-ung/a/bep.mp3'],input=z.astype('float32').tobytes(),check=True)
