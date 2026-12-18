"""Cắt hình từ trang sách (toạ độ theo trang 635x800).
python3 tools/movers_sm/crop.py spec.txt <thư mục trang hr> <thư mục img ra>
spec: mỗi dòng  tên  sb|wb  trang  x0 y0 x1 y1  [maxw]"""
import sys,os
from PIL import Image
spec,hr,out=sys.argv[1:4];os.makedirs(out,exist_ok=True)
cache={}
for ln in open(spec):
    p=ln.split()
    if not p or p[0].startswith('#'): continue
    name,bk,pg=p[0],p[1],int(p[2]);x0,y0,x1,y1=map(float,p[3:7]);mw=int(p[7]) if len(p)>7 else 420
    k=(bk,pg)
    if k not in cache: cache[k]=Image.open(f'{hr}/{bk}-{pg:03d}.jpg').convert('RGB')
    im=cache[k];W,H=im.size;sx=W/635;sy=H/800
    c=im.crop((int(x0*sx),int(y0*sy),int(x1*sx),int(y1*sy)))
    if c.width>mw: c=c.resize((mw,round(c.height*mw/c.width)),Image.LANCZOS)
    c.save(f'{out}/{name}.jpg',quality=82,optimize=True)
print('ok',len(cache))
