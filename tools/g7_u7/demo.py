# Dựng bản xem thử (artifact: index.html + audio-data.js) cho bài Unit 7 Traffic: nhúng JS, hình, mp3; không có pu-kit. python3 demo.py out.html
import base64, json, os, re, sys
R = os.path.dirname(os.path.abspath(__file__)) + '/../../bai/LgEEyZzF4jUeQjjvQD4Gp6/'
b = lambda p: base64.b64encode(open(R + p, 'rb').read()).decode()
js = lambda f: open(R + f, encoding='utf-8').read().replace('</script', '<\\/script')
h = open(R + 'index.html', encoding='utf-8').read(); app = js('app.js'); data = js('data.js')
img = {f: ('data:image/svg+xml;base64,' if f.endswith('svg') else 'data:image/jpeg;base64,') + b('img/' + f) for f in os.listdir(R + 'img')}
aud = {f[:-4]: b('audio/' + f) for f in os.listdir(R + 'audio') if f.endswith('.mp3')}
def rep(o, n):
    global app
    assert o in app, o; app = app.replace(o, n)
rep('src="img/${it.pic}.svg"', 'src="${DI[it.pic+\'.svg\']}"'); rep('src="img/${r.em}.svg"', 'src="${DI[r.em+\'.svg\']}"'); rep('src="${it.img}"', 'src="${DI[it.img.slice(4)]}"')
rep("new Audio('audio/'+h+'.mp3')", 'new Audio(DU(h))'); rep('src="${s.audio}"', 'src="${DU(s.audio.slice(6,-4))}"')
pre = "window.PU_MODE='group';window.PU_ROSTER=['Học sinh 1','Học sinh 2','Học sinh 3','Học sinh 4','Học sinh 5'];window.PU_CLASS='Lớp xem thử';\n" \
      f'const DI={json.dumps(img)};const DC={{}};' \
      "function DU(h){if(!DC[h]){const s=atob(DA[h]||''),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);DC[h]=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}))}return DC[h]}"
h = re.sub(r'<script src="\.\./\.\./pu-kit\.js"[^>]*></script>', lambda m: f'<script src="audio-data.js"></script><script>{pre}</script><script>{data}</script><script>{js("audio.js")}</script><script>{app}</script>', h)
h = h.replace('</title>', '</title>\n<meta name="claude:search" content="Bài học tương tác Unit 7 Traffic, Tiếng Anh 7: từ vựng có hình và audio, word form kèm câu vận dụng, ngữ pháp, nghe, nói, đọc, viết và Unit Test.">')
open(sys.argv[1], 'w', encoding='utf-8').write(h); open(os.path.dirname(os.path.abspath(sys.argv[1])) + '/audio-data.js', 'w').write('const DA=' + json.dumps(aud) + ';'); print(round(len(h) / 1e6, 1), 'MB')
