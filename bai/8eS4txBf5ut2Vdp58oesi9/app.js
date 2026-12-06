{
/* ================= tiện ích ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=h=>String(h).replace(/<[^>]+>/g,'');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const L4='ABCD';
const ITEMS={};SECS.forEach(s=>s.items.forEach(it=>{it.id='q'+it.n;ITEMS[it.id]={s,it}}));

/* ================= trạng thái + lưu ================= */
const BASE='pu-g9-gs9-chk1-t2';
const ROSTERS={group:CLASS_DEFAULT,solo:[SOLO_NAME]};
const DEF={fs:1.5,view:'timer',sec:'s1',ans:{},res:{},ov:{},by:{},cls:[],pts:{},calls:{},round:[],absent:{},cur:null,combo:0,snd:true,ul:true,tm:{dur:2100,left:2100,end:null,warned:false},upd:0};
const clone=o=>JSON.parse(JSON.stringify(o));
let MODE=null;try{MODE=localStorage.getItem(BASE+'-mode')}catch(e){}
const FIRST=MODE!=='solo'&&MODE!=='group';if(FIRST)MODE='group';
let KEY,S;
const mkDef=m=>{const d=clone(DEF);d.cls=ROSTERS[m].slice();if(m==='solo')d.cur=SOLO_NAME;return d};
function fixSolo(){if(MODE==='solo'){if(!S.cls.includes(SOLO_NAME))S.cls.unshift(SOLO_NAME);if(!S.cur)S.cur=SOLO_NAME}}
function loadMode(m){MODE=m;KEY=BASE+'-'+m;S=mkDef(m);try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)S=Object.assign(S,r)}catch(e){}fixSolo()}
loadMode(MODE);
const clsName=()=>MODE==='solo'?SOLO_NAME:'lớp 9';
let DBROOT=null,DB=null,writing=false,again=false,tmr=null;
const setSync=t=>{const el=$('#sync');el.textContent=t.slice(0,2).trim();el.title=t.slice(2).trim()};
function save(){S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(push,1200)}
async function push(){if(!DB){setSync('💾 Đã lưu trên máy này');return}if(writing){again=true;return}writing=true;setSync('☁ Đang lưu…');
  try{await DB.set({s:JSON.stringify(S),upd:S.upd});setSync('☁ Đã lưu vào link')}catch(e){setSync('💾 Đã lưu trên máy · chưa đồng bộ')}
  writing=false;if(again){again=false;push()}}
async function connectDB(){if(!DBROOT)return;const m=MODE;try{
  const ref=DBROOT.doc('progress/g9t2_'+m);const t=setTimeout(()=>setSync('💾 Chưa kết nối được – vẫn lưu trên máy'),10000);
  const snap=await ref.get();clearTimeout(t);if(m!==MODE)return;DB=ref;
  if(snap.exists){const d=snap.data();if(d&&d.s&&(d.upd||0)>(S.upd||0)){try{S=Object.assign(mkDef(m),JSON.parse(d.s));fixSolo();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}applyFS();updWho();renderAll()}catch(e){}}}
  setSync('☁ Đã đồng bộ với link')}catch(e){setSync('💾 Lưu trên máy này')}}
(async()=>{try{if(!window.claude||!claude.use){setSync('💾 Lưu trên máy này');return}
  const db=await claude.use('db');if(!db){setSync('💾 Lưu trên máy này');return}
  DBROOT=db;await connectDB()}catch(e){setSync('💾 Lưu trên máy này')}})();

/* ================= giọng đọc ================= */
let VOICE=null,TTS=null;
function pickVoice(){if(!('speechSynthesis' in window))return;const en=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  VOICE=en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|ryan|maisie/i.test(v.name))||en.find(v=>/Google UK English/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang))||en[0]||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
(async()=>{try{if(window.claude&&claude.use)TTS=await claude.use('tts')}catch(e){}})();
function speak(t){t=plain(t).replace(/…/g,' ').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something');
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
function sleigh(t0,d){for(let t=0;t<d;t+=.12){noise(t0+t,.07,.11,9000,6500);if(Math.random()<.5)bell(2637+Math.random()*400,t0+t+.03,.025)}}
function ho(t0,f,d){d=d||.24;const o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+t0;o.type='sawtooth';o.frequency.setValueAtTime(f*1.15,t);o.frequency.exponentialRampToValueAtTime(f*.85,t+d);
  lp.type='lowpass';lp.frequency.value=650;lp.Q.value=6;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.32,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(lp).connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)}

