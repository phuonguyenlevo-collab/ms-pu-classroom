require('./lib.js')({width:1366,height:768},async p=>{await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/*.mp3',r=>r.abort());
await p.evaluate(()=>{const g=__t;g.S.wait=0;g.S.snd=false;window.speechSynthesis&&speechSynthesis.cancel()});
const [K,N]=(process.env.PART||'0/1').split('/').map(Number);
const r=await p.evaluate(async([K,N])=>{const T=__t,$=q=>document.querySelector(q),out=[],W=ms=>new Promise(r=>setTimeout(r,ms));const click=q=>{const e=typeof q==='string'?$(q):q;if(!e)throw Error('no '+q);e.click()};
for(const s of T.SECS.filter(x=>x.drill&&x.id!=='miss').filter((x,i)=>i%N===K)){T.goSec(s.id);let n=0;try{while(T.D&&T.D.id===s.id&&n++<80){const q=T.D.q[T.D.i];
 if(!T.D.st){if(q.t==='mc'){if(q.o.filter(o=>o.ok).length!==1)out.push(s.id+' multi ok '+q.w);const hs=q.o.map(o=>o.h);if(new Set(hs).size!==hs.length||hs.length<4)out.push(s.id+' dup/short '+q.w+' '+hs);click(`[data-dx=op][data-i="${q.o.findIndex(o=>o.ok)}"]`)}
  else if(q.t==='gap'){for(const h of q.hid){const i=q.keys.findIndex((k,j)=>k===q.L[h]&&!q.put.includes(j));click(`[data-dx=ky][data-i="${i}"]`)}}
  else if(q.t==='tile'){q.P.forEach((_,i)=>click(`[data-dx=tl][data-i="${i}"]`))}
  else if(q.t==='type'){$('#dinp').value=q.ans[0];click('[data-dx=ck]')}
  else if(q.t==='w3'){click(`[data-dx=op][data-i="${'NVAD'.indexOf(q.pos)}"]`);const hs=q.o.map(o=>o.h);if(new Set(hs).size!==hs.length)out.push('w3dup '+q.sen);click(`[data-dx=op][data-i="${q.o.findIndex(o=>o.ok)}"]`);$('#dinp').value=q.ans[0];click('[data-dx=ck]')}
  else if(q.t==='match'){for(const i of q.L){click(`[data-dx=ml][data-i="${i}"]`);click(`[data-dx=mr][data-i="${i}"]`)}}
  if(['mc','gap','tile','type','w3'].includes(q.t)&&!q.good)out.push(s.id+' not good '+q.w+' '+q.t)}
 click('[data-dx=nx]')}}catch(e){out.push(s.id+' EX '+e.message)}
 if(T.starOf(s.id)!==3)out.push(s.id+' star '+T.starOf(s.id)+' n'+n)}
return out},[K,N]);console.log('drill',r.length,r.slice(0,30));
})
