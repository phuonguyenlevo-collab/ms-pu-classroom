/* ADVENTURE WORLD (Tiếng Anh 6, Unit 7–12 + ngữ pháp) – khung chung: tiến độ, câu hỏi, giọng đọc, bản đồ, chọn màn.
   4 cuộc phiêu lưu, mỗi file 1 game: temple.js · valley.js · escape.js · detective.js → AQ.G.<id>={n,color,story,levels:[{t,d}],start(stage,lv)}
   Chữ trong game là tiếng Anh; nghĩa + giải thích tiếng Việt chỉ hiện sau khi đã trả lời. */
(function(){
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)],shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const hsh=t=>{let h=5381;for(const c of t)h=(((h*33)>>>0)^c.codePointAt(0))>>>0;return h.toString(36)};
const AQ=window.AQ={$,$$,esc,rnd,pick,shuffle,wait,hsh,G:{},LINES:[]};
const LID='ta6-quest';

/* ---------- lưu tiến độ theo lớp / học sinh ---------- */
let who={mode:'solo',name:'',cls:'',roster:[]};
const KEY=()=>'aq6-'+(who.mode==='group'?'L-'+(who.cls||'lop'):'S-'+(who.name||'ban'));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const NEW=()=>({u:[7,8,9,10,11,12],g:Object.keys(QG),ug:1,st:{},x:{},miss:[]});
let P=AQ.P=Object.assign(NEW(),LS.get(KEY(),{}));
AQ.save=()=>LS.set(KEY(),AQ.P);
let bag=[],turn='';const SCORE={d:0,t:0};
window.PU_GETSCORE=()=>({dung:SCORE.d,tong:SCORE.t,chua:0});
document.addEventListener('pu:ready',e=>{who=Object.assign({mode:'solo',name:'',cls:'',roster:[]},e.detail);AQ.P=P=Object.assign(NEW(),LS.get(KEY(),{}));const u0=+new URLSearchParams(location.search).get('u');if(window.G6[u0])P.u=[u0];/* vào từ trang unit: chọn sẵn unit đó */bag=[];resetBags();if(who.mode==='group')nextTurn(1);else turn='';label();if(document.body.dataset.scr==='world')AQ.map()});
const TK=()=>'pu-thidua-'+LID+(who.cls?'-'+who.cls:'');
function nextTurn(sil){const R=(who.roster||[]).filter(Boolean);if(!R.length)return;if(!bag.length)bag=shuffle(R.filter(n=>n!==turn));if(!bag.length)bag=R.slice();turn=bag.shift();label();if(!sil)AQ.toast('🎲 Your turn: '+esc(turn))}
function label(){const b=$('#bTurn');if(who.mode!=='group'||!turn){b.style.display='none';return}b.style.display='';b.textContent='👤 '+turn+' · '+((LS.get(TK(),{pts:{}}).pts||{})[turn]||0)+'⭐'}
AQ.score=ok=>{SCORE.t++;if(ok){SCORE.d++;if(who.mode==='group'&&turn){const d=LS.get(TK(),null)||{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};d.pts=d.pts||{};d.pts[turn]=(d.pts[turn]||0)+1;LS.set(TK(),d)}}if(who.mode==='group')nextTurn(1);label()};
AQ.name=()=>who.mode==='group'?(turn||'Team'):(who.name||'Hero');

