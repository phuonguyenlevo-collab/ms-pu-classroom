# -*- coding: utf-8 -*-
# Dựng dữ liệu Unit 7 Traffic (Tiếng Anh 7): xáo câu (seed cố định → PDF và web cùng thứ tự), chia đáp án đều,
# xáo khung từ (kiểm tra KHÔNG trùng thứ tự câu), xuất data.js + speech.json. Chạy: python3 build.py [data.js]
import json, random, re, sys, os, copy, itertools
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from c_learn import VOCAB, SAYAS, WF, GRAM, PRON, PAIRS, GLOSS
import c_ex1 as X1, c_ex2 as X2, c_ex3 as X3, c_test as XT

LID = 'LgEEyZzF4jUeQjjvQD4Gp6'
WORK = os.environ.get('U7WORK', '/home/user/u7t'); os.makedirs(WORK, exist_ok=True)
R = random.Random(20261223)
OPT = {}
for ln in open(HERE + '/opts.txt', encoding='utf-8'):
    if ln.count('|') == 3:
        w, ipa, pos, m = ln.rstrip('\n').split('|'); OPT[w.lower()] = (ipa, pos, m)
def plain(h): return re.sub(r'<[^>]+>', '', re.sub(r'<br\s*/?>', ' ', h))

# ---------- công cụ ----------
def expand(t):
    """{a|b} = chọn 1 · [x] / [x|y] = có hoặc không → mọi cách viết được chấp nhận (cách đầu = cách hiện ở key)"""
    parts = re.split(r'(\{[^}]*\}|\[[^\]]*\])', t); alts = []
    for p in parts:
        if p.startswith('{'): alts.append(p[1:-1].split('|'))
        elif p.startswith('['): alts.append([''] + p[1:-1].split('|'))
        else: alts.append([p])
    out = []
    for c in itertools.product(*alts):
        s = ''.join(c); s = s[0].upper() + s[1:] if len(s.split()) > 3 else s
        if s not in out: out.append(s)
    return out
def balance(items):
    """xáo phương án sao cho đáp án đúng chia đều A/B/C/D (bỏ qua item keep)"""
    groups = {}
    for it in items:
        if it.get('t') == 'mcq' and not it.get('keep'): groups.setdefault(len(it['o']), []).append(it)
    for n, its in groups.items():
        off = R.randrange(n); tg = [(i + off) % n for i in range(len(its))]; R.shuffle(tg)
        for it, t in zip(its, tg):
            idx = list(range(n)); idx.remove(it['a']); R.shuffle(idx); idx.insert(t, it['a'])
            for f in ('o', 'm', 'p'):
                if f in it: it[f] = [it[f][i] for i in idx]
            it['a'] = t
def addm(it):
    if 'm' in it or it.get('t') != 'mcq': return
    keys = [plain(o).lower() for o in it['o']]
    if all(k in OPT for k in keys):
        it['m'] = [OPT[k][2] for k in keys]; it['p'] = [OPT[k][0] if OPT[k][0] != '—' else '' for k in keys]
def derange(ans, extra=()):
    """xáo khung từ: không từ nào nằm đúng số thứ tự câu của nó, không có 2 từ liền nhau theo đúng thứ tự câu (xuôi/ngược)"""
    pool = list(ans) + list(extra); pos = {w: i for i, w in enumerate(ans)}
    for _ in range(100000):
        b = pool[:]; R.shuffle(b)
        if any(pos.get(w) == i for i, w in enumerate(b)): continue
        if any(x in pos and y in pos and abs(pos[x] - pos[y]) == 1 for x, y in zip(b, b[1:])): continue
        return b
    raise SystemExit('không xáo được khung từ')
def mask(w): return '  '.join(x[0] + ' _' * (len(x) - 1) for x in w.split())
def fill(q, a): return plain(q.replace('@@', a).replace('___', a))

