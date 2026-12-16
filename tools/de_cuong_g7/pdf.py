# -*- coding: utf-8 -*-
import re, random, html as H, sys
sys.path.insert(0, '/home/user/g7w')
from c_phon import SOUND, STRESS
from c_mcq import MCQ
from c_rest import *

src = open('/mnt/project-files/grammar-reported-speech/nguon/pdf.py').read()
CSS = re.search(r'CSS = """(.*?)"""', src, re.S).group(1)
FONTS = re.search(r"FONTS = '(.*?)'\n", src).group(1).replace('family=Great+Vibes', 'family=Great+Vibes&family=Source+Serif+4:ital,wght@0,400;1,400')
CSS += """
.op4{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 10px;margin:2px 0 0 27px}
.big{font-family:'Playfair Display';font-size:15pt;text-align:center;border:2px solid #111;border-radius:8px;padding:3px;margin:14px 0 6px;letter-spacing:.05em}
.sub{font-weight:800;font-size:9.6pt;margin:8px 0 3px;border-left:4px solid #111;padding-left:6px;break-after:avoid}
.sg{display:grid;grid-template-columns:1fr 170px;gap:10px;border:1.2px solid #111;border-radius:7px;padding:5px 8px;margin:0 0 6px;break-inside:avoid;align-items:center}
.sg img{width:170px;max-height:120px;object-fit:contain;filter:grayscale(1)}
.sg .op{grid-template-columns:1fr;margin-left:27px}
.pass{border:1.2px solid #111;border-radius:7px;padding:5px 10px;margin:3px 0 6px;text-align:justify;font-size:9.8pt;line-height:1.45;break-inside:avoid}
.pass .t{font-weight:800;text-align:center;margin-bottom:2px}
.pass .gp{font-weight:800}
.dent{border:1.3px solid #111;border-radius:7px;padding:4px 10px;margin:8px 0 3px;break-inside:avoid;font-size:9.1pt}
.dent .dh b{font-family:'Playfair Display';font-size:13pt}.dent ul{margin:1px 0 0 16px;padding:0;columns:2;column-gap:16px}.dent li{font-style:italic}.dent .dd{font-style:italic}
.tf{float:right;font-weight:700;font-size:8.6pt}
.kt{font-size:8.6pt;margin:3px 0 8px}.kt td{text-align:center;padding:1px 2px}.kt td b{font-size:9.3pt}
.kt th{font-size:7.5pt;padding:1px 2px;text-align:center}
.ipa{font-family:'Source Serif 4',serif}
.inl .op4,.inl .op{margin:0}
.end{text-align:center;font-weight:800;margin:14px 0}
.tip{border:1.3px dashed #111;border-radius:7px;padding:4px 10px;font-size:8.4pt;margin:2px 0 7px;break-inside:avoid}
.tip b.h{display:block;font-size:8.6pt;letter-spacing:.05em}
.tip table{margin:2px 0}
.mix{font-size:8.6pt;color:#333}
.bank{font-size:8.6pt;margin:2px 0 0 27px;font-style:italic}
"""
import os
NOREAD = os.environ.get('NOREAD')=='1'
L4 = 'ABCD'
R = random.Random(2026_07)
def sh(lst):
    l = list(lst); R.shuffle(l); return l
def esc(x): return H.escape(x, quote=False)
def gapq(q, w=8): return esc(q).replace('___', '<span class="gap">' + '_' * w + '</span>')
def gapH(q, w=8): return q.replace('___', '<span class="gap">' + '_' * w + '</span>')

# ---------- dữ liệu đã xáo ----------
SOUND_S, STRESS_S = sh(SOUND), sh(STRESS)
CAT = {k: sh([m for m in MCQ if m[0] == k]) for k in ['V', 'G', 'P', 'C', 'R', 'VF']}
SIGNS_S = sh(SIGNS)
VFW_S, WF_S, RW_S, REARR_S = sh(VFW), sh(WF), sh(RW), sh(REARR)
DICT_S = sh(DICT)
CLOZE_S, READ_S = sh(CLOZE), sh(READ)

