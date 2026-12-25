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
def bin_(x, y, k=1, c='#2f7fd6', ic='recycling-symbol'): # thùng rác tái chế
    return f'<g transform="translate({x} {y}) scale({k})">' + rect(8, 22, 56, 8, c, 3) + path('M12 32H60L55 88H17Z', c) + rect(28, 16, 16, 7, c, 3) + circ(36, 59, 16, '#fffdf4') + em(ic, 24, 47, 24) + '</g>'
def pbag(x, y, k=1, c='#e6f4fb', s='#7fa9c4'): # túi hai quai
    return f'<g transform="translate({x} {y}) scale({k})">' + path('M8 34V8Q14 2 20 8V28Q30 36 40 28V8Q46 2 52 8V34L56 82Q30 90 4 82Z', c, s=s, w=3) + path('M16 44L14 74M44 46L46 72M30 44V60', s=s, w=1.8) + '</g>'
def tote(x, y, k=1): # túi vải dùng lại được
    return f'<g transform="translate({x} {y}) scale({k})">' + path('M20 34V20Q20 6 32 6T44 20V34', s='#044529', w=5) + path('M6 30H58L62 86H2Z', '#3fa35b', s='#044529', w=2.5) + em('seedling', 15, 42, 34) + '</g>'
def pbottle(x, y, k=1): # chai nhựa
    return f'<g transform="translate({x} {y}) scale({k})">' + rect(14, 0, 14, 9, '#2f7fd6', 2) + path('M15 10H27V18Q38 24 38 34V84Q38 90 32 90H10Q4 90 4 84V34Q4 24 15 18Z', '#cfeefa', s='#5aa6cc', w=2.5) + rect(4, 42, 34, 20, '#2f9fd6') + path('M8 70H34M8 78H34', s='#5aa6cc', w=2) + '</g>'
