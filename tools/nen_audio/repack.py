#!/usr/bin/env python3
"""Xếp gọn mp3 KHÔNG đụng vào tiếng (lossless): bỏ phần đệm trống + thẻ ID3, dữ liệu âm thanh giữ nguyên từng bit.
Chỉ xử lý mp3 mono 24 kHz (Kokoro); file loại khác trả về nguyên bản.
python3 tools/nen_audio/repack.py <thư mục nguồn> <thư mục đích> [--check N]   (--check: giải mã N file so từng mẫu âm thanh)
"""
import os, random, subprocess, sys
from multiprocessing import Pool

BR = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]
HDR = 13                       # 4 byte header + 9 byte side info (MPEG-2 mono, không CRC)
SLOT = [(i, 3 * BR[i] - HDR) for i in range(1, 15)]


def crc16(b):
    c = 0
    for x in b:
        c ^= x
        for _ in range(8):
            c = (c >> 1) ^ 0xA001 if c & 1 else c >> 1
    return c


def repack(b):
    i = 0
    if b[:3] == b'ID3':
        i = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9])
    fr = []
    while i + HDR <= len(b):
        if b[i:i + 3] == b'TAG' and len(b) - i == 128:
            break
        if b[i] != 0xFF or b[i + 1] != 0xF3 or (b[i + 2] >> 2) & 3 != 1 or b[i + 3] >> 6 != 3 or b[i + 2] >> 4 in (0, 15):
            return None
        n = 3 * BR[b[i + 2] >> 4] + ((b[i + 2] >> 1) & 1)
        if i + n > len(b):
            return None
        fr.append(b[i:i + n])
        i += n
    if len(fr) < 2 or fr[0][13:17] not in (b'Info', b'Xing') or fr[0][20] != 15:
        return None
    tag, fr = bytearray(fr[0]), fr[1:]
    # gom dữ liệu âm thanh thật của từng khung
    stream, data = bytearray(), []
    for f in fr:
        s = int.from_bytes(f[4:13], 'big')
        start = len(stream) - (s >> 64)
        need = (((s >> 51) & 4095) + 7) // 8
        stream += f[13:]
        if start < 0 or start + need > len(stream):
            return None
        data.append(bytes(stream[start:start + need]))
    # xếp lại: mỗi khung chọn cỡ nhỏ nhất vừa đủ (kho dự trữ tối đa 255 byte)
    heads, body, R = [], bytearray(), 0
    for f, d in zip(fr, data):
        k, c = next(((k, c) for k, c in SLOT if R + c >= len(d)), (0, 0))
        if not k:
            return None
        s = int.from_bytes(f[4:13], 'big') & ((1 << 64) - 1) | (R << 64)
        heads.append((bytes([f[0], f[1], (k << 4) | (f[2] & 0x0D), f[3]]) + s.to_bytes(9, 'big'), c))
        R += c - len(d)
        body += d
        if R > 255:
            body += bytes(R - 255)
            R = 255
    body += bytes(R)
    out, pos, p = [], [], 0
    size = len(tag)
    for h, c in heads:
        pos.append(size)
        out.append(h + body[p:p + c])
        p += c
        size += HDR + c
    # thẻ Xing: số khung, số byte, bảng tua, CRC → máy phát biết đúng độ dài
    tag[13:17] = b'Xing'
    tag[21:25] = len(fr).to_bytes(4, 'big')
    tag[25:29] = size.to_bytes(4, 'big')
    for q in range(100):
        tag[29 + q] = min(255, pos[q * len(fr) // 100] * 256 // size)
    L = 13 + 120                                     # đầu phần LAME
    tag[L + 28:L + 32] = size.to_bytes(4, 'big')
    music = b''.join(out)
    c = 0
    for x in music:
        c = (c >> 8) ^ TAB[(c ^ x) & 255]
    tag[L + 32:L + 34] = c.to_bytes(2, 'big')
    c = 0
    for x in tag[:L + 34]:
        c = (c >> 8) ^ TAB[(c ^ x) & 255]
    tag[L + 34:L + 36] = c.to_bytes(2, 'big')
    return bytes(tag) + music


TAB = [crc16(bytes([i])) for i in range(256)]


def one(a):
    src, dst = a
    b = open(src, 'rb').read()
    r = repack(b)
    ok = r is not None and len(r) < len(b)
    if dst:
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        open(dst, 'wb').write(r if ok else b)
    return len(b), len(r) if ok else len(b), ok


def pcm(f):
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-'], capture_output=True)


def same(a):
    x, y = pcm(a[0]), pcm(a[1])
    return a[0], len(x.stdout) > 0 and x.stdout == y.stdout and not y.stderr


if __name__ == '__main__':
    src, dst = sys.argv[1:3]
    J = [(os.path.join(d, f), os.path.join(dst, os.path.relpath(os.path.join(d, f), src)))
         for d, _, fs in os.walk(src) if '.git' not in d.split(os.sep) for f in fs if f.endswith('.mp3')]
    with Pool(os.cpu_count()) as P:
        R = P.map(one, J, chunksize=200)
        print('file', len(R), 'xếp gọn', sum(r[2] for r in R), 'MB trước', sum(r[0] for r in R) / 1e6, 'MB sau', sum(r[1] for r in R) / 1e6)
        if '--check' in sys.argv:
            K = [j for j, r in zip(J, R) if r[2]]
            random.seed(3)
            K = random.sample(K, min(len(K), int(sys.argv[sys.argv.index('--check') + 1])))
            bad = [f for f, ok in P.imap_unordered(same, K, chunksize=8) if not ok]
            print('so từng mẫu', len(K), 'khác', len(bad), bad[:5])
