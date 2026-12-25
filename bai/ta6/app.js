/* ===== Tiếng Anh 6 tập 2 · máy chạy bài dùng chung cho mọi unit (dữ liệu ở uNN/data.js) ===== */
{
/* ================= tiện ích ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=h=>String(h).replace(/<[^>]+>/g,'');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const L4='ABCD';
const ITEMS={};const QID=(sid,n)=>'q'+(sid+'_'+n).replace(/[^A-Za-z0-9_]/g,'_');SECS.forEach(s=>s.items.forEach(it=>{it.id=QID(s.id,it.n);ITEMS[it.id]={s,it}}));

/* ================= trạng thái + lưu ================= */
const MODE=window.PU_MODE==='group'?'group':'solo';const CLS=String(window.PU_CLASS||(MODE==='solo'?CLASS_DEFAULT[0]:'chung'));const KEY='pu-'+LESSON.key+'-'+MODE+'-'+CLS;
const DEF={fs:1.4,view:'home',sec:DAYS[0].st[0],day:0,st:{},foc:{},one:true,wait:5,copyN:20,miss:{},wd:{},done:{},ess:{},esOn:{},nav:false,scr:{},last:{},hideM:false,hideW:false,ans:{},res:{},ov:{},by:{},cls:CLASS_DEFAULT.slice(),pts:{},calls:{},round:[],absent:{},cur:null,combo:0,snd:true,ul:true,tm:{dur:LESSON.min*60,left:LESSON.min*60,end:null,warned:false},upd:0};
const clone=o=>JSON.parse(JSON.stringify(o));
let S=clone(DEF);
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)S=Object.assign(S,r)}catch(e){}
let DB=null,writing=false,again=false,tmr=null;
const setSync=t=>{const el=$('#sync');el.textContent=t.slice(0,2).trim();el.title=t.slice(2).trim()};
function save(){S.upd=Date.now();if(MODE==='group'&&window.PU&&PU.saveRoster)PU.saveRoster(S.cls);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(push,1200)}
function push(){setSync('💾 Đã lưu trên máy này')}
setTimeout(()=>setSync('💾 Lưu trên máy này'),0);

/* ================= giọng đọc ================= */
let VOICE=null,TTS=null;
function pickVoice(){if(!('speechSynthesis' in window))return;const en=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  VOICE=en.find(v=>/natural|online/i.test(v.name)&&/aria|jenny|ava|emma|sonia|libby|michelle/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|maisie/i.test(v.name))||en.find(v=>/Google UK English/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang))||en[0]||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const AUDS=new Set(window.T_AUDIO||[]);let curA=null;
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
function speak(t){const au0=document.getElementById('au');if(au0&&!au0.paused)return Promise.resolve();t=plain(t).replace(/…/g,' ').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/\s+/g,' ').trim();
  try{if(curA){curA.onended=null;curA.pause()}if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  const h=hsh(t);if(AUDS.has(h))return new Promise(res=>{const au=new Audio('audio/'+h+'.mp3');curA=au;au.onended=res;au.onerror=()=>tts(t).then(res);au.play().catch(()=>tts(t).then(res))});
  return tts(t)}
function tts(t){
  return new Promise(res=>{if('speechSynthesis' in window&&VOICE){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=VOICE;u.lang=VOICE.lang;u.rate=.88;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}
    else if(TTS){TTS.speak(t,{language:'en'}).then(res,res)}else res()})}

/* ================= âm thanh ================= */
let AC=null;
function tone(f,t0,d,type,vol,f2){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)}
function noise(t0,d,vol,from,to){const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+t0;s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(AC.destination);s.start(t)}
const bell=(f,t0,v)=>{tone(f,t0,.9,'sine',v||.16);tone(f*2.76,t0,.35,'sine',(v||.16)*.35);tone(f*5.4,t0,.15,'sine',(v||.16)*.15)};
function sfx(k){if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  if(k==='ok'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.32,'triangle',.22));bell(1568,.34,.12)}
  else if(k==='bad'){tone(233,0,.3,'sawtooth',.13,190);tone(220,.32,.3,'sawtooth',.13,175);tone(207,.64,.6,'sawtooth',.14,120)}
  else if(k==='combo'){[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,i*.07,.25,'square',.07));bell(2093,.6,.14)}
  else if(k==='drop'){tone(1400,0,.45,'sine',.14,220);noise(.42,.12,.3,180,90);bell(1319,.48,.18);bell(1760,.6,.14)}
  else if(k==='popin'){tone(300,0,.12,'sine',.25,900);[1047,1319,1568,2093].forEach((f,i)=>bell(f,.12+i*.06,.1))}
  else if(k==='spin'){noise(0,.5,.16,500,4000);[784,988,1175,1568].forEach((f,i)=>tone(f,.3+i*.06,.2,'triangle',.14))}
  else if(k==='pick'){tone(660,0,.1,'sine',.18);tone(990,.06,.14,'sine',.12)}
  else if(k==='flip'){tone(520,0,.07,'triangle',.14,900);tone(1040,.06,.12,'sine',.1)}
  else if(k==='tap'){tone(1500,0,.05,'sine',.09,1200)}
  else if(k==='whoosh'){noise(0,.28,.18,400,3500)}
  else if(k==='coin'){tone(988,0,.08,'square',.1);tone(1319,.08,.3,'square',.1)}
  else if(k==='tick'){tone(1200,0,.05,'square',.06)}
  else if(k==='start'){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.12,.14))}
  else if(k==='warn'){[1568,1319,1568,1319].forEach((f,i)=>bell(f,i*.25,.16))}
  else if(k==='jingle'){const E=659,G=784,C=523,D=587,F=698,q=.22;const m=[[E,0],[E,1],[E,2],[E,4],[E,5],[E,6],[E,8],[G,9],[C,10],[D,11],[E,12],[F,16],[F,17],[F,18],[F,19.5],[F,20],[E,21],[E,22],[E,23],[E,23.5],[D,24],[D,25],[E,26],[D,27],[G,28]];
    m.forEach(([f,b])=>{tone(f,b*q,q*1.6,'triangle',.2);bell(f*2,b*q,.05)});[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28].forEach(b=>noise(b*q,.08,.08,7000,5000))}}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('button,.vw,.blank');if(!t||t.disabled)return;
  if(t.matches('[data-say],[data-x="chk"],[data-x="chkall"],[data-x="ovr"],#callBtn,#who,[data-call],[data-pickname],[data-pt],[data-cb],.chs button'))return;
  if(t.matches('[data-view],#sub .chip,[data-x="go"]'))sfx('whoosh');
  else if(t.matches('[data-x="opt"],[data-x="tf"],[data-x="pk"],[data-x="tok"],[data-x="ow"],[data-x="ou"]'))sfx('tap');
  else if(t.matches('[data-x="m"],[data-x="allm"],[data-x="key"],[data-x="gp"],[data-x="ev"],.vw,.blank,[data-x="vtog"]'))sfx('flip');
  else sfx('tap')},true);

/* ================= toast + hiệu ứng ================= */
const OKN=[n=>`${n} số 1!`,n=>`Quá đỉnh ${n}!`,n=>`Dữ vậy chòi ${n}!`,n=>`${n} quá là vuýp!`,n=>`Dữ z shaoooo ${n}!`];
const NON=[n=>`Gần đúng rồi ${n}!`,n=>`Suýt nữa thôi ${n}!`,n=>`Ê ê nha ${n}, thử lại nào!`,n=>`Nào nào nào ${n}, xem lại nhé!`];
const OK0=["Số một luôn!","Quá đỉnh!","Dữ vậy chòi!","Quá là vuýp!","Dữ z shaoooo!"],NO0=["Gần đúng rồi!","Suýt nữa thôi!","Ê ê, thử lại nào!","Nào nào nào, xem lại nhé!"];
const OKE=["🥇","🤩","😎","✨","🔥"],NOE=["💪","🤏","🫣","👀"];
let tt=null;
function toast(ok,sub,award=true){const nm=award&&S.cur&&S.cls.includes(S.cur)?S.cur:null,el=$('#toast');let sb=sub||'';
  const i=Math.floor(Math.random()*(ok?OKN.length:NON.length));const msg=nm?(ok?OKN:NON)[i](nm):(ok?OK0:NO0)[i];
  if(award){if(ok){S.combo=(S.combo||0)+1;if(nm){S.pts[nm]=(S.pts[nm]||0)+1;sb=(sb?sb+' · ':'')+'+1 điểm 🎁'}}else S.combo=0;
    if(ok&&S.combo>=3)sb=`🔥 Combo x${S.combo}! `+sb;updWho();save()}
  el.className=ok?'ok':'bad';el.innerHTML=`<span class="em">${ok?OKE[i]:NOE[i%NOE.length]}</span>${esc(msg)}${sb?`<small>${esc(sb)}</small>`:''}`;
  void el.offsetWidth;el.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('show'),1800);
  if(ok&&award&&S.combo>=3&&S.combo%3===0){sfx('combo');fall(70,['❄️','⭐','🎁','🎄'])}else{sfx(ok?'ok':'bad');if(ok)fall(26,['❄️','⭐','✨'])}}
function fall(n,em){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<n;i++){const c=document.createElement('span');c.className='fall';c.textContent=rnd(em);c.style.left=Math.random()*100+'vw';c.style.fontSize=(16+Math.random()*22)+'px';c.style.animationDuration=(1.3+Math.random()*1.2)+'s';c.style.animationDelay=Math.random()*.4+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}}

/* ================= header ================= */
function applyFS(){document.documentElement.style.setProperty('--fs',S.fs);$('#fsv').textContent=Math.round(S.fs*100)+'%';document.body.classList.toggle('nou',!S.ul);$('#ulBtn').classList.toggle('off',!S.ul);$('#sndBtn').textContent=S.snd?'🔔':'🔕'}
$('#fsm').onclick=()=>{S.fs=Math.max(1.25,+(S.fs-.05).toFixed(2));applyFS();save();sfx('tap')};
$('#fsp').onclick=()=>{S.fs=Math.min(2.1,+(S.fs+.05).toFixed(2));applyFS();save();sfx('tap')};
$('#ulBtn').onclick=()=>{S.ul=!S.ul;applyFS();save()};
$('#sndBtn').onclick=()=>{S.snd=!S.snd;applyFS();save();sfx('pick')};
new ResizeObserver(()=>document.documentElement.style.setProperty('--top',$('#hd').offsetHeight+'px')).observe($('#hd'));
const VIEWS=[["home",LESSON.icon+" Lộ trình"],["fix","📝 Bài học"],["key","🔑 Key"],["board","🏆 Điểm"],["timer","⏰"]];
function secStat(s){let ok=0,chk=0;s.items.forEach(it=>{if(S.res[it.id]!=null){chk++;if(S.res[it.id])ok++}});return{ok,chk,tot:s.items.length}}
const secOf=id=>SECS.find(x=>x.id===id)||SECS[0];
function renderTabs(){$('#tabs').innerHTML=VIEWS.map(([k,l])=>`<button class="tab${S.view===k?' on':''}" data-view="${k}">${l}</button>`).join('');
  const cs=secOf(S.sec);if(S.view!=='fix'){$('#sub').innerHTML='';return}
  const D=DAYS[S.day],k=D?D.st.indexOf(cs.id):-1;
  let h=`<div class="way">${k>=0?`<b>Buổi ${S.day+1} · ${esc(D.t)}</b><span class="dots">${D.st.map((id,i)=>`<button class="wd${id===cs.id?' cur':''}${starOf(id)?' ok':''}" data-sec="${id}" data-day="${S.day}" title="${esc(secOf(id).title)}">${i+1}</button>`).join('')}</span>`:`<b>${LESSON.parts.find(p=>p[0]===cs.part)[1]}</b>`}<button class="chip${S.nav?' on':''}" data-x2="nav">☰ Mục lục</button></div>`;
  if(S.nav)h+=`<div class="prow">${LESSON.parts.map(([p,l])=>`<button class="chip pc${cs.part===p?' on':''}" data-part="${p}">${l}</button>`).join('')}</div><div class="srow">${SECS.filter(x=>x.part===cs.part).map(s=>`<button class="chip${S.sec===s.id?' on':''}${starOf(s.id)?' done':''}" data-sec="${s.id}">${s.tag} ${esc(s.title)}${starOf(s.id)?' ★':''}</button>`).join('')}</div>`;
  $('#sub').innerHTML=h}