SECS = []
def sec(id, part, tag, title, ins, items, shuffle=True, start=1, tail=0, **kw):
    its = [copy.deepcopy(x) for x in items]
    if shuffle:
        hd, tl = its[:len(its) - tail], its[len(its) - tail:]; R.shuffle(hd); its = hd + tl
    for it in its:
        addm(it)
        if it['t'] == 'input':
            it['a'] = [y for x in it['a'] for y in (expand(x) if re.search(r'[\[{]', x) else [x])]
    balance(its)
    for i, it in enumerate(its):
        it['n'] = start + i
        if it.get('ev') is None: it.pop('ev', None)
        if it['t'] == 'input' and '@@' in it['q']: it['say'] = re.sub(r'^[\w ]+ · ', '', fill(it['q'], it['a'][0]))
        if it['t'] == 'mcq' and '___' in it['q'] and it['q'].count('___') == 1 and not re.search(r'<br>|“|"', it['q']): it['say'] = fill(it['q'], '' if plain(it['o'][it['a']]) == 'Ø' else plain(it['o'][it['a']]))
        if it['t'] == 'tf': it['sq'] = it['q']
    d = dict(id=id, part=part, tag=tag, title=title, ins=ins, items=its); d.update(kw); SECS.append(d); return d

# ---------- bài đọc: đoạn dẫn chứng + từ khó bấm xem nghĩa ----------
VOC = {}
for _, _, _, rows in VOCAB:
    for w, pos, ipa, m, em, ex in rows:
        if '+' not in w and '≠' not in w and '/' not in w: VOC[w.lower()] = [ipa, pos, m]
for ln in GLOSS.strip().split('\n'):
    w, ipa, pos, m = ln.split('|'); VOC[w.lower()] = [ipa, pos, m]
GT = sorted((w for w in VOC if w not in ('ride', 'drive', 'fine', 'cross', 'travel', 'sail', 'traffic', 'signal')), key=len, reverse=True)
GRX = re.compile(r'\b(' + '|'.join(re.escape(w) for w in GT) + r')\b', re.I)
EVN = [0]
def passage(html, items, start=1):
    evs = {}
    for it in items:
        e = it.get('ev')
        if not e: continue
        if e not in evs:
            if html.count(e) != 1: raise SystemExit(f'dẫn chứng xuất hiện {html.count(e)} lần: {e}')
            EVN[0] += 1; evs[e] = f'e{EVN[0]}'; html = html.replace(e, f'<span data-ev="{evs[e]}">{e}</span>')
        it['ev'] = evs[e]
    html = re.sub(r'\{(\d+)\}', lambda m: '{%d}' % (int(m.group(1)) + start - 1), html)
    seen = set(); out = []
    for p in re.split(r'(<[^>]+>|\{\d+\})', html):
        if p and p[0] not in '<{':
            def g(m):
                k = m.group(1).lower()
                if k in seen: return m.group(1)
                seen.add(k); return '[' + m.group(1) + ']'
            p = GRX.sub(g, p)
        out.append(p)
    return ''.join(out)
def rsec(id, part, tag, title, ins, P, items, start=1, **kw):
    d = sec(id, part, tag, title, ins, items, start=start, split=True, ptitle=P[0], **kw)
    d['passage'] = passage(P[1], d['items'], start); return d
def insertion(rows):
    """chèn câu: 4 phương án chung, chữ cái A–D xáo sao cho không trùng thứ tự chỗ trống"""
    ans = [t for t, _ in rows]
    for _ in range(9999):
        o = ans[:]; R.shuffle(o)
        if all(o[i] != ans[i] for i in range(4)): break
    return [dict(t='mcq', q='', o=o, a=o.index(t), g=g, keep=1) for t, g in rows]
