/* 🍔 NHÀ HÀNG CỦA MS.UYÊN (bản 2 – phục vụ tận bàn)
   L1–L3: khách vào ngồi, giơ tay → em đi tới bàn nhận order (khách nói 1 câu liền) → ghi sổ → gửi bếp → bếp nấu xong → bưng ra đúng bàn
   L4: em là khách – NÓI để gọi món (máy nghe), nói sai/thiếu lịch sự thì không được phục vụ, cuối cùng hỏi giá và trả tiền */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const CAST=['strawberry','tomato','apple','orange','lemon','peach','pineapple','bread','cookie','mushroom','flower','daisy','lettuce','frog','bear','bunny','cat','fox','penguin'];
const VO={};CAST.forEach((c,i)=>VO[c]=i%2?'b':'h');
const LN=SW_LINES;const ORDER=window.SW_ORDER;
const AH=new Set([...((window.SW_AUDIO||{}).h||[]),...((window.SW_AUDIO||{}).b||[])]);
const rec=s=>AH.has(SW.hsh(s.replace(/’/g,"'")));
const css=`
.stage.restaurant{background:#fbe3b8;display:flex;flex-direction:column}
.rs-top{background:#ffe3c2;border-bottom:5px solid var(--ink);padding:.3em .8em;display:flex;align-items:center;gap:.6em;background-image:linear-gradient(#ff7b6b 0 12px,#fff 12px 16px,transparent 16px),repeating-linear-gradient(90deg,#ffe3c2 0 26px,#ffd3a8 26px 52px)}
.rs-top b.nm{margin-left:auto;font-family:'Baloo 2';font-size:.9rem;background:#ff6b6b;color:#fff;padding:.2em .7em;border:3px solid var(--ink);border-radius:14px;box-shadow:0 3px 0 var(--ink)}
.rs-room{position:relative;display:grid;grid-template-columns:1fr 14em;gap:.8em;padding:.6em .8em;
 background:repeating-conic-gradient(#f6d39a 0 25%,#fbe6c0 0 50%) 0 0/56px 56px}
.rs-floor{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4em 1em;align-content:start}
.tb{position:relative;display:flex;flex-direction:column;align-items:center;cursor:pointer;border-radius:20px;padding:4.4em .3em .4em;transition:background .2s}
.tb:hover{background:rgba(255,255,255,.35)}
.tb .cu{width:5.2em;position:relative;z-index:1;transition:transform .3s}.tb.in .cu{animation:walkin .7s}@keyframes walkin{from{transform:translateX(-140%);opacity:0}}
.tb .tbl{width:9.5em;height:2.4em;margin-top:-1.4em;background:#fff;border:4px solid var(--ink);border-radius:50%/60%;box-shadow:0 6px 0 #c98f55,0 6px 0 4px var(--ink);display:flex;align-items:center;justify-content:center;gap:.2em;position:relative;z-index:2;background-image:repeating-linear-gradient(45deg,#ff9e9e 0 8px,#fff 8px 16px)}
.tb .tbl img{width:2em;margin-top:-1.2em}
.tb .no{position:absolute;left:.2em;top:.2em;z-index:3;background:var(--gold);border:3px solid var(--ink);border-radius:50%;width:1.8em;height:1.8em;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2'}
.tb .bb{position:absolute;top:.1em;left:50%;transform:translateX(-50%);z-index:4;max-width:96%;width:max-content;font-size:.95rem;display:flex;align-items:center;gap:.25em;flex-wrap:wrap}
.tb .bb img{width:1.9em}.tb .bb:empty{display:none}
.tb .bb.hand{font-size:1.4rem;animation:wave 1s infinite;background:#fff6b0}@keyframes wave{50%{transform:translateX(-50%) rotate(-5deg)}}
.tb .pat{width:7em;height:.7em;border:3px solid var(--ink);border-radius:9px;background:#fff;margin-top:.7em;overflow:hidden}.tb .pat i{display:block;height:100%;background:#7ccf5a;transition:width .25s}.tb .pat.low i{background:#ff6b6b}
.tb.empty .pat{visibility:hidden}.tb.empty{cursor:default}.tb.empty .tbl{opacity:.6}
.rs-kit{background:#fff;border:4px solid var(--ink);border-radius:22px;box-shadow:0 5px 0 var(--ink);display:flex;flex-direction:column;align-items:center;padding:.5em;gap:.4em;background-image:linear-gradient(#e8f6ff 0 40%,#fff 40%)}
.rs-kit h4{margin:0;font-family:'Baloo 2';font-size:1rem}
.rs-kit .chef{width:4.2em}
.stove{width:100%;display:flex;flex-direction:column;gap:.3em}
.tk{background:#fff8d6;border:3px solid var(--ink);border-radius:12px;padding:.15em .4em;display:flex;align-items:center;gap:.3em;font-size:.85rem}
.tk img{width:1.5em}.tk .cb{flex:1;height:.55em;border:2px solid var(--ink);border-radius:6px;overflow:hidden;background:#fff}.tk .cb i{display:block;height:100%;width:0;background:#ff9f43}
.pass{width:100%;min-height:4.5em;border:4px dashed #c9a06a;border-radius:14px;display:flex;flex-wrap:wrap;gap:.35em;padding:.3em;align-content:flex-start;background:#fff6e6}
.pass small{width:100%;text-align:center;opacity:.6}
.dsh{background:#fff;border:3px solid var(--ink);border-radius:50%;padding:.2em .45em;box-shadow:0 3px 0 var(--ink);display:flex;gap:.1em;align-items:center}
.dsh img{width:1.8em}.dsh b{font-size:.8rem;color:#e63946}.dsh.sel{background:#ffe066;transform:translateY(-3px)}
.wt{position:absolute;width:4.8em;z-index:8;transition:left .55s ease,top .55s ease;pointer-events:none;left:40%;top:60%}
.wt-hold{position:absolute;z-index:9;transition:left .55s ease,top .55s ease;pointer-events:none;display:flex;gap:.1em;background:#fff;border:3px solid var(--ink);border-radius:50%;padding:.1em .35em}
.wt-hold img{width:1.6em}.wt-hold:empty{display:none}
.rs-pad{margin:0 .8em .8em;background:#fffdf3;border:4px solid var(--ink);border-radius:20px;box-shadow:0 5px 0 var(--ink);padding:.6em .8em;background-image:repeating-linear-gradient(#fffdf3 0 31px,#cfe3ff 31px 33px)}
.rs-pad h4{margin:.1em 0 .4em;display:flex;gap:.5em;align-items:center;flex-wrap:wrap}
.pad-lines{display:flex;gap:.4em;flex-wrap:wrap;min-height:2.8em;align-items:center}
.pl{background:#d9f7c9;border:3px solid var(--ink);border-radius:14px;padding:.1em .5em;display:flex;align-items:center;gap:.3em;font-size:1.05rem}
.pl img{width:1.8em}.pl button{border:0;background:#ff6b6b;color:#fff;border-radius:50%;width:1.5em;height:1.5em;font-weight:900;line-height:1}
.pad-menu{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.4em,1fr));gap:.45em;margin-top:.5em}
.pm{background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:0 3px 0 var(--ink);padding:.25em;display:flex;flex-direction:column;align-items:center;font-size:.95rem}
.pm img{width:2.6em}.pm:active{transform:translateY(2px)}
.heart-up{position:absolute;left:50%;top:10%;font-size:1.6em;animation:up 1.1s forwards;pointer-events:none;z-index:9}@keyframes up{to{transform:translateY(-60px);opacity:0}}
/* level 4 */
.c4{display:grid;grid-template-columns:minmax(15em,1fr) 1.5fr;gap:1em;padding:1em;flex:1}
.menuboard{background:#2f4f3a;border:5px solid #7a4a22;border-radius:18px;box-shadow:inset 0 0 0 3px #1d3326,0 5px 0 var(--ink);color:#fff;padding:.8em}
.menuboard h3{font-family:'Baloo 2';font-size:1.1rem;color:#ffe066;margin:.1em 0 .5em;text-align:center}
.menuboard h5{margin:.4em 0 .2em;color:#bfe9c9;font-size:.85rem}
.mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.4em,1fr));gap:.45em}
.mi{background:#fff8e7;color:var(--ink);border:3px solid var(--ink);border-radius:14px;padding:.25em;display:flex;flex-direction:column;align-items:center;position:relative;font-size:.92rem}
.mi img{width:2.5em}.mi .pr{position:absolute;top:-.5em;right:-.4em;background:var(--gold);border:2px solid var(--ink);border-radius:999px;padding:0 .35em;font-size:.8rem}
.c4 .sc{display:flex;flex-direction:column;gap:.7em}
.talk{display:flex;align-items:flex-end;gap:.7em}.talk img.pxi{width:5.6em}.talk .bub{flex:1}
.talk.me{flex-direction:row-reverse}
.cart{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.4em .7em;display:flex;align-items:center;gap:.4em;flex-wrap:wrap;min-height:3.6em}
.cart img{width:2.3em}.cart .tot{margin-left:auto;font-size:1.15rem}
.wallet{display:flex;gap:.5em;flex-wrap:wrap;align-items:center}
.coin{width:3.4em;height:3.4em;border-radius:50%;background:#ffca3a;border:4px solid var(--ink);box-shadow:inset -4px -4px 0 #e0a100,0 3px 0 var(--ink);font-family:'Baloo 2';font-weight:800;font-size:.8rem;display:flex;align-items:center;justify-content:center}
.coin.note{border-radius:14px;width:4.6em;background:#9be37a;box-shadow:inset -4px -4px 0 #5fb23e,0 3px 0 var(--ink)}
.plate{min-width:10em;min-height:3.8em;border:4px dashed var(--ink);border-radius:50px;display:flex;gap:.3em;align-items:center;justify-content:center;padding:.3em;background:#fff;flex-wrap:wrap}
.plate .coin{width:2.5em;height:2.5em;font-size:.65rem}
@media(max-width:820px){.rs-room{grid-template-columns:1fr}.c4{grid-template-columns:1fr}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;(S.tm||[]).forEach(t=>clearTimeout(t));clearInterval(S.iv);S=null}
const later=(f,ms)=>{if(!S)return;const s=S;const t=setTimeout(()=>{if(S===s&&!s.dead)f()},ms);s.tm.push(t)};
function foodItems(n){const r=SW.items(['fruit','veg','food','drink'],n);if(r.borrowed)SW.toast(`Unit đã chọn ít đồ ăn, nhà hàng mượn thêm ${r.borrowed} món từ unit khác 🍽️`,2600);return r.list}
const qn=(it,qi)=>it.q.length===1?1:qi+1;
const lineTxt=o=>o.it.q[o.qi];

/* ================= L1–L3: em là bồi bàn ================= */
const CFG=[{T:2,N:4,pair:0,qty:0,pat:0,show:'pic'},{T:3,N:6,pair:1,qty:1,pat:75,show:'text'},{T:4,N:8,pair:1,qty:1,pat:60,show:'audio'}];
function startWaiter(el,lv){const C=CFG[lv];const items=foodItems(8);const menu=shuffle(items).slice(0,Math.min(12,Math.max(8,items.length)));
  S={lv,C,menu,N:C.N,spawned:0,done:0,ok:0,bad:0,coins:0,tables:Array(C.T).fill(null),pass:[],hold:null,taking:null,note:[],tm:[],castBag:[],tk:0,busy:false};
  el.innerHTML=`<div class="rs-top"><img class="px stk" src="${PX.src('1f37d')}" style="width:1.8em"><b>Phục vụ tận bàn</b><span class="note">Bàn nào có khách 🙋 giơ tay thì bấm vào để nhận order</span><b class="nm">Ms.Uyên's Restaurant</b></div>
   <div class="rs-room" id="room"><div class="rs-floor">${S.tables.map((_,i)=>`<div class="tb empty" data-t="${i}"><span class="no">${i+1}</span><div class="bb bub"></div><img class="pxi cu" src="" style="visibility:hidden"><div class="tbl"></div>${C.pat?'<div class="pat"><i style="width:100%"></i></div>':''}</div>`).join('')}</div>
    <div class="rs-kit" id="kit"><h4>🍳 KITCHEN</h4><img class="pxi chef" src="${PX.cast('chef','happy')}"><div class="stove" id="stove"></div><div class="pass" id="pass"><small>Món đã xong · bấm để bưng</small></div></div>
    <img class="pxi wt" id="wt" src="${PX.cast(SW.st.hero,'happy',{tray:1})}"><div class="wt-hold" id="hold"></div></div>
   <div class="rs-pad" id="pad"></div>`;
  el.addEventListener('click',onClick);vPad();hud();SW.line('r_hi');
  later(spawn,900);if(C.T>1)later(spawn,3200);
  S.iv=setInterval(tick,250)}
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip">🙂 ${S.done}/${S.N} khách</span><span class="chip coins"><img class="px stk" src="${PX.src('1fa99')}"> ${S.coins}</span><span class="chip">✔ ${S.ok} · ✘ ${S.bad}</span>`}
function mkOrder(){const C=S.C;const M=S.menu;
  for(let t=0;t<40;t++){let its;if(!C.pair)its=[pick(M)];
    else{const dr=M.filter(x=>x.k==='drink'),fo=M.filter(x=>x.k!=='drink');
      if(dr.length&&fo.length&&Math.random()<.5)its=[pick(fo),pick(dr)];else{const u=pick(SW.st.units.length?SW.st.units:[4]);const inU=fo.filter(x=>(SW_UNITS.find(z=>z.no===u)||{W:[]}).W.some(w=>w[0]===x.w));const P=inU.length>=2?inU:fo;its=shuffle(P).slice(0,2)}}
    const o=its.map((it,i)=>({it,qi:C.qty&&it.q.length>1&&!(i===1&&it.k==='drink')?(Math.random()<.6?1:0):0}));o.forEach(x=>x.n=qn(x.it,x.qi));
    if(o.length===2&&o[0].it===o[1].it)continue;
    const s=ORDER(o.map(lineTxt));if(rec(s)||t>30)return{o,s}}
  const it=pick(M);return{o:[{it,qi:0,n:1}],s:ORDER([it.q[0]])}}
