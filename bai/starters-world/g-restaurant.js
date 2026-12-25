/* 🍔 NHÀ HÀNG CỦA MS.UYÊN (bản 2 – phục vụ tận bàn)
   L1–L3: khách vào ngồi, giơ tay → em đi tới bàn nhận order (khách nói 1 câu liền) → ghi sổ → gửi bếp → bếp nấu xong → bưng ra đúng bàn
   L4: em là khách – NÓI để gọi món (máy nghe), nói sai/thiếu lịch sự thì không được phục vụ, cuối cùng hỏi giá và trả tiền */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const CAST=['strawberry','tomato','apple','orange','lemon','peach','pineapple','bread','cookie','mushroom','flower','daisy','lettuce','frog','bear','bunny','cat','fox','penguin'];
const VO={};CAST.forEach((c,i)=>VO[c]=i%2?'b':'h');
const LN=SW_LINES;const ORDER=window.SW_ORDER;
const AH=new Set([...((window.SW_AUDIO||{}).h||[]),...((window.SW_AUDIO||{}).b||[]),...((window.SW_AUDIO2||{}).h||[])]);
const rec=s=>AH.has(SW.hsh(s.replace(/’/g,"'")));
const css=`
.pl .pxg{width:3.8em}.tk .pxg{width:3em}.dsh .pxg{width:3.6em}.tbl .pxg{width:4em}.bb .pxg{width:3.8em}.pm .pxg{width:5em}.wt-hold .pxg{width:3.2em}.pass .pxg{width:3.4em}
.r3d-host.rs-room{background:none}.r3d-host .tb .tbl{background:none;border-color:transparent;box-shadow:none}.r3d-host .tb .cu{opacity:0}.r3d-host .tb:hover{background:rgba(255,255,255,.18)}
.r3d-host .rs-kit{background:rgba(255,255,255,.9);backdrop-filter:blur(1px);background-image:none}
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
function stop(){if(!S)return;S.dead=true;S.r3d&&S.r3d.dispose();(S.tm||[]).forEach(t=>clearTimeout(t));clearInterval(S.iv);S=null}
const later=(f,ms)=>{if(!S)return;const s=S;const t=setTimeout(()=>{if(S===s&&!s.dead)f()},ms);s.tm.push(t)};
function foodItems(n){const r=SW.items(['fruit','veg','food','drink'],n);if(r.borrowed)SW.toast(`Your units don’t have much food, so the restaurant borrowed ${r.borrowed} dishes from other units 🍽️`,2600);return r.list}
const qn=(it,qi)=>it.q.length===1?1:qi+1;
const lineTxt=o=>o.it.q[o.qi];

/* ================= L1–L5: em là bồi bàn (bản 3 – 22/12 chị góp ý) =================
   Khách vào liên tục (hàng chờ ở cửa), giá món khác nhau từng ván.
   L1 cơ bản · L2 đồ chứa (a bowl of…) · L3 phụ bếp (I need a knife…) · L4 quầy pha chế (teaspoon/spoon) · L5 thu ngân tính tiền thối */
const RS=window.SW_RESTO;const HARD=/sw-(movers|flyers)/.test((SW.cfg&&SW.cfg.lid)||'');
const CFG=[{T:3,N:8,pair:0,qty:0,pat:0,show:'pic',mode:'basic'},
 {T:3,N:8,pair:1,qty:1,pat:160,show:'text',mode:'cont'},
 {T:3,N:8,pair:1,qty:1,pat:190,show:'text',mode:'cont',chef:1},
 {T:3,N:7,pat:190,show:'text',mode:'bar'},
 {T:3,N:7,pair:1,qty:1,pat:0,show:'text',mode:'cont',cash:1}];
/* ---- hình vẽ: đồ chứa, dụng cụ bếp, nguyên liệu pha chế (tự vẽ, viền nâu như sticker) ---- */
const L='#5b3a29',SWW=`stroke="${L}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const sv=b=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${b}</svg>`);
const ART={
 bottle:sv(`<rect x="40" y="8" width="20" height="14" rx="3" fill="#4dabf7" ${SWW}/><path d="M40 22h20v10l10 12v44a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V44l10-12z" fill="#d0ebff" ${SWW}/><rect x="30" y="52" width="40" height="20" fill="#74c0fc" ${SWW}/>`),
 cup:sv(`<path d="M18 34h54v34a16 16 0 0 1-16 16H34a16 16 0 0 1-16-16z" fill="#fff" ${SWW}/><path d="M72 42h6a10 10 0 0 1 0 20h-6" fill="none" ${SWW}/><path d="M18 46h54" stroke="#ff8fab" stroke-width="7"/><path d="M36 10c-5 6 5 10 0 18M52 10c-5 6 5 10 0 18" fill="none" stroke="#adb5bd" stroke-width="4" stroke-linecap="round"/>`),
 glass:sv(`<path d="M24 12h52l-7 76H31z" fill="#e7f5ff" ${SWW}/><path d="M28 44h44l-4 42H32z" fill="#a5d8ff"/><path d="M24 12h52l-7 76H31z" fill="none" ${SWW}/>`),
 plate:sv(`<ellipse cx="50" cy="58" rx="44" ry="20" fill="#fff" ${SWW}/><ellipse cx="50" cy="55" rx="28" ry="11" fill="#f1f3f5" stroke="#ced4da" stroke-width="3"/>`),
 bowl:sv(`<path d="M8 42h84a42 36 0 0 1-84 0z" fill="#ffd8a8" ${SWW}/><path d="M22 56h56" stroke="#ff922b" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="42" rx="42" ry="7" fill="#fff4e6" ${SWW}/>`),
 slice:sv(`<path d="M14 72L84 40v34H14z" fill="#ffe8cc" ${SWW}/><path d="M14 72L84 40v12L14 80z" fill="#ff8fab" ${SWW}/><path d="M14 80h70v-6" fill="none" ${SWW}/>`),
 knife:sv(`<path d="M14 64L70 18c10-6 18 2 12 12L36 82z" fill="#e9ecef" ${SWW}/><rect x="10" y="64" width="34" height="14" rx="6" transform="rotate(-40 27 71)" fill="#c2884a" ${SWW}/>`),
 fork:sv(`<path d="M38 8v26a12 12 0 0 0 24 0V8M50 8v24" fill="none" ${SWW}/><rect x="44" y="44" width="12" height="48" rx="6" fill="#ced4da" ${SWW}/>`),
 spoon:sv(`<ellipse cx="50" cy="24" rx="16" ry="20" fill="#e9ecef" ${SWW}/><rect x="45" y="42" width="10" height="50" rx="5" fill="#ced4da" ${SWW}/>`),
 tsp:sv(`<ellipse cx="50" cy="36" rx="10" ry="13" fill="#e9ecef" ${SWW}/><rect x="47" y="48" width="6" height="40" rx="3" fill="#ced4da" ${SWW}/>`),
 pan:sv(`<circle cx="40" cy="54" r="30" fill="#495057" ${SWW}/><circle cx="40" cy="54" r="20" fill="#868e96"/><rect x="66" y="48" width="30" height="12" rx="6" fill="#c2884a" ${SWW}/>`),
 pot:sv(`<path d="M16 36h68v40a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12z" fill="#ff8787" ${SWW}/><rect x="10" y="28" width="80" height="10" rx="5" fill="#fa5252" ${SWW}/><path d="M42 28v-8h16v8M8 50h8M84 50h8" fill="none" ${SWW}/>`),
 sugar:sv(`<rect x="14" y="44" width="30" height="30" rx="4" fill="#fff" ${SWW}/><rect x="50" y="44" width="30" height="30" rx="4" fill="#fff" ${SWW}/><rect x="32" y="14" width="30" height="30" rx="4" fill="#fff" ${SWW}/>`),
 icec:sv(`<rect x="18" y="20" width="60" height="60" rx="12" fill="#d0f4ff" ${SWW}/><path d="M32 34h14" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`),
};
const TOOLART={knife:ART.knife,fork:ART.fork,spoon:ART.spoon,pan:ART.pan,pot:ART.pot,bowl:ART.bowl,plate:ART.plate,cup:ART.cup,glass:ART.glass};
const BASEIMG={tea:'1f375',milk:'1f95b',lemonade:'1f34b',water:'1f4a7'};
const ADDIMG={sugar:ART.sugar,honey:PX.src('1f36f'),lemon:PX.src('1f34b'),ice:ART.icec};
const ADDLBL={sugar:'teaspoon of sugar',honey:'spoon of honey',lemon:'slice of lemon',ice:'ice cube'};
const im=(src,cls)=>`<img class="${cls||'ic'}" src="${src}" alt="">`;
const css3=`
.rs-top .q{display:flex;align-items:center;gap:.1em;margin-left:.6em;background:#fff;border:3px solid var(--ink);border-radius:14px;padding:0 .4em}
.rs-top .q img{width:1.7em;margin-left:-.4em}.rs-top .q b{font-size:.85rem;margin-left:.2em}
.pm{position:relative}.pm .pr,.mi .pr{position:absolute;top:-.5em;right:-.4em;background:var(--gold);border:2px solid var(--ink);border-radius:999px;padding:0 .35em;font-size:.78rem}
.crow{display:flex;gap:.4em;flex-wrap:wrap;margin:.3em 0}
.cb2{background:#fff;border:3px solid var(--ink);border-radius:14px;box-shadow:0 3px 0 var(--ink);padding:.15em .45em;display:flex;align-items:center;gap:.25em;font-weight:800}
.cb2 .ic,.cb2 img{width:2.1em;height:2.1em}.cb2.on{background:#ffe066;transform:translateY(-2px)}.cb2 .cnt{background:#ff6b6b;color:#fff;border-radius:999px;padding:0 .4em;font-size:.85rem}
.pl .ic{width:1.6em;height:1.6em}
.dsh .ic,.wt-hold .ic,.tk .ic{width:1.3em;height:1.3em}
.chefq{width:100%;background:#fff6b0;border:3px solid var(--ink);border-radius:14px;padding:.25em .4em;font-weight:800;font-size:.9rem;animation:nudge 1s infinite}@keyframes nudge{50%{transform:rotate(-2deg) scale(1.03)}}
.chefq:empty{display:none}
.shelf{display:grid;grid-template-columns:repeat(3,1fr);gap:.25em;width:100%}
.tl{background:#fff;border:3px solid var(--ink);border-radius:12px;box-shadow:0 2px 0 var(--ink);padding:.1em;display:flex;flex-direction:column;align-items:center;font-size:.66rem;font-weight:800;line-height:1.1}
.tl .ic{width:2.3rem;height:2.3rem}.tl.sm .ic{transform:scale(.62)}.tl.got{background:#c3f0b2}
.tk.pause{background:#ffe3e3}.tk.pause .cb i{background:#adb5bd}
.mixg{position:relative;width:6.5em;height:7em;margin:.2em auto}
.mixg>img.base{position:absolute;inset:0;width:100%;height:100%}
.mixg .adds{position:absolute;left:12%;right:12%;bottom:18%;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:.1em}
.mixg .adds img{width:1.4em;height:1.4em}
.bill{background:#fff;border:3px dashed var(--ink);border-radius:12px;padding:.4em .7em;min-width:15em;font-family:'Courier New',monospace;font-weight:700}
.bill .ln{display:flex;justify-content:space-between;gap:1em}.bill hr{border:0;border-top:3px dashed #adb5bd}
.cashbox{display:flex;gap:1em;flex-wrap:wrap;align-items:flex-start}
.kp{display:grid;grid-template-columns:repeat(5,3em);gap:.3em}.kp button{height:2.6em;border:3px solid var(--ink);border-radius:12px;background:#fff;box-shadow:0 3px 0 var(--ink);font-weight:900;font-size:1.05rem}
.kp button.ok{background:#8ce99a}.kp button.del{background:#ffc9c9}
.kin{font-size:1.5rem;font-weight:900;min-width:4em;background:#fff8d6;border:3px solid var(--ink);border-radius:12px;padding:.05em .4em;text-align:right;display:inline-block}
.money{display:flex;gap:.3em;flex-wrap:wrap;align-items:center}
.money .coin{width:3em;height:3em;font-size:.72rem}.money .coin.note{width:4.2em}
`;
let PRICE={};
function setPrices(menu){const lo=HARD?12:3,hi=HARD?48:25;const pool=shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i));PRICE={};menu.forEach((it,i)=>PRICE[it.w]=pool[i%pool.length])}
const pr=w=>PRICE[w]||3;
function startWaiter(el,lv){const C=CFG[lv];let items=foodItems(8);
  if(C.mode==='cont')items=items.filter(it=>RS.opts(it.w));
  if(C.mode==='cont'&&items.length<5){const more=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m)).filter(x=>RS.opts(x.w)&&!items.some(y=>y.w===x.w));items=items.concat(shuffle(more).slice(0,6-items.length))}
  const menu=shuffle(items).slice(0,Math.min(12,Math.max(8,items.length)));setPrices(menu);
  S={lv,C,menu,N:C.N,spawned:0,done:0,ok:0,bad:0,coins:0,tables:Array(C.T).fill(null),pass:[],hold:null,taking:null,note:[],selC:null,tm:[],castBag:[],tk:0,busy:false,tks:[],req:null,mix:{b:null,a:[0,0,0,0]},bill:null};
  const kit=C.mode==='bar'?`<h4>🍹 BAR</h4><div class="mixg" id="mixg"></div><div class="pass" id="pass"><small>Drink ready · tap to carry</small></div>`
   :`<h4>🍳 KITCHEN</h4><img class="pxi chef" src="${PX.cast('chef','happy')}"><div class="chefq" id="chefq"></div>${C.chef?`<div class="shelf" id="shelf">${RS.TOOLS.map((t,j)=>`<button class="tl ${t.sz==='small'?'sm':''}" data-tool="${j}">${im(TOOLART[t.id])}${esc(t.t)}</button>`).join('')}</div>`:''}<div class="stove" id="stove"></div><div class="pass" id="pass"><small>Food ready · tap to carry</small></div>`;
  el.innerHTML=`<div class="rs-top"><img class="px stk" src="${PX.src('1f37d')}" style="width:1.8em"><b>${['Table service','Containers: a bowl of…','Kitchen helper','Drinks bar','Cashier'][lv]}</b><span class="q" id="queue"></span><span class="note">${C.cash?'When a customer shows 💵, tap the table to take the money':'Tap a table when a customer 🙋 puts a hand up to take the order'}</span><b class="nm">${SW.shopName('KITCHEN')}</b></div>
   <div class="rs-room" id="room"><div class="rs-floor">${S.tables.map((_,i)=>`<div class="tb empty" data-t="${i}"><span class="no">${i+1}</span><div class="bb bub"></div><img class="pxi cu" src="" style="visibility:hidden"><div class="tbl"></div>${C.pat?'<div class="pat"><i style="width:100%"></i></div>':''}</div>`).join('')}</div>
    <div class="rs-kit" id="kit">${kit}</div>
    <img class="pxi wt" id="wt" src="${PX.cast(SW.st.hero,'happy',{tray:1})}"><div class="wt-hold" id="hold"></div></div>
   <div class="rs-pad" id="pad"></div>`;
  el.addEventListener('click',onClick);vPad();hud();vQueue();vMix();SW.line('r_hi');
  S.r3d=SW.room3d($('#room'),{kind:'resto',anchors:[{sel:'.tb .tbl',type:'table',who:['.tb','.cu']}],walker:{sel:'#wt',who:()=>SW.st.hero,opt:{tray:true}}});
  for(let i=0;i<C.T;i++)later(spawn,700+i*1700);
  S.iv=setInterval(tick,250)}
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip">🙂 ${S.done}/${S.N} customers</span><span class="chip coins"><img class="px stk" src="${PX.src('1fa99')}"> ${S.coins}</span><span class="chip">✔ ${S.ok} · ✘ ${S.bad}</span>`}
function vQueue(){const q=$('#queue');if(!q)return;const n=S.N-S.spawned;if(!S.castBag.length)S.castBag=shuffle(CAST);const nx=S.castBag.slice(-Math.min(4,n)).reverse();
  q.innerHTML=n>0?'🚪'+nx.map(c=>`<img class="pxi" src="${PX.cast(c,'happy')}">`).join('')+`<b>${n} waiting</b>`:'🚪 <b>No one waiting</b>'}
