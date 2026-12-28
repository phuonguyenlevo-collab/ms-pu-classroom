/* =====================================================================
   Movers · Super Minds 3 (Cambridge) · Game course · core.js (engine dùng chung)
   Khung mượn từ bai/starters-gr/core.js, thêm Listening (audio gốc của sách), Reading chia đôi, Speaking + Writing chấm AI.
   Mỗi unit: index.html + data.js (window.UNIT) + img/ (hình cắt từ sách) + a/ (audio gốc). Twemoji: ../img/<mã>.svg
   Giọng đọc: ../audio/<djb2 base36>.mp3 (Kokoro Heart/Bella/George) – danh sách ../audio.js (window.T_AUDIO)
   ===================================================================== */
(function(){
const U=window.UNIT;
/* trộn vị trí đáp án đúng của câu trắc nghiệm (cố định theo câu hỏi) để A/B/C/D chia đều, không đoán được */
(function(){let n=0;const mix=it=>{if(!it||!Array.isArray(it.o)||it.o.length<2||it.keep)return;let h=0;const s=(it.q||'')+'|'+it.o.join('|');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
 const L=it.o.length;const want=(Math.abs(h)+n++)%L;if(want===it.a)return;const sw=(arr)=>{if(!arr||arr.length!==L)return;const t=arr[it.a];arr[it.a]=arr[want];arr[want]=t};
 sw(it.o);sw(it.m);it.a=want};
 (U.G||[]).forEach(g=>(g.items||[]).forEach(it=>{if(it.t==='mc')mix(it)}));
 (U.L||[]).concat(U.RD||[]).forEach(X=>(X.ex||[]).forEach(ex=>{if(ex.type==='mc')ex.items.forEach(mix)}))})();
const W=U.W.map(([w,ipa,pos,vi,img])=>({w,ipa,pos,vi,img}));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DEF='Cục Dàng';const UL=U.no?'Unit '+U.no+' · ':'';const KEY='sm3-'+U.id;const CK='grs-class';
const SPI=()=>W.map((_,i)=>i).filter(i=>/^[a-z' -]+$/i.test(W[i].w));
/* ---------------- state ---------------- */
let st;try{st=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){st=null}
if(!st||!st.v)st={v:1,tab:'words',zoom:150,vi:true,sc:{},err:{},fixN:10,fixed:{},stars:{},lv:{miss:1,shoot:1},gi:{},gres:{},ra:{}};
let cls;try{cls=JSON.parse(localStorage.getItem(CK)||'null')}catch(e){cls=null}
if(!cls)cls={mode:'group',solo:'',roster:[],called:[],cur:''};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(CK,JSON.stringify(cls))}catch(e){}};
const curName=()=>cls.mode==='solo'?(cls.solo||DEF):cls.cur;
const live=()=>cls.roster.filter(s=>!s.off);

/* ---------------- pictures ---------------- */
function one(c){if(c.startsWith('b:'))return `<img class="e ph" src="img/${c.slice(2)}.jpg" alt="" draggable="false">`;if(c.startsWith('s:'))return SHP(c.slice(2));return `<img class="e" src="../img/${c}.svg" alt="" draggable="false">`}
function pic(code){if(!code)return'';if(typeof code==='object'&&code.prep)return prepHTML(code);
 const parts=String(code).split('+');const L=[];parts.forEach(p=>{const m=p.match(/^(.+?)\*(\d+)$/);if(m)for(let i=0;i<+m[2];i++)L.push(m[1]);else L.push(p)});
 return L.length===1?one(L[0]):`<div class="pics n${Math.min(L.length,5)}">${L.map(one).join('')}</div>`}
function prepHTML(p){const c=p.prep.replace(/\s/g,'');return `<div class="pp ${c}"><span class="B">${one(p.b)}</span><span class="A">${one(p.a)}</span>${p.c?`<span class="C">${one(p.c)}</span>`:''}</div>`}

/* ---------------- sounds ---------------- */
let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,d,t,type,vol){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,a.currentTime+(t||0));
 g.gain.setValueAtTime(0.0001,a.currentTime+(t||0));g.gain.exponentialRampToValueAtTime(vol||.18,a.currentTime+(t||0)+.02);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(t||0)+d);
 o.connect(g);g.connect(a.destination);o.start(a.currentTime+(t||0));o.stop(a.currentTime+(t||0)+d+.05)}
function noise(d,vol,hp){const a=ac();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
 const s=a.createBufferSource();s.buffer=b;const g=a.createGain();g.gain.value=vol||.3;const f=a.createBiquadFilter();f.type=hp?'highpass':'lowpass';f.frequency.value=hp||900;s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
const OWN={ok:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,.25,i*.07,'triangle')),no:()=>{tone(392,.18,0,'square',.08);tone(311,.3,.15,'square',.08)},
 pick:()=>tone(1046,.09,0,'triangle',.15),tap:()=>tone(660,.06,0,'sine',.12),
 end:()=>[[659,0],[659,.18],[659,.36],[659,.6],[659,.78],[659,.96],[659,1.2],[784,1.38],[523,1.56],[587,1.74],[659,1.95]].forEach(([f,t])=>tone(f,.2,t,'triangle',.16)),
 win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,.22,i*.11,'triangle',.18))};
const GAME={shoot:()=>{noise(.25,.25,1500);tone(900,.25,0,'sawtooth',.05)},boom:()=>{noise(.6,.5);tone(90,.5,0,'sine',.3)},pop:()=>{noise(.08,.4,2500);tone(1400,.05,0,'square',.06)},
 step:()=>{tone(523,.1,0,'triangle');tone(784,.12,.08,'triangle')},chomp:()=>{tone(150,.12,0,'square',.15);tone(110,.15,.13,'square',.15)},
 whoosh:()=>noise(.35,.18,600),tick:()=>tone(1500,.05,0,'square',.05),tada:()=>[392,523,659,784].forEach((f,i)=>tone(f,.3,i*.09,'triangle',.18)),chest:()=>[523,659,784,988,1175,1318,1568].forEach((f,i)=>tone(f,.3,i*.08,'triangle',.16))};
function sfx(k){if(GAME[k]){try{GAME[k]()}catch(e){}return}if(window.PU&&PU.sfx&&['ok','no','pick','tap','end'].includes(k)){PU.sfx(k);return}try{OWN[k]&&OWN[k]()}catch(e){}}

/* ---------------- voice (mp3 tự nhiên → giọng máy dự phòng) ---------------- */
const AUDS=new Set(window.T_AUDIO||[]);let curA=null;
const akey=t=>String(t).replace(/<[^>]+>/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
let VV=null;function pickV(){try{const all=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));const r=v=>(/natural|online/i.test(v.name)?4:0)+(/en-GB/i.test(v.lang)?2:0);VV=all.sort((a,b)=>r(b)-r(a))[0]||null}catch(e){}}
try{pickV();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}
function stopVoice(){try{if(curA){curA.onended=null;curA.onerror=null;curA.pause();curA=null}speechSynthesis.cancel()}catch(e){}}
function ttsFallback(t,rate,end){try{const u=new SpeechSynthesisUtterance(akey(t));if(VV)u.voice=VV;u.lang='en-GB';u.rate=rate<1?.7:.9;u.onend=()=>end&&end();u.onerror=()=>end&&end();speechSynthesis.speak(u)}catch(e){end&&end()}}
function speak(t,end,rate){if([...document.querySelectorAll('.ap audio')].some(a=>!a.paused&&!a.ended)){end&&end();return}stopVoice();rate=rate||1;const h=hsh(akey(t));
 if(AUDS.has(h)){const a=new Audio('../audio/'+h+'.mp3');curA=a;a.playbackRate=rate;a.onended=()=>{curA=null;end&&end()};a.onerror=()=>ttsFallback(t,rate,end);a.play().catch(()=>ttsFallback(t,rate,end));return}
 ttsFallback(t,rate,end)}
const spellText=w=>w.replace(/[^a-z]/gi,'').split('').join(', ')+'. '+w;
const sayBtn=(t,cls)=>`<button class="say ${cls||''}" data-say="${esc(t)}" title="Nghe">🔊</button>`;

/* ---------------- micro (AI nhận dạng giọng nói) ---------------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
const nw=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;const d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function listen(btn,done){if(!SR){toast('Máy này chưa nghe được giọng nói 😢 Chị dùng Chrome / Edge (máy tính, Android) hoặc Safari (iPad) nhé',4500);return}
 if(rec){try{rec.stop()}catch(e){}return}
 stopVoice();rec=new SR();rec.lang='en-GB';rec.interimResults=false;rec.continuous=false;rec.maxAlternatives=5;btn&&btn.classList.add('on');let alts=[];
 rec.onresult=e=>{alts=[];for(const r of e.results)for(let k=0;k<r.length;k++)alts.push(r[k].transcript)};
 rec.onerror=e=>{if(e.error==='not-allowed')toast('Chị bấm “Cho phép” micro nhé (biểu tượng 🔒 cạnh địa chỉ web)',4500);else if(e.error==='no-speech')toast('Chưa nghe thấy gì, nói to hơn nha! 📢')};
 rec.onend=()=>{btn&&btn.classList.remove('on');rec=null;if(alts.length)done(alts)};
 try{rec.start();sfx('tap')}catch(e){rec=null;btn&&btn.classList.remove('on')}}
/* chấm 1 từ: 3 sao = nghe đúng từ; 2 sao = gần đúng (sai 1 âm); 1 sao = chưa đúng */
function judgeWord(word,alts){const t=nw(word);let best=9,heard=nw(alts[0]);
 for(const a of alts){const ws=nw(a).split(' ');if(nw(a)===t||ws.includes(t)||ws.includes(t+'s')||nw(a).includes(t))return{s:3,heard:nw(a)};
  for(const x of ws.concat([nw(a)])){const d=lev(x,t);if(d<best){best=d;heard=x}}}
 const s=best<=1&&t.length>3?2:1;let tip='';
 if(s<3){if(heard&&t.startsWith(heard)&&heard.length<t.length)tip='Nhớ đọc rõ âm cuối nhé!';else if(heard&&heard.slice(0,2)!==t.slice(0,2))tip='Chú ý âm đầu của từ nhé!';else tip='Nghe lại mẫu rồi đọc chậm, rõ từng âm nha!'}
 return{s,heard,tip}}
function judgeLine(target,alts){const T=nw(target).split(' ');let best={pc:-1};
 for(const a of alts){const S=nw(a).split(' ');const pool=S.slice();let ok=0;const marks=T.map(w=>{const i=pool.findIndex(x=>x===w||(w.length>3&&lev(x,w)<=1));if(i>=0){pool.splice(i,1);ok++;return[w,1]}return[w,0]});
  const pc=Math.round(ok/T.length*100);if(pc>best.pc)best={pc,marks,heard:a}}
 return best}

