# Nhạc nền chill (giai điệu tự viết) + tiếng thiên nhiên + tiếng hiệu ứng. FluidR3_GM → mp3 (vòng lặp liền)
import mido,subprocess,random,sys,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
from concurrent.futures import ThreadPoolExecutor
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/d/a/';T='/tmp/d/';SR=44100
class P:
    def __init__(s,bpm,seed=3):s.bpm=bpm;s.ev=[];s.r=random.Random(seed);s.pg=[]
    def ins(s,ch,prog,pan=64,rev=80,vol=100):s.pg.append((ch,prog,pan,rev,vol))
    def n(s,ch,t,p,d,v,h=.02):
        t=max(0,t+s.r.uniform(-h,h));v=int(max(1,min(127,v+s.r.randint(-4,4))));s.ev+=[(t,1,ch,p,v),(t+d,0,ch,p,0)]
    def mel(s,ch,t,notes,v=60,leg=1.05):   # notes: (nốt midi hoặc 0, phách)
        for p,d in notes:
            if p:s.n(ch,t,p,d*leg,v+(4 if d>=2 else 0))
            t+=d
        return t
    def wav(s,name,beats=None,tail=6):
        mf=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();mf.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)))
        for c,g,a,r,v in s.pg:
            tr.append(mido.Message('program_change',channel=c,program=g))
            for q,w in((10,a),(91,r),(93,20),(7,v)):tr.append(mido.Message('control_change',channel=c,control=q,value=w))
        last=0
        for t,k,c,p,v in sorted(s.ev,key=lambda e:(e[0],e[1])):
            x=int(t*480);tr.append(mido.Message('note_on' if k else 'note_off',channel=c,note=p,velocity=v,time=x-last));last=x
        tr.append(mido.MetaMessage('end_of_track',time=480*tail));mf.save(T+name+'.mid')
        subprocess.run(['fluidsynth','-ni','-g','.7','-o','synth.reverb.room-size=0.82','-o','synth.reverb.width=60','-o','synth.reverb.level=0.75','-o','synth.reverb.damp=0.35','-F',T+name+'.wav','-r',str(SR),SF,T+name+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        a=wavfile.read(T+name+'.wav')[1].astype(np.float32)/32768
        if beats:                              # phần ngân cuối bài đè lên đầu bài → lặp không đứt
            L=int(beats*60/s.bpm*SR);b=a[:L].copy();e=a[L:L*2];b[:len(e)]+=e;a=b
        return a
def lp(a,f):return sosfilt(butter(2,f,fs=SR,output='sos'),a,axis=0)
def save(a,name,peak=.6,br='96k',rms=None):
    a=a*(rms/np.sqrt((a**2).mean()) if rms else peak/np.abs(a).max());m=np.abs(a).max()
    if m>.9:a=a*.9/m
    wavfile.write(T+name+'_o.wav',SR,(a*32767).astype(np.int16));subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+name+'_o.wav','-b:a',br,OUT+name+'.mp3'],check=True)
# ---------- 1. Gió trên đồng cỏ: piano êm, guitar rải, sáo xa (Sol trưởng, 63) ----------
def dong():
    p=P(63);p.ins(0,0,60,95,100);p.ins(1,24,84,80,66);p.ins(2,89,64,90,46);p.ins(3,73,42,110,56);p.ins(4,48,64,90,40)
    ch=[(43,59,62,66,69),(40,55,62,66,71),(36,55,59,64,67),(38,57,60,64,67),(43,59,62,66,69),(47,57,62,66,69),(36,52,59,64,67),(38,55,57,62,66)]
    A=[(74,1.5),(71,.5),(69,1),(71,1),(67,3),(0,1),(64,1),(67,1),(71,1.5),(74,.5),(69,3),(0,1)]
    A2=[(74,1.5),(78,.5),(76,1),(74,1),(71,2.5),(69,.5),(67,1),(64,1),(67,1),(69,1),(71,1),(69,4)]
    B=[(79,2),(78,1),(74,1),(76,3),(74,1),(71,1.5),(74,.5),(71,1),(69,1),(67,2),(69,2)]
    t=0
    for r,x in enumerate([None,A,A2,B,A2]):
        cs=ch[:4] if r%2==0 else ch[4:]
        for i,c in enumerate(cs):
            u=t+i*4
            p.n(0,u,c[0],4,46);p.n(0,u+.5,c[0]+12,3.4,34)
            for k,q in enumerate((1,2,3,4,3,2)):p.n(1,u+1+k*.5,c[q],2.4,40-(k%2)*6)
            for q in c[1:4]:p.n(2,u,q,4.1,38);r>1 and p.n(4,u,q,4.1,34)
        if x:p.mel(0,t,x,56)
        if r in(3,):p.mel(3,t,[(n and n,d) for n,d in B],46)
        if r==0:p.mel(3,t+8,[(74,3),(71,1),(69,4)],40)
        t+=16
    return p,t
