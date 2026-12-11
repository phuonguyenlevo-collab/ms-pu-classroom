# -*- coding: utf-8 -*-
import json, re, itertools, sys
sys.path.insert(0, '/home/user/g8w')
from content import *

def expand(p):
    p = re.sub(r'\[([^\]]*)\]', r'{\1|}', p)
    parts = re.split(r'(\{[^}]*\})', p)
    opts = [x[1:-1].split('|') if x.startswith('{') else [x] for x in parts]
    out = []
    for combo in itertools.product(*opts):
        s = re.sub(r'\s+', ' ', ''.join(combo)).strip()
        s = re.sub(r'\s+([.,?])', r'\1', s)
        if s not in out: out.append(s)
    return out
def show(p):
    p = re.sub(r'\[([^\]]*)\]', lambda m: '(' + m.group(1).strip() + ') ', p)
    p = re.sub(r'\{([^}]*)\}', lambda m: ' / '.join(x.strip() for x in m.group(1).split('|')), p)
    p = re.sub(r'\s+', ' ', p).strip()
    return re.sub(r'\s+([.,?])', r'\1', p)

# ---- VOC ----
VOC = {}
for _, rows in SUM_VOC:
    for w, t, ipa, m in rows: VOC[w] = [ipa, t, m]
EXTRA = {"irrigation system": ["/ˌɪrɪˈɡeɪʃn ˌsɪstəm/", "n.phr", "hệ thống thủy lợi"],
         "paddy field": VOC["paddy field"]}
VOC.update(EXTRA)
ALIAS = {w.lower(): v for w, v in VOC.items() if w.lower() != w}
ALIAS["diy"] = VOC["DIY (do-it-yourself)"]
VOCALL = dict(VOC); VOCALL.update(ALIAS)
WORDS = sorted(VOC.keys(), key=len, reverse=True)

def find_voc(text):
    t = ' ' + re.sub(r'<[^>]+>', ' ', text).lower() + ' '
    out = []
    for w in WORDS:
        k = w.lower().split(' (')[0]
        forms = [k, k + 's', k + 'es', k + 'ed', k + 'ing', k + 'd']
        if any(re.search(r'(?<![a-z])' + re.escape(f) + r'(?![a-z])', t) for f in forms):
            if not any(k in o.lower() for o in out): out.append(w)
    return out

L4 = 'ABCD'
def phon(n0, rows, tag, title, ins, gram):
    items = [{"n": n, "type": "mcq", "o": o, "p": p, "m": m, "a": a, "g": g} for n, o, p, m, a, g in rows]
    return {"id": "s" + tag.replace('-', ''), "tag": tag, "title": title, "ins": ins, "voc": [], "gram": gram, "items": items}

SECS = []
SECS.append(phon(1, STRESS, "I-1", "Phonetics · Word stress (1–14)", "Which word has a different stress pattern from that of the others? GV bấm show để hiện phiên âm + nghĩa.",
  ["2 âm tiết: <b>danh từ / tính từ</b> thường nhấn âm 1 · <b>động từ</b> thường nhấn âm 2", "Đuôi <b>-tion, -ic, -ity</b>: nhấn ngay trước đuôi (colLECtion, traDItion)", "Đuôi <b>-ing, -ed, -ful, -ment</b> không làm đổi trọng âm của từ gốc (reLAXed, enJOYment)", "Ngoại lệ hay gặp: maCHINE, eVENT, comPUter"]))
SECS.append(phon(15, SOUND, "I-2", "Phonetics · Sounds (15–29)", "Which word has the underlined part pronounced differently from that of the others?",
  ["<b>c</b>: /k/ (club, culture) · trước e, i, y → /s/ (rice, centre, celebrate)", "<b>g</b>: /ɡ/ (game, gong) · trước e, i, y thường → /dʒ/ (gym, ginger) · ngoại lệ: giving", "<b>ch</b>: /tʃ/ (chess, chair) · /k/ (school) · <b>x</b>: /ks/ (extra) · /ɡz/ (exam, exact, exist)", "Đuôi <b>-s/-es</b>: /s/ sau /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ dʒ/ · /z/ các trường hợp còn lại"]))
