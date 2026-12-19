/* 🍔 NHÀ HÀNG CỦA MS.UYÊN – HS làm bồi bàn (L1–L3) rồi làm khách gọi món (L4) */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const CAST=['pinky','cap','straw','cat','graycat','bee','frog','flower','mush','santa','bunny','bear','grandpa','grandma','princess','beanie','bow'];
const VO={pinky:'h',cap:'g',straw:'g',cat:'b',graycat:'g',bee:'b',frog:'g',flower:'h',mush:'b',santa:'g',bunny:'b',bear:'g',grandpa:'g',grandma:'h',princess:'b',beanie:'g',bow:'h'};
const L=SW_LINES;
const css=`
.stage.restaurant{background:#f3d9a4;background-image:linear-gradient(45deg,#e9c88a 25%,transparent 25%,transparent 75%,#e9c88a 75%),linear-gradient(45deg,#e9c88a 25%,transparent 25%,transparent 75%,#e9c88a 75%);background-size:48px 48px;background-position:0 0,24px 24px;display:flex;flex-direction:column}
.rs-wall{background:#ffe3c2;background-size:auto;border-bottom:6px solid var(--ink);padding:.6em .8em .2em;background-image:linear-gradient(#e76f51 0 14px,#fff 14px 18px,transparent 18px),repeating-linear-gradient(90deg,#ffe3c2 0 26px,#ffd3a8 26px 52px);position:relative}
.rs-name{position:absolute;right:1em;top:.25em;font-family:'Press Start 2P',monospace;font-size:.7rem;background:#e63946;color:#fff;padding:.4em .6em;border:3px solid var(--ink);border-radius:4px;box-shadow:3px 3px 0 var(--ink)}
.rs-tables{display:flex;justify-content:space-around;gap:1em;min-height:13em;align-items:flex-end;padding-top:1.4em}
.rs-seat{flex:1;max-width:17em;display:flex;flex-direction:column;align-items:center;cursor:pointer;position:relative}
.rs-seat.empty{opacity:.35;cursor:default}
.rs-seat .bubble{min-height:3.2em;display:flex;align-items:center;gap:.3em;flex-wrap:wrap;justify-content:center;font-size:1rem;text-align:center;max-width:16em;margin-bottom:.4em}
.rs-seat .bubble:after{content:'';position:absolute;bottom:-12px;left:50%;border:8px solid transparent;border-top:10px solid var(--ink);transform:translateX(-50%)}
.rs-seat .bubble img{width:2.2em}.rs-seat .bubble .pxg{width:3.6em}
.rs-seat .bubble .qn{font-size:1.3em;color:#e63946}
.rs-cust{width:6.5em;transition:transform .3s}
.rs-seat.in .rs-cust{animation:walkin .6s}@keyframes walkin{from{transform:translateX(-120%)}}
.rs-table{width:9em;height:1.6em;background:#a0522d;border:4px solid var(--ink);border-radius:4px;margin-top:-1.2em;box-shadow:0 6px 0 #6b3a1e;display:flex;justify-content:center;gap:.2em;align-items:flex-end}
.rs-table img{width:1.8em;margin-top:-1.4em}
.rs-seat .bar{width:8em;margin-top:.7em}
.rs-seat:hover:not(.empty) .rs-cust{transform:scale(1.05)}
.rs-mid{display:flex;align-items:center;gap:1em;padding:.6em 1em;flex-wrap:wrap}
.rs-waiter{width:5.5em}
.rs-tray{flex:1;min-height:4.6em;background:#d4d7e0;border:4px solid var(--ink);border-radius:50px;display:flex;align-items:center;gap:.4em;padding:.3em 1em;box-shadow:0 5px 0 #9aa0b0;flex-wrap:wrap}
.rs-tray .ti{display:flex;align-items:center;gap:.1em;background:#fff;border:3px solid var(--ink);border-radius:8px;padding:.1em .3em;cursor:pointer}
.rs-tray .ti img{width:2.6em}.rs-tray .ti b{font-size:1.2em;color:#e63946}
.rs-tray .hint{opacity:.6;font-weight:700}
.rs-info{display:flex;flex-direction:column;gap:.3em}
.rs-counter{margin-top:auto;background:#b5651d;border-top:6px solid var(--ink);padding:.7em;display:grid;grid-template-columns:repeat(auto-fill,minmax(6.4em,1fr));gap:.5em;background-image:linear-gradient(#c97b38 0 10px,transparent 10px)}
.dish{background:#fff8e7;border:3px solid var(--ink);border-radius:10px;box-shadow:3px 3px 0 var(--ink);padding:.3em;display:flex;flex-direction:column;align-items:center;gap:.1em;position:relative}
.dish img.px{width:2.9em}.dish .pxg{width:3em}.dish b{font-size:.95rem}.dish:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink)}
.dish .price{position:absolute;top:-.5em;right:-.4em;background:var(--gold);border:2px solid var(--ink);border-radius:999px;padding:0 .35em;font-size:.8rem}
.dish.bwr:after{content:'mượn';position:absolute;top:.2em;left:.2em;font-size:.6rem;background:#ddd;border-radius:4px;padding:0 .2em}
.coins{display:inline-flex;align-items:center;gap:.2em}.coins img{width:1.6em}
.heart-up{position:absolute;left:50%;top:20%;font-size:2em;animation:up 1s forwards;pointer-events:none}@keyframes up{to{transform:translateY(-60px);opacity:0}}
/* level 4 – em là khách */
.c4{display:grid;grid-template-columns:minmax(16em,1fr) 1.4fr;gap:1em;padding:1em;flex:1}
.menuboard{background:#2f4f3a;border:5px solid #7a4a22;border-radius:8px;box-shadow:inset 0 0 0 3px #1d3326,5px 5px 0 var(--ink);color:#fff;padding:.8em}
.menuboard h3{font-family:'Press Start 2P',monospace;font-size:.85rem;color:#ffe066;margin:.2em 0 .6em;text-align:center}
.menuboard .mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.6em,1fr));gap:.45em}
.menuboard .dish{color:var(--ink)}
.c4 .scene{display:flex;flex-direction:column;gap:.7em}
.c4 .talk{display:flex;align-items:flex-end;gap:.8em}.c4 .talk img{width:6em}.c4 .talk .bubble{flex:1;font-size:1.1rem}
.mission{background:#fff;border:4px dashed var(--ink);border-radius:10px;padding:.6em .8em}
.mission .need{display:flex;gap:.6em;flex-wrap:wrap;margin-top:.3em}.mission .need span{border:2px solid var(--ink);border-radius:6px;padding:.1em .4em;background:#eee}.mission .need span.ok{background:#b8f0a8}
.build{background:#fff8e7;border:4px solid var(--ink);border-radius:10px;padding:.6em;box-shadow:4px 4px 0 var(--ink)}
.build .line{min-height:2.6em;border-bottom:3px dashed var(--ink);display:flex;flex-wrap:wrap;gap:.3em;align-items:center;padding:.2em;font-size:1.15rem}
.build .line span{background:#d9f7c9;border:2px solid var(--ink);border-radius:6px;padding:.05em .4em}
.tiles{display:flex;flex-wrap:wrap;gap:.4em;margin-top:.6em}.tile{background:#fff;border:3px solid var(--ink);border-radius:8px;box-shadow:2px 2px 0 var(--ink);padding:.25em .6em;font-size:1.15rem;font-weight:800}.tile.used{visibility:hidden}
.cart{background:#fff;border:4px solid var(--ink);border-radius:10px;padding:.5em .7em;display:flex;align-items:center;gap:.5em;flex-wrap:wrap;min-height:4em}
.cart img{width:2.6em}.cart .tot{margin-left:auto;font-size:1.2rem}
.wallet{display:flex;gap:.5em;flex-wrap:wrap;align-items:center}.coin{width:3.4em;height:3.4em;border-radius:50%;background:#ffca3a;border:4px solid var(--ink);box-shadow:inset -4px -4px 0 #e0a100,3px 3px 0 var(--ink);font-family:'Press Start 2P',monospace;font-size:.7rem;display:flex;align-items:center;justify-content:center}
.coin.note{border-radius:6px;width:4.6em;background:#9be37a;box-shadow:inset -4px -4px 0 #5fb23e,3px 3px 0 var(--ink)}
.plate{min-width:10em;min-height:3.8em;border:4px dashed var(--ink);border-radius:50px;display:flex;gap:.3em;align-items:center;justify-content:center;padding:.3em;background:#fff}
.plate .coin{width:2.4em;height:2.4em;font-size:.55rem}
@media(max-width:800px){.c4{grid-template-columns:1fr}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;(S.timers||[]).forEach(t=>t.stop&&t.stop());clearInterval(S.iv);S=null}
function menuItems(n){const r=SW.items(['fruit','veg','food','drink'],n);if(r.borrowed)SW.toast(`Unit đã chọn ít đồ ăn, nhà hàng mượn thêm ${r.borrowed} món từ unit khác 🍽️`,2600);return r.list}
/* câu gọi món */
function qIdx(it,lv){if(it.q.length===1||lv===0)return 0;return Math.random()*3|0}
function sent(it,qi,frame){return frame?`Can I have ${it.q[qi]}, please?`:`I'd like ${it.q[qi]}, please.`}
const qty=(it,qi)=>it.q.length===1?1:qi+1;
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip">🙂 ${S.done}/${S.N} khách</span><span class="chip coins"><img class="px" data-px="1fa99"> ${S.coins}</span><span class="chip">✔ ${S.ok} · ✘ ${S.bad}</span>`}

