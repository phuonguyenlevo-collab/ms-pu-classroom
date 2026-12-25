{
/* ================= tiện ích ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=h=>String(h).replace(/<[^>]+>/g,'');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const L4='ABCD';
const ITEMS={};const QID=(sid,n)=>'q'+(sid+'_'+n).replace(/[^A-Za-z0-9_]/g,'_');SECS.forEach(s=>s.items.forEach(it=>{it.id=QID(s.id,it.n);ITEMS[it.id]={s,it}}));

/* ================= trạng thái + lưu ================= */
const MODE=window.PU_MODE==='group'?'group':'solo';const CLS=window.PU_CLASS||(MODE==='solo'?CLASS_DEFAULT[0]:'chung');const KEY='pu-'+LESSON.key+'-'+MODE+'-'+CLS;
const DEF={y:{},lsub:'vocab',hideM:false,fs:1.5,view:'learn',sec:SECS[0].id,ans:{},res:{},ov:{},by:{},cls:CLASS_DEFAULT.slice(),pts:{},calls:{},round:[],absent:{},cur:null,combo:0,snd:true,ul:true,tm:{dur:LESSON.min*60,left:LESSON.min*60,end:null,warned:false},upd:0};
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
  VOICE=en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|ryan|maisie/i.test(v.name))||en.find(v=>/Google UK English/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang))||en[0]||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
(async()=>{try{if(window.claude&&claude.use)TTS=await claude.use('tts')}catch(e){}})();
const AUDS=new Set(window.T_AUDIO||[]);let curA=null;
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
function speak(t){t=plain(t).replace(/…/g,' ').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/\s+/g,' ').trim();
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
  else if(t.matches('[data-x="opt"],[data-x="tf"]'))sfx('tap');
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
const VIEWS=[["learn","📚 Vocab · Word form · Grammar"],["fix","📝 Luyện tập & sửa bài"],["timer","⏰ Đồng hồ "+LESSON.min+"'"],["board","🏆 Điểm & DS lớp"]];
function secStat(s){let ok=0,chk=0;s.items.forEach(it=>{if(S.res[it.id]!=null){chk++;if(S.res[it.id])ok++}});return{ok,chk,tot:s.items.length}}
function renderTabs(){$('#tabs').innerHTML=VIEWS.map(([k,l])=>`<button class="tab${S.view===k?' on':''}" data-view="${k}">${l}</button>`).join('');
  $('#sub').innerHTML=S.view==='learn'?[['vocab','🖼️ Vocabulary (50 từ)'],['wf','🧩 Word forms'],['gram','📐 Grammar']].map(([k,l])=>`<button class="chip${S.lsub===k?' on':''}" data-lsub="${k}">${l}</button>`).join(''):S.view==='fix'?SECS.map(s=>{const st=secStat(s);return `<button class="chip${s.check?' ck':''}${S.sec===s.id?' on':''}${st.chk===st.tot?' done':''}" data-sec="${s.id}">${s.tag}. ${esc(s.title)}<i>${st.ok}/${st.tot}</i></button>`}).join(''):''}
function updWho(){const w=$('#who'),n=S.cur&&S.cls.includes(S.cur)?S.cur:null;if(n){w.classList.remove('empty');w.textContent=`🙋 ${n} · ${S.pts[n]||0}đ`}else{w.classList.add('empty');w.textContent='🙋 Chưa gọi ai'}}
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){S.view=v.dataset.view;save();renderAll();scrollTo(0,0);return}
  const c=e.target.closest('[data-sec]');if(c){S.sec=c.dataset.sec;save();renderAll();scrollTo(0,S.y['fix'+S.sec]||0);return}
  const l=e.target.closest('[data-lsub]');if(l){S.lsub=l.dataset.lsub;save();renderAll();scrollTo(0,S.y['learn'+S.lsub]||0)}});
function renderAll(){renderTabs();$('#app').innerHTML=S.view==='learn'?rLearn():S.view==='timer'?rTimer():S.view==='board'?rBoard():rFix();if(S.view==='timer')tickUI();if(S.view==='fix')SECS.find(s=>s.id===S.sec).items.forEach(it=>syncBlank(it.id))}
function renderKeep(){const y=scrollY;renderAll();scrollTo(0,y)}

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
let ARATE=1;const SCR={};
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
function rFix(){const s=SECS.find(x=>x.id===S.sec)||SECS[0];const st=secStat(s);const i=SECS.indexOf(s);
  let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1><span class="sc">✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}</span><p class="ins">${esc(s.ins)}</p>
