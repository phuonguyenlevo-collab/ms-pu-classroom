/* 🎣 CÂU CÁ – lưỡi câu đung đưa trên thuyền, canh đúng lúc bấm “Thả câu” để câu con cá mang đúng từ */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.fish{position:relative;overflow:hidden;min-height:32em;background:linear-gradient(#bde0fe 0 18%,#48b5e8 18%,#1f7fc2 100%);user-select:none}
.fs-boat{position:absolute;top:2%;width:9em;transform:translateX(-50%);z-index:4}
.fs-boat .bt{font-size:4.2rem;line-height:1}.fs-boat img{width:3.6em;position:absolute;left:2.2em;top:-1.8em}
.fs-line{position:absolute;width:3px;background:#333;z-index:3;transform:translateX(-50%)}
.fs-hook{position:absolute;font-size:1.6rem;z-index:3;transform:translate(-50%,-20%)}
.fs-f{position:absolute;display:flex;align-items:center;gap:.1em;z-index:2;transform:translate(-50%,-50%)}
.fs-f .fb{font-size:3.4rem;line-height:1}.fs-f.l .fb{transform:scaleX(-1)}
.fs-f .card{background:#fff;border:3px solid var(--ink);border-radius:14px;padding:.1em .4em;display:flex;align-items:center;gap:.2em;font-weight:900;font-size:1.05rem;box-shadow:0 3px 0 rgba(0,0,0,.3)}
.fs-f .card img{width:2.3em}
.fs-f.caught{transition:top .7s ease-in;z-index:5}
.fs-tgt{position:absolute;right:1em;top:1em;z-index:6;display:flex;align-items:center;gap:.4em}.fs-tgt .bub{font-size:1.25rem;display:flex;align-items:center;gap:.4em}.fs-tgt img{width:2.6em}
.fs-btn{position:absolute;left:50%;bottom:1em;transform:translateX(-50%);z-index:6;font-size:1.4rem!important;padding:.5em 1.6em!important}
.fs-weed{position:absolute;bottom:0;font-size:2.6rem;z-index:1}
.bubl{position:absolute;bottom:0;width:10px;height:10px;border:2px solid #fff;border-radius:50%;animation:bubu 4s linear infinite;opacity:.7}@keyframes bubu{to{transform:translateY(-30em);opacity:0}}
`;
const FISH=['🐟','🐠','🐡','🐟','🐠'];
let S=null;
function stop(){if(!S)return;S.dead=true;cancelAnimationFrame(S.raf);document.removeEventListener('keydown',S.key);S.tm&&S.tm.stop();S=null}
const CFG=[{R:6,n:4,card:'pic',tgt:'pic+word',sp:7,t:90},{R:8,n:5,card:'pic',tgt:'word',sp:10,t:100},{R:10,n:5,card:'word',tgt:'audio',sp:13,t:110}];
function start(el,lv){const C=CFG[lv];const ws=SW.pool(Math.max(8,C.n+3));S={lv,C,ws,r:0,ok:0,miss:0,hx:50,hd:1,drop:0,depth:0,fish:[],last:performance.now()};
  el.innerHTML=`<div class="fs-boat" id="boat"><span class="bt">🛶</span><img src="${SW.hero('happy')}"></div><div class="fs-line" id="ln"></div><div class="fs-hook" id="hk">🪝</div>
   ${[8,30,62,88].map(x=>`<span class="fs-weed" style="left:${x}%">🌿</span>`).join('')}${[15,45,75].map((x,i)=>`<i class="bubl" style="left:${x}%;animation-delay:${i*1.3}s"></i>`).join('')}
   <div class="fs-tgt" id="tg"></div><button class="pb go fs-btn" id="drop">🎣 Cast</button>`;
  $('#drop').onclick=drop;S.key=e=>{if(e.code==='Space'){e.preventDefault();drop()}};document.addEventListener('keydown',S.key);
  S.tm=SW.timer(C.t,l=>{const t=$('#fsT');if(t)t.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;end()});
  round();S.raf=requestAnimationFrame(loop)}
function hud(){$('#hud').innerHTML=`<span class="chip">🐟 ${S.ok}/${S.C.R}</span><span class="chip">✘ ${S.miss}</span><span class="chip" id="fsT">⏱</span>`}
function round(){const C=S.C;hud();S.fish.forEach(f=>f.el.remove());const tgt=S.ws[S.r%S.ws.length];const set=shuffle([tgt,...shuffle(S.ws.filter(x=>x!==tgt)).slice(0,C.n-1)]);S.tgt=tgt;
  const st=$('#stage');S.fish=set.map((w,i)=>{const d=document.createElement('div');const dir=Math.random()<.5?1:-1;d.className='fs-f '+(dir<0?'l':'');d.innerHTML=`<span class="fb">${FISH[i%FISH.length]}</span><span class="card">${C.card==='word'?esc(w.w):SW.pic(w.img)}</span>`;st.appendChild(d);
    return{el:d,w,x:Math.random()*90+5,y:34+i*(56/C.n),dir,sp:(C.sp*(.7+Math.random()*.6))/SW.st.gs}});
  $('#tg').innerHTML=`<div class="bub">Catch: ${C.tgt==='audio'?'🎧':C.tgt==='word'?`<b>${esc(tgt.w)}</b>`:SW.pic(tgt.img)+`<b>${esc(tgt.w)}</b>`}<button class="pb sm" id="fsH">🔊</button></div>`;$('#fsH').onclick=()=>SW.say(S.tgt.w);SW.say(tgt.w)}
function drop(){if(!S||S.drop)return;S.drop=1;SW.sfx('whoosh')}
function loop(now){if(!S)return;const dt=Math.min(.05,(now-S.last)/1000);S.last=now;const st=$('#stage');const H=st.offsetHeight;
  if(!S.drop){S.hx+=S.hd*18*dt/SW.st.gs;if(S.hx>92){S.hx=92;S.hd=-1}if(S.hx<8){S.hx=8;S.hd=1}}
  else if(S.drop===1){S.depth+=H*.75*dt;if(S.depth>H*.82)S.drop=2}
  else if(S.drop===2){S.depth-=H*1.1*dt;if(S.depth<=0){S.depth=0;S.drop=0}}
  const top=H*.13;$('#boat').style.left=S.hx+'%';$('#ln').style.left=S.hx+'%';$('#ln').style.top=top+'px';$('#ln').style.height=(S.depth+10)+'px';const hk=$('#hk');hk.style.left=S.hx+'%';hk.style.top=(top+S.depth)+'px';
  for(const f of S.fish){if(f.caught){f.el.style.left=S.hx+'%';f.el.style.top=(top+S.depth+30)+'px';continue}f.x+=f.dir*f.sp*dt;if(f.x>95){f.dir=-1;f.el.classList.add('l')}if(f.x<5){f.dir=1;f.el.classList.remove('l')}f.el.style.left=f.x+'%';f.el.style.top=f.y+'%'}
  if(S.drop===1){const hr=hk.getBoundingClientRect();for(const f of S.fish){const r=f.el.getBoundingClientRect();if(hr.left<r.right&&hr.right>r.left&&hr.bottom>r.top+8&&hr.top<r.bottom-8){catchF(f);break}}}
  S.raf=requestAnimationFrame(loop)}
function catchF(f){S.drop=2;if(f.w===S.tgt){f.caught=1;S.ok++;SW.good();SW.sfx('ok');SW.say(f.w.w);setTimeout(()=>{if(!S)return;f.el.remove();S.fish=S.fish.filter(x=>x!==f);S.r++;if(S.ok>=S.C.R){end();return}round()},1100)}
  else{S.miss++;SW.bad();SW.sfx('splash');f.dir*=-1;f.sp*=1.6;hud();SW.toast(`Oops, that fish is <b>${esc(f.w.w)}</b>! It swam away 💦`,1800)}}
function end(){const st=S.ok>=S.C.R&&S.miss<=1?3:S.ok>=S.C.R*.7?2:S.ok>0?1:0;SW.finish(st,`You caught ${S.ok} fish with the right word! 🎣`,`<p>Wrong catches: ${S.miss}</p>`);stop()}
SW.GAMES.fish={title:'Fishing Pier',en:'FISHING',host:'penguin',
 story:'You go fishing in a boat! The hook swings by itself. Look at (or listen to) the word, wait for the right moment and tap <b>🎣 Cast</b> (or the space bar) to catch the fish with <b>the right word</b>.',
 levels:[{t:'Calm pond',d:'Pictures + words · slow fish · catch 6'},{t:'Blue sea',d:'Words to find, fish show pictures · faster · 8 fish'},{t:'Deep ocean',d:'Listen only · fish show words · very fast · 10 fish'}],
 start(el,lv){stop();SW.css('fs-css',css);start(el,lv)},stop};
})();