def arrange(rows):
    """sắp xếp câu: đảo nhãn a, b, c… (đáp án không bao giờ là a-b-c-d-e)"""
    out = []
    for intro, lines, dis, close, g in rows:
        n = len(lines); idn = list(range(n))
        for _ in range(9999):
            perm = idn[:]; R.shuffle(perm)      # perm[k] = câu (theo thứ tự đúng) đứng ở dòng nhãn k
            if perm != idn and sum(perm[i] == i for i in idn) <= 1: break
        lab = {ln: 'abcde'[k] for k, ln in enumerate(perm)}
        f = lambda order: ' – '.join(lab[i] for i in order)
        o = [f(idn)] + [f(d) for d in dis]; assert len(set(o)) == 4
        if '___' in intro: q1, q2 = intro.split('___')
        else: q1, q2 = intro, ''
        body = '<span class="arl">' + ''.join(f'<span><b>{"abcde"[k]}.</b> {lines[ln]}</span>' for k, ln in enumerate(perm)) + '</span>'
        q = (q1 + ('<b class="gap">______</b>' + q2 if '___' in intro else '')) + body + (f'<i>{close}</i>' if close else '')
        out.append(dict(t='mcq', q=q, o=o, a=0, g=g, seq=[lines[i] for i in idn]))
    return out
def match(pairs):
    """nối: xáo câu hỏi, xáo chữ cái không trùng thứ tự"""
    qs = pairs[:]; R.shuffle(qs); ans = [b for _, b in qs]; ops = derange(ans); L = 'ABCDEFGH'
    return [dict(t='pick', q=a, sq=a, o=list(L[:len(ops)]), a=ops.index(b), g=b) for a, b in qs], ops
def order(rows):
    out = []
    for q, a in rows:
        tk = q.split(' / '); end = tk.pop() if tk[-1] in '.?!' else ''
        if tk[0].split()[0] not in ('Minh', 'I', 'Mai', 'Lan', 'Nam'): tk[0] = tk[0][0].lower() + tk[0][1:]
        good = {' '.join(tk).lower()} | {re.sub(r'[.,?!]', '', x).lower() for x in a}
        for _ in range(9999):
            s = tk[:]; R.shuffle(s)
            if s[0] != tk[0] and ' '.join(s).lower() not in good and sum(x == y for x, y in zip(s, tk)) <= 1: break
        out.append(dict(t='order', q=' / '.join(s), a=a, end=end, g=''))
    return out
def dent(D):
    return ''.join(f'<div class="dent"><div class="dh"><b>{w}</b> <i>{pos}</i> {ipa}</div><div class="dd">{d}</div><ul>{"".join(f"<li>{e}</li>" for e in ex)}</ul></div>' for w, pos, ipa, d, ex in D)

# ---------- phần học ----------
def learnsec(lid, tag, title, items=()): return sec('a_' + lid, 'learn', tag, title, '', list(items), shuffle=False, learn=lid)
learnsec('vocab', 'A1', 'Vocabulary · Từ vựng có hình')
WFI = []
for fi, r in enumerate(WF):
    for q, a, g in r[6]: WFI.append(dict(t='input', q=q, a=a, g=g, fam=fi))
learnsec('wf', 'A2', 'Word form · Họ từ + câu vận dụng', WFI)
learnsec('gram', 'A3', 'Grammar · It is … from … to / should')
learnsec('pron', 'A4', 'Pronunciation · /aɪ/ & /eɪ/')
# ---------- Phát âm ----------
sec('p1', 'pron', 'P1', 'Sounds', 'Choose the word whose underlined part is pronounced differently from the others.', X1.P1)
sec('p2', 'pron', 'P2', 'Stress', 'Choose the word whose main stress is placed differently from the others.', X1.P2)
P3I = []
for s, c in X1.P3:
    w = next(x for x in s.split() if '<' in x).strip('.,')
    P3I.append(dict(t='mcq', q=X1.U(s), sq=re.sub('[<>]', '', s), o=['/aɪ/', '/eɪ/'], a=c, g=f'<b>{X1.U(w)}</b> → {["/aɪ/", "/eɪ/"][c]}', keep=1))