# ---------- 2. Sáng trong vườn: hộp nhạc, đàn hạc, nhịp 3 (Fa trưởng, 84) ----------
def vuon():
    p=P(84,5);p.ins(0,10,72,95,92);p.ins(1,46,44,85,84);p.ins(2,48,64,90,44);p.ins(3,108,84,80,70);p.ins(4,71,56,100,50)
    ch=[(41,57,60,64),(38,57,60,65),(46,58,62,65),(48,58,60,64),(41,57,60,65),(45,55,60,64),(46,58,62,69),(48,55,58,64)]
    A=[(72,2),(69,1),(77,2),(76,1),(74,1),(72,1),(70,1),(67,3)];A2=[(69,1),(72,1),(77,1),(76,2),(72,1),(74,1),(77,1),(74,1),(72,3)]
    B=[(81,2),(79,1),(77,2),(74,1),(79,1),(77,1),(74,1),(72,3)];C=[(69,1),(70,1),(72,1),(74,2),(72,1),(70,1),(69,1),(67,1),(65,3)]
    t=0
    for r,x in enumerate([None,A,A2,B,C,A,A2,B,C]):
        cs=ch[:4] if r%2==0 else ch[4:]
        if x is C:cs=[ch[0],ch[1],ch[3],ch[0]]
        for i,c in enumerate(cs):
            u=t+i*3
            for k,q in enumerate((c[0],c[1],c[2],c[3],c[2],c[1])):p.n(1,u+k*.5,q,1.6,50 if k==0 else 38)
            for q in c[1:]:p.n(2,u,q,3.1,36)
        if x:p.mel(0 if r<5 else 3,t,[(n+(0 if r<5 else 0),d) for n,d in x],62)
        if r in(3,7):p.mel(4,t,[(n-12,d) for n,d in x],44)
        t+=12
    return p,t
# ---------- 3. Đường làng chiều: guitar gỗ, sáo trúc, ngũ cung (Rê, 69) ----------
def lang():
    p=P(69,9);p.ins(0,24,60,85,104);p.ins(1,75,84,115,58);p.ins(2,89,64,90,40);p.ins(3,32,56,50,66);p.ins(4,46,96,95,56)
    ch=[(38,57,62,66,69),(35,57,62,66,71),(43,59,62,66,71),(45,57,61,64,69),(38,57,62,66,69),(42,57,61,66,69),(40,59,62,67,71),(45,55,59,62,69)]
    A=[(78,1.5),(76,.5),(74,1),(71,1),(74,3),(0,1),(71,1),(74,1),(76,1),(78,1),(76,4)];A2=[(81,1.5),(78,.5),(76,1),(78,1),(74,2),(71,2),(69,1),(71,1),(74,1),(76,1),(74,4)]
    B=[(83,2),(81,1),(78,1),(81,3),(78,1),(76,1),(78,1),(76,1),(74,1),(71,2),(69,2)]
    t=0
    for r,x in enumerate([None,A,A2,B,A2]):
        cs=ch[:4] if r%2==0 else ch[4:]
        for i,c in enumerate(cs):
            u=t+i*4;p.n(3,u,c[0],3.6,56)
            for k,q in enumerate((0,2,3,4,3,2,3,1)):p.n(0,u+k*.5,c[q]+(12 if q==0 else 0),1.8,54 if k==0 else 42)
            for q in c[1:4]:p.n(2,u,q,4.1,38)
        if x:p.mel(0 if r in(1,2) else 1,t,x,64 if r<3 else 52)
        if r in(2,4):
            for k in range(4):p.n(4,t+14+k*.25,(69,74,78,81)[k],2,40)
        t+=16
    return p,t
