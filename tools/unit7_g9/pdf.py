# -*- coding: utf-8 -*-
# PDF đề (không đáp án) + KEY chi tiết · Unit 7 lớp 9 · thương hiệu Ms.Uyên (Pu)
import json, re, html as H, sys, os
sys.path.insert(0, '/tmp/u7w')
from c_voc import GROUPS, FAM
D = json.load(open('/tmp/u7w/secs.json')); SECS = D['secs']; TOTAL = D['total']
L4 = 'ABCD'
def esc(x): return H.escape(str(x), quote=False)
def img(src):
    k, n = src.split(':', 1)
    if k == 'fe': return 'file:///tmp/u7w/fe/' + n.lower().replace(' ', '_') + '.png'
    return 'file:///tmp/u7w/svg/' + n + '.svg'
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,600;0,800;1,400;1,600&family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=Great+Vibes&family=Noto+Sans:wght@400;600&display=swap" rel="stylesheet">'
CSS = """
:root{--red:#8f0500;--grn:#044529;--ck:#ffecc5;--mw:#fffbe9;--brn:#562400}
*{box-sizing:border-box}
body{font-family:'Be Vietnam Pro',sans-serif;color:#1d1208;font-size:10.2pt;line-height:1.38;margin:0}
.ipa{font-family:'Noto Sans',sans-serif;font-size:.92em;color:#562400}
.hd{display:flex;align-items:center;gap:12px;border:2.5px solid var(--brn);border-radius:14px;padding:9px 12px;background:var(--mw);margin-bottom:8px}
.logo{width:64px;height:64px;border-radius:50%;background:var(--red);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;box-shadow:3px 3px 0 var(--grn)}
.logo b{font-family:'Playfair Display';font-style:italic;font-size:22pt;line-height:.9}.logo i{font-family:'Great Vibes';font-style:normal;font-size:11.5pt;line-height:1}
.ttl{flex:1}.ttl h1{font-family:'Playfair Display';font-size:16pt;margin:0;line-height:1.1;color:var(--red)}.ttl h1 em{font-style:italic;color:var(--grn)}
.ttl .k{font-size:7pt;letter-spacing:.3em;text-transform:uppercase;margin:1px 0 2px;font-weight:800;color:var(--grn)}
.ttl h2{font-size:13pt;margin:0;font-weight:800}.ttl p{margin:0;font-size:8.3pt;color:#5a4636}
.sc{border:2px solid var(--brn);border-radius:10px;width:90px;text-align:center;padding:4px 0;background:#fff}
.sc small{display:block;font-size:6.5pt;letter-spacing:.3em;font-weight:800}.sc b{font-family:'Playfair Display';font-style:italic;font-size:20pt;font-weight:400}
.sc .tag{background:var(--red);color:#fff;font-size:6.5pt;font-weight:800;margin-top:3px;padding:2px 0}
.who{display:flex;gap:14px;font-size:9pt;margin:2px 0 8px}.who span{flex:1;border-bottom:1px solid #1d1208}.who span.s{flex:.6}
.big{font-family:'Playfair Display';font-size:14pt;color:#fff;background:var(--grn);border-radius:10px;padding:4px 12px;margin:12px 0 6px;break-after:avoid;display:flex;justify-content:space-between;align-items:center}
.big small{font-family:'Be Vietnam Pro';font-size:8pt;font-weight:600;opacity:.9}
.part{display:flex;align-items:center;gap:8px;margin:12px 0 5px;break-after:avoid}
.part .pill{background:var(--red);color:#fff;font-weight:800;font-size:8.5pt;padding:2px 10px;border-radius:99px;white-space:nowrap}
.part h3{margin:0;font-size:10.5pt;white-space:nowrap}.part::after{content:"";flex:1;border-bottom:1.5px solid var(--red)}
.sk{font-weight:900;color:var(--grn);font-size:11pt;margin:14px 0 2px;letter-spacing:.05em;break-after:avoid}
.ins{font-size:8.6pt;font-style:italic;margin:0 0 4px}
/* vocab */
.gh{display:flex;align-items:baseline;gap:8px;margin:8px 0 4px;break-after:avoid}.gh b{font-size:10.5pt;color:var(--red)}.gh i{font-size:8.5pt;color:#5a4636}
.vg{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}
.vc{display:flex;gap:7px;align-items:center;border:1.3px solid #d9c3a0;border-radius:10px;padding:3px 7px;background:#fff;break-inside:avoid}
.vc img{width:38px;height:38px;object-fit:contain;flex:none}.vc .n{font-weight:800;color:var(--grn);font-size:8pt;min-width:14px}
.vc .w{font-weight:800}.vc .pos{font-size:7.5pt;font-style:italic;color:var(--red)}.vc .m{font-size:8.8pt}.vc .c{font-size:7.8pt;color:#5a4636;font-style:italic}
/* word form */
table{border-collapse:collapse;width:100%;font-size:8.3pt;margin:4px 0 8px}
td,th{border:1px solid #b99c74;padding:2px 5px;text-align:left;vertical-align:top}
th{background:var(--grn);color:#fff;font-size:8pt}
tr:nth-child(even) td{background:#fffbe9}
.wf td:first-child{font-weight:800;color:var(--red);white-space:nowrap}
.dash{color:#bbb}
/* grammar */
.gbox{border:2px solid var(--red);border-radius:12px;padding:6px 12px;margin:4px 0 8px;break-inside:avoid;background:#fff}
.fm{font-size:11pt;font-weight:800;text-align:center;background:var(--ck);border-radius:8px;padding:5px;margin:3px 0 6px}
.fm span{color:var(--red)}
.g3{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:8px}.g3 table{margin:0;font-size:8pt}
.gnote{font-size:8.4pt;margin:4px 0 0}.gnote li{margin:1px 0}
.ex{font-size:8.4pt;margin:2px 0}.ex i{color:var(--grn)}
/* items */
.it{margin:0 0 5px;break-inside:avoid}.it .q{display:flex;gap:5px}.it .n{font-weight:800;min-width:22px;text-align:right;color:var(--red)}
.op4{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 10px;margin:2px 0 0 27px}
.op{display:grid;grid-template-columns:1fr 1fr;gap:1px 18px;margin:2px 0 0 27px}
.op1{display:grid;grid-template-columns:1fr;gap:1px;margin:2px 0 0 27px}
.ln{margin:3px 0 0 27px;border-bottom:1px dashed #8a7357;height:18px;font-size:9pt;color:#5a4636}
.ln2{margin:0 0 0 27px;border-bottom:1px dashed #8a7357;height:20px}
.inl .op4,.inl .op{margin:0}
.wfw{font-weight:800;font-style:italic;color:var(--grn)}
.pass{border:1.4px solid var(--brn);border-radius:10px;padding:6px 11px;margin:3px 0 7px;text-align:justify;font-size:9.7pt;line-height:1.45;background:#fffdf6}
.pass .t{font-weight:800;text-align:center;margin-bottom:3px;color:var(--red)}.pass p{margin:0 0 4px}
.gp{font-weight:800;color:var(--red)}
.sg{display:grid;grid-template-columns:200px 1fr;gap:10px;border:1.3px solid #d9c3a0;border-radius:10px;padding:5px 8px;margin:0 0 6px;break-inside:avoid;align-items:center}
.sg img{width:200px;border-radius:6px}.sg .op1{margin-left:27px}
.aud{border:1.6px dashed var(--grn);border-radius:10px;padding:5px 10px;font-size:8.6pt;margin:2px 0 6px}
.tf{display:flex;gap:6px}.tf .q{flex:1}.tf .bx{font-weight:800;font-size:8.6pt;white-space:nowrap}
/* key */
.ans{margin:2px 0 0 27px;font-weight:800;font-size:10pt;color:var(--grn)}
.ans .or{font-weight:600;font-style:italic;font-size:8.5pt;color:#5a4636}
.nt{margin:1px 0 0 27px;font-size:8.2pt}
.nt .tg{border:1px solid var(--red);color:var(--red);border-radius:4px;padding:0 4px;font-size:7.3pt;font-weight:800;margin-right:4px}
.kt td{text-align:center;padding:1px 2px}.kt td b{font-size:9.2pt}.kt th{font-size:7.4pt;padding:1px 2px;text-align:center}
.fix{background:#fff3d6;border:1.3px solid var(--red);border-radius:10px;padding:5px 10px;font-size:8.4pt;margin:6px 0 8px}
.scr{font-size:8.6pt;border-left:3px solid var(--grn);padding-left:8px;margin:3px 0 8px}.scr p{margin:0 0 3px}
.end{text-align:center;font-weight:800;margin:14px 0;color:var(--red)}
.pb{break-before:page}
"""

