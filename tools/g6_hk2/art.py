# Hình từ vựng (Fluent Emoji MIT + ghép): python3 art.py <thư mục có node_modules> u07
import sys, os, importlib
UID = sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.abspath(f'{H}/../../bai/ta6/{UID}/img'); sys.path.insert(0, H)
C = importlib.import_module(UID); _a = sys.argv; sys.argv = ['art.py', sys.argv[1], OUT]
import importlib.util as iu
sp = iu.spec_from_file_location('g7art', H + '/../g7_u7/art.py'); G = iu.module_from_spec(sp); sp.loader.exec_module(G)
em, rect, circ, path, txt, E_ = G.em, G.rect, G.circ, G.path, G.txt, G.E_
def tv(inner, scr='#0f3d5c'): # khung TV cổ, màn hình 12,26–84,76
    return path('M34 6L48 20L64 4', s='#562400', w=4) + rect(4, 18, 88, 66, '#c8913a', 12) + rect(10, 24, 76, 54, '#562400', 9) + '<clipPath id="s"><rect x="13" y="27" width="70" height="48" rx="7"/></clipPath><g clip-path="url(#s)">' + rect(13, 27, 70, 48, scr) + inner + '</g>' + rect(20, 84, 8, 8, '#562400', 2) + rect(68, 84, 8, 8, '#562400', 2)
def stall(): # quầy hàng có mái sọc, 96×96
    return rect(12, 30, 5, 60, '#8a5526') + rect(79, 30, 5, 60, '#8a5526') + ''.join(path(f'M{6 + i * 12} 12H{18 + i * 12}V32Q{12 + i * 12} 42 {6 + i * 12} 32Z', '#c8321e' if i % 2 == 0 else '#fffdf4') for i in range(7)) + rect(8, 62, 80, 28, '#c8913a', 3) + rect(8, 62, 80, 6, '#8a5526', 2) + em('red-apple', 12, 42, 24) + em('watermelon', 36, 42, 24) + em('banana', 60, 42, 24)
