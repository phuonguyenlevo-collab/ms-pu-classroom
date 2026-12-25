# Bản chơi thử ADVENTURE WORLD (artifact: index.html + v0.js… giọng đọc). Chạy quest_lines.js trước (sinh /tmp/aq-need.json), rồi: python3 quest_demo.py thu_muc_ra
import base64, glob, json, os, re, sys
O = sys.argv[1]; T = os.path.dirname(os.path.abspath(__file__)); Q = os.path.abspath(T + '/../../bai/ta6/quest') + '/'; os.makedirs(O, exist_ok=True)
rd = lambda p: open(p, encoding='utf-8').read(); b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
need = json.load(open('/tmp/aq-need.json')); ks = sorted(need); size = 4_000_000; parts = []; cur = {}; n = 0
for k in ks:
    b = b64(os.path.normpath(Q + need[k]) + '/' + k + '.mp3'); cur[k] = b; n += len(b)
    if n > size: parts.append(cur); cur = {}; n = 0
if cur: parts.append(cur)
for f in glob.glob(O + '/v*.js'): os.remove(f)
for i, p in enumerate(parts): open(f'{O}/v{i}.js', 'w').write('Object.assign(AQB,' + json.dumps(p) + ');')
D = json.loads(rd(Q + '../game/data.js').split('window.G6=')[1].strip().rstrip(';')); img = {}
for d in D.values():
    for w in d['W']: img[w['img']] = 'data:image/svg+xml;base64,' + b64(os.path.normpath(Q + '../game/' + w['img']))
pre = "window.PU_MODE='solo';window.PU_STUDENT='Guest';window.AQ_DEMO=1;" + f'window.AQI={json.dumps(img)};window.AQB={{}};' \
  "const DC={};window.AQU=k=>{if(!DC[k]){const s=atob(AQB[k]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);DC[k]=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}))}return DC[k]};" \
  "{const fx=r=>{const q=r.querySelectorAll?[...r.querySelectorAll('img')]:[];if(r.tagName==='IMG')q.push(r);q.forEach(i=>{const s=i.getAttribute('src');if(AQI[s])i.src=AQI[s]})};new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(fx))).observe(document.documentElement,{childList:true,subtree:true})}"
h = rd(Q + 'index.html')
def js(m):
    p = m.group(1).split('?')[0]
    if 'pu-kit' in p or p.endswith('audio.js'): return ''
    s = rd(os.path.normpath(Q + p)).replace('</script', '<\\/script')
    return '<script>' + s + '</script>'
h = re.sub(r'<script>G6A\([^<]*</script>', '', h)
h = re.sub(r'<script src="([^"]+)"[^>]*></script>', js, h).replace('<script>window.G6AL', '<script>' + pre + '</script><script>window.G6AL', 1)
h = re.sub(r'<link rel="stylesheet" href="style.css[^>]*>', lambda m: '<style>' + rd(Q + 'style.css') + '#bHero{display:none!important}</style>', h)
h = h.replace('AQ.boot()</script>', 'AQ.boot();AQ.P.open=1</script>')
h = h.replace('</body>', ''.join(f'<script src="v{i}.js" async></script>' for i in range(len(parts))) + '</body>')
h = h.replace('</title>', '</title><meta name="claude:search" content="Adventure World, four English adventure games for grade 6 (Units 7 to 12): maze temple, critter catching, escape rooms and detective cases.">', 1)
open(O + '/index.html', 'w', encoding='utf-8').write(h); print('index', round(len(h) / 1e6, 1), 'MB · giọng', len(parts), 'file', round(sum(len(b) for p in parts for b in p.values()) / 1e6, 1), 'MB')
