/* 🛍️ SIÊU THỊ – LEVEL 4 NÓI: em hỏi mua đồ bằng giọng nói, thử quần áo, hỏi giá, trả tiền */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const G=SW.GAMES.market;if(!G)return;
const css=`
.sh4{display:grid;grid-template-columns:minmax(15em,21em) 1fr;gap:1em;padding:1em;background:#eef6ff;min-height:100%}
.sh4 .paper{background:#fffdf5;border:3px solid var(--ink);box-shadow:0 4px 0 rgba(0,0,0,.25);padding:.7em .9em;transform:rotate(-1deg);border-radius:6px}
.sh4 .paper h4{margin:.1em 0 .4em;font-family:'Baloo 2'}
.sh4 .need{display:flex;align-items:center;gap:.5em;font-size:1.3rem;padding:.2em 0;border-bottom:2px dashed #cfe0f5}
.sh4 .need img{width:2.4em}.sh4 .need.ok{opacity:.55}.sh4 .need.ok:after{content:'✔';color:#2b9a3a;margin-left:auto;font-size:1.3em}
.sh4 .need b{color:#e63946;font-size:1.4rem}
.sh4 .shelf{background:#fff;border:4px solid var(--ink);border-radius:18px;padding:.5em;display:grid;grid-template-columns:repeat(auto-fill,minmax(5.6em,1fr));gap:.4em;box-shadow:0 4px 0 var(--ink)}
.sh4 .shelf .it{display:flex;flex-direction:column;align-items:center;font-size:.85rem;position:relative;padding:.2em;border-radius:12px;background:#f6fbff}
.sh4 .shelf .it img{width:2.6em}.sh4 .shelf .it .pr{position:absolute;right:0;top:0;background:var(--gold);border:2px solid var(--ink);border-radius:9px;font-size:.72rem;padding:0 .25em}
.sh4 .r{display:flex;flex-direction:column;gap:.7em}
.fit{display:flex;align-items:flex-end;gap:1em;justify-content:center;background:linear-gradient(#ffe0ef,#fff);border:4px solid var(--ink);border-radius:20px;padding:.5em;position:relative;min-height:10em}
.fit .me{width:7em;position:relative}.fit .me img.kid{width:100%}.fit .me .wear{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);width:3.6em;animation:pop .4s}
.fit .mirror{width:6em;height:8.5em;border:5px solid #c98f55;border-radius:50% 50% 12px 12px;background:linear-gradient(135deg,#dff4ff,#fff 60%,#cdeeff);display:flex;align-items:center;justify-content:center;font-size:2em}
.bask{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.4em .7em;display:flex;align-items:center;gap:.4em;flex-wrap:wrap;min-height:3.4em}
.bask img{width:2.3em}.bask .tot{margin-left:auto}
@media(max-width:820px){.sh4{grid-template-columns:1fr}}
`;
let S=null;const later=(f,ms)=>{const s=S;setTimeout(()=>{if(S===s&&S)f()},ms)};
function stop4(){S=null}
const nm=x=>x.n>1?SW.n2w(x.n)+' '+(x.it.pl||x.it.w+'s'):x.it.w;
function start4(el){const P=SW.items(['clothes','toy','school','home','fruit','food','drink'],8);
  const all=Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m));
  let mine=P.list.slice();const cl=mine.filter(x=>x.k==='clothes');if(!cl.length){const c=shuffle(all.filter(x=>x.k==='clothes')).slice(0,2);c.forEach(x=>x.borrow=1);mine=mine.concat(c)}
  const wantCl=shuffle(mine.filter(x=>x.k==='clothes'))[0];const rest=shuffle(mine.filter(x=>x!==wantCl)).slice(0,2);
  const list=[wantCl,...rest].map(it=>({it,n:it.k==='clothes'||it.c==='m'||it.q.length===1?1:1+(Math.random()<.5?1:0),got:false}));
  const shelf=shuffle(mine.concat(shuffle(all.filter(x=>!mine.some(y=>y.w===x.w)&&['clothes','toy','fruit','school'].includes(x.k))).slice(0,6))).slice(0,14);
  list.forEach(x=>{if(!shelf.includes(x.it))shelf.push(x.it)});
  S={list,shelf,bask:[],sorry:0,paid:[],step:''};
  el.innerHTML=`<div class="sh4"><div class="paper"><h4>📝 Mẹ dặn mua (nhìn hình, tự nói tên):</h4><div id="nl"></div><p class="note">Nói với cô bán hàng: <i>I'd like…, please. / Can I have…, please?</i></p></div>
   <div class="r"><div class="talk"><img class="pxi" src="${PX.cast('cashier','happy')}" style="width:5.4em"><div class="bub" id="ssay">…</div></div>
    <div class="shelf">${shelf.map(it=>`<div class="it" data-say="${esc(it.w)}">${SW.pic(it.img)}<b>${esc(it.w)}</b><span class="pr">$${it.p}</span></div>`).join('')}</div>
    <div id="fit"></div><div id="act"></div><div><b>🛍️ Túi đồ</b><div class="bask" id="bask"></div></div></div></div>`;
  el.onclick=e=>{const s=e.target.closest('[data-say]');if(s)SW.say(s.dataset.say);payClick(e)};
  vList();vBask();hud();(async()=>{await Say(LN.s_buy);listen('buy')})()}
