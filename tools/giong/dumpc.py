import sys,json,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from recover import STR,unesc,pieces
F=sys.argv[1]
files=[os.path.join(d,f) for d,_,fs in os.walk(F) for f in fs if f.endswith(('.js','.html')) and f!='audio.js' and 'three' not in f]
C=set()
for f in files:
    s=open(f,encoding='utf-8',errors='ignore').read()
    for m in STR.finditer(s):
        raw=next(g for g in m.groups() if g is not None)
        if len(raw)>6000 or not re.search('[A-Za-z]',raw):continue
        for x in (unesc(raw),raw):
            C|=pieces(x)
    C|=set(re.findall(r'>([^<>]{1,400})<',s))
json.dump(sorted(C),open(sys.argv[2],'w'),ensure_ascii=False)
print(len(C))