function updWho(){const w=$('#who'),n=S.cur&&S.cls.includes(S.cur)?S.cur:null;if(n){w.classList.remove('empty');w.textContent=`🙋 ${n} · ${S.pts[n]||0}đ`}else{w.classList.add('empty');w.textContent='🙋 Chưa gọi ai'}}
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){S.view=v.dataset.view;save();renderAll();scrollTo(0,0);return}
  const pp=e.target.closest('[data-part]');if(pp){const p=pp.dataset.part;goSec((S.last||{})[p]||SECS.find(x=>x.part===p).id);return}
  const c=e.target.closest('[data-sec]');if(c){goSec(c.dataset.sec,c.dataset.day)}});
function goSec(id,day){const s=secOf(id);S.sec=s.id;S.view='fix';if(day!=null&&day!=='')S.day=+day;else if(!DAYS[S.day].st.includes(id)){const j=DAYS.findIndex(d=>d.st.includes(id));if(j>=0)S.day=j}
  S.last=S.last||{};S.last[s.part]=id;D=null;UIFIN=null;save();renderAll();scrollTo(0,0)}
function renderAll(){renderTabs();const V=S.view;$('#app').innerHTML=V==='home'?rHome():V==='timer'?rTimer():V==='board'?rBoard():V==='key'?rKey():rFix();if(V==='timer')tickUI();
  if(V==='fix'){const s=secOf(S.sec);s.items.forEach(it=>syncBlank(it.id));if(s.drill)drillAfter();lockAfter()}const au=$('#au');if(au){au.playbackRate=S.rate||1}}
function renderKeep(){const y=scrollY;const a=$('#au');const st=a?{t:a.currentTime,p:!a.paused}:null;renderAll();scrollTo(0,y);const b=$('#au');if(st&&b){b.currentTime=st.t;b.playbackRate=S.rate||1;if(st.p)b.play().catch(()=>{})}}

/* ================= ĐỒNG HỒ 35' ================= */
const NL=35;let LIGHTS=null;
function treeSVG(){if(!LIGHTS){LIGHTS=[];const rows=[[3,130,95],[5,175,155],[6,215,215],[7,250,275],[8,285,335],[6,300,390]];let k=0;
    rows.forEach(([n,w,y])=>{for(let i=0;i<n&&k<NL;i++,k++){LIGHTS.push([200-w/2+((i+.5)/n)*w+(Math.random()*10-5),y+(Math.random()*14-7),['#FF5A5F','#FFD166','#4CC9F0','#F72585','#90E0EF','#FFB703'][k%6]])}})}
  return `<svg class="tree" viewBox="0 0 400 520" role="img" aria-label="Cây thông sáng đèn theo thời gian">
<defs><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C9"/><stop offset="1" stop-color="#FFF6C9" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="200" cy="482" rx="170" ry="24" fill="#fff" opacity=".9"/>
<rect x="178" y="420" width="44" height="52" rx="6" fill="#7A4A2A"/>
<polygon points="200,60 330,250 70,250" fill="#1F8A57"/><polygon points="200,130 355,345 45,345" fill="#18774A"/><polygon points="200,210 380,430 20,430" fill="#13663F"/>
<path d="M88 236 Q200 280 316 228 M66 330 Q200 380 338 322 M44 416 Q200 466 360 410" stroke="#F2B33D" stroke-width="5" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
${LIGHTS.map((l,i)=>`<circle class="lt" data-l="${i}" cx="${l[0].toFixed(1)}" cy="${l[1].toFixed(1)}" r="9" fill="#5b6b62" style="color:${l[2]}"/>`).join('')}
<g id="star"><circle cx="200" cy="52" r="46" fill="url(#gl)" opacity="0" id="glow"/><polygon points="200,18 210,44 238,44 216,60 224,86 200,70 176,86 184,60 162,44 190,44" fill="#F2B33D" stroke="#fff" stroke-width="3"/></g>
<g font-size="34"><text x="40" y="478">🎁</text><text x="318" y="482">🎁</text><text x="250" y="492">⛄</text></g></svg>`}
function rTimer(){return `<section class="card clock"><div class="snow">${Array.from({length:34},(_,i)=>`<i style="left:${(i*37)%100}%;font-size:${10+(i*7)%18}px;animation-duration:${6+(i*13)%9}s;animation-delay:-${(i*11)%9}s">❄</i>`).join('')}</div>
<div style="position:relative"><h1 class="xmas">Merry Christmas, ${MODE==='solo'?esc(CLASS_DEFAULT[0]):'cả lớp'}! 🎅</h1><div class="sub">${esc(LESSON.sub)} · mỗi phút trôi qua là cây thông sáng thêm 1 bóng đèn ✨</div>
<div class="digits" id="dg">${String(LESSON.min).padStart(2,"0")}:00</div><div class="cane"><i id="cn" style="width:0"></i></div><div class="sleigh"><span id="sl" style="left:0%">🛷🎅</span></div>
<div class="cbtns"><button class="cb main" data-cb="go" id="goBtn">▶ Bắt đầu</button><button class="cb" data-cb="reset">↺ Đặt lại ${LESSON.min}'</button><button class="cb" data-cb="minus">− 1 phút</button><button class="cb" data-cb="plus">+ 1 phút</button><button class="cb" data-cb="fix">📝 Hết giờ → Sửa bài</button></div>
<div class="cmsg" id="cm"></div></div><div style="position:relative;text-align:center">${treeSVG()}</div></section>`}
function leftNow(){const T=S.tm;return T.end?Math.max(0,Math.round((T.end-Date.now())/1000)):T.left}
let lastLeft=null;
function tickUI(){const dg=$('#dg');const left=leftNow(),T=S.tm;
  if(T.end&&left<=0){T.end=null;T.left=0;save();sfx('jingle');fall(90,['❄️','🎁','⭐','🎄','🔔']);}
  if(T.end&&left<=300&&!T.warned){T.warned=true;save();sfx('warn');const cm=$('#cm');if(cm)cm.textContent='🔔 Còn 5 phút nữa thôi! Kiểm tra lại bài nhé!'}
  if(T.end&&left<=10&&left>0&&left!==lastLeft)sfx('tick');lastLeft=left;
  if(!dg)return;const m=Math.floor(left/60),s=left%60;dg.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  dg.className='digits'+(left===0?' end':left<=300?' warn':'');
  const done=1-left/T.dur;$('#cn').style.width=(done*100)+'%';$('#sl').style.left=Math.min(96,Math.max(4,done*100))+'%';
  const on=Math.min(NL,Math.floor((T.dur-left)/60));$$('.lt').forEach((c,i)=>{const lit=i<on||left===0;c.classList.toggle('on',lit);c.setAttribute('fill',lit?getComputedStyle(c).color:'#5b6b62')});
  $('#glow').setAttribute('opacity',left===0?1:on/NL*.6);
  $('#goBtn').textContent=T.end?'⏸ Tạm dừng':left===0?'🎉 Hết giờ':(left<T.dur?'▶ Tiếp tục':'▶ Bắt đầu');
  const cm=$('#cm');if(cm&&left===0)cm.textContent='⏰ Hết giờ! Bỏ bút xuống nào – cùng sửa bài với cô nha 🎄';else if(cm&&!T.end&&left===T.dur)cm.textContent='Sẵn sàng chưa các em? Cô bấm ▶ là bắt đầu nha!'}
setInterval(tickUI,500);
document.addEventListener('click',e=>{const b=e.target.closest('[data-cb]');if(!b)return;const k=b.dataset.cb,T=S.tm;
  if(k==='go'){if(T.end){T.left=leftNow();T.end=null;sfx('pick')}else if(T.left>0){T.end=Date.now()+T.left*1000;sfx('start');if(T.left===T.dur)fall(30,['❄️','⭐'])}}
  else if(k==='reset'){S.tm={dur:LESSON.min*60,left:LESSON.min*60,end:null,warned:false};sfx('whoosh')}
  else if(k==='plus'||k==='minus'){const d=k==='plus'?60:-60;const l=Math.max(0,leftNow()+d);if(T.end)T.end=Date.now()+l*1000;else T.left=l;T.dur=Math.max(T.dur,l);if(l>300)T.warned=false;sfx('tap')}
  else if(k==='fix'){S.view='fix';save();renderAll();scrollTo(0,0);sfx('whoosh');return}
  save();tickUI()});

/* ================= SỬA BÀI ================= */
const UI={};const ui=id=>UI[id]||(UI[id]={m:{},all:false,key:false,gp:false});
let vOpen={};const vIsOpen=s=>s.id in vOpen?vOpen[s.id]:!s.vclosed;
function md(p){return p.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(m,d,k)=>`<span class="vw" data-k="${esc((k||d).toLowerCase())}" data-d="${esc(d)}">${d}</span>`).replace(/\{(\d+)\}/g,(m,n)=>`<button class="blank" data-n="${n}">(${n}) ______</button>`)}
function vbox(s){if(!s.voc.length&&!s.gram.length)return '';const open=vIsOpen(s);
  return `<div class="card vbox"><h3>📚 ${s.check?'Đáp án & mẫu cần nhớ':'Vocab'+(s.gram.length?' & mẫu cần nhớ':'')} <button class="btn sm gr" data-x="radio" data-s="${s.id}">${radio===s.id?'⏹ Dừng':'📻 Radio'}</button><button class="btn sm" data-x="vtog" data-s="${s.id}">${open?'🙈 Thu gọn':'👁 Mở'}</button></h3>
${open?`<div class="vlist">${s.voc.map((k,i)=>{const d=VOC[k]||['','',''];return `<div class="vi1" id="vi-${s.id}-${i}"><button class="spk" data-say="${esc(k)}">🔊</button><div><b>${esc(k)}</b> <span class="ipa">${esc(d[0])}</span> <span class="pos">${esc(d[1])}</span><div class="m">${esc(d[2])}</div></div></div>`}).join('')}</div>
${s.gram.length?`<div class="gram">${s.gram.map(g=>`<div>📐 ${g}</div>`).join('')}</div>`:''}`:''}</div>`}
let radio=null;
async function playRadio(s){radio=s.id;renderKeep();for(let i=0;i<s.voc.length&&radio===s.id;i++){const el=$(`#vi-${s.id}-${i}`);if(el){el.classList.add('play');el.scrollIntoView({block:'nearest',behavior:'smooth'})}
  await speak(s.voc[i]);await new Promise(r=>setTimeout(r,650));if(radio!==s.id)break;await speak(s.voc[i]);await new Promise(r=>setTimeout(r,800));if(el)el.classList.remove('play')}
  if(radio===s.id){radio=null;if(S.view==='fix')renderKeep()}}
function rFix(){const s=secOf(S.sec);if(s.learn)return rLearn(s);if(s.drill)return rDrill(s);const st=secStat(s);
  let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1>${srcB(s)}${s.essay?'':`<span class="sc">✔ ${st.ok}/${st.tot}</span>`}<p class="ins">${esc(s.ins)}</p></div>`;
  if(UIFIN===s.id)return h+rFin(s);
  if(s.audio)h+=lisHTML(s);
  if(s.essay)return h+essayHTML(s)+navNext(s);
  const one=S.one!==false,fi=Math.min(S.foc[s.id]||0,s.items.length-1),its=one?[s.items[fi]]:s.items;
  const qs=`<div class="qs${one?" one":""}">${one?`<div class="fdots">${s.items.map((it,i)=>`<button class="fd${i===fi?' cur':''}${S.res[it.id]==null?'':S.res[it.id]?' ok':' bad'}" data-x2="foc" data-i="${i}">${i+1}</button>`).join('')}</div>`:''}${its.map(it=>itemHTML(s,it)).join('')}<div class="fnav">${one?`<button class="btn big" data-x2="fp" ${fi?'':'disabled'}>◀ Câu trước</button><button class="btn big pri" data-x2="fn">${fi<s.items.length-1?'Câu tiếp ▶':'🏁 Xong chặng'}</button>`:`<button class="btn" data-x="chkall">✔ Check cả phần</button><button class="btn big pri" data-x2="fin">🏁 Xong chặng</button>`}</div>
<div class="fnav sm"><button class="btn sm" data-x2="one">${one?'📋 Xem cả phần':'🎯 Mỗi màn 1 câu'}</button><button class="btn sm" data-x="reset">↺ Làm lại phần này</button></div></div>`;
  if(s.split)return h+`<div class="split"><aside class="card pane" data-pane="${s.id}">${s.bank?bankHTML(s):''}${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}${s.panel?`<h3 class="pt">${esc(s.ptitle2)}</h3><div class="mpanel">${s.panel}</div>`:''}</aside>${qs}</div>`;
  return h+qs}
function bankHTML(s){const used=s.items.map(it=>String(S.ans[it.id]||'').trim().toLowerCase());
  return `<div class="bank"><h3>🎁 Ô từ <small>bấm ô trống bên phải → bấm từ</small></h3><div class="bchips">${s.bank.map(w=>`<button class="bchip${used.includes(w.toLowerCase())?' used':''}" data-bw="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`}
let LASTQ=null;
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.x==='inp'){const q=t.closest('.q');if(q)LASTQ=q.id}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-bw]');if(!b)return;const s=SECS.find(x=>x.id===S.sec);if(!s||!s.bank)return;
  let id=null;if(S.one!==false){const c=s.items[Math.min(S.foc[s.id]||0,s.items.length-1)];if(S.res[c.id]!=null)return;id=c.id}else if(LASTQ&&s.items.some(it=>it.id===LASTQ)&&S.res[LASTQ]==null)id=LASTQ;
  if(!id){const f=s.items.find(it=>S.res[it.id]==null&&!String(S.ans[it.id]||'').trim());id=f&&f.id}
  if(!id)return;S.ans[id]=b.dataset.bw;save();rerender(id);refreshBank(s);speak(b.dataset.bw);if(window.PU&&PU.sfx)PU.sfx('pick');else sfx('pick');if(S.one!==false)return;
  const nx=s.items.find(it=>S.res[it.id]==null&&!String(S.ans[it.id]||'').trim());LASTQ=nx?nx.id:id;const el=nx&&document.querySelector('#'+nx.id+' .inp');if(el){el.focus({preventScroll:true});el.closest('.q').classList.add('flash');setTimeout(()=>el.closest('.q').classList.remove('flash'),700)}});
