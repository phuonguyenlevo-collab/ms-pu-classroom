from bridge import *
CODE=r"""
document.addEventListener('pu:ready',e=>{const d=e.detail;const list=d.mode==='group'?d.roster:[d.name];
  ROS=list.map(n=>({id:n,name:n}));ls.set('pu-roster-8',ROS);CALLED=CALLED.filter(x=>list.includes(x));
  const sn=document.getElementById('sname');if(sn){sn.value=d.mode==='solo'?d.name:'Cả lớp';sn.dispatchEvent(new Event('input'))}
  setAct(d.mode==='solo'?ROS[0].id:null);try{updScore()}catch(_){}});
window.PU_GETSCORE=()=>{const ok=Q.filter(q=>st[q.n].ok===true).length,done=Q.filter(q=>st[q.n].checked).length;const lop={};ROS.forEach(r=>lop[r.name]=score(r.id));return{dung:ok,tong:Q.length,chua:Q.length-done,lop}};
"""
for lid in ['6pMQ8uADPhwStn4CdYce86','7QbxFg3WB954wB8UQcBCoQ','BgWTPkf8PaZwtvAjfnEqWo','7bNKi4zHkY7SJhB9UeoAtX']:
    s=read(lid)
    s=sub(s,"function sfx(ok){\n  if(!sfxOn)return;","function sfx(ok){\n  if(!sfxOn)return;"+noel_sound_hook('ok'))
    s=s.replace('Lớp 8 Anh 3 · cô Phương Uyên','Ms.Uyên (Pu) Classroom').replace('8 Anh 3 · cô Phương Uyên','Ms.Uyên (Pu) Classroom')
    s=add_bridge(s,CODE);s=set_tools(s,lid,'timer,board')
    write(lid,s);print('ok',lid, s.count('8 Anh'))
