"""Đổi trang trí Noel trong các bài sang Tết mai vàng (25/12/2026). Chạy: python3 tools/theme_tet.py
- Màu: bảng Marshmallow/Ribbon/Garland cũ -> bảng mai vàng (PAL). Chữ Mountains of Christmas -> Paytone One.
- Đồng hồ cây thông (treeSVG) -> cây mai TET.tree(); xe trượt ông già Noel -> chú dê; tuyết -> hoa mai.
- Âm đúng/sai/combo/hết giờ -> PU.sfx (tet.js). Không đụng tới nội dung học (chữ Christmas trong câu hỏi, từ vựng).
Chạy lại nhiều lần không sao: chỗ đã đổi thì bỏ qua."""
import re, glob, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
P={'#3a1806':'#4a1407','#562400':'#5a1a0a','#8f0500':'#c8161d','#650300':'#8f0c12','#f7e3de':'#ffe6da','#ecc4bd':'#ffc9b5','#fffbe9':'#fff3c4','#ffecc5':'#ffdf7a','#fff4dc':'#fff8de','#f0d6ad':'#f6cd62','#c8913a':'#e39a00','#9c5a1f':'#86543a','#044529':'#2f7a34','#02301c':'#1f5a26','#e4efe7':'#e6f4d4','#c8ddcf':'#c5e3a0'}
t=lambda h:tuple(int(h[i:i+2],16) for i in(1,3,5))
RG={t(a):t(b) for a,b in P.items()}
def pal(s):
    s=re.sub(r'#[0-9a-fA-F]{6}',lambda m:P.get(m[0].lower(),m[0]),s)
    def f(m):
        n=RG.get(tuple(int(x) for x in m.group(2,3,4)))
        return m[0] if not n else '%s(%d,%d,%d'%((m[1],)+n)
    return re.sub(r'(rgba?)\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})',f,s)
def font(s):
    s=s.replace('Mountains+of+Christmas:wght@400;700','Paytone+One').replace('Mountains+of+Christmas:wght@700','Paytone+One').replace('Mountains+of+Christmas','Paytone+One')
    s=re.sub(r'font:\s*(?:italic )?\d00 ([^;"\'}]*?)(["\']?)Mountains of Christmas',r'font:400 \1\2Paytone One',s)
    s=re.sub(r'font-family:\s*(["\'])Mountains of Christmas\1',r'font-weight:400;font-family:\1Paytone One\1',s)
    return s.replace('Mountains of Christmas','Paytone One')
SKIP = ('-world/', 'nen-tang/', 'bat-coc/')
DRAW = ('figs.js', 'clips.js', 'phys.js', 'graph.js', 'f3d.js', 'p3d.js', 'art.js', 'scenes.js', 'data.js', 'data1.js', 'more.js', 'vi.js', 'audio.js')
ROOT_ONLY = ('Gnj4X2', 'VL7gFf', 'Bqtj9J', 'VjiZBT', 'movers-sm', 'starters-gr')
HOA = '<svg class="tt-e" aria-hidden="true"><use href="#tt-mai"/></svg>'
DE = '<svg aria-hidden="true" style="width:1.5em;height:1.9em;display:block"><use href="#tt-de"/></svg>'
GUARD = "const T0={ok:'ok',bad:'no',combo:'win',jingle:'end',sel:'tap',tap:'tap',start:'pick',pick:'pick',warn:'warn'}[k];if(T0&&window.PU&&PU.sfx){PU.sfx(T0);return}"

