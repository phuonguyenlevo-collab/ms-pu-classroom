# -*- coding: utf-8 -*-
# Dựng dữ liệu Unit 7 lớp 8: xáo câu (seed cố định → PDF và web cùng thứ tự), chia đáp án đều, xuất data.js + speech.json
import json, random, re, sys, os, copy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_learn import VOCAB, WF, WFM, GRAM, PRON
from c_ex1 import P1, P2, P3, V1, V2, V3, V3_BANK, V4, V5, V6, V7, W1, W2
from c_ex2 import G1, G2, G3, G4, G5, G6, G6_NOTE
from c_ex3 import L1, L2, L3, L1_SCRIPT, L2_SCRIPT, L3_SCRIPT, S1, S2_Q, S2_A, S2_KEY, R1, R2, R3, R3_G, R4_P, R4, WR1, WR2, WR3

LID = 'S8ktWAYL2PBzrZAmRQgcWe'
R = random.Random(20261219)
OPT = {}
for ln in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'opts.txt'), encoding='utf-8'):
    if '|' in ln:
        w, ipa, pos, m = ln.rstrip('\n').split('|'); OPT[w.lower()] = (ipa, pos, m)

def plain(h): return re.sub(r'<[^>]+>', '', h)

def balance(items, k=None):
    """xáo phương án mcq sao cho đáp án đúng chia đều A/B/C/D (bỏ qua item keep)"""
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

def mask(w):  # gợi ý chữ cái đầu
    return '  '.join(x[0] + ' _' * (len(x) - 1) for x in w.split())

SECS = []
def sec(id, part, tag, title, ins, items, shuffle=True, **kw):
    its = [copy.deepcopy(x) for x in items]
    if shuffle: R.shuffle(its)
    for it in its: addm(it)
    balance(its)
    for i, it in enumerate(its): it['n'] = i + 1
    d = dict(id=id, part=part, tag=tag, title=title, ins=ins, items=its); d.update(kw); SECS.append(d); return d

# ---------- phần học ----------
for lid, tag, title in (('vocab', 'A1', 'Vocabulary · Từ vựng có hình'), ('wf', 'A2', 'Word form · Họ từ'), ('gram', 'A3', 'Grammar · Câu phức'), ('pron', 'A4', 'Pronunciation · /bl/ & /kl/')):
    SECS.append(dict(id='a_' + lid, part='learn', tag=tag, title=title, ins='', items=[], learn=lid))

# ---------- Phát âm ----------
sec('p1', 'pron', 'P1', '/bl/ or /kl/?', 'Read the sentence. Is the underlined sound /bl/ or /kl/? Then practise reading the sentences.',
    [dict(t='mcq', q=s, o=['/bl/', '/kl/'], a=0 if c == 'bl' else 1, g=f'<b>{w}</b> → /{c}/', keep=True) for s, c, w in P1])
sec('p2', 'pron', 'P2', 'Sounds', 'Choose the word whose underlined part is pronounced differently from the others.', P2)
sec('p3', 'pron', 'P3', 'Stress', 'Choose the word whose main stress is different from the others.', P3)
# ---------- Từ vựng ----------
sec('v1', 'voc', 'V1', 'Look and write', 'Look at the picture and complete the sentence with ONE word.',
    [dict(t='input', q=q, a=[a], g=f'{a} = {m}', pic=c, hint=mask(a)) for c, q, a, m in V1])
