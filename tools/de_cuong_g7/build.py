# -*- coding: utf-8 -*-
# Dựng data.js cho bài web Đề cương HK1 TA7 — dùng đúng thứ tự đã xáo trong pdf.py
import json, re, sys, os
sys.path.insert(0, '/home/user/g7w')
os.environ.pop('NOREAD', None)
import pdf as P

L4 = 'ABCD'
def plain(t): return re.sub(r'<[^>]+>', '', t)

# ---- VOC ----
IPA = {}
for o, p, a, g in P.SOUND + P.STRESS:
    for w, i in zip(o, p): IPA[plain(w)] = i
VOC = {}
for line in open('/home/user/g7w/voc.txt', encoding='utf-8'):
    line = line.rstrip('\n')
    if not line: continue
    w, ipa, pos, vn = line.split('|')
    VOC[w] = [ipa or IPA.get(w, ''), pos, vn]
STOP = set(['to learn']+'doing needed helps started receiving enjoy drink fruit formed developed provide ensure christmas should enough water family world change country music about around before never ever learning making including people great heart'.split())
WORDS = sorted([w for w in VOC if VOC[w][1] != '-'], key=len, reverse=True)

def find_voc(text, limit=14):
    t = ' ' + plain(text).lower() + ' '
    out = []
    for w in WORDS:
        k = w.lower()
        if len(k) < 5 or VOC[w][1] in ('prep','modal','conj','pron','det') or k in STOP: continue
        if re.search(r'(?<![a-z])' + re.escape(k) + r'(?![a-z])', t):
            if not any(k in o.lower() for o in out): out.append(w)
    return out[:limit]

def gap(q): return P.esc(q).replace('___', '<b class="gap">______</b>')
def mcq(n, q, o, a, g, words=False, under=False, extra=None):
    it = {"n": n, "type": "mcq", "o": o if under else [P.esc(x) for x in o], "a": a, "g": g}
    if q: it["q"] = q
    if words:
        keys = [plain(x) for x in o]
        if all(k in VOC and VOC[k][1] != '-' or k in VOC for k in keys):
            it["m"] = [VOC[k][2] for k in keys]
            it["p"] = [VOC[k][0] for k in keys]
    if extra: it.update(extra)
    return it

SECS = []
def sec(id, tag, title, ins, items, voc=None, gram=None, **kw):
    d = {"id": id, "tag": tag, "title": title, "ins": ins, "voc": voc or [], "gram": gram or [], "items": items}
    d.update(kw); SECS.append(d)

# I. Phonetics
G_ED = ["Đuôi <b>-ed</b>: /ɪd/ sau t, d · /t/ sau p, k, f, s, ʃ, tʃ · /d/ các trường hợp còn lại",
        "Đuôi <b>-s/-es</b>: /ɪz/ sau s, z, ʃ, tʃ, dʒ · /s/ sau p, t, k, f, θ · /z/ các trường hợp còn lại",
        "<b>ea</b>: /iː/ (meat) · /e/ (headache) · <b>ear</b>: /ɜː/ (learn) · /ɪə/ (near) · <b>ch</b>: /tʃ/ · /k/ (Christmas)"]
G_ST = ["2 âm tiết: <b>danh từ / tính từ</b> thường nhấn âm 1 · <b>động từ</b> thường nhấn âm 2",
        "Đuôi <b>-ity, -ian, -tion, -ic</b>: nhấn ngay trước đuôi (maTUrity, muSIcian)",
        "Đuôi <b>-eer, -ee, -oo</b> nhận trọng âm (volunTEER) · <b>-ful, -ing, -ed</b> không đổi trọng âm",
        "Ngoại lệ hay gặp: guiTAR, vioLIN, camPAIGN, oBESE"]
sec("sI1", "I-1", "Pronunciation · Phát âm (1–26)", "Choose the word whose underlined part is pronounced differently from the others. GV bấm show để hiện phiên âm + nghĩa + nghe.",
    [mcq(i+1, None, o, a, g, True, True) for i, (o, p, a, g) in enumerate(P.SOUND_S)], gram=G_ED, vclosed=1)
