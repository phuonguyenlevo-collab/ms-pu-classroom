/* 🩺 BÁC SĨ NHÍ – bệnh nhân nói “My arm hurts!”, em bấm đúng bộ phận cơ thể để dán băng; level 3 em tự NÓI tên bộ phận */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const css=`
.stage.doctor{display:grid;grid-template-columns:1fr minmax(16em,22em);gap:1em;padding:1em;background:#e6f7ff;background-image:linear-gradient(#e6f7ff 0 70%,#c8ecdf 70%);min-height:33em}
.dc-room{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:1em}
.dc-pt{position:relative;width:min(20em,46vh);}
.dc-pt svg{width:100%;display:block;filter:drop-shadow(0 6px 0 rgba(91,58,41,.2))}
.dc-pt [data-p]{cursor:pointer}.dc-pt [data-p]:hover>*{filter:brightness(1.07)}
.dc-pt .hurt{animation:hurt .9s infinite}@keyframes hurt{0%,100%{filter:drop-shadow(0 0 2px #ff2d2d) drop-shadow(0 0 2px #ff2d2d)}50%{filter:drop-shadow(0 0 7px #ff2d2d) drop-shadow(0 0 7px #ff2d2d) brightness(1.15)}}
.dc-pt .plaster{position:absolute;width:12%;transform:translate(-50%,-50%) rotate(-20deg);pointer-events:none;animation:pop .3s}
.dc-bed{position:absolute;bottom:-.4em;left:0;right:0;height:1.2em;background:#fff;border:4px solid var(--ink);border-radius:10px;z-index:-1}
.dc-side{display:flex;flex-direction:column;gap:.7em}
.dc-doc{display:flex;align-items:flex-end;gap:.5em}.dc-doc img{width:5em}
.dc-q{display:flex;gap:.4em;flex-wrap:wrap}
.dc-chart{background:#fff;border:4px solid var(--ink);border-radius:16px;padding:.5em .7em;box-shadow:0 4px 0 var(--ink)}
.dc-chart .row2{display:flex;gap:.3em;flex-wrap:wrap}.dc-chart .row2 span{font-size:1.3rem}
@media(max-width:760px){.stage.doctor{grid-template-columns:1fr}}
`;
const PARTS=['hair','face','eye','ear','nose','mouth','arm','hand','leg','foot'];
const PLs={foot:'feet'};
function patient(o){const sk=o.sk||'#ffe0c7',hc=o.hc||'#5a3a22',sh=o.sh||'#7cc4ff',pa=o.pa||'#4a6fa5',L='#5b3a29';const sw=`stroke="${L}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const g=(p,inner,hit)=>`<g data-p="${p}">${inner}${hit||''}</g>`;const hit=(x,y,r)=>`<circle class="hit" cx="${x}" cy="${y}" r="${r}" fill="transparent"/>`;
  return `<svg viewBox="0 0 200 330">
  ${g('leg',`<rect x="72" y="210" width="24" height="78" rx="10" fill="${pa}" ${sw}/><rect x="104" y="210" width="24" height="78" rx="10" fill="${pa}" ${sw}/>`)}
  ${g('foot',`<ellipse cx="80" cy="294" rx="22" ry="11" fill="#ffffff" ${sw}/><ellipse cx="120" cy="294" rx="22" ry="11" fill="#ffffff" ${sw}/>`)}
  ${g('arm',`<rect x="38" y="134" width="24" height="76" rx="11" transform="rotate(14 50 134)" fill="${sh}" ${sw}/><rect x="138" y="134" width="24" height="76" rx="11" transform="rotate(-14 150 134)" fill="${sh}" ${sw}/>`)}
  ${g('hand',`<circle cx="34" cy="218" r="14" fill="${sk}" ${sw}/><circle cx="166" cy="218" r="14" fill="${sk}" ${sw}/>`)}
  <path d="M60 228 C56 160 64 128 100 128 C136 128 144 160 140 228Z" fill="${sh}" ${sw}/><path d="M88 128 l12 14 l12 -14" fill="#fff" ${sw}/>
  <rect x="92" y="114" width="16" height="16" fill="${sk}" ${sw}/>
  ${g('ear',`<circle cx="54" cy="80" r="12" fill="${sk}" ${sw}/><circle cx="146" cy="80" r="12" fill="${sk}" ${sw}/>`)}
  ${g('hair',`<path d="M50 78 C42 20 158 20 150 78 C150 56 132 42 100 42 C68 42 50 56 50 78Z" fill="${hc}" ${sw}/>`)}
  ${g('face',`<ellipse cx="100" cy="80" rx="46" ry="42" fill="${sk}" ${sw}/><path d="M56 66 C58 34 142 34 144 66 C128 50 112 60 100 46 C88 60 70 52 56 66Z" fill="${hc}" ${sw}/><ellipse cx="72" cy="96" rx="8" ry="5" fill="#ffb3b8"/><ellipse cx="128" cy="96" rx="8" ry="5" fill="#ffb3b8"/>`)}
  ${g('eye',`<ellipse cx="82" cy="78" rx="6" ry="8" fill="#3b2a20"/><ellipse cx="118" cy="78" rx="6" ry="8" fill="#3b2a20"/><circle cx="84" cy="75" r="2" fill="#fff"/><circle cx="120" cy="75" r="2" fill="#fff"/>`,hit(82,78,12)+hit(118,78,12))}
  ${g('nose',`<ellipse cx="100" cy="92" rx="5" ry="4" fill="#f3a98a"/>`,hit(100,92,9))}
  ${g('mouth',`<path d="M88 104 q12 ${o.sad?-8:10} 24 0" fill="${o.sad?'none':'#ff7b8a'}" ${sw}/>`,`<rect class="hit" x="84" y="98" width="32" height="16" fill="transparent"/>`)}
  </svg>`}
let S=null;
function stop(){if(!S)return;S.dead=true;S=null}
const CFG=[{N:5,show:'pic+text',speak:0},{N:7,show:'audio',speak:0},{N:6,show:'',speak:1}];
const LOOK=[{sh:'#7cc4ff',pa:'#4a6fa5',hc:'#5a3a22'},{sh:'#ff9ec0',pa:'#7a5cc9',hc:'#2b1d14',sk:'#f6d0b1'},{sh:'#9be37a',pa:'#c97b38',hc:'#e0a64a'},{sh:'#ffd166',pa:'#3a86ff',hc:'#7a4a22',sk:'#e8b48a'},{sh:'#c9a8ff',pa:'#ef476f',hc:'#3b2a20'}];
const SICK=(SW.cfg&&SW.cfg.sick)||{}; /* Movers: “I've got a headache.”… */
const line=p=>SICK[p]||(SW.cfg.hurt?SW.cfg.hurt(p):`My ${p} hurts!`);
function start(el,lv){const C=CFG[lv];S={lv,C,i:0,ok:0,miss:0,q:shuffle(PARTS.concat(shuffle(PARTS))).slice(0,C.N)};
  el.innerHTML=`<div class="dc-room"><div class="dc-pt" id="pt"></div></div>
   <div class="dc-side"><div class="dc-doc"><img src="${SW.hero('happy')}"><div class="bub" id="dS">Hello! I'm the doctor.</div></div><div class="dc-doc" style="flex-direction:row-reverse"><img id="pImg" class="stk" src="${PX.src('1f912')}"><div class="bub" id="pS" style="background:#fff0f0">…</div></div>
    <div id="dAct"></div><div class="dc-chart"><b>📋 Hồ sơ bệnh nhân</b><div class="row2" id="chart"></div></div></div>`;
  $('#pt').onclick=tap;next0()}
function hud(){$('#hud').innerHTML=`<span class="chip">🩺 Bệnh nhân ${Math.min(S.i+1,S.C.N)}/${S.C.N}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>`}
async function next0(){if(!S)return;hud();const p=S.q[S.i];S.p=p;S.done=false;S.look=LOOK[S.i%LOOK.length];$('#pt').innerHTML=patient(Object.assign({sad:1},S.look))+'<div class="dc-bed"></div>';$('#dAct').innerHTML='';
  $('#chart').innerHTML=S.q.map((x,j)=>`<span>${j<S.i?'✅':j===S.i?'🤕':'⬜'}</span>`).join('');
  if(S.C.speak){$(`#pt [data-p="${p}"]`).classList.add('hurt');$('#pS').textContent='Ouch! 😣';$('#dS').textContent=LN.d_matter;await SW.say(LN.d_matter,'h');if(!S)return;
    const t=await SW.speak($('#dAct'),{ask:'Chỗ nào đang đỏ? Em nói tên bộ phận đó (ví dụ: “Your arm.”)',hint:'Your arm. · It\'s your leg. · Your eyes.'});hearSay(t);return}
  $('#pS').innerHTML=S.C.show==='pic+text'?esc(line(p)):'🎧 …';await SW.say(LN.d_hi,'b');if(!S)return;await SW.say(line(p),'b');if(!S||!$('#dAct'))return;
  $('#dAct').innerHTML=`<button class="pb sm" id="dRep">🔊 Nghe lại</button> <span class="note">Bấm vào chỗ bị đau trên người bạn ấy.</span>`;$('#dRep').onclick=()=>SW.say(line(S.p),'b')}