# ---------- 4. Bản Tết của đồng cỏ: đàn tranh, sáo, vẫn êm (Sol ngũ cung, 72) ----------
def tet():
    p=P(72,4);p.ins(0,107,54,95,96);p.ins(1,24,84,80,70);p.ins(2,89,64,90,42);p.ins(3,73,80,110,62);p.ins(4,0,60,90,70);p.ins(5,9,40,100,40)
    ch=[(43,59,62,67,71),(40,59,64,67,71),(36,60,64,67,72),(38,57,62,66,69)]
    A=[(74,1),(76,.5),(79,.5),(79,1.5),(76,.5),(74,1),(71,.5),(74,.5),(76,2),(79,1),(81,.5),(79,.5),(76,1),(74,1),(71,.5),(74,.5),(69,3)]
    A2=[(74,1),(76,.5),(79,.5),(79,1.5),(76,.5),(74,1),(71,.5),(74,.5),(76,2),(79,.5),(76,.5),(74,1),(71,.5),(74,.5),(69,1),(67,4)]
    B=[(83,1),(81,.5),(79,.5),(81,2),(79,1),(76,.5),(74,.5),(76,2),(74,.5),(76,.5),(79,1),(81,.5),(79,.5),(76,1),(74,4)]
    t=0
    for r,x in enumerate([None,A,A2,B,A2]):
        for i,c in enumerate(ch):
            u=t+i*4
            if x is A2 and i==3:c=ch[0]
            p.n(4,u,c[0],3.8,46)
            for k,q in enumerate((1,2,3,4,3,2)):p.n(1,u+1+k*.5,c[q],2,44)
            for q in c[1:4]:p.n(2,u,q,4.1,38)
        if x:p.mel(0,t,x,70)
        if r in(3,4):p.mel(3,t,x,46)
        if r==0:
            for k,q in enumerate((67,69,71,74,76,79,81,83)):p.n(0,t+12+k*.25,q,3,52)
        p.n(5,t,91,3,34);t+=16
    return p,t
# ---------- 5. Chiều bên hồ: đàn koto, sáo, chuông gió (La ngũ cung, 60) ----------
def ho():
    p=P(60,12);p.ins(0,107,50,100,92);p.ins(1,46,84,95,70);p.ins(2,89,64,90,46);p.ins(3,73,80,115,56);p.ins(4,14,40,110,34)
    ch=[(45,57,61,64,69),(42,57,61,64,66),(38,57,62,64,69),(40,59,64,66,71),(42,57,61,64,69),(38,54,57,62,66),(47,59,62,66,69),(40,56,59,64,68)]
    A=[(73,1.5),(76,.5),(78,2),(76,1),(73,1),(71,2),(69,1.5),(71,.5),(73,1),(76,1),(71,4)];A2=[(81,1.5),(78,.5),(76,2),(78,1),(76,1),(73,2),(71,1),(73,1),(71,1),(66,1),(69,4)]
    B=[(76,2),(78,1),(81,1),(83,2),(81,1),(78,1),(76,1.5),(73,.5),(76,2),(71,4)]
    t=0
    for r,x in enumerate([None,A,A2,B,A2]):
        cs=ch[:4] if r%2==0 else ch[4:]
        if x is A2:cs=[ch[2],ch[1],ch[3],ch[0]]
        for i,c in enumerate(cs):
            u=t+i*4
            for k,q in enumerate((0,1,2,3,4,3)):p.n(1,u+k*.5,c[q],3,46 if k==0 else 36)
            for q in c[1:4]:p.n(2,u,q,4.1,40)
            if i==0:p.n(4,u,81,4,34)
        if x:p.mel(0,t,x,66)
        if r in(3,4):p.mel(3,t,x,46)
        t+=16
    return p,t
