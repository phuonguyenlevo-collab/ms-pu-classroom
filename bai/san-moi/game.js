/* THE MIDNIGHT HUNT – game săn mồi lớp học (Ms.Uyên), kinh dị vui.
   Luồng: setup → pick (tìm người săn đầu tiên) → bait (6 mồi = 6 câu hỏi, người săn chọn 1) → bet (người săn TỰ ra giá ruby cho câu đó) → săn trúng 1 bạn
   → answer (cô bấm đúng / sai) → result (đúng: con mồi thoát, người săn mất ruby cho nó · sai: lên bếp, mất ruby) → bạn vừa trả lời thành người săn.
   Câu hỏi: data.js (window.SM_DATA). Hoạt cảnh: scenes.js (SC). Tên + dáng: kids.js (KIDS). */
(function(){
const D=window.SM_DATA,{strip,guessG,mkLook}=KIDS;
let SES=null;try{SES=JSON.parse(sessionStorage.getItem('pu-session')||'null')}catch(e){}if(!SES||SES.mode!=='group'||!SES.cls||!SES.roster)SES=null;
const KEY='pu-sanmoi-'+D.id+(SES?'-'+SES.cls:'');
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms/SC.speed)),pick=a=>a[Math.random()*a.length|0],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const app=$('#app'),rub=n=>`<span class="rb">${ART.ruby}${n}</span>`;

/* ================= NHẠC RÙNG RỢN (cú pháp xem sw-bgm.js) ================= */
const X='x . . . . . . . . . . . . . . .';
try{Object.assign(SW_BGM.THEMES,{
 sm_ocean:{n:'Deep, dark sea',bpm:56,rev:.7,ch:'Dm Dm Bb A Dm Gm A Dm',tr:[{i:'drone',k:'hit',n:'D1',every:2,dur:9,v:1,p:X},{i:'box',k:'mel',v:.7,p:'D5 . . . . . F5 . E5 . . . C#5 . . . D5 . . . . . . . A4 . . . . . . . Bb4 . . . D5 . . . F5 . . . E5 . . . C#5 . . . . . . . . . . . . . . . D5 . . . . . F5 . A5 . . . G#5 . . . G5 . . . . . Bb4 . D5 . . . . . . . C#5 . . . E5 . . . G5 . . . F5 . E5 . D5 . . . . . . . . . . . . . . .'.replace(/Bb/g,'A#')},{i:'wind',k:'hit',every:2,dur:7,v:1,p:X},{i:'creak',k:'hit',every:2,v:1,p:'. . . . . . . . . . x . . . . .'},{i:'heart',k:'hit',every:2,v:.55,p:'x . . . . . . . x . . . . . . .'},{i:'gong',k:'hit',n:'D2',every:8,v:.8,p:X}]},
 sm_forest:{n:'Haunted forest',bpm:62,rev:.65,ch:'Am Am F E Am Dm E Am',tr:[{i:'drone',k:'hit',n:'A1',every:2,dur:8,v:.9,p:X},{i:'whistle',k:'mel',v:.42,p:'E5 . . . . . . . F5 . . . E5 . . . D#5 . . . . . . . E5 . . . . . . . . . . . . . . . C5 . . . . . . . B4 . . . . . . . . . . . . . . . E5 . . . . . . . A5 . . . G#5 . . . F5 . . . . . . . E5 . . . D5 . . . E5 . . . . . . . . . . . . . . . A4 . . . . . . . . . . . . . . .'},{i:'owl',k:'hit',every:4,v:.9,p:'. . . . . . x . . . . . . . . .'},{i:'cricket',k:'hit',v:.7,p:'x . . . . . . . . . x . . . . .'},{i:'wind',k:'hit',every:2,dur:7,v:.9,p:X},{i:'wood',k:'rand',set:'A4 E4 C5',prob:.09,step:2,v:.4},{i:'heart',k:'hit',every:2,v:.5,p:'x . . . . . . . . . . . . . . .'}]},
 sm_grave:{n:'Cursed graveyard',bpm:66,rev:.7,ch:'Em Em C B Em Am B Em',tr:[{i:'drone',k:'hit',n:'E1',every:2,dur:8,v:.95,p:X},{i:'bell',k:'mel',v:.4,p:'E4 . . . . . . . . . . . . . . . B4 . . . . . . . A#4 . . . . . . . C5 . . . . . . . B4 . . . . . . . F#4 . . . . . . . . . . . . . . .'},{i:'box',k:'mel',v:.5,p:'. . . . G5 . F#5 . E5 . . . . . . . . . . . D#5 . E5 . F#5 . . . . . . . . . . . A5 . G5 . E5 . . . . . . . D#5 . . . F#5 . . . E5 . . . . . . .'},{i:'wood',k:'rand',set:'E4 B4 G4',prob:.14,step:2,v:.45},{i:'wind',k:'hit',every:2,dur:7,v:.9,p:X},{i:'heart',k:'hit',every:2,v:.45,p:'x . . . . . . . x . . . . . . .'}]},
 sm_castle:{n:'Vampire waltz',bpm:92,rev:.6,ch:'Cm Cm Fm G Cm Ab G Cm',tr:[{i:'drone',k:'hit',n:'C2',every:2,dur:6,v:.6,p:X},{i:'pizz',k:'mel',v:.5,p:'C3 . . . G3 . . . D#3 . . . G3 . . . C3 . . . G3 . . . D#3 . . . G3 . . . F3 . . . C4 . . . G#3 . . . C4 . . . G2 . . . D3 . . . B2 . . . D3 . . .'},{i:'box',k:'mel',v:.55,p:'G5 . . . . . F#5 . G5 . . . D#5 . . . C5 . . . . . . . . . . . D5 . D#5 . F5 . . . . . D#5 . F5 . . . G#5 . . . G5 . . . . . . . B4 . . . D5 . . .'},{i:'gong',k:'hit',n:'C2',every:8,v:.6,p:X},{i:'whoosh',k:'hit',every:4,dur:3,v:.5,p:'. . . . . . . . x . . . . . . .'}]},
 sm_farm:{n:'Crazy chicken dance',bpm:126,rev:.2,ch:'G G C D G C D G',tr:[{i:'bass',k:'mel',v:.6,p:'G2 . . . D3 . . . G2 . . . D3 . . . G2 . . . D3 . . . B2 . . . D3 . . . C3 . . . G2 . . . C3 . . . E3 . . . D3 . . . A2 . . . D3 . . . F#3 . . .'},{i:'pluck',k:'mel',v:.55,p:'G4 . G4 . B4 . G4 . D5 . . . B4 . . . G4 . G4 . B4 . G4 . A4 . . . . . . . E5 . E5 . D5 . C5 . B4 . . . C5 . . . A4 . B4 . A4 . F#4 . D4 . . . . . . .'},{i:'wood',k:'hit',v:.6,p:'. . x . . . x . . . x . x . x .'},{i:'whistle',k:'mel',v:.22,p:'. . . . . . . . . . . . . . . . . . . . . . . . D6 . B5 . D6 . . . . . . . . . . . . . . . . . . . . . . . . . . . A5 . D6 . F#6 . . .'}]},
 sm_space:{n:'Alien disco',bpm:104,rev:.5,ch:'Am F C G Am F E E',tr:[{i:'pad',k:'hit',n:'A2',every:2,dur:5,v:.4,p:X},{i:'chip',k:'mel',v:.32,p:'A4 . . C5 . . E5 . A5 . . . G5 . E5 . F4 . . A4 . . C5 . F5 . . . E5 . C5 . C5 . . E5 . . G5 . C6 . . . B5 . G5 . G4 . . B4 . . D5 . G5 . . . F#5 . D5 .'},{i:'bass',k:'mel',v:.5,p:'A2 . . . . . A2 . A2 . . . E2 . . . F2 . . . . . F2 . F2 . . . C3 . . . C3 . . . . . C3 . C3 . . . G2 . . . G2 . . . . . G2 . G2 . . . B2 . . .'},{i:'whoosh',k:'hit',every:4,dur:3,v:.5,p:X},{i:'shaker',k:'hit',v:.25,p:'x . . . x . . . x . . . x . . .'}]},
 sm_tense:{n:'No escape',bpm:84,rev:.5,ch:'Dm Dm Eb Dm',tr:[{i:'heart',k:'hit',v:1,p:'x . . . . . . . x . . . . . . .'},{i:'drone',k:'hit',n:'D1',every:2,dur:6,v:1,p:X},{i:'pizz',k:'mel',v:.6,p:'D3 . . . D#3 . . . D3 . . . D#3 . . . D3 . . . D#3 . . . F3 . . . D#3 . . . D3 . . . D#3 . . . D3 . . . D#3 . . . G#3 . . . G3 . . . D#3 . . . C#3 . . .'},{i:'whoosh',k:'hit',every:4,dur:3,v:.7,p:X}]}})}catch(e){}