CG = [(30, 49), (50, 69), (70, 89), (90, 108)]
for i, (a, b) in enumerate(CG):
    rows = [r for r in CONV if a <= r[0] <= b]
    items = [{"n": n, "type": "mcq", "q": q.replace("___", '<b class="gap">______</b>'), "o": o, "m": m, "a": ans, "g": g} for n, q, o, m, ans, g in rows]
    voc = []
    for r in rows:
        for w in find_voc(r[1] + ' ' + ' '.join(r[2])):
            if w not in voc: voc.append(w)
    SECS.append({"id": f"sII{i+1}", "tag": f"II-{i+1}", "title": f"Conversations ({a}–{b})", "ins": "Choose the best answer (A, B, C or D) to complete each conversation. Nghĩa 4 đáp án ẩn đến khi GV bấm show.",
                 "voc": voc, "gram": [], "vclosed": 1, "items": items})
SECS[2]["gram"] = ["How much + N không đếm được · How many + N đếm được số nhiều · How often (tần suất) · How long (bao lâu)", "a / an (lần đầu, an + nguyên âm) · <b>the</b> (xác định, duy nhất, tên lễ hội, so sánh nhất, nhạc cụ)", "adore / detest / fancy / enjoy / like / don't mind + <b>V-ing</b> · would prefer + <b>to V</b>", "If + hiện tại đơn, S + <b>will + V</b> · ; otherwise, = nếu không thì"]
SECS.append({"id": "sIII", "tag": "III", "title": "Signs (1–13)", "ins": "Look at the signs and choose the best answer (A, B, C or D) for each question.",
             "voc": ["communal house", "gong", "livestock", "terraced field", "stilt house", "costume", "ethnic group"], "gram": ["NO + N / DO NOT + V / KEEP OFF = <b>must not</b> …", "PLEASE + V = <b>should</b> …", "switch off = turn off · remove your shoes = take off your shoes · feed = give food to"], "vclosed": 1,
             "items": [{"n": n, "type": "mcq", "img": f"img/sign{n}.png", "q": "What does the sign mean?", "o": o, "m": m, "a": a, "g": g} for n, sg, o, m, a, g in SIGNS]})
for L, ttl, ps, rows in CLOZE:
    items = [{"n": n, "type": "mcq", "o": o, "m": m, "a": a, "g": g} for n, o, m, a, g in rows]
    voc = [k for k in dict.fromkeys(re.findall(r'\[[^\]|]+\|?([^\]]*)\]', ps))]
    voc = []
    for d, k in re.findall(r'\[([^\]|]+)\|?([^\]]*)\]', ps):
        kk = k or d
        key = next((w for w in VOC if w.lower() == kk.lower()), None)
        if key and key not in voc: voc.append(key)
    SECS.append({"id": f"sIV{L}", "tag": f"IV-{L}", "title": f"Cloze · Passage {L}", "ins": "Choose the word or phrase (A, B, C or D) that best fits each blank. Bấm vào chỗ trống trong bài để nhảy tới câu.",
                 "split": 1, "ptitle": ttl, "passage": "<p>" + ps + "</p>", "voc": voc, "gram": [], "items": items})
for L, ttl, ps, rows in READ:
    items = []
    for r in rows:
        if r[0] == 'tf': items.append({"n": r[1], "type": "tf", "q": r[2], "a": r[3], "ev": r[4], "g": r[5]})
        else: items.append({"n": r[1], "type": "mcq", "q": r[2], "o": r[3], "m": r[4], "a": r[5], "ev": r[6], "g": r[7]})
    voc = []
    for d, k in re.findall(r'\[([^\]|]+)\|?([^\]]*)\]', ps):
        key = next((w for w in VOC if w.lower() == (k or d).lower()), None)
        if key and key not in voc: voc.append(key)
    SECS.append({"id": f"sV{L}", "tag": f"V-{L}", "title": f"Reading · Passage {L}", "ins": "Decide if statements 1–4 are True or False, then choose the best answer for 5–6. Bấm 📍 Dẫn chứng để tô câu trong bài.",
                 "split": 1, "ptitle": ttl, "passage": "<p>" + ps + "</p>", "voc": voc, "gram": [], "items": items})
def wf(rows):
    return [{"n": n, "type": "input", "q": q.replace("___", "@@"), "w": w, "a": a, "g": g} for n, q, w, a, g in rows]
v = wf(VERBF)
v[11] = {"n": 12, "type": "input", "wide": 1, "q": "<b style=\"color:var(--red)\">______</b> the Ede <b style=\"color:var(--red)\">______</b> in long houses? <span class=\"hint\">(live)</span>",
         "a": ["Do … live", "Do ... live", "Do live", "Do the Ede live in long houses?"], "k": ["Do … live (Do the Ede live in long houses?)"], "g": VERBF[11][4]}
