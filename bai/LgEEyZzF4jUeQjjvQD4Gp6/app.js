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
const DEF={fs:1.5,view:'fix',sec:SECS[0].id,scr:{},last:{},hideM:false,hideW:false,ans:{},res:{},ov:{},by:{},cls:CLASS_DEFAULT.slice(),pts:{},calls:{},round:[],absent:{},cur:null,combo:0,snd:true,ul:true,tm:{dur:LESSON.min*60,left:LESSON.min*60,end:null,warned:false},upd:0};
const clone=o=>JSON.parse(JSON.stringify(o));
let S=clone(DEF);
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)S=Object.assign(S,r)}catch(e){}
let DB=null,writing=false,again=false,tmr=null;
const setSync=t=>{const el=$('#sync');el.textContent=t.slice(0,2).trim();el.title=t.slice(2).trim()};
function save(){S.upd=Date.now();if(MODE==='group'&&window.PU&&PU.saveRoster)PU.saveRoster(S.cls);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(push,1200)}
async function push(){if(!DB){setSync('💾 Đã lưu trên máy này');return}if(writing){again=true;return}writing=true;setSync('☁ Đang lưu…');
  try{await DB.set({s:JSON.stringify(S),upd:S.upd});setSync('☁ Đã lưu vào link')}catch(e){setSync('💾 Đã lưu trên máy · chưa đồng bộ')}
  writing=false;if(again){again=false;push()}}
(async()=>{try{if(!window.claude||!claude.use){setSync('💾 Lưu trên máy này');return}
  const db=await claude.use('db');if(!db){setSync('💾 Lưu trên máy này');return}
  const ref=db.doc('progress/'+LESSON.key);const t=setTimeout(()=>setSync('💾 Chưa kết nối được – vẫn lưu trên máy'),10000);
  const snap=await ref.get();clearTimeout(t);DB=ref;
  if(snap.exists){const d=snap.data();if(d&&d.s&&(d.upd||0)>(S.upd||0)){try{S=Object.assign(clone(DEF),JSON.parse(d.s));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}applyFS();updWho();renderAll()}catch(e){}}}
  setSync('☁ Đã đồng bộ với link')}catch(e){setSync('💾 Lưu trên máy này')}})();

/* ================= giọng đọc ================= */
let VOICE=null,TTS=null;
function pickVoice(){if(!('speechSynthesis' in window))return;const en=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  VOICE=en.find(v=>/natural|online/i.test(v.name)&&/aria|jenny|ava|emma|sonia|libby|michelle/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|maisie/i.test(v.name))||en.find(v=>/Google UK English/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang))||en[0]||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
(async()=>{try{if(window.claude&&claude.use)TTS=await claude.use('tts')}catch(e){}})();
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
const NON=[n=>`Ê ê nha ${n}!`,n=>`Rồi xong, bó tay ${n} :)))`,n=>`Huhuhu ${n} ơi`,n=>`Nào nào nào ${n}!`];
const OK0=["Số một luôn!","Quá đỉnh!","Dữ vậy chòi!","Quá là vuýp!","Dữ z shaoooo!"],NO0=["Ê ê ê!","Rồi xong, bó tay :)))","Huhuhu","Nào nào nào!"];
const OKE=["🥇","🤩","😎","✨","🔥"],NOE=["😳","🫠","😭","🙈"];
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
const VIEWS=[["timer","⏰ Đồng hồ "+LESSON.min+"'"],["fix","📝 Bài học"],["board","🏆 Điểm & DS lớp"]];
function secStat(s){let ok=0,chk=0;s.items.forEach(it=>{if(S.res[it.id]!=null){chk++;if(S.res[it.id])ok++}});return{ok,chk,tot:s.items.length}}
function renderTabs(){$('#tabs').innerHTML=VIEWS.map(([k,l])=>`<button class="tab${S.view===k?' on':''}" data-view="${k}">${l}</button>`).join('');
  const cs=SECS.find(x=>x.id===S.sec)||SECS[0];
  $('#sub').innerHTML=S.view==='fix'?`<div class="prow">${LESSON.parts.map(([p,l])=>{const ss=SECS.filter(x=>x.part===p);let ok=0,tot=0;ss.forEach(x=>{const st=secStat(x);ok+=st.ok;tot+=st.tot});return `<button class="chip pc${cs.part===p?' on':''}" data-part="${p}">${l}${tot?`<i>${ok}/${tot}</i>`:''}</button>`}).join('')}</div><div class="srow">${SECS.filter(x=>x.part===cs.part).map(s=>{const st=secStat(s);return `<button class="chip${S.sec===s.id?' on':''}${st.tot&&st.chk===st.tot?' done':''}" data-sec="${s.id}">${s.tag}. ${esc(s.title)}${st.tot?`<i>${st.ok}/${st.tot}</i>`:''}</button>`}).join('')}</div>`:''}
