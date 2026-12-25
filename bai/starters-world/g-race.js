/* 🎲 ĐƯỜNG ĐUA XÚC XẮC – cả lớp chia đội (hoặc em đấu với 2 bạn máy): gieo xúc xắc, đi trên đường đua, trả lời đúng mới được giữ chỗ */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.race{display:grid;grid-template-columns:1fr minmax(16em,22em);gap:.8em;padding:.8em;background:#d8f3dc;min-height:33em}
.rc-board{position:relative;background:#9bd667;border:5px solid var(--ink);border-radius:24px;aspect-ratio:16/10;width:100%;overflow:hidden}
.rc-sq{position:absolute;width:8.4%;aspect-ratio:1;transform:translate(-50%,-50%);border:3px solid var(--ink);border-radius:12px;background:#fff8e7;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.8rem;box-shadow:0 3px 0 var(--ink)}
.rc-sq.st{background:#ffd166}.rc-sq.lad{background:#bde0fe}.rc-sq.sl{background:#ffc8dd}.rc-sq.gift{background:#e2c2ff}.rc-sq.end{background:#ffd166;font-size:1.4rem}
.rc-sq i{font-style:normal;font-size:1.1rem}
.rc-tk{position:absolute;width:5%;transform:translate(-50%,-80%);transition:left .25s,top .25s;z-index:4;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))}
.rc-side{display:flex;flex-direction:column;gap:.6em}
.rc-pl{display:flex;align-items:center;gap:.4em;background:#fff;border:3px solid var(--ink);border-radius:14px;padding:.25em .5em}
.rc-pl img{width:2.4em}.rc-pl.on{background:#fff0b3;box-shadow:0 3px 0 var(--ink)}.rc-pl b{flex:1}
.rc-dice{font-size:4rem;line-height:1;background:#fff;border:4px solid var(--ink);border-radius:20px;width:1.4em;height:1.4em;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 0 var(--ink);margin:auto}
.rc-dice.roll{animation:roll .5s infinite}@keyframes roll{25%{transform:rotate(15deg)}75%{transform:rotate(-15deg)}}
.rc-q{background:#fff;border:4px solid var(--ink);border-radius:18px;padding:.6em;box-shadow:0 4px 0 var(--ink)}
.rc-q .qq{display:flex;align-items:center;gap:.5em;justify-content:center;font-size:1.3rem;margin-bottom:.5em}.rc-q .qq img{width:3.2em}
@media(max-width:820px){.stage.race{grid-template-columns:1fr}}
`;
const DICE=['⚀','⚁','⚂','⚃','⚄','⚅'];
let S=null;
function stop(){if(!S)return;S.dead=true;S=null}
const CFG=[{N:20,q:'p2w'},{N:26,q:'mix'},{N:30,q:'listen'}];
function path(N){const out=[];const rows=N<=20?3:N<=26?3:4;const per=Math.ceil(N/rows);for(let i=0;i<N;i++){const r=Math.floor(i/per),c=i%per;const cc=r%2?per-1-c:c;out.push([7+cc*(86/(per-1)),88-r*(76/(rows-1))])}return out}
function start(el,lv){const C=CFG[lv];const ws=SW.pool(12);
  const ro=(window.PU_ROSTER||[]).filter(Boolean);let names;
  if(window.PU_MODE==='group'&&ro.length>=2){const k=Math.min(4,ro.length);const teams=Array.from({length:k},()=>[]);shuffle(ro).forEach((n,i)=>teams[i%k].push(n));names=teams.map((t,i)=>({n:'Team '+(i+1),sub:t.join(', '),bot:0}))}
  else names=[{n:(window.PU_STUDENT||'You'),bot:0},{n:'Frog',bot:1},{n:'Bunny',bot:1}];
  const looks=[SW.st.hero,'frog','bunny','fox'];
  const P=path(C.N);const types=P.map((_,i)=>i===0?'st':i===C.N-1?'end':i%7===3?'lad':i%9===5?'sl':i%11===8?'gift':'');
  S={lv,C,ws,P,types,pl:names.map((x,i)=>Object.assign(x,{pos:0,look:looks[i]||'apple'})),cur:0,busy:false};
  el.innerHTML=`<div class="rc-board" id="bd"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#c99a5b" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" vector-effect="none"/><polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#f1d8a6" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>${P.map(([x,y],i)=>`<div class="rc-sq ${types[i]}" style="left:${x}%;top:${y}%">${types[i]==='st'?'GO':types[i]==='end'?'🏁':types[i]==='lad'?'<i>🚀</i>':types[i]==='sl'?'<i>🍌</i>':types[i]==='gift'?'<i>🎁</i>':i+1}</div>`).join('')}
    ${S.pl.map((p,i)=>`<img class="rc-tk" id="tk${i}" src="${PX.cast(p.look,'happy')}">`).join('')}</div>
   <div class="rc-side"><div id="rcP"></div><div class="rc-dice" id="dice">🎲</div><button class="pb go" id="roll" style="font-size:1.2rem;justify-content:center">🎲 Roll the dice</button><div id="rcQ"></div>
    <p class="note">🚀 go 3 more · 🍌 slide back 3 · 🎁 surprise. On a normal square, answer a question: wrong means go back 2.</p></div>`;
  $('#roll').onclick=roll;vP();S.pl.forEach((_,i)=>tok(i))}
function hud(){$('#hud').innerHTML=`<span class="chip">🏁 ${S.C.N} squares</span><span class="chip">Turn: ${esc(S.pl[S.cur].n)}</span>`}
function vP(){hud();$('#rcP').innerHTML=S.pl.map((p,i)=>`<div class="rc-pl ${i===S.cur?'on':''}"><img src="${PX.cast(p.look,'happy')}"><b>${esc(p.n)}${p.sub?`<br><small class="note">${esc(p.sub)}</small>`:''}</b><span>square ${p.pos+1}</span></div>`).join('')}
function tok(i){const p=S.pl[i];const [x,y]=S.P[p.pos];const t=$('#tk'+i);t.style.left=(x+(i-1)*1.6)+'%';t.style.top=y+'%'}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function walk(i,n){const p=S.pl[i];const d=n>0?1:-1;for(let k=0;k<Math.abs(n);k++){p.pos=Math.max(0,Math.min(S.C.N-1,p.pos+d));tok(i);SW.sfx('step');await wait(260);if(!S)return}vP()}
async function roll(){if(!S||S.busy)return;const p=S.pl[S.cur];if(p.bot)return;doRoll()}
async function doRoll(){S.busy=true;const d=$('#dice');d.classList.add('roll');for(let k=0;k<8;k++){d.textContent=pick(DICE);SW.sfx('tick');await wait(70)}const n=1+(Math.random()*6|0);d.textContent=DICE[n-1];d.classList.remove('roll');if(!S)return;
  await walk(S.cur,n);if(!S)return;const p=S.pl[S.cur];if(p.pos>=S.C.N-1)return win(p);
  const ty=S.types[p.pos];
  if(ty==='lad'){SW.sfx('jump');SW.toast('🚀 Rocket! Go 3 more');await walk(S.cur,3)}
  else if(ty==='sl'){SW.sfx('boing');SW.toast('🍌 Banana skin! Go back 3');await walk(S.cur,-3)}
  else if(ty==='gift'){const g=pick([2,1,-1]);SW.sfx('coin');SW.toast(g>0?`🎁 Present! Go ${g} squares`:'🎁 Oops, the present is… go back 1 😜');await walk(S.cur,g)}
  else{const ok=await quiz(p);if(!S)return;if(!ok){SW.toast('Wrong! Go back 2!');await walk(S.cur,-2)}}
  if(!S)return;if(p.pos>=S.C.N-1)return win(p);
  S.cur=(S.cur+1)%S.pl.length;vP();S.busy=false;if(window.PU_MODE==='group')SW.nextTurn&&SW.nextTurn(true);
  if(S.pl[S.cur].bot){await wait(700);if(S)doRoll()}}
function quiz(p){return new Promise(res=>{const C=S.C;const w=pick(S.ws);const o=shuffle([w,...shuffle(S.ws.filter(x=>x!==w)).slice(0,3)]);
  const kind=C.q==='mix'?pick(['p2w','w2p','miss']):C.q==='listen'?pick(['listen','listen','miss']):'p2w';
  let q='',opt;
  if(kind==='p2w'){q=SW.pic(w.img)+' <b>?</b>';opt=x=>`<b>${esc(x.w)}</b>`}
  else if(kind==='w2p'){q=`<b>${esc(w.w)}</b>`;opt=x=>SW.pic(x.img)}
  else if(kind==='listen'){q='🎧 <button class="pb sm" data-h>🔊 Listen</button>';opt=x=>SW.pic(x.img)}
  else{const s=w.w;const i=Math.random()*s.length|0;q=SW.pic(w.img)+`<b style="letter-spacing:.15em">${esc(s.slice(0,i))}_${esc(s.slice(i+1))}</b>`;const ch=s[i];const ls=shuffle([ch,...shuffle('aeioubcdmnrst'.split('').filter(c=>c!==ch)).slice(0,3)]);
    $('#rcQ').innerHTML=`<div class="rc-q"><div class="qq">${q}</div><div class="opts">${ls.map(c=>`<button class="opt" data-l="${c}">${c}</button>`).join('')}</div></div>`;
    if(p.bot)return botAns(()=>Math.random()<.7?ch:pick(ls),'l',ch,res,w);
    $('#rcQ').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;fin(b.dataset.l===ch,b,res,w)};return}
  $('#rcQ').innerHTML=`<div class="rc-q"><div class="qq">${q}</div><div class="opts">${o.map((x,i)=>`<button class="opt" data-o="${i}">${opt(x)}</button>`).join('')}</div></div>`;
  if(kind==='listen'||kind==='w2p')SW.say(w.w);
  if(p.bot)return botAns(()=>Math.random()<.7?o.indexOf(w):Math.random()*4|0,'o',o.indexOf(w),res,w);
  $('#rcQ').onclick=e=>{if(e.target.closest('[data-h]')){SW.say(w.w);return}const b=e.target.closest('[data-o]');if(!b)return;fin(o[+b.dataset.o]===w,b,res,w)}})}
function botAns(f,k,right,res,w){setTimeout(()=>{if(!S)return;const a=f();const b=$(`#rcQ [data-${k}="${a}"]`);fin(String(a)===String(right),b,res,w,true)},1300)}
function fin(ok,b,res,w,bot){$('#rcQ').onclick=null;if(b)b.classList.add(ok?'ok':'bad');if(ok){SW.sfx('ok');if(!bot)SW.good()}else{SW.sfx('no');if(!bot)SW.bad()}SW.say(w.w);setTimeout(()=>{if(!S)return;$('#rcQ').innerHTML='';res(ok)},1100)}
function win(p){SW.confetti(80);const me=!p.bot;SW.finish(me?3:1,me?`🏆 ${esc(p.n)} finished first!`:`${esc(p.n)} won! Catch up next time 💪`);stop()}
SW.GAMES.race={title:'Dice Race',en:'DICE RACE',host:'fox',
 story:'A race board game for the whole class! With a class list, the class is split into up to 4 teams; playing alone, you race 2 computer players. Roll the dice 🎲, and on each square <b>answer a vocabulary question</b>; wrong means go back 2. Watch for rockets 🚀, banana skins 🍌 and presents 🎁!',
 levels:[{t:'Short track',d:'20 squares · look and choose the word'},{t:'Medium track',d:'26 squares · picture ↔ word, missing letters'},{t:'Long track',d:'30 squares · listen and choose, missing letters'}],
 start(el,lv){stop();SW.css('rc-css',css);start(el,lv)},stop};
})();
