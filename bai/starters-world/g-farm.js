/* 🐄 NÔNG TRẠI VUI VẺ – nghe bác nông dân dặn (“Put two cows in the field.”) rồi đưa đúng số con vật vào cánh đồng / ao */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.farm{display:grid;grid-template-columns:minmax(13em,18em) 1fr;gap:.8em;padding:.8em;background:#bfe89a;min-height:32em}
.fm-left{display:flex;flex-direction:column;gap:.6em}
.fm-task{background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);padding:.6em .8em}
.fm-task .ln{display:flex;align-items:center;gap:.4em;font-size:1.15rem;padding:.2em 0}.fm-task .ln img{width:2em}.fm-task .ln.ok{color:#2b9a3a}.fm-task .ln.ok:after{content:'✔';margin-left:auto}
.fm-barn{background:#d94b4b;border:4px solid var(--ink);border-radius:18px 18px 8px 8px;box-shadow:0 4px 0 var(--ink);padding:2.2em .5em .5em;position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:.3em}
.fm-barn:before{content:'BARN';position:absolute;top:.3em;left:50%;transform:translateX(-50%);background:#fff;border:3px solid var(--ink);border-radius:8px;padding:0 .5em;font-family:'Baloo 2';font-size:.85rem}
.an{background:#fff7e8;border:3px solid var(--ink);border-radius:14px;padding:.15em;display:flex;flex-direction:column;align-items:center;font-size:.8rem}
.an img{width:2.6em}.an.sel{background:#ffe066;transform:translateY(-3px);box-shadow:0 4px 0 var(--ink)}
.fm-map{position:relative;border:5px solid var(--ink);border-radius:24px;overflow:hidden;background:#9bd667;min-height:26em}
.zone{position:absolute;border:5px dashed rgba(91,58,41,.5);border-radius:22px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:.2em;padding:2em .5em .5em;cursor:pointer}
.zone .lb{position:absolute;top:.3em;left:.6em;background:#fff;border:3px solid var(--ink);border-radius:10px;padding:0 .5em;font-family:'Baloo 2';font-size:.9rem}
.zone img{width:2.8em;animation:pop .3s}.zone:hover{border-color:#ff6b6b}
.z-field{left:3%;top:4%;width:56%;height:88%;background:repeating-linear-gradient(45deg,#b5e48c 0 18px,#a7dc7a 18px 36px)}
.z-pond{right:3%;top:6%;width:36%;height:46%;background:radial-gradient(#9fdcf7,#62bce9);border-radius:50%}
.z-barn{right:3%;bottom:4%;width:36%;height:38%;background:#f6d5a8}
.fm-farmer{position:absolute;right:1%;bottom:42%;width:5em;pointer-events:none}
@media(max-width:760px){.stage.farm{grid-template-columns:1fr}}
`;
const AN={cow:'1f404',sheep:'1f411',goat:'1f410',horse:'1f40e',chicken:'1f414',duck:'1f986',frog:'1f438',dog:'1f415',cat:'1f408'};
const PL={sheep:'sheep',fish:'fish'};const pl=w=>PL[w]||w+'s';
const PLACE={field:['cow','sheep','goat','horse','chicken'],pond:['duck','frog'],barn:['dog','cat','horse','cow']};
const phrase=(w,n)=>n===1?(/^[aeiou]/.test(w)?'an ':'a ')+w:SW.n2w(n)+' '+pl(w);
const sent=t=>`Put ${phrase(t.w,t.n)} in the ${t.p}.`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const CFG=[{R:5,k:1,max:3,show:'pic+text',places:['field']},{R:5,k:2,max:5,show:'text',places:['field','pond']},{R:5,k:2,max:5,show:'audio',places:['field','pond','barn'],t:40}];
function start(el,lv){const C=CFG[lv];S={lv,C,r:0,ok:0,miss:0,sel:null};
  el.innerHTML=`<div class="fm-left"><div class="fm-task"><b>👨‍🌾 Bác nông dân dặn:</b> <button class="pb sm" id="fmH">🔊</button><div id="fmT"></div></div><div class="fm-barn" id="pen">${Object.entries(AN).map(([w,c])=>`<button class="an" data-a="${w}">${SW.pic(c)}<b>${w}</b></button>`).join('')}</div>
    <div class="row"><button class="pb" id="fmC">🧹 Dọn lại</button><button class="pb go" id="fmOk">✔ Xong</button></div><p class="note">Bấm con vật trong chuồng, rồi bấm vào nơi cần đưa tới (bấm con vật đã đặt để lấy ra).</p></div>
   <div class="fm-map"><div class="zone z-field" data-z="field"><span class="lb">🌾 field</span></div><div class="zone z-pond" data-z="pond"><span class="lb">💧 pond</span></div><div class="zone z-barn" data-z="barn"><span class="lb">🏠 barn</span></div><img class="fm-farmer" src="${PX.cast('bear','happy',{cap:'#3a86ff'})}"></div>`;
  $('#fmH').onclick=()=>SW.sayAll(S.tasks.map(sent),'h',300);
  el.onclick=click;round()}
function hud(){$('#hud').innerHTML=`<span class="chip">🐄 ${S.r+1}/${S.C.R}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>${S.C.t?'<span class="chip" id="fmTm"></span>':''}`}
function round(){const C=S.C;hud();const ps=shuffle(C.places).slice(0,C.k);
  S.tasks=ps.map(p=>{const w=pick(PLACE[p]);return{w,p,n:1+(Math.random()*C.max|0)}});
  if(S.tasks.length===2&&S.tasks[0].w===S.tasks[1].w&&S.tasks[0].p===S.tasks[1].p)S.tasks.pop();
  S.put={field:[],pond:[],barn:[]};vZones();vTask();SW.sayAll(S.tasks.map(sent),'h',300);
  if(C.t){S.tm&&S.tm.stop();S.tm=SW.timer(C.t,l=>{const t=$('#fmTm');if(t)t.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;S.miss++;SW.sfx('no');SW.toast('Hết giờ rồi!');next()})}}
function vTask(){const C=S.C;$('#fmT').innerHTML=S.tasks.map(t=>{const c=cnt(t);return `<div class="ln ${c===t.n&&extra(t)===0?'ok':''}">${C.show==='audio'?'🎧 …':C.show==='pic+text'?`${SW.pic(AN[t.w])}${esc(sent(t))}`:esc(sent(t))}</div>`}).join('')}
const cnt=t=>S.put[t.p].filter(w=>w===t.w).length;
const extra=t=>S.put[t.p].filter(w=>!S.tasks.some(x=>x.p===t.p&&x.w===w)).length;
function vZones(){$$('.zone').forEach(z=>{const k=z.dataset.z;z.innerHTML=`<span class="lb">${{field:'🌾 field',pond:'💧 pond',barn:'🏠 barn'}[k]}</span>`+S.put[k].map((w,i)=>`<img class="stk" data-rm="${k}:${i}" src="${PX.src(AN[w])}">`).join('')})}
function click(e){if(!S)return;const a=e.target.closest('[data-a]'),rm=e.target.closest('[data-rm]'),z=e.target.closest('[data-z]');
  if(a){S.sel=a.dataset.a;$$('.an').forEach(x=>x.classList.toggle('sel',x===a));SW.say(S.sel);return}
  if(rm){const [k,i]=rm.dataset.rm.split(':');S.put[k].splice(+i,1);SW.sfx('tap');vZones();vTask();return}
  if(z){if(!S.sel){SW.toast('Bấm chọn con vật trong chuồng trước nhé 🐮');return}if(S.put[z.dataset.z].length>=10)return;S.put[z.dataset.z].push(S.sel);SW.sfx('pop');vZones();vTask();return}
  if(e.target.id==='fmC'){S.put={field:[],pond:[],barn:[]};vZones();vTask();return}
  if(e.target.id==='fmOk'){const ok=S.tasks.every(t=>cnt(t)===t.n)&&['field','pond','barn'].every(p=>S.put[p].every(w=>S.tasks.some(t=>t.p===p&&t.w===w)));
    if(ok){S.ok++;SW.good();SW.sfx('moo');setTimeout(()=>SW.sfx('ok'),300);SW.confetti(20);S.tm&&S.tm.stop();SW.say(SW_LINES.a_well);setTimeout(next,1200)}
    else{S.miss++;SW.bad();SW.sfx('no');hud();const t=S.tasks.find(t=>cnt(t)!==t.n);SW.toast(t?`Chưa đúng: cần <b>${t.n}</b> ${esc(t.n>1?pl(t.w):t.w)} ở <b>${t.p}</b>, em đang có ${cnt(t)}`:'Có con vật bị đặt nhầm chỗ!',2600)}}}
function next(){if(!S)return;S.r++;if(S.r>=S.C.R){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,'Nông trại ngăn nắp quá! Cảm ơn em 🐄🌾',`<p>Số lần sai: ${S.miss}</p>`);stop();return}round()}
SW.GAMES.farm={title:'Nông trại vui vẻ',en:'HAPPY FARM',host:'bear',
 story:'Bác nông dân cần em giúp! Nghe bác dặn, ví dụ <i>“Put three sheep in the field.”</i>, rồi đưa <b>đúng con vật, đúng số lượng</b> vào cánh đồng, ao hoặc chuồng. Luyện số đếm, số nhiều và tên con vật.',
 levels:[{t:'Một lời dặn',d:'Có hình + chữ · số 1–3 · chỉ có cánh đồng'},{t:'Hai lời dặn',d:'Chỉ có chữ · số 1–5 · cánh đồng + ao'},{t:'Nghe bác dặn',d:'Chỉ nghe · 3 nơi · 40 giây mỗi lượt'}],
 start(el,lv){stop();SW.css('fm-css',css);start(el,lv)},stop};
SW.FARM={AN,PLACE,sent,phrase};
})();
