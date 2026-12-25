# Hình từ vựng (Fluent Emoji MIT + ghép): python3 art.py <thư mục có node_modules> u07
import sys, os, importlib
UID = sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.abspath(f'{H}/../../bai/ta6/{UID}/img'); sys.path.insert(0, H)
C = importlib.import_module(UID); _a = sys.argv; sys.argv = ['art.py', sys.argv[1], OUT]
import importlib.util as iu
sp = iu.spec_from_file_location('g7art', H + '/../g7_u7/art.py'); G = iu.module_from_spec(sp); sp.loader.exec_module(G)
em, rect, circ, path, txt, E_ = G.em, G.rect, G.circ, G.path, G.txt, G.E_
def tv(inner, scr='#0f3d5c'): # khung TV cổ, màn hình 12,26–84,76
    return path('M34 6L48 20L64 4', s='#562400', w=4) + rect(4, 18, 88, 66, '#c8913a', 12) + rect(10, 24, 76, 54, '#562400', 9) + '<clipPath id="s"><rect x="13" y="27" width="70" height="48" rx="7"/></clipPath><g clip-path="url(#s)">' + rect(13, 27, 70, 48, scr) + inner + '</g>' + rect(20, 84, 8, 8, '#562400', 2) + rect(68, 84, 8, 8, '#562400', 2)
X = {
 'x-cartoon': tv(em('cat-face', 12, 36, 38) + em('mouse-face', 48, 40, 32), '#ffd97a'),
 'x-animated': rect(4, 10, 88, 76, '#2b2140', 8) + rect(12, 24, 72, 48, '#ffb35c', 3) + em('sun-with-face', 56, 24, 24) + em('lion', 18, 28, 44) + ''.join(rect(9 + i * 12, 14, 7, 6, '#fff', 1.5) + rect(9 + i * 12, 76, 7, 6, '#fff', 1.5) for i in range(7)),
 'x-talent': rect(0, 0, 96, 96, '#3a1457', 14) + path('M48 0L14 84H82Z', '#ffe9a6', opacity='.45') + '<ellipse cx="48" cy="84" rx="36" ry="8" fill="#c8913a"/>' + em('microphone', 26, 26, 46) + em('glowing-star', 4, 8, 24) + em('glowing-star', 68, 8, 24),
 'x-gameshow': tv(txt(48, 62, '?', 40, '#fff') + em('party-popper', 14, 46, 22) + em('trophy', 60, 46, 22), '#8f0500'),
 'x-viewer': tv(em('clown-face', 32, 34, 34), '#2f7fd6') .replace('<path d="M34 6', '<path d="M34 6', 1) + em('popcorn', 60, 58, 36) + em('boy', 0, 50, 46),
 'x-guide': rect(12, 4, 72, 88, '#fffdf4', 6, stroke='#562400', stroke_width=3) + rect(12, 4, 72, 20, '#8f0500', 5) + txt(48, 19, 'TV', 14, '#fff') + ''.join(txt(28, 41 + i * 17, t, 11, '#044529') + rect(44, 33 + i * 17, 32, 9, c, 3) for i, (t, c) in enumerate((('7.00', '#ffd97a'), ('8.00', '#9bd3b0'), ('9.30', '#f2a7a0'), ('11.00', '#a9cdf0')))),
 'x-studio': rect(0, 0, 96, 96, '#cfe3d6', 14) + rect(0, 66, 96, 30, '#9c6b3c') + rect(46, 20, 44, 48, '#8f0500', 4) + txt(68, 40, 'ON', 14, '#fff') + txt(68, 56, 'AIR', 14, '#ffd97a') + em('movie-camera', 2, 32, 50) + em('light-bulb', 34, 2, 22),
 'x-live': tv(em('soccer-ball', 30, 40, 34), '#2c9a55') + rect(48, 20, 42, 20, '#e0261d', 6) + circ(56, 30, 4, '#fff') + txt(74, 35, 'LIVE', 12, '#fff'),
}
need = {r[5] for s in C.SETS for r in s['rows']} | {'television', 'star', 'glowing-star', 'party-popper', 'popcorn', 'trophy'}
os.makedirs(OUT, exist_ok=True)
for n in need:
    if n in X: G.save(n, X[n], 96)
    else: G.save(n, G.body(n), 32)
print(len(need), sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024, 'KB')
