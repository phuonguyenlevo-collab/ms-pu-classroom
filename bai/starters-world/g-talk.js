/* 🖼️ NÓI THEO TRANH – kiểu Speaking Starters: giám khảo hỏi “Where's the…?”, “What's this?”, “How many…?”, “Tell me about the picture.” – em bấm & NÓI */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const css=`
.stage.talk{display:grid;grid-template-columns:1.4fr 1fr;gap:1em;padding:1em;background:#fff4d6;min-height:33em}
.tk-pic{position:relative;aspect-ratio:4/3;border:6px solid #c98f55;outline:4px solid var(--ink);border-radius:18px;overflow:hidden;background:linear-gradient(#bde0fe 0 45%,#9be37a 45%)}
.tk-pic .sun{position:absolute;right:6%;top:6%;font-size:2.6rem}.tk-pic .cl{position:absolute;font-size:2.4rem;opacity:.95}
.tk-pic .tr{position:absolute;font-size:3.4rem}
.tk-it{position:absolute;transform:translate(-50%,-50%);width:12%;cursor:pointer;transition:transform .15s}
.tk-it img{width:100%;display:block}.tk-it:hover{transform:translate(-50%,-50%) scale(1.1)}
.tk-it.pt:after{content:'👆';position:absolute;left:50%;top:-70%;transform:translateX(-50%);font-size:1.8rem;animation:bob .8s infinite}
.tk-it.ok{filter:drop-shadow(0 0 8px #2b9a3a)}.tk-it.ring{outline:4px dashed #ff6b6b;outline-offset:4px;border-radius:50%}
.tk-side{display:flex;flex-direction:column;gap:.7em}
.tk-ex{display:flex;align-items:flex-end;gap:.5em}.tk-ex img{width:5em}.tk-ex .bub{flex:1;font-size:1.2rem}
.tk-found{display:flex;flex-wrap:wrap;gap:.3em}.tk-found span{background:#fff;border:3px solid var(--ink);border-radius:12px;padding:.1em .4em;display:flex;align-items:center;gap:.2em}.tk-found span img{width:1.6em}.tk-found span.ok{background:#b9f0a3}
@media(max-width:820px){.stage.talk{grid-template-columns:1fr}}
`;
const PL={mouse:'mice',fish:'fish',sheep:'sheep',child:'children',man:'men',woman:'women',foot:'feet',bus:'buses',box:'boxes',watch:'watches',dress:'dresses',potato:'potatoes',tomato:'tomatoes',mango:'mangoes'};
const pl=w=>PL[w]||(/(s|sh|ch|x)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s');
const qWhere=w=>`Where's the ${w}?`,qMany=w=>`How many ${pl(w)} can you see?`;
let S=null;
function stop(){if(!S)return;S.dead=true;S=null}
const NOPL=new Set(['jeans','shoes','socks','glasses','grapes','chips','beans','sweets','clothes','hair','rice','bread','milk','water','juice','lemonade','orange juice','chocolate','music','sand','sea','breakfast','lunch','dinner','morning','afternoon','evening','night','tennis','badminton','baseball','hockey','table tennis','football','basketball','cheese','soup','salad','peas','vegetables','homework','oil','ice','plastic','charcoal','leather','medicine','teeth','uniform','fruit','apple juice','lettuce','chicken','fish','boots','sunglasses','crutches']);
function start(el,lv){S={lv,q:0,ok:0,miss:0};
  const ws=SW.pool(6,x=>!NOPL.has(x.w)&&!/ing$/.test(x.w)&&/^[a-z]+$/i.test(x.w),{single:1});
  // đặt đồ vào tranh (mỗi loại 1–4 cái)
  const spots=shuffle([[14,58],[30,72],[48,60],[66,74],[82,58],[22,86],[40,84],[58,88],[76,88],[90,78],[12,74],[50,74],[34,58],[70,60],[86,90],[26,64]]);let k=0;
  S.things=ws.map((w,i)=>{const n=lv===0?1:1+(Math.random()*(i<3?4:2)|0);const at=[];for(let j=0;j<n&&k<spots.length;j++)at.push(spots[k++]);return{w,n:at.length,at}}).filter(t=>t.n);
  el.innerHTML=`<div class="tk-pic" id="pic"><span class="sun">☀️</span><span class="cl" style="left:8%;top:6%">☁️</span><span class="cl" style="left:46%;top:12%">☁️</span><span class="tr" style="left:2%;top:26%">🌳</span><span class="tr" style="right:22%;top:24%">🌳</span>
    ${S.things.map((t,i)=>t.at.map(([x,y],j)=>`<div class="tk-it" data-t="${i}" style="left:${x}%;top:${y}%">${SW.pic(t.w.img)}</div>`).join('')).join('')}</div>
   <div class="tk-side"><div class="tk-ex"><img src="${PX.cast('frog','happy',{glasses:1})}"><div class="bub" id="exS">Hello! Look at the picture.</div></div><div id="tkA"></div><div class="tk-found" id="tkF"></div></div>`;
  $('#pic').onclick=tap;
  (async()=>{await SW.say(LN.t_hi,'h');ask()})()}
function hud(){$('#hud').innerHTML=`<span class="chip">🗣️ Câu ${Math.min(S.q+1,S.N||8)}/${S.N||8}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>`}
async function ex(t){if(!S)return;$('#exS').textContent=t;await SW.say(t,'h')}
function plan(){const lv=S.lv,T=shuffle(S.things);const out=[];
  if(lv===0){T.forEach((t,i)=>out.push(i%2?{k:'this',t}:{k:'where',t}))}
  else if(lv===1){T.forEach((t,i)=>out.push(t.n>1||i%2?{k:'many',t}:{k:'this',t}))}
  else{T.slice(0,3).forEach(t=>out.push({k:'many',t}));out.push({k:'tell'})}
  return out.slice(0,lv===2?4:6)}
async function ask(){if(!S)return;if(!S.P){S.P=plan();S.N=S.P.length}hud();$$('.tk-it').forEach(x=>x.classList.remove('pt','ring'));
  const Q=S.P[S.q];if(!Q){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,'Em nói theo tranh giỏi lắm! 🖼️🗣️',`<p>Số lần sai: ${S.miss}</p>`);stop();return}
  S.cur=Q;const t=Q.t;
  if(Q.k==='where'){$('#tkA').innerHTML='<p class="note">👆 Bấm vào đồ vật trong tranh.</p>';await ex(qWhere(t.w.w));return}
  if(Q.k==='this'){$$(`.tk-it[data-t="${S.things.indexOf(t)}"]`)[0].classList.add('pt');await ex(LN.t_this);const a=await SW.speak($('#tkA'),{ask:'Nói tên đồ vật có ngón tay chỉ nhé!',hint:`It's a ${t.w.w}.`});hear(a);return}
  if(Q.k==='many'){$$(`.tk-it[data-t="${S.things.indexOf(t)}"]`).forEach(x=>x.classList.add('ring'));await ex(qMany(t.w.w));const a=await SW.speak($('#tkA'),{ask:'Đếm rồi nói số lượng nhé!',hint:`${SW.n2w(t.n)[0].toUpperCase()+SW.n2w(t.n).slice(1)}. · There ${t.n>1?'are':'is'} ${SW.n2w(t.n)} ${t.n>1?pl(t.w.w):t.w.w}.`});hear(a);return}
  if(Q.k==='tell'){S.heard=new Set();vFound();await ex(LN.t_tell);tellLoop()}}
