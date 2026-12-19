# -*- coding: utf-8 -*-
# Dựng dữ liệu chung (thứ tự đã xáo, seed cố định) cho PDF + bài web · Unit 7 lớp 9
import json, re, random, itertools, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_voc import GROUPS, FAM, SOUND, STRESS, MEAN
from c_expl import *
from c_write import RW, RW2, BR, REO, CUE, WFQ, WFN

M = json.load(open('/tmp/u7w/mcq.json'))
EXT = json.load(open('/tmp/u7w/ex.json'))
R = random.Random(20261219)
L4 = 'ABCD'
def sh(l):
    l = list(l); R.shuffle(l); return l
def strip_n(s): return re.sub(r'^\d+[.:]\s*', '', s).strip()
def gap(s): return re.sub(r'_{3,}', '___', s)
def expand(p):
    out = []
    for alt in p.split('|') if '{' not in p else [p]:
        pass
    # tách các phương án cấp ngoài bằng '|' không nằm trong {}
    parts, depth, cur = [], 0, ''
    for ch in p:
        if ch == '{': depth += 1
        if ch == '}': depth -= 1
        if ch == '|' and depth == 0: parts.append(cur); cur = ''
        else: cur += ch
    parts.append(cur)
    for q in parts:
        toks = re.split(r'(\{[^}]*\}|\[[^\]]*\])', q)
        opts = []
        for t in toks:
            if t.startswith('{'): opts.append(t[1:-1].split('|'))
            elif t.startswith('['): opts.append([t[1:-1], ''])
            else: opts.append([t])
        for c in itertools.product(*opts):
            out.append(re.sub(r'\s+', ' ', ''.join(c)).strip())
    return out
def first(p): return expand(p)[0]

SECS = []
def sec(id, tag, title, ins, items, **kw):
    d = dict(id=id, tag=tag, title=title, ins=ins, items=items); d.update(kw); SECS.append(d); return d
def mq(q, o, a, g, **kw):
    d = dict(type='mcq', q=q, o=o, a=a, g=g); d.update(kw); return d
def words_mean(o):
    keys = [re.sub(r'<[^>]+>', '', x) for x in o]
    if all(k in MEAN for k in keys): return dict(m=[MEAN[k][1] for k in keys], p=[MEAN[k][0] for k in keys])
    return {}

# ---------- I. PHONETICS ----------
it = [mq(None, [w for w, _, _ in ws], a, g, m=[v for *_, v in ws], p=[i for _, i, _ in ws], under=1) for ws, a, g in sh(SOUND)]
sec('p1', 'I.1', 'Pronunciation · Phát âm', 'Choose the word whose underlined part is pronounced differently from the others.', it, part='I. PHONETICS')
it = [mq(None, [w for w, _, _ in ws], a, g, m=[v for *_, v in ws], p=[i for _, i, _ in ws]) for ws, a, g in sh(STRESS)]
sec('p2', 'I.2', 'Stress · Trọng âm', 'Choose the word that differs from the other three in the position of primary stress.', it)

# ---------- II. VOCABULARY ----------
E3 = M['3']
E3[5]['a'] = 2          # câu 6: key gốc trống → C. destroy
E3[52]['a'] = 0         # câu 53: key gốc C. who → A. if
E3[70]['o'][0] = 'endanger'   # câu 71: bỏ đáp án gây tranh cãi
E3[75]['stem'][-1] = "76. Peter's sister wanted to know _________ or not he had broken the porcelain vase."
voc = []
for i in sh(range(50)):
    x = E3[i]; voc.append(mq(gap(strip_n(x['stem'][-1])), x['o'], x['a'], V3[i + 1], src=i + 1, **words_mean(x['o'])))
sec('v1', 'II.1', 'Vocabulary · Từ vựng (1–25)', 'Choose the best answer (A, B, C or D).', voc[:25], part='II. VOCABULARY')
sec('v2', 'II.2', 'Vocabulary · Từ vựng (26–50)', 'Choose the best answer (A, B, C or D).', voc[25:], cont=1)
sa = []
for k, lab in ((6, 'CLOSEST'), (7, 'OPPOSITE')):
    for j, x in enumerate(M[str(k)]):
        q = strip_n(x['stem'][-1])
        sa.append(mq(q, x['o'], x['a'], SA[(k, j + 1)], kind=lab, **words_mean(x['o'])))
