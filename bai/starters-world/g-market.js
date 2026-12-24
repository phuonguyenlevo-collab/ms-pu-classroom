/* 🛒 SIÊU THỊ (bản 2 – 22/12 chị góp ý)
   L1–L3: em ở TRONG siêu thị, mẹ nhờ mua bằng 1 câu liền (đồ ăn + quần áo + đồ chơi…), em đi tới đúng khu có biển tên, lấy đồ bỏ xe, ra quầy tự tính tiền
   L4–L5: em làm THU NGÂN – khách xếp hàng liên tục; giỏ khách là CHỮ → bấm HÌNH trên máy tính tiền (L4), giỏ là HÌNH → bấm CHỮ (L5); cộng tổng + thối tiền; giá đổi liên tục
   (L6 nói – g-shop.js) · hình 3D Fluent Emoji (MIT) */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const HARD=/sw-(movers|flyers)/.test((SW.cfg&&SW.cfg.lid)||'');
const B3=((SW.cfg&&SW.cfg.base)||'')+'img3d/';const H3=new Set(window.SW_3D||[]);
const p3=(code,cls)=>{const [c,k]=String(code).split('*');return Array(+k||1).fill(c.split('+').map(x=>H3.has(x)?`<img class="p3 ${cls||''}" src="${B3+x}.webp" alt="">`:SW.pic(x,cls)).join('')).join('')};
SW.pic3=p3;
const SECS=[{id:'f',n:'FRUIT & VEG',ic:'1f34e',k:['fruit','veg'],c:'#b2f2bb',d:'#2f9e44'},{id:'b',n:'BAKERY & FOOD',ic:'1f950',k:['food'],c:'#ffe8a3',d:'#e67700'},
 {id:'d',n:'DRINKS',ic:'1f9c3',k:['drink'],c:'#a5d8ff',d:'#1971c2'},{id:'c',n:'CLOTHES',ic:'1f457',k:['clothes'],c:'#fcc2d7',d:'#c2255c'},
 {id:'t',n:'TOYS & HOME',ic:'1f9f8',k:['toy','home'],c:'#d0bfff',d:'#6741d9'},{id:'s',n:'SCHOOL',ic:'1f4da',k:['school'],c:'#ffd8a8',d:'#d9480f'}];