XU = {}
XU['u07'] = lambda: {
 'x-cartoon': tv(em('cat-face', 12, 36, 38) + em('mouse-face', 48, 40, 32), '#ffd97a'),
 'x-animated': rect(4, 10, 88, 76, '#2b2140', 8) + rect(12, 24, 72, 48, '#ffb35c', 3) + em('sun-with-face', 56, 24, 24) + em('lion', 18, 28, 44) + ''.join(rect(9 + i * 12, 14, 7, 6, '#fff', 1.5) + rect(9 + i * 12, 76, 7, 6, '#fff', 1.5) for i in range(7)),
 'x-talent': rect(0, 0, 96, 96, '#3a1457', 14) + path('M48 0L14 84H82Z', '#ffe9a6', opacity='.45') + '<ellipse cx="48" cy="84" rx="36" ry="8" fill="#c8913a"/>' + em('microphone', 26, 26, 46) + em('glowing-star', 4, 8, 24) + em('glowing-star', 68, 8, 24),
 'x-gameshow': tv(txt(48, 62, '?', 40, '#fff') + em('party-popper', 14, 46, 22) + em('trophy', 60, 46, 22), '#8f0500'),
 'x-viewer': tv(em('clown-face', 32, 34, 34), '#2f7fd6') .replace('<path d="M34 6', '<path d="M34 6', 1) + em('popcorn', 60, 58, 36) + em('boy', 0, 50, 46),
 'x-guide': rect(12, 4, 72, 88, '#fffdf4', 6, stroke='#562400', stroke_width=3) + rect(12, 4, 72, 20, '#8f0500', 5) + txt(48, 19, 'TV', 14, '#fff') + ''.join(txt(28, 41 + i * 17, t, 11, '#044529') + rect(44, 33 + i * 17, 32, 9, c, 3) for i, (t, c) in enumerate((('7.00', '#ffd97a'), ('8.00', '#9bd3b0'), ('9.30', '#f2a7a0'), ('11.00', '#a9cdf0')))),
 'x-studio': rect(0, 0, 96, 96, '#cfe3d6', 14) + rect(0, 66, 96, 30, '#9c6b3c') + rect(46, 20, 44, 48, '#8f0500', 4) + txt(68, 40, 'ON', 14, '#fff') + txt(68, 56, 'AIR', 14, '#ffd97a') + em('movie-camera', 2, 32, 50) + em('light-bulb', 34, 2, 22),
 'x-live': tv(em('soccer-ball', 30, 40, 34), '#2c9a55') + rect(48, 20, 42, 20, '#e0261d', 6) + circ(56, 30, 4, '#fff') + txt(74, 35, 'LIVE', 12, '#fff'),
}
XU['u08'] = lambda: {
 'x-marathon': rect(0, 0, 96, 96, '#cfe9f5', 14) + rect(0, 70, 96, 26, '#9aa3ad') + ''.join(rect(6 + i * 24, 81, 12, 4, '#fff') for i in range(4)) + em('person-running', 4, 26, 56) + rect(50, 6, 42, 24, '#8f0500', 5) + txt(71, 23, '42 km', 13, '#fff') + rect(69, 30, 4, 42, '#562400'),
 'x-equip': rect(0, 0, 96, 96, '#ffecc5', 14) + em('badminton', 4, 4, 44) + em('soccer-ball', 50, 8, 40) + em('running-shoe', 4, 50, 42) + em('goggles', 48, 50, 44),
 'x-racket': '<g transform="rotate(38 48 48)"><ellipse cx="48" cy="32" rx="22" ry="28" fill="#fffdf4" stroke="#c8321e" stroke-width="5"/>' + ''.join(path(f'M{32 + i * 8} 9V55', s='#b9c4cf', w=1.6) for i in range(5)) + ''.join(path(f'M28 {14 + i * 9}H68', s='#b9c4cf', w=1.6) for i in range(5)) + '<ellipse cx="48" cy="32" rx="22" ry="28" fill="none" stroke="#c8321e" stroke-width="5"/>' + rect(45, 60, 6, 14, '#c8321e') + rect(43, 72, 10, 24, '#23405c', 4) + '</g>',
 'x-podium': rect(0, 0, 96, 96, '#e6f1ff', 14) + rect(34, 48, 28, 48, '#ffd257') + rect(6, 62, 28, 34, '#c9d3dc') + rect(62, 70, 28, 26, '#d79a63') + txt(48, 76, '1', 22, '#562400') + txt(20, 86, '2', 20, '#562400') + txt(76, 90, '3', 18, '#562400') + em('boy', 32, 14, 32) + em('girl', 6, 32, 28) + em('person', 62, 40, 28),
 'x-match': rect(0, 0, 96, 96, '#3fa35b', 14) + path('M48 34V96', s='#fff', w=2.5) + '<circle cx="48" cy="66" r="15" fill="none" stroke="#fff" stroke-width="2.5"/>' + rect(12, 6, 72, 28, '#14202c', 6) + txt(48, 28, '2 – 1', 22, '#ffd257') + em('soccer-ball', 36, 54, 24) + em('t-shirt', 4, 54, 28) + em('running-shirt', 64, 54, 28),
 'x-individual': rect(0, 0, 96, 96, '#d6ecdd', 14) + em('person-swimming', 16, 14, 64) + rect(28, 74, 40, 18, '#044529', 6) + txt(48, 88, '1', 15, '#fff'),
}
XU['u09'] = lambda: {
 'x-landmark': rect(0, 0, 96, 96, '#bfe3f5', 14) + rect(0, 72, 96, 24, '#7dbb6c') + em('statue-of-liberty', 2, 18, 62) + rect(62, 28, 18, 54, '#d9b36a', 2) + circ(71, 40, 7, '#fff', '#562400', 2) + path('M71 36V40L74 42', s='#562400', w=1.8) + path('M60 28L71 8L82 28Z', '#8f6a2c'),
 'x-stall': stall(),
 'x-street': em('steaming-bowl', 2, 34, 56) + em('oden', 46, 2, 46) + em('baguette-bread', 50, 48, 44),
 'x-royal': em('castle', 4, 20, 74) + em('crown', 50, 0, 44),
 'x-floating': rect(0, 0, 96, 96, '#cfeefa', 14) + rect(0, 52, 96, 44, '#4aa9d8') + path('M4 60Q14 55 24 60T44 60T64 60T84 60T100 60', s='#8fd3f0', w=3) + path('M8 62H88L76 82H20Z', '#8a5526') + path('M8 62H88', s='#562400', w=3) + em('watermelon', 14, 42, 24) + em('red-apple', 34, 46, 20) + em('banana', 50, 42, 24) + em('woman', 62, 26, 32),
 'x-night': rect(0, 0, 96, 96, '#1d2350', 14) + em('crescent-moon', 66, 4, 22) + em('red-paper-lantern', 4, 2, 26) + em('red-paper-lantern', 32, 2, 26) + '<g transform="translate(4 32) scale(.62)">' + stall() + '</g>' + em('shopping-bags', 58, 52, 36),
 'x-bank': rect(0, 0, 96, 96, '#d8f0fa', 14) + path('M0 44H96V96H0Z', '#8bcf6d') + path('M96 50Q58 58 66 72T44 96H96Z', '#4aa9d8') + path('M96 50Q58 58 66 72T44 96', s='#c69a5a', w=5) + em('deciduous-tree', 2, 14, 44) + em('person-walking', 28, 44, 34),
 'x-postcard': '<g transform="rotate(-6 48 48)">' + rect(4, 20, 88, 58, '#fffdf4', 4, stroke='#8f0500', stroke_width=3) + path('M50 28V70', s='#c9a86b', w=2) + ''.join(path(f'M12 {36 + i * 9}H44', s='#9aa3ad', w=2.4) for i in range(4)) + rect(70, 26, 16, 18, '#9bd3b0', 1) + em('red-heart', 72, 28, 13) + ''.join(path(f'M56 {54 + i * 8}H86', s='#9aa3ad', w=2.4) for i in range(2)) + '</g>',
 'x-rent': em('bicycle', 2, 28, 66) + rect(52, 4, 42, 28, '#ffd257', 5, stroke='#562400', stroke_width=2.5) + txt(73, 23, '$ / 1h', 13, '#562400') + em('key', 58, 56, 34),
 'x-crowd': rect(0, 0, 96, 96, '#ffecc5', 14) + ''.join(em(n, x, y, 32) for n, x, y in (('man', 0, 6), ('woman', 22, 2), ('boy', 44, 6), ('girl', 64, 4), ('older-person', -4, 34), ('person', 18, 32), ('woman-curly-hair', 42, 34), ('man-beard', 64, 34), ('girl', 6, 62), ('man', 32, 62), ('woman', 58, 62))),
}
def washer(): # máy giặt
    return rect(14, 6, 68, 84, '#f4f7fa', 8, stroke='#8fa1b3', stroke_width=3) + rect(14, 6, 68, 18, '#cfd9e3', 8) + circ(26, 15, 4, '#2f7fd6') + rect(50, 11, 24, 8, '#23405c', 2) + circ(48, 56, 25, '#8fa1b3') + circ(48, 56, 20, '#bfe3f5') + path('M29 60Q38 52 48 60T67 60Q64 76 48 76T29 60Z', '#4aa9d8')