for it, (o, p, a, g) in zip(SECS[-1]["items"], P.SOUND_S): it["p"] = p
sec("sI2", "I-2", "Stress · Trọng âm (1–26)", "Choose the word which has a different stress pattern from the others.",
    [mcq(i+1, None, o, a, g, True) for i, (o, p, a, g) in enumerate(P.STRESS_S)], gram=G_ST, vclosed=1)
for it, (o, p, a, g) in zip(SECS[-1]["items"], P.STRESS_S): it["p"] = p

# II. MCQ
n = 1
V = P.CAT['V']; half = 36
groups = [("II-1", "Vocabulary · Từ vựng", V[:half], True, []), ("II-2", "Vocabulary · Từ vựng", V[half:], True, []),
          ("II-3", "Grammar · Ngữ pháp", P.CAT['G'], False, ["not as + adj + as · the same as ≠ different from · be like / look like", "How much + N không đếm được · How many + N đếm được · Is there + N số ít / Are there + N số nhiều", "some (câu mời, khẳng định) · any (phủ định, nghi vấn) · a lot of (cả 2 loại N)", "can (có thể) · should (nên) · teach sb how to V"]),
          ("II-4", "Prepositions · Giới từ", P.CAT['P'], False, ["on + ngày / buổi của ngày cụ thể · at the end of · at all times", "be good for · be different from · be interested in · be fond of · look forward to + V-ing", "learn from · share with · provide sb with sth · work as · served with · against the wall"]),
          ("II-5", "Connectives · Liên từ", P.CAT['C'], False, ["and (thêm ý) · but (trái ngược) · or (lựa chọn) · so (kết quả) · because (nguyên nhân)"]),
          ("II-6", "Everyday English · Giao tiếp", P.CAT['R'], False, ["Would you like to…? → Yes, I'd love to. · Let's… → That sounds great.", "Khen: Sounds like great work! / You are so kind! · Chúc mừng: Congratulations!", "How often → tần suất · Where → nơi chốn · How much → giá tiền"])]
for tag, title, lst, words, gram in groups:
    items, voc = [], []
    for c, q, o, a, g in lst:
        items.append(mcq(n, gap(q), o, a, g, words)); n += 1
        if words:
            for w in find_voc(q):
                if w not in voc: voc.append(w)
    a0, b0 = items[0]["n"], items[-1]["n"]
    sec("s" + tag.replace('-', ''), tag, f"{title} ({a0}–{b0})", "Choose the best answer (A, B, C or D). Nghĩa 4 đáp án ẩn đến khi GV bấm show.", items, voc=voc[:24], gram=gram, vclosed=1)

# III. Verb form
items = [mcq(i+1, gap(q), o, a, g) for i, (c, q, o, a, g) in enumerate(P.CAT['VF'])]
sec("sIII1", "III-1", f"Verb form · Trắc nghiệm (1–{len(items)})", "Choose the correct form of the verb.", items,
    gram=["Hiện tại đơn (always, usually, often, every…, lịch trình): S số ít + V-s/es · do/does", "Quá khứ đơn (yesterday, last…, …ago): V-ed / V cột 2 · didn't + V nguyên mẫu", "enjoy / like / avoid / spend time / What about + <b>V-ing</b> · would prefer / allow sb + <b>to V</b>"])
k0 = len(items)
items = [{"n": k0 + i + 1, "type": "input", "q": q.replace("___", "@@"), "w": w, "a": a, "g": g} for i, (q, w, a, g) in enumerate(P.VFW_S)]
sec("sIII2", "III-2", f"Verb form · Chia động từ ({k0+1}–{k0+len(items)})", "Write the correct form of the verb in brackets. GV gõ đáp án HS nói rồi bấm Check.", items,
    gram=["dislike / include / spend time / be into / enjoy + <b>V-ing</b>", "Last week / during his life → quá khứ đơn · always / timetable → hiện tại đơn"])

