/* MS.UYÊN ART GALLERY – luồng chơi: vào cửa → đi dạo → bấm tranh → nhiệm vụ nói */
(function(){
const W=(location.search.match(/[?&]w=(movers|flyers)/)||[])[1]||'starters',MV=W!=='starters',FL=W==='flyers';/* MV = bậc cao hơn Starters, FL = Flyers */
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],{SC,A,wrap,url}=GA,L=GA_LINES;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.random()*a.length|0],shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const sfx=k=>{try{window.PU&&PU.sfx(k)}catch(e){}};
const toast=(t,ms=2200)=>{const e=$('#toast');e.innerHTML=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms)};
const party=()=>{const f=$('#fx');for(let i=0;i<26;i++){const e=document.createElement('i');e.textContent=pick(['⭐','🎉','✨','🎨','💛']);e.style.cssText=`left:${30+Math.random()*40}%;top:45%;--dx:${(Math.random()-.5)*70}vw;--dy:${(Math.random()-.7)*70}vh`;f.appendChild(e);setTimeout(()=>e.remove(),1300)}};
/* ---- giọng đọc: mp3 Heart/Bella, thiếu thì giọng máy ---- */
const hsh=t=>{let h=5381;for(const ch of t)h=(((h*33)>>>0)^ch.codePointAt(0))>>>0;return h.toString(36)};let cur=null,curEnd=null;
const stop=()=>{if(cur){cur.onended=cur.onerror=null;cur.pause();cur=null}try{speechSynthesis.cancel()}catch(e){}const f=curEnd;curEnd=null;f&&f(false)};
const say=t=>new Promise(res=>{stop();if(!t)return res();curEnd=res;const fin=()=>{if(curEnd===res)curEnd=null;cur=null;res(true)};const tts=()=>{cur=null;try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;u.onend=u.onerror=fin;speechSynthesis.speak(u)}catch(e){fin()}};
 const h=hsh(t);if(window.GA_AUDIO&&GA_AUDIO.has(h)){const a=new Audio('gallery-audio/'+h+'.mp3');cur=a;a.onended=fin;a.onerror=tts;a.play().catch(e=>{if(cur===a)e.name==='NotAllowedError'?fin():tts()})}else tts()});
const D=id=>GA_DATA.find(d=>d.id===id);
/* ---- tranh ---- */
/* khoá hình: '<mã tranh>' (hình treo tường) | mã+'A'/'B' | mã+'0..2' (miệng nói) | mã+'.r1..3' (vòng) | tên khung truyện */
const PIC={},pic=k=>PIC[k]||(PIC[k]=url(draw(k)));
const FRM={dogs:'dog'};const frm=(d,i)=>(FRM[d.id]||d.id)+(i+1);
function draw(k){const d=D(k);if(d)return d.type==='diff'?pairSvg(k):d.type==='odd'?SC.odd(d.rounds[0].i):SC[k](0);let m;
 if(m=k.match(/^(.+)\.r(\d)$/))return SC.odd(D(m[1]).rounds[m[2]].i);if((m=k.match(/^(.+)([AB])$/))&&D(m[1]))return SC[m[1]](m[2]);if((m=k.match(/^(.+)(\d)$/))&&D(m[1])&&D(m[1]).type!=='story')return SC[m[1]](+m[2]);return SC[k]()}