function spawn(){if(!S)return;const i=S.tables.findIndex(x=>!x);if(i<0||S.spawned>=S.N)return;S.spawned++;
  if(!S.castBag.length)S.castBag=shuffle(CAST);const who=S.castBag.pop();const od=mkOrder();
  S.tables[i]={who,v:VO[who],o:od.o,s:od.s,st:'hand',t0:Date.now(),pat:S.C.pat?S.C.pat*SW.st.gs*1000:0,face:'ok'};drawT(i,true);SW.sfx('pop')}
function drawT(i,isNew){const c=S.tables[i];const el=$(`[data-t="${i}"]`);if(!el)return;const cu=el.querySelector('.cu'),bb=el.querySelector('.bb'),tbl=el.querySelector('.tbl');
  if(!c){el.className='tb empty';cu.style.visibility='hidden';bb.innerHTML='';bb.className='bb bub';tbl.innerHTML='';return}
  el.className='tb'+(isNew?' in':'');cu.style.visibility='visible';cu.src=PX.cast(c.who,c.face);
  let b='',cls='bb bub';const sh=S.C.show;
  if(c.st==='hand'){b='🙋 Excuse me!';cls+=' hand'}
  else if(c.st==='taking'){b=sh==='pic'?c.o.map(o=>SW.pic(o.it.img)).join('')+'<span>'+esc(c.s)+'</span>':sh==='text'?'<span>'+esc(c.s)+'</span> 🔊':'🔊 <span>(nghe khách gọi)</span>'}
  else if(c.st==='wait'){b=sh==='pic'?'⏳ '+c.o.map(o=>SW.pic(o.it.img)+(o.n>1?'×'+o.n:'')).join(''):'⏳'}
  else if(c.st==='eat'){b='😋 Yummy!'}
  bb.className=cls;bb.innerHTML=b;if(isNew)tbl.innerHTML=''}