def fridge():
    return rect(22, 4, 52, 86, '#dfe9f1', 8, stroke='#6d8296', stroke_width=3) + path('M22 34H74', s='#6d8296', w=3) + rect(29, 14, 5, 14, '#6d8296', 2) + rect(29, 42, 5, 22, '#6d8296', 2)
def dishw(): # máy rửa bát mở cửa, có đĩa
    pl = ''.join(f'<ellipse cx="{30 + i * 12}" cy="50" rx="5" ry="15" fill="#fff" stroke="#4aa9d8" stroke-width="2.4"/>' for i in range(4))
    return rect(10, 6, 76, 66, '#f4f7fa', 6, stroke='#8fa1b3', stroke_width=3) + rect(10, 6, 76, 14, '#cfd9e3', 6) + circ(20, 13, 3, '#3fa35b') + rect(58, 10, 20, 6, '#23405c', 2) + rect(17, 25, 62, 42, '#7f93a6', 3) + pl + path('M18 62H78', s='#dfe9f1', w=3) + path('M10 72H86L94 90H2Z', '#dfe9f1', s='#8fa1b3', w=3)
def cooker(): # bếp điện 2 vùng nấu
    return rect(6, 50, 84, 40, '#f4f7fa', 5, stroke='#8fa1b3', stroke_width=3) + rect(6, 46, 84, 9, '#23303c', 3) + ''.join(circ(20 + i * 14, 63, 4, '#23405c') for i in range(5)) + rect(18, 71, 60, 14, '#bfcad4', 3) + rect(14, 41, 28, 5, '#e0461d', 2) + rect(54, 41, 28, 5, '#e0461d', 2) + rect(14, 22, 28, 19, '#c8321e', 4) + rect(10, 19, 36, 5, '#8f0500', 2) + circ(28, 16, 3, '#8f0500') + rect(56, 28, 24, 13, '#6d8296', 4) + rect(76, 31, 18, 4, '#23405c', 2)