/* ---------------- fx ---------------- */
function confetti(n){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#8f0500','#044529','#c8913a','#f2c46a','#2a9d8f','#d1495b'];for(let i=0;i<(n||40);i++){const s=document.createElement('i');s.className='cf';s.style.left=Math.random()*100+'vw';s.style.background=rnd(cs);s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.animationDelay=Math.random()*.3+'s';s.style.borderRadius=Math.random()>.5?'50%':'2px';document.body.appendChild(s);setTimeout(()=>s.remove(),2400)}}
function toast(t,ms){const e=$('#toast');e.innerHTML=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms||2300)}
const praise=ok=>{const n=curName();const N=n||'cả lớp';return ok?rnd([`Dữ vậy chòi ${N}!`,'Số một luôn! 🥇','Quá là vuýp!','Dữ z shaoooo!',`Quá đỉnh ${N}! ⭐`,`${N} số 1!`,'Excellent! 🎉','Super star! 🌟']):rnd([`Ê ê ê ${N}…`,'Rồi xong :)))','Huhuhu… thử lại nè',`Nào nào nào ${N}!`,'Oops! Try again 💪'])};
/* +1 nhanh cho em đang được gọi */
function plusFor(){if(cls.mode!=='group'||!cls.cur)return;const b=$('#plus');b.textContent='+1 ⭐ '+cls.cur;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');clearTimeout(plusFor.t);plusFor.t=setTimeout(()=>b.classList.remove('on'),3500)}
function good(word){sfx('ok');toast(praise(true),1500);plusFor()}
function bad(word){sfx('no');toast(praise(false),1500);if(word)logErr(word)}
function logErr(w){if(!w)return;st.err[w]=(st.err[w]||0)+1;delete st.fixed[w];save();tabsBar()}
/* điểm từng phần: sc[sec]={ok,tot,done:{itemKey:1|0}} — tính lần trả lời đầu */
function mark(sec,key,ok){const s=st.sc[sec]||(st.sc[sec]={done:{}});if(s.done[key]==null){s.done[key]=ok?1:0;save();tabsBar()}}
function secCount(sec){const s=st.sc[sec];if(!s)return{d:0,t:0};const v=Object.values(s.done);return{d:v.filter(Boolean).length,t:v.length}}

/* ---------------- sections ---------------- */
const VG=[['words','📚 Words'],['miss','🔤 Missing letters'],['order','🧩 Letter order'],['match','🔗 Matching'],['pop','🎈 Balloon Pop'],['whack','🔨 Whack-a-mole'],['shoot','✈️ Sky Shooter'],['race','🏎️ Spelling Race'],['hunt','🗺️ Treasure Hunt']];
const GS=U.G.map((g,i)=>[g.id,`🧠 G${i+1}. ${g.tab||g.t}`]);
const TAIL=[['read','🎤 Read along'],['fix','✍️ Sửa lỗi'],['key','🔑 Key']];
const LT=(U.L||[]).map((x,i)=>[x.id,`🎧 L${i+1}. ${x.tab}`]),RT=(U.RD||[]).map((x,i)=>[x.id,`📖 R${i+1}. ${x.tab}`]);
const ALL=VG.concat(GS,LT,RT,[['spk','🗣️ Speaking · AI chấm'],['wri','✍️ Writing · AI chấm']],TAIL);
const SECS=[['voc','📚 Vocab & Games',VG.map(x=>x[0])],['gram','🧠 Grammar',GS.map(x=>x[0])],['lis','🎧 Listening',LT.map(x=>x[0])],['rdg','📖 Reading',RT.map(x=>x[0])],['spk','🗣️ Speaking',['spk']],['wri','✍️ Writing',['wri']],['more','⭐ Ôn tập & Key',TAIL.map(x=>x[0])]];
const secOf=id=>SECS.find(s=>s[2].includes(id))||SECS[0];
function totalFor(id){if(id==='words')return 0;if(['miss','order'].includes(id))return SPI().length;if(id==='match')return W.length;const EXL=exList(id);if(EXL)return EXL.reduce((a,x)=>a+exCount(x),0);if(id==='spk')return SPK.length;if(id==='wri')return WRT.length;const g=U.G.find(x=>x.id===id);if(g)return gItems(g).length;return 0}
function tabsBar(){const T=$('#tabs');const ne=Object.keys(st.err).filter(w=>!st.fixed[w]).length;const cur=secOf(st.tab);
 const sub=id=>{const l=(ALL.find(x=>x[0]===id)||[id,id])[1];const c=secCount(id);const tot=totalFor(id);
  const bb=Math.max(0,...[1,2,3].map(k=>(st.best||{})[id+k]||0));const cnt=id==='fix'?(ne?`<span class="cnt">${ne}</span>`:''):tot?`<span class="cnt">${c.d}/${tot}</span>`:id==='hunt'&&st.hunt_win?`<span class="cnt">💎${st.hunt_win}</span>`:bb?`<span class="cnt">🏆${bb}</span>`:'';
  return `<button data-tab="${id}" class="${st.tab===id?'on':''} s-${cur[0]}">${l}${cnt}</button>`};
 T.innerHTML=`<div class="secs">${SECS.filter(s=>s[2].length).map(s=>{let d=0,t=0;s[2].forEach(id=>{d+=secCount(id).d;t+=totalFor(id)});return `<button data-sec="${s[0]}" class="sec s-${s[0]} ${s===cur?'on':''}">${s[1]}${t?`<span class="cnt">${d}/${t}</span>`:''}</button>`}).join('')}</div><div class="subs">${cur[2].map(sub).join('')}</div>`}


/* ================= GAME TIMER + LEVELS (dùng chung) ================= */
let GT=null;
function tStart(sec,onEnd){tStop();sec=Math.max(5,Math.round(sec/Math.min(SPD(),1.25)));GT={left:sec,tot:sec,onEnd,iv:setInterval(()=>{if(!GT||GT.pause||document.hidden)return;GT.left--;tPaint();if(GT.left<=5&&GT.left>0)sfx('tick');if(GT.left<=0){const f=GT.onEnd;tStop();f&&f()}},1000)};tPaint()}
function tStop(){if(GT){clearInterval(GT.iv);GT=null}}
function tPaint(){const e=$('#gt');if(!e)return;if(!GT){e.style.visibility='hidden';return}e.style.visibility='';e.querySelector('b').textContent=GT.left+'s';e.querySelector('i').style.width=(GT.left/GT.tot*100)+'%';e.classList.toggle('low',GT.left<=10)}
const tBar=()=>`<div class="gt" id="gt"><span>⏱</span><div class="tb"><i></i></div><b></b><button class="btn ghost sm" id="gtP" title="Tạm dừng">⏸</button></div>`;

/* tốc độ game chung (cô chỉnh): 0.5× … 1.5× — ảnh hưởng tốc độ bay/nhảy và thời gian đồng hồ */
const SPDS=[[.5,'🐌 Rất chậm'],[.75,'🐢 Chậm'],[1,'🙂 Vừa'],[1.5,'🚀 Nhanh'],[2.2,'⚡ Siêu nhanh'],[3,'🔥 Tên lửa']];
const SPD=()=>st.gspd||1;
const spdBar=()=>`<label class="spd">Tốc độ <select id="gspd">${SPDS.map(([v,l])=>`<option value="${v}" ${SPD()===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
const LVN=['🌱 Level 1','🌿 Level 2','🌳 Level 3'];
function lvBar(game,info){const lv=st.lv[game]||1;return `<div class="seg lv">${[1,2,3].map(k=>`<button data-lv="${game}" data-k="${k}" class="${lv===k?'on':''}" title="${esc(info?info[k-1]:'')}">${LVN[k-1]}</button>`).join('')}</div>`}
const LV=g=>st.lv[g]||1;
function best(game,score){const k=game+LV(game);st.best=st.best||{};const old=st.best[k]||0;if(score>old){st.best[k]=score;save();return true}return false}
const bestTxt=game=>{const b=(st.best||{})[game+LV(game)];return b?`<span class="pill">🏆 Kỷ lục L${LV(game)}: ${b}</span>`:''};

/* ================= WORDS ================= */
function vWords(){const m=$('#view');
 m.innerHTML=`<h1 class="title">${UL}${esc(U.title)}</h1><p class="lead">${esc(U.vi)} · <span class="bookb">📘 ${esc(U.book)} · Cambridge</span> <span class="hint">${esc(U.page)}</span>${U.bq?`<br><span class="bq">❓ Big Question: <b>${esc(U.bq)}</b> ${sayBtn(U.bq,'sm')}</span>`:''}</p>
 <div class="card row"><button class="btn red" id="radio">📻 Radio cả bài</button><button class="btn ghost" id="radio2">🔁 Nghe &amp; nhắc lại</button>
 <button class="btn ghost" id="viT">${st.vi?'🙈 Ẩn nghĩa':'👀 Hiện nghĩa'}</button><span class="hint">Bấm thẻ để nghe · 🎤 để học sinh đọc, AI nghe và chấm sao ⭐⭐⭐</span></div>
 <div class="wgrid ${st.vi?'':'nov'}" id="wg">${W.map((x,i)=>`<div class="wc" data-wi="${i}"><span class="stars">${'⭐'.repeat(st.stars[x.w]||0)}</span><div class="im">${pic(x.img)}</div><div class="w">${esc(x.w)}</div><div class="ipa">${esc(x.ipa)} · <i>${esc(x.pos)}</i></div><div class="vi">${esc(x.vi)}</div>
 <div class="tools"><button class="say" data-say="${esc(x.w)}">🔊</button><button class="say" data-slow="${esc(x.w)}" title="Nghe chậm">🐢</button><button class="mic" data-micw="${i}">🎤</button></div><div class="heard" id="hw${i}" hidden></div></div>`).join('')}</div>`;
 $('#viT').onclick=()=>{st.vi=!st.vi;save();vWords()};
 $('#radio').onclick=()=>radio(false);$('#radio2').onclick=()=>radio(true)}
let radioOn=false;
function radio(rep){if(radioOn){radioOn=false;stopVoice();$$('.wc.play').forEach(e=>e.classList.remove('play'));toast('⏹ Dừng radio');return}
 radioOn=true;let i=0;const go=()=>{if(!radioOn||st.tab!=='words')return;$$('.wc.play').forEach(e=>e.classList.remove('play'));if(i>=W.length){radioOn=false;sfx('end');return}
  const el=$(`.wc[data-wi="${i}"]`);el.classList.add('play');el.scrollIntoView({block:'nearest',behavior:'smooth'});const w=W[i].w;i++;
  speak(w,()=>setTimeout(()=>{if(!rep){go();return}speak(w,()=>setTimeout(go,2200))},rep?900:700))};go();toast(rep?'🔁 Nghe 2 lần rồi cả lớp nhắc lại nhé!':'📻 Radio đang phát…')}

/* ================= MISSING LETTERS ================= */
let MS=null;const MS_T=[150,120,90];
function newMiss(){const ord=shuffle(SPI());MS={ord,i:0,cur:null,ok:0,timeup:false,started:false};nextMiss()}
function nextMiss(){if(MS.i>=MS.ord.length){MS.cur=null;return}const w=W[MS.ord[MS.i]].w;const L=w.split('');
 const idx=L.map((c,i)=>i).filter(i=>/[a-z]/i.test(L[i]));const lv=LV('miss');let n=lv===1?1:lv===2?Math.max(2,Math.round(idx.length*.4)):Math.max(2,Math.ceil(idx.length*.6));n=Math.min(n,idx.length);
 let pickI=shuffle(idx).slice(0,n);if(lv===1){const v=idx.filter(i=>/[aeiou]/.test(L[i]));if(v.length)pickI=[rnd(v)]}
 const miss=pickI.sort((a,b)=>a-b);const need=miss.map(i=>L[i].toLowerCase());const pool=[...new Set('abcdefghijklmnoprstuwy'.split(''))].filter(c=>!need.includes(c));
 const tiles=shuffle(need.concat(shuffle(pool).slice(0,lv===1?2:lv===2?3:5)));MS.cur={w,L,miss,fill:{},tiles,used:{},wrong:false}}
function vMiss(){if(!MS)newMiss();const m=$('#view');
 const top=`<h1 class="title">🔤 Missing letters · Điền chữ còn thiếu</h1><div class="gtop">${lvBar('miss',['1 chữ (nguyên âm) · 150 giây','~40% chữ · 120 giây','hơn nửa số chữ · 90 giây'])}${spdBar()}${bestTxt('miss')}<button class="btn ghost sm" id="mRe">↺ Chơi lại</button></div>
 <div class="gtop"><div class="prog"><i style="width:${MS.i/SPI().length*100}%"></i></div><b>${Math.min(MS.i+1,SPI().length)}/${SPI().length}</b><span class="pill">⭐ ${MS.ok}</span>${tBar()}</div>`;
 if(!MS.cur||MS.timeup){tStop();m.innerHTML=top+gameEnd('miss',MS.ok,SPI().length,MS.timeup);tPaint();return}
 if(!MS.started){MS.started=true;tStart(MS_T[LV('miss')-1],()=>{MS.timeup=true;sfx('end');st.tab==='miss'&&vMiss()})}
 const C=MS.cur;const nb=C.miss.find(i=>!C.fill[i]);
 m.innerHTML=top+`<div class="stage"><div class="bigpic">${pic(W[MS.ord[MS.i]].img)}</div><div>${sayBtn(C.w)} <button class="btn ghost sm" data-say="${esc(spellText(C.w))}">🔡 Đánh vần</button></div>
 <div class="slots">${C.L.map((c,i)=>{if(!C.miss.includes(i))return `<span class="slot fix">${esc(c)}</span>`;return C.fill[i]?`<span class="slot got">${esc(c)}</span>`:`<span class="slot blank ${i===nb?'cur':''}">&nbsp;</span>`}).join('')}</div>
 <div class="tiles">${C.tiles.map((t,i)=>`<button class="tile t${i%8} ${C.used[i]?'used':''}" data-mt="${i}">${t}</button>`).join('')}</div><div class="done-msg" id="mdm"></div></div>`;tPaint()}
function missTap(i,btn){const C=MS.cur;if(!C||C.used[i]||MS.timeup)return;const nb=C.miss.find(k=>!C.fill[k]);if(nb==null)return;const t=C.tiles[i];
 if(t===C.L[nb].toLowerCase()){C.fill[nb]=1;C.used[i]=1;sfx('pick');
  if(C.miss.every(k=>C.fill[k])){mark('miss',C.w,!C.wrong);if(!C.wrong)MS.ok++;vMiss();$('#mdm').textContent=C.wrong?'✔ '+C.w:'⭐ '+praise(true);if(!C.wrong){sfx('ok');plusFor()}speak(C.w);setTimeout(()=>{if(st.tab!=='miss'||MS.cur!==C)return;MS.i++;nextMiss();vMiss()},1500)}else vMiss()}
 else{btn.classList.remove('bad');void btn.offsetWidth;btn.classList.add('bad');if(!C.wrong){C.wrong=true;logErr(C.w)}sfx('no')}}

/* ================= LETTER ORDER ================= */
let OS=null;const OS_T=[150,120,90];
function newOrder(){OS={ord:shuffle(SPI()),i:0,ok:0,timeup:false,started:false};nextOrder()}
function nextOrder(){if(OS.i>=OS.ord.length){OS.cur=null;return}const w=W[OS.ord[OS.i]].w;const L=w.replace(/ /g,'').split('');const lv=LV('order');
 let base=L.slice(lv===1?1:0);if(lv===3)base=base.concat(shuffle('bdfhkmprtw'.split('').filter(c=>!L.includes(c))).slice(0,2));
 let sh;let k=0;do{sh=shuffle(base)}while(sh.join('')===base.join('')&&k++<20);OS.cur={w,L,sh,put:lv===1?[L[0]]:[],used:{},wrong:false,hint:0}}
function vOrder(){if(!OS)newOrder();const m=$('#view');
 const top=`<h1 class="title">🧩 Letter order · Sắp xếp chữ cái</h1><div class="gtop">${lvBar('order',['cho sẵn chữ đầu · 150 giây','đủ chữ · 120 giây','có 2 chữ thừa · 90 giây'])}${spdBar()}${bestTxt('order')}<button class="btn ghost sm" id="oRe">↺ Chơi lại</button></div>
 <div class="gtop"><div class="prog"><i style="width:${OS.i/SPI().length*100}%"></i></div><b>${Math.min(OS.i+1,SPI().length)}/${SPI().length}</b><span class="pill">⭐ ${OS.ok}</span>${tBar()}</div>`;
 if(!OS.cur||OS.timeup){tStop();m.innerHTML=top+gameEnd('order',OS.ok,SPI().length,OS.timeup);tPaint();return}
 if(!OS.started){OS.started=true;tStart(OS_T[LV('order')-1],()=>{OS.timeup=true;sfx('end');st.tab==='order'&&vOrder()})}
 const C=OS.cur;m.innerHTML=top+`<div class="stage"><div class="bigpic">${pic(W[OS.ord[OS.i]].img)}</div><div>${sayBtn(C.w)} <button class="btn ghost sm" id="oHint">💡 Gợi ý</button></div>
 <div class="slots">${C.L.map((c,i)=>i<C.put.length?`<span class="slot got">${esc(c)}</span>`:`<span class="slot blank ${i===C.put.length?'cur':''}">${i<C.hint?`<span style="opacity:.35">${esc(c)}</span>`:'&nbsp;'}</span>`).join('')}</div>
 <div class="tiles">${C.sh.map((t,i)=>`<button class="tile t${i%8} ${C.used[i]?'used':''}" data-ot="${i}">${t}</button>`).join('')}</div><div class="done-msg" id="odm"></div></div>`;tPaint();
 $('#oHint').onclick=()=>{C.hint=Math.min(C.L.length,C.put.length+1);if(!C.wrong){C.wrong=true;logErr(C.w)}speak(spellText(C.w));vOrder()}}
function orderTap(i,btn){const C=OS.cur;if(!C||C.used[i]||OS.timeup)return;const need=C.L[C.put.length];
 if(C.sh[i]===need){C.put.push(need);C.used[i]=1;sfx('pick');if(C.put.length===C.L.length){mark('order',C.w,!C.wrong);if(!C.wrong)OS.ok++;vOrder();$('#odm').textContent=C.wrong?'✔ '+C.w:'⭐ '+praise(true);if(!C.wrong){sfx('ok');plusFor()}speak(C.w);setTimeout(()=>{if(st.tab!=='order'||OS.cur!==C)return;OS.i++;nextOrder();vOrder()},1500)}else vOrder()}
 else{btn.classList.remove('bad');void btn.offsetWidth;btn.classList.add('bad');if(!C.wrong){C.wrong=true;logErr(C.w)}sfx('no')}}

/* ================= MATCHING (L3 = lật thẻ trí nhớ) ================= */
let MT=null;const MT_T=[120,100,150];
function newMatch(){const lv=LV('match');const per=lv===1?4:6;const o=shuffle(W.map((_,i)=>i));const R=[];for(let i=0;i<o.length;i+=per)R.push(o.slice(i,i+per));if(R.length>1&&R[R.length-1].length<3){const last=R.pop();R[R.length-1]=R[R.length-1].concat(last)}
 MT={R,r:0,P:null,Wd:null,ok:{},wr:{},n:0,timeup:false,started:false,flip:[],lock:false};setRound()}
function setRound(){const ids=MT.R[MT.r];if(!ids)return;MT.pl=shuffle(ids);MT.wl=shuffle(ids);MT.cards=shuffle(ids.map(i=>({i,k:'p'})).concat(ids.map(i=>({i,k:'w'}))));MT.flip=[]}
function vMatch(){if(!MT)newMatch();const m=$('#view');const lv=LV('match');
 const top=`<h1 class="title">🔗 Matching · Nối hình với từ</h1><div class="gtop">${lvBar('match',['4 cặp mỗi lượt · 120 giây','6 cặp mỗi lượt · 100 giây','Lật thẻ trí nhớ · 150 giây'])}${spdBar()}${bestTxt('match')}<button class="btn ghost sm" id="tRe">↺ Chơi lại</button></div>
 <div class="gtop"><span class="pill">Lượt ${Math.min(MT.r+1,MT.R.length)}/${MT.R.length}</span><div class="prog"><i style="width:${Object.keys(MT.ok).length/W.length*100}%"></i></div><span class="pill">⭐ ${MT.n}</span>${tBar()}</div>`;
 if(MT.r>=MT.R.length||MT.timeup){tStop();m.innerHTML=top+gameEnd('match',MT.n,W.length,MT.timeup);tPaint();return}
 if(!MT.started){MT.started=true;tStart(MT_T[lv-1],()=>{MT.timeup=true;sfx('end');st.tab==='match'&&vMatch()})}
 if(lv===3){m.innerHTML=top+`<p class="hint">Lật 2 thẻ: tìm cặp <b>hình – từ</b> giống nhau. Nhớ vị trí nhé! 🧠</p><div class="memo">${MT.cards.map((c,j)=>{const open=MT.flip.includes(j)||MT.ok[c.i];return `<button class="mm ${open?'open':''} ${MT.ok[c.i]?'ok':''}" data-mm="${j}"><span class="back">❓</span><span class="front ${c.k==='w'?'kid w':''}">${c.k==='p'?`<span class="im">${pic(W[c.i].img)}</span>`:esc(W[c.i].w)}</span></button>`}).join('')}</div>`;tPaint();return}
 m.innerHTML=top+`<p class="hint">Bấm 1 hình rồi bấm từ đúng (hoặc ngược lại).</p><div class="mgrid"><div class="mcol">${MT.pl.map(i=>`<button class="mc ${MT.ok[i]?'ok':''} ${MT.P===i?'sel':''}" data-mp="${i}"><div class="im">${pic(W[i].img)}</div></button>`).join('')}</div>
 <div class="mcol">${MT.wl.map(i=>`<button class="mc w kid ${MT.ok[i]?'ok':''} ${MT.Wd===i?'sel':''}" data-mw="${i}">${esc(W[i].w)}</button>`).join('')}</div></div>`;tPaint()}
function roundDone(){if(MT.R[MT.r].every(i=>MT.ok[i])){setTimeout(()=>{MT.r++;if(MT.r<MT.R.length)setRound();else{sfx('win');confetti(70)}if(st.tab==='match')vMatch()},900)}}
function matchTry(){if(MT.P==null||MT.Wd==null||MT.timeup)return;const p=MT.P,w=MT.Wd;MT.P=MT.Wd=null;
 if(p===w){MT.ok[p]=1;if(!MT.wr[p])MT.n++;mark('match',W[p].w,!MT.wr[p]);sfx('ok');speak(W[p].w);plusFor();roundDone();vMatch()}
 else{MT.wr[p]=1;MT.wr[w]=1;logErr(W[p].w);vMatch();[`[data-mp="${p}"]`,`[data-mw="${w}"]`].forEach(s=>{const e=$(s);e&&e.classList.add('bad','shake')});sfx('no')}}
function memoTap(j){if(MT.lock||MT.timeup||MT.flip.includes(j))return;const c=MT.cards[j];if(MT.ok[c.i])return;MT.flip.push(j);sfx('whoosh');if(c.k==='w'||c.k==='p')speak(W[c.i].w);vMatch();
 if(MT.flip.length===2){const[a,b]=MT.flip.map(x=>MT.cards[x]);MT.lock=true;
  setTimeout(()=>{MT.lock=false;if(a.i===b.i&&a.k!==b.k){MT.ok[a.i]=1;MT.n++;mark('match',W[a.i].w,!MT.wr[a.i]);sfx('ok');plusFor();MT.flip=[];roundDone()}else{MT.wr[a.i]=1;sfx('no');MT.flip=[]}st.tab==='match'&&vMatch()},950)}}

/* kết thúc game chung */
function gameEnd(game,score,tot,timeup){const pc=tot?Math.round(score/tot*100):0;const s=pc>=90?'⭐⭐⭐':pc>=60?'⭐⭐':'⭐';const nb=best(game,score);if(!timeup&&pc>=90)setTimeout(()=>{sfx('win');confetti(70)},200);
 return `<div class="stage result"><div class="big">${timeup?'⏰':s}</div><h2>${timeup?'Hết giờ rồi!':pc>=90?'Excellent!':pc>=60?'Well done!':'Good try!'}</h2><p style="font-size:1.3em"><b>${score}/${tot}</b> từ đúng ngay lần đầu ${nb&&score?'· 🎉 Kỷ lục mới!':''}</p>${Object.keys(st.err).filter(w=>!st.fixed[w]).length?'<p>Các từ sai đã được gom vào tab <b>✍️ Sửa lỗi</b> để luyện chép.</p>':''}<div class="row" style="justify-content:center"><button class="btn red" data-again="1">↺ Chơi lại</button>${LV(game)<3?`<button class="btn gold" data-lv="${game}" data-k="${LV(game)+1}">⬆ Lên ${LVN[LV(game)]}</button>`:''}</div></div>`}

/* ================= ARCADE (chung cho Sky Shooter + Balloon Pop) ================= */
let SH=null;
const PLANE_C=['#d1495b','#2a9d8f','#e09f3e','#3d5a80','#8f5aa8','#5b8e3e'];
const planeSVG=c=>`<svg viewBox="0 0 120 64"><path d="M8 34 Q10 26 24 26 L92 24 Q112 24 116 32 Q112 40 92 40 L24 40 Q10 40 8 34Z" fill="${c}" stroke="#3a2a1e" stroke-width="3"/><path d="M60 26 L40 4 L52 4 L78 26Z M60 40 L40 60 L52 60 L78 40Z" fill="${c}" stroke="#3a2a1e" stroke-width="3"/><path d="M12 30 L4 12 L14 12 L26 27Z" fill="${c}" stroke="#3a2a1e" stroke-width="3"/><circle cx="96" cy="31" r="4" fill="#bfe6ff" stroke="#3a2a1e" stroke-width="2"/><circle cx="84" cy="31" r="4" fill="#bfe6ff" stroke="#3a2a1e" stroke-width="2"/><circle cx="72" cy="31" r="4" fill="#bfe6ff" stroke="#3a2a1e" stroke-width="2"/></svg>`;
const balSVG=c=>`<svg viewBox="0 0 60 90" class="bsvg"><path d="M30 2 C12 2 3 18 3 32 C3 50 20 62 28 66 L26 72 L34 72 L32 66 C40 62 57 50 57 32 C57 18 48 2 30 2Z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><ellipse cx="19" cy="22" rx="6" ry="10" fill="#fff" opacity=".45"/><path d="M30 72 Q24 80 32 88" stroke="#7a6a5a" stroke-width="2" fill="none"/></svg>`;
const AR={shoot:{name:'✈️ Sky Shooter · Bắn máy bay',T:[90,75,60],SP:[70,105,150],max:4,how:'Máy bay chở từ vựng bay qua bầu trời.<br>Nghe đọc, nhìn hình rồi <b>bấm đúng máy bay</b> để bắn! 💥<br>Sai 3 lần hoặc hết giờ là kết thúc.'},
 pop:{name:'🎈 Balloon Pop · Bắn bóng bay',T:[75,60,50],SP:[60,85,115],max:[3,5,6],how:'Bóng bay mang chữ bay lên trời 🎈<br>Nghe đọc rồi <b>chọc vỡ đúng quả bóng</b>!<br>Level 3: chỉ được nghe, không có hình.'}};
function vArcade(g){const m=$('#view');const A=AR[g];const lv=LV(g);const md=g==='shoot'?(st.smode||1):(lv===3?2:1);
 m.innerHTML=`<h1 class="title">${A.name}</h1><div class="gtop">${spdBar()}${lvBar(g,g==='shoot'?['bay chậm · 90 giây','bay vừa · 75 giây','bay nhanh · 60 giây']:['3 bóng · có hình · 75 giây','5 bóng · có hình · 60 giây','6 bóng · chỉ nghe · 50 giây'])}
 ${g==='shoot'?`<div class="seg">${[[1,'🎯 Nhìn hình'],[2,'🎧 Chỉ nghe'],[3,'🔤 Đọc chữ → bắn hình']].map(([k,l])=>`<button data-smode="${k}" class="${md===k?'on':''}">${l}</button>`).join('')}</div>`:''}${bestTxt(g)}</div>
 <div class="gtop">${tBar()}</div>
 <div class="sky ${g==='pop'?'pop':''}" id="sky"><span class="cl" style="top:6%;animation-duration:60s">☁️</span><span class="cl" style="top:30%;animation-duration:85s;animation-delay:-30s">☁️</span><span class="cl" style="top:55%;animation-duration:70s;animation-delay:-50s;font-size:2.4em">☁️</span>
 <div class="hud"><span class="b" id="shS">⭐ 0</span><span class="b" id="shH">❤️❤️❤️</span><span class="b" id="shN">🎯 0</span><span style="flex:1"></span><button class="b btn sm ghost" id="shStop" style="pointer-events:auto">⏸</button></div>
 <div class="cannon"><div class="tgt" id="shT"></div></div>
 <div class="overlay" id="shO"><div style="font-size:4em">${g==='shoot'?'✈️💥':'🎈🎈🎈'}</div><h2>${A.name.split('·')[0]}</h2><p>${A.how}</p><button class="btn red" id="shGo" style="font-size:1.4em">▶ Bắt đầu</button></div></div>`;
 $('#shGo').onclick=()=>startArc(g);$('#shStop').onclick=pauseArc;tPaint()}
function pauseArc(){if(!SH)return;SH.pause=!SH.pause;if(GT)GT.pause=SH.pause;$('#shStop').textContent=SH.pause?'▶':'⏸';if(!SH.pause){SH.t0=performance.now();loop()}}
function startArc(g){stopShoot();const sky=$('#sky');$('#shO').style.display='none';const lv=LV(g);
 SH={g,sky,pl:[],score:0,hearts:3,hits:0,pause:false,t0:performance.now(),spawnT:0,used:[],combo:0,md:g==='shoot'?(st.smode||1):(lv===3?2:1)};
 tStart(AR[g].T[lv-1],()=>endShoot(true));nextTarget();spawn(true);loop()}
function stopShoot(){if(SH){SH.dead=true;SH.pl.forEach(p=>p.el.remove())}SH=null}
function nextTarget(){const pool=W.map((_,i)=>i).filter(i=>!SH.used.includes(i));if(!pool.length)SH.used=[];const i=rnd(pool.length?pool:W.map((_,i)=>i));SH.used.push(i);SH.tg=i;const md=SH.md;
 $('#shT').innerHTML=`${md===2?'<span style="font-size:3em">🎧</span>':md===3?`<span class="lbl kid">${esc(W[i].w)}</span>`:`<div class="im">${pic(W[i].img)}</div>`}<button class="say" data-say="${esc(W[i].w)}">🔊</button>`;
 setTimeout(()=>SH&&SH.tg===i&&speak(W[i].w),250)}
function spawn(forceTarget){const S=SH;if(!S)return;const H=S.sky.clientHeight,Wd=S.sky.clientWidth;const onScreen=S.pl.map(p=>p.i);const lv=LV(S.g);
 let i;if(forceTarget||(!onScreen.includes(S.tg)&&Math.random()<.55))i=S.tg;else{const others=W.map((_,k)=>k).filter(k=>k!==S.tg&&!onScreen.includes(k));i=others.length?rnd(others):S.tg}
 const el=document.createElement('div');const spd=AR[S.g].SP[lv-1]*SPD()*(0.85+Math.random()*.35);let p;
 if(S.g==='shoot'){const lanes=[.1,.27,.44,.61].map(f=>f*H);const busy=S.pl.map(p=>p.lane);const free=[0,1,2,3].filter(k=>!busy.includes(k));if(!free.length)return;const lane=rnd(free);
  const l2r=Math.random()<.5;el.className='plane'+(l2r?' l2r':'');const tag=S.md===3?`<span class="tag"><span class="im">${pic(W[i].img)}</span></span>`:`<span class="tag kid">${esc(W[i].w)}</span>`;
  el.innerHTML=l2r?tag+planeSVG(rnd(PLANE_C)):planeSVG(rnd(PLANE_C))+tag;S.sky.appendChild(el);const w=el.offsetWidth;p={el,i,lane,x:l2r?-w:Wd,y:lanes[lane],vx:l2r?spd:-spd,vy:0,w}}
 else{const cols=6;const busy=S.pl.map(p=>p.lane);const free=[...Array(cols).keys()].filter(k=>!busy.includes(k));if(!free.length)return;const lane=rnd(free);
  el.className='balloon';el.innerHTML=balSVG(rnd(PLANE_C))+`<span class="bw kid">${esc(W[i].w)}</span>`;S.sky.appendChild(el);const w=el.offsetWidth;
  p={el,i,lane,x:(lane+.5)*(Wd/cols)-w/2,y:H,vx:0,vy:-spd,w,h:el.offsetHeight,ph:Math.random()*6}}
 S.pl.push(p);el.style.transform=`translate(${p.x}px,${p.y}px)`;el.onpointerdown=e=>{e.preventDefault();shot(p)}}
function loop(){const S=SH;if(!S||S.dead||S.pause)return;const now=performance.now();const dt=Math.min(.05,(now-S.t0)/1000);S.t0=now;const Wd=S.sky.clientWidth;const mx=S.g==='shoot'?4:[3,5,6][LV('pop')-1];
 S.pl.slice().forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;let x=p.x;if(S.g==='pop'){p.ph+=dt*2*SPD();x+=Math.sin(p.ph)*10}p.el.style.transform=`translate(${x}px,${p.y}px)`;
  if((p.vx>0&&p.x>Wd+10)||(p.vx<0&&p.x<-p.w-10)||(p.vy<0&&p.y<-p.h-10)){p.el.remove();S.pl.splice(S.pl.indexOf(p),1)}});
 S.spawnT-=dt;if(S.spawnT<=0&&S.pl.length<mx){spawn(!S.pl.some(p=>p.i===S.tg)&&Math.random()<.7);S.spawnT=((S.g==='pop'?.7:1.1)+Math.random()*1.1)/SPD()}
 if(!['shoot','pop'].includes(st.tab)){stopShoot();return}requestAnimationFrame(loop)}