function refreshBank(s){const p=document.querySelector(`[data-pane="${s.id}"] .bank`);if(p)p.outerHTML=bankHTML(s)}
function optMean(it,i){if(!it.m)return '';const ipa=it.p?it.p[i]:'';return `${ipa?`<span class="ipa">${ipa}</span>`:''}<span class="v">${esc(it.m[i])}</span><button class="spk" data-say="${esc(plain(it.o[i]))}">🔊</button>`}
function itemHTML(s,it){const id=it.id,a=S.ans[id],r=S.res[id],done=r!=null,U=ui(id);
  let stem='',body='';
  if(it.type==='input'&&it.pic){stem=`<div class="picq"><img src="img/${it.pic}.svg" alt=""><div>${it.q.replace('@@','<b style="color:var(--red)">______</b>')}<div class="mask">${esc(it.hint||'')}</div></div></div>`;body=`<input class="inp w1${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a||'')}" placeholder="…" ${done?'readonly':''}>`}
  else if(it.type==='input'){const inp=`<input class="inp ${it.wide?'wfull':'w1'}${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a!=null?a:(it.lead||''))}" placeholder="${it.wide?'Gõ câu trả lời của HS…':'…'}" ${done?'readonly':''}>`;
    if(it.q.includes('@@')&&!it.wide)stem=it.q.replace('@@',inp)+(it.w?`<span class="hint">(${it.w})</span>`:'');
    else{stem=it.q.includes('@@')?it.q.replace('@@','<b style="color:var(--red)">________</b>'):it.q;body=inp}}
  else if(it.type==='ul'){const sel=Array.isArray(a)?a:[];const tk=it.q.split(' ');stem=`<div class="ulq">${tk.map((w,i)=>{let c=sel.includes(i)?' on':'';if(done&&i>=it.a[0]&&i<=it.a[1])c+=' key';return `<button class="tok${c}" data-x="tok" data-i="${i}" ${done?'disabled':''}>${esc(w)}</button>`}).join(' ')}</div>`}
  else if(it.type==='order'){const ws=it.q.split(' / ');const sel=Array.isArray(a)?a:[];stem=`<div class="ordw">${ws.map((w,i)=>`<button class="ow2${sel.includes(i)?' used':''}" data-x="ow" data-i="${i}" ${done||sel.includes(i)?'disabled':''}>${esc(w)}</button>`).join('')}</div>`;
    if(it.lead)stem=`<p class="olead">${esc(it.lead)}</p>`+stem;
    body=`<div class="ordA${done?(r?' right':' wrong'):''}">${sel.length?sel.map((j,k)=>`<button class="oa" data-x="ou" data-k="${k}" ${done?'disabled':''}>${esc(ws[j])}</button>`).join(''):'<span class="ph">Bấm thẻ từ ở trên theo đúng thứ tự…</span>'}${sel.length&&!done?'<button class="btn sm" data-x="ocl">↺ Xếp lại</button>':''}</div>`}
  else if(it.type==='pick'){stem=it.q;body=`<div class="pkb">${it.o.map((L,i)=>{let c='';if(done){if(i===it.a)c=' right';else if(i===a)c=' wrong'}else if(i===a)c=' sel';return `<button class="pk${c}" data-x="pk" data-i="${i}">${L}</button>`}).join('')}</div>`}
  else stem=it.q||'';
  if(it.type==='mcq'){body=`<div class="opts">${it.o.map((o,i)=>{let c='';if(done){if(i===it.a)c=' right';else if(i===a)c=' wrong'}else if(i===a)c=' sel';const sh=U.m[i]||U.all;
    return `<div class="ow"><div class="orow"><button class="opt${c}" data-x="opt" data-i="${i}"><span class="L">${L4[i]}</span><span>${o}</span></button>${it.m?`<button class="mb" data-x="m" data-i="${i}">${sh?'ẩn':'show'}</button>`:''}</div>${it.m&&sh?`<div class="mn">${optMean(it,i)}</div>`:''}</div>`}).join('')}</div>`;
    if(it.img)stem+=`<img class="sgn" src="${it.img}" alt="Sign ${it.n}">`}
  else if(it.type==='tf')body=`<div class="tfb">${[true,false].map(v=>{let c='';if(done){if(v===it.a)c='right';else if(v===a)c='wrong'}else if(v===a)c='sel';return `<button class="${c}" data-x="tf" data-v="${v}">${v?'✔ True':'✘ False'}</button>`}).join('')}</div>`;
  const can=Array.isArray(a)?a.length>0:(a!=null&&String(a).trim()!==''&&!(it.type==='input'&&it.lead&&String(a).trim()===it.lead));
  const by=S.by[id]?`<span class="ans-by">🙋 ${esc(S.by[id])}</span>`:'';
  const keyTxt=it.type==='mcq'?`${L4[it.a]}. ${plain(it.o[it.a])}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):it.type==='pick'?`${it.o[it.a]}. ${plain(it.g)}`:it.type==='ul'?it.k:(it.k||it.a).slice(0,3).join('  ·  hoặc  ·  ');
  const ctl=`<div class="ctl">${done?(r?'<span class="res ok">✔ Đúng</span>':'<span class="res bad">✘ Chưa đúng</span>'):`<button class="btn pri" data-x="chk" ${can?'':'disabled'}>✔ Check</button>`}
${it.m?`<button class="btn sm" data-x="allm">${U.all?'🙈 Ẩn nghĩa':'👁 Nghĩa 4 đáp án'}</button>`:''}<button class="btn sm" data-x="key">${U.key||(done&&!r)?'🔑 Ẩn key':'🔑 Key'}</button>
${it.ev?`<button class="btn sm" data-x="ev">📍 Dẫn chứng</button>`:''}
${it.type==='input'&&done&&!r?`<button class="btn sm gr" data-x="ovr">✔ GV chấm đúng</button>`:''}
<button class="ic" data-call="1" title="Random 1 bạn">🎲</button><button class="ic" data-choose="1" title="Chọn thẳng 1 bạn">👆</button>${a!=null||done?`<button class="ic" data-x="rs" title="Làm lại câu">↺</button>`:''}</div>`;
  const sayK=it.say?it.say:it.type==='input'?(it.k||it.a)[0]:it.type==='order'?it.a[0]:it.type==='ul'?it.q:null;
  const key=U.key||(done&&!r)?`<div class="keyb">🔑 <span class="en">${esc(keyTxt)}</span>${sayK?` <button class="spk" data-say="${esc(sayK)}">🔊</button>`:''}${it.g&&it.type!=='pick'?`<div class="kg">💡 ${it.g}</div>`:''}</div>`:'';
  const gp=U.gp&&it.g?`<div class="gp">📐 ${it.g}</div>`:'';
  const sayQ=it.sq?`<button class="spk" data-say="${esc(it.sq)}" title="Nghe câu">🔊</button>`:'';
  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span><div class="stem">${stem}</div>${sayQ}${by}</div>${body}${ctl}${key}${gp}</div>`}
const NUM={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,fifteen:15,twenty:20};
function norm(s){return String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/\b(it|that|there|he|she)'s\b/g,'$1 is').replace(/(\d)\s*(km|m)\b/g,'$1 $2').replace(/\bkms?\b|\bkilometer(s?)\b/g,(m,x)=>m[1]==='m'?'kilometres':'kilometre'+x).replace(/(\d )m\b/g,'$1metres').replace(/\bmeter(s?)\b/g,'metre$1').replace(/\b1 kilometres\b/g,'1 kilometre').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty)\b/g,m=>NUM[m]).replace(/can't/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/centre/g,'center').replace(/colourful/g,'colorful').replace(/…|\.\.\./g,' ').replace(/apologis/g,'apologiz').replace(/\bany more\b/g,'anymore').replace(/[.,!?;:"()\/\u2013\u2026-]/g,' ').replace(/\s+/g,' ').trim()}
function grade(it){const a=S.ans[it.id];if(it.type==='input')return it.a.map(norm).includes(norm(a));
  if(it.type==='ul'){const s=(a||[]).slice().sort((x,y)=>x-y);if(s.length!==it.a[1]-it.a[0]+1)return false;return s.every((v,i)=>v===it.a[0]+i)}
  if(it.type==='order'){const ws=it.q.split(' / ');return it.a.map(norm).includes(norm((a||[]).map(j=>ws[j]).join(' ')))}
  return a===it.a}
function doCheck(id,quiet){const {it}=ITEMS[id];const ok=!!grade(it);S.res[id]=ok?1:0;if(S.cur&&S.cls.includes(S.cur))S.by[id]=S.cur;
  if(!quiet){toast(ok);if(!ok){const q=document.getElementById(id);if(q){q.classList.add('shake');setTimeout(()=>q.classList.remove('shake'),500)}}}return ok}
function rerender(id){const R=ITEMS[id],el=document.getElementById(id);if(!R||!el)return;el.outerHTML=itemHTML(R.s,R.it);if(R.s.bank)refreshBank(R.s);syncBlank(id);renderTabs();const sc=$('.sech .sc');if(sc){const st=secStat(R.s);sc.textContent=`✔ ${st.ok}/${st.tot}`}const fd=$$('.fd')[R.it.n-1];if(fd&&S.res[id]!=null)fd.classList.add(S.res[id]?'ok':'bad');lockAfter()}
function syncBlank(id){const R=ITEMS[id];const pane=document.querySelector(`[data-pane="${R.s.id}"]`);if(!pane)return;const b=pane.querySelector(`.blank[data-n="${R.it.n}"]`);if(!b)return;
  const a=S.ans[id],r=S.res[id];b.textContent=`(${R.it.n}) `+(a==null||a===''?'______':R.it.o?plain(R.it.o[a]):a);b.className='blank'+(r==null?'':r?' ok':' bad')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;const s=SECS.find(x=>x.id===S.sec);
  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&(Array.isArray(a)?a.length:String(a).trim()!=='')&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});if(n){toast(ok/n>=.7,`${ok}/${n} câu đúng`,false);save();renderKeep()}return}
  if(k==='reset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa';return}s.items.forEach(it=>{delete S.ans[it.id];delete S.res[it.id];delete S.by[it.id];delete UI[it.id];delete SEEN[it.id]});S.foc[s.id]=0;UIFIN=null;save();renderKeep();return}
  
  if(k==='vtog'){const sx=SECS.find(x=>x.id===b.dataset.s);vOpen[sx.id]=!vIsOpen(sx);renderKeep();return}
  if(k==='radio'){const sec=SECS.find(x=>x.id===b.dataset.s);if(radio===sec.id){radio=null;if('speechSynthesis' in window)speechSynthesis.cancel();renderKeep()}else playRadio(sec);return}
  const q=b.closest('.q');if(!q)return;const id=q.id,{it}=ITEMS[id],U=ui(id),done=S.res[id]!=null;
  if(k==='opt'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}
  else if(k==='pk'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}
  else if(k==='tok'&&!done){const i=+b.dataset.i;let s=Array.isArray(S.ans[id])?S.ans[id].slice():[];s=s.includes(i)?s.filter(x=>x!==i):s.concat(i);S.ans[id]=s;save();rerender(id)}
  else if(k==='ow'&&!done){const s=Array.isArray(S.ans[id])?S.ans[id].slice():[];s.push(+b.dataset.i);S.ans[id]=s;save();rerender(id)}
  else if(k==='ou'&&!done){const s=(S.ans[id]||[]).slice();s.splice(+b.dataset.k,1);S.ans[id]=s;save();rerender(id)}
  else if(k==='ocl'&&!done){S.ans[id]=[];save();rerender(id)}
  else if(k==='tf'&&!done){S.ans[id]=b.dataset.v==='true';save();rerender(id)}
  else if(k==='chk'){doCheck(id);save();rerender(id)}
  else if(k==='rs'){delete S.ans[id];delete S.res[id];delete S.by[id];save();rerender(id)}
  else if(k==='m'){const i=+b.dataset.i;if(U.all){U.all=false;it.o.forEach((x,j)=>U.m[j]=j!==i)}else U.m[i]=!U.m[i];rerender(id)}
  else if(k==='allm'){U.all=!U.all;U.m={};rerender(id)}
  else if(k==='key'){U.key=!(U.key||(done&&!S.res[id]));rerender(id)}
  else if(k==='gp'){U.gp=!U.gp;rerender(id)}
  else if(k==='ovr'){S.res[id]=1;toast(true,'GV chấm đúng');save();rerender(id)}
  else if(k==='ev'){const pane=document.querySelector(`[data-pane="${S.sec}"]`);if(!pane)return;pane.querySelectorAll('.evon').forEach(x=>x.classList.remove('evon'));const el=pane.querySelector(`[data-ev="${it.ev}"]`);if(!el)return;el.classList.add('evon');
    if(getComputedStyle(pane).position==='sticky')pane.scrollTo({top:el.offsetTop-pane.offsetTop-40,behavior:'smooth'});else el.scrollIntoView({block:'center',behavior:'smooth'})}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.x!=='inp')return;const q=t.closest('.q');S.ans[q.id]=t.value;save();if(ITEMS[q.id].s.bank)refreshBank(ITEMS[q.id].s);const c=q.querySelector('[data-x="chk"]');if(c){const it=ITEMS[q.id].it;c.disabled=!t.value.trim()||t.value.trim()===it.lead}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.x==='inp'){const q=e.target.closest('.q');const c=q&&q.querySelector('[data-x="chk"]');if(c&&!c.disabled){doCheck(q.id);save();rerender(q.id)}}});