/* ================= TRẠNG THÁI ================= */
const HUNT={
 ocean:{n:'The Deep Dark Sea',i:'🌊',m:'Spooky · catch a fish',bgm:'sm_ocean',act:'Cast the line!',item:'bait',cap:'Who is down there?',open:'bait1',on:['deep1','deep2'],off:'ate the bait and got away'},
 forest:{n:'The Haunted Forest',i:'🌲',m:'Spooky · shoot an owl',bgm:'sm_forest',act:'Load the cannon!',item:'pumpkin',cap:'Who is up there?',open:'ammo1',on:['tree1','tree2'],off:'flies away'},
 grave:{n:'The Cursed Graveyard',i:'🪦',m:'Spooky · fish for mummies',bgm:'sm_grave',act:'Drop the line!',item:'bait',cap:'Who is under the ground?',open:'bait1',on:['grave1','grave2'],off:'ate the bait and dug away'},
 castle:{n:"The Vampire's Castle",i:'🏰',m:'Spooky · shoot a bat',bgm:'sm_castle',act:'Load the cannon!',item:'pumpkin',cap:'Who is hanging around up there?',open:'ammo1',on:['castle1','castle2'],off:'flies away'},
 farm:{n:'The Crazy Chicken Farm',i:'🐔',m:'Funny · shoot a chicken',bgm:'sm_farm',act:'Load the cannon!',item:'dinner',cap:'Who is going cluck, cluck?',open:'farm0',on:['farm1','farm2'],off:'runs away, cluck, cluck'},
 space:{n:'The Hungry Galaxy',i:'🛸',m:'Funny · fish for aliens',bgm:'sm_space',act:'Drop the snack!',item:'snack',cap:'Is anybody out there?',open:'space0',on:['space1','space2'],off:'ate the snack and floated away'}},MAPS=Object.keys(HUNT),downK=()=>!!SC.MAPS[S.kind].down;
const DEF={hunt:'mix',start:100,rounds:20,time:30,lv:null,award:'2'};
let S=LS.get(KEY,null)||{scr:'setup',kids:[],set:{},n:0,kind:'ocean'};S.set=Object.assign({},DEF,S.set);if(!S.used){S.used=[];if(S.scr==='bait'||S.scr==='bet')S.scr='pick'}if(S.scr==='bait'&&!S.baits)S.scr='pick';
S.kids.forEach(k=>{delete k.x;delete k.y;delete k.kind;k.lit=0;k.tg=0});
const save=()=>LS.set(KEY,S),kid=id=>S.kids.find(k=>k.id===id),alive=()=>S.kids.filter(k=>k.here&&!k.out),H=()=>kid(S.hunter),PR=()=>kid(S.prey);
let busy=false,timer=null;
const usedSet=ex=>{const u=new Set();S.kids.forEach(k=>{if(k!==ex){const o=k.look;u.add(o.hair+o.topC);u.add(o.top+o.topC);u.add(o.hair+o.top)}});return u};
const av=(k,f)=>GZ.url(Object.assign({},k.look,{face:f||'ok'}),'bust'),full=(k,f)=>GZ.url(Object.assign({},k.look,{face:f||'ok'}),'full');
function addKid(n){n=String(n).replace(/^\s*\d+[.)\-]\s*/,'').replace(/\s+/g,' ').trim();if(!n||S.kids.some(k=>strip(k.n)===strip(n)))return false;const g=guessG(n);S.kids.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),n,g,look:mkLook(g,usedSet()),coins:+S.set.start,got:0,hunts:0,ok:0,bad:0,here:true,out:false,miss:[]});return true}
const siteRoster=()=>SES&&SES.roster.length?SES.roster:LS.get('pu-roster',[]);
function syncRoster(){if(!SES)return;const have=new Set(SES.roster.map(strip)),more=S.kids.filter(k=>!have.has(strip(k.n))).map(k=>k.n);if(!more.length)return;SES.roster=SES.roster.concat(more);try{sessionStorage.setItem('pu-session',JSON.stringify(SES))}catch(e){}LS.set('pu-roster-'+SES.cls,SES.roster);LS.set('pu-roster',SES.roster)}
/* 6 mồi = 6 câu: 2 dễ, 2 vừa, 2 khó. Độ khó = q.p trong data.js (≤20 dễ, ≤40 vừa); không lặp câu cho tới khi hết kho */
const pool=()=>D.q.map((q,i)=>i).filter(i=>!S.set.lv||S.set.lv.includes(D.q[i].l)),tier=i=>D.q[i].p<=20?0:D.q[i].p<=40?1:2,TIER=['Easy','Medium','Hard'];
function draw(){const P=pool(),L=[];if(P.every(i=>S.used.includes(i)))S.used=[];
 for(const t of [0,0,1,1,2,2]){const free=P.filter(i=>!L.includes(i)),fresh=free.filter(i=>!S.used.includes(i)),mine=fresh.filter(i=>tier(i)===t);
  const c=[mine,fresh,free].find(x=>x.length);if(c)L.push(pick(c))}
 return L.sort((a,b)=>D.q[a].p-D.q[b].p)}