/* ---- order ---- */
const itemOf=w=>S.menu.find(x=>x.w===w)||Object.assign({w},SW_ITEMS[w]);
const cText=o=>RS.phrase(o.it.w,o.it,o.c,o.n);
function mkOrder(){const C=S.C;
  if(C.mode==='bar'){const all=RS.barAll();const [b,a]=pick(all);return{bar:{b,a},o:[{bar:1,b,a}],s:RS.drink(b,a)}}
  if(C.mode==='cont'){const set=new Set(S.menu.map(x=>x.w));let cand=(window.SW_CORD||[]).filter(o=>o.every(([w])=>set.has(w)));
    if(!C.pair)cand=cand.filter(o=>o.length===1);else if(Math.random()<.65){const two=cand.filter(o=>o.length===2);if(two.length>=3)cand=two}
    if(cand.length){const r=pick(cand);const o=r.map(([w,c,n])=>({it:itemOf(w),c,n}));return{o,s:RS.ORDER(o.map(cText))}}
    const it=pick(S.menu);const o=[{it,c:RS.opts(it.w)[0],n:1}];return{o,s:RS.ORDER(o.map(cText))}}
  const M=S.menu;
  for(let t=0;t<40;t++){let its;if(!C.pair)its=[pick(M)];
    else{const dr=M.filter(x=>x.k==='drink'),fo=M.filter(x=>x.k!=='drink');its=dr.length&&fo.length&&Math.random()<.5?[pick(fo),pick(dr)]:shuffle(fo).slice(0,2)}
    const o=its.map((it,i)=>({it,qi:C.qty&&it.q.length>1&&!(i===1&&it.k==='drink')?(Math.random()<.6?1:0):0}));o.forEach(x=>x.n=qn(x.it,x.qi));
    if(o.length===2&&o[0].it===o[1].it)continue;
    const s=ORDER(o.map(lineTxt));if(rec(s)||t>30)return{o,s}}
  const it=pick(M);return{o:[{it,qi:0,n:1}],s:ORDER([it.q[0]])}}