# IV. Word form
WF = [{"n": i + 1, "type": "input", "q": q.replace("___", "@@"), "w": w, "a": a, "g": g} for i, (q, w, a, g) in enumerate(P.WF_S)]
GW = ["a/an/the/my/sau giới từ + <b>N</b> (-tion, -ment, -ness, -ity; người: -er/-or/-ist/-ian)", "be/feel/look/very + <b>adj</b> (-ful, -less, -ous, -al, -y, -ive, -ic) · -ed cảm xúc / -ing tính chất", "bổ nghĩa động từ → <b>adv</b> (-ly) · thiếu động từ → chia thì · nghĩa phủ định → un-, im-"]
sec("sIV1", "IV-1", "Word form (1–35)", "Use the correct form of the word in brackets.", WF[:35], gram=GW)
sec("sIV2", "IV-2", f"Word form (36–{len(WF)})", "Use the correct form of the word in brackets.", WF[35:], gram=GW)

# V. Signs
items = []
for i, (im, q, o, a, g) in enumerate(P.SIGNS_S):
    items.append(mcq(i + 1, P.esc(q), o, a, g, extra={"img": f"img/{im}.png"}))
sec("sV", "V", f"Signs & Notices · Biển báo (1–{len(items)})", "Look at the sign or the notice. Choose the best answer (A, B, C or D).", items,
    gram=["NO + N / DO NOT + V = <b>must not</b> … · REQUIRED = <b>must</b> …", "PLEASE + V = <b>should</b> … · queue = line up · self-service = tự phục vụ", "at your own risk = tự chịu rủi ro · closed until Monday = đóng cửa đến thứ Hai"])

# VI. Dictionary
def dict_html(e):
    w, pos, ipa, de, ex, _ = e
    br = lambda x: x.replace('[', '(').replace(']', ')')
    return (f'<div class="dent"><div class="dh"><b>{w}</b> <i>({br(pos)})</i> <span class="ipa">{ipa}</span></div>' +
            ''.join(f'<div class="dd">– {br(d)}</div>' for d in de) + '<ul>' + ''.join(f'<li>{x}</li>' for x in ex) + '</ul></div>')
n = 1
for i, part in enumerate([P.DICT_S[:4], P.DICT_S[4:]]):
    items = []
    for e in part:
        for q, a, g in e[5]:
            items.append({"n": n, "type": "input", "wide": 1, "q": q.replace("___", "@@"), "a": a, "g": g}); n += 1
    a0, b0 = items[0]["n"], items[-1]["n"]
    sec(f"sVI{i+1}", f"VI-{i+1}", f"Dictionary entries ({a0}–{b0})", "Use the dictionary entries to complete each sentence with TWO or THREE words.", items,
        split=1, ptitle="Dictionary entries", passage=''.join(dict_html(e) for e in part))

# VII. Reading
def mark(ps, voc):
    # gạch chân từ vựng (lần xuất hiện đầu)
    for w in voc:
        ps = re.sub(r'(?<![A-Za-z\[|])(' + re.escape(w) + r')(?![A-Za-z\]|])', lambda m: f'[{m.group(1)}|{w.lower()}]', ps, count=1, flags=re.I)
    return ps
n = 1; k = 1
for ttl, ps, rows in P.CLOZE_S:
    base = n
    items = []
    for op, a, g in rows:
        items.append(mcq(n, None, op, a, g, True)); n += 1
    voc = find_voc(ps, 10)
    t = re.sub(r'\{(\d+)\}', lambda m: '{' + str(base + int(m.group(1)) - 1) + '}', P.esc(ps))
    sec(f"sVIIA{k}", f"VII-{k}", f"Cloze · Passage {k}", "Choose the word or phrase (A, B, C or D) that best fits each blank. Bấm vào chỗ trống trong bài để nhảy tới câu.", items,
        voc=voc, split=1, ptitle=ttl, passage="<p>" + mark(t, voc) + "</p>"); k += 1
for ttl, ps, rows in P.READ_S:
    items = []; txt = P.esc(ps); e = 0
    for r in rows:
        if r[0] == 'tf':
            ev = None
            for qt in re.findall(r'“([^”]+)”', r[3]):
                qt = qt.strip(' .…').replace('…', '').strip()
                if qt and P.esc(qt) in txt:
                    e += 1; ev = f"e{n}"
                    txt = txt.replace(P.esc(qt), f"<span data-ev='{ev}'>{P.esc(qt)}</span>", 1); break
            it = {"n": n, "type": "tf", "q": P.esc(r[1]), "a": r[2], "g": r[3]}
            if ev: it["ev"] = ev
        else:
            it = mcq(n, '<b>' + P.esc(r[1]) + '</b>', r[2], r[3], r[4])
        items.append(it); n += 1
    voc = find_voc(ps, 10)
    sec(f"sVIIB{k}", f"VII-{k}", f"Reading · Passage {k}", "Decide if the statements are True or False, then choose the best answer. Bấm 📍 Dẫn chứng để tô câu trong bài.", items,
        voc=voc, split=1, ptitle=ttl, passage="<p>" + mark(txt, voc) + "</p>"); k += 1