def fan():
    return rect(44, 58, 8, 26, '#6d8296') + rect(26, 82, 44, 9, '#23405c', 4) + circ(48, 36, 32, '#e6f4fb', '#6d8296', 3) + ''.join(f'<ellipse cx="48" cy="20" rx="9" ry="15" fill="#2f9fd6" transform="rotate({a} 48 36)"/>' for a in (0, 120, 240)) + circ(48, 36, 6, '#c8321e')
def wifi(x, y, k=1, c='#2f7fd6'): return f'<g transform="translate({x} {y}) scale({k})">' + path('M-18 -10Q0 -28 18 -10', s=c, w=5) + path('M-11 -3Q0 -14 11 -3', s=c, w=5) + circ(0, 5, 4, c) + '</g>'
XU['u10'] = lambda: {
 'x-cottage': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(0, 70, 96, 26, '#8bcf6d') + rect(22, 46, 52, 36, '#fff3d6') + path('M10 50L30 18H66L86 50Z', '#c99a4b', s='#8a5526', w=3) + ''.join(path(f'M{26 + i * 9} 24L{20 + i * 11} 46', s='#8a5526', w=1.8) for i in range(6)) + rect(42, 58, 13, 24, '#8a5526', 2) + rect(26, 56, 11, 11, '#4aa9d8', 1, stroke='#8a5526', stroke_width=2) + rect(60, 56, 11, 11, '#4aa9d8', 1, stroke='#8a5526', stroke_width=2) + rect(58, 10, 8, 14, '#a4553a') + em('sunflower', 0, 66, 24) + em('sunflower', 74, 66, 24),
 'x-villa': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(0, 66, 96, 30, '#8bcf6d') + rect(14, 40, 68, 34, '#fffdf4') + rect(30, 18, 40, 24, '#fffdf4') + path('M24 20L50 6L76 20Z', '#c8321e') + path('M8 42L20 32H30V42ZM70 32H76L88 42H70Z', '#c8321e') + ''.join(rect(x, y, 9, 11, '#4aa9d8', 1) for x, y in ((36, 26), (55, 26), (20, 50), (33, 50), (68, 50))) + rect(48, 50, 13, 24, '#8a5526', 2) + '<ellipse cx="42" cy="86" rx="32" ry="8" fill="#4aa9d8" stroke="#fff" stroke-width="3"/>' + em('palm-tree', 66, 38, 34),
 'x-type': rect(0, 0, 96, 96, '#ffecc5', 14) + em('house', 4, 4, 40) + em('office-building', 52, 4, 40) + em('castle', 4, 52, 40) + em('camping', 52, 52, 40),
 'x-appliance': '<g transform="translate(0 2) scale(.5)">' + fridge() + '</g><g transform="translate(47 2) scale(.5)">' + washer() + '</g><g transform="translate(1 48) scale(.48)">' + cooker() + '</g><g transform="translate(48 48) scale(.48)">' + fan() + '</g>',
 'x-dishwasher': dishw(), 'x-washing': washer(), 'x-cooker': cooker(), 'x-fridge': fridge(), 'x-fan': fan(),
 'x-hitech': rect(0, 0, 96, 96, '#1d2b50', 14) + rect(16, 44, 50, 40, '#dfe9f1', 4) + path('M10 46L41 20L72 46Z', '#2f9fd6') + rect(24, 54, 13, 13, '#7fe0ff', 2) + rect(46, 56, 13, 28, '#23405c', 2) + wifi(41, 14, .6, '#7fe0ff') + em('robot', 56, 50, 40),
 'x-wireless': rect(8, 34, 80, 50, '#23303c', 5) + rect(13, 39, 70, 40, '#4aa9d8', 2) + path('M13 79L34 54L50 70L62 58L83 79Z', '#3fa35b') + circ(70, 49, 5, '#ffd257') + rect(34, 84, 28, 5, '#23303c', 2) + wifi(48, 22, .95),
 'x-solar': rect(0, 0, 96, 96, '#cfeaf7', 14) + em('sun', 50, 2, 42) + path('M20 44H80L92 82H6Z', '#1f4f8f', s='#dfe9f1', w=3) + ''.join(path(f'M{35 + i * 15} 44L{(27.5, 49, 70.5)[i]} 82', s='#dfe9f1', w=2) for i in range(3)) + path('M16 56H84M11 69H88', s='#dfe9f1', w=2) + rect(45, 83, 8, 10, '#6d8296'),
 'x-smartclock': circ(48, 48, 42, '#23303c') + circ(48, 48, 36, '#2b4a7f') + txt(48, 54, '7:30', 24, '#fff') + em('sun-behind-cloud', 36, 58, 24) + wifi(48, 28, .55, '#7fe0ff'),
 'x-space': rect(0, 0, 96, 96, '#15183f', 14) + em('ringed-planet', 6, 34, 52) + em('full-moon', 60, 6, 28) + ''.join(circ(x, y, r, '#fff') for x, y, r in ((14, 14, 1.8), (34, 22, 1.3), (48, 10, 2), (70, 48, 1.6), (84, 62, 2), (66, 82, 1.5), (18, 88, 1.5), (88, 88, 1.3))) + em('glowing-star', 66, 62, 18),
 'x-outside': rect(0, 0, 96, 96, '#ffdca8', 14) + rect(14, 10, 68, 66, '#fff', 3, stroke='#8a5526', stroke_width=4) + rect(18, 14, 60, 58, '#bfe3f5') + rect(18, 52, 60, 20, '#8bcf6d') + em('deciduous-tree', 20, 26, 36) + em('sun', 56, 16, 18) + path('M48 12V74M16 42H80', s='#8a5526', w=3) + rect(8, 76, 80, 7, '#8a5526', 2),
 'x-lookafter': em('woman', 0, 8, 60) + em('baby', 46, 36, 46) + em('red-heart', 58, 6, 24),
 'x-dry': rect(0, 0, 96, 96, '#cfeaf7', 14) + em('sun', 64, 2, 28) + path('M2 26Q48 36 94 30', s='#8a5526', w=3) + em('t-shirt', 6, 28, 42) + em('jeans', 50, 30, 42) + ''.join(rect(x, y, 4, 10, '#c8321e', 1) for x, y in ((16, 25), (36, 27), (62, 28), (78, 27))) + em('wind-face', 0, 68, 26),
 'x-feed': em('dog', 0, 4, 60) + path('M46 62H92L84 88H54Z', '#c8321e') + '<ellipse cx="69" cy="62" rx="23" ry="7" fill="#8a5526"/>' + em('bone', 56, 40, 26),
 'x-surf': em('laptop', 2, 16, 78) + em('globe-with-meridians', 58, 2, 34) + wifi(41, 40, .6, '#fff'),
}
X = XU.get(UID, dict)()
need = {r[5] for s in C.SETS for r in s['rows']} | {it['pic'] for s in C.SECS for it in s.get('items', []) if it.get('pic')} | {'star'}
os.makedirs(OUT, exist_ok=True)
for n in need:
    if n in X: G.save(n, X[n], 96)
    else: G.save(n, G.body(n), 32)
print(len(need), sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024, 'KB')
