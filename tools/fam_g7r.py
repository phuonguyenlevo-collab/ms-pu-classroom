from bridge import *
lid='QF3qb7RzTkj67GrKQxQX7V';s=read(lid)
s=s.replace('<div class="pick"><button data-cls="huong">Mỹ Hương<small>Lớp 7 · End Term 1</small></button><button data-cls="han">Gia Hân<small>Lớp 7 · End Term 1</small></button></div>','<div class="pick"></div>')
CODE=r"""
{const o=SND.ok,b=SND.bad;SND.ok=function(){window.PU&&PU.sfx?PU.sfx('ok'):o()};SND.bad=function(){window.PU&&PU.sfx?PU.sfx('no'):b()}}
document.addEventListener('pu:ready',e=>{const d=e.detail;const key=d.mode==='solo'?'hs_'+d.name:'lop';CLASSES[key]=d.mode==='solo'?d.name:'Cả lớp';S.cur=key;
  const c=C();if(d.mode==='group'){const old={};(c.roster||[]).forEach(r=>old[r.n]=r.p);c.roster=d.roster.map(n=>({n,p:old[n]||0}));c.called=(c.called||[]).filter(n=>d.roster.includes(n))}
  else c.roster=[{n:d.name,p:(c.roster&&c.roster[0]&&c.roster[0].p)||0}];
  try{$('#ovClass').classList.remove('on')}catch(_){}save();render()});
window.PU_GETSCORE=()=>{const c=C();const v=Object.values(c.ans||{});let tong=0;Object.values(PARTS).forEach(p=>{if(p&&p.qs)tong+=p.qs.length});const lop={};(c.roster||[]).forEach(r=>lop[r.n]=r.p);
  return{dung:v.filter(x=>x===1).length,tong:tong||v.length,chua:Math.max(0,(tong||v.length)-v.length),lop}};
"""
s=add_bridge(s,CODE);s=set_tools(s,lid,'timer,board')
write(lid,s);print('ok')