def head(kind):
    right = (f'<div class="sc"><small>SCORE</small><b>/{TOTAL}</b></div>' if kind == 'DE'
             else '<div class="sc"><small>ANSWER KEY</small><b>✓</b><div class="tag">ĐÁP ÁN CHI TIẾT</div></div>')
    return f'''<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ttl"><div class="k">Tiếng Anh 9 · Global Success · Unit 7</div><h1>Ms.Uyên <em>(Pu)</em> Classroom</h1>
<h2>Natural Wonders of the World · {'Worksheet' if kind=='DE' else 'Answer Key'}</h2><p>Vocabulary · Word forms · Grammar · {TOTAL} câu luyện tập (phát âm, từ vựng, ngữ pháp, giao tiếp, đọc hiểu, nghe)</p></div>{right}</div>''' + \
        ('<div class="who"><span>Name: </span><span class="s">Class: </span><span class="s">Date: </span></div>' if kind == 'DE' else '')

def vocab():
    o = ['<div class="big">A. VOCABULARY <small>50 từ · chia 4 nhóm chủ đề · có hình minh hoạ</small></div>']
    n = 1
    for gid, en, vn, ws in GROUPS:
        o.append(f'<div class="gh"><b>{esc(en)}</b><i>{esc(vn)} · {len(ws)} từ</i></div><div class="vg">')
        for w, pos, ipa, m, im, col, ex in ws:
            o.append(f'<div class="vc"><span class="n">{n}</span><img src="{img(im)}"><div><span class="w">{esc(w)}</span> <span class="pos">({esc(pos)})</span> <span class="ipa">{esc(ipa)}</span><div class="m">{esc(m)}</div><div class="c">→ {esc(col)}</div></div></div>')
            n += 1
        o.append('</div>')
    return ''.join(o)