/* ================= L1–L3: em là bồi bàn ================= */
function startWaiter(el,lv){const CFG=[{slots:1,N:6,pat:0,show:'pic'},{slots:2,N:8,pat:50,show:'text'},{slots:3,N:9,pat:40,show:'audio'}][lv];
  const items=menuItems(8);const menu=shuffle(items).slice(0,Math.min(12,Math.max(8,items.length)));
  S={lv,CFG,menu,N:CFG.N,done:0,ok:0,bad:0,coins:0,queue:CFG.N,seats:Array(CFG.slots).fill(null),tray:[],timers:[],castBag:[]};
  el.innerHTML=`<div class="rs-wall"><span class="rs-name">Ms.Uyên's Restaurant</span><div class="rs-tables">${S.seats.map((_,i)=>`<div class="rs-seat empty" data-seat="${i}"></div>`).join('')}</div></div>
   <div class="rs-mid"><img class="pxi rs-waiter" src="${PX.chibi(Object.assign({},PX.CAST[SW.st.hero],{hold:'tray',face:'happy'}))}"><div class="rs-tray" id="tray"></div><div class="rs-info"><button class="pb sm" id="trEmpty">🗑 Đổ khay</button><button class="pb sm" id="hearAll">🔊 Nghe lại</button></div></div>
   <div class="rs-counter" id="counter">${menu.map(it=>`<button class="dish ${it.borrow?'bwr':''}" data-w="${esc(it.w)}">${SW.pic(it.img)}${CFG.show==='audio'?'':`<b>${esc(it.w)}</b>`}</button>`).join('')}</div>`;
  vTray();hud();SW.line('r_hi','g');
  el.addEventListener('click',onClick);
  setTimeout(()=>{if(S&&!S.dead)fill()},1200);
  S.iv=setInterval(tick,250)}