/* 2 bức hình trong 1 khung (treo tường) */
function pairSvg(id){const f=(v,x)=>`<svg x="${x}" y="8" width="588" height="784" viewBox="120 0 600 800" preserveAspectRatio="xMidYMid slice">${SC[id](v).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/(id="|url\(#)g/g,'$1'+v+'g')}</svg>`;return wrap(`<rect width="1200" height="800" fill="${GA.K}"/>`+f('A',8)+f('B',604)+[['A',52],['B',648]].map(([t,x])=>GA.C(x,54,34,'#ffd23f',6)+GA.T(x,68,t,40)).join(''))}
/* ---- người chơi, lượt, tiến độ ---- */
const ME={hair:'pig',hairC:'#1f1a17',top:'hoodie',topC:'#ff8a2b',bottom:'shorts',pantsC:'#3d5a98',shoe:'#ffffff',face:'grin',acc:['backpack','clip'],bagC:'#3fb68b'};
const me=()=>Object.assign({},ME,GZ.load()||{}),HOST={hair:'side',hairC:'#4a3326',top:'blazer',topC:'#1d5a55',top2:'#e8453c',face:'happy',acc:['glasses'],build:'adult'};const hostImg=GZ.url(HOST,'bust');
let RO={mode:'solo',name:'',roster:[],cls:''},bag=[],turn='',PG={};const pkey=()=>({movers:'ga-prog-m-',flyers:'ga-prog-f-'}[W]||'ga-prog-')+(RO.mode||'solo')+'-'+(RO.cls||RO.name||'');
const name=()=>(localStorage.getItem('sw-avatar-name')||(RO.mode==='solo'&&RO.name&&RO.name!=='Cục Dàng'?RO.name:'')||'PU').trim().slice(0,12);
function nextTurn(){const R=(RO.roster||[]).filter(Boolean);if(!R.length)return;if(!bag.length)bag=shuffle(R.filter(n=>n!==turn));if(!bag.length)bag=R.slice();turn=bag.shift();lbl();sfx('pick');toast('🎤 Mời bạn <b>'+esc(turn)+'</b>!')}
const lbl=()=>{$('#bTurn').hidden=RO.mode!=='group';$('#tLbl').textContent=turn||'Gọi tên'};
document.addEventListener('pu:ready',e=>{RO=e.detail||RO;bag=[];turn='';PG=LS.get(pkey(),{});lbl();refresh();$('#intro').innerHTML&&front();if(RO.mode==='group')nextTurn()});
window.PU_GETSCORE=()=>({dung:Object.values(PG).reduce((a,b)=>a+b,0),tong:GA_DATA.length*3,chua:GA_DATA.filter(d=>!PG[d.id]).length});
window.PU_ENDLESSON=()=>{localStorage.removeItem(pkey());PG={};refresh()};
let RM=1;const inRoom=()=>GA_DATA.filter(d=>d.room===RM),ROOMS=[['Room 1','People & Stories'],['Room 2','Fun & Adventure'],['Room 3','Every Day']];
function stamps(){const L=inRoom();$('#rooms').innerHTML=ROOMS.map((r,i)=>{const a=GA_DATA.filter(d=>d.room===i+1);return`<button data-r="${i+1}" class="${RM===i+1?'on':''}">${r[0]} · ${a.filter(d=>PG[d.id]).length}/${a.length}<small>${r[1]}</small></button>`}).join('');$('#stamps').innerHTML=L.map(d=>`<i class="${PG[d.id]?'ok':''}" title="${d.title}">${PG[d.id]?d.ico:d.no}</i>`).join('');$('#strip').innerHTML=L.map(d=>`<button data-id="${d.id}" class="${PG[d.id]?'ok':''}"><i>${d.no}</i><img src="${pic(d.id)}" alt=""><b>${d.tag}</b></button>`).join('')}
$('#strip').onclick=e=>{const b=e.target.closest('[data-id]');b&&open(b.dataset.id)};
$('#rooms').onclick=e=>{const b=e.target.closest('[data-r]');b&&goRoom(+b.dataset.r)};
/* đi qua cổng vòm sang phòng khác */
async function goRoom(n){if(busy||n===RM)return;busy=true;sfx('tap');stop();if(inside){await HALL.arch();$('#fade').classList.add('on');await new Promise(r=>setTimeout(r,380))}RM=n;refresh();if(!inside){busy=false;return}guide(L.rooms[n-1]);HALL.enter().then(()=>{busy=false});$('#fade').classList.remove('on');say(L.rooms[n-1])}
function refresh(){$('#heroImg').src=GZ.url(me(),'head');stamps();HALL.build({rm:RM,next:()=>goRoom(RM%3+1),scene:$('#scene'),room:$('#room'),thumb:pic,done:id=>PG[id],open,me:me(),name:name()});HALL.size()}
/* ---- cỡ chữ ---- */
let Z=LS.get('ga-zoom',1);const zoom=k=>{Z=Math.max(.7,Math.min(2.1,Math.round((Z+k)*10)/10));document.documentElement.style.setProperty('--z',Z);$('#zv').textContent=Math.round(Z*100)+'%';LS.set('ga-zoom',Z)};$('#zm').onclick=()=>zoom(-.1);$('#zp').onclick=()=>zoom(.1);
$('#bTurn').onclick=nextTurn;$('#bHero').onclick=()=>{$('#ovBox').innerHTML='<iframe src="tu-do.html"></iframe>';$('#ov').classList.add('on')};
$('#ov').onclick=e=>{if(e.target.id==='ov'||e.target.closest('[data-x]'))$('#ov').classList.remove('on')};
addEventListener('message',e=>{if(e.data&&e.data.sw==='avatar'){$('#ov').classList.remove('on');refresh();if($('#intro').innerHTML)front()}});
addEventListener('resize',()=>HALL.size());
/* ---- mở đầu ---- */
function guide(t){$('#guide').innerHTML=`<img src="${hostImg}" alt=""><span>${esc(t)}</span><button class="pb" title="Nghe">🔊</button>`;$('#guide button').onclick=()=>say(t)}
function front(){$('#intro').innerHTML=HALL.front(me(),name())+`<div class="btns"><button class="pb big" data-k="h">🔊 Listen</button><button class="pb big red" data-k="in">🎟️ Here you are! Vào phòng tranh</button></div>`}
let busy=false,inside=false;
$('#intro').onclick=async e=>{const k=e.target.closest('[data-k]');if(!k)return;if(k.dataset.k==='h')return say(L.ticket);sfx('pick');$('#intro').classList.add('go');inside=true;guide(L.welcome);say(L.welcome);await HALL.enter();$('#intro').innerHTML='';$('#intro').hidden=true};
setInterval(()=>{if(inside&&!document.hidden&&$('#task').hidden&&HALL.vis)HALL.chat(Math.random()*HALL.vis.length|0,pick(L.vis))},5200);
$('#aL').onclick=()=>HALL.look(1);$('#aR').onclick=()=>HALL.look(-1);
let dg=null;$('#scene').onpointerdown=e=>{dg=e.clientX};addEventListener('pointerup',e=>{if(dg==null)return;const d=e.clientX-dg;dg=null;if(Math.abs(d)>70&&$('#task').hidden)HALL.look(d>0?1:-1)});
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)||!inside)return;if($('#task').hidden){if(e.key==='ArrowLeft')HALL.look(1);if(e.key==='ArrowRight')HALL.look(-1);const d=inRoom()[+e.key-1];d&&open(d.id)}else if(e.key==='Escape')back()});
async function open(id){if(busy||!inside)return;if(D(id).room!==RM){RM=D(id).room;refresh()}busy=true;sfx('tap');stop();$('#hallUi').classList.add('off');await HALL.go(id);busy=false;show(id)}
async function back(){stop();$('#task').hidden=true;$('#task').innerHTML='';$('#hallUi').classList.remove('off');refresh();const n=GA_DATA.filter(d=>PG[d.id]).length;guide(n===GA_DATA.length?L.finish:inRoom().every(d=>PG[d.id])?'This room is finished! Walk to the next room.':L.welcome);await HALL.home();if(n===GA_DATA.length&&!LS.get(pkey()+'-fin',0)){LS.set(pkey()+'-fin',1);cert()}}
function cert(){party();sfx('end');say(L.finish);$('#ovBox').innerHTML=`<h2 style="font:800 2rem 'Baloo 2';margin:.2rem">🏆 YOUNG ART CRITIC</h2><img src="${GZ.url(me(),'bust')}" style="width:9rem"><p style="font-size:1.4rem;margin:.3rem">${esc(name())}</p><p>${ROOMS.map((r,i)=>r[0]+': '+GA_DATA.filter(d=>d.room===i+1).map(d=>d.ico).join(' ')).join('<br>')+'<br>⭐ '+Object.values(PG).reduce((a,b)=>a+b,0)+' / '+GA_DATA.length*3}</p><button class="pb go big" data-x>Tuyệt vời!</button>`;$('#ov').classList.add('on')}