document.addEventListener('click',e=>{const b=e.target.closest('.blank');if(!b)return;if(S.one!==false&&S.view==='fix'){S.foc[S.sec]=+b.dataset.n-1;save();renderKeep()}const q=document.getElementById(QID(S.sec,b.dataset.n));if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.classList.remove('flash');void q.offsetWidth;q.classList.add('flash')}});

/* ================= GỌI TÊN ================= */
const present=()=>S.cls.filter(n=>!S.absent[n]);
/* chia đều: chỉ gọi bạn chưa được gọi trong vòng này, ưu tiên bạn ít lượt nhất, tránh lặp bạn vừa gọi */
function fairPick(){const P=present();if(!P.length)return null;let pool=P.filter(n=>!S.round.includes(n));if(!pool.length){S.round=[];pool=P.slice()}
  if(pool.length>1&&S.cur){const f=pool.filter(n=>n!==S.cur);if(f.length)pool=f}const min=Math.min(...pool.map(n=>S.calls[n]||0));return rnd(pool.filter(n=>(S.calls[n]||0)===min))}
let callT=null;
function setCur(n,anim){S.cur=n;if(!S.round.includes(n))S.round.push(n);S.calls[n]=(S.calls[n]||0)+1;save();updWho();
  const ov=$('#callov');const a=anim||rnd(['drop','popin','spin']);ov.innerHTML=`<div class="cname ${a}"><small>🎄 Mời bạn…</small>${esc(n)}</div>`;ov.classList.remove('hidden');sfx(a);
  setTimeout(()=>fall(28,['❄️','⭐','✨','🎁']),a==='drop'?450:200);clearTimeout(callT);callT=setTimeout(()=>ov.classList.add('hidden'),2300);if(S.view==='board')renderKeep()}
function randomCall(){const n=fairPick();if(!n){openChoose();return}setCur(n)}
$('#callov').onclick=()=>{clearTimeout(callT);$('#callov').classList.add('hidden')};
$('#callBtn').onclick=randomCall;
function openChoose(){const P=present();$('#ov').innerHTML=`<div class="box"><h2>👆 Chọn bạn trả lời câu này</h2><div class="chs">${P.map(n=>`<button class="${n===S.cur?'cur':''}" data-pickname="${esc(n)}">${esc(n)}<b>${S.pts[n]||0}đ</b></button>`).join('')||'<p>Chưa có học sinh nào – vào tab 🏆 để thêm.</p>'}</div>
<p style="margin:14px 0 0"><button class="btn" data-closeov="1">Đóng</button> <button class="btn gr" data-view="board" data-closeov="1">✏️ Sửa danh sách lớp</button></p></div>`;$('#ov').classList.remove('hidden');sfx('pick')}
$('#chooseBtn').onclick=openChoose;$('#who').onclick=openChoose;
document.addEventListener('click',e=>{if(e.target.closest('[data-call]')){randomCall();return}
  if(e.target.closest('[data-choose]')){openChoose();return}
  const p=e.target.closest('[data-pickname]');if(p){$('#ov').classList.add('hidden');setCur(p.dataset.pickname,'popin');return}
  if(e.target.closest('[data-closeov]')||e.target.id==='ov')$('#ov').classList.add('hidden');
  const s=e.target.closest('[data-say]');if(s)speak(s.dataset.say)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#ov').classList.add('hidden');$('#callov').classList.add('hidden');$('#pop').classList.add('hidden')}});

/* ================= ĐIỂM & DANH SÁCH LỚP ================= */
function rBoard(){const list=S.cls.map(n=>({n,p:S.pts[n]||0,c:S.calls[n]||0})).sort((x,y)=>y.p-x.p||x.n.localeCompare(y.n,'vi'));const top=list.length&&list[0].p>0?list[0].p:-1;
  return `<div class="card sech"><span class="tg">🏆</span><h1>Điểm & danh sách lớp</h1><span class="sc">${present().length}/${S.cls.length} bạn có mặt</span>
<p class="ins">Check đúng tự cộng +1 cho bạn đang được gọi. Bấm tên để gọi thẳng bạn đó · 🙅 đánh dấu vắng (không bị random) · 🗑 xóa khỏi lớp.</p>
<div class="addrow" style="flex-basis:100%;margin:0"><input class="inp" id="newName" placeholder="Tên học sinh mới…" style="width:16rem"><button class="btn pri gr" data-pt="add">➕ Thêm HS</button><span style="flex:1"></span><button class="btn" data-pt="allpresent">✅ Cả lớp có mặt</button><button class="btn" data-pt="clear">↺ Xóa điểm</button><button class="btn" data-pt="default">↺ DS gốc</button><button class="btn pri" data-pt="end">🏁 Kết thúc bài (xoá tiến độ của ${esc(CLS)})</button></div></div>
<div class="board">${list.map((x,i)=>`<div class="card st${x.p===top?' top1':''}${S.absent[x.n]?' ab':''}${x.n===S.cur?' cur':''}"><span class="rk">${x.p===top?'👑':i+1}</span>
<div class="nm" data-pickname="${esc(x.n)}">${esc(x.n)}<small>gọi ${x.c} lần${S.absent[x.n]?' · vắng':''}</small></div>
<button class="pm" data-pt="-" data-n="${esc(x.n)}" aria-label="Trừ điểm">−</button><span class="pt">${x.p}</span><button class="pm" data-pt="+" data-n="${esc(x.n)}" aria-label="Cộng điểm">+</button>
<button class="x" data-pt="ab" data-n="${esc(x.n)}" title="Vắng / có mặt">${S.absent[x.n]?'↩️':'🙅'}</button><button class="x" data-pt="del" data-n="${esc(x.n)}" title="Xóa khỏi lớp">🗑</button></div>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pt]');if(!b)return;const k=b.dataset.pt,n=b.dataset.n;
  if(k==='+'){S.pts[n]=(S.pts[n]||0)+1;sfx('coin')}else if(k==='-'){S.pts[n]=Math.max(0,(S.pts[n]||0)-1);sfx('tap')}
  else if(k==='ab'){S.absent[n]=!S.absent[n];if(!S.absent[n])delete S.absent[n];else if(S.cur===n)S.cur=null;sfx('flip')}
  else if(k==='del'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='❓';b.title='Bấm lần nữa để xóa';return}S.cls=S.cls.filter(x=>x!==n);delete S.absent[n];if(S.cur===n)S.cur=null;S.round=S.round.filter(x=>x!==n);sfx('whoosh')}
  else if(k==='add'){const v=$('#newName').value.trim();if(!v||S.cls.includes(v))return;S.cls.push(v);sfx('coin')}
  else if(k==='allpresent'){S.absent={};sfx('pick')}
  else if(k==='end'){if(window.PU&&PU.endLesson){PU.endLesson();return}if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xoá tiến độ & về trang chủ';return}window.PU_ENDLESSON();location.href='../../index.html';return}
  else if(k==='clear'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa';return}S.pts={};S.calls={};S.round=[];S.combo=0;sfx('whoosh')}
  else if(k==='default'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa';return}S.cls=CLASS_DEFAULT.slice();S.absent={};sfx('whoosh')}
  save();updWho();renderKeep()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='newName'){const b=$('[data-pt="add"]');if(b)b.click()}});

/* ================= popover từ vựng ================= */
document.addEventListener('click',e=>{const w=e.target.closest('.vw'),pop=$('#pop');if(!w){if(!e.target.closest('#pop'))pop.classList.add('hidden');return}
  const k=w.dataset.k,d=VOC[k]||['','',''];
  pop.innerHTML=`<button class="x" aria-label="Đóng">×</button><div class="hw">${esc(w.dataset.d)} <button class="spk" data-say="${esc(w.dataset.d)}">🔊</button></div>${k!==w.dataset.d.toLowerCase()?`<div style="font-size:.85rem;color:var(--mute)">👉 cụm gốc: <b>${esc(k)}</b></div>`:''}<div><span class="ipa">${esc(d[0])}</span> ${d[1]?`<span class="pos">${esc(d[1])}</span>`:''}</div><div class="v">${esc(d[2])}</div>`;
  pop.classList.remove('hidden');const r=w.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-pw-8),y=r.bottom+8;if(y+ph>innerHeight-8)y=r.top-ph-8;
  pop.style.left=x+'px';pop.style.top=Math.max(8,y)+'px';speak(w.dataset.d)});
document.addEventListener('click',e=>{if(e.target.closest('#pop .x'))$('#pop').classList.add('hidden')});