function tick(){if(!S)return;S.tables.forEach((c,i)=>{if(!c||!c.pat||c.st==='eat')return;const l=1-(Date.now()-c.t0)/c.pat;const bar=$(`[data-t="${i}"] .pat`);if(bar){bar.firstChild.style.width=Math.max(0,l*100)+'%';bar.classList.toggle('low',l<.3)}
  if(l<=0){S.bad++;SW.bad();SW.sfx('no');c.face='angry';c.st='gone';drawT(i);SW.line('r_hungry',c.v);if(S.taking===i){S.taking=null;S.note=[];vPad()}
    S.pass=S.pass.filter(d=>d.t!==i||(d.c!==c));if(S.hold&&S.hold.c===c){S.hold=null;vHold()}vPass();leave(i,c)}})}
function leave(i,c){later(()=>{if(S.tables[i]===c){S.tables[i]=null;drawT(i)}S.done++;hud();if(S.done>=S.N)end();else later(spawn,1600)},1500)}
/* waiter đi tới phần tử */
function walk(el){return new Promise(r=>{const room=$('#room');if(!room||!el){r();return}const R=room.getBoundingClientRect(),E=el.getBoundingClientRect();const w=$('#wt');
  const tb=el.classList.contains('tb');const x=tb?E.left-R.left+E.width*.5+E.width*.17:E.left-R.left+E.width/2-w.offsetWidth/2,y=tb?E.top-R.top+E.height-w.offsetHeight*1.02:E.top-R.top+E.height*.55;
  w.style.left=Math.max(0,x)+'px';w.style.top=Math.max(0,y)+'px';const h=$('#hold');h.style.left=Math.max(0,x)+w.offsetWidth*.55+'px';h.style.top=Math.max(0,y)+w.offsetHeight*.25+'px';SW.sfx('step');setTimeout(r,580)})}