function tap(e){if(!S||S.done||S.C.speak)return;const g=e.target.closest('[data-p]');if(!g)return;const p=g.dataset.p;
  if(p===S.p){heal(e)}else{S.miss++;SW.bad();SW.sfx('no');hud();$('#pS').textContent='No! Not my '+p+'!';SW.toast(`Đó là <b>${p}</b>. Bạn ấy đau chỗ khác cơ!`,1800)}}
function heal(e){S.done=true;S.ok++;SW.good();SW.sfx('ok');const R=$('#pt').getBoundingClientRect();let x,y;
  if(e){x=e.clientX-R.left;y=e.clientY-R.top}else{const b=$(`#pt [data-p="${S.p}"]`).getBoundingClientRect();x=b.left-R.left+b.width*.25;y=b.top-R.top+b.height/2}
  $('#pt').insertAdjacentHTML('beforeend',`<img class="plaster stk" src="${PX.src('1fa79')}" style="left:${x}px;top:${y}px">`);
  setTimeout(()=>{if(!S)return;$('#pt svg').outerHTML=patient(Object.assign({},S.look));$$('#pt .hurt').forEach(x=>x.classList.remove('hurt'));$('#pS').textContent=LN.d_thanks;SW.say(LN.d_thanks,'b');setTimeout(nxt,1600)},500)}
