"""Đổi bảng màu các bài sang theme Noel (giống bộ Test cuối kì).
Chỉ đổi màu trong <style>. Bài có màu mang nghĩa (thang pH...) chỉ đổi biến :root.
Chạy: python3 tools/noel_theme.py [mã bài ...]  (không có tham số = tất cả bài chưa Noel)"""
import re, glob, colorsys, os, sys
ROOT = os.path.join(os.path.dirname(__file__), '..', 'bai')
NOEL = dict(bg='#FFF8EE', soft='#FFEFE2', line='#F1DCC4', red='#D7263D', red2='#B51D31', red3='#FDE3E6',
            green='#1E7F4F', green2='#14603A', green3='#E4F6EB', gold='#F2B33D', gold2='#FFF3D6', ink='#3A2A1E', mute='#86705C')
SKIP = {  # đã Noel sẵn hoặc phiếu in đen trắng
 'C8x4mbBggZeGzxF5L8aWGb','X6rcWuahJAKjjB61EhmHVq','E1KQeRrvrxJH5SkMxZssEu','1sfh6472oBu6K66apymDFV','HeUEFHq63s18Hrg3xse8zw',
 '2qWzue5oNnJ11VqYh6Gf9b','8eS4txBf5ut2Vdp58oesi9','3HfNPT6k54byxh2ZME7xxn','6A95jGUL8qj5Zm2Ab4Bi11','PACqpB6AsXKuko775u8Zs5',
 'LHvFBWG7oQMZHkx56jkLoh','MUycDp8AwjSEAJfvTZJyZq','NRKFcofCBmvfHfZFQ1R8Gx'}
ROOT_ONLY = {'Gnj4X2DqnqfZ31kneVv1jo','VL7gFfi4eBpBmGWSKLcVZo','Bqtj9JRS3LvzbQBTYSSNkp','VjiZBTR47rZB6HTXyMHRZP'}

def to_hex(r, g, b): return '#%02X%02X%02X' % (round(r*255), round(g*255), round(b*255))
def remap(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r, g, b); h *= 360
    if s < .18 and not (l > .9 and 15 <= h <= 55 and s > .05):  # xám/trắng/đen
        return None
    warm = 12 <= h <= 58; redh = h < 12 or h > 335; teal = 140 <= h <= 200; yellow = 42 <= h <= 58
    if l >= .955: return NOEL['bg'] if warm or redh else None
    if l >= .9:   return (NOEL['soft'] if not yellow else NOEL['gold2']) if warm else (NOEL['red3'] if redh else (NOEL['green3'] if teal else None))
    if l >= .8:   return NOEL['line'] if warm else (NOEL['red3'] if redh else (NOEL['green3'] if teal else None))
    if warm:
        if yellow and l > .45: return NOEL['gold']
        if l < .28: return NOEL['ink']
        if l < .42: return NOEL['red2']
        return NOEL['red']
    if redh: return NOEL['red2'] if l < .42 else NOEL['red']
    if teal: return NOEL['green2'] if l < .3 else NOEL['green']
    return None

def hx(m):
    t = m.group(0)[1:]
    if len(t) in (3, 4): t = ''.join(c*2 for c in t[:3]) + (t[3]*2 if len(t) == 4 else '')
    r, g, b = (int(t[i:i+2], 16)/255 for i in (0, 2, 4))
    n = remap(r, g, b)
    if not n: return m.group(0)
    return n + (t[6:8] if len(t) == 8 else '')
def rgb(m):
    r, g, b = (int(x)/255 for x in m.group(2, 3, 4)); n = remap(r, g, b)
    if not n: return m.group(0)
    R, G, B = (int(n[i:i+2], 16) for i in (1, 3, 5))
    return f'{m.group(1)}({R},{G},{B}{m.group(5)})'
HEX = re.compile(r'#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b')
RGB = re.compile(r'(rgba?)\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*((?:,\s*[\d.]+\s*)?)\)')
def recolor(css): return RGB.sub(rgb, HEX.sub(hx, css))

def process(path, lid):
    s = open(path, encoding='utf-8').read()
    if 'data-noel="1"' in s: return 'đã làm'
    def fix_style(m):
        css = m.group(2)
        if lid in ROOT_ONLY:
            css = re.sub(r':root\s*\{[^}]*\}', lambda r: recolor(r.group(0)), css)
        else:
            css = recolor(css)
        return m.group(1) + css + m.group(3)
    s2 = re.sub(r'(<style[^>]*>)(.*?)(</style>)', fix_style, s, flags=re.S)
    s2 = s2.replace('<html', '<html data-noel="1"', 1)
    open(path, 'w', encoding='utf-8').write(s2)
    return 'ok'

if __name__ == '__main__':
    ids = sys.argv[1:]
    files = sorted(glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, '*', 'index.html')))
    for f in files:
        lid = os.path.basename(os.path.dirname(f)) if f.endswith('index.html') else os.path.basename(f)[:-5]
        if (ids and lid not in ids) or (not ids and lid in SKIP): continue
        print(lid, process(f, lid))