function newCust(){if(!S.castBag.length)S.castBag=shuffle(CAST);const who=S.castBag.pop();const lv=S.lv;
  const n=lv===0?1:lv===1?(Math.random()<.5?1:2):2;const its=shuffle(S.menu).slice(0,n);
  const order=its.map((it,i)=>{const qi=qIdx(it,lv);return{it,qi,n:qty(it,qi),s:sent(it,qi,i%2?1:Math.random()<.5?1:0)}});
  return{who,v:VO[who],order,t0:Date.now(),pat:S.CFG.pat?S.CFG.pat*SW.st.gs*(1+.3*(n-1))*1000:0}}
function fill(){if(!S)return;S.seats.forEach((c,i)=>{if(!c&&S.queue>0){S.queue--;S.seats[i]=newCust();drawSeat(i,true);{const c=S.seats[i];S.chain=(S.chain||Promise.resolve()).then(()=>new Promise(r=>setTimeout(r,500))).then(()=>S&&S.seats[i]===c?SW.sayAll(c.order.map(o=>o.s),c.v,350):0)}}})}
function speakOrder(i){const c=S.seats[i];if(!c)return;SW.sayAll(c.order.map(o=>o.s),c.v,350)}
function drawSeat(i,isNew){const c=S.seats[i];const el=$(`[data-seat="${i}"]`);if(!el)return;
  if(!c){el.className='rs-seat empty';el.innerHTML='';return}
  const show=S.CFG.show;let b='';
  if(show==='pic')b=c.order.map(o=>`${SW.pic(o.it.img)}<span>${esc(o.s)}</span>`).join('');
  else if(show==='text')b=c.order.map(o=>`<span>${esc(o.s)}</span>`).join(' ')+' <span class="say">🔊</span>';
  else b=`<span class="say">🔊</span><span>Nghe khách gọi món nhé!</span>`;
  el.className='rs-seat'+(isNew?' in':'');el.innerHTML=`<div class="bubble" data-hear="${i}">${b}</div><img class="pxi rs-cust" src="${PX.cast(c.who,c.face||'ok')}"><div class="rs-table"></div>${c.pat?`<div class="bar"><i style="width:100%"></i></div>`:''}`}