# ---------- 6. Mưa nhẹ hiên nhà: piano một mình, đệm dây rất khẽ (Mi giáng, 58) ----------
def mua():
    p=P(58,21);p.ins(0,0,60,100,104);p.ins(2,48,64,95,40);p.ins(3,11,84,100,44)
    ch=[(39,55,58,62,65),(36,55,58,63,67),(44,56,60,63,67),(46,56,60,62,65),(43,55,58,62,65),(36,55,60,63,67),(41,56,60,63,68),(46,58,62,65,68)]
    A=[(0,.5),(70,.5),(74,1),(77,2),(75,1.5),(74,.5),(70,2),(0,.5),(72,.5),(75,1),(79,2),(77,4)];A2=[(0,.5),(70,.5),(74,1),(79,2),(77,1),(75,.5),(74,.5),(72,2),(74,1),(75,1),(72,1),(68,1),(70,4)]
    B=[(82,2),(80,1),(79,1),(77,2),(75,2),(74,1),(75,1),(77,1),(79,1),(74,4)]
    t=0
    for r,x in enumerate([None,A,A2,B,A]):
        cs=ch[:4] if r%2==0 else ch[4:]
        for i,c in enumerate(cs):
            u=t+i*4
            for k,q in enumerate((0,1,2,3,4,3,2,1)):p.n(0,u+k*.5,c[q],2.6,44 if k==0 else 32)
            for q in c[1:4]:p.n(2,u,q,4.1,34)
        if x:p.mel(0,t,x,60)
        if r==3:p.mel(3,t,x,36)
        t+=16
    return p,t
# ---------- 7. Nắng vườn cây: guitar vui nhẹ, huýt sáo, chuông (Đô, 88) ----------
def nang():
    p=P(88,31);p.ins(0,25,54,75,92);p.ins(1,78,80,105,46);p.ins(2,32,64,50,72);p.ins(3,9,90,100,44);p.ins(4,24,84,80,88)
    ch=[(36,60,64,67),(45,60,64,69),(41,60,65,69),(43,59,62,67),(36,60,64,67),(40,59,64,67),(41,60,65,69),(43,59,65,67)]
    A=[(76,1),(79,1),(76,.5),(74,.5),(72,1),(69,1),(72,1),(74,2),(77,1),(76,.5),(74,.5),(72,1),(69,1),(74,3),(0,1)];A2=[(76,1),(79,1),(81,1),(79,1),(76,1),(74,.5),(72,.5),(74,2),(69,1),(72,1),(76,1),(74,1),(72,4)]
    B=[(84,1.5),(83,.5),(81,1),(79,1),(76,3),(0,1),(81,1.5),(79,.5),(77,1),(76,1),(74,3),(0,1)]
    t=0
    for r,x in enumerate([None,A,A2,B,A,A2]):
        cs=(ch[:4] if r%2==0 else ch[4:])
        if x is A2:cs=[ch[0],ch[1],ch[3],ch[0]]
        for i,c in enumerate(cs):
            u=t+i*4;p.n(2,u,c[0],1.8,56);p.n(2,u+2,c[0]+(7 if c[0]<42 else -5),1.6,46)
            for k,b in enumerate((0,.5,1,1.5,2,2.5,3,3.5)):p.n(0,u+b,c[1+(0,2,1,2,0,2,1,2)[k]],1.1,50 if k%4==0 else 38)
        if x:p.mel(1 if r in(3,5) else 4,t,x,50 if r in(3,5) else 72)
        if r in(3,5):p.n(3,t,84,3,40);p.n(3,t+8,79,3,38)
        t+=16
    return p,t
def nhac(a):
    n,f=a;p,L=f();save(lp(p.wav(n,L),9000),n,rms=.085,br='112k')
# ---------- thiên nhiên ----------
rs=np.random.default_rng(1)
def loopnoise(sec,lo,hi):               # nhiễu lọc bằng FFT → tự khép vòng
    N=int(sec*SR);f=np.fft.rfftfreq(N,1/SR);S=np.exp(2j*np.pi*rs.random(len(f)))*np.exp(-(np.log((f+1)/np.sqrt(lo*hi))/np.log(hi/lo)*1.7)**2)/np.sqrt(f+20)
    x=np.fft.irfft(S,N);return x/x.std()
