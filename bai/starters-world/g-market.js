/* 🛒 ĐI SIÊU THỊ – mẹ đưa danh sách, em đẩy xe lấy đúng đồ, đúng số lượng rồi trả tiền */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const LN=SW_LINES;
const AISLES=[['fv','🍎 Fruit & Veg',['fruit','veg'],'#9be37a'],['fd','🥖 Food & Drinks',['food','drink'],'#ffd38a'],['cl','👕 Clothes',['clothes'],'#ffb3c7'],['ty','🧸 Toys & Things',['toy','school','home'],'#a8d8ff'],['pt','🐾 Pet shop',['pet'],'#d7c2ff']];
const aisleOf=it=>AISLES.find(a=>a[2].includes(it.k));
const MUM={hair:'#5a3a22',hs:'long',shirt:'#ff8fab',extra:'apron',exC:'#e63946'};
const css=`
.stage.market{background:#eef6ff;display:grid;grid-template-columns:minmax(15em,22em) 1fr;gap:0}
.mk-left{background:#ffe9b8;border-right:5px solid var(--ink);padding:.8em;display:flex;flex-direction:column;gap:.7em}
.mk-mum{display:flex;align-items:flex-end;gap:.5em}.mk-mum img{width:5em}.mk-mum .bubble{flex:1;font-size:.95rem}
.paper{background:#fffdf5;border:3px solid var(--ink);box-shadow:0 4px 0 rgba(0,0,0,.25);padding:.7em .8em .6em 1.6em;position:relative;transform:rotate(-1.2deg);background-image:repeating-linear-gradient(transparent 0 1.9em,#bcd7ff 1.9em 2em)}
.paper:before{content:'';position:absolute;top:-.7em;left:45%;width:1.2em;height:1.2em;border-radius:50%;background:#e63946;border:3px solid var(--ink)}
.paper h4{margin:.1em 0 .4em;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:.7rem}
.li{display:flex;align-items:center;gap:.4em;min-height:2em;font-size:1.12rem;cursor:pointer}
.li img{width:1.9em}.li.ok{color:#2b9a3a}.li.ok:after{content:'✔';margin-left:auto;font-size:1.3em}
.li .qn{color:#e63946;font-weight:900}
.li.hid{color:#999}
.mk-cart{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.5em;min-height:6em}
.mk-cart .cv{display:flex;flex-wrap:wrap;gap:.3em;margin-top:.3em}.mk-cart .ci{display:flex;align-items:center;border:2px solid var(--ink);border-radius:16px;padding:.1em .3em;background:#f3f3f3;cursor:pointer}.mk-cart .ci img{width:2.3em}.mk-cart .ci b{color:#e63946}
.mk-right{display:flex;flex-direction:column}
.mk-sign{background:#e63946;color:#fff;text-align:center;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:1rem;padding:.6em;border-bottom:5px solid var(--ink);text-shadow:2px 2px 0 var(--ink);letter-spacing:2px}
.mk-tabs{display:flex;gap:.4em;flex-wrap:wrap;padding:.6em .6em 0;background:#cfe6ff}
.mk-tab{border:3px solid var(--ink);border-bottom:0;border-radius:16px 8px 0 0;padding:.35em .8em;font-weight:900;background:#fff}
.mk-tab.on{transform:translateY(3px);box-shadow:none}
.mk-shelf{flex:1;border-top:5px solid var(--ink);padding:.8em;display:grid;grid-template-columns:repeat(auto-fill,minmax(7.4em,1fr));gap:1.4em .7em;align-content:start;
 background:repeating-linear-gradient(#f7efe0 0 9.1em,#a0522d 9.1em 9.7em,#6b3a1e 9.7em 10em)}
.mk-item{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:.1em;padding:.2em;position:relative}
.mk-item img.px{width:4.2em;transition:transform .15s}.mk-item .pxg{width:4.2em}.mk-item:hover img{transform:translateY(-4px) scale(1.05)}
.mk-item .tag{background:#fff;border:2px solid var(--ink);border-radius:16px;padding:0 .35em;font-size:.9rem;display:flex;gap:.3em}.mk-item .tag i{font-style:normal;color:#e63946}
.mk-foot{display:flex;gap:.6em;align-items:center;flex-wrap:wrap;padding:.6em .8em;border-top:5px solid var(--ink);background:#fff8e7}
.mk-pay{background:#fff8e7;border:4px solid var(--ink);border-radius:16px;padding:.8em;margin:.8em;box-shadow:0 4px 0 var(--ink)}
.mk-pay .rcpt{background:#fff;border:2px dashed var(--ink);padding:.5em .8em;font-family:monospace;font-size:1.05rem;max-width:22em}
.mk-pay .rcpt div{display:flex;justify-content:space-between;gap:1em}
@media(max-width:800px){.stage.market{grid-template-columns:1fr}.mk-left{border-right:0;border-bottom:5px solid var(--ink)}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const qn=(it,n)=>it.q.length===1?it.q[0]:it.q[n-1];
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip">🧾 Lượt ${Math.min(S.r+1,S.R)}/${S.R}</span><span class="chip">✘ ${S.err}</span>${S.tm?`<span class="chip" id="mkT">⏱</span>`:''}`}
function begin(el,lv){const CFG=[{n:3,qty:false,show:'pic',time:0},{n:4,qty:true,show:'text',time:150},{n:4,qty:true,show:'audio',time:110}][lv];
  const pool=SW.items(['fruit','veg','food','drink','clothes','toy','school','home','pet'],8);
  if(pool.borrowed)SW.toast(`Unit đã chọn ít đồ để mua, siêu thị lấy thêm ${pool.borrowed} món từ unit khác 🛒`,2600);
  // kệ hàng: đồ của unit + đồ khác cùng quầy cho đầy kệ
  const all=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m));const mine=pool.list;const shelf={};
  AISLES.forEach(a=>{const m=mine.filter(it=>a[2].includes(it.k));if(!m.length)return;const fill=shuffle(all.filter(x=>a[2].includes(x.k)&&!m.some(y=>y.w===x.w))).slice(0,Math.max(0,8-m.length));shelf[a[0]]=shuffle(m.concat(fill))});
  S={lv,CFG,mine,shelf,aisle:Object.keys(shelf)[0],R:3,r:0,err:0};
  el.innerHTML=`<div class="mk-left"><div class="mk-mum"><img class="pxi" src="${PX.cast('mum','happy')}"><div class="bubble" id="mumSay">Mẹ nhờ con đi siêu thị nhé!</div></div>
   <div class="paper"><h4>SHOPPING LIST</h4><div id="list"></div></div><div class="mk-cart"><b>🛒 Xe đẩy của em</b><div class="cv" id="cart"></div></div></div>
   <div class="mk-right" id="mkR"></div>`;
  el.addEventListener('click',click);round()}