function hud(){$('#hud').innerHTML=`<span class="chip">🙉 Nói lại: ${S.sorry}</span><span class="chip">🛍️ ${S.list.filter(x=>x.got).length}/${S.list.length}</span>`}
function vList(){$('#nl').innerHTML=S.list.map(x=>`<div class="need ${x.got?'ok':''}">${x.n>1?`<b>${x.n}</b>`:''}${SW.pic(x.it.img)}${x.n>1?SW.pic(x.it.img):''}</div>`).join('')}
const tot=()=>S.bask.reduce((a,x)=>a+x.it.p*x.n,0);
function vBask(){$('#bask').innerHTML=(S.bask.length?S.bask.map(x=>SW.pic(x.it.img)+(x.n>1?'×'+x.n:'')).join(''):'<span class="note">Chưa mua gì</span>')+`<b class="tot">Tổng: $${tot()}</b>`}
async function Say(t){if(!S)return;$('#ssay').textContent=t;await SW.say(t,'h')}
const HINT={buy:"I'd like a T-shirt, please. · Can I have two pencils, please?",try:'Yes, please. · No, thank you.',price:'How much is it?',else:'No, thank you. · Yes, I’d like … , please.',bill:'How much is it?'};
async function listen(step,txt){if(!S)return;S.step=step;$('#act').innerHTML='<div></div>';const t=await SW.speak($('#act').firstChild,{ask:txt||'Em trả lời cô bán hàng nhé!',hint:HINT[step]});hear(t)}
async function bad(line,tip){S.sorry++;hud();SW.sfx('no');SW.bad();await Say(line);if(tip)SW.toast(tip,3000)}
async function hear(t){if(!S)return;const st=S.step;
  if(st==='buy'||st==='else'){const f=SW.find(t,S.shelf);
    if(st==='else'&&!f.length&&SW.no(t)){if(S.list.some(x=>!x.got)){SW.toast('Mẹ còn dặn mua nữa đó! Nhìn danh sách nhé 📝',2600);SW.sfx('no');listen('else');return}SW.sfx('ok');await Say(LN.s_ok);listen('bill','Mua đủ rồi! Em hỏi giá tất cả nhé.');return}
    if(!f.length){const o=SW.find(t,Object.entries(SW_ITEMS).map(([w,m])=>Object.assign({w},m)));await bad(o.length?LN.r_nothave:LN.r_sorry,o.length?'Cửa hàng không bán món đó. Nhìn kệ hàng nha 👀':'Em nói tên món đồ trong danh sách nhé');listen(st);return}
    if(!SW.polite(t)){await bad(LN.r_sorry,"Nói cả câu lịch sự nha: <b>I'd like … , please.</b>");listen(st);return}
    const x=S.list.find(y=>!y.got&&y.it===f[0].it);
    if(!x){await bad(LN.r_sorry,'Món này mẹ không dặn mua (hoặc em mua rồi) 😉');listen(st);return}
    if(f[0].n!==x.n){await bad(LN.r_sorry,`Mẹ dặn mua <b>${x.n}</b> cái đó! Nói lại số lượng nhé 🔢`);listen(st);return}
    S.cur=x;SW.sfx('ok');SW.good();
    if(x.it.k==='clothes'){const s=`Do you want to try on ${/s$/.test(x.it.w)&&x.it.c==='m'?'these':'this'} ${x.it.w}?`;await Say(s);listen('try')}
    else{await Say(LN.r_ok);take()}
    return}
  if(st==='try'){if(SW.yes(t)){SW.sfx('ok');$('#fit').innerHTML=`<div class="fit"><div class="mirror">✨</div><div class="me"><img class="pxi kid" src="${SW.hero('happy')}"><img class="px stk wear" src="${PX.src(S.cur.it.img)}"></div></div>`;await Say(LN.s_great);listen('price','Em thích không? Hỏi giá món đồ này đi!')}
    else if(SW.no(t)){SW.sfx('tap');await Say(LN.s_ok);listen('price','Em hỏi giá món đồ này nhé!')}
    else{await bad(LN.r_sorry,'Trả lời <b>Yes, please.</b> hoặc <b>No, thank you.</b>');listen('try')}return}
  if(st==='price'){if(SW.howmuch(t)){SW.sfx('ok');SW.good();await Say(`It's ${S.cur.it.p*S.cur.n} dollars.`);take()}else{await bad(LN.r_sorry,'Hỏi giá: <b>How much is it?</b>');listen('price')}return}
  if(st==='bill'){if(SW.howmuch(t)){SW.sfx('ok');SW.good();await Say(`That's ${tot()} dollars, please.`);pay()}else{await bad(LN.r_sorry,'Hỏi giá: <b>How much is it?</b>');listen('bill')}}}