sec('v2', 'voc', 'V2', 'Meanings', 'Choose the correct meaning of the following words and phrases.', V2)
sec('v3', 'voc', 'V3', 'Word box', 'Complete the sentences with the words in the box. There are TWO extra words.', V3, split=True, bank=V3_BANK)
sec('v4', 'voc', 'V4', 'Vocabulary MCQ', 'Choose the word or phrase (A, B, C or D) that best fits the space in each sentence.', V4)
sec('v5', 'voc', 'V5', 'Synonyms', 'Choose the word(s) CLOSEST in meaning to the underlined word(s).', V5)
sec('v6', 'voc', 'V6', 'Antonyms', 'Choose the word(s) OPPOSITE in meaning to the underlined word(s).', V6)
sec('v7', 'voc', 'V7', 'Prepositions', 'Complete each sentence with the correct preposition. Có 2 chỗ trống thì gõ cả 2 từ, cách nhau dấu phẩy.', V7)
# ---------- Word form ----------
sec('w1', 'wf', 'W1', 'Word form 1', 'Fill in each blank with the correct form of the word in brackets.', W1)
sec('w2', 'wf', 'W2', 'Word form 2 · Unit 7 families', 'Fill in each blank with the correct form of the word in brackets.', W2)
# ---------- Ngữ pháp ----------
sec('g1', 'gram', 'G1', 'Conjunctions', 'Choose the best conjunction (A, B, C or D) to complete each sentence.', G1)
sec('g2', 'gram', 'G2', 'Choose the correct word', 'Choose the correct word to complete each sentence.', G2)
def toks(s): return s.split()
G3I = []
for s, cl in G3:
    t = toks(s); c = toks(cl)
    for i in range(len(t)):
        if [re.sub(r'[.,]$', '', x) for x in t[i:i + len(c)]] == c: G3I.append(dict(t='ul', q=s, a=[i, i + len(c) - 1], k=cl, g='Mệnh đề phụ thuộc: <u>' + cl + '</u>')); break
    else: raise SystemExit('G3 không khớp: ' + s)
sec('g3', 'gram', 'G3', 'Dependent clauses', 'Underline the dependent clause in each sentence (bấm vào các từ của mệnh đề phụ thuộc).', G3I)
sec('g4', 'gram', 'G4', 'Verb forms in time clauses', 'Put the verbs in brackets into the correct form.', G4)
sec('g5', 'gram', 'G5', 'Reorder', 'Reorder the words and phrases to make complex sentences (bấm lần lượt các thẻ từ).',
    [dict(t='order', q=w, a=a, g='') for w, a in G5])
def cap(s): return s[0].upper() + s[1:]
G6I = []
for i, (s1, s2, cj, mn, dp) in enumerate(G6):
    a1 = f'{mn} {dp}.'
    fw = mn.split()[0]
    a2 = f'{cap(dp)}, {mn if (fw in ("I", "Jack", "Susan", "Mr.", "Shakespeare") or fw.startswith("I\'")) else mn[0].lower() + mn[1:]}.'
    acc = [a1]
    if not mn.startswith("Let's"): acc.append(a2)
    if 'apologizes' in a1: acc += [x.replace('apologizes', 'apologises') for x in acc]
    if 'caught fire' in a1: acc += [x.replace('caught fire', 'caught on fire') for x in acc]
    if 'finish my project' in a1: acc += [x.replace('finish my project', 'have finished my project') for x in acc]
    g = f'{cj} nối 2 mệnh đề; mệnh đề phụ đứng đầu thì thêm dấu phẩy.' + (' ' + G6_NOTE[i + 1] if (i + 1) in G6_NOTE else '')
    G6I.append(dict(t='input', q=f'{s1} {s2} <b>({cj})</b>', a=acc, g=g, wide=True))
sec('g6', 'gram', 'G6', 'Combine sentences', 'Combine each pair of sentences, using the conjunction in brackets.', G6I)
# ---------- Nghe ----------
sec('l1', 'listen', 'L1', 'Listening 1 · Pollution is greed', 'Listen to the short talk twice and choose the correct answer.', L1, shuffle=False, audio='audio/u7-ex1.mp3', script=L1_SCRIPT)
sec('l2', 'listen', 'L2', 'Listening 2 · Climate change', 'Listen to the recording and choose the best answer.', L2, shuffle=False, audio='audio/u7-ex2.mp3', script=L2_SCRIPT)
sec('l3', 'listen', 'L3', 'Listening 3 · Go Green Weekend', 'Listen and complete each gap with ONE or TWO words from the recording.', L3, shuffle=False, audio='audio/u7-ex3.mp3', script=L3_SCRIPT)
# ---------- Nói ----------
sec('s1', 'speak', 'S1', 'Choose the correct response', 'Choose the correct response. Then practise the short exchanges in pairs.',
    [dict(t='mcq', q='A: ' + a, o=b, a=k, g='') for a, b, k in S1])