const KINDS=['fruit','veg','food','drink','clothes','toy','school','home'];
const secOf=it=>SECS.find(s=>s.k.includes(it.k));
const item=w=>Object.assign({w},SW_ITEMS[w]);
const qf=(it,n)=>it.q[Math.min(n,it.q.length)-1];
const ASK=ph=>`Can you buy ${ph.length===3?ph[0]+', '+ph[1]+' and '+ph[2]:ph[0]+' and '+ph[1]} please?`;
const css=`
.r3d-host.store{background:none}.r3d-host .sec .rack{background:none!important;border-color:transparent;box-shadow:none}.r3d-host .sec .tier{border-bottom-color:transparent}
.r3d-host .chk .ctr{background:none;border-color:transparent}.r3d-host.mk-right .screen{box-shadow:0 8px 18px rgba(0,0,0,.35),0 5px 0 var(--ink)}
.stage.market{background:#f1f8ff;display:grid;grid-template-columns:minmax(14em,19em) 1fr;gap:0}
.mk-left{background:linear-gradient(#fff3d6,#ffe8b0);border-right:5px solid var(--ink);padding:.7em;display:flex;flex-direction:column;gap:.6em}
.mk-mum{display:flex;align-items:flex-end;gap:.4em}.mk-mum img{width:4.6em}.mk-mum .bubble{flex:1;font-size:.95rem}
.paper{background:#fffdf5;border:3px solid var(--ink);box-shadow:0 4px 0 rgba(0,0,0,.2);padding:.6em .7em .5em 1.3em;position:relative;transform:rotate(-1deg);background-image:repeating-linear-gradient(transparent 0 1.9em,#bcd7ff 1.9em 2em)}
.paper:before{content:'';position:absolute;top:-.7em;left:45%;width:1.2em;height:1.2em;border-radius:50%;background:#e63946;border:3px solid var(--ink)}
.paper h4{margin:.1em 0 .3em;font-family:'Baloo 2';font-size:.75rem}
.li{display:flex;align-items:center;gap:.35em;min-height:2em;font-size:1.05rem}
.li .p3{width:2em}.li.ok{color:#2b9a3a}.li.ok:after{content:'✔';margin-left:auto;font-size:1.3em}.li.hid{color:#999}
.mk-cart{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.45em;min-height:5em}
.mk-cart .cv{display:flex;flex-wrap:wrap;gap:.3em;margin-top:.3em}.mk-cart .ci{display:flex;align-items:center;border:2px solid var(--ink);border-radius:14px;padding:.05em .3em;background:#f3f3f3;cursor:pointer}
.mk-cart .ci .p3{width:2.2em}.mk-cart .ci b{color:#e63946}
.mk-right{display:flex;flex-direction:column;min-width:0}
/* cảnh siêu thị */
.store{position:relative;height:17.5em;overflow:hidden;border-bottom:5px solid var(--ink);
 background:linear-gradient(#e3fafc 0 46%,#99e9f2 46% 48%,transparent 48%),repeating-conic-gradient(#f8f0e3 0 25%,#efe2cc 0 50%) 0 100%/3.2em 3.2em}
.store .roof{position:absolute;left:0;right:0;top:0;height:1.9em;background:repeating-linear-gradient(90deg,#ff6b6b 0 2.2em,#fff 2.2em 4.4em);border-bottom:4px solid var(--ink);display:flex;align-items:center;justify-content:center}
.store .roof b{background:#e63946;color:#fff;border:3px solid var(--ink);border-radius:12px;padding:0 .8em;font-family:'Baloo 2';letter-spacing:2px;text-shadow:2px 2px 0 var(--ink)}
.secs{position:absolute;left:.4em;right:7.6em;top:2.6em;display:flex;gap:.45em}
.sec{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;cursor:pointer;border:0;background:none;padding:0}
.sec .sg{border:3px solid var(--ink);border-radius:12px;padding:.1em .35em;font-weight:900;font-size:.72rem;display:flex;align-items:center;gap:.2em;box-shadow:0 3px 0 var(--ink);white-space:nowrap;position:relative;color:#fff;text-shadow:1px 1px 0 var(--ink)}
.sec .sg:before,.sec .sg:after{content:'';position:absolute;top:-.75em;width:3px;height:.7em;background:var(--ink)}.sec .sg:before{left:20%}.sec .sg:after{right:20%}
.sec .sg .p3{width:1.5em}
.sec .rack{margin-top:.35em;width:100%;height:8.6em;border:4px solid var(--ink);border-radius:10px 10px 4px 4px;box-shadow:0 5px 0 rgba(0,0,0,.25);display:grid;grid-template-rows:repeat(3,1fr);overflow:hidden;transition:transform .15s}
.sec:hover .rack{transform:translateY(-3px)}.sec.on .rack{outline:4px solid #ffd43b;outline-offset:2px}
.sec .tier{border-bottom:5px solid #b07a4a;display:flex;align-items:flex-end;justify-content:center;gap:.05em;padding:0 .2em}
.sec .tier .p3,.sec .tier img{width:1.7em;margin-bottom:-.1em}
.sec .sg img{width:1.5em}.mk-item img{width:4.4em}.pb3 img{width:2.8em}.basket .bi img{width:2.4em}.li img{width:2em}.mk-cart .ci img{width:2.2em}.scan .ln img{width:1.6em}.shelf2 h3 img{width:1.8em}
.chk{position:absolute;right:.4em;top:3.4em;width:7em;display:flex;flex-direction:column;align-items:center;cursor:pointer;background:none;border:0}
.chk .sg{background:#2b8a3e;color:#fff;border:3px solid var(--ink);border-radius:12px;font-weight:900;font-size:.75rem;padding:.1em .4em;box-shadow:0 3px 0 var(--ink)}
.chk .ctr{margin-top:.4em;width:100%;height:4.4em;background:linear-gradient(#868e96 0 24%,#dee2e6 24%);border:4px solid var(--ink);border-radius:10px;position:relative}
.chk .ctr img{position:absolute;width:2.6em;left:50%;top:.2em;transform:translateX(-50%)}
.hero{position:absolute;bottom:.2em;height:5.4em;display:flex;align-items:flex-end;transition:left .7s ease;left:1em;z-index:3;pointer-events:none}
.hero img.pxi{height:100%}.hero .trl{width:3.6em;margin-left:-.6em}.hero.walk img.pxi{animation:bob .3s infinite alternate}@keyframes bob{to{transform:translateY(-4px)}}
.shopper{position:absolute;bottom:.6em;height:3.8em;opacity:.9;z-index:2;animation:wander 9s linear infinite}
@keyframes wander{0%{left:10%}50%{left:70%}100%{left:10%}}
/* kệ phóng to */
.shelf2{flex:1;padding:.6em .8em;display:grid;grid-template-columns:repeat(auto-fill,minmax(7em,1fr));gap:1.2em .6em;align-content:start;position:relative;
 background:repeating-linear-gradient(#fffaf0 0 8.6em,#c08552 8.6em 9.2em,#8b5a2b 9.2em 9.5em)}
.shelf2 h3{grid-column:1/-1;margin:0;display:flex;align-items:center;gap:.4em;font-family:'Baloo 2'}
.shelf2 h3 .p3{width:1.8em}
.mk-item{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:.1em;padding:.1em;position:relative}
.mk-item .p3,.mk-item img.px{width:4.4em;filter:drop-shadow(0 4px 0 rgba(0,0,0,.18));transition:transform .15s}.mk-item:hover .p3{transform:translateY(-4px) scale(1.06)}
.mk-item .tag{background:#fff;border:2px solid var(--ink);border-radius:12px;padding:0 .35em;font-size:.88rem;display:flex;gap:.3em;font-weight:800}.mk-item .tag i{font-style:normal;color:#e63946}
.mk-foot{display:flex;gap:.6em;align-items:center;flex-wrap:wrap;padding:.5em .8em;border-top:5px solid var(--ink);background:#fff8e7}
/* thanh toán + máy tính tiền */
.paybox{padding:.8em;display:flex;gap:1em;flex-wrap:wrap;align-items:flex-start}
.rcpt{background:#fff;border:3px dashed var(--ink);padding:.5em .8em;font-family:'Courier New',monospace;font-weight:700;min-width:15em}
.rcpt div{display:flex;justify-content:space-between;gap:1em}.rcpt hr{border:0;border-top:3px dashed #adb5bd}
.kp{display:grid;grid-template-columns:repeat(5,3em);gap:.3em}.kp button{height:2.6em;border:3px solid var(--ink);border-radius:12px;background:#fff;box-shadow:0 3px 0 var(--ink);font-weight:900;font-size:1.05rem}
.kp button.ok{background:#8ce99a}.kp button.del{background:#ffc9c9}
.kin{font-size:1.5rem;font-weight:900;min-width:4em;background:#fff8d6;border:3px solid var(--ink);border-radius:12px;padding:.05em .4em;text-align:right;display:inline-block}
.wallet{display:flex;gap:.45em;flex-wrap:wrap;align-items:center}
.coin{width:3.3em;height:3.3em;border-radius:50%;background:#ffca3a;border:4px solid var(--ink);box-shadow:inset -4px -4px 0 #e0a100,0 3px 0 var(--ink);font-family:'Baloo 2';font-weight:800;font-size:.85rem;display:flex;align-items:center;justify-content:center}
.coin.note{border-radius:12px;width:4.6em;background:#9be37a;box-shadow:inset -4px -4px 0 #5fb23e,0 3px 0 var(--ink)}
.plate{min-width:10em;min-height:3.6em;border:4px dashed var(--ink);border-radius:50px;display:flex;gap:.3em;align-items:center;justify-content:center;padding:.3em;background:#fff;flex-wrap:wrap}
.plate .coin{width:2.5em;height:2.5em;font-size:.65rem}
.pos{display:grid;grid-template-columns:1fr 15em;gap:.8em;padding:.7em;flex:1}
.screen{background:#1d3557;border:5px solid var(--ink);border-radius:16px;padding:.5em;box-shadow:0 5px 0 var(--ink)}
.screen h4{color:#a8dadc;margin:.1em 0 .4em;font-family:'Baloo 2';display:flex;justify-content:space-between}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.4em,1fr));gap:.4em}
.pb3{background:#f1faee;border:3px solid var(--ink);border-radius:12px;padding:.2em;display:flex;flex-direction:column;align-items:center;position:relative;min-height:4.6em;justify-content:center;font-weight:900;font-size:.95rem}
.pb3 .p3{width:2.8em}.pb3 .pr{position:absolute;top:-.5em;right:-.3em;background:var(--gold);border:2px solid var(--ink);border-radius:999px;padding:0 .35em;font-size:.75rem}
.pb3:active{transform:translateY(2px)}
.scan{background:#fff;border:4px solid var(--ink);border-radius:14px;padding:.4em .6em;font-family:'Courier New',monospace;font-weight:700;min-height:6em}
.scan .ln{display:flex;align-items:center;gap:.3em;justify-content:space-between}.scan .ln .p3{width:1.6em}.scan button{border:0;background:#ff6b6b;color:#fff;border-radius:50%;width:1.4em;height:1.4em;font-weight:900}
.cust{display:flex;align-items:flex-end;gap:.4em}.cust img.pxi{width:5em}
.basket{background:#fff;border:4px solid var(--ink);border-radius:8px 8px 20px 20px;padding:.4em .6em;position:relative;margin-top:.7em;background-image:repeating-linear-gradient(45deg,#ffe8cc 0 6px,#fff 6px 12px)}
.basket:before{content:'';position:absolute;left:20%;right:20%;top:-1.1em;height:1.2em;border:4px solid var(--ink);border-bottom:0;border-radius:20px 20px 0 0}
.basket .bi{display:flex;align-items:center;gap:.3em;font-size:1.1rem;font-weight:800;background:#fff;border-radius:8px;padding:0 .3em;margin:.15em 0}.basket .bi .p3{width:2.4em}
.queue{display:flex;align-items:flex-end}.queue img{width:2.6em;margin-right:-.6em}
.newp{animation:pulse .6s 3}@keyframes pulse{50%{transform:scale(1.15)}}
@media(max-width:820px){.stage.market{grid-template-columns:1fr}.mk-left{border-right:0;border-bottom:5px solid var(--ink)}.pos{grid-template-columns:1fr}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.r3d&&S.r3d.dispose();S.tm&&S.tm.stop();(S.to||[]).forEach(clearTimeout);S=null}
const later=(f,ms)=>{if(!S)return;const s=S;s.to.push(setTimeout(()=>{if(S===s)f()},ms))};
function prices(list){const lo=HARD?5:2,hi=HARD?45:20;const pool=shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i));const P={};list.forEach((w,i)=>P[w]=pool[i%pool.length]);return P}
const AH=new Set([...((window.SW_AUDIO||{}).h||[]),...((window.SW_AUDIO2||{}).h||[])]);const rec=s=>AH.has(SW.hsh(s));
function mkList(nItems){const sel=new Set(SW.words().map(x=>x.w));let L=(window.SW_MLIST||[]).filter(o=>(!nItems||o.length===nItems)&&o.every(([w])=>SW_ITEMS[w]));
  const mine=L.filter(o=>o.some(([w])=>sel.has(w)));if(mine.length>=4)L=mine;
  const rl=L.filter(o=>rec(ASK(o.map(([w,n])=>qf(item(w),n)))));if(rl.length>=4)L=rl;
  const o=pick(L.filter(o=>!S.used.has(JSON.stringify(o)))||L)||pick(L);S.used.add(JSON.stringify(o));return o.map(([w,n])=>({it:item(w),n}))}
function hud(){if(!S)return;$('#hud').innerHTML=S.role==='shop'?`<span class="chip">🧾 Lượt ${Math.min(S.r+1,S.R)}/${S.R}</span><span class="chip">✘ ${S.err}</span>${S.tm?`<span class="chip" id="mkT">⏱</span>`:''}`
  :`<span class="chip">🙂 ${S.done}/${S.N} khách</span><span class="chip coins"><img class="px stk" src="${PX.src('1fa99')}"> ${S.coins}</span><span class="chip">✘ ${S.err}</span>`}
/* ================= L1–L3: em đi mua ================= */
const CFG=[{n:2,show:'pic',pay:'exact'},{n:0,show:'text',pay:'total'},{n:3,show:'audio',pay:'change',time:200}];
function beginShop(el,lv){const C=CFG[lv];S={role:'shop',lv,C,R:4,r:0,err:0,used:new Set(),to:[],cart:[],stage:'shop',sec:null,paid:[]};
  el.innerHTML=`<div class="mk-left"><div class="mk-mum"><img class="pxi" src="${PX.cast('mum','happy')}"><div class="bubble" id="mumSay">…</div></div>
   <div class="paper"><h4>SHOPPING LIST</h4><div id="list"></div></div><div class="mk-cart"><b>🛒 Xe đẩy của em</b><div class="cv" id="cart"></div></div></div>
   <div class="mk-right" id="mkR"></div>`;SW.chibiBox&&setTimeout(()=>SW.chibiBox(el.querySelector('.mk-mum img.pxi'),'mum','happy'),50);
  el.addEventListener('click',click);round()}
function round(){const C=S.C;S.L=mkList(C.n);S.P=prices([]);S.cart=[];S.stage='shop';S.paid=[];S.sec=null;S.tm&&S.tm.stop();S.tm=null;
  // hàng trên kệ: đồ trong danh sách + đồ cùng khu (ưu tiên unit đã chọn)
  const sel=new Set(SW.words().map(x=>x.w));const all=Object.keys(SW_ITEMS).filter(w=>KINDS.includes(SW_ITEMS[w].k));S.shelf={};
  SECS.forEach(s=>{const need=S.L.filter(x=>s.k.includes(x.it.k)).map(x=>x.it.w);const pool=all.filter(w=>s.k.includes(SW_ITEMS[w].k)&&!need.includes(w));
    const fill=shuffle(pool.filter(w=>sel.has(w))).concat(shuffle(pool.filter(w=>!sel.has(w))));S.shelf[s.id]=shuffle(need.concat(fill.slice(0,Math.max(0,7-need.length)))).map(item)});
  S.P=prices(Object.values(S.shelf).flat().map(x=>x.w));
  if(C.time){S.tm=SW.timer(C.time,(l)=>{const t=$('#mkT');if(t){t.textContent='⏱ '+Math.ceil(l)+'s';t.style.background=l<20?'#ffb3b3':''}if(Math.ceil(l)===20&&!S.warn){S.warn=1;SW.line('m_close','h')}},()=>{if(!S||S.stage!=='shop')return;SW.sfx('lose');S.err+=2;SW.toast('⏰ Hết giờ! Siêu thị đóng cửa mất rồi…',2200);S.r++;later(()=>S.r>=S.R?end():round(),2200)})}
  S.warn=0;hud();vStore();vList();vCart();mumSay()}
function mumSay(){const s=ASK(S.L.map(x=>qf(x.it,x.n)));S.sent=s;
  $('#mumSay').innerHTML=S.C.show==='audio'?'🎧 Nghe mẹ nhờ mua nhé! <button class="say" id="mumAgain">🔊 Nghe lại</button>':esc(s)+' <button class="say" id="mumAgain">🔊</button>';
  (async()=>{if(S.r===0)await SW.line('m_mum','h');if(S)SW.say(s,'h')})()}
function vStore(){const R=$('#mkR');const hasCart=S.cart.length;
  R.innerHTML=`<div class="store" id="store"><div class="roof"><b>★ SUPERMARKET ★</b></div>
   <div class="secs">${SECS.map(s=>`<button class="sec ${S.sec===s.id?'on':''}" data-sec="${s.id}"><span class="sg" style="background:${s.d}">${p3(s.ic)}${s.n}</span>
     <span class="rack" style="background:${s.c}">${[0,1,2].map(t=>`<span class="tier">${S.shelf[s.id].slice(t*2,t*2+3).map(x=>p3(x.img)).join('')}</span>`).join('')}</span></button>`).join('')}</div>
   <button class="chk" data-chk><span class="sg">🧾 CHECKOUT</span><span class="ctr">${p3('1f4b5')}</span></button>
   <img class="pxi shopper" src="${PX.cast('lemon','happy')}" style="animation-delay:-3s"><div class="hero" id="hero"><img class="pxi" src="${SW.hero('happy')}">${p3('1f6d2','trl')}</div></div>
   <div class="shelf2" id="shelf2">${S.sec?vShelf():'<h3>👆 Bấm vào một khu (biển tên phía trên) để đi tới kệ hàng</h3>'}</div>
   <div class="mk-foot"><button class="pb go" data-chk>🧾 Ra quầy thanh toán</button><span class="note">Bấm đồ trong xe (bên trái) để bỏ ra.</span></div>`;
  placeHero(S.sec);S.r3d&&S.r3d.dispose();S.r3d=SW.room3d($('#store'),{kind:'market',anchors:[{sel:'.sec .rack',type:'rack',z:0,floor:1},{sel:'.chk .ctr',type:'counter',z:0,floor:1}],walker:[{sel:'#hero',who:()=>SW.st.hero,opt:{trolley:true},z:1.4,ax:.35,fit:1,tilt:-.05},{sel:'.shopper',who:()=>'lemon',z:.8,fit:1,tilt:-.05}]})}
function vShelf(){const s=SECS.find(x=>x.id===S.sec);return `<h3>${p3(s.ic)} ${s.n}</h3>`+S.shelf[s.id].map(it=>`<button class="mk-item" data-w="${esc(it.w)}">${p3(it.img)}<span class="tag">${S.C.show==='audio'?'':esc(it.w)+' '}<i>$${S.P[it.w]}</i></span></button>`).join('')}
function placeHero(id,anim){const h=$('#hero'),st=$('#store');if(!h||!st)return;const t=id==='chk'?st.querySelector('.chk'):id?st.querySelector(`[data-sec="${id}"]`):null;
  const R=st.getBoundingClientRect();const x=t?t.getBoundingClientRect().left-R.left+t.offsetWidth/2-h.offsetWidth/2:16;if(!anim){h.style.transition='none';h.style.left=x+'px';void h.offsetWidth;h.style.transition='';return Promise.resolve()}
  h.classList.add('walk');h.style.left=x+'px';SW.sfx('step');return new Promise(r=>setTimeout(()=>{h.classList.remove('walk');r()},720))}
function vList(){const C=S.C;$('#list').innerHTML=S.L.map(x=>{const ok=C.show!=='audio'&&have(x.it)===x.n;const t=qf(x.it,x.n);
  if(C.show==='audio')return `<div class="li hid">🎧 ……………</div>`;return `<div class="li ${ok?'ok':''}">${C.show==='pic'?p3(x.it.img):''}<span>${esc(t)}</span></div>`}).join('')}
function have(it){const c=S.cart.find(x=>x.it.w===it.w);return c?c.n:0}
function vCart(){$('#cart').innerHTML=S.cart.length?S.cart.map((x,j)=>`<span class="ci" data-cj="${j}" title="Bấm để bỏ ra">${p3(x.it.img)}${x.n>1?`<b>×${x.n}</b>`:''}</span>`).join(''):'<span class="note">Xe trống.</span>'}
const total=()=>S.L.reduce((a,x)=>a+S.P[x.it.w]*x.n,0);
function check(){const extra=S.cart.filter(c=>!S.L.some(x=>x.it.w===c.it.w));const less=S.L.filter(x=>have(x.it)<x.n);const more=S.L.filter(x=>have(x.it)>x.n);
  if(!extra.length&&!less.length&&!more.length){SW.good();SW.sfx('ok');S.tm&&S.tm.stop();placeHero('chk',true).then(()=>S&&payScreen());return}
  S.err++;SW.bad();SW.sfx('no');hud();let msg='',k='';
  if(extra.length){k='m_not';msg=`<b>${extra.map(c=>esc(c.it.w)).join(', ')}</b> không có trong lời mẹ dặn!`}
  else if(less.length){k='m_more';msg=S.C.show==='audio'?'Còn thiếu đồ rồi! Nghe lại lời mẹ nhé 🎧':`Còn thiếu: <b>${less.map(x=>esc(qf(x.it,x.n))).join(', ')}</b>`}
  else{k='m_many';msg=`Lấy dư rồi: <b>${more.map(x=>esc(x.it.w)).join(', ')}</b>`}
  SW.line(k,'h');SW.toast(msg,2600)}
function payScreen(){S.stage='pay';const T=total();const C=S.C;S.v='';S.step=C.pay==='exact'?'pay':'tot';
  const notes=HARD?[100,200]:[50,100];S.give=notes.find(v=>v>T)||notes[1];
  $('#shelf2').innerHTML=`<div class="paybox" style="grid-column:1/-1"><div class="cust"><img class="pxi" src="${PX.cast('cashier','happy')}"><div class="bubble" id="cSay">Hello! Let me see…</div></div>
   <div class="rcpt">${S.L.map(x=>`<div><span>${esc(qf(x.it,x.n))}</span><span>${x.n>1?x.n+' × ':''}$${S.P[x.it.w]}</span></div>`).join('')}<hr><div><b>TOTAL</b><b id="rT">${C.pay==='exact'?'$'+T:'$ ?'}</b></div><div id="rC"></div></div>
   <div id="payAct" style="flex:1;min-width:16em"></div></div>`;
  $('.mk-foot').innerHTML='<span class="note">💡 Nhìn giá trên hoá đơn để tự tính nhé!</span>';vPayAct()}
function kpHTML(q){return `<p style="margin:.2em 0"><b>${q}</b></p><div style="margin:.3em 0"><span class="kin">$ ${S.v||'…'}</span></div><div class="kp">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-kp="${n}">${n}</button>`).join('')}<button class="del" data-kp="del">⌫</button><button class="ok" data-kp="ok" style="grid-column:span 4">✔ Xong</button></div>`}
function vPayAct(){const a=$('#payAct');if(!a)return;const T=total();
  if(S.step==='tot'){a.innerHTML=kpHTML('➕ Cộng tổng tiền các món trên hoá đơn:');return}
  if(S.step==='chg'){a.innerHTML=`<p>Mẹ đưa em tờ <span class="coin note" style="display:inline-flex">$${S.give}</span> để trả.</p>`+kpHTML(`➖ Cô thu ngân thối lại cho em bao nhiêu?`);return}
  a.innerHTML=`<p><b>💵 Bấm tiền trong ví để trả đúng $${S.C.pay==='exact'?T:'(số em vừa tính)'}</b></p><div class="wallet">${[1,2,5,10,20,50].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div>
   <div class="row" style="margin-top:.5em"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Trả tiền</button></div>`;vPlate()}