# gạch chân từ được hỏi
UL = {0: 'explore', 1: 'endangered', 2: 'hesitate', 3: 'annual', 4: 'steep', 5: 'risky', 6: 'preserve', 7: 'accessible', 8: 'charming', 9: 'magnificent'}
for j, w in UL.items():
    sa[j]['q'] = re.sub(r'\b' + w + r'\b', '<u>' + w + '</u>', sa[j]['q'], count=1)
sec('v3', 'II.3', 'Synonyms & Antonyms · Đồng nghĩa – Trái nghĩa', 'Questions 1–5: choose the word CLOSEST in meaning to the underlined word. Questions 6–10: choose the word OPPOSITE in meaning.', sa)
wf = [dict(type='input', q=q.replace('___', '@@'), w=w, a=[a], g=WF[i + 1]) for i, (q, w, a) in enumerate(WFQ)]
wf += [dict(type='input', q=q.replace('___', '@@'), w=w, a=[a], g=g, new=1) for q, w, a, g in WFN]
sec('v4', 'II.4', 'Word form · Dạng đúng của từ', 'Use the correct form of the word given in brackets. (Câu 11–20: bài bổ sung của Ms.Uyên)', sh(wf))

# ---------- III. GRAMMAR ----------
gm = []
for i in sh(range(50, 80)):
    x = E3[i]; gm.append(mq(gap(strip_n(x['stem'][-1])), x['o'], x['a'], G3[i + 1], src=i + 1))
sec('g1', 'III.1', 'Reported Yes/No questions · Trắc nghiệm', 'Choose the best answer (A, B, C or D).', gm, part='III. GRAMMAR · REPORTED SPEECH (YES/NO QUESTIONS)')
sec('g2', 'III.2', 'Verb form · Chia & sắp xếp từ trong ngoặc', 'Put the words in brackets into the correct form and order.',
    [dict(type='input', q=q.replace('___', '@@'), w=w, a=expand(a), k=[first(a)] + ([expand(a)[1]] if len(expand(a)) > 1 else []), g=g) for q, w, a, g in sh(BR)])
sec('g3', 'III.3', 'Reorder the words · Sắp xếp câu', 'Reorder the words to make correct sentences.',
    [dict(type='input', q=w, a=[a], g='Cấu trúc: S + asked (+ O) / wanted to know / wondered + if / whether + S + V (lùi thì).', wide=1) for w, a in sh(REO)])
sec('g4', 'III.4', 'Sentence building · Viết câu từ gợi ý', 'Write correct sentences using the suggested words (chia động từ, lùi thì).',
    [dict(type='input', q=w, a=expand(a), k=expand(a)[:2], g='Lùi thì: want → wanted · be → was/were · have seen → had seen · can → could · will → would · have to → had to.', wide=1) for w, a in sh(CUE)])
e18 = []
for x in M['18']:
    q = strip_n(x['stem'][-1]); e18.append(mq(q, x['o'], x['a'], 'Câu đúng: lùi thì, trật tự S + V sau if/whether, không có tân ngữ sau wanted to know / wondered, không “asked to + O”.'))
e18[9]['o'][2] = e18[9]['o'][2].rstrip('.') + '.'
sec('g5', 'III.5', 'Choose the correct sentence · Chọn câu đúng', 'Choose the sentence that is built correctly from the suggested words.', sh(e18))
e21 = []
for x in M['21']:
    q = strip_n(x['stem'][-1]); e21.append(mq(q, x['o'], x['a'], 'Lùi thì + đổi đại từ, trạng từ thời gian/nơi chốn; S + V sau if/whether.'))
sec('g6', 'III.6', 'Closest meaning · Câu gần nghĩa nhất', 'Choose the sentence that is closest in meaning to the original sentence.', sh(e21))
sec('g7', 'III.7', 'Rewrite · Viết lại câu tường thuật', 'Rewrite the sentences using reported speech (Yes/No questions).',
    [dict(type='input', q=d, lead=l, a=expand(a), k=expand(a)[:2], g=g, wide=1) for d, l, a, g in sh(RW)])
sec('g8', 'III.8', 'Rewrite with the given word · Viết lại dùng từ cho sẵn', 'Write a second sentence with a similar meaning. Use the word in brackets.',
    [dict(type='input', q=d, lead=l, a=expand(a), k=expand(a)[:2], g=g, wide=1) for d, l, a, g in sh(RW2)])