S2I = [dict(t='pick', q=q, o=list('ABCDEFGHIJ'), a='ABCDEFGHIJ'.index(S2_KEY[i]), g=S2_A['ABCDEFGHIJ'.index(S2_KEY[i])]) for i, q in enumerate(S2_Q)]
sec('s2', 'speak', 'S2', 'Match the questions and answers', 'Match each question (1–10) with the correct answer (A–J).', S2I, split=True,
    panel=''.join(f'<p class="mt"><b>{L}.</b> {t}</p>' for L, t in zip('ABCDEFGHIJ', S2_A)), ptitle='Answers A–J')
# ---------- Đọc ----------
for i, (t, p, its) in enumerate(R1):
    sec(f'r1{"abc"[i]}', 'read', f'R1{"ABC"[i]}', f'Cloze · {t}', 'Read the passage and choose the word or phrase (A, B, C or D) that best fits each numbered blank.', its, shuffle=False, split=True, passage=p, ptitle=t, cloze=True)
for i, (t, p, its) in enumerate(R2):
    sec(f'r2{"abcd"[i]}', 'read', f'R2{"ABCD"[i]}', f'Reading · {t}', 'Read the passage and choose the correct answer (A, B, C or D) to each question.', its, shuffle=False, split=True, passage=p, ptitle=t)
for i, (t, p, its) in enumerate(R3):
    sec(f'r3{"abc"[i]}', 'read', f'R3{"ABC"[i]}', f'True / False · {t}', 'Read the passage and decide whether the statements are True (T) or False (F).',
        [dict(t='tf', q=q, a=a, ev=e, g=R3_G[e]) for q, a, e in its], shuffle=False, split=True, passage=p, ptitle=t)
sec('r4', 'read', 'R4', 'Answer the questions · Pollution', 'Read the text and answer the questions.', R4, shuffle=False, split=True, passage=R4_P, ptitle='Pollution')
# ---------- Viết ----------
sec('wr1', 'write', 'WR1', 'Sentence building', 'Complete the sentences, using the words and phrases given. You can add some words and make changes.',
    [dict(t='input', q=q, a=a, g='', wide=True) for q, a in WR1], shuffle=False)
for sid, tag, (hd, ttl, rows) in (('wr2', 'WR2', WR2), ('wr3', 'WR3', WR3)):
    sec(sid, 'write', tag, f'Notice · {ttl}', f'Write meaningful sentences from the words given to complete the notice. ({hd})',
        [dict(t='input', q=q, a=a, g='', wide=True) for q, a in rows], shuffle=False, notice=(hd, ttl))

# ---------- chuyển sang định dạng web ----------
def web_item(it):
    o = {k: v for k, v in it.items() if k not in ('t', 'keep', 'fix')}
    o['type'] = it['t']
    if it['t'] == 'input':
        o['q'] = it['q']
        if len(it['a']) and '…' in it['a'][0]:
            parts = [x.strip() for x in it['a'][0].split('…')]
            o['k'] = [' … '.join(parts)]
            o['a'] = [', '.join(parts), ' '.join(parts), ' / '.join(parts), ' - '.join(parts)]
    if it.get('fix'): o['fix'] = 1
    return o
PARTS = [('learn', '📚 Học'), ('pron', '🔤 Phát âm'), ('voc', '📗 Từ vựng'), ('wf', '🧩 Word form'), ('gram', '📐 Ngữ pháp'),
         ('listen', '🎧 Nghe'), ('speak', '🗣️ Nói'), ('read', '📖 Đọc'), ('write', '✍️ Viết')]
web = []
for s in SECS:
    d = {k: v for k, v in s.items() if k != 'items'}
    d['items'] = [web_item(it) for it in s['items']]
    d.setdefault('voc', []); d.setdefault('gram', [])
    web.append(d)

# VOC cho popover + Radio
VOC = {}
for _, _, _, rows in VOCAB:
    for w, pos, ipa, m, em, ex in rows: VOC[w.lower()] = [ipa, pos, m]