sec('p3', 'pron', 'P3', '/aɪ/ or /eɪ/?', 'Read the sentence. Is the underlined sound /aɪ/ or /eɪ/? Then practise reading the sentences aloud.', P3I)
# ---------- Từ vựng ----------
sec('v1', 'voc', 'V1', 'Look and write', 'Look at the picture and complete the sentence. The first letters are given.', [dict(t='input', q=q, a=[a] + (['handlebar'] if a == 'handlebars' else []), g=f'{a} = {m}', pic=c, hint=mask(a)) for c, q, a, m in X1.V1])
for sid, tag, ttl, its, ex in (('v2', 'V2', 'Word box 1 · Words', X1.V2, X1.V2X), ('v3', 'V3', 'Word box 2 · Phrases', X1.V3, X1.V3X)):
    d = sec(sid, 'voc', tag, ttl, 'Complete the sentences with the words / phrases in the box. There are TWO extra ones.', its, split=True)
    d['bank'] = derange([it['a'][0] for it in d['items']], ex)
sec('v4', 'voc', 'V4', 'Vocabulary MCQ', 'Choose the word or phrase (A, B, C or D) that best completes each sentence.', X1.V4)
sec('v5', 'voc', 'V5', 'Road signs', 'Look at the sign and choose the correct meaning.', X1.V5)
sec('v6', 'voc', 'V6', 'Synonyms', 'Choose the word CLOSEST in meaning to the underlined word(s).', X1.V6)
sec('v7', 'voc', 'V7', 'Antonyms', 'Choose the word OPPOSITE in meaning to the underlined word.', X1.V7)
sec('v8', 'voc', 'V8', 'Prepositions', 'Complete each sentence with ONE suitable preposition.', X1.V8)
# ---------- Word form ----------
sec('w1', 'wf', 'W1', 'Word form', 'Fill in each blank with the correct form of the word in brackets.', X1.W1)
# ---------- Ngữ pháp ----------
sec('g1', 'gram', 'G1', 'It is … from … to …', 'Choose the correct answer (A, B, C or D).', X2.G1)
G2I = []
for a, b, d_ in X2.G2:
    s = f'from {a} to {b}.'
    G2I.append(dict(t='input', q=f'{a[0].upper() + a[1:]} → {b} <b>(about {d_})</b>', lead='It is', a=[f'It is about {d_} {s}', f'It is {d_} {s}'], g='It is + about + khoảng cách + from A to B', wide=True))
