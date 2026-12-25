#!/usr/bin/env python3
"""Làm nhẹ giọng đọc của web (chị chốt 25/12/2026). Chạy ở gốc repo:
  python3 tools/nen_audio/ap_dung.py gom          bỏ file trùng: voice/<mã bài>/ → voice/chung/, Movers/Flyers World dùng lại file của Starters World
  python3 tools/nen_audio/ap_dung.py nen <tạm> [danh sách file]   tạo bản 32k cho câu dài giọng nữ vào <tạm>/, chưa thay gì; ghi <tạm>/list.json
  (cho máy chép lại hai bản, ghi các đường dẫn chép khác vào <tạm>/giu.json)
  python3 tools/nen_audio/ap_dung.py thay <tạm>   thay file bằng bản nén, trừ các file trong giu.json; file còn lại chỉ xếp gọn, không đụng tiếng
"""
import collections, glob, hashlib, json, os, re, shutil, subprocess, sys
from multiprocessing import Pool

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from repack import repack

md5 = lambda p: hashlib.md5(open(p, 'rb').read()).hexdigest()
# audio gốc của sách, nhạc, tiếng hiệu ứng: không đụng tới
BO = re.compile(r'^(assets/|bai/movers-sm/u\d+/a/|bai/bat-coc/|ielts/audio/|bai/ta6/u\d+/audio/x-|.*/media/)')


def gom():
    os.makedirs('voice/chung', exist_ok=True)
    G = collections.defaultdict(lambda: collections.defaultdict(list))
    for p in glob.glob('voice/chung/*.mp3'):
        G[os.path.basename(p)][md5(p)].append(p)
    for p in glob.glob('voice/*/*.mp3'):
        if not p.startswith('voice/chung/'):
            G[os.path.basename(p)][md5(p)].append(p)
    n = 0
    for name, by in G.items():
        dst = 'voice/chung/' + name
        h = md5(dst) if os.path.exists(dst) else max(by, key=lambda k: (len(by[k]), k))
        for p in by[h]:
            if p == dst:
                continue
            if os.path.exists(dst):
                os.remove(p); n += 1
            else:
                shutil.move(p, dst)
    for d in glob.glob('voice/*/'):
        L = d + 'list.js'
        if d == 'voice/chung/' or not os.path.exists(L):
            continue
        own = sorted(f[:-4] for f in os.listdir(d) if f.endswith('.mp3'))
        t = open(L).read().split('window.PU_VOICE_RIENG=')[0].rstrip('\n')
        open(L, 'w').write(t + '\nwindow.PU_VOICE_RIENG=' + json.dumps(own, separators=(',', ':')) + ';\n')
    print('voice: bỏ', n, 'file trùng')
    for w in ('movers-world', 'flyers-world'):
        f = f'bai/{w}/audio.js'
        s = open(f).read()
        m = re.fullmatch(r'\s*window\.SW_AUDIO=(\{.*\});?\s*', s, re.S)
        A, S = json.loads(m.group(1)), json.loads(re.search(r'\{.*\}', open('bai/starters-world/audio.js').read(), re.S).group(0))
        c = 0
        for v in A:
            keep, have = [], set(S.get(v, []))
            for h in A[v]:
                a, b = f'bai/{w}/audio/{v}/{h}.mp3', f'bai/starters-world/audio/{v}/{h}.mp3'
                if h in have and os.path.exists(a) and os.path.exists(b) and md5(a) == md5(b):
                    os.remove(a); c += 1
                else:
                    keep.append(h)
            A[v] = keep
        open(f, 'w').write('window.SW_AUDIO=' + json.dumps(A, separators=(',', ':')) + ';')
        print(w, 'bỏ', c, 'file trùng')


def mp3s():
    return sorted(p for r in ('voice', 'bai', 'ielts') for p in glob.glob(r + '/**/*.mp3', recursive=True) if not BO.match(p))


def cao_do(a):
    """Cao độ giữa (Hz) của giọng: George 133–178, Heart và Bella từ 186 (đo 300 câu)."""
    a = a[::3]; n = 320; r = []                        # 8 kHz, khung 40 ms
    e = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1))
    for i in np.where(e > e.max() * .3)[0][:60]:
        x = a[i * n:i * n + 640]
        if len(x) < 640: continue
        x = x - x.mean(); c = np.correlate(x, x, 'full')[639:]
        c = c / (np.arange(640, 0, -1) / 640 * c[0] + 1e-9)
        L = c[20:115]; m = L.max()                      # 70–400 Hz
        if m > .5:
            k = next(j for j in range(len(L)) if L[j] > .9 * m and L[j] == L[max(0, j - 2):j + 3].max())
            r.append(8000 / (k + 20))
    return float(np.median(r)) if len(r) > 3 else 0.


def nen1(a):
    p, T = a
    b = open(p, 'rb').read()
    if len(b) < 8000 or repack(b) is None:              # từ lẻ, hoặc không phải mp3 48k của Kokoro
        return None
    s = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-'], capture_output=True).stdout, np.int16)
    s = s.astype(np.float32) / 32768
    if abs(len(b) * 8 / (len(s) / 24000) / 48000 - 1) > .15 or not 1.3 <= len(s) / 24000 < 60:
        return None
    f0 = cao_do(s)
    if f0 < 182:
        return [p, None, round(f0)]
    o = os.path.join(T, p); os.makedirs(os.path.dirname(o), exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', p, '-c:a', 'libmp3lame', '-ar', '24000', '-ac', '1', '-b:a', '32k',
                    '-compression_level', '0', '-map_metadata', '-1', '-id3v2_version', '0', o], check=True)
    r = repack(open(o, 'rb').read())
    if r: open(o, 'wb').write(r)
    return [p, o, round(f0)]


def nen(T, ds=None):
    with Pool(os.cpu_count()) as P:
        R = [x for x in P.imap_unordered(nen1, [(p, T) for p in (mp3s() if not ds else [p for p in open(ds).read().split() if os.path.exists(p) and not BO.match(p)])], chunksize=40) if x]
    json.dump(R, open(T + '/list.json', 'w'))
    print('nén', sum(1 for x in R if x[1]), 'giữ (giọng nam/không rõ)', sum(1 for x in R if not x[1]))


def gon1(p):
    b = open(p, 'rb').read(); r = repack(b)
    if r and len(r) < len(b): open(p, 'wb').write(r)


def thay(T):
    giu = set(json.load(open(T + '/giu.json'))); n = 0
    for p, o, _ in json.load(open(T + '/list.json')):
        if o and p not in giu and os.path.exists(p) and os.path.getsize(o) < os.path.getsize(p):
            shutil.copyfile(o, p); n += 1
    with Pool(os.cpu_count()) as P: P.map(gon1, mp3s(), chunksize=200)
    print('đã thay', n, 'câu, giữ bản gốc', len(giu), 'câu')


if __name__ == '__main__':
    {'gom': gom, 'nen': nen, 'thay': thay}[sys.argv[1]](*sys.argv[2:])
