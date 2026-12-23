# -*- coding: utf-8 -*-
# Hình từ vựng: Fluent Emoji (MIT, @iconify-json/fluent-emoji) + SVG tự vẽ/ghép (x-…) → bai/<id>/img
# python3 art.py <thư mục có node_modules> <thư mục img>
import json, sys, os, re
ICON = json.load(open(sys.argv[1] + '/node_modules/@iconify-json/fluent-emoji/icons.json'))
IC = ICON['icons']; AL = ICON.get('aliases', {})
OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
def body(n):
    if n in AL: n = AL[n]['parent']
    return IC[n]['body']
def em(n, x, y, s, flip=False, rot=0):
    k = s / 32
    t = f'translate({x} {y}) scale({k})' if not flip else f'translate({x + s} {y}) scale({-k} {k})'
    if rot: t += f' rotate({rot} 16 16)'
    return f'<g transform="{t}">{body(n)}</g>'
def rect(x, y, w, h, f, r=0, **k): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"' + ''.join(f' {a.replace("_", "-")}="{b}"' for a, b in k.items()) + '/>'
def path(d, f='none', s=None, w=0, **k): return f'<path d="{d}" fill="{f}"' + (f' stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if s else '') + ''.join(f' {a.replace("_", "-")}="{b}"' for a, b in k.items()) + '/>'
def circ(x, y, r, f, s=None, w=0): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"' + (f' stroke="{s}" stroke-width="{w}"' if s else '') + '/>'
def txt(x, y, t, s, f, w=800): return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="{w}" font-size="{s}" fill="{f}">{t}</text>'
ROAD, LINE, SKY, GRASS, STONE = '#5a6270', '#fff', '#cfe9fb', '#8fce7a', '#d9cdb8'
def base(sky=SKY): return f'<clipPath id="c"><rect width="96" height="96" rx="14"/></clipPath><g clip-path="url(#c)">' + rect(0, 0, 96, 96, sky)
E_ = '</g>'
def arrow(x1, y1, x2, y2, c='#c0211a', w=4):
    import math
    a = math.atan2(y2 - y1, x2 - x1); L = 9
    p = [(x2 - L * math.cos(a + d), y2 - L * math.sin(a + d)) for d in (.55, -.55)]
    return path(f'M{x1} {y1}L{x2} {y2}M{p[0][0]:.1f} {p[0][1]:.1f}L{x2} {y2}L{p[1][0]:.1f} {p[1][1]:.1f}', s=c, w=w)
def bike(x, y, k, c): # xe đạp nét
    return f'<g transform="translate({x} {y}) scale({k})" fill="none" stroke="{c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="27" r="9"/><circle cx="41" cy="27" r="9"/><path d="M11 27L19 12H35L41 27M19 12L26 27L35 12M26 27H11M17 7H23M19 12L18 7M35 12L33 5H39"/></g>'
def man(x, y, k, c): # người đi bộ (biển báo)
    return f'<g transform="translate({x} {y}) scale({k})"><circle cx="15" cy="5" r="4.6" fill="{c}"/><path d="M15 12L13 25L6 38M13 25L20 31L22 39M15 14L7 19L5 26M15 14L22 20L27 21" fill="none" stroke="{c}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/></g>'
def tri(inner): return path('M48 8L91 84H5Z', '#fff', '#d3221c', 8) + inner
def pole(): return rect(45, 60, 6, 36, '#8a929e')
X = {}
X['x-traffic'] = base() + rect(0, 40, 96, 56, ROAD) + ''.join(rect(4 + i * 24, 66, 14, 3, LINE) for i in range(4)) + em('bus', 4, 26, 38) + em('automobile', 50, 30, 36) + em('motor-scooter', 6, 64, 28) + em('taxi', 46, 62, 34) + E_
X['x-jam'] = base('#f6d9c8') + rect(0, 22, 96, 74, ROAD) + ''.join(rect(4 + i * 24, 45, 14, 2.5, LINE) + rect(4 + i * 24, 71, 14, 2.5, LINE) for i in range(4)) + em('automobile', -4, 16, 32) + em('bus', 29, 12, 34) + em('taxi', 65, 16, 32) + em('taxi', 0, 42, 32) + em('automobile', 33, 42, 32) + em('delivery-truck', 66, 40, 34) + em('bus', -6, 65, 33) + em('sport-utility-vehicle', 30, 67, 32) + em('automobile', 65, 67, 32) + E_
X['x-roadsign'] = base() + rect(0, 80, 96, 16, GRASS) + rect(45, 40, 6, 50, '#8a929e') + '<g transform="translate(24 4) scale(.5)">' + tri(rect(43, 34, 10, 26, '#222', 4) + circ(48, 70, 5.5, '#222')) + '</g>' + circ(48, 62, 13, '#1c62b9', '#fff', 2.5) + arrow(48, 70, 48, 55, '#fff', 3.6) + E_
X['x-pavement'] = base() + rect(0, 60, 96, 36, ROAD) + rect(0, 40, 96, 20, STONE) + rect(0, 57, 96, 5, '#b7a98f') + ''.join(path(f'M{i * 16} 40V57', s='#b7a98f', w=1.5) for i in range(1, 6)) + ''.join(rect(6 + i * 32, 78, 18, 3, LINE) for i in range(3)) + em('deciduous-tree', 62, 6, 36) + em('person-walking', 18, 10, 42) + arrow(8, 80, 24, 60, '#d3221c', 4) + E_
X['x-footpath'] = base() + rect(0, 34, 96, 62, GRASS) + path('M36 96C30 72 62 66 46 34H54C78 66 56 74 74 96Z', STONE, '#b7a98f', 1.5) + em('deciduous-tree', 0, 8, 34) + em('evergreen-tree', 64, 8, 32) + em('person-walking', 32, 42, 38) + E_
X['x-crossroads'] = base(GRASS) + rect(34, 0, 28, 96, ROAD) + rect(0, 34, 96, 28, ROAD) + ''.join(rect(46.8, y, 2.4, 9, LINE) for y in (3, 18, 69, 84)) + ''.join(rect(x, 46.8, 9, 2.4, LINE) for x in (3, 18, 69, 84)) + em('deciduous-tree', 4, 2, 26) + em('house', 66, 3, 26) + em('office-building', 4, 66, 26) + em('deciduous-tree', 67, 66, 25) + E_
def zebra(y=46, h=34): return ''.join(rect(6 + i * 15, y, 9, h, LINE) for i in range(6))
X['x-zebra'] = base() + rect(0, 40, 96, 56, ROAD) + rect(0, 34, 96, 7, STONE) + zebra(48, 40) + em('person-walking', 26, 22, 46) + E_
X['x-cross'] = base() + rect(0, 34, 96, 62, ROAD) + rect(0, 28, 96, 7, STONE) + zebra(56, 26) + em('woman-walking', 44, 16, 44) + arrow(46, 90, 10, 90, '#ffd23c', 5) + E_
X['x-cyclelane'] = base() + rect(0, 34, 96, 62, ROAD) + path('M34 34H58L82 96H10Z', '#2c7fd1', '#fff', 2.5) + bike(27, 66, .8, '#fff') + em('person-biking', 24, 16, 46) + em('automobile', 72, 44, 28) + E_
X['x-distance'] = base() + rect(0, 66, 96, 30, GRASS) + em('house', 2, 26, 36) + em('school', 58, 26, 36) + path('M14 78H82M14 72V84M82 72V84', s='#8f0500', w=4) + rect(32, 71, 32, 15, '#fff', 4) + txt(48, 83, '2 km', 11.5, '#8f0500') + E_
X['x-population'] = base('#ffecc5') + em('globe-showing-asia-australia', 28, 2, 40) + ''.join(em(n, x, y, 30) for n, x, y in (('boy', 2, 40), ('woman', 33, 44), ('man', 64, 40), ('old-man', 14, 65), ('girl', 50, 65))) + E_
X['x-roaduser'] = base() + rect(0, 48, 96, 48, ROAD) + rect(0, 42, 96, 7, STONE) + em('person-walking', 2, 8, 38) + em('person-biking', 50, 10, 40) + em('oncoming-automobile', 8, 54, 36) + em('motorcycle', 50, 54, 40) + E_
X['x-motorist'] = base() + rect(0, 60, 96, 36, ROAD) + path('M8 74C8 60 14 54 22 52L30 32C32 27 36 25 42 25H58C64 25 68 28 71 33L80 52C88 54 92 60 92 72V78H8Z', '#d3322b') + path('M30 51L36 34C37 32 39 31 42 31H48V51Z', '#dff3ff') + path('M52 31H58C62 31 64 32 66 35L74 51H52Z', '#dff3ff') + em('man', 48, 25, 26) + rect(8, 50.5, 84, 28, '#d3322b', 9) + rect(50, 58, 10, 3, '#8f1a14', 1.5) + circ(26, 78, 10, '#23272e') + circ(26, 78, 4.5, '#c9ced6') + circ(74, 78, 10, '#23272e') + circ(74, 78, 4.5, '#c9ced6') + circ(12, 62, 3.5, '#ffe27a') + E_
X['x-passenger'] = base() + rect(0, 74, 96, 22, ROAD) + rect(4, 14, 88, 64, '#2a9d58', 9) + rect(4, 60, 88, 6, '#fff') + ''.join(rect(x, 22, 24, 28, '#dff3ff', 4) for x in (9, 36, 63)) + em('girl', 9, 25, 24) + em('old-man', 36, 25, 24) + em('boy', 63, 25, 24) + rect(4, 50, 88, 10, '#2a9d58') + circ(24, 79, 9, '#23272e') + circ(24, 79, 4, '#c9ced6') + circ(72, 79, 9, '#23272e') + circ(72, 79, 4, '#c9ced6') + E_
X['x-helmet'] = path('M10 58C8 32 26 14 50 14C74 14 90 32 88 56C88 60 86 62 82 62H16C12 62 10 61 10 58Z', '#2f7fd6') + path('M10 58C8 32 26 14 50 14C40 22 32 40 32 62H16C12 62 10 61 10 58Z', '#5aa2ea') + ''.join(path(d, '#153f73') for d in ('M40 24C44 21 50 21 52 24L48 46C46 49 40 49 39 46Z', 'M60 24C64 23 70 27 72 31L66 47C64 50 58 49 58 46Z', 'M27 34C30 29 33 28 34 31L30 48C28 50 23 50 22 47Z')) + path('M82 62C90 62 94 60 93 56L88 50V58Z', '#1d5ba3') + path('M24 62L38 84M66 62L42 84', s='#333b47', w=4) + rect(33, 79, 14, 9, '#f2b91d', 3)
X['x-seatbelt'] = base('#e8edf3') + path('M24 96V34C24 22 34 16 48 16C62 16 72 22 72 34V96Z', '#5a6270') + em('girl', 27, 2, 42) + path('M24 96V60C24 50 34 44 48 44C62 44 72 50 72 60V96Z', '#f08bb0') + path('M66 44L30 90', s='#22262d', w=8) + path('M28 88H74', s='#22262d', w=7) + rect(22, 80, 15, 14, '#d3221c', 3) + rect(26, 84, 7, 4, '#fff', 1) + E_
X['x-fasten'] = base('#fff3d6') + path('M-4 48H34', s='#22262d', w=14) + rect(26, 38, 16, 20, '#c9ced6', 3) + rect(40, 43, 12, 10, '#aab2bd', 2) + rect(58, 34, 24, 28, '#d3221c', 5) + rect(66, 41, 9, 14, '#ff9b94', 2) + path('M82 48H100', s='#22262d', w=14) + arrow(18, 76, 62, 76, '#044529', 5) + txt(72, 26, 'CLICK!', 13, '#8f0500') + E_
X['x-handlebar'] = path('M12 40C20 40 24 36 32 34H64C72 36 76 40 84 40', s='#59636f', w=7) + path('M48 34V84', s='#c22d25', w=9) + path('M48 58L38 88M48 58L58 88', s='#c22d25', w=6) + rect(2, 34, 20, 12, '#22262d', 6) + rect(74, 34, 20, 12, '#22262d', 6) + path('M24 48C26 54 20 56 14 54M72 48C70 54 76 56 82 54', s='#8a929e', w=3.5) + circ(48, 24, 11, '#ffe27a', '#59636f', 4) + circ(68, 26, 6, '#c9ced6', '#59636f', 2)
X['x-obey'] = base() + rect(0, 70, 96, 26, ROAD) + em('vertical-traffic-light', 50, 6, 46) + rect(71, 50, 5, 34, '#4a525e') + em('person-raising-hand', 4, 30, 48) + rect(48, 76, 5, 20, LINE) + E_
X['x-signal'] = base() + rect(0, 78, 96, 18, ROAD) + circ(30, 76, 14, 'none', '#23272e', 4) + circ(72, 76, 14, 'none', '#23272e', 4) + path('M30 76L42 56H62L72 76M42 56L51 76L62 56M51 76H30M62 56L59 47H67', s='#d3221c', w=4) + path('M42 53L46 30', s='#2f7fd6', w=14) + path('M47 32L60 48', s='#f3c9a0', w=5) + path('M45 31L12 31', s='#f3c9a0', w=6.5) + circ(10, 31, 5, '#f3c9a0') + path('M43 55L54 60L51 76', s='#3a4453', w=7) + em('child', 34, -1, 28) + arrow(26, 14, 6, 14, '#ff9d00', 4.5) + E_
X['x-narrow'] = base() + rect(0, 0, 36, 96, '#e2a15e') + rect(60, 0, 36, 96, '#c9714f') + path('M43 30H53L60 96H36Z', ROAD) + ''.join(rect(x, y, 11, 13, '#fff6d8', 1.5) for x in (5, 20) for y in (10, 34, 58)) + ''.join(rect(x, y, 11, 13, '#fff6d8', 1.5) for x in (66, 81) for y in (10, 34, 58)) + rect(36, 30, 24, 66, 'none') + arrow(20, 86, 36, 86, '#d3221c', 4.5) + arrow(76, 86, 60, 86, '#d3221c', 4.5) + E_
X['x-bumpy'] = base() + path('M0 72C8 58 18 58 26 70C32 80 38 78 44 68C52 56 62 58 68 70C74 80 82 76 96 62V96H0Z', '#9a7350', '#6d4d32', 3) + em('person-mountain-biking', 24, 14, 48) + path('M10 40V50M16 36V48M80 34V46M86 38V48', s='#d3221c', w=3) + circ(34, 88, 3, '#6d4d32') + circ(60, 86, 4, '#6d4d32') + circ(80, 84, 3, '#6d4d32') + E_
def nosign(inner): return circ(48, 48, 42, '#fff', '#d3221c', 9) + inner + path('M20 20L76 76', s='#d3221c', w=8)
X['x-noright'] = nosign(path('M36 72V48C36 42 39 39 45 39H60', s='#1d2026', w=9) + path('M57 26L74 39L57 52Z', '#1d2026'))
X['x-nocycling'] = nosign(bike(19, 26, 1.12, '#1d2026'))
X['x-school'] = tri(man(30, 36, 1.05, '#1d2026') + man(50, 46, .8, '#1d2026'))
X['x-hospital'] = rect(8, 6, 80, 84, '#1c62b9', 10) + rect(12, 10, 72, 76, 'none', 7, stroke='#fff', stroke_width=3) + txt(48, 60, 'H', 44, '#fff') + rect(44, 65, 8, 17, '#ff5a50', 1) + rect(39.5, 69.5, 17, 8, '#ff5a50', 1)
X['x-parking'] = rect(8, 8, 80, 80, '#1c62b9', 10) + rect(12, 12, 72, 72, 'none', 7, stroke='#fff', stroke_width=3) + txt(48, 69, 'P', 58, '#fff')
X['x-lights'] = tri(rect(37, 30, 22, 48, '#1d2026', 7) + circ(48, 40, 6, '#e8322a') + circ(48, 54, 6, '#ffc52e') + circ(48, 68, 6, '#2fb45a'))
X['x-cyclesign'] = circ(48, 48, 43, '#1c62b9', '#fff', 3) + bike(19, 28, 1.12, '#fff')
X['x-pedcross'] = rect(8, 8, 80, 80, '#1c62b9', 8) + path('M48 14L84 80H12Z', '#fff') + man(34, 28, 1, '#1d2026') + ''.join(rect(24 + i * 11, 71, 7, 6, '#1d2026') for i in range(5))
X['x-geton'] = base() + rect(0, 80, 96, 16, ROAD) + rect(26, 6, 70, 72, '#e8a11c', 8) + rect(32, 14, 24, 60, '#3a4453', 3) + rect(62, 16, 30, 26, '#dff3ff', 4) + circ(80, 80, 9, '#23272e') + circ(80, 80, 4, '#c9ced6') + em('person-walking', 6, 30, 46, True) + arrow(6, 22, 24, 22, '#044529', 4.5) + arrow(24, 12, 6, 12, '#d3221c', 4.5) + E_
X['x-keepright'] = base(GRASS) + rect(22, 0, 52, 96, ROAD) + ''.join(rect(46.8, 4 + i * 20, 2.6, 12, LINE) for i in range(5)) + arrow(61, 88, 61, 16, '#ffd23c', 6) + arrow(35, 14, 35, 40, '#c9ced6', 4) + txt(85, 54, 'R', 18, '#8f0500') + txt(11, 54, 'L', 18, '#6b7d5f') + E_
X['x-stickout'] = base() + rect(0, 82, 96, 14, ROAD) + rect(24, 8, 80, 72, '#2f7fd6', 8) + rect(34, 20, 40, 32, '#dff3ff', 4) + em('boy', 38, 21, 32) + path('M46 52L18 58', s='#e8544c', w=8) + circ(14, 59, 5, '#f3c9a0') + circ(60, 81, 9, '#23272e') + circ(60, 81, 4, '#c9ced6') + circ(17, 25, 13, '#fff', '#d3221c', 4) + path('M9 17L25 33', s='#d3221c', w=4) + E_
def save(n, inner, vb): open(f'{OUT}/{n}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {vb} {vb}">{inner}</svg>')
def uniq(s): # cùng một emoji dùng 2 lần trong 1 hình → id trùng nhưng nội dung giống nhau nên không sao
    return s
if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from c_learn import VOCAB
    from c_ex1 import V1, V5
    need = {r[4] for g in VOCAB for r in g[3]} | {x[0] for x in V1} | {re.sub(r'img/|\.svg', '', x['img']) for x in V5}
    miss = [n for n in need if n not in X and n not in IC and n not in AL]
    if miss: raise SystemExit('thiếu hình: ' + ', '.join(miss))
    for n in sorted(need): save(n, X[n], 96) if n in X else save(n, body(n), 32)
    print('hình', len(need), 'KB', sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024)