async function tellLoop(){if(!S)return;const a=await SW.speak($('#tkA'),{ask:'Kể về bức tranh: nói càng nhiều đồ vật càng tốt (3 món trở lên)!',hint:'I can see two apples. · There is a cat. · There are three balls.'});if(!S)return;
  const f=SW.find(a,S.things.map(t=>Object.assign({},t.w,{_t:t})));let newOk=0;f.forEach(x=>{const t=x.it._t;if(!S.heard.has(t)&&(x.n===t.n||t.n===1||x.n===1&&!/\b(two|three|four|2|3|4)\b/.test(SW.norm(a)))){S.heard.add(t);newOk++}});
  vFound();if(newOk){SW.good();SW.sfx('ok')}else{SW.sfx('no')}
  if(S.heard.size>=Math.min(3,S.things.length)){await ex(LN.a_well);S.ok++;S.q++;ask();return}
  SW.toast(newOk?`Hay lắm! Nói thêm ${Math.min(3,S.things.length)-S.heard.size} món nữa nhé`:'Em nói tên các đồ vật trong tranh (kèm số lượng đúng) nha!',2400);if(!newOk)S.miss++;hud();tellLoop()}
function vFound(){$('#tkF').innerHTML=S.things.map(t=>`<span class="${S.heard&&S.heard.has(t)?'ok':''}">${SW.pic(t.w.img)}${S.heard&&S.heard.has(t)?`${t.n>1?t.n+' ':''}${esc(t.w.w)}`:'?'}</span>`).join('')}
async function hear(a){if(!S)return;const Q=S.cur,t=Q.t;let ok=false;
  if(Q.k==='this')ok=SW.has(a,t.w.w);
  if(Q.k==='many'){const n=SW.norm(a);const nums={one:1,two:2,three:3,four:4,five:5,six:6,to:2,too:2,for:4,tree:3};ok=n.split(' ').some(x=>(nums[x]||+x)===t.n)}
  if(ok){S.ok++;SW.good();SW.sfx('ok');await ex(LN.a_well);S.q++;ask()}
  else{S.miss++;SW.bad();SW.sfx('no');hud();SW.toast(Q.k==='many'?`Đếm lại nhé! Có <b>${t.n}</b> cái.`:`Đó là <b>${esc(t.w.w)}</b>. Em nói lại nhé!`,2200);await SW.say(Q.k==='many'?SW.n2w(t.n):t.w.w);ask()}}
function tap(e){if(!S||!S.cur||S.cur.k!=='where')return;const it=e.target.closest('.tk-it');if(!it)return;const t=S.things[+it.dataset.t];
  if(t===S.cur.t){it.classList.add('ok');S.ok++;SW.good();SW.sfx('ok');ex(LN.a_well).then(()=>{if(!S)return;S.q++;ask()})}
  else{S.miss++;SW.bad();SW.sfx('no');hud();SW.say(t.w.w);SW.toast(`Đó là <b>${esc(t.w.w)}</b>!`,1500)}}
SW.GAMES.talk={title:'Nói theo tranh',en:'PICTURE TALK',host:'frog',
 story:'Giống phần thi Nói của Starters! Giám khảo ếch 🐸 hỏi về bức tranh: <i>Where\'s the…? · What\'s this? · How many…? · Tell me about the picture.</i> Em bấm vào tranh hoặc bấm 🎤 để <b>nói</b> câu trả lời.',
 levels:[{t:'Tìm & gọi tên',d:'Where\'s the…? (bấm) · What\'s this? (nói)'},{t:'Đếm & nói',d:'How many…? (nói số) · What\'s this?'},{t:'Kể về bức tranh',d:'Đếm + tự kể ít nhất 3 đồ vật trong tranh (I can see two…)'}],
 start(el,lv){stop();SW.css('tk-css',css);start(el,lv)},stop};
SW.TALK={qWhere,qMany,pl};
})();