function shot(p){const S=SH;if(!S||S.pause||p.dead)return;const sky=S.sky.getBoundingClientRect(),r=p.el.getBoundingClientRect();const tx=r.left-sky.left+r.width/2,ty=r.top-sky.top+r.height/2;
 const fin=()=>{if(!SH||SH!==S)return;
  if(p.i===S.tg){p.dead=1;const b=document.createElement('span');b.className='boom';b.textContent=S.g==='pop'?'🎉':'💥';b.style.left=tx+'px';b.style.top=ty+'px';S.sky.appendChild(b);setTimeout(()=>b.remove(),800);
   p.el.remove();S.pl.splice(S.pl.indexOf(p),1);sfx(S.g==='pop'?'pop':'boom');S.combo++;const add=10+(S.combo>1?5*(S.combo-1):0);S.score+=add;S.hits++;mark(S.g,W[p.i].w,true);
   const pt=document.createElement('span');pt.className='pts';pt.textContent='+'+add+(S.combo>1?' 🔥x'+S.combo:'');pt.style.left=tx+'px';pt.style.top=ty+'px';S.sky.appendChild(pt);setTimeout(()=>pt.remove(),1000);
   setTimeout(()=>speak(W[p.i].w),300);plusFor();hud();nextTarget()}
  else{p.el.classList.add('miss');S.combo=0;S.hearts--;sfx('no');logErr(W[S.tg].w);mark(S.g,W[S.tg].w,false);toast(`Đây là “${W[p.i].w}” – tìm ${S.md===2?'từ cô đọc':'“'+W[S.tg].w+'”'} nha!`,1600);hud();if(S.hearts<=0)endShoot(false)}};
 if(S.g==='pop'){fin();return}
 const mi=document.createElement('i');mi.className='missile';mi.style.left=(sky.width/2)+'px';mi.style.top=(sky.height-80)+'px';S.sky.appendChild(mi);sfx('shoot');requestAnimationFrame(()=>{mi.style.left=tx+'px';mi.style.top=ty+'px'});setTimeout(()=>{mi.remove();fin()},290)}
function hud(){if(!SH)return;$('#shS').textContent='⭐ '+SH.score;$('#shH').textContent='❤️'.repeat(SH.hearts)+'🤍'.repeat(3-SH.hearts);$('#shN').textContent=`🎯 ${SH.hits}`}
function endShoot(timeEnd){const S=SH;if(!S)return;S.dead=true;tStop();S.pl.forEach(p=>p.el.remove());const sc=S.score;const nb=best(S.g,sc);tabsBar();SH=null;const win=timeEnd&&S.hits>=6;tPaint();
 const o=$('#shO');if(!o)return;o.style.display='flex';o.innerHTML=`<div style="font-size:4em">${win?'🏆':timeEnd?'⏰':'💔'}</div><h2>${win?'Mission complete!':timeEnd?'Time’s up!':'Game over!'}</h2><p style="font-size:1.4em">⭐ <b>${sc}</b> điểm · trúng ${S.hits} ${nb&&sc?'· 🎉 Kỷ lục mới!':''}</p><div class="row" style="justify-content:center"><button class="btn red" id="shGo" style="font-size:1.3em">↺ Chơi lại</button>${LV(S.g)<3?`<button class="btn gold" data-lv="${S.g}" data-k="${LV(S.g)+1}">⬆ Lên ${LVN[LV(S.g)]}</button>`:''}</div>`;
 $('#shGo').onclick=()=>startArc(S.g);if(win){sfx('win');confetti(80)}else sfx('end')}

/* ================= WHACK-A-MOLE (Đập chuột chũi) ================= */
let WM=null;const WM_T=[60,60,50],WM_UP=[2600,1900,1400];
function vWhack(){const m=$('#view');const lv=LV('whack');const n=lv===1?6:9;
 m.innerHTML=`<h1 class="title">🔨 Whack-a-mole · Đập chuột chũi</h1><div class="gtop">${lvBar('whack',['6 hang · chậm · 60 giây','9 hang · nhanh hơn · 60 giây','9 hang · chỉ nghe · 50 giây'])}${spdBar()}${bestTxt('whack')}</div><div class="gtop">${tBar()}<span class="pill" id="wmS">⭐ 0</span></div>
 <div class="field" id="field"><div class="wtg" id="wmT"></div><div class="holes n${n}">${Array.from({length:n},(_,k)=>`<div class="hole" data-h="${k}"><div class="mole" id="mo${k}"></div><span class="dirt"></span></div>`).join('')}</div>
 <div class="overlay" id="wmO"><div style="font-size:4em">🐹🔨</div><h2>Whack-a-mole</h2><p>Chuột chũi giơ bảng từ vựng lên khỏi hang!<br>Nghe đọc, nhìn hình rồi <b>đập đúng chú chuột</b> mang từ đó. Đập sai bị trừ điểm nha 😜</p><button class="btn red" id="wmGo" style="font-size:1.4em">▶ Bắt đầu</button></div></div>`;
 $('#wmGo').onclick=startWhack;tPaint()}
function startWhack(){stopWhack();const lv=LV('whack');const n=lv===1?6:9;$('#wmO').style.display='none';WM={n,score:0,hits:0,up:{},tm:{},tg:null,dead:false,used:[]};wmTarget();tStart(WM_T[lv-1],endWhack);wmTick()}
function stopWhack(){if(WM){WM.dead=true;Object.values(WM.tm).forEach(clearTimeout);clearTimeout(WM.loop)}WM=null}
function wmTarget(){const pool=W.map((_,i)=>i).filter(i=>!WM.used.includes(i));if(!pool.length)WM.used=[];const i=rnd(pool.length?pool:W.map((_,i)=>i));WM.used.push(i);WM.tg=i;
 $('#wmT').innerHTML=`${LV('whack')===3?'<span style="font-size:2.6em">🎧</span>':`<span class="im">${pic(W[i].img)}</span>`}<button class="say" data-say="${esc(W[i].w)}">🔊</button>`;setTimeout(()=>WM&&WM.tg===i&&speak(W[i].w),200)}
function wmTick(){if(!WM||WM.dead)return;if(st.tab!=='whack'){stopWhack();tStop();return}const lv=LV('whack');const free=[...Array(WM.n).keys()].filter(k=>WM.up[k]==null);const upN=Object.keys(WM.up).length;
 if(free.length&&upN<(lv===1?3:4)){const h=rnd(free);const hasT=Object.values(WM.up).includes(WM.tg);const i=!hasT&&Math.random()<.6?WM.tg:rnd(W.map((_,k)=>k).filter(k=>!Object.values(WM.up).includes(k)));moleUp(h,i)}
 WM.loop=setTimeout(wmTick,(lv===1?700:500)/SPD())}
function moleUp(h,i){WM.up[h]=i;const el=$('#mo'+h);el.innerHTML=`<span class="mface">${one('1f439')}</span><span class="sign kid">${esc(W[i].w)}</span>`;el.className='mole up';
 WM.tm[h]=setTimeout(()=>moleDown(h),WM_UP[LV('whack')-1]/SPD()*(0.8+Math.random()*.4))}
function moleDown(h){if(!WM)return;clearTimeout(WM.tm[h]);delete WM.up[h];const el=$('#mo'+h);if(el){el.className='mole'}}
function whack(h){if(!WM||WM.dead)return;const i=WM.up[h];if(i==null)return;const el=$('#mo'+h);
 if(i===WM.tg){WM.score+=10;WM.hits++;el.className='mole up hit';sfx('pop');sfx('ok');mark('whack',W[i].w,true);speak(W[i].w);plusFor();setTimeout(()=>moleDown(h),350);wmTarget()}
 else{WM.score=Math.max(0,WM.score-5);el.classList.add('wrong');sfx('chomp');logErr(W[WM.tg].w);mark('whack',W[WM.tg].w,false);toast(`Chú này là “${W[i].w}” 😜`,1200);setTimeout(()=>moleDown(h),400)}
 $('#wmS').textContent='⭐ '+WM.score}
function endWhack(){if(!WM)return;const S=WM;stopWhack();const nb=best('whack',S.score);const o=$('#wmO');if(!o)return;o.style.display='flex';const win=S.hits>=8;
 o.innerHTML=`<div style="font-size:4em">${win?'🏆':'⏰'}</div><h2>${win?'Super hammer!':'Time’s up!'}</h2><p style="font-size:1.4em">⭐ <b>${S.score}</b> điểm · đập trúng ${S.hits} ${nb&&S.score?'· 🎉 Kỷ lục mới!':''}</p><div class="row" style="justify-content:center"><button class="btn red" id="wmGo">↺ Chơi lại</button>${LV('whack')<3?`<button class="btn gold" data-lv="whack" data-k="${LV('whack')+1}">⬆ Lên ${LVN[LV('whack')]}</button>`:''}</div>`;$('#wmGo').onclick=startWhack;sfx(win?'win':'end');if(win)confetti(70)}