/* ================= NHÃN SÁCH + SAO ================= */
const srcB=s=>s.src?`<span class="srcb ${s.src[0]}">${s.src[0]==='SGK'?'📘 SGK':'📗 SBT'} tr.${s.src[1]}${s.src[2]?' · bài '+s.src[2]:''}</span>`:(s.items.length&&!s.drill?'<span class="srcb MS">✨ Ms.Uyên</span>':'');
const sayBtn=t=>`<button class="spk" data-say="${esc(t)}" title="Nghe">🔊</button>`;
const IMGU=n=>`img/${n}.svg`;
const stars=(ok,n)=>!n?3:ok/n>=.9?3:ok/n>=.65?2:1;
function starOf(id){const s=secOf(id);if(s.drill)return S.st[id]?S.st[id].s:0;if(!s.items.length)return S.done[id]?3:0;const t=secStat(s);return t.chk===t.tot?stars(t.ok,t.tot):S.done[id]||0}
const starH=n=>`<span class="stars">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')}</span>`;
const mins=d=>d.st.length>=13?'25':'20';
let UIFIN=null;
function nextStop(id){const d=DAYS[S.day],i=d.st.indexOf(id);return i>=0&&i<d.st.length-1?d.st[i+1]:null}
function resume(){for(let d=0;d<DAYS.length;d++){const k=DAYS[d].st.find(x=>!starOf(x));if(k)return[d,k]}return null}
const navNext=s=>`<div class="fnav"><button class="btn big pri" data-x2="fin">✔ Xong, đi tiếp ▶</button></div>`;
function rFin(s){const n=starOf(s.id)||1,nx=nextStop(s.id),d=DAYS[S.day],inday=d.st.includes(s.id),left=inday?d.st.filter(x=>!starOf(x)).length:1;
  const bad=s.items.filter(it=>S.res[it.id]===0).length;const chuaL=s.items.filter(it=>S.res[it.id]==null).length;
  return `<section class="card fin"><div class="fbig">${[1,2,3].map(i=>`<img class="${i<=n?'on':''}" style="animation-delay:${i*.18}s" src="${IMGU('star')}" alt="">`).join('')}</div><h2>${n===3?'Tuyệt vời!':n===2?'Làm tốt lắm!':'Xong rồi, giỏi lắm!'}</h2>
<p>${inday?(left?`Còn <b>${left}</b> chặng nữa là xong Buổi ${S.day+1}.`:`🎉 Hoàn thành <b>Buổi ${S.day+1}: ${esc(d.t)}</b>!`):'Đã xong phần này.'}${bad?` Có ${bad} câu nên làm lại.`:''}${chuaL?` Còn ${chuaL} câu chưa làm.`:''}</p>
<div class="fnav">${nx?`<button class="btn huge pri" data-sec="${nx}" data-day="${S.day}">▶ Chặng tiếp: ${esc(secOf(nx).title)}</button>`:`<button class="btn huge pri" data-view="home">${LESSON.icon} Về lộ trình</button>`}</div>
<div class="fnav sm">${bad?'<button class="btn" data-x2="rebad">🔁 Làm lại câu sai</button>':''}<button class="btn" data-x2="redo">↺ Làm lại chặng</button><button class="btn gr" data-x2="brk">🧃 Nghỉ 1 phút</button><button class="btn" data-view="home">${LESSON.icon} Lộ trình</button></div></section>`}
function finish(s){if(!s.drill){S.done[s.id]=s.items.length?0:3;const t=secStat(s);if(s.items.length&&t.chk)S.done[s.id]=stars(t.ok,t.tot)}save();UIFIN=s.id;renderAll();scrollTo(0,0);if(S.snd)sfx('jingle');fall(60,['⭐','🎉','✨',LESSON.icon])}
/* ================= CHỜ ĐỌC ĐỀ: khoá đáp án vài giây ================= */
const SEEN={};let lkT=null;
function lockAfter(){clearInterval(lkT);const q=S.one!==false?$('.qs>.q'):null;if(!q||S.view!=='fix'||!S.wait)return;const id=q.id,I=ITEMS[id];if(!I||S.res[id]!=null||!I.it.o&&I.it.type!=='tf')return;lockEl(q,id)}
function lockEl(q,id){if(!SEEN[id])SEEN[id]=Date.now()+S.wait*1000;let left=SEEN[id]-Date.now();if(left<=0)return;q.classList.add('lock');
  let p=q.querySelector('.lkp');if(!p){p=document.createElement('div');p.className='lkp';q.insertBefore(p,q.querySelector('.opts,.tfb,.pkb,.dopts')||q.lastChild)}
  const t=()=>{left=SEEN[id]-Date.now();if(left<=0||!q.isConnected){clearInterval(lkT);q.classList.remove('lock');p.remove();return}p.innerHTML=`👀 Đọc kỹ đề nào… <b>${Math.ceil(left/1000)}</b><i style="width:${left/S.wait/10}%"></i>`};t();clearInterval(lkT);lkT=setInterval(t,200)}
/* ================= LỘ TRÌNH ================= */
const allStops=()=>DAYS.flatMap(d=>d.st);
function rHome(){const r=resume(),A=allStops(),dn=A.filter(starOf).length,tot=A.reduce((n,x)=>n+starOf(x),0),W=LEARN.sets.flatMap(s=>s.rows),known=W.filter(w=>(S.wd[w.w]||0)>=5).length,ms=missList();
  const od=S.openDay==null?(r?r[0]:0):S.openDay;
  return `<section class="hero"><div class="ht"><p class="hk">Unit ${LESSON.no} · ${esc(LESSON.sub)}</p><h1>${esc(LESSON.title.split(' · ')[1])}</h1>
${r?`<button class="btn huge pri" data-sec="${r[1]}" data-day="${r[0]}">▶ ${dn?'Học tiếp':'Bắt đầu'}: Buổi ${r[0]+1}, ${esc(secOf(r[1]).title)}</button>`:'<p class="hd2">🎉 Đã hoàn thành cả unit!</p>'}
<div class="hs"><span>Buổi ${od+1}: <b>${DAYS[od].st.filter(starOf).length}</b>/${DAYS[od].st.length} chặng</span><span><b>${tot}</b> ★</span><span><b>${known}</b>/${W.length} từ đã thuộc</span></div>
<div class="hb"><div class="pbar"><i style="width:${DAYS[od].st.filter(starOf).length/DAYS[od].st.length*100}%"></i></div></div></div>
<div class="hv"><div class="bigtv"><img src="${IMGU(W[Math.min(known,W.length-1)].em)}" alt=""></div></div></section>
${ms.length?`<button class="card missb" data-x2="miss">✍️ <b>${ms.length} từ cần ôn lại</b><span>${ms.slice(0,5).map(x=>esc(x[0])).join(' · ')}</span><em>Ôn ngay ▶</em></button>`:''}
<div class="tvs">${DAYS.map((d,i)=>{const k=d.st.filter(starOf).length,full=k===d.st.length;return `<button class="tvb${i===od?' cur':''}${full?' full':k?' some':''}" data-x2="day" data-i="${i}"><span class="ant"></span><span class="scr"><b>${i+1}</b>${full?'<em>★</em>':''}<i style="width:${k/d.st.length*100}%"></i></span><span class="tl">${esc(d.t)}</span></button>`}).join('')}</div>
<section class="card dayp"><h2>Buổi ${od+1} · ${esc(DAYS[od].t)} <small>${esc(DAYS[od].d)} · khoảng ${mins(DAYS[od])} phút</small></h2><div class="stops">${DAYS[od].st.map((id,i)=>{const s=secOf(id);return `<button class="stop${starOf(id)?' ok':''}" data-sec="${id}" data-day="${od}"><span class="si">${/^[A-Z]\d/.test(s.tag)?i+1:s.tag}</span><span class="sn">${esc(s.title)}${s.src?`<small>${s.src[0]} tr.${s.src[1]}</small>`:''}</span>${starH(starOf(id))}</button>`}).join('')}</div></section>
<section class="card setp"><b>⚙️ Cài đặt của cô</b><span>⏳ Đợi đọc đề ${[0,2,3,5].map(v=>`<button class="btn sm${S.wait===v?' pri':''}" data-x2="wait" data-i="${v}">${v?v+' giây':'Tắt'}</button>`).join('')}</span><span>✍️ Chép từ sai ${[5,10,20].map(v=>`<button class="btn sm${S.copyN===v?' pri':''}" data-x2="cpn" data-i="${v}">${v} lần</button>`).join('')}</span><span>🎯 Bài tập ${[[true,'Mỗi màn 1 câu'],[false,'Cả phần']].map(([v,l])=>`<button class="btn sm${S.one===v?' pri':''}" data-x2="onev" data-i="${v?1:0}">${l}</button>`).join('')}</span><button class="btn sm" data-sec="a_voc">📇 Bảng từ vựng</button><button class="btn sm" data-sec="a_wf">🧩 Bảng họ từ</button>${LESSON.gram?`<a class="btn sm" href="${LESSON.gram}">📐 Ngữ pháp nền tảng</a>`:''}</section>`}
/* ================= TỪ HAY SAI + CHÉP TỪ ================= */
const missList=()=>Object.entries(S.miss).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
const WALL={};LEARN.sets.forEach((s,i)=>s.rows.forEach(r=>{r.set=i;WALL[r.w]=r}));
const WFW={};LEARN.wf.forEach(g=>g.fams.forEach(f=>f.w.forEach(x=>{WFW[x.w]=x})));
const info=w=>WALL[w]||WFW[w];
let CP=null;
function openMiss(){const L=missList();$('#ov').innerHTML=`<div class="box"><h2>✍️ Từ cần ôn lại</h2>${L.length?`<p>Sai hơn 2 lần thì chép ${S.copyN} lần cho nhớ.</p><div class="mlist">${L.map(([w,n])=>{const r=info(w)||{};return `<div class="ml"><button class="spk" data-say="${esc(w)}">🔊</button><b>${esc(w)}</b><span>${esc(r.vi||'')}</span><i>sai ${n}</i><button class="btn sm${n>2?' pri':''}" data-x2="cp" data-w="${esc(w)}">✍️ Chép</button></div>`}).join('')}</div>`:'<p>Không còn từ nào. Giỏi quá!</p>'}<p style="margin:14px 0 0">${L.length?'<button class="btn pri" data-x2="missgo">⌨️ Luyện các từ này</button> ':''}<button class="btn" data-closeov="1">Đóng</button></p></div>`;$('#ov').classList.remove('hidden')}
function openCopy(w){CP={w,n:CP&&CP.w===w?CP.n:0};const r=info(w)||{};$('#ov').innerHTML=`<div class="box"><h2>${esc(w)} <button class="spk" data-say="${esc(w)}">🔊</button></h2><p class="cpv"><span class="ipa">${esc(r.ipa||'')}</span> ${esc(r.vi||'')}</p><div class="cpg" id="cpg"></div><input class="inp cpi" id="cpi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ rồi bấm Enter"><p style="margin:14px 0 0"><button class="btn pri" data-x2="cpok">✔ Ghi</button> <button class="btn" data-x2="miss">◀ Danh sách</button> <button class="btn" data-closeov="1">Đóng</button></p></div>`;$('#ov').classList.remove('hidden');cpg();setTimeout(()=>$('#cpi')&&$('#cpi').focus(),60);speak(w)}
function cpg(){const g=$('#cpg');if(g)g.innerHTML=Array.from({length:S.copyN},(_,i)=>`<i class="${i<CP.n?'on':''}">${i<CP.n?'✓':i+1}</i>`).join('')}
function cpok(){const i=$('#cpi');if(!i||!CP)return;if(norm(i.value)===norm(CP.w)){CP.n++;i.value='';i.classList.remove('wrong');sfx('coin');if(CP.n%5===1)speak(CP.w);cpg();if(CP.n>=S.copyN){delete S.miss[CP.w];CP=null;save();fall(40,['⭐','✨']);sfx('combo');openMiss();if(S.view==='home')renderKeep()}}else{i.classList.add('wrong');sfx('bad');speak(CP.w)}i.focus()}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='cpi'){e.preventDefault();cpok()}});
/* ================= LUYỆN TỪ: sinh câu ================= */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CL=new Set(LEARN.clash.flatMap(([a,b])=>[a+'|'+b,b+'|'+a]));
const distr=(r,n)=>{const same=shuf(LEARN.sets[r.set].rows.filter(x=>x!==r&&!CL.has(x.w+'|'+r.w))),oth=shuf(Object.values(WALL).filter(x=>x.set!==r.set&&!CL.has(x.w+'|'+r.w)));const out=[];
  for(const x of same.concat(oth)){if(out.length<n&&!out.some(y=>CL.has(x.w+'|'+y.w)))out.push(x)}return out};
const POSN={N:'Danh từ',V:'Động từ',A:'Tính từ',D:'Trạng từ'},POSE={N:'Noun',V:'Verb',A:'Adjective',D:'Adverb'};
const deac=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\(.*?\)/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const fillq=(q,a)=>q.replace('@@',a).replace(/^./,c=>c.toUpperCase());
function mk(k,r){const T={w:r.w,r,k,say:r.w};
  if(k==='a')return{...T,t:'mc',ask:'Từ này nghĩa là gì?',big:r.w,ipa:r.ipa,say0:r.w,o:shuf([r,...distr(r,3)]).map(x=>({h:esc(x.vi),ok:x===r}))};
  if(k==='b')return{...T,t:'mc',ask:'Từ tiếng Anh nào đúng?',img:r.em,big:r.vi,o:shuf([r,...distr(r,3)]).map(x=>({h:`<b>${esc(x.w)}</b>`,ok:x===r}))};
  if(k==='c')return{...T,t:'mc',ask:'Nghe rồi chọn hình đúng',ear:1,say0:r.w,pics:1,o:shuf([r,...distr(r,3)]).map(x=>({h:`<img src="${IMGU(x.em)}" alt=""><span>${esc(x.vi)}</span>`,ok:x===r}))};
  if(k==='e'){const L=[...r.w],ix=shuf(L.map((c,i)=>i).filter(i=>/[a-z]/i.test(L[i])&&i>0)),n=Math.max(2,Math.min(4,Math.round(L.length*.4))),hid=ix.slice(0,n).sort((a,b)=>a-b),mis=hid.map(i=>L[i]);const ex=shuf([...(/[a-z]/.test(r.w)?'aeioutrnlsmc':'AEITRNSMC')].filter(c=>!mis.includes(c))).slice(0,2);
    return{...T,t:'gap',ask:'Chọn chữ còn thiếu',img:r.em,sub:r.vi,L,hid,keys:shuf(mis.concat(ex)),put:[]}}
  if(k==='f'){let P=r.w.length>8&&r.syl.includes('·')?r.syl.split(/·| /):[...r.w.replace(/ /g,'')];let K;do{K=shuf(P.map((c,i)=>i))}while(P.length>1&&K.map(i=>P[i]).join('')===P.join(''));return{...T,t:'tile',ask:'Xếp thành từ đúng',img:r.em,sub:r.vi,P,K,put:[]}}
  if(k==='g')return{...T,t:'type',ask:'Viết từ tiếng Anh',img:r.em,sub:r.vi,ans:[r.w]};
  if(k==='i')return{...T,t:'type',vi:1,ask:'Viết nghĩa tiếng Việt',big:r.w,ipa:r.ipa,say0:r.w,ans:r.via,show:r.vi};
  if(k==='j')return{...T,t:'type',ask:'Nghe rồi viết từ',ear:1,say0:r.w,ans:[r.w]};
  if(k==='h')return{...T,t:'mc',lock:1,ask:'Chọn từ điền vào chỗ trống',sen:r.cl,say:r.cl.replace('@@',r.w),o:shuf([{h:`<b>${esc(r.w)}</b>`,ok:true},...r.ds.map(x=>({h:`<b>${esc(x)}</b>`,ok:false}))])};}