/* ================= MÀN NHIỆM VỤ ================= */
let S=null;
function show(id){const d=D(id);S={d,seen:new Set(),stars:[],i:0};const t=$('#task');t.hidden=false;t.className=d.pair?'wide':d.type;S.side=true;
 t.innerHTML=`<div class="hd"><button class="pb red" data-a="back">⬅ Gallery</button><span class="tag">${d.ico} ${d.tag}</span><h2>${d.title}</h2></div><div class="lf" id="lf"></div><div class="rt"><div class="tabs" id="tabs"></div><div class="card host"><img src="${hostImg}" alt=""><div><div class="q">${esc(d.intro)}</div><div class="vi" id="iv" hidden>${esc(d.introVi)}</div><div class="row" style="margin-top:.2rem"><button class="pb" data-a="hear">🔊</button><button class="pb" data-a="ivi">🇻🇳 Nghĩa</button></div></div></div><div id="pn"></div></div>`;
 t.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='back')back();if(a==='hear')say(d.intro);if(a==='ivi')$('#iv').hidden=!$('#iv').hidden;if(a==='tab')tab(b.dataset.t)};
 const T=(d.hs?[['look','👀 Look & Learn']]:[]).concat([['play',{look:'🎤 Questions',diff:'🔍 Find & Say',story:'📖 Four Pictures',odd:'🤔 Which one?',ask:'💬 Ask',egg:'🎤 Questions',role:'🎭 Order',find:'🔍 Find & Say'}[d.type]]],d.end?[['end',d.end.tab]]:[],d.big?[['big','🏆 Big Talk']]:[],[['key','🔑 Key']]);
 $('#tabs').innerHTML=T.map(([k,n])=>`<button class="pb" data-a="tab" data-t="${k}">${n}</button>`).join('');frame();tab(T[0][0]);if(d.hello)talk(d.intro).then(()=>S&&S.d===d&&talk(d.hello,1));else say(d.intro)}