/* ================= SPELLING RACE (Đua xe chính tả) ================= */
let RC=null;const RC_N=8,RC_CPU=[70,50,36];
function vRace(){const m=$('#view');const lv=LV('race');
 const top=`<h1 class="title">🏎️ Spelling Race · Đua xe chính tả</h1><div class="gtop">${lvBar('race',['xe máy chạy chậm · có chữ đầu','xe máy chạy vừa','xe máy chạy nhanh · chỉ nghe'])}${spdBar()}${bestTxt('race')}<button class="btn ghost sm" id="rcRe">↺ Đua lại</button></div><div class="gtop">${tBar()}</div>`;
 if(!RC||RC.over){const R=RC;m.innerHTML=top+`<div class="stage result">${R&&R.over?`<div class="big">${R.win?'🏆':'🤖'}</div><h2>${R.win?'You win!':'Robot thắng rồi!'}</h2><p style="font-size:1.3em">Gõ đúng <b>${R.pos}/${RC_N}</b> từ · ${R.sec}s ${R.nb?'· 🎉 Kỷ lục mới!':''}</p>`:`<div class="big">🏎️💨🤖</div><h2>Spelling Race</h2><p>Nhìn hình, nghe đọc rồi <b>gõ đúng từ</b> để xe của em chạy lên 1 chặng.<br>Về đích (${RC_N} từ) trước xe Robot là thắng! 🏁</p>`}
 <div class="row" style="justify-content:center"><button class="btn red" id="rcGo" style="font-size:1.3em">▶ ${R&&R.over?'Đua lại':'Bắt đầu'}</button>${R&&R.over&&R.win&&lv<3?`<button class="btn gold" data-lv="race" data-k="${lv+1}">⬆ Lên ${LVN[lv]}</button>`:''}</div></div>`;$('#rcGo').onclick=startRace;tPaint();return}
 const w=W[RC.ord[RC.pos]];
 m.innerHTML=top+`<div class="track"><div class="lane"><span class="car me" style="left:${RC.pos/RC_N*88}%">${one('1f3ce')}</span><span class="who">${esc(curName()||'Em')}</span></div><div class="lane"><span class="car cpu" id="cpu" style="left:${RC.cpu/RC_N*88}%">${one('1f916')}</span><span class="who">Robot</span></div><span class="flag">🏁</span></div>
 <div class="stage"><div class="bigpic" style="height:7em">${lv===3?'<span style="font-size:5em">🎧</span>':pic(w.img)}</div>${sayBtn(w.w)}
 <div style="margin-top:.5em"><input class="typebox" id="rcIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${lv===1?esc(w.w[0])+'…':'gõ từ…'}"></div><p class="hint">Gõ xong bấm Enter ⏎ · ${RC.pos}/${RC_N}</p></div>`;tPaint();
 const inp=$('#rcIn');inp.focus();setTimeout(()=>RC&&!RC.over&&speak(w.w),200);
 inp.onkeydown=e=>{if(e.key!=='Enter')return;const v=nw(inp.value);if(!v)return;if(v===nw(w.w)){RC.pos++;sfx('ok');mark('race',w.w,!RC.wr[w.w]);plusFor();if(RC.pos>=RC_N)raceEnd(true);else vRace()}else{RC.wr[w.w]=1;inp.classList.add('badf','shake');sfx('no');logErr(w.w);setTimeout(()=>{inp.classList.remove('badf','shake');inp.value=''},500);toast('Chưa đúng! Nghe lại và thử nữa nha 💪',1300);speak(spellText(w.w))}};
 inp.oninput=()=>{if(nw(inp.value)===nw(w.w))inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))}}
function startRace(){stopRace();RC={ord:shuffle(SPI()).concat(shuffle(SPI())),pos:0,cpu:0,wr:{},t0:Date.now(),over:false};
 const lv=LV('race');RC.iv=setInterval(()=>{if(!RC||RC.over||document.hidden)return;if(st.tab!=='race'){stopRace();return}RC.cpu+=RC_N*SPD()/(RC_CPU[lv-1]*10);const c=$('#cpu');if(c)c.style.left=(Math.min(RC.cpu,RC_N)/RC_N*88)+'%';if(RC.cpu>=RC_N)raceEnd(false)},100);
 tStart(RC_CPU[lv-1],()=>{});vRace()}
function stopRace(){if(RC){clearInterval(RC.iv)}}
function raceEnd(win){RC.over=true;RC.win=win;clearInterval(RC.iv);tStop();RC.sec=Math.round((Date.now()-RC.t0)/1000);RC.nb=win&&best('race',Math.max(1,200-RC.sec));sfx(win?'win':'end');if(win)confetti(90);vRace()}

/* ================= TREASURE HUNT ================= */
let TH=null;const TH_N=[8,10,12],TH_T=[20,12,8];
function spots(){const n=TH_N[LV('hunt')-1];return Array.from({length:n},(_,i)=>[6+i*(84/(n-1)),i%2?40:68])}
function newHunt(){TH={pos:0,hearts:3,q:null,SP:spots()};huntQ()}
function huntQ(){const i=rnd(SPI());const t=rnd(['lp','pw','ml','lp','pw']);const others=shuffle(W.map((_,k)=>k).filter(k=>k!==i)).slice(0,3);const o=shuffle([i].concat(others));
 let q={i,t,o,tried:{}};if(t==='ml'){const w=W[i].w;const idx=w.split('').map((c,k)=>k).filter(k=>/[a-z]/.test(w[k]));const k=rnd(idx);const ab='abcdefghilmnoprstuy'.split('').filter(c=>c!==w[k]);q.k=k;q.lo=shuffle([w[k]].concat(shuffle(ab).slice(0,3)))}TH.q=q;
 setTimeout(()=>{if(TH&&TH.q===q&&st.tab==='hunt'&&t==='lp')speak(W[i].w)},400)}
function vHunt(){if(!TH)newHunt();const m=$('#view');const q=TH.q;const SP=TH.SP,N=SP.length;
 const map=`<div class="map" id="map"><svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${SP.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2"/></svg>
 ${SP.map((p,k)=>`<span class="stone ${k<TH.pos?'done':''}" style="left:${p[0]}%;top:${p[1]}%">${k===N-1?'':k+1}</span>`).join('')}
 <span class="chest" style="left:${SP[N-1][0]}%;top:${SP[N-1][1]}%">${one(TH.pos>=N-1?'1f48e':'1f9f0')}</span>
 <span class="hero" style="left:${SP[Math.min(TH.pos,N-1)][0]}%;top:${SP[Math.min(TH.pos,N-1)][1]}%">${one('1f9d2')}</span><span class="croc" id="croc" style="left:-20%;top:50%">${one('1f40a')}</span></div>`;
 const top=`<h1 class="title">🗺️ Treasure Hunt · Tìm kho báu</h1><div class="gtop">${lvBar('hunt',['8 bước · 20 giây/câu','10 bước · 12 giây/câu','12 bước · 8 giây/câu'])}${spdBar()}<button class="btn ghost sm" id="hRe">↺ Chơi lại</button></div>
 <div class="gtop"><span class="hearts">${'❤️'.repeat(Math.max(0,TH.hearts))}${'🤍'.repeat(3-Math.max(0,TH.hearts))}</span><span class="pill">Bước ${TH.pos}/${N-1}</span>${tBar()}</div>`;
 if(TH.pos>=N-1||TH.hearts<=0){tStop();const win=TH.pos>=N-1;m.innerHTML=top+map+`<div class="stage result"><div class="big">${win?'💎🎉':'🐊💔'}</div><h2>${win?'You found the treasure!':'Oh no! Try again!'}</h2><div class="row" style="justify-content:center"><button class="btn red" id="hRe2">↺ Phiêu lưu lần nữa</button>${win&&LV('hunt')<3?`<button class="btn gold" data-lv="hunt" data-k="${LV('hunt')+1}">⬆ Lên ${LVN[LV('hunt')]}</button>`:''}</div></div>`;tPaint();return}
 const w=W[q.i];let body='';
 if(q.t==='lp')body=`<p class="gq">🎧 Listen and choose the picture. ${sayBtn(w.w)}</p><div class="opts">${q.o.map((k,j)=>`<button class="opt pic ${q.tried[k]?'bad':''}" data-ho="${k}"><b class="k">${'ABCD'[j]}</b><span class="im">${pic(W[k].img)}</span></button>`).join('')}</div>`;
 else if(q.t==='pw')body=`<div class="bigpic" style="height:7em">${pic(w.img)}</div><p class="gq" style="font-size:1.3em">What is it? · Đây là gì?</p><div class="opts">${q.o.map((k,j)=>`<button class="opt kid ${q.tried[k]?'bad':''}" data-ho="${k}"><b class="k">${'ABCD'[j]}</b>${esc(W[k].w)}</button>`).join('')}</div>`;
 else body=`<div class="bigpic" style="height:7em">${pic(w.img)}</div><div class="slots">${w.w.split('').map((c,k)=>k===q.k?`<span class="slot blank cur">&nbsp;</span>`:`<span class="slot fix">${esc(c)}</span>`).join('')}</div><div class="opts">${q.lo.map((c,j)=>`<button class="opt kid ${q.tried['L'+c]?'bad':''}" data-hl="${c}"><b class="k">${'ABCD'[j]}</b>${c}</button>`).join('')}</div>`;
 m.innerHTML=top+map+`<div class="stage" style="margin-top:.7em">${body}</div>`;
 if(!q.timed){q.timed=1;tStart(TH_T[LV('hunt')-1],()=>{toast('⏰ Hết giờ! Cá sấu tới kìa!',1500);huntAns(false,'T'+Date.now(),true)})}else tPaint()}
function huntAns(ok,key,timeout){const q=TH.q;if(ok){tStop();mark('hunt',W[q.i].w+'#'+TH.pos,!Object.keys(q.tried).length);sfx('step');speak(W[q.i].w);TH.pos++;plusFor();
  if(TH.pos>=TH.SP.length-1){st.hunt_win=(st.hunt_win||0)+1;best('hunt',st.hunt_win);save();setTimeout(()=>{sfx('chest');confetti(100)},500)}else toast(praise(true),1300);huntQ();vHunt()}
 else{q.tried[key]=1;TH.hearts--;logErr(W[q.i].w);if(timeout){q.timed=0}vHunt();const c=$('#croc'),h=$('.hero');if(c&&h){c.style.left=h.style.left;c.style.top=h.style.top;c.style.marginLeft='-2.5em';c.style.marginTop='-3em';setTimeout(()=>c.classList.add('snap'),300)}sfx('chomp');setTimeout(()=>sfx('no'),350);if(!timeout)toast(praise(false),1500)}}

/* ================= GRAMMAR ================= */
function gItems(g){return g.items}
const BC=['#d1495b','#2a9d8f','#e09f3e','#3d5a80'];
function exHTML(h){return String(h).replace(/\{\{(.+?)\}\}/g,(m,t)=>`<span class="ex" data-say="${esc(t.replace(/<[^>]+>/g,''))}">🔊 ${t}</span>`)}
function vGram(g){const m=$('#view');const I=gItems(g);let k=st.gi[g.id]||0;const R=st.gres[g.id]||(st.gres[g.id]={});
 const GTM=[25,15,8];const dots=`<div class="gtop" style="justify-content:center">${lvBar(g.id,['25 giây mỗi câu','15 giây mỗi câu','8 giây mỗi câu'])}${spdBar()}${tBar()}</div><div class="dots">${I.map((_,j)=>`<i class="${R[j]===1?'y':R[j]===0?'n':''} ${j===k?'c':''}" data-gj="${j}"></i>`).join('')}</div>`;
 const head=`<h1 class="title">🧠 ${esc(g.t)}</h1><div class="rule"><h3>${esc(g.rt||'Ghi nhớ')}</h3>${exHTML(g.rule)}</div>`;
 if(k>=I.length){tStop();const c=secCount(g.id);best(g.id,c.d);m.innerHTML=head+dots+`<div class="stage result"><div class="big">${c.d===I.length?'🏆':'⭐'}</div><h2>${c.d}/${I.length} đúng ngay lần đầu</h2><div class="row" style="justify-content:center"><button class="btn red" data-gre="${g.id}">↺ Làm lại</button>${nextGramBtn(g)}</div></div>`;return}
 const it=I[k];const done=R[k]!=null&&it._fin;let body='';
 const sc=it.pic?`<div class="gscene">${pic(it.pic)}</div>`:'';
 const qtxt=s=>esc(s).replace(/_{2,}/g,it._fin?`<span class="gap">${esc(it.o?it.o[it.a]:it.ans||'')}</span>`:'<span class="gap">&nbsp;?&nbsp;</span>');
 if(it.t==='mc'){const show=st.gres['m_'+g.id+k];
  body=`${sc}<p class="gq">${qtxt(it.q)} ${it._fin?sayBtn(it.s||it.q):''}</p><div class="balloons">${it.o.map((o,j)=>`<button class="bal ${it._tr&&it._tr[j]?'bad':''} ${it._fin&&j===it.a?'ok':''}" data-gb="${j}"><span class="b" style="background:${BC[j]}"><span class="k">${'ABCD'[j]}</span>${esc(o)}${show&&it.m&&it.m[j]?`<span class="m">${esc(it.m[j])}</span>`:''}</span></button>`).join('')}</div>
  ${it.m?`<div class="row" style="justify-content:center;margin-top:.6em"><button class="btn ghost sm" data-gm="${g.id+k}">${show?'🙈 Ẩn nghĩa':'👀 Hiện nghĩa (GV)'}</button></div>`:''}`}
 else if(it.t==='tf'){body=`${sc}<p class="gq">${esc(it.q)} ${sayBtn(it.q)}</p><div class="tfb"><button class="y ${it._pick===true?'sel':''}" data-gtf="1">✔</button><button class="n ${it._pick===false?'sel':''}" data-gtf="0">✘</button></div><p class="hint">✔ = Yes, đúng với hình · ✘ = No, sai</p>${it._fin?`<p class="gq" style="font-size:1.2em;color:var(--ok)">${it.a?'✔ Yes!':'✘ No! '+esc(it.fix||'')}</p>`:''}`}
 else if(it.t==='order'){const ws=it._ws||(it._ws=shuffle(it.s.replace(/([?.!,])$/,' $1').split(' ').map((w,i)=>({w,i}))));const put=it._put||(it._put=[]);const target=it.s.replace(/([?.!,])$/,' $1').split(' ');
  body=`${sc}<p class="hint">Bấm các toa tàu theo đúng thứ tự để tạo câu 🚂 ${it.vi?'· <b>'+esc(it.vi)+'</b>':''}</p><div class="train"><span class="eng">🚂</span>${put.map((w,j)=>`<span class="car t${j%8}">${esc(w)}</span>`).join('')}</div>
  <div class="pool">${ws.map((x,j)=>`<button class="car t${(j+3)%8} ${x.u?'used':''}" data-gw="${j}">${esc(x.w)}</button>`).join('')}</div>${it._fin?`<p>${sayBtn(it.s)}</p>`:''}`}
 else if(it.t==='sort'){const q=it.items[it._j||0];
  body=it._j>=it.items.length?'':`${q[2]?`<div class="gscene" style="height:6em">${pic(q[2])}</div>`:''}<p class="gq">${esc(q[0]).replace(/_{2,}/,'<span class="gap">&nbsp;?&nbsp;</span>')}</p><p class="hint">Bấm vào giỏ đúng 👇 (${(it._j||0)+1}/${it.items.length})</p>
  <div class="bins">${it.bins.map((b,j)=>`<div class="bin" data-gbin="${j}"><span class="bl" style="background:${BC[j]}">${esc(b)}</span><div class="got">${it.items.slice(0,it._j||0).filter(x=>x[1]===j).map(x=>`<span>${esc(x[3]||x[0].replace(/_{2,}/,b))}</span>`).join('')}</div></div>`).join('')}</div>`}
 else if(it.t==='type'){body=`${sc}<p class="gq">${qtxt(it.q)}</p><input class="typebox ${it._fin?(R[k]?'okf':'badf'):''}" id="gtype" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(it._v||'')}" ${it._fin?'disabled':''}> <button class="btn" id="gtGo">✔ Check</button>${it._fin?`<p class="gq" style="color:var(--ok);font-size:1.2em">${esc(it.s||it.ans)} ${sayBtn(it.s||it.ans)}</p>`:''}`}
 m.innerHTML=head+dots+`<div class="stage">${body}<div class="row" style="justify-content:space-between;margin-top:.8em"><button class="btn ghost sm" data-gnav="-1">◀ Câu trước</button><span class="pill">Câu ${k+1}/${I.length}</span><button class="btn ${it._fin?'red':'ghost'} sm" data-gnav="1">Câu tiếp ▶</button></div></div>`;
 if(!it._fin&&!it._tm){it._tm=1;const sec=Math.round(GTM[LV(g.id)-1]*(it.t==='sort'?it.items.length*.6:it.t==='type'||it.t==='order'?1.6:1));tStart(sec,()=>{if(st.tab!==g.id||it._fin)return;toast('⏰ Hết giờ rồi!',1400);gFin(g,k,false)})}else if(it._fin)tStop();tPaint();
 const ti=$('#gtype');if(ti&&!it._fin){ti.focus();ti.onkeydown=e=>{if(e.key==='Enter')$('#gtGo').click()};ti.oninput=()=>it._v=ti.value}
 const gb=$('#gtGo');if(gb)gb.onclick=()=>{if(it._fin)return;const v=nw(ti.value);if(!v)return;const ok=[].concat(it.ans).some(a=>nw(a)===v);gFin(g,k,ok,it.ans&&[].concat(it.ans)[0]);if(!ok)logErr([].concat(it.ans)[0])}}
function nextGramBtn(g){const i=U.G.indexOf(g);const n=U.G[i+1];return n?`<button class="btn" data-tab="${n.id}">Tiếp: ${esc(n.tab||n.t)} ▶</button>`:`<button class="btn" data-tab="read">Tiếp: 🎤 Read along ▶</button>`}
function gFin(g,k,ok,word){tStop();const it=g.items[k];if(it._fin)return;const R=st.gres[g.id];if(R[k]==null){R[k]=ok?1:0;mark(g.id,k,ok)}it._fin=true;save();
 if(ok){good();confetti(25)}else{sfx('no');toast(praise(false),1500)}if(it.s)setTimeout(()=>speak(it.s),500);vGram(g)}
