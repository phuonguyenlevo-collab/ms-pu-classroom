{
/* ================= tiện ích ================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=h=>String(h).replace(/<[^>]+>/g,'');
const L4='ABCD';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];

/* ================= trạng thái + lưu ================= */
const PUM=window.PU_MODE==='group'?'group':'solo';const KEY='pu-unit6-g7-v1-'+PUM+(PUM==='solo'?'-'+CLASS_DEFAULT[0]:'');
const DEF={fs:1.5,sec:'vocab',ex:1,ans:{},res:{},ov:{},cls:CLASS_DEFAULT.slice(),pts:{},calls:{},cur:null,combo:0,called:[],absent:{},noRep:true,wrong:{},g1:null,vc:null,lc:{},snd:true,ul:true,upd:0};
let S=JSON.parse(JSON.stringify(DEF));
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)S=Object.assign(S,r)}catch(e){}
let DB=null,writing=false,again=false,tmr=null;
const setSync=t=>{const el=$('#sync');el.textContent=t.slice(0,2).trim();el.title=t.slice(2).trim()};
function save(){S.upd=Date.now();if(PUM==='group'&&window.PU&&PU.saveRoster)PU.saveRoster(S.cls);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(push,1200)}
async function push(){if(!DB){setSync('💾 Đã lưu trên máy này');return}if(writing){again=true;return}writing=true;setSync('☁ Đang lưu…');
  try{await DB.set({s:JSON.stringify(S),upd:S.upd});setSync('☁ Đã lưu vào link')}catch(e){setSync(e&&e.code==='invalid_argument'?'💾 Chỉ lưu trên máy (chế độ xem)':'💾 Đã lưu trên máy · chưa đồng bộ')}
  writing=false;if(again){again=false;push()}}
(async()=>{try{if(!window.claude||!claude.use){setSync('💾 Lưu trên máy này');return}
  const db=await claude.use('db');if(!db){setSync('💾 Lưu trên máy này');return}
  const ref=db.doc('progress/unit6');const t=setTimeout(()=>setSync('💾 Chưa kết nối được – vẫn lưu trên máy'),10000);
  const snap=await ref.get();clearTimeout(t);DB=ref;
  if(snap.exists){const d=snap.data();if(d&&d.s&&(d.upd||0)>(S.upd||0)){try{S=Object.assign(JSON.parse(JSON.stringify(DEF)),JSON.parse(d.s));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}applyFS();updWho();renderAll()}catch(e){}}}
  setSync('☁ Đã đồng bộ với link')}catch(e){setSync('💾 Lưu trên máy này')}})();

/* ================= từ điển ================= */
const DICT={};
VOCAB.forEach(v=>{const k=v[0].toLowerCase();DICT[k]=[v[2],v[1],v[3]]});
DICT.lab=["/læb/","n","phòng thí nghiệm"];DICT.laboratory=["/ləˈbɒrətri/","n","phòng thí nghiệm"];
Object.assign(DICT,V);
WF.forEach(f=>f[1].forEach(w=>{if(!DICT[w[0]])DICT[w[0]]=["",w[1],w[2]]}));
EX.filter(e=>e.id<=2).forEach(e=>e.groups[0].items.forEach(it=>it.o.forEach((o,i)=>{const w=plain(o).toLowerCase();if(!DICT[w])DICT[w]=[it.p[i],'',it.m[i]]})));
function look(t){let k=plain(t).toLowerCase().trim().replace(/[.!?]+$/,'');if(DICT[k])return[k,DICT[k]];
  for(const x of[k.replace(/ies$/,'y'),k.replace(/es$/,''),k.replace(/s$/,'')])if(DICT[x])return[x,DICT[x]];return null}
const ITEMS={};EX.forEach(ex=>ex.groups.forEach((g,gi)=>g.items.forEach(it=>{if(g.opts&&!it.o){it.o=g.opts;it.m=g.optm;it.ltr=1}it.id=`q-${ex.id}-${it.n}`;ITEMS[it.id]={ex,g,gi,it}})));

/* ================= giọng đọc ================= */
let voices=[],VOICE=null,TTS=null;
function pickVoice(){if(!('speechSynthesis' in window))return;voices=speechSynthesis.getVoices();const en=voices.filter(v=>/^en/i.test(v.lang));
  VOICE=en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|ryan|maisie/i.test(v.name))||en.find(v=>/Google UK English/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang))||en.find(v=>/natural|online/i.test(v.name))||en[0]||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
(async()=>{try{if(window.claude&&claude.use)TTS=await claude.use('tts')}catch(e){}})();
function speak(t){t=plain(t).replace(/\(([^)]*)\)/g,', $1').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/…/g,' ');
  return new Promise(res=>{if('speechSynthesis' in window&&VOICE){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=VOICE;u.lang=VOICE.lang;u.rate=.88;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}
    else if(TTS){TTS.speak(t,{language:'en'}).then(res,res)}else res()})}

/* ================= âm thanh + toast ================= */
let AC=null;
function tone(f,t0,d,type,vol,f2){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)}
function noise(t0,d,vol,from,to){const n=AC.sampleRate*d,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+t0;s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(AC.destination);s.start(t)}
function sfx(k){if(!S.snd)return;if(window.PU&&PU.sfx&&(k==='ok'||k==='bad')){PU.sfx(k==='ok'?'ok':'no');return}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  if(k==='ok'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.32,'triangle',.22));tone(1568,.32,.45,'sine',.12)}
  else if(k==='bad'){tone(233,0,.3,'sawtooth',.13,190);tone(220,.32,.3,'sawtooth',.13,175);tone(207,.64,.6,'sawtooth',.14,120)}
  else if(k==='tick')tone(1100,0,.04,'square',.05);
  else if(k==='win'){[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.065,.32,'triangle',.2));noise(.35,.5,.12,6000,2000)}
  else if(k==='combo'){[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,i*.07,.25,'square',.08));tone(2093,.6,.6,'sine',.12)}
  else if(k==='pop'){tone(660,0,.1,'sine',.18);tone(990,.05,.12,'sine',.12)}
  else if(k==='flip'){tone(520,0,.07,'triangle',.14,900);tone(1040,.06,.12,'sine',.1)}
  else if(k==='tap'){tone(1500,0,.05,'sine',.09,1200)}
  else if(k==='whoosh'){noise(0,.28,.18,400,3500)}
  else if(k==='drum'){[0,.09,.18,.27,.36,.45].forEach(t=>noise(t,.07,.12,300,120))}
  else if(k==='coin'){tone(988,0,.08,'square',.1);tone(1319,.08,.3,'square',.1)}}catch(e){}}
const beep=ok=>sfx(ok?'ok':'bad');
const OK=[["Dữ vậy chòi!","😎"],["Số một luôn!","🥇"],["Quá là vuýp!","✨"],["Dữ z shaoooo!","🔥"]];
const NO=[["Ê ê ê!","😳"],["Rồi xong :)))","🫠"],["Huhuhu","😭"],["Nào nào nào!","🙈"]];
let tt=null;
/* toast(ok, phụ đề, cộng điểm cho bạn đang trả lời?) */
function toast(ok,sub,award=true){const p=rnd(ok?OK:NO),el=$('#toast');const nm=award?S.cur:null;let sb=sub||'';
  if(award){if(ok){S.combo=(S.combo||0)+1;if(nm){S.pts[nm]=(S.pts[nm]||0)+1;sb=(sb?sb+' · ':'')+`+1 điểm cho ${nm} 🎉`}}else{S.combo=0;if(nm)sb=(sb?sb+' · ':'')+`${nm} ơi, xem lại nhé!`}
    if(ok&&S.combo>=3)sb=`🔥 Combo x${S.combo}! `+sb;updWho();save()}
  el.className=ok?'ok':'bad';el.innerHTML=`<span class="em">${p[1]}</span>${p[0]}${sb?`<small>${esc(sb)}</small>`:''}`;
  void el.offsetWidth;el.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('show'),1700);
  if(ok&&award&&S.combo>=3&&S.combo%3===0){sfx('combo');rain(70)}else{sfx(ok?'ok':'bad');if(ok)confetti()}}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#F4A261','#2E9E5B','#2F6FB0','#FFD166','#D9682B'];
  for(let i=0;i<22;i++){const c=document.createElement('i');c.className='cf';c.style.background=cs[i%5];document.body.appendChild(c);const a=Math.random()*Math.PI*2,d=120+Math.random()*220;
    c.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+80}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=()=>c.remove()}}