function wfq(dk,g){const F=g.fams,A=F.flatMap(f=>f.w.map(x=>({...x,f})));const SUF=['e','ion','al','er','ly','ing','ed','ness','ity','or','ian','ive','y','ny',...(LEARN.suf||[])];
  if(dk==='wtype')return shuf(A).map(x=>({w:x.w,r:x,t:'mc',k:dk,pos:1,ask:'Đây là loại từ gì?',big:x.w,sub:x.vi,say:x.w,say0:x.w,o:['N','V','A','D'].map(p=>({h:`<b>${POSN[p]}</b><small>${POSE[p]}</small>`,c:'p'+p,ok:p===x.pos}))}));
  if(dk==='wsuf')return shuf(A.filter(x=>x.s)).map(x=>({w:x.w,r:x,t:'mc',k:dk,ask:'Chọn đuôi từ đúng',sub:`${x.vi} · ${POSN[x.pos]}`,suf:x.b,say:x.w,o:shuf([x.s,...shuf(SUF.filter(z=>z!==x.s&&!WFW[x.b+z]&&!(LEARN.ns||['bored','bore']).includes(x.b+z))).slice(0,3)]).map(z=>({h:`<b>-${z}</b>`,ok:z===x.s}))}));
  if(dk==='wpick')return shuf(A).map(x=>{let o=x.f.w.filter(y=>y.w!==x.w).map(y=>y.w);const more=shuf(A.filter(y=>y.f!==x.f)).map(y=>y.w);while(o.length<3)o.push(more.pop());o=shuf(o).slice(0,3);return{w:x.w,r:x,t:'mc',k:dk,ask:'Chọn từ đúng nghĩa và đúng loại',big:x.vi,badge:x.pos,say:x.w,o:shuf([{h:`<b>${esc(x.w)}</b>`,ok:true},...o.map(y=>({h:`<b>${esc(y)}</b>`,ok:false}))])}});
  if(dk==='wwrite')return shuf(A).map(x=>({w:x.w,r:x,t:'type',k:dk,ask:'Viết đúng dạng của từ',big:x.vi,badge:x.pos,rootw:x.f.r===x.w?'':x.f.r,ans:[x.w]}));
  if(dk==='w3')return shuf(F.flatMap(f=>f.q.map(q=>({q,f})))).map(({q,f})=>{let o=f.w.map(y=>y.w).filter(y=>y!==q.a&&y+'s'!==q.a);const more=shuf(A.filter(y=>y.f!==f)).map(y=>y.w);while(o.length<3)o.push(more.pop());
    return{w:q.a,r:info(q.a)||f.w.find(y=>y.w+'s'===q.a),mw:info(q.a)?q.a:q.a.slice(0,-1),t:'w3',k:dk,step:0,lock:1,sen:q.q,root:f.r,pos:q.pos,g:q.g,ans:[q.a],say:fillq(q.q,q.a),o:shuf([{h:`<b>${esc(q.a)}</b>`,ok:true},...shuf(o).slice(0,3).map(y=>({h:`<b>${esc(y)}</b>`,ok:false}))])}})}
function build(s){const k=s.drill;
  if(k==='cards')return LEARN.sets[s.set].rows.map(r=>({t:'card',w:r.w,r,say0:r.w,heard:0}));
  if(k==='wcards')return LEARN.wf[s.set].fams.map(f=>({t:'fam',w:f.r,f,say0:f.w[0].w}));
  if(k==='pos')return shuf(LEARN.posq).map(([q,p,g])=>({w:null,t:'mc',k,lock:1,ask:'Chỗ trống cần loại từ nào?',sen:q.replace('___','@@'),g,o:['N','V','A','D'].map(x=>({h:`<b>${POSN[x]}</b><small>${POSE[x]}</small>`,c:'p'+x,ok:x===p}))}));
  if(k==='d')return[{t:'match',w:null,rows:LEARN.sets[s.set].rows,R:shuf(LEARN.sets[s.set].rows.map((r,i)=>i)),L:shuf(LEARN.sets[s.set].rows.map((r,i)=>i)),ok:{},bad:0,ask:'Nối từ với nghĩa'}];
  if(k==='mix'){const rows=shuf(s.set.flatMap(i=>LEARN.sets[i].rows)).sort((a,b)=>(S.wd[a.w]||0)-(S.wd[b.w]||0)).slice(0,12);return shuf(rows).map((r,i)=>mk('abceghfijgbh'[i%12],r))}
  if(k==='miss')return missList().slice(0,10).map(([w])=>{const r=WALL[w],x=WFW[w];return r?mk('g',r):x?{w,r:x,t:'type',k,ask:'Viết đúng dạng của từ',big:x.vi,badge:x.pos,ans:[w]}:null}).filter(Boolean);
  if(k[0]==='w')return wfq(k,LEARN.wf[s.set]);
  return shuf(LEARN.sets[s.set].rows).map(r=>mk(k,r))}
let D=null,dT=null;const MISSSEC={id:'miss',part:'drill',tag:'✍️',title:'Từ cần ôn lại',drill:'miss',items:[],ins:''};SECS.push(MISSSEC);
function rDrill(s){if(UIFIN===s.id)return dhead(s)+rFin(s);if(!D||D.id!==s.id){D={id:s.id,q:build(s),i:0,ok:0,n:0,st:null};D.n=D.q.length;D.fresh=1}
  if(!D.q.length)return dhead(s)+`<section class="card dq"><p class="dask">Không còn từ nào cần ôn. Giỏi quá!</p><button class="btn big pri" data-view="home">${LESSON.icon} Về lộ trình</button></section>`;
  return dhead(s)+`<div class="dbar"><i style="width:${D.i/D.q.length*100}%"></i></div>`+dq(D.q[D.i])}
const dhead=s=>`<div class="dh"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1>${D&&D.id===s.id&&UIFIN!==s.id&&D.q.length?`<span class="dc">${Math.min(D.i+1,D.q.length)}/${D.q.length}</span>`:''}</div>`;
const syl=r=>r.syl?r.syl.split(' ').map(w=>w.split('·').map((x,i)=>`<span class="sy${i%2}">${esc(x)}</span>`).join('')).join(' '):esc(r.w);
const posC={n:'N','n phr':'N',v:'V',adj:'A',adv:'D'};
const badge=p=>`<span class="pb p${p}">${POSN[p]}</span>`;
const senH=(t,a)=>`<p class="dsen">${esc(t).replace('@@',a?`<b class="fil">${esc(a)}</b>`:'<b class="hole">&nbsp;</b>')}</p>`;
function dq(q){const done=D.st;let h='';
  if(q.t==='card'){const r=q.r;return `<section class="card dq cardq"><img class="cimg" src="${IMGU(r.em)}" alt=""><div class="cw">${syl(r)}</div><div class="cip"><span class="ipa">${esc(r.ipa)}</span>${badge(posC[r.pos])}${r.gl?'<span class="gl">⭐ Glossary</span>':''}</div><div class="cvi">${esc(r.vi)}</div>
<div class="say3"><button class="btn big gr" data-dx="hear">🔊 Nghe và đọc to</button><span id="h3">${[0,1,2].map(i=>`<i class="${i<q.heard?'on':''}"></i>`).join('')}</span></div>
<p class="cex">${esc(r.ex)} ${sayBtn(r.ex)}<small>${esc(r.exvi)}</small></p>${dnav(true)}</section>`}
  if(q.t==='fam'){return `<section class="card dq cardq"><p class="dask">Họ từ</p><div class="cw">${esc(q.f.r)}</div><div class="cvi">${esc(q.f.m)}</div><div class="famg">${q.f.w.map(x=>`<button class="fw p${x.pos}" data-say="${esc(x.w)}">${badge(x.pos)}<b>${esc(x.b)}<u>${esc(x.s)}</u></b><span class="ipa">${esc(x.ipa)}</span><span>${esc(x.vi)}</span></button>`).join('')}</div>${q.f.q.map(y=>`<p class="cex">${esc(y.q).replace('@@',`<b class="fil">${esc(y.a)}</b>`)} ${sayBtn(fillq(y.q,y.a))}</p>`).join('')}${dnav(true)}</section>`}
  if(q.t==='match'){const M=q.rows;return `<section class="card dq"><p class="dask">${q.ask}</p><div class="mtc"><div>${q.L.map(i=>`<button class="mt1${q.ok[i]?' ok':''}${q.sel===i?' sel':''}" data-dx="ml" data-i="${i}" ${q.ok[i]?'disabled':''}>${esc(M[i].w)}</button>`).join('')}</div><div>${q.R.map(i=>`<button class="mt2b${q.ok[i]?' ok':''}" data-dx="mr" data-i="${i}" ${q.ok[i]?'disabled':''}><img src="${IMGU(M[i].em)}" alt="">${esc(M[i].vi)}</button>`).join('')}</div></div>${Object.keys(q.ok).length===M.length?dnav(true):'<p class="dhint">Bấm từ bên trái, rồi bấm nghĩa bên phải</p>'}</section>`}
  const isW3=q.t==='w3',ask=isW3?['① Chỗ trống cần loại từ gì?','② Chọn dạng đúng','③ Viết lại từ đó'][Math.min(q.step,2)]:q.ask;
  h+=`<p class="dask">${ask}</p>`;
  if(q.img)h+=`<img class="dimg" src="${IMGU(q.img)}" alt="">`;
  if(q.ear)h+=`<button class="ear" data-say="${esc(q.say0)}" aria-label="Nghe">🔊</button>`;
  if(q.badge)h+=`<div>${badge(q.badge)}</div>`;
  if(q.suf!=null){const g=q.o.find(o=>o.ok).h.replace(/<\/?b>|-/g,'');h+=`<div class="dbig">${esc(q.suf)}<span class="${done?'fil':'hole'}">${done?esc(g):'&nbsp;'}</span></div>`}
  if(q.big)h+=`<div class="dbig">${esc(q.big)}${q.say0&&!q.ear?' '+sayBtn(q.say0):''}</div>`;
  if(q.ipa)h+=`<div class="ipa">${esc(q.ipa)}</div>`;
  if(q.sub)h+=`<div class="dsub">${esc(q.sub)}</div>`;
  if(q.rootw)h+=`<div class="dsub">từ gốc: <b>${esc(q.rootw)}</b></div>`;
  if(q.sen)h+=senH(q.sen,done&&(isW3||q.w)?(isW3?q.ans[0]:q.w):'')+(isW3?`<div class="dsub">gốc: <b>${esc(q.root)}</b>${q.step>0?' · cần '+badge(q.pos):''}</div>`:'');
  const opt=(o,step)=>`<div class="dopts${q.pics?' pics':''}">${o.map((x,i)=>`<button class="dop ${x.c||''}${q.bad===step+'-'+i?' wrong':''}${(done||q.done===step)&&x.ok?' right':''}" data-dx="op" data-i="${i}" ${done?'disabled':''}>${x.h}</button>`).join('')}</div>`;
  if(q.t==='mc')h+=opt(q.o,0);
  if(isW3&&!done&&q.step===0)h+=opt(['N','V','A','D'].map(p=>({h:`<b>${POSN[p]}</b><small>${POSE[p]}</small>`,c:'p'+p,ok:p===q.pos})),0);
  if(isW3&&!done&&q.step===1)h+=`<p class="dhint">💡 ${esc(q.g)}</p>`+opt(q.o,1);
  if(q.t==='gap'){let n=0;h+=`<div class="gapw">${q.L.map((c,i)=>{if(c===' ')return '<i class="sp"></i>';if(!q.hid.includes(i))return `<i>${esc(c)}</i>`;const p=q.put[n++];return `<i class="h${done?(q.good?' ok':' fix'):''}">${done?esc(c):p!=null?esc(q.keys[p]):''}</i>`}).join('')}</div>${done?'':`<div class="keys">${q.keys.map((c,i)=>`<button class="ky" data-dx="ky" data-i="${i}" ${q.put.includes(i)?'disabled':''}>${esc(c)}</button>`).join('')}<button class="ky bk" data-dx="bk">⌫</button></div>`}`}
  if(q.t==='tile')h+=`<div class="gapw">${done?`<i class="wide ${q.good?'ok':'fix'}">${esc(q.w)}</i>`:q.P.map((_,j)=>`<i class="h${q.P[0].length>1||q.P.some(x=>x.length>1)?' wide':''}">${q.put[j]!=null?esc(q.P[q.put[j]]):''}</i>`).join('')}</div>${done?'':`<div class="keys">${q.K.map(i=>`<button class="ky" data-dx="tl" data-i="${i}" ${q.put.includes(i)?'disabled':''}>${esc(q.P[i])}</button>`).join('')}<button class="ky bk" data-dx="bk">⌫</button></div>`}`;
  if((q.t==='type'||isW3&&q.step===2)&&!done)h+=`<div class="dty"><input class="inp" id="dinp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${q.vi?'Gõ nghĩa tiếng Việt…':'Gõ tiếng Anh…'}" value="${esc(q.v||'')}"><button class="btn big pri" data-dx="ck">✔ Kiểm tra</button></div>${q.vi?'':`<div class="hintw">${hintW(q)}<button class="btn sm" data-dx="hint">💡 Gợi ý 1 chữ</button></div>`}`;
  if(done){const r=q.r;h+=`<div class="dres ${q.good?'ok':'no'}"><b>${q.good?'✔ Đúng rồi!':'Đáp án:'}</b> ${q.w?`<span class="rw">${esc(q.w)}</span> ${sayBtn(q.say)} <span class="ipa">${esc((r&&r.w===q.w&&r.ipa)||'')}</span> ${r&&r.w===q.w?esc(r.vi):''}`:`<span class="rw">${q.o.find(o=>o.ok).h.replace(/<small>.*/,'').replace(/<\/?b>/g,'')}</span>`}${q.g?`<small>💡 ${esc(q.g)}</small>`:''}${!q.good&&!q.again?'<small>Câu này sẽ gặp lại ở cuối chặng nhé.</small>':''}${q.vi&&!q.good?'<button class="btn sm gr" data-dx="gv">✔ GV chấm đúng</button>':''}</div>`+dnav(true)}
  return `<section class="card dq${q.shake?' shake':''}" id="dq">${h}</section>`}
