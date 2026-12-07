import re,sys
from bridge import *
def go(lid):
    s=read(lid)
    rk=re.search(r"store\.get\('([A-Za-z0-9_]+_roster)'",s).group(1)
    s=re.sub(r'const SOLO="[^"]*";','let SOLO=(window.PU_CONFIG&&PU_CONFIG.defaultName)||"Cục Dàng";',s,count=1)
    s,n=re.subn(r"(store\.(?:get|set)\('[A-Za-z0-9_]+_(?:st|state)_'\+MODE)",r"\1+(MODE==='solo'?'_'+SOLO:'')",s)
    s=re.sub(r"'([^'\n<>]{0,40}?)Quỳnh Anh'",r"'\1'+SOLO",s)
    s,k=re.subn(r"function sfx\(k\)\{",r"function sfx(k){if(window.PU&&PU.sfx&&(k==='ok'||k==='bad')){PU.sfx(k==='ok'?'ok':'no');return}",s,count=1)
    CODE=("document.addEventListener('pu:ready',e=>{const d=e.detail;if(d.mode==='solo')SOLO=d.name;else{roster=d.roster.slice();store.set('%s',roster)}\n"
          "  setMode(d.mode==='group'?'group':'solo');try{$('#ovStart').classList.add('hidden')}catch(_){}});\n"
          "window.PU_GETSCORE=()=>MODE==='group'&&S?{dung:'',tong:'',chua:0,lop:Object.assign({},S.pts||{})}:null;")%rk
    s=add_bridge(s,CODE);s=set_tools(s,lid,'board')
    write(lid,s);print(lid,'roster',rk,'keys',n,'sfx',k,'Quỳnh left',s.count("Quỳnh Anh'"))
for lid in sys.argv[1:]:go(lid)