function rain(n){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#F4A261','#D9682B','#2E9E5B','#2F6FB0','#E9B949','#7B4FB8'];
  for(let i=0;i<n;i++){const c=document.createElement('i');c.className='rain';c.style.left=Math.random()*100+'vw';c.style.background=rnd(cs);c.style.animationDelay=Math.random()*.4+'s';c.style.animationDuration=(1.2+Math.random())+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),2700)}}
/* hiệu ứng âm thanh cho mọi nút */
document.addEventListener('click',e=>{const t=e.target.closest('button,.vw,.blank,.slot');if(!t||t.disabled)return;
  if(t.matches('[data-say],[data-r],[data-x="chk"],[data-x="checkall"],[data-g="ans"],[data-c="ans"],[data-p],#callBtn,#who,[data-call],[data-x="ovr"],[data-b2]'))return;
  if(t.matches('[data-tab],#sub .chip,[data-x="prev"],[data-x="next"]'))sfx('whoosh');
  else if(t.matches('[data-x="opt"],[data-x="tf"],[data-x="pk"],[data-x="tok"],[data-x="untok"]'))sfx('tap');
  else if(t.matches('[data-v="m"],[data-v="f"],[data-w],[data-g="rule"],[data-g="tr"],[data-x="m"],[data-x="allm"],[data-x="exp"],[data-x="trs"],[data-x="ev"],[data-x="trn"],.vw,.blank,[data-v="all"]'))sfx('flip');
  else if(t.matches('[data-g="next"],[data-c="next"],[data-c="new"],[data-g="restart"]'))sfx('pop');
  else sfx('tap')},true);

/* ================= cỡ chữ, header ================= */
function applyFS(){document.documentElement.style.setProperty('--fs',S.fs);$('#fsv').textContent=Math.round(S.fs*100)+'%';document.body.classList.toggle('nou',!S.ul);$('#ulBtn').classList.toggle('off',!S.ul);$('#sndBtn').textContent=S.snd?'🔔':'🔕'}
$('#fsm').onclick=()=>{S.fs=Math.max(1.25,+(S.fs-.05).toFixed(2));applyFS();save()};
$('#fsp').onclick=()=>{S.fs=Math.min(2,+(S.fs+.05).toFixed(2));applyFS();save()};
$('#ulBtn').onclick=()=>{S.ul=!S.ul;applyFS();save()};
$('#sndBtn').onclick=()=>{S.snd=!S.snd;applyFS();save()};
new ResizeObserver(()=>document.documentElement.style.setProperty('--top',$('#hd').offsetHeight+'px')).observe($('#hd'));

const TABS=[["vocab","📚 Từ vựng"],["wf","🔁 Word form"],["gram","⏰ Ngữ pháp"],["ex","📝 Bài tập"],["listen","🎧 Nghe"],["vc","🧩 Vocab Check"],["board","🏆 Bảng điểm"]];
function exStat(ex){let tot=0,chk=0,ok=0;ex.groups.forEach(g=>g.items.forEach(it=>{tot++;if(S.res[it.id]!=null){chk++;if(S.res[it.id])ok++}}));return{tot,chk,ok}}
function renderTabs(){$('#tabs').innerHTML=TABS.map(([k,l])=>`<button class="tab${S.sec===k?' on':''}" data-tab="${k}">${l}</button>`).join('');
  let sub='';if(S.sec==='ex'||S.sec==='listen'){const list=EX.filter(e=>S.sec==='ex'?e.id<=21:e.id>=22);let lastTag='';
    sub=list.map(e=>{const s=exStat(e);const cls=s.chk===s.tot?'done':s.chk?'part':'';const tag=e.tag!==lastTag?`<span class="glbl">${e.tag}</span>`:'';lastTag=e.tag;
      return `${tag}<button class="chip ${cls}${S.ex===e.id?' on':''}" data-ex="${e.id}">Ex ${e.id}<i>${s.ok}/${s.tot}</i></button>`}).join('')}
  $('#sub').innerHTML=sub;const on=$('#sub .chip.on');if(on){const r=$('#sub');r.scrollLeft=on.offsetLeft-r.clientWidth/2+on.offsetWidth/2}}

/* ================= điều hướng ================= */
document.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){S.sec=t.dataset.tab;if(S.sec==='listen'&&S.ex<22)S.ex=22;if(S.sec==='ex'&&S.ex>21)S.ex=1;save();renderAll();scrollTo(0,0);return}
  const c=e.target.closest('#sub [data-ex]');if(c){S.ex=+c.dataset.ex;save();renderAll();scrollTo(0,0)}});
function renderAll(){renderTabs();const f={vocab:rVocab,wf:rWF,gram:rGram,ex:rEx,listen:rEx,vc:rVC,board:rBoard}[S.sec]||rVocab;$('#app').innerHTML=f();afterRender()}
function afterRender(){$$('audio').forEach(bindAudio);if(S.sec==='ex'||S.sec==='listen')$$('.q').forEach(q=>syncBlank(q.id))}

/* ================= 1. TỪ VỰNG ================= */
let vOpen={},vFam={},vAll=false,vOnlyWF=false,radioOn=false;
function rVocab(){return `<div class="sec-h"><h1>📚 Vocabulary · <span>Unit 6</span></h1><p>Nghĩa đang ẩn để cô hỏi học sinh trước · bấm 🔊 để nghe · thẻ có nhãn <b>WORD FORM</b> là từ có họ từ cần bổ sung.</p></div>
<div class="bar"><button class="btn pri" data-v="quick">🎯 Hỏi nhanh (từ + bạn ngẫu nhiên)</button><button class="btn" data-v="radio">${radioOn?'⏹ Dừng radio':'📻 Radio từ vựng'}</button><button class="btn" data-v="all">${vAll?'🙈 Ẩn hết nghĩa':'👁 Hiện hết nghĩa'}</button><button class="btn" data-v="onlywf">${vOnlyWF?'📚 Hiện tất cả từ':'🔁 Chỉ từ có word form'}</button></div>
<div class="vgrid">${VOCAB.map((v,i)=>vOnlyWF&&!v[4]?'':vCard(v,i)).join('')}</div>`}
function vCard(v,i){const open=vAll||vOpen[i];return `<div class="card vc" id="v${i}"><div class="top"><span class="no">${i+1}</span><span class="pos">${v[1]}</span>${v[4]?'<span class="wfb">WORD FORM</span>':''}</div>
<div class="w">${esc(v[0])}</div><div class="ipa">${v[2]}</div>
<div class="acts"><button class="ic" data-say="${esc(v[0])}" title="Nghe">🔊</button><button class="btn sm" data-v="m" data-i="${i}">${open?'🙈 Ẩn nghĩa':'👁 Nghĩa'}</button>${v[4]?`<button class="btn sm" data-v="f" data-i="${i}">🔁 Họ từ</button>`:''}<button class="ic" data-call="Nghĩa của từ: ${esc(v[0])}" title="Gọi HS">🎲</button></div>
${open?`<div class="vm">${esc(v[3])}${v[5]?`<span class="col">🔗 ${esc(v[5])}</span>`:''}</div>`:''}
${v[4]&&vFam[i]===1?`<div class="fam">🤔 Từ này có họ từ! Hỏi HS: <b>danh từ / tính từ / động từ</b> của nó là gì? <button class="btn sm" data-v="f" data-i="${i}">Hiện đáp án</button></div>`:''}
${v[4]&&vFam[i]===2?`<div class="fam">🔁 ${esc(v[4])}</div>`:''}</div>`}
async function vRadio(){radioOn=true;renderAll();for(let i=0;i<VOCAB.length&&radioOn;i++){const el=$('#v'+i);if(!el)continue;el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'});
  await speak(VOCAB[i][0]);await new Promise(r=>setTimeout(r,700));if(!radioOn)break;await speak(VOCAB[i][0]);await new Promise(r=>setTimeout(r,900));el.classList.remove('play')}
  radioOn=false;if(S.sec==='vocab')renderAll()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const k=b.dataset.v,i=+b.dataset.i;
  if(k==='m'){vOpen[i]=!vOpen[i];$('#v'+i).outerHTML=vCard(VOCAB[i],i)}
  else if(k==='f'){vFam[i]=((vFam[i]||0)+1)%3;$('#v'+i).outerHTML=vCard(VOCAB[i],i)}
  else if(k==='all'){vAll=!vAll;vOpen={};renderAll()}
  else if(k==='onlywf'){vOnlyWF=!vOnlyWF;renderAll()}
  else if(k==='radio'){if(radioOn){radioOn=false;if('speechSynthesis' in window)speechSynthesis.cancel();renderAll()}else vRadio()}
  else if(k==='quick'){const pool=VOCAB.map((v,j)=>j).filter(j=>!vOpen[j]&&!vAll&&$('#v'+j));const j=pool.length?rnd(pool):Math.floor(Math.random()*VOCAB.length);
    $$('.vc.focus').forEach(x=>x.classList.remove('focus'));const el=$('#v'+j);if(el){el.classList.add('focus');el.scrollIntoView({block:'center',behavior:'smooth'})}sfx('flip');speak(VOCAB[j][0]);openPicker('Nghĩa của từ: '+VOCAB[j][0]+' ?')}});

