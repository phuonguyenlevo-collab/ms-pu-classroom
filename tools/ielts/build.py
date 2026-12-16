# Dựng mục IELTS (ielts/): đọc content.py (nội dung riêng của cô, KHÔNG để trong repo công khai),
# mã hoá bằng mật khẩu 6 số (PBKDF2-SHA256 + AES-GCM) → ielts/data.enc.js, và xuất danh sách câu cần thu âm.
#   python3 tools/ielts/build.py <đường-dẫn-content.py> <mật-khẩu> [speech.json]
import base64, importlib.util, json, os, re, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src, pin = sys.argv[1], sys.argv[2]
out_speech = sys.argv[3] if len(sys.argv) > 3 else None
spec = importlib.util.spec_from_file_location('ielts_content', src)
C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)

data = {'v': 2, 'bands': C.BANDS, 'src': C.SRC, 'days': C.DAYS, 'soon': C.SOON, 'book': getattr(C, 'BOOK', None), 'mods': getattr(C, 'MODS', None), 'weeks': getattr(C, 'WEEKS', None), 'cmt': getattr(C, 'CMT', {})}
raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf-8')

ITER = 250000
salt, iv = os.urandom(16), os.urandom(12)
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(pin.encode())
ct = AESGCM(key).encrypt(iv, raw, None)
b = lambda x: base64.b64encode(x).decode()
with open(os.path.join(ROOT, 'ielts', 'data.enc.js'), 'w') as f:
    f.write('window.IE_ENC=' + json.dumps({'it': ITER, 's': b(salt), 'iv': b(iv), 'ct': b(ct)}) + ';\n')
print('data.enc.js', len(raw), 'bytes →', len(ct))

# ---- danh sách câu cần giọng đọc (khoá = djb2 base36 của câu đã chuẩn hoá, giống hàm K() trong ielts/index.html)
def norm(t):
    t = re.sub(r'<[^>]+>', '', t)
    return re.sub(r'\s+', ' ', t).strip()
def djb2(s):
    h = 5381
    for ch in s:
        h = ((h << 5) + h + ord(ch)) & 0xFFFFFFFF
    return base36(h)
def base36(n):
    d = '0123456789abcdefghijklmnopqrstuvwxyz'; s = ''
    while True:
        n, r = divmod(n, 36); s = d[r] + s
        if n == 0: return s
MARK = re.compile(r'\[([a-z])\|([^|\]]+)(?:\|([^|\]]*))?(?:\|([^\]]*))?\]')
def plain(p): return MARK.sub(lambda m: m.group(2), p)
def sentences(p):
    return [s for s in re.split(r'(?<=[.!?])\s+(?=[A-Z])', plain(p)) if s.strip()]
T = []
add = lambda t: T.append(norm(t)) if t and norm(t) else None
for d in C.DAYS:
    for part in d['parts']:
        for bl in part.get('blocks', []):
            for m in re.findall(r'\{\{(.+?)\}\}', bl['html']): add(m)
        for p in part.get('paras', []):
            for s in sentences(p): add(s)
            for m in MARK.finditer(p):
                add(m.group(2))
                for a in (m.group(4) or '').split(';'): add(a)
        for g in part.get('groups', []):
            for it in g['items']: add(it[0]); add(it[2])
        for it in part.get('items', []):
            if it['type'] in ('read',): add(it['text'])
            if it['type'] == 'speak': add(it['q'])
            if it['type'] == 'sent': add(it['phrase'])
for e in (getattr(C, 'BOOK', None) or {}).get('essays', []):
    for p in e['paras'] + [e['prompt']]:
        for m in MARK.finditer(p): add(m.group(2))
seen, L = set(), []
for t in T:
    if t not in seen: seen.add(t); L.append([djb2(t), t])
if out_speech:
    json.dump(L, open(out_speech, 'w'), ensure_ascii=False)
print('speech items', len(L))