function gramClick(g,b){const k=st.gi[g.id]||0;const it=g.items[k];const d=b.dataset;
 if(d.gnav){st.gi[g.id]=Math.max(0,Math.min(g.items.length,k+ +d.gnav));save();stopVoice();tStop();g.items.forEach(x=>{if(!x._fin)delete x._tm});vGram(g);return}
 if(d.gj!=null){st.gi[g.id]=+d.gj;save();tStop();g.items.forEach(x=>{if(!x._fin)delete x._tm});vGram(g);return}
 if(d.gm){st.gres['m_'+d.gm]=!st.gres['m_'+d.gm];save();vGram(g);return}
 if(d.gre){st.gres[g.id]={};st.gi[g.id]=0;delete st.sc[g.id];g.items.forEach(x=>{delete x._fin;delete x._tr;delete x._pick;delete x._put;delete x._ws;delete x._j;delete x._v;delete x._bad;delete x._tm});save();tabsBar();vGram(g);return}
 if(!it||it._fin&&it.t!=='sort')return;
 if(d.gb!=null){const j=+d.gb;if(j===it.a){b.classList.add('popd');sfx('pop');setTimeout(()=>gFin(g,k,!it._tr,null),380)}else{it._tr=it._tr||{};it._tr[j]=1;if(st.gres[g.id][k]==null){st.gres[g.id][k]=0;mark(g.id,k,false)}if(it.w)logErr(it.w);b.classList.add('bad');sfx('no');toast(praise(false),1300)}return}
 if(d.gtf!=null){const v=d.gtf==='1';it._pick=v;gFin(g,k,v===it.a);return}
 if(d.gw!=null){const x=it._ws[+d.gw];if(x.u)return;const target=it.s.replace(/([?.!,])$/,' $1').split(' ');const need=target[it._put.length];
  if(x.w===need){x.u=1;it._put.push(x.w);sfx('pick');if(it._put.length===target.length)gFin(g,k,!it._bad);else vGram(g)}else{it._bad=1;if(st.gres[g.id][k]==null){st.gres[g.id][k]=0;mark(g.id,k,false)}b.classList.add('bad');sfx('no')}return}
 if(d.gbin!=null){const j=it._j||0;const q=it.items[j];if(!q)return;if(+d.gbin===q[1]){it._j=j+1;sfx('pick');speak(q[3]||q[0].replace(/_{2,}/,it.bins[q[1]]));if(it._j>=it.items.length){gFin(g,k,!it._bad)}else vGram(g);const bb=$(`[data-gbin="${q[1]}"]`);bb&&bb.classList.add('flash')}else{it._bad=1;if(st.gres[g.id][k]==null){st.gres[g.id][k]=0;mark(g.id,k,false)}b.classList.add('bad');sfx('no');toast('Chưa đúng giỏ rồi! 😜',1200)}return}}

/* ================= READ ALONG ================= */
function vRead(){const m=$('#view');
 m.innerHTML=`<h1 class="title">🎤 Read along · Đọc theo</h1><div class="card row"><button class="btn red" id="raAll">📻 Nghe cả bài</button><span class="hint">Bấm 🔊 nghe mẫu (🐢 nghe chậm) → bấm 🎤 rồi đọc to. AI nghe giọng và tô <b style="color:var(--ok)">xanh</b> từ đọc đúng, <b style="color:var(--no)">đỏ</b> từ cần đọc lại.</span>${SR?'':'<b style="color:var(--no)">Máy này chưa nghe được giọng nói – dùng Chrome / Edge / Safari nha.</b>'}</div>
 <div class="ra">${U.R.map((l,i)=>{const r=st.ra[i];return `<div class="ral" data-ri="${i}">${l.w?`<span class="who">${esc(l.w)}</span>`:''}${l.img?`<span style="width:2.6em;height:2.6em">${pic(l.img)}</span>`:''}<span class="txt">${esc(l.s)}</span>
 <button class="say" data-say="${esc(l.s)}">🔊</button><button class="say" data-slow="${esc(l.s)}">🐢</button><button class="mic" data-micl="${i}">🎤</button><div class="res" id="rr${i}">${r?raRes(r):''}</div></div>`}).join('')}</div>`;
 $('#raAll').onclick=()=>{let i=0;const go=()=>{$$('.ral.play').forEach(e=>e.classList.remove('play'));if(i>=U.R.length||st.tab!=='read')return;const el=$(`.ral[data-ri="${i}"]`);el.classList.add('play');el.scrollIntoView({block:'nearest',behavior:'smooth'});speak(U.R[i++].s,()=>setTimeout(go,600))};go()}}
function raRes(r){const s=r.pc>=85?'⭐⭐⭐':r.pc>=55?'⭐⭐':'⭐';return `${s} <b>${r.pc}%</b> ${r.who?'· '+esc(r.who):''} · ${r.marks.map(([w,y])=>`<span class="wd ${y?'y':'n'}">${esc(w)}</span>`).join(' ')} <span class="hint">· AI nghe: “${esc(r.heard)}”</span>`}

/* ================= FIX (sửa lỗi) ================= */
function vFix(){const m=$('#view');const L=Object.keys(st.err).sort((a,b)=>st.err[b]-st.err[a]);const N=PEN.n(st.fixN||10),pen=PEN.pen();
 m.innerHTML=`<h1 class="title">✍️ Sửa lỗi · Luyện từ hay sai</h1><div class="card row">${PEN.bar(st.fixN||10)}<span class="hint">Nghe 🔊 – nhìn hình – ${pen?'viết':'gõ'} đúng từ vào từng ô. Xong hết ô là luyện xong từ đó 🎉</span>${L.length?'<button class="btn ghost sm" id="fxClr">🧹 Xoá danh sách</button>':''}</div>
 ${L.length?L.map(w=>{const x=W.find(v=>v.w===w)||{w,img:''};const done=st.fixed[w];const got=(st.fx&&st.fx[w])||[];
  return `<div class="fx ${done&&!pen?'clear':''}"><div class="im">${pic(x.img)}</div><div><div class="row"><b class="kid" style="font-size:1.8em;color:var(--green2)">${esc(w)}</b>${sayBtn(w)}<button class="btn ghost sm" data-say="${esc(spellText(w))}">🔡 Đánh vần</button><span class="pill">sai ${st.err[w]} lần</span>${done?'<span class="pill" style="background:var(--okb)">✔ Đã luyện xong</span>':''}</div>
  ${pen?PEN.pads(w,N):`<div class="boxes">${Array.from({length:N},(_,j)=>`<input data-fw="${esc(w)}" data-fj="${j}" class="kid ${got[j]?'okf':''}" value="${got[j]?esc(w):''}" placeholder="${j+1}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join('')}</div>`}</div></div>`}).join(''):'<div class="stage"><div style="font-size:3em">🌟</div><p style="font-size:1.3em">Chưa có từ nào sai. Giỏi quá!</p><p class="hint">Từ làm sai ở các trò chơi sẽ tự vào đây.</p></div>'}`;
 const c=$('#fxClr');if(c)c.onclick=()=>{if(!confirm('Xoá danh sách từ hay sai?'))return;st.err={};st.fixed={};st.fx={};PEN.clear();save();tabsBar();vFix()}}
PEN.onchange=()=>{if(st.tab==='fix')vFix()};
PEN.onbox=()=>sfx('pick');
PEN.onfull=w=>{st.fixed[w]=1;sfx('ok');confetti(50);toast('🎉 Viết xong từ “'+w+'”!');save();tabsBar()};

/* ================= KEY ================= */
function vKey(){const m=$('#view');
 m.innerHTML=`<h1 class="title">🔑 Key · Đáp án chi tiết</h1><div class="card"><h3>📚 Vocabulary</h3><table class="ktab"><tr><th>#</th><th>Word</th><th>IPA</th><th>Nghĩa</th></tr>${W.map((x,i)=>`<tr><td>${i+1}</td><td><b class="kid">${esc(x.w)}</b> ${sayBtn(x.w,'sm')}</td><td>${esc(x.ipa)} <i>${esc(x.pos)}</i></td><td>${esc(x.vi)}</td></tr>`).join('')}</table></div>
 ${U.G.map((g,gi)=>`<div class="card"><h3>🧠 G${gi+1}. ${esc(g.t)}</h3><ol>${g.items.map(it=>`<li>${keyLine(it)}</li>`).join('')}</ol></div>`).join('')}
 ${LS.concat(RS).map(X=>`<div class="card"><h3>${LS.includes(X)?'🎧':'📖'} ${esc(X.t)} <span class="hint">${esc(X.src)}</span></h3>${X.ex.map((ex,ei)=>`<p><b>${ei+1}. ${esc(ex.t)}</b></p>${keyEx(ex)}`).join('')}${X.script?`<details><summary>📜 Audioscript</summary><div class="script">${esc(X.script).replace(/\n/g,'<br>')}</div></details>`:''}</div>`).join('')}
 <div class="card"><h3>🗣️ Speaking · câu trả lời mẫu</h3><ol>${SPK.map(q=>`<li>${esc(q.q)} → <b>${esc(q.m)}</b></li>`).join('')}</ol></div>
 <div class="card"><h3>✍️ Writing · đáp án mẫu (chấp nhận câu khác nếu đúng nghĩa + ngữ pháp)</h3><ol>${WRT.map(w=>`<li>${esc(w.vi)} → <b>${esc(w.free?w.m:w.a.join(' / '))}</b></li>`).join('')}</ol></div>
 <div class="card"><h3>🎤 Read along</h3><ol>${U.R.map(l=>`<li>${l.w?'<b>'+esc(l.w)+':</b> ':''}${esc(l.s)}</li>`).join('')}</ol></div>`}
function keyEx(ex){const L='abcdefghij';
 if(ex.type==='mc')return `<ol>${ex.items.map(it=>`<li>${esc(it.q)} → <b>${'ABCD'[it.a]}. ${it.pics?esc((it.m||[])[it.a]||''):esc(it.o[it.a])}</b></li>`).join('')}</ol>`;
 if(ex.type==='pick')return `<ol>${ex.items.map(it=>`<li>${esc(it.q)} → <b>${esc(ex.opts[it.a])}</b></li>`).join('')}</ol>`;
 if(ex.type==='tf')return `<ol>${ex.items.map(it=>`<li>${esc(it.q)} → <b>${it.a?'✔ True':'✘ False'}</b>${it.fix?` (${esc(it.fix)})`:''}</li>`).join('')}</ol>`;
 if(ex.type==='gap'||ex.type==='bank'){return `<ol>${ex.items.map(it=>{let b=0;return `<li>${esc(it.q).replace(/_{3}/g,()=>'<b>'+esc([].concat(accOf(it,b++))[0])+'</b>')}</li>`}).join('')}</ol>`}
 if(ex.type==='tick')return `<p>✔ ${ex.items.filter(x=>x.a).map(x=>esc(x.l)).join(', ')} · ✘ ${ex.items.filter(x=>!x.a).map(x=>esc(x.l)).join(', ')}</p>`;
 if(ex.type==='order')return `<ol>${ex.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ol>`;
 if(ex.type==='match')return `<p>${ex.left.map((q,i)=>`${i+1}–${L[ex.key[i]]}`).join(' · ')}</p>`;
 if(ex.type==='sort')return `<p>${ex.bins.map((b,k)=>`<b>${esc(b)}</b>: ${ex.items.filter(x=>x[1]===k).map(x=>x[0]).join(' ')}`).join(' · ')}</p>`;
 if(ex.type==='colour')return `<p>${ex.key.map(x=>`${esc((ex.spots.find(s=>s.id===x.id)||{}).l)} → <b>${x.c?(x.c==='any'?'màu nào cũng được (bạn nam chọn brown)':x.c):'viết “'+x.w+'”'}</b>${x.ex?' (ví dụ)':''}`).join(' · ')}</p>`;return ''}
function keyLine(it){if(it.t==='mc')return `${esc(it.q).replace(/_{2,}/,'<b>'+esc(it.o[it.a])+'</b>')} → <b>${'ABCD'[it.a]}. ${esc(it.o[it.a])}</b>${it.why?` <span class="hint">(${esc(it.why)})</span>`:''}`;
 if(it.t==='tf')return `${esc(it.q)} → <b>${it.a?'✔ Yes':'✘ No'}</b>${it.fix?` <span class="hint">(${esc(it.fix)})</span>`:''}`;
 if(it.t==='order')return `<b>${esc(it.s)}</b>${it.vi?` <span class="hint">(${esc(it.vi)})</span>`:''}`;
 if(it.t==='type')return `${esc(it.q).replace(/_{2,}/,'<b>'+esc([].concat(it.ans)[0])+'</b>')}`;
 if(it.t==='sort')return it.items.map(q=>q[3]?'<b>'+esc(q[3])+'</b>':esc(q[0]).replace(/_{2,}/,'<b>'+esc(it.bins[q[1]])+'</b>')).join(' · ');return ''}

/* ================= MOVERS · Super Minds: Listening / Reading / Speaking / Writing ================= */
const LS=U.L||[],RS=U.RD||[],SPK=U.SP||[],WRT=U.WR||[];
st.ex=st.ex||{};st.sp=st.sp||{};st.wr=st.wr||{};st.subOf=st.subOf||{};
const SHAPES={triangle:'<polygon points="50,8 94,88 6,88"/>',square:'<rect x="14" y="14" width="72" height="72"/>',pentagon:'<polygon points="50,6 95,39 78,92 22,92 5,39"/>',hexagon:'<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>',circle:'<circle cx="50" cy="50" r="43"/>'};
const SHC={triangle:'#2ab7ca',square:'#f28c28',pentagon:'#e63946',hexagon:'#43aa3b',circle:'#f4c430'};
function SHP(n){
 if(n.startsWith('clk')){const [h,mi]=n.slice(3).split(':').map(Number);const ma=mi*6,ha=(h%12)*30+mi/2;let tk='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180;tk+=`<line x1="${50+38*Math.sin(a)}" y1="${50-38*Math.cos(a)}" x2="${50+(i%3?34:31)*Math.sin(a)}" y2="${50-(i%3?34:31)*Math.cos(a)}" stroke="#3a2a1e" stroke-width="${i%3?2:3.5}"/>`}
  return `<svg class="e" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" stroke="#e63946" stroke-width="7"/>${tk}<line x1="50" y1="50" x2="${50+22*Math.sin(ha*Math.PI/180)}" y2="${50-22*Math.cos(ha*Math.PI/180)}" stroke="#1d3557" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+33*Math.sin(ma*Math.PI/180)}" y2="${50-33*Math.cos(ma*Math.PI/180)}" stroke="#1d3557" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#e63946"/></svg>`}
 if(n==='side')return `<svg class="e" viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="#fde3b0" stroke="#3a2a1e" stroke-width="3"/><line x1="6" y1="88" x2="94" y2="88" stroke="#e63946" stroke-width="9" stroke-linecap="round"/></svg>`;
 if(n==='angle')return `<svg class="e" viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="#fde3b0" stroke="#3a2a1e" stroke-width="3"/><path d="M6 88 L30 88 A24 24 0 0 0 17.6 67Z" fill="#e63946" opacity=".55"/><path d="M30 88 A24 24 0 0 0 17.6 67" fill="none" stroke="#e63946" stroke-width="6"/></svg>`;
 return `<svg class="e" viewBox="0 0 100 100"><g fill="${SHC[n]||'#999'}" stroke="#3a2a1e" stroke-width="3">${SHAPES[n]||''}</g></svg>`}
const VOICE_OF=w=>/^(Ben|Mr|Horax|Adam|Jim|Sam|Oliver|Mike|Tom|Dad|Boy|Man)/i.test(w||'')?'bm_george':/^(Zelda|Zoe|Emma)/i.test(w||'')?'af_bella':'af_heart';

/* ---------- audio player (audio gốc của sách) ---------- */
const trk=a=>(a.startsWith('sb')?'Student’s Book':'Workbook')+' · Track '+a.slice(2);
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function apHTML(src,label,id){return `<div class="ap" id="ap_${id}"><audio preload="metadata" src="a/${src}.mp3"></audio><button class="btn red apb" data-apl="${id}">▶ Nghe</button><button class="btn ghost sm" data-apr="${id}" title="Lùi 5 giây">⏪ 5s</button><div class="apbar" data-aps="${id}"><i></i></div><span class="apt">0:00</span><select class="apsp" data-apsp="${id}" title="Tốc độ"><option value="1">1×</option><option value="0.85">0.85×</option><option value="0.7">0.7×</option></select><button class="btn ghost sm" data-aploop="${id}" title="Lặp lại">🔁</button><span class="aplab">🎧 ${esc(label)}</span></div>`}
function apWire(){$$('.ap').forEach(el=>{const a=el.querySelector('audio'),b=el.querySelector('.apb'),bar=el.querySelector('.apbar i'),t=el.querySelector('.apt');
 const up=()=>{bar.style.width=(a.duration?a.currentTime/a.duration*100:0)+'%';t.textContent=fmt(a.currentTime)+' / '+fmt(a.duration)};
 a.ontimeupdate=up;a.onloadedmetadata=up;a.onplay=()=>{b.textContent='⏸ Tạm dừng';el.classList.add('on')};a.onpause=()=>{b.textContent=a.ended?'▶ Nghe lại':'▶ Nghe tiếp';el.classList.remove('on')};a.onended=()=>{b.textContent='▶ Nghe lại';el.classList.remove('on')}})}
function apStopAll(except){$$('.ap audio').forEach(a=>{if(a!==except)a.pause()})}
document.addEventListener('click',e=>{const s=e.target.closest('[data-aps]');if(!s)return;const a=$('#ap_'+s.dataset.aps+' audio');if(!a||!a.duration)return;const r=s.getBoundingClientRect();a.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*a.duration});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.apsp){const a=$('#ap_'+t.dataset.apsp+' audio');if(a)a.playbackRate=+t.value}
 if(t.dataset.exsel){const [sec,ei,k]=t.dataset.exsel.split('|');const S=ES(sec,+ei);S.v['m'+k]=t.value===''?undefined:+t.value;save()}});

