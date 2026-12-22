# Tải hình 3D Fluent Emoji (Microsoft, giấy phép MIT) cho các món/đồ vật trong Starters & Movers World
# python3 tools/starters_world/fluent.py → bai/starters-world/img3d/<mã>.webp (160px) + img3d.js (window.SW_3D)
import json,os,re,subprocess,unicodedata,urllib.parse,io
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../bai/')
OUT=R+'starters-world/img3d/';os.makedirs(OUT,exist_ok=True)
codes=set()
for lv in ('starters','movers'):
    s=open(R+lv+'-world/units.js',encoding='utf8').read()
    for m in re.finditer(r'"img":"([^"]+)"',s): codes.update(re.split(r'[+*]',m.group(1)))
    for m in re.finditer(r'\["[^"]+","([0-9a-f+*-]+)"',s): codes.update(re.split(r'[+*]',m.group(1)))
# đồ trang trí siêu thị / nhà hàng
codes.update('1f5e1 1f511 1f47e 1f47b 1f577 1f982 1f987 1f40c 1f478 1f3f0 1f48e 2764 1f525 1f335 1f332 1f333 1f344 1f338 1f319 2601 1f30b 1f6e1 1f5dd 1f451 1f3c6 26f0 1f3d4 1f409 1f9a5'.split())
codes.update('1f6d2 1f9fa 1f4b5 1fa99 1f9fe 1f375 1f36f 1f95b 1f9c3 1f964 1f37c 1f455 1f45f 1f9f8 1f3ae 1f4da 1f36a 1f950 1f956 1f35e 1f9c1 1f382 1f36b 1f36c 1f36d 1f9c0 1f95a 1f9c8 1f966 1f33d 1f952 1f955 1f34e 1f34c 1f347 1f353 1f349 1f34d 1f965 1f96d 1f350 1f34a 1f34b 1f345 1f954 1f9c5 1f344'.split())
FIX={'1f455':'T-shirt','1f9e5':'Coat','1f33d':'Ear of corn','1f381':'Wrapped gift','1f392':'Backpack','1f3be':'Tennis','1f3c0':'Basketball','1f3e0':'House','1f3f0':'Castle',
 '1f411':'Ewe','1f42a':'Camel','1f438':'Frog','1f453':'Glasses','1f45f':'Running shoe','1f462':'Woman’s boot','1f4a1':'Light bulb','1f4b5':'Dollar banknote','1f4bb':'Laptop',
 '1f526':'Flashlight','1f576':'Sunglasses','1f58a':'Pen','1f58d':'Crayon','1f5b1':'Computer mouse','1f5bc':'Framed picture','1f682':'Locomotive','1f6d2':'Shopping cart',
 '1f916':'Robot','1f981':'Lion','1f992':'Giraffe','1f9ca':'Ice','1f9e9':'Puzzle piece','1f9fc':'Soap','2b50':'Star','1f3d3':'Ping pong','1f3f8':'Badminton','1f3d1':'Field hockey',
 '1f3a3':'Fishing pole','1f442':'Ear','1f443':'Nose','1f9b5':'Leg','1f9b6':'Foot','1f4aa':'Flexed biceps','270b':'Raised hand','1f3cd':'Motorcycle','1f6b4':'Person biking',
 '1f3c3':'Person running','1f3ca':'Person swimming','1f466':'Boy','1f467':'Girl','1f468':'Man','1f469':'Woman','1f476':'Baby','1f9d2':'Child','1f474':'Old man','1f475':'Old woman',
 '1f46e':'Police officer','1f47d':'Alien','1f479':'Ogre','26a1':'High voltage','26c8':'Cloud with lightning and rain','2600':'Sun','1f307':'Sunset','1f3b6':'Musical notes',
 '1f17f':'P button','1f5e1':'Dagger','1f478':'Princess','2764':'Red heart','1f319':'Crescent moon','2601':'Cloud','1f6e1':'Shield','1f5dd':'Old key','26f0':'Mountain','1f3d4':'Snow-capped mountain','1f915':'Face with head-bandage'}
have=[]
for c in sorted(codes):
    if not re.fullmatch(r'[0-9a-f]{4,5}',c): continue
    f=OUT+c+'.webp'
    if os.path.exists(f): have.append(c);continue
    try: nm=FIX.get(c) or unicodedata.name(chr(int(c,16)))
    except ValueError: continue
    folder=nm[0].upper()+nm[1:].lower()
    if c in FIX: folder=FIX[c]
    base='https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/'+urllib.parse.quote(folder)
    fn=folder.lower().replace(' ','_')
    for url in [base+'/3D/'+urllib.parse.quote(fn.replace('-','_'))+'_3d.png',base+'/3D/'+urllib.parse.quote(fn)+'_3d.png',base+'/Default/3D/'+urllib.parse.quote(fn.replace('-','_'))+'_3d_default.png',base+'/Default/3D/'+urllib.parse.quote(fn)+'_3d_default.png']:
        r=subprocess.run(['curl','-sf',url],capture_output=True)
        if not r.returncode and r.stdout: break
    if r.returncode or not r.stdout:
        print('MISS',c,folder);continue
    im=Image.open(io.BytesIO(r.stdout)).convert('RGBA');im.thumbnail((160,160));im.save(f,'WEBP',quality=82);have.append(c)
open(R+'starters-world/img3d.js','w').write('window.SW_3D='+json.dumps(sorted(have))+';')
print('3D',len(have))
