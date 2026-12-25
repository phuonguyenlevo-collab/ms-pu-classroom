# Dựng bản xem thử (artifact: index.html + audio-data.js), nhúng CSS, JS, hình, mp3; không có pu-kit. python3 demo.py u07 thu_muc_ra
import base64, json, os, re, sys
U, O = sys.argv[1], sys.argv[2]
T = os.path.dirname(os.path.abspath(__file__)) + '/../../bai/ta6/'; R = T + U + '/'
rd = lambda p: open(p, encoding='utf-8').read().replace('</script', '<\\/script')
b = lambda p: base64.b64encode(open(R + p, 'rb').read()).decode()
h = open(R + 'index.html', encoding='utf-8').read(); app = rd(T + 'app.js')
img = {f[:-4]: 'data:image/svg+xml;base64,' + b('img/' + f) for f in os.listdir(R + 'img')}
aud = {f[:-4]: b('audio/' + f) for f in os.listdir(R + 'audio') if f.endswith('.mp3')}
def rep(o, n):
    global app
    assert o in app, o
    app = app.replace(o, n)
rep('const IMGU=n=>`img/${n}.svg`', 'const IMGU=n=>DI[n]'); rep('src="img/${it.pic}.svg"', 'src="${DI[it.pic]}"')
rep("new Audio('audio/'+h+'.mp3')", 'new Audio(DU(h))'); rep('src="${s.audio}"', 'src="${DU(s.audio.slice(6,-4))}"')
pre = "window.PU_MODE='group';window.PU_ROSTER=['Học sinh 1','Học sinh 2','Học sinh 3'];window.PU_CLASS='Lớp xem thử';\n" \
      f'const DI={json.dumps(img)};const DC={{}};' \
      "function DU(h){if(!DC[h]){const s=atob(DA[h]||''),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);DC[h]=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}))}return DC[h]}"
h = h.replace('<link rel="stylesheet" href="../style.css">', '<style>' + open(T + 'style.css', encoding='utf-8').read() + '</style>')
h = re.sub(r'<script src="[./]*pu-kit\.js"[^>]*></script>', lambda m: f'<script src="audio-data.js"></script><script>{pre}</script><script>{rd(R + "data.js")}</script><script>{rd(R + "audio.js")}</script><script>{app}</script>', h)
os.makedirs(O, exist_ok=True)
open(O + '/index.html', 'w', encoding='utf-8').write(h); open(O + '/audio-data.js', 'w').write('const DA=' + json.dumps(aud) + ';')
print(round(len(h) / 1e6, 1), 'MB', round(os.path.getsize(O + '/audio-data.js') / 1e6, 1), 'MB')