def can(x, y, r=0): return f'<g transform="translate({x} {y}) rotate({r})">' + rect(0, 0, 18, 28, '#e0461d', 3) + rect(0, 0, 18, 5, '#c9d3dc', 2) + rect(0, 23, 18, 5, '#c9d3dc', 2) + '</g>'
def arrow(d, c='#8f0500'): return path(d, s=c, w=5)
def note(x, y, k=1): return f'<g transform="translate({x} {y}) scale({k})">' + rect(0, 0, 52, 66, '#fffdf4', 3, stroke='#8a5526', stroke_width=2.5) + ''.join(path(f'M8 {14 + i * 11}H44', s='#a9b4bd', w=2.4) for i in range(5)) + '</g>'
XU['u11'] = lambda: {
 'x-reduce': rect(0, 0, 96, 96, '#e2f3e6', 14) + pbag(4, 10, .85) + pbag(62, 52, .42) + arrow('M52 22Q76 22 78 42M70 34L78 44L86 34'),
 'x-reuse': rect(0, 0, 96, 96, '#ffecc5', 14) + pbottle(4, 26, .7) + arrow('M36 56H54M47 48L55 56L47 64') + em('tulip', 52, 4, 46) + path('M62 48H88V88Q88 92 84 92H66Q62 92 62 88Z', '#cfeefa', s='#5aa6cc', w=2.5) + rect(62, 60, 26, 14, '#2f9fd6'),
 'x-greenbag': rect(0, 0, 96, 96, '#fff6df', 14) + em('baguette-bread', 26, 2, 40) + tote(16, 6, 1),
 'x-recyclebin': bin_(10, 0, 1.06),
 'x-rubbish': rect(0, 0, 96, 96, '#f1e6d2', 14) + path('M14 88Q4 46 34 34L30 24H52L48 34Q74 44 66 88Z', '#3a4650') + path('M30 34H52', s='#ffd257', w=4) + path('M26 52Q22 66 26 80', s='#6d7b87', w=3) + can(70, 62, 8) + em('banana', 48, 62, 34),
 'x-container': rect(6, 40, 84, 46, '#cfeefa', 8, stroke='#5aa6cc', stroke_width=3) + em('sandwich', 10, 44, 38) + em('red-apple', 50, 46, 34) + rect(2, 28, 92, 14, '#3fa35b', 6) + rect(40, 24, 16, 6, '#044529', 3),
 'x-plasticbag': rect(0, 0, 96, 96, '#fff6df', 14) + pbag(16, 4, 1.06),
 'x-plasticbottle': pbottle(24, 2, 1.02),
 'x-glass': path('M24 10H72L65 86Q64 90 60 90H36Q32 90 31 86Z', '#e6f7fd', s='#5aa6cc', w=3) + path('M28 42H68L64 84Q64 87 60 87H36Q32 87 32 84Z', '#8fd3f0') + path('M36 18L39 70', s='#fff', w=4),
 'x-paper': note(30, 6, 1.1) + '<g transform="rotate(-8 30 50)">' + note(8, 18, 1.1) + '</g>',
 'x-clothes': em('t-shirt', 0, 0, 54) + em('jeans', 46, 6, 50) + em('socks', 4, 50, 42) + em('dress', 48, 50, 46),
 'x-gogreen': rect(0, 0, 96, 96, '#d9f0dd', 14) + em('globe-showing-asia-australia', 14, 24, 66) + em('seedling', 30, 0, 36),
 'x-plant': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(0, 72, 96, 24, '#8a5526') + rect(0, 70, 96, 6, '#8bcf6d') + em('person', 0, 22, 54) + em('seedling', 48, 40, 38) + em('deciduous-tree', 62, 2, 32),
 'x-save': rect(0, 0, 96, 96, '#e2f3e6', 14) + em('palms-up-together', 16, 40, 64) + em('droplet', 34, 4, 38) + em('coin', 6, 16, 26) + em('deciduous-tree', 66, 10, 28),
 'x-turnoff': rect(0, 0, 96, 96, '#2b3550', 14) + em('light-bulb', 6, 8, 46) .replace('<g', '<g opacity=".45"', 1) + rect(56, 34, 32, 50, '#fffdf4', 5, stroke='#8a5526', stroke_width=2.5) + rect(64, 44, 16, 30, '#c9d3dc', 3) + rect(64, 58, 16, 16, '#8f0500', 3) + txt(72, 70, 'OFF', 8, '#fff') + em('backhand-index-pointing-up', 56, 66, 28),
 'x-president': rect(0, 0, 96, 96, '#e6f1ff', 14) + em('girl', 18, 4, 58) + path('M10 58H86L80 96H16Z', '#8a5526') + rect(26, 66, 44, 18, '#ffd257', 3) + txt(48, 80, '3Rs', 14, '#562400') + em('microphone', 62, 34, 26),
 'x-charity': rect(14, 46, 68, 44, '#c8913a', 3) + path('M14 46L4 34H40L48 46ZM82 46L92 34H56L48 46Z', '#e0b36a') + em('t-shirt', 14, 14, 36) + em('teddy-bear', 46, 10, 38) + rect(14, 46, 68, 44, '#c8913a', 3) + em('red-heart', 32, 52, 32),
 'x-inneed': rect(0, 0, 96, 96, '#cfe3ee', 14) + em('house', 40, 10, 50) + path('M0 56Q12 50 24 56T48 56T72 56T96 56V96H0Z', '#4aa9d8') + path('M0 70Q12 64 24 70T48 70T72 70T96 70', s='#8fd3f0', w=3) + em('person-raising-hand', 0, 24, 48),
 'x-fair': rect(0, 0, 96, 96, '#fff0d0', 14) + '<g transform="translate(6 4) scale(.88)">' + ''.join(rect(x, 30, 5, 60, '#8a5526') for x in (12, 79)) + ''.join(path(f'M{6 + i * 12} 12H{18 + i * 12}V32Q{12 + i * 12} 42 {6 + i * 12} 32Z', '#2c9a55' if i % 2 == 0 else '#fffdf4') for i in range(7)) + rect(8, 64, 80, 28, '#c8913a', 3) + em('books', 12, 38, 30) + em('open-book', 42, 40, 28) + em('green-book', 66, 42, 22) + '</g>',
 'x-survey': em('clipboard', 0, 2, 74) + ''.join(em('check-mark-button', 18, 30 + i * 15, 11) + path(f'M33 {36 + i * 15}H54', s='#6d8296', w=3) for i in range(3)) + em('pencil', 56, 48, 38),
 'x-exchange': em('blue-book', 0, 30, 38) + em('orange-book', 58, 30, 38) + arrow('M22 24Q48 0 74 22M66 14L75 24L62 26', '#044529') + arrow('M74 74Q48 98 22 76M30 84L21 74L34 72'),
 'x-pickup': rect(0, 0, 96, 96, '#d9f0dd', 14) + rect(0, 76, 96, 20, '#8bcf6d') + em('person-kneeling', -2, 24, 60) + can(50, 68, 80) + bin_(56, 28, .56, '#3fa35b'),
 'x-borrow': rect(0, 0, 96, 96, '#ffecc5', 14) + em('woman', 0, 4, 46) + em('boy', 50, 12, 46) + em('open-book', 30, 58, 36) + arrow('M34 8H62M54 2L62 8L54 14', '#044529'),
 'x-instead': rect(0, 0, 96, 96, '#fff6df', 14) + pbag(2, 26, .62) + path('M6 32L38 78M38 32L6 78', s='#e0261d', w=5) + tote(50, 22, .66) + em('check-mark-button', 70, 68, 24),
 'x-norubbish': rect(0, 0, 96, 96, '#cfeaf7', 14) + path('M0 60Q12 54 24 60T48 60T72 60T96 60V96H0Z', '#4aa9d8') + em('fish', 8, 64, 26) + pbottle(56, 20, .42) + can(34, 26, 20) + '<circle cx="48" cy="44" r="36" fill="none" stroke="#e0261d" stroke-width="7"/>' + path('M23 19L73 69', s='#e0261d', w=7),
}
def can_(x, y, k=1): # bình tưới
    return f'<g transform="translate({x} {y}) scale({k})">' + path('M44 22Q66 18 62 44', s='#1d6b3c', w=6) + path('M18 40L0 18', s='#2c9a55', w=8) + path('M-8 20L6 10', s='#1d6b3c', w=5) + path('M16 22H50L54 62H12Z', '#2c9a55') + rect(16, 18, 34, 6, '#1d6b3c', 2) + ''.join(circ(x_, y_, 2.6, '#4aa9d8') for x_, y_ in ((-10, 30), (-4, 38), (-14, 42), (-8, 52))) + '</g>'
