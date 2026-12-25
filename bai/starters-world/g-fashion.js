/* 👗 TIỆM THỜI TRANG – khách đặt “I want a red T-shirt.”, em chọn đúng món đồ + đúng màu để mặc cho người mẫu */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.fashion{display:grid;grid-template-columns:minmax(14em,19em) 1fr minmax(15em,20em);gap:.8em;padding:.8em;background:#ffe5ef;background-image:radial-gradient(#ffd0e1 2px,transparent 2px);background-size:22px 22px;min-height:33em}
.fa-cust{display:flex;flex-direction:column;gap:.6em}
.fa-cust .who{display:flex;align-items:flex-end;gap:.4em}.fa-cust .who img{width:5em}
.fa-ord{background:#fff;border:4px solid var(--ink);border-radius:16px;box-shadow:0 4px 0 var(--ink);padding:.5em .7em}
.fa-ord .ln{display:flex;align-items:center;gap:.4em;font-size:1.1rem;padding:.15em 0}.fa-ord .ln.ok{color:#2b9a3a}.fa-ord .ln.ok:after{content:'✔';margin-left:auto}
.fa-ord img{width:1.9em;vertical-align:middle}.fa-ord .sw{width:1.2em;height:1.2em;border-radius:50%;border:2px solid var(--ink);display:inline-block}
.fa-stage{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;background:linear-gradient(#fff 0 80%,#f3c6d8 80%);border:5px solid var(--ink);border-radius:26px;position:relative;overflow:hidden}
.fa-stage:before{content:'✨ FASHION SHOP ✨';position:absolute;top:.4em;font-family:'Baloo 2';font-weight:800;color:#ff5c8a}
.fa-stage svg{width:min(17em,42vh);display:block}
.fa-ward{display:flex;flex-direction:column;gap:.6em}
.fa-items{display:grid;grid-template-columns:repeat(3,1fr);gap:.35em}
.fa-it{background:#fff;border:3px solid var(--ink);border-radius:14px;padding:.2em;display:flex;flex-direction:column;align-items:center;font-size:.85rem;box-shadow:0 3px 0 var(--ink)}
.fa-it img{width:2.4em}.fa-it.sel{background:#ffe066;transform:translateY(-2px)}
.fa-cols{display:grid;grid-template-columns:repeat(5,1fr);gap:.35em}
.fa-c{aspect-ratio:1;border-radius:50%;border:4px solid var(--ink);box-shadow:0 3px 0 var(--ink);position:relative}
.fa-c span{position:absolute;bottom:-1.25em;left:50%;transform:translateX(-50%);font-size:.7rem;white-space:nowrap}
.fa-cols{row-gap:1.4em;margin-bottom:.8em}
@media(max-width:900px){.stage.fashion{grid-template-columns:1fr 1fr}.fa-ward{grid-column:1/3}}
`;
const COL={red:'#ef4444',blue:'#3b82f6',green:'#22c55e',yellow:'#facc15',pink:'#f9a8d4',purple:'#a855f7',orange:'#fb923c',brown:'#92400e',black:'#27272a',white:'#ffffff'};
// món đồ: vùng trên người mẫu + hình
const IT={'T-shirt':{z:'top',img:'1f455'},shirt:{z:'top',img:'shirt'},dress:{z:'top',img:'1f457'},jacket:{z:'coat',img:'1f9e5'},jeans:{z:'bot',img:'1f456'},skirt:{z:'bot',img:'skirt'},shoes:{z:'shoe',img:'1f45f'},socks:{z:'sock',img:'1f9e6'},hat:{z:'hat',img:'1f452'},bag:{z:'bag',img:'1f45c'},glasses:{z:'gl',img:'1f453'}};
const PLUR=new Set(['jeans','shoes','socks','glasses']);
const req=(c,w)=>SW.cfg.req?SW.cfg.req((PLUR.has(w)?'':'a ')+c+' '+w):`I want ${PLUR.has(w)?'':'a '}${c} ${w}.`;
function model(W){const L='#5b3a29',sw=`stroke="${L}" stroke-width="4" stroke-linejoin="round"`;const sk='#ffe0c7';const g=z=>W[z];
  const top=g('top'),bot=g('bot'),coat=g('coat'),shoe=g('shoe'),sock=g('sock'),hat=g('hat'),bag=g('bag'),gl=g('gl');
  let s=`<svg viewBox="0 0 200 330">`;
  // chân
  s+=`<rect x="76" y="214" width="20" height="80" rx="8" fill="${sk}" ${sw}/><rect x="104" y="214" width="20" height="80" rx="8" fill="${sk}" ${sw}/>`;
  if(sock)s+=`<rect x="76" y="262" width="20" height="30" rx="6" fill="${COL[sock.c]}" ${sw}/><rect x="104" y="262" width="20" height="30" rx="6" fill="${COL[sock.c]}" ${sw}/>`;
  if(bot&&bot.w==='jeans')s+=`<path d="M70 200 h60 l-4 84 h-22 l-4 -60 l-4 60 h-22Z" fill="${COL[bot.c]}" ${sw}/>`;
  s+=`<ellipse cx="84" cy="298" rx="18" ry="10" fill="${shoe?COL[shoe.c]:'#ddd'}" ${sw}/><ellipse cx="116" cy="298" rx="18" ry="10" fill="${shoe?COL[shoe.c]:'#ddd'}" ${sw}/>`;
  // tay
  const armC=(top&&top.w!=='dress'&&top.w!=='T-shirt')||coat?COL[(coat||top).c]:sk;
  s+=`<rect x="44" y="132" width="22" height="78" rx="10" transform="rotate(12 55 132)" fill="${armC}" ${sw}/><rect x="134" y="132" width="22" height="78" rx="10" transform="rotate(-12 145 132)" fill="${armC}" ${sw}/>`;
  if(top&&top.w==='T-shirt')s+=`<path d="M48 140 l14 -12 l10 30Z M152 140 l-14 -12 l-10 30Z" fill="${COL[top.c]}" ${sw}/>`;
  s+=`<circle cx="40" cy="214" r="12" fill="${sk}" ${sw}/><circle cx="160" cy="214" r="12" fill="${sk}" ${sw}/>`;
  // thân
  const tc=top?COL[top.c]:'#f1f1f1';
  if(top&&top.w==='dress')s+=`<path d="M70 128 h60 l18 112 h-96Z" fill="${tc}" ${sw}/>`;
  else{s+=`<path d="M64 214 C60 156 66 126 100 126 C134 126 140 156 136 214Z" fill="${tc}" ${sw}/>`;if(top&&top.w==='shirt')s+=`<path d="M100 130 v80" stroke="${L}" stroke-width="3"/><circle cx="100" cy="150" r="3" fill="${L}"/><circle cx="100" cy="172" r="3" fill="${L}"/><path d="M86 126 l14 12 l14 -12" fill="#fff" ${sw}/>`}
  if(bot&&bot.w==='skirt')s+=`<path d="M66 196 h68 l14 46 h-96Z" fill="${COL[bot.c]}" ${sw}/>`;
  if(coat)s+=`<path d="M62 214 C58 156 64 126 90 126 L96 214Z M138 214 C142 156 136 126 110 126 L104 214Z" fill="${COL[coat.c]}" ${sw}/>`;
  if(bag)s+=`<path d="M150 196 q10 -26 20 0" fill="none" ${sw}/><rect x="142" y="196" width="34" height="28" rx="6" fill="${COL[bag.c]}" ${sw}/>`;
  // đầu
  s+=`<rect x="92" y="112" width="16" height="16" fill="${sk}" ${sw}/><path d="M56 84 C46 24 154 24 144 84 L150 128 Q100 140 50 128Z" fill="#6b4226" ${sw}/><ellipse cx="100" cy="80" rx="42" ry="40" fill="${sk}" ${sw}/><path d="M58 70 C60 38 140 38 142 70 C126 56 110 64 100 50 C90 64 72 56 58 70Z" fill="#6b4226" ${sw}/>`;
  s+=`<ellipse cx="84" cy="80" rx="5" ry="7" fill="#3b2a20"/><ellipse cx="116" cy="80" rx="5" ry="7" fill="#3b2a20"/><ellipse cx="74" cy="96" rx="7" ry="4" fill="#ffb3b8"/><ellipse cx="126" cy="96" rx="7" ry="4" fill="#ffb3b8"/><path d="M90 102 q10 9 20 0" fill="#ff7b8a" ${sw}/>`;
  if(gl)s+=`<circle cx="84" cy="80" r="12" fill="none" stroke="${COL[gl.c]}" stroke-width="5"/><circle cx="116" cy="80" r="12" fill="none" stroke="${COL[gl.c]}" stroke-width="5"/><path d="M96 80 h8" stroke="${COL[gl.c]}" stroke-width="5"/>`;
  if(hat)s+=`<ellipse cx="100" cy="46" rx="62" ry="12" fill="${COL[hat.c]}" ${sw}/><path d="M64 46 C64 4 136 4 136 46Z" fill="${COL[hat.c]}" ${sw}/><path d="M66 38 h68" stroke="#fff" stroke-width="5"/>`;
  return s+'</svg>'}
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const CFG=[{R:4,k:2,cols:['red','blue','green','yellow','pink'],show:'pic+text'},{R:4,k:3,cols:['red','blue','green','yellow','pink','purple','orange','brown','black','white'],show:'text'},{R:5,k:3,cols:['red','blue','green','yellow','pink','purple','orange','brown','black','white'],show:'audio',t:60}];
function start(el,lv){const C=CFG[lv];S={lv,C,r:0,ok:0,miss:0,W:{},sel:null};
  // ưu tiên đồ của unit đã chọn
  const mine=SW.words().map(x=>x.w).filter(w=>IT[w]);S.items=mine.length>=4?mine:Object.keys(IT);
  el.innerHTML=`<div class="fa-cust"><div class="who"><img id="faC" src=""><div class="bub" id="faS">Hello!</div></div><div class="fa-ord"><b>🧾 The customer wants:</b> <button class="pb sm" id="faH">🔊</button><div id="faO"></div></div><div class="row"><button class="pb" id="faClr">🧽 Take it all off</button><button class="pb go" id="faOk">✔ Done!</button></div></div>
   <div class="fa-stage" id="faM"></div>
   <div class="fa-ward"><b>1️⃣ Choose clothes</b><div class="fa-items">${Object.entries(IT).map(([w,o])=>`<button class="fa-it" data-it="${w}">${SW.pic(o.img)}<b>${w}</b></button>`).join('')}</div>
    <b>2️⃣ Choose a colour</b><div class="fa-cols">${Object.entries(COL).map(([c,h])=>`<button class="fa-c" data-c="${c}" style="background:${h}"><span>${c}</span></button>`).join('')}</div></div>`;
  el.onclick=click;$('#faH').onclick=()=>SW.sayAll(S.ord.map(o=>req(o.c,o.w)),S.v,250);round()}
function hud(){$('#hud').innerHTML=`<span class="chip">👗 Customer ${S.r+1}/${S.C.R}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>${S.C.t?'<span class="chip" id="faT"></span>':''}`}
function round(){const C=S.C;hud();S.W={};S.sel=null;const zs=new Set();const its=shuffle(S.items).filter(w=>{const z=IT[w].z;if(zs.has(z))return false;zs.add(z);return true}).slice(0,C.k);
  S.ord=its.map(w=>({w,c:pick(C.cols)}));const who=pick(['peach','flower','bunny','cat','strawberry','lemon']);S.v=SW.voiceFor('x',null)==='h'?'b':'h';
  $('#faC').src=PX.cast(who,'happy');vOrd();vM();$('#faS').textContent='Hello! Can you help me?';SW.sayAll(S.ord.map(o=>req(o.c,o.w)),'b',250);
  if(C.t){S.tm&&S.tm.stop();S.tm=SW.timer(C.t,l=>{const t=$('#faT');if(t)t.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;S.miss++;SW.sfx('no');SW.toast('The customer waited too long and left 😢');next()})}}
const has=o=>{const x=S.W[IT[o.w].z];return x&&x.w===o.w&&x.c===o.c};
function vOrd(){$('#faO').innerHTML=S.ord.map(o=>`<div class="ln ${has(o)?'ok':''}">${S.C.show==='audio'?'🎧 …':(S.C.show==='pic+text'?`<span class="sw" style="background:${COL[o.c]}"></span>${SW.pic(IT[o.w].img)}`:'')+esc(req(o.c,o.w))}</div>`).join('')}
function vM(){$('#faM').innerHTML=model(S.W)}
function click(e){if(!S)return;const it=e.target.closest('[data-it]'),c=e.target.closest('[data-c]');
  if(it){S.sel=it.dataset.it;$$('.fa-it').forEach(x=>x.classList.toggle('sel',x===it));SW.say(S.sel);return}
  if(c){if(!S.sel){SW.toast('Choose the clothes first, then the colour 👕');return}const z=IT[S.sel].z;if(S.sel==='dress')delete S.W.bot;if(z==='bot'&&S.W.top&&S.W.top.w==='dress')delete S.W.top;S.W[z]={w:S.sel,c:c.dataset.c};SW.sfx('pop');SW.say(c.dataset.c);vM();vOrd();return}
  if(e.target.id==='faClr'){S.W={};vM();vOrd();return}
  if(e.target.id==='faOk'){const ok=S.ord.every(has)&&Object.keys(S.W).length===S.ord.length;
    if(ok){S.ok++;SW.good();SW.sfx('ok');SW.confetti(30);S.tm&&S.tm.stop();$('#faS').textContent=SW_LINES.s_great;SW.say(SW_LINES.s_great,'b');setTimeout(next,1600)}
    else{S.miss++;SW.bad();SW.sfx('no');hud();const o=S.ord.find(x=>!has(x));$('#faS').textContent=o?'Hmm… that\'s not right.':'Too many clothes!';SW.toast(o?`The customer wants: <b>${esc(req(o.c,o.w))}</b>`:'That’s something the customer didn’t ask for!',2600)}}}
function next(){if(!S)return;S.r++;if(S.r>=S.C.R){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,'Your fashion shop is so busy! 👗✨',`<p>Mistakes: ${S.miss}</p>`);stop();return}round()}
SW.GAMES.fashion={title:'Fashion Shop',en:'FASHION SHOP',host:'flower',
 story:'You are a fashion designer! The customer says <i>“I want a red T-shirt.”</i> – choose <b>the right clothes</b> and <b>the right colour</b> for the model. Practise clothes + colours.',
 levels:[{t:'Little shop',d:'2 things · pictures + words · 5 colours'},{t:'Busy shop',d:'3 things · words only · 10 colours'},{t:'Listen to the order',d:'3 things · listen only · 60 seconds a customer'}],
 start(el,lv){stop();SW.css('fa-css',css);start(el,lv)},stop};
SW.FASHION={COL,IT,req};
})();