function updWho(){const w=$('#who'),n=S.cur&&S.cls.includes(S.cur)?S.cur:null;if(n){w.classList.remove('empty');w.textContent=`🙋 ${n} · ${S.pts[n]||0}đ`}else{w.classList.add('empty');w.textContent='🙋 Chưa gọi ai'}}
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){S.view=v.dataset.view;save();renderAll();scrollTo(0,0);return}
  const pp=e.target.closest('[data-part]');if(pp){const p=pp.dataset.part;goSec((S.last||{})[p]||SECS.find(x=>x.part===p).id);return}
  const c=e.target.closest('[data-sec]');if(c){goSec(c.dataset.sec)}});
function goSec(id){S.sec=id;const s=SECS.find(x=>x.id===id);S.last=S.last||{};S.last[s.part]=id;save();renderAll();scrollTo(0,(S.scr||{})[id]||0)}
function renderAll(){renderTabs();$('#app').innerHTML=S.view==='timer'?rTimer():S.view==='board'?rBoard():rFix();if(S.view==='timer')tickUI();if(S.view==='fix')SECS.find(s=>s.id===S.sec).items.forEach(it=>syncBlank(it.id));const au=$('#au');if(au){au.playbackRate=S.rate||1}}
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
function rFix(){const s=SECS.find(x=>x.id===S.sec)||SECS[0];if(s.learn)return rLearn(s);const st=secStat(s);const i=SECS.indexOf(s);
  let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1>${s.essay?'':`<span class="sc">✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}</span>`}<p class="ins">${esc(s.ins)}</p>
<div class="ctl" style="flex-basis:100%">${s.essay?'':`<button class="btn pri" data-x="chkall">✔ Check cả phần</button><button class="btn" data-x="reset">↺ Làm lại phần này</button>`}<span style="flex:1"></span>${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}${i<SECS.length-1?`<button class="btn pri" data-x="go" data-d="1">${SECS[i+1].tag} ▶</button>`:''}</div></div>`;
  if(s.audio)h+=lisHTML(s);
  const qs=`<div class="qs">${s.items.map(it=>itemHTML(s,it)).join('')}</div>`;
  if(s.essay)return h+essayHTML(s);
  if(s.split){h+=`<div class="split"><aside class="card pane" data-pane="${s.id}">${s.bank?bankHTML(s):''}${s.img?`<img src="${s.img}" alt="${esc(s.imgAlt||'Dictionary entry')}">`:''}${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}${s.panel?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="mpanel">${s.panel}</div>`:''}${vbox(s)}</aside>${qs}</div>`}
  else h+=vbox(s)+qs;
  return h}
function bankHTML(s){const used=s.items.map(it=>String(S.ans[it.id]||'').trim().toLowerCase());
  return `<div class="bank"><h3>🎁 Ô từ <small>bấm ô trống bên phải → bấm từ</small></h3><div class="bchips">${s.bank.map(w=>`<button class="bchip${used.includes(w.toLowerCase())?' used':''}" data-bw="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`}
let LASTQ=null;
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.x==='inp'){const q=t.closest('.q');if(q)LASTQ=q.id}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-bw]');if(!b)return;const s=SECS.find(x=>x.id===S.sec);if(!s||!s.bank)return;
  let id=LASTQ&&s.items.some(it=>it.id===LASTQ)&&S.res[LASTQ]==null?LASTQ:null;
  if(!id){const f=s.items.find(it=>S.res[it.id]==null&&!String(S.ans[it.id]||'').trim());id=f&&f.id}
  if(!id)return;S.ans[id]=b.dataset.bw;save();rerender(id);refreshBank(s);speak(b.dataset.bw);if(window.PU&&PU.sfx)PU.sfx('pick');else sfx('pick');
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
function rerender(id){const R=ITEMS[id],el=document.getElementById(id);if(!R||!el)return;el.outerHTML=itemHTML(R.s,R.it);if(R.s.bank)refreshBank(R.s);syncBlank(id);renderTabs();const sc=$('.sech .sc');if(sc){const st=secStat(R.s);sc.textContent=`✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}`}}
function syncBlank(id){const R=ITEMS[id];const pane=document.querySelector(`[data-pane="${R.s.id}"]`);if(!pane)return;const b=pane.querySelector(`.blank[data-n="${R.it.n}"]`);if(!b)return;
  const a=S.ans[id],r=S.res[id];b.textContent=`(${R.it.n}) `+(a==null?'______':plain(R.it.o[a]));b.className='blank'+(r==null?'':r?' ok':' bad')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;const s=SECS.find(x=>x.id===S.sec);
  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&(Array.isArray(a)?a.length:String(a).trim()!=='')&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});if(n){toast(ok/n>=.7,`${ok}/${n} câu đúng`,false);save();renderKeep()}return}
  if(k==='reset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa';return}s.items.forEach(it=>{delete S.ans[it.id];delete S.res[it.id];delete S.by[it.id];delete UI[it.id]});save();renderKeep();return}
  if(k==='go'){const i=SECS.indexOf(s)+(+b.dataset.d);goSec(SECS[i].id);return}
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
document.addEventListener('click',e=>{const b=e.target.closest('.blank');if(!b)return;const q=document.getElementById(QID(S.sec,b.dataset.n));if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.classList.remove('flash');void q.offsetWidth;q.classList.add('flash')}});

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