def iron_(x, y, k=1): # bàn ủi
    return f'<g transform="translate({x} {y}) scale({k})">' + path('M4 52Q8 22 44 22H66L72 52Z', '#2f7fd6') + path('M26 24Q28 6 48 6H64V22', s='#23405c', w=7) + rect(2, 52, 74, 9, '#c9d3dc', 3) + circ(54, 38, 6, '#fffdf4') + '</g>'
XU['u12'] = lambda: {
 'x-dishes': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(6, 52, 84, 38, '#c9d3dc', 8) + rect(12, 58, 72, 26, '#8fd3f0', 6) + circ(34, 44, 24, '#fffdf4', '#2f7fd6', 3) + circ(34, 44, 13, '#e6f1ff') + circ(62, 48, 18, '#fffdf4', '#c8321e', 3) + ''.join(circ(x, y, r, '#fff', '#8fb9cf', 1) for x, y, r in ((18, 66, 7), (32, 70, 9), (48, 67, 8), (64, 71, 9), (78, 66, 6), (26, 78, 5))) + em('sponge', 54, 2, 36),
 'x-washing': rect(0, 0, 96, 96, '#e6f1ff', 14) + rect(8, 14, 56, 76, '#fffdf4', 6, stroke='#8fa1b3', stroke_width=3) + rect(8, 14, 56, 14, '#cfd9e3', 5) + circ(17, 21, 3.5, '#2f7fd6') + rect(36, 18, 20, 6, '#23405c', 2) + circ(36, 58, 23, '#8fa1b3') + circ(36, 58, 18, '#4aa9d8') + em('t-shirt', 24, 46, 24) + em('socks', 62, 56, 32) + em('jeans', 64, 16, 32),
 'x-iron': rect(0, 0, 96, 96, '#ffecc5', 14) + rect(2, 72, 92, 8, '#8a5526', 4) + path('M24 80L38 96M72 80L58 96', s='#8a5526', w=4) + em('t-shirt', 2, 32, 48) + iron_(34, 14, .78) + path('M44 8Q48 2 44 -2M58 8Q62 2 58 -2', s='#fff', w=3),
 'x-putaway': rect(0, 0, 96, 96, '#fff6df', 14) + em('teddy-bear', 8, 10, 42) + em('soccer-ball', 50, 18, 28) + path('M8 48H88L82 90H14Z', '#2f7fd6') + rect(4, 44, 88, 9, '#1f5aa0', 4) + txt(48, 76, 'TOYS', 20, '#fff'),
 'x-repair': em('gear', 2, 20, 60) + em('wrench', 38, 34, 54) + em('robot', 50, 0, 38),
 'x-water': rect(0, 0, 96, 96, '#d9f0dd', 14) + rect(0, 80, 96, 16, '#8a5526') + em('tulip', 2, 44, 40) + can_(38, 8, .8) .replace('#4aa9d8', '#2f9fd6'),
 'x-pick': em('deciduous-tree', 0, 0, 82) + em('red-apple', 18, 16, 18) + em('red-apple', 42, 26, 18) + em('basket', 54, 54, 42) + em('red-apple', 62, 46, 22),
 'x-broken': rect(12, 6, 72, 84, '#c9d3dc', 10) .replace('#c9d3dc', '#23303c') + rect(18, 14, 60, 62, '#8fd3f0', 4) + path('M48 14L40 34L56 42L38 76M40 34L18 44M56 42L78 34M52 56L78 68', s='#23303c', w=3) + circ(48, 83, 4, '#8fa1b3') + em('collision', 56, 0, 38),
 'x-move': rect(0, 0, 96, 96, '#ffecc5', 14) + em('robot', 2, 36, 46) + em('package', 40, 34, 50) + em('package', 48, 4, 38) + path('M6 90H72M62 83L73 90L62 97', s='#8f0500', w=5),
 'x-understand': rect(0, 0, 96, 96, '#e6f1ff', 14) + em('robot', 2, 40, 52) + em('thought-balloon', 36, 0, 58) + em('light-bulb', 52, 12, 26),
 'x-height': rect(0, 0, 96, 96, '#e2f3e6', 14) + em('person-standing', 30, 6, 84) .replace('<g', '<g', 1) + rect(12, 6, 16, 84, '#ffd257', 3, stroke='#8a5526', stroke_width=2) + ''.join(path(f'M12 {14 + i * 9}H{22 if i % 2 else 18}', s='#8a5526', w=2) for i in range(9)) + path('M78 10V88M71 18L78 9L85 18M71 80L78 89L85 80', s='#8f0500', w=4),
 'x-price': '<g transform="rotate(-10 48 48)">' + path('M6 48L30 20H88Q92 20 92 24V72Q92 76 88 76H30Z', '#ffd257', s='#8a5526', w=3) + circ(26, 48, 6, '#fffdf4', '#8a5526', 2.5) + txt(62, 58, '$200', 22, '#8f0500') + '</g>',
 'x-choice': rect(0, 0, 96, 96, '#fff6df', 14) + em('person-shrugging', 24, 34, 52) + em('red-apple', 2, 6, 34) + em('banana', 60, 6, 34) + txt(48, 32, '?', 30, '#8f0500'),
 'x-feelings': em('grinning-face-with-smiling-eyes', 0, 0, 46) + em('crying-face', 50, 0, 46) + em('angry-face', 0, 50, 46) + em('smiling-face-with-heart-eyes', 50, 50, 46),
 'x-heavy': rect(0, 0, 96, 96, '#f1e6d2', 14) + path('M30 34H66L82 88H14Z', '#3a4650') + path('M38 34V24Q48 8 58 24V34', s='#3a4650', w=7) + txt(48, 72, '100 kg', 17, '#ffd257'),
 'x-talk': rect(0, 0, 96, 96, '#e2f3e6', 14) + em('robot', 0, 42, 48) + em('girl', 48, 42, 48) + em('speech-balloon', 16, 4, 38) + '<g transform="translate(92 8) scale(-1 1)">' + em('speech-balloon', 0, 0, 34) + '</g>',
 'x-garden': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(0, 74, 96, 22, '#8a5526') + em('woman-farmer', 0, 20, 58) + em('sunflower', 48, 46, 32) + em('tulip', 70, 50, 28) + can_(60, 6, .5),
 'x-robotbike': rect(0, 0, 96, 96, '#cfeaf7', 14) + rect(0, 82, 96, 14, '#9aa3ad') + em('bicycle', 6, 32, 62) .replace('<g', '<g', 1) + em('robot', 26, 4, 42),
}
X = XU.get(UID, dict)()
need = {r[5] for s in C.SETS for r in s['rows']} | {it['pic'] for s in C.SECS for it in s.get('items', []) if it.get('pic')} | {'star'}
os.makedirs(OUT, exist_ok=True)
for n in need:
    if n in X: G.save(n, X[n], 96)
    else: G.save(n, G.body(n), 32)
print(len(need), sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024, 'KB')