/* ---------- exercises ---------- */
const EK=(sec,ei)=>sec+'|'+ei;
function ES(sec,ei){return st.ex[EK(sec,ei)]||(st.ex[EK(sec,ei)]={v:{},show:0,mean:0})}
function exList(id){const L=LS.find(x=>x.id===id)||RS.find(x=>x.id===id);return L?L.ex:null}
function exCount(ex){if(['mc','pick','tf','gap','bank'].includes(ex.type))return ex.items.filter(x=>!x.ex).length;if(ex.type==='tick'||ex.type==='sort')return ex.items.length;
 if(ex.type==='order')return 1;if(ex.type==='match')return ex.left.length-(ex.ex?1:0);if(ex.type==='colour')return ex.key.filter(x=>!x.ex).length;return 0}
const okAns=(v,acc)=>{const n=nw(v);return !!n&&[].concat(acc).some(a=>nw(a)===n)};
const blanks=q=>(q.match(/_{3}/g)||[]).length;
function accOf(it,b){return blanks(it.q)>1?it.a[b]:it.a}
function firstMark(sec,ei,k,ok){mark(sec,ei+'_'+k,ok)}
function exScore(sec,ei,ex){const s=st.sc[sec];if(!s)return '';let d=0,t=0;Object.entries(s.done).forEach(([k,v])=>{if(k.split('_')[0]==String(ei)){t++;d+=v}});return t?`<span class="pill">⭐ ${d}/${exCount(ex)}</span>`:''}
function exBlock(sec,ex,ei){const S=ES(sec,ei);const hasM=ex.type==='mc'&&ex.items.some(x=>x.m);
 const head=`<div class="exh"><b class="exn">${ei+1}</b><b class="ext">${esc(ex.t)}</b><span class="sp"></span>${exScore(sec,ei,ex)}${hasM?`<button class="btn ghost sm" data-exmean="${sec}|${ei}">${S.mean?'🙈 Ẩn nghĩa':'👀 Nghĩa (GV)'}</button>`:''}<button class="btn ghost sm" data-exkey="${sec}|${ei}">${S.show?'🙈 Ẩn đáp án':'🔑 Đáp án (GV)'}</button><button class="btn ghost sm" data-exre="${sec}|${ei}" title="Làm lại">↺</button></div>`;
 return `<div class="exc t-${ex.type}" id="ex_${sec}_${ei}">${head}${ex.pic?`<div class="expic">${pic(ex.pic)}</div>`:''}<div class="exb">${exBody(sec,ex,ei,S)}</div></div>`}
