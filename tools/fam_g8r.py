from bridge import *
lid='1uSvUKkXEoh5NJBvyYagHE';s=read(lid)
s=sub(s,"const win=()=>{SFX.win();","const win=()=>{(window.PU&&PU.sfx)?PU.sfx('ok'):SFX.win();")
s=sub(s,"lose=()=>{SFX.lose();","lose=()=>{(window.PU&&PU.sfx)?PU.sfx('no'):SFX.lose();")
s=sub(s,"<b>Chọn lớp trước khi học</b>","<b>Danh sách hôm nay: ${esc(S.cls)} · ${roster().length} học sinh</b>")
s=sub(s,"</style>","#homeCls,#clsSel{display:none!important}\n</style>")
CODE=r"""
document.addEventListener('pu:ready',e=>{const d=e.detail;const lab=d.mode==='solo'?d.name:'Cả lớp';
  S.classes[lab]=d.mode==='group'?d.roster.slice():[d.name];S.cls=lab;if(d.mode==='solo')S.last=d.name;save();try{render();renderBoard()}catch(_){}});
window.PU_GETSCORE=()=>{const v=Object.values(S.res);const tong=Object.keys(QM).length;return{dung:v.filter(x=>x===1).length,tong,chua:Math.max(0,tong-v.length),lop:Object.assign({},S.pts[S.cls]||{})}};
"""
s=add_bridge(s,CODE);s=set_tools(s,lid,'timer,board')
write(lid,s);print('ok')