const rn=n=>Math.floor(Math.random()*n);
function chimes(t0,n){for(let i=0;i<n;i++)bell([1568,1760,2093,2349,2637,3136,3520][i%7],t0+i*.045,.06)}
function sfx(k){if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  if(k==='ok'){/* ĐÚNG: 6 đoạn nhạc Noel ngẫu nhiên + 3 kiểu đuôi lấp lánh */
    const q=.13,v=rn(6);
    const M=[[[659,0],[659,1],[659,2.2],[659,3.4],[659,4.4],[659,5.6]], /* Jingle Bells */
      [[587,0],[784,1],[784,1.6],[880,2.2],[784,2.8],[740,3.4],[659,4],[659,5]], /* We Wish You a Merry Christmas */
      [[784,0],[698,1.4],[659,2],[587,2.6],[523,3.2],[587,4.2],[659,4.8],[523,5.4]], /* Deck the Halls */
      [[1047,0],[988,1.5],[880,2],[784,3],[698,4],[659,5],[587,6],[523,7]], /* Joy to the World */
      [[587,0],[784,1],[784,1.75],[784,2],[880,3],[988,4],[988,4.75],[988,5]], /* O Christmas Tree */
      [[523,0],[659,1],[784,2],[1047,3],[784,4],[1047,5.2]]][v]; /* kèn chiến thắng Noel */
    if(v%2===0)sleigh(0,1.1);else chimes(0,6);
    M.forEach(([f,b])=>{tone(f,b*q,.28,'triangle',.2);bell(f*2,b*q,.07)});
    const e=M[M.length-1][1]*q+.15,t=rn(3);
    if(t===0){bell(2093,e,.13);bell(2637,e+.12,.1)}else if(t===1)chimes(e,8);else{sleigh(e,.5);bell(3136,e+.2,.1)}}
  else if(k==='bad'){/* SAI: 5 kiểu "toang" mùa Noel */
    const v=rn(5);
    if(v===0){ho(0,150);ho(.3,138);ho(.6,120,.5);tone(392,1.05,.5,'triangle',.12,262);bell(330,1.1,.1);noise(1.08,.15,.25,300,120)} /* ông già Noel cười Ho ho ho */
    else if(v===1){[[392,370],[370,349],[349,330]].forEach(([a,b],i)=>tone(a,i*.32,.3,'sawtooth',.09,b));tone(330,.96,.75,'sawtooth',.1,247);noise(0,.5,.04,7000,5000)} /* kèn buồn wah wah wah */
    else if(v===2){tone(988,0,.9,'sine',.16,196);[1319,988,659,494].forEach((f,i)=>bell(f,.2+i*.22,.08));noise(1.05,.2,.25,260,90)} /* người tuyết tan chảy */
    else if(v===3){[[659,0],[659,.3],[630,.62],[590,1],[520,1.5],[440,2.1]].forEach(([f,t])=>{tone(f,t,.3,'triangle',.13,f*.97);bell(f*2*.97,t,.05)})} /* hộp nhạc Jingle Bells hết dây cót */
    else{noise(0,.35,.2,500,150);tone(220,.05,.35,'sine',.22,90);ho(.45,135,.35);bell(262,.5,.09)}} /* tuyết rơi trúng đầu "bịch" */
  else if(k==='combo'){/* COMBO: 2 bài đầy đủ hơn */
    const q=.15;sleigh(0,2.6);let m;
    if(rn(2)===0){const E=659,G=784,C=523,D=587;m=[[E,0],[E,1],[E,2],[E,4],[E,5],[E,6],[E,8],[G,9],[C,10],[D,11],[E,12]]}
    else m=[[587,0],[784,1],[784,1.5],[880,2],[784,2.5],[740,3],[659,4],[659,5],[587,6],[587,6.5],[659,7],[880,8],[740,9],[784,10.5]];
    m.forEach(([f,b])=>{tone(f,b*q,.3,'triangle',.2);bell(f*2,b*q,.07)});const e=m[m.length-1][1]*q;
    [1568,2093,2637,3136].forEach((f,i)=>bell(f,e+.2+i*.08,.12))}
  else if(k==='sel'){/* CHỌN đáp án: 5 kiểu tiếng chuông Noel nhỏ */
    const v=rn(5),P=[1568,1760,2093,2349,2637,3136];
    if(v===0){bell(P[rn(6)],0,.12);bell(P[rn(6)],.07,.08)}
    else if(v===1)sleigh(0,.25);
    else if(v===2){[1568,2093,2637].forEach((f,i)=>bell(f,i*.05,.09))}
    else if(v===3){tone(420,0,.08,'sine',.2,950);bell(2093,.06,.1)}
    else{tone(1319,0,.12,'triangle',.12);bell(2637,.04,.08);noise(0,.06,.06,8000,6000)}}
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
  else if(t.matches('[data-x="opt"],[data-x="tf"]'))sfx('sel');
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
const VIEWS=[["timer","⏰ Đồng hồ 35'"],["fix","📝 Sửa bài"],["board","🏆 Điểm & DS lớp"]];
function secStat(s){let ok=0,chk=0;s.items.forEach(it=>{if(S.res[it.id]!=null){chk++;if(S.res[it.id])ok++}});return{ok,chk,tot:s.items.length}}
function renderTabs(){$('#tabs').innerHTML=VIEWS.map(([k,l])=>`<button class="tab${S.view===k?' on':''}" data-view="${k}">${l}</button>`).join('');
  $('#sub').innerHTML=S.view==='fix'?SECS.map(s=>{const st=secStat(s);return `<button class="chip${S.sec===s.id?' on':''}${st.chk===st.tot?' done':''}" data-sec="${s.id}">${s.tag}. ${esc(s.title)}<i>${st.ok}/${st.tot}</i></button>`}).join(''):''}
function updWho(){const w=$('#who'),n=S.cur&&S.cls.includes(S.cur)?S.cur:null;if(n){w.classList.remove('empty');w.textContent=`🙋 ${n} · ${S.pts[n]||0}đ`}else{w.classList.add('empty');w.textContent='🙋 Chưa gọi ai'}}
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){S.view=v.dataset.view;save();renderAll();scrollTo(0,0);return}
  const c=e.target.closest('[data-sec]');if(c){S.sec=c.dataset.sec;save();renderAll();scrollTo(0,0)}});