const oPic=o=>o.bar?SW.pic(BASEIMG[RS.BASE[o.b].id])+o.a.map(([a,n])=>im(ADDIMG[RS.ADD[a].id])+`<b>×${n}</b>`).join(''):(o.c?im(ART[o.c]):'')+SW.pic(o.it.img)+(o.n>1?`<b>×${o.n}</b>`:'');
function spawn(){if(!S)return;const i=S.tables.findIndex(x=>!x);if(i<0||S.spawned>=S.N)return;S.spawned++;
  if(!S.castBag.length)S.castBag=shuffle(CAST);const who=S.castBag.pop();const od=mkOrder();
  S.tables[i]={who,v:VO[who],o:od.o,s:od.s,st:'hand',t0:Date.now(),pat:S.C.pat?S.C.pat*SW.st.gs*1000:0,face:'ok'};drawT(i,true);SW.sfx('pop');vQueue()}
function drawT(i,isNew){const c=S.tables[i];const el=$(`[data-t="${i}"]`);if(!el)return;const cu=el.querySelector('.cu'),bb=el.querySelector('.bb'),tbl=el.querySelector('.tbl');
  if(!c){el.className='tb empty';cu.style.visibility='hidden';bb.innerHTML='';bb.className='bb bub';tbl.innerHTML='';return}
  el.className='tb'+(isNew?' in':'');cu.style.visibility='visible';cu.dataset.who=c.who;cu.dataset.face=c.face;cu.src=PX.cast(c.who,c.face);
  let b='',cls='bb bub';const sh=S.C.show;
  if(c.st==='hand'){b='🙋 Excuse me!';cls+=' hand'}
  else if(c.st==='taking'){b=sh==='pic'?c.o.map(o=>SW.pic(o.it.img)).join('')+'<span>'+esc(c.s)+'</span>':sh==='text'?'<span>'+esc(c.s)+'</span> 🔊':'🔊 <span>(listen to the order)</span>'}
  else if(c.st==='wait'){b=sh==='pic'?'⏳ '+c.o.map(oPic).join(''):'⏳'}
  else if(c.st==='eat'){b='😋 Yummy!'}
  else if(c.st==='bill'){b='💵 Bill, please!';cls+=' hand'}
  else if(c.st==='pay'){b='💵 …'}
  bb.className=cls;bb.innerHTML=b;if(isNew)tbl.innerHTML=''}
