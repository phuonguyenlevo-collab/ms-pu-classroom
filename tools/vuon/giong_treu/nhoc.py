import numpy as np,parselmouth as pm,subprocess
from parselmouth.praat import call
from st import gen,asr,f0
SR=44100
def trim(x,th=.02):
    w=441;e=np.array([np.abs(x[i:i+w]).max() for i in range(0,len(x)-w,w)]);i=np.where(e>th*e.max()*2)[0];return x[max(0,i[0]*w-600):(i[-1]+2)*w+600]
def tre(x,form,med,rng):   # giọng người lớn → giọng trẻ con
    s=pm.Sound(np.r_[np.zeros(4000),x.astype(float),np.zeros(4000)],SR);return call(s,'Change gender',75,600,form,med,rng,1.0).values[0]
GV={'b':(4,1.17,275,1.45),'g':(1,1.16,325,1.4)}   # cậu nhóc, cô nhóc
def noi(who,s,lang='vi',sp=1.0):
    sid,f,m,r=GV[who];x,sr=gen(s,sid,sp,lang);return tre(trim(x),f,m,r)
def nem(x,hz0,hz1,d):      # 1 tiếng → đúng cao độ, đúng độ dài
    s=pm.Sound(x.astype(float),SR);m=call(s,'To Manipulation',.01,75,900)
    t=call('Create PitchTier','p',0,s.duration);call(t,'Add point',0.,hz0);call(t,'Add point',s.duration,hz1);call([t,m],'Replace pitch tier')
    q=call('Create DurationTier','d',0,s.duration);call(q,'Add point',0.,d/s.duration);call([q,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0];n=int(.02*SR);y[:n]*=np.linspace(0,1,n);y[-n*2:]*=np.linspace(1,0,n*2);return y/np.abs(y).max()
def am(who,s,lang):        # cắt 1 âm tiết sạch
    sid,f,m,r=GV[who];x,sr=gen(s,sid,1.0,lang);x=trim(x);return tre(x,f,m,1.0)
def ghep(L):
    o=np.zeros(int((max(t+len(x)/SR for t,x in L)+.05)*SR))
    for t,x in L:i=int(t*SR);o[i:i+len(x)]+=x
    return o
def cuoi(who,am_,n=6,d=.15):   # ha ha ha: vút lên rồi trầm dần, nhanh dần
    b={'b':330,'g':400}[who];t=0;L=[]
    for i in range(n):
        h=b*(1.0,1.28,1.2,1.1,1.0,.9,.84)[i];k=d*(1.25 if i==0 else 1);L.append((t,nem(am_,h*1.1,h*.86,k)*(.75,1,.95,.85,.75,.6,.5)[i]));t+=k+.035
    return ghep(L)
def hat(who,am_):          # giai điệu "nah nah nah nah nah" (sol sol mi la sol mi)
    b={'b':294,'g':349}[who];t=0;L=[]
    for m,d in ((0,.26),(0,.26),(-3,.26),(2,.26),(0,.26),(-3,.42)):
        h=b*2**(m/12);L.append((t,nem(am_,h*.97,h,d*.96)*.9));t+=d
    return ghep(L)
nz=lambda x:x/np.sqrt(np.mean(x**2))
def noitiep(*xs,g=.1):
    o=[]
    for x in xs:o+=[nz(x),np.zeros(int(g*SR))]
    return np.concatenate(o)
def xuat(x,f):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-af','highpass=f=140,equalizer=f=3500:t=q:w=1:g=-3,lowpass=f=7500,loudnorm=I=-21:TP=-6,aresample=44100','-ac','1','-b:a','64k',f],input=(x*.08).astype('float32').tobytes(),check=True)
if __name__=='__main__':
    A={w:{k:am(w,s,l) for k,s,l in (('ha','Ha!','en'),('hi','Hee!','en'),('na','Nah!','en'),('leu','Lêu!','vi'))} for w in 'bg'}
    for w in A:print(w,{k:(round(len(v)/SR,2),f0(v.astype('float32'),SR)) for k,v in A[w].items()})
    N=lambda w,s,l='vi':noi(w,s,l)
    C=[('vi','b','Lêu lêu lêu, sai rồi nha!',lambda:noitiep(hat('b',A['b']['leu']),N('b','Sai rồi nha!'))),
     ('vi','g','Lêu lêu, hụt mất rồi nè!',lambda:N('g','Lêu lêu, hụt mất rồi nè!')),
     ('vi','b','Ha ha ha! Trật lất rồi kìa!',lambda:noitiep(cuoi('b',A['b']['ha']),N('b','Trật lất rồi kìa!'))),
     ('vi','g','Hi hi hi! Suýt trúng luôn á!',lambda:noitiep(cuoi('g',A['g']['hi']),N('g','Suýt trúng luôn á!'))),
     ('vi','b','Đố bạn chọn đúng đó!',lambda:N('b','Đố bạn chọn đúng đó!')),
     ('vi','g','Lêu lêu lêu, đọc kỹ đề chưa vậy ta?',lambda:noitiep(hat('g',A['g']['leu']),N('g','Đọc kỹ đề chưa vậy ta?'))),
     ('vi','b','Ê ê, cành khô rụng đầy đầu kìa!',lambda:N('b','Ê ê, cành khô rụng đầy đầu kìa!')),
     ('vi','g','Trời ơi, đoán mò phải không?',lambda:N('g','Trời ơi, đoán mò phải không?')),
     ('en','b','Ha ha ha ha! Missed it!',lambda:noitiep(cuoi('b',A['b']['ha']),N('b','Missed it!','en'))),
     ('en','g','Nah nah nah nah nah nah!',lambda:hat('g',A['g']['na'])),
     ('en','b','Nah nah nah nah! You missed!',lambda:noitiep(hat('b',A['b']['na']),N('b','You missed!','en'))),
     ('en','g','Ha ha ha ha! Oopsie daisy!',lambda:noitiep(cuoi('g',A['g']['ha']),N('g','Oopsie daisy!','en'))),
     ('en','b','Ha ha ha! Nice try, silly billy!',lambda:noitiep(cuoi('b',A['b']['ha'],5),N('b','Nice try, silly billy!','en'))),
     ('en','g','Hee hee hee! So close!',lambda:noitiep(cuoi('g',A['g']['hi']),N('g','So close!','en'))),
     ('en','b','Ha ha ha ha ha ha ha!',lambda:cuoi('b',A['b']['ha'],7)),
     ('en','g','Nah nah nah nah! Try again!',lambda:noitiep(hat('g',A['g']['na']),N('g','Try again!','en')))]
    import json;D={'vi':[],'en':[]}
    for l,w,s,f in C:
        x=f();i=len(D[l]);D[l].append([w,s]);p=f'/home/user/demo-hieu-ung/a/n-{l}-{i}.mp3';xuat(x,p)
        y=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',p,'-ar','44100','-f','f32le','-'],capture_output=True).stdout,'float32')
        print(l,i,w,round(len(y)/SR,2),f0(y,SR),s,'=>',asr(y,SR) if l=='vi' else '')
    json.dump(D,open('/tmp/w/nhoc.json','w'),ensure_ascii=False)