function renderAll(){renderTabs();$('#app').innerHTML=S.view==='timer'?rTimer():S.view==='board'?rBoard():rFix();if(S.view==='timer')tickUI();if(S.view==='fix')SECS.find(s=>s.id===S.sec).items.forEach(it=>syncBlank(it.id))}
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
<div style="position:relative"><h1 class="xmas">Merry Test-mas, ${esc(clsName())}! 🎅</h1><div class="sub">Tiếng Anh 9 · Cuối kì 1 · Test 02 · 40 câu · mỗi phút trôi qua là cây thông sáng thêm 1 bóng đèn ✨</div>
<div class="digits" id="dg">35:00</div><div class="cane"><i id="cn" style="width:0"></i></div><div class="sleigh"><span id="sl" style="left:0%">🛷🎅</span></div>
<div class="cbtns"><button class="cb main" data-cb="go" id="goBtn">▶ Bắt đầu</button><button class="cb" data-cb="reset">↺ Đặt lại 35'</button><button class="cb" data-cb="minus">− 1 phút</button><button class="cb" data-cb="plus">+ 1 phút</button><button class="cb" data-cb="fix">📝 Hết giờ → Sửa bài</button></div>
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
  else if(k==='reset'){S.tm={dur:2100,left:2100,end:null,warned:false};sfx('whoosh')}
  else if(k==='plus'||k==='minus'){const d=k==='plus'?60:-60;const l=Math.max(0,leftNow()+d);if(T.end)T.end=Date.now()+l*1000;else T.left=l;T.dur=Math.max(T.dur,l);if(l>300)T.warned=false;sfx('tap')}
  else if(k==='fix'){S.view='fix';save();renderAll();scrollTo(0,0);sfx('whoosh');return}
  save();tickUI()});

