import re,glob,os
from bridge import add_bridge
M='/* ===== cầu nối Ms.Uyên (Pu) Classroom ===== */'
for f in glob.glob('../bai/*.html')+glob.glob('../bai/*/index.html'):
    s=open(f,encoding='utf-8').read()
    if M not in s:continue
    code=re.search(re.escape(M)+r'\n(.*?)\n/\* ===== hết cầu nối ===== \*/',s,re.S).group(1)
    s0=re.sub(r'\n?'+re.escape(M)+r'.*?/\* ===== hết cầu nối ===== \*/\n?','',s,flags=re.S)
    s1=add_bridge(s0,code)
    if s1!=s:open(f,'w',encoding='utf-8').write(s1);print('moved',os.path.basename(f) if not f.endswith('index.html') else f)