function vHold(){$('#hold').innerHTML=S.hold?S.hold.o.map(o=>SW.pic(o.it.img)+(o.n>1?`<b>×${o.n}</b>`:'')).join(''):''}
function vPass(){$('#pass').innerHTML=S.pass.length?S.pass.map((d,j)=>`<button class="dsh ${S.hold===d?'sel':''}" data-d="${j}">${d.o.map(o=>SW.pic(o.it.img)+(o.n>1?`<b>×${o.n}</b>`:'')).join('')}</button>`).join(''):'<small>Món đã xong · bấm để bưng</small>'}
function vPad(){const p=$('#pad');if(!p)return;const C=S.C;
  if(S.taking==null){const hasHand=S.tables.some(c=>c&&c.st==='hand');p.innerHTML=`<h4>📝 Sổ order</h4><p class="note" style="margin:.2em 0">${S.hold?'🍽️ Em đang bưng món – bấm vào <b>bàn đã gọi món này</b> để mang ra.':S.pass.length?'🔔 Bếp nấu xong rồi! Bấm món ở quầy bếp để bưng.':hasHand?'🙋 Có khách giơ tay – bấm vào bàn đó để nhận order.':'Chờ khách vào nhé…'}</p>`;return}
  const c=S.tables[S.taking];
  p.innerHTML=`<h4>📝 Order bàn ${S.taking+1} <button class="pb sm" data-k="rep">🔊 Nghe lại</button><span class="note">Bấm món để ghi${C.qty?' (bấm nhiều lần = nhiều phần)':''}</span><span class="sp" style="flex:1"></span><button class="pb sm" data-k="clr">🧽 Xoá</button><button class="pb go" data-k="send">🍳 Gửi bếp</button></h4>
   <div class="pad-lines">${S.note.length?S.note.map((x,j)=>`<span class="pl">${SW.pic(x.it.img)}<b>${x.n>1?SW.n2w(x.n)+' ':''}${C.show==='audio'?'':esc(x.it.w)}</b><button data-rm="${j}">−</button></span>`).join(''):'<span class="note">Sổ còn trống…</span>'}</div>
   <div class="pad-menu">${S.menu.map(it=>`<button class="pm" data-m="${esc(it.w)}">${SW.pic(it.img)}${C.show==='audio'?'':`<b>${esc(it.w)}</b>`}</button>`).join('')}</div>`}
