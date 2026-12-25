# Dựng bản chơi thử game Robo Rescue (artifact: index.html + a07..a12.js + a00.js giọng đọc): python3 demo_game.py thu_muc_ra
import base64, json, os, re, subprocess, sys
O = sys.argv[1]; T = os.path.dirname(os.path.abspath(__file__)); B = os.path.abspath(T + '/../../bai') + '/'; G = B + 'ta6/game/'; os.makedirs(O, exist_ok=True)
rd = lambda p: open(p, encoding='utf-8').read(); b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
def hsh(t):
    x = 5381; s = ''
    for c in t: x = ((x * 33) ^ ord(c)) & 0xffffffff
    while x: s = '0123456789abcdefghijklmnopqrstuvwxyz'[x % 36] + s; x //= 36
    return s
D = json.loads(rd(G + 'data.js').split('window.G6=')[1].strip().rstrip(';'))
def text(d):
    for w in d['W']: yield w['w']; yield w['cl'].replace('___', w['w'])
    for x in d['B']: yield x[0]
    for f in d['F']:
        yield f['r']
        for x in f['w']: yield x[0]
        for q in f['q']: yield q[0].replace('___', q[1])
    for g in d['G']: yield g['q'].replace('___', g['o'][0])
N = json.loads(subprocess.run(['node', '-e', f'''global.window={{}};const fs=require("fs");const c=fs.readFileSync("{G}cfg.js","utf8").split("\\n").find(l=>l.startsWith("window.G6N="));new Function("window",c)(window);new Function("window",fs.readFileSync("{B}starters-world/castle-data.js","utf8"))(window);const S=window.SW_CASTLE,L=Object.values(window.G6N).concat(Object.values(S.N),Object.values(S.SHOP).flat().map(x=>S.ask(x[1],1)));for(let p=5;p<=95;p+=5)L.push(`It's ${{p}} coins, please.`);new Function("window",fs.readFileSync("{B}starters-world/lines.js","utf8"))(window);L.push(window.SW_LINES.a_well);console.log(JSON.stringify(L))'''], capture_output=True, text=True, check=True).stdout)
have = set(); miss = []; total = 0
def pack(name, texts, dirs):
    global total; A = {}
    for t in texts:
        h = hsh(t.replace('’', "'"))
        if h in have: continue
        f = next((d + h + '.mp3' for d in dirs if os.path.exists(d + h + '.mp3')), None)
        if not f: miss.append(t); continue
        have.add(h); A[h] = b64(f)
    s = 'G6P(' + json.dumps(A) + ');'; open(f'{O}/{name}.js', 'w').write(s); total += len(s); print(name, len(A), round(len(s) / 1e6, 1), 'MB')
SD = [B + 'starters-world/audio/h/', B + 'starters-world/audio/b/']; U = [B + f'ta6/u{u:02d}/audio/' for u in range(7, 13)]
pack('a00', N, [G + 'audio/'] + SD)
for u in range(7, 13): pack(f'a{u:02d}', text(D[str(u)]), [B + f'ta6/u{u:02d}/audio/', G + 'audio/'] + U + SD)
img = {}
for d in D.values():
    for w in d['W']: img[w['img']] = 'data:image/svg+xml;base64,' + b64(G + w['img'])
h = rd(G + 'index.html')
pre = "window.PU_MODE='solo';window.PU_STUDENT='Guest';try{if(!localStorage.getItem('sw-avatar'))localStorage.setItem('sw-avatar','{}');if(!localStorage.getItem('g6-robo-S-Guest'))localStorage.setItem('g6-robo-S-Guest','{\"open\":1}')}catch(e){}" + f'const DI={json.dumps(img)};' \
      "window.G6D={};const G6P=o=>Object.assign(G6D,o);const DC={};function DU(k){if(!DC[k]){const s=atob(G6D[k]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);DC[k]=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}))}return DC[k]}"
def js(m):
    p = m.group(1).split('?')[0]
    if 'pu-kit' in p or re.search(r'audio\.js', p): return ''
    s = rd(os.path.normpath(G + p)).replace('</script', '<\\/script')
    if p == 'cfg.js': s = s.replace('d=G6AU[h];if(!d)', 'd=G6D[h];if(!d)').replace("new Audio(d+h+'.mp3')", 'new Audio(DU(h))'); assert 'DU(h)' in s
    if p.endswith('/px.js'): s += '\nPX.src=c=>DI[c]||c;'
    return '<script>' + s + '</script>'
h = re.sub(r'<script>G6A\([^<]*</script>|<script>window\.SW_AUDIO2=[^<]*</script>', '', h)
h = re.sub(r'<script src="([^"]+)"[^>]*></script>', js, h).replace('<script>window.G6AL', '<script>' + pre + '</script><script>window.G6AL', 1)
h = re.sub(r'<link rel="stylesheet" href="\.\./\.\./starters-world/world\.css[^>]*>', lambda m: '<style>' + rd(B + 'starters-world/world.css') + '</style>', h).replace('#bUnits,#bVoice{', '#bHero,#iB,#bUnits,#bVoice{')
h = h.replace('</body>', ''.join(f'<script src="a{u:02d}.js" async></script>' for u in [0, *range(7, 13)]) + '</body>')
h = h.replace('</title>', '</title><meta name="claude:search" content="Robo Rescue, a side-scrolling English vocabulary platform game for grade 6 (Units 7 to 12). Run, jump, spell words, choose word forms, fight monsters and bosses, collect coins and shop.">', 1)
open(O + '/index.html', 'w', encoding='utf-8').write(h); print('index', round(len(h) / 1e6, 1), 'MB; giọng', round(total / 1e6, 1), 'MB; thiếu', len(miss), miss[:5])
