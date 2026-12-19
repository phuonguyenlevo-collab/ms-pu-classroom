import re,json
P=open('/tmp/u7/paras.txt').read().split('\n')
def cl(s):
    s=re.sub(r'\*\*\[([^\]]*)\]\{\.underline\}\*\*',r'<u>\1</u>',s)
    s=re.sub(r'\[([^\]]*)\]\{\.underline\}',r'<u>\1</u>',s)
    s=s.replace('**','').replace('\\','').replace('&nbsp;',' ')
    s=s.replace('--','–')
    return s.strip()
EX={};cur=None
for p in P:
    m=re.match(r'\*\*Exercise (\d+)',p)
    if m: cur=int(m.group(1));EX[cur]=[];continue
    if cur and p.strip(): EX[cur].append(p)
def mcq(paras):
    items=[];stem=[];opts=[];ans=None
    for p in paras:
        c=cl(p)
        c2=re.sub(r'^\d+:\s*','',c)
        isopt=re.match(r'^\[?[A-D]\.',c2) is not None
        if not isopt:
            if opts: # unfinished?
                pass
            stem.append(c);continue
        # split marks
        marked=re.findall(r'\[([A-D])\.',c2)
        t=re.sub(r'\[([A-D]\.[^\]]*)\]\{\.mark\}',r'\1',c2)
        t=re.sub(r'\{\.mark\}','',t)
        parts=re.split(r'(?:^|\s)([A-D])\.\s',' '+t)
        for i in range(1,len(parts),2):
            opts.append((parts[i],parts[i+1].strip()))
        if marked: ans='ABCD'.index(marked[0])
        if len(opts)>=4:
            items.append({'stem':stem,'o':[o for _,o in opts[:4]],'a':ans});stem=[];opts=[];ans=None
    return items,stem
out={}
for k in (1,2,3,6,7,9,10,12,13,14,18,20,21,22):
    it,rest=mcq(EX[k]);out[k]=it
    print(k,len(it),[i['a'] for i in it].count(None))
json.dump(out,open('/tmp/u7w/mcq.json','w'),ensure_ascii=False,indent=0)
json.dump({k:[cl(p) for p in v] for k,v in EX.items()},open('/tmp/u7w/ex.json','w'),ensure_ascii=False,indent=0)