sec('g2', 'gram', 'G2', 'Write about distances', 'Write full sentences about the distances. Begin with “It is …”.', G2I)
sec('g3', 'gram', 'G3', 'Ask questions', 'Write questions for the underlined parts.', X2.G3)
sec('g4', 'gram', 'G4', 'should / shouldn’t · MCQ', 'Choose the correct answer (A, B, C or D).', X2.G4)
sec('g5', 'gram', 'G5', 'should / shouldn’t + V', 'Complete the sentences with should or shouldn’t and the verb in brackets.', X2.G5)
g6, g6o = match(X2.G6)
sec('g6', 'gram', 'G6', 'Match · Situations & advice', 'Match each situation (1–8) with the best advice (A–H).', g6, shuffle=False, split=True, ptitle='Advice A–H', ops=g6o)
for it in X2.G7: it['keep'] = 1
sec('g7', 'gram', 'G7', 'Find the mistake', 'Find the underlined part (A, B, C or D) that needs correcting.', X2.G7)
# ---------- Nghe ----------
sec('l1', 'listen', 'L1', 'Listening 1 · Nam’s trip to school', 'Listen and decide whether the statements are True (T) or False (F).', X3.L1, shuffle=False, audio='audio/u7-ex1.mp3', script=X3.L1_S)
sec('l2', 'listen', 'L2', 'Listening 2 · Maya and Leo', 'Listen to the conversation and choose the correct answer.', X3.L2, shuffle=False, audio='audio/u7-ex2.mp3', script=X3.L2_S)
# ---------- Nói ----------
S1I = [dict(x, sq=re.search(r'"(.*?)"', x['q']).group(1)) for x in X2.S1]
sec('s1', 'speak', 'S1', 'Choose the best response', 'Choose the best response. Then practise the short exchanges in pairs.', S1I)
s2, s2o = match(X2.S2)
sec('s2', 'speak', 'S2', 'Match the questions and answers', 'Match each question (1–8) with the correct answer (A–H).', s2, shuffle=False, split=True, ptitle='Answers A–H', ops=s2o)
# ---------- Đọc ----------
sec('r0', 'read', 'R1', 'Signs', 'Look at the sign and choose the correct answer.', X3.SG)
CLZ = 'Read the text and choose the option (A, B, C or D) that best fits each numbered blank.'
rsec('r1', 'read', 'R2', 'Cloze · Safe Cycling Saturday', CLZ, X3.R1_P, X3.R1, shuffle=False, cloze=1)
rsec('r2', 'read', 'R3', 'Cloze · The New Cycle Lane', CLZ, X3.R2_P, X3.R2, shuffle=False, cloze=1)
TFI = 'Read the text and decide whether the statements are True (T) or False (F).'
rsec('r3', 'read', 'R4', 'True / False · Crossing the road', TFI, X3.R3_P, X3.R3)
rsec('r4', 'read', 'R5', 'True / False · Cycling to school', TFI, X3.R4_P, X3.R4)
RDI = 'Read the passage and choose the correct answer (A, B, C or D).'
rsec('r5', 'read', 'R6', 'Reading · Safer streets', RDI, X3.R5_P, X3.R5, tail=1)
rsec('r6', 'read', 'R7', 'Reading · A growing town', RDI, X3.R6_P, X3.R6, tail=1)
INS = 'Read the text and choose the sentence / phrase (A, B, C or D) that best fits each numbered blank.'
rsec('r7', 'read', 'R8', 'Missing sentences · A busy morning', INS, X3.R7_P, insertion(X3.R7), shuffle=False, cloze=1, same=1)
rsec('r8', 'read', 'R9', 'Missing sentences · A safe journey', INS, X3.R8_P, insertion(X3.R8), shuffle=False, cloze=1, same=1)
sec('r9', 'read', 'R10', 'Dictionary entries', 'Look at the dictionary entries. Complete each sentence with NO MORE THAN TWO words from the entry of the word in bold.', X3.R9, split=True, passage=dent(X3.DICT), ptitle='Dictionary', dic=1)
# ---------- Viết ----------
sec('wr1', 'write', 'WR1', 'Closest meaning & sentence building', 'Choose the sentence closest in meaning to the given one, or the correct sentence made from the given words.', X2.WR1)
sec('wr2', 'write', 'WR2', 'Rewrite · Word given', 'Rewrite the sentences using the word in brackets. Do not change the meaning.', X2.WR2)
sec('wr3', 'write', 'WR3', 'Rewrite · Beginning given', 'Complete the second sentence so that it has the same meaning as the first.', X2.WR3)
sec('wr4', 'write', 'WR4', 'Reorder the words', 'Put the words in the correct order to make complete sentences.', order(X2.WR4))
sec('wr5', 'write', 'WR5', 'Arrange the sentences', 'Choose the correct order of the sentences.', arrange(X3.AR))
sec('wr6', 'write', 'WR6', 'Ending a text', 'Choose the sentence that best ends each text.', [dict(x, q=re.sub(r'^<b>.*?</b><br>', '', x['q'])) for x in X3.END])
sec('wr7', 'write', 'WR7', 'Paragraph · Travelling to school safely', X2.ESSAY['q'], [], essay=X2.ESSAY)
# ---------- UNIT TEST: 64 câu đánh số liền ----------
N = [1]
def t(id, title, ins, items, P=None, **kw):
    f = rsec if P else sec
    a = (id, 'test', 'T' + str(len([s for s in SECS if s['part'] == 'test']) + 1), title, ins) + ((P,) if P else ()) + (items,)
    d = f(*a, start=N[0], **kw); N[0] += len(d['items']); return d