<div class="ctl" style="flex-basis:100%"><button class="btn pri" data-x="chkall">✔ Check cả phần</button><button class="btn" data-x="reset">↺ Làm lại phần này</button><span style="flex:1"></span>${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}${i<SECS.length-1?`<button class="btn pri" data-x="go" data-d="1">${SECS[i+1].tag} ▶</button>`:''}</div></div>`;
  const qs=`<div class="qs">${s.items.map(it=>itemHTML(s,it)).join('')}</div>`;
  if(s.audio)h+=`<div class="card aud"><h3>🎧 Bài nghe <small>(nghe 2 lần)</small></h3><audio controls preload="metadata" src="${s.audio}"></audio><div class="arow"><button class="btn sm" data-x="aseek" data-d="-5">⏪ 5s</button><button class="btn sm" data-x="arate">🐢 Tốc độ ${ARATE}x</button><button class="btn sm gr" data-x="scr">${SCR[s.id]?'🙈 Ẩn script':'📜 Script (GV)'}</button></div>${SCR[s.id]?`<div class="passage scr">${s.script.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}</div>`;
  if(s.split&&s.passages){h+=`<div class="split"><aside class="card pane" data-pane="${s.id}">${s.passages.map(([t,p],pi)=>`<h3 class="pt">${esc(t)}</h3><div class="passage">${Array.isArray(p)?p.map((x,j)=>`<p><span data-ev="p${pi+1}${'abcdef'[j]}">${esc(x)}</span></p>`).join(''):p.split('\n\n').map(x=>`<p>${md(esc(x))}</p>`).join('')}</div>`).join('<hr class="psep">')}${vbox(s)}</aside>${qs}</div>`}
  else if(s.split){h+=`<div class="split"><aside class="card pane" data-pane="${s.id}">${s.bank?bankHTML(s):''}${s.img?`<img src="${s.img}" alt="${esc(s.imgAlt||'Dictionary entry')}">`:''}${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}${vbox(s)}</aside>${qs}</div>`}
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
  if(it.type==='input'){const inp=`<input class="inp ${it.wide?'wfull':'w1'}${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a!=null?a:(it.lead||''))}" placeholder="${it.wide?'Gõ câu trả lời của HS…':'…'}" ${done?'readonly':''}>`;
    if(it.q.includes('@@')&&!it.wide)stem=esc(it.q).replace('@@',inp)+(it.w?`<span class="hint">(${it.w})</span>`:'');
    else{stem=it.q.includes('@@')?esc(it.q).replace('@@','<b style="color:var(--red)">________</b>'):it.q;body=inp}}
  else stem=it.q||'';
  if(it.type==='mcq'){body=`<div class="opts">${it.o.map((o,i)=>{let c='';if(done){if(i===it.a)c=' right';else if(i===a)c=' wrong'}else if(i===a)c=' sel';const sh=U.m[i]||U.all;
    return `<div class="ow"><div class="orow"><button class="opt${c}" data-x="opt" data-i="${i}"><span class="L">${L4[i]}</span><span>${o}</span></button>${it.m?`<button class="mb" data-x="m" data-i="${i}">${sh?'ẩn':'show'}</button>`:''}</div>${it.m&&sh?`<div class="mn">${optMean(it,i)}</div>`:''}</div>`}).join('')}</div>`;
    if(it.img)stem+=`<img class="sgn" src="${it.img}" alt="Sign ${it.n}">`}
  else if(it.type==='tf')body=`<div class="tfb">${[true,false].map(v=>{let c='';if(done){if(v===it.a)c='right';else if(v===a)c='wrong'}else if(v===a)c='sel';return `<button class="${c}" data-x="tf" data-v="${v}">${v?'✔ True':'✘ False'}</button>`}).join('')}</div>`;
  const can=a!=null&&String(a).trim()!==''&&!(it.type==='input'&&it.lead&&String(a).trim()===it.lead);
  const by=S.by[id]?`<span class="ans-by">🙋 ${esc(S.by[id])}</span>`:'';
  const keyTxt=it.type==='mcq'?`${L4[it.a]}. ${plain(it.o[it.a])}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):(it.k||it.a).join('  ·  hoặc  ·  ');
  const ctl=`<div class="ctl">${done?(r?'<span class="res ok">✔ Đúng</span>':'<span class="res bad">✘ Chưa đúng</span>'):`<button class="btn pri" data-x="chk" ${can?'':'disabled'}>✔ Check</button>`}
${it.m?`<button class="btn sm" data-x="allm">${U.all?'🙈 Ẩn nghĩa':'👁 Nghĩa 4 đáp án'}</button>`:''}<button class="btn sm" data-x="key">${U.key||(done&&!r)?'🔑 Ẩn key':'🔑 Key'}</button>
${it.g?`<button class="btn sm" data-x="gp">📐 Mẫu</button>`:''}${it.ev?`<button class="btn sm" data-x="ev">📍 Dẫn chứng</button>`:''}
${it.type==='input'&&done&&!r?`<button class="btn sm gr" data-x="ovr">✔ GV chấm đúng</button>`:''}
<button class="ic" data-call="1" title="Random 1 bạn">🎲</button><button class="ic" data-choose="1" title="Chọn thẳng 1 bạn">👆</button>${a!=null||done?`<button class="ic" data-x="rs" title="Làm lại câu">↺</button>`:''}</div>`;
  const key=U.key||(done&&!r)?`<div class="keyb">🔑 <span class="en">${esc(keyTxt)}</span>${it.type==='input'?` <button class="spk" data-say="${esc(it.a[0])}">🔊</button>`:''}</div>`:'';
  const gp=U.gp&&it.g?`<div class="gp">📐 ${it.g}</div>`:'';
  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span><div class="stem">${stem}</div>${by}</div>${body}${ctl}${key}${gp}</div>`}
