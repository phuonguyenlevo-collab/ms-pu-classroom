# Sinh ielts/shadow-ipa.js: phiên âm Mỹ cho ~25.000 từ thông dụng (CMU Pronouncing Dictionary → IPA).
import cmudict,re
from wordfreq import top_n_list
V={'AA':'ɑː','AE':'æ','AO':'ɔː','AW':'aʊ','AY':'aɪ','EH':'e','EY':'eɪ','IH':'ɪ','IY':'iː','OW':'oʊ','OY':'ɔɪ','UH':'ʊ','UW':'uː'}
C={'B':'b','CH':'tʃ','D':'d','DH':'ð','F':'f','G':'ɡ','HH':'h','JH':'dʒ','K':'k','L':'l','M':'m','N':'n','NG':'ŋ','P':'p','R':'r','S':'s','SH':'ʃ','T':'t','TH':'θ','V':'v','W':'w','Y':'j','Z':'z','ZH':'ʒ'}
ON={'pr','pl','br','bl','tr','dr','kr','kl','ɡr','ɡl','fr','fl','θr','ʃr','sp','st','sk','sm','sn','sw','sl','tw','kw','dw','pj','bj','kj','fj','mj','vj','hj','spr','str','skr','spl','skw'}
def ipa(ph):
    o=[]
    for p in ph:
        b,s=p.rstrip('012'),p[-1] if p[-1].isdigit() else None
        if s is None:o.append((C[b],None));continue
        if b=='AH':x='ʌ' if s!='0' else 'ə'
        elif b=='ER':x='ɜːr' if s!='0' else 'ər'
        elif b=='IY' and s=='0':x='i'
        else:x=V[b]
        o.append((x,s))
    y=[i for i,(_,q) in enumerate(o) if q is not None]
    for a,b in zip(y,y[1:]):  # bỏ trọng âm phụ đứng sát trọng âm chính
        if o[a][1]=='1' and o[b][1]=='2':o[b]=(o[b][0],'0')
        if o[a][1]=='2' and o[b][1]=='1':o[a]=(o[a][0],'0')
    n=sum(1 for _,s in o if s is not None);r=[x for x,_ in o];marks={}
    prev=-1
    for i,(x,s) in enumerate(o):
        if s is None:continue
        if s in '12' and n>1:
            j=i
            if prev<0:j=0
            else:
                cs=list(range(prev+1,i))
                for k in range(len(cs)):
                    t=''.join(r[c] for c in cs[k:])
                    if len(cs)-k==1 and t!='ŋ' or t in ON:j=cs[k];break
            marks[j]='ˈ' if s=='1' else 'ˌ'
        prev=i
    return ''.join(marks.get(i,'')+x for i,x in enumerate(r))
D=cmudict.dict();out=[]
for w in top_n_list('en',40000):
    if re.fullmatch(r"[a-z]+(?:'[a-z]+)?",w) and w in D and len(out)<25000:out.append(w+' '+(re.sub('əst$','ɪst',ipa(D[w][0])) if w.endswith('ist') else ipa(D[w][0])))
WEAK={'a':'ə','the':'ðə','to':'tuː','of':'əv','and':'ænd','i':'aɪ'}
out=[l if l.split()[0] not in WEAK else l.split()[0]+' '+WEAK[l.split()[0]] for l in out]
open('ielts/shadow-ipa.js','w').write('window.SHADOW_IPA=`'+'\n'.join(sorted(out))+'`;\n')
print(len(out))
