/* 🛒 SIÊU THỊ MỚI (chị duyệt hình 23/12) – lối chơi giống nhà hàng: khách đến, khách NÓI cần gì, em là nhân viên lấy đồ.
   L1 Quầy rau quả: khách gọi “Can I have three apples and two bananas, please?” → em lấy đúng loại, đúng số
   L2 Xe đẩy + thu ngân: đưa shopping cart / basket theo lời khách → khách tự đi mua → em quét hàng, cộng tiền, thối tiền
   L3 Quần áo + màu: “I'd like a red T-shirt, please.” → chọn đồ + màu → tính tiền
   L4 Phòng thử đồ: hỏi “What size are you?” → chọn size → khách thử: “It's too small. I need a bigger one.” → đổi size
   L5 Phối đồ: “I'm going to the beach. What should I wear?” → chọn 3 món hợp → tính tiền
   L6 🎤 Em là khách: NÓI để mua đồ, nói size, hỏi giá, trả tiền */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const M=window.SW_MART;if(!M)return;
const HARD=/sw-(movers|flyers)/.test((SW.cfg&&SW.cfg.lid)||'');
const css=`
.stage.market{display:flex;flex-direction:column;background:#fff6dc}
.mt-top{display:flex;align-items:center;gap:.6em;padding:.35em .8em;border-bottom:5px solid var(--ink);background:#fff;flex-wrap:wrap}
.mt-top .nm{margin-left:auto;font-family:'Baloo 2';background:#3fb68b;color:#fff;padding:.15em .8em;border:3px solid var(--ink);border-radius:14px;box-shadow:0 3px 0 var(--ink)}
.mt-top .q{display:flex;align-items:center;gap:.1em}.mt-top .q img{width:1.7em}
.mt-scene{--bh:74%;position:relative;min-height:17em;display:flex;align-items:flex-end;justify-content:space-between;padding:.4em 2em 0;border-bottom:5px solid var(--ink);overflow:hidden}
.mt-who{position:relative;display:flex;flex-direction:column;align-items:center;transition:transform .7s,opacity .7s}
.mt-who img{width:7.4em;display:block}.mt-who.gone{transform:translateX(-160%);opacity:0}.mt-who.in{animation:mtIn .7s}@keyframes mtIn{from{transform:translateX(-140%);opacity:0}}
.mt-who .pat{width:6em;height:.6em;border:3px solid var(--ink);border-radius:8px;background:#fff;overflow:hidden;margin:.2em 0 .3em}.mt-who .pat i{display:block;height:100%;background:#7ccf5a;transition:width .25s}.mt-who .pat.low i{background:#ff6b6b}
.mt-bub{position:absolute;bottom:calc(100% - 2.2em);left:72%;min-width:12em;max-width:min(30em,60vw);background:#fff;border:4px solid var(--ink);border-radius:20px;padding:.45em .8em;font-weight:900;font-size:1.08rem;box-shadow:0 4px 0 var(--ink);z-index:5;display:flex;gap:.4em;align-items:center;flex-wrap:wrap}
.mt-bub:empty{display:none}.mt-bub img{width:1.8em}.mt-bub .rp{border:0;background:#ffd23f;border:2px solid var(--ink);border-radius:50%;width:1.8em;height:1.8em;font-size:.9rem;cursor:pointer}
.mt-me .mt-bub{left:auto;right:60%;background:#fff6b0}
.mt-mid{flex:1;display:flex;justify-content:center;align-items:flex-end;gap:.6em;padding-bottom:.4em;min-height:6em}
.mt-mid .tray{background:#fff;border:4px solid var(--ink);border-radius:18px;padding:.3em .6em;display:flex;gap:.3em;flex-wrap:wrap;align-items:center;min-height:3.4em;min-width:9em;box-shadow:0 4px 0 var(--ink)}
.mt-mid .tray img,.mt-mid .tray svg{width:2.2em;height:2.2em}.mt-mid .tray .c{position:relative}.mt-mid .tray .c b{position:absolute;right:-.3em;bottom:-.3em;background:#e8453c;color:#fff;border:2px solid var(--ink);border-radius:9px;font-size:.75rem;padding:0 .25em}
.mt-panel{padding:.6em .8em;display:flex;flex-direction:column;gap:.6em}
.mt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.2em,1fr));gap:.5em}
.mt-it{background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);padding:.3em .2em;display:flex;flex-direction:column;align-items:center;gap:.1em;font-weight:800;cursor:pointer;position:relative;font-size:.95rem}
.mt-it img,.mt-it svg{width:3em;height:3em}.mt-it:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ink)}.mt-it.on{background:#fff0a8;transform:translateY(-3px)}
.mt-it .pr{position:absolute;right:-.3em;top:-.4em;background:#ffd23f;border:2px solid var(--ink);border-radius:9px;font-size:.78rem;padding:0 .3em}
.mt-it.done{opacity:.45}
.mt-row{display:flex;gap:.6em;align-items:center;flex-wrap:wrap}
.mt-sw{width:3em;height:3em;border-radius:50%;border:4px solid var(--ink);box-shadow:0 3px 0 var(--ink);cursor:pointer;position:relative}.mt-sw.on{outline:4px solid #ffd23f;outline-offset:2px;transform:translateY(-3px)}
.mt-sw small{position:absolute;top:100%;left:50%;transform:translateX(-50%);font-size:.7rem;font-weight:900;white-space:nowrap}
.mt-big{display:flex;gap:1em;justify-content:center}.mt-big .mt-it{width:11em}.mt-big .mt-it svg{width:7em;height:5em}
.mt-pv{background:#fff;border:4px dashed #c9a06a;border-radius:18px;padding:.3em .8em;display:flex;align-items:center;gap:.5em;min-height:4em}.mt-pv svg{width:3.6em;height:3.6em}
.mt-sz{width:3.4em;height:3.4em;border-radius:50%;border:4px solid var(--ink);background:#ffd23f;font-family:'Baloo 2';font-size:1.3rem;box-shadow:0 4px 0 var(--ink);cursor:pointer}
.mt-q{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.4em .9em;font-weight:900;box-shadow:0 4px 0 var(--ink);cursor:pointer}
.mt-cash{display:grid;grid-template-columns:minmax(14em,1fr) minmax(16em,1.2fr);gap:.8em}
.mt-bill{background:#fffdf3;border:3px solid var(--ink);border-radius:10px;padding:.4em .7em;font-family:'Courier New',monospace;font-weight:700}
.mt-bill .ln{display:flex;justify-content:space-between;gap:.5em}.mt-bill hr{border:0;border-top:2px dashed var(--ink)}
.mt-kp{display:grid;grid-template-columns:repeat(5,1fr);gap:.3em;max-width:22em}.mt-kp button{font-size:1.2rem;font-weight:900;border:3px solid var(--ink);border-radius:12px;background:#fff;padding:.25em;box-shadow:0 3px 0 var(--ink)}
.mt-kp .ok{background:#7ccf5a;color:#fff;grid-column:span 2}.mt-kp .del{background:#ffb3b3}
.mt-in{font-size:1.5rem;font-weight:900;background:#2d3a33;color:#9cff9c;border:3px solid var(--ink);border-radius:10px;padding:.1em .6em;min-width:5em;display:inline-block;text-align:right;font-family:'Courier New',monospace}
.mt-note{display:inline-flex;align-items:center;background:#bfe9c9;border:3px solid var(--ink);border-radius:8px;padding:.1em .5em;font-weight:900}
.mt-coin{border:3px solid var(--ink);border-radius:50%;width:3em;height:3em;background:#ffd23f;font-weight:900;box-shadow:0 3px 0 var(--ink)}.mt-coin.n{border-radius:10px;width:4em;background:#bfe9c9}
.mt-list{background:#fffdf5;border:3px solid var(--ink);border-radius:10px;padding:.4em .7em;transform:rotate(-1deg)}.mt-list .ln{display:flex;align-items:center;gap:.4em;font-weight:800}.mt-list .ln svg{width:2.4em;height:2.4em}.mt-list .ln.ok{opacity:.5;text-decoration:line-through}
.mt-curtain{position:absolute;inset:auto 0 0 0;height:100%;background:repeating-linear-gradient(90deg,#ff8fb3 0 22px,#ff6f9f 22px 30px);border-left:4px solid var(--ink);border-right:4px solid var(--ink);animation:mtC 1.6s forwards;z-index:4}@keyframes mtC{0%{transform:scaleY(0);transform-origin:top}20%,80%{transform:scaleY(1)}100%{transform:scaleY(0);transform-origin:top}}
@media(max-width:760px){.mt-cash{grid-template-columns:1fr}.mt-scene{padding:.4em .6em 0}}
`;
let S=null;
const later=(f,ms)=>{const s=S;const t=setTimeout(()=>{if(S===s&&S&&!S.dead)f()},ms);S&&S.to.push(t)};
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S.to.forEach(clearTimeout);S.r3d&&S.r3d.dispose();S=null}
const item=w=>Object.assign({w},(window.SW_ITEMS||{})[w]||{});
const pic=w=>{const it=item(w);return it.img?SW.pic(it.img):esc(w)};
const COLN=Object.keys(M.COL);
const cl=(w,c)=>{const o=M.CL.find(x=>x.w===w);const f=SW.martIT[o.a];return `<svg viewBox="-42 -42 84 84">${f(0,0,M.COL[c]||'#fff',1)}</svg>`};
const builds=['small',null,'adult','big'];
/* ---------- khung chung ---------- */
function frame(el,lv,title,hint){el.innerHTML=`<div class="mt-top"><b>${title}</b><span class="q" id="mtQ"></span><span class="note">${hint}</span><b class="nm">${lv===5?"TOM'S MALL":SW.shopName('MART')}</b></div>
 <div class="mt-scene" id="mtScene"><div class="mt-who" id="mtCu"><div class="mt-bub" id="mtCb"></div><img alt=""><div class="pat"><i style="width:100%"></i></div></div><div class="mt-mid" id="mtMid"></div><div class="mt-who mt-me" id="mtMe"><div class="mt-bub" id="mtMb"></div><img src="${PX.cast('me','happy',lv===5?{}:{apron:'#3fb68b'})}" alt=""></div></div>
 <div class="mt-panel" id="mtP"></div>`;S.r3d=SW.room3d($('#mtScene'),{kind:'market'});
 el.addEventListener('click',click)}
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip">🙂 ${S.done}/${S.N} customers</span><span class="chip">💰 $${S.coins}</span><span class="chip">✔ ${S.ok} · ✘ ${S.err}</span>`}
function vQueue(){const q=$('#mtQ');if(!q)return;const n=Math.max(0,S.N-S.done-1);q.innerHTML=S.cast.slice(0,Math.min(4,n)).map(c=>`<img src="${PX.cast(c.id,'ok',{build:c.b})}">`).join('')+(n?` <b>${n} waiting</b>`:'')}
const voice=c=>c&&c.v;
function cuSay(t,html){S.cbT=t;$('#mtCb').innerHTML=(html||esc(t))+`<button class="rp" data-rp title="Listen again">🔊</button>`;return SW.say(t,voice(S.cu))}
function meSay(t){$('#mtMb').textContent=t;const v=voice(S.cu)==='h'?'b':'h';return SW.say(t,v)}
function cuImg(face,more){const c=S.cu;$('#mtCu img').src=PX.cast(c.id,face||'happy',Object.assign({build:c.b},c.wear?{wear:c.wear}:{},more||{}))}
function newCust(){S.cu=S.cast.shift();S.cu.wear=null;const w=$('#mtCu');w.classList.remove('gone','in');void w.offsetWidth;w.classList.add('in');cuImg('happy');$('#mtCb').innerHTML='';$('#mtMb').textContent='';$('#mtMid').innerHTML='';vQueue();patience()}
function patience(){S.tm&&S.tm.stop();const sec=S.pat;const bar=$('#mtCu .pat');S.tm=SW.timer(sec,(l,t)=>{const i=bar&&bar.querySelector('i');if(i)i.style.width=(l/t*100)+'%';bar&&bar.classList.toggle('low',l/t<.3)},()=>{if(!S)return;S.err++;SW.sfx('lose');SW.toast('⌛ The customer waited too long and left!');leave(false)})}
function leave(happy){S.tm&&S.tm.stop();if(happy){S.done++;S.ok++;SW.good()}else{S.done++}hud();cuImg(happy?'laugh':'sad');
 later(()=>{$('#mtCu').classList.add('gone');later(()=>{if(S.done>=S.N)end();else{newCust();S.next()}},800)},1300)}