function norm(s){return String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/can't/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/centre/g,'center').replace(/colourful/g,'colorful').replace(/…|\.\.\./g,' ').replace(/apologis/g,'apologiz').replace(/\bany more\b/g,'anymore').replace(/[.,!?;:"()]/g,' ').replace(/\s+/g,' ').trim()}
function grade(it){const a=S.ans[it.id];if(it.type==='input')return it.a.map(norm).includes(norm(a));return a===it.a}
function doCheck(id,quiet){const {it}=ITEMS[id];const ok=!!grade(it);S.res[id]=ok?1:0;if(S.cur&&S.cls.includes(S.cur))S.by[id]=S.cur;
  if(!quiet){toast(ok);if(!ok){const q=document.getElementById(id);if(q){q.classList.add('shake');setTimeout(()=>q.classList.remove('shake'),500)}}}return ok}
function rerender(id){const R=ITEMS[id],el=document.getElementById(id);if(!R||!el)return;el.outerHTML=itemHTML(R.s,R.it);if(R.s.bank)refreshBank(R.s);syncBlank(id);renderTabs();const sc=$('.sech .sc');if(sc){const st=secStat(R.s);sc.textContent=`✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}`}}
function syncBlank(id){const R=ITEMS[id];const pane=document.querySelector(`[data-pane="${R.s.id}"]`);if(!pane)return;const b=pane.querySelector(`.blank[data-n="${R.it.n}"]`);if(!b)return;
  const a=S.ans[id],r=S.res[id];b.textContent=`(${R.it.n}) `+(a==null?'______':plain(R.it.o[a]));b.className='blank'+(r==null?'':r?' ok':' bad')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;const s=SECS.find(x=>x.id===S.sec);
  if(k==='aseek'||k==='arate'||k==='scr'){const au=$('.aud audio');if(k==='aseek'&&au)au.currentTime=Math.max(0,au.currentTime-5);else if(k==='arate'){ARATE=ARATE===1?0.85:ARATE===0.85?0.75:1;if(au)au.playbackRate=ARATE;b.textContent='🐢 Tốc độ '+ARATE+'x'}else{SCR[s.id]=!SCR[s.id];const t=au?au.currentTime:0,pl=au&&!au.paused;renderKeep();const a2=$('.aud audio');if(a2){a2.currentTime=t;a2.playbackRate=ARATE;if(pl)a2.play()}}return}
  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&String(a).trim()!==''&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});if(n){toast(ok/n>=.7,`${ok}/${n} câu đúng`,false);save();renderKeep()}return}
  if(k==='reset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa';return}s.items.forEach(it=>{delete S.ans[it.id];delete S.res[it.id];delete S.by[it.id];delete UI[it.id]});save();renderKeep();return}
  if(k==='go'){const i=SECS.indexOf(s)+(+b.dataset.d);S.sec=SECS[i].id;save();renderAll();scrollTo(0,0);return}
  if(k==='vtog'){const sx=SECS.find(x=>x.id===b.dataset.s);vOpen[sx.id]=!vIsOpen(sx);renderKeep();return}
  if(k==='radio'){const sec=SECS.find(x=>x.id===b.dataset.s);if(radio===sec.id){radio=null;if('speechSynthesis' in window)speechSynthesis.cancel();renderKeep()}else playRadio(sec);return}
  const q=b.closest('.q');if(!q)return;const id=q.id,{it}=ITEMS[id],U=ui(id),done=S.res[id]!=null;
  if(k==='opt'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}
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