function tick(){if(!S)return;
  // bếp nấu (dừng khi bếp đang cần dụng cụ)
  S.tks.forEach(k=>{if(k.pause)return;k.p+=250/k.dur;const b=$(`#tk${k.id} .cb i`);if(b)b.style.width=Math.min(100,k.p*100)+'%';
    if(C2(k)&&k.p>.35&&!k.asked&&!S.req&&Math.random()<.5){k.asked=true;chefAsk(k)}else if(k.p>.35)k.asked=true;
    if(k.p>=1)cooked(k)});
  S.tables.forEach((c,i)=>{if(!c||!c.pat||!['hand','taking','wait'].includes(c.st))return;const l=1-(Date.now()-c.t0)/c.pat;const bar=$(`[data-t="${i}"] .pat`);if(bar){bar.firstChild.style.width=Math.max(0,l*100)+'%';bar.classList.toggle('low',l<.3)}
  if(l<=0){S.bad++;SW.bad();SW.sfx('no');c.face='angry';c.st='gone';drawT(i);SW.line('r_hungry',c.v);if(S.taking===i){S.taking=null;S.note=[];vPad()}
    S.pass=S.pass.filter(d=>d.c!==c);S.tks.filter(k=>k.c===c).forEach(k=>{$('#tk'+k.id)&&$('#tk'+k.id).remove();if(S.req&&S.req.k===k)chefDone(true)});S.tks=S.tks.filter(k=>k.c!==c);
    if(S.hold&&S.hold.c===c){S.hold=null;vHold()}vPass();leave(i,c)}})}
const C2=k=>S.C.chef;
function leave(i,c){later(()=>{if(S.tables[i]===c){S.tables[i]=null;drawT(i)}S.done++;hud();if(S.done>=S.N)end();else later(spawn,700)},1300)}
/* ---- phụ bếp ---- */
function chefAsk(k){const all=RS.chefAll();const ix=pick(all.filter(x=>x.length===(Math.random()<.7?2:1)));S.req={k,ix,got:[]};k.pause=true;$('#tk'+k.id)&&$('#tk'+k.id).classList.add('pause');vChef();
  (async()=>{await SW.line('k_help','h');if(S&&S.req)SW.say(RS.need(ix.map(j=>RS.TOOLS[j])),'h')})()}
function vChef(){const q=$('#chefq');if(!q)return;const r=S.req;
  q.innerHTML=r?`🙋 ${S.C.show==='audio'?'(listen to the chef)':esc(RS.need(r.ix.map(j=>RS.TOOLS[j])))} <button class="pb sm" data-k="chef">🔊</button><br><small>Tap the right thing on the shelf to give to the chef!</small>`:'';
  $$('#shelf .tl').forEach(b=>b.classList.toggle('got',!!r&&r.got.includes(+b.dataset.tool)))}
function tool(j){const r=S.req;if(!r){SW.toast('The chef doesn’t need anything yet – wait until the chef 🙋 asks');return}
  const t=RS.TOOLS[j];if(r.got.includes(j))return;
  if(r.ix.includes(j)){r.got.push(j);SW.sfx('pop');vChef();if(r.got.length===r.ix.length){SW.good();SW.sfx('ok');S.ok++;hud();chefDone()}}
  else{S.bad++;SW.bad();SW.sfx('no');hud();SW.line('k_wrong','h');SW.toast(`The chef doesn’t need <b>${esc(t.t)}</b>. Listen again 👂`)}}
function chefDone(silent){const r=S.req;if(!r)return;S.req=null;r.k.pause=false;$('#tk'+r.k.id)&&$('#tk'+r.k.id).classList.remove('pause');vChef();if(!silent)SW.line('k_thanks','h')}
function cooked(k){S.tks=S.tks.filter(x=>x!==k);$('#tk'+k.id)&&$('#tk'+k.id).remove();const c=k.c;if(S.tables[k.i]!==c||c.st!=='wait')return;S.pass.push({t:k.i,c,o:c.o});vPass();vPad();SW.sfx('ding')}
/* ---- waiter đi tới phần tử ---- */
function walk(el){return new Promise(r=>{const room=$('#room');if(!room||!el){r();return}const R=room.getBoundingClientRect(),E=el.getBoundingClientRect();const w=$('#wt');
  const tb=el.classList.contains('tb');const x=tb?E.left-R.left+E.width*.5+E.width*.17:E.left-R.left+E.width/2-w.offsetWidth/2,y=tb?E.top-R.top+E.height-w.offsetHeight*1.02:E.top-R.top+Math.min(E.height*.55,R.height-w.offsetHeight);
  w.style.left=Math.max(0,x)+'px';w.style.top=Math.max(0,y)+'px';const h=$('#hold');h.style.left=Math.max(0,x)+w.offsetWidth*.55+'px';h.style.top=Math.max(0,y)+w.offsetHeight*.25+'px';SW.sfx('step');setTimeout(r,520)})}
