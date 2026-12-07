"""Bỏ tên học sinh / danh sách lớp cài sẵn ở các bài còn lại → dùng cổng vào bài của pu-kit."""
import re, glob, os
from bridge import read, write, add_bridge, sub, path

def R(fb):  # danh sách lớp lấy từ lần nhập gần nhất ở cổng vào bài
    return "(function(){try{var r=JSON.parse(localStorage.getItem('pu-roster')||'[]');if(r&&r.length)return r.slice()}catch(e){}return %s})()" % fb
K = "const d=e.detail,K=d.mode==='group'?'Cả lớp':d.name,L=d.mode==='group'&&d.roster.length?d.roster.slice():[d.name];"
def B(lid, code):
    s = read(lid); s = add_bridge(s, "document.addEventListener('pu:ready',e=>{" + K + "try{" + code + "}catch(x){console.warn('cầu nối',x)}});"); write(lid, s)
def S(lid, pairs, need=True):
    s = read(lid)
    for a, b in pairs: s = sub(s, a, b, count=-1 if False else 99, need=need)
    write(lid, s)
ids = {os.path.basename(p)[:4]: os.path.basename(p).replace('.html', '') for p in glob.glob(os.path.join(os.path.dirname(__file__), '..', 'bai', '*'))}
I = lambda k: ids[k]

# 1. câu bài tập dùng tên bạn → tên chung
S(I('7Hvu'), [("'Minh Quân ___ play games in class.", "'Nam ___ play games in class.")])
S(I('KRcg'), [("'Minh Quân ___ play games in class.", "'Nam ___ play games in class.")])
S(I('Bjvx'), [("'___ Minh Quân go to school by bike?'", "'___ Nam go to school by bike?'")])

# 2. danh sách lớp cài sẵn → danh sách cô nhập ở cổng
for k in ['C1BB', 'NP1d', 'U3bb', 'UCpe', 'PZdF', 'MUyc', 'Nt5u']:
    s = read(I(k)); s2 = re.sub(r"""\[(["'])Nguyễn Hoàng Long\1.*?\]""", R("['Cục Dàng']"), s, count=1, flags=re.S)
    assert s2 != s, k; write(I(k), s2)
for k in ['DTZM', 'QaBR']:
    s = read(I(k)); s2 = re.sub(r'\["Quỳnh Anh","Minh Khoa".*?\]', R("['Cục Dàng']"), s, count=1, flags=re.S)
    assert s2 != s, k; write(I(k), s2)
GEN = "['Nam','Lan','Minh','Hoa','Tú','Mai','Bình','An','Linh','Huy','Vy','Khoa','Ngọc','Đức']"
s = read(I('NRKF'))
m = re.search(r"const CAST=(\[.*?\]);", s)
s = s.replace(m.group(0), "const CAST0=%s;const CAST=%s;const NM=a=>{const i=CAST0.indexOf(a);return i<0||!CAST.length?a:CAST[i%%CAST.length]};" % (m.group(1), R(GEN)))
s = sub(s, "`<span class=\"nm\">${a}${b||''}</span>`", "`<span class=\"nm\">${NM(a)}${b||''}</span>`")
s = s.replace('<html', '<html data-noswap="1"', 1)
write(I('NRKF'), s)