/* ================= 2. WORD FORM ================= */
let wfOpen={};
function rWF(){return `<div class="sec-h"><h1>🔁 Word form · <span>Họ từ</span></h1><p>Cho HS nhìn <b>loại từ + nghĩa</b> rồi đoán từ, sau đó cô bấm vào ô để hiện từ và nghe phát âm. Các họ có ★ là từ xuất hiện trong bài tập Exercise 8.</p></div>
<div class="bar"><button class="btn" data-w="all">👁 Hiện tất cả</button><button class="btn" data-w="none">🙈 Ẩn tất cả</button></div>
<div class="wfg">${WF.map((f,i)=>`<div class="card wfc"><h3>${esc(f[0])}<button class="ic" data-call="Word form: ${esc(f[0].replace(' ★',''))}" title="Gọi HS">🎲</button></h3>
${f[1].map((w,j)=>{const sh=j===0||wfOpen[i+'-'+j];return `<div class="wfr"><span class="pos" style="justify-self:start">${w[1]}</span><div><button class="slot${sh?' shown':''}" data-w="s" data-k="${i}-${j}">${sh?esc(w[0])+' 🔊':'❓ ……'}</button> <span class="vi">${esc(w[2])}</span></div></div>`}).join('')}</div>`).join('')}</div>
<p class="note">💡 Mẹo làm bài: sau <b>a/an/the, tính từ sở hữu, giới từ</b> → danh từ · trước <b>danh từ</b> → tính từ · bổ nghĩa <b>động từ</b> → trạng từ · sau <b>be</b> → tính từ.</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const k=b.dataset.w;
  if(k==='s'){const key=b.dataset.k,[i,j]=key.split('-').map(Number);if(!wfOpen[key]&&j>0){wfOpen[key]=1;renderAll()}speak(WF[i][1][j][0])}
  else if(k==='all'){WF.forEach((f,i)=>f[1].forEach((w,j)=>wfOpen[i+'-'+j]=1));renderAll()}else if(k==='none'){wfOpen={};renderAll()}});

/* ================= 3. NGỮ PHÁP & GAME ================= */
let ruleOpen={},trOpen={};
function rGram(){const T=['t-in','t-on','t-at'];
  return `<div class="sec-h"><h1>⏰ Giới từ <span>IN · ON · AT</span></h1><p>Đừng học thuộc lòng! Với mỗi trường hợp, cô 🎲 gọi một bạn <b>đặt thử 1 câu</b>, rồi bấm 👀 để so với ví dụ mẫu. Càng xuống dưới, phạm vi càng nhỏ, càng chính xác.</p></div>
<div class="pyr">${PYR.map((t,ti)=>`<div class="tier ${T[ti]}"><h3>${t[0]}<small>${t[1]}</small></h3><div class="cols">
${[['⏰ Thời gian',t[2]],['📍 Nơi chốn',t[3]]].map(([h,rs],ci)=>`<div><div class="colh">${h}</div>${rs.map((r,ri)=>{const k=ti+'-'+ci+'-'+ri;return `<div class="rule"><span class="rt">${t[0]} + ${esc(r[0])}</span><button class="ic" data-call="Đặt câu: ${t[0]} + ${esc(r[0])}" title="Gọi HS đặt câu">🎲</button><button class="btn sm" data-g="rule" data-k="${k}">${ruleOpen[k]?'🙈':'👀 Ví dụ'}</button>${ruleOpen[k]?`<span class="ex">${esc(r[1])}</span>`:''}</div>`}).join('')}</div>`).join('')}
</div></div>`).join('')}</div>
<h2 class="sub">🎮 Game 1 · Nhanh tay chọn IN / ON / AT / ∅</h2><p class="note">Cả lớp giơ tay chọn, cô bấm đáp án. ∅ = không dùng giới từ. Có nhiều câu bẫy lắm nha!</p>${g1HTML()}
<h2 class="sub">🗣 Game 2 · Dịch câu – soi bẫy</h2><p class="note">Các câu đi theo <b>cặp</b> để HS thấy sự khác nhau. Gọi HS dịch miệng sang tiếng Anh rồi mới bấm 👀.</p>
<div class="trl">${G2.map((g,i)=>`<div class="card trc"><span class="pair">Cặp ${Math.floor(i/2)+1}</span><div class="vn">🇻🇳 ${esc(g[0])}</div>
${trOpen[i]?`<div class="en">🇬🇧 ${g[1]}</div><div class="tip">💡 ${esc(g[2])}</div>`:''}
<div class="acts"><button class="ic" data-call="Dịch câu: ${esc(g[0])}" title="Gọi HS">🎲</button><button class="btn sm${trOpen[i]?'':' pri'}" data-g="tr" data-i="${i}">${trOpen[i]?'🙈 Ẩn':'👀 Đáp án'}</button>${trOpen[i]?`<button class="ic" data-say="${esc(plain(g[1]).replace('∅',''))}">🔊</button>`:''}</div></div>`).join('')}</div>`}
function g1New(){S.g1={order:shuffle(G1.map((g,i)=>i)),i:0,ok:0,streak:0,best:0,ans:null}}
function g1HTML(){if(!S.g1)g1New();const G=S.g1;if(G.i>=G.order.length)return `<div class="card game"><div class="gq">🏁 Xong! Đúng <b style="color:var(--ok)">${G.ok}/${G.order.length}</b></div><div class="gstat"><span>Chuỗi dài nhất: <b>${G.best} 🔥</b></span></div><p><button class="btn pri" data-g="restart">🔀 Chơi lại</button></p></div>`;
  const g=G1[G.order[G.i]],a=G.ans;const lab={in:'IN',on:'ON',at:'AT','-':'∅'};
  return `<div class="card game" id="g1"><div class="gstat"><span>Câu <b>${G.i+1}/${G.order.length}</b></span><span>Đúng <b>${G.ok}</b></span><span>Chuỗi <b>${G.streak} 🔥</b></span></div>
<div class="gq">${esc(g[0]).replace('___','<u>&nbsp;___&nbsp;</u>')}</div>
<div class="gbtns">${['in','on','at','-'].map(k=>`<button class="gb${a!=null?(k===g[1]?' right':k===a?' wrong':''):''}" data-g="ans" data-k="${k}" ${a!=null?'disabled':''}>${lab[k]}</button>`).join('')}</div>
<div class="gexp">${a!=null?(a===g[1]?'✅ ':'❌ ')+esc(g[2]):''}</div>
<div class="bar" style="justify-content:center"><button class="ic" data-call="Game giới từ: ${esc(g[0])}" title="Gọi HS">🎲</button>${a!=null?`<button class="btn pri" data-g="next">Câu tiếp ➜</button>`:''}<button class="btn sm" data-g="restart">🔀 Chơi lại từ đầu</button></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;
  if(k==='rule'){ruleOpen[b.dataset.k]=!ruleOpen[b.dataset.k];renderKeep()}
  else if(k==='tr'){trOpen[b.dataset.i]=!trOpen[b.dataset.i];renderKeep()}
  else if(k==='ans'){const G=S.g1,g=G1[G.order[G.i]];G.ans=b.dataset.k;const ok=G.ans===g[1];if(ok){G.ok++;G.streak++;G.best=Math.max(G.best,G.streak)}else G.streak=0;toast(ok,ok?(G.streak>=3?`Chuỗi ${G.streak} 🔥`:''):g[2]);save();$('#g1').outerHTML=g1HTML()}
  else if(k==='next'){S.g1.i++;S.g1.ans=null;save();const el=$('#g1');if(el)el.outerHTML=g1HTML();else renderKeep()}
  else if(k==='restart'){g1New();save();renderKeep()}});