function vHold(){$('#hold').innerHTML=S.hold?S.hold.o.map(oPic).join(''):''}
function vPass(){$('#pass').innerHTML=S.pass.length?S.pass.map((d,j)=>`<button class="dsh ${S.hold===d?'sel':''}" data-d="${j}">${d.o.map(oPic).join('')}</button>`).join(''):`<small>${S.C.mode==='bar'?'Drink ready':'Food ready'} · tap to carry</small>`}
function vMix(){const g=$('#mixg');if(!g)return;const m=S.mix;const B=m.b!=null?RS.BASE[m.b]:null;
  g.innerHTML=(B?im(ART[B.c],'base')+`<div class="adds">${SW.pic(BASEIMG[B.id])}${m.a.map((n,a)=>Array(n).fill(im(ADDIMG[RS.ADD[a].id])).join('')).join('')}</div>`:im(ART.glass,'base')+'<div class="adds" style="opacity:.5">❔</div>')}
function hint(){const hasHand=S.tables.some(c=>c&&c.st==='hand'),bill=S.tables.some(c=>c&&c.st==='bill');
  return S.hold?'🍽️ You’re carrying – tap <b>the table that ordered</b> to serve it.':bill?'💵 A customer wants to pay – tap that table.':S.req?'👩‍🍳 The chef needs something – tap the shelf in the kitchen!':S.pass.length?'🔔 Ready! Tap the food on the counter to carry it.':hasHand?'🙋 A customer has a hand up – tap that table to take the order.':'Waiting for customers…'}
function vPad(){const p=$('#pad');if(!p)return;const C=S.C;
  if(S.bill){vBill();return}
  if(S.taking==null){p.innerHTML=`<h4>📝 Order pad</h4><p class="note" style="margin:.2em 0">${hint()}</p>`;return}
  const hd=(t,btn)=>`<h4>${t} <button class="pb sm" data-k="rep">🔊 Listen again</button><span class="sp" style="flex:1"></span><button class="pb sm" data-k="clr">🧽 Start again</button><button class="pb go" data-k="send">${btn}</button></h4>`;
  const lbl=C.show==='audio';
  if(C.mode==='bar'){const m=S.mix;
    p.innerHTML=hd(`🍹 Make a drink for table ${S.taking+1}`,'🥤 Pha xong')+`<div class="note">1️⃣ Choose a glass · 2️⃣ Tap the things to add (tap more times = for more spoons/slices/pieces)</div>
     <div class="crow">${RS.BASE.map((b,j)=>`<button class="cb2 ${m.b===j?'on':''}" data-base="${j}">${im(ART[b.c])}${SW.pic(BASEIMG[b.id])}${esc(b.t)}</button>`).join('')}</div>
     <div class="crow">${RS.ADD.map((a,j)=>`<button class="cb2" data-add="${j}">${im(ADDIMG[a.id])}${a.id==='sugar'?im(ART.tsp):a.id==='honey'?im(ART.spoon):''}${ADDLBL[a.id]}${m.a[j]?`<span class="cnt">${m.a[j]}</span>`:''}</button>`).join('')}</div>`;return}
  const lines=S.note.length?S.note.map((x,j)=>`<span class="pl">${x.c?im(ART[x.c]):''}${SW.pic(x.it.img)}<b>${C.mode==='cont'?esc(lbl?'':cText(x)):(x.n>1?SW.n2w(x.n)+' ':'')+(lbl?'':esc(x.it.w))}</b><button data-rm="${j}">−</button></span>`).join(''):'<span class="note">The pad is empty…</span>';
  p.innerHTML=hd(`📝 Order for table ${S.taking+1}`,'🍳 Send to the kitchen')+(C.mode==='cont'?`<div class="note">1️⃣ Choose a container · 2️⃣ tap the food (tap twice = two …)</div><div class="crow">${['bottle','cup','glass','plate','bowl','slice'].map(c=>`<button class="cb2 ${S.selC===c?'on':''}" data-c="${c}">${im(ART[c])}${c}</button>`).join('')}</div>`:`<span class="note">Tap food to write it down${C.qty?' (tap more times = for more)':''}</span>`)+
   `<div class="pad-lines">${lines}</div><div class="pad-menu">${S.menu.map(it=>`<button class="pm" data-m="${esc(it.w)}">${SW.pic(it.img)}${lbl?'':`<b>${esc(it.w)}</b>`}<span class="pr">$${pr(it.w)}</span></button>`).join('')}</div>`}
async function takeOrder(i){const c=S.tables[i];S.taking=i;S.note=[];S.selC=null;S.mix={b:null,a:[0,0,0,0]};vMix();c.st='taking';S.busy=true;await walk($(`[data-t="${i}"]`));if(!S)return;
  drawT(i);vPad();await SW.line('r_order');if(!S||S.tables[i]!==c)return;await SW.say(c.s,c.v);if(S)S.busy=false}
function wrong(i,c){S.bad++;SW.bad();SW.sfx('no');$('#pad').classList.add('shake');setTimeout(()=>$('#pad')&&$('#pad').classList.remove('shake'),400);SW.toast('That’s not the order! Listen to the customer again 👂');
  (async()=>{await SW.line('r_sorry');if(S&&S.tables[i]===c)await SW.say(c.s,c.v)})();hud()}