/* ---------- âm thanh ---------- */
let AC;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
const beep=(f,t,d,ty,v,sl)=>{const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=ty||'square';o.frequency.setValueAtTime(f,T);if(sl)o.frequency.exponentialRampToValueAtTime(sl,T+d);g.gain.setValueAtTime(v||.05,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d+.02)};
const FX={ok(){if(window.PU&&PU.sfx){PU.sfx('ok');return}[523,659,784,1047].forEach((f,i)=>beep(f,i*.07,.16));beep(1568,.3,.3,'triangle',.07)},no(){beep(220,0,.18,'sawtooth',.05,140);beep(160,.17,.3,'sawtooth',.05,90)},tap(){beep(660,0,.05,'square',.03)},coin(){beep(988,0,.07);beep(1319,.07,.22)},step(){beep(190,0,.04,'triangle',.025)},
 win(){if(window.PU&&PU.sfx){PU.sfx('win');return}[523,523,659,784,659,784,1047].forEach((f,i)=>beep(f,i*.11,.14))},lose(){[392,349,311,262].forEach((f,i)=>beep(f,i*.16,.2))},door(){beep(90,0,.6,'sawtooth',.06,55);beep(660,.5,.3,'triangle',.05)},jump(){beep(330,0,.2,'square',.035,880)},hit(){beep(130,0,.18,'square',.07,50)},boo(){beep(170,0,.6,'sawtooth',.05,80)},click(){beep(1200,0,.03,'square',.04);beep(800,.05,.04,'square',.04)},zap(){beep(1400,0,.25,'sawtooth',.04,200)},whoosh(){beep(900,0,.25,'triangle',.05,200)}};
