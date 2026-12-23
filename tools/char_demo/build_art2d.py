"""Gộp resto-art.js + market-art.js + map-art.js → bai/starters-world/art2d.js (window.A2). Chạy: python3 tools/char_demo/build_art2d.py"""
import re,os
d=os.path.dirname(os.path.abspath(__file__))+'/'
src='';names=[]
for f in ['resto-art.js','market-art.js','map-art.js']:
    s=open(d+f).read()
    names+=re.findall(r'^(?:const|let|function) +([A-Za-z0-9_]+)',s,re.M)
    src+=f'\n/* ---- {f} ---- */\n'+s
src=src.replace("'../../bai/'+IC[id]","'../'+IC[id]")
names=[n for n in dict.fromkeys(names) if n!='out']
open(d+'../../bai/starters-world/art2d.js','w').write("/* Bộ vẽ 2D viền đậm dùng chung (nhà hàng, siêu thị, My Town) – SINH TỰ ĐỘNG bằng tools/char_demo/build_art2d.py, đừng sửa tay */\n(function(){\n"+src+"\nwindow.A2={S,"+",".join(names)+"};\n})();\n")