async function takeOrder(i){const c=S.tables[i];S.taking=i;S.note=[];c.st='taking';S.busy=true;await walk($(`[data-t="${i}"]`));if(!S)return;
  drawT(i);vPad();await SW.line('r_order');if(!S||S.tables[i]!==c)return;await SW.say(c.s,c.v);if(S)S.busy=false}
function sendNote(){const i=S.taking,c=S.tables[i];if(!S.note.length){SW.toast('Ghi món vào sổ trước đã nha ✏️');return}
  const ok=S.note.length===c.o.length&&c.o.every(o=>S.note.some(x=>x.it===o.it&&x.n===o.n));
  if(!ok){S.bad++;SW.bad();SW.sfx('no');$('#pad').classList.add('shake');setTimeout(()=>$('#pad')&&$('#pad').classList.remove('shake'),400);SW.toast('Order chưa đúng! Nghe khách nói lại nhé 👂');
    (async()=>{await SW.line('r_sorry');if(S&&S.tables[i]===c)await SW.say(c.s,c.v)})();hud();return}
  SW.sfx('ok');SW.good();c.st='wait';drawT(i);S.taking=null;S.note=[];vPad();
  const tid=++S.tk;const st=$('#stove');st.insertAdjacentHTML('beforeend',`<div class="tk" id="tk${tid}"><b>#${i+1}</b>${c.o.map(o=>SW.pic(o.it.img)).join('')}<span class="cb"><i></i></span></div>`);
  const dur=(2600+900*c.o.length)*SW.st.gs;requestAnimationFrame(()=>{const b=$(`#tk${tid} .cb i`);if(b){b.style.transition=`width ${dur}ms linear`;b.style.width='100%'}});
  later(()=>{$('#tk'+tid)&&$('#tk'+tid).remove();if(S.tables[i]!==c||c.st!=='wait')return;S.pass.push({t:i,c,o:c.o});vPass();vPad();SW.sfx('ding')},dur)}
