/* 🐸 ẾCH NHẢY LÁ SEN – nghe/nhìn từ, bấm lá sen có chữ cái kế tiếp để ếch nhảy qua sông (đánh vần) */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.frog{background:linear-gradient(#9be37a 0 14%,#5ec2ef 14% 86%,#9be37a 86%);display:flex;flex-direction:column;position:relative;overflow:hidden;min-height:34em}
.fr-top{display:flex;align-items:center;gap:1em;justify-content:center;padding:.5em;flex-wrap:wrap}
.fr-pic{background:#fff;border:4px solid var(--ink);border-radius:20px;box-shadow:0 4px 0 var(--ink);padding:.3em .6em;display:flex;align-items:center;gap:.5em;min-height:4.4em}
.fr-pic img{width:3.6em}.fr-pic .ghost{font-size:1.4rem;opacity:.35;letter-spacing:.15em}
.fr-slots{display:flex;gap:.3em}.fr-slots span{width:2.2em;height:2.6em;border:3px solid var(--ink);border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2';font-size:1.5rem;font-weight:800}
.fr-slots span.f{background:#b9f0a3;animation:pop .3s}
.fr-river{flex:1;position:relative;min-height:22em}
.fr-river:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 60px,rgba(255,255,255,.18) 60px 66px,transparent 66px 140px);animation:flow 6s linear infinite}
@keyframes flow{to{background-position:280px 0}}
.fr-row{position:absolute;left:0;right:0;top:16%;height:7em}
.pad{position:absolute;width:7em;height:5.4em;border:0;background:none;padding:0;transition:filter .2s}
.pad svg{position:absolute;inset:0;width:100%;height:100%}
.pad b{position:relative;display:inline-block;margin-top:.55em;width:1.6em;height:1.6em;line-height:1.55em;background:#fff;border:3px solid var(--ink);border-radius:50%;font-family:'Baloo 2';font-size:1.9rem;color:#1f5130}
.pad:hover{filter:brightness(1.08)}
.pad.drift{animation:drift var(--d) ease-in-out infinite alternate}@keyframes drift{from{transform:translateX(calc(var(--a) * -1))}to{transform:translateX(var(--a))}}
.pad.bad b{color:#e63946}
.fr-home{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);width:7em;height:5.4em}
.fr-frog{position:absolute;width:4.4em;z-index:5;transition:left .45s cubic-bezier(.3,.0,.4,1),top .45s cubic-bezier(.3,-.6,.4,1)}
.fr-frog.splash{animation:sink .7s forwards}@keyframes sink{60%{transform:translateY(20px) scale(.8);opacity:.4}100%{transform:translateY(30px) scale(.4);opacity:0}}
.ripple{position:absolute;width:6em;height:2em;border:4px solid #fff;border-radius:50%;animation:rip .8s forwards;z-index:4}@keyframes rip{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}
.fr-bank{position:absolute;left:0;right:0;top:.2em;text-align:center;font-size:2rem}
`;
const PAD=`<svg viewBox="0 0 140 108"><path d="M70 6 C112 6 136 30 136 56 C136 86 106 104 70 104 C34 104 4 86 4 56 C4 30 28 6 62 6 L70 52Z" fill="#59c26a" stroke="#5b3a29" stroke-width="5" stroke-linejoin="round"/><path d="M70 52 L40 26 M70 52 L104 24 M70 52 L120 70 M70 52 L22 74 M70 52 L70 98" stroke="#3f9b4f" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="44" rx="10" ry="5" fill="#9be08a" opacity=".7"/></svg>`;
const ABC='abcdefghijklmnopqrstuvwxyz';
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const L=[{n:5,max:5,pads:3,show:'pic+word',t:0,drift:0},{n:6,max:7,pads:3,show:'pic',t:0,drift:1},{n:7,max:9,pads:4,show:'audio',t:28,drift:1}];
function start(el,lv){const C=L[lv];let ws=SW.pool(C.n*3,x=>x.w.length>=3&&x.w.length<=C.max&&/^[a-z]+$/i.test(x.w),{single:1});ws=ws.slice(0,C.n);
  S={lv,C,ws,i:0,pos:0,hearts:3,ok:0};
  el.innerHTML=`<div class="fr-top"><div class="fr-pic" id="frPic"></div><div class="fr-slots" id="frSl"></div><button class="pb sm" id="frHear">🔊 Nghe</button></div>
   <div class="fr-river" id="riv"><div class="fr-bank">🌸🌼🌸</div><div class="fr-row" id="row"></div><div class="fr-home">${PAD}</div><img class="fr-frog stk" id="frog" src="${PX.src('1f438')}"></div>`;
  $('#frHear').onclick=()=>SW.say(S.ws[S.i].w);$('#row').onclick=e=>{const p=e.target.closest('.pad');if(p)hop(p)};
  word()}
function hud(){$('#hud').innerHTML=`<span class="chip">🐸 ${S.i+1}/${S.ws.length}</span><span class="chip hearts">${'❤️'.repeat(S.hearts)}${'🤍'.repeat(3-S.hearts)}</span>${S.C.t?'<span class="chip" id="frT"></span>':''}`}
function frogTo(el,dy){const R=$('#riv').getBoundingClientRect(),E=el.getBoundingClientRect(),f=$('#frog');f.style.left=(E.left-R.left+E.width/2-f.offsetWidth/2)+'px';f.style.top=(E.top-R.top+E.height/2-f.offsetHeight*.75+(dy||0))+'px'}
function word(){if(!S)return;const w=S.ws[S.i];S.pos=0;S.letters=w.w.toLowerCase().split('');hud();
  $('#frPic').innerHTML=S.C.show==='audio'?'<span style="font-size:2.4em">🎧</span><b>Nghe rồi đánh vần</b>':SW.pic(w.img)+(S.C.show==='pic+word'?`<span class="ghost">${esc(w.w)}</span>`:'');
  vSlots();const f=$('#frog');f.style.transition='none';f.classList.remove('splash');frogTo($('.fr-home'));requestAnimationFrame(()=>f.style.transition='');
  SW.say(w.w);row();
  if(S.C.t){S.tm&&S.tm.stop();S.tm=SW.timer(S.C.t,l=>{const t=$('#frT');if(t)t.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;SW.toast('Hết giờ! Từ đó là <b>'+esc(w.w)+'</b>');lose(true)})}}
function vSlots(){$('#frSl').innerHTML=S.letters.map((c,i)=>`<span class="${i<S.pos?'f':''}">${i<S.pos?c:''}</span>`).join('')}
function row(){const need=S.letters[S.pos];const n=S.C.pads;const dec=shuffle(ABC.split('').filter(c=>c!==need)).slice(0,n-1);const ls=shuffle([need,...dec]);
  const r=$('#row');r.innerHTML=ls.map((c,i)=>{const left=(100/(n))*(i+.5);return `<button class="pad ${S.C.drift?'drift':''}" data-c="${c}" style="left:calc(${left}% - 3.5em);top:${(i%2)*1.4}em;--a:${S.C.drift?1.5+Math.random()*2:0}em;--d:${1.6+Math.random()*1.4}s">${PAD}<b>${c}</b></button>`}).join('')}
async function hop(p){if(!S||S.busy)return;S.busy=true;const ok=p.dataset.c===S.letters[S.pos];SW.sfx('jump');frogTo(p);await new Promise(r=>setTimeout(r,470));if(!S)return;
  if(ok){S.pos++;vSlots();SW.sfx('boing');
    if(S.pos>=S.letters.length){S.ok++;SW.good();SW.sfx('ok');SW.confetti(20);await SW.say(S.ws[S.i].w);S.tm&&S.tm.stop();setTimeout(()=>{if(!S)return;S.busy=false;next()},500);return}
    // lá sen cũ trôi xuống thành nhà, ếch đứng trên đó
    setTimeout(()=>{if(!S)return;const f=$('#frog');f.style.transition='none';frogTo($('.fr-home'));requestAnimationFrame(()=>{f.style.transition=''});row();S.busy=false},260)}
  else{p.classList.add('bad');lose(false)}}
function lose(timeout){const f=$('#frog');f.classList.add('splash');SW.sfx('splash');SW.bad();const R=$('#riv').getBoundingClientRect(),E=f.getBoundingClientRect();const rp=document.createElement('div');rp.className='ripple';rp.style.left=(E.left-R.left-10)+'px';rp.style.top=(E.top-R.top+E.height*.5)+'px';$('#riv').appendChild(rp);setTimeout(()=>rp.remove(),900);
  S.hearts--;hud();setTimeout(()=>{if(!S)return;f.classList.remove('splash');f.style.transition='none';frogTo($('.fr-home'));requestAnimationFrame(()=>f.style.transition='');S.busy=false;
    if(S.hearts<=0){S.tm&&S.tm.stop();SW.finish(S.ok>=S.ws.length*.6?1:0,`Ếch qua sông được ${S.ok}/${S.ws.length} từ. Thử lại nhé!`);stop();return}
    if(timeout){S.tm&&S.tm.stop();next()}else{SW.say(S.ws[S.i].w);row()}},800)}
function next(){S.i++;if(S.i>=S.ws.length){const st=S.hearts>=3?3:S.hearts===2?2:1;SW.finish(st,`Ếch đã nhảy qua sông với ${S.ok} từ! 🐸`);stop();return}word()}
SW.GAMES.frog={title:'Ếch nhảy lá sen',en:'FROG JUMP',host:'frog',
 story:'Chú ếch muốn qua sông về nhà! Mỗi lá sen có 1 chữ cái. Em nghe/nhìn từ rồi bấm vào lá sen có <b>chữ cái tiếp theo</b> để ếch nhảy. Bấm sai là ếch rơi xuống nước 💦 mất 1 trái tim.',
 levels:[{t:'Lá sen đứng yên',d:'Có hình + chữ mờ để nhìn · 3 lá sen · từ ngắn'},{t:'Lá sen trôi',d:'Chỉ có hình · lá sen trôi qua lại · từ dài hơn'},{t:'Nghe & nhảy',d:'Chỉ nghe · 4 lá sen trôi · mỗi từ 28 giây'}],
 start(el,lv){stop();SW.css('fr-css',css);start(el,lv)},stop};
})();