async function take(){const x=S.cur;x.got=true;const ex=S.bask.find(y=>y.it===x.it);if(ex)ex.n+=x.n;else S.bask.push({it:x.it,n:x.n});SW.sfx('pop');vBask();vList();hud();
  later(async()=>{$('#fit').innerHTML='';await Say(LN.r_else);listen('else')},900)}
function pay(){S.step='pay';const T=tot();
  $('#act').innerHTML=`<div class="bub"><b>💵 Trả đúng $${T}</b> – bấm tiền trong ví để đặt lên quầy<div class="row"><div class="wallet">${[1,2,5,10].map(v=>`<button class="coin ${v>=5?'note':''}" data-coin="${v}">$${v}</button>`).join('')}</div></div><div class="row"><div class="plate" id="plate"></div><button class="pb go" id="payOk">✔ Trả tiền</button></div></div>`;vPay()}
function vPay(){$('#plate').innerHTML=S.paid.length?S.paid.map((v,j)=>`<button class="coin ${v>=5?'note':''}" data-pc="${j}">$${v}</button>`).join('')+` <b>= $${S.paid.reduce((a,b)=>a+b,0)}</b>`:'<span class="note">Quầy trống</span>'}
function payClick(e){if(!S||S.step!=='pay')return;const co=e.target.closest('[data-coin]'),pc=e.target.closest('[data-pc]');
  if(co){S.paid.push(+co.dataset.coin);SW.sfx('coin');vPay();return}if(pc){S.paid.splice(+pc.dataset.pc,1);SW.sfx('tap');vPay();return}
  if(e.target.id==='payOk'){const sum=S.paid.reduce((a,b)=>a+b,0),T=tot();if(sum===T){S.step='done';SW.sfx('cash');SW.confetti(30);Say(LN.s_bye);const st=S.sorry<=1?3:S.sorry<=3?2:1;later(()=>{SW.finish(st,'Em đi mua sắm bằng tiếng Anh giỏi quá! 🛍️',`<p>Số lần phải nói lại: <b>${S.sorry}</b></p>`);S=null},1800)}
    else{SW.sfx('no');SW.toast(sum<T?`Chưa đủ! Còn thiếu $${T-sum}`:`Dư rồi! Bớt $${sum-T} nhé`)}}}
/* nối vào game Siêu thị */
const L4=G.levels.length;
G.levels.push({t:'🎤 Tự nói khi đi mua',d:'Nhìn hình mẹ dặn, NÓI với cô bán hàng để mua · thử quần áo · hỏi giá · trả tiền'});
const s0=G.start,t0=G.stop;
G.start=function(el,lv){stop4();if(lv===L4){t0&&t0();SW.css('sh4-css',css);SW.css('rs2-css-coin',`.coin{width:3.4em;height:3.4em;border-radius:50%;background:#ffca3a;border:4px solid var(--ink);box-shadow:inset -4px -4px 0 #e0a100,0 3px 0 var(--ink);font-family:'Baloo 2';font-weight:800;font-size:.8rem;display:flex;align-items:center;justify-content:center}.coin.note{border-radius:14px;width:4.6em;background:#9be37a}.wallet{display:flex;gap:.5em;flex-wrap:wrap}.plate{min-width:10em;min-height:3.8em;border:4px dashed var(--ink);border-radius:50px;display:flex;gap:.3em;align-items:center;justify-content:center;padding:.3em;background:#fff;flex-wrap:wrap}.plate .coin{width:2.5em;height:2.5em;font-size:.65rem}.talk{display:flex;align-items:flex-end;gap:.7em}.talk .bub{flex:1}`);el.style.display='block';start4(el)}else s0.call(G,el,lv)};
G.stop=function(){stop4();t0&&t0()};
})();