function sendNote(){const i=S.taking,c=S.tables[i];const C=S.C;
  if(C.mode==='bar'){const m=S.mix,o=c.o[0];if(m.b==null){SW.toast('Choose a glass first 🥤');return}
    const want=[0,0,0,0];o.a.forEach(([a,n])=>want[a]=n);if(m.b!==o.b||want.some((n,j)=>n!==m.a[j])){wrong(i,c);return}
    SW.sfx('ok');SW.good();S.ok++;c.st='wait';drawT(i);S.taking=null;SW.line('b_mix','h');S.mix={b:null,a:[0,0,0,0]};vMix();S.pass.push({t:i,c,o:c.o});vPass();vPad();hud();return}
  if(!S.note.length){SW.toast('Write the order on the pad first ✏️');return}
  const ok=S.note.length===c.o.length&&c.o.every(o=>S.note.some(x=>x.it.w===o.it.w&&x.n===o.n&&(!o.c||x.c===o.c)));
  if(!ok){wrong(i,c);return}
  SW.sfx('ok');SW.good();c.st='wait';drawT(i);S.taking=null;S.note=[];vPad();
  const id=++S.tk;$('#stove').insertAdjacentHTML('beforeend',`<div class="tk" id="tk${id}"><b>#${i+1}</b>${c.o.map(oPic).join('')}<span class="cb"><i></i></span></div>`);
  S.tks.push({id,i,c,p:0,dur:(2000+700*c.o.length)*SW.st.gs})}
async function serve(i){const c=S.tables[i],d=S.hold;if(!c||!d)return;S.busy=true;await walk($(`[data-t="${i}"]`));S.busy=false;if(!S)return;
  if(d.c===c){S.hold=null;vHold();S.pass=S.pass.filter(x=>x!==d);vPass();c.st='eat';c.face='happy';drawT(i);
    $(`[data-t="${i}"] .tbl`).innerHTML=c.o.map(o=>o.bar?SW.pic(BASEIMG[RS.BASE[o.b].id]):SW.pic(o.it.img)).join('');S.ok++;SW.good();SW.sfx('ok');
    const tip=c.pat?Math.max(0,Math.round(3*(1-(Date.now()-c.t0)/c.pat))):2;
    SW.line('r_yum',c.v);hud();vPad();
    if(S.C.cash){later(()=>{if(S.tables[i]!==c)return;c.st='bill';c.face='ok';drawT(i);SW.line('r_bill',c.v);vPad()},2600);return}
    const earn=(S.C.mode==='bar'?5+c.o[0].a.length*2:c.o.reduce((a,o)=>a+pr(o.it.w)*o.n,0))+tip;S.coins+=earn;
    const hp=document.createElement('div');hp.className='heart-up';hp.textContent='💖 +'+earn;$(`[data-t="${i}"]`).appendChild(hp);later(()=>SW.sfx('cash'),500);
    later(()=>{if(S.tables[i]===c){S.tables[i]=null;drawT(i)}S.done++;hud();if(S.done>=S.N)end();else later(spawn,700)},2000)}
  else{S.bad++;SW.bad();SW.sfx('no');c.face='angry';drawT(i);$(`[data-t="${i}"]`).classList.add('shake');SW.line('r_wrong',c.v);if(c.pat)c.t0-=c.pat*.12;hud();later(()=>{if(S.tables[i]===c){c.face='ok';drawT(i)}},1500)}}
/* ---- thu ngân: cộng tổng rồi tính tiền thối ---- */
function openBill(i){const c=S.tables[i];const tot=c.o.reduce((a,o)=>a+pr(o.it.w)*o.n,0);
  const notes=HARD?[50,100,200]:[20,50,100];let give=notes.find(v=>v>tot)||notes[notes.length-1]*Math.ceil(tot/notes[notes.length-1]);
  let paid=[give];if(HARD&&Math.random()<.5){const ex=[2,5,10].find(e=>((give+e-tot)%10===0||(give+e-tot)%5===0)&&give+e-tot>0);if(ex&&ex!==give)paid.push(ex)}
  if(!HARD&&give-tot<=0)give+=20;
  S.bill={i,c,tot,paid,sum:paid.reduce((a,b)=>a+b,0),step:'tot',v:''};c.st='pay';drawT(i);vPad()}