const box=(src,inner,cls='')=>`<div class="pic f-${S.d.frame} ${cls}"><img src="${src}" alt="">${inner||''}</div>`;
function frame(){const d=S.d,l=$('#lf');
 if(d.type==='diff'){l.innerHTML=`<div class="pair${S.side?' side':''}" id="pair">${['A','B'].map(v=>box(pic(d.id+v),`<span class="ab">${v}</span>`,'v'+v)).join('')}</div><button class="pb" id="sd">🔄 Đổi cách xếp tranh</button>`;$('#sd').onclick=()=>{S.side=!S.side;$('#pair').classList.toggle('side',S.side)};$$('#pair .pic').forEach(p=>p.onclick=e=>tapDiff(p,e));(S.fd||[]).forEach(rings);return}
 if(d.type==='story'){l.innerHTML=box(pic(S.fr==null?d.id:frm(d,S.fr)))+`<div class="thumbs">${[0,1,2,3].map(i=>`<button data-f="${i}" class="${S.fr===i?'on':''}"><img src="${pic(frm(d,i))}" alt="Picture ${i+1}"></button>`).join('')}</div>`;$$('[data-f]').forEach(b=>b.onclick=()=>{S.fr=+b.dataset.f;S.i=S.fr;S.tab==='play'?play():frame()});return}
 if(d.type==='odd'){const r=S.r||0;l.innerHTML=box(pic(d.id+(r?'.r'+r:'')),[0,1,2,3].map(i=>`<button class="pan" data-p="${i}" aria-label="${d.rounds[r].w[i]}" style="left:${.6+(i%2)*49.7}%;top:${1+(i>>1)*49.5}%;width:49%;height:48.5%"></button>`).join(''));$$('[data-p]').forEach(b=>b.onclick=()=>tapOdd(+b.dataset.p,b));return}
 if(d.type==='find'){l.innerHTML=box(pic(d.id),(S.got||[]).map(i=>ringH(d.items[i].z)).join(''));$('#lf .pic').onclick=tapFind;return}
 if(d.type==='ask'||d.type==='role'){l.innerHTML=box(pic(d.id),`<div class="spb" id="spb" hidden></div>`);return}
 l.innerHTML=box(pic(d.id),(S.tab==='look'?d.hs.map((h,i)=>`<button class="hs${S.seen.has(i)?' ok':''}${S.cur===i?' cur':''}" data-h="${i}" style="left:${h[0]/12}%;top:${h[1]/8}%">${S.seen.has(i)?'✓':i+1}</button>`).join(''):'')+(S.hat?`<div class="hatch" style="left:${d.end.pos[0]}%;top:${d.end.pos[1]}%;width:${d.end.pos[2]}%"><svg viewBox="-3 -3 42 42">${GA_PICS[S.hat]}</svg></div>`:''));$$('[data-h]').forEach(b=>b.onclick=()=>word(+b.dataset.h))}
function tab(k){S.tab=k;stop();$$('#tabs .pb').forEach(b=>b.classList.toggle('on',b.dataset.t===k));if(k!=='play'&&S.d.type==='story')S.fr=null;frame();({look,play,big,key,end:egg}[k])()}
/* --- từ vựng trong tranh --- */
function look(){const d=S.d,h=S.cur!=null&&d.hs[S.cur];$('#pn').innerHTML=(h?`<div class="card"><div class="w">${esc(h[2])}</div><span class="ipa">${h[3]}</span><div class="q" style="font-size:1.2rem;margin-top:.3rem">${esc(h[5])}</div><div class="vi" id="hv" hidden>${esc(h[4])}</div><div class="row"><button class="pb" id="h1">🔊 Từ</button><button class="pb" id="h2">🔊 Câu</button><button class="pb" id="h3">🇻🇳 Nghĩa</button><button class="mic" id="h4">🎤 Nói theo</button></div><div id="hr"></div></div>`:`<div class="card">👆 Bấm các số vàng trong tranh để học từ.</div>`)+`<div class="voc" style="margin-top:.7rem">${d.hs.map((x,i)=>`<button data-w="${i}" class="${S.seen.has(i)?'ok':''}"><i>${i+1}</i>${esc(x[2])}</button>`).join('')}</div>`;
 $$('[data-w]').forEach(b=>b.onclick=()=>word(+b.dataset.w));if(!h)return;$('#h1').onclick=()=>say(h[2]);$('#h2').onclick=()=>say(h[5]);$('#h3').onclick=()=>{$('#hv').hidden=!$('#hv').hidden};
 $('#h4').onclick=async()=>{const t=await hear($('#h4'));if(t==null)return;const n=norm(t).split(' '),w=norm(h[5]).split(' '),ok=w.filter(x=>n.includes(x)).length/w.length;$('#hr').innerHTML=`<div class="res ${ok>=.6?'ok':''}">🗣️ “${esc(t)}” · ${Math.round(ok*100)}%</div>`;sfx(ok>=.6?'ok':'no')}}
async function word(i){S.cur=i;S.seen.add(i);sfx('tap');frame();look();const h=S.d.hs[i];if(await say(h[2]))S&&S.cur===i&&say(h[5])}
/* --- nghe & chấm --- */
const norm=t=>String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
async function hear(b){stop();const old=b.innerHTML;if(!(window.YLE&&YLE.mic&&(window.SpeechRecognition||window.webkitSpeechRecognition))){toast('Máy này chưa nghe được giọng nói. Em gõ câu trả lời nhé (Chrome, Edge nghe tốt nhất).',3200);return null}
 b.classList.add('on');b.textContent='👂 Đang nghe…';let t='';try{t=await YLE.mic('en-US')}catch(e){toast(/denied|allowed/.test(e.message)?'🔒 Bấm ổ khoá cạnh địa chỉ web để cho phép micro nhé.':'🙉 Chưa nghe được, em thử lại nhé.',3000)}b.classList.remove('on');b.innerHTML=old;if(!t||!t.trim()){return null}return t}