def test_app(s):
    """khung bài Test / đề cương / Unit (treeSVG + sfx tự viết)"""
    a = s.index('function treeSVG(){'); b = s.index('</svg>`}', a) + 8
    s = s[:a] + 'function treeSVG(){return window.TET?TET.tree(NL):\'<svg class="tree"><g id="glow"></g></svg>\'}' + s[b:]
    s = re.sub(r'let LIGHTS=null;', '', s)
    s, n = re.subn(r"const on=Math\.min\(NL,[^;]*\);\$\$\('\.lt'\)\.forEach\(\(c,i\)=>\{.*?\}\);", "const on=left===0?NL:Math.min(NL,Math.floor(NL*done));$$('.lt').forEach((c,i)=>c.classList.toggle('on',i<on));", s)
    assert n == 1, 'tickUI'
    s = re.sub(r'(function sfx\(k\)\{if\(!S\.snd\)return;)try', lambda m: m[1] + GUARD + 'try', s)
    assert GUARD in s, 'sfx'
    # bỏ giai điệu Noel đã thay
    s, n = re.subn(r"  if\(k==='ok'\)\{.*?\n  else if\(k==='drop'\)", "  if(k==='drop')", s, count=1, flags=re.S); assert n == 1, 'drop'
    s, n = re.subn(r"\n  else if\(k==='jingle'\)\{.*?\}\}catch\(e\)\{\}\}", "}catch(e){}}", s, count=1, flags=re.S); assert n == 1, 'jingle'
    a = s.index('function fall(n,em){'); b = s.index('\n', a)
    s = s[:a] + 'function fall(n){if(window.PU&&PU.lixi)PU.lixi(n)}' + s[b:]
    s = re.sub(r'fall\((\d+),\[[^\]]*\]\)', r'fall(\1)', s)
    s = s.replace('🛷🎅', DE)
    s = re.sub(r'\}s">❄️?</i>', '}s">' + HOA + '</i>', s)
    s = re.sub(r'Merry [\w ]*?-mas, ', 'Chúc Mừng Năm Mới, ', s).replace('Merry Christmas, ', 'Chúc Mừng Năm Mới, ')
    s = re.sub(r'(?:mỗi phút trôi qua là cây thông sáng thêm 1 bóng đèn|thời gian trôi (?:tới|đến) đâu,? cây thông sáng đèn (?:tới|đến) đó)', 'thời gian trôi tới đâu hoa mai nở tới đó', s)
    return s

DEC = [('🎄 ', '🌼 '), ('! 🎅', '! 🐐'), ('cùng sửa bài với cô nha 🎄', 'cùng sửa bài với cô nha 🌼'), ('thi Starters rồi! 🎄', 'thi Starters rồi! 🌼'), ('⏱ Đồng hồ Noel', '⏱ Đồng hồ'),
       ("s.textContent='❄'", "s.innerHTML='" + HOA + "'"), ("['🎄','⭐','🎁','❄️','🔔','✨']", "['🌼','🧧','✨','🌼','🧧','⭐']")]
ONE = {'6A95jGUL8qj5Zm2Ab4Bi11': [('Quá đỉnh {n}! 🎄', 'Quá đỉnh {n}! 🌼'), ('Ho ho ho! {n} giỏi quá! 🎅', 'Bê bê! {n} giỏi quá! 🐐'), ('Ê ê nha {n}! ❄️', 'Ê ê nha {n}! 🌿'), ('🎅 Gọi tên', '🐐 Gọi tên'), ('quả châu trên cây sẽ sáng', 'hoa mai trên cây sẽ nở'), ('Quả châu số', 'Bông mai số'), ('quả châu số', 'bông mai số'), ('trên cây thông đã sáng rồi', 'trên cây mai đã nở rồi'), ('thắp sáng quả châu', 'cho hoa mai nở'), ('Về cây thông', 'Về cây mai'), ('🎅 Ông già Noel chọn…', '🐐 Chú dê Mùi chọn…'), ('🎁 Món quà hôm nay là…', '🧧 Bao lì xì hôm nay là…'), ('❄️ Bông tuyết rơi trúng…', '🌼 Hoa mai rơi trúng…'), ("['❄️','⭐','🎁','🔔','🎄']", "['🌼','⭐','🧧','🌼','🧧']"), ("Ms.Pu's Science Workshop", "Ms.Pu's Science Workshop")],
       'PACqpB6AsXKuko775u8Zs5': [('Ông già Noel tặng sao', 'Chú dê Mùi tặng sao'), ("Santa's Sleigh Race", 'The Goat Race'), ('Santa\\\'s Sleigh Race', 'The Goat Race'), ("Ms.Pu's Christmas Review", "Ms.Pu's Tết Review"), ('ôn bài vui như Giáng sinh nè', 'ôn bài vui như Tết nè'), ('Ông già Noel phải xin chữ kí luôn', 'Chú dê Mùi phải xin chữ kí luôn'), ("Santa's Top Elf", 'Top Goat'), ('Ông già Noel muốn tuyển', 'Chú dê Mùi muốn tuyển'), ('kéo xe tuần lộc về tới nhà', 'giúp chú dê chạy về tới nhà')]}

