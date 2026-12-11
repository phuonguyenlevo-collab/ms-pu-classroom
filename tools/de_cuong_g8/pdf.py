# -*- coding: utf-8 -*-
import json, re, sys, html as H
sys.path.insert(0, '/home/user/g8w')
from content import *
src = open('/mnt/project-files/grammar-reported-speech/nguon/pdf.py').read()
CSS = re.search(r'CSS = """(.*?)"""', src, re.S).group(1)
FONTS = re.search(r"FONTS = '(.*?)'\n", src).group(1)
CSS += """
.op4{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 10px;margin:2px 0 0 27px}
.sumh{font-family:'Playfair Display';font-size:13pt;margin:10px 0 3px;border-bottom:1.5px solid #111}
.vt{font-size:7.9pt;margin:2px 0 6px}.vt td{padding:1px 4px}.vt td.ip{font-family:'Source Serif 4',serif;color:#333}
.vt td.w{font-weight:800}
.big{font-family:'Playfair Display';font-size:15pt;text-align:center;border:2px solid #111;border-radius:8px;padding:3px;margin:14px 0 6px;letter-spacing:.05em}
.sg{display:grid;grid-template-columns:1fr 200px;gap:10px;border:1.2px solid #111;border-radius:7px;padding:5px 8px;margin:0 0 6px;break-inside:avoid;align-items:center}
.sg img{width:200px}
.sg .op{grid-template-columns:1fr;margin-left:27px}
.pass{border:1.2px solid #111;border-radius:7px;padding:5px 10px;margin:3px 0 6px;text-align:justify;font-size:9.8pt;line-height:1.45}
.pass .t{font-weight:800;text-align:center;margin-bottom:2px}
.pass .gp{font-weight:800}
.dent{border:1.3px solid #111;border-radius:7px;padding:4px 10px;margin:6px 0 3px;break-inside:avoid;font-size:9.3pt}
.dent .dh b{font-family:'Playfair Display';font-size:12pt}.dent ul{margin:1px 0 0 16px;padding:0}.dent li{font-style:italic}.dent .dd{font-style:italic}
.tf{float:right;font-weight:700;font-size:8.6pt}
.kt{font-size:8.6pt;margin:3px 0 8px}.kt td{text-align:center;padding:1px 2px}.kt td b{font-size:9.3pt}
.kt th{font-size:7.5pt;padding:1px 2px;text-align:center}
.ipa{font-family:'Source Serif 4',serif}
.inl .op4,.inl .op{margin:0}
.end{text-align:center;font-weight:800;margin:14px 0}
"""
FONTS = FONTS.replace('family=Great+Vibes', 'family=Great+Vibes&family=Source+Serif+4:ital,wght@0,400;1,400')
L4 = 'ABCD'
def esc(x): return H.escape(x, quote=False)
def gapq(q): return esc(q).replace('___', '<span class="gap">________</span>')
TOTAL = len(STRESS) + len(SOUND) + len(CONV) + len(SIGNS) + 30 + 36 + len(VERBF) + len(WORDF) + 16 + len(REWRITE)

def head(kind):
    right = (f'<div class="sc"><small>SCORE</small><b>/{TOTAL}</b></div>' if kind == 'DE'
             else '<div class="sc"><small>ANSWER KEY</small><b>✓</b><div class="tag">ĐÁP ÁN CHI TIẾT</div></div>')
    return f'''<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ttl"><h1>Ms.Uyên <em>(Pu)</em> Classroom</h1>
<div class="k">Tiếng Anh 8 · Global Success · Units 1–6</div><h2>Đề cương ôn tập Cuối học kì I · {'Revision' if kind=='DE' else 'Answer Key'}</h2><p>Phần A: Tóm tắt kiến thức · Phần B: {TOTAL} câu bài tập (8 dạng)</p></div>{right}</div>'''
def part(tag, title, ins=''):
    return f'<div class="part"><span class="pill">{tag}</span><h3>{esc(title)}</h3></div>' + (f'<p class="ins">{ins}</p>' if ins else '')
def opts(o, under=False):
    txt = [x if under else esc(x) for x in o]
    plain = [re.sub('<[^>]+>', '', x) for x in o]
    cls = 'op4' if max(len(x) for x in plain) <= 20 else 'op'
    return f'<div class="{cls}">' + ''.join(f'<div><b>{L4[i]}.</b> {t}</div>' for i, t in enumerate(txt)) + '</div>'
def item(n, q, extra=''):
    if q == '' and extra.startswith('<div class="op'):
        i = extra.index('</div></div>') + 12
        return f'<div class="it"><div class="q"><span class="n">{n}.</span><div style="flex:1" class="inl">{extra[:i]}</div></div>{extra[i:]}</div>'
    return f'<div class="it"><div class="q"><span class="n">{n}.</span><span>{q}</span></div>{extra}</div>'