# ---------- IV. COMMUNICATION ----------
ex = []
for j, x in enumerate(M['9']):
    q = strip_n(x['stem'][0]) + '<br>' + x['stem'][1]
    ex.append(mq(q, x['o'], x['a'], EXC[j + 1]))
sec('c1', 'IV.1', 'Everyday English · Hội thoại ngắn', 'Choose the option that best completes each exchange.', sh(ex), part='IV. COMMUNICATION')
ar = []
for j, x in enumerate(M['10']):
    lines = '<br>'.join(x['stem'][1:])
    ar.append(mq(lines, x['o'], x['a'], ARR[j + 1]))
sec('c2', 'IV.2', 'Arrange the conversation · Sắp xếp hội thoại', 'Choose the correct order of the sentences to make a meaningful conversation.', sh(ar))

# ---------- V. READING ----------
SIGNQ = M.get('11')
signs = [
 ('What should you do?', ['Walk only where it is safe and allowed.', 'Run down the steep cliff quickly.', 'Climb over the fence to take photos.', 'Find a new shortcut through the rocks.'], 0),
 ('What must you NOT do?', ['Swim in the clear ocean water.', 'Put your hands on marine life.', 'Look at the colourful fish.', 'Wear diving goggles underwater.'], 1),
 ('What does the sign tell you?', ['You can buy snacks for monkeys here.', 'Forest animals need your extra food.', 'It is against the rules to give food to wild animals.', 'You must keep your pets inside the forest.'], 2),
 ('What should you do?', ['Leave your life vest under the seat.', 'Put on safety equipment while on the boat.', 'Jump into the deep bay water to swim.', 'Ask the captain to drive the boat faster.'], 1),
 ('What does the sign tell you?', ['The waterfall path is closed for cleaning today.', 'You should run quickly across the stones.', 'You need to take care because the ground is wet.', 'You are not allowed to take pictures of the waterfall.'], 2),
]
sg = [mq(q, o, a, SIGN[j + 1], img='img/sign%d.jpg' % (j + 1)) for j, (q, o, a) in enumerate(signs)]
sec('r1', 'V.1', 'Signs & notices · Biển báo', 'Look at the sign. Choose the best answer (A, B, C or D).', sh(sg), part='V. READING')

def passage_blanks(txt, start):
    n = [start]
    def f(m):
        r = '{%d}' % n[0]; n[0] += 1; return r
    return re.sub(r'\((\d)\)\s*_{3,}', f, txt)
# ads
ads = M['12']; P = []; items = []
for b in range(2):
    blk = ads[b * 4:(b + 1) * 4]
    title = blk[0]['stem'][1]; text = blk[0]['stem'][2]
    P.append((title, passage_blanks(text, b * 4 + 1)))
    for j, x in enumerate(blk):
        items.append(mq(None, x['o'], x['a'], ADS[(b + 1, j + 1)], blank=1))
sec('r2', 'V.2', 'Advertisements · Điền từ vào quảng cáo', 'Read the advertisements and choose the option that best fits each numbered blank.', items, split=1, passages=P)
cz = M['13']; P = []; items = []
for b in range(2):
    blk = cz[b * 6:(b + 1) * 6]
    title = blk[0]['stem'][1]; text = blk[0]['stem'][2]
    P.append((title, passage_blanks(text, b * 6 + 1)))
    for j, x in enumerate(blk):
        items.append(mq(None, x['o'], x['a'], CLZ[(b + 1, j + 1)], blank=1))
sec('r3', 'V.3', 'Cloze test · Điền từ vào đoạn văn', 'Read the passages and choose the correct word for each numbered blank.', items, split=1, passages=P)
# reading comprehension
rc = M['14']; P = []; items = []
EVQ = {(1, 1): 'p1b', (1, 2): 'p1c', (1, 3): 'p1b', (1, 4): 'p1c', (1, 5): None, (2, 1): 'p2c', (2, 2): 'p2c', (2, 3): 'p2b', (2, 4): 'p2b', (2, 5): None}
for b in range(2):
    blk = rc[b * 5:(b + 1) * 5]
    paras = [p for p in blk[0]['stem'] if len(p) > 80]
    P.append(('Passage %d' % (b + 1), paras))
    for j, x in enumerate(blk):
        q = strip_n(x['stem'][-1]); q = re.sub(r'^Question \d+:\s*', '', q)
        items.append(mq(q, x['o'], x['a'], RD[(b + 1, j + 1)], ev=EVQ[(b + 1, j + 1)], pg=b + 1))