function vBill(){const B=S.bill,c=B.c;const p=$('#pad');
  p.innerHTML=`<h4>💵 Bill for table ${B.i+1}</h4><div class="cashbox"><div class="bill"><div class="ln"><span>${SW.shopName('KITCHEN')}</span></div><hr>${c.o.map(o=>`<div class="ln"><span>${esc(cText(o))}</span><span>${o.n>1?o.n+' × ':''}$${pr(o.it.w)}</span></div>`).join('')}<hr>
   <div class="ln"><span>TOTAL</span><span>${B.step==='tot'?'$ ?':'$'+B.tot}</span></div>${B.step==='chg'?`<div class="ln"><span>CUSTOMER PAID</span><span>$${B.sum}</span></div><div class="ln"><span>CHANGE</span><span>$ ?</span></div>`:''}</div>
   <div><p style="margin:.1em 0 .3em"><b>${B.step==='tot'?'1️⃣ Add up the total:':'2️⃣ The customer gives you '+B.paid.map(v=>'$'+v).join(' + ')+' – how much change?'}</b></p>
    ${B.step==='chg'?`<div class="money">${B.paid.map(v=>`<span class="coin ${v>=5?'note':''}">$${v}</span>`).join('')}</div>`:''}
    <div style="margin:.4em 0"><span class="kin">$ ${B.v||'…'}</span></div>
    <div class="kp">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-kp="${n}">${n}</button>`).join('')}<button class="del" data-kp="del">⌫</button><button class="ok" data-kp="ok" style="grid-column:span 4">✔ Done</button></div></div></div>`}
function kp(k){const B=S.bill;if(k==='del'){B.v=B.v.slice(0,-1);vBill();return}
  if(k!=='ok'){if(B.v.length<4)B.v+=k;SW.sfx('tap');vBill();return}
  const want=B.step==='tot'?B.tot:B.sum-B.tot;
  if(+B.v===want){SW.sfx('ok');SW.good();
    if(B.step==='tot'){B.step='chg';B.v='';SW.line('c_here',B.c.v);vBill();return}
    S.ok++;S.coins+=B.tot;const i=B.i,c=B.c;S.bill=null;SW.line('c_right',c.v);SW.sfx('cash');c.st='eat';c.face='happy';drawT(i);
    const hp=document.createElement('div');hp.className='heart-up';hp.textContent='💖 +'+B.tot;$(`[data-t="${i}"]`).appendChild(hp);hud();vPad();
    later(()=>{if(S.tables[i]===c){S.tables[i]=null;drawT(i)}S.done++;hud();if(S.done>=S.N)end();else later(spawn,700)},1500)}
  else{S.bad++;SW.bad();SW.sfx('no');hud();SW.line('c_bad',B.c.v);SW.toast(B.step==='tot'?'Add up the bill again ➕':`Take $${B.sum} minus $${B.tot} ➖`,2400);B.v='';vBill()}}
function onClick(e){if(!S)return;const g=s=>e.target.closest(s);const t=g('[data-t]'),m=g('[data-m]'),rm=g('[data-rm]'),k=g('[data-k]'),d=g('[data-d]'),cc=g('[data-c]'),tl=g('[data-tool]'),ba=g('[data-base]'),ad=g('[data-add]'),kk=g('[data-kp]');
  if(kk&&S.bill){kp(kk.dataset.kp);return}
  if(tl){tool(+tl.dataset.tool);return}
  if(ba&&S.taking!=null){S.mix.b=+ba.dataset.base;SW.sfx('pop');vMix();vPad();return}
  if(ad&&S.taking!=null){if(S.mix.b==null){SW.toast('Choose a glass first 🥤');return}const j=+ad.dataset.add;S.mix.a[j]=(S.mix.a[j]+1)%4;SW.sfx(S.mix.a[j]?'pop':'tap');vMix();vPad();return}
  if(cc&&S.taking!=null){S.selC=cc.dataset.c;SW.sfx('tap');vPad();return}
  if(rm){const x=S.note[+rm.dataset.rm];x.n--;if(x.n<=0)S.note.splice(+rm.dataset.rm,1);SW.sfx('tap');vPad();return}
  if(m&&S.taking!=null){const it=S.menu.find(x=>x.w===m.dataset.m);
    if(S.C.mode==='cont'&&!S.selC){SW.toast('Choose a container first (bottle, cup, glass, plate, bowl, slice), then tap the food 🥣');return}
    const x=S.note.find(y=>y.it===it&&y.c==S.selC);if(x){if(!S.C.qty){SW.toast('Only one of each in this level');return}x.n=Math.min(2,x.n+1)}else{if(S.note.length>=2){SW.toast('Customers order 2 things at most 😉');return}S.note.push({it,n:1,c:S.selC})}SW.sfx('pop');vPad();return}
  if(k){const K=k.dataset.k;if(K==='rep'){const c=S.tables[S.taking];c&&SW.say(c.s,c.v)}else if(K==='chef'){S.req&&SW.say(RS.need(S.req.ix.map(j=>RS.TOOLS[j])),'h')}else if(K==='clr'){S.note=[];S.mix={b:null,a:[0,0,0,0]};vMix();vPad()}else if(K==='send')sendNote();return}
  if(d){if(S.busy)return;if(S.taking!=null||S.bill){SW.toast('Finish table '+((S.taking??S.bill.i)+1)+' first 📝');return}const x=S.pass[+d.dataset.d];S.busy=true;walk($('#kit')).then(()=>{S&&(S.busy=false);if(!S)return;S.hold=x;vHold();vPass();vPad();SW.sfx('pop')});return}
  if(t){if(S.busy)return;const i=+t.dataset.t,c=S.tables[i];if(!c)return;
    if(S.hold){serve(i);return}
    if(S.bill){if(S.bill.i!==i)SW.toast('Finish the bill for table '+(S.bill.i+1)+' first 💵');return}
    if(c.st==='bill'){if(S.taking!=null){SW.toast('Send the order for table '+(S.taking+1)+' first, then take the money');return}S.busy=true;walk(t).then(()=>{S&&(S.busy=false);S&&openBill(i)});return}
    if(c.st==='hand'){if(S.taking!=null&&S.taking!==i){SW.toast('You’re taking the order for table '+(S.taking+1)+' – finish that first');return}takeOrder(i);return}
    if(c.st==='taking'){SW.say(c.s,c.v);return}
    if(c.st==='wait'){SW.toast(S.pass.some(d=>d.c===c)?'This table’s food is ready, get it from the counter 🔔':S.req?'The chef is waiting for that thing! 🔪':'The chef is cooking for this table… ⏳')}}}
function end(){const r=S.ok/(S.N*(S.C.cash?2:1)+(S.C.chef?0:0));const st=S.bad<=1&&S.done>=S.N?3:S.bad<=4?2:1;
  SW.finish(st,`Great job! You served ${S.N} customers`,`<p class="coins" style="justify-content:center;font-size:1.3rem"><img class="px stk" src="${PX.src('1fa99')}"> ${S.coins} xu · ✘ ${S.bad} mistakes</p>`);stop()}

/* ================= L6: em là khách – NÓI để gọi món ================= */
function startGuest(el){const items=foodItems(10);const all=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m));
  const need=(k,n)=>{const have=items.filter(it=>k==='drink'?it.k==='drink':it.k!=='drink').length;if(have<n)shuffle(all.filter(x=>(k==='drink'?x.k==='drink':['food','fruit'].includes(x.k))&&!items.some(y=>y.w===x.w))).slice(0,n-have).forEach(x=>items.push(x))};need('food',6);need('drink',3);
  const fo=shuffle(items.filter(x=>x.k!=='drink')).slice(0,9),dr=shuffle(items.filter(x=>x.k==='drink')).slice(0,4);
  S={lv:5,menu:fo.concat(dr),tray:[],sorry:0,step:'',tm:[],paid:[],gotFood:false,gotDrink:false};
  el.innerHTML=`<div class="rs-top"><b>🎤 You are the customer</b><span class="note">Order in English. Say a whole polite sentence to get served!</span><b class="nm">${SW.shopName('KITCHEN')}</b></div>
  <div class="c4"><div class="menuboard"><h3>~ MENU ~</h3><h5>🍽️ FOOD</h5><div class="mgrid">${fo.map(mi).join('')}</div><h5>🥤 DRINKS</h5><div class="mgrid">${dr.map(mi).join('')}</div></div>
   <div class="sc"><div class="talk"><img class="pxi" src="${PX.cast('waiter','happy')}"><div class="bub" id="wsay">…</div></div>
    <div class="talk me"><img class="pxi" src="${SW.hero('happy')}"><div class="bub" id="msay" style="background:#e8f7ff">…</div></div>
    <div id="act"></div><div><b>🍽️ Your table</b><div class="cart" id="cart"></div></div></div></div>`;
  el.addEventListener('click',payClick);vCart();hud4();S.r3d=SW.room3d($('.c4',el),{kind:'resto'});
  (async()=>{await W(LN.r_menu);ask('eat')})()}
const mi=it=>`<div class="mi" data-say="${esc(it.w)}">${SW.pic(it.img)}<b>${esc(it.w)}</b><span class="pr">$${it.p}</span></div>`;
function hud4(){$('#hud').innerHTML=`<span class="chip">🙉 Say it again: ${S.sorry}</span><span class="chip">🍽️ ${S.tray.length} items</span>`}
async function W(t){$('#wsay').textContent=t;await SW.say(t,'b')}
const total=()=>S.tray.reduce((a,x)=>a+x.it.p*x.n,0);
function vCart(){$('#cart').innerHTML=(S.tray.length?S.tray.map(x=>SW.pic(x.it.img)+(x.n>1?`<b>×${x.n}</b>`:'')).join(''):'<span class="note">Nothing yet</span>')+`<b class="tot">Total: $${total()}</b>`}
const HINT={eat:"I'd like a burger, please. · Can I have some rice, please?",drink:"I'd like a glass of milk, please. · Can I have some juice, please?",else:"No, thank you. · Yes, I'd like … , please.",bill:"How much is it? · Can I have the bill, please?"};
async function ask(step){if(!S)return;S.step=step;const q={eat:LN.r_eat,drink:LN.r_drink,else:LN.r_else,bill:''}[step];
  if(step==='bill'){$('#wsay').textContent='😊 …';$('#act').innerHTML='';const b=document.createElement('div');$('#act').appendChild(b);
    const t=await SW.speak(b,{ask:'All done! Ask for the bill in English.',hint:HINT.bill});return hear(t)}
  await W(q);if(!S||S.step!==step)return;$('#act').innerHTML='';const b=document.createElement('div');$('#act').appendChild(b);
  const t=await SW.speak(b,{ask:'Answer the waiter!',hint:HINT[step]});hear(t)}
async function hear(t){if(!S)return;$('#msay').textContent=t;const step=S.step;
  if(step==='bill'){if(SW.howmuch(t)){const T=total();const s=`That's ${T} dollars, please.`;SW.sfx('ok');SW.good();await W(s);pay()}else{S.sorry++;hud4();SW.sfx('no');await W(LN.r_sorry);ask('bill')}return}
  const found=SW.find(t,S.menu);
  if(step==='else'&&!found.length&&SW.no(t)){SW.sfx('ok');await W(LN.s_ok);ask('bill');return}
  if(!found.length){const other=SW.find(t,Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m)));S.sorry++;hud4();SW.sfx('no');SW.bad();
    if(other.length){await W(LN.r_nothave);SW.toast(`There’s no “${esc(other[0].it.w)}” on the menu. Look at the MENU and order again 📋`,2600)}else{await W(LN.r_sorry);SW.toast('Say something from the MENU 📋',2200)}
    ask(step);return}
  if(!SW.polite(t)){S.sorry++;hud4();SW.sfx('no');SW.bad();await W(LN.r_sorry);SW.toast('Say a whole polite sentence: <b>I\'d like … , please.</b> or <b>Can I have … , please?</b>',3200);ask(step);return}
  SW.sfx('ok');SW.good();await W(LN.r_ok);
  for(const f of found){const x=S.tray.find(y=>y.it===f.it);if(x)x.n+=f.n;else S.tray.push({it:f.it,n:f.n});if(f.it.k==='drink')S.gotDrink=true;else S.gotFood=true;
    const src=$(`.mi[data-say="${CSS.escape(f.it.w)}"]`);await SW.fly(SW.pic(f.it.img),src,$('#cart'),520);if(!S)return;SW.sfx('pop');vCart()}
  hud4();ask(!S.gotFood?'eat':!S.gotDrink?'drink':'else')}