AQ.sfx=k=>{try{FX[k]()}catch(e){}};
/* giọng Heart/Bella: mp3 của 6 unit + game Robo Rescue + ngữ pháp nền tảng + câu riêng (audio/) */
const DIR=window.AQ_DIR={};(window.G6AL||[]).forEach(([d,l])=>(l||[]).forEach(h=>DIR[h]=d));(window.GN_AUDIO||[]).forEach(h=>DIR[h]=DIR[h]||'../../nen-tang/audio/');
const norm=t=>String(t).replace(/<[^>]+>/g,'').replace(/’/g,"'").replace(/\s+/g,' ').trim();
let cur=null,end=null;AQ.stop=()=>{if(cur){cur.onended=cur.onerror=null;try{cur.pause()}catch(e){}cur=null}try{speechSynthesis.cancel()}catch(e){}const e=end;end=null;e&&e(false)};
AQ.keyOf=t=>{t=String(t).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]|·(?=[ ·])/gu,'').trim();const a=norm(t),gn=String(t).replace(/<[^>]+>/g,'').replace(/ – /g,' ').replace(/ …/g,'').trim();for(const x of [a,gn,gn.replace(/'/g,'’'),a.replace(/ – /g,' ')]){const h=hsh(x);if(DIR[h]||(window.AQB&&AQB[h]))return h}return''};
AQ.say=function(t){AQ.stop();return new Promise(res=>{end=res;const h=AQ.keyOf(t),fin=()=>{if(end===res){end=null;cur=null;res(true)}};
 if(h){const a=cur=new Audio(window.AQU?AQU(h):DIR[h]+h+'.mp3');a.onended=fin;a.onerror=()=>{if(cur===a)tts()};a.play().catch(fin)}else tts();
 function tts(){(AQ.noMp3=AQ.noMp3||[]).push(norm(t));try{const u=new SpeechSynthesisUtterance(norm(t).replace(/[“”]/g,''));u.lang='en-GB';u.rate=.88;u.onend=u.onerror=fin;speechSynthesis.speak(u);setTimeout(()=>speechSynthesis.speaking||fin(),1500)}catch(e){fin()}}})};
window.SW={say:t=>AQ.say(t),stop:()=>AQ.stop()};const saying=t=>window.SW.say(t);AQ.speak=saying;
AQ.bgm=id=>{try{SW_BGM.play(id)}catch(e){}};

/* ---------- thông báo ---------- */
let tt;AQ.toast=(h,ms)=>{const t=$('#toast');t.innerHTML=h;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms||1700)};
AQ.party=()=>{const p=$('#pops');p.innerHTML='';for(let i=0;i<50;i++){const d=document.createElement('i');d.style.cssText=`left:${rnd(100)}%;background:${pick(['#ffc928','#e0452f','#2fa866','#2f7fd6','#fff'])};animation-delay:${Math.random()*.7}s`;p.appendChild(d)}setTimeout(()=>p.innerHTML='',3400)};
AQ.over=(html,cls)=>{const v=document.createElement('div');v.className='veil '+(cls||'');v.innerHTML=html;$('#main').appendChild(v);return v};
/* hội thoại: nhân vật nói, bấm để qua câu */
AQ.talk=async function(av,name,lines){for(const l of [].concat(lines)){const s=$('#stage');if(!s)return;const d=document.createElement('div');d.className='bub';d.innerHTML=`<div class="av">${av}</div><div class="tx"><small>${esc(name)}</small>${l}</div><button class="spk" aria-label="Listen">🔊</button><button class="btn go">OK ▶</button>`;s.appendChild(d);saying(l);
 await new Promise(r=>{$('.btn',d).onclick=()=>{AQ.sfx('tap');r()};$('.spk',d).onclick=()=>saying(l);AQ.auto&&AQ.auto(d)});AQ.stop();d.remove()}};

/* ---------- ngân hàng câu hỏi ---------- */
let BG={};function resetBags(){BG={}};AQ.resetBags=resetBags;
const units=()=>P.u.filter(n=>G6[n]);
const src={
 word:()=>units().flatMap(n=>G6[n].W),pics:()=>units().flatMap(n=>G6[n].W.filter(w=>w.img)),
 form:()=>units().flatMap(n=>G6[n].F.flatMap(f=>f.q.map(q=>({q:q[0],o:[q[1],...f.w.map(x=>x[0]).filter(x=>x!==q[1])],y:q[2],fam:f})).filter(x=>x.o.length>1))),
 gram:()=>{let a=P.g.flatMap(k=>QG[k]?QG[k].Q:[]);if(P.ug||!a.length)a=a.concat(shuffle(units().flatMap(n=>G6[n].G.filter(g=>g.p))),shuffle(units().flatMap(n=>G6[n].G.filter(g=>!g.p))).slice(0,30));return a},
 sent:()=>{let a=P.g.flatMap(k=>QG[k]?QG[k].R:[]);return a.concat(units().flatMap(n=>G6[n].B)).filter(b=>{const n=b[0].split(' ').length;return n>=4&&n<=9&&!/[–:“]/.test(b[0])})}};
AQ.draw=function(k){let b=BG[k];if(!b||!b.length){b=BG[k]=shuffle(src[k]());if(k==='gram'){/* trộn đều nền tảng và unit */const s=b.filter(x=>x.v),u=b.filter(x=>!x.v);b=BG[k]=[];while(s.length||u.length){if(s.length)b.push(s.pop());if(u.length&&Math.random()<.7)b.push(u.pop())}}}return b.shift()};
AQ.words=n=>{const o=[],s=new Set();for(let i=0;i<200&&o.length<n;i++){const w=AQ.draw('pics');if(!s.has(w.w)&&!s.has(w.img)){s.add(w.w);s.add(w.img);o.push(w)}}return o};
AQ.word=w=>{for(const n in G6){const x=G6[n].W.find(q=>q.w===w);if(x)return x}};
const fill=(q,a)=>q.replace('___',a);AQ.fill=fill;
AQ.others=(w,n)=>shuffle(src.pics().filter(x=>x.w!==w.w&&x.img!==w.img&&x.pos===w.pos&&!w.ds.includes(w.w))).concat(shuffle(src.pics().filter(x=>x.w!==w.w&&x.img!==w.img))).filter((x,i,a)=>a.findIndex(y=>y.img===x.img)===i).slice(0,n);
AQ.make=function(ty){const M=P.miss;if(M.length>2&&Math.random()<.4){const i=M.findIndex(m=>m.ty===ty);if(i>=0){const it=M.splice(i,1)[0];AQ.save();return it}}
 if(ty==='pic'){const w=AQ.draw('pics');return{ty,img:w.img,q:'What is this in English?',o:[w.w,...AQ.others(w,3).map(x=>x.w)],full:w.w,v:w.vi+(w.pos?' ('+w.pos+')':''),lead:'WORD POWER'}}
 if(ty==='cloze'){const w=AQ.draw('word');return{ty,q:w.cl,o:[w.w,...w.ds].slice(0,4),full:fill(w.cl,w.w),v:w.w+' = '+w.vi,lead:'WORD POWER'}}
 if(ty==='listen'){const w=AQ.draw('pics');return{ty,hear:w.w,q:'Listen. Which picture is it?',o:[w.w,...AQ.others(w,3).map(x=>x.w)],pics:[w,...AQ.others(w,3)],full:w.w,v:w.vi,lead:'LISTENING POWER'}}
 if(ty==='form'){const f=AQ.draw('form');return{ty,q:f.q,o:f.o.slice(0,4),full:fill(f.q,f.o[0]),v:f.y,lead:'WORD FORM POWER'}}
 if(ty==='gram'){const g=AQ.draw('gram');return{ty,q:g.q,o:g.o.slice(0,4),full:fill(g.q,g.o[0]).replace(' ∅',''),v:(g.v?g.v+' · ':'')+g.y,lead:'GRAMMAR POWER'}}
 if(ty==='spell'){let w;for(let i=0;i<30;i++){w=AQ.draw('pics');if(w.w.length<=11)break}return{ty,img:w.img,w:w.w,full:w.w,v:w.vi,lead:'SPELLING POWER'}}
 if(ty==='order'){const s=AQ.draw('sent');return{ty,s:s[0],full:s[0],v:s[1],lead:'SENTENCE POWER'}}};
/* hỏi 1 câu → {ok} ; opt.title, opt.keep = không tính vào lượt */
AQ.ask=function(ty,opt){opt=opt||{};const it=typeof ty==='string'?AQ.make(ty):ty;AQ.lastQ=it;
 return new Promise(done=>{const v=AQ.over(`<div class="ask"><div class="tt"><span>${opt.title||it.lead||''}</span><span class="sp"></span>${turn&&who.mode==='group'?`<span>👤 ${esc(turn)}</span>`:''}</div><div class="bd"></div><div class="rz"></div></div>`),bd=$('.bd',v);let over=false;
  const fin=ok=>{if(over)return;over=true;AQ.score(ok);AQ.sfx(ok?'ok':'no');if(!ok&&!it.nomiss){P.miss=P.miss.filter(m=>m.full!==it.full);P.miss.push(it);P.miss=P.miss.slice(-40)}AQ.save();
   $('.rz',v).innerHTML=`<div class="res"><button class="spk" aria-label="Listen again">🔊</button><div class="m"><b>${ok?'✅':'❌'} ${esc(it.full)}</b><div>${esc(it.v||'')}</div></div><button class="btn ${ok?'gr':'go'} nx">${ok?(opt.okT||'Great! ▶'):'Got it ▶'}</button></div>`;
   $('.res',v).scrollIntoView({block:'nearest'});$('.spk',v).onclick=()=>saying(it.full);saying(it.full);$('.nx',v).onclick=()=>{AQ.stop();AQ.sfx('tap');v.remove();done({ok,it})};AQ.auto&&AQ.auto(v)};
  if(ty==='spell'||it.ty==='spell')spell(bd,it,fin);else if(it.ty==='order')order(bd,it,fin);
  else{const L=shuffle(it.o.map((t,i)=>({t,i})));bd.innerHTML=(it.img?`<img class="pic" src="${it.img}" alt="">`:'')+(it.hear?`<div style="text-align:center"><button class="btn go hr">🔊 Listen</button></div>`:'')+`<div class="q">${esc(it.q).replace('___','<u>&nbsp;</u>')}</div><div class="op">${L.map((x,k)=>`<button data-i="${x.i}"><i>${'ABCD'[k]}</i>${it.pics?`<img src="${it.pics[x.i].img}" alt="picture ${'ABCD'[k]}">`:esc(x.t)}</button>`).join('')}</div>`;
   if(it.hear){saying(it.hear);$('.hr',bd).onclick=()=>saying(it.hear)}
   $('.op',bd).onclick=e=>{const b=e.target.closest('button');if(!b||over)return;const ok=b.dataset.i==='0';$$('.op button',bd).forEach(x=>x.classList.add(x.dataset.i==='0'?'ok':x===b?'no':'dim'));fin(ok)}}
  AQ.auto&&AQ.auto(v,it)})};
function spell(bd,it,fin){const W=it.w,ch=[...W];let at=0,bad=0;const let0=ch.filter(c=>c!==' ');const T=shuffle(let0.map(c=>c));
 bd.innerHTML=`<img class="pic" src="${it.img}" alt=""><div class="slots">${ch.map(c=>`<span class="sl ${c===' '?'gap':''}"></span>`).join('')}</div><div class="tiles">${T.map((c,i)=>`<button class="tl" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
 const S=$$('.sl',bd);while(ch[at]===' ')at++;$('.tiles',bd).onclick=e=>{const b=e.target.closest('.tl');if(!b||at>=ch.length)return;if(b.dataset.c===ch[at]){AQ.sfx('coin');b.classList.add('used');S[at].textContent=ch[at];at++;while(ch[at]===' ')at++;if(at>=ch.length)fin(bad<3)}else{bad++;AQ.sfx('hit');b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');if(bad>=3){S.forEach((s,i)=>s.textContent=ch[i]);at=99;fin(false)}}}}
function order(bd,it,fin){const W=it.s.split(' ');let M=shuffle(W.map((_,i)=>i));if(M.every((x,i)=>x===i))M.reverse();const a=[];let bad=0;
 bd.innerHTML=`<div class="q" style="font-size:1.1em">Put the words in order.</div><div class="slots"></div><div class="tiles">${M.map(i=>`<button class="tl" data-i="${i}">${esc(W[i])}</button>`).join('')}</div>`;
 $('.tiles',bd).onclick=e=>{const b=e.target.closest('.tl');if(!b||a.length>=W.length)return;const i=+b.dataset.i;if(W[i]===W[a.length]){AQ.sfx('coin');b.classList.add('used');$('.slots',bd).insertAdjacentHTML('beforeend',`<span class="sl w">${esc(W[i])}</span>`);a.push(i);if(a.length===W.length)fin(bad<3)}else{bad++;AQ.sfx('hit');b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');if(bad>=3){a.length=W.length;fin(false)}}}}

/* ---------- hình nhân vật ---------- */
const HERO={hair:'messy',hairC:'#4a3326',top:'jacket',topC:'#e0452f',top2:'#fff',bottom:'pants',pantsC:'#5b4a3a',shoe:'#ffc928',face:'grin',hat:'straw',hatC:'#8a5a32',acc:['backpack']};
AQ.look=()=>Object.assign({},HERO,LS.get('sw-avatar',null)||{});
AQ.face=(o,x)=>GZ.svg(Object.assign({},o,x||{}),'bust');
AQ.fig=(o,h,opt)=>GA.fig(Object.assign({},GZ.DEF,o),0,0,h||200,opt||{});

/* ---------- chọn unit / ngữ pháp ---------- */
function pickP(){const v=AQ.over(`<div class="box"><h2>What do you want to practise?</h2><p>Every game uses the words and grammar you choose here.</p><h3>Words · Units 7 to 12</h3><div class="row u">${Object.keys(G6).map(n=>`<button class="chk ${P.u.includes(+n)?'on':''}" data-u="${n}">Unit ${n} · ${esc(G6[n].t)}</button>`).join('')}</div><h3 style="margin-top:16px">Grammar</h3><div class="row g">${Object.keys(QG).map(k=>`<button class="chk ${P.g.includes(k)?'on':''}" data-g="${k}">${esc(QG[k].t)}</button>`).join('')}<button class="chk ${P.ug?'on':''}" data-x>Grammar of the units</button></div><div class="row"><button class="btn go dn">✔ Done</button></div></div>`);
 v.onclick=e=>{const b=e.target.closest('.chk');if(b){AQ.sfx('tap');b.classList.toggle('on');return}if(e.target.closest('.dn')||e.target===v){const u=$$('[data-u].on',v).map(x=>+x.dataset.u),g=$$('[data-g].on',v).map(x=>x.dataset.g),ug=$('[data-x]',v).classList.contains('on')?1:0;if(!u.length||(!g.length&&!ug)){AQ.toast('Choose at least one unit and one grammar topic.');return}P.u=u;P.g=g;P.ug=ug;P.miss=[];resetBags();AQ.save();v.remove();if(document.body.dataset.scr==='world')AQ.map()}}}
AQ.pickP=pickP;

/* ---------- chọn màn ---------- */
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
AQ.levels=function(id){const g=AQ.G[id];leave();document.body.dataset.scr='lv';const st=P.st[id]||[];const open=i=>P.open||i===0||st[i-1]>0;
 $('#main').innerHTML=`<div class="scr"><div class="lvs" style="background:${g.color}"><div class="hd">${g.icon}<div><h1>${g.n}</h1><p>${g.story}</p></div></div><div class="lvg">${g.levels.map((l,i)=>`<button class="lvc ${open(i)?'':'lock'}" data-l="${i}"><b>${open(i)?'':'🔒 '}${i+1}. ${l.t}</b><small>${l.d}</small><i>${stars(st[i]||0)}</i></button>`).join('')}</div><div class="row"><button class="btn mp">← World map</button><button class="btn pk">📚 Words and grammar</button></div></div></div><div class="toast" id="toast"></div>`;
 $('.lvg').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const i=+b.dataset.l;if(!open(i)){AQ.toast('Finish level '+i+' first.');AQ.sfx('no');return}AQ.sfx('coin');AQ.play(id,i)};$('.mp').onclick=()=>AQ.map();$('.pk').onclick=pickP};
let now=null;function leave(){AQ.stop();if(now&&now.stop)now.stop();now=null;$$('.veil').forEach(x=>x.remove());AQ.tok=(AQ.tok||0)+1}
AQ.play=function(id,lv){leave();const g=AQ.G[id];document.body.dataset.scr='game';$('#main').innerHTML=`<div id="stage"></div><div class="toast" id="toast"></div>`;AQ.cur={id,lv};AQ.bgm(g.bgm[lv]||g.bgm[0]);now=g.start($('#stage'),lv)||null;AQ.now=now};
/* xong màn: n sao, extra = phần thưởng mang sang màn sau */
AQ.finish=function(n,title,extra){const {id,lv}=AQ.cur,g=AQ.G[id];AQ.stop();const a=P.st[id]=P.st[id]||[];const last=lv===g.levels.length-1;const first=n&&last&&!P.x['relic-'+id];if(n){a[lv]=Math.max(a[lv]||0,n);if(last)P.x['relic-'+id]=1}AQ.save();AQ.sfx(n?'win':'lose');n&&AQ.party();
 const v=AQ.over(`<div class="box"><div class="stars">${'★'.repeat(n)}<s>${'★'.repeat(3-n)}</s></div><h2>${title}</h2><p>${extra||''}</p>${first?`<p><b>You found a piece of the Golden Compass! 🧭 ${relics()}/4</b></p>`:''}<div class="row"><button class="btn ag">↺ ${n?'Play again':'Try again'}</button>${n&&!last?`<button class="btn go nl">Level ${lv+2} ▶</button>`:''}<button class="btn lv">Levels</button><button class="btn mp">World map</button></div></div>`);
 $('.ag',v).onclick=()=>AQ.play(id,lv);n&&!last&&($('.nl',v).onclick=()=>AQ.play(id,lv+1));$('.lv',v).onclick=()=>AQ.levels(id);$('.mp',v).onclick=()=>AQ.map()};
const relics=()=>Object.keys(AQ.G).filter(k=>P.x['relic-'+k]).length;AQ.relics=relics;

/* ---------- bản đồ thế giới ---------- */
AQ.map=function(){leave();document.body.dataset.scr='world';$('#main').innerHTML=`<div id="map">${AQ.mapSVG(P)}</div><div class="mapbar"><button class="btn go pk">📚 ${P.u.length===6?'Units 7–12':'Unit '+P.u.join(', ')}</button><button class="btn cp">🧭 Golden Compass ${relics()}/4</button><button class="btn oplv">🔑 Open levels</button></div><div class="toast" id="toast"></div>`;
 $('.pk').onclick=pickP;$('.cp').onclick=compass;$('.oplv').onclick=openP;
 const go=id=>{const L=AQ.LAND[id],m=$('#mapMe');if(m.dataset.go)return;m.dataset.go=1;AQ.sfx('tap');const x0=+m.dataset.x,y0=+m.dataset.y,d=Math.hypot(L.x-x0,L.y-y0),T=Math.min(1500,d*3.2),t0=performance.now(),f=L.x<x0;let ls=0;
  const st=t=>{if(!m.isConnected)return;const k=Math.min(1,(t-t0)/Math.max(T,1)),s=(t/130|0)%2;if(s!==ls){ls=s;AQ.sfx('step')}$('.a',m).style.display=s?'':'none';$('.b',m).style.display=s?'none':'';m.setAttribute('transform',`translate(${x0+(L.x-x0)*k} ${y0+(L.y-y0)*k}) scale(${f?-1:1} 1)`);if(k<1)requestAnimationFrame(st);else{P.x.at=id;AQ.save();AQ.levels(id)}};requestAnimationFrame(st)};
 $$('.land').forEach(l=>{l.onclick=()=>go(l.dataset.id);l.onkeydown=e=>{if(e.key==='Enter')go(l.dataset.id)}})};
function compass(){const n=relics();const v=AQ.over(`<div class="box"><h2>The Golden Compass</h2><svg viewBox="-110 -110 220 220" width="230">${AQ.compassSVG(P)}</svg><p>${n===4?'You did it! The compass is complete, and you are a real explorer.':'Finish the last level of each adventure to win a piece of the compass.'}</p>${n===4?`<h3>🏆 ${esc(AQ.name())}, Explorer of the Year</h3>`:''}<div class="row"><button class="btn go">OK</button></div></div>`);if(n===4){AQ.party();AQ.sfx('win')}$('.btn',v).onclick=()=>v.remove()}
function openP(){if(P.open){P.open=0;AQ.save();AQ.toast('Levels are locked again.');return}const v=AQ.over(`<div class="box"><h2>Open all levels</h2><p>For teachers: type the teacher password.</p><input type="password" inputmode="numeric" style="font:inherit;font-size:1.4em;border:4px solid #1f1a17;border-radius:12px;padding:.2em .5em;width:8em"><div class="row"><button class="btn go">Open</button><button class="btn x">Cancel</button></div></div>`);$('.x',v).onclick=()=>v.remove();$('.go',v).onclick=()=>{if(hsh('pc'+$('input',v).value.trim())===AQ.GPW){P.open=1;AQ.save();v.remove();AQ.toast('All levels are open!')}else AQ.sfx('no')}}
AQ.GPW=hsh('pc2026');

/* ---------- khởi động ---------- */
AQ.boot=function(){$('#bMap').onclick=()=>{AQ.sfx('tap');document.body.dataset.scr==='game'?AQ.levels(AQ.cur.id):AQ.map()};$('#bTurn').onclick=()=>nextTurn();
 const z=()=>{document.documentElement.style.setProperty('--z',zv);$('#zv').textContent=Math.round(zv*100)+'%';LS.set('aq6-z',zv)};let zv=LS.get('aq6-z',1);$('#zm').onclick=()=>{zv=Math.max(.7,+(zv-.1).toFixed(1));z()};$('#zp').onclick=()=>{zv=Math.min(2.1,+(zv+.1).toFixed(1));z()};z();
 $('#bHero').onclick=()=>{const v=AQ.over(`<div class="box" style="width:min(1000px,100%);height:100%;padding:8px"><iframe src="../../starters-world/tu-do.html" style="border:0;width:100%;height:calc(100% - 60px);border-radius:14px"></iframe><div class="row" style="margin-top:4px"><button class="btn go">✔ Close</button></div></div>`);const c=()=>{v.remove();removeEventListener('message',m);if(document.body.dataset.scr==='world')AQ.map()},m=e=>{if(e.data&&e.data.sw==='avatar')c()};addEventListener('message',m);$('.btn',v).onclick=c};
 label();AQ.map()};
})();