const useQ=i=>{if(!S.used.includes(i))S.used.push(i)};
/* con mồi: chia đều (ai ít bị bắt nhất), tránh bắt lại ngay người vừa săn mình */
function nextPrey(){const L=alive().filter(k=>k!==H());if(!L.length)return null;const m=Math.min(...L.map(k=>k.got));let P=L.filter(k=>k.got===m);if(P.length>1)P=P.filter(k=>k.id!==S.lastHunter);return pick(P)}
const maxBet=()=>Math.max(10,H().coins);
const kindFor=n=>S.set.hunt==='mix'?MAPS[Math.floor(n/3)%MAPS.length]:S.set.hunt;
const over=()=>alive().length<2||(S.set.rounds&&S.n>=S.set.rounds);

/* ================= ÂM THANH ================= */
let ac,mout,rev;const BUF={};
function AC(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();mout=ac.createGain();mout.connect(ac.destination);rev=ac.createConvolver();const n=ac.sampleRate*2.4,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}rev.buffer=b;rev.connect(mout)}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,t,d,type,v,f2){const a=AC();if(!a)return;const o=a.createOscillator(),g=a.createGain(),T=a.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v||.2,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(mout);const r=a.createGain();r.gain.value=.35;g.connect(r);r.connect(rev);o.start(T);o.stop(T+d+.05)}
function noise(t,d,f,v,f2,type){const a=AC();if(!a)return;const n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const l=a.createBiquadFilter(),g=a.createGain(),T=a.currentTime+t;l.type=type||'lowpass';l.frequency.setValueAtTime(f,T);if(f2)l.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(l);l.connect(g);g.connect(mout);s.start(T)}
const fx={tap(){tone(420,0,.08,'triangle',.18)},tick(i){tone(240+(i||0)*26,0,.09,'square',.08);tone(62,.02,.16,'sine',.4,40)},heart(){tone(62,0,.18,'sine',.6,40);tone(58,.2,.2,'sine',.5,38)},thunder(){noise(0,2.2,700,.4,50);noise(.12,.25,2600,.2,400)},
 cast(){if(downK()){noise(0,.5,900,.25,4200,'bandpass');for(let i=0;i<8;i++)tone(900-i*40,.45+i*.05,.04,'square',.05)}else{tone(300,0,.9,'sine',.16,900);tone(180,0,1.2,'triangle',.12,420)}},splash(){if(S.kind==='grave'){noise(0,.5,420,.8,60);for(let i=0;i<5;i++)noise(.12+i*.07,.06,900,.35,200);return}if(S.kind==='space'){tone(300,0,.5,'sine',.25,1500);for(let i=0;i<6;i++)tone(900+i*180,.1+i*.05,.12,'triangle',.1);return}noise(0,.9,2600,.5,260);noise(.05,.5,5200,.2,900);for(let i=0;i<6;i++)tone(500+Math.random()*500,.25+i*.07,.09,'sine',.09,900+Math.random()*500)},
 reel(){for(let i=0;i<26;i++)tone(620+i*16,i*.075,.035,'square',.05);tone(70,0,2,'sawtooth',.08,140)},near(){tone(110,0,1.1,'sawtooth',.1,104);tone(116,0,1.1,'sawtooth',.1,123);fx.heart()},got(){noise(0,.5,600,.8,60);tone(110,0,.9,'sawtooth',.28,42);tone(466,0,.7,'sawtooth',.12,440);tone(494,0,.7,'sawtooth',.12,470);tone(740,0,.6,'sawtooth',.08,690)},
 boom(){noise(0,.9,900,1,45);tone(90,0,.6,'sine',.7,30)},hit(){noise(0,.35,1800,.6,200);for(let i=0;i<5;i++)tone(900-i*90,i*.05,.1,'square',.06,500)},splat(){noise(0,.3,900,.6,120)},sizzle(){noise(0,2,5200,.22,3000,'highpass');for(let i=0;i<9;i++)noise(.1+i*.2,.05,2600,.3)},munch(){for(let i=0;i<3;i++)noise(i*.06,.05,1700,.45,500);tone(130,0,.12,'square',.07,80)},
 rubies(){for(let i=0;i<12;i++){tone(1500+Math.random()*900,i*.07,.18,'triangle',.12);tone(2600+Math.random()*700,i*.07+.02,.12,'sine',.07)}},ok(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.38,'triangle',.24));for(let i=0;i<6;i++)noise(.5+i*.09,.07,5200,.18)},no(){tone(330,0,.3,'sawtooth',.2,220);tone(247,.28,.3,'sawtooth',.2,165);tone(175,.56,.9,'sawtooth',.22,70);noise(.56,.7,400,.4,60)},
 ghost(){tone(220,0,1.5,'sine',.3,620);tone(226,.05,1.5,'triangle',.14,640);tone(620,1.1,.9,'sine',.24,300);noise(0,1.6,500,.18,1800,'bandpass')},alive(){[392,494,587,784].forEach((f,i)=>tone(f,i*.08,.3,'triangle',.2));fx.heart()},gong(){tone(98,0,2,'sine',.5);tone(147,0,1.6,'triangle',.25);tone(233,0,1.2,'sine',.15)},win(){[392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i*.13,.4,'triangle',.24));for(let i=0;i<14;i++)noise(.8+i*.06,.06,5600,.16)}};
SC.onFlash=()=>{if(ac&&S.scr!=='setup')fx.thunder()};
let cur=null,vtok=0;function stopV(){vtok++;if(cur){try{cur.stop()}catch(e){}cur=null}duck(0)}
async function clip(url,o){o=o||{};const a=AC();if(!a)return;const tk=vtok;try{if(!BUF[url]){let ab;const em=window.SM_AUD&&SM_AUD[url];if(em)ab=Uint8Array.from(atob(em),c=>c.charCodeAt(0)).buffer;else{const r=await fetch(url);if(!r.ok)throw 0;ab=await r.arrayBuffer()}BUF[url]=await a.decodeAudioData(ab)}}catch(e){return}
 if(tk!==vtok)return;return new Promise(res=>{const s=a.createBufferSource();s.buffer=BUF[url];s.playbackRate.value=o.rate||1;const g=a.createGain();g.gain.value=1.15;s.connect(g);g.connect(mout);if(o.rev){const r=a.createGain();r.gain.value=o.rev;g.connect(r);r.connect(rev)}cur=s;s.onended=()=>{if(cur===s)cur=null;res()};s.start();setTimeout(res,(s.buffer.duration/(o.rate||1)+1)*1000)})}