/* ================= HỌC: VOCAB · WORD FORM · GRAMMAR ================= */
function rLearn(){
  if(S.lsub==='wf'){const WM=LEARN.wfm||{};const cell=(x,ci)=>x==='−'?'<span class="dash">–</span>':x.split(/\s*(·|≠)\s*/).map(w=>{if(w==='·'||w==='≠')return ` <i>${w}</i> `;const k=WM[w+'@'+ci]?w+'@'+ci:w,m=WM[k],disp=w.replace(/\s*\([^)]*[^\x00-\x7f][^)]*\)/,'');return `<span class="wfw${S.wfAll||WFO.has(k)?' on':''}" data-wk="${esc(k)}" data-say="${esc(w.replace(/\(.*?\)/g,'').trim())}">${esc(disp)}${m?`<em class="wfm">${esc(m)}</em>`:''}</span>`}).join('');
    return `<div class="card sech"><span class="tg">B</span><h1>Word forms · Họ từ</h1><p class="ins">Đọc theo hàng ngang: động từ → danh từ → người → tính từ → trạng từ. Bấm vào từ để nghe và hiện nghĩa (bấm lần nữa để ẩn). ≠ là từ trái nghĩa.</p><div class="ctl"><button class="btn${S.wfAll?' pri':''}" data-x2="wfall">${S.wfAll?'🙈 Ẩn hết nghĩa':'👁 Hiện hết nghĩa'}</button><a class="btn pri" href="../bat-coc/?b=g9u7" style="text-decoration:none">👻 Play: Word Form Kidnappers</a></div></div>
<div class="card wfc"><table class="wft"><tr><th>Word family</th><th>Verb</th><th>Noun (sự vật / việc)</th><th>Noun (người)</th><th>Adjective</th><th>Adverb</th></tr>${LEARN.fam.map((r,i)=>`<tr><td><b>${i+1}. ${esc(r[0])}</b></td>${r.slice(1).map((c,j)=>`<td>${cell(c,j+1)}</td>`).join('')}</tr>`).join('')}</table></div>`}
  if(S.lsub==='gram')return `<div class="card sech"><span class="tg">C</span><h1>Reported speech · Yes/No questions</h1><p class="ins">Câu tường thuật – câu hỏi Yes/No. Bấm 🔊 để nghe ví dụ.</p></div>
<div class="card gbox"><div class="fm">S + <span>asked (+ O) / wanted to know / wondered</span> + <span>if / whether</span> + S + V (lùi thì)</div>
<div class="gex"><button class="spk" data-say="Do you like hiking, Nam?">🔊</button> “Do you like hiking, Nam?” Lan asked. → <button class="spk" data-say="Lan asked Nam if he liked hiking.">🔊</button> <i>Lan asked Nam <b>if / whether he liked</b> hiking.</i></div>
<div class="gex"><button class="spk" data-say="Have you ever visited Ha Long Bay?">🔊</button> “Have you ever visited Ha Long Bay?” he asked me. → <button class="spk" data-say="He asked me whether I had ever visited Ha Long Bay.">🔊</button> <i>He asked me <b>whether I had ever visited</b> Ha Long Bay.</i></div>
<div class="g3"><table><tr><th colspan="2">1. Lùi thì</th></tr><tr><td>V(s/es) · am/is/are</td><td>V2/ed · was/were</td></tr><tr><td>am/is/are + V-ing</td><td>was/were + V-ing</td></tr><tr><td>have/has + V3</td><td>had + V3</td></tr><tr><td>V2/ed (did + V)</td><td>had + V3</td></tr><tr><td>was/were + V-ing</td><td>had been + V-ing</td></tr><tr><td>will · can · may · must</td><td>would · could · might · had to</td></tr><tr><td>am/is/are going to</td><td>was/were going to</td></tr></table>
<table><tr><th colspan="2">2. Đại từ & nơi chốn</th></tr><tr><td>I / we</td><td>theo người <b>nói</b></td></tr><tr><td>you</td><td>theo người <b>nghe</b></td></tr><tr><td>he / she / they</td><td>giữ nguyên</td></tr><tr><td>my / your / our</td><td>his / her / their…</td></tr><tr><td>this / these</td><td>that / those</td></tr><tr><td>here</td><td>there</td></tr></table>
<table><tr><th colspan="2">3. Thời gian</th></tr><tr><td>now</td><td>then</td></tr><tr><td>today / tonight</td><td>that day / that night</td></tr><tr><td>tomorrow</td><td>the following day</td></tr><tr><td>yesterday</td><td>the day before</td></tr><tr><td>next week</td><td>the following week</td></tr><tr><td>last week</td><td>the week before</td></tr><tr><td>… ago</td><td>… before</td></tr></table></div>
<ul class="gnote"><li>⚠️ Bỏ <b>do / does / did</b>, đưa về trật tự <b>S + V</b>, bỏ dấu “?”. <b>wanted to know / wondered</b> không có tân ngữ.</li><li>Chỉ dùng <b>WHETHER</b>: <i>whether or not</i> · sau giới từ · <i>whether to V</i>.</li><li><b>Không lùi thì</b> khi động từ tường thuật ở hiện tại (asks) hoặc nói sự thật khoa học (water boils at 100°C).</li></ul>
<p style="text-align:center;margin:1rem 0 0"><button class="btn pri" data-gofix="g1">📝 Luyện tập ngay: III.1 →</button></p></div>`;
  let n=0;return `<div class="card sech"><span class="tg">A</span><h1>Vocabulary · 50 từ</h1><p class="ins">Bấm thẻ để nghe từ + câu ví dụ. 📻 Radio đọc cả nhóm (từ đọc 2 lần). 🙈 Che nghĩa để HS đoán nghĩa.</p>
<div class="ctl" style="flex-basis:100%"><button class="btn${S.hideM?' pri':''}" data-x2="hidem">${S.hideM?'👁 Hiện nghĩa':'🙈 Che nghĩa tiếng Việt'}</button><button class="btn" data-x2="hidem2">${S.hideW?'👁 Hiện từ tiếng Anh':'🙈 Che từ tiếng Anh'}</button></div></div>
${LEARN.groups.map(g=>`<div class="card vgrp"><h3>${esc(g.en)} <small>${esc(g.vn)} · ${g.w.length} từ</small> <button class="btn sm gr" data-lradio="${g.id}">${LRAD===g.id?'⏹ Dừng':'📻 Radio'}</button></h3><div class="vcards${S.hideM?' hm':''}${S.hideW?' hw':''}">${g.w.map(x=>{n++;return `<div class="vcard" id="vc-${g.id}-${g.w.indexOf(x)}" data-vw="${esc(x.w)}" data-vex="${esc(x.ex)}"><span class="vn">${n}</span><img src="${x.img}" alt="" loading="lazy"><div class="vt"><b class="ew">${esc(x.w)}</b> <span class="pos">${esc(x.pos)}</span><div class="ipa">${esc(x.ipa)}</div><div class="m">${esc(x.m)}</div><div class="col">→ ${esc(x.col)}</div><div class="vex">“${esc(x.ex)}”</div></div></div>`}).join('')}</div></div>`).join('')}`}
let LRAD=null;const WFO=new Set();
async function lradio(id){const g=LEARN.groups.find(x=>x.id===id);LRAD=id;renderKeep();for(let i=0;i<g.w.length&&LRAD===id;i++){const el=$(`#vc-${id}-${i}`);if(el){el.classList.add('play');el.scrollIntoView({block:'nearest',behavior:'smooth'})}
  await speak(g.w[i].w);await new Promise(r=>setTimeout(r,600));if(LRAD!==id)break;await speak(g.w[i].w);await new Promise(r=>setTimeout(r,500));if(LRAD!==id)break;await speak(g.w[i].ex);await new Promise(r=>setTimeout(r,800));if(el)el.classList.remove('play')}
  if(LRAD===id){LRAD=null;if(S.view==='learn')renderKeep()}}