def wordform():
    cell = lambda x: '<span class="dash">–</span>' if x == '−' else esc(x)
    rows = ''.join(f'<tr><td>{i}. {esc(r[0])}</td>' + ''.join(f'<td>{cell(x)}</td>' for x in r[1:]) + '</tr>' for i, r in enumerate(FAM, 1))
    return f'''<div class="big pb">B. WORD FORMS <small>Họ từ · đọc theo hàng ngang · ≠ = từ trái nghĩa</small></div>
<table class="wf"><tr><th>Word family</th><th>Verb</th><th>Noun (sự vật / sự việc)</th><th>Noun (người)</th><th>Adjective</th><th>Adverb</th></tr>{rows}</table>'''

def grammar():
    return '''<div class="big">C. GRAMMAR · REPORTED SPEECH: YES/NO QUESTIONS <small>Câu tường thuật – câu hỏi Yes/No</small></div>
<div class="gbox"><div class="fm">S + <span>asked (+ O) / wanted to know / wondered</span> + <span>if / whether</span> + S + V (lùi thì)</div>
<div class="ex">“Do you like hiking, Nam?” Lan asked. → <i>Lan asked Nam <b>if / whether he liked</b> hiking.</i></div>
<div class="ex">“Have you ever visited Ha Long Bay?” he asked me. → <i>He asked me <b>whether I had ever visited</b> Ha Long Bay.</i></div>
<div class="g3">
<table><tr><th colspan="2">1. Lùi thì</th></tr>
<tr><td>V(s/es) · am/is/are</td><td>V2/ed · was/were</td></tr><tr><td>am/is/are + V-ing</td><td>was/were + V-ing</td></tr>
<tr><td>have/has + V3</td><td>had + V3</td></tr><tr><td>V2/ed (did + V)</td><td>had + V3</td></tr><tr><td>was/were + V-ing</td><td>had been + V-ing</td></tr>
<tr><td>will · can · may · must</td><td>would · could · might · had to</td></tr><tr><td>am/is/are going to</td><td>was/were going to</td></tr></table>
<table><tr><th colspan="2">2. Đại từ</th></tr><tr><td>I / we</td><td>theo người <b>nói</b></td></tr><tr><td>you</td><td>theo người <b>nghe</b></td></tr><tr><td>he / she / they</td><td>giữ nguyên</td></tr>
<tr><td>my / your / our</td><td>his / her / their…</td></tr><tr><td>this / these</td><td>that / those</td></tr><tr><td>here</td><td>there</td></tr></table>
<table><tr><th colspan="2">3. Thời gian</th></tr><tr><td>now</td><td>then</td></tr><tr><td>today / tonight</td><td>that day / that night</td></tr><tr><td>tomorrow</td><td>the following day</td></tr>
<tr><td>yesterday</td><td>the day before</td></tr><tr><td>next week</td><td>the following week</td></tr><tr><td>last week</td><td>the week before</td></tr><tr><td>… ago</td><td>… before</td></tr></table></div>
<ul class="gnote"><li>⚠️ Bỏ <b>do / does / did</b>, đưa về trật tự <b>S + V</b>, bỏ dấu “?”. <b>wanted to know / wondered</b> không có tân ngữ.</li>
<li>Chỉ dùng <b>WHETHER</b> (không dùng if): <i>whether or not</i> · sau giới từ · <i>whether to V</i>.</li>
<li><b>Không lùi thì</b> khi động từ tường thuật ở hiện tại (asks) hoặc khi nói sự thật khoa học (water boils at 100°C).</li>
<li>Từ hay gặp trong bài: <i>ranger</i> (kiểm lâm) · <i>tour guide</i> · <i>explorer</i> · <i>environmentalist</i> · <i>eco-tour</i> · <i>expedition</i> (chuyến thám hiểm) · <i>cavern</i> (hang động lớn).</li></ul></div>'''