function round(){const C=S.CFG;let L,tot,tries=0;
  do{L=shuffle(S.mine).slice(0,C.n).map(it=>({it,n:C.qty&&it.q.length>1?1+(Math.random()*Math.min(3,it.q.length)|0):1}));tot=L.reduce((a,x)=>a+x.it.p*x.n,0);tries++}while(tot>40&&tries<30);
  S.L=L;S.cart=[];S.stage='shop';S.paid=[];S.tm&&S.tm.stop();S.tm=null;
  if(C.time){S.tm=SW.timer(C.time,(l,T)=>{const t=$('#mkT');if(t){t.textContent='⏱ '+Math.ceil(l)+'s';t.style.background=l<20?'#ffb3b3':''}if(Math.ceil(l)===20&&!S.warn){S.warn=1;SW.line('m_close','h')}},()=>{if(!S||S.stage!=='shop')return;SW.sfx('lose');S.err+=2;SW.toast('⏰ Hết giờ! Siêu thị đóng cửa mất rồi…',2200);S.r++;setTimeout(()=>S&&(S.r>=S.R?end():round()),2200)})}
  S.warn=0;hud();vShop();vList();vCart();
  if(C.show==='audio'){$('#mumSay').innerHTML='🎧 Nghe mẹ dặn nhé! <button class="say" id="mumAgain">🔊 Nghe lại</button>';mumMsg()}
  else{$('#mumSay').textContent='Con mua giúp mẹ mấy món trong danh sách nha!';SW.line('m_mum','h')}}
