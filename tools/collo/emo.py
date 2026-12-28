# Giọng hội thoại có cảm xúc: giữ màu giọng Heart/Bella (128 số đầu của vector giọng), mượn nhịp điệu của giọng khác (128 số sau),
# rồi chỉnh thêm cao độ bằng Praat. Mỗi câu nhỏ có cảm xúc riêng (`em` trong uNN.js).
# Chị duyệt 28/12: mức lv=0 (chỉ mượn nhịp điệu, không chỉnh cao độ). Chị thấy Zoe/Bella còn hơi giả, có giọng hợp hơn thì đề xuất. pip install praat-parselmouth
import os,numpy as np,parselmouth as pm
from parselmouth.praat import call
kk=os.path.expanduser('~/kk');SR=24000;V={'h':'af_heart','b':'af_bella'}
# cảm xúc: (giọng cho mượn nhịp điệu, tốc độ, nâng cao độ [nửa cung], nhân độ lên xuống, lên giọng cuối câu [nửa cung], độ to [dB])
E={'joy':('af_sarah',1.04,1.6,1.22,0,1),'cheer':('af_jessica',1.03,2.4,1.28,0,2),'wow':('bf_alice',1.1,1.6,1.2,4,2),
   'ask':('af_sarah',1.0,.8,1.15,5,0),'wh':('af_jessica',1.0,.8,1.15,1.5,0),'worry':('af_sky',.93,-.4,1.05,0,-1.5),
   'sad':('af_nova',.98,-1.4,.85,-1,-2.5),'warm':('af_heart',.96,.2,1.15,0,0),'calm':('af_heart',.97,0,1.1,0,0),'tease':('af_sarah',.97,.8,1.25,0,0)}
K=None
def load():
    global K
    if K is None:
        from kokoro_onnx import Kokoro
        K=Kokoro(kk+'/kokoro-v1.0.onnx',kk+'/voices-v1.0.bin')
    return K
def trim(x,pad=.02):
    w=240;e=np.array([np.abs(x[i:i+w]).max() for i in range(0,len(x),w)]);i=np.where(e>.012)[0]
    return x[max(0,int(i[0]*w-pad*SR)):int((i[-1]+1)*w+pad*SR)] if len(i) else x
def shape(x,lift,rng,rise,lv=1.):
    s=pm.Sound(x.astype(float),SR);m=call(s,'To Manipulation',.01,110,600);T=call(m,'Extract pitch tier');n=int(call(T,'Get number of points'))
    if n<4:return x
    P=[(call(T,'Get time from index',i),call(T,'Get value at index',i)) for i in range(1,n+1)];med=np.median([p[1] for p in P]);end=P[-1][0];L=min(.32,end*.4)
    N=call('Create PitchTier','p',0,s.duration)
    for t,f in P:
        q=12*np.log2(f/med);q=q*(1+(rng-1)*lv)+lift*lv
        if rise and t>end-L:q+=rise*lv*((t-(end-L))/L)**1.3
        call(N,'Add point',t,float(np.clip(med*2**(q/12),115,520)))
    call([N,m],'Replace pitch tier');return call(m,'Get resynthesis (overlap-add)').values[0]
def sent(t,v,em,sp=1.,lv=1.):
    k=load();p,s,lift,rng,rise,db=E[em];M=k.get_voice_style(V[v]).copy();M[...,128:]=k.get_voice_style(p)[...,128:]
    # giọng Nicole/Nova… đọc chậm hơn hẳn → kéo về đúng độ dài của giọng gốc rồi mới nhân tốc độ
    a=trim(k.create(t,voice=V[v],speed=1,lang='en-us')[0]);b=trim(k.create(t,voice=M,speed=1,lang='en-us')[0])
    z=float(np.clip(len(b)/len(a)*s*sp,.75,1.45));b=trim(k.create(t,voice=M,speed=z,lang='en-us')[0])
    b=shape(b,lift,rng,rise,lv) if lv else b
    r=np.sqrt(np.mean(b**2)) or 1;return b*(.09/r)*10**(db*max(lv,.5)/20)
def line(segs,v,lv=1.):
    o=[np.zeros(int(.04*SR))]
    for i,(t,em,gap) in enumerate(segs):o+=[sent(t,v,em,1.,lv),np.zeros(int(gap*SR))]
    return np.concatenate(o+[np.zeros(int(.08*SR))]).astype('float32')
