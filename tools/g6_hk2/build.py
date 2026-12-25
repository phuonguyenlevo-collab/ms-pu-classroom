# -*- coding: utf-8 -*-
# Dựng 1 unit Tiếng Anh 6 tập 2: python3 build.py u07 → bai/ta6/u07/data.js + /tmp/ta6-u07-speech.json + -listen.json
import json, random, re, sys, os, copy, itertools, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
UID = sys.argv[1]; C = importlib.import_module(UID); UN = C.UNIT
OUT = os.path.abspath(f'{HERE}/../../bai/ta6/{UID}'); R = random.Random(20261225 + UN['no'])
OPT, CLICK = {}, {}
for ln in open(f'{HERE}/opts_{UID}.txt', encoding='utf-8'):
    if ln.count('|') == 3 and ln[0] != '#':
        w, ipa, pos, m = ln.rstrip('\n').split('|')
        if w[0] == '*': CLICK[w[1:]] = [ipa, pos, m]
        else: OPT[w.lower()] = (ipa, pos, m)
KEYS = 'w pos ipa vi via em syl ex exvi cl ds gl'.split()
SETS = [dict(ic=s['ic'], en=s['en'], vi=s['vi'], rows=[dict(zip(KEYS, r)) for r in s['rows']]) for s in C.SETS]
WORDS = [r for s in SETS for r in s['rows']]
for r in WORDS:
    OPT.setdefault(r['w'].lower(), (r['ipa'], r['pos'], r['vi'])); CLICK.setdefault(r['w'], [r['ipa'], r['pos'], r['vi']])
    assert r['syl'].replace('·', '') == r['w'], r['syl']; assert '@@' in r['cl'] and len(r['ds']) == 3 and r['w'] not in r['ds'], r['w']