const ghost=k=>clip('voice/'+k+'.mp3',{rate:.84,rev:.55}),say=c=>clip(c[0]==='a'?D.aud+c.slice(1)+'.mp3':'voice/'+c.slice(1)+'.mp3');
async function seq(L){stopV();const tk=vtok;duck(1);for(const f of L){if(tk!==vtok)return;await f()}if(tk===vtok)duck(0)}
const duck=x=>{try{SW_BGM.setDuck(!!x)}catch(e){}},bgm=t=>{try{SW_BGM.play(t||HUNT[S.kind].bgm)}catch(e){}};

/* ================= KHUNG CHUNG ================= */
let Z=LS.get('sm-zoom',1);const setZ=z=>{Z=Math.max(.7,Math.min(2.1,Math.round(z*10)/10));LS.set('sm-zoom',Z);document.documentElement.style.setProperty('--z',Z);render()};
function topbar(){const p=S.scr!=='setup',on=p&&S.scr!=='end';
 $('#top').innerHTML=`<div class="goth ttl">The Midnight Hunt<small>${esc(D.title)}${SES?' · '+esc(SES.cls):''}${on?` · Round ${S.n+(S.scr==='result'?0:1)}${S.set.rounds?' / '+S.set.rounds:''} · ${alive().length} still in`:''}</small></div>
 ${p?'<button class="b" data-a="class">👥 Class & rubies</button>':''}${on?`<button class="b mapb" data-a="hunt">🗺 Change map</button>`:''}<button class="b" data-a="key">📜 Answer key</button>${on?'<button class="b" data-a="end">🏁 Finish</button>':''}
 <button class="b" id="bBgm" data-a="bgm" title="Music">🎵</button><button class="b" data-a="z-" aria-label="Smaller text">A−</button><b>${Math.round(Z*100)}%</b><button class="b" data-a="z+" aria-label="Bigger text">A+</button><button class="b" data-a="fs" title="Full screen">⛶</button>${window.SM_NOBACK?'':`<a class="b" href="${esc(D.back)}" title="Back to the lesson">🏠</a>`}`;
 document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px')}
function toast(t){const o=$('#toast');o&&o.remove();const d=document.createElement('div');d.id='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function slam(h,ms){const s=$('#slam');s.innerHTML='<div>'+h+'</div>';s.classList.add('on');clearTimeout(slam.t);slam.t=setTimeout(()=>s.classList.remove('on'),ms/SC.speed)}
const cap=t=>{const c=$('#cap');if(t)c.textContent=t;c.classList.toggle('on',!!t)};
const world=()=>S.kids.filter(k=>k.here);
/* dựng lại cảnh đúng với bước đang chơi */
function stage(){SC.use(S.kind,world());SC.set({hunter:['bait','bet','answer','result'].includes(S.scr)?H():null,bait:S.bi==null?0:S.bi});if(S.scr==='answer'){if(SC.S.prey!==PR()||!SC.S.pose){SC.keep=PR();SC.poseAt()}}else if(S.scr==='result')SC.after(S.res.ok,PR());else{SC.home();SC.lay(S.scr==='bait'||S.scr==='bet'?'panel':'wide')}}
function render(keep){document.body.classList.toggle('zb',Z>1.25);clearInterval(timer);cap('');topbar();if(!keep)stage();({setup:rSetup,pick:rPick,bait:rBait,bet:rBet,answer:rAnswer,result:rResult,end:rEnd})[S.scr]();save()}
async function fade(f){$('#wipe').classList.add('on');await wait(400);f();await wait(140);$('#wipe').classList.remove('on')}

/* ---------- CHUẨN BỊ ---------- */
const seg=(k,L)=>`<div class="seg">${L.map(([v,t])=>`<button data-set="${k}" data-v="${v}" class="${String(S.set[k])===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
function rSetup(){const here=world().length,cls=LS.get('pu-classes',[]).filter(c=>LS.get('pu-roster-'+c,null));
 app.innerHTML=`<div class="setup"><div class="hero"><h1>The Midnight Hunt</h1><p>One hunter. One question on the hook. Answer right and swim away with the rubies. Answer wrong and you are dinner!</p></div>
 <section class="box card"><h2>1. Who is here tonight? <small>${here} player${here===1?'':'s'}${S.kids.length>here?` · ${S.kids.length-here} absent`:''}</small></h2>
 <textarea id="names" placeholder="Type or paste the students' names, one name per line (or use commas)"></textarea>
 <div class="row" style="margin-top:.6rem"><button class="b grn" data-a="add">＋ Add to class</button>${siteRoster().length?'<button class="b gold" data-a="site">📋 Use today’s class list</button>':''}${cls.map(c=>`<button class="b" data-cls="${esc(c)}">📋 ${esc(c)}</button>`).join('')}${S.kids.length?'<button class="b" data-a="wipe">🗑 Clear all</button>':'<button class="b" data-a="demo">🎭 Try with sample names</button>'}</div>
 ${S.kids.length?`<div class="names">${S.kids.map(k=>`<div class="kidc ${k.here?'':'off'}" data-id="${k.id}"><img src="${full(k,k.here?'ok':'shy')}" alt=""><b>${esc(k.n)}</b><div class="mini"><button data-k="g" class="${k.g==='f'?'nu':'nam'}" title="Change boy / girl">${k.g==='f'?'Girl':'Boy'}</button><button data-k="look" title="Change the outfit">👕</button><button data-k="here" title="Here / absent">${k.here?'✓':'absent'}</button><button data-k="del" title="Remove">✕</button></div></div>`).join('')}</div>`:''}</section>
 <section class="box card"><h2>2. Rules of the night</h2><div class="rules">
 <div><b>Where do we hunt?</b>${seg('hunt',[['mix','🗺 All maps, change every 3 rounds'],...MAPS.map(m=>[m,HUNT[m].i+' '+HUNT[m].n])])}</div>
 <div><b>Everyone starts with</b>${seg('start',[[50,rub(50)],[100,rub(100)],[200,rub(200)]])}<small>No rubies left = out of the game.</small></div>
 <div><b>What is a question worth?</b><small style="font-size:1rem">The hunter names the price!<br>Right answer: the hunter pays it to the catch.<br>Wrong answer: the catch pays it to the hunter.</small></div>
 <div><b>Number of rounds</b>${seg('rounds',[[10,'10'],[20,'20'],[30,'30'],[0,'Until one is left']])}</div>
 <div><b>Thinking time</b>${seg('time',[[15,'15 s'],[30,'30 s'],[45,'45 s'],[60,'60 s'],[0,'No limit']])}</div>
 <div><b>Prize for the most rubies</b>${seg('award',[['2','+2 points'],['3','+3 points'],['5','+5 points']])}</div></div></section>
 <section class="box card"><h2>3. Questions on the hook <small>${pool().length} questions</small></h2><div class="seg"><button data-a="lall" class="${S.set.lv?'':'on'}">All</button>${D.lv.map((n,i)=>`<button data-lv="${i}" class="${!S.set.lv||S.set.lv.includes(i)?'on':''}">${esc(n)}</button>`).join('')}</div></section></div>
 ${here>1?'<div class="go"><button class="b red big" data-a="start">Start the hunt</button></div>':''}`}

/* ---------- AI LÀ NGƯỜI SĂN ĐẦU TIÊN ---------- */
function rPick(){const L=alive(),n=L.length,w=n<=8?9.6:n<=15?7.8:n<=24?6.3:n<=35?5.2:4.5;
 app.innerHTML=`<div class="pickw"><h1>Who will be the hunter?</h1><div class="lan" style="--w:${w}rem;--f:${n<=15?1.05:.86}rem">${L.map(k=>`<button data-hunter="${k.id}" class="${k.ghost?'gh':''}"><img src="${av(k,'wow')}" alt=""><b>${esc(k.n)}</b>${rub(k.coins)}</button>`).join('')}</div><button class="b red big" data-a="roll">🎲 Pick a hunter</button></div>`}
async function chooseHunter(id){if(busy)return;busy=true;AC();bgm();const E=[...document.querySelectorAll('.lan button')],L=alive();if(!id){const m=Math.min(...L.map(k=>k.hunts));id=pick(L.filter(k=>k.hunts===m)).id;const st=20;let q=null;$('[data-a=roll]').disabled=true;for(let i=0;i<st;i++){let e;do e=pick(E);while(e===q&&E.length>1);q=e;E.forEach(x=>x.classList.toggle('lit',x===e));fx.tick(i*.6);await wait(75+Math.pow(i/st,2.6)*420)}}
 E.forEach(x=>x.classList.toggle('lit',x.dataset.hunter===id));fx.got();slam(`${esc(kid(id).n)} is the hunter!`,1700);await wait(1900);busy=false;toHunt(id)}
/* vào lượt của người săn: 6 mồi mới */
function toHunt(id){S.hunter=id;S.prey=null;S.res=null;S.show=false;S.bi=null;S.q=null;S.baits=draw();fade(()=>{S.scr='bait';if(S.set.hunt==='mix'&&S.n%3===0)S.force=null;S.kind=S.force||kindFor(S.n);render();bgm();if(S.n===0||(S.set.hunt==='mix'&&S.n%3===0&&!S.force))slam(HUNT[S.kind].n,1300);seq([()=>wait(700),()=>ghost(HUNT[S.kind].open),()=>wait(200),()=>ghost('list2')])})}

/* ---------- CHỌN MỒI = CHỌN CÂU HỎI ---------- */
const gap=t=>esc(t).replace('@@','<span class="gap">&nbsp;</span>');
function qHTML(q,done){const r=q.r?(done&&q.o?`<div class="lead"><button data-say="${q.sk}" title="Listen">${esc(q.k[0])} 🔊</button></div>`:`<div class="lead">${q.o?'':'<b>B:</b> '}${gap(q.r)}</div>`):q.lead&&!done?`<div class="lead">${esc(q.lead)} <span class="gap">&nbsp;</span></div>`:'';return`<div class="qk">${esc(q.ask)}${q.w?`<br><span class="verb">${esc(q.w)}</span>`:''}</div><div class="qq"><button data-say="${q.sq}" title="Listen">${q.r&&!q.o?'<b>A:</b> ':''}${esc(q.q)} 🔊</button></div>${r}`}
const optH=(q,p,done)=>`<div class="opts">${q.o.map((o,i)=>`<button ${done?'':`data-opt="${i}"`} class="${done?(i===q.a?'t':i===p?'f':''):''}">${'ABCD'[i]}. ${esc(o)}${done?`<small>${esc(q.m[i])}</small>`:''}</button>`).join('')}</div>`;
function rBait(){const h=H(),t=SC.MAPS[S.kind].item,it=HUNT[S.kind].item;
 app.innerHTML=`<div class="side"><div class="box"><h2><span class="who">${esc(h.n)}</span>, choose your ${it}</h2><div class="qlist new">${S.baits.map((i,n)=>{const q=D.q[i];return`<button data-bait="${n}">${ART.icon(t,n)}<span class="qt">${q.r&&!q.o?'<b>A:</b> ':''}${esc(q.q)}${q.w?` <em>${esc(q.w)}</em>`:''}</span><span class="tg t${tier(i)}">${TIER[tier(i)]}</span></button>`}).join('')}</div>
 <div class="row sub"><button class="b gold" data-a="rbait">🎲 Surprise me</button><button class="b" data-a="redraw">🔁 6 new questions</button><button class="b" data-a="other">↺ Another hunter</button></div></div></div>`}
async function takeBait(n){if(busy)return;AC();if(n<0){busy=true;const E=[...document.querySelectorAll('.qlist button:not(:disabled)')],z=Math.random()*E.length|0,st=E.length*2+z;for(let k=0;k<=st;k++){E.forEach((e,j)=>e.classList.toggle('on',j===k%E.length));fx.tick(k%9);await wait(70+k*13)}n=+E[z].dataset.bait;busy=false}
 S.bi=n;S.q=S.baits[n];S.val=0;S.scr='bet';fx.near();SC.set({bait:n});render(1);const q=D.q[S.q];seq([()=>say(q.sq),()=>wait(400),()=>ghost(pick(['val1','val2']))])}
/* người săn tự ra giá: chưa chọn giá thì chưa đi săn được */
function rBet(){const q=D.q[S.q],h=H(),mx=maxBet(),v=S.val,P=[10,20,30,40,50,60,80,100,150,200].filter(x=>x<mx).slice(0,9);
 app.innerHTML=`<div class="side"><div class="box">${qHTML(q)}
 <h2 style="margin:.8rem 0 0"><span class="who">${esc(h.n)}</span>, name your price!</h2><div class="bet"><button class="b" data-a="v-" aria-label="Fewer rubies" ${v<=10?'disabled':''}>−</button>${rub(v||'?')}<button class="b" data-a="v+" aria-label="More rubies" ${v>=mx?'disabled':''}>＋</button></div>
 <div class="chips">${P.map(x=>`<button class="b ${x===v?'on':''}" data-val="${x}">${x}</button>`).join('')}<button class="b ${v===mx?'on':''}" data-val="${mx}">All in: ${mx}</button></div>
 <div class="cast"><div class="stake">${v?`<span class="g">Right: you pay your catch ${v}</span><span class="r">Wrong: your catch pays you ${v}</span>`:'<span>High price: win big or lose big!</span>'}</div>
 <div class="cen"><button class="b red big" data-a="go" ${v?'':'disabled'}>${HUNT[S.kind].act}</button></div></div><div class="row sub"><button class="b" data-a="back">↩ Choose another ${HUNT[S.kind].item}</button></div></div></div>`;if(Z>1.25)$('.bet').scrollIntoView({block:'start'})}

/* ---------- ĐI SĂN ---------- */
async function go(){if(busy||S.q==null||!S.val)return;const p=nextPrey();if(!p)return finish();useQ(S.q);busy=true;AC();stopV();S.prey=p.id;SC.set({hunter:H(),bait:S.bi});app.innerHTML='';$('#top').style.visibility='hidden';cap(HUNT[S.kind].cap);bgm('sm_tense');
 await SC.aim(p,(e,i)=>{if(e==='cast'){fx.cast();setTimeout(()=>seq([()=>ghost(pick(HUNT[S.kind].on))]),900/SC.speed)}else if(e==='splash')fx.splash();else if(e==='tick')fx.tick(i);else if(e==='near')fx.near();else if(e==='got'){cap('');fx.got();slam(`Got you, ${esc(p.n)}!`,1700)}});
 await SC.catchIt(e=>{if(e==='reel')fx.reel();if(e==='splash')fx.splash()});$('#top').style.visibility='';S.scr='answer';S.show=false;S.pick=-1;busy=false;render(1);const q=D.q[S.q],id=S.prey;await seq([()=>ghost(pick(['got1','got2','got3'])),()=>say(q.sq)]);if(S.scr==='answer'&&S.prey===id&&D.q[S.q]===q)fuse()}
function fuse(){clearInterval(timer);const T=S.set.time;if(!T)return;const t0=Date.now();let lt=T;timer=setInterval(()=>{const f=$('.fuse'),i=f&&f.firstElementChild;if(!i||S.scr!=='answer'){clearInterval(timer);return}const l=T-(Date.now()-t0)/1000;i.style.transform=`scaleX(${Math.max(0,l/T)})`;const c=Math.ceil(l);if(c!==lt&&c<=5&&c>0){lt=c;fx.tick(9-c)}if(l<=0){clearInterval(timer);f.classList.add('up');setTimeout(()=>f.classList.remove('up'),700);fx.gong();seq([()=>ghost('time1')])}},100)}

/* ---------- TRẢ LỜI ---------- */
const ansH=q=>`<div class="ans">${q.o?'':q.k.map((k,i)=>`<p>${i?'':`<button class="b" style="min-height:36px;padding:0 .5rem" data-say="${q.sk}" aria-label="Listen">🔊</button> `}${esc(k)}</p>`).join('')}<p class="ex">${esc(q.g)}</p></div>`;
function rAnswer(){const q=D.q[S.q],p=PR();app.innerHTML=`<div class="side"><div class="box">${S.set.time?'<div class="fuse"><i></i></div>':''}<div class="qk" style="font-size:1.25rem"><span class="who">${esc(p.n)}</span>, answer for ${rub(S.val)}</div>${qHTML(q,S.show)}${q.o?optH(q,-1,S.show):''}${q.o?'':S.show?ansH(q):'<div class="ans hid">? ? ?</div>'}
 <div class="judge"><button class="b grn" data-a="yes">✓ Right</button><button class="b red" data-a="no">✗ Wrong</button></div><div class="row sub"><button class="b" data-a="show">${S.show?'🙈 Hide the answer':'👁 Show the answer'}</button><button class="b" data-a="again">🔊 Again</button><button class="b" data-a="recast">↺ Catch someone else</button></div></div></div>`}
const snapOf=k=>[k.id,k.coins,k.out,k.got,k.hunts,k.ok,k.bad,k.miss.slice(),k.ghost];
async function judge(ok,opt){if(busy||S.scr!=='answer')return;busy=true;clearInterval(timer);stopV();const q=D.q[S.q],h=H(),p=PR(),V=S.val;S.pick=opt==null?-1:opt;
 const was=[snapOf(h),snapOf(p)];p.got++;h.hunts++;let dh=0,dp=0;if(ok){dp=V;dh=-Math.min(V,h.coins);p.ok++}else{dp=-Math.min(V,p.coins);dh=-dp;p.bad++;p.miss.push(S.q)}
 app.innerHTML='';ok?fx.ok():fx.no();slam(ok?'Right!':'Wrong!',1000);bgm();const ev=e=>fx[e]&&fx[e]();
 seq([()=>wait(ok?500:800),()=>ghost(pick(ok?['ok1','ok2','ok3',...(downK()?['ate1','ate1']:[])]:['no1','no2']))]);
 const from=SC.toScreen(SC.S.pose.x,SC.S.pose.y);await wait(500);if(ok)await SC.right(ev);else await SC.wrong(ev);
 const back=ok&&p.ghost;p.ghost=ok?null:S.kind;p.coins+=dp;h.coins+=dh;const outs=[p,h].filter(k=>k.coins<=0&&!k.out);outs.forEach(k=>k.out=true);S.n++;S.lastHunter=h.id;S.res={ok,dp,dh,outs:outs.map(k=>k.id),was};S.scr='result';busy=false;render();
 fly(8+V/10|0,ok);fx.rubies();if(back&&!outs.length){fx.alive();slam(`${esc(p.n)} is alive again!`,1700)}if(outs.length){slam(`${esc(outs[0].n)} is out of rubies!`,1900);fx.gong()}
 seq([()=>wait(500),...(outs.length?[()=>ghost('out1')]:back?[()=>ghost('alive1')]:ok?[]:[()=>ghost(pick(['gh1','gh2']))]),()=>say(q.sk)])}
function fly(n,ok){const a=document.querySelector(ok?'.mv .dh':'.mv .dp'),b=document.querySelector(ok?'.mv .dp':'.mv .dh');if(!a||!b)return;const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();for(let i=0;i<Math.min(n,18);i++){const d=document.createElement('div');d.className='cf';d.innerHTML=ART.ruby;document.body.appendChild(d);const x=A.left+A.width*Math.random(),y=A.top;d.animate([{transform:`translate(${x}px,${y}px) scale(.5)`},{transform:`translate(${x-90+Math.random()*180}px,${y-150-Math.random()*90}px) scale(1.5) rotate(160deg)`,offset:.45},{transform:`translate(${B.left+B.width/2}px,${B.top}px) scale(.6) rotate(360deg)`}],{duration:1100,delay:i*55,easing:'ease-in-out',fill:'both'}).onfinish=()=>d.remove()}}
const sg=n=>n>0?`<span class="g">+${n}</span>`:n<0?`<span class="r">−${-n}</span>`:'<span>0</span>';
function rResult(){const q=D.q[S.q],R=S.res,h=H(),p=PR(),nx=nextHunter();
 app.innerHTML=`<div class="side"><div class="box"><div class="res ${R.ok?'y':'n'}">${R.ok?`${esc(p.n)} ${HUNT[S.kind].off}!`:`${esc(h.n)} ate ${esc(p.n)}!<br>Now ${esc(p.n)} is a ghost 👻`}</div>
 <div class="mv"><div class="dp ${p.ghost?'gh':''}"><img src="${av(p,R.ok?'laugh':'sad')}" alt=""><span>${esc(p.n)}</span>${sg(R.dp)}<span>${p.out?'Out':rub(p.coins)}</span></div><div class="dh ${h.ghost?'gh':''}"><img src="${av(h,R.ok?'sad':'laugh')}" alt=""><span>${esc(h.n)}</span>${sg(R.dh)}<span>${h.out?'Out':rub(h.coins)}</span></div></div>
 ${qHTML(q,1)}${q.o?optH(q,S.pick,1):ansH(q)}
 <div class="cen"><button class="b red big" data-a="next">${over()?'🏆 Count the rubies':nx?`${nx.ghost?'👻 ':''}${esc(nx.n)} hunts next`:'🎲 Pick a new hunter'}</button></div><div class="row sub"><button class="b" data-a="undo">↶ Undo</button>${over()?'':'<button class="b" data-a="other">🎲 Random hunter</button>'}</div></div></div>`}
const nextHunter=()=>{const p=PR();return p&&!p.out&&p.here?p:null};
function next(){if(busy)return;stopV();if(over())return finish();const p=nextHunter();if(!p){fx.tap();return toPick()}fx.got();slam(p.ghost?`The ghost of ${esc(p.n)} hunts!`:`Now ${esc(p.n)} hunts!`,1300);const id=p.id;busy=true;seq([()=>ghost(p.ghost?'gh3':pick(['next1','next2']))]);wait(1500).then(()=>{busy=false;toHunt(id)})}
const toPick=()=>fade(()=>{S.scr='pick';S.hunter=S.prey=null;render();bgm();seq([()=>wait(300),()=>ghost('pick1')])});
function undo(){const R=S.res;if(!R||busy)return;stopV();R.was.forEach(([id,c,o,g,hu,ok,bad,m,gh])=>Object.assign(kid(id),{coins:c,out:o,got:g,hunts:hu,ok,bad,miss:m,ghost:gh}));S.n--;S.res=null;S.show=false;S.scr='answer';SC.S.pose=null;render()}

/* ---------- TỔNG KẾT ---------- */
function rEnd(){const K=S.kids.filter(k=>k.here||k.got||k.hunts).slice().sort((a,b)=>b.coins-a.coins||b.ok-a.ok||a.n.localeCompare(b.n,'vi')),mx=K.length?K[0].coins:0,W=mx>0?K.filter(k=>k.coins===mx):[],bon=`+${S.set.award} points`;
 app.innerHTML=`<div class="endw"><h1>${W.length===1?`${esc(W[0].n)} survives with ${mx} rubies!`:W.length?`${W.length} hunters share first place!`:'Nobody has any rubies left!'}</h1>
 <div class="pod ${W.length>5?'sm':''}">${W.map(k=>`<div><img src="${GZ.url(Object.assign({},k.look,{face:'laugh',hat:'crown'}),'full')}" alt=""><b>${esc(k.n)} · ${bon}</b></div>`).join('')}</div>
 <section class="box card"><div class="row" style="justify-content:space-between"><h2>Final rubies</h2><div class="row"><b>Prize:</b>${seg('award',[['2','+2 points'],['3','+3 points'],['5','+5 points']])}</div></div>
 <div class="scr"><table class="tb"><tr><th class="n">#</th><th>Student</th><th class="n">Rubies</th><th class="n">Escaped</th><th class="n">Eaten</th><th class="n">Prize</th><th>Sentences to review</th></tr>${K.map(k=>`<tr class="${W.includes(k)?'top':''}"><td class="n">${K.findIndex(x=>x.coins===k.coins)+1}</td><td><b>${esc(k.n)}</b></td><td class="n">${rub(k.coins)}</td><td class="n">${k.ok}</td><td class="n">${k.bad}</td><td class="n"><b>${W.includes(k)?bon:''}</b></td><td>${k.miss.map(i=>`${esc(D.q[i].q)}<br><b style="color:#1d7a41">${esc(D.q[i].k[0])}</b>`).join('<br>')}</td></tr>`).join('')}</table></div>
 <div class="row" style="margin-top:1rem"><button class="b red" data-a="replay">🔄 New game (same class)</button><button class="b" data-a="setup">⚙ Change class / rules</button>${S.back?'<button class="b" data-a="resume">↩ Keep playing</button>':''}</div></section></div>`}
function finish(){stopV();const last=alive().length<2;S.back=!last;S.scr='end';render();scrollTo(0,0);bgm();fx.win();seq([()=>ghost('end1'),...(last?[()=>ghost('win1')]:[])])}
function reset(){S.kids.forEach(k=>Object.assign(k,{coins:+S.set.start,got:0,hunts:0,ok:0,bad:0,out:false,ghost:null,miss:[]}));Object.assign(S,{n:0,hunter:null,prey:null,lastHunter:null,res:null,used:[],baits:null,q:null,back:false,force:null});S.kind=kindFor(0)}

/* ---------- KHUNG NỔI ---------- */
function ov(t,h){const o=$('#ov');o.innerHTML=`<div class="box"><div class="hd"><h2>${t}</h2><button class="b" data-a="x">✕ Close</button></div>${h}</div>`;o.hidden=false}
/* bảng chọn map: đổi ngay khi đang chơi, giữ nguyên câu hỏi và ruby */
function ovMap(){ov('Where do we hunt next?',`<div class="maps">${MAPS.map(m=>`<button data-map="${m}" class="${m===S.kind?'on':''}"><img src="maps/${m}.jpg" alt=""><b>${HUNT[m].n}</b><small>${HUNT[m].m}</small></button>`).join('')}</div>`)}
function goMap(m){$('#ov').hidden=true;S.kind=m;S.force=m;stopV();fade(()=>{render();bgm();slam(HUNT[m].n,1300)})}
function ovClass(){ov('Class & rubies',`<div class="row" style="margin-bottom:.7rem"><input class="inp" id="one" placeholder="Late student? Type the name…"><button class="b grn" data-a="add1">＋ Add</button></div>
 <div class="scr"><table class="tb"><tr><th>Student</th><th class="n">Rubies</th><th class="n">Caught</th><th class="n">Hunted</th><th class="n">Here</th></tr>${S.kids.map(k=>`<tr data-id="${k.id}"><td><b>${esc(k.n)}</b>${k.out?' (out)':''}</td><td class="n"><span class="mini"><button data-k="-">−10</button> ${rub(k.coins)} <button data-k="+">＋10</button></span></td><td class="n">${k.got}</td><td class="n">${k.hunts}</td><td class="n mini"><button data-k="here">${k.here?'✓':'absent'}</button></td></tr>`).join('')}</table></div><p>Give rubies to a student who is out, and they come back into the game.</p>`)}
function ovKey(){ov(`Answer key · ${D.q.length} questions`,`<p style="margin-top:0">Close this before you play. [ a / b ] = both are right, ( ) = you can leave it out.</p>${D.lv.map((n,l)=>`<details><summary style="font-weight:900;font-size:1.15rem;cursor:pointer;padding:.5rem 0">${esc(n)}</summary>${D.q.filter(q=>q.l===l).map(q=>`<div class="kq">${q.n}. ${esc(q.q)}${q.w?` (${esc(q.w)})`:''}${q.r&&!q.o?' B: '+gap(q.r):''}<br><b>${q.k.map(esc).join('<br>')}</b><br><i>${esc(q.g)}</i></div>`).join('')}</details>`).join('')}`)}

/* ================= BẤM ================= */
const add=L=>{let n=0;L.forEach(x=>{if(addKid(x))n++});return n};
function keepY(){const y=scrollY,t=$('#names')?$('#names').value:'';render();if($('#names'))$('#names').value=t;scrollTo(0,y)}
const sure=(b,t,f)=>{if(!b.dataset.s){b.dataset.s=1;const o=b.innerHTML;b.textContent=t;setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.innerHTML=o}},3000)}else f()};
const ACT={
 add(){if(add($('#names').value.split(/[\n,;]+/))){fx.ok();$('#names').value=''}else toast('Type a name first (repeated names are skipped).');keepY()},site(){add(siteRoster());keepY()},demo(){add(['Gia Hưng','Bảo Ngọc','Thị Mận','Tuấn Kiệt','Ánh Tuyết','Văn Tèo','Lan Hương','Quốc Bảo','Cẩm Tú','Đức Mạnh','Hoài Thương','Hải Đăng']);keepY()},
 wipe(b){sure(b,'⚠ Press again to clear',()=>{S.kids=[];render()})},lall(){S.set.lv=null;keepY()},
 start(){reset();syncRoster();AC();fx.thunder();fade(()=>{S.scr='pick';render();scrollTo(0,0);bgm();seq([()=>wait(500),()=>ghost('start1'),()=>ghost('pick1')])})},
 roll(){chooseHunter()},rbait(){takeBait(-1)},other(){if(!busy){stopV();if(S.scr==='result'&&over())return finish();toPick()}},
 'v-'(){S.val=Math.max(10,S.val-10);render(1)},'v+'(){S.val=Math.min(maxBet(),S.val+10);render(1)},back(){if(busy)return;stopV();S.scr='bait';S.bi=null;S.q=null;SC.set({bait:0});render(1)},redraw(){if(busy)return;S.baits=draw();render(1)},go(){go()},
 yes(){judge(true)},no(){judge(false)},show(){S.show=!S.show;const w=$('.fuse i'),tr=w&&w.style.transform;rAnswer();if(tr&&$('.fuse i'))$('.fuse i').style.transform=tr;save()},again(){seq([()=>say(D.q[S.q].sq)])},
 recast(){if(busy)return;stopV();clearInterval(timer);if(alive().filter(k=>k!==H()).length<2)return toast('There is nobody else to catch.');const old=PR();old.got++;SC.home();const go2=go();old.got--;return go2},
 next(){next()},undo(){undo()},class(){if(!busy)ovClass()},key(){if(!busy)ovKey()},
 hunt(){if(busy)return;if(S.scr==='answer')return toast('Finish this catch first.');ovMap()},
 end(b){sure(b,'⚠ Press again',()=>{if(!busy)finish()})},replay(){reset();ACT.start()},setup(){reset();S.scr='setup';render();scrollTo(0,0)},resume(){S.set.rounds=S.set.rounds&&S.n>=S.set.rounds?S.n+10:S.set.rounds;S.scr='pick';S.back=false;render()},
 x(){$('#ov').hidden=true;if(!busy)render()},add1(){if(addKid($('#one').value)){save();ovClass()}else toast('This name is already here, or the box is empty.')},
 bgm(b){try{SW_BGM.pop(b)}catch(e){}},'z-'(){if(!busy)setZ(Z-.1)},'z+'(){if(!busy)setZ(Z+.1)},fs(){const e=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().catch(()=>{})}catch(e){}}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;AC();const d=b.dataset;
 if(d.say){seq([()=>say(d.say)]);return}
 if(d.k){const k=kid(b.closest('[data-id]').dataset.id),inOv=!!b.closest('#ov');fx.tap();if(d.k==='g'||d.k==='look'){if(d.k==='g')k.g=k.g==='f'?'m':'f';k.look=mkLook(k.g,usedSet(k));ART.forget(k.id)}else if(d.k==='here'){if(inOv&&k.here&&(k.id===S.hunter||k.id===S.prey))return toast('This student is hunting now. Finish the round first.');k.here=!k.here}else if(d.k==='del')S.kids=S.kids.filter(x=>x!==k);else if(d.k==='+'){k.coins+=10;k.out=false}else if(d.k==='-'){k.coins=Math.max(0,k.coins-10);if(!k.coins&&S.scr!=='setup'&&k.id!==S.hunter&&k.id!==S.prey)k.out=true}save();if(inOv){const s=$('#ov>.box').scrollTop;ovClass();$('#ov>.box').scrollTop=s}else keepY();return}
 if(d.map)return goMap(d.map);if(d.hunter)return chooseHunter(d.hunter);if(d.bait)return takeBait(+d.bait);if(d.val){fx.tick(Math.min(12,+d.val/10));S.val=+d.val;return render(1)}if(d.opt)return judge(+d.opt===D.q[S.q].a,+d.opt);
 if(d.cls){add(LS.get('pu-roster-'+d.cls,[]));return keepY()}
 if(d.set){fx.tap();S.set[d.set]=/^(start|rounds|time)$/.test(d.set)?+d.v:d.v;if(d.set==='start'&&S.scr==='setup')S.kids.forEach(k=>k.coins=+d.v);if(d.set==='hunt'&&S.scr==='setup')S.kind=kindFor(0);return keepY()}
 if(d.lv){let f=S.set.lv||[...D.lv.keys()];const i=+d.lv;f=S.set.lv?(f.includes(i)?f.filter(x=>x!==i):f.concat(i)):[i];S.set.lv=f.length&&f.length<D.lv.length?f:null;fx.tap();return keepY()}
 if(d.a&&ACT[d.a]){if(!/^(yes|no|start|go|roll|next)$/.test(d.a))fx.tap();ACT[d.a](b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden)ACT.x();if(e.key==='Enter'&&e.target.id==='one')ACT.add1()});
addEventListener('resize',()=>document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px'));
if(S.scr==='setup'&&(SES||!S.kids.length)){siteRoster().forEach(n=>addKid(n))}
document.documentElement.style.setProperty('--z',Z);window.SM={get S(){return S},get busy(){return busy},pool};render();
document.fonts&&document.fonts.ready.then(topbar);
})();