def own(s):
    """bài tự có âm thanh riêng: đúng/sai/thắng dùng chung PU.sfx (có tiền rơi + chú dê)"""
    if 'AudioContext' not in s or 'PU.sfx' in s: return s
    t = re.search(r'(?:function tone\(|function beep\()[^\n]{0,90}?if\([^\n]*?(!S\.sound|!soundOn|!sound|mute)\)', s)
    c = {'mute': '!mute&&', '!sound': 'sound&&', '!soundOn': 'soundOn&&', '!S.sound': 'S.sound&&'}[t[1]] if t else ''
    G = lambda k: "if(window.PU&&PU.sfx){" + (("if(" + c[:-2] + ")") if c else '') + "PU.sfx('" + k + "');return}"
    for names, k in (('ok|good|correct', 'ok'), ('bad|wrong|no', 'no'), ('win', 'win')):
        s = re.sub(r'(?m)(^\s*|[{,;]\s*)(' + names + r')\(\)\{(?=tone|\[|const|if\(!?c)', lambda m: m[0] + G(k), s)
    s = re.sub(r'(function (?:sfx|beep)\(ok\)\{)', lambda m: m[1] + G('ok').replace("'ok'", "ok?'ok':'no'"), s)
    s = re.sub(r"\bwin: ?\(\)=>(\{?)(\[[^\n]*?i\*\.09\)\))(\}?),", lambda m: 'win:()=>{' + G('ok') + m[2] + '},', s)
    s = re.sub(r"\blose: ?\(\)=>\{", lambda m: m[0] + G('no'), s)
    s = re.sub(r"\bconst sBad=\(\)=>\{", lambda m: m[0] + G('no'), s)
    return re.sub(r"\bconst (sOk|sGood|sWin)=\(\)=>\{", lambda m: m[0] + G('win' if m[1] == 'sWin' else 'ok'), s)
U = lambda i, x, y, w, h, e='': f'<use href="#tt-{i}" x="{x}" y="{y}" width="{w}" height="{h}"{e}/>'
MAI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-50 -50 100 100'%3E%3Cg fill='%23ffc21a' stroke='%23e39a00' stroke-width='2'%3E%3Cellipse cy='-24' rx='14' ry='19'/%3E%3Cellipse cy='-24' rx='14' ry='19' transform='rotate(72)'/%3E%3Cellipse cy='-24' rx='14' ry='19' transform='rotate(144)'/%3E%3Cellipse cy='-24' rx='14' ry='19' transform='rotate(216)'/%3E%3Cellipse cy='-24' rx='14' ry='19' transform='rotate(288)'/%3E%3C/g%3E%3Ccircle r='9' fill='%238a2508'/%3E%3C/svg%3E\") 0 0/contain no-repeat"
CSS = {'PACqpB': "body{background:linear-gradient(#ffe08a,#fff3c4 70%) fixed}#snow .fl{background:" + MAI + ";width:16px!important;height:16px!important;opacity:.9}.hero,.shead{color:#5a1a0a}.hero h1,.shead h1{color:#c8161d;text-shadow:none}.hero .sub,.shead p{color:#5a1a0a}",
       '6A95jG': "body{background:linear-gradient(#ffe08a,#fff3c4 70%) fixed;color:#5a1a0a}.snow i{background:" + MAI + ";width:16px;height:16px;opacity:.9}.hero{color:#5a1a0a}.hero h1{color:#c8161d;text-shadow:none}.hero .prog{background:#fffdf4}.bar .ttl{color:#ffdf7a}.card{background:#fffdf4}"}