function exBody(sec,ex,ei,S){const P=`${sec}|${ei}`;
 if(ex.type==='mc')return ex.items.map((it,k)=>{const r=S.v[k]||{};return `<div class="mq ${r.fin?(r.ok?'okq':'badq'):''}"><p class="q"><b>${k+1}.</b> ${esc(it.q).replace(/_{3}/g,r.fin?`<span class="gapw">${ex.items[k].pics?'?':esc(it.o[it.a])}</span>`:'<span class="gapw">&nbsp;?&nbsp;</span>')}</p>
  <div class="abcd ${it.pics?'pics4':''}">${it.o.map((o,j)=>`<button class="ab ${r.tr&&r.tr[j]?'bad':''} ${(r.fin||S.show)&&j===it.a?'ok':''}" data-exo="${P}|${k}|${j}" style="--c:${BC[j]}"><span class="k">${'ABCD'[j]}</span><span class="ot">${it.pics?`<span class="opic">${pic(o)}</span>`:esc(o)}</span>${S.mean&&it.m&&it.m[j]?`<span class="m">${esc(it.m[j])}</span>`:''}</button>`).join('')}</div></div>`}).join('');
 if(ex.type==='pick'||ex.type==='tf'){const opts=ex.type==='tf'?['✔','✘']:ex.opts;
  return ex.items.map((it,k)=>{const a=ex.type==='tf'?(it.a?0:1):it.a;const r=it.ex?{fin:1,ok:1,pick:a}:(S.v[k]||{});const done=r.fin;
   return `<div class="pr ${done?(r.ok?'okq':'badq'):''} ${it.ex?'exm':''}"><span class="q">${it.img?`<span class="pim">${pic(it.img)}</span>`:''}<b>${k+1}.</b> ${esc(it.q)}${it.ex?' <i class="hint">(ví dụ)</i>':''}${done&&it.fix&&ex.type==='tf'?` <span class="fix">→ ${esc(it.fix)}</span>`:''}</span><span class="pk">${opts.map((o,j)=>`<button class="pb ${ex.type==='tf'?(j?'n':'y'):''} ${r.tr&&r.tr[j]?'bad':''} ${(done||S.show)&&j===a?'ok':''}" data-exp="${P}|${k}|${j}">${esc(o)}</button>`).join('')}</span></div>`}).join('')}
 if(ex.type==='gap'||ex.type==='bank'){const bank=ex.type==='bank'?`<div class="bank">${ex.bank.map(w=>`<button class="chip ${ex.items.some((it,k)=>!it.ex&&nw(S.v[k+'_0'])===nw(w))?'used':''} ${ex.items.some(it=>it.ex&&nw(it.a[0])===nw(w))?'used ex':''}" data-exchip="${P}|${esc(w)}">${esc(w)}</button>`).join('')}</div>`:'';
  return bank+ex.items.map((it,k)=>{const n=Math.max(1,blanks(it.q));let b=0;const r=S.v['r'+k];
   const q=esc(it.q).replace(/_{3}/g,()=>{const j=b++;const acc=accOf(it,j);const val=it.ex?[].concat(acc)[0]:(S.v[k+'_'+j]||'');const st2=it.ex?'okf':r==null?'':okAns(val,acc)?'okf':'badf';
    return `<input class="gi ${st2}" data-gin="${P}|${k}|${j}" value="${esc(val)}" ${it.ex?'disabled':''} autocomplete="off" autocapitalize="off" spellcheck="false" size="${Math.max(6,Math.min(22,String([].concat(acc)[0]).length+2))}">${S.show&&!it.ex?`<span class="kans">${esc([].concat(acc)[0])}</span>`:''}`});
   return `<div class="gq2 ${it.ex?'exm':''}"><b>${k+1}.</b> ${q}${it.ex?' <i class="hint">(ví dụ)</i>':''}${it.ev&&S.show?`<div class="ev">📍 ${esc(it.ev)}</div>`:''}</div>`}).join('')+`<div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='tick'){const chk=S.v.chk;return `<div class="ticks">${ex.items.map((it,j)=>{const sel=!!(S.v.sel&&S.v.sel[j]);const st2=chk?(sel===it.a?'okq':'badq'):'';return `<button class="tk ${sel?'sel':''} ${st2} ${S.show&&it.a?'keyon':''}" data-extk="${P}|${j}"><span class="tim">${pic(it.img)}</span><span class="tl">${esc(it.l)}</span><span class="box">${sel?'✔':''}</span></button>`}).join('')}</div><div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='order'){const n=ex.lines.length;if(!S.v.perm){const idx=ex.lines.map((_,i)=>i).filter(i=>!(ex.first&&i===0));S.v.perm=(ex.first?[0]:[]).concat(shuffle(idx));S.v.seq=ex.first?[0]:[]}
  const seq=S.v.seq;const fin=seq.length===n;
  return `<p class="hint">Bấm các dòng theo đúng thứ tự (1 → ${n}). Bấm ↶ để bỏ dòng vừa chọn.</p><div class="ordl">${S.v.perm.map(i=>{const p=seq.indexOf(i);const ok=fin?(p===i):null;return `<button class="ol ${p>=0?'on':''} ${ok===true?'okq':ok===false?'badq':''}" data-exol="${P}|${i}"><span class="num">${p>=0?p+1:''}</span>${esc(ex.lines[i])}${S.show?`<span class="kans">${i+1}</span>`:''}</button>`}).join('')}</div><div class="row"><button class="btn ghost" data-exundo="${P}">↶ Bỏ dòng cuối</button>${fin?`<span class="pill">${seq.every((x,i)=>x===i)?'🎉 Đúng hết!':'Dòng đỏ chưa đúng vị trí – bấm ↺ làm lại'}</span>`:''}</div>`}
 if(ex.type==='match'){const L='abcdefghij'.split('');return `<div class="mt2"><div>${ex.left.map((q,i)=>{const pre=ex.ex&&i===0;const v=pre?ex.key[0]:S.v['m'+i];const r=S.v.chk&&!pre?(v===ex.key[i]?'okq':'badq'):'';
   return `<div class="ml ${r} ${pre?'exm':''}"><b>${i+1}.</b> <span>${esc(q)}</span><select data-exsel="${P}|${i}" ${pre?'disabled':''}><option value="">—</option>${ex.right.map((_,j)=>`<option value="${j}" ${v===j?'selected':''}>${L[j]}</option>`).join('')}</select>${S.show&&!pre?`<span class="kans">${L[ex.key[i]]}</span>`:''}</div>`}).join('')}</div>
   <div class="mr">${ex.right.map((a,j)=>`<div><b>${L[j]}</b> ${esc(a)} ${sayBtn(a,'sm')}</div>`).join('')}</div></div><div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='sort'){const j=S.v.j||0;const q=ex.items[j];return `${q?`<div class="sortq"><span class="sl">${esc(q[0])}</span> <span class="hint">(${j+1}/${ex.items.length}) → bấm giỏ đúng 👇</span></div>`:'<p class="pill">🎉 Xong!</p>'}
  <div class="bins7">${ex.bins.map((b,k)=>`<button class="bn" data-exbin="${P}|${k}" style="--c:${['#ff4d6d','#3a86ff','#06c2a0','#ff9f1c','#8338ec','#2ec4b6','#d43d8f'][k%7]}"><span class="bl">${esc(b)}</span><span class="got">${ex.items.slice(0,j).filter(x=>x[1]===k).map(x=>esc(x[0])).join(' ')}${S.show?`<i class="kans">${ex.items.filter(x=>x[1]===k).map(x=>x[0]).join(' ')}</i>`:''}</span></button>`).join('')}</div>`}
 if(ex.type==='colour'){const f=S.v.fill||(S.v.fill={});ex.key.filter(x=>x.ex).forEach(x=>{if(!f[x.id])f[x.id]=x.c?{c:x.c}:{w:x.w}});const tool=S.v.tool||'red';
  const COLS=[['black','#222'],['red','#e63946'],['brown','#8b5a2b'],['green','#2a9d4b'],['blue','#3a86ff'],['yellow','#ffd23f'],['pink','#ff6fb5'],['purple','#8338ec'],['orange','#ff9f1c']];const CH=Object.fromEntries(COLS);
  return `<div class="pal">${COLS.map(([n,c])=>`<button class="pc ${tool===n?'on':''}" data-extool="${P}|${n}" style="background:${c}" title="${n}">${tool===n?'✔':''}</button>`).join('')}<button class="pc wr ${tool==='write'?'on':''}" data-extool="${P}|write">✏️ Viết</button><input class="gi" id="cwTxt" placeholder="chữ cần viết" value="${esc(S.v.txt||'')}" size="9"><button class="btn ghost sm" data-exerase="${P}">🧽 Xoá màu</button></div>
  <div class="cpic">${pic(ex.img)}${ex.spots.map(s=>{const v=f[s.id];const kk=S.show&&ex.key.find(x=>x.id===s.id);return `<button class="spot ${v?'has':''}" data-exspot="${P}|${s.id}" title="${esc(s.l)}" style="left:${s.x}%;top:${s.y}%;width:${s.r*2}%;--bg:${v&&v.c?(CH[v.c]||'#999'):'transparent'}">${v&&v.w?`<b class="wtxt">${esc(v.w)}</b>`:''}${kk?`<i class="kans">${esc(kk.c||kk.w)}</i>`:''}</button>`}).join('')}</div>
  <div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button><span class="hint">Chọn màu ở trên → bấm vào đồ vật. Muốn viết chữ: gõ chữ vào ô, chọn ✏️ rồi bấm vào chỗ cần viết.</span></div>${S.v.chk?`<div class="cres">${ex.key.filter(x=>!x.ex).map(x=>`<span class="pill ${S.v.res&&S.v.res[x.id]?'okp':'nop'}">${S.v.res&&S.v.res[x.id]?'✔':'✘'} ${esc((ex.spots.find(s=>s.id===x.id)||{}).l||x.id)}</span>`).join(' ')}</div>`:''}`}
 return ''}
/* giữ nguyên radio (audio sách) khi vẽ lại: chọn đáp án không làm ngừng / chạy lại từ đầu */
let KEEPAP=null;
function exRe(){const y=scrollY;const keep={};$$('.ap').forEach(el=>{const a=el.querySelector('audio');if(a)keep[el.id]=a});KEEPAP=keep;try{render()}finally{KEEPAP=null}
 Object.keys(keep).forEach(id=>{const el=document.getElementById(id);if(!el)return;const na=el.querySelector('audio'),oa=keep[id];if(na&&na!==oa){na.replaceWith(oa);const sp=el.querySelector('.apsp');if(sp)sp.value=String(oa.playbackRate);el.classList.toggle('on',!oa.paused)}});
 apWire();$$('.ap').forEach(el=>{const a=el.querySelector('audio'),b=el.querySelector('.apb');if(a&&b&&a.currentTime>0)b.textContent=a.paused?'▶ Nghe tiếp':'⏸ Tạm dừng';a&&a.ontimeupdate&&a.ontimeupdate()});scrollTo(0,y)}
function exClick(b,d){
 if(d.apl){const el=$('#ap_'+d.apl);const a=el&&el.querySelector('audio');if(!a)return true;stopVoice();if(a.paused){apStopAll(a);a.play().catch(()=>toast('Chưa phát được audio 😢'))}else a.pause();return true}
 if(d.apr){const a=$('#ap_'+d.apr+' audio');if(a)a.currentTime=Math.max(0,a.currentTime-5);return true}
 if(d.aploop){const a=$('#ap_'+d.aploop+' audio');if(a){a.loop=!a.loop;b.classList.toggle('on',a.loop);toast(a.loop?'🔁 Lặp lại: bật':'🔁 Lặp lại: tắt')}return true}
 if(d.scr){st.scr=st.scr||{};st.scr[d.scr]=!st.scr[d.scr];save();exRe();return true}
 const key=d.exo||d.exp||d.exmean||d.exkey||d.exre||d.exchk||d.extk||d.exol||d.exundo||d.exbin||d.extool||d.exspot||d.exerase||d.exchip;if(!key)return false;
 const p=key.split('|');const sec=p[0],ei=+p[1];const ex=exList(sec)[ei];const S=ES(sec,ei);
 if(d.exmean){S.mean=!S.mean;save();exRe();return true}
 if(d.exkey){S.show=!S.show;save();exRe();return true}
 if(d.exre){st.ex[EK(sec,ei)]={v:{},show:0,mean:0};const s=st.sc[sec];if(s)Object.keys(s.done).forEach(k=>{if(k.split('_')[0]==String(ei))delete s.done[k]});save();exRe();return true}
 if(d.exo||d.exp){const k=+p[2],j=+p[3];const it=ex.items[k];if(it.ex)return true;const a=ex.type==='tf'?(it.a?0:1):it.a;const r=S.v[k]||(S.v[k]={});if(r.fin)return true;
  if(j===a){r.fin=1;r.ok=!r.tr;firstMark(sec,ei,k,r.ok);good();if(ex.type==='mc'&&!it.pics)speak(it.q.replace(/_{3}/,it.o[a]));else if(ex.type!=='mc')speak(it.q.replace(/_{3}/,ex.type==='pick'?ex.opts[a]:''))}
  else{r.tr=r.tr||{};r.tr[j]=1;if(ex.type!=='mc'){r.fin=1;r.ok=0}firstMark(sec,ei,k,false);bad()}save();exRe();return true}
 if(d.extk){S.v.sel=S.v.sel||{};const j=+p[2];S.v.sel[j]=!S.v.sel[j];S.v.chk=0;sfx('tap');save();exRe();return true}
 if(d.exol){const i=+p[2];const seq=S.v.seq;if(seq.includes(i)||seq.length===ex.lines.length)return true;seq.push(i);sfx('pick');if(seq.length===ex.lines.length){const ok=seq.every((x,k)=>x===k);firstMark(sec,ei,0,ok);ok?(good(),confetti(40)):bad()}save();exRe();return true}
 if(d.exundo){const seq=S.v.seq;if(seq.length>(ex.first?1:0))seq.pop();save();exRe();return true}
 if(d.exbin){const k=+p[2];const j=S.v.j||0;const q=ex.items[j];if(!q)return true;if(k===q[1]){firstMark(sec,ei,j,!S.v.bad);S.v.bad=0;S.v.j=j+1;sfx('pick');if(/^[A-Z]$/.test(q[0]))speak(q[0]);if(S.v.j>=ex.items.length){good();confetti(50)}}else{S.v.bad=1;firstMark(sec,ei,j,false);bad()}save();exRe();return true}
 if(d.extool){S.v.tool=p[2];sfx('tap');save();exRe();return true}
 if(d.exerase){S.v.fill={};S.v.chk=0;save();exRe();return true}
 if(d.exspot){const id=p[2];const kx=ex.key.find(x=>x.id===id&&x.ex);if(kx){toast('Đây là ví dụ rồi nhé 😉');return true}const f=S.v.fill||(S.v.fill={});const tool=S.v.tool||'red';
  if(tool==='write'){const t=($('#cwTxt')||{}).value||S.v.txt||'';if(!t.trim()){toast('Gõ chữ cần viết vào ô ✏️ trước nhé');return true}f[id]={w:t.trim()}}else f[id]=f[id]&&f[id].c===tool?undefined:{c:tool};
  if(!f[id])delete f[id];S.v.chk=0;sfx('pop');save();exRe();return true}
 if(d.exchip){const w=p.slice(2).join('|');const inp=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.gin&&document.activeElement.dataset.gin.startsWith(sec+'|'+ei+'|')?document.activeElement:(lastGin&&lastGin.isConnected&&lastGin.dataset.gin.startsWith(sec+'|'+ei+'|')?lastGin:$$(`#ex_${sec}_${ei} input.gi:not([disabled])`).find(x=>!x.value));
  if(inp){inp.value=w;const q=inp.dataset.gin.split('|');S.v[q[2]+'_'+q[3]]=w;save();sfx('pick');const nx=$$(`#ex_${sec}_${ei} input.gi:not([disabled])`).find(x=>!x.value);if(nx){nx.focus();lastGin=nx}}return true}
 if(d.exchk){
  if(ex.type==='gap'||ex.type==='bank'){let all=0,good1=0;ex.items.forEach((it,k)=>{if(it.ex)return;const n=Math.max(1,blanks(it.q));const ok=[...Array(n)].every((_,j)=>okAns(S.v[k+'_'+j]||'',accOf(it,j)));S.v['r'+k]=ok?1:0;all++;if(ok)good1++;firstMark(sec,ei,k,ok);if(!ok)[...Array(n)].forEach((_,j)=>{if(!okAns(S.v[k+'_'+j]||'',accOf(it,j)))logErr([].concat(accOf(it,j))[0])})});
   good1===all?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${good1}/${all} · ô đỏ sửa lại rồi bấm Kiểm tra lần nữa nhé`,2600))}
  else if(ex.type==='tick'){S.v.chk=1;let g=0;ex.items.forEach((it,j)=>{const ok=!!(S.v.sel&&S.v.sel[j])===it.a;if(ok)g++;firstMark(sec,ei,j,ok)});g===ex.items.length?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${g}/${ex.items.length}`))}
  else if(ex.type==='match'){S.v.chk=1;let g=0,n=0;ex.left.forEach((_,i)=>{if(ex.ex&&i===0)return;n++;const ok=S.v['m'+i]===ex.key[i];if(ok)g++;firstMark(sec,ei,i,ok)});g===n?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${g}/${n}`))}
  else if(ex.type==='colour'){S.v.chk=1;S.v.res={};const f=S.v.fill||{};let g=0,n=0;ex.key.filter(x=>!x.ex).forEach(x=>{n++;let ok;
    if(x.w){const v=f[x.id]||f['clock'];ok=!!(v&&v.w&&nw(v.w)===nw(x.w))}else{const v=f[x.id];ok=!!(v&&v.c&&(x.c==='any'||v.c===x.c))}
    const wrongExtra=false;S.v.res[x.id]=ok;if(ok)g++;firstMark(sec,ei,x.id,ok)});g===n?(good(),confetti(60)):(sfx('no'),toast(`Đúng ${g}/${n} · nghe lại và sửa nhé`,2400))}
  save();exRe();return true}
 return true}
let lastGin=null;
document.addEventListener('focusin',e=>{if(e.target.dataset&&e.target.dataset.gin)lastGin=e.target});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.gin){const [sec,ei,k,j]=t.dataset.gin.split('|');const S=ES(sec,+ei);S.v[k+'_'+j]=t.value;t.classList.remove('okf','badf');save()}
 if(t.id==='cwTxt'){const c=t.closest('.exc');if(c){const [sec,ei]=c.id.slice(3).split(/_(?=\d+$)/);ES(sec,+ei).v.txt=t.value;save()}}
 if(t.dataset.spin!=null){st.sp[t.dataset.spin]=Object.assign(st.sp[t.dataset.spin]||{},{v:t.value});save()}
 if(t.dataset.wrin!=null){st.wr[t.dataset.wrin]=Object.assign(st.wr[t.dataset.wrin]||{},{v:t.value});save()}});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.dataset&&t.dataset.gin){const c=t.closest('.exc');const b=c&&c.querySelector('[data-exchk]');if(b)b.click()}});

/* ---------- Listening / Reading views ---------- */
function scriptBox(id,text){const on=st.scr&&st.scr[id];return `<button class="btn ghost sm" data-scr="${id}">${on?'🙈 Ẩn script':'📜 Script (GV)'}</button>${on?`<div class="script">${esc(text).replace(/\n/g,'<br>')}</div>`:''}`}
function vLis(L){const m=$('#view');
 m.innerHTML=`<h1 class="title">🎧 ${esc(L.t)}</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> <span class="hint">${esc(L.src)}</span></p>
 <div class="card lcard">${L.pic?`<div class="lpic">${pic(L.pic)}</div>`:''}<div class="lright"><p>${L.how||''}</p>${apHTML(L.audio,trk(L.audio),L.id)}${L.audio2?apHTML(L.audio2,L.a2label||'Track 2',L.id+'b'):''}<div class="row" style="margin-top:.4em">${scriptBox(L.id,L.script)}</div></div></div>
 ${L.ex.map((ex,ei)=>exBlock(L.id,ex,ei)).join('')}${nextBtn(L.id)}`;apWire()}
function vRd(R){const m=$('#view');const exs=R.ex.map((ex,ei)=>exBlock(R.id,ex,ei)).join('');
 const comic=R.comic?`<div class="comic">${R.comic.map(([img,t],i)=>`<div class="cp"><img src="img/${img}.jpg" alt=""><div class="ct">${t.split('|').map(l=>{const k=l.indexOf(':');const w=l.slice(0,k),s=l.slice(k+1).trim();return `<p data-say="${esc(s)}"><b>${esc(w)}:</b> ${esc(s)} <span class="mini">🔊</span></p>`}).join('')}</div></div>`).join('')}</div>`:'';
 const top=`<h1 class="title">📖 ${esc(R.t)}</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> <span class="hint">${esc(R.src)}</span></p>`;
 const ap=R.audio?apHTML(R.audio,trk(R.audio),R.id):'';
 if(R.split)m.innerHTML=top+`<div class="split"><div class="rtext"><p class="hint">${R.how||''}</p>${ap}<div class="rbody">${R.text.startsWith('<div')||R.text.startsWith('<p')?R.text:'<p>'+R.text+'</p>'}</div></div><div class="rq">${exs}</div></div>${nextBtn(R.id)}`;
 else m.innerHTML=top+`<div class="card"><p>${R.how||''}</p>${ap}</div>${comic}${exs}${nextBtn(R.id)}`;apWire()}
function nextBtn(id){const ids=ALL.map(x=>x[0]);const i=ids.indexOf(id);const n=ALL[i+1];return n?`<div class="row" style="justify-content:flex-end;margin:1em 0"><button class="btn" data-tab="${n[0]}">Tiếp: ${n[1]} ▶</button></div>`:''}

/* ---------- Speaking (AI) ---------- */
const hasYLE=()=>!!window.YLE;
const stars=sc=>sc>=9?'⭐⭐⭐':sc>=7?'⭐⭐':sc>=4?'⭐':'💪';
function aiRes(r){if(!r)return'';if(r.wait)return '<p class="hint">🤖 Đang chấm…</p>';
 return `<div class="air ${r.ok?'y':'n'}"><b>${stars(r.score)} ${r.score}/10</b> ${r.praise?esc(r.praise):''} <span class="hint">${r.src==='local'||r.src==='key'?'(máy chấm nhanh)':'(AI chấm)'}</span>
 ${r.corrected&&!(r.model&&!r.ok&&r.src==='local')?`<div class="cor">${r.ok?'✅':'✏️ Sửa:'} ${esc(r.corrected)} ${sayBtn(r.corrected,'sm')}</div>`:''}${r.errors&&r.errors.length?`<div class="errs">${r.errors.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${r.tip_vi?`<div class="tip">💡 ${esc(r.tip_vi)}</div>`:''}${r.model?`<div class="tip">📗 Câu mẫu: <b>${esc(r.model)}</b> ${sayBtn(r.model,'sm')}</div>`:''}</div>`}
function vSpk(){const m=$('#view');
 m.innerHTML=`<h1 class="title">🗣️ Speaking · Nói với AI</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> Giống phần thi nói Movers: nhìn tranh, nghe câu hỏi rồi trả lời <b>thành câu đầy đủ</b>.</p>
 <div class="card row"><span class="hint">🔊 nghe câu hỏi → 🎤 bấm và nói (hoặc gõ vào ô) → ✔ Chấm. AI chấm đúng nghĩa + đúng ngữ pháp và sửa câu cho em.${hasYLE()&&YLE.canMic?'':' <b>Máy này chưa có micro nhận giọng – em gõ câu trả lời nhé.</b>'}</span></div>
 ${SPK.map((q,i)=>{const r=st.sp[i]||{};return `<div class="card spc">${q.pic?`<div class="sppic">${pic(q.pic)}</div>`:''}<div class="spr"><p class="spq"><b>${i+1}.</b> ${esc(q.q)} ${sayBtn(q.q)}</p>
  <div class="row"><input class="inp spin" data-spin="${i}" value="${esc(r.v||'')}" placeholder="Câu trả lời của em…" autocomplete="off"><button class="mic" data-spmic="${i}">🎤</button><button class="btn red" data-spgo="${i}">✔ Chấm</button><button class="btn ghost sm" data-spm="${i}">${r.showm?'🙈':'💡 Câu mẫu (GV)'}</button></div>
  ${r.showm?`<p class="tip">📗 ${esc(q.m)} ${sayBtn(q.m,'sm')}</p>`:''}<div id="spr${i}">${aiRes(r.res)}</div></div></div>`}).join('')}${nextBtn('spk')}`}
function vWri(){const m=$('#view');
 m.innerHTML=`<h1 class="title">✍️ Writing · Dịch câu sang tiếng Anh</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> Đọc câu tiếng Việt, viết câu tiếng Anh. <b>Không cần giống từng chữ</b> – đúng nghĩa và đúng ngữ pháp là được. Nhớ viết hoa đầu câu và dấu chấm nhé!</p>
 ${WRT.map((w,i)=>{const r=st.wr[i]||{};return `<div class="card wrc"><p class="wrq"><b>${i+1}.</b> 🇻🇳 ${esc(w.vi)}</p><div class="row"><textarea class="inp wrin" data-wrin="${i}" rows="${w.free?3:1}" placeholder="Write in English…" spellcheck="false">${esc(r.v||'')}</textarea><button class="btn red" data-wrgo="${i}">✔ Chấm</button><button class="btn ghost sm" data-wrm="${i}">${r.showm?'🙈':'💡 Đáp án mẫu (GV)'}</button></div>
  ${r.showm?`<p class="tip">📗 ${esc(w.free?w.m:w.a.join('  ·  '))}</p>`:''}<div id="wrr${i}">${aiRes(r.res)}</div></div>`}).join('')}${nextBtn('wri')}`}
const EXP=s=>' '+nw(s).replace(/\bwhat's\b/g,'what is').replace(/\bit's\b/g,'it is').replace(/\bi'm\b/g,'i am').replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(he|she|it)'s got\b/g,'$1 has got').replace(/\b(\w+)n't\b/g,(m,a)=>a==='can'?'cannot':a==='won'?'will not':a+' not').replace(/\bcan not\b/g,'cannot').replace(/\b(he|she|they|you|we)'re\b/g,'$1 are').replace(/\b(he|she)'s\b/g,'$1 is').replace(/\s+/g,' ')+' ';
function simW(a,b){const A=EXP(a).trim().split(' '),B=EXP(b).trim().split(' ');return 1-lev(A,B)/Math.max(A.length,B.length)}
function localW(w,ans){if(w.free){const n=ans.split(/[.!?]+/).filter(s=>s.trim().split(/\s+/).length>=3).length;const k=(w.k||[]).filter(x=>EXP(ans).includes(' '+nw(x)+' ')||EXP(ans).includes(nw(x))).length;const sc=Math.min(10,n*2+k*2);return {score:sc,ok:sc>=7,src:'local',tip_vi:'Máy chấm nhanh: đếm số câu và từ khoá. Cài AI để được sửa ngữ pháp chi tiết.',model:w.m}}
 let best=0,bm=w.a[0];w.a.forEach(a=>{const s=simW(a,ans);if(s>best){best=s;bm=a}});
 if(best>=.999)return {score:10,ok:true,src:'key',praise:'Perfect!',corrected:bm};
 if(best>=.8)return {score:7,ok:true,src:'local',praise:'Almost!',corrected:bm,tip_vi:'Gần đúng rồi! So sánh với câu đúng ở trên để sửa chỗ khác nhé.'};
 return {score:Math.round(best*6),ok:false,src:'local',model:bm,tip_vi:'Chưa đúng. Xem câu mẫu, chú ý cấu trúc của bài nhé.'}}
const MVR=[[/\b(do|does|ca|is|are|did)nt\b/gi,(m,a)=>a+"n't"],[/\b(my|his|her|your|our) (sister|brother|mum|dad|mother|father|friend|teacher) (don'?t|do not)\b/gi,(m,a,b)=>a+' '+b+" doesn't"],[/\b(they|we|you|i) has\b/gi,(m,a)=>a+' have'],[/\b(he|she|it) (don'?t|do not)\b/gi,(m,a)=>a+" doesn't"],[/\b(he|she|it) have to\b/gi,(m,a)=>a+' has to'],
 [/\b(like|likes|love|loves) (play|read|write|sing|draw|do|listen|watch|swim|learn|cook|walk|climb|dance|run)\b/gi,(m,a,b)=>a+' '+(b==='write'?'writing':b==='swim'?'swimming':b==='run'?'running':b==='dance'?'dancing':b+'ing')],
 [/\b(have|has) to (\w+)ing\b/gi,(m,a,b)=>a+' to '+b],[/\b(english|maths|geography|science|history|music|art|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g,m=>m[0].toUpperCase()+m.slice(1)]];
function mvFix(r,ans){if(!r||(r.src!=='local'&&r.src!=='key'))return r;let t=ans.trim(),errs=[];MVR.forEach(([re,to])=>{t=t.replace(re,(...m)=>{const x=typeof to==='function'?to(...m):to;if(x!==m[0]&&x.toLowerCase()!==m[0].toLowerCase())errs.push(m[0]+' → '+x);return x})});
 if(errs.length){r.errors=(r.errors||[]).concat(errs);r.corrected=t[0].toUpperCase()+t.slice(1).replace(/([^.!?])$/,'$1.');r.score=Math.min(r.score,6);r.ok=false;r.praise='Almost!';r.tip_vi='Lỗi cần sửa: '+errs[0]}return r}
function capFix(r,ans){if(r&&r.ok&&ans&&!/^[A-Z]/.test(ans.trim())){r.tip_vi=(r.tip_vi?r.tip_vi+' ':'')+'Nhớ viết hoa chữ cái đầu câu nhé!'}return r}
function wrGo(i){const w=WRT[i];const ans=((st.wr[i]||{}).v||'').trim();if(!ans){toast('Em viết câu trả lời trước nhé ✍️');return}
 const loc=localW(w,ans);const done=r=>{r=capFix(mvFix(r,ans),ans);st.wr[i]=Object.assign(st.wr[i]||{},{res:r});if((st.sc.wri||{done:{}}).done[i]==null)mark('wri',i,r.ok);save();const el=$('#wrr'+i);if(el)el.innerHTML=aiRes(r);r.ok?(good(),r.score>=9&&confetti(30)):sfx('no')};
 if(loc.src==='key'||!hasYLE()){done(loc);return}
 const el=$('#wrr'+i);if(el)el.innerHTML=aiRes({wait:1});
 YLE.grade({q:'Translate into English: '+w.vi,ans,level:'movers',model_answer:w.free?w.m:w.a[0],keywords:w.k||[],free:!!w.free,
  context:'WRITING task (not speaking, no picture). The child must '+(w.free?'write 3 sentences: '+w.vi:'translate this Vietnamese sentence into English: "'+w.vi+'". Accepted answers: '+w.a.join(' | '))+'. Accept ANY natural English with the same meaning and correct grammar; it does not have to match the model word for word. Small spelling mistakes count as errors.'})
 .then(r=>{if(r.src==='local')r=loc;else if(!r.ok&&!w.free)r.model=w.a[0];done(r)}).catch(()=>done(loc))}
function spGo(i){const q=SPK[i];const ans=((st.sp[i]||{}).v||'').trim();if(!ans){toast('Em bấm 🎤 nói hoặc gõ câu trả lời nhé');return}
 const done=r=>{r=mvFix(r,ans);st.sp[i]=Object.assign(st.sp[i]||{},{res:r});if((st.sc.spk||{done:{}}).done[i]==null)mark('spk',i,r.ok);save();const el=$('#spr'+i);if(el)el.innerHTML=aiRes(r);r.ok?(good(),r.score>=9&&confetti(30)):sfx('no');if(r.corrected)setTimeout(()=>speak(r.corrected),400)};
 if(!hasYLE()){done(localW({a:[q.m],k:q.k},ans));return}
 const el=$('#spr'+i);if(el)el.innerHTML=aiRes({wait:1});
 YLE.grade({q:q.q,ans,level:'movers',model_answer:q.m,keywords:q.k,context:q.ctx||'',free:!!q.free}).then(r=>{if(!r.ok&&r.src!=='local')r.model=q.m;if(r.src==='local'&&!r.ok)r.model=q.m;done(r)}).catch(()=>done(localW({a:[q.m],k:q.k},ans)))}
function skillClick(b,d){
 if(d.spmic!=null){const i=+d.spmic;if(!hasYLE()||!YLE.canMic){toast('Máy này chưa nghe được giọng nói 😢 Em gõ câu trả lời nhé',3500);return true}stopVoice();b.classList.add('rec');b.textContent='🔴';
  YLE.mic('en-GB').then(t=>{b.classList.remove('rec');b.textContent='🎤';const inp=$(`[data-spin="${i}"]`);if(inp){inp.value=t;st.sp[i]=Object.assign(st.sp[i]||{},{v:t});save()}spGo(i)}).catch(()=>{b.classList.remove('rec');b.textContent='🎤';toast('Chưa nghe rõ, em thử lại nhé 🎤')});return true}
 if(d.spgo!=null){spGo(+d.spgo);return true}
 if(d.spm!=null){const i=+d.spm;st.sp[i]=Object.assign(st.sp[i]||{},{showm:!(st.sp[i]||{}).showm});save();exRe();return true}
 if(d.wrgo!=null){wrGo(+d.wrgo);return true}
 if(d.wrm!=null){const i=+d.wrm;st.wr[i]=Object.assign(st.wr[i]||{},{showm:!(st.wr[i]||{}).showm});save();exRe();return true}
 if(b.id==='bAI'){aiOpen();return true}
 return false}
function aiOpen(){const o=$('#ovAI');if(!o)return;o.classList.add('on');const s=$('#aiState');s.textContent='Đang kiểm tra…';if(!hasYLE()){s.textContent='Chưa nạp được bộ chấm AI.';return}YLE.aiStatus().then(ok=>{s.innerHTML=ok?'✅ AI đang bật – bài nói và bài viết được AI chấm.':'⚠️ Chưa có khoá AI – máy sẽ chấm nhanh (so với đáp án mẫu). Nhập mật khẩu GV + khoá Gemini để bật.'})}
document.addEventListener('click',e=>{const b=e.target.closest('#aiSave');if(!b)return;const p=$('#aiPin').value.trim(),k=$('#aiKey').value.trim();if(!p||!k){toast('Nhập mật khẩu GV và khoá AI');return}b.textContent='Đang lưu…';
 YLE.setKey(p,k).then(r=>{b.textContent='Lưu khoá';if(r&&r.ok){toast('✅ Đã lưu khoá AI',3000);aiOpen()}else toast(r&&r.error==='Sai mật khẩu'?'Sai mật khẩu giáo viên':'Chưa lưu được: '+esc((r&&r.error)||'lỗi'),4000)}).catch(()=>{b.textContent='Lưu khoá';toast('Mất kết nối, thử lại nhé')})});

/* ================= router ================= */
function render(){if(!KEEPAP)apStopAll();tabsBar();$('#view').style.fontSize=(16*st.zoom/100)+'px';$('#zv').textContent=st.zoom+'%';$('#view').classList.toggle('nov',!st.vi);
 const t=st.tab;if(SH&&SH.g!==t)stopShoot();if(t!=='whack')stopWhack();if(t!=='race'){stopRace();if(RC&&!RC.over)RC=null}tStop();const g=U.G.find(x=>x.id===t);if(g)g.items.forEach(x=>{if(!x._fin)delete x._tm});
 if(t==='words')vWords();else if(t==='miss'){if(MS&&MS.started&&!MS.timeup&&MS.cur)MS=null;vMiss()}else if(t==='order'){if(OS&&OS.started&&!OS.timeup&&OS.cur)OS=null;vOrder()}else if(t==='match'){if(MT&&MT.started&&!MT.timeup&&MT.r<MT.R.length)MT=null;vMatch()}else if(t==='shoot'||t==='pop')vArcade(t);else if(t==='whack')vWhack();else if(t==='race')vRace();else if(t==='hunt'){if(TH)TH.q.timed=0;vHunt()}
 else if(g)vGram(g);else if(LS.find(x=>x.id===t))vLis(LS.find(x=>x.id===t));else if(RS.find(x=>x.id===t))vRd(RS.find(x=>x.id===t));else if(t==='spk')vSpk();else if(t==='wri')vWri();else if(t==='read')vRead();else if(t==='fix')vFix();else if(t==='key')vKey();else{st.tab='words';vWords()}}
document.addEventListener('click',e=>{ac();const b=e.target.closest('button,[data-say],[data-gj],.bin');if(!b)return;const d=b.dataset;
 if(d.sec){const S2=SECS.find(x=>x[0]===d.sec);const last=st.subOf[d.sec];stopVoice();radioOn=false;st.tab=last&&S2[2].includes(last)?last:S2[2][0];save();render();scrollTo({top:0});return}
 if(d.tab){stopVoice();radioOn=false;st.tab=d.tab;st.subOf[secOf(d.tab)[0]]=d.tab;save();render();scrollTo({top:0});return}
 if(exClick(b,d))return;if(skillClick(b,d))return;
 if(d.say!=null){speak(d.say);return}if(d.slow!=null){speak(d.slow,null,.75);return}
 if(b.classList.contains('wc')||b.closest&&b.closest('.wc')&&!d.micw){}
 if(d.micw!=null){const i=+d.micw,w=W[i].w;listen(b,alts=>{const r=judgeWord(w,alts);st.stars[w]=Math.max(st.stars[w]||0,r.s);save();const h=$('#hw'+i);h.hidden=false;h.className='heard '+(r.s===3?'y':'n');
  h.innerHTML=r.s===3?`⭐⭐⭐ ${praise(true)}`:`${'⭐'.repeat(r.s)} AI nghe: “${esc(r.heard)}”<br>${esc(r.tip)}`;if(r.s===3){sfx('ok');confetti(30);plusFor()}else{sfx('no');logErr(w)}
  b.closest('.wc').querySelector('.stars').textContent='⭐'.repeat(st.stars[w])});return}
 if(d.micl!=null){const i=+d.micl;listen(b,alts=>{const r=judgeLine(U.R[i].s,alts);r.who=curName()||'';st.ra[i]=r;save();$('#rr'+i).innerHTML=raRes(r);if(r.pc>=85){sfx('ok');confetti(40);plusFor()}else if(r.pc>=55)sfx('pick');else sfx('no')});return}
 if(d.lv&&d.k){st.lv[d.lv]=+d.k;save();tStop();if(d.lv==='miss')MS=null;if(d.lv==='order')OS=null;if(d.lv==='match')MT=null;if(d.lv==='hunt')TH=null;if(d.lv==='race')RC=null;stopShoot();stopWhack();sfx('tada');render();return}
 if(b.id==='gtP'){if(GT){GT.pause=!GT.pause;b.textContent=GT.pause?'▶':'⏸';toast(GT.pause?'⏸ Tạm dừng đồng hồ':'▶ Chạy tiếp')}return}
 if(b.id==='mRe'){newMiss();vMiss();return}
 if(d.mt!=null){missTap(+d.mt,b);return}
 if(b.id==='oRe'){newOrder();vOrder();return}if(d.ot!=null){orderTap(+d.ot,b);return}
 if(b.id==='tRe'){newMatch();vMatch();return}if(d.mm!=null){memoTap(+d.mm);return}if(b.id==='rcRe'){startRace();return}
 if(d.mp!=null){MT.P=+d.mp;sfx('tap');speak(W[+d.mp].w);if(MT.Wd!=null)matchTry();else vMatch();return}
 if(d.mw!=null){MT.Wd=+d.mw;sfx('tap');if(MT.P!=null)matchTry();else vMatch();return}
 if(d.again){if(st.tab==='miss'){newMiss();vMiss()}else if(st.tab==='order'){newOrder();vOrder()}else if(st.tab==='match'){newMatch();vMatch()}return}
 if(d.smode){st.smode=+d.smode;save();stopShoot();tStop();vArcade('shoot');return}
 if(b.id==='hRe'||b.id==='hRe2'){newHunt();vHunt();return}
 if(d.ho!=null){const k=+d.ho;if(TH.q.tried[k])return;huntAns(k===TH.q.i,k);return}
 if(d.hl!=null){if(TH.q.tried['L'+d.hl])return;huntAns(d.hl===W[TH.q.i].w[TH.q.k],'L'+d.hl);return}
 const g=U.G.find(x=>x.id===st.tab);if(g){gramClick(g,b);return}});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.hole');if(h&&WM){e.preventDefault();whack(+h.dataset.h)}});
document.addEventListener('click',e=>{const c=e.target.closest('.wc');if(c&&!e.target.closest('button'))speak(W[+c.dataset.wi].w)});
document.addEventListener('change',e=>{if(e.target.id==='gspd'){st.gspd=+e.target.value;save();sfx('tada');toast('Tốc độ: '+SPDS.find(x=>x[0]===st.gspd)[1]);tStop();stopShoot();stopWhack();if(RC&&!RC.over){stopRace();RC=null}MS=OS=MT=TH=null;render()}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.fw!=null){const w=t.dataset.fw,j=+t.dataset.fj;st.fx=st.fx||{};const got=st.fx[w]||(st.fx[w]=[]);
 if(nw(t.value)===nw(w)){got[j]=1;t.classList.add('okf');sfx('pick');const nx=t.parentNode.querySelector(`input[data-fj="${j+1}"]`);nx&&nx.focus();
  if(Array.from({length:PEN.n(st.fixN||10)},(_,k)=>got[k]).every(Boolean)){st.fixed[w]=1;sfx('ok');confetti(50);toast('🎉 Luyện xong từ “'+w+'”!');save();tabsBar();setTimeout(()=>st.tab==='fix'&&vFix(),900)}save()}}});

/* ================= class board / random / timer / zoom ================= */
function board(){const B=$('#boardBody');$$('#modeSeg button').forEach(x=>x.classList.toggle('on',x.dataset.m===cls.mode));
 if(cls.mode==='solo'){B.innerHTML=`<p>Tên học sinh (bỏ trống = “${DEF}”):</p><input class="inp" id="soloName" value="${esc(cls.solo)}" placeholder="${DEF}" style="width:100%">`;return}
 const rk=cls.roster.slice().sort((a,b)=>b.p-a.p);
 B.innerHTML=`${cls.roster.length?'':'<p>Chưa có danh sách. Thêm tên bên dưới nhé.</p>'}${cls.roster.map((s,i)=>`<div class="stu ${s.off?'off':''}"><b>${rk.indexOf(s)<3&&s.p>0?['🥇','🥈','🥉'][rk.indexOf(s)]+' ':''}${esc(s.n)}</b><button data-pt="${i}" data-v="-1">−</button><span class="pt">${s.p}</span><button data-pt="${i}" data-v="1">+</button><button data-off="${i}">${s.off?'Có mặt':'Vắng'}</button><button data-ren="${i}">✏️</button><button data-del="${i}">✕</button></div>`).join('')}
 <div class="row" style="margin-top:.6em"><input class="inp" id="addName" placeholder="Thêm tên (nhiều tên: cách nhau dấu phẩy)" style="flex:1"><button class="btn" id="addBtn">Thêm</button></div>${cls.roster.length?'<p><button class="btn ghost sm" id="ptZero">Đưa điểm về 0</button></p>':''}`}
function head(){$('#bClass').textContent=cls.mode==='solo'?'👤 '+(cls.solo||DEF):'👥 Lớp'+(cls.cur?' · '+cls.cur:'')}
function showName(n){const el=$('#drop');el.textContent='🧧 '+n;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');sfx('pick');confetti(30);clearTimeout(showName.t);showName.t=setTimeout(()=>el.classList.remove('on'),1900);cls.cur=n;save();head()}
function initChrome(){
 $('#bClass').onclick=$('#bBoard').onclick=()=>{board();$('#ovBoard').classList.add('on')};
 $('#modeSeg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;cls.mode=b.dataset.m;save();board();head()};
 $('#ovBoard').addEventListener('input',e=>{if(e.target.id==='soloName'){cls.solo=e.target.value.trim();save();head()}});
 $('#ovBoard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.pt!=null){const s=cls.roster[+d.pt];s.p+=+d.v;sfx(+d.v>0?'ok':'no');if(+d.v>0)confetti(25)}else if(d.off!=null){cls.roster[+d.off].off=!cls.roster[+d.off].off}
  else if(d.del!=null)cls.roster.splice(+d.del,1);else if(d.ren!=null){const row=b.closest('.stu');const s=cls.roster[+d.ren];row.querySelector('b').innerHTML=`<input class="inp" value="${esc(s.n)}" data-renin="${d.ren}">`;row.querySelector('input').focus();return}
  else if(b.id==='addBtn'){$('#addName').value.split(/[,\n]/).map(x=>x.trim()).filter(Boolean).forEach(n=>{if(!cls.roster.some(s=>s.n===n))cls.roster.push({n,p:0,off:false})});sfx('pick')}
  else if(b.id==='ptZero')cls.roster.forEach(s=>s.p=0);else return;save();board();head()});
 $('#ovBoard').addEventListener('change',e=>{const t=e.target;if(t.dataset.renin!=null){const v=t.value.trim();if(v)cls.roster[+t.dataset.renin].n=v;save();board()}});
 $('#ovBoard').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='addName')$('#addBtn').click()});
 $('#bRand').onclick=()=>{if(cls.mode==='solo'){showName(cls.solo||DEF);return}const L=live().map(s=>s.n);if(!L.length){toast('Thêm danh sách lớp trước nha!');board();$('#ovBoard').classList.add('on');return}
  let pool=L.filter(n=>!cls.called.includes(n));if(!pool.length){cls.called=[];pool=L}const n=rnd(pool);cls.called.push(n);let k=0;const el=$('#drop');
  const spin=()=>{el.textContent='🧧 '+rnd(L);el.classList.add('on');sfx('tap');if(++k<9)setTimeout(spin,90+k*12);else showName(n)};spin()};
 $('#bPick').onclick=()=>{const L=cls.mode==='solo'?[cls.solo||DEF]:live().map(s=>s.n);$('#pickList').innerHTML=L.length?L.map(n=>`<button class="btn ghost" data-pk="${esc(n)}">${esc(n)}</button>`).join(''):'<p>Chưa có danh sách lớp.</p>';$('#ovPick').classList.add('on')};
 $('#pickList').onclick=e=>{const b=e.target.closest('[data-pk]');if(!b)return;$('#ovPick').classList.remove('on');showName(b.dataset.pk)};
 $('#plus').onclick=()=>{const s=cls.roster.find(x=>x.n===cls.cur);if(s){s.p++;save();sfx('ok');confetti(20);toast(`⭐ ${s.n}: ${s.p} điểm`)}$('#plus').classList.remove('on')};
 let tmin=5,left=300,run=null;const f=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const ts=()=>{$('#timerBig').textContent=f(left);$('#tGo').textContent=run?'⏸ Tạm dừng':'▶ Bắt đầu';$('#bTimer').textContent=run?'⏱ '+f(left):'⏱'};
 $('#bTimer').onclick=()=>{ts();$('#ovTimer').classList.add('on')};
 $('#ovTimer').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b)return;tmin=Math.max(1,tmin+ +b.dataset.tm);if(!run)left=tmin*60;ts()});
 $('#tGo').onclick=()=>{if(run){clearInterval(run);run=null}else{run=setInterval(()=>{left--;if(left<=0){left=0;clearInterval(run);run=null;sfx('end');toast('⏰ Hết giờ rồi!')}ts()},1000);sfx('tap')}ts()};
 $('#tReset').onclick=()=>{clearInterval(run);run=null;left=tmin*60;ts()};
 $$('.ov').forEach(o=>o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))o.classList.remove('on')}));
 $('#zm').onclick=()=>{st.zoom=Math.max(100,st.zoom-10);save();render()};$('#zp').onclick=()=>{st.zoom=Math.min(210,st.zoom+10);save();render()};
 document.title=`Movers · ${U.book} · ${UL}${U.title}`;$('#brand').innerHTML=`Movers Adventure <small>📘 ${esc(U.book)} · ${UL}${esc(U.title)}</small>`;setTimeout(()=>{if(window.YLE)YLE.aiStatus().then(ok=>{const b=$('#bAI');if(b)b.textContent=ok?'🤖 AI: bật':'🤖 AI'})},1500)}