/* khung hỏi: o={q,vi,a,k,free,plan,hint,label,check(text)→bool,done(stars)} */
function ask(host,o){host.innerHTML=`<div class="card">${o.label?`<span class="tag" style="background:#ffd23f;border:3px solid;border-radius:10px;padding:0 .5rem">${o.label}</span>`:''}<div class="q">${esc(o.q)}</div><div class="vi" data-v hidden>${esc(o.vi||'')}</div>
 <div class="row"><button class="pb" data-b="q">🔊 Nghe</button>${o.vi?'<button class="pb" data-b="v">🇻🇳 Nghĩa</button>':''}${o.hint?'<button class="pb" data-b="h">💡 Gợi ý</button>':''}<button class="pb" data-b="k">🔑 Đáp án</button></div>
 ${o.plan?`<div class="plan">${o.plan.map(p=>`<div><b>${p[0]}</b>${esc(p[1])}</div>`).join('')}</div>`:''}<div class="hint" data-h2 hidden>💡 ${esc(o.hint||'')}</div><div class="key" data-k hidden>${esc(o.a)} <button class="pb" data-b="ks">🔊</button></div>
 <div class="row"><button class="mic" data-b="mic">🎤 Bấm rồi nói</button><input class="inp" placeholder="⌨️ hoặc gõ câu trả lời…"><button class="pb go" data-b="go">Gửi</button></div><div data-r></div></div>`;
 const g=s=>host.querySelector(s),tog=s=>{g(s).hidden=!g(s).hidden};let tries=0,lock=false;
 const judge=async t=>{if(lock||!t||!t.trim())return;lock=true;stop();const ses=S;g('[data-r]').innerHTML=`<div class="res">🗣️ “${esc(t)}” · đang chấm…</div>`;tries++;
  let r;if(o.check){const ok=o.check(t);r={score:ok?10:3,corrected:ok?'':o.a}}else r=await YLE.grade({q:o.q,ans:t,level:W[0].toUpperCase()+W.slice(1),model_answer:o.a,keywords:o.k,context:S.d.title,free:!!o.free});if(S!==ses||!host.isConnected)return;lock=false;
  const n=norm(t).split(' ').length,sh=MV&&!o.check&&n<(FL?o.free?40:7:o.free?25:5),sc=Math.min(+r.score||0,sh?6:10);if(sh&&sc>=5)r.tip_vi=FL?'Đúng ý rồi! Bậc Flyers thì em nói dài hơn nhé, thêm because, although, if hoặc which.':'Đúng ý rồi! Bậc Movers thì em nói dài hơn nhé, thêm because, so hoặc and.';const st=sc>=8?3:sc>=5?2:1,ok=sc>=5;sfx(ok?'ok':'no');if(ok)party();const fb=pick(L.ok);
  g('[data-r]').innerHTML=`<div class="res ${ok?'ok':''}"><div class="st">${'⭐'.repeat(st)}</div>🗣️ “${esc(t)}”${r.corrected&&norm(r.corrected)!==norm(t)?`<div>✍️ ${ok?'Câu hay hơn':'Em thử nói'}: <b>${esc(r.corrected)}</b></div>`:''}${r.tip_vi?`<div class="vi">${esc(r.tip_vi)}</div>`:''}<div class="row">${ok||tries>1?'<button class="pb go big" data-b="nx">Tiếp ▶</button>':''}<button class="pb" data-b="re">🔁 Nói lại</button></div></div>`;g('[data-r]').scrollIntoView({block:'nearest',behavior:'smooth'});
  host.st=st;o.after?await o.after(ok,t):say(ok?fb:L.near)};
 host.onclick=async e=>{const b=e.target.closest('[data-b]');if(!b)return;const k=b.dataset.b;if(k==='q')say(o.q);if(k==='v')tog('[data-v]');if(k==='h')tog('[data-h2]');if(k==='k')tog('[data-k]');if(k==='ks')say(o.a);if(k==='go')judge(g('.inp').value);if(k==='mic'){const t=await hear(b);t&&judge(t)}if(k==='re'){g('[data-r]').innerHTML='';g('.inp').value=''}if(k==='nx'){stop();o.done(host.st||1)}};
 g('.inp').onkeydown=e=>{if(e.key==='Enter')judge(e.target.value)}}