NREAD = sum(len(r) for _, _, r in CLOZE) + sum(len(r) for _, _, r in READ)
NDICT = sum(len(d[5]) for d in DICT)
TOTAL = (-NREAD if NOREAD else 0) + len(SOUND) + len(STRESS) + len(MCQ) + len(VFW) + len(WF) + len(SIGNS) + NDICT + NREAD + len(REARR) + len(RW)

def head(kind):
    right = (f'<div class="sc"><small>SCORE</small><b>/{TOTAL}</b></div>' if kind == 'DE'
             else '<div class="sc"><small>ANSWER KEY</small><b>✓</b><div class="tag">ĐÁP ÁN CHI TIẾT</div></div>')
    return f'''<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ttl"><h1>Ms.Uyên <em>(Pu)</em> Classroom</h1>
<div class="k">Tiếng Anh 7 · Global Success · Units 1–6</div><h2>Đề cương tổng hợp ôn tập Cuối học kì I · {'Revision' if kind=='DE' else 'Answer Key'}</h2><p>{TOTAL} câu · {'8' if NOREAD else '9'} dạng bài{' (bản không có đoạn văn)' if NOREAD else ''} · câu hỏi đã được xáo trộn trong từng phần</p></div>{right}</div>''' + \
        ('<div class="who"><span>Name: </span><span class="s">Class: </span><span class="s">Date: </span></div>' if kind == 'DE' else '')

def part(tag, title, ins=''):
    return f'<div class="part"><span class="pill">{tag}</span><h3>{esc(title)}</h3></div>' + (f'<p class="ins">{ins}</p>' if ins else '')
def sub(t): return f'<div class="sub">{t}</div>'
def opts(o, under=False):
    txt = [x if under else esc(x) for x in o]
    plain = [re.sub('<[^>]+>', '', x) for x in o]
    m = max(len(x) for x in plain)
    cls = 'op4' if m <= 18 else 'op'
    return f'<div class="{cls}">' + ''.join(f'<div><b>{L4[i]}.</b> {t}</div>' for i, t in enumerate(txt)) + '</div>'
def item(n, q, extra=''):
    if q == '' and extra.startswith('<div class="op'):
        i = extra.index('</div></div>') + 12
        return f'<div class="it"><div class="q"><span class="n">{n}.</span><div style="flex:1" class="inl">{extra[:i]}</div></div>{extra[i:]}</div>'
    return f'<div class="it"><div class="q"><span class="n">{n}.</span><span>{q}</span></div>{extra}</div>'
def ansline(a, g, tag='Giải thích'):
    return f'<div class="ans">→ <u>{a}</u></div><div class="nt"><span class="tg">{tag}</span>{g}</div>'
def multi(a):
    return f'<u>{esc(a[0])}</u>' + ''.join(f' <span class="or">hoặc</span> <u>{esc(x)}</u>' for x in a[1:])