function mumMsg(){const q=S.L.map(x=>qn(x.it,x.n));const seq=[LN.m_mum,LN.m_buy];q.forEach((s,i)=>{if(i===q.length-1&&q.length>1)seq.push(LN.m_and);seq.push(s)});SW.sayAll(seq,'h',220)}
function have(it){const c=S.cart.find(x=>x.it.w===it.w);return c?c.n:0}
function vList(){const C=S.CFG;$('#list').innerHTML=S.L.map((x,j)=>{const ok=C.show!=='audio'&&have(x.it)===x.n;const txt=qn(x.it,x.n);
  if(C.show==='audio')return `<div class="li hid" data-hear="${j}">${j+1}. 🎧 ……………</div>`;
  return `<div class="li ${ok?'ok':''}" data-hear="${j}">${C.show==='pic'?SW.pic(x.it.img):''}<span>${C.show==='text'?txt.replace(/^(two|three)/,'<span class="qn">$1</span>'):esc(txt)}</span></div>`}).join('')}
function vCart(){$('#cart').innerHTML=S.cart.length?S.cart.map((x,j)=>`<span class="ci" data-cj="${j}" title="Bấm để bỏ ra">${SW.pic(x.it.img)}${x.n>1?`<b>×${x.n}</b>`:''}</span>`).join(''):'<span class="note">Xe trống. Bấm đồ trên kệ để bỏ vào xe.</span>'}
function vShop(){const R=$('#mkR');R.innerHTML=`<div class="mk-sign">★ SUPERMARKET ★</div><div class="mk-tabs">${AISLES.filter(a=>S.shelf[a[0]]).map(a=>`<button class="mk-tab ${S.aisle===a[0]?'on':''}" style="background:${a[3]}" data-ai="${a[0]}">${a[1]}</button>`).join('')}</div>
  <div class="mk-shelf" style="background-color:${AISLES.find(a=>a[0]===S.aisle)[3]}">${S.shelf[S.aisle].map(it=>`<button class="mk-item" data-w="${esc(it.w)}">${SW.pic(it.img)}<span class="tag">${S.CFG.show==='audio'?'':esc(it.w)+' '}<i>$${it.p}</i></span></button>`).join('')}</div>
  <div class="mk-foot"><button class="pb go" id="checkout">🧾 Ra quầy thanh toán</button><span class="note">Bấm đồ trong xe để bỏ ra.</span></div>`}
function click(e){if(!S)return;const t=e.target;const ai=t.closest('[data-ai]'),w=t.closest('[data-w]'),cj=t.closest('[data-cj]'),hr=t.closest('[data-hear]'),co=t.closest('[data-coin]'),pc=t.closest('[data-pc]');
  if(t.id==='mumAgain'){mumMsg();return}
  if(ai){S.aisle=ai.dataset.ai;SW.sfx('door');vShop();return}
  if(hr&&S.CFG.show!=='audio'){const x=S.L[+hr.dataset.hear];SW.say(qn(x.it,x.n),'h');return}
  if(w&&S.stage==='shop'){const it=S.shelf[S.aisle].find(x=>x.w===w.dataset.w);SW.sfx('pop');const c=S.cart.find(x=>x.it.w===it.w);if(c)c.n++;else S.cart.push({it,n:1});
    SW.fly(SW.pic(it.img),w,$('#cart'),450).then(()=>{if(!S)return;vCart();vList()});return}
  if(cj&&S.stage==='shop'){const c=S.cart[+cj.dataset.cj];c.n--;if(!c.n)S.cart.splice(+cj.dataset.cj,1);SW.sfx('tap');vCart();vList();return}
  if(t.id==='checkout'&&S.stage==='shop'){check();return}
  if(co&&S.stage==='pay'){S.paid.push(+co.dataset.coin);SW.sfx('coin');vPay();return}
  if(pc&&S.stage==='pay'){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPay();return}
  if(t.id==='payOk'&&S.stage==='pay'){const sum=S.paid.reduce((a,b)=>a+b,0),T=total();
    if(S.lv===1?sum===T:(sum>=T&&sum-T<Math.min(...S.paid))){S.stage='done';SW.good();SW.sfx('cash');if(sum>T){SW.toast(`Thối lại $${sum-T} 🪙`);SW.say(LN.m_change,'g')}setTimeout(()=>thanks(),sum>T?1500:200)}
    else{S.err++;SW.bad();SW.sfx('no');hud();SW.toast(sum<T?`Chưa đủ tiền! Còn thiếu $${T-sum}`:`Đưa dư nhiều quá! Bớt tiền ra nhé`)}}}