def opts(o, under=False):
    txt = [x if under else esc(x) for x in o]
    plain = [re.sub('<[^>]+>', '', x) for x in o]
    m = max(len(x) for x in plain)
    cls = 'op4' if m <= 16 else 'op' if m <= 44 else 'op1'
    return f'<div class="{cls}">' + ''.join(f'<div><b>{L4[i]}.</b> {t}</div>' for i, t in enumerate(txt)) + '</div>'
def item(n, q, extra=''):
    if not q and extra.startswith('<div class="op4') or (not q and extra.startswith('<div class="op"')):
        i = extra.index('</div></div>') + 12
        return f'<div class="it"><div class="q"><span class="n">{n}.</span><div style="flex:1" class="inl">{extra[:i]}</div></div>{extra[i:]}</div>'
    return f'<div class="it"><div class="q"><span class="n">{n}.</span><span>{q or ""}</span></div>{extra}</div>'
def keyl(a, g):
    return f'<div class="ans">→ {a}</div>' + (f'<div class="nt"><span class="tg">Giải thích</span>{g}</div>' if g else '')
def multi(a): return f'{esc(a[0])}' + ''.join(f' <span class="or">hoặc</span> {esc(x)}' for x in a[1:])
def gapH(q): return q.replace('___', '<span class="gap">________</span>')

def passages(s):
    o = []
    for t, p in s['passages']:
        if isinstance(p, list): body = ''.join(f'<p>{esc(x)}</p>' for x in p)
        else: body = ''.join('<p>' + re.sub(r'\{(\d+)\}', r'<span class="gp">(\1) ________</span>', esc(x)) + '</p>' for x in p.split('\n\n'))
        o.append(f'<div class="pass"><div class="t">{esc(t)}</div>{body}</div>')
    return ''.join(o)