document.addEventListener('click',e=>{const r=e.target.closest('[data-lradio]');if(r){const id=r.dataset.lradio;if(LRAD===id){LRAD=null;try{if(curA)curA.pause();speechSynthesis.cancel()}catch(x){}renderKeep()}else lradio(id);return}
  const x2=e.target.closest('[data-x2]');if(x2){if(x2.dataset.x2==='wfall'){S.wfAll=!S.wfAll;if(!S.wfAll)WFO.clear()}else if(x2.dataset.x2==='hidem')S.hideM=!S.hideM;else S.hideW=!S.hideW;save();renderKeep();return}
  const gf=e.target.closest('[data-gofix]');if(gf){S.view='fix';S.sec=gf.dataset.gofix;save();renderAll();scrollTo(0,0);return}
  const v=e.target.closest('.vcard');if(v){v.classList.add('flip');setTimeout(()=>v.classList.remove('flip'),400);speak(v.dataset.vw).then(()=>new Promise(r=>setTimeout(r,350))).then(()=>speak(v.dataset.vex));return}
  const w=e.target.closest('.wfw[data-wk]');if(w){const k=w.dataset.wk;w.classList.toggle('on');w.classList.contains('on')?WFO.add(k):WFO.delete(k)}});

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
<div class="addrow" style="flex-basis:100%;margin:0"><input class="inp" id="newName" placeholder="Tên học sinh mới…" style="width:16rem"><button class="btn pri gr" data-pt="add">➕ Thêm HS</button><span style="flex:1"></span><button class="btn" data-pt="allpresent">✅ Cả lớp có mặt</button><button class="btn" data-pt="clear">↺ Xóa điểm</button><button class="btn" data-pt="default">↺ DS gốc</button></div></div>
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