LEARN = dict(vocab=[dict(ic=ic, en=en, vi=vi, rows=[dict(w=w, pos=pos, ipa=ipa, m=m, em=em, ex=ex) for w, pos, ipa, m, em, ex in rows]) for ic, en, vi, rows in VOCAB],
             wf=WF, wfm=WFM, gram=GRAM, pron=PRON)

# ---------- danh sách câu cần thu âm (giống hàm speak trong app.js) ----------
def norm_say(t):
    t = plain(t).replace('…', ' '); t = re.sub(r'\bsb\b', 'somebody', t); t = re.sub(r'\bsth\b', 'something', t)
    return re.sub(r'\s+', ' ', t).strip()
def hsh(t):
    h = 5381
    for c in t: h = ((h * 33) ^ ord(c)) & 0xffffffff
    n = h; s = ''
    while True:
        n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if n == 0: break
    return s
SAY = []
def say(t):
    t = norm_say(t)
    if t and t not in SAY: SAY.append(t)
for _, _, _, rows in VOCAB:
    for w, pos, ipa, m, em, ex in rows: say(w); say(ex)
for r in WF:
    for c in r[:4]:
        for x in re.split(r'<br>|·|≠', c):
            x = re.sub(r'\(.*?\)', '', x).strip()
            if x and x != '—': say(x)
for row in GRAM['rows']: say(row[2])
say(GRAM['core'][2][0][0] + ' ' + GRAM['core'][2][0][1])
for n in GRAM['notes']:
    for x in re.findall(r'<i>(.*?)</i>', n): say(x)
for x in re.findall(r'<i>(.*?)</i>', GRAM['rel']): say(x)
for k in ('bl', 'kl'):
    for w in PRON[k][2]: say(w)
for a, b in PRON['pairs']: say(a); say(b)
for s in web:
    for it in s['items']:
        if it['type'] == 'mcq' and it.get('m'):
            for o in it['o']: say(o)
        if it['type'] == 'mcq' and s['id'] in ('p1',): say(plain(it['q']))
        if it['type'] == 'input': say((it.get('k') or it['a'])[0])
        if it['type'] == 'order': say(it['a'][0])
        if it['type'] == 'ul': say(it['q'])
        if it['type'] == 'tf': say(it['q'])
        if it['type'] == 'pick': say(it['q'])
    if s['id'] == 's1':
        for it in s['items']: say(plain(it['q'])[3:]); [say(o) for o in it['o']]
for w in V3_BANK: say(w)

out = sys.argv[1] if len(sys.argv) > 1 else f'/home/user/ms-pu-classroom/bai/{LID}/data.js'
LESSON = dict(key='g8-u7-environmental-protection', title='Unit 7 · Environmental Protection', sub='Tiếng Anh 8 · Global Success · Worksheet Ms.Uyên', min=45, parts=PARTS)
js = ('/* ===== Unit 7 · Environmental Protection (Tiếng Anh 8) · dữ liệu (Ms.Uyên) — sinh từ tools/g8_u7/build.py ===== */\n'
      "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n"
      f'const LESSON={json.dumps(LESSON, ensure_ascii=False)};\nconst VOC={json.dumps(VOC, ensure_ascii=False)};\n'
      f'const LEARN={json.dumps(LEARN, ensure_ascii=False)};\nconst SECS={json.dumps(web, ensure_ascii=False)};\n')
open(out, 'w', encoding='utf-8').write(js)
json.dump([[hsh(t), t] for t in SAY], open('/home/user/u7/speech.json', 'w'), ensure_ascii=False)
json.dump(SECS, open('/home/user/u7/secs.json', 'w'), ensure_ascii=False)
tot = sum(len(s['items']) for s in SECS)
from collections import Counter
dist = Counter()
for s in SECS:
    for it in s['items']:
        if it['t'] == 'mcq' and len(it['o']) == 4: dist['ABCD'[it['a']]] += 1
print('sections', len(SECS), 'items', tot, 'say', len(SAY), 'ABCD', dict(dist))
