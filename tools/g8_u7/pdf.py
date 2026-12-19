# -*- coding: utf-8 -*-
# PDF đề (không đáp án) + PDF KEY cho Unit 7 lớp 8 — thương hiệu Ms.Uyên (Pu), trắng đen + hình màu cho từ vựng
import json, re, sys, os, html as H
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # chạy build → SECS đã xáo
from build import SECS, LID
from c_learn import VOCAB, WF, GRAM, PRON
from c_ex3 import L1_SCRIPT, L2_SCRIPT, L3_SCRIPT
IMG = f'file:///home/user/ms-pu-classroom/bai/{LID}/img/'
src = open('/mnt/project-files/grammar-reported-speech/nguon/pdf.py').read()
CSS = re.search(r'CSS = """(.*?)"""', src, re.S).group(1)
FONTS = re.search(r"FONTS = '(.*?)'\n", src).group(1).replace('family=Great+Vibes', 'family=Great+Vibes&family=Source+Serif+4:ital,wght@0,400;1,400')
CSS += """
.op4{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 10px;margin:2px 0 0 27px}
.op3{display:grid;grid-template-columns:repeat(3,1fr);gap:1px 10px;margin:2px 0 0 27px}
.op1{display:grid;grid-template-columns:1fr;gap:1px;margin:2px 0 0 27px}
.big{font-family:'Playfair Display';font-size:15pt;text-align:center;border:2px solid #111;border-radius:8px;padding:3px;margin:12px 0 6px;letter-spacing:.05em}
.sumh{font-family:'Playfair Display';font-size:12.5pt;margin:9px 0 4px;border-bottom:1.5px solid #111;display:flex;align-items:center;gap:6px;break-after:avoid}
.sumh img{width:20px;height:20px}.sumh small{font-family:'Be Vietnam Pro';font-size:8.5pt;font-weight:600;margin-left:auto;font-style:italic}
.vg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.vc{display:flex;gap:6px;align-items:center;border:1.1px solid #111;border-radius:7px;padding:3px 6px;break-inside:avoid}
.vc img{width:30px;height:30px;flex:none}
.vc b{font-size:9.6pt}.vc .ps{font-size:7pt;font-weight:800;border:1px solid #111;border-radius:3px;padding:0 3px;margin-left:3px;vertical-align:1px}
.vc .ip{font-family:'Source Serif 4',serif;font-size:8.3pt;color:#333}.vc .mn{font-size:8.4pt;line-height:1.25}
.wf td,.wf th{text-align:center;font-size:8.6pt;padding:2px 4px}.wf td:first-child{text-align:left}.wf td.vn{font-style:italic;text-align:left;font-size:8pt}
.gbox{border:2px solid #111;border-radius:8px;padding:5px 10px;margin:4px 0 6px;text-align:center;break-inside:avoid}
.gbox .f{font-family:'Playfair Display';font-size:13pt;font-weight:700}.gbox .s{font-size:8.6pt}
.gt td{font-size:8.8pt;vertical-align:middle}.gt td:first-child{font-weight:800;white-space:nowrap}.gt td.st{font-weight:700}
.gn{font-size:8.8pt;margin:2px 0 0 14px;padding:0}.gn li{margin:1px 0}
.pr{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pr>div{border:1.3px solid #111;border-radius:7px;padding:4px 9px;font-size:8.8pt}
.pr h4{margin:0;font-size:11pt;font-family:'Playfair Display'}
.pics{display:grid;grid-template-columns:1fr 1fr;gap:5px 12px}
.pc{display:flex;gap:8px;align-items:center;border:1.1px solid #111;border-radius:7px;padding:4px 8px;break-inside:avoid}
.pc img{width:40px;height:40px;flex:none}.pc .h{font-family:'Source Serif 4',serif;letter-spacing:.06em;font-weight:700}
.bankb{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;border:1.6px solid #111;border-radius:8px;padding:5px 9px;margin:3px 0 7px;font-weight:800}
.pass{border:1.2px solid #111;border-radius:7px;padding:5px 10px;margin:3px 0 6px;text-align:justify;font-size:9.6pt;line-height:1.45;break-inside:auto}
.pass .t{font-weight:800;text-align:center;margin-bottom:2px}
.tf{float:right;font-weight:700;font-size:8.6pt}
.mt2{display:grid;grid-template-columns:1fr 1.15fr;gap:10px;font-size:8.9pt}.mt2 p{margin:0 0 3px}
.abox{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 6px}.abox span{border:1.2px solid #111;border-radius:5px;padding:1px 8px;font-weight:800}
.ntc{border:2px solid #111;border-radius:9px;padding:6px 12px;margin:4px 0 8px}.ntc .hh{text-align:center;font-size:8.6pt}.ntc .hh b{display:block;font-family:'Playfair Display';font-size:13pt;letter-spacing:.2em}
.ntc .tt{text-align:center;font-weight:800;margin:2px 0 5px}
.wd{font-style:italic}
.lis{border:1.2px dashed #111;border-radius:7px;padding:4px 10px;font-size:8.6pt;font-style:italic;margin:3px 0 7px}
.kt{font-size:8.4pt;margin:3px 0 6px}.kt td{text-align:center;padding:1px 2px}.kt td b{font-size:9.2pt}.kt th{font-size:7.5pt;padding:1px 2px;text-align:center}
.fx{font-size:7.2pt;font-weight:800;border:1px solid #111;border-radius:3px;padding:0 3px;margin-left:4px}
.inl .op4,.inl .op3,.inl .op,.inl .op1{margin:0}
.end{text-align:center;font-weight:800;margin:14px 0}
.ul2{text-decoration:underline;text-decoration-thickness:1.3px;text-underline-offset:2px}
"""
L4 = 'ABCDEFGHIJ'
def esc(x): return H.escape(x, quote=False)
def plain(h): return re.sub(r'<[^>]+>', '', h)
TOTAL = sum(len(s['items']) for s in SECS)

