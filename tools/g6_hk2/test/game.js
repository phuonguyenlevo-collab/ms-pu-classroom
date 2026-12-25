/* Tự chơi ROBO RESCUE: node game.js (LV="0 1 2" chọn level, SHOT=1 chụp hình từng thử thách vào /tmp/rr-*.png) */
const{chromium}=require('playwright');const LV=(process.env.LV||[...Array(24).keys()].join(' ')).split(' ').map(Number),SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await(await b.newContext({viewport:{width:1366,height:768}})).newPage();let err=0;const tts=new Set();
p.on('pageerror',e=>{err++;console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' '))});p.on('response',r=>r.status()>=400&&console.log(r.status(),r.url()));
await p.addInitScript(()=>{if(!localStorage.getItem('sw-avatar'))localStorage.setItem('sw-avatar','{}');sessionStorage.setItem('pu-session',JSON.stringify({mode:'solo',name:'Test',roster:[],cls:'Test'}));window.__tts=new Set();});
await p.goto('http://localhost:8123/bai/ta6/game/index.html?pctest');await p.waitForTimeout(900);await p.getByText('Tiếp tục như bài trước').click();await p.waitForTimeout(500);
await p.evaluate(()=>{__pc.V.open=1;__pc.save();const S0=SW.say;SW.say=(t,w)=>{const h=SW.hsh(String(t).replace(/’/g,"'"));if(!G6AU[h]&&!(SW_AUDIO2.h||[]).includes(h)&&!(SW_AUDIO2.b||[]).includes(h))__tts.add(t);return Promise.resolve(true)}});
if(SHOT)await p.screenshot({path:'/tmp/rr-map.png'});
for(const lv of LV){await p.evaluate(lv=>SW.play('robo',lv),lv);await p.waitForSelector('#pcGo',{timeout:20000});await p.click('#pcGo');
 const log=[];let t0=Date.now(),last='';
 for(let k=0;k<900&&Date.now()-t0<90000;k++){const st=await p.evaluate(()=>{const S=__pc.S;if(!S)return{x:'none'};if(S.done)return{x:S.hearts>0?'win':'lose',miss:S.miss};const h=S.h,put=(x,y)=>{h.x=x;h.y=y;h.vx=0;h.vy=0};S.hearts=3;h.inv=9;
   if(S.pause){const O=document.querySelectorAll('#pcK [data-o]'),I=document.querySelector('#kI'),sp=document.querySelector('#pcK .spk input'),n=document.querySelector('#qN');
    if(n)n.click();else if(I&&!I.dataset.d){I.dataset.d=1;I.value=S.qa;document.querySelector('#kO').click()}else if(O.length&&!O[0].parentNode.dataset.d){O[0].parentNode.dataset.d=1;if(!O[S.qa].textContent.trim()&&!O[S.qa].querySelector('img'))throw Error('rỗng');O[S.qa].click()}else if(sp&&!sp.dataset.d){sp.dataset.d=1;sp.value=S.qa;document.querySelector('.spk [data-k=send]').click()}
    return{x:'card',c:S.cur&&S.cur.t}}
   const c=S.L.ch.find(c=>!c.done);if(!c){const e=S.L.e.find(e=>e.t==='exit');put(e.x,592);h.on=true;__pc.step(3);return{x:'exit'}}
   if(!c.seen){put(c.x0+95+(c.t==='boss'?20:0),592);__pc.step(3);return{x:'enter',c:c.t}}
   if(c.blk){const b=c.blk.find(b=>!b.used&&b.z===c.ans[c.n]);if(b){put(b.x,b.y+b.h/2+130);h.vy=-12;__pc.step(3)}}
   else if(c.t==='steps'){const p=c.r[c.n].pf.find(p=>p.ok);put(p.x+p.w/2,p.y-4);h.vy=2;h.on=false;__pc.step(4)}
   else if(c.pad){if(c.q&&!(c.lock>0)){const p=c.pad[c.q.a];if(h.pf!==p||!h.on)put(p.x+p.w/2,p.y-3);h.vy=Math.max(0,h.vy);__pc.step(28)}else __pc.step(20)}
   else if(c.want&&c.got.length<c.want.length){const e=S.L.e.find(e=>e.t==='item'&&!e.dead&&c.want.includes(e.z));put(e.x,e.y+46);__pc.step(1)}
   else if(c.npc){put(c.npc.x,592);h.on=true;__pc.step(3)}
   else if(c.m){put(c.m.x-(c.t==='mon'?30:40),592);h.on=true;h.inv=0;__pc.step(2)}
   return{x:'do',c:c.t}});
  if(st.x==='win'||st.x==='lose'||st.x==='none'){log.push(st.x);break}if(st.c&&st.c!==last){last=st.c;log.push(st.c)}
  if(SHOT&&st.c&&!log['s'+st.c]&&st.x!=='enter'){log['s'+st.c]=1;await p.waitForTimeout(250);await p.screenshot({path:`/tmp/rr-${lv}-${st.c}.png`})}
  await p.waitForTimeout(st.x==='card'?90:45)}
 const wide=await p.evaluate(()=>{const t=document.querySelector('#pcK');return t&&t.scrollWidth>t.clientWidth+2});if(SHOT)await p.screenshot({path:`/tmp/rr-${lv}-end.png`});console.log(lv,log.join(' '),((Date.now()-t0)/1000|0)+'s',wide?'TRÀN':'')}
const T=await p.evaluate(()=>[...__tts]);require('fs').writeFileSync('/tmp/rr-tts.json',JSON.stringify(T));console.log('lỗi',err,'câu chưa có giọng',T.length,T.slice(0,8));await b.close()})()
