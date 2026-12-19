# -*- coding: utf-8 -*-
# data.js cho bài web Unit 7 lớp 9 + danh sách câu cần thu giọng (speech.json)
import json, re, sys
sys.path.insert(0, '/tmp/u7w')
from c_voc import GROUPS, FAM, MEAN
OUT = sys.argv[1]
D = json.load(open('/tmp/u7w/secs.json')); SECS = D['secs']
def img(src):
    k, n = src.split(':', 1)
    return 'img/' + (n.lower().replace(' ', '_') + '.webp' if k == 'fe' else n + '.svg')
LEARN = dict(groups=[dict(id=g, en=en, vn=vn, w=[dict(w=w, pos=p, ipa=i, m=m, img=img(im), col=c, ex=e) for w, p, i, m, im, c, e in ws]) for g, en, vn, ws in GROUPS],
             fam=[list(r) for r in FAM])
VOC = {k.lower(): [v[0], '', v[1]] for k, v in MEAN.items()}
for g in LEARN['groups']:
    for x in g['w']: VOC[x['w'].lower()] = [x['ipa'], x['pos'], x['m']]
GRAM = {
 'g1': ["S + asked (+ O) / wanted to know / wondered + <b>if / whether</b> + S + V (lùi thì)", "Lùi thì: V → V2 · am/is/are → was/were · have V3 → had V3 · V2 → had V3 · will/can/may/must → would/could/might/had to", "<b>whether or not</b> · <b>whether to V</b> · sự thật khoa học không lùi thì"],
 'g2': ["Bỏ do/does/did · trật tự <b>if/whether + S + V</b> · lùi thì động từ"],
 'g7': ["Đổi: you → theo người nghe · I/we → theo người nói · this → that · here → there", "now → then · today → that day · tomorrow → the following day · yesterday → the day before · next/last week → the following week / the week before"],
}
GRAM['g8'] = GRAM['g7']
for s in SECS:
    for it in s['items']:
        if it['type'] == 'mcq' and it.get('q'): it['q'] = it['q'].replace('___', '<b class="gap">________</b>')
    s.setdefault('voc', []); s['gram'] = GRAM.get(s['id'], [])
    if s['id'] in ('p1', 'p2', 'v1', 'v2', 'v3'): s['vclosed'] = 1
LESSON = dict(key='g9-u7-natural-wonders', title='Unit 7 · Natural Wonders of the World', sub='Tiếng Anh 9 · Global Success · Unit 7', min=45)
js = '/* ===== Unit 7 · Natural Wonders of the World · Tiếng Anh 9 (Ms.Uyên) ===== */\n'
js += "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n"
js += 'const LESSON=' + json.dumps(LESSON, ensure_ascii=False) + ';\n'
js += 'const VOC=' + json.dumps(VOC, ensure_ascii=False) + ';\n'
js += 'const LEARN=' + json.dumps(LEARN, ensure_ascii=False) + ';\n'
js += 'const SECS=' + json.dumps(SECS, ensure_ascii=False) + ';\n'
open(OUT, 'w').write(js)

# ---- câu cần đọc ----
def plain(t): return re.sub(r'<[^>]+>', '', t)
def clean(t):
    t = plain(t).replace('…', ' ')
    t = re.sub(r'\bsb\b', 'somebody', t); t = re.sub(r'\bsth\b', 'something', t)
    return re.sub(r'\s+', ' ', t).strip()
S = []
for g in LEARN['groups']:
    for x in g['w']: S += [x['w'], x['ex'], x['col']]
for r in FAM:
    for c in r[1:]:
        for w in re.split(r'\s*[·≠]\s*', c):
            w = re.sub(r'\(.*?\)', '', w).strip()
            if w and w != '−': S.append(w)
for s in SECS:
    for it in s['items']:
        if it['type'] == 'mcq' and it.get('m'): S += [plain(o) for o in it['o']]
        if it['type'] == 'input': S.append(it['a'][0])
S += ['Lan asked Nam if he liked hiking.', 'He asked me whether I had ever visited Ha Long Bay.', 'Do you like hiking, Nam?', 'Have you ever visited Ha Long Bay?']
seen = set(); L = []
def hsh(t):
    h = 5381
    for c in t: h = ((h * 33) ^ ord(c)) & 0xffffffff
    return base36(h)
def base36(n):
    a = '0123456789abcdefghijklmnopqrstuvwxyz'; o = ''
    while True:
        n, r = divmod(n, 36); o = a[r] + o
        if not n: return o
for t in S:
    t = clean(t)
    if t and t not in seen: seen.add(t); L.append([hsh(t), t])
json.dump(L, open('/tmp/u7w/speech.json', 'w'), ensure_ascii=False)
print(len(L), 'câu')