function hearSay(t){if(!S)return;const p=S.p;const ok=SW.has(t,p)||(p==='foot'&&SW.has(t,'feet'));
  if(ok){heal(null);return}
  S.miss++;SW.bad();SW.sfx('no');hud();SW.toast(`Chưa đúng rồi! Chỗ đỏ là <b>${p}</b>. Em nói lại nhé.`,2200);SW.say(p);
  setTimeout(async()=>{if(!S)return;const t2=await SW.speak($('#dAct'),{ask:'Nói lại tên bộ phận đang đỏ nhé!',hint:`Your ${p}.`});hearSay(t2)},1200)}
function nxt(){if(!S)return;S.i++;if(S.i>=S.C.N){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,'Phòng khám hôm nay chữa khỏi cho tất cả bệnh nhân! 🩺',`<p>Số lần sai: ${S.miss}</p>`);stop();return}next0()}
SW.GAMES.doctor={title:'Bác sĩ nhí',en:'LITTLE DOCTOR',host:'bunny',
 story:(SW.cfg&&SW.cfg.docStory)||'Em là bác sĩ! Bệnh nhân nói <i>“My arm hurts!”</i> – em bấm đúng <b>bộ phận cơ thể</b> để dán băng 🩹. Level 3 chỗ đau sẽ đỏ lên, em hỏi bệnh và <b>nói</b> tên bộ phận đó.',
 levels:[{t:'Phòng khám nhỏ',d:'Có chữ + giọng nói · 5 bệnh nhân'},{t:'Chỉ nghe',d:'Không có chữ · 7 bệnh nhân'},{t:'🎤 Bác sĩ nói',d:'Nhìn chỗ đỏ, NÓI tên bộ phận (máy nghe) · 6 bệnh nhân'}],
 start(el,lv){stop();SW.css('dc-css',css);start(el,lv)},stop};
SW.DOCTOR={PARTS,line};
})();