async function serve(i){const c=S.tables[i],d=S.hold;if(!c||!d)return;S.busy=true;await walk($(`[data-t="${i}"]`));S.busy=false;if(!S)return;
  if(d.c===c){S.hold=null;vHold();S.pass=S.pass.filter(x=>x!==d);vPass();c.st='eat';c.face='happy';drawT(i);
    $(`[data-t="${i}"] .tbl`).innerHTML=c.o.map(o=>SW.pic(o.it.img)).join('');S.ok++;SW.good();SW.sfx('ok');
    const tip=c.pat?Math.max(0,Math.round(3*(1-(Date.now()-c.t0)/c.pat))):2;const earn=c.o.reduce((a,o)=>a+o.it.p*o.n,0)+tip;S.coins+=earn;
    const hp=document.createElement('div');hp.className='heart-up';hp.textContent='💖 +'+earn;$(`[data-t="${i}"]`).appendChild(hp);SW.line('r_yum',c.v);later(()=>SW.sfx('cash'),500);hud();vPad();
    later(()=>{if(S.tables[i]===c){S.tables[i]=null;drawT(i)}S.done++;hud();if(S.done>=S.N)end();else later(spawn,1500)},2300)}
  else{S.bad++;SW.bad();SW.sfx('no');c.face='angry';drawT(i);$(`[data-t="${i}"]`).classList.add('shake');SW.line('r_wrong',c.v);if(c.pat)c.t0-=c.pat*.12;hud();later(()=>{if(S.tables[i]===c){c.face='ok';drawT(i)}},1500)}}
function onClick(e){if(!S)return;const t=e.target.closest('[data-t]'),m=e.target.closest('[data-m]'),rm=e.target.closest('[data-rm]'),k=e.target.closest('[data-k]'),d=e.target.closest('[data-d]');
  if(rm){const x=S.note[+rm.dataset.rm];x.n--;if(x.n<=0)S.note.splice(+rm.dataset.rm,1);SW.sfx('tap');vPad();return}
  if(m&&S.taking!=null){const it=S.menu.find(x=>x.w===m.dataset.m);const x=S.note.find(y=>y.it===it);if(x){if(!S.C.qty){SW.toast('Level này mỗi món 1 phần thôi nha');return}x.n=Math.min(3,x.n+1)}else{if(S.note.length>=3){SW.toast('Khách chỉ gọi tối đa 2 món thôi 😉');return}S.note.push({it,n:1})}SW.sfx('pop');vPad();return}
  if(k){const K=k.dataset.k;if(K==='rep'){const c=S.tables[S.taking];c&&SW.say(c.s,c.v)}else if(K==='clr'){S.note=[];vPad()}else if(K==='send')sendNote();return}
  if(d){if(S.busy)return;if(S.taking!=null){SW.toast('Gửi order bàn '+(S.taking+1)+' vào bếp trước đã nha 📝');return}const x=S.pass[+d.dataset.d];S.busy=true;walk($('#kit')).then(()=>{S&&(S.busy=false);if(!S)return;S.hold=x;vHold();vPass();vPad();SW.sfx('pop')});return}
  if(t){if(S.busy)return;const i=+t.dataset.t,c=S.tables[i];if(!c)return;
    if(S.hold){serve(i);return}
    if(c.st==='hand'){if(S.taking!=null&&S.taking!==i){SW.toast('Em đang ghi order bàn '+(S.taking+1)+' – gửi bếp xong rồi qua bàn này nha');return}takeOrder(i);return}
    if(c.st==='taking'){SW.say(c.s,c.v);return}
    if(c.st==='wait'){SW.toast(S.pass.some(d=>d.c===c)?'Món của bàn này xong rồi, ra quầy bếp bưng nhé 🔔':'Bếp đang nấu món cho bàn này… ⏳')}}}
function end(){const r=S.ok/S.N;const st=r>=.99&&S.bad<=1?3:r>=.7?2:r>=.4?1:0;
  SW.finish(st,st?`Tuyệt vời! Em phục vụ đúng ${S.ok}/${S.N} khách`:'Khách còn đói lắm, thử lại nha!',`<p class="coins" style="justify-content:center;font-size:1.3rem"><img class="px stk" src="${PX.src('1fa99')}"> ${S.coins} xu · ✘ ${S.bad} lỗi</p>`);stop()}

