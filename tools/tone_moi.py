"""Đổi màu tất cả bài sang tone Marshmallow #fffbe9 · Ribbon #8f0500 · Garland #044529 · Sugar Cookie #ffecc5 · Hot Cacao #562400.
Đổi màu trong <style>, style="..." và fill/stroke/stop-color của hình SVG. Bài màu-có-nghĩa (thang pH) chỉ đổi :root.
Bài đã đổi có <html data-tone="moi">. pu-kit retone() đổi thêm lúc chạy (bài mới sau này cũng tự theo tone).
Chạy: python3 tools/tone_moi.py"""
import re, glob, os, colorsys
ROOT = os.path.join(os.path.dirname(__file__), '..', 'bai')
OUT = {'#3a1806','#f7e3de','#ecc4bd','#650300','#8f0500','#fffbe9','#ffecc5','#f0d6ad','#c8913a','#562400','#9c5a1f','#fff4dc','#044529','#e4efe7','#c8ddcf','#02301c'}
PRINT = {'LHvFBWG7oQMZHkx56jkLoh','MUycDp8AwjSEAJfvTZJyZq','NRKFcofCBmvfHfZFQ1R8Gx'}  # phiếu in đen trắng
ROOT_ONLY = {'Gnj4X2DqnqfZ31kneVv1jo','VL7gFfi4eBpBmGWSKLcVZo','Bqtj9JRS3LvzbQBTYSSNkp','VjiZBTR47rZB6HTXyMHRZP'}  # màu mang nghĩa

def remap(R, G, B):
    if '#%02x%02x%02x' % (R, G, B) in OUT: return None
    r, g, b = R/255, G/255, B/255
    h, l, s = colorsys.rgb_to_hls(r, g, b); h *= 360
    if s < .15: return '#3a1806' if l < .25 else None
    if h < 14 or h >= 330:
        if l >= .9: return '#f7e3de'
        if l >= .78: return '#ecc4bd'
        return '#650300' if l < .33 else '#8f0500'
    if h < 60:
        if l >= .95: return '#fffbe9'
        if l >= .86: return '#ffecc5'
        if l >= .74: return '#f0d6ad'
        if h >= 38 and l > .45: return '#c8913a'
        return '#562400' if l < .42 else '#9c5a1f'
    if h < 100:
        if l >= .55: return '#fff4dc' if l >= .9 else '#ffecc5'
        return '#044529'
    if h < 200:
        if l >= .9: return '#e4efe7'
        if l >= .78: return '#c8ddcf'
        return '#02301c' if l < .28 else '#044529'
    return None

HEX = re.compile(r'#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b')
RGB = re.compile(r'(rgba?)\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*((?:,\s*[\d.]+%?\s*)?)\)')
def hx(m):
    t = m.group(0)[1:]
    if len(t) in (3, 4): t = ''.join(c*2 for c in t[:3]) + (t[3]*2 if len(t) == 4 else '')
    n = remap(int(t[0:2], 16), int(t[2:4], 16), int(t[4:6], 16))
    return n + t[6:8] if n else m.group(0)
def rg(m):
    n = remap(int(m.group(2)), int(m.group(3)), int(m.group(4)))
    if not n: return m.group(0)
    R, G, B = (int(n[i:i+2], 16) for i in (1, 3, 5))
    return f'{m.group(1)}({R},{G},{B}{m.group(5)})'
def recolor(css): return RGB.sub(rg, HEX.sub(hx, css))

def process(path, lid):
    s = open(path, encoding='utf-8').read()
    if 'data-tone="moi"' in s: return 'đã làm'
    if lid in PRINT:
        s2 = s.replace('<html', '<html data-notone', 1)
    elif lid in ROOT_ONLY:
        s2 = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + re.sub(r':root\s*\{[^}]*\}', lambda r: recolor(r.group(0)), m.group(2)) + m.group(3), s, flags=re.S)
        s2 = s2.replace('<html', '<html data-notone data-tone="moi"', 1)
    else:
        s2 = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + recolor(m.group(2)) + m.group(3), s, flags=re.S)
        s2 = re.sub(r'(\sstyle=")([^"]*)(")', lambda m: m.group(1) + recolor(m.group(2)) + m.group(3), s2)
        s2 = re.sub(r'(\s(?:fill|stroke|stop-color)=")(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))(")', lambda m: m.group(1) + recolor(m.group(2)) + m.group(3), s2)
        s2 = s2.replace('<html', '<html data-tone="moi"', 1)
    open(path, 'w', encoding='utf-8').write(s2)
    return 'ok'

if __name__ == '__main__':
    files = sorted(glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, '*', 'index.html')))
    for f in files:
        lid = os.path.basename(os.path.dirname(f)) if f.endswith('index.html') else os.path.basename(f)[:-5]
        print(lid, process(f, lid))
