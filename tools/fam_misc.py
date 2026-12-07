from bridge import *
# GS8 Sửa bài Test 01
lid='WAaZp93zxo8PzergwHE4oZ';s=read(lid)
s=sub(s,"function sOk(){","function sOk(){if(window.PU&&PU.sfx){PU.sfx('ok');return}")
s=sub(s,"function sErr(){","function sErr(){if(window.PU&&PU.sfx){PU.sfx('no');return}")
s=sub(s,"👩‍🏫 Danh sách lớp 8 Anh 3","👩‍🏫 Danh sách học sinh hôm nay")
CODE=r"""
document.addEventListener('pu:ready',e=>{const d=e.detail;sts=d.mode==='group'?d.roster.slice():[d.name];rr()});
window.PU_GETSCORE=()=>({dung:'',tong:'',chua:0,lop:Object.assign({},sc)});
"""
s=add_bridge(s,CODE);s=set_tools(s,lid,'timer,board');write(lid,s);print('ok',lid)
# Team Battle G7
lid='QaBREHkLGsMLmwxWdpVfM9';s=read(lid)
CODE=r"""
document.addEventListener('pu:ready',e=>{const d=e.detail;const t=document.getElementById('names');if(t){t.value=(d.mode==='group'?d.roster:[d.name]).join('\n');t.dispatchEvent(new Event('input',{bubbles:true}))}});
"""
s=add_bridge(s,CODE);s=set_tools(s,lid,'timer,board');write(lid,s);print('ok',lid)
