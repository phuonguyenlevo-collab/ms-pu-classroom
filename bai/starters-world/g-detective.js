/* 🕵️ THÁM TỬ TÌM ĐỒ – nghe manh mối có giới từ (on / under / in / next to / behind) rồi tìm đúng đồ vật trong phòng */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.detective{padding:.8em;background:#3d3a5c;display:flex;flex-direction:column;gap:.6em;align-items:center}
.dt-clue{display:flex;align-items:center;gap:.7em;flex-wrap:wrap;justify-content:center}
.dt-clue .bub{font-size:1.35rem;display:flex;align-items:center;gap:.5em;min-height:2.6em}
.dt-clue img.det{width:4.4em}
.dt-room{position:relative;width:min(100%,calc((100vh - 17.5em) * 16 / 9));aspect-ratio:16/9;border:5px solid var(--ink);border-radius:24px;overflow:hidden;box-shadow:0 6px 0 #1d1b30;
 background:linear-gradient(#ffe8d6 0 58%,#c98f55 58% 60%,#e7b98a 60%);background-image:linear-gradient(transparent 58%,#c98f55 58% 60%,transparent 60%),repeating-linear-gradient(90deg,#ffe8d6 0 40px,#ffdcc4 40px 80px),linear-gradient(#ffe8d6,#ffe8d6)}
.dt-room .floor{position:absolute;left:0;right:0;bottom:0;top:60%;background:repeating-linear-gradient(90deg,#e7b98a 0 8%,#dcaa78 8% 8.4%)}
.dt-room .win{position:absolute;left:44%;top:8%;width:14%;height:26%;background:#bde0fe;border:5px solid #fff;outline:4px solid var(--ink);border-radius:8px;background-image:linear-gradient(90deg,transparent 47%,#fff 47% 53%,transparent 53%),linear-gradient(transparent 47%,#fff 47% 53%,transparent 53%)}
.dt-room .rug{position:absolute;left:30%;top:70%;width:46%;height:22%;border-radius:50%;background:#b8a1ff;border:4px solid var(--ink);opacity:.55}
.fu,.ob,.cv{position:absolute;transform:translate(-50%,-50%)}
.fu img{width:100%;display:block}
.ob{z-index:3;cursor:pointer;transition:transform .15s}.ob img{width:100%;display:block}.ob:hover{transform:translate(-50%,-50%) scale(1.12)}
.ob.lo{z-index:1}.ob.ok{animation:found .8s}.ob.no{animation:shake .4s}
@keyframes found{50%{transform:translate(-50%,-50%) scale(1.5) rotate(-8deg)}}
.cv{z-index:6;width:7%;aspect-ratio:1;border-radius:50%;background:#fff;border:4px dashed #8d6cff;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2';font-size:1.5rem;color:#8d6cff;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.25)}
.cv:hover{background:#efe8ff}
.mag{position:absolute;width:12%;pointer-events:none;z-index:9;transform:translate(-30%,-30%);display:none}
`;
// đồ đạc trong phòng (toạ độ %): x,y = tâm, w = rộng
const FU={bed:{img:'1f6cf',x:19,y:50,w:28},table:{img:'table',x:50,y:62,w:17},sofa:{img:'1f6cb',x:81,y:50,w:25},box:{img:'1f4e6',x:38,y:85,w:11},chair:{img:'1fa91',x:68,y:83,w:9}};
const SPOT=[['on','bed',17,37,0],['under','bed',24,70,1],['on','table',50,50,0],['under','table',47,76,1],['on','sofa',76,41,0],['behind','sofa',90,29,1],['in','box',38,79,1],['next to','box',27,88,0],['on','chair',68,70,0],['under','chair',72,93,1]];
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const be=it=>(it.c==='m'&&/s$/.test(it.w))||it.w==='glasses'?'are':'is';
const clue=(it,sp)=>SW.cfg.clue?SW.cfg.clue(it.w,sp[0],sp[1],be(it)):`The ${it.w} ${be(it)} ${sp[0]} the ${sp[1]}.`;
const CFG=[{R:6,n:4,dup:0,txt:1,cover:0},{R:6,n:6,dup:1,txt:0,cover:0},{R:6,n:6,dup:1,txt:0,cover:1,t:25}];
function start(el,lv){const C=CFG[lv];const r=SW.items(['toy','school','home','clothes','pet'],8);if(r.borrowed)SW.toast(`Your units don’t have many things, so the detective borrowed ${r.borrowed} things from other units 🔍`,2400);
  S={lv,C,items:r.list.filter(x=>!/[*+]/.test(x.img)),r:0,ok:0,miss:0};
  el.innerHTML=`<div class="dt-clue"><img class="stk det" src="${PX.cast?PX.cast('cat','wow',{glasses:1}):''}"><div class="bub" id="dtC">…</div><button class="pb sm" id="dtH">🔊 Listen again</button>${C.txt?'':'<button class="pb sm" id="dtT">👀 Show words</button>'}</div>
   <div class="dt-room" id="room"><div class="floor"></div><div class="win"></div><div class="rug"></div>${Object.entries(FU).map(([k,f])=>`<div class="fu" style="left:${f.x}%;top:${f.y}%;width:${f.w}%;z-index:2"><img class="stk" src="${PX.src(f.img)}"></div>`).join('')}<div id="obs"></div><img class="mag stk" id="mag" src="${PX.src('1f50d')}"></div>`;
  $('#dtH').onclick=()=>SW.say(S.cl);if($('#dtT'))$('#dtT').onclick=()=>{$('#dtC').textContent=S.cl};
  $('#obs').onclick=pickObj;$('#room').onpointermove=e=>{const R=$('#room').getBoundingClientRect(),m=$('#mag');m.style.display='block';m.style.left=(e.clientX-R.left)+'px';m.style.top=(e.clientY-R.top)+'px'};
  round()}
function hud(){$('#hud').innerHTML=`<span class="chip">🔍 Case ${S.r+1}/${S.C.R}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>${S.C.t?'<span class="chip" id="dtT2"></span>':''}`}
function round(){if(!S)return;const C=S.C;hud();const sp=shuffle(SPOT);const its=shuffle(S.items);const tgt=its[0];const place=[];
  place.push({it:tgt,sp:sp[0],t:1});if(C.dup)place.push({it:tgt,sp:sp[1]});
  its.slice(1).forEach(it=>{if(place.length<C.n)place.push({it,sp:sp[place.length]})});
  S.place=place;S.cl=clue(tgt,sp[0]);S.lock=false;
  $('#obs').innerHTML=place.map((p,i)=>`<div class="ob ${p.sp[4]?'lo':''}" data-i="${i}" style="left:${p.sp[2]}%;top:${p.sp[3]}%;width:${p.sp[4]?6:7}%">${SW.pic(p.it.img)}</div>`).join('')+
   (C.cover?SPOT.map((s,j)=>`<div class="cv" data-cv="${j}" style="left:${s[2]}%;top:${s[3]}%">?</div>`).join(''):'');
  $('#dtC').innerHTML=C.txt?esc(S.cl):'🎧 Listen to the clue…';SW.say(S.cl);
  if(C.t){S.tm&&S.tm.stop();S.tm=SW.timer(C.t,l=>{const t=$('#dtT2');if(t)t.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;S.miss++;SW.sfx('no');SW.toast('Time’s up! '+esc(S.cl));reveal();setTimeout(next,1800)})}}
function reveal(){$$('.cv').forEach(c=>c.remove());const i=S.place.findIndex(p=>p.t);const o=$(`.ob[data-i="${i}"]`);o&&o.classList.add('ok')}
function pickObj(e){if(!S||S.lock)return;const cv=e.target.closest('.cv'),ob=e.target.closest('.ob');
  if(cv){const s=SPOT[+cv.dataset.cv];const pi=S.place.findIndex(p=>p.sp===s);cv.remove();if(pi>=0&&S.place[pi].t)return win($(`.ob[data-i="${pi}"]`));S.miss++;SW.bad();SW.sfx('no');hud();if(pi<0)SW.toast('Nothing here! 🕸️');else SW.toast('Not this one!');return}
  if(!ob)return;const p=S.place[+ob.dataset.i];if(p.t)return win(ob);
  S.miss++;SW.bad();SW.sfx('no');ob.classList.remove('no');void ob.offsetWidth;ob.classList.add('no');hud();
  if(p.it===S.place[0].it)SW.toast(`Right thing, wrong place! It’s <b>${esc(S.place[0].sp[0])}</b> the ${esc(S.place[0].sp[1])} 😉`,2400);}
function win(ob){S.lock=true;S.tm&&S.tm.stop();S.ok++;SW.good();SW.sfx('ok');reveal();$('#dtC').textContent=S.cl;SW.say(S.cl);setTimeout(next,1700)}
function next(){if(!S)return;S.r++;if(S.r>=S.C.R){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,`Great detective! You found ${S.ok}/${S.C.R} things 🕵️`,`<p>Wrong guesses: ${S.miss}</p>`);stop();return}round()}
SW.GAMES.detective={title:'Detective House',en:'DETECTIVE',host:'cat',
 story:'Things in the room are lost! You are the detective 🕵️: listen to clues like <i>“The ball is under the bed.”</i> and tap the right thing in the right place. Listen for prepositions <b>on, under, in, next to, behind</b>!',
 levels:[{t:'Clues with words',d:'4 different things · words + voice'},{t:'Watch out for twins',d:'2 of the same thing in 2 places · listen only (tap “Show words” if you need)'},{t:'Hidden things',d:'Every place is covered with ? · listen and open the right one · 25 seconds a case'}],
 start(el,lv){stop();SW.css('dt-css',css);start(el,lv)},stop};
SW.DETECT={SPOT,clue};
})();