def chirp(kind):
    out=[]
    def sw(f0,f1,d,vib=0,vf=0):
        t=np.arange(int(d*SR))/SR;f=f0+(f1-f0)*t/d+vib*np.sin(2*np.pi*vf*t);x=np.sin(2*np.pi*np.cumsum(f)/SR);return x*np.sin(np.pi*t/d)**1.3
    g=lambda d:np.zeros(int(d*SR));u=rs.uniform
    if kind==0:
        for _ in range(rs.integers(2,5)):out+=[sw(u(3300,3700),u(2700,2950),.13),g(.09)]
    elif kind==1:
        for _ in range(rs.integers(4,8)):out+=[sw(4300,5200,.05),g(.045)]
    elif kind==2:out+=[sw(2500,3100,.2),g(.05),sw(3150,2300,.32,60,14)]
    else:out+=[sw(3000,3050,.35,190,22),g(.1),sw(3700,3300,.16)]
    return np.concatenate(out)
def birds(sec,num,amp=.2):
    N=int(sec*SR);b=np.zeros((N,2));
    for i in range(num):
        c=chirp(rs.integers(0,4))*amp*rs.uniform(.25,1);s=int((i+rs.uniform(0,.7))/num*N);pn=rs.uniform(.15,.85)
        for dl,g in((0,1),(.11,.28),(.23,.14),(.37,.07)):
            idx=(s+int(dl*SR)+np.arange(len(c)))%N;b[idx,0]+=c*g*(1-pn);b[idx,1]+=c*g*pn
    return b
def slow(sec,k,lo=.4):
    t=np.arange(int(sec*SR))/SR/sec*2*np.pi;x=sum(np.sin(t*q+rs.uniform(0,6))/q for q in range(1,k));x=(x-x.min())/(x.max()-x.min());return lo+(1-lo)*x
def st(x,y):return np.stack([x,y],1)
def wind(sec,a):return st(loopnoise(sec,180,900),loopnoise(sec,180,900))*a*slow(sec,5,.25)[:,None]
def stream(sec,a):
    N=int(sec*SR);x=st(loopnoise(sec,500,2600),loopnoise(sec,500,2600))*a*slow(sec,9,.75)[:,None]
    for _ in range(int(sec*9)):
        d=rs.uniform(.03,.09);t=np.arange(int(d*SR))/SR;f=rs.uniform(500,1500);c=np.sin(2*np.pi*(f*t+f*2*t*t))*np.sin(np.pi*t/d)**2*a*rs.uniform(.3,1.6);i=(rs.integers(N)+np.arange(len(c)))%N;pn=rs.random();x[i,0]+=c*(1-pn);x[i,1]+=c*pn
    return x
def cricket(sec,a):
    N=int(sec*SR);x=np.zeros((N,2));t=np.arange(N)/SR
    for f,per,pn,g in((4100,1.25,.25,1),(4500,sec/22,.8,.7),(3700,sec/13,.55,.4)):
        per=sec/round(sec/per);ph=t%per;env=np.zeros(N)
        for k in range(4):env+=np.exp(-((ph-.08-k*.055)/.012)**2)
        c=np.sin(2*np.pi*round(f*sec)/sec*t)*env*a*g*slow(sec,4,.3);x[:,0]+=c*(1-pn);x[:,1]+=c*pn
    return x
NA={'tn-dong':lambda:wind(36,.035)+birds(36,13),'tn-vuon':lambda:stream(36,.022)+birds(36,16,.16),'tn-lang':lambda:wind(36,.03)+birds(36,8,.14)+cricket(36,.012),'tn-dem':lambda:wind(36,.022)+cricket(36,.05)}
def mua_roi(sec,a):
    N=int(sec*SR);x=st(loopnoise(sec,900,7000),loopnoise(sec,900,7000))*a*slow(sec,5,.7)[:,None]
    for _ in range(int(sec*16)):
        d=rs.uniform(.015,.04);t=np.arange(int(d*SR))/SR;f=rs.uniform(1400,3600);c=np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*130)*a*rs.uniform(.6,3);i=(rs.integers(N)+np.arange(len(c)))%N;pn=rs.random();x[i,0]+=c*(1-pn);x[i,1]+=c*pn
    return x