function tick(){if(!S||S.dead)return;S.seats.forEach((c,i)=>{if(!c||!c.pat)return;const l=1-(Date.now()-c.t0)/c.pat;const bar=$(`[data-seat="${i}"] .bar`);if(bar){bar.querySelector('i').style.width=Math.max(0,l*100)+'%';bar.classList.toggle('low',l<.3)}
  if(l<=0){S.bad++;SW.bad();SW.sfx('no');c.face='sad';drawSeat(i);SW.line('r_hungry',c.v);S.seats[i]=null;S.done++;hud();setTimeout(()=>{if(!S)return;drawSeat(i);next()},1400)}})}
function vTray(){const t=$('#tray');if(!t)return;t.innerHTML=S.tray.length?S.tray.map((x,j)=>`<span class="ti" data-tj="${j}" title="Bấm để bỏ ra">${SW.pic(x.it.img)}${x.n>1?`<b>×${x.n}</b>`:''}</span>`).join(''):`<span class="hint">Khay trống · bấm món ăn ở quầy để đặt lên khay${S.seats.length>1?', rồi bấm vào khách để phục vụ':''}</span>`}
function trayCount(){return S.tray.reduce((a,x)=>a+x.n,0)}
function onClick(e){if(!S)return;const d=e.target.closest('[data-w]'),h=e.target.closest('[data-hear]'),seat=e.target.closest('[data-seat]'),tj=e.target.closest('[data-tj]');
  if(e.target.id==='trEmpty'){S.tray=[];vTray();SW.sfx('whoosh');return}
  if(e.target.id==='hearAll'){const i=S.seats.findIndex(Boolean);if(i>=0)speakOrder(i);return}
  if(h){speakOrder(+h.dataset.hear);return}
  if(tj){const x=S.tray[+tj.dataset.tj];x.n--;if(!x.n)S.tray.splice(+tj.dataset.tj,1);vTray();SW.sfx('tap');return}
  if(d){const it=S.menu.find(x=>x.w===d.dataset.w);if(trayCount()>=6){SW.toast('Khay đầy rồi! Phục vụ khách trước nhé 😅');return}
    const x=S.tray.find(t=>t.it===it);if(x)x.n++;else S.tray.push({it,n:1});SW.sfx('pop');SW.say(it.w);
    SW.fly(SW.pic(it.img),d,$('#tray'),450).then(()=>{vTray();auto()});return}
  if(seat&&!seat.classList.contains('empty'))serve(+seat.dataset.seat)}