def summary():
    o = ['<div class="big">PHẦN A · TÓM TẮT KIẾN THỨC ÔN TẬP</div>']
    for t, rows in SUM_VOC:
        o.append(f'<div class="sumh">{esc(t)}</div><table class="vt"><tr><th>No.</th><th>Word / Phrase</th><th>Type</th><th>IPA</th><th>Meaning</th></tr>' +
                 ''.join(f'<tr><td>{i+1}</td><td class="w">{esc(w)}</td><td>({esc(ty)})</td><td class="ip">{esc(ip)}</td><td>{esc(m)}</td></tr>' for i, (w, ty, ip, m) in enumerate(rows)) + '</table>')
    for t, cols, rows in SUM_GRAM:
        o.append(f'<div class="sumh">{esc(t)}</div><table><tr>' + ''.join(f'<th>{c}</th>' for c in cols) + '</tr>' +
                 ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</table>')
    o.append('<div class="sumh">Word form (Units 1–6)</div><table class="vt"><tr>' + '<th>Word</th><th>Type</th><th>Meaning</th>' * 3 + '</tr>')
    rows = SUM_WF; per = (len(rows) + 2) // 3
    cols = [rows[i*per:(i+1)*per] for i in range(3)]
    for r in range(per):
        o.append('<tr>' + ''.join((f'<td class="w">{esc(c[r][0])}</td><td>{esc(c[r][1])}</td><td>{esc(c[r][2])}</td>' if r < len(c) else '<td></td><td></td><td></td>') for c in cols) + '</tr>')
    o.append('</table>')
    return o

def exercises(key=False):
    o = ['<div class="big" style="break-before:page">PHẦN B · BÀI TẬP ÔN TẬP</div>']
    def ans_mcq(o_, m_, a, g, ipa=None, under=False):
        if not key: return ''
        cmp = ' · '.join(f'<b>{L4[i]}</b> {(ipa[i]+" ") if ipa else ""}{esc(m)}' for i, m in enumerate(m_))
        best = o_[a] if under else esc(o_[a])
        return f'<div class="ans">→ <u>{L4[a]}. {best}</u></div><div class="nt"><span class="tg">Giải thích</span>{g}</div><div class="nt"><span class="tg">So sánh</span>{cmp}</div>'
    o.append(part('I', 'Phonetics', 'Choose the best answer (A, B, C, or D) for each question.'))
    o.append('<p class="ins"><b>* Which word has a different stress pattern from that of the others?</b></p>')
    for n, w, p, m, a, g in STRESS:
        o.append(item(n, '', opts(w) + ans_mcq(w, m, a, g, p)))
    o.append('<p class="ins"><b>* Which word has the underlined part pronounced differently from that of the others?</b></p>')
    for n, w, p, m, a, g in SOUND:
        o.append(item(n, '', opts(w, True) + ans_mcq(w, m, a, g, p, True)))
    o.append(part('II', 'Conversations', '* Choose the best answer (A, B, C, or D) to complete each conversation.'))
    for n, q, op, m, a, g in CONV:
        o.append(item(n, gapq(q), opts(op) + ans_mcq(op, m, a, g)))
    o.append(part('III', 'Signs', 'Look at the signs and choose the best answer (A, B, C, or D) for each question.'))
    for n, sg, op, m, a, g in SIGNS:
        o.append(f'<div class="sg"><div>{item(n, "<b>What does the sign mean?</b>", opts(op) + ans_mcq(op, m, a, g))}</div><img src="file:///home/user/ms-pu-classroom/bai/8NXRNFmmL1UsH1KdidajaS/img/sign{n}.png"></div>')
    o.append(part('IV', 'Cloze passages', 'Choose the word or phrase (A, B, C, or D) that best fits each blank in the passages.'))
    for L, ttl, ps, rows in CLOZE:
        t = re.sub(r'\[([^\]|]+)(\|[^\]]*)?\]', r'\1', ps)
        t = re.sub(r'\{(\d+)\}', lambda m_: f'<span class="gp">({m_.group(1)}) ________</span>', t)
        o.append(f'<div class="pass"><div class="t">Passage {L}. {esc(ttl)}</div>{t}</div>')
        for n, op, m, a, g in rows:
            o.append(item(n, '', opts(op) + ans_mcq(op, m, a, g)))
    o.append(part('V', 'Reading', 'Read the passages. Decide if the statements are True or False, and choose the correct answers.'))
    for L, ttl, ps, rows in READ:
        t = re.sub(r'\[([^\]|]+)(\|[^\]]*)?\]', r'\1', ps)
        t = re.sub(r"<span data-ev='\w+'>(.*?)</span>", r'\1', t)
        o.append(f'<div class="pass"><div class="t">Passage {L}. {esc(ttl)}</div>{t}</div>')
        o.append('<p class="ins"><b>* Read the passage and decide whether the statements are True or False:</b></p>')
        for r in rows:
            if r[0] == 'tf':
                ex = (f'<div class="ans">→ <u>{"A. TRUE" if r[3] else "B. FALSE"}</u></div><div class="nt"><span class="tg">Dẫn chứng</span>{r[5]}</div>' if key else '')
                o.append(item(r[1], esc(r[2]) + ('' if key else ' <span class="tf">[A. True / B. False]</span>'), ex))
                if r[1] == 4: o.append('<p class="ins"><b>* Choose the best answer (A, B, C, or D) to each of the following questions:</b></p>')
            else:
                o.append(item(r[1], '<b>' + gapq(r[2]) + '</b>', opts(r[3]) + ans_mcq(r[3], r[4], r[5], r[7])))
    o.append(part('VI', 'Word form', 'Use the correct form of the word in brackets to complete each sentence.'))
    o.append('<p class="ins"><b>* Verb form:</b></p>')
    def wfi(n, q, w, a, g):
        qq = gapq(q) + f' <b>({esc(w)})</b>'
        ex = (f'<div class="ans">→ <u>{esc(" / ".join(a[:2]) if n!=12 else "Do … live")}</u></div><div class="nt"><span class="tg">Mẹo</span>{g}</div>' if key else '')
        return item(n, qq, ex)
    for r in VERBF: o.append(wfi(*r))
    o.append('<p class="ins"><b>* Word form:</b></p>')
    for r in WORDF: o.append(wfi(*r))
    o.append(part('VII', 'Dictionary entries', 'Use the dictionary entries below to complete each sentence with TWO or THREE words.'))
    for w, pos, ipa, de, ex, its in DICT:
        o.append(f'<div class="dent"><div class="dh"><b>{w}</b> ({pos}) <span class="ipa">{ipa}</span> – <i>{esc(de)}</i></div><ul>' + ''.join(f'<li>{x}</li>' for x in ex) + '</ul></div>')
        for n, q, a, g in its:
            exx = (f'<div class="ans">→ <u>{esc(a[0])}</u>' + (f' <span class="or">hoặc</span> <u>{esc(a[1])}</u>' if len(a) > 1 else '') + f'</div><div class="nt"><span class="tg">Mẹo</span>{esc(g)}</div>' if key else '')
            o.append(item(n, gapq(q).replace('________', '____________________'), exx))
    o.append(part('VIII', 'Rewrite', 'Rewrite each sentence so that it has the same meaning as the original sentence.'))
    import build
    for n, q, lead, ans, g in REWRITE:
        if key:
            ks = [build.show(p) for p in ans]
            a = f'<u>{esc(ks[0])}</u>' + ''.join(f' <span class="or">hoặc</span> <u>{esc(k)}</u>' for k in ks[1:])
            o.append(item(n, f'<span class="kq">{esc(q)}</span>', f'<div class="ans">→ {a}</div><div class="nt"><span class="tg">Mẹo</span>{g}</div>'))
        else:
            o.append(item(n, esc(q), f'<div class="ln">→ {esc(lead)}</div>'))
    o.append('<div class="end">✦ ✦ ✦ THE END ✦ ✦ ✦</div>')
    return o

def keytable():
    rows = [(n, L4[a]) for n, *_, a, g in [(r[0], r[4], r[5]) for r in STRESS + SOUND]] if False else None
    def tbl(title, pairs, per=15):
        out = f'<div class="sumh">{title}</div>'
        for i in range(0, len(pairs), per):
            ch = pairs[i:i+per]
            out += '<table class="kt"><tr>' + ''.join(f'<th>{n}</th>' for n, _ in ch) + '</tr><tr>' + ''.join(f'<td><b>{a}</b></td>' for _, a in ch) + '</tr></table>'
        return out
    o = ['<div class="big">BẢNG ĐÁP ÁN NHANH</div>']
    o.append(tbl('I. Phonetics (1–29)', [(r[0], L4[r[4]]) for r in STRESS + SOUND]))
    o.append(tbl('II. Conversations (30–108)', [(r[0], L4[r[4]]) for r in CONV], 20))
    o.append(tbl('III. Signs (1–13)', [(r[0], L4[r[4]]) for r in SIGNS], 13))
    o.append(tbl('IV. Cloze passages', [(f'{L}{n}', L4[a]) for L, _, _, rows in CLOZE for n, _, _, a, _ in rows], 15))
    o.append(tbl('V. Reading', [(f'{L}{r[1]}', ('T' if r[3] else 'F') if r[0] == 'tf' else L4[r[5]]) for L, _, _, rows in READ for r in rows], 18))
    return o

def page(body, title):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}<style>{CSS}</style></head><body>
<div class="wm">Ms.Uyên (Pu)</div>{''.join(body)}</body></html>'''
de = [head('DE'), '<div class="who"><span>Name:</span><span class="s">Class:</span><span class="s">Date:</span></div>'] + summary() + exercises()
ky = [head('KEY')] + keytable() + exercises(True)
open('/home/user/g8w/de.html', 'w').write(page(de, 'Đề cương HK1 TA8 – Đề'))
open('/home/user/g8w/key.html', 'w').write(page(ky, 'Đề cương HK1 TA8 – Key'))
print('ok', TOTAL)