NA['tn-mua']=lambda:mua_roi(36,.03)
# ---------- hiệu ứng ----------
def fx(name,parts,tail=3,rain=0,peak=.55):
    p=P(120);ch=0
    for prog,rev,vol,ns in parts:
        p.ins(ch,prog,64,rev,vol)
        for t,n,d,v in ns:p.n(ch,t,n,d,v,.004)
        ch+=1
    a=p.wav(name,None,tail)
    if rain:
        N=len(a);x=np.zeros(N)
        for i in range(26):
            d=.05;t=np.arange(int(d*SR))/SR;f=rs.uniform(1100,2300);c=np.sin(2*np.pi*(f*t+f*4*t*t))*np.exp(-t*70)*rain*rs.uniform(.3,1);s=int((.35+rs.random()*1.1)*SR);x[s:s+len(c)]+=c
        a=a+x[:,None]
    k=np.where(np.abs(a).max(1)>.002)[0];a=a[:k[-1]+1] if len(k) else a;a[-2000:]*=np.linspace(1,0,2000)[:,None];save(a,name,peak,'80k')
K,H,G,M,C,TR=108,46,9,12,8,107
FX={'s-tap':([(K,50,100,[(0,79,.6,60)])],2,0,.3),
's-pick':([(K,60,100,[(0,74,.5,64),(.18,79,.8,66)])],2,0,.36),
's-ok':([(K,70,110,[(0,67,1,80),(.22,71,1,82),(.44,74,1,86),(.66,79,2,92)]),(H,90,90,[(0,55,2,60),(.66,67,2,56)]),(G,100,60,[(.7,91,2,50)])],3,0,.55),
's-ok3':([(K,70,110,[(i*.16,n,1.4,82+i) for i,n in enumerate((67,71,74,79,83,86,91))]),(H,90,100,[(i*.12,n,2,58) for i,n in enumerate((43,50,55,59,62,67,71,74,79))]),(G,110,70,[(1.1,91,2,60),(1.35,95,2,56),(1.6,98,3,56)])],3,0,.6),
's-no':([(M,80,110,[(0,64,.6,64),(.42,59,1.2,58)]),(K,80,60,[(0,52,1,50)])],3,.10,.42),
's-end':([(14,90,80,[(0,67,3,56),(1.4,64,3,52),(2.8,60,4,56)]),(H,100,80,[(2.8,48,3,56),(2.95,55,3,50),(3.1,60,3,50)])],4,0,.5),
's-win':([(C,90,110,[(0,67,.6,80),(.5,71,.6,80),(1,74,.6,82),(1.5,79,1.4,90),(2.5,76,.6,84),(3,79,.6,86),(3.5,83,3,94)]),(H,90,100,[(i*.09+3.3,n,3,58) for i,n in enumerate((43,50,55,59,62,67,71,74,79,83,86,91))]),(48,100,64,[(0,55,2,50),(0,59,2,50),(2,60,1.5,50),(2,64,1.5,50),(3.5,55,3,54),(3.5,62,3,54),(3.5,71,3,54)])],4,0,.6),
's-oktet':([(TR,80,110,[(0,74,.8,84),(.2,76,.8,84),(.4,79,.8,88),(.6,81,.8,88),(.8,86,2.4,94)]),(G,100,70,[(.85,98,2,56)]),(H,90,80,[(0,55,2,56),(.8,67,2,54)])],3,0,.55)}
if __name__=='__main__':
    ch=set(sys.argv[2:])
    J=[(nhac,(n,f)) for n,f in(('n-dong',dong),('n-vuon',vuon),('n-lang',lang),('n-tet',tet),('n-ho',ho),('n-mua',mua),('n-nang',nang)) if not ch or n in ch]+[(lambda k:save(NA[k](),k,rms=.03,br='80k'),k) for k in NA if not ch or k in ch]+[(lambda k:fx(k,*FX[k]),k) for k in FX if not ch or k in ch]
    for f,a in J:f(a)
