/* 🏃 CHẠY NHẢY VƯỢT ẢI – chạy tự động trên 3 làn đường, nghe từ rồi chuyển làn để chui qua đúng cổng hình, né đá, nhặt xu */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.run{position:relative;overflow:hidden;min-height:30em;background:linear-gradient(#bde0fe 0 22%,#9be37a 22%);user-select:none;touch-action:none}
.rn-sky{position:absolute;left:0;right:0;top:0;height:22%;overflow:hidden}
.rn-cloud{position:absolute;font-size:2.6rem;opacity:.9}
.rn-lanes{position:absolute;left:0;right:0;top:24%;bottom:3%}
.rn-lane{position:absolute;left:0;right:0;height:31%;border-top:4px dashed rgba(255,255,255,.7);background:linear-gradient(90deg,#e8c78c,#f1d8a6);border-bottom:4px solid #c99a5b}
.rn-lane:nth-child(2){top:34.5%}.rn-lane:nth-child(3){top:69%}
.rn-obj{position:absolute;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%)}
.rn-gate{width:6.4em;height:5.4em;background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);flex-direction:column;font-size:1.05rem}
.rn-gate img{width:3em}.rn-gate.ok{background:#b9f0a3}.rn-gate.bad{background:#ffb3b3}
.rn-gate:before{content:'';position:absolute;inset:-14px -8px auto;height:12px;background:repeating-linear-gradient(90deg,#ff6b6b 0 12px,#fff 12px 24px);border:3px solid var(--ink);border-radius:6px}
.rn-rock img,.rn-coin img{width:3.2em}.rn-coin img{width:2.2em;animation:spin 1s linear infinite}@keyframes spin{50%{transform:scaleX(.2)}}
.rn-hero{position:absolute;left:12%;width:5em;transform:translate(-50%,-62%);transition:top .16s;z-index:5}
.rn-hero img{width:100%;animation:runb .35s infinite alternate}@keyframes runb{to{transform:translateY(-8%) rotate(3deg)}}
.rn-hero.hit img{animation:blink .15s 6}@keyframes blink{50%{opacity:.2}}
.rn-ctl{position:absolute;right:1em;bottom:1em;display:flex;flex-direction:column;gap:.5em;z-index:6}
.rn-ctl button{width:3.6em;height:3.2em;font-size:1.5rem;border:4px solid var(--ink);border-radius:16px;background:#fff;box-shadow:0 4px 0 var(--ink)}
.rn-say{position:absolute;left:50%;top:.6em;transform:translateX(-50%);z-index:6;display:flex;gap:.5em;align-items:center}
.rn-say .bub{font-size:1.3rem;display:flex;align-items:center;gap:.4em}.rn-say img{width:2.6em}
.rn-go{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:9;font-family:'Baloo 2';font-size:4rem;color:#fff;text-shadow:0 5px 0 var(--ink);pointer-events:none}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;cancelAnimationFrame(S.raf);document.removeEventListener('keydown',S.key);S=null}
const CFG=[{G:8,sp:15,gate:'pic+word',tgt:'pic+word',rocks:.35},{G:10,sp:19,gate:'word',tgt:'pic',rocks:.5},{G:12,sp:23,gate:'pic',tgt:'audio',rocks:.65}];
function start(el,lv){const C=CFG[lv];const ws=SW.pool(Math.max(8,C.G),null,{});
  S={lv,C,ws,lane:1,objs:[],gates:0,ok:0,hearts:3,coins:0,t:0,next:1.2,sinceGate:2,last:performance.now(),cur:null};
  el.innerHTML=`<div class="rn-sky">${[8,38,70].map((x,i)=>`<span class="rn-cloud" style="left:${x}%;top:${10+i*15}%">☁️</span>`).join('')}</div>
   <div class="rn-lanes" id="lanes"><div class="rn-lane" style="top:0"></div><div class="rn-lane"></div><div class="rn-lane"></div></div>
   <div class="rn-hero" id="rh"><img src="${SW.hero('happy')}"></div><div class="rn-say" id="rsay"></div>
   <div class="rn-ctl"><button id="rU">▲</button><button id="rD">▼</button></div><div class="rn-go" id="rgo">READY?</div>`;
  const mv=d=>{if(!S)return;S.lane=Math.max(0,Math.min(2,S.lane+d));SW.sfx('tap');place()};
  $('#rU').onclick=()=>mv(-1);$('#rD').onclick=()=>mv(1);
  S.key=e=>{if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();mv(-1)}if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();mv(1)}};document.addEventListener('keydown',S.key);
  $('#lanes').onpointerdown=e=>{const R=$('#lanes').getBoundingClientRect();const y=(e.clientY-R.top)/R.height;S.lane=y<.33?0:y<.67?1:2;place()};
  let sy=null;el.ontouchstart=e=>{sy=e.touches[0].clientY};el.ontouchend=e=>{if(sy==null)return;const d=e.changedTouches[0].clientY-sy;if(Math.abs(d)>30)mv(d>0?1:-1);sy=null};
  place();hud();setTimeout(()=>{if(!S)return;$('#rgo').textContent='GO!';SW.sfx('coin');setTimeout(()=>{if(!S)return;$('#rgo').remove();S.last=performance.now();S.raf=requestAnimationFrame(loop)},600)},900)}
function laneY(l){const st=$('#stage');const lanes=$('#lanes');return lanes.offsetTop+lanes.offsetHeight*([.155,.5,.845][l])}
function place(){const h=$('#rh');if(h)h.style.top=laneY(S.lane)+'px'}
function hud(){$('#hud').innerHTML=`<span class="chip">🚩 ${Math.min(S.gates,S.C.G)}/${S.C.G}</span><span class="chip hearts">${'❤️'.repeat(S.hearts)}${'🤍'.repeat(3-S.hearts)}</span><span class="chip coins"><img class="stk" src="${PX.src('1fa99')}"> ${S.coins}</span>`}
function spawnGate(){const C=S.C;const w=S.ws[S.gates%S.ws.length];const others=shuffle(S.ws.filter(x=>x.w!==w.w)).slice(0,2);const set=shuffle([w,...others]);const el=$('#stage');
  set.forEach((x,l)=>{const d=document.createElement('div');d.className='rn-obj rn-gate';d.innerHTML=C.gate==='word'?`<b>${esc(x.w)}</b>`:C.gate==='pic'?SW.pic(x.img):SW.pic(x.img)+`<b>${esc(x.w)}</b>`;el.appendChild(d);S.objs.push({el:d,x:108,l,kind:'gate',ok:x===w,g:S.gates})});
  S.cur=w;$('#rsay').innerHTML=`<div class="bub">${C.tgt==='audio'?'🎧 Listen!':C.tgt==='pic'?SW.pic(w.img):SW.pic(w.img)+esc(w.w)}<button class="pb sm" id="rH">🔊</button></div>`;$('#rH').onclick=()=>SW.say(w.w);SW.say(w.w);S.gates++}
function spawnBits(){const el=$('#stage');const l=Math.random()*3|0;const rock=Math.random()<S.C.rocks;const d=document.createElement('div');d.className='rn-obj '+(rock?'rn-rock':'rn-coin');d.innerHTML=`<img class="stk" src="${PX.src(rock?pick(['1faa8','1fab5','1f335']):'1fa99')}">`;el.appendChild(d);S.objs.push({el:d,x:108,l,kind:rock?'rock':'coin'})}
function loop(now){if(!S)return;const dt=Math.min(.05,(now-S.last)/1000);S.last=now;S.t+=dt;const sp=S.C.sp/SW.st.gs;
  S.next-=dt;if(S.next<=0){const gateDue=!S.objs.some(o=>o.kind==='gate');if(gateDue&&S.gates<S.C.G&&S.sinceGate>1.6){spawnGate();S.sinceGate=0;S.next=1.6}else{spawnBits();S.next=.9+Math.random()*.8}}
  S.sinceGate=(S.sinceGate||0)+dt;
  const W=$('#stage').offsetWidth;
  for(const o of S.objs){o.x-=sp*dt;o.el.style.left=o.x+'%';o.el.style.top=laneY(o.l)+'px';
    if(!o.done&&o.x<=14&&o.x>=9){if(o.l===S.lane||o.kind==='gate'){if(o.kind==='coin'&&o.l===S.lane){o.done=1;o.el.remove();S.coins++;SW.sfx('coin');hud()}
        else if(o.kind==='rock'&&o.l===S.lane){o.done=1;hit()}
        else if(o.kind==='gate'){o.done=1;if(o.l===S.lane){o.el.classList.add(o.ok?'ok':'bad');if(o.ok){S.ok++;SW.good();SW.sfx('ok')}else{SW.bad();hit(true)}}else if(o.ok){o.el.classList.add('ok')}}}}}
  S.objs=S.objs.filter(o=>{if(o.x<-10){o.el.remove();return false}return true});
  // xong cổng cuối
  if(S.gates>=S.C.G&&!S.objs.some(o=>o.kind==='gate')){S.objs.forEach(o=>o.el.remove());end();return}
  // bỏ lỡ cổng đúng (đứng sai làn mà không chạm cổng nào): tính là sai
  S.raf=requestAnimationFrame(loop)}
function hit(gate){if(!S)return;S.hearts--;SW.sfx('hit');const h=$('#rh');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit');h.querySelector('img').src=SW.hero('sad');setTimeout(()=>{if(S)h.querySelector('img').src=SW.hero('happy')},900);hud();
  if(gate)SW.toast('Oh no, wrong gate! The word is <b>'+esc(S.cur.w)+'</b>',1800);
  if(S.hearts<=0){cancelAnimationFrame(S.raf);setTimeout(()=>{if(!S)return;SW.finish(0,`You got through ${S.ok} gates. Try again!`);stop()},600)}}
function end(){const r=S.ok/S.C.G;const st=r>=.9&&S.hearts>=2?3:r>=.7?2:1;SW.finish(st,`Finish! ${S.ok}/${S.C.G} gates · ${S.coins} xu 🏁`);stop()}
SW.GAMES.run={title:'Run & Jump',en:'RUN & JUMP',host:'fox',
 story:'You run on a 3-lane road! Listen to the word (or look at the picture) and tap <b>▲ ▼</b> (or the arrow keys, swipe, or tap a lane) to change lanes and <b>go through the right gate</b>. Dodge rocks and cactuses and collect lots of coins 💰!',
 levels:[{t:'Slow run',d:'Gates with pictures + words · 8 gates'},{t:'Fast run',d:'Gates with words, picture clues · 10 gates · more rocks'},{t:'Super fast',d:'Listen only · picture gates · 12 gates · very fast'}],
 start(el,lv){stop();SW.css('rn-css',css);start(el,lv)},stop};
})();
