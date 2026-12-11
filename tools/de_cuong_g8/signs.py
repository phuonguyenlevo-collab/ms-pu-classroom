import sys, json
sys.path.insert(0,'/home/user/g8w')
from content import SIGNS
E='/home/user/g8w/emo/'
def ic(c): return open(E+c+'.svg').read().replace('<svg','<svg class="em"',1)
NO='<div class="no"></div>'
ICON={'nofood':'<div class="icon">'+ic('1f354')+ic('1f964')+NO+'</div>',
 'shh':'<div class="icon">'+ic('1f92b')+'</div>',
 'nofield':'<div class="icon">'+ic('1f6b6')+ic('1f33e')+NO+'</div>',
 'notouch':'<div class="icon">'+ic('270b')+NO+'</div>',
 'nofeed':'<div class="icon">'+ic('1f403')+NO+'</div>'}
css="""body{margin:0;padding:20px;background:#fff;font-family:'Be Vietnam Pro',sans-serif}
.sign{display:inline-flex;align-items:center;gap:18px;border:5px solid #1d1d1d;border-radius:18px;padding:16px 26px;background:#fff;margin:10px;min-width:330px;justify-content:center;box-shadow:inset 0 0 0 3px #fff, inset 0 0 0 5px #1d1d1d}
.txt{text-align:center;color:#1d1d1d}
.l{font-weight:800;font-size:34px;letter-spacing:.04em;line-height:1.12}
.m{font-weight:800;font-size:25px;letter-spacing:.05em;line-height:1.2}
.s{font-weight:700;font-size:19px;letter-spacing:.08em;line-height:1.3}
.t{font-weight:500;font-size:19px;line-height:1.3;max-width:330px;margin:4px auto}
.tb{font-weight:800;font-size:18px;line-height:1.3;margin-top:4px}
.icon{position:relative;width:110px;height:110px;display:flex;align-items:center;justify-content:center;gap:2px}
.icon .em{width:52px;height:52px}
.icon .em:only-of-type{width:78px;height:78px}
.no{position:absolute;inset:0;border:9px solid #c8102e;border-radius:50%}
.no::after{content:"";position:absolute;left:50%;top:-4px;bottom:-4px;width:9px;margin-left:-4.5px;background:#c8102e;transform:rotate(-45deg)}
"""
h='<html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body>'
for n, (lines, icon), *_ in SIGNS:
    t=''.join(f'<div class="{c}">{x}</div>' for x,c in lines)
    inner=(ICON[icon] if icon in('notouch','nofeed') else '')+f'<div class="txt">{t}</div>'+(ICON[icon] if icon in('nofood','shh','nofield') else '')
    h+=f'<div><div class="sign" id="s{n}">{inner}</div></div>'
open('/home/user/g8w/signs.html','w').write(h+'</body></html>')