function renderKeep(){const y=scrollY;renderAll();scrollTo(0,y)}

/* ================= 4. BÀI TẬP ================= */
const UI={};const ui=id=>UI[id]||(UI[id]={m:{},exp:false,tr:false});
function md(p){return p.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(m,d,k)=>`<span class="vw" data-k="${esc((k||d).toLowerCase())}" data-d="${esc(d)}">${d}</span>`)
  .replace(/\{(\w+)\}/g,(m,n)=>`<button class="blank" data-n="${n}">(${n}) ______</button>`)}
function rEx(){const ex=EX.find(e=>e.id===S.ex)||EX[0];const st=exStat(ex);
  let h=`<div class="card exh"><span class="tag">${ex.tag}</span><h1>Exercise ${ex.id} · ${esc(ex.title)}</h1><span class="sc">✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}</span><p class="ins">${esc(ex.ins)}</p>
<div class="bar" style="margin:0;flex-basis:100%"><button class="btn pri" data-x="checkall">✔ Check tất cả câu đã làm</button><button class="btn" data-x="reset">↺ Làm lại bài này</button><span style="flex:1"></span>
${ex.id>1?`<button class="btn" data-x="prev">◀ Ex ${ex.id-1}</button>`:''}${ex.id<23?`<button class="btn" data-x="next">Ex ${ex.id+1} ▶</button>`:''}</div></div>`;
  ex.groups.forEach((g,gi)=>{const items=`<div class="qs">${g.items.map(it=>itemHTML(ex,g,it)).join('')}</div>`;
    if(g.passage){h+=`<div class="grp"><div class="${ex.split?'split':'noplit'}"><aside class="card pane" data-pane="${ex.id}-${gi}">${g.audio?radioHTML(ex,g,gi):''}
      ${g.audio?`<button class="btn sm" data-x="trn" data-k="${ex.id}-${gi}">📜 ${UI['trn'+ex.id+gi]?'Ẩn':'Hiện'} transcript</button>`:''}
      <div class="${g.audio?'trn':''}${g.audio&&!UI['trn'+ex.id+gi]?' hidden':''}" data-trn="${ex.id}-${gi}">${g.title?`<h3>${esc(g.title)}</h3>`:''}<div class="passage">${md(g.passage)}</div>
      ${g.opts?`<div class="olist">${g.opts.map((o,i)=>`<p><b>${L4[i]}.</b> ${esc(o)}</p>`).join('')}</div>`:''}</div></aside>${ex.split?items:`<div style="margin-top:.8rem">${items}</div>`}</div></div>`}
    else h+=items});
  return h}
function optMean(it,i){if(it.ltr)return it.m?`<span class="vi">${esc(it.m[i])}</span>`:'';const L=look(it.o[i]);
  const ipa=it.p?it.p[i]:(L&&!it.m?L[1][0]:''),pos=L&&!it.m?L[1][1]:'',vi=it.m?it.m[i]:(L?L[1][2]:'');if(!vi)return '';
  return `${ipa?`<span class="ipa">${ipa}</span>`:''}${pos?`<span class="pos">${esc(pos)}</span>`:''}<span class="vi">${esc(vi)}</span><button class="spk" data-say="${esc(plain(it.o[i]))}">🔊</button>`}