def pre(L, s): return [dict(x, q=s + ('<br>' + x['q'] if x['q'] else '')) for x in L]
t('u1', 'Sounds & stress', 'Choose the word whose underlined part (or main stress) is different from the others.', pre(XT.T1, '<b>Sound</b> · Choose the word whose underlined part is pronounced differently.') + pre(XT.T2, '<b>Stress</b> · Choose the word whose main stress is different.'), shuffle=False)
t('u2', 'Vocabulary & Grammar', 'Choose the best answer (A, B, C or D).', XT.T3)
t('u3', 'Synonyms & antonyms', 'Choose the word CLOSEST or OPPOSITE in meaning to the underlined word.', pre(XT.T4, '<b>CLOSEST</b>') + pre(XT.T5, '<b>OPPOSITE</b>'), shuffle=False)
t('u4', 'Signs & notices', 'Look at the sign / notice and choose the correct answer.', XT.T9)
t('u5', 'Cloze', CLZ, XT.T6, XT.T6_P, shuffle=False, cloze=1)
t('u6', 'Continue & arrange', 'Choose the best sentence or the correct order.', XT.T7 + arrange(XT.T7A), shuffle=False)
t('u7', 'Closest meaning & sentence building', 'Choose the correct answer (A, B, C or D).', pre(XT.T8[:2], '<b>CLOSEST IN MEANING</b>') + pre(XT.T8[2:], '<b>MAKE A SENTENCE</b>'), shuffle=False)
t('u8', 'True / False · Seat belts', TFI, XT.T10, XT.T10_P)
t('u9', 'Reading · Making our streets safer', RDI, XT.T11, XT.T11_P, tail=1)
t('u10', 'Missing sentences · Travelling by bus', INS, insertion(XT.T12), XT.T12_P, shuffle=False, cloze=1, same=1)
t('u11', 'Word form', 'Fill in each blank with the correct form of the word in brackets.', XT.T13)
t('u12', 'Dictionary entry', 'Look at the entry and complete each sentence with TWO words from it.', XT.T14, split=True, passage=dent(XT.T14D), ptitle='Dictionary', dic=1)
t('u13', 'Rewrite', 'Rewrite the sentences without changing their meaning.', XT.T15)
t('u14', 'Reorder the words', 'Put the words in the correct order to make complete sentences.', order(XT.T16))
t('u15', 'Listening · Mai and Tom', 'Listen to the conversation TWICE and choose the correct answer.', XT.T17, shuffle=False, audio='audio/u7-quiz.mp3', script=XT.T17_S)
assert N[0] == 65, N

for s in SECS:
    if s.get('ops'): s['panel'] = ''.join(f'<p class="mt"><b>{L}.</b> {x}</p>' for L, x in zip('ABCDEFGH', s['ops']))

# ---------- chuyển sang định dạng web ----------
def web_item(it):
    o = {k: v for k, v in it.items() if k not in ('t', 'keep', 'fix', 'note', 'seq', 'end', 'fam')}
    o['type'] = it['t']; return o
PARTS = [('learn', '📚 Học'), ('pron', '🔤 Phát âm'), ('voc', '📗 Từ vựng'), ('wf', '🧩 Word form'), ('gram', '📐 Ngữ pháp'),
         ('listen', '🎧 Nghe'), ('speak', '🗣️ Nói'), ('read', '📖 Đọc'), ('write', '✍️ Viết'), ('test', '🏁 Unit Test')]
web = []
for s in SECS:
    d = {k: v for k, v in s.items() if k not in ('items', 'ops', 'cloze', 'same', 'dic')}
    d['items'] = [web_item(it) for it in s['items']]; d['voc'] = []; d['gram'] = []; web.append(d)