# VIII. Rearrange
def acc(lst):
    out = []
    for a in lst:
        b = re.sub(r'\s*\(the\)\s*', ' ', a); c = a.replace('(the) ', 'the ')
        for x in (a, b, c, a.rstrip('.?'), b.rstrip('.?')):
            x = re.sub(r'\s+', ' ', x).strip()
            if x not in out: out.append(x)
    return out
items = [{"n": i + 1, "type": "input", "wide": 1, "q": P.esc(ws) + ' /', "lead": lead + " ", "a": acc([a]), "k": [a], "g": g} for i, (ws, lead, a, g) in enumerate(P.REARR_S)]
sec("sVIII", "VIII", "Sentence building · Sắp xếp câu (1–8)", "Rearrange the words or phrases to make complete sentences. GV gõ câu HS đọc rồi bấm Check.", items)

# IX. Rewrite
RWG = [["like / love / enjoy + V-ing = be interested in / keen on / fond of / into + V-ing · find + V-ing + adj", "Let's + V = Why don't we + V? = What / How about + V-ing? = Shall we + V?", "It takes sb + time + to V = sb spends + time + V-ing", "because ↔ so · A … B … too = Both A and B"],
       ["A + -er / more adj + than B = B + not as + adj + as A · the same as ≠ different from", "little = not much · few = not many · no = not any", "V-ing … is adj = It is adj + to V · How much is…? = How much does … cost?"]]
items = [{"n": i + 1, "type": "input", "wide": 1, "q": P.esc(q), "lead": lead + " ", "a": acc(a), "k": a, "g": g} for i, (q, lead, a, g) in enumerate(P.RW_S)]
sec("sIX1", "IX-1", "Rewrite · Viết lại câu (1–36)", "Rewrite each sentence so that it has the same meaning. GV gõ câu HS nói rồi bấm Check · chấp nhận các cách viết đúng khác.", items[:36], gram=RWG[0], vclosed=1)
sec("sIX2", "IX-2", f"Rewrite · Viết lại câu (37–{len(items)})", "Rewrite each sentence so that it has the same meaning. GV gõ câu HS nói rồi bấm Check · chấp nhận các cách viết đúng khác.", items[36:], gram=RWG[1], vclosed=1)

LESSON = {"key": "g7-de-cuong-hk1-tong-hop", "title": "Đề cương tổng hợp Cuối HK1 · Tiếng Anh 7", "sub": "Global Success 7 · Units 1–6 · 9 dạng bài", "min": 45}
VOCALL = {w: v for w, v in VOC.items() if v[1] != '-'}

if __name__ == "__main__":
    for s in SECS:
        for k_ in s["voc"]: assert k_ in VOCALL, k_
    out = sys.argv[1]
    js = ("/* ===== Đề cương tổng hợp Cuối HK1 · Tiếng Anh 7 · dữ liệu (Ms.Uyên) ===== */\n"
          "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n"
          f"const LESSON={json.dumps(LESSON, ensure_ascii=False)};\n"
          f"const VOC={json.dumps({k.lower() if False else k: v for k, v in VOCALL.items()}, ensure_ascii=False)};\n"
          f"const SECS={json.dumps(SECS, ensure_ascii=False)};\n")
    open(out, 'w').write(js)
    tot = sum(len(s["items"]) for s in SECS)
    print("sections", len(SECS), "items", tot)
    for s in SECS: print(s["tag"], len(s["items"]), len(s["voc"]), 'm' if any('m' in it for it in s['items']) else '')
    json.dump({"secs": SECS, "voc": VOCALL}, open('/home/user/g7w/secs.json', 'w'), ensure_ascii=False)