function itemHTML(ex,g,it){const id=it.id,a=S.ans[id],r=S.res[id],done=r!=null,U=ui(id),type=ex.type;
  let stem=it.q?`<div class="stem">${type==='pick'?pickStem(it,a,done):type==='wf'?wfStem(it,a,done):it.q}</div>`:'<div class="stem"></div>';
  let body='',hasMean=false;
  if(type==='mcq'){const cols=it.cols||(it.ltr?1:ex.cols)||4;
    body=`<div class="opts c${cols}">${it.o.map((o,i)=>{const mm=optMean(it,i);if(mm)hasMean=true;let c='';if(done){if(i===it.a)c=' right';else if(i===a)c=' wrong'}else if(i===a)c=' sel';
      return `<div class="ow"><div class="orow"><button class="opt${c}" data-x="opt" data-i="${i}"><span class="L">${L4[i]}</span><span>${it.ltr?esc(o):o}</span></button>${mm?`<button class="mb" data-x="m" data-i="${i}">${U.m[i]||U.all?'ẩn':'show'}</button>`:''}</div>${mm&&(U.m[i]||U.all)?`<div class="mn">${mm}</div>`:''}</div>`}).join('')}</div>`;
    if(it.img)stem+=`<img class="sgn" src="${it.img}" alt="Sign ${it.n}">`}
  else if(type==='tf'){body=`<div class="tfb">${[true,false].map(v=>{let c='';if(done){if(v===it.a)c=' right';else if(v===a)c=' wrong'}else if(v===a)c=' sel';return `<button class="${c.trim()}" data-x="tf" data-v="${v}">${v?'✔ True':'✘ False'}</button>`}).join('')}</div>`}
  else if(type==='order'){const used=a||[];body=`<div class="line${done?(r?' right':' wrong'):''}">${used.map((ci,k)=>`<button class="tok" data-x="untok" data-k="${k}">${esc(it.c[ci])}</button>`).join('')||'<span class="note" style="margin:.3rem">👆 Bấm các cụm từ bên dưới theo đúng thứ tự</span>'}</div>
    <div class="bank">${it.c.map((c,ci)=>`<button class="tok${used.includes(ci)?' used':''}" data-x="tok" data-i="${ci}">${esc(c)}</button>`).join('')}</div>`}
  else if(type==='write'){body=`<input class="inp wfull${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a||'')}" placeholder="Gõ câu trả lời của HS…" ${done?'readonly':''}>`}
  const canCheck=a!=null&&a!==''&&!(Array.isArray(a)&&(type==='order'?!a.length:a.some(v=>v==null)));
  let res=done?(r?`<span class="res ok">✔ Đúng</span>`:`<span class="res bad">✘ Chưa đúng</span>`):'';
  const ctl=`<div class="ctl">${done?res:`<button class="btn pri" data-x="chk" ${canCheck?'':'disabled'}>Check</button>`}
    ${hasMean?`<button class="btn sm" data-x="allm">${U.all?'🙈 Ẩn nghĩa':'👁 Nghĩa '+it.o.length+' đáp án'}</button>`:''}
    ${it.s?`<button class="btn sm" data-x="trs">${U.tr?'🙈 Ẩn dịch':'🇻🇳 Dịch các câu'}</button>`:''}
    <button class="btn sm" data-x="exp">${U.exp?'🙈 Ẩn giải thích':'💡 Giải thích'}</button>
    ${it.ev?`<button class="btn sm" data-x="ev">📍 Dẫn chứng</button>`:''}
    ${type==='write'&&done&&!r?`<button class="btn sm g" data-x="ovr">✔ GV chấm đúng</button>`:''}
    <button class="ic" data-call="${esc('Ex '+ex.id+' · Câu '+it.n)}" title="Gọi HS">🎲</button>${(a!=null||done)?`<button class="ic" data-x="rs" title="Làm lại câu này">↺</button>`:''}</div>`;
  const ask=done&&type!=='write'&&type!=='order'?`<div class="ask">🗣 Hỏi HS: ${type==='mcq'&&it.o.length===4&&hasMean?'Vì sao chọn đáp án này? Các đáp án còn lại nghĩa là gì?':type==='tf'?'Câu nào trong bài nghe chứng minh?':'Vì sao chọn như vậy?'}</div>`:'';
  const exp=U.exp?expHTML(ex,it):'',trs=U.tr&&it.s?`<div class="exp"><p class="tr">🇻🇳 Dịch từng câu (theo thứ tự a, b, c…):</p>${it.s.slice().sort((x,y)=>x[0]<y[0]?-1:1).map(x=>`<div class="sl"><b>${x[0]}</b><div class="v">${esc(x[1])}</div></div>`).join('')}</div>`:'';
  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span>${stem}</div>${body}${ctl}${ask}${trs}${exp}</div>`}
function fullSentence(it){if(!it.q||!/_{3,}/.test(it.q))return '';return plain(it.q).replace(/_{3,}/,it.o[it.a])}
function expHTML(ex,it){let h='<div class="exp">';const t=ex.type;
  if(t==='mcq')h+=`<p>Đáp án: <span class="ans">${L4[it.a]}. ${it.ltr?'':esc(plain(it.o[it.a]))}</span></p>`;
  else if(t==='tf')h+=`<p>Đáp án: <span class="ans">${it.a?'TRUE':'FALSE'}</span></p>`;
  else if(t==='pick')h+=`<p>Đáp án: <span class="ans">${it.a.join(' · ')}</span></p>`;
  else if(t==='wf')h+=`<p>Đáp án: <span class="ans">${it.a[0]}</span></p>`;
  else h+=`<p class="key">✅ ${esc(it.a)} <button class="spk" data-say="${esc(it.a)}">🔊</button></p>`;
  if(it.e)h+=`<p>${it.e}</p>`;
  const fs=fullSentence(it);if(fs)h+=`<p class="en">🇬🇧 ${esc(fs)} <button class="spk" data-say="${esc(fs)}">🔊</button></p>`;
  if(it.t)h+=`<p class="tr">🇻🇳 ${esc(it.t)}</p>`;
  if(t==='wf'){const f=WF.find(f=>f[1].some(w=>w[0]===it.w));if(f)h+=`<p class="tr">🔁 Họ từ: ${f[1].map(w=>`${w[0]} (${w[1]})`).join(' · ')}</p>`}
  if(t==='mcq'&&it.ltr)h+=`<p class="tr">🇬🇧 ${esc(it.o[it.a])}<br>🇻🇳 ${esc(it.m[it.a])}</p>`;
  if(it.s)h+=it.s.map(x=>`<div class="sl"><b>${x[0]}</b><div class="v">${esc(x[1])}</div></div>`).join('');
  return h+'</div>'}
function pickStem(it,a,done){let k=0;return `<span class="pkline">${esc(it.q).replace(/@@/g,()=>{const b=k++,ch=it.c[b],v=a?a[b]:null;
  return `<span class="pk">${ch.map(o=>{let c='';if(done){if(o===it.a[b])c='right';else if(o===v)c='wrong'}else if(o===v)c='sel';return `<button class="${c}" data-x="pk" data-b="${b}" data-v="${o}" ${done?'disabled':''}>${o}</button>`}).join('')}</span>`})}</span>`}
function wfStem(it,a,done){const r=S.res[it.id];return esc(it.q).replace('@@',`<input class="inp w1${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a||'')}" placeholder="…" ${done?'readonly':''}>`)+`<span class="hint">(${esc(it.w)})</span>`}
function norm(s){return String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/can't/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/favourite/g,'favorite').replace(/practise/g,'practice').replace(/marvellous/g,'marvelous').replace(/[.,!?;:"()]/g,' ').replace(/\s+/g,' ').trim()}
function grade(ex,it){const a=S.ans[it.id];switch(ex.type){
  case 'mcq':return a===it.a;case 'tf':return a===it.a;case 'pick':return it.a.every((x,i)=>a&&a[i]===x);
  case 'wf':return it.a.map(norm).includes(norm(a));
  case 'order':{const s=(a||[]).map(i=>it.c[i]).join(' ');return [it.a,...(it.alt||[])].map(norm).includes(norm(s))}
  case 'write':return [it.a,...(it.alt||[])].map(norm).includes(norm(a))}}
function addWrong(ex,it){const add=t=>{const L=look(t);if(L){S.wrong[L[0]]=(S.wrong[L[0]]||0)+1}};const a=S.ans[it.id];
  if(ex.type==='mcq'&&!it.ltr&&it.o[0].split(' ').length<=4){add(it.o[it.a]);if(a!=null&&a!==it.a)add(it.o[a])}
  if(ex.type==='wf')add(it.a[0])}
function doCheck(id,quiet){const R=ITEMS[id];if(!R)return null;const{ex,it}=R;const ok=!!grade(ex,it);S.res[id]=ok?1:0;if(!ok)addWrong(ex,it);
  if(!quiet){toast(ok);if(!ok){const q=document.getElementById(id);if(q){q.classList.add('shake');setTimeout(()=>q.classList.remove('shake'),500)}}}return ok}
function rerenderItem(id){const R=ITEMS[id];const el=document.getElementById(id);if(!R||!el)return;el.outerHTML=itemHTML(R.ex,R.g,R.it);syncBlank(id);updHead()}
function updHead(){renderTabs();const ex=EX.find(e=>e.id===S.ex);const sc=$('.exh .sc');if(ex&&sc){const st=exStat(ex);sc.textContent=`✔ ${st.ok}/${st.tot} đúng · đã check ${st.chk}`}}
function syncBlank(id){const R=ITEMS[id];if(!R)return;const pane=document.querySelector(`[data-pane="${R.ex.id}-${R.gi}"]`);if(!pane)return;
  const b=pane.querySelector(`.blank[data-n="${R.it.n}"]`);if(!b)return;const a=S.ans[id],r=S.res[id];
  b.textContent=`(${R.it.n}) `+(a==null?'______':R.it.ltr?L4[a]:plain(R.it.o[a]));b.className='blank'+(r==null?'':r?' ok':' bad')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;const q=b.closest('.q');const id=q&&q.id;const R=id&&ITEMS[id];
  const ex=EX.find(x=>x.id===S.ex);
  if(k==='checkall'){let n=0,ok=0;ex.groups.forEach(g=>g.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&a!==''&&!(Array.isArray(a)&&(!a.length||a.some(v=>v==null)))){n++;if(doCheck(it.id,true))ok++}}));
    if(n){toast(ok/n>=.7,`${ok}/${n} câu đúng`,false);save();renderKeep()}return}
  if(k==='reset'){if(b.dataset.sure){ex.groups.forEach(g=>g.items.forEach(it=>{delete S.ans[it.id];delete S.res[it.id];delete S.ov[it.id];delete UI[it.id]}));save();renderKeep()}else{b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa kết quả bài này';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='↺ Làm lại bài này'}},3500)}return}
  if(k==='prev'||k==='next'){S.ex+=k==='next'?1:-1;S.sec=S.ex>=22?'listen':'ex';save();renderAll();scrollTo(0,0);return}
  if(k==='trn'){const key='trn'+b.dataset.k.replace('-','');UI[key]=!UI[key];const box=document.querySelector(`[data-trn="${b.dataset.k}"]`);box.classList.toggle('hidden',!UI[key]);b.textContent=`📜 ${UI[key]?'Ẩn':'Hiện'} transcript`;return}
  if(!R)return;const{it}=R,U=ui(id),done=S.res[id]!=null;
  if(k==='opt'&&!done){S.ans[id]=+b.dataset.i;save();rerenderItem(id)}
  else if(k==='tf'&&!done){S.ans[id]=b.dataset.v==='true';save();rerenderItem(id)}
  else if(k==='pk'&&!done){const a=S.ans[id]||it.a.map(()=>null);a[+b.dataset.b]=b.dataset.v;S.ans[id]=a;save();rerenderItem(id)}
  else if(k==='tok'&&!done){const a=S.ans[id]||[];const i=+b.dataset.i;if(!a.includes(i))a.push(i);S.ans[id]=a;save();rerenderItem(id)}
  else if(k==='untok'&&!done){const a=S.ans[id]||[];a.splice(+b.dataset.k,1);S.ans[id]=a;save();rerenderItem(id)}
  else if(k==='chk'){doCheck(id);save();rerenderItem(id)}
  else if(k==='rs'){delete S.ans[id];delete S.res[id];delete S.ov[id];save();rerenderItem(id)}
  else if(k==='m'){const i=+b.dataset.i;U.m[i]=!(U.m[i]||U.all);if(U.all&&!U.m[i]){U.all=false;it.o.forEach((x,j)=>U.m[j]=j!==i)}rerenderItem(id)}
  else if(k==='allm'){U.all=!U.all;U.m={};rerenderItem(id)}
  else if(k==='exp'){U.exp=!U.exp;rerenderItem(id)}
  else if(k==='trs'){U.tr=!U.tr;rerenderItem(id)}
  else if(k==='ovr'){S.res[id]=1;S.ov[id]=1;toast(true,'GV chấm đúng');save();rerenderItem(id)}
  else if(k==='ev'){showEv(R)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.x!=='inp')return;const q=t.closest('.q');if(!q)return;S.ans[q.id]=t.value;save();const c=q.querySelector('[data-x="chk"]');if(c)c.disabled=!t.value.trim()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.x==='inp'){const q=e.target.closest('.q');if(q&&S.res[q.id]==null&&e.target.value.trim()){doCheck(q.id);save();rerenderItem(q.id)}}});
function showEv(R){const pane=document.querySelector(`[data-pane="${R.ex.id}-${R.gi}"]`);if(!pane)return;const key=R.ex.id+'-'+R.gi;
  const box=pane.querySelector(`[data-trn="${key}"]`);if(box&&box.classList.contains('hidden')){UI['trn'+R.ex.id+R.gi]=true;box.classList.remove('hidden');const tb=pane.querySelector('[data-x="trn"]');if(tb)tb.textContent='📜 Ẩn transcript'}
  pane.querySelectorAll('.evon').forEach(x=>x.classList.remove('evon'));const el=pane.querySelector(`[data-ev="${R.it.ev}"]`);if(!el)return;el.classList.add('evon');
  if(getComputedStyle(pane).position==='sticky')pane.scrollTo({top:el.offsetTop-pane.offsetTop-40,behavior:'smooth'});else el.scrollIntoView({block:'center',behavior:'smooth'})}
document.addEventListener('click',e=>{const b=e.target.closest('.blank');if(!b)return;const pane=b.closest('[data-pane]');const exId=pane.dataset.pane.split('-')[0];const q=document.getElementById(`q-${exId}-${b.dataset.n}`);
  if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.classList.remove('flash');void q.offsetWidth;q.classList.add('flash')}});

/* ----- radio (file nghe) ----- */
function radioHTML(ex,g,gi){const k=ex.id+'-'+gi;return `<div class="radio" data-radio="${k}"><div class="rt"><button class="play" data-r="play" aria-label="Phát">▶</button>
<div class="wave"><i></i><i></i><i></i><i></i><i></i></div><b>📻 ${esc(g.title)}</b><span class="lc">Lượt nghe: <span data-lc>${S.lc[k]||0}</span></span></div>
<input type="range" min="0" max="1000" value="0" data-r="seek" aria-label="Tua"><div class="rt"><span class="tm" data-tm>0:00 / 0:00</span>
<button class="rb" data-r="back">⏪ 5s</button><button class="rb" data-r="fwd">5s ⏩</button><button class="rb" data-r="restart">⏮ Từ đầu</button>
${[0.75,0.9,1].map(r=>`<button class="rb${r===1?' on':''}" data-r="rate" data-v="${r}">${r}×</button>`).join('')}</div><audio preload="metadata" src="${g.audio}"></audio></div>`}
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function bindAudio(au){const box=au.closest('.radio'),k=box.dataset.radio,rng=box.querySelector('[data-r="seek"]'),tm=box.querySelector('[data-tm]'),pb=box.querySelector('[data-r="play"]');
  const up=()=>{tm.textContent=fmt(au.currentTime)+' / '+fmt(au.duration);if(au.duration)rng.value=au.currentTime/au.duration*1000};
  au.ontimeupdate=up;au.onloadedmetadata=up;au.onplay=()=>{pb.textContent='⏸';box.classList.add('on')};au.onpause=()=>{pb.textContent='▶';box.classList.remove('on')};
  au.onended=()=>{S.lc[k]=(S.lc[k]||0)+1;box.querySelector('[data-lc]').textContent=S.lc[k];save()};
  rng.oninput=()=>{if(au.duration)au.currentTime=rng.value/1000*au.duration}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b||b.dataset.r==='seek')return;const box=b.closest('.radio'),au=box.querySelector('audio');const k=b.dataset.r;
  if(k==='play'){if(au.paused){$$('audio').forEach(x=>{if(x!==au)x.pause()});au.play().catch(()=>{})}else au.pause()}
  else if(k==='back')au.currentTime=Math.max(0,au.currentTime-5);else if(k==='fwd')au.currentTime=Math.min(au.duration||0,au.currentTime+5);
  else if(k==='restart'){au.currentTime=0;au.play().catch(()=>{})}
  else if(k==='rate'){au.playbackRate=+b.dataset.v;box.querySelectorAll('[data-r="rate"]').forEach(x=>x.classList.toggle('on',x===b))}});

/* ================= 6. VOCAB CHECK ================= */
function vcPool(mode){if(mode==='wrong')return Object.keys(S.wrong).filter(k=>DICT[k]&&DICT[k][2]).sort((a,b)=>S.wrong[b]-S.wrong[a]);return VOCAB.map(v=>v[0].toLowerCase())}
function vcNew(mode){const pool=vcPool(mode);S.vc={mode,order:shuffle(pool).slice(0,20),i:0,ok:0,ans:null,opts:null}}
function vcOpts(k){const pos=DICT[k][1];let cand=Object.keys(DICT).filter(x=>x!==k&&DICT[x][2]&&DICT[x][2]!==DICT[k][2]&&!/\s/.test(x)===!/\s/.test(k));
  const same=cand.filter(x=>DICT[x][1]===pos);const pick=shuffle(same.length>=6?same:cand).slice(0,3);return shuffle([k,...pick])}
function rVC(){const wrongKeys=vcPool('wrong');
  let h=`<div class="sec-h"><h1>🧩 Vocab Check · <span>chốt từ cuối buổi</span></h1><p>Nhìn nghĩa tiếng Việt → chọn từ tiếng Anh đúng. Nguồn từ: những từ cả lớp làm sai trong bài tập, hoặc toàn bộ từ vựng Unit 6.</p></div>
<div class="bar"><button class="btn${S.vc&&S.vc.mode==='wrong'?' pri':''}" data-c="new" data-m="wrong" ${wrongKeys.length?'':'disabled'}>❌ Từ đã sai (${wrongKeys.length})</button><button class="btn${S.vc&&S.vc.mode==='all'?' pri':''}" data-c="new" data-m="all">📚 Toàn bộ từ Unit 6 (${VOCAB.length})</button></div>`;
  if(wrongKeys.length)h+=`<p class="note">Từ cần ôn (bấm để nghe):</p><div class="wl">${wrongKeys.slice(0,40).map(k=>`<span data-say="${esc(k)}" title="${esc(DICT[k][2])}">${esc(k)}<b>×${S.wrong[k]}</b></span>`).join('')}</div>`;
  else h+=`<p class="note">Chưa có từ nào bị sai — làm bài tập xong quay lại đây nha. Hoặc ôn toàn bộ từ Unit 6.</p>`;
  h+=`<div id="vcq">${vcQ()}</div>`;return h}
function vcQ(){const V2=S.vc;if(!V2)return `<div class="card vcq"><div class="sub">👆 Chọn nguồn từ để bắt đầu</div></div>`;
  if(!V2.order.length)return `<div class="card vcq"><div class="sub">Không có từ nào trong nhóm này.</div></div>`;
  if(V2.i>=V2.order.length)return `<div class="card vcq"><div class="mean">🏁 Đúng ${V2.ok}/${V2.order.length}</div><p><button class="btn pri" data-c="new" data-m="${V2.mode}">🔀 Làm lượt mới</button></p></div>`;
  const k=V2.order[V2.i],d=DICT[k];if(!V2.opts){V2.opts=vcOpts(k)}
  return `<div class="card vcq"><div class="sub">Câu ${V2.i+1}/${V2.order.length} · đúng ${V2.ok}</div><div class="mean">${esc(d[2])}</div><div class="sub">${d[1]?`<span class="pos">${esc(d[1])}</span>`:''}</div>
<div class="vco">${V2.opts.map(o=>`<button data-c="ans" data-k="${esc(o)}" class="${V2.ans!=null?(o===k?'right':o===V2.ans?'wrong':''):''}" ${V2.ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>
<div class="bar" style="justify-content:center"><button class="ic" data-call="Vocab Check: ${esc(d[2])}" title="Gọi HS">🎲</button><button class="btn sm" data-say="${esc(k)}">🔊 Gợi ý: nghe từ</button>${V2.ans!=null?`<span class="ipa">${esc(d[0])}</span><button class="btn pri" data-c="next">Từ tiếp ➜</button>`:''}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;
  if(k==='new'){vcNew(b.dataset.m);save();renderKeep()}
  else if(k==='ans'){const V2=S.vc,key=V2.order[V2.i];V2.ans=b.dataset.k;const ok=V2.ans===key;if(ok){V2.ok++;if(S.wrong[key]>1)S.wrong[key]--;else if(V2.mode==='wrong')delete S.wrong[key]}toast(ok);speak(key);save();$('#vcq').innerHTML=vcQ()}
  else if(k==='next'){S.vc.i++;S.vc.ans=null;S.vc.opts=null;save();$('#vcq').innerHTML=vcQ()}});

/* ================= gọi học sinh (kiểu bài lớp 8) ================= */
let pkCtx='',pkEdit=false,spinT=null;
function updWho(){const w=$('#who');if(!w)return;const n=S.cur;if(n&&S.cls.includes(n)){w.classList.remove('empty');w.innerHTML=`🙋 ${esc(n)} <span class="wp">· ${S.pts[n]||0}đ</span>`}else{w.classList.add('empty');w.textContent='🙋 Chưa gọi ai'}}
function openPicker(ctx){pkCtx=ctx||'';pkEdit=false;$('#pk').classList.remove('hidden');drawPk();spin()}
function poolNow(){const live=S.cls.filter(n=>!S.absent[n]);let a=S.noRep?live.filter(n=>!S.called.includes(n)):live;let fresh=false;if(!a.length&&live.length){S.called=[];a=live.slice();fresh=true}return{live,a,fresh}}
function drawPk(){if(pkEdit){$('#pk').innerHTML=`<div class="pkbox"><h2 class="pkt">✏️ Danh sách lớp</h2><p class="note" style="font-size:15px">Mỗi dòng một tên.</p><textarea class="cl" id="clt">${esc(S.cls.join('\n'))}</textarea>
<div class="pkbtns" style="margin-top:10px"><button class="p" data-p="savecls">💾 Lưu</button><button data-p="back">Hủy</button></div>
<p class="pkopt" style="margin-top:14px"><button data-p="resetall" class="danger">🗑 Xóa toàn bộ kết quả bài học</button></p></div>`;return}
  const {live}=poolNow();const left=S.noRep?live.filter(n=>!S.called.includes(n)).length:live.length;
  $('#pk').innerHTML=`<div class="pkbox"><h2 class="pkt">🎲 Ai sẽ trả lời đây?</h2>${pkCtx?`<div class="pkctx">${esc(pkCtx)}</div>`:''}
<div class="slot" id="slot">…</div>
<div class="pkbtns"><button class="p" data-p="roll">🎲 Quay lại</button><button data-p="ok">✅ Bạn này trả lời!</button><button data-p="absent">🙅 Bạn này vắng</button></div>
<div class="pkopt"><label><input type="checkbox" data-p="norep" ${S.noRep?'checked':''}> Không gọi lặp lại</label><span id="pkNote">Còn ${left}/${live.length} bạn chưa được gọi</span></div>
<details class="pkd"><summary>👥 Danh sách lớp · bấm tên để gọi thẳng / đánh dấu vắng</summary>
<div class="pkl">${S.cls.map(n=>`<button class="${S.absent[n]?'ab':''}${S.called.includes(n)?' called':''}${n===S.cur?' cur':''}" data-p="direct" data-n="${esc(n)}">${esc(n)}<b>${S.pts[n]||0}đ</b></button>`).join('')}</div>
<div class="pkopt"><button class="btn sm" data-p="mode">${pkAbs?'✅ Xong đánh dấu vắng':'🙅 Chế độ đánh dấu vắng'}</button><button class="btn sm" data-p="clearcalled">↺ Làm mới lượt gọi</button><button class="btn sm" data-p="edit">✏️ Sửa danh sách</button></div></details></div>`}
let pkAbs=false;
function spin(){const slot=$('#slot');if(!slot)return;const {live,a,fresh}=poolNow();if(!a.length){slot.textContent='Chưa có học sinh';return}
  const final=rnd(a);slot.classList.remove('final');let i=0;const steps=22;clearTimeout(spinT);sfx('drum');
  $$('[data-p="ok"],[data-p="absent"]').forEach(x=>x.disabled=true);
  const go=()=>{i++;const el=$('#slot');if(!el||$('#pk').classList.contains('hidden'))return;el.textContent=i>=steps?final:rnd(live);sfx('tick');
    if(i<steps)spinT=setTimeout(go,30+i*i*.55);
    else{el.classList.add('final');$$('[data-p="ok"],[data-p="absent"]').forEach(x=>x.disabled=false);sfx('win');rain(40);S.cur=final;if(!S.called.includes(final))S.called.push(final);S.calls[final]=(S.calls[final]||0)+1;save();updWho();
      const nt=$('#pkNote');if(nt){const left=S.noRep?live.filter(n=>!S.called.includes(n)).length:live.length;nt.textContent=fresh?'🔁 Cả lớp đã được gọi hết một lượt – bắt đầu vòng mới!':`Còn ${left}/${live.length} bạn chưa được gọi`}
      $$('.pkl button').forEach(b=>b.classList.toggle('cur',b.dataset.n===final))}};go()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-call]');if(c){openPicker(c.dataset.call);return}
  const s=e.target.closest('[data-say]');if(s&&!e.target.closest('[data-p]')){speak(s.dataset.say);return}
  const b=e.target.closest('[data-p]');if(!b){if(e.target.id==='pk'){clearTimeout(spinT);$('#pk').classList.add('hidden')}return}const k=b.dataset.p;
  if(k==='roll')spin();
  else if(k==='ok'){$('#pk').classList.add('hidden');sfx('pop')}
  else if(k==='absent'){if(S.cur){S.absent[S.cur]=true;S.called=S.called.filter(n=>n!==S.cur);S.cur=null;save();updWho()}drawPk();spin()}
  else if(k==='direct'){const n=b.dataset.n;if(pkAbs){S.absent[n]=!S.absent[n];if(!S.absent[n])delete S.absent[n];sfx('tap');save();drawPk();$('.pkd').open=true;return}
    S.cur=n;if(!S.called.includes(n))S.called.push(n);S.calls[n]=(S.calls[n]||0)+1;save();updWho();const sl=$('#slot');sl.textContent=n;sl.classList.remove('final');void sl.offsetWidth;sl.classList.add('final');sfx('win');$$('.pkl button').forEach(x=>x.classList.toggle('cur',x.dataset.n===n))}
  else if(k==='mode'){pkAbs=!pkAbs;const cur=$('#slot').textContent;drawPk();$('#slot').textContent=cur;$('.pkd').open=true}
  else if(k==='clearcalled'){S.called=[];save();sfx('pop');const cur=$('#slot').textContent;drawPk();$('#slot').textContent=cur;$('.pkd').open=true}
  else if(k==='edit'){pkEdit=true;drawPk()}else if(k==='back'){pkEdit=false;drawPk();$('#slot').textContent=S.cur||'…'}
  else if(k==='savecls'){S.cls=$('#clt').value.split('\n').map(x=>x.trim()).filter(Boolean);S.called=S.called.filter(n=>S.cls.includes(n));if(!S.cls.includes(S.cur))S.cur=null;pkEdit=false;save();updWho();drawPk();$('#slot').textContent=S.cur||'…';if(S.sec==='board')renderAll()}
  else if(k==='resetall'){if(b.dataset.sure){const keep={cls:S.cls,fs:S.fs,snd:S.snd,ul:S.ul};S=Object.assign(JSON.parse(JSON.stringify(DEF)),keep);save();$('#pk').classList.add('hidden');updWho();renderAll()}else{b.dataset.sure=1;b.textContent='⚠ Chắc chắn? Bấm lần nữa'}}});
document.addEventListener('change',e=>{if(e.target.dataset.p==='norep'){S.noRep=e.target.checked;save()}});
$('#callBtn').onclick=()=>openPicker('');
$('#who').onclick=()=>openPicker('');
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#pk').classList.add('hidden');$('#pop').classList.add('hidden')}});

/* ================= 7. BẢNG ĐIỂM ================= */
function rBoard(){const list=S.cls.map(n=>({n,p:S.pts[n]||0,c:S.calls[n]||0})).sort((x,y)=>y.p-x.p||x.n.localeCompare(y.n,'vi'));const top=list[0]&&list[0].p>0?list[0].p:-1;
  const pod=list.filter(x=>x.p>0).slice(0,3);const medal=['🥇','🥈','🥉'];
  return `<div class="sec-h"><h1>🏆 Bảng điểm · <span>cả lớp</span></h1><p>Mỗi câu Check đúng tự cộng <b>+1 điểm</b> cho bạn đang được gọi (🙋 trên thanh công cụ). Cô có thể chỉnh tay bằng nút − / +.</p></div>
${pod.length?`<div class="podium">${[1,0,2].filter(i=>pod[i]).map(i=>`<div class="pd p${i+1}"><div class="pm">${medal[i]}</div><div class="pn">${esc(pod[i].n)}</div><div class="pp">${pod[i].p}đ</div><div class="pb"></div></div>`).join('')}</div>`:''}
<div class="board">${list.map((x,i)=>`<div class="card st${x.p===top?' top1':''}${S.absent[x.n]?' ab':''}${x.n===S.cur?' cur':''}"><span class="rk">${i+1}</span><div class="nm">${esc(x.n)}<span class="cl">gọi ${x.c} lần${S.absent[x.n]?' · vắng':''}</span></div>
<button class="pmb" data-b2="-" data-n="${esc(x.n)}">−</button><span class="pt">${x.p}</span><button class="pmb" data-b2="+" data-n="${esc(x.n)}">+</button></div>`).join('')}</div>
<div class="bar" style="margin-top:1rem"><button class="btn pri" data-call="">🎲 Gọi tên</button><button class="btn" data-b2="reset">↺ Xóa điểm cả lớp</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-b2]');if(!b)return;const k=b.dataset.b2,n=b.dataset.n;
  if(k==='+'){S.pts[n]=(S.pts[n]||0)+1;sfx('coin')}else if(k==='-'){S.pts[n]=Math.max(0,(S.pts[n]||0)-1);sfx('tap')}
  else if(k==='reset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xóa điểm';return}S.pts={};S.calls={};S.combo=0;sfx('whoosh')}
  save();updWho();renderKeep()});