/* ================= PHẦN HỌC: từ vựng có hình · word form · ngữ pháp · phát âm ================= */
const sayBtn=t=>`<button class="spk" data-say="${esc(t)}" title="Nghe">🔊</button>`;
let vRadio=null;
function rLearn(s){const i=SECS.indexOf(s);
  let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1><div class="ctl">${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}${SECS[i+1]?`<button class="btn pri" data-x="go" data-d="1">${SECS[i+1].tag} ▶</button>`:''}</div></div>`;
  if(s.learn==='vocab'){
    h+=`<div class="card lbar"><button class="btn gr pri" data-lv="radio" data-g="-1">${vRadio==='all'?'⏹ Dừng Radio':'📻 Radio cả bài'}</button><button class="btn${S.hideM?' pri':''}" data-lv="hm">${S.hideM?'👁 Hiện nghĩa':'🙈 Che nghĩa'}</button><button class="btn${S.hideW?' pri':''}" data-lv="hw">${S.hideW?'👁 Hiện từ':'🙈 Che từ tiếng Anh'}</button><span class="lnote">Bấm thẻ để nghe · đang che thì bấm thẻ để mở</span></div>`;
    LEARN.vocab.forEach((g,gi)=>{h+=`<div class="vgrp"><h2>${g.ic} ${esc(g.en)} <small>${esc(g.vi)}</small> <button class="btn sm gr" data-lv="radio" data-g="${gi}">${vRadio===gi?'⏹ Dừng':'📻 Radio'}</button></h2><div class="vcards">${g.rows.map((r,ri)=>{const id=`vc-${gi}-${ri}`,op=OPENV[id];
      return `<div class="vcard${S.hideM&&!op?' hm':''}${S.hideW&&!op?' hw':''}" id="${id}" data-vc="${id}" data-w="${esc(r.say)}"><img src="img/${r.em}.svg" alt=""><div class="vt"><div class="w"><b>${esc(r.w)}</b> <span class="pos">${esc(r.pos)}</span></div><div class="ipa">${esc(r.ipa)}</div><div class="m">${esc(r.m)}</div><div class="ex">${esc(r.ex)} <button class="spk" data-say="${esc(r.ex)}">🔊</button></div></div></div>`}).join('')}</div></div>`})}
  else if(s.learn==='wf'){const CN=['Noun','Verb','Adjective','Adverb'];const st=secStat(s);
    h+=`<div class="card lbar"><span class="sc" style="font-weight:800;color:var(--green)">✔ ${st.ok}/${st.tot} câu đúng</span><button class="btn sm pri" data-x="chkall">✔ Check tất cả</button><button class="btn sm${S.wfAllM?' pri':''}" data-lv="wfm">🇻🇳 ${S.wfAllM?'Ẩn':'Hiện'} nghĩa tất cả</button>${CN.map((c,j)=>`<button class="btn sm${S.wfHide===j?' pri':''}" data-lv="wfh" data-j="${j}">🙈 ${c}</button>`).join('')}<span class="lnote">Bấm từ để nghe + xem nghĩa · làm 2 câu vận dụng ngay dưới mỗi họ từ</span></div>
<div class="wfs">${LEARN.wf.map((f,fi)=>`<section class="card wfam"><h2><span class="fno">${fi+1}</span>${esc(f.r)} <small>${esc(f.m)}</small></h2><div class="wfc">${f.c.map((c,j)=>`<div class="wfcol${S.wfHide===j&&!OPENV['wf'+fi+'-'+j]?' cov':''}" data-wfc="${fi}-${j}"><i class="ch c${j}">${CN[j]}</i>${c.length?c.map(x=>{const k=fi+'|'+j+'|'+x[0],on=S.wfAllM||OPENV['m'+k];return `<span class="wfi"><button class="wfw" data-say="${esc(x[0])}" data-wm="${esc(k)}">${x[2]?'<b class="neq">≠</b> ':''}${esc(x[0])}</button><span class="wm${on?' on':''}">${esc(x[1])}</span></span>`}).join(''):'<span class="dash">—</span>'}</div>`).join('')}</div><div class="qs">${s.items.slice(fi*2,fi*2+2).map(it=>itemHTML(s,it)).join('')}</div></section>`).join('')}</div>`}
  else if(s.learn==='gram'){
    h+=LEARN.gram.map(([t,f,rows,notes])=>`<div class="card gform"><h2>${t}</h2><div class="f">${f}</div></div>
<div class="grows">${rows.map(r=>`<div class="card grow"><div class="gl">${r[0]}</div><div class="gs">${r[1]}</div><div class="ge">${r[2]} ${sayBtn(plain(r[2]).replace(/ – /g,' '))}</div></div>`).join('')}</div>
<div class="card gnotes" style="margin-bottom:1.6rem"><h3>📌 Ghi nhớ nhanh</h3>${notes.map(n=>`<div>✔ ${n}</div>`).join('')}</div>`).join('')}
  else if(s.learn==='pron'){
    h+=`<div class="prc">${LEARN.pron.map(([p,d,ws,sp])=>`<div class="card pcard"><h2>${p}</h2><p>${d}</p><p>✍️ Hay viết là: <b>${sp.map(x=>'-'+x+'-').join(' · ')}</b></p><div class="pw">${ws.map(w=>`<button class="wfw big" data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`).join('')}</div>
<div class="card pcard"><h2>👂 Nghe & phân biệt</h2><div class="pw">${LEARN.pairs.map(([a,b])=>`<span class="pair"><button class="wfw big" data-say="${a}">${a}</button> /aɪ/ – <button class="wfw big" data-say="${b}">${b}</button> /eɪ/</span>`).join('')}</div></div>`}
  return h}
/* ================= VIẾT ĐOẠN VĂN: gợi ý + khung câu + bài mẫu ẩn ================= */
function essayHTML(s){const E=s.essay,t=S.essay||'',n=(t.match(/[A-Za-z0-9'’-]+/g)||[]).length;
  return `<div class="split"><aside class="card pane" data-pane="${s.id}"><h3 class="pt">Gợi ý</h3><ul>${E.hints.map(x=>`<li>${x}</li>`).join('')}</ul><h3 class="pt">Khung câu</h3>${E.frame.map(x=>`<p class="mt">👉 ${x}</p>`).join('')}</aside>
<div class="qs"><div class="q"><textarea class="inp esa" id="esa" placeholder="Viết đoạn văn ở đây…" spellcheck="false">${esc(t)}</textarea><div class="ctl"><b id="esn">${n} từ</b><span style="flex:1"></span><button class="btn${S.esOn?' pri':''}" data-es="1">🔑 ${S.esOn?'Ẩn':'Hiện'} bài mẫu</button></div></div>
${S.esOn?`<div class="q"><h3 style="margin:.1rem 0 .4rem;color:var(--green)">Bài mẫu <button class="spk" data-say="${esc(E.model)}">🔊</button></h3><div class="passage">${esc(E.model)}</div><p class="lnote">${esc(E.vi)}</p></div>`:''}</div></div>`}
document.addEventListener('input',e=>{if(e.target.id!=='esa')return;S.essay=e.target.value;save();$('#esn').textContent=(S.essay.match(/[A-Za-z0-9'’-]+/g)||[]).length+' từ'});
document.addEventListener('click',e=>{if(e.target.closest('[data-es]')){S.esOn=!S.esOn;save();renderKeep()}});
const OPENV={};
async function vocabRadio(gi){const groups=gi<0?LEARN.vocab.map((g,i)=>i):[gi];vRadio=gi<0?'all':gi;renderKeep();const me=vRadio;
  for(const g of groups){for(let r=0;r<LEARN.vocab[g].rows.length;r++){if(vRadio!==me)return;const el=$(`#vc-${g}-${r}`);if(el){el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'})}
    const w=LEARN.vocab[g].rows[r].say;await speak(w);await new Promise(x=>setTimeout(x,600));if(vRadio!==me)return;await speak(w);await new Promise(x=>setTimeout(x,750));if(el)el.classList.remove('play')}}
  if(vRadio===me){vRadio=null;renderKeep()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(b){const k=b.dataset.lv;
    if(k==='radio'){const g=+b.dataset.g;if(vRadio!==null&&(vRadio===g||(g<0&&vRadio==='all'))){vRadio=null;try{speechSynthesis.cancel()}catch(x){}renderKeep()}else vocabRadio(g);return}
    if(k==='hm'){S.hideM=!S.hideM;for(const x in OPENV)delete OPENV[x]}if(k==='hw'){S.hideW=!S.hideW;for(const x in OPENV)delete OPENV[x]}
    if(k==='wfm'){S.wfAllM=!S.wfAllM;for(const x in OPENV)if(x[0]==='m')delete OPENV[x]}
    if(k==='wfh'){const j=+b.dataset.j;S.wfHide=S.wfHide===j?-1:j;for(const x in OPENV)delete OPENV[x]}
    save();renderKeep();return}
  const c=e.target.closest('[data-vc]');if(c&&!e.target.closest('.spk')){const id=c.dataset.vc;if((S.hideM||S.hideW)&&!OPENV[id]){OPENV[id]=1;c.classList.remove('hm','hw');sfx('flip')}speak(c.dataset.w);return}
  const wm=e.target.closest('[data-wm]');if(wm&&!wm.closest('.cov')){const k='m'+wm.dataset.wm,el=wm.parentNode.querySelector('.wm');if(el){OPENV[k]=!OPENV[k];el.classList.toggle('on',S.wfAllM||!!OPENV[k])}}
  const w=e.target.closest('[data-wfc]');if(w&&w.classList.contains('cov')){OPENV['wf'+w.dataset.wfc]=1;w.classList.remove('cov');sfx('flip')}});

/* ================= NGHE: audio gốc của sách ================= */
function lisHTML(s){const sh=!!(S.scriptOn||{})[s.id];const rt=S.rate||1;
  return `<div class="card lis"><div class="lrow"><span class="lt">🎧 Audio</span><audio id="au" controls preload="metadata" src="${s.audio}"></audio>
<button class="btn sm" data-au="back">⏪ 5s</button>${[0.75,0.9,1,1.15].map(v=>`<button class="btn sm${rt===v?' pri':''}" data-au="rate" data-v="${v}">${v}×</button>`).join('')}<button class="btn sm gr${sh?' pri':''}" data-au="script">📜 ${sh?'Ẩn':'Hiện'} script (GV)</button></div>${sh?`<div class="script">${esc(s.script).replace(/\n/g,'<br>')}</div>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-au]');if(!b)return;const au=$('#au');const k=b.dataset.au;
  if(k==='back'&&au){au.currentTime=Math.max(0,au.currentTime-5)}
  else if(k==='rate'){S.rate=+b.dataset.v;if(au)au.playbackRate=S.rate;save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate;if(p)a2.play()}}
  else if(k==='script'){S.scriptOn=S.scriptOn||{};S.scriptOn[S.sec]=!S.scriptOn[S.sec];save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate||1;if(p)a2.play()}}});

/* ================= NHỚ TIẾN ĐỘ theo lớp: vị trí cuộn từng phần ================= */
let scT=null;addEventListener('scroll',()=>{clearTimeout(scT);scT=setTimeout(()=>{if(S.view!=='fix')return;S.scr=S.scr||{};S.scr[S.sec]=Math.round(scrollY);S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},500)},{passive:true});
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
try{const c=document.getElementById('clsn');if(c)c.textContent=(MODE==='group'?'Lớp: ':'HS: ')+CLS}catch(e){}

/* ================= khởi động ================= */
S.round=S.round||[];S.by=S.by||{};S.scr=S.scr||{};S.last=S.last||{};if(!SECS.some(x=>x.id===S.sec))S.sec=SECS[0].id;applyFS();updWho();renderAll();setTimeout(()=>scrollTo(0,S.scr[S.sec]||0),80);

/* ===== nối với Ms.Uyên (Pu) Classroom ===== */
if(MODE==='group'&&window.PU_ROSTER&&window.PU_ROSTER.length){S.cls=window.PU_ROSTER.slice();try{updWho();renderAll()}catch(e){}}
window.PU_GETSCORE=()=>{let dung=0,lam=0,tong=0;SECS.forEach(s=>s.items.forEach(it=>{tong++;if(S.res[it.id]!=null){lam++;if(S.res[it.id])dung++}}));
  return{dung,tong,chua:tong-lam,lop:MODE==='group'?Object.assign({},S.pts):null}};
}