def body(key):
    o = []
    for s in SECS:
        if s.get('part'): o.append(f'<div class="sk">{esc(s["part"])}</div>')
        if not s.get('cont'):
            o.append(f'<div class="part"><span class="pill">Ex. {s["tag"]}</span><h3>{esc(s["title"])}</h3></div><p class="ins">{esc(s["ins"])}</p>')
        if s.get('passages'): o.append(passages(s))
        if s.get('audio'):
            o.append('<div class="aud">🎧 Bài nghe: mở bài tương tác trên web <b>msuyenclassroom.com</b> (Khối 9 · Unit 7) để nghe file audio. Nghe 2 lần.</div>')
        for it in s['items']:
            n = it['n']
            if it['type'] == 'mcq':
                ex = opts(it['o'], it.get('under'))
                if key:
                    a = f"{L4[it['a']]}. {it['o'][it['a']] if it.get('under') else esc(it['o'][it['a']])}"
                    g = it['g']
                    if it.get('m'):
                        g += '<br>' + ' · '.join(f"<b>{L4[j]}</b> {('<span class=ipa>'+esc(it['p'][j])+'</span> ') if it.get('p') else ''}{esc(it['m'][j])}" for j in range(4))
                    ex += keyl(a, g)
                q = it.get('q')
                if it.get('img'):
                    o.append(f'<div class="sg"><img src="file:///tmp/u7w/signs/sign{it["img"][-5]}.jpg"><div>{item(n, esc(q), ex)}</div></div>'); continue
                if it.get('blank') and not q: q = f'<i>Blank ({n})</i>' if False else ''
                o.append(item(n, q if (q and '<' in q) else (gapH(esc(q)) if q else ''), ex))
            elif it['type'] == 'tf':
                ex = keyl('TRUE' if it['a'] else 'FALSE', it['g']) if key else ''
                o.append(f'<div class="it"><div class="q tf"><span class="n">{n}.</span><span class="q">{esc(it["q"])}</span><span class="bx">T ☐ &nbsp; F ☐</span></div>{ex}</div>')
            else:
                q = it['q']
                if '@@' in q:
                    stem = gapH(esc(q).replace('@@', '___')) + (f' <span class="wfw">({esc(it["w"])})</span>' if it.get('w') else '')
                    if key: o.append(item(n, stem, keyl(multi(it.get('k') or it['a']), it.get('g'))))
                    else: o.append(item(n, stem))
                else:
                    stem = esc(q)
                    if it.get('lead'): line = f'<div class="ln">→ {esc(it["lead"])} …</div>'
                    else: line = '<div class="ln">→ </div>'
                    if key: o.append(item(n, stem, keyl(multi(it.get('k') or it['a']), it.get('g'))))
                    else: o.append(item(n, stem, line))
        if key and s.get('script'):
            o.append('<div class="scr"><b>Transcript:</b>' + ''.join(f'<p>{esc(p)}</p>' for p in s['script']) + '</div>')
    return ''.join(o)

FIX = '''<div class="fix"><b>📌 Ghi chú soát key (so với file gốc):</b><br>
• Ex. II.1–II.2 (câu gốc 6): key gốc để trống → đáp án <b>destroy</b>.<br>
• Ex. III.1 (câu gốc 53 “She wanted to know ___ we had visited…”): key gốc ghi <b>C. who</b> là sai → sửa <b>A. if</b>.<br>
• Ex. III.1 (câu gốc 71): phương án A “endangers” cũng có thể coi là đúng (sự thật hiển nhiên) → đổi A thành “endanger” để chỉ còn đáp án B. endangered.<br>
• Ex. III.1 (câu gốc 76): “if … or not” vẫn đúng ngữ pháp → sửa câu thành “___ or not he had broken…” để chỉ còn WHETHER.<br>
• Ex. III.7 (câu gốc Ex4.4): câu trực tiếp không có người nghe nhưng đáp án có “the tour guide” → thêm “Mai asked the tour guide”.<br>
• Ex. III.8 (câu gốc Ex19.15): sự kiện lịch sử có mốc thời gian → chấp nhận cả “had established” và “established”.</div>'''

def keytable():
    rows = []
    for s in SECS:
        mc = [it for it in s['items'] if it['type'] in ('mcq', 'tf')]
        if not mc: continue
        cells = ''.join(f'<td>{it["n"]}<br><b>{(L4[it["a"]] if it["type"]=="mcq" else ("T" if it["a"] else "F"))}</b></td>' for it in mc)
        rows.append(f'<tr><th style="width:70px">Ex. {s["tag"]}</th>{cells}</tr>')
    return '<div class="part"><span class="pill">Bảng đáp án nhanh</span><h3>Trắc nghiệm & True/False</h3></div><table class="kt">' + ''.join(rows) + '</table>'

def page(b, title):
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}<style>{CSS}</style></head><body>{b}<div class="end">✦ Good luck! – Ms.Uyên (Pu) ✦</div></body></html>'

def de(): return page(head('DE') + vocab() + wordform() + grammar() + '<div class="big">D. PRACTICE <small>' + str(TOTAL) + ' câu · thứ tự đã được xáo trộn</small></div>' + body(False), 'Unit 7 Worksheet')
def key(): return page(head('KEY') + FIX + keytable() + '<div class="big">D. PRACTICE · ANSWER KEY</div>' + body(True), 'Unit 7 Answer Key')
if __name__ == '__main__':
    open('/tmp/u7w/de.html', 'w').write(de()); open('/tmp/u7w/key.html', 'w').write(key()); print('ok')
