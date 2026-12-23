# -*- coding: utf-8 -*-
# PDF đề (không đáp án) + PDF KEY cho Unit 7 Traffic lớp 7 — thương hiệu Ms.Uyên (Pu). Dữ liệu lấy từ build.py nên luôn khớp bài web.
import re, sys, os, html as H
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build import SECS, LID, WORK, TOTAL, plain
from c_learn import VOCAB, WF, GRAM, PRON, PAIRS
LDIR = os.path.abspath(f'{HERE}/../../bai/{LID}'); IMG = f'file://{LDIR}/img/'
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
.vc img{width:44px;height:44px;border-radius:6px}
.fams{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:stretch}
.fam{border:1.4px solid #111;border-radius:8px;padding:4px 8px 5px;break-inside:avoid;font-size:8.6pt}
.fam h4{margin:0 0 3px;font-family:'Playfair Display';font-size:11pt;border-bottom:1px solid #111}.fam h4 i{font-family:'Be Vietnam Pro';font-size:8pt;font-weight:500}
.fam .f4{display:flex;gap:3px;margin-bottom:3px}.fam .f4 div{flex:1 1 0}.fam .f4 div{border:1px dashed #777;border-radius:5px;padding:1px 4px;font-size:7.4pt;line-height:1.25;overflow-wrap:anywhere}
.fam .f4 small{display:block;font-weight:800;font-size:6.4pt;text-transform:uppercase;letter-spacing:.04em}.fam .f4 b{font-size:7.7pt;letter-spacing:-.01em}
.fam .pq{margin:2px 0;line-height:1.4}.fam .ans,.fam .nt{margin-left:12px}
.signs{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}.sg{break-inside:avoid;border:1.1px solid #111;border-radius:8px;padding:5px 8px;display:flex;gap:9px;align-items:center}
.sg img{width:78px;flex:none}.sg.ph{display:block}.sg.ph img{width:auto;height:128px;max-width:100%;display:block;margin:3px auto;border-radius:6px}
.arl{display:block;margin:2px 0 2px 2px}.arl span{display:block}
.dent{border:1.2px solid #111;border-radius:7px;padding:4px 9px;margin:3px 0 5px;font-size:9pt;break-inside:avoid}.dent .dh b{font-size:11.5pt}.dent .dd{font-style:italic}.dent ul{margin:2px 0 0 16px;padding:0}
.ess{border:1.3px solid #111;border-radius:8px;padding:5px 11px;font-size:9pt}.ess ul{margin:2px 0 4px 16px;padding:0;columns:2}
.gbox,.gt,.pass{break-inside:avoid!important}
.ins{break-after:avoid}.part{break-after:avoid}.bankb{break-after:avoid}
.it .q>span:last-child{flex:1}.it .tf{float:right;margin-left:10px}
.ess,.abox{break-inside:avoid}
"""
L4 = 'ABCDEFGHIJ'
def esc(x): return H.escape(x, quote=False)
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


FILES = {'audio/u7-ex1.mp3': 'LISTENING UNIT 7 - TRUE FALSE.mp3', 'audio/u7-ex2.mp3': 'LISTENING UNIT 7 - QUIZ.mp3', 'audio/u7-quiz.mp3': 'LISTENING UNIT 7 TEST - QUIZ.mp3'}
def head(kind):
    right = (f'<div class="sc"><small>SCORE</small><b>/{TOTAL}</b></div>' if kind == 'DE'
             else '<div class="sc"><small>ANSWER KEY</small><b>✓</b><div class="tag">ĐÁP ÁN CHI TIẾT</div></div>')
    return f"""<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ttl"><h1>Ms.Uyên <em>(Pu)</em> Classroom</h1>
<div class="k">Tiếng Anh 7 · Global Success · Unit 7</div><h2>Traffic · {'Worksheet' if kind == 'DE' else 'Answer Key'}</h2><p>Phần A: Từ vựng có hình · Word form · Ngữ pháp · Phát âm &nbsp;|&nbsp; Phần B: Bài tập &nbsp;|&nbsp; Phần C: Unit Test 64 câu</p></div>{right}</div>"""
def part(tag, title, ins=''):
    return f'<div class="part"><span class="pill">{tag}</span><h3>{title}</h3></div>' + (f'<p class="ins">{ins}</p>' if ins else '')
def families(key):
    its = next(s for s in SECS if s['id'] == 'a_wf')['items']; o = ['<div class="fams">']
    for fi, r in enumerate(WF):
        cols = ''.join(f'<div><small>{nm}</small>' + ('<br>'.join(('≠ ' if len(x) > 2 else '') + f'<b>{x[0]}</b> {esc(x[1])}' for x in c) or '—') + '</div>' for nm, c in zip(('Noun', 'Verb', 'Adj', 'Adv'), r[2:6]) if c)
        qs = ''.join(f'<div class="pq"><b>{it["n"]}.</b> {gap(it["q"])}{kin(it, key)}</div>' for it in its[fi * 2:fi * 2 + 2])
        o.append(f'<div class="fam"><h4>{fi + 1}. {r[0]} <i>({r[1]})</i></h4>' + ('' if key else f'<div class="f4">{cols}</div>') + qs + '</div>')
    return ''.join(o) + '</div>'
def learn():
    o = ['<div class="big">PHẦN A · KIẾN THỨC CẦN NHỚ</div>', part('A1', 'Vocabulary · Từ vựng theo chủ đề')]
    for ic, en, vi, rows in VOCAB:
        o.append(f'<div class="sumh">{ic} {en}<small>{vi}</small></div><div class="vg">' + ''.join(
            f'<div class="vc"><img src="{IMG}{em}.svg"><div><b>{esc(w)}</b><span class="ps">{pos}</span><div class="ip">{esc(ipa)}</div><div class="mn">{esc(m)}</div></div></div>'
            for w, pos, ipa, m, em, ex in rows) + '</div>')
    o.append(part('A2', 'Word form · Họ từ + câu vận dụng', 'Học họ từ rồi điền ngay dạng đúng của từ vào 2 câu bên dưới.')); o.append(families(False))
    o.append(part('A3', 'Grammar · It is … from … to … / should'))
    for t, f, rows, notes in GRAM:
        o.append(f'<div class="gbox"><div class="f" style="font-size:11.5pt">{t}</div><div class="s"><b>{f}</b></div></div><table class="gt"><tr><th></th><th>Cấu trúc</th><th>Ví dụ</th></tr>' +
                 ''.join(f'<tr><td>{a}</td><td class="st">{b}</td><td><i>{c}</i></td></tr>' for a, b, c in rows) + '</table><ul class="gn">' + ''.join(f'<li>{n}</li>' for n in notes) + '</ul>')
    o.append(part('A4', 'Pronunciation · /aɪ/ & /eɪ/'))
    o.append('<div class="pr">' + ''.join(f'<div><h4>{p}</h4><div>{d}</div><div>Hay viết là: {", ".join("-" + x + "-" for x in sp)}</div><div><b>{", ".join(ws)}</b></div></div>' for p, d, ws, sp in PRON) + '</div>')
    o.append('<p class="ins" style="margin-top:4px">Cặp từ luyện nghe – nói: ' + ' · '.join(f'<b>{a}</b> – <b>{b}</b>' for a, b in PAIRS) + '</p>')
    return o
def render(it, s, key):
    n, t = it['n'], it['t']
    if t == 'mcq':
        if s['id'] == 'p3': return item(n, it['q'] + ('' if key else ' <span class="tf">[ /aɪ/ – /eɪ/ ]</span>'), f'<div class="ans">→ <u>{it["o"][it["a"]]}</u></div>' if key else '')
        if s.get('same'): return item(f'({n})' if not key else n, '' if key else '_____', kmcq(it, key)) if key else ''
        q = gap(it['q']) if it['q'] else ''
        if it.get('img'):
            ph = it['img'].endswith('.jpg'); im = f'<img src="file://{LDIR}/{it["img"]}">'
            if ph: return f'<div class="sg ph"><b>{n}.</b> {q}{im}{opts(it["o"], "op1")}{kmcq(it, key)}</div>'
            return f'<div class="sg">{im}<div style="flex:1"><b>{n}.</b> {q}{opts(it["o"], "op1").replace("op1", "op1 sgo")}{kmcq(it, key)}</div></div>'
        return item(n, q, opts(it['o']) + kmcq(it, key))
    if t == 'input':
        w = f' <b>({esc(it["w"])})</b>' if it.get('w') else ''
        if it.get('wide'):
            ld = f'<div class="ln ld">{it["lead"]}</div>' if it.get('lead') else '<div class="ln"></div>'
            return item(n, it['q'], kin(it, key) if key else ld)
        return item(n, gap(it['q'], True) + w, kin(it, key))
    if t == 'tf':
        return item(n, esc(it['q']) + ('' if key else ' <span class="tf">T / F</span>'), f'<div class="ans">→ <u>{"TRUE" if it["a"] else "FALSE"}</u></div><div class="nt"><span class="tg">Dẫn chứng</span>{it["g"]}</div>' if key else '')
    if t == 'order':
        return item(n, '<span class="wd">' + esc(it['q'] + (' / ' + it['end'] if it.get('end') else '')) + '</span>', ('<div class="ans">→ ' + ' <span class="or">hoặc</span> '.join(f'<u>{esc(x)}</u>' for x in it['a'][:2]) + '</div>') if key else '<div class="ln"></div>')
def exercises(key=False):
    o = ['<div class="big" style="break-before:page">PHẦN B · BÀI TẬP</div>']
    PT = {'pron': ('I', 'Pronunciation'), 'voc': ('II', 'Vocabulary'), 'wf': ('III', 'Word form'), 'gram': ('IV', 'Grammar'), 'listen': ('V', 'Listening'),
          'speak': ('VI', 'Speaking'), 'read': ('VII', 'Reading'), 'write': ('VIII', 'Writing')}
    cur = None
    for s in SECS:
        if s['part'] == 'learn': continue
        if s['part'] != cur:
            cur = s['part']
            o.append(part(*PT[cur]) if cur in PT else '<div class="big" style="break-before:page">PHẦN C · UNIT TEST (64 câu)</div>')
        sid = s['id']
        o.append(f'<p class="ins"><b>{s["tag"]}. {esc(s["title"])}</b> — {esc(s["ins"])}</p>')
        if s.get('bank'): o.append('<div class="bankb">' + ''.join(f'<span>{w}</span>' for w in s['bank']) + '</div>')
        if s.get('audio'): o.append(f'<p class="ins">🎧 File: {FILES[s["audio"]]} (có sẵn trong bài web)</p>')
        if s.get('passage'):
            if s.get('dic'): o.append(s['passage'])
            else:
                t = re.sub(r'</?span[^>]*>', '', s['passage']); t = re.sub(r'\[([^\]]+)\]', r'\1', t)
                t = re.sub(r'\{(\d+)\}', lambda m_: f'<b>({m_.group(1)})</b> ________', t)
                o.append(f'<div class="pass"><div class="t">{esc(s["ptitle"])}</div>{t}</div>')
        if s.get('essay'):
            E = s['essay']; o.append(f'<div class="ess"><ul>{"".join(f"<li>{x}</li>" for x in E["hints"])}</ul><b>Khung câu:</b> {" ".join(E["frame"])}</div>')
            o.append(f'<div class="lis"><b>Bài mẫu:</b> {esc(E["model"])}<br>{esc(E["vi"])}</div>' if key else '<div class="ln"></div>' * 9); continue
        if s.get('same'):
            o.append(opts(s['items'][0]['o'], 'op1'))
            if not key: o.append('<div class="abox" style="margin-top:4px">' + ''.join(f'<span>{it["n"]}. ____</span>' for it in s['items']) + '</div>'); continue
        if sid == 'v1':
            o.append('<div class="pics">' + ''.join(f'<div class="pc"><img src="{IMG}{it["pic"]}.svg"><div><b>{it["n"]}.</b> {gap(it["q"])}<div class="h">{"" if key else it["hint"]}</div>{kin(it, key)}</div></div>' for it in s['items']) + '</div>'); continue
        if s.get('ops'):
            o.append('<div class="mt2"><div>' + ''.join(f'<p><b>{it["n"]}.</b> {esc(it["q"])}</p>' for it in s['items']) + '</div><div>' + ''.join(f'<p><b>{L}.</b> {x}</p>' for L, x in zip('ABCDEFGH', s['ops'])) + '</div></div>')
            o.append('<div class="abox">' + ''.join(f'<span>{it["n"]}. {L4[it["a"]] if key else "___"}</span>' for it in s['items']) + '</div>'); continue
        img = any(it.get('img') for it in s['items'])
        o.append(('<div class="signs">' if img else '') + ''.join(render(it, s, key) for it in s['items']) + ('</div>' if img else ''))
        if key and s.get('script'): o.append(f'<div class="lis"><b>Tapescript:</b><br>{esc(s["script"]).replace(chr(10), "<br>")}</div>')
    o.append('<div class="end">✦ ✦ ✦ THE END ✦ ✦ ✦</div>'); return o
def keytable():
    o = ['<div class="big">BẢNG ĐÁP ÁN NHANH</div>']
    for s in SECS:
        if s['id'] == 'v1': continue
        pr = []
        for it in s['items']:
            if it['t'] == 'mcq': pr.append((it['n'], it['o'][it['a']] if s['id'] == 'p3' else L4[it['a']]))
            elif it['t'] == 'tf': pr.append((it['n'], 'T' if it['a'] else 'F'))
            elif it['t'] == 'pick': pr.append((it['n'], L4[it['a']]))
            elif it['t'] == 'input' and not it.get('wide'): pr.append((it['n'], it['a'][0]))
        if not pr: continue
        L = max(len(str(a)) for _, a in pr); per = 20 if L <= 2 else 12 if L <= 5 else 8 if L <= 11 else 6
        o.append(f'<p class="ins" style="margin:4px 0 0"><b>{s["tag"]}. {esc(s["title"])}</b></p>')
        for i in range(0, len(pr), per):
            ch = pr[i:i + per]
            o.append('<table class="kt"><tr>' + ''.join(f'<th>{n}</th>' for n, _ in ch) + '</tr><tr>' + ''.join(f'<td><b>{a}</b></td>' for _, a in ch) + '</tr></table>')
    return o
def fixes():
    r = [(s['tag'], it['n'], it['note']) for s in SECS for it in s['items'] if it.get('note')]
    return ['<p class="ins" style="margin-top:8px"><b>✎ Các câu đã chỉnh so với file gốc</b></p><ul class="gn">' + ''.join(f'<li><b>{a} câu {n}:</b> {esc(x)}</li>' for a, n, x in r) + '</ul>']
def page(body, title):
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}<style>{CSS}.ln.ld{{height:auto;padding-top:5px;font-weight:600}}.sgo{{margin-left:0!important}}</style></head><body>
<div class="wm">Ms.Uyên (Pu)</div>{''.join(body)}</body></html>"""
if __name__ == '__main__':
    de = [head('DE'), '<div class="who"><span>Name:</span><span class="s">Class:</span><span class="s">Date:</span></div>'] + learn() + exercises()
    ky = [head('KEY')] + keytable() + fixes() + ['<div class="big" style="break-before:page">A2 · WORD FORM: CÂU VẬN DỤNG</div>', families(True)] + exercises(True)
    open(WORK + '/de.html', 'w').write(page(de, 'Unit 7 Traffic – Worksheet')); open(WORK + '/key.html', 'w').write(page(ky, 'Unit 7 Traffic – Answer Key')); print('ok', TOTAL)
