"""Nối các bài Test (mẫu data.js + app.js) vào pu-kit."""
import re, sys, os
def patch(folder, lid, label):
    d = os.path.join('/home/claude/ms-pu-classroom/bai', folder)
    # data.js: bỏ tên cài sẵn
    p = os.path.join(d, 'data.js'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'const CLASS_DEFAULT=\[[^\]]*\];', "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[];", s, count=1)
    s = re.sub(r'const SOLO_NAME="[^"]*";', "const SOLO_NAME=(window.PU_MODE==='solo'&&window.PU_STUDENT)?window.PU_STUDENT:((window.PU_CONFIG&&window.PU_CONFIG.defaultName)||'Cục Dàng');", s, count=1)
    open(p, 'w', encoding='utf-8').write(s)
    # app.js
    p = os.path.join(d, 'app.js'); s = open(p, encoding='utf-8').read(); n0 = len(s)
    rep = [
      (re.compile(r"let MODE=null;try\{MODE=localStorage\.getItem\(BASE\+'-mode'\)\}catch\(e\)\{\}"), "let MODE=window.PU_MODE==='group'?'group':'solo';"),
      (re.compile(r"const FIRST=MODE!=='solo'&&MODE!=='group';if\(FIRST\)MODE='group';"), "const FIRST=false;"),
      (re.compile(r"function loadMode\(m\)\{MODE=m;KEY=BASE\+'-'\+m;"), "function loadMode(m){MODE=m;KEY=BASE+'-'+m+(m==='solo'?'-'+SOLO_NAME:'');"),
      (re.compile(r"const clsName=\(\)=>MODE==='solo'\?SOLO_NAME:'[^']*';"), "const clsName=()=>MODE==='solo'?SOLO_NAME:'cả lớp';"),
      (re.compile(r"function updMode\(\)\{[^\n]*\}"), "function updMode(){const b=$('#modeBtn');if(b)b.textContent=MODE==='solo'?'👩‍🎓 '+SOLO_NAME:'👥 Cả lớp'}"),
      (re.compile(r"function openMode\(\)\{.*?\$\('#ov'\)\.classList\.remove\('hidden'\);sfx\('pick'\)\}", re.S), "function openMode(){try{localStorage.removeItem('pu-name')}catch(e){}location.reload()}"),
      (re.compile(r"\$\{MODE==='solo'\?'lớp 1 bạn':'[^']*'\}"), "${MODE==='solo'?'lớp 1 bạn':'cả lớp'}"),
    ]
    for rx, new in rep:
        s, k = rx.subn(lambda m: new, s, count=1)
        if not k: print('  ! không khớp:', rx.pattern[:60])
    # ghi lại danh sách lớp khi cô sửa trong bảng điểm
    s = s.replace("function save(){S.upd=Date.now();", "function save(){S.upd=Date.now();if(MODE==='group'&&window.PU&&PU.saveRoster)PU.saveRoster(S.cls);", 1)
    # cả lớp: luôn lấy danh sách mới nhất từ cổng hỏi tên
    s = s.replace("loadMode(MODE);", "loadMode(MODE);if(MODE==='group'&&window.PU_ROSTER&&window.PU_ROSTER.length){S.cls=window.PU_ROSTER.slice()}", 1)
    # điểm để nộp bài
    s = s.rstrip()
    assert s.endswith('}'), 'app.js không kết thúc bằng }'
    s = s[:-1] + """
/* ===== nối với Ms.Uyên (Pu) Classroom: cho nút Nộp bài biết điểm ===== */
window.PU_GETSCORE=()=>{let dung=0,lam=0,tong=0;SECS.forEach(s=>s.items.forEach(it=>{tong++;if(S.res[it.id]!=null){lam++;if(S.res[it.id])dung++}}));
  return{dung,tong,chua:tong-lam,lop:MODE==='group'?Object.assign({},S.pts):null}};
}
"""
    open(p, 'w', encoding='utf-8').write(s)
    # index.html: nạp qua pu-kit
    p = os.path.join(d, 'index.html'); s = open(p, encoding='utf-8').read()
    s2 = re.sub(r'<script src="data\.js"></script>\s*<script src="app\.js"></script>',
                f'<script src="../../pu-kit.js?v=1229" data-id="{lid}" data-load="data.js,app.js" data-tools="board"></script>', s, count=1)
    if s2 == s: print('  ! index.html không đổi')
    s2 = s2.replace('title="Đổi lớp: Quỳnh Anh / lớp 9 đông">👥 Lớp 9', 'title="Đổi học sinh / chế độ">👥 Cả lớp')
    open(p, 'w', encoding='utf-8').write(s2)
    print('ok', folder, n0, '->', len(s))

if __name__ == '__main__':
    for f in sys.argv[1:]:
        patch(f, f, '')