/* ================= khởi động ================= */
S.round=S.round||[];S.by=S.by||{};S.y=S.y||{};applyFS();updWho();renderAll();
{const k=S.view==='learn'?'learn'+S.lsub:S.view==='fix'?'fix'+S.sec:'';if(k&&S.y[k])setTimeout(()=>scrollTo(0,S.y[k]),60);if(S.upd&&Object.keys(S.ans).length){setTimeout(()=>{const t=$('#toast');t.className='ok';t.innerHTML='<span class="em">📌</span>Tiếp tục bài đang học dở'+(MODE==='group'?' của '+esc(CLS):'')+'<small>Bấm 🏁 Kết thúc bài (góc dưới trái) khi học xong để xoá tiến độ</small>';void t.offsetWidth;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500)},400)}}
let scT=null;addEventListener('scroll',()=>{clearTimeout(scT);scT=setTimeout(()=>{const k=S.view==='learn'?'learn'+S.lsub:S.view==='fix'?'fix'+S.sec:'';if(!k)return;S.y[k]=Math.round(scrollY);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},400)},{passive:true});
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};

/* ===== nối với Ms.Uyên (Pu) Classroom ===== */
if(MODE==='group'&&window.PU_ROSTER&&window.PU_ROSTER.length){S.cls=window.PU_ROSTER.slice();try{updWho();renderAll()}catch(e){}}
window.PU_GETSCORE=()=>{let dung=0,lam=0,tong=0;SECS.forEach(s=>s.items.forEach(it=>{tong++;if(S.res[it.id]!=null){lam++;if(S.res[it.id])dung++}}));
  return{dung,tong,chua:tong-lam,lop:MODE==='group'?Object.assign({},S.pts):null}};
}