LEARN = dict(vocab=[dict(ic=ic, en=en, vi=vi, rows=[dict(w=w, say=SAYAS.get(w, w), pos=pos, ipa=ipa, m=m, em=em, ex=ex) for w, pos, ipa, m, em, ex in rows]) for ic, en, vi, rows in VOCAB],
             wf=[dict(r=r[0], m=r[1], c=[[list(x) for x in c] for c in r[2:6]]) for r in WF], gram=GRAM, pron=PRON, pairs=PAIRS)

# ---------- danh sách câu cần thu âm (giống hàm speak trong app.js) ----------
def norm_say(x):
    x = plain(x).replace('…', ' '); x = re.sub(r'\bsb\b', 'somebody', x); x = re.sub(r'\bsth\b', 'something', x)
    return re.sub(r'\s+', ' ', x).strip()
def hsh(x):
    h = 5381
    for c in x: h = ((h * 33) ^ ord(c)) & 0xffffffff
    n = h; s = ''
    while True:
        n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if n == 0: break
    return s
SAY = []
def say(x):
    x = norm_say(x)
    if x and x not in SAY: SAY.append(x)
def exs(x): return plain(x).split(' – ')[0] if '? – ' in x else plain(x)
for g in LEARN['vocab']:
    for r in g['rows']: say(r['say']); say(r['ex'])
for r in WF:
    for c in r[2:6]:
        for x in c: say(x[0])
for _, _, rows, notes in GRAM:
    for r in rows: say(r[2].replace(' – ', ' '))
for p in PRON:
    for w in p[2]: say(w)
for a, b in PAIRS: say(a); say(b)
for s in web:
    for it in s['items']:
        if it['type'] == 'mcq' and it.get('m') and s['part'] != 'read' or it['type'] == 'mcq' and it.get('m'):
            for o in it['o']: say(o)
        if it.get('sq'): say(it['sq'])
        if it.get('say'): say(it['say'])
        elif it['type'] in ('input', 'order'): say(it['a'][0])
        if it['type'] == 'pick': say(it['g'])
    if s.get('essay'): say(s['essay']['model'])
    for b in s.get('bank', []): say(b)

LESSON = dict(key='g7-u7-traffic', title='Unit 7 · Traffic', sub='Tiếng Anh 7 · Global Success · Worksheet Ms.Uyên', min=45, parts=PARTS)
TOTAL = sum(len(s['items']) for s in SECS)
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else f'{HERE}/../../bai/{LID}/data.js'
    js = ('/* ===== Unit 7 · Traffic (Tiếng Anh 7) · dữ liệu (Ms.Uyên) — sinh từ tools/g7_u7/build.py ===== */\n'
          "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n"
          f'const LESSON={json.dumps(LESSON, ensure_ascii=False)};\nconst VOC={json.dumps(VOC, ensure_ascii=False)};\n'
          f'const LEARN={json.dumps(LEARN, ensure_ascii=False)};\nconst SECS={json.dumps(web, ensure_ascii=False)};\n')
    open(out, 'w', encoding='utf-8').write(js)
    json.dump([[hsh(x), x] for x in SAY], open(WORK + '/speech.json', 'w'), ensure_ascii=False)
    json.dump(SECS, open(WORK + '/secs.json', 'w'), ensure_ascii=False, indent=1)
    from collections import Counter
    dist = Counter('ABCD'[it['a']] for s in SECS for it in s['items'] if it['t'] == 'mcq' and len(it['o']) == 4)
    print('sections', len(SECS), 'items', TOTAL, 'say', len(SAY), sum(map(len, SAY)), 'ABCD', dict(dist))
    for s in SECS:
        print(s['tag'], s['title'], len(s['items']), ''.join('ABCD'[it['a']] for it in s['items'] if it['t'] in ('mcq',)), 'BANK ' + ' | '.join(s['bank']) if s.get('bank') else '')