function vPlate(){const p=$('#plate');if(!p)return;p.innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">Chưa đưa tiền</span>'}
function kpShop(k){if(k==='del'){S.v=S.v.slice(0,-1);vPayAct();return}if(k!=='ok'){if(S.v.length<4)S.v+=k;SW.sfx('tap');vPayAct();return}
  const T=total();const want=S.step==='tot'?T:S.give-T;
  if(+S.v===want){SW.good();SW.sfx('ok');
    if(S.step==='tot'){$('#rT').textContent='$'+T;$('#cSay').textContent=`That's ${T} dollars, please.`;if(T<=40)SW.say(`That's ${T} dollars, please.`,'b');S.v='';S.step=S.C.pay==='change'?'chg':'pay';vPayAct();return}
    $('#rC').innerHTML=`<div><span>PAID</span><span>$${S.give}</span></div><div><b>CHANGE</b><b>$${want}</b></div>`;$('#cSay').textContent=LN.m_change;SW.line('m_change','b');SW.sfx('cash');S.stage='done';later(thanks,1500)}
  else{S.err++;SW.bad();SW.sfx('no');hud();SW.toast(S.step==='tot'?'Cộng lại giá các món nhé (nhớ nhân số lượng) ➕':`Lấy $${S.give} trừ $${T} nhé ➖`,2400);S.v='';vPayAct()}}
function thanks(){$('#mumSay').textContent=LN.m_thanks;SW.line('m_thanks','h');SW.confetti(30);S.r++;hud();later(()=>{if(S.r>=S.R)end();else round()},2300)}
function click(e){if(!S)return;const t=e.target;const g=s=>t.closest(s);const sc=g('[data-sec]'),w=g('[data-w]'),cj=g('[data-cj]'),co=g('[data-coin]'),pc=g('[data-pc]'),kk=g('[data-kp]'),ch=g('[data-chk]');
  if(S.role==='cash'){cashClick(e);return}
  if(t.id==='mumAgain'){SW.say(S.sent,'h');return}
  if(kk&&S.stage==='pay'){kpShop(kk.dataset.kp);return}
  if(sc&&S.stage==='shop'){if(S.busy)return;S.sec=sc.dataset.sec;S.busy=true;$$('.sec').forEach(b=>b.classList.toggle('on',b===sc));placeHero(S.sec,true).then(()=>{if(!S)return;S.busy=false;$('#shelf2').innerHTML=vShelf();SW.sfx('door')});return}
  if(w&&S.stage==='shop'){const it=S.shelf[S.sec].find(x=>x.w===w.dataset.w);SW.sfx('pop');const c=S.cart.find(x=>x.it.w===it.w);if(c)c.n++;else S.cart.push({it,n:1});
    SW.fly(p3(it.img),w,$('#cart'),420).then(()=>{if(!S)return;vCart();vList()});return}
  if(cj&&S.stage==='shop'){const c=S.cart[+cj.dataset.cj];c.n--;if(!c.n)S.cart.splice(+cj.dataset.cj,1);SW.sfx('tap');vCart();vList();return}
  if(ch&&S.stage==='shop'){check();return}
  if(co&&S.stage==='pay'){S.paid.push(+co.dataset.coin);SW.sfx('coin');vPlate();return}
  if(pc&&S.stage==='pay'){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPlate();return}
  if(t.id==='payOk'&&S.stage==='pay'){const sum=S.paid.reduce((a,b)=>a+b,0),T=total();
    if(sum===T){S.stage='done';SW.good();SW.sfx('cash');later(thanks,300)}
    else{S.err++;SW.bad();SW.sfx('no');hud();SW.toast(sum<T?`Chưa đủ tiền! Còn thiếu $${T-sum}`:`Dư rồi! Bớt $${sum-T} nhé`)}}}
/* ================= L4–L5: em là thu ngân ================= */
const CAST=['strawberry','tomato','apple','orange','lemon','peach','pineapple','bread','cookie','mushroom','flower','daisy','lettuce','frog','bear','bunny','cat','fox','penguin'];
function beginCash(el,lv){S={role:'cash',lv,N:8,done:0,err:0,coins:0,to:[],used:new Set(),cast:shuffle(CAST),cust:null,scan:[],step:'scan',v:'',P:{},items:[]};
  el.innerHTML=`<div class="mk-left"><div class="row" style="justify-content:space-between"><b>🧑‍🤝‍🧑 Hàng chờ</b><div class="queue" id="queue"></div></div>
   <div class="cust" id="cust"></div><div class="basket" id="basket"></div><p class="note">${lv===3?'Giỏ của khách ghi bằng <b>chữ</b> → em bấm <b>hình</b> trên máy tính tiền.':'Giỏ của khách là <b>hình</b> → em bấm <b>chữ</b> trên máy tính tiền.'}</p></div>
   <div class="mk-right"><div class="pos"><div class="screen"><h4><span>🖥️ MÁY TÍNH TIỀN</span><span id="pnote"></span></h4><div class="pgrid" id="pgrid"></div></div>
   <div><div class="scan" id="scan"></div><div id="cAct" style="margin-top:.5em"></div></div></div></div>`;
  el.addEventListener('click',click);later(nextCust,500);S.r3d=SW.room3d($('.mk-right',el),{kind:'market',deco:1})}
function vQueue(){const n=S.N-S.done-1;$('#queue').innerHTML=S.cast.slice(0,Math.max(0,Math.min(5,n))).map(c=>`<img class="pxi" src="${PX.cast(c,'happy')}">`).join('')+(n>0?` <b>${n}</b>`:'')}
function nextCust(){if(!S)return;const who=S.cast.shift();S.cast.push(who);const L=mkList(0);
  if(S.done%2===0){S.items=null}// đổi giá & mặt hàng 2 khách 1 lần
  const sel=new Set(SW.words().map(x=>x.w));const all=Object.keys(SW_ITEMS).filter(w=>KINDS.includes(SW_ITEMS[w].k));
  const need=L.map(x=>x.it.w);const pool=shuffle(all.filter(w=>!need.includes(w)&&sel.has(w))).concat(shuffle(all.filter(w=>!need.includes(w)&&!sel.has(w))));
  const keep=S.items?S.items.filter(w=>!need.includes(w)):[];const fresh=!S.items;
  S.items=shuffle(need.concat(keep.length?keep.slice(0,10-need.length):pool.slice(0,10-need.length)));
  if(fresh)S.P=prices(all);
  S.cust={who,L};S.scan=[];S.step='scan';S.v='';
  $('#cust').innerHTML=`<img class="pxi" src="${PX.cast(who,'happy')}"><div class="bubble">Hello! 🛒</div>`;SW.chibiBox&&SW.chibiBox($('#cust img.pxi'),who,'happy');
  $('#basket').innerHTML=L.map(x=>S.lv===3?`<div class="bi">📝 ${esc(qf(x.it,x.n))}</div>`:`<div class="bi">${p3(x.it.img)}${x.n>1?`<b style="color:#e63946">×${x.n}</b>`:''}</div>`).join('');
  $('#pnote').innerHTML=fresh?'<b class="newp" style="color:#ffd43b">🔔 Giá mới!</b>':'';vQueue();vPos();vScan();SW.sfx('pop')}
function vPos(){$('#pgrid').innerHTML=S.items.map(w=>{const it=item(w);return `<button class="pb3" data-pw="${esc(w)}">${S.lv===3?p3(it.img):esc(w)}<span class="pr">$${S.P[w]}</span></button>`}).join('')}
const stot=()=>S.cust.L.reduce((a,x)=>a+S.P[x.it.w]*x.n,0);
function vScan(){const lines=S.scan.map((x,j)=>`<div class="ln"><span>${S.lv===3?p3(item(x.w).img):''}${esc(x.w)}${x.n>1?' ×'+x.n:''}</span><span>$${S.P[x.w]*x.n} ${S.step==='scan'?`<button data-rs="${j}">−</button>`:''}</span></div>`).join('');
  $('#scan').innerHTML=`<b>🧾 Đã quét</b>${lines||'<div class="note">Bấm hàng trên máy để quét…</div>'}`;
  const a=$('#cAct');
  if(S.step==='scan')a.innerHTML=`<button class="pb go" data-cdone>✔ Quét xong</button>`;
  else if(S.step==='tot')a.innerHTML=kpHTML('➕ Tổng cộng khách phải trả:');
  else{a.innerHTML=`<p>Khách đưa: ${S.paid.map(v=>`<span class="coin ${v>=5?'note':''}" style="display:inline-flex">$${v}</span>`).join(' ')}</p>`+kpHTML('➖ Em thối lại cho khách bao nhiêu?')}}
function cashClick(e){const g=s=>e.target.closest(s);const pw=g('[data-pw]'),rs=g('[data-rs]'),cd=g('[data-cdone]'),kk=g('[data-kp]');if(!S.cust)return;
  if(pw&&S.step==='scan'){const w=pw.dataset.pw;const x=S.scan.find(y=>y.w===w);if(x)x.n=Math.min(3,x.n+1);else S.scan.push({w,n:1});SW.sfx('tick');SW.sfx('pop');vScan();return}
  if(rs&&S.step==='scan'){const x=S.scan[+rs.dataset.rs];x.n--;if(!x.n)S.scan.splice(+rs.dataset.rs,1);vScan();return}
  if(cd){const L=S.cust.L;const ok=S.scan.length===L.length&&L.every(x=>S.scan.some(y=>y.w===x.it.w&&y.n===x.n));
    if(!ok){S.err++;SW.bad();SW.sfx('no');hud();SW.toast('Quét chưa đúng giỏ của khách! Xem lại từng món và số lượng nhé 🔎',2600);return}
    SW.good();SW.sfx('ok');S.step='tot';S.v='';vScan();return}
  if(kk){const k=kk.dataset.kp;if(k==='del'){S.v=S.v.slice(0,-1);vScan();return}if(k!=='ok'){if(S.v.length<4)S.v+=k;SW.sfx('tap');vScan();return}
    const T=stot();
    if(S.step==='tot'){if(+S.v!==T){S.err++;SW.bad();SW.sfx('no');hud();SW.toast('Cộng lại nhé (nhớ nhân số lượng) ➕');S.v='';vScan();return}
      SW.good();SW.sfx('ok');const notes=HARD?[50,100,200]:[20,50,100];let give=notes.find(v=>v>T)||200;const paid=[give];if(HARD&&Math.random()<.5){const ex=[1,2,5].find(e=>(give+e-T)%5===0);if(ex)paid.push(ex)}
      S.paid=paid;S.step='chg';S.v='';SW.line('c_here','b');$('#cust .bubble').textContent=LN.c_here;vScan();return}
    const want=S.paid.reduce((a,b)=>a+b,0)-T;
    if(+S.v!==want){S.err++;SW.bad();SW.sfx('no');hud();SW.line('c_bad','b');SW.toast(`Lấy $${S.paid.reduce((a,b)=>a+b,0)} trừ $${T} nhé ➖`,2400);S.v='';vScan();return}
    SW.good();SW.sfx('cash');S.coins+=T;S.done++;hud();$('#cust').innerHTML=`<img class="pxi" src="${PX.cast(S.cust.who,'happy')}"><div class="bubble">${esc(LN.c_right)} 💖</div>`;SW.chibiBox&&SW.chibiBox($('#cust img.pxi'),S.cust.who,'happy');SW.line('c_right','b');S.cust=null;
    if(S.done>=S.N)later(()=>{const st=S.err<=1?3:S.err<=4?2:1;SW.finish(st,'Em làm thu ngân giỏi quá! 🧾',`<p>${S.N} khách · ✘ ${S.err} lỗi</p>`);stop()},1500);else later(nextCust,1500)}}
function end(){const st=S.err<=1?3:S.err<=4?2:S.err<=8?1:0;SW.finish(st,st?'Mẹ khen em đi chợ giỏi quá! 🛒':'Thử lại nhé, nhớ nghe kĩ lời mẹ!');stop()}
SW.GAMES.market={title:'Đi siêu thị',en:'SUPERMARKET',host:'beanie',
 story:'Em đang ở trong siêu thị! Mẹ nhờ mua bằng 1 câu (đồ ăn, quần áo, đồ chơi…). Em đi tới đúng <b>khu có biển tên</b>, lấy đồ bỏ xe rồi ra quầy <b>tự tính tiền</b>. Level 4–5 em làm <b>thu ngân</b>: khách xếp hàng liên tục, em quét đúng hàng trên máy, cộng tổng và thối tiền. Giá đổi liên tục!',
 levels:[{t:'Mẹ nhờ mua (có hình)',d:'2 món khác khu · có hình + chữ · trả đúng tiền'},{t:'Đọc lời mẹ nhờ',d:'2–3 món nhiều chủ đề, có số lượng · tự cộng tổng tiền rồi trả'},{t:'Nghe mẹ nhờ',d:'Chỉ nghe, kệ không có chữ · tự cộng tiền + tính tiền thối · 200 giây'},
  {t:'Thu ngân: giỏ chữ',d:'8 khách · giỏ ghi chữ → bấm HÌNH trên máy · cộng tổng + thối tiền'},{t:'Thu ngân: giỏ hình',d:'8 khách · giỏ là hình → bấm CHỮ trên máy · giá đổi liên tục'}],
 start(el,lv){stop();SW.css('mk2-css',css);if(lv>=3)beginCash(el,lv);else beginShop(el,lv)},stop};
})();