function auto(){if(!S)return;const act=S.seats.map((c,i)=>c?i:-1).filter(i=>i>=0);if(act.length!==1)return;const c=S.seats[act[0]];const need=c.order.reduce((a,o)=>a+o.n,0);if(trayCount()>=need)serve(act[0])}
async function serve(i){const c=S.seats[i];if(!c||!S.tray.length){if(c)SW.toast('Đặt món lên khay trước nha 🍽️');return}
  const okk=c.order.length===S.tray.length&&c.order.every(o=>S.tray.some(t=>t.it===o.it&&t.n===o.n));
  const seatEl=$(`[data-seat="${i}"]`);const tray=S.tray;S.tray=[];vTray();
  await SW.fly(tray.map(t=>SW.pic(t.it.img)).join(''),$('#tray'),seatEl.querySelector('.rs-table'),500);if(!S)return;
  if(okk){S.ok++;SW.good();SW.sfx('ok');const tip=c.pat?Math.max(0,Math.round(3*(1-(Date.now()-c.t0)/c.pat))):2;const earn=c.order.reduce((a,o)=>a+o.it.p*o.n,0)+tip;S.coins+=earn;
    c.face='happy';drawSeat(i);seatEl.querySelector('.rs-table').innerHTML=tray.map(t=>SW.pic(t.it.img)).join('');
    const hp=document.createElement('div');hp.className='heart-up';hp.textContent='💖 +'+earn;seatEl.appendChild(hp);SW.line('r_yum',c.v);setTimeout(()=>SW.sfx('cash'),400);
    S.seats[i]=null;S.done++;hud();setTimeout(()=>{if(!S)return;drawSeat(i);next()},1700)}
  else{S.bad++;SW.bad();SW.sfx('no');c.face='angry';c.t0-=c.pat*.2;drawSeat(i);seatEl.classList.add('shake');SW.line('r_wrong',c.v);
    const need=c.order.map(o=>(o.n>1?o.n+' × ':'')+o.it.w).join(' + ');SW.toast('Khách gọi: <b>'+esc(need)+'</b>',2600);
    setTimeout(()=>{if(!S||S.seats[i]!==c)return;c.face='ok';drawSeat(i);speakOrder(i)},1800)}}
function next(){if(!S)return;if(S.done>=S.N){const r=S.ok/S.N;const st=r>=.9?3:r>=.7?2:r>=.4?1:0;
    SW.finish(st,st?`Tuyệt vời! Em phục vụ đúng ${S.ok}/${S.N} khách`:'Khách còn đói lắm, thử lại nha!',`<p class="coins" style="justify-content:center;font-size:1.3rem"><img class="px" data-px="1fa99"> ${S.coins} xu</p>`);stop();return}fill()}

/* ================= L4: em là khách ================= */
const MISSIONS=[
 {need:{food:1,drink:1},budget:8,vi:'Em có <b>$8</b>. Gọi <b>1 món ăn</b> và <b>1 đồ uống</b>.'},
 {need:{fruit:2},budget:6,vi:'Em có <b>$6</b>. Gọi <b>2 loại trái cây</b> làm tráng miệng.'},
 {need:{food:2,drink:1},budget:12,vi:'Em có <b>$12</b>. Gọi <b>2 món ăn</b> và <b>1 đồ uống</b> cho cả em và bạn.'},
];
const kindOf=it=>it.k==='drink'?'drink':(it.k==='fruit'||it.k==='veg')?(it.k==='fruit'?'fruit':'food'):'food';
const KV={food:'món ăn',drink:'đồ uống',fruit:'trái cây'};
function startGuest(el){const items=menuItems(10);
  // bảo đảm có đủ loại cho các nhiệm vụ
  const all=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m));
  for(const k of ['drink','fruit','food']){const have=items.filter(it=>kindOf(it)===k).length;if(have<3)shuffle(all.filter(x=>kindOf(x)===k&&!items.some(y=>y.w===x.w))).slice(0,3-have).forEach(x=>{x.borrow=1;items.push(x)})}
  const by=k=>shuffle(items.filter(it=>kindOf(it)===k));S={lv:3,menu:[...by('food').slice(0,7),...by('fruit').slice(0,5),...by('drink').slice(0,4)],mi:0,err:0,timers:[],N:3,done:0,ok:0,bad:0,coins:0};
  el.innerHTML=`<div class="rs-wall" style="min-height:2.6em"><span class="rs-name">Ms.Uyên's Restaurant</span></div><div class="c4"><div class="menuboard"><h3>~ MENU ~</h3><div class="mgrid" id="mgrid">${S.menu.map(it=>`<button class="dish ${it.borrow?'bwr':''}" data-w="${esc(it.w)}">${SW.pic(it.img)}<b>${esc(it.w)}</b><span class="price">$${it.p}</span></button>`).join('')}</div></div>
   <div class="scene"><div class="mission" id="mis"></div><div class="talk"><img class="pxi" src="${PX.cast('waiter','happy')}"><div class="bubble" id="wsay"></div></div><div id="act"></div>
   <div><b>🧺 Khay của em</b><div class="cart" id="cart"></div></div><div class="talk"><img class="pxi" src="${SW.hero('happy')}"><div class="bubble" id="msay">…</div></div></div></div>`;
  el.addEventListener('click',guestClick);mission()}