# 3. cầu nối
B(I('DTZM'), "const t=document.getElementById('names');t.value=L.join('\\n');t.dispatchEvent(new Event('input',{bubbles:true}));try{buildN()}catch(x){}")
B(I('Nt5u'), "CLASS.length=0;L.forEach(n=>CLASS.push(n));CLASS.forEach(n=>{if(!S.scores[n])S.scores[n]={pts:0,ok:0,bad:0,calls:0}});S.sBag=[];S.absent=S.absent.filter(n=>CLASS.includes(n));save();renderList()")
B(I('MUyc'), "CLASS.length=0;L.forEach(n=>CLASS.push(n));who.innerHTML=`<option value=\"\">Bản trống (không tên)</option>`+CLASS.map((n,i)=>`<option value=\"${i}\">${i+1}. ${n}</option>`).join('');try{setView(view)}catch(x){}")
B(I('NRKF'), "if(d.mode==='group'&&d.roster.length){CLASS_=0;CAST.length=0;d.roster.forEach(n=>CAST.push(n));try{build()}catch(x){}try{setView(view)}catch(x){}}".replace('CLASS_=0;', ''))
B(I('QYVv'), "const bs=[...document.querySelectorAll('.stu button')];bs.slice(1).forEach(b=>b.remove());const b=bs[0];if(b){b.dataset.name=K;b.querySelector('.nm').textContent=K;const l=b.querySelector('.ls');if(l)l.dataset.last=K;b.click()}")
B(I('VGAZ'), "const s=document.getElementById('stu');s.innerHTML='<option value=\"\">— Chọn tên —</option>';const o=document.createElement('option');o.value=o.textContent=K;s.append(o);s.value=K;const g=document.getElementById('go');g.disabled=false;g.click();const w=document.getElementById('swap');if(w)w.style.display='none'")
B(I('Bqtj'), "LESSON.students=[K];renderStart();const b=document.querySelector('#stubtns button');if(b)b.click()")
B(I('BfCg'), "store.students=[K];store.cur=K;save();try{paint()}catch(x){}try{showResult()}catch(x){}")
B(I('VL7g'), "STUDENTS.length=0;STUDENTS.push({id:'pu_'+K.replace(/\\W+/g,'_'),name:K,emoji:'🎄',color:'#D7263D'});setStudent(STUDENTS[0].id);document.getElementById('pick').classList.remove('show');const w=document.getElementById('switchBtn');if(w)w.style.display='none'")
B(I('M82g'), "STU=L.map(n=>({n,p:0,c:0}));ACT=0;saveStu();renderStu();const c=document.getElementById('cls1');const cd=c&&c.closest('.card');if(cd)cd.style.display='none'")
B(I('BbQj'), "S.names=L;S.absent=[];setCur(L[0])")

# 4. chữ cố định
S(I('BbQj'), [("S.cur||'An Tường'", "S.cur||'Cục Dàng'"), ("names:['An Tường'],absent:[],cur:'An Tường'", "names:['Cục Dàng'],absent:[],cur:'Cục Dàng'")])
S(I('M82g'), [("{n:'An Tường',p:0,c:0}", "{n:'Cục Dàng',p:0,c:0}")])
S(I('VL7g'), [("So kè hai bạn · Mỹ Hương vs Gia Hân", "So kè kết quả")])
S(I('J2fA'), [('"name": "Mỹ Hương"', '"name": "Đề A"'), ('"name": "Gia Hân"', '"name": "Đề B"')])
for k in ['8eS4', '3HfN', 'C8x4']: S(I(k), [("lớp 9 (và Quỳnh Anh)", "lớp 9")], need=False)

# 5. tiêu đề <title>: bỏ tên riêng
NAMES = ['Mỹ Hương & Gia Hân', 'Phạm Quỳnh Anh', 'Minh Quân', 'An Tường', 'Kỳ Phương', 'Mỹ Hương', 'Gia Hân', 'Quỳnh Anh']
for p in glob.glob(os.path.join(os.path.dirname(__file__), '..', 'bai', '*.html')) + glob.glob(os.path.join(os.path.dirname(__file__), '..', 'bai', '*', 'index.html')):
    s = open(p, encoding='utf-8').read()
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    if not m: continue
    t = m.group(1); t0 = t
    for n in NAMES:
        t = re.sub(r'\s*\((%s)\)' % re.escape(n), '', t)
        t = re.sub(r'\s*(?:[–\-·]|cho)\s*%s\s*$' % re.escape(n), '', t)
        t = re.sub(r'^%s\s*(?:[–\-·])\s*' % re.escape(n), '', t)
        t = re.sub(r'\s+%s\s*$' % re.escape(n), '', t)
    if t != t0:
        s = s.replace(m.group(0), '<title>' + t.strip() + '</title>', 1); open(p, 'w', encoding='utf-8').write(s); print('title:', t0, '→', t.strip())
