# Tải hình Fluent Emoji 3D còn thiếu (danh sách do dung.js ghi ở /tmp/collo_img.json) về ielts/collo/img/
import json,io,os,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ielts/collo/img/')
def g(kv):
    k,n=kv;n=n[0].upper()+n[1:];s=n.lower().replace(' ','_')
    for suf in ('/3D/%s_3d.png','/Default/3D/%s_3d_default.png'):
        try:
            d=urllib.request.urlopen('https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/'+urllib.parse.quote(n)+suf%s,timeout=20).read()
            Image.open(io.BytesIO(d)).convert('RGBA').resize((176,176),Image.LANCZOS).save(D+k+'.webp',quality=86);return
        except Exception:pass
    print('không có hình:',n)
with ThreadPoolExecutor(8) as ex:list(ex.map(g,{k:n for k,n in json.load(open('/tmp/collo_img.json'))}.items()))
