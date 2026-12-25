/* 🚌 HƯỚNG DẪN VIÊN – lái xe buýt trên bản đồ thành phố: đón khách, nghe khách muốn đi đâu (“Can you take me to the zoo, please?”) rồi chở tới đúng nơi */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.bus{display:grid;grid-template-columns:1fr minmax(14em,19em);gap:.8em;padding:.8em;background:#cdeac0;min-height:32em}
.bs-map{position:relative;aspect-ratio:7/5;width:100%;max-height:calc(100vh - 13em);background:#9bd667;border:5px solid var(--ink);border-radius:22px;overflow:hidden;margin:auto}
.bs-cell{position:absolute;display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:.85rem;font-weight:900}
.bs-road{position:absolute;background:#6b6f7a;border:3px solid #4a4d55}
.bs-road.h:after,.bs-road.v:after{content:'';position:absolute;background:repeating-linear-gradient(90deg,#fff 0 14px,transparent 14px 28px)}
.bs-road.h:after{left:0;right:0;top:50%;height:3px;transform:translateY(-50%)}.bs-road.v:after{top:0;bottom:0;left:50%;width:3px;background:repeating-linear-gradient(#fff 0 14px,transparent 14px 28px)}
.bs-pl{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;z-index:2;pointer-events:none}
.bs-pl img{width:3.2em}.bs-pl b{background:#fff;border:2px solid var(--ink);border-radius:8px;padding:0 .3em;font-size:.8rem;margin-top:-.3em}
.bs-pl.hl img{animation:bob 1s infinite}.bs-pl.hl b{background:#ffe066}
.bs-bus{position:absolute;transform:translate(-50%,-50%);width:3.4em;z-index:5;transition:left .32s linear,top .32s linear}
.bs-bus img{width:100%}.bs-bus .pax{position:absolute;top:-1.4em;left:50%;transform:translateX(-50%);width:2em}
.bs-man{position:absolute;transform:translate(-50%,-80%);width:2.8em;z-index:4;animation:bob 1.2s infinite}
.bs-side{display:flex;flex-direction:column;gap:.6em}
.bs-pad{display:grid;grid-template-columns:repeat(3,3.6em);grid-template-rows:repeat(3,3.2em);gap:.3em;justify-content:center}
.bs-pad button{border:4px solid var(--ink);border-radius:14px;background:#fff;box-shadow:0 3px 0 var(--ink);font-size:1.5rem}
.bs-fuel{height:1em;border:3px solid var(--ink);border-radius:9px;background:#fff;overflow:hidden}.bs-fuel i{display:block;height:100%;background:linear-gradient(90deg,#ff6b6b,#ffd166,#7ccf5a);transition:width .3s}
@media(max-width:760px){.stage.bus{grid-template-columns:1fr}}
`;
const PLACES=(SW.cfg&&SW.cfg.places)||[['zoo','1f981'],['park','1f3de'],['beach','1f3d6'],['school','1f3eb'],['shop','1f3ec'],['house','1f3e0'],['playground','1f6dd'],['garden','1f3e1'],['flat','1f3e2']];
const COLS=6,ROWS=4; // giao lộ 6×4, các nơi nằm trong ô giữa
const say=p=>SW.cfg.busLine?SW.cfg.busLine(p):`Can you take me to the ${p}, please?`;
let S=null;
function stop(){if(!S)return;S.dead=true;document.removeEventListener('keydown',S.key);S.tm&&S.tm.stop();S=null}
const CFG=[{N:4,show:'pic+word',fuel:0},{N:5,show:'word',fuel:0},{N:6,show:'audio',fuel:1}];
const X=c=>8+c*(84/(COLS-1)),Y=r=>10+r*(80/(ROWS-1));
function start(el,lv){const C=CFG[lv];const blocks=[];for(let c=0;c<COLS-1;c++)for(let r=0;r<ROWS-1;r++)blocks.push([c,r]);
  const pl=shuffle(PLACES).map((p,i)=>({w:p[0],img:p[1],b:shuffle(blocks)[0]}));const used=new Set();pl.forEach(p=>{let b;do{b=pick(blocks)}while(used.has(b+''));used.add(b+'');p.b=b;
    // giao lộ kề nơi đó (góc trên trái/phải/dưới…)
    p.stops=[[b[0],b[1]],[b[0]+1,b[1]],[b[0],b[1]+1],[b[0]+1,b[1]+1]]});
  S={lv,C,pl,bus:[0,0],pax:null,man:null,done:0,miss:0,moves:0};
  let roads='';for(let r=0;r<ROWS;r++)roads+=`<div class="bs-road h" style="left:${X(0)-2}%;width:${X(COLS-1)-X(0)+4}%;top:calc(${Y(r)}% - 1.1em);height:2.2em"></div>`;
  for(let c=0;c<COLS;c++)roads+=`<div class="bs-road v" style="top:${Y(0)-3}%;height:${Y(ROWS-1)-Y(0)+6}%;left:calc(${X(c)}% - 1.1em);width:2.2em"></div>`;
  el.innerHTML=`<div class="bs-map" id="bmap">${roads}${pl.map((p,i)=>`<div class="bs-pl" data-pl="${i}" style="left:${(X(p.b[0])+X(p.b[0]+1))/2}%;top:${(Y(p.b[1])+Y(p.b[1]+1))/2}%">${SW.pic(p.img)}<b>${C.show==='audio'?'':esc(p.w)}</b></div>`).join('')}
    <div class="bs-bus" id="bbus"><img class="stk" src="${PX.src('1f68c')}"></div><img class="bs-man" id="bman" src=""></div>
   <div class="bs-side"><div class="bub" id="bsay">Let's go! 🚌</div><div class="bs-pad"><span></span><button data-mv="0,-1">▲</button><span></span><button data-mv="-1,0">◀</button><button id="bsH" title="Listen again">🔊</button><button data-mv="1,0">▶</button><span></span><button data-mv="0,1">▼</button><span></span></div>
    <p class="note">Drive with the arrow buttons (or the ←↑→↓ keys). Pick up a passenger 🙋 first, then take them where they want to go. Stop at the <b>street corner right next to</b> that place.</p>${C.fuel?'<b>⛽ Fuel</b><div class="bs-fuel"><i id="fuel" style="width:100%"></i></div>':''}</div>`;
  el.onclick=e=>{const m=e.target.closest('[data-mv]');if(m){const [dx,dy]=m.dataset.mv.split(',').map(Number);move(dx,dy)}};
  $('#bsH').onclick=()=>{if(S.pax)SW.say(say(S.pax.w),'b')};
  S.key=e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();move(...k)}};document.addEventListener('keydown',S.key);
  placeBus();newMan()}
function hud(){$('#hud').innerHTML=`<span class="chip">🙋 ${S.done}/${S.C.N} customers</span><span class="chip">✘ ${S.miss}</span>`}
function placeBus(){const b=$('#bbus');b.style.left=X(S.bus[0])+'%';b.style.top=Y(S.bus[1])+'%'}
function newMan(){hud();let p;do{p=[Math.random()*COLS|0,Math.random()*ROWS|0]}while(Math.abs(p[0]-S.bus[0])+Math.abs(p[1]-S.bus[1])<3);S.man=p;S.want=pick(S.pl.filter(x=>!x.stops.some(s=>s[0]===p[0]&&s[1]===p[1])));
  const m=$('#bman');m.src=PX.cast(pick(['frog','bunny','cat','fox','apple','lemon','peach']),'happy');m.style.display='';m.style.left=X(p[0])+'%';m.style.top=Y(p[1])+'%';
  $('#bsay').innerHTML='🙋 Someone is waiting! Drive over and pick them up.';if(S.C.fuel){S.fuel=100;vFuel()}}
function vFuel(){const f=$('#fuel');if(f)f.style.width=Math.max(0,S.fuel)+'%'}
function move(dx,dy){if(!S||S.busy)return;const nx=S.bus[0]+dx,ny=S.bus[1]+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS){SW.sfx('no');return}S.bus=[nx,ny];S.moves++;SW.sfx('step');placeBus();
  $('#bbus img').style.transform=dx<0?'scaleX(-1)':'';
  if(S.C.fuel&&S.fuel!=null){S.fuel-=7*SW.st.gs**-1;vFuel();if(S.fuel<=0){S.miss++;SW.sfx('lose');SW.toast('⛽ Out of fuel! The passenger got off and walked 😢');S.pax=null;$('#bbus .pax')&&$('#bbus .pax').remove();$$('.bs-pl').forEach(x=>x.classList.remove('hl'));nextPax();return}}
  if(!S.pax&&S.man&&nx===S.man[0]&&ny===S.man[1])pickUp();
  else if(S.pax){const hitPl=S.pl.find(p=>p.stops.some(s=>s[0]===nx&&s[1]===ny)&&p===S.pax);if(hitPl)drop()}}
async function pickUp(){S.busy=true;$('#bman').style.display='none';S.pax=S.want;SW.sfx('door');$('#bbus').insertAdjacentHTML('beforeend',`<img class="pax" src="${$('#bman').src}">`);
  const C=S.C;$('#bsay').innerHTML=(C.show==='pic+word'?SW.pic(S.pax.img)+' ':'')+(C.show==='audio'?'🎧 Listen to the passenger…':esc(say(S.pax.w)));
  if(C.show==='pic+word')$$('.bs-pl').forEach((x,i)=>x.classList.toggle('hl',S.pl[i]===S.pax));
  await SW.say(say(S.pax.w),'b');if(S)S.busy=false}
async function drop(){S.busy=true;S.done++;SW.good();SW.sfx('ok');SW.confetti(20);$('#bbus .pax')&&$('#bbus .pax').remove();$$('.bs-pl').forEach(x=>x.classList.remove('hl'));$('#bsay').textContent='Thank you! 😊';await SW.say(SW_LINES.g_thanks,'b');if(!S)return;S.pax=null;S.busy=false;nextPax()}
function nextPax(){if(S.done>=S.C.N||S.done+S.miss>=S.C.N+2){const st=S.done>=S.C.N&&S.miss===0?3:S.done>=S.C.N?2:1;SW.finish(st,`You took ${S.done} passengers on a city tour! 🚌`,`<p>Moves: ${S.moves}</p>`);stop();return}setTimeout(()=>{if(S)newMan()},600)}
SW.GAMES.bus={title:'City Tour',en:'CITY TOUR',host:'lemon',
 story:(SW.cfg&&SW.cfg.busStory)||'You drive the tour bus! Pick up passengers 🙋, listen to them say <i>“Can you take me to the zoo, please?”</i> and take them to <b>the right place</b> (zoo, park, beach, school, shop…). Park at the corner right next to it.',
 levels:[{t:'Road signs',d:'Words + pictures, the place lights up · 4 passengers'},{t:'Read the passenger',d:'Words only · 5 passengers'},{t:'Listen & save fuel',d:'Listen only, no names on the map · limited fuel · 6 passengers'}],
 start(el,lv){stop();SW.css('bs-css',css);start(el,lv)},stop};
SW.BUS={PLACES,say};
})();