/* web kit bridge + score */
document.addEventListener('pu:ready',e=>{const d=e.detail||{};if(d.mode==='solo'){cls.mode='solo';cls.solo=d.name||DEF}else{cls.mode='group';const old=Object.fromEntries(cls.roster.map(s=>[s.n,s]));cls.roster=(d.roster||[]).map(n=>old[n]||{n,p:0,off:false});cls.called=cls.called.filter(n=>(d.roster||[]).includes(n))}
 $('#modeSeg').style.display='none';save();head()});
window.PU_GETSCORE=()=>{let dung=0,tong=0;const secs=['miss','order','match'].concat(U.G.map(g=>g.id),LS.map(x=>x.id),RS.map(x=>x.id),['spk','wri']);secs.forEach(s=>{const c=secCount(s);dung+=c.d;tong+=totalFor(s)});const done=secs.reduce((a,s)=>a+secCount(s).t,0);
 return {dung,tong,chua:tong-done,lop:cls.mode==='group'&&cls.roster.length?Object.fromEntries(cls.roster.map(s=>[s.n,s.p])):null}};
/* danh sách câu cần thu âm (tools/starters_gr/tts.py) */
window.__speechList=()=>{const L=new Set();const add=t=>t&&L.add(akey(t));W.forEach(x=>{add(x.w);add(spellText(x.w))});
 U.G.forEach(g=>{(g.rule.match(/\{\{(.+?)\}\}/g)||[]).forEach(m=>add(m.slice(2,-2).replace(/<[^>]+>/g,'')));g.items.forEach(it=>{if(it.s)add(it.s);if(it.t==='tf')add(it.q);if(it.t==='sort')it.items.forEach(q=>add(q[3]||q[0].replace(/_{2,}/,it.bins[q[1]])))})});
 const VH={};U.R.forEach(l=>{add(l.s);if(l.w)VH[akey(l.s)]=VOICE_OF(l.w)});(U.RD||[]).forEach(X=>(X.comic||[]).forEach(([_,t])=>t.split('|').forEach(l=>{const k=l.indexOf(':');const x=l.slice(k+1).trim();add(x);VH[akey(x)]=VOICE_OF(l.slice(0,k))})));
 SPK.forEach(q=>{add(q.q);VH[akey(q.q)]='bm_george';add(q.m)});WRT.forEach(w=>{if(w.a)add(w.a[0]);if(w.m)add(w.m)});if(U.bq)add(U.bq);
 (U.L||[]).concat(U.RD||[]).forEach(X=>X.ex.forEach(ex=>{if(ex.type==='match')ex.right.forEach(add);if(ex.type==='sort')ex.items.forEach(q=>/^[A-Z]$/.test(q[0])&&add(q[0]))}));
 return [...L].map(t=>VH[t]?[t,VH[t]]:t)};
initChrome();head();render();
})();
