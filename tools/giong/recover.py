import re,os,sys,json,html,itertools
def hsh(t):
    h=5381
    for c in t: h=((h*33)^ord(c))&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';s=''
    while True:
        s=d[h%36]+s;h//=36
        if h==0:break
    return s
STR=re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\]|\\.)*)`',re.S)
def unesc(s):
    try: return json.loads('"'+s.replace('"','\\"').replace("\\'","'")+'"')
    except Exception: return s
def pieces(s):
    out={s}
    s2=re.sub(r'<[^>]+>',' ',s); out.add(s2)
    s3=re.sub(r'<[^>]+>','',s); out.add(s3)
    for x in (s,s2,s3):
        out.add(html.unescape(x))
        # markup [[w|k]] -> w ; {{x}}
        out.add(re.sub(r'\[\[([^|\]]+)\|[^\]]*\]\]',r'\1',x))
        for m in re.findall(r'\{\{(.+?)\}\}',x): out.add(m)
        out.add(re.sub(r'\{\{(.+?)\}\}',r'\1',x))
        for m in re.findall(r'\[\[([^|\]]+)',x): out.add(m)
        for p in re.split(r'\s*(?:\||/|\n|<br\s*/?>)\s*',x): out.add(p)
        for p in re.split(r'(?<=[.!?])\s+',x): out.add(p)
        for p in re.split(r'\s*[;→=]\s*',x): out.add(p)
        out.add(re.sub(r'^\s*\d+[.)]\s*','',x))
        out.add(re.sub(r'\([^)]*\)','',x))
        out.add(x.replace('_',' ').replace('…',' '))
        out.add(re.sub(r'_+','...',x)); out.add(re.sub(r'_+','blank',x)); out.add(re.sub(r'_+','',x))
    return out
def norms(t):
    r=set()
    for a in {t, t.replace('’',"'").replace('‘',"'"), t.replace("'",'’')}:
        for b in {a, re.sub(r'\s+',' ',a).strip(), re.sub(r'\s+',' ',a.replace('…',' ')).strip(),
                  re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',a)).strip()}:
            r.add(b); r.add(b.strip(' .')); r.add(b.lower())
            c=re.sub(r'\b([A-Z](?:-[A-Z])+)\b',lambda m:', '.join(m.group(0).split('-')),b); r.add(c)
            r.add(re.sub(r'\bsb\b','somebody',re.sub(r'\bsth\b','something',b)))
    return r
def recover(folder,want):
    found={}
    files=[os.path.join(dp,f) for dp,_,fs in os.walk(folder) for f in fs if f.endswith(('.js','.html')) and f!='audio.js' and 'three' not in f]
    for f in files:
        s=open(f,encoding='utf-8',errors='ignore').read()
        cands=set()
        for m in STR.finditer(s):
            raw=next(g for g in m.groups() if g is not None)
            if len(raw)>4000 or not re.search('[A-Za-z]',raw):continue
            cands.add(unesc(raw)); cands.add(raw)
        cands|=set(re.findall(r'>([^<>]{1,400})<',s))
        for c in cands:
            for p in pieces(c):
                for n in norms(p):
                    h=hsh(n)
                    if h in want and h not in found: found[h]=n
    return found
if __name__=='__main__':
    tot=0;ok=0;res={}
    for lid in sys.argv[1:]:
        F=f'/home/user/ms-pu-classroom/bai/{lid}' if not lid.startswith('/') else lid
        A=open(F+'/audio.js').read(); want=set(json.loads(A[A.index('['):A.rindex(']')+1]))
        fd=recover(F,want); res[lid]=fd
        print(lid,len(fd),'/',len(want),flush=True); tot+=len(want);ok+=len(fd)
    print('TOTAL',ok,tot)
    json.dump(res,open('/tmp/rv/recovered.json','w'),ensure_ascii=False)