function total(){return S.L.reduce((a,x)=>a+x.it.p*x.n,0)}
function check(){const extra=S.cart.filter(c=>!S.L.some(x=>x.it.w===c.it.w));const less=S.L.filter(x=>have(x.it)<x.n);const more=S.L.filter(x=>have(x.it)>x.n);
  if(!extra.length&&!less.length&&!more.length){SW.good();SW.sfx('ok');S.tm&&S.tm.stop();if(S.lv===0){S.stage='done';thanks();return}payScreen();return}
  S.err++;SW.bad();SW.sfx('no');hud();let msg='',k='';
  if(extra.length){k='m_not';msg=`<b>${extra.map(c=>esc(c.it.w)).join(', ')}</b> không có trong danh sách!`}
  else if(less.length){k='m_more';msg=S.CFG.show==='audio'?'Còn thiếu đồ rồi! Nghe lại lời mẹ dặn nhé 🎧':`Còn thiếu: <b>${less.map(x=>esc(qn(x.it,x.n))).join(', ')}</b>`}
  else{k='m_many';msg=`Lấy dư rồi: <b>${more.map(x=>esc(x.it.w)).join(', ')}</b>`}
  $('#mumSay').innerHTML=msg;SW.line(k,'h');SW.toast(msg,2600)}
function payScreen(){S.stage='pay';const T=total();
  $('#mkR').innerHTML=`<div class="mk-sign">★ CHECKOUT ★</div><div class="mk-pay"><div class="row"><img class="pxi" style="width:5em" src="${PX.cast('cashier','happy')}"><div class="bubble">That's ${T} dollars, please.</div></div>
   <div class="rcpt">${S.L.map(x=>`<div><span>${esc(qn(x.it,x.n))}</span><span>${x.n} × $${x.it.p}</span></div>`).join('')}<div style="border-top:2px dashed var(--ink);margin-top:.3em"><b>TOTAL</b><b>$${T}</b></div></div>
   <p><b>💵 Bấm tiền trong ví để trả.</b> ${S.lv===2?'Có thể đưa tiền chẵn, cô thu ngân sẽ thối lại.':'Trả đúng số tiền nhé.'}</p>
   <div class="wallet">${[1,2,5,10,20].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div>
   <div class="row"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Trả tiền</button></div></div>`;
  SW.say(`That's ${T} dollars, please.`,'g');vPay()}
function vPay(){const p=$('#plate');if(!p)return;p.innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">Chưa đưa tiền</span>'}
function thanks(){if(S.lv<2){}$('#mumSay').textContent=LN.m_thanks;SW.line('m_thanks','h');SW.confetti(30);S.r++;hud();setTimeout(()=>{if(!S)return;if(S.r>=S.R)end();else{vShop();round()}},2300)}
function end(){const st=S.err<=1?3:S.err<=4?2:S.err<=8?1:0;SW.finish(st,st?'Mẹ khen em đi chợ giỏi quá! 🛒':'Thử lại nhé, nhớ đọc kĩ danh sách!');stop()}
SW.GAMES.market={title:'Đi siêu thị',en:'SUPERMARKET',host:'beanie',
 story:'Mẹ nhờ em đi siêu thị! Đọc (hoặc nghe) danh sách của mẹ, đi qua các quầy Fruit & Veg, Food & Drinks, Clothes, Toys, Pet shop, bỏ đúng đồ và đúng số lượng vào xe đẩy, rồi ra quầy trả tiền. Đồ vật lấy theo các unit chị đã chọn.',
 levels:[{t:'Danh sách có hình',d:'3 món, có hình + chữ · tự tick ✔ khi lấy đủ · không tính giờ'},{t:'Đọc danh sách',d:'4 món, chỉ có chữ, có số lượng (two, three) · trả đúng tiền ở quầy · 150 giây'},{t:'Nghe mẹ dặn',d:'Mẹ gửi tin nhắn thoại, không có chữ · kệ hàng không có tên · trả tiền có thối lại · 110 giây'}],
 start(el,lv){stop();if(!$('#mk-css')){const s=document.createElement('style');s.id='mk-css';s.textContent=css;document.head.appendChild(s)}begin(el,lv)},stop};
})();