/* ================= SỬA BÀI ================= */
const UI={};const ui=id=>UI[id]||(UI[id]={m:{},all:false,key:false,gp:false});
let vOpen={};
function md(p){return p.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(m,d,k)=>`<span class="vw" data-k="${esc((k||d).toLowerCase())}" data-d="${esc(d)}">${d}</span>`).replace(/\{(\d+)\}/g,(m,n)=>`<button class="blank" data-n="${n}">(${n}) ______</button>`)}
function vbox(s){if(!s.voc.length&&!s.gram.length)return '';const open=vOpen[s.id]!==false;
  return `<div class="card vbox"><h3>📚 Vocab${s.gram.length?' & mẫu cần nhớ':''} <button class="btn sm gr" data-x="radio" data-s="${s.id}">${radio===s.id?'⏹ Dừng':'📻 Radio'}</button><button class="btn sm" data-x="vtog" data-s="${s.id}">${open?'🙈 Thu gọn':'👁 Mở'}</button></h3>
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
  if(s.split){h+=`<div class="split"><aside class="card pane" data-pane="${s.id}">${s.img?`<img src="${s.img}" alt="${esc(s.imgAlt||'Dictionary entry')}">`:''}${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}${vbox(s)}</aside>${qs}</div>`}
  else h+=vbox(s)+qs;
  return h}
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
  const keyTxt=it.type==='mcq'?`${L4[it.a]}. ${plain(it.o[it.a])}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):it.a.join(' / ');
  const ctl=`<div class="ctl">${done?(r?'<span class="res ok">✔ Đúng</span>':'<span class="res bad">✘ Chưa đúng</span>'):`<button class="btn pri" data-x="chk" ${can?'':'disabled'}>✔ Check</button>`}
${it.m?`<button class="btn sm" data-x="allm">${U.all?'🙈 Ẩn nghĩa':'👁 Nghĩa 4 đáp án'}</button>`:''}<button class="btn sm" data-x="key">${U.key||(done&&!r)?'🔑 Ẩn key':'🔑 Key'}</button>
${it.g?`<button class="btn sm" data-x="gp">📐 Mẫu</button>`:''}${it.ev?`<button class="btn sm" data-x="ev">📍 Dẫn chứng</button>`:''}
${it.type==='input'&&done&&!r?`<button class="btn sm gr" data-x="ovr">✔ GV chấm đúng</button>`:''}
<button class="ic" data-call="1" title="Random 1 bạn">🎲</button><button class="ic" data-choose="1" title="Chọn thẳng 1 bạn">👆</button>${a!=null||done?`<button class="ic" data-x="rs" title="Làm lại câu">↺</button>`:''}</div>`;
  const key=U.key||(done&&!r)?`<div class="keyb">🔑 <span class="en">${esc(keyTxt)}</span>${it.type==='input'?` <button class="spk" data-say="${esc(it.a[0])}">🔊</button>`:''}</div>`:'';
  const gp=U.gp&&it.g?`<div class="gp">📐 ${it.g}</div>`:'';
  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span><div class="stem">${stem}</div>${by}</div>${body}${ctl}${key}${gp}</div>`}
function norm(s){return String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/can't/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/centre/g,'center').replace(/[.,!?;:"()]/g,' ').replace(/\s+/g,' ').trim()}
function grade(it){const a=S.ans[it.id];if(it.type==='input')return it.a.map(norm).includes(norm(a));return a===it.a}
function doCheck(id,quiet){const {it}=ITEMS[id];const ok=!!grade(it);S.res[id]=ok?1:0;if(S.cur&&S.cls.includes(S.cur))S.by[id]=S.cur;
  if(!quiet){toast(ok);if(!ok){const q=document.getElementById(id);if(q){q.classList.add('shake');setTimeout(()=>q.classList.remove('shake'),500)}}}return ok}
function rerender(id){const R=ITEMS[id],el=document.getElementById(id);if(!R||!el)return;el.outerHTML=itemHTML(R.s,R.it);syncBlank(id);renderTabs();const sc=$('.sech .sc');if(sc){const st=secStat(R.s);sc.textContent=`✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}`}}
function syncBlank(id){const R=ITEMS[id];const pane=document.querySelector(`[data-pane="${R.s.id}"]`);if(!pane)return;const b=pane.querySelector(`.blank[data-n="${R.it.n}"]`);if(!b)return;
  const a=S.ans[id],r=S.res[id];b.textContent=`(${R.it.n}) `+(a==null?'______':plain(R.it.o[a]));b.className='blank'+(r==null?'':r?' ok':' bad')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;const s=SECS.find(x=>x.id===S.sec);
  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&String(a).trim()!==''&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});if(n){toast(ok/n>=.7,`${ok}/${n} câu đúng`,false);save();renderKeep()}return}
  if(k==='reset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa';return}s.items.forEach(it=>{delete S.ans[it.id];delete S.res[it.id];delete S.by[it.id];delete UI[it.id]});save();renderKeep();return}
  if(k==='go'){const i=SECS.indexOf(s)+(+b.dataset.d);S.sec=SECS[i].id;save();renderAll();scrollTo(0,0);return}
  if(k==='vtog'){vOpen[b.dataset.s]=vOpen[b.dataset.s]===false;renderKeep();return}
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
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.x!=='inp')return;const q=t.closest('.q');S.ans[q.id]=t.value;save();const c=q.querySelector('[data-x="chk"]');if(c){const it=ITEMS[q.id].it;c.disabled=!t.value.trim()||t.value.trim()===it.lead}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.x==='inp'){const q=e.target.closest('.q');const c=q&&q.querySelector('[data-x="chk"]');if(c&&!c.disabled){doCheck(q.id);save();rerender(q.id)}}});
document.addEventListener('click',e=>{const b=e.target.closest('.blank');if(!b)return;const q=document.getElementById('q'+b.dataset.n);if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.classList.remove('flash');void q.offsetWidth;q.classList.add('flash')}});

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

/* ================= BẢNG GHI CHÚ ================= */
const NOTE_PENS=[['#FFFFFF','Trắng'],['#FFE066','Vàng'],['#FF9AA2','Hồng'],['#9ED8FF','Xanh'],['#B8F2B0','Lá']];
function cleanHTML(h){const t=document.createElement('template');t.innerHTML=String(h||'');const ok=['B','STRONG','I','EM','U','BR','DIV','P','SPAN','FONT','MARK','UL','OL','LI'];
  (function walk(n){[...n.childNodes].forEach(c=>{if(c.nodeType===1){if(!ok.includes(c.tagName)){c.replaceWith(document.createTextNode(c.textContent));return}
    [...c.attributes].forEach(a=>{if(!['style','color'].includes(a.name)||/url|expression|javascript/i.test(a.value))c.removeAttribute(a.name)});walk(c)}else if(c.nodeType!==3)c.remove()})})(t.content);return t.innerHTML}
function noteInit(){if(!Array.isArray(S.notes)||!S.notes.length)S.notes=[''];if(!(S.np>=0&&S.np<S.notes.length))S.np=0;S.nfs=S.nfs||44}
function noteRender(){noteInit();const b=$('#nb');
  b.querySelector('.npages').innerHTML=S.notes.map((_,i)=>`<button class="npg${i===S.np?' on':''}" data-np="${i}">Trang ${i+1}</button>`).join('')+`<button class="npg add" data-nact="addp" title="Thêm trang">＋</button>`;
  const ed=$('#nbEd');ed.innerHTML=cleanHTML(S.notes[S.np]);ed.style.fontSize=S.nfs+'px';$('#nbSz').textContent=S.nfs+'px'}
function noteSave(){noteInit();S.notes[S.np]=cleanHTML($('#nbEd').innerHTML);save()}
function noteOpen(){$('#nb').classList.remove('hidden');noteRender();sfx('popin');setTimeout(()=>{const ed=$('#nbEd');ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r)},60)}
function noteClose(){noteSave();$('#nb').classList.add('hidden');sfx('whoosh')}
$('#noteBtn').onclick=()=>$('#nb').classList.contains('hidden')?noteOpen():noteClose();
$('#nbEd').addEventListener('input',()=>{clearTimeout(noteSave.t);noteSave.t=setTimeout(noteSave,500)});
$('#nb').addEventListener('mousedown',e=>{if(e.target.closest('[data-pen],[data-cmd]'))e.preventDefault()});
$('#nb').addEventListener('click',e=>{const t=e.target.closest('[data-pen],[data-cmd],[data-np],[data-nact]');if(!t)return;const ed=$('#nbEd');
  if(t.dataset.pen){ed.focus();document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,t.dataset.pen)}
  else if(t.dataset.cmd==='hl'){ed.focus();document.execCommand('styleWithCSS',false,true);document.execCommand('hiliteColor',false,'rgba(255,224,102,.35)')}
  else if(t.dataset.cmd){ed.focus();document.execCommand(t.dataset.cmd,false,null)}
  else if(t.dataset.np){noteSave();S.np=+t.dataset.np;noteRender();save()}
  else{const k=t.dataset.nact;
    if(k==='addp'){noteSave();S.notes.push('');S.np=S.notes.length-1;noteRender();save();ed.focus()}
    else if(k==='szm'||k==='szp'){S.nfs=Math.max(24,Math.min(96,S.nfs+(k==='szp'?4:-4)));ed.style.fontSize=S.nfs+'px';$('#nbSz').textContent=S.nfs+'px';save()}
    else if(k==='clear'){if(t.dataset.sure){ed.innerHTML='';noteSave();delete t.dataset.sure;t.textContent='🧽 Xóa trang';sfx('whoosh')}else{t.dataset.sure='1';t.textContent='Bấm lần nữa để xóa';setTimeout(()=>{if(t.dataset.sure){delete t.dataset.sure;t.textContent='🧽 Xóa trang'}},2500)}}
    else if(k==='delp'){if(S.notes.length<2)return;if(t.dataset.sure){S.notes.splice(S.np,1);S.np=Math.max(0,S.np-1);delete t.dataset.sure;noteRender();save()}else{t.dataset.sure='1';t.textContent='Bấm lần nữa';setTimeout(()=>{if(t.dataset.sure){delete t.dataset.sure;t.textContent='🗑 Bỏ trang'}},2500)}}
    else if(k==='close')noteClose()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#nb').classList.contains('hidden'))noteClose()});

/* ================= CHỌN LỚP ================= */
function updMode(){const b=$('#modeBtn');if(b)b.textContent=MODE==='solo'?'👩‍🎓 Quỳnh Anh':'👥 Lớp 9'}
function openMode(){$('#ov').innerHTML=`<div class="box"><h2>🎄 Hôm nay sửa bài lớp nào?</h2><p style="margin:4px 0 0;color:var(--mute)">Điểm, lượt gọi tên và bài làm được lưu riêng cho từng lớp.</p>
<div class="modes"><button class="mode${MODE==='solo'?' on':''}" data-mode="solo"><span>👩‍🎓</span><b>Quỳnh Anh</b><small>Học 1 mình · câu nào cũng gọi thẳng tên em</small></button>
<button class="mode${MODE==='group'?' on':''}" data-mode="group"><span>👥</span><b>Lớp 9 (đông)</b><small>${ROSTERS.group.length} học sinh · 🎲 random chia đều cả lớp</small></button></div></div>`;$('#ov').classList.remove('hidden');sfx('pick')}
function setMode(m){clearTimeout(tmr);if(DB)push();try{localStorage.setItem(BASE+'-mode',m)}catch(e){}if(m===MODE){$('#ov').classList.add('hidden');return}
  if(!$('#nb').classList.contains('hidden')){noteSave();$('#nb').classList.add('hidden')}DB=null;loadMode(m);applyFS();updWho();updMode();renderAll();scrollTo(0,0);setSync('⏳ Đang mở…');if(DBROOT)connectDB();else setSync('💾 Lưu trên máy này')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b){$('#ov').classList.add('hidden');setMode(b.dataset.mode);sfx('whoosh')}});
$('#modeBtn').onclick=openMode;updMode();

/* ================= ĐIỂM & DANH SÁCH LỚP ================= */
function rBoard(){const list=S.cls.map(n=>({n,p:S.pts[n]||0,c:S.calls[n]||0})).sort((x,y)=>y.p-x.p||x.n.localeCompare(y.n,'vi'));const top=list.length&&list[0].p>0?list[0].p:-1;
  return `<div class="card sech"><span class="tg">🏆</span><h1>Điểm & danh sách ${MODE==='solo'?'lớp 1 bạn':'lớp 9'}</h1><span class="sc">${present().length}/${S.cls.length} bạn có mặt</span>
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
  else if(k==='default'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa';return}S.cls=ROSTERS[MODE].slice();S.absent={};fixSolo();sfx('whoosh')}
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
S.round=S.round||[];S.by=S.by||{};applyFS();updWho();renderAll();if(FIRST)setTimeout(openMode,300);
}