const hintW=q=>{const a=q.ans[0],n=q.hint||0;return `<span class="mask">${[...a].map((c,i)=>c===' '?'&nbsp;&nbsp;':i<n?esc(c):'_').join(' ')}</span>`};
const dnav=()=>`<div class="fnav"><button class="btn huge pri" data-dx="nx">${D.i<D.q.length-1?'Tiếp ▶':'🏁 Xong chặng'}</button></div>`;
function drillAfter(){if(!D||UIFIN===S.sec||!D.q.length)return;const q=D.q[D.i];if(D.fresh){D.fresh=0;if(q.say0)setTimeout(()=>speak(q.say0),260)}
  const i=$('#dinp');if(i&&matchMedia('(pointer:fine)').matches)i.focus();
  if(q.lock&&!D.st&&S.wait&&(q.t==='mc'||q.step===0)){const el=$('#dq');q.lk=q.lk||('L'+Math.random());lockEl(el,q.lk)}}
const dr=()=>{clearInterval(lkT);renderKeep()};
function dAns(q,good){q.good=good&&!q.slip&&!(q.hint>0);const right=good;if(!right)q.good=false;D.st=1;const mw=q.mw||q.w;
  if(!q.again){if(q.good)D.ok++}
  if(mw){if(q.good){S.wd[mw]=(S.wd[mw]||0)+1;if(q.again&&S.miss[mw])S.miss[mw]=Math.max(0,S.miss[mw]-1)}else if(!right||q.slip)S.miss[mw]=(S.miss[mw]||0)+1}
  if(!q.good&&!q.again){const n=Object.assign({},q,{again:1,slip:0,hint:0,put:[],step:0,bad:null,done:null,v:'',good:undefined,lk:null});if(n.o)n.o=q.k==='wtype'||q.k==='pos'?n.o:shuf(n.o);D.q.push(n)}
  if(right)q.good=true;toast(right,'',true);if(q.w)setTimeout(()=>{if(D&&D.st)speak(q.say)},right?650:500);clearTimeout(dT);if(right&&!q.g){const id=D.i;dT=setTimeout(()=>{if(D&&D.i===id&&D.st&&S.view==='fix')dNext()},2600)}dr()}
function dNext(){clearTimeout(dT);const s=secOf(S.sec);if(D.i>=D.q.length-1){const k=s.drill,L=k==='cards'||k==='wcards',ok=L?D.n:k==='d'?Math.max(0,D.q[0].rows.length-D.q[0].bad):D.ok,n=k==='d'?D.q[0].rows.length:D.n;
    const o=S.st[s.id],v={s:stars(ok,n),ok:L?0:ok,n:L?0:n};if(s.id!=='miss'&&(!o||v.s>=o.s))S.st[s.id]=v;D=null;finish(s);return}
  D.i++;D.st=null;D.fresh=1;renderAll()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dx]');if(!b||!D||b.disabled)return;const k=b.dataset.dx,q=D.q[D.i],i=+b.dataset.i;
  if(k==='nx'){dNext();return}
  if(k==='hear'){speak(q.w);q.heard=Math.min(3,q.heard+1);$$('#h3 i').forEach((x,j)=>x.classList.toggle('on',j<q.heard));if(q.heard===3)sfx('coin');return}
  if(k==='gv'){q.good=true;S.miss[q.w]=Math.max(0,(S.miss[q.w]||1)-1);S.wd[q.w]=(S.wd[q.w]||0)+1;if(!q.again){D.ok++;const j=D.q.findIndex((x,z)=>z>D.i&&x.again&&x.w===q.w);if(j>0)D.q.splice(j,1)}save();toast(true,'GV chấm đúng');dr();return}
  if(k==='ml'){q.sel=i;speak(q.rows[i].w);dr();return}
  if(k==='mr'){if(q.sel==null){sfx('tap');return}const w=q.rows[q.sel].w;if(q.sel===i){q.ok[i]=1;S.wd[w]=(S.wd[w]||0)+1;q.sel=null;sfx('ok');if(Object.keys(q.ok).length===q.rows.length)toast(true,'Nối xong cả nhóm!')}else{q.bad++;S.miss[w]=(S.miss[w]||0)+1;sfx('bad');b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);save();return}save();dr();return}
  if(D.st)return;
  if(k==='op'){if(q.t==='w3'){const O=q.step===0?['N','V','A','D'][i]===q.pos:q.o[i].ok;if(O){q.step++;q.bad=null;sfx('ok');if(q.step===2)speak(q.ans[0]);dr()}else{q.slip=1;q.bad=q.step+'-'+i;sfx('bad');dr()}return}
    const ok=q.o[i].ok;if(!ok)q.bad='0-'+i;dAns(q,ok);return}
  if(k==='bk'){q.put.pop();dr();return}
  if(k==='ky'){q.put.push(i);sfx('tap');if(q.put.length===q.hid.length)dAns(q,q.put.every((p,j)=>q.keys[p]===q.L[q.hid[j]]));else dr();return}
  if(k==='tl'){q.put.push(i);sfx('tap');if(q.put.length===q.P.length)dAns(q,q.put.map(p=>q.P[p]).join('')===q.P.join(''));else dr();return}
  if(k==='hint'){q.v=$('#dinp').value;q.hint=Math.min(q.ans[0].length,(q.hint||0)+1);sfx('flip');dr();return}
  if(k==='ck')dCheck()});
