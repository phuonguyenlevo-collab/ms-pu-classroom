/* 👸 GIẢI CỨU CÔNG CHÚA – leo tháp, mỗi tầng 1 ổ khoá chữ: xoay bánh xe chữ cái cho đúng từ để mở cửa; rồng thổi lửa đếm giờ */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const css=`
.stage.princess{display:grid;grid-template-columns:minmax(12em,17em) 1fr;background:linear-gradient(#c8b6ff,#ffd6e8 60%,#b5e48c 60%);min-height:34em}
.pr-tower{position:relative;display:flex;flex-direction:column-reverse;align-items:center;padding:1em .5em 0}
.pr-roof{width:0;height:0;border-left:6.5em solid transparent;border-right:6.5em solid transparent;border-bottom:5em solid #ff6b8b;filter:drop-shadow(0 -4px 0 var(--ink));position:relative}
.pr-roof:after{content:'🚩';position:absolute;top:-6.4em;left:-.5em;font-size:1.6rem}
.pr-fl{width:11em;height:4.6em;background:#efe3d3;border:4px solid var(--ink);border-bottom:0;position:relative;display:flex;align-items:center;justify-content:center;gap:.4em;background-image:linear-gradient(90deg,transparent 48%,#d6c6b0 48% 52%,transparent 52%),linear-gradient(transparent 48%,#d6c6b0 48% 52%,transparent 52%);background-size:2.2em 2.3em}
.pr-fl:last-child{border-bottom:4px solid var(--ink)}
.pr-fl .dr{width:2.4em;height:3.4em;background:#a0522d;border:3px solid var(--ink);border-radius:1.2em 1.2em 0 0;align-self:flex-end;display:flex;align-items:center;justify-content:center;font-size:1.1rem}
.pr-fl.open .dr{background:#3a2416}.pr-fl.open .dr:after{content:'✨'}
.pr-fl .n{position:absolute;left:.3em;top:.2em;font-size:.75rem;opacity:.6}
.pr-fl.top{background:#ffe0ef}
.pr-hero{position:absolute;width:3.6em;transition:bottom .8s cubic-bezier(.3,1.4,.6,1);left:calc(50% + 2.6em);z-index:3}
.pr-dragon{position:absolute;top:.4em;right:-1.2em;width:5em;animation:bob 1.6s infinite}
.pr-fire{position:absolute;top:2.6em;right:3em;font-size:1.6rem;opacity:0}.pr-fire.on{animation:fire .8s}@keyframes fire{40%{opacity:1;transform:translateX(-30px) scale(1.4)}100%{opacity:0;transform:translateX(-60px)}}
.pr-main{padding:1em;display:flex;flex-direction:column;align-items:center;gap:.8em}
.pr-clue{background:#fff;border:4px solid var(--ink);border-radius:20px;box-shadow:0 4px 0 var(--ink);padding:.5em 1em;display:flex;align-items:center;gap:.7em;font-size:1.2rem}
.pr-clue img{width:3.6em}
.lock{background:linear-gradient(#ffd166,#f4a259);border:5px solid var(--ink);border-radius:26px;box-shadow:0 6px 0 var(--ink);padding:1em 1.2em;display:flex;gap:.5em;position:relative}
.lock:before{content:'';position:absolute;top:-2.6em;left:50%;transform:translateX(-50%);width:5em;height:3.4em;border:9px solid #8d99ae;border-bottom:0;border-radius:3em 3em 0 0;z-index:-1}
.lock.open:before{top:-3.6em;left:60%}
.wh{display:flex;flex-direction:column;align-items:center;gap:.2em}
.wh button{border:3px solid var(--ink);background:#fff;border-radius:10px;width:2.6em;font-size:.9rem;line-height:1.2}
.wh .ch{width:2.3em;height:2.6em;background:#fff;border:4px solid var(--ink);border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2';font-size:2rem;font-weight:800;box-shadow:inset 0 -6px 0 #eee}
.wh.fix .ch{background:#e8f7df}.wh.fix button{visibility:hidden}.wh.bad .ch{background:#ffc9c9;animation:shake .4s}.wh.good .ch{background:#b9f0a3}
.pr-bar{width:min(26em,90%);height:1em;border:3px solid var(--ink);border-radius:9px;background:#fff;overflow:hidden}.pr-bar i{display:block;height:100%;background:linear-gradient(90deg,#ff9f1c,#e63946)}
.pr-win{display:flex;align-items:flex-end;gap:1em}.pr-win img{width:7em}
@media(max-width:760px){.stage.princess{grid-template-columns:1fr}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const CFG=[{F:3,show:'pic+word',hide:.5,ch:3,t:0},{F:4,show:'pic',hide:1,ch:4,t:0},{F:5,show:'audio',hide:1,ch:4,t:45}];
const ABC='abcdefghijklmnopqrstuvwxyz';
function start(el,lv){const C=CFG[lv];const ws=SW.pool(C.F,x=>/^[a-z]{3,8}$/i.test(x.w),{single:1});
  S={lv,C,ws,f:0,miss:0};
  el.innerHTML=`<div class="pr-tower" id="tw">${ws.map((w,i)=>`<div class="pr-fl" data-f="${i}"><span class="n">${i+1}F</span><span class="dr">🔒</span></div>`).join('')}<div class="pr-fl top"><img class="stk" src="${PX.src('1f478')}" style="width:3em" id="prin"><span class="dr">🔒</span></div><div class="pr-roof"></div>
    <img class="pr-hero" id="phero" src="${SW.hero('happy')}"><img class="stk pr-dragon" src="${PX.src('1f409')}"><span class="pr-fire" id="fire">🔥</span></div>
   <div class="pr-main" id="pm"></div>`;
  (async()=>{await SW.say(LN.p_help,'h');floor()})()}
function hud(){$('#hud').innerHTML=`<span class="chip">🏰 Tầng ${S.f+1}/${S.ws.length}</span><span class="chip">✘ ${S.miss}</span>`}
function heroAt(i){const fl=$$('.pr-fl')[i];if(!fl)return;const T=$('#tw').getBoundingClientRect(),R=fl.getBoundingClientRect();$('#phero').style.bottom=(T.bottom-R.bottom+4)+'px'}
function floor(){if(!S)return;hud();heroAt(S.f);const w=S.ws[S.f];const L=w.w.toLowerCase().split('');const C=S.C;
  const fixN=C.hide<1?Math.floor(L.length*(1-C.hide)):0;const fix=new Set(shuffle(L.map((_,i)=>i)).slice(0,fixN));
  S.wh=L.map((c,i)=>{if(fix.has(i))return{c,opts:[c],k:0,fix:1};const opts=shuffle([c,...shuffle(ABC.split('').filter(x=>x!==c)).slice(0,C.ch-1)]);let k=Math.random()*opts.length|0;if(opts[k]===c)k=(k+1)%opts.length;return{c,opts,k}});
  $('#pm').innerHTML=`<div class="pr-clue">${C.show==='audio'?'<span style="font-size:2em">🎧</span>':SW.pic(w.img)}<span>${C.show==='pic+word'?`Khoá tầng ${S.f+1}: <b>${esc(w.vi||'')}</b>`:'Xoay các bánh xe cho đúng từ!'}</span><button class="pb sm" id="prH">🔊</button></div>
   <div class="lock" id="lock">${S.wh.map((x,i)=>`<div class="wh ${x.fix?'fix':''}" data-i="${i}"><button data-u="${i}">▲</button><div class="ch">${x.opts[x.k]}</div><button data-d="${i}">▼</button></div>`).join('')}</div>
   <button class="pb go" id="prOpen" style="font-size:1.2rem">🔑 Mở khoá</button>${C.t?'<div class="pr-bar"><i id="prB" style="width:100%"></i></div>':''}
   <p class="note">Bấm ▲▼ để đổi chữ cái. ${C.show!=='audio'?'Nhìn hình đoán từ.':'Nghe kỹ rồi ghép từ.'}</p>`;
  $('#prH').onclick=()=>SW.say(w.w);SW.say(w.w);
  $('#lock').onclick=e=>{const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');const b=u||d;if(!b)return;const x=S.wh[+(b.dataset.u||b.dataset.d)];x.k=(x.k+(u?1:x.opts.length-1))%x.opts.length;SW.sfx('tick');const wh=b.closest('.wh');wh.classList.remove('bad','good');wh.querySelector('.ch').textContent=x.opts[x.k]};
  $('#prOpen').onclick=check;
  if(C.t){S.tm&&S.tm.stop();S.tm=SW.timer(C.t,(l,T)=>{const b=$('#prB');if(b)b.style.width=(l/T*100)+'%'},()=>{if(!S)return;burn()})}}
function burn(){SW.sfx('hit');$('#fire').classList.remove('on');void $('#fire').offsetWidth;$('#fire').classList.add('on');S.miss++;hud();SW.toast('🔥 Rồng thổi lửa! Từ đúng là <b>'+esc(S.ws[S.f].w)+'</b>. Làm lại tầng này nhé!',2600);setTimeout(()=>{if(S)floor()},1600)}
function check(){if(!S)return;let ok=true;$$('#lock .wh').forEach((el,i)=>{const x=S.wh[i];const g=x.opts[x.k]===x.c;el.classList.toggle('bad',!g);el.classList.toggle('good',g);if(!g)ok=false});
  if(!ok){S.miss++;SW.bad();SW.sfx('no');hud();if(S.miss%2===0){$('#fire').classList.remove('on');void $('#fire').offsetWidth;$('#fire').classList.add('on')}return}
  S.tm&&S.tm.stop();SW.good();SW.sfx('door');$('#lock').classList.add('open');$$('.pr-fl')[S.f].classList.add('open');$$('.pr-fl')[S.f].querySelector('.dr').textContent='';SW.say(S.ws[S.f].w);
  setTimeout(()=>{if(!S)return;S.f++;if(S.f>=S.ws.length)win();else floor()},1100)}
async function win(){heroAt(S.ws.length);$$('.pr-fl.top .dr')[0].textContent='';SW.sfx('win');SW.confetti(70);
  $('#pm').innerHTML=`<div class="pr-win"><img src="${SW.hero('happy')}"><img class="stk" src="${PX.src('1f478')}" style="width:6em"></div><div class="bub">${esc(LN.p_thanks)}</div>`;
  await SW.say(LN.p_thanks,'b');if(!S)return;const st=S.miss<=1?3:S.miss<=4?2:1;SW.finish(st,'Em đã giải cứu công chúa! 👸✨',`<p>Số lần sai: ${S.miss}</p>`);stop()}
SW.GAMES.princess={title:'Giải cứu công chúa',en:'RESCUE THE PRINCESS',host:'peach',
 story:'Công chúa bị rồng nhốt trên đỉnh tháp! Mỗi tầng có 1 cánh cửa khoá bằng <b>ổ khoá chữ</b>. Em nhìn hình (hoặc nghe), xoay các bánh xe chữ cái cho đúng từ để mở cửa và leo lên. Cẩn thận rồng thổi lửa 🔥!',
 levels:[{t:'Tháp 3 tầng',d:'Có hình + nghĩa tiếng Việt · một nửa chữ cái đã mở sẵn'},{t:'Tháp 4 tầng',d:'Chỉ có hình · xoay hết các chữ cái'},{t:'Tháp 5 tầng có rồng',d:'Chỉ nghe · mỗi tầng 45 giây trước khi rồng thổi lửa'}],
 start(el,lv){stop();SW.css('pr-css',css);start(el,lv)},stop};
})();