function hud4(){$('#hud').innerHTML=`<span class="chip">📋 Nhiệm vụ ${Math.min(S.mi+1,3)}/3</span><span class="chip">✘ ${S.err}</span>`}
function mission(){const M=MISSIONS[S.mi];S.M=M;S.cart=[];S.stage='order';S.paid=[];hud4();vMission();vCart();$('#act').innerHTML='<p class="note">👈 Bấm vào món trong MENU để gọi.</p>';waiterAsk()}
function vMission(){const M=S.M;const got={};S.cart.forEach(x=>{const k=kindOf(x.it);got[k]=(got[k]||0)+1});
  $('#mis').innerHTML=`<b>📋 Nhiệm vụ:</b> ${M.vi}<div class="need">${Object.entries(M.need).map(([k,n])=>`<span class="${(got[k]||0)>=n?'ok':''}">${KV[k]}: ${Math.min(got[k]||0,n)}/${n}</span>`).join('')}<span>💰 Còn: $${M.budget-total()}</span></div>`}
function total(){return S.cart.reduce((a,x)=>a+x.it.p,0)}
function vCart(){$('#cart').innerHTML=(S.cart.length?S.cart.map(x=>SW.pic(x.it.img)).join(''):'<span class="note">Chưa có món nào</span>')+`<b class="tot">Tổng: $${total()}</b>`}
function missing(){const got={};S.cart.forEach(x=>{const k=kindOf(x.it);got[k]=(got[k]||0)+1});return Object.entries(S.M.need).filter(([k,n])=>(got[k]||0)<n).map(x=>x[0])}
function waiterAsk(){const m=missing();if(!m.length){S.stage='else';$('#wsay').textContent=SW_LINES.r_else;SW.line('r_else','g');
    $('#act').innerHTML=`<div class="build"><b>Em trả lời:</b><div class="tiles"><button class="tile" data-say="no">No, thank you.</button></div></div>`;return}
  const k=m[0]==='drink'?'r_drink':'r_eat';$('#wsay').textContent=SW_LINES[k];SW.line(k,'g')}
/* ghép câu bằng thẻ chữ */
function builder(sentence,done){const words=sentence.split(' ');S.bw={words,pos:0,done};const tiles=shuffle(words.map((w,i)=>({w,i})));
  $('#act').innerHTML=`<div class="build"><b>✏️ Xếp thẻ thành câu gọi món:</b><div class="line" id="bline"></div><div class="tiles">${tiles.map(t=>`<button class="tile" data-ti="${t.i}">${esc(t.w)}</button>`).join('')}</div></div>`}