function dCheck(){const i=$('#dinp'),q=D&&D.q[D.i];if(!i||!i.value.trim()||D.st)return;const v=i.value;dAns(q,q.vi?q.ans.concat(q.show).map(deac).includes(deac(v)):q.ans.map(norm).includes(norm(v)))}
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='dinp'){e.preventDefault();e.stopPropagation();dCheck();return}if(e.target.closest&&e.target.closest('input,textarea,button'))return;const n=$('[data-dx="nx"]');if(n&&$('#ov').classList.contains('hidden'))n.click()});
/* ================= KIẾN THỨC: bảng từ, họ từ, ngữ pháp, phát âm ================= */
const OPENV={};
function rLearn(s){let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1></div>`;if(UIFIN===s.id)return h+rFin(s);
  if(s.learn==='voc'){h+=`<div class="card lbar"><button class="btn gr pri" data-lv="radio" data-g="-1">${vRadio==='all'?'⏹ Dừng':'📻 Radio cả bài'}</button><button class="btn${S.hideM?' pri':''}" data-lv="hm">${S.hideM?'👁 Hiện nghĩa':'🙈 Che nghĩa'}</button><button class="btn${S.hideW?' pri':''}" data-lv="hw">${S.hideW?'👁 Hiện từ':'🙈 Che từ tiếng Anh'}</button><span class="lnote">⭐ = từ trong Glossary cuối SGK</span></div>`;
    LEARN.sets.forEach((g,gi)=>{h+=`<div class="vgrp"><h2>${g.ic} ${esc(g.vi)} <button class="btn sm gr" data-lv="radio" data-g="${gi}">${vRadio===gi?'⏹ Dừng':'📻 Radio'}</button></h2><div class="vcards">${g.rows.map((r,ri)=>{const id=`vc-${gi}-${ri}`,op=OPENV[id];return `<div class="vcard${S.hideM&&!op?' hm':''}${S.hideW&&!op?' hw':''}" id="${id}" data-vc="${id}" data-w="${esc(r.w)}"><img src="${IMGU(r.em)}" alt=""><div class="vt"><div class="w"><b>${esc(r.w)}</b> <span class="pos">${r.pos}</span>${r.gl?' ⭐':''}</div><div class="ipa">${esc(r.ipa)}</div><div class="m">${esc(r.vi)}</div></div></div>`}).join('')}</div></div>`})}
  else if(s.learn==='wf')h+=LEARN.wf.map((g,gi)=>`<div class="vgrp"><h2>${g.ic} ${esc(g.title)}</h2><div class="wfs">${g.fams.map(f=>`<section class="card wfam"><h2>${esc(f.r)} <small>${esc(f.m)}</small></h2><div class="famg">${f.w.map(x=>`<button class="fw p${x.pos}" data-say="${esc(x.w)}">${badge(x.pos)}<b>${esc(x.b)}<u>${esc(x.s)}</u></b><span>${esc(x.vi)}</span></button>`).join('')}</div></section>`).join('')}</div></div>`).join('');
  else if(s.learn==='pos')h+=`<div class="posg">${LEARN.pos.map(([p,n,u,suf,sg,ex])=>`<section class="card posc p${p}"><h2>${badge(p)} ${esc(n)}</h2><p class="pu">${esc(u)}</p><p>Đuôi hay gặp: <b>${esc(suf)}</b></p><p>Vị trí: ${sg}</p><p class="px">${ex}</p></section>`).join('')}</div>`;
  else if(s.learn==='gram'){const [t,f,rows,notes]=LEARN.gram[s.gi];
    if(s.gi===0)h+=`<div class="whg">${LEARN.wh.map(([w,vi,u,ex])=>`<section class="card whc"><h2>${w} ${sayBtn(w)}</h2><p class="wv">${esc(vi)}</p><p class="we">${esc(ex)} ${sayBtn(ex.replace(' – ',' '))}</p></section>`).join('')}</div>`;
    h+=`<div class="card gform"><div class="f">${f}</div></div><div class="grows">${rows.map(r=>`<div class="card grow"><div class="gl2">${r[0]}</div><div class="gs">${r[1]}</div><div class="ge">${r[2]} ${sayBtn(plain(r[2]).replace(/ – /g,' '))}</div></div>`).join('')}</div><div class="card gnotes"><h3>📌 Nhớ nhanh</h3>${notes.map(n=>`<div>✔ ${n}</div>`).join('')}</div>`}
  else if(s.learn==='pron')h+=`<div class="prc">${LEARN.pron.map(([p,d,ws])=>`<div class="card pcard"><h2>${p}</h2><p>${d}</p><div>${ws.map(w=>`<button class="wfw big" data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`).join('')}</div><div class="card pcard"><h2>👂 Nghe cho rõ</h2>${LEARN.pairs.map(([a,b])=>`<span class="pair"><button class="wfw big" data-say="${a}">${a}</button> ${LEARN.pron[0][0]} · <button class="wfw big" data-say="${b}">${b}</button> ${LEARN.pron[1][0]}</span>`).join('')}</div>`;
  return h+navNext(s)}
let vRadio=null;
async function vocabRadio(gi){const G=gi<0?LEARN.sets.map((g,i)=>i):[gi];vRadio=gi<0?'all':gi;renderKeep();const me=vRadio;
  for(const g of G)for(let r=0;r<LEARN.sets[g].rows.length;r++){if(vRadio!==me)return;const el=$(`#vc-${g}-${r}`);if(!el){vRadio=null;return}el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'});
    for(let z=0;z<2;z++){await speak(LEARN.sets[g].rows[r].w);await new Promise(x=>setTimeout(x,650));if(vRadio!==me)return}el.classList.remove('play')}
  if(vRadio===me){vRadio=null;renderKeep()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(b){const k=b.dataset.lv;if(k==='radio'){const g=+b.dataset.g;if(vRadio!==null&&(vRadio===g||g<0&&vRadio==='all')){vRadio=null;renderKeep()}else vocabRadio(g);return}
    if(k==='hm')S.hideM=!S.hideM;if(k==='hw')S.hideW=!S.hideW;for(const x in OPENV)delete OPENV[x];save();renderKeep();return}
  const c=e.target.closest('[data-vc]');if(c){const id=c.dataset.vc;if((S.hideM||S.hideW)&&!OPENV[id]){OPENV[id]=1;c.classList.remove('hm','hw')}speak(c.dataset.w)}});
/* ================= NÓI, VIẾT ĐOẠN ================= */
function essayHTML(s){const E=s.essay,t=S.ess[s.id]||'',n=(t.match(/[A-Za-z0-9'’-]+/g)||[]).length,on=S.esOn[s.id];
  return `<div class="split"><aside class="card pane"><h3 class="pt">Gợi ý</h3><ul>${E.hints.map(x=>`<li>${x}</li>`).join('')}</ul><h3 class="pt">Khung câu</h3>${E.frame.map(x=>`<p class="mt">👉 ${esc(x)}</p>`).join('')}</aside>
<div class="qs"><div class="q"><textarea class="inp esa" id="esa" placeholder="Viết ở đây…" spellcheck="false">${esc(t)}</textarea><div class="ctl"><b id="esn">${n} từ</b><span style="flex:1"></span><button class="btn${on?' pri':''}" data-x2="es">🔑 ${on?'Ẩn':'Hiện'} bài mẫu</button></div></div>
${on?`<div class="q"><h3 style="margin:.1rem 0 .4rem;color:var(--green)">Bài mẫu ${sayBtn(E.model)}</h3><div class="passage">${esc(E.model)}</div><p class="lnote">${esc(E.vi)}</p></div>`:''}</div></div>`}
document.addEventListener('input',e=>{if(e.target.id!=='esa')return;S.ess[S.sec]=e.target.value;save();$('#esn').textContent=(e.target.value.match(/[A-Za-z0-9'’-]+/g)||[]).length+' từ'});
/* ================= KEY CHI TIẾT ================= */
function keyOf(it){return it.type==='mcq'?`${L4[it.a]}. ${it.o[it.a]}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):it.type==='pick'?`${it.o[it.a]}. ${it.g}`:it.type==='ul'?it.k:it.a.slice(0,2).map(esc).join(' <i>hoặc</i> ')}
function rKey(){if(!S.keyOn)return `<section class="card fin"><h2>🔑 Key đáp án chi tiết</h2><p>Phần này dành cho cô giáo.</p><div class="fnav"><button class="btn huge pri" data-x2="keyon">Mở key</button></div></section>`;
  const P=LESSON.parts.filter(p=>SECS.some(s=>s.part===p[0]&&(s.items.length||s.essay)));
  return `<div class="card sech"><span class="tg">🔑</span><h1>Key · ${esc(LESSON.title)}</h1><button class="btn" data-x2="keyoff">🙈 Ẩn key</button><button class="btn" data-x2="print">🖨 In key</button></div>
${P.map(([p,l])=>`<h2 class="kp">${l}</h2>${SECS.filter(s=>s.part===p&&(s.items.length||s.essay)).map(s=>`<section class="card ks"><h3><span class="tg">${s.tag}</span> ${esc(s.title)} ${srcB(s)}</h3>${s.essay?`<p class="passage">${esc(s.essay.model)}</p><p class="lnote">${esc(s.essay.vi)}</p>`:`<ol>${s.items.map(it=>`<li><span class="kq">${(it.q||it.o.join(' · ')).replace('@@','____').replace('___','____').replace(/<br>/g,' ')}${it.w?` (${it.w})`:''}</span><b class="ka">→ ${keyOf(it)}</b>${it.g&&it.type!=='pick'?`<small>💡 ${it.g}</small>`:''}${it.m&&!s.id.startsWith('g')&&it.o.length>2?`<small class="km">${it.o.map((o,i)=>`${L4[i]} ${o}: ${esc(it.m[i])}`).join(' · ')}</small>`:''}</li>`).join('')}</ol>`}${s.script?`<p class="script">${esc(s.script).replace(/\n/g,'<br>')}</p>`:''}</section>`).join('')}`).join('')}
<h2 class="kp">🧩 Word form trong chặng luyện</h2>${LEARN.wf.map((g,i)=>`<section class="card ks"><h3>${g.ic} Họ từ ${i+1}: ${esc(g.title)}</h3><ol>${g.fams.flatMap(f=>f.q).map(q=>`<li><span class="kq">${esc(q.q).replace('@@','____')}</span><b class="ka">→ ${esc(q.a)} (${POSN[q.pos]})</b><small>💡 ${esc(q.g)}</small></li>`).join('')}</ol></section>`).join('')}
<section class="card ks"><h3>🕳️ Chỗ trống cần loại từ gì?</h3><ol>${LEARN.posq.map(q=>`<li><span class="kq">${esc(q[0])}</span><b class="ka">→ ${POSN[q[1]]}</b><small>💡 ${esc(q[2])}</small></li>`).join('')}</ol></section>`}
/* ================= NGHỈ 1 PHÚT ================= */
let bkT=null;function openBreak(){const M=[['🙆','Đứng dậy, vươn hai tay lên cao'],['🥤','Uống một ngụm nước'],['👀','Nhìn ra xa'],['🤸','Xoay vai, lắc cổ tay'],['😮‍💨','Hít vào thật sâu, thở ra từ từ'],['😁','Cười một cái rồi học tiếp nào']];const end=Date.now()+60000;const f=()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000)),m=M[Math.min(5,Math.floor((60-l)/10))];const o=$('#ov');if(o.classList.contains('hidden')&&bkT){clearInterval(bkT);bkT=null;return}o.innerHTML=`<div class="box brk"><div class="be">${m[0]}</div><h2>${m[1]}</h2><div class="bn">${l}</div><button class="btn big pri" data-closeov="1">Học tiếp ▶</button></div>`;o.classList.remove('hidden');if(!l){clearInterval(bkT);bkT=null;sfx('start')}};clearInterval(bkT);bkT=null;f();bkT=setInterval(f,1000)}
/* ================= NÚT CHUNG ================= */
document.addEventListener('click',e=>{const b=e.target.closest('[data-x2]');if(!b)return;const k=b.dataset.x2,s=secOf(S.sec),i=+b.dataset.i;
  if(k==='nav'){S.nav=!S.nav;save();renderTabs();return}
  if(k==='foc'||k==='fp'||k==='fn'){const c=S.foc[s.id]||0;if(k==='fn'&&c>=s.items.length-1){finish(s);return}S.foc[s.id]=k==='foc'?i:k==='fp'?Math.max(0,c-1):c+1;save();renderKeep();const t=$('.qs');if(t&&t.getBoundingClientRect().top<0)scrollTo(0,0);return}
  if(k==='fin'){finish(s);return}
  if(k==='one'){S.one=!S.one;save();renderAll();return}if(k==='onev'){S.one=!!i;save();renderKeep();return}
  if(k==='wait'){S.wait=i;save();renderKeep();return}if(k==='cpn'){S.copyN=i;save();renderKeep();return}
  if(k==='day'){S.openDay=i;save();renderKeep();const p=$('.dayp');if(p&&p.getBoundingClientRect().top>innerHeight*.7)p.scrollIntoView({block:'center',behavior:'smooth'});return}
  if(k==='redo'||k==='rebad'){UIFIN=null;D=null;s.items.forEach(it=>{if(k==='redo'||S.res[it.id]===0){delete S.ans[it.id];delete S.res[it.id];delete UI[it.id];delete SEEN[it.id]}});const j=s.items.findIndex(it=>S.res[it.id]==null);S.foc[s.id]=Math.max(0,j);if(k==='redo')delete S.done[s.id];save();renderAll();scrollTo(0,0);return}
  if(k==='brk'){openBreak();return}
  if(k==='miss'){openMiss();return}if(k==='missgo'){$('#ov').classList.add('hidden');delete S.st.miss;goSec('miss');return}
  if(k==='cp'){CP=null;openCopy(b.dataset.w);return}if(k==='cpok'){cpok();return}
  if(k==='es'){S.esOn[s.id]=!S.esOn[s.id];save();renderKeep();return}
  if(k==='keyon'||k==='keyoff'){S.keyOn=k==='keyon';renderAll();return}if(k==='print'){print()}});


/* ================= NGHE: audio gốc của sách ================= */
function lisHTML(s){const sh=!!(S.scriptOn||{})[s.id];const rt=S.rate||1;
  return `<div class="card lis"><div class="lrow"><span class="lt">🎧 Nghe</span><audio id="au" controls preload="metadata" src="${s.audio}"></audio>
<button class="btn sm" data-au="back">⏪ 5s</button>${[0.75,0.9,1,1.15].map(v=>`<button class="btn sm${rt===v?' pri':''}" data-au="rate" data-v="${v}">${v}×</button>`).join('')}<button class="btn sm gr${sh?' pri':''}" data-au="script">📜 ${sh?'Ẩn':'Hiện'} script (GV)</button></div>${sh?`<div class="script">${esc(s.script).replace(/\n/g,'<br>')}</div>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-au]');if(!b)return;const au=$('#au');const k=b.dataset.au;
  if(k==='back'&&au){au.currentTime=Math.max(0,au.currentTime-5)}
  else if(k==='rate'){S.rate=+b.dataset.v;if(au)au.playbackRate=S.rate;save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate;if(p)a2.play()}}
  else if(k==='script'){S.scriptOn=S.scriptOn||{};S.scriptOn[S.sec]=!S.scriptOn[S.sec];save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate||1;if(p)a2.play()}}});

/* ================= NHỚ TIẾN ĐỘ theo lớp: vị trí cuộn từng phần ================= */
let scT=null;addEventListener('scroll',()=>{clearTimeout(scT);scT=setTimeout(()=>{if(S.view!=='home')return;S.scr=S.scr||{};S.scr.home=Math.round(scrollY);S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},500)},{passive:true});
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
try{const c=document.getElementById('clsn');if(c)c.textContent=(MODE==='group'?'Lớp: ':'HS: ')+CLS}catch(e){}

/* ================= khởi động ================= */
S.round=S.round||[];S.by=S.by||{};S.scr=S.scr||{};S.last=S.last||{};for(const k in DEF)if(S[k]===undefined)S[k]=clone(DEF[k]);if(!SECS.some(x=>x.id===S.sec))S.sec=DAYS[0].st[0];if(!DAYS[S.day])S.day=0;S.view=S.view==='key'?'home':S.view;applyFS();updWho();renderAll();

/* ===== nối với Ms.Uyên (Pu) Classroom ===== */
if(MODE==='group'&&window.PU_ROSTER&&window.PU_ROSTER.length){S.cls=window.PU_ROSTER.slice();try{updWho();renderAll()}catch(e){}}
window.PU_GETSCORE=()=>{let dung=0,lam=0,tong=0;SECS.forEach(s=>s.items.forEach(it=>{tong++;if(S.res[it.id]!=null){lam++;if(S.res[it.id])dung++}}));for(const k in S.st){dung+=S.st[k].ok;lam+=S.st[k].n;tong+=S.st[k].n}
  return{dung,tong,chua:tong-lam,lop:MODE==='group'?Object.assign({},S.pts):null}};
}