TIPS = {
 'phon': '''<div class="tip"><b class="h">✎ GHI NHỚ NHANH</b>
<b>Đuôi -ed:</b> /ɪd/ sau t, d · /t/ sau p, k, f, s, ʃ, tʃ (stopped, cooked, washed, watched) · /d/ các trường hợp còn lại (played, loved).<br>
<b>Đuôi -s/-es:</b> /ɪz/ sau s, z, ʃ, tʃ, dʒ (washes) · /s/ sau p, t, k, f, θ (helps) · /z/ các trường hợp còn lại (sings, goes).<br>
<b>Trọng âm:</b> danh từ/tính từ 2 âm tiết thường nhấn âm 1 · động từ 2 âm tiết thường nhấn âm 2 · đuôi <i>-ity, -ian, -tion, -ic</i> nhấn ngay trước đuôi · đuôi <i>-eer, -ee, -oo</i> nhận trọng âm.</div>''',
 'vf': '''<div class="tip"><b class="h">✎ GHI NHỚ NHANH</b>
<b>Hiện tại đơn</b> (always, usually, often, every…, lịch trình): S số ít + V-s/es · <b>Quá khứ đơn</b> (yesterday, last…, …ago): V-ed / V cột 2, phủ định didn't + V.<br>
<b>V + V-ing:</b> enjoy, like, love, dislike, avoid, spend time, be into, be interested in, be fond of, be keen on, What/How about…? · <b>V + to V:</b> would like, would prefer, allow sb, decide, want.</div>''',
 'wf': '''<div class="tip"><b class="h">✎ GHI NHỚ NHANH</b> Xác định từ loại trước khi đổi dạng:
<b>a/an/the/my/sau giới từ</b> + <u>danh từ</u> (-tion, -ment, -ness, -ity, -er/-or/-ist chỉ người) · <b>be/feel/look/very</b> + <u>tính từ</u> (-ful, -less, -ous, -al, -y, -ive, -ic; -ed chỉ cảm xúc, -ing chỉ tính chất) · bổ nghĩa động từ → <u>trạng từ</u> (-ly) · thiếu động từ → chia thì. Nghĩa phủ định → un-, im-, -less.</div>''',
 'rw': '''<div class="tip"><b class="h">✎ CẤU TRÚC VIẾT LẠI CÂU HAY GẶP</b>
<table><tr><td>like / love / enjoy + V-ing</td><td>= be interested in / keen on / fond of / into + V-ing · My hobby is + V-ing · find + V-ing + adj</td></tr>
<tr><td>Let's + V</td><td>= Why don't we + V? = What / How about + V-ing? = Shall we + V?</td></tr>
<tr><td>It takes sb + time + to V</td><td>= sb + spend(s) + time + V-ing</td></tr>
<tr><td>A + adj-er / more adj + than B</td><td>= B + not as + adj + as + A · the same as ≠ different from · be like</td></tr>
<tr><td>little / few</td><td>= not much (N không đếm được) / not many (N đếm được)</td></tr>
<tr><td>because ↔ so</td><td>Because + nguyên nhân, kết quả = Nguyên nhân, so + kết quả</td></tr>
<tr><td>A … B … too.</td><td>= Both A and B + V số nhiều · S + both V1 and V2</td></tr></table></div>''',
}

def mcq_block(lst, key, start=1):
    o = []
    for i, (_, q, op, a, g) in enumerate(lst):
        ex = opts(op) + (ansline(f'{L4[a]}. {esc(op[a])}', g) if key else '')
        o.append(item(start + i, gapq(q), ex))
    return o

def phon_block(lst, key, under):
    o = []
    for i, (w, ipa, a, g) in enumerate(lst):
        ex = opts(w, under)
        if key:
            cmp = ' · '.join(f'<b>{L4[j]}</b> <span class="ipa">{ipa[j]}</span>' for j in range(4))
            ex += ansline(f'{L4[a]}. {w[a] if under else esc(w[a])}', g) + f'<div class="nt"><span class="tg">Phiên âm</span>{cmp}</div>'
        o.append(item(i + 1, '', ex))
    return o