function wrong(msg){S.err++;SW.bad();SW.sfx('no');if(msg)SW.toast(msg,2600)}
function end(){const st=S.err<=1?3:S.err<=3?2:S.err<=6?1:0;SW.finish(st,st?'You’re a great shop assistant! 🛒':'Try again and listen carefully to the customer!',`<p>Happy customers: <b>${S.ok}/${S.N}</b> · Money: <b>$${S.coins}</b></p>`);stop()}
function mkCast(n,opt){const ids=shuffle(Array.from({length:30},(_,i)=>'mt'+i));return ids.slice(0,n).map((id,i)=>({id,v:i%2?'b':'h',b:opt&&opt.build?pick(builds):null}))}
function base(el,lv,o){stop();S=Object.assign({lv,to:[],N:HARD?7:6,done:0,ok:0,err:0,coins:0,pat:(HARD?75:95)},o);S.cast=mkCast(S.N,o);}

/* ---------- tính tiền (dùng chung L2–L5) ---------- */
const kp=()=>`<div class="mt-kp">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-kp="${n}">${n}</button>`).join('')}<button class="del" data-kp="del">⌫</button><button class="ok" data-kp="ok">✔ OK</button></div>`;
function payStep(lines,done){S.pay={lines,T:lines.reduce((a,b)=>a+b[1],0),step:'tot',v:'',done};vPay()}
function vPay(){const p=S.pay;const bill=`<div class="mt-bill"><div class="ln"><b>${SW.shopName('MART')}</b></div><hr>${p.lines.map(([t,pr])=>`<div class="ln"><span>${t}</span><span>$${pr}</span></div>`).join('')}<hr><div class="ln"><b>TOTAL</b><b>${p.step==='tot'?'$ ?':'$'+p.T}</b></div>${p.give?`<div class="ln"><span>PAID</span><span>$${p.give}</span></div><div class="ln"><b>CHANGE</b><b>${p.step==='chg'?'$ ?':'$'+(p.give-p.T)}</b></div>`:''}</div>`;
 const q=p.step==='tot'?'➕ Add it up: how many dollars?':`➖ The customer gives you <span class="mt-note">$${p.give}</span>. How much change?`;
 $('#mtP').innerHTML=`<div class="mt-cash">${bill}<div><p style="margin:.1em 0"><b>${q}</b></p><p style="margin:.3em 0"><span class="mt-in">$ ${p.v||'…'}</span></p>${kp()}</div></div>`}
function kpKey(k){const p=S.pay;if(!p)return;if(k==='del'){p.v=p.v.slice(0,-1);vPay();return}if(k!=='ok'){if(p.v.length<4)p.v+=k;SW.sfx('tap');vPay();return}
 const v=+p.v;p.v='';
 if(p.step==='tot'){if(v!==p.T){wrong(`Not quite! Add up the bill again.`);vPay();return}SW.sfx('coin');
  const notes=M.NOTE.filter(n=>n>p.T);const give=notes.length?(Math.random()<.5?notes[0]:notes[Math.min(1,notes.length-1)]):p.T;
  if(give===p.T){S.coins+=p.T;hud();S.pay=null;p.done();return}p.give=give;p.step='chg';vPay();cuSay(M.here(give));return}
 if(v!==p.give-p.T){wrong('Wrong change! Take the total away from the money you got.');vPay();return}
 SW.sfx('cash');S.coins+=p.T;hud();S.pay=null;p.done()}
const price=()=>HARD?5+(Math.random()*36|0):1+(Math.random()*(S.lv>=2?15:12)|0);

/* ===================== L1 QUẦY RAU QUẢ ===================== */
function L1(el){base(el,0,{});frame(el,0,'🍎 Fruit & veg stall','The customer asks · tap the boxes to get the right things and the right number, then tap “Give it”');
 S.next=()=>{const pool=HARD?M.L1h:M.L1;const sel=new Set(SW.words().map(x=>x.w));let cand=pool.filter(l=>l.some(([w])=>sel.has(w)));if(cand.length<5)cand=pool;S.req=pick(cand);S.bag={};
  const others=shuffle(M.FV.filter(w=>!S.req.some(r=>r[0]===w))).slice(0,(HARD?10:8)-S.req.length);S.crates=shuffle(S.req.map(r=>r[0]).concat(others));
  const html=esc(M.orderFV(S.req))+(HARD?'':' '+S.req.map(([w])=>pic(w)).join(''));cuSay(M.orderFV(S.req),html);vL1()};
 newCust();S.next();hud()}
function vL1(){$('#mtMid').innerHTML=`<div class="tray">${Object.entries(S.bag).map(([w,n])=>`<span class="c" data-rm="${esc(w)}" title="Tap to take out">${pic(w)}<b>${n}</b></span>`).join('')||'<span class="note">The bag is empty</span>'}</div>`;
 $('#mtP').innerHTML=`<div class="mt-grid">${S.crates.map(w=>`<button class="mt-it" data-fv="${esc(w)}">${pic(w)}<span>${HARD?'':esc(w)}</span></button>`).join('')}</div><div class="mt-row"><button class="pb go" data-give>🛍️ Give it</button><span class="note">Tap a picture in the bag to take it out.</span></div>`}
function giveL1(){const want={};S.req.forEach(([w,n])=>want[w]=n);const ks=new Set([...Object.keys(want),...Object.keys(S.bag)]);let ok=true;const msg=[];
 ks.forEach(w=>{const a=S.bag[w]||0,b=want[w]||0;if(a!==b){ok=false;msg.push(b===0?`no need for ${w}`:a<b?`missing ${w}`:`too many ${w}`)}});
 if(!ok){wrong('Not quite: '+msg.join(', ')+'. Listen to the customer again!');return}SW.sfx('ok');S.coins+=5;cuSay(M.STAFF.thanks);leave(true)}

/* ===================== L2 XE ĐẨY + THU NGÂN ===================== */
const CONT={cart:{t:'shopping cart',svg:()=>`<svg viewBox="-85 -85 170 100">${SW.martArt.cart(0,0,1)}</svg>`},basket:{t:'basket',svg:()=>`<svg viewBox="-40 -55 80 75">${SW.martArt.basket(0,0,1)}</svg>`}};
function L2(el){base(el,1,{});frame(el,1,'🛒 Trolley + cashier','Does the customer need a trolley or a basket? Give the right one, they shop and come back · scan, add up, give change');
 S.next=()=>{S.want=pick(['cart','basket']);S.step='cont';cuSay(M.CART[S.want]);
  $('#mtP').innerHTML=`<div class="mt-big">${['cart','basket'].map(k=>`<button class="mt-it" data-cont="${k}">${CONT[k].svg()}<span>${CONT[k].t}</span></button>`).join('')}</div>`};
 newCust();S.next();hud()}
function contPick(k){if(S.step!=='cont')return;if(k!==S.want){wrong(`The customer needs “${CONT[S.want].t}”!`);return}SW.sfx('ok');S.step='shop';S.tm&&S.tm.stop();cuSay(M.STAFF.shop);$('#mtP').innerHTML='<p class="note">🛍️ The customer is shopping…</p>';
 later(()=>{$('#mtCu').classList.add('gone');later(()=>{const pool=SW.items(['fruit','food','drink','toy','veg','school','home'],8).list;const n=HARD?4:3;S.buy=shuffle(pool).slice(0,n).map(it=>({it,p:price(),q:HARD&&Math.random()<.4?2:1}));
   while(S.buy.reduce((a,b)=>a+b.p*b.q,0)>=100){S.buy.forEach(b=>b.p=Math.max(1,b.p-3))}
   const w=$('#mtCu');w.classList.remove('gone');w.classList.add('in');cuSay(M.STAFF.back);S.step='scan';S.scan=[];vScan();patience()},2200)},1400)}
function vScan(){$('#mtMid').innerHTML=`<div class="tray">${CONT[S.want].svg().replace('<svg','<svg style="width:3.4em;height:2.6em"')}</div>`;
 $('#mtP').innerHTML=`<p style="margin:0"><b>📟 Tap each thing in the ${CONT[S.want].t} to scan it</b></p><div class="mt-grid">${S.buy.map((b,j)=>`<button class="mt-it ${S.scan.includes(j)?'done':''}" data-scan="${j}">${SW.pic(b.it.img)}<span>${esc(b.it.w)}${b.q>1?' ×'+b.q:''}</span><span class="pr">$${b.p}${b.q>1?' each':''}</span></button>`).join('')}</div>`}
function scan(j){if(S.step!=='scan'||S.scan.includes(j))return;S.scan.push(j);SW.sfx('pick');vScan();if(S.scan.length===S.buy.length){S.step='pay';later(()=>payStep(S.buy.map(b=>[esc(b.it.w)+(b.q>1?' ×'+b.q:''),b.p*b.q]),()=>{cuSay(M.STAFF.thanks);leave(true)}),500)}}

/* ===================== L3 QUẦN ÁO + MÀU ===================== */
function pickCloth(){const ws=M.CL.map(o=>o.w);return{w:pick(ws),c:pick(HARD?COLN:COLN.slice(0,8))}}
function clothPanel(sel){const C=S.pickC||{};return `<div class="mt-grid">${M.CL.filter(o=>!sel||sel.includes(o.w)).map(o=>`<button class="mt-it ${C.w===o.w?'on':''}" data-cw="${o.w}">${cl(o.w,C.c||'white')}<span>${HARD?'':o.w}</span></button>`).join('')}</div>
 <div class="mt-row" style="padding-bottom:1em">${COLN.map(c=>`<button class="mt-sw ${C.c===c?'on':''}" data-cc="${c}" style="background:${M.COL[c]}"><small>${HARD?'':c}</small></button>`).join('')}</div>
 <div class="mt-row"><div class="mt-pv">${C.w?cl(C.w,C.c||'white'):'<span class="note">Choose clothes and colour…</span>'}<b>${C.w?(C.c?M.cloth(C.c,C.w):C.w):''}</b></div><button class="pb go" data-cgive>👕 Give it</button></div>`}
function L3(el){base(el,2,{});frame(el,2,'👕 Clothes + colours','The customer says what they want and the colour · choose the right one and take the money');
 S.next=()=>{S.want=pickCloth();S.pickC={};S.step='pick';cuSay(M.orderCL(S.want.c,S.want.w,Math.random()<.5));$('#mtP').innerHTML=clothPanel()};
 newCust();S.next();hud()}
function giveCloth(){const C=S.pickC||{};if(!C.w||!C.c){SW.toast('Choose the clothes and colour first!');return}
 if(C.w!==S.want.w||C.c!==S.want.c){wrong(C.w!==S.want.w?'Wrong clothes. Listen again!':'Right clothes, wrong colour!');return}
 SW.sfx('ok');if(S.lv===2){const o=M.CL.find(x=>x.w===C.w);if(o.g){S.cu.wear=wearOf(o,C.c);cuImg('laugh')}$('#mtMid').innerHTML=`<div class="tray">${cl(C.w,C.c)}</div>`;S.step='pay';
  const p=price();cuSay(M.STAFF.much).then(()=>{if(S&&S.pay)meSay(M.its(p))});payStep([[M.cloth(C.c,C.w),p]],()=>{cuSay(M.STAFF.thanks);leave(true)})}
 else if(S.lv===3)askSize()}
function wearOf(o,c){const g=Object.assign({},o.g||{});const hex=M.COL[c];if(g.top){g.topC=hex}else if(g.bottom){g.pantsC=hex}else if(g.hat){g.hatC=hex}else if(g.shoe){g.shoe=hex}return g}

/* ===================== L4 PHÒNG THỬ ĐỒ · SIZE ===================== */
const SZW=['T-shirt','shirt','jacket','dress','skirt','trousers','jeans','shorts'];
function L4(el){base(el,3,{build:1});frame(el,3,'📏 Changing room · size','Get the right clothes · ask their size · too small or too big? Change the size');
 S.next=()=>{const c=S.cu;c.size=c.b==='small'?0:c.b==='adult'?2:c.b==='big'?3:1;const tall=c.b==='adult'&&Math.random()<.5;
  S.want={w:tall?pick(['trousers','jeans']):pick(SZW),c:pick(COLN.slice(0,8))};S.tallCase=tall;S.tried=0;S.pickC={};S.step='pick';
  cuSay(M.orderCL(S.want.c,S.want.w,Math.random()<.5));$('#mtP').innerHTML=clothPanel(SZW)};
 newCust();S.next();hud()}
function askSize(){S.step='ask';$('#mtMid').innerHTML=`<div class="tray">${cl(S.want.w,S.want.c)}</div>`;
 $('#mtP').innerHTML=`<p style="margin:0"><b>❓ Which question asks the customer’s size?</b></p><div class="mt-row">${shuffle(M.ASK_Q).map(q=>`<button class="mt-q" data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div>`}
function ask(q){if(S.step!=='ask')return;if(q!==M.ASK_Q[0]){wrong('That question doesn’t ask about size!');return}S.step='said';
 S.said=Math.max(0,Math.min(3,S.cu.size+(Math.random()<.45?(Math.random()<.5?-1:1):0)));if(S.tallCase)S.said=Math.max(0,S.cu.size-1);
 meSay(q).then(()=>{if(!S)return;cuSay(M.sizeSay(S.said)).then(()=>{if(S&&S.step==='said')sizePanel('👂 What size did they say? Tap it to give it to them.')})})}
function sizePanel(t){S.step='size';$('#mtP').innerHTML=`<p style="margin:0"><b>${t}</b></p><div class="mt-row">${M.SIZES.map(([s,n],i)=>`<button class="mt-sz" data-sz="${i}" title="${n}">${s}</button>`).join('')}<span class="note">S small · M medium · L large · XL extra large</span></div>`}
function size(i){if(S.step!=='size')return;const first=!S.tried;
 if(first&&i!==S.said){wrong('They said a different size. Listen again!');return}
 if(!first){const need=S.cu.size;if(i!==need){wrong(S.dir==='up'?'They need a BIGGER size!':'They need a SMALLER size!');return}}
 S.tried=(S.tried||0)+1;S.step='fit';SW.sfx('pick');const sc=$('#mtScene');const cur=document.createElement('div');cur.className='mt-curtain';cur.style.cssText='left:0;width:13em;right:auto';sc.appendChild(cur);
 later(()=>{const o=M.CL.find(x=>x.w===S.want.w);S.cu.wear=wearOf(o,S.want.c);cuImg('ok',{build:S.cu.b})},700);
 later(()=>{cur.remove();const d=i-S.cu.size;if(d===0){cuImg('laugh');cuSay(M.FIT.ok);S.tried=0;const p=price();$('#mtMid').innerHTML=`<div class="tray">${cl(S.want.w,S.want.c)}<b>${M.SIZES[i][0]}</b></div>`;
   later(()=>payStep([[M.cloth(S.want.c,S.want.w)+' ('+M.SIZES[i][0]+')',p]],()=>{cuSay(M.STAFF.thanks);leave(true)}),900);return}
  cuImg('sad');const pairs=M.CL.find(x=>x.w===S.want.w).pair;S.dir=d<0?'up':'down';const line=S.tallCase&&d<0?M.FIT.short:pairs&&d<0?M.FIT.short:pairs&&d>0?M.FIT.long:d<0?M.FIT.small:M.FIT.big;
  cuSay(line).then(()=>{if(S&&S.step==='fit')sizePanel(S.dir==='up'?'⬆️ They need a bigger size. Which one?':'⬇️ They need a smaller size. Which one?')})},1700)}

/* ===================== L5 PHỐI ĐỒ ===================== */
function L5(el){base(el,4,{});frame(el,4,'✨ Style the customer','Where are they going? Choose 3 things for that place'+(HARD?' (in their favourite colour)':'')+' and take the money');
 S.next=()=>{S.occ=pick(M.OCC);S.like=HARD?pick(COLN.slice(0,8)):null;S.sel=[];S.step='style';
  S.rack=shuffle(M.CL).map(o=>({w:o.w,c:pick(COLN.slice(0,8)),p:price()}));if(S.like){S.rack.filter(r=>S.occ.ok.includes(r.w)).slice(0,3).forEach(r=>r.c=S.like)}
  (async()=>{await cuSay(S.occ.say,esc(S.occ.say)+' '+S.occ.ic);if(S&&S.like)cuSay(M.LIKE(S.like))})();vL5()};
 newCust();S.next();hud()}
function vL5(){$('#mtMid').innerHTML=`<div class="tray">${S.sel.map(j=>cl(S.rack[j].w,S.rack[j].c)).join('')||'<span class="note">Choose 3 things</span>'}</div>`;
 $('#mtP').innerHTML=`<div class="mt-grid">${S.rack.map((r,j)=>`<button class="mt-it ${S.sel.includes(j)?'on':''}" data-st5="${j}">${cl(r.w,r.c)}<span>${r.w}</span><span class="pr">$${r.p}</span></button>`).join('')}</div><div class="mt-row"><button class="pb go" data-sgive>✨ Let them try (${S.sel.length}/3)</button></div>`}
function give5(){if(S.sel.length!==3){SW.toast('Choose exactly 3 things!');return}const R=S.sel.map(j=>S.rack[j]);const bad=R.filter(r=>!S.occ.ok.includes(r.w));const noLike=S.like&&!R.some(r=>r.c===S.like);
 const wear={};R.forEach(r=>{const o=M.CL.find(x=>x.w===r.w);Object.assign(wear,wearOf(o,r.c))});S.cu.wear=wear;cuImg(bad.length||noLike?'sad':'laugh');
 if(bad.length||noLike){cuSay(M.REACT.bad);wrong(bad.length?`${bad.map(r=>r.w).join(', ')} isn’t good for ${S.occ.ic}!`:`They like ${S.like}!`);S.cu.wear=null;later(()=>cuImg('happy'),1500);return}
 SW.sfx('ok');S.step='pay';cuSay(M.REACT.good);later(()=>payStep(R.map(r=>[M.cloth(r.c,r.w),r.p]),()=>{cuSay(M.STAFF.thanks);leave(true)}),900)}

/* ===================== L6 🎤 EM LÀ KHÁCH ===================== */
function L6(el){stop();S={lv:5,to:[],N:2,done:0,ok:0,err:0,coins:0,sorry:0,cast:[{id:'mtStaff',v:'b'}]};
 frame(el,5,'🎤 You are the customer','Go shopping: TALK to the shop assistant in English (tap the mic or type)');
 S.cu={id:'mtStaff',v:'b'};$('#mtCu img').src=PX.cast('mtStaff','happy',{apron:'#ff8a2b'});$('#mtCu .pat').style.visibility='hidden';$('#mtMe img').src=PX.cast('me','happy');
 S.list=shuffle(M.CL.filter(o=>o.g&&!o.pair)).slice(0,2).map(o=>({w:o.w,c:pick(COLN.slice(0,7)),s:pick([0,1,2]),p:price(),ok:false}));hud6();run6()}
function hud6(){$('#hud').innerHTML=`<span class="chip">🙉 Say it again: ${S.sorry}</span><span class="chip">🛍️ ${S.list.filter(x=>x.ok).length}/${S.list.length}</span>`;
 $('#mtMid').innerHTML=`<div class="mt-list"><b>📝 Your shopping list</b>${S.list.map(x=>`<div class="ln ${x.ok?'ok':''}">${cl(x.w,x.c)}<span>${x.c} ${x.w} · size ${M.SIZES[x.s][0]}</span></div>`).join('')}</div>`}
async function say6(t){$('#mtCb').innerHTML=esc(t);await SW.say(t,'b')}
async function talk(ask,hint,check){for(;;){if(!S)return;const t=await SW.speak($('#mtP'),{ask,hint});if(!S)return;$('#mtMb').textContent=t;if(check(t))return t;S.sorry++;hud6();SW.sfx('no');await say6(M.STAFF.sorry)}}
async function run6(){const x=S.list.find(i=>!i.ok);if(!x){S.step='done';SW.confetti(40);const st=S.sorry<=1?3:S.sorry<=3?2:1;later(()=>{SW.finish(st,'Great shopping in English! 🛍️',`<p>Times you said it again: <b>${S.sorry}</b></p>`);stop()},1200);return}
 await say6(M.STAFF.hi);if(!S)return;
 await talk('Say what you need (with the colour).',M.orderCL(x.c,x.w),t=>SW.has(t,x.w==='T-shirt'?'tshirt':x.w)&&SW.norm(t).includes(x.c));if(!S)return;SW.good();
 await say6(M.STAFF.size);if(!S)return;
 await talk('Say your size.',M.sizeSay(x.s),t=>{const n=SW.norm(t);const k=M.SIZES[x.s][1];return x.s===3?n.includes('extra large'):(n.includes(k)&&!n.includes('extra'))||n.split(' ').includes(M.SIZES[x.s][0].toLowerCase())});if(!S)return;SW.good();
 await say6(M.STAFF.here);if(!S)return;
 await talk('Ask the price.',M.STAFF.much,t=>SW.howmuch(t));if(!S)return;SW.good();
 await say6(M.its(x.p));if(!S)return;S.paid=[];S.payX=x;vWallet()}
function vWallet(){const x=S.payX;const sum=S.paid.reduce((a,b)=>a+b,0);$('#mtP').innerHTML=`<p style="margin:0"><b>💵 Pay exactly $${x.p}</b> – tap the money in your wallet (tap it again to take it back)</p><div class="mt-row">${[1,2,5,10,20].map(v=>`<button class="mt-coin ${v>=5?'n':''}" data-coin="${v}">$${v}</button>`).join('')}</div>
 <div class="mt-row"><b>You gave:</b> ${S.paid.map((v,j)=>`<button class="mt-coin ${v>=5?'n':''}" data-pc="${j}">$${v}</button>`).join('')||'<span class="note">nothing yet</span>'} <b>= $${sum}</b><button class="pb go" data-pay>✔ Pay</button></div>`}
function pay6(){const x=S.payX;const sum=S.paid.reduce((a,b)=>a+b,0);if(sum!==x.p){SW.sfx('no');SW.toast(sum<x.p?`Not enough, you need $${x.p-sum}`:`Too much, take back $${sum-x.p}`);return}
 SW.sfx('cash');x.ok=true;S.payX=null;hud6();say6(M.STAFF.thanks).then(()=>{if(S)run6()})}

/* ---------- bấm ---------- */
function click(e){if(!S)return;const g=s=>e.target.closest(s);let b;
 if(g('[data-rp]')){SW.say(S.cbT,voice(S.cu));return}
 if(S.pay&&(b=g('[data-kp]'))){kpKey(b.dataset.kp);return}
 if(b=g('[data-fv]')){const w=b.dataset.fv;S.bag[w]=(S.bag[w]||0)+1;SW.sfx('pick');vL1();return}
 if(b=g('[data-rm]')){const w=b.dataset.rm;if(--S.bag[w]<=0)delete S.bag[w];SW.sfx('tap');vL1();return}
 if(g('[data-give]')){giveL1();return}
 if(b=g('[data-cont]')){contPick(b.dataset.cont);return}
 if(b=g('[data-scan]')){scan(+b.dataset.scan);return}
 if(b=g('[data-cw]')){if(S.step!=='pick')return;S.pickC.w=b.dataset.cw;SW.sfx('tap');$('#mtP').innerHTML=clothPanel(S.lv===3?SZW:null);return}
 if(b=g('[data-cc]')){if(S.step!=='pick')return;S.pickC.c=b.dataset.cc;SW.sfx('tap');$('#mtP').innerHTML=clothPanel(S.lv===3?SZW:null);return}
 if(g('[data-cgive]')){if(S.step==='pick')giveCloth();return}
 if(b=g('[data-ask]')){ask(b.dataset.ask);return}
 if(b=g('[data-sz]')){size(+b.dataset.sz);return}
 if(b=g('[data-st5]')){if(S.step!=='style')return;const j=+b.dataset.st5;const k=S.sel.indexOf(j);if(k>=0)S.sel.splice(k,1);else if(S.sel.length<3)S.sel.push(j);else{SW.toast('Only choose 3 things!');return}SW.sfx('tap');vL5();return}
 if(g('[data-sgive]')){if(S.step==='style')give5();return}
 if(b=g('[data-coin]')){if(!S.payX)return;S.paid.push(+b.dataset.coin);SW.sfx('coin');vWallet();return}
 if(b=g('[data-pc]')){S.paid.splice(+b.dataset.pc,1);vWallet();return}
 if(g('[data-pay]')){pay6();return}}

SW.GAMES.market={title:'Your Supermarket',en:'SUPERMARKET',host:'cashier',
 story:'You open a supermarket with your name! Customers come and <b>say</b> what they need, and you get it for them. In higher levels you give out <b>shopping cart</b>, work as the <b>cashier</b> and take money, sell <b>clothes + colours</b>, ask about <b>size</b> in the changing room, <b>style outfits</b> for customers. In the last level you are the customer and <b>say</b> to buy things.',
 levels:[
  {t:'Fruit & veg stall',d:HARD?'“Can I have two mangoes, an apple and some grapes, please?” · right things, right number':'“Can I have three apples and two bananas, please?” · right things, right number'},
  {t:'Trolley + cashier',d:'Give a shopping cart / basket · customers shop · you scan, add up and give change'},
  {t:'Clothes + colours',d:'“I’d like a red T-shirt, please.” · a pair of socks / shoes · take the money'},
  {t:'Changing room · size',d:'“What size are you?” · S / M / L / XL · “It doesn’t fit me. I need a bigger one.”'},
  {t:'Style the customer',d:'“I’m going to the beach. What should I wear?” · choose 3 good things'+(HARD?' + their favourite colour':'')},
  {t:'🎤 You are the customer',d:'Talk to buy things, say your size, ask “How much is it?” and pay'}],
 start(el,lv){stop();SW.css('mt-css',css);[L1,L2,L3,L4,L5,L6][lv](el)},stop};
})();