function win(st,msg){const d=S.d;PG[d.id]=Math.max(PG[d.id]||0,st);LS.set(pkey(),PG);stamps();party();sfx('end');$('#pn').innerHTML=`<div class="card" style="text-align:center"><div style="font-size:2.6rem">${'⭐'.repeat(st)}</div><h3>${msg||'You got a stamp!'} ${d.ico}</h3><div class="row" style="justify-content:center">${d.big&&S.tab!=='big'?`<button class="pb go big" data-a="tab" data-t="${d.end&&S.tab==='play'?'end':'big'}">${d.end&&S.tab==='play'?d.end.tab:'🏆 Big Talk'}</button>`:''}<button class="pb red big" data-a="back">🖼️ Xem tranh khác</button></div></div>`}
const avg=a=>Math.max(1,Math.round(a.reduce((x,y)=>x+y,0)/a.length));
/* --- luyện nói từng dạng --- */
function play(){const d=S.d,p=$('#pn');
 if(d.qs){const q=d.qs[S.i];if(!q){const s=avg(S.stars);S.i=0;S.stars=[];return win(s)}ask(p,{label:`Question ${S.i+1}/${d.qs.length}`,q:q.q,vi:q.vi,a:q.a[0],k:q.k,hint:q.h,done:s=>{S.stars.push(s);S.i++;play()}});if(S.i)say(q.q);return}
 if(d.frames){S.fr=S.i<4?S.i:null;const q=d.frames[S.i];if(!q){const s=avg(S.stars);S.i=0;S.stars=[];return win(s)}frame();ask(p,{label:S.i<4?`Picture ${S.i+1}/4`:'💭 Think and talk',q:q.q,vi:q.vi,a:q.a[0],k:q.k,hint:q.w,done:s=>{S.stars.push(s);S.i++;play()}});if(S.i)say(q.q);return}
 if(d.diff){S.fd=S.fd||[];if(S.fd.length===d.diff.length&&!S.pend)return win(S.stars.length?avg(S.stars):1,'You found all the differences!');p.innerHTML=`<div class="card"><h3>🔍 ${S.fd.length}/${d.diff.length} differences</h3>Bấm vào chỗ khác nhau trong tranh A hoặc B.<div class="row"><button class="pb" id="dh">💡 Gợi ý</button></div></div>`;
  $('#dh').onclick=()=>{const i=d.diff.findIndex((_,i)=>!S.fd.includes(i));unhint();rings(i,'hint');setTimeout(unhint,2600)};return}
 if(d.rounds){const r=S.r||0;p.innerHTML=`<div class="card"><span class="tag" style="background:#ffd23f;border:3px solid;border-radius:10px;padding:0 .5rem">Round ${r+1}/${d.rounds.length}</span><div class="q">Which one is different?</div><div class="row">${d.rounds[r].w.map(w=>`<button class="pb" data-s="${w}">🔊 ${w}</button>`).join('')}</div><p>👆 Bấm vào hình khác biệt trong tranh.</p></div>`;$$('[data-s]').forEach(b=>b.onclick=()=>say(b.dataset.s));return}
 if(d.items)return finds();if(d.turns)return role();
 if(d.cards)return cards()}
const unhint=()=>$$('.ring.hint').forEach(x=>x.remove());
const ringH=(z,c='done')=>`<div class="ring ${c}" style="left:${z[0]/12}%;top:${z[1]/8}%;width:${z[2]/6}%;height:${z[3]/4}%"></div>`;
function rings(i,c){$$('#pair .pic').forEach(p=>p.insertAdjacentHTML('beforeend',ringH(S.d.diff[i],c)))}
function tapDiff(p,e){if(S.tab!=='play'||S.pend)return;const b=p.querySelector('img').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*1200,y=(e.clientY-b.top)/b.height*800;
 const i=S.d.diff.map((d,i)=>[Math.hypot((x-d[0])/(d[2]+16),(y-d[1])/(d[3]+16)),i]).filter(a=>a[0]<=1&&!S.fd.includes(a[1])).sort((a,b)=>a[0]-b[0])[0];
 if(!i){if(S.d.diff.some((d,j)=>S.fd.includes(j)&&Math.hypot((x-d[0])/d[2],(y-d[1])/d[3])<=1))return;sfx('no');const m=document.createElement('div');m.className='xx';m.textContent='❌';m.style.cssText=`left:${x/12}%;top:${y/8}%`;p.appendChild(m);setTimeout(()=>m.remove(),800);return}
 const n=i[1],d=S.d.diff[n];S.fd.push(n);S.pend=1;rings(n);sfx('ok');say(L.found);
 ask($('#pn'),{label:`${S.fd.length}/${S.d.diff.length} · ${d[4]}`,q:'What is the difference?',vi:d[8],a:d[6],k:d[7],hint:`In picture A, … , but in picture B, … (${d[5]})`,check:t=>{if(d[9])return hasAll(t,d[9])&&norm(t).split(' ').length>=6;const s=' '+norm(t)+' ';return d[7].filter(k=>s.includes(' '+k)).length>=1&&s.trim().split(' ').length>=4},done:s=>{S.stars.push(s);S.pend=0;play()}})}
function tapOdd(i,b){if(S.tab!=='play'||S.pend)return;const r=S.d.rounds[S.r||0];if(i!==r.d){sfx('no');say(L.wrong);b.animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],{duration:260});return}
 S.pend=1;b.classList.add('ok');sfx('ok');say(r.w[i]);ask($('#pn'),{label:`Round ${(S.r||0)+1}/${S.d.rounds.length}`,q:`Why ${/noodles|jeans/.test(r.w[i])?'are':'is'} the ${r.w[i]} different?`,vi:r.vi,a:r.a,k:r.k,hint:r.h,done:s=>{S.stars.push(s);S.pend=0;S.r=(S.r||0)+1;if(S.r>=S.d.rounds.length){S.r=0;frame();const v=avg(S.stars);S.stars=[];win(v)}else{frame();play()}}})}