def body(key):
    o = [head('KEY' if key else 'DE')]
    # I
    o.append(part('I', 'Phonetics · Phát âm & Trọng âm'))
    o.append(TIPS['phon'])
    o.append(sub(f'A. Pronunciation · Choose the word whose underlined part is pronounced differently from the others. ({len(SOUND)} câu)'))
    o += phon_block(SOUND_S, key, True)
    o.append(sub(f'B. Stress · Choose the word which has a different stress pattern from the others. ({len(STRESS)} câu)'))
    o += phon_block(STRESS_S, key, False)
    # II
    nII = sum(len(CAT[k]) for k in 'VGPCR')
    o.append(part('II', 'Vocabulary & Grammar · Trắc nghiệm', f'Choose the best answer (A, B, C or D) to complete each sentence or conversation. ({nII} câu)'))
    n = 1
    for k, t in [('V', 'A. Vocabulary · Từ vựng'), ('G', 'B. Grammar · Ngữ pháp (so sánh, lượng từ, câu hỏi…)'), ('P', 'C. Prepositions · Giới từ'), ('C', 'D. Connectives · Liên từ'), ('R', 'E. Everyday English · Chọn câu đáp phù hợp')]:
        o.append(sub(f'{t} ({len(CAT[k])} câu)'))
        o += mcq_block(CAT[k], key, n); n += len(CAT[k])
    # III Verb form
    o.append(part('III', 'Verb form · Chia động từ'))
    o.append(TIPS['vf'])
    o.append(sub(f'A. Choose the correct form of the verb. ({len(CAT["VF"])} câu)'))
    o += mcq_block(CAT['VF'], key, 1)
    o.append(sub(f'B. Write the correct form of the verb in brackets. ({len(VFW)} câu)'))
    for i, (q, w, a, g) in enumerate(VFW_S):
        o.append(item(len(CAT['VF']) + i + 1, gapq(q, 16) + f' <b>({esc(w)})</b>', ansline(esc(a[0]), g, 'Mẹo') if key else ''))
    # IV Word form
    o.append(part('IV', 'Word form · Từ loại', f'Use the correct form of the word given in brackets to complete each sentence. ({len(WF)} câu)'))
    o.append(TIPS['wf'])
    for i, (q, w, a, g) in enumerate(WF_S):
        o.append(item(i + 1, gapq(q, 16) + f' <b>({esc(w)})</b>', (f'<div class="ans">→ {multi(a)}</div><div class="nt"><span class="tg">Mẹo</span>{g}</div>') if key else ''))
    # V Signs
    o.append(part('V', 'Signs & Notices · Biển báo', f'Look at the sign or the notice. Choose the best answer (A, B, C or D). ({len(SIGNS)} câu)'))
    for i, (im, q, op, a, g) in enumerate(SIGNS_S):
        ex = opts(op) + (ansline(f'{L4[a]}. {esc(op[a])}', g) if key else '')
        o.append(f'<div class="sg"><div>{item(i+1, "<b>"+esc(q)+"</b>", ex)}</div><img src="file:///home/user/g7w/img/{im}.png"></div>')
    # VI Dictionary
    o.append(part('VI', 'Dictionary entries · Tra từ điển', f'Look at the dictionary entries. Use what you get from each entry to complete the sentences with TWO or THREE words. ({NDICT} câu)'))
    n = 1
    for w, pos, ipa, de, ex, its in DICT_S:
        o.append(f'<div class="dent"><div class="dh"><b>{w}</b> ({pos}) <span class="ipa">{ipa}</span></div>' + ''.join(f'<div class="dd">{d}</div>' for d in de) + '<ul>' + ''.join(f'<li>{x}</li>' for x in ex) + '</ul></div>')
        for q, a, g in its:
            o.append(item(n, gapq(q, 22), (f'<div class="ans">→ {multi(a)}</div><div class="nt"><span class="tg">Mẹo</span>{esc(g)}</div>') if key else '')); n += 1
    # VII Reading
    if not NOREAD:
     o.append(part('VII', 'Reading · Đọc hiểu', f'({NREAD} câu)'))
     o.append(sub('A. Read the passages and choose the word or phrase (A, B, C or D) that best fits each blank.'))
     n = 1
     for k, (ttl, ps, rows) in enumerate(CLOZE_S):
         base = n
         t = re.sub(r'\{(\d+)\}', lambda m: f'<span class="gp">({base + int(m.group(1)) - 1}) ________</span>', esc(ps))
         o.append(f'<div class="pass"><div class="t">Passage {k+1}. {esc(ttl)}</div>{t}</div>')
         for op, a, g in rows:
             o.append(item(n, '', opts(op) + (ansline(f'{L4[a]}. {esc(op[a])}', g) if key else ''))); n += 1
     o.append(sub('B. Read the passages. Decide whether the statements are TRUE (T) or FALSE (F), then choose the best answer (A, B, C or D).'))
     for k, (ttl, ps, rows) in enumerate(READ_S):
         o.append(f'<div class="pass"><div class="t">Passage {len(CLOZE_S)+k+1}. {esc(ttl)}</div>{esc(ps)}</div>')
         for r in rows:
             if r[0] == 'tf':
                 ex = ansline('TRUE' if r[2] else 'FALSE', r[3], 'Dẫn chứng') if key else ''
                 o.append(item(n, esc(r[1]) + ('' if key else ' <span class="tf">T / F</span>'), ex))
             else:
                 o.append(item(n, '<b>' + esc(r[1]) + '</b>', opts(r[2]) + (ansline(f'{L4[r[3]]}. {esc(r[2][r[3]])}', r[4]) if key else '')))
             n += 1
    # VIII Rearrange
    o.append(part('VII' if NOREAD else 'VIII', 'Sentence building · Sắp xếp câu', f'Rearrange the words or phrases to make complete sentences. ({len(REARR)} câu)'))
    for i, (ws, lead, a, g) in enumerate(REARR_S):
        if key:
            o.append(item(i + 1, f'<span class="kq">{esc(ws)}</span>', ansline(esc(a), g, 'Mẹo')))
        else:
            o.append(item(i + 1, esc(ws) + ' /', f'<div class="ln">→ {esc(lead)}</div>'))
    # IX Rewrite
    o.append(part('VIII' if NOREAD else 'IX', 'Rewrite · Viết lại câu', f'Rewrite each sentence so that it has the same meaning as the sentence before it. ({len(RW)} câu)'))
    o.append(TIPS['rw'])
    for i, (q, lead, a, g) in enumerate(RW_S):
        if key:
            o.append(item(i + 1, f'<span class="kq">{esc(q)}</span>', f'<div class="ans">→ {multi(a)}</div><div class="nt"><span class="tg">Mẹo</span>{g}</div>'))
        else:
            o.append(item(i + 1, esc(q), f'<div class="ln">→ {esc(lead)}</div>'))
    o.append('<div class="end">✦ ✦ ✦ THE END ✦ ✦ ✦</div>')
    if key: o += keytable()
    return o