def hinh(f, s):
    for k, c in CSS.items():
        if k in f and 'id="tet"' not in s: s = s.replace('</head>' if '</head>' in s else '<body', '<style id="tet">' + c + '</style>' + ('</head>' if '</head>' in s else '<body'), 1)
    s = s.replace('<polygon points="20,3 23,9 30,9 24.5,13 27,20 20,16 13,20 15.5,13 10,9 17,9" fill="#e39a00"/><polygon points="20,12 31,26 9,26" fill="#2f7a34"/><polygon points="20,18 34,34 6,34" fill="#2f7a34"/><rect x="17" y="34" width="6" height="5" fill="#5a1a0a"/><circle cx="15" cy="27" r="2" fill="#c8161d"/><circle cx="25" cy="30" r="2" fill="#e39a00"/>', U('mai', 2, 2, 36, 36))
    if '1uSvUK' in f and 'nsky' in s:
        a = s.rindex('<svg', 0, s.index('nsky')); b = s.index('</svg>', a) + 6
        s = s[:a] + '<svg viewBox="0 0 400 300" role="img" aria-label="Cảnh Tết: cây mai, chú dê, dưa hấu, bánh tét" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;border-radius:18px"><rect width="400" height="300" fill="#ffe08a"/><circle cx="250" cy="110" r="78" fill="#fffbe6" opacity=".8"/><path d="M0 226Q90 190 190 220T400 206V300H0Z" fill="#a9c24a"/><path d="M0 256Q120 232 240 252T400 246V300H0Z" fill="#4d8431"/>' + U('cay', 4, 6, 270, 270) + U('de', 272, 128, 108, 135) + U('dua', 212, 218, 66, 61) + U('tet', 14, 212, 32, 69) + U('tet', 38, 218, 30, 65) + '</svg>' + s[b:]
    if 'PACqpB' in f and 'x="432" y="268"' in s:
        a = s.index('<rect x="432" y="268"'); b = s.index('<a href="#math"')
        s = (s[:a] + U('cay', 300, 4, 300, 300) + '\n' + s[b:]).replace('Cây thông Noel với hai hộp quà', 'Cây mai ngày Tết với hai hộp quà').replace('fill="#f2faff"', 'fill="#a9c24a"')
    if '6A95jG' in f and 'Christmas tree progress' in s:
        a = s.index('<svg class="tree"'); b = s.index('</svg>', a) + 6
        s = s[:a] + '<svg class="tree" viewBox="0 0 300 300" aria-label="Cây mai tiến độ">' + U('caykho', 0, 4, 300, 300) + '''
 ${orn.map((o,i)=>{const lit=tProg(T[i])>=.7;return (lit?`<use href="#tt-mai" x="${o[0]-27}" y="${o[1]-59}" width="54" height="54"/>`:`<circle cx="${o[0]}" cy="${o[1]-32}" r="12" fill="#a8bf3a" stroke="#fffdf4" stroke-width="2"/>`)+`<text x="${o[0]}" y="${o[1]-28}" text-anchor="middle" font-size="11" font-weight="900" fill="${lit?'#5a1a0a':'#fff'}">${i+1}</text>`}).join('')}
 ''' + U('dua', 30, 236, 52, 48) + U('tet', 224, 214, 32, 69) + '</svg>' + s[b:]
    return s

