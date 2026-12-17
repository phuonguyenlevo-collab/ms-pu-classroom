import re,sys,os,json,html
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from recover import STR,unesc
VI=re.compile('[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]',re.I)
CODE=re.compile(r'[{}=;$\\]|=>|\(\)|^\s*[#.]?[a-z-]+:|^[a-z]+[A-Z]\w*$|^[\w-]+$(?<=-)|https?:|\.(js|png|svg|mp3|html|css|jpg)\b|^#[0-9a-f]{3,8}$|px\b|rgba?\(')
def key(t):
    t=re.sub(r'<[^>]+>',' ',t); t=html.unescape(t).replace('’',"'").replace('‘',"'").lower()
    t=re.sub(r"[^a-z0-9']+",' ',t)
    return re.sub(r'\s+',' ',t).strip(" '")
def good(c,src=''):
    c=c.strip()
    if re.match(r'^[#.\[:@]',c) or re.search(r'[a-z],[.#a-z]',c) or '"' in c or '@@' in c or c.lower() in ('preconnect','stylesheet','anonymous','viewport','utf-8','button','submit','hidden','text','number','click','input','change','keydown','smooth','nearest','center','none','block','flex','auto','div','span','true','false','null','undefined','nan','http','https','mousedown','pointerdown','touchstart','resize','scroll','ended') or c in ('TRUE','FALSE','null','true','false','undefined','NaN'): return False
    if re.fullmatch(r'[A-Za-z]+',c) and src and (re.search(r'[.]'+c+r'\b|\b'+c+r'\s*\(|\b'+c+r'\s*[:=](?!=)|\b(?:let|const|var|function)\s+'+c+r'\b|data-'+c+r'\b|class=["\'][^"\']*\b'+c+r'\b|\$\(["\'][^"\']*'+c,src) or (len(c)<=3 and c.lower()==c and c not in ('a','an','i','cat','dog','pen','box','sun','hat','car','bus','cup','egg','bag','bed','red','big','yes','no'))): return False
    if re.search('[ɪəʊɒɜːˈˌʃʒθðŋæʌɑɔɡ]',c): return False
    tk=c.split()
    if src and all(re.fullmatch(r'[a-z][a-z0-9-]*',x) for x in tk) and len(tk)>1 and all(re.search(r'\.'+re.escape(x)+r'\b',src) for x in tk): return False
    if not c or len(c)>1500 or VI.search(c) or CODE.search(c): return False
    t=re.sub(r'<[^>]+>','',c)
    if not re.search(r'[A-Za-z]{2,}',t) and not re.fullmatch(r'[A-Za-z]',t.strip()): return False
    letters=sum(ch.isalpha() for ch in t)
    return letters>=max(1,len(t)*0.5)
def cands(files):
    out={}
    for f in files:
        s=open(f,encoding='utf-8',errors='ignore').read()
        cs=set()
        for m in STR.finditer(s):
            raw=next(g for g in m.groups() if g is not None)
            if len(raw)>3000:continue
            u=unesc(raw); cs.add(u)
            for p in re.split(r'\s*(?:\||\n|<br\s*/?>)\s*',u): cs.add(p)
        cs|=set(re.findall(r'>([^<>]{1,400})<',s))
        for c in cs:
            c=html.unescape(re.sub(r'<[^>]+>','',c)).strip()
            if good(c,s):
                k=key(c)
                if k and k not in out: out[k]=c
    return out
if __name__=='__main__':
    for p in sys.argv[1:]:
        fs=[p] if p.endswith('.html') else [os.path.join(d,f) for d,_,F in os.walk(p) for f in F if f.endswith(('.js','.html'))]
        o=cands(fs); print(p,len(o))