sec('r4', 'V.4', 'Reading comprehension · Đọc hiểu', 'Read the passages and choose the correct answer to each question (1–5: Passage 1 · 6–10: Passage 2).', items, split=1, passages=P, rc=1)
# missing phrases (Ex15)
t15 = EXT['15']; P = []; items = []
blocks = [t15[1:8], t15[9:16]]
for b, blk in enumerate(blocks):
    paras = [re.sub(r'\((\d)\)\s*_*\[([A-D])\]\{\.mark\}_*', lambda m: '(%s) ______' % m.group(1), p) for p in blk[:3]]
    ans = [re.findall(r'\(\d\)\s*_*\[([A-D])\]', p) for p in blk[:3]]
    ans = [a for l in ans for a in l]
    opts = [re.sub(r'^[A-D]\.\s*', '', o) for o in blk[3:7]]
    txt = '\n\n'.join(paras)
    P.append(('Text %d' % (b + 1), passage_blanks(txt, b * 4 + 1)))
    for j, a in enumerate(ans):
        items.append(mq(None, opts, 'ABCD'.index(a), MISS[(b + 1, j + 1)], blank=1))
sec('r5', 'V.5', 'Missing phrases · Điền cụm/câu còn thiếu', 'Four phrases have been removed from each text. Choose the correct option (A–D) for each blank.', items, split=1, passages=P)
# text completion (Ex20)
tc = M['20']; P = []; items = []
for b in range(3):
    x1, x2 = tc[b * 2], tc[b * 2 + 1]
    title = x1['stem'][1]; text = re.sub(r'\(1\)\s*_+', '{%d}' % (b * 2 + 1), x1['stem'][2])
    P.append((title, text + ' {%d}' % (b * 2 + 2)))
    items.append(mq('Choose the sentence that best completes blank (%d).' % (b * 2 + 1), x1['o'], x1['a'], TC[(b + 1, 1)], blank=1))
    items.append(mq('Choose the correct order of sentences a–c to complete the second half of the text.<br>' + '<br>'.join(x2['stem'][1:]), x2['o'], x2['a'], TC[(b + 1, 2)], blank=1))
sec('r6', 'V.6', 'Text completion · Hoàn thành đoạn văn', 'Read each text. Choose the sentence for the first blank, then the best order of sentences a–c for the second half.', items, split=1, passages=P)

# ---------- VI. LISTENING ----------
ls1 = M['22']; tr1 = EXT['22'][EXT['22'].index('Transcript:') + 1:]
it = [mq(strip_n(x['stem'][-1]), x['o'], x['a'], LIS1[j + 1]) for j, x in enumerate(ls1)]
sec('l1', 'VI.1', 'Listening 1 · Wonders of Our Planet', 'Listen to a school podcast about two natural wonders in Vietnam (twice). Choose the correct answer.', it, part='VI. LISTENING', audio='audio/lis1.mp3', script=tr1)
T23 = ['Underground streams carved the limestone chambers of Waitomo Caves over millions of years.', 'The glowworms living in Waitomo Caves can also be found in many other parts of the world.', 'The glowworms emit light and hang sticky silk threads from the dark ceiling to catch food.', 'Visitors travel along the underground river by swimming with diving suits.', 'Bright camera flashes and loud noises can frighten the glowworms and make them stop glowing.']
tr2 = EXT['23'][EXT['23'].index('Transcript:') + 1:]
it = [dict(type='tf', q=q, a=LIS2[j + 1][0], g=LIS2[j + 1][1]) for j, q in enumerate(T23)]
sec('l2', 'VI.2', 'Listening 2 · The Waitomo Caves', 'Listen to the recording about the Waitomo Caves in New Zealand (twice). Decide whether each statement is TRUE or FALSE.', it, audio='audio/lis2.mp3', script=tr2)

prev = 0
for s in SECS:
    st = prev if s.get('cont') else 0
    for n, x in enumerate(s['items'], st + 1): x['n'] = n
    prev = st + len(s['items'])
TOTAL = sum(len(s['items']) for s in SECS)
if __name__ == '__main__':
    json.dump(dict(secs=SECS, total=TOTAL), open('/tmp/u7w/secs.json', 'w'), ensure_ascii=False, indent=1)
    for s in SECS: print(s['id'], s['tag'], len(s['items']), s['title'])
    print('TOTAL', TOTAL)