def plain(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', re.sub(r'<br\s*/?>', ' ', h))).strip()
def fill(q, a): return plain(q.replace('@@', a).replace('___', a))
def derange(ans, extra=()):
    pool = list(ans) + list(extra); pos = {w: i for i, w in enumerate(ans)}
    for strict in (1, 0):
        for _ in range(20000):
            b = pool[:]; R.shuffle(b)
            if any(pos.get(w) == i for i, w in enumerate(b)): continue
            if strict and any(x in pos and y in pos and abs(pos[x] - pos[y]) == 1 for x, y in zip(b, b[1:])): continue
            return b
    raise SystemExit('không xáo được')
def balance(items):
    groups = {}
    for it in items:
        if it['t'] == 'mcq' and not it.get('keep'): groups.setdefault(len(it['o']), []).append(it)
    for n, its in groups.items():
        tg = [i % n for i in range(len(its))]; R.shuffle(tg)
        for it, t in zip(its, tg):
            idx = [i for i in range(n) if i != it['a']]; R.shuffle(idx); idx.insert(t, it['a'])
            for f in ('o', 'm', 'p'):
                if f in it: it[f] = [it[f][i] for i in idx]
            it['a'] = t
EVN = [0]
def passage(html, items):
    for it in items:
        e = it.get('ev')
        if not e: continue
        if html.count(e) != 1:
            raise SystemExit(f'dẫn chứng xuất hiện {html.count(e)} lần: {e}')
        EVN[0] += 1; k = f'e{EVN[0]}'; html = html.replace(e, f'<span data-ev="{k}">{e}</span>'); it['ev'] = k
    rx = re.compile(r'\b(' + '|'.join(re.escape(w) for w in sorted(CLICK, key=len, reverse=True)) + r')\b'); seen = set(); out = []
    for p in re.split(r'(<[^>]+>|\{\d+\})', html):
        if p and p[0] not in '<{':
            p = rx.sub(lambda m: m.group(1) if m.group(1).lower() in seen else (seen.add(m.group(1).lower()) or '[' + m.group(1) + ']'), p)
        out.append(p)
    return ''.join(out)
SECS, MISS = [], set()
for s0 in C.SECS:
    s = copy.deepcopy(s0); its = s.pop('items', [])
    if s.get('match'):
        prs = s.pop('match'); qs = prs[:]; R.shuffle(qs); ans = [b for _, b in qs]; ops = derange(ans); L = list('ABCDEFGH')[:len(ops)]
        s['ptitle2'] = s.get('ptitle2') or s.pop('ptitle', 'Answers'); s['panel'] = ''.join(f'<p class="mt"><b>{x}.</b> {y}</p>' for x, y in zip(L, ops)); s['split'] = 1; s['shuffle'] = 0
        its = [dict(t='pick', q=a, sq=a, o=L, a=ops.index(b), g=b) for a, b in qs] + s.pop('extra', [])
    if s.get('order'):
        for q, a, *gg in s.pop('order'):
            tk = q.split(' / '); end = tk.pop() if tk[-1] in '.?!' else ''
            for _ in range(999):
                sh = tk[:]; R.shuffle(sh)
                if sh[0] != tk[0] and sum(x == y for x, y in zip(sh, tk)) <= 1: break
            its.append(dict(t='order', q=' / '.join(sh), a=[a] if isinstance(a, str) else a, end=end, g=gg[0] if gg else UN.get('og', 'Từ để hỏi + trợ động từ + chủ ngữ + động từ')))
    if s.pop('shuffle', 1) and 'bank' not in s and not s.get('src'): R.shuffle(its)
    for it in its:
        if it['t'] == 'mcq' and 'm' not in it:
            ks = [plain(o).lower() for o in it['o']]
            if all(k in OPT for k in ks): it['m'] = [OPT[k][2] for k in ks]; it['p'] = [OPT[k][0] for k in ks]
            elif all(len(k.split()) == 1 and k.isalpha() for k in ks): MISS.update(k for k in ks if k not in OPT)
    balance(its)
    for i, it in enumerate(its):
        it['n'] = i + 1
        if it['t'] == 'input' and 'say' not in it and '@@' in it['q'] and '→' not in it['q'] and ' tả ' not in it['q']:
            it['say'] = re.sub(r'\b[AB]: |– |\b[a-z]…\s*', '', fill(it['q'], it['a'][0]))
        if it['t'] == 'mcq' and it['q'].count('___') == 1: it['say'] = re.sub(r'[“”]|– ', '', fill(it['q'], plain(it['o'][it['a']])))
        if it['t'] == 'tf': it['sq'] = plain(it['q'])
        if s.get('ear'): it['sq'] = it['say']
    if 'bank' in s: s['bank'] = derange([it['a'][0] for it in its]); s['split'] = 1
    if s.get('passage'): s['ptitle'] = s['passage'][0]; s['passage'] = passage(s['passage'][1], its)
    if s.get('audio'): k = s['audio']; s['audio'] = f'audio/x-{k}.mp3'; s['script'] = '\n'.join(t for _, t in C.LISTEN[k]['turns'])
    for it in its: it['type'] = it.pop('t'); it.pop('keep', None); it.pop('end', None)
    s['items'] = its; s['part'] = 'wf' if s['part'] == 'wfx' else s['part']; SECS.append(s)
# ---------- chặng học + luyện (app.js tự sinh câu từ LEARN) ----------
L = [dict(id='a_voc', part='learn', tag='📇', title='Bảng từ vựng', learn='voc'), dict(id='a_pos', part='learn', tag='🏷️', title='Nhận biết loại từ', learn='pos'), dict(id='a_wf', part='learn', tag='🧩', title='Bảng họ từ', learn='wf'),
     dict(id='a_wh', part='learn', tag=UN.get('gt', '❓🔗')[0], title=C.GRAM[0][0][3:], learn='gram', gi=0), dict(id='a_conj', part='learn', tag=UN.get('gt', '❓🔗')[1], title=C.GRAM[1][0][3:], learn='gram', gi=1), dict(id='a_pron', part='learn', tag='🔤', title='Phát âm ' + ' và '.join(p[0] for p in C.PRON), learn='pron')]
DK = [('a', 'Anh → Việt', '🔎'), ('b', 'Việt → Anh', '🇬🇧'), ('c', 'Nghe và chọn', '👂'), ('d', 'Nối cặp', '🔗'), ('e', 'Điền chữ thiếu', '✏️'), ('f', 'Xếp chữ', '🧱'), ('g', 'Nhớ và viết từ', '⌨️'), ('h', 'Điền vào câu', '💬'), ('i', 'Viết nghĩa tiếng Việt', '🇻🇳'), ('j', 'Nghe và viết', '🎧')]
D = []
for i, s in enumerate(SETS):
    D.append(dict(id=f'c{i}', part='drill', tag=s['ic'], title=f'Nhóm {i + 1}: thẻ từ', drill='cards', set=i))
    D += [dict(id=f'd{i}{k}', part='drill', tag=ic, title=f'{t} · nhóm {i + 1}', drill=k, set=i) for k, t, ic in DK]
D += [dict(id='mixA', part='drill', tag='🎲', title='Ôn trộn nhóm 1–3', drill='mix', set=[0, 1, 2]), dict(id='mixB', part='drill', tag='🎲', title='Ôn trộn nhóm 1–4', drill='mix', set=[0, 1, 2, 3]), dict(id='mixC', part='drill', tag='🎲', title='Ôn trộn cả unit', drill='mix', set=[0, 1, 2, 3, 4])]
WK = [('a', 'Thẻ họ từ', '📇', 'wcards'), ('b', 'Loại từ gì?', '🏷️', 'wtype'), ('c', 'Gắn đuôi từ', '🧲', 'wsuf'), ('d', 'Chọn đúng dạng', '🎯', 'wpick'), ('e', 'Viết đúng dạng', '⌨️', 'wwrite'), ('f', 'Đưa vào câu', '💬', 'w3')]
W = [dict(id='o1', part='wf', tag='🕳️', title='Chỗ trống cần loại từ gì?', drill='pos', set=0)]
for i, g in enumerate(C.WF): W += [dict(id=f'w{i}{k}', part='wf', tag=ic, title=f'{t} · họ từ {i + 1}', drill=dk, set=i) for k, t, ic, dk in WK]
for s in L + D + W: s['items'] = []; s['ins'] = ''
SECS = L + D + W + sorted(SECS, key=lambda s: ['wf', 'voc', 'gram', 'pron', 'read', 'listen', 'speak', 'test'].index(s['part']))
ids = [s['id'] for s in SECS]; assert len(ids) == len(set(ids))
DAYS = []
for i, (t, d, st) in enumerate(C.DAYS):
    if 1 <= i <= len(SETS): st = [f'd{i - 1}i', f'd{i - 1}j'] + st
    DAYS.append(dict(t=t, d=d, st=st)); bad = [x for x in st if x not in ids]; assert not bad, bad
left = [x for x in ids if x not in {y for d in DAYS for y in d['st']}]; print('ngoài lộ trình:', left)
PARTS = [('learn', '📚 Kiến thức'), ('drill', '💪 Luyện từ'), ('wf', '🧩 Word form'), ('voc', '📗 Từ trong câu'), ('gram', '📐 Ngữ pháp'), ('pron', '🔤 Phát âm'), ('read', '📖 Đọc'), ('listen', '🎧 Nghe'), ('speak', '🗣️ Nói, viết'), ('test', '🏁 Mini test')]
WFJ = [dict(ic=g['ic'], title=g['title'], fams=[dict(r=r, m=m, w=[dict(zip(('w', 'pos', 'ipa', 'vi', 'b', 's'), x)) for x in ws], q=[dict(zip(('q', 'a', 'pos', 'g'), x)) for x in qs]) for r, m, ws, qs in g['fams']]) for g in C.WF]
for g in WFJ:
    for f in g['fams']:
        for x in f['w']: assert x['b'] + x['s'] == x['w'], x
LEARN = dict(sets=SETS, clash=C.CLASH, wf=WFJ, pos=C.POSRULE, posq=C.POSQ, wh=C.WH, gram=C.GRAM, pron=C.PRON, pairs=C.PAIRS, **{k: UN[k] for k in ('suf', 'ns') if k in UN})
VOC = {k.lower(): v for k, v in CLICK.items()}
LESSON = dict(key=UN['id'], no=UN['no'], title=f"Unit {UN['no']} · {UN['name']}", sub='Tiếng Anh 6 · Global Success', min=25, parts=PARTS, icon=UN['icon'], gram=UN.get('gram', '../../nen-tang/present-simple/'))
def norm_say(x):
    x = plain(x).replace('…', ' '); x = re.sub(r'\bsb\b', 'somebody', x); x = re.sub(r'\bsth\b', 'something', x); return re.sub(r'\s+', ' ', x).strip()
def hsh(x):
    h = 5381
    for c in x: h = ((h * 33) ^ ord(c)) & 0xffffffff
    s = ''
    while True:
        h, r = divmod(h, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not h: return s
SAY = []
def say(x):
    x = norm_say(x)
    if x and x not in SAY and not re.search(r'[À-ỹđ]', x): SAY.append(x)
for r in WORDS: say(r['w']); say(r['ex']); say(fill(r['cl'], r['w']))
for g in WFJ:
    for f in g['fams']:
        for x in f['w']: say(x['w'])
        for q in f['q']: say(fill(q['q'], q['a']))
for w in C.WH: say(w[0]); say(w[3].replace(' – ', ' '))
for t, f, rows, n in C.GRAM:
    for r in rows: say(r[2].replace(' – ', ' '))
for p in C.PRON:
    for w in p[1:][1]: say(w)
for a, b in C.PAIRS: say(a); say(b)
for s in SECS:
    for it in s['items']:
        if it.get('m'):
            for o in it['o']: say(o)
        if it.get('sq'): say(it['sq'])
        if it.get('say'): say(it['say'])
        elif it['type'] in ('input', 'order'): say(it['a'][0])
        if it['type'] == 'pick': say(it['g'])
    if s.get('essay'): say(s['essay']['model'])
    for b in s.get('bank', []): say(b)
js = (f"/* {LESSON['title']} (Tiếng Anh 6) — sinh từ tools/g6_hk2/build.py {UID} */\n"
      "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n" +
      ''.join(f'const {k}={json.dumps(v, ensure_ascii=False)};\n' for k, v in (('LESSON', LESSON), ('VOC', VOC), ('LEARN', LEARN), ('DAYS', DAYS), ('SECS', SECS))))
open(OUT + '/data.js', 'w', encoding='utf-8').write(js)
json.dump([[hsh(x), x] for x in SAY], open(f'/tmp/ta6-{UID}-speech.json', 'w'), ensure_ascii=False)
json.dump({k: v['turns'] for k, v in C.LISTEN.items()}, open(f'/tmp/ta6-{UID}-listen.json', 'w'), ensure_ascii=False)
from collections import Counter
print('phần', len(SECS), 'câu bài tập', sum(len(s['items']) for s in SECS), 'câu thu âm', len(SAY), sum(map(len, SAY)), 'ABCD', dict(Counter('ABCD'[it['a']] for s in SECS for it in s['items'] if it['type'] == 'mcq' and len(it['o']) == 4)), 'thiếu nghĩa:', sorted(MISS))
for d in DAYS: print(len(d['st']), d['t'], d['st'])
for s in SECS:
    if s.get('bank'): print(s['id'], s['bank'])