/* thuyền trưởng nói: miệng cử động */
async function talk(t,b){const im=$('#lf .pic>img'),id=S&&S.d.id;if(!im)return say(t);if(b){$('#spb').textContent=t;$('#spb').hidden=false}let k=0;const iv=b?setInterval(()=>{im.src=pic(id+[2,1,0,1][k++%4])},130):0;await say(t);clearInterval(iv);im.src=pic(id)}
function cards(){const d=S.d;S.asked=S.asked||{};const n=Object.keys(S.asked).length;$('#pn').innerHTML=`<div class="card"><h3>💬 Ask ${d.who}! ${n}/${d.cards.length}</h3><div class="cards">${d.cards.map((c,i)=>`<button data-c="${i}" class="${S.asked[i]?'ok':''}${S.cd===i?' on':''}"><span>${c.e}</span> ${c.c}${S.asked[i]?' ✓':' ?'}</button>`).join('')}</div></div><div id="cq" style="margin-top:.7rem"></div>${n?`<div class="card" style="margin-top:.7rem"><h3>📓 My notes</h3>${Object.keys(S.asked).map(i=>`<div>${d.cards[i].e} ${esc(d.cards[i].a)}</div>`).join('')}</div>`:''}`;
 $$('[data-c]').forEach(b=>b.onclick=()=>{S.cd=+b.dataset.c;cards();const c=d.cards[S.cd];ask($('#cq'),{label:c.e+' '+c.c,q:'Your question: … ?',vi:'Em đặt câu hỏi bằng tiếng Anh để hỏi nhân vật trong tranh nhé.',a:c.q,check:t=>new RegExp(c.re).test(norm(t)),after:async ok=>{if(ok){S.asked[d.cards.indexOf(c)]=1;await talk(c.a,1)}else await talk(d.huh,1)},done:s=>{S.stars.push(s);S.cd=null;if(Object.keys(S.asked).length===d.cards.length)win(avg(S.stars),'You know '+d.who+' now!');else cards()}})})}
/* quả trứng nở */
function egg(){const d=S.d,e=d.end;const go=o=>{S.hat=o[0];sfx('end');party();frame();ask($('#pn'),{label:o[1],q:e.q,vi:e.vi,a:e.f.replace('{}',o[1]).replace('{r}',o[3]),k:[o[2],'think','there'].concat(MV?'because':[]),hint:e.f.replace('{}','…').replace('{r}','…'),done:()=>tab('big')});say(o[1])};
 $('#pn').innerHTML=`<div class="card"><div class="q">${e.q}</div><div class="opt4">${e.opts.map((o,i)=>`<button data-o="${i}"><svg viewBox="0 0 36 36">${GA_PICS[o[0]]}</svg>${o[1]}</button>`).join('')}</div></div>`;$$('[data-o]').forEach(b=>b.onclick=()=>go(e.opts[+b.dataset.o]));say(e.q)}
/* phòng ngủ bừa bộn: nghe hỏi → bấm đồ → nói vị trí (bắt buộc đủ giới từ + nơi) */
const hasAll=(t,k)=>{const s=' '+norm(t)+' ';return k.every(g=>g.split('|').some(w=>s.includes(' '+w+' ')))};
function finds(){const d=S.d;S.got=S.got||[];const n=S.got.length;if(n===d.items.length){const v=avg(S.stars);S.got=[];S.stars=[];return win(v,'Everything is in its place!')}
 const i=S.fi=d.items.findIndex((_,i)=>!S.got.includes(i)),t=d.items[i];$('#pn').innerHTML=`<div class="card"><span class="tag" style="background:#ffd23f;border:3px solid;border-radius:10px;padding:0 .5rem">${n+1}/${d.items.length}</span><div class="q">${esc(t.q)}</div><div class="vi" id="fv" hidden>${esc(t.vi)}</div><p>👆 Bấm vào món đồ đó trong tranh.</p><div class="row"><button class="pb" id="f1">🔊 Nghe</button><button class="pb" id="f2">🇻🇳 Nghĩa</button><button class="pb" id="f3">💡 Gợi ý</button></div><div class="fnd">${d.items.map((x,j)=>`<span class="${S.got.includes(j)?'ok':''}">${S.got.includes(j)?'✓ '+esc(x.w):'?'}</span>`).join('')}</div></div>`;
 $('#f1').onclick=()=>say(t.q);$('#f2').onclick=()=>{$('#fv').hidden=!$('#fv').hidden};$('#f3').onclick=()=>{unhint();$('#lf .pic').insertAdjacentHTML('beforeend',ringH(t.z,'hint'));setTimeout(unhint,2600)};say(t.q)}