/* ================= L4: em là khách – NÓI để gọi món ================= */
function startGuest(el){const items=foodItems(10);const all=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m));
  const need=(k,n)=>{const have=items.filter(it=>k==='drink'?it.k==='drink':it.k!=='drink').length;if(have<n)shuffle(all.filter(x=>(k==='drink'?x.k==='drink':['food','fruit'].includes(x.k))&&!items.some(y=>y.w===x.w))).slice(0,n-have).forEach(x=>items.push(x))};need('food',6);need('drink',3);
  const fo=shuffle(items.filter(x=>x.k!=='drink')).slice(0,9),dr=shuffle(items.filter(x=>x.k==='drink')).slice(0,4);
  S={lv:3,menu:fo.concat(dr),tray:[],sorry:0,step:'',tm:[],paid:[],gotFood:false,gotDrink:false};
  el.innerHTML=`<div class="rs-top"><b>🎤 Em là khách</b><span class="note">Nói bằng tiếng Anh để gọi món. Nói đủ câu lịch sự thì mới được phục vụ!</span><b class="nm">Ms.Uyên's Restaurant</b></div>
  <div class="c4"><div class="menuboard"><h3>~ MENU ~</h3><h5>🍽️ FOOD</h5><div class="mgrid">${fo.map(mi).join('')}</div><h5>🥤 DRINKS</h5><div class="mgrid">${dr.map(mi).join('')}</div></div>
   <div class="sc"><div class="talk"><img class="pxi" src="${PX.cast('waiter','happy')}"><div class="bub" id="wsay">…</div></div>
    <div class="talk me"><img class="pxi" src="${SW.hero('happy')}"><div class="bub" id="msay" style="background:#e8f7ff">…</div></div>
    <div id="act"></div><div><b>🍽️ Bàn của em</b><div class="cart" id="cart"></div></div></div></div>`;
  el.addEventListener('click',payClick);vCart();hud4();
  (async()=>{await W(LN.r_menu);ask('eat')})()}
const mi=it=>`<div class="mi" data-say="${esc(it.w)}">${SW.pic(it.img)}<b>${esc(it.w)}</b><span class="pr">$${it.p}</span></div>`;
function hud4(){$('#hud').innerHTML=`<span class="chip">🙉 Nói lại: ${S.sorry}</span><span class="chip">🍽️ ${S.tray.length} món</span>`}
async function W(t){$('#wsay').textContent=t;await SW.say(t,'b')}
const total=()=>S.tray.reduce((a,x)=>a+x.it.p*x.n,0);
function vCart(){$('#cart').innerHTML=(S.tray.length?S.tray.map(x=>SW.pic(x.it.img)+(x.n>1?`<b>×${x.n}</b>`:'')).join(''):'<span class="note">Chưa có món nào</span>')+`<b class="tot">Tổng: $${total()}</b>`}
const HINT={eat:"I'd like a burger, please. · Can I have some rice, please?",drink:"I'd like a glass of milk, please. · Can I have some juice, please?",else:"No, thank you. · Yes, I'd like … , please.",bill:"How much is it? · Can I have the bill, please?"};
async function ask(step){if(!S)return;S.step=step;const q={eat:LN.r_eat,drink:LN.r_drink,else:LN.r_else,bill:''}[step];
  if(step==='bill'){$('#wsay').textContent='😊 …';$('#act').innerHTML='';const b=document.createElement('div');$('#act').appendChild(b);
    const t=await SW.speak(b,{ask:'Ăn xong rồi! Em hãy hỏi giá / xin hoá đơn bằng tiếng Anh nhé.',hint:HINT.bill});return hear(t)}
  await W(q);if(!S||S.step!==step)return;$('#act').innerHTML='';const b=document.createElement('div');$('#act').appendChild(b);
  const t=await SW.speak(b,{ask:'Em trả lời người phục vụ nhé!',hint:HINT[step]});hear(t)}