function guestClick(e){if(!S)return;const d=e.target.closest('[data-w]'),ti=e.target.closest('[data-ti]'),sy=e.target.closest('[data-say]'),co=e.target.closest('[data-coin]'),pc=e.target.closest('[data-pc]');
  if(d&&S.stage==='order'){const it=S.menu.find(x=>x.w===d.dataset.w);SW.say(it.w);
    const k=kindOf(it);if(!missing().includes(k)){SW.sfx('no');SW.toast(`Nhiệm vụ không cần thêm ${KV[k]} nữa đâu 😉`);return}
    if(total()+it.p>S.M.budget){SW.sfx('no');S.err++;hud4();$('#msay').textContent=SW_LINES.r_money;SW.line('r_money',SW.st.hero==='cap'?'g':'b');SW.toast(`Món này $${it.p}, em chỉ còn $${S.M.budget-total()} thôi!`);return}
    S.pend=it;const s=it.q[0]&&Math.random()<.5?`Can I have ${it.q[0]}, please?`:`I'd like ${it.q[0]}, please.`;S.stage='build';SW.sfx('tap');builder(s,async()=>{
      $('#msay').textContent=s;await SW.say(s,'b');$('#wsay').textContent=SW_LINES.r_here;SW.line('r_here','g');
      await SW.fly(SW.pic(it.img),d,$('#cart'),550);if(!S)return;S.cart.push({it});SW.sfx('cash');SW.good();vCart();vMission();S.stage='order';$('#act').innerHTML='';setTimeout(()=>S&&waiterAsk(),900)});return}
  if(ti&&S.bw){const i=+ti.dataset.ti;const w=S.bw.words[i];if(w===S.bw.words[S.bw.pos]){ti.classList.add('used');SW.sfx('tap');$('#bline').insertAdjacentHTML('beforeend',`<span>${esc(w)}</span>`);S.bw.pos++;
      if(S.bw.pos>=S.bw.words.length){const f=S.bw.done;S.bw=null;SW.sfx('ok');f()}}
    else{SW.sfx('no');S.err++;hud4();ti.classList.add('shake');setTimeout(()=>ti.classList.remove('shake'),400)}return}
  if(sy&&S.stage==='else'){$('#msay').textContent=SW_LINES.r_no;SW.say(SW_LINES.r_no,'b');S.stage='bill';setTimeout(()=>{if(!S)return;builder(SW_LINES.r_bill,async()=>{$('#msay').textContent=SW_LINES.r_bill;await SW.line('r_bill','b');pay()})},900);return}
  if(co&&S.stage==='pay'){const v=+co.dataset.coin;S.paid.push(v);SW.sfx('coin');vPay();return}
  if(pc&&S.stage==='pay'){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPay();return}
  if(e.target.id==='payOk'&&S.stage==='pay'){const sum=S.paid.reduce((a,b)=>a+b,0),T=total();
    if(sum===T){S.stage='done';SW.good();SW.sfx('cash');SW.confetti(30);$('#wsay').textContent=SW_LINES.r_bye;SW.line('r_bye','g');S.mi++;S.done++;
      setTimeout(()=>{if(!S)return;if(S.mi>=3){const st=S.err<=2?3:S.err<=5?2:1;SW.finish(st,'Em gọi món giỏi quá! Đúng là thực khách sành ăn 🍽️');stop()}else mission()},2200)}
    else{SW.sfx('no');S.err++;SW.bad();hud4();SW.toast(sum<T?`Chưa đủ! Còn thiếu $${T-sum}`:`Dư rồi! Bớt $${sum-T} nhé`)}}}
function pay(){S.stage='pay';const T=total();const s=`That's ${T} dollars, please.`;$('#wsay').textContent=s;SW.say(s,'g');
  $('#act').innerHTML=`<div class="build"><b>💵 Trả đúng $${T}:</b> bấm tiền trong ví để đặt lên đĩa (bấm tiền trên đĩa để lấy lại)<div class="row"><div class="wallet">${[1,2,5,10].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div></div><div class="row"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Trả tiền</button></div></div>`;vPay()}
function vPay(){$('#plate').innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">Đĩa trống</span>'}

SW.GAMES.restaurant={title:'Nhà hàng của Ms.Uyên',en:'RESTAURANT',host:'chef',
 story:'Ms.Uyên mở nhà hàng! Khách gọi món bằng tiếng Anh, em là bồi bàn: nghe khách gọi, đặt đúng món và đúng số lượng lên khay rồi mang ra. Phục vụ nhanh được thêm tiền boa 💰. Level 4 em đổi vai làm khách: tự gọi món, tính tiền và trả tiền.',
 levels:[
  {t:'Nhìn hình phục vụ',d:'1 bàn · khách gọi 1 món, có hình + chữ · không tính giờ'},
  {t:'Đọc thực đơn',d:'2 bàn · chỉ có chữ, gọi 1–2 món với số lượng (two, three…) · khách chờ có giới hạn'},
  {t:'Nghe khách gọi',d:'3 bàn · chỉ nghe, quầy không có chữ · gọi 2 món · khách khó tính, chờ ít'},
  {t:'Em là khách',d:'Xem menu có giá, xếp thẻ thành câu “Can I have…? / I’d like…”, bỏ món vào khay, gọi tính tiền và trả đúng tiền'},
 ],
 start(el,lv){stop();if(!$('#rs-css')){const s=document.createElement('style');s.id='rs-css';s.textContent=css;document.head.appendChild(s)}if(lv===3)startGuest(el);else startWaiter(el,lv);if(lv<3)hud()},
 stop};
})();