# Chữ khó đọc sau khi đổi màu → sửa riêng từng bài (chèn <style id="tet-chu">)
HD = "html body header,html body header h1,html body header div,html body header b{color:#fff8de}"
CHU = {'T7ZryyG': HD, 'XPgaNMy': HD, 'MPC5FAr': HD, 'J2fAe3y': HD, 'VGAZdS5': "html body h2{color:#fff8de}",
       'QYVvTJD': "html body .hero .v,html body .goal .v{color:#ffdf7a;border-color:#ffdf7a;text-decoration-color:#ffdf7a}",
       'SCpjdQa': "html body .hero .eyebrow,html body .hero h1 span,html body .meter h3{color:#ffc21a}",
       'PACqpB': "html body .hero h1.xm{color:#c8161d;text-shadow:none}html body .hero p.sub{color:#5a1a0a}",
       '6A95jG': "html body .hero h1,html body h1{color:#c8161d;text-shadow:none}html body .hero p,html body .hero b{color:#5a1a0a}html body .gift .nm,html body .gift .vi{text-shadow:0 1px 3px rgba(74,20,7,.75)}"}
for _k in ('7QbxFg3', 'BgWTPkf', '7bNKi4z', '6pMQ8uA'): CHU[_k] = "html body .fin b{color:#ffc21a}"
for _k in ('HFwYjTc', 'q9d5TAG', 'K1bs1bL', 'cXS9cr5'): CHU[_k] = "html body .gs{color:#9a5200}html body .gift.big .gs{color:#ffdf7a}"
def chu(f, s):
    if not f.endswith('.html') or 'id="tet-chu"' in s: return s
    for k, c in CHU.items():
        if k in f:
            i = s.rfind('<script src="', 0, s.index('pu-kit.js') + 9)
            return s[:i] + '<style id="tet-chu">' + c + '</style>\n' + s[i:]
    return s
def main():
    fs = [f for f in glob.glob(R + '/bai/**/*', recursive=True) if f.endswith(('.html', '.js', '.css')) and not any(x in f for x in SKIP)]
    for f in sorted(fs):
        if f.endswith('.module.min.js') or 'three' in os.path.basename(f): continue
        o = s = open(f, encoding='utf8').read(); b = os.path.basename(f)
        if b not in DRAW:
            s = re.sub(r':root\s*\{[^}]*\}', lambda m: pal(m[0]), s) if any(x in f for x in ROOT_ONLY) else pal(s)
        s = font(s)
        if 'function treeSVG(){if' in s: s = test_app(s)
        s = own(s) if b not in DRAW else s
        s = chu(f, hinh(f, s))
        if b not in DRAW:
            for a, c in DEC: s = s.replace(a, c)
            s = s.replace('🎁', '🧧').replace('Chúc các con thi thật tốt! 🎄', 'Chúc các con thi thật tốt! 🌼').replace('<div class="tree">🎄<', '<div class="tree">🌼<').replace('đi thi rồi! 🎄', 'đi thi rồi! 🌼').replace("emoji:'🎄'", "emoji:'🌼'")
        for k, L in ONE.items():
            if k in f:
                for a, c in L: s = s.replace(a, c)
        if b.endswith('.html'):
            s = s.replace('.tree .lt{transition:fill .6s,filter .6s}\n', '').replace('.tree .lt.on{filter:drop-shadow(0 0 6px currentColor)}\n', '')
            s = re.sub(r'(IDEA: một tấm )thiệp Giáng sinh: đồng hồ là cây thông sáng đèn dần', r'\1thiệp Tết: đồng hồ là cây mai nở hoa dần', s)
            s = s.replace('cây thông SVG + ông già Noel kéo xe trượt', 'cây mai SVG (tet.js) + chú dê').replace('rơi xuống như bông tuyết', 'rơi xuống như hoa mai').replace('đỏ Noel, xanh thông', 'đỏ, xanh lá').replace('mùa Noel —', 'mùa Tết —')
        if s != o: open(f, 'w', encoding='utf8').write(s); print(os.path.relpath(f, R))
if __name__ == '__main__': main()