/* ================= popover từ vựng trong bài đọc ================= */
document.addEventListener('click',e=>{const w=e.target.closest('.vw');const pop=$('#pop');
  if(!w){if(!e.target.closest('#pop'))pop.classList.add('hidden');return}
  const L=look(w.dataset.k)||(DICT[w.dataset.k]?[w.dataset.k,DICT[w.dataset.k]]:null);const d=L?L[1]:['','',''];const head=L?L[0]:w.dataset.d;
  pop.innerHTML=`<button class="x" aria-label="Đóng">×</button><div class="hw">${esc(w.dataset.d)} <button class="spk" data-say="${esc(w.dataset.d)}">🔊</button></div>
${head.toLowerCase()!==w.dataset.d.toLowerCase()?`<div style="font-size:.85rem;color:var(--mute)">👉 cụm gốc: <b>${esc(head)}</b></div>`:''}
<div>${d[0]?`<span class="ipa">${esc(d[0])}</span> `:''}${d[1]?`<span class="pos">${esc(d[1])}</span>`:''}</div><div class="vi">${esc(d[2]||'')}</div>`;
  pop.classList.remove('hidden');const r=w.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=Math.min(Math.max(8,r.left),innerWidth-pw-8),y=r.bottom+8;if(y+ph>innerHeight-8)y=r.top-ph-8;pop.style.left=x+'px';pop.style.top=Math.max(8,y)+'px';
  speak(w.dataset.d)});
document.addEventListener('click',e=>{if(e.target.closest('#pop .x'))$('#pop').classList.add('hidden')});

/* ================= khởi động ================= */
S.pts=S.pts||{};S.calls=S.calls||{};applyFS();updWho();renderAll();

/* ===== nối với Ms.Uyên (Pu) Classroom ===== */
if(PUM==='group'&&window.PU_ROSTER&&window.PU_ROSTER.length){S.cls=window.PU_ROSTER.slice();updWho();renderAll()}
if(PUM==='solo'){S.cls=CLASS_DEFAULT.slice();S.cur=S.cls[0];updWho();renderAll()}
window.PU_GETSCORE=()=>{const v=Object.values(S.res||{});return{dung:v.filter(x=>x===true||x===1).length,tong:v.length||'',chua:0,lop:PUM==='group'?Object.assign({},S.pts):null}};
}