def keytable():
    def tbl(title, pairs, per=20):
        out = f'<div class="sub">{title}</div>'
        for i in range(0, len(pairs), per):
            ch = pairs[i:i+per]
            out += '<table class="kt"><tr>' + ''.join(f'<th>{n}</th>' for n, _ in ch) + '</tr><tr>' + ''.join(f'<td><b>{a}</b></td>' for _, a in ch) + '</tr></table>'
        return out
    o = ['<div class="big" style="break-before:page">BẢNG ĐÁP ÁN NHANH (trắc nghiệm)</div>']
    o.append(tbl('I.A Pronunciation', [(i+1, L4[r[2]]) for i, r in enumerate(SOUND_S)]))
    o.append(tbl('I.B Stress', [(i+1, L4[r[2]]) for i, r in enumerate(STRESS_S)]))
    allii = [m for k in 'VGPCR' for m in CAT[k]]
    o.append(tbl('II. Vocabulary & Grammar', [(i+1, L4[r[3]]) for i, r in enumerate(allii)]))
    o.append(tbl('III.A Verb form', [(i+1, L4[r[3]]) for i, r in enumerate(CAT['VF'])]))
    o.append(tbl('V. Signs & Notices', [(i+1, L4[r[3]]) for i, r in enumerate(SIGNS_S)]))
    rd = [L4[a] for _, _, rows in CLOZE_S for _, a, _ in rows] + [('T' if r[2] else 'F') if r[0] == 'tf' else L4[r[3]] for _, _, rows in READ_S for r in rows]
    if not NOREAD: o.append(tbl('VII. Reading', [(i+1, a) for i, a in enumerate(rd)]))
    return o

def page(b, title):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}<style>{CSS}</style></head><body>
<div class="wm">Ms.Uyên (Pu)</div>{''.join(b)}</body></html>'''

if __name__ == '__main__':
    sfx = '_nr' if NOREAD else ''
    open(f'/home/user/g7w/de{sfx}.html', 'w').write(page(body(False), 'Đề cương HK1 TA7 – Đề'))
    open(f'/home/user/g7w/key{sfx}.html', 'w').write(page(body(True), 'Đề cương HK1 TA7 – Key'))
    print('TOTAL', TOTAL, {k: len(v) for k, v in CAT.items()}, 'WF', len(WF), 'RW', len(RW), 'DICT', NDICT, 'READ', NREAD)