SECS.append({"id": "sVI1", "tag": "VI-1", "title": "Verb form (1–14)", "ins": "Use the correct form of the verb in brackets. GV gõ đáp án HS nói rồi bấm Check.",
             "voc": [], "gram": ["adore / fancy / detest / don't mind / enjoy + <b>V-ing</b>", "If + <b>hiện tại đơn</b>, S + <b>will + V</b>", "I think … in the future / in ten years → <b>will + V</b>", "Look! → hiện tại tiếp diễn · Last year / when they were young → quá khứ đơn"], "items": v})
W = wf(WORDF)
SECS.append({"id": "sVI2", "tag": "VI-2", "title": "Word form (15–28)", "ins": "Use the correct form of the word in brackets.", "voc": [], "vclosed": 1,
             "gram": ["S + <b>V</b> · adj + <b>N</b> · very + <b>adj</b> · V + <b>adv</b> · sở hữu cách / the / a + <b>N</b>"], "items": W[:14]})
SECS.append({"id": "sVI3", "tag": "VI-3", "title": "Word form (29–41)", "ins": "Use the correct form of the word in brackets.", "voc": [], "vclosed": 1,
             "gram": ["S + <b>V</b> · adj + <b>N</b> · very + <b>adj</b> · V + <b>adv</b> · sở hữu cách / the / a + <b>N</b>", "Tiền tố phủ định: <b>im</b>polite"], "items": W[14:]})
def dict_html(e):
    w, pos, ipa, de, ex, _ = e
    return (f'<div class="dent"><div class="dh"><b>{w}</b> <i>({pos})</i> <span class="ipa">{ipa}</span></div>'
            f'<div class="dd">– {de}</div><ul>' + ''.join(f'<li>{x}</li>' for x in ex) + '</ul></div>')
for i, part in enumerate([DICT[:4], DICT[4:]]):
    items = []
    for e in part:
        for n, q, a, g in e[5]:
            items.append({"n": n, "type": "input", "wide": 1, "q": q.replace("___", "@@"), "a": a, "g": g})
    a0, b0 = items[0]["n"], items[-1]["n"]
    SECS.append({"id": f"sVII{i+1}", "tag": f"VII-{i+1}", "title": f"Dictionary entries ({a0}–{b0})", "ins": "Use the dictionary entries to complete each sentence with TWO or THREE words.",
                 "split": 1, "ptitle": "Dictionary entries", "passage": ''.join(dict_html(e) for e in part), "voc": [], "gram": [], "items": items})
for i, (a0, b0) in enumerate([(1, 14), (15, 28)]):
    items = []
    for n, q, lead, ans, g in REWRITE:
        if not (a0 <= n <= b0): continue
        acc = []
        for p in ans: acc += [x for x in expand(p) if x not in acc]
        items.append({"n": n, "type": "input", "wide": 1, "q": q, "lead": lead + " ", "a": acc, "k": [show(p) for p in ans], "g": g})
    SECS.append({"id": f"sVIII{i+1}", "tag": f"VIII-{i+1}", "title": f"Rewrite ({a0}–{b0})", "ins": "Rewrite each sentence so that it has the same meaning. GV gõ câu HS nói rồi bấm Check · chấp nhận các cách viết đúng khác.",
                 "voc": [], "vclosed": 1, "gram": (["like / enjoy + V-ing = be interested in / be fond of / be keen on + V-ing", "Mệnh lệnh + or … = If you don't + V, … will …", "faster ↔ more slowly · better than ↔ not as well as", "Because → so · However → Although · or → ; otherwise,"] if i == 0 else
                 ["V-ing … is adj = It is adj (for sb) to V", "have a custom of V-ing = It is a custom (in …) to V", "Câu hỏi: Wh- + trợ động từ (do / does / did) + S + V? · đổi my → your"]), "items": items})

if __name__ == "__main__":
    for s in SECS:
        for k in s["voc"]: assert k in VOC, k
    out = sys.argv[1]
    js = ("/* ===== Đề cương ôn tập Cuối HK1 · Tiếng Anh 8 · dữ liệu (Ms.Uyên) ===== */\n"
          "const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];\n"
          f"const LESSON={json.dumps(LESSON, ensure_ascii=False)};\n"
          f"const VOC={json.dumps(VOCALL, ensure_ascii=False, indent=0)};\n"
          f"const SECS={json.dumps(SECS, ensure_ascii=False)};\n")
    open(out, 'w').write(js)
    print("sections", len(SECS), "items", sum(len(s["items"]) for s in SECS))
    for s in SECS: print(s["tag"], len(s["items"]), len(s["voc"]))
    json.dump({"secs": SECS, "voc": VOC}, open('/home/user/g8w/secs.json', 'w'), ensure_ascii=False)