function pay(){S.step='pay';const T=total();
  $('#act').innerHTML=`<div class="bub"><b>💵 Pay exactly $${T}</b> – tap the money in your wallet to put it on the plate (tap it on the plate to take it back)<div class="row"><div class="wallet">${[1,2,5,10].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div></div><div class="row"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Pay</button></div></div>`;vPay()}
function vPay(){$('#plate').innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">The plate is empty</span>'}
function payClick(e){if(!S)return;const sy=e.target.closest('[data-say]');if(sy){SW.say(sy.dataset.say);return}
  if(S.step!=='pay')return;const co=e.target.closest('[data-coin]'),pc=e.target.closest('[data-pc]');
  if(co){S.paid.push(+co.dataset.coin);SW.sfx('coin');vPay();return}
  if(pc){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPay();return}
  if(e.target.id==='payOk'){const sum=S.paid.reduce((a,b)=>a+b,0),T=total();
    if(sum===T){S.step='done';SW.good();SW.sfx('cash');SW.confetti(30);W(LN.r_bye);const st=S.sorry<=1?3:S.sorry<=3?2:1;later(()=>{SW.finish(st,'Great ordering in English! 🍽️',`<p>Times you said it again: <b>${S.sorry}</b></p>`);stop()},2000)}
    else{SW.sfx('no');SW.toast(sum<T?`Not enough! You need $${T-sum}`:`Too much! Take back $${sum-T}`)}}}

SW.GAMES.restaurant={title:'Your Restaurant',en:'RESTAURANT',host:'chef',
 story:'You open a restaurant with your name and customers keep coming! You are the waiter: when a customer puts a hand up, take the order, write it down, send it to the kitchen and carry it to <b>the right table</b>. In higher levels you say the right <b>containers</b> (a bowl of…), <b>help the chef</b> with kitchen things, <b>make</b> drinks and work as the <b>cashier</b> giving change. In the last level you are the customer and <b>say</b> to order food.',
 levels:[
  {t:'Serve 3 tables',d:'Customers keep coming · 1 dish each · pictures + words'},
  {t:'Containers',d:'“a bowl of soup and two glasses of milk” · choose bottle / cup / glass / plate / bowl / slice'},
  {t:'Kitchen helper',d:'Serve and help the chef: “I need a knife and a big bowl.” – give the right thing'},
  {t:'Drinks bar',d:'“a cup of tea with two teaspoons of sugar” · teaspoon / spoon / slice / ice cubes'},
  {t:'Cashier',d:'Customers finish and ask for the bill: add it up and give change'},
  {t:'🎤 You are the customer',d:'Say your order for food + drinks; if it’s wrong, you don’t get served · ask the price and pay'},
 ],
 start(el,lv){stop();SW.css('rs2-css',css+css3);if(lv===5)startGuest(el);else startWaiter(el,lv)},
 stop};
})();