def head(kind):
    right = (f'<div class="sc"><small>SCORE</small><b>/{TOTAL}</b></div>' if kind == 'DE'
             else '<div class="sc"><small>ANSWER KEY</small><b>✓</b><div class="tag">ĐÁP ÁN CHI TIẾT</div></div>')
    return f'''<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ttl"><h1>Ms.Uyên <em>(Pu)</em> Classroom</h1>
<div class="k">Tiếng Anh 8 · Global Success · Unit 7</div><h2>Environmental Protection · {'Worksheet' if kind=='DE' else 'Answer Key'}</h2><p>Phần A: Từ vựng · Word form · Ngữ pháp · Phát âm &nbsp;|&nbsp; Phần B: {TOTAL} câu bài tập (4 kỹ năng)</p></div>{right}</div>'''
def part(tag, title, ins=''):
    return f'<div class="part"><span class="pill">{tag}</span><h3>{title}</h3></div>' + (f'<p class="ins">{ins}</p>' if ins else '')

def learn():
    o = ['<div class="big">PHẦN A · KIẾN THỨC CẦN NHỚ</div>', part('A1', 'Vocabulary · Từ vựng theo chủ đề')]
    for ic, en, vi, rows in VOCAB:
        o.append(f'<div class="sumh">{ic} {en}<small>{vi}</small></div><div class="vg">' + ''.join(
            f'<div class="vc"><img src="{IMG}{em}.svg"><div><b>{esc(w)}</b><span class="ps">{pos}</span><div class="ip">{esc(ipa)}</div><div class="mn">{esc(m)}</div></div></div>'
            for w, pos, ipa, m, em, ex in rows) + '</div>')
    o.append(part('A2', 'Word form · Họ từ cần nhớ'))
    o.append('<table class="wf"><tr><th>Noun (danh từ)</th><th>Verb (động từ)</th><th>Adjective (tính từ)</th><th>Adverb (trạng từ)</th><th>Nghĩa</th></tr>' +
             ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td><td class="vn">{e}</td></tr>' for a, b, c, d, e in WF) + '</table>')
    f, s_, ex = GRAM['core']
    o.append(part('A3', 'Grammar · Complex sentences (Câu phức)'))
    o.append(f'<div class="gbox"><div class="f">{f}</div><div class="s">{s_}</div><div class="s"><i>{ex[0][0]}</i> + <i><u>{ex[0][1]}</u></i></div></div>')
    o.append('<table class="gt"><tr><th>Ý nghĩa</th><th>Liên từ + mệnh đề</th><th>Ví dụ</th><th>Lưu ý</th></tr>' +
             ''.join(f'<tr><td>{a}</td><td class="st">{b}</td><td><i>{c}</i></td><td>{d}</td></tr>' for a, b, c, d in GRAM['rows']) + '</table>')
    o.append('<ul class="gn">' + ''.join(f'<li>{n}</li>' for n in GRAM['notes']) + f'<li>{GRAM["rel"]}</li></ul>')
    o.append(part('A4', 'Pronunciation · Clusters /bl/ and /kl/'))
    o.append('<div class="pr">' + ''.join(f'<div><h4>{PRON[k][0]}</h4><div>{PRON[k][1]}</div><div><b>{", ".join(PRON[k][2])}</b></div></div>' for k in ('bl', 'kl')) + '</div>')
    o.append('<p class="ins" style="margin-top:4px">Cặp từ luyện nghe – nói: ' + ' · '.join(f'<b>{a}</b> – <b>{b}</b>' for a, b in PRON['pairs']) + '</p>')
    return o

def opts(o, cls=None):
    p = [plain(x) for x in o]
    if not cls:
        mx = max(len(x) for x in p)
        cls = 'op4' if (len(o) == 4 and mx <= 18) else 'op3' if (len(o) == 3 and mx <= 24) else 'op' if mx <= 44 else 'op1'
    return f'<div class="{cls}">' + ''.join(f'<div><b>{L4[i]}.</b> {t}</div>' for i, t in enumerate(o)) + '</div>'
def item(n, q, extra=''):
    if q == '' and extra.startswith('<div class="op'):
        i = extra.index('</div></div>') + 12
        return f'<div class="it"><div class="q"><span class="n">{n}.</span><div style="flex:1" class="inl">{extra[:i]}</div></div>{extra[i:]}</div>'
    return f'<div class="it"><div class="q"><span class="n">{n}.</span><span>{q}</span></div>{extra}</div>'
def gap(q, long=False): return q.replace('___', '<span class="gap">________</span>').replace('@@', '<span class="gap">' + ('_' * (16 if long else 11)) + '</span>')
def fxm(it): return '<span class="fx">✎ đã sửa</span>' if it.get('fix') else ''
def kmcq(it, key):
    if not key: return ''
    a = it['a']; cmp = ''
    if it.get('m'):
        cmp = '<div class="nt"><span class="tg">So sánh</span>' + ' · '.join(f'<b>{L4[i]}</b> {(it["p"][i] + " ") if it.get("p") and it["p"][i] else ""}{esc(m)}' for i, m in enumerate(it['m'])) + '</div>'
    return f'<div class="ans">→ <u>{L4[a]}. {it["o"][a]}</u>{fxm(it)}</div>' + (f'<div class="nt"><span class="tg">Giải thích</span>{it["g"]}</div>' if it.get('g') else '') + cmp
def kin(it, key):
    if not key: return ''
    a = it['a']
    sh = [x.replace(' … ', ' … ') for x in a]
    if '…' in a[0]: sh = [a[0]]
    txt = '<u>' + esc(sh[0]) + '</u>' + ''.join(f' <span class="or">hoặc</span> <u>{esc(x)}</u>' for x in sh[1:3])
    return f'<div class="ans">→ {txt}{fxm(it)}</div>' + (f'<div class="nt"><span class="tg">Giải thích</span>{it["g"]}</div>' if it.get('g') else '')

def exercises(key=False):
    o = ['<div class="big" style="break-before:page">PHẦN B · BÀI TẬP</div>']
    PT = {'pron': ('I', 'Pronunciation'), 'voc': ('II', 'Vocabulary'), 'wf': ('III', 'Word form'), 'gram': ('IV', 'Grammar · Complex sentences'),
          'listen': ('V', 'Listening'), 'speak': ('VI', 'Speaking'), 'read': ('VII', 'Reading'), 'write': ('VIII', 'Writing')}
    cur = None
    for s in SECS:
        if s['part'] == 'learn': continue
        if s['part'] != cur:
            cur = s['part']; o.append(part(*PT[cur]))
        o.append(f'<p class="ins"><b>{s["tag"]}. {esc(s["title"])}</b> — {esc(s["ins"])}</p>')
        sid = s['id']
        if s.get('bank'): o.append('<div class="bankb">' + ''.join(f'<span>{w}</span>' for w in s['bank']) + '</div>')
        if s.get('audio'): o.append(f'<p class="ins">🎧 Audio: file {s["audio"].split("/")[-1]} (nghe trong bài web)</p>')
        if s.get('passage'):
            t = re.sub(r"<span data-ev='\w+'>(.*?)</span>", r'\1', s['passage'])
            t = re.sub(r'\{(\d+)\}', lambda m_: f'<b>({m_.group(1)})</b> ________', t)
            o.append(f'<div class="pass"><div class="t">{esc(s["ptitle"])}</div>{t}</div>')
        if sid == 'v1':
            o.append('<div class="pics">' + ''.join(f'<div class="pc"><img src="{IMG}{it["pic"]}.svg"><div><b>{it["n"]}.</b> {gap(it["q"])}<div class="h">{"" if key else it["hint"]}</div>{kin(it, key)}</div></div>' for it in s['items']) + '</div>')
            continue
        if sid == 's2':
            q = ''.join(f'<p><b>{it["n"]}.</b> {esc(it["q"])}</p>' for it in s['items'])
            a = ''.join(f'<p><b>{L}.</b> {t}</p>' for L, t in zip('ABCDEFGHIJ', [x['g'] for x in sorted(s['items'], key=lambda x: x['a'])]))
            o.append(f'<div class="mt2"><div>{q}</div><div>{a}</div></div>')
            o.append('<div class="abox">' + ''.join(f'<span>{it["n"]}. {"ABCDEFGHIJ"[it["a"]] if key else "___"}</span>' for it in s['items']) + '</div>')
            continue
        if s.get('notice'):
            hd, ttl = s['notice']; sch, _, dt = hd.split(' · ')
            body = ''
            for it in s['items']:
                body += item(it['n'], f'<span class="wd">{esc(it["q"])}</span>', kin(it, key) if key else '<div class="ln"></div>')
            o.append(f'<div class="ntc"><div class="hh">{sch}<b>NOTICE</b>{dt}</div><div class="tt">{esc(ttl)}</div>{body}</div>')
            continue
        for it in s['items']:
            n, t = it['n'], it['t']
            if t == 'mcq':
                q = it['q']
                if sid == 'p1': q = plain(q) + ('' if key else ' <span class="tf">[ /bl/ – /kl/ ]</span>')
                if sid == 'p1':
                    o.append(item(n, q, (f'<div class="ans">→ <u>{it["o"][it["a"]]}</u></div><div class="nt"><span class="tg">Từ</span>{it["g"]}</div>' if key else '')))
                    continue
                cls = 'op' if sid in ('s1',) else None
                o.append(item(n, gap(q) if q else '', opts(it['o'], cls) + kmcq(it, key)))
            elif t == 'input':
                q = it['q']; w = f' <b>({esc(it["w"])})</b>' if it.get('w') else ''
                if it.get('wide'):
                    o.append(item(n, q, kin(it, key) if key else '<div class="ln"></div>'))
                else:
                    o.append(item(n, gap(q) + w, kin(it, key)))
            elif t == 'tf':
                o.append(item(n, esc(it['q']) + ('' if key else ' <span class="tf">T / F</span>'),
                              f'<div class="ans">→ <u>{"TRUE" if it["a"] else "FALSE"}</u></div><div class="nt"><span class="tg">Dẫn chứng</span>{it["g"]}</div>' if key else ''))
            elif t == 'ul':
                if key:
                    tk = it['q'].split(); i0, i1 = it['a']
                    sh = ' '.join(tk[:i0]) + ' <span class="ul2"><b>' + ' '.join(tk[i0:i1 + 1]) + '</b></span> ' + ' '.join(tk[i1 + 1:])
                    o.append(item(n, sh))
                else: o.append(item(n, esc(it['q'])))
            elif t == 'order':
                o.append(item(n, '<span class="wd">' + esc(it['q']) + '</span>', (f'<div class="ans">→ <u>{esc(it["a"][0])}</u>' + (f' <span class="or">hoặc</span> <u>{esc(it["a"][1])}</u>' if len(it['a']) > 1 else '') + '</div>') if key else '<div class="ln"></div>'))
        if key and s.get('script'):
            o.append(f'<div class="lis"><b>Tapescript:</b> {esc(s["script"])}</div>')
    o.append('<div class="end">✦ ✦ ✦ THE END ✦ ✦ ✦</div>')
    return o

def keytable():
    o = ['<div class="big">BẢNG ĐÁP ÁN NHANH</div>']
    for s in SECS:
        if s['part'] == 'learn' or s['id'] == 'v1': continue
        pr = []
        for it in s['items']:
            if it['t'] == 'mcq': pr.append((it['n'], plain(it['o'][it['a']]) if s['id'] == 'p1' else L4[it['a']]))
            elif it['t'] == 'tf': pr.append((it['n'], 'T' if it['a'] else 'F'))
            elif it['t'] == 'pick': pr.append((it['n'], L4[it['a']]))
            elif it['t'] == 'input' and not it.get('wide'): pr.append((it['n'], it['a'][0]))
        if not pr: continue
        per = 13 if any(len(str(a)) > 2 for _, a in pr) else 20
        if any(len(str(a)) > 9 for _, a in pr): per = 6
        o.append(f'<p class="ins" style="margin:4px 0 0"><b>{s["tag"]}. {esc(s["title"])}</b></p>')
        for i in range(0, len(pr), per):
            ch = pr[i:i + per]
            o.append('<table class="kt"><tr>' + ''.join(f'<th>{n}</th>' for n, _ in ch) + '</tr><tr>' + ''.join(f'<td><b>{a}</b></td>' for _, a in ch) + '</tr></table>')
    return o

def page(body, title):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}<style>{CSS}</style></head><body>
<div class="wm">Ms.Uyên (Pu)</div>{''.join(body)}</body></html>'''
# đề: Phần A có từ vựng/ngữ pháp + bài tập không đáp án · KEY: bảng nhanh + bài tập có giải thích
de = [head('DE'), '<div class="who"><span>Name:</span><span class="s">Class:</span><span class="s">Date:</span></div>'] + learn() + exercises()
ky = [head('KEY')] + keytable() + exercises(True)
open('/home/user/u7/de.html', 'w').write(page(de, 'Unit 7 Environmental Protection – Worksheet'))
open('/home/user/u7/key.html', 'w').write(page(ky, 'Unit 7 Environmental Protection – Answer Key'))
print('ok', TOTAL)
