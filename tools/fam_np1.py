from bridge import *
lid='NP1dbPAmD66rvE9DcyjDbC';s=read(lid)
s=sub(s,'const SOLO="Quỳnh Anh";','let SOLO=(window.PU_CONFIG&&PU_CONFIG.defaultName)||"Cục Dàng";')
s=sub(s,"function loadS(){S=store.get('hk1g9_st_'+MODE,null)","function loadS(){S=store.get('hk1g9_st_'+MODE+(MODE==='solo'?'_'+SOLO:''),null)")
s=sub(s,"function save(){store.set('hk1g9_st_'+MODE,S)}","function save(){store.set('hk1g9_st_'+MODE+(MODE==='solo'?'_'+SOLO:''),S)}")
s=sub(s,"'👩‍🎓 Quỳnh Anh'","'👩‍🎓 '+SOLO")
s=sub(s,"function sfxOk(){","function sfxOk(){if(window.PU&&PU.sfx){PU.sfx('ok');return}")
s=sub(s,"function sfxBad(){","function sfxBad(){if(window.PU&&PU.sfx){PU.sfx('no');return}")
s=s.replace('<span>Học sinh: <b>Quỳnh Anh</b></span>','<span>Nhập tên ở cổng vào bài</span>').replace('<b>Lớp 9 (đông)</b>','<b>Lớp đông</b>')
CODE=r"""
document.addEventListener('pu:ready',e=>{const d=e.detail;SOLO=d.mode==='solo'?d.name:SOLO;if(d.mode==='group'){roster=d.roster.slice();store.set('hk1g9_roster',roster)}
  setMode(d.mode==='group'?'group':'solo');try{$('#ovStart').classList.add('hidden')}catch(_){}});
window.PU_GETSCORE=()=>{const ks=Object.keys(ANSWERS);let dung=0,lam=0;ks.forEach(q=>{if(S&&S.chk[q]){lam++;const a=S.ans[q],c=ANSWERS[q];if(a!=null&&String(a).trim().toLowerCase()===String(c).trim().toLowerCase())dung++}});
  return{dung,tong:ks.length,chua:ks.length-lam,lop:MODE==='group'?Object.assign({},S.pts):null}};
"""
s=add_bridge(s,CODE);s=set_tools(s,lid,'board')
write(lid,s);print('ok', s.count('Quỳnh Anh'))