async function hear(t){if(!S)return;$('#msay').textContent=t;const step=S.step;
  if(step==='bill'){if(SW.howmuch(t)){const T=total();const s=`That's ${T} dollars, please.`;SW.sfx('ok');SW.good();await W(s);pay()}else{S.sorry++;hud4();SW.sfx('no');await W(LN.r_sorry);ask('bill')}return}
  const found=SW.find(t,S.menu);
  if(step==='else'&&!found.length&&SW.no(t)){SW.sfx('ok');await W(LN.s_ok);ask('bill');return}
  if(!found.length){const other=SW.find(t,Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m)));S.sorry++;hud4();SW.sfx('no');SW.bad();
    if(other.length){await W(LN.r_nothave);SW.toast(`Thực đơn không có “${esc(other[0].it.w)}”. Em nhìn MENU rồi gọi lại nhé 📋`,2600)}else{await W(LN.r_sorry);SW.toast('Em nói tên món có trong MENU nhé 📋',2200)}
    ask(step);return}
  if(!SW.polite(t)){S.sorry++;hud4();SW.sfx('no');SW.bad();await W(LN.r_sorry);SW.toast('Nói cả câu lịch sự nha: <b>I\'d like … , please.</b> hoặc <b>Can I have … , please?</b>',3200);ask(step);return}
  SW.sfx('ok');SW.good();await W(LN.r_ok);
  for(const f of found){const x=S.tray.find(y=>y.it===f.it);if(x)x.n+=f.n;else S.tray.push({it:f.it,n:f.n});if(f.it.k==='drink')S.gotDrink=true;else S.gotFood=true;
    const src=$(`.mi[data-say="${CSS.escape(f.it.w)}"]`);await SW.fly(SW.pic(f.it.img),src,$('#cart'),520);if(!S)return;SW.sfx('pop');vCart()}
  hud4();ask(!S.gotFood?'eat':!S.gotDrink?'drink':'else')}
function pay(){S.step='pay';const T=total();
  $('#act').innerHTML=`<div class="bub"><b>💵 Trả đúng $${T}</b> – bấm tiền trong ví để đặt lên đĩa (bấm tiền trên đĩa để lấy lại)<div class="row"><div class="wallet">${[1,2,5,10].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div></div><div class="row"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Trả tiền</button></div></div>`;vPay()}
function vPay(){$('#plate').innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">Đĩa trống</span>'}
function payClick(e){if(!S)return;const sy=e.target.closest('[data-say]');if(sy){SW.say(sy.dataset.say);return}
  if(S.step!=='pay')return;const co=e.target.closest('[data-coin]'),pc=e.target.closest('[data-pc]');
  if(co){S.paid.push(+co.dataset.coin);SW.sfx('coin');vPay();return}
  if(pc){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPay();return}
  if(e.target.id==='payOk'){const sum=S.paid.reduce((a,b)=>a+b,0),T=total();
    if(sum===T){S.step='done';SW.good();SW.sfx('cash');SW.confetti(30);W(LN.r_bye);const st=S.sorry<=1?3:S.sorry<=3?2:1;later(()=>{SW.finish(st,'Em gọi món bằng tiếng Anh giỏi quá! 🍽️',`<p>Số lần phải nói lại: <b>${S.sorry}</b></p>`);stop()},2000)}
    else{SW.sfx('no');SW.toast(sum<T?`Chưa đủ! Còn thiếu $${T-sum}`:`Dư rồi! Bớt $${sum-T} nhé`)}}}

SW.GAMES.restaurant={title:'Nhà hàng của Ms.Uyên',en:'RESTAURANT',host:'chef',
 story:'Ms.Uyên mở nhà hàng! Em là bồi bàn: khách giơ tay thì đi tới bàn hỏi “Are you ready to order?”, nghe khách gọi món, ghi vào sổ, gửi bếp, bếp nấu xong thì bưng ra <b>đúng bàn</b>. Level 4 em đổi vai làm khách: <b>nói</b> để gọi món, hỏi giá và trả tiền.',
 levels:[
  {t:'Phục vụ 2 bàn',d:'Khách gọi 1 món · lời gọi có hình + chữ · không tính giờ'},
  {t:'Phục vụ 3 bàn',d:'Khách gọi 2 món trong 1 câu · chỉ có chữ · khách chờ có giới hạn'},
  {t:'Phục vụ 4 bàn',d:'Chỉ nghe, sổ không có chữ · có số lượng (two…) · khách khó tính'},
  {t:'🎤 Em là khách',d:'Nói để gọi món ăn + đồ uống (máy nghe), nói sai thì không được phục vụ · hỏi giá và trả tiền'},
 ],
 start(el,lv){stop();SW.css('rs2-css',css);if(lv===3)startGuest(el);else startWaiter(el,lv)},
 stop};
})();