function tapFind(e){if(S.tab!=='play'||S.pend)return;const b=$('#lf .pic>img').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*1200,y=(e.clientY-b.top)/b.height*800,i=S.fi,t=S.d.items[i],z=t.z;
 if(Math.hypot((x-z[0])/(z[2]+14),(y-z[1])/(z[3]+14))>1){sfx('no');say(L.wrong);const m=document.createElement('div');m.className='xx';m.textContent='❌';m.style.cssText=`left:${x/12}%;top:${y/8}%`;$('#lf .pic').appendChild(m);setTimeout(()=>m.remove(),800);return}
 S.pend=1;S.got.push(i);frame();sfx('ok');say(S.d.thanks);const be=t.be||(/^Where are/.test(t.q)?'are':'is');ask($('#pn'),{label:t.w,q:t.q,vi:t.vi,a:t.a,hint:`The ${t.w} ${be} … (${MV?'under · above · below · behind · between · inside · in front of · next to':'on · in · under · between · next to · in front of'})`,check:s=>hasAll(s,t.k),done:s=>{S.stars.push(s);S.pend=0;play()}})}
/* quán cà phê: cô phục vụ hỏi, em trả lời, tự cộng tiền theo món đã gọi */
function role(){const d=S.d,t=d.turns[S.i];S.bill=S.i?S.bill:{};const sum=()=>Object.values(S.bill).reduce((a,b)=>a+b,0);if(!t){const v=avg(S.stars);S.i=0;S.stars=[];return win(v,'Enjoy your lunch!')}
 const q=t.say||GA_TOTAL(sum()),ses=S;$('#pn').innerHTML=`<div id="rq"></div><div class="bill">${Object.entries(S.bill).map(([k,v])=>`<span>${k} $${v}</span>`).join('')}</div>`;
 ask($('#rq'),{label:`🎭 ${S.i+1}/${d.turns.length}${t.task?' · '+t.task:''}`,q,vi:t.vi,a:t.a,check:s=>new RegExp(t.re).test(norm(s)),after:async(ok,s)=>{if(!ok)return talk(t.no||d.huh,1);const n=norm(s);if(t.menu)Object.keys(d.prices).forEach(k=>{if(n.includes(k.replace(/s$|^orange /g,''))&&k!=='ice cream')S.bill[k]=d.prices[k]});if(t.ice&&/\byes\b/.test(n))S.bill['ice cream']=d.prices['ice cream'];await say(pick(L.ok))},done:s=>{if(S!==ses)return;S.stars.push(s);S.i++;play()}});
 talk(q,1)}
function big(){const b=S.d.big;ask($('#pn'),{label:'🏆 Big Talk',q:b.q,vi:b.vi,a:b.a,k:b.k,free:1,plan:b.plan,done:s=>win(s)});say(b.q)}
function key(){const d=S.d,R=[];(d.hs||[]).forEach((h,i)=>R.push([`${i+1}. ${h[2]} ${h[3]}`,h[5],h[4]]));(d.qs||d.frames||[]).forEach(q=>R.push([q.q,q.a[0],q.vi]));(d.diff||[]).forEach((x,i)=>R.push([`${i+1}. ${x[4]}`,x[6],x[8]]));(d.rounds||[]).forEach((r,i)=>R.push([`Round ${i+1}: ${r.w.join(' · ')}`,r.a,r.vi]));(d.cards||[]).forEach(c=>R.push([c.e+' '+c.q,c.a,c.n]));(d.items||[]).forEach((t,i)=>R.push([`${i+1}. ${t.q}`,t.a,t.vi]));(d.turns||[]).forEach((t,i)=>R.push([`${i+1}. ${t.say||'That’s … dollars, please. (tổng tiền món đã gọi)'}`,t.a,t.vi]));if(d.end)R.push([d.end.q,d.end.a,'Câu mở, học sinh chọn tự do']);if(d.big)R.push([d.big.q,d.big.a,d.big.vi]);
 $('#pn').innerHTML=`<div class="card"><h3>🔑 Đáp án chi tiết</h3><button class="pb red" id="ka">👁️ Hiện / ẩn tất cả</button>${R.map((r,i)=>`<div style="border-top:2px dashed #ccc;margin-top:.5rem;padding-top:.4rem"><b>${esc(r[0])}</b> <button class="pb" data-t1="${i}">👁️</button><button class="pb" data-t2="${i}">🔊</button><div class="key" data-t3="${i}" hidden>${esc(r[1])}<div class="vi">${esc(r[2]||'')}</div></div></div>`).join('')}</div>`;
 $('#ka').onclick=()=>{const h=$$('[data-t3]').some(x=>x.hidden);$$('[data-t3]').forEach(x=>x.hidden=!h)};$$('[data-t1]').forEach(b=>b.onclick=()=>{const x=$(`[data-t3="${b.dataset.t1}"]`);x.hidden=!x.hidden});$$('[data-t2]').forEach(b=>b.onclick=()=>say(R[+b.dataset.t2][1]))}
zoom(0);lbl();front();refresh();HALL.cam={x:0,z:1480,yaw:0,y:0};HALL.draw();
if(MV)$('#bTown').href='../'+W+'-world/index.html';
window.GAL={world:W,open,back,show,tab,goRoom,get S(){return S}};
})();
