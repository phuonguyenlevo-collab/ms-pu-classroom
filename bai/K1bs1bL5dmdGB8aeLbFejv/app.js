/* G8 Science End-Term 1 Review · app */
{
const G=window.G8,TOP=G.TOPICS,TEST=G.TEST,ALL=[...TOP,TEST];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
/* text → what is spoken (also the key of the recorded audio) */
function clean(s){return String(s).replace(/<sub>(\d+)<\/sub>/g,(m,n)=>' '+(NUM[+n]||n)+' ').replace(/<span class="at (\w)">\w<\/span>/g,' $1 ').replace(/<i class="bond"><\/i>/g,'').replace(/<span class="arrow">➜<\/span>/g,' gives ')
 .replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/_{2,}/g,' blank ').replace(/→|➜/g,' gives ').replace(/÷/g,' divided by ').replace(/×/g,' times ').replace(/km\/min/g,' kilometres per minute').replace(/km\/h/g,' kilometres per hour').replace(/m\/s/g,' metres per second')
 .replace(/①/g,'one').replace(/②/g,'two').replace(/③/g,'three').replace(/④/g,'four').replace(/\s+([.,?!:;])/g,'$1').replace(/\s+/g,' ').trim()}
const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
const AUDS=new Set(window.G8_AUDIO||[]);
const say=t=>`<button class="say" data-say="${esc(clean(t))}" aria-label="Nghe">${SPK}</button>`;

/* ---------- speech: recorded natural voice, fallback to browser voice ---------- */
let curA=null,voice=null;
const pickV=()=>{try{const v=speechSynthesis.getVoices();voice=v.find(x=>/en-GB/i.test(x.lang)&&/Natural|Online/i.test(x.name))||v.find(x=>/Google UK English Female/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang)&&/female|libby|sonia|hazel|kate|serena/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}catch(e){}};
try{pickV();speechSynthesis.onvoiceschanged=pickV}catch(e){}
function stopAll(){try{if(curA){curA.onended=null;curA.pause()}speechSynthesis.cancel()}catch(e){}}
function tts(t,done){try{const u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.lang='en-GB';u.rate=.85;u.onend=()=>done&&done();speechSynthesis.speak(u)}catch(e){done&&done()}}
function speak(text,done){stopAll();const t=clean(text),h=hsh(t);
 if(AUDS.has(h)){const a=new Audio('audio/'+h+'.mp3');curA=a;a.onended=()=>done&&done();a.play().catch(()=>tts(t,done));return}
 tts(t,done)}
window.G8_SAYS=()=>{const out=new Set();const add=x=>{const c=clean(x);if(c)out.add(c)};
 TOP.forEach(t=>{t.voc.forEach(v=>add(v[0]));t.notes.forEach(n=>n.say&&add(n.say))});
 ALL.forEach(t=>t.qs.forEach(q=>{add(q.q);if(q.t==='m'&&q.m)q.o.forEach(add)}));return [...out]};

/* ---------- state ---------- */
const KEY='pu-g8sci-ett1-v2';
let st=null;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!st.ans)st={tab:'home',zoom:150,ans:{},chk:{},rev:{},mode:'group',solo:'',roster:[],called:[],cur:'',tmin:40,fold:{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const DEF='Cục Dàng';
const live=()=>st.roster.filter(s=>!s.off);
const curName=()=>st.mode==='solo'?(st.solo||DEF):(st.cur||'');
let act=null;/* active label slot */

/* ---------- sound ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,t,d,v,type){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T0=c.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T0);g.gain.setValueAtTime(.0001,T0);g.gain.exponentialRampToValueAtTime(v,T0+.015);g.gain.exponentialRampToValueAtTime(.0001,T0+d);o.connect(g);g.connect(c.destination);o.start(T0);o.stop(T0+d+.05)}
const bell=(f,t,d=.6,v=.15)=>{tone(f,t,d,v);tone(f*2.76,t,d*.5,v*.2)};
const OWN={tap(){bell(1568,0,.25,.09)},pick(){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.08,.5,.12))},ok(){[1047,1319,1568,2093].forEach((f,i)=>bell(f,i*.07,.55,.13))},
 no(){bell(523,0,.35,.12);bell(415,.16,.5,.12);tone(196,.05,.4,.07,'triangle')},end(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>bell(f,i*.16,.7,.16))},
 win(){[[659,0],[659,.14],[659,.28],[659,.5],[659,.64],[659,.78],[659,1],[784,1.14],[523,1.28],[587,1.42],[659,1.56]].forEach(([f,t])=>bell(f,t,.45,.14))}};
function sfx(k){if(window.PU&&PU.sfx){PU.sfx(k);return}try{OWN[k]&&OWN[k]()}catch(e){}}
function confetti(n=40){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cols=['#D7263D','#1E7F4F','#F2B33D','#fff','#B51D31'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='cf';s.style.left=Math.random()*100+'vw';s.style.background=rnd(cols);s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.animationDelay=Math.random()*.3+'s';s.style.borderRadius=Math.random()>.5?'50%':'2px';document.body.appendChild(s);setTimeout(()=>s.remove(),2100)}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
const praise=ok=>{const N=curName()||'cả lớp';return ok?rnd([`Dữ vậy chòi ${N}!`,'Số một luôn!','Quá là vuýp!','Dữ z shaoooo!',`Quá đỉnh ${N}!`,`${N} số 1!`]):rnd([`Ê ê ê ${N}…`,'Rồi xong :)))','Huhuhu…',`Nào nào nào ${N}!`,'Rồi xong bó tay!'])};

/* ---------- questions: ids & scoring ---------- */
const Q={};
ALL.forEach(t=>t.qs.forEach((q,i)=>{q.id=t.id+i;q.top=t.id;q.k=i+1;Q[q.id]=q;
 q.items=q.t==='sel'?q.it.map((_,j)=>q.id+'_'+j):q.t==='l'?q.s.map((_,j)=>q.id+'_'+j):[q.id];
 if(q.t==='l'){const words=q.s.map(s=>s[2]).concat(q.x||[]);let seed=[...q.id].reduce((a,c)=>a+c.charCodeAt(0),7);q.bank=words.map(w=>({w,r:(seed=(seed*9301+49297)%233280)})).sort((a,b)=>a.r-b.r).map(x=>x.w)}}));
const norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
function itemOk(q,iid){const v=st.ans[iid],j=+String(iid).split('_')[1];
 if(q.t==='m')return v===q.a;
 if(q.t==='sel')return v!=null&&v!==''&&+v===q.it[j][1];
 if(q.t==='l')return v===q.s[j][2];
 if(q.t==='tick')return (v||[]).slice().sort().join(',')===q.a.slice().sort().join(',');
 if(q.t==='n'){const n=parseFloat(String(v||'').replace(',','.'));return !isNaN(n)&&Math.abs(n-q.a)<=q.tol}
 if(q.t==='t'){const s=norm(v);return !!s&&q.acc.some(ws=>ws.every(w=>s.includes(w)))}
 if(q.t==='o')return v===1;return false}
const answered=(q,iid)=>{const v=st.ans[iid];return q.t==='tick'?(v||[]).length>0:q.t==='o'?(v===1||v===0):v!=null&&v!==''};
function topScore(t){let d=0,n=0;t.qs.forEach(q=>q.items.forEach(i=>{n++;if(st.chk[q.id]&&itemOk(q,i))d++}));return{d,n}}
window.PU_GETSCORE=()=>{let dung=0,tong=0,chua=0;ALL.forEach(t=>t.qs.forEach(q=>q.items.forEach(i=>{tong++;if(itemOk(q,i))dung++;if(!answered(q,i))chua++})));
 const lop=st.mode==='group'&&st.roster.length?Object.fromEntries(st.roster.map(s=>[s.n,s.p])):null;return{dung,tong,chua,lop}};

/* ---------- figures ---------- */
const svg=(d,inner)=>{const D=G.D[d];return `<svg viewBox="${D.v}" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${D.g}${inner||''}</svg>`};
const vb=d=>G.D[d].v.split(' ').map(Number);
function figHTML(f){if(G.MOL[f])return `<div class="molbox">${G.MOL[f]}</div>`;if(G.D[f])return `<div class="dwrap">${svg(f)}</div>`;return ''}
function shownDiagram(d,labels,topic){/* labelled diagram for key notes, positions from the matching label question */
 const src=ALL.flatMap(t=>t.qs).find(q=>q.t==='l'&&q.d===d);const [,,W,H]=vb(d);
 const tags=labels&&src?labels.map((txt,j)=>{const s=src.s[j];return s?`<span class="slot show" style="left:${s[0]/W*100}%;top:${s[1]/H*100}%">${txt}</span>`:''}).join(''):'';
 return `<div class="dwrap">${svg(d)}${tags}</div>`}

/* ---------- render a question ---------- */
function qHTML(q){const c=st.chk[q.id];let body='';const fig=q.fig&&!q.hidefig?figHTML(q.fig):'';
 if(q.t==='m'){const showM=st.rev['m_'+q.id];body=`<div class="opts${q.o.length===2?' two':''}">${q.o.map((o,i)=>{let cl='opt';if(st.ans[q.id]===i)cl+=' sel';if(c){if(i===q.a)cl+=' ok';else if(st.ans[q.id]===i)cl+=' bad'}return `<button class="${cl}" data-mc="${q.id}" data-i="${i}"><span class="l"><b class="k">${'ABCD'[i]}</b><span>${o}</span></span>${showM&&q.m?`<span class="m">${q.m[i]}</span>`:''}</button>`}).join('')}</div>`}
 else if(q.t==='sel'){body=q.it.map((it,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];const cl=c?(itemOk(q,iid)?'okf':'badf'):'';return `<div class="sel-row"><div>${it[0]}</div><select data-sel="${iid}" class="${cl}"><option value="">— chọn —</option>${q.o.map((o,i)=>`<option value="${i}" ${v!=null&&v!==''&&+v===i?'selected':''}>${clean(o).replace(/ gives /g,' → ')}</option>`).join('')}</select></div>`}).join('')}
 else if(q.t==='l'){const [,,W,H]=vb(q.d);const used=new Set(q.items.map(i=>st.ans[i]).filter(Boolean));
  const slots=q.s.map((s,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];let cl='slot';if(act===iid)cl+=' act';if(v)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-slot="${iid}" style="left:${s[0]/W*100}%;top:${s[1]/H*100}%"><b>${j+1}</b>${v||'?'}</button>`}).join('');
  body=`<div class="labq"><div class="dwrap">${svg(q.d)}${slots}</div><div class="bank">${q.bank.map(w=>`<button class="chip${used.has(w)?' used':''}" data-chip="${q.id}" data-w="${esc(w)}">${w}</button>`).join('')}</div><p class="hint">Bấm một ô số trên hình, rồi bấm từ đúng trong khung. Bấm lại ô đã điền để xoá.</p></div>`}
 else if(q.t==='tick'){const v=st.ans[q.id]||[];body=`<div class="opts">${q.o.map((o,i)=>{const on=v.includes(i);let cl='tick'+(on?' sel':'');if(c){if(q.a.includes(i))cl+=' okf';else if(on)cl+=' badf'}return `<button class="${cl}" data-tick="${q.id}" data-i="${i}"><span class="bx">${on?'✓':''}</span><span>${o}</span></button>`}).join('')}</div>`}
 else if(q.t==='n'||q.t==='t'){const cl=c?(itemOk(q,q.id)?'okf':'badf'):'';body=`<div class="row"><input class="inp ${cl}" style="max-width:16em" data-inp="${q.id}" value="${esc(st.ans[q.id]||'')}" ${q.t==='n'?'inputmode="decimal"':''} placeholder="${q.t==='n'?'Số…':'Type your answer…'}" autocomplete="off">${q.u?`<b>${q.u}</b>`:''}</div>`}
 else if(q.t==='o')body=`<p class="pos">Các em vẽ ra giấy hoặc bảng ghi chú, cô bấm “Hiện đáp án” để so.</p>`;
 let fb='';
 if(c){if(q.t==='o'){const m=q.mhtml.split('+').map(k=>G.MOL[k]).join('');fb=`<div class="fb ${st.ans[q.id]===1?'good':st.ans[q.id]===0?'nope':'info'}">${st.ans[q.id]!=null?`<strong>${esc(c)}</strong>`:'<strong>Đáp án</strong>'}<div class="molrow">${m}</div><p>${q.x}</p>${st.ans[q.id]==null?`<div class="qa"><button class="btn" data-grade="${q.id}" data-v="1">Đạt</button><button class="btn red" data-grade="${q.id}" data-v="0">Chưa đạt</button></div>`:''}</div>`}
  else{const all=q.items.every(i=>itemOk(q,i));const nOk=q.items.filter(i=>itemOk(q,i)).length;
   let det='';if(q.t==='l')det=`<ul class="why">${q.s.map((s,j)=>`<li class="${itemOk(q,q.id+'_'+j)?'y':'n'}"><b>${j+1}. ${s[2]}</b> – ${s[3]}</li>`).join('')}</ul>`;
   fb=`<div class="fb ${all?'good':'nope'}"><strong>${esc(c)}</strong> ${q.items.length>1?`(${nOk}/${q.items.length} đúng)`:''} ${all||q.t==='l'?'':'<br>Đáp án: <b>'+keyText(q)+'</b>'}${det}<p>${q.e||q.x}</p></div>`}}
 const mean=q.t==='m'&&q.m?`<button class="btn gold" data-mean="${q.id}">${st.rev['m_'+q.id]?'Ẩn nghĩa':'Hiện nghĩa'}</button>`:'';
 const tag={m:'🔤 Choose',sel:'🔗 Match',l:'🏷️ Label',tick:'☑️ Tick',n:'🧮 Calculate',t:'✏️ Write',o:'✍️ Draw'}[q.t];
 const main=fig&&(q.t==='sel'||q.t==='m')?`<div class="split"><div>${fig}</div><div>${body}</div></div>`:fig+body;
 return `<div class="q" id="b-${q.id}"><div class="qt"><span class="qn">${q.n||q.k}</span><span class="tag">${tag}</span> ${q.q} ${q.p?`<span class="pts">(${q.p})</span>`:''} ${say(q.q)}</div>${main}
 <div class="qa"><button class="btn" data-chk="${q.id}">${q.t==='o'?'Hiện đáp án':'Check'}</button>${mean}<button class="btn ghost" data-redo="${q.id}">Làm lại</button></div>${fb}</div>`}
function keyText(q){if(q.t==='m')return 'ABCD'[q.a]+'. '+q.o[q.a];if(q.t==='sel')return q.it.map(it=>`${String(it[0]).replace(/<span class="at (\w)">\w<\/span>/g,'$1').replace(/<i class="bond"><\/i>/g,'–').replace(/<span class="arrow">➜<\/span>/g,'→').slice(0,60)} → ${q.o[it[1]]}`).join(' · ');if(q.t==='l')return q.s.map((s,j)=>`${j+1}. ${s[2]}`).join(' · ');if(q.t==='tick')return q.a.map(i=>q.o[i]).join(', ');if(q.t==='n')return q.a+' '+(q.u||'');if(q.t==='t')return q.m;return ''}
const reQ=id=>{const el=document.getElementById('b-'+id);if(!el)return;el.outerHTML=qHTML(Q[id]);tabs()};

/* ---------- pages ---------- */
const tabList=()=>[['home','🏠'],...TOP.map((t,i)=>[t.id,`${i+1}. ${t.n.split(/[,&]/)[0].trim()}`]),['test',`${TOP.length+1}. Practice Test`],['res',`${TOP.length+2}. Kết quả & Key`]];
function tabs(){$('#tabs').innerHTML=tabList().map(([id,l])=>{const t=ALL.find(x=>x.id===id);const sc=t?topScore(t):null;return `<button data-tab="${id}" class="${st.tab===id?'on':''}">${l}${sc?`<span class="cnt">${sc.d}/${sc.n}</span>`:''}</button>`}).join('')}
function home(){let D=0,N=0;ALL.forEach(t=>{const s=topScore(t);D+=s.d;N+=s.n});
 return `<div class="hero"><div><h1 class="title">Grade 8 Science · End-Term 1 Review</h1><p>Mở từng hộp quà để ôn từng bài: 📖 vocab có audio → 📝 key notes có hình → 🎯 practice (nhiều bài label!). Ôn xong thì làm 🧧 Practice Test giống đề thật.</p><p class="pos"><b>${D}/${N}</b> ý đã đúng · Chúc các con thi thật tốt! 🌼</p></div><div class="tree">🌼</div></div>
 <div class="gifts">${ALL.map((t,i)=>{const s=topScore(t);const pc=s.n?s.d/s.n:0;return `<button class="gift${t.id==='test'?' big':''}" data-tab="${t.id}"><span class="gi">${t.ic}</span><span class="gn">${t.id==='test'?'':i+1+'. '}${t.n}</span><span class="gv">${t.vn}</span><span class="bar"><i style="width:${pc*100}%"></i></span><span class="gs">${s.d}/${s.n} ⭐</span></button>`}).join('')}</div>`}
function vocabHTML(t){const f=st.fold[t.id];return `<div class="card"><div class="row" style="justify-content:space-between"><h2 class="sec">📖 Vocabulary · ${t.voc.length} words</h2><div class="row"><button class="btn gold" data-radio="${t.id}">${radio===t.id?'⏹ Dừng Radio':'📻 Radio'}</button><button class="btn ghost" data-fold="${t.id}">${f?'Mở rộng':'Thu gọn'}</button></div></div>
 ${f?'':t.voc.map((v,i)=>`<div class="vrow" id="v-${t.id}-${i}"><b class="pos">${i+1}</b><div><span class="w">${v[0]}</span> ${say(v[0])}</div><div><span class="pos">(${v[1]})</span> <span class="ipa">${v[2]}</span></div><div class="vn">${v[3]}</div></div>`).join('')}</div>`}
function noteHTML(n){let fig='';if(n.fig)fig=n.fig.show?shownDiagram(n.fig.d,n.fig.show):figHTML(n.fig.d);if(n.mols)fig=`<div class="molrow">${n.mols.map(k=>`<div>${G.MOL[k]}<span>${{water:'water H<sub>2</sub>O',co2:'carbon dioxide CO<sub>2</sub>',methane:'methane CH<sub>4</sub>',ammonia:'ammonia NH<sub>3</sub>'}[k]}</span></div>`).join('')}</div>`;
 return `<div class="card note"><h3>${n.h} ${n.say?say(n.say):''}</h3>${fig}${n.big?`<p class="bigline">${n.big}</p>`:''}${n.html||''}${n.p?`<p>${n.p}</p>`:''}</div>`}
function topicHTML(t){const i=ALL.indexOf(t),nx=ALL[i+1];
 const tools=`<div class="row" style="margin:.3em 0 .8em"><button class="btn" data-chkall="${t.id}">Check cả phần</button><button class="btn ghost" data-redoall="${t.id}">Làm lại phần này</button></div>`;
 const head=`<div class="thead"><span class="ticon">${t.ic}</span><div><h1 class="title">${t.id==='test'?'':i+1+'. '}${t.n}</h1><p class="lead">${t.vn}</p></div></div>`;
 if(t.id==='test')return head+`<div class="jump">${t.qs.map(q=>`<a href="#b-${q.id}">${q.n}</a>`).join('')}</div>`+tools+t.qs.map(qHTML).join('')+`<div class="next"><button class="btn red" data-tab="res">Xem kết quả & key →</button></div>`;
 return head+`<div class="jump"><a href="#voc-${t.id}">📖 Vocab</a><a href="#notes-${t.id}">📝 Key notes</a><a href="#prac-${t.id}">🎯 Practice</a></div>
 <div id="voc-${t.id}">${vocabHTML(t)}</div><h2 class="sec" id="notes-${t.id}">📝 Key notes</h2><div class="notes">${t.notes.map(noteHTML).join('')}</div>
 <h2 class="sec" id="prac-${t.id}">🎯 Practice · ${t.qs.length} câu</h2>${tools}${t.qs.map(qHTML).join('')}<div class="next"><button class="btn red" data-tab="${nx.id}">Tiếp theo: ${nx.n} →</button></div>`}
function resHTML(){let D=0,N=0;const rows=ALL.map(t=>{const s=topScore(t);D+=s.d;N+=s.n;return `<tr><td>${t.ic} ${t.n}</td><td style="width:38%"><div class="bar"><i style="width:${s.n?s.d/s.n*100:0}%"></i></div></td><td style="text-align:right;white-space:nowrap"><b>${s.d}</b>/${s.n}</td></tr>`}).join('');const pc=N?Math.round(D/N*100):0;
 return `<h1 class="title">Kết quả & Key đáp án</h1><div class="card"><div class="row"><span class="big">${pc}%</span><div><b>${D}/${N} ý đúng</b> (tính các câu đã Check)<br><span class="pos">${pc>=85?'Sẵn sàng đi thi rồi! 🌼':pc>=60?'Khá lắm, ôn lại phần còn sai nha.':'Ôn thêm key notes rồi làm lại nhé.'}</span></div></div></div><div class="card"><table>${rows}</table></div>
 <div class="row"><button class="btn gold" id="cele">🎉 Ăn mừng</button><button class="btn ghost" id="wipe">Xoá toàn bộ bài làm</button></div>
 <h2 class="sec">🔑 Key chi tiết · Practice Test</h2>${TEST.qs.map(q=>`<div class="card"><b class="qn">${q.n}</b> ${q.t==='o'?`<div class="molrow">${q.mhtml.split('+').map(k=>G.MOL[k]).join('')}</div>`:'<b>'+keyText(q)+'</b>'}<p style="margin:.3em 0 0">${q.e||q.x}</p></div>`).join('')}
 <h2 class="sec">🔑 Key · Practice từng bài</h2>${TOP.map((t,i)=>`<details class="card"><summary><b>${i+1}. ${t.n}</b></summary>${t.qs.map(q=>`<p><b>${q.k}.</b> ${q.t==='o'?'':keyText(q)}</p>`).join('')}</details>`).join('')}`}
const view=$('#view');
function render(){tabs();view.style.fontSize=(16*st.zoom/100)+'px';$('#zv').textContent=st.zoom+'%';
 if(st.tab==='home')view.innerHTML=home();else if(st.tab==='res')view.innerHTML=resHTML();else view.innerHTML=topicHTML(ALL.find(t=>t.id===st.tab)||TOP[0])}

/* ---------- events ---------- */
function check(id,silent){const q=Q[id];
 if(q.t==='o'){st.chk[id]=' ';save();if(!silent){sfx('tap');reQ(id)}return null}
 if(!q.items.some(i=>answered(q,i))){if(!silent){sfx('no');toast('Chưa làm câu này nè!')}return null}
 const ok=q.items.every(i=>itemOk(q,i));st.chk[id]=praise(ok);save();if(q.t==='l')act=null;
 if(!silent){sfx(ok?'ok':'no');if(ok)confetti();reQ(id)}return ok}
function nextEmpty(q,after){const L=q.items;const st0=after?L.indexOf(after)+1:0;for(let k=0;k<L.length;k++){const i=L[(st0+k)%L.length];if(!st.ans[i])return i}return null}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.say!=null){speak(d.say);return}
 if(d.tab){st.tab=d.tab;act=null;save();stopRadio();render();scrollTo({top:0});return}
 if(d.close!=null){b.closest('.ov').classList.remove('on');return}
 if(d.mc){const q=Q[d.mc];if(st.chk[q.id])return;st.ans[q.id]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.tick){if(st.chk[d.tick])return;const v=st.ans[d.tick]||[],i=+d.i;st.ans[d.tick]=v.includes(i)?v.filter(x=>x!==i):v.concat(i);sfx('tap');save();reQ(d.tick);return}
 if(d.slot){const iid=d.slot,qid=iid.split('_')[0];if(st.chk[qid])return;if(st.ans[iid]&&act===iid){delete st.ans[iid]}act=iid;sfx('tap');save();reQ(qid);return}
 if(d.chip){const q=Q[d.chip];if(st.chk[q.id])return;const w=d.w;const target=act&&act.startsWith(q.id+'_')?act:nextEmpty(q);if(!target){toast('Bấm vào ô số trên hình trước nha!');return}
  q.items.forEach(i=>{if(st.ans[i]===w)delete st.ans[i]});st.ans[target]=w;act=nextEmpty(q,target);sfx('pick');speak(w);save();reQ(q.id);return}
 if(d.chk){check(d.chk);return}
 if(d.redo){const q=Q[d.redo];delete st.chk[q.id];q.items.forEach(i=>delete st.ans[i]);act=null;sfx('tap');save();reQ(q.id);return}
 if(d.grade){const ok=d.v==='1';st.ans[d.grade]=ok?1:0;st.chk[d.grade]=praise(ok);sfx(ok?'ok':'no');if(ok)confetti();save();reQ(d.grade);return}
 if(d.mean){const k='m_'+d.mean;st.rev[k]=!st.rev[k];save();if(st.rev[k]){sfx('pick');readOpts(Q[d.mean].o)}reQ(d.mean);return}
 if(d.chkall){const t=ALL.find(x=>x.id===d.chkall);let r=0,n=0;t.qs.forEach(q=>{if(q.t==='o')return;const ok=check(q.id,true);if(ok!=null){n++;if(ok)r++}});
  if(n&&r/n>=.7){sfx('win');confetti(90)}else sfx(n?'no':'tap');toast(`${r}/${n} câu đúng hoàn toàn`);render();return}
 if(d.redoall){ALL.find(x=>x.id===d.redoall).qs.forEach(q=>{delete st.chk[q.id];q.items.forEach(i=>delete st.ans[i])});act=null;sfx('tap');save();render();return}
 if(d.fold){st.fold[d.fold]=!st.fold[d.fold];save();render();return}
 if(d.radio){radio===d.radio?stopRadio():startRadio(d.radio);return}
 if(b.id==='cele'){sfx('win');confetti(120);return}
 if(b.id==='wipe'){if(b.dataset.sure){st.ans={};st.chk={};st.rev={};save();render()}else{b.dataset.sure=1;b.textContent='Bấm lần nữa để xoá';b.className='btn red'}return}
});
function readOpts(o){let i=0;const go=()=>{if(i<o.length)speak(o[i++],()=>setTimeout(go,350))};go()}
view.addEventListener('change',e=>{const t=e.target;if(t.dataset.sel){const iid=t.dataset.sel,qid=iid.split('_')[0];delete st.chk[qid];st.ans[iid]=t.value;sfx('tap');save();reQ(qid)}});
view.addEventListener('input',e=>{const t=e.target;if(t.dataset.inp){st.ans[t.dataset.inp]=t.value;save()}});
view.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.inp){e.preventDefault();check(e.target.dataset.inp)}});

/* radio: read the vocab list of one topic */
let radio=null,ri=0;
function startRadio(id){stopRadio();radio=id;ri=0;st.fold[id]=false;render();step()}
function step(){document.querySelectorAll('.vrow.play').forEach(x=>x.classList.remove('play'));const t=TOP.find(x=>x.id===radio);if(!t||ri>=t.voc.length){stopRadio();return}
 const el=document.getElementById(`v-${t.id}-${ri}`);if(el){el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'})}speak(t.voc[ri][0],()=>{ri++;setTimeout(step,800)})}
function stopRadio(){if(!radio)return;radio=null;stopAll();document.querySelectorAll('.vrow.play').forEach(x=>x.classList.remove('play'));document.querySelectorAll('[data-radio]').forEach(b=>b.textContent='📻 Radio')}

/* zoom */
$('#zm').onclick=()=>{st.zoom=Math.max(100,st.zoom-10);save();render()};
$('#zp').onclick=()=>{st.zoom=Math.min(210,st.zoom+10);save();render()};

/* class board */
function board(){$('#modeSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===st.mode));const B=$('#boardBody');
 if(st.mode==='solo'){B.innerHTML=`<p>Tên học sinh (bỏ trống = “${DEF}”):</p><input class="inp" id="soloName" value="${esc(st.solo)}" placeholder="${DEF}">`;return}
 const rk=st.roster.slice().sort((a,b)=>b.p-a.p);
 B.innerHTML=`${st.roster.length?'':'<p class="pos">Chưa có danh sách. Thêm tên bên dưới nhé.</p>'}${st.roster.map((s,i)=>`<div class="st ${s.off?'off':''}"><b>${rk.indexOf(s)<3&&s.p>0?['🥇','🥈','🥉'][rk.indexOf(s)]+' ':''}${esc(s.n)}</b><button data-pt="${i}" data-v="-1">−</button><span class="pt">${s.p}</span><button data-pt="${i}" data-v="1">+</button><button data-off="${i}">${s.off?'Có mặt':'Vắng'}</button><button data-ren="${i}">✏️</button><button data-del="${i}">✕</button></div>`).join('')}
 <div class="row" style="margin-top:.6em"><input class="inp" id="addName" placeholder="Thêm tên (nhiều tên: cách nhau dấu phẩy)" style="flex:1"><button class="btn" id="addBtn">Thêm</button></div>`}
$('#bBoard').onclick=()=>{board();$('#ovBoard').classList.add('on')};
$('#modeSeg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.mode=b.dataset.m;save();board();head()};
$('#ovBoard').addEventListener('input',e=>{if(e.target.id==='soloName'){st.solo=e.target.value.trim();save();head()}});
$('#ovBoard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.pt!=null){const s=st.roster[+d.pt];s.p+=+d.v;sfx(+d.v>0?'ok':'no');if(+d.v>0)confetti(25)}
 else if(d.off!=null){const s=st.roster[+d.off];s.off=!s.off}
 else if(d.del!=null){st.roster.splice(+d.del,1)}
 else if(d.ren!=null){const row=b.closest('.st');const s=st.roster[+d.ren];row.querySelector('b').innerHTML=`<input class="inp" value="${esc(s.n)}" data-renin="${d.ren}">`;row.querySelector('input').focus();return}
 else if(b.id==='addBtn'){$('#addName').value.split(/[,\n]/).map(x=>x.trim()).filter(Boolean).forEach(n=>{if(!st.roster.some(s=>s.n===n))st.roster.push({n,p:0,off:false})});sfx('pick')}
 else if(b.id==='ptZero'){st.roster.forEach(s=>s.p=0)}else return;
 save();board();head()});
$('#ovBoard').addEventListener('change',e=>{const t=e.target;if(t.dataset.renin!=null){const v=t.value.trim();if(v)st.roster[+t.dataset.renin].n=v;save();board()}});
$('#ovBoard').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='addName')$('#addBtn').click()});

/* random (fair rotation) + pick */
function showName(n){const el=$('#drop');el.textContent='🧧 '+n;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');sfx('pick');confetti(30);clearTimeout(showName.t);showName.t=setTimeout(()=>el.classList.remove('on'),1900);st.cur=n;save();head()}
$('#bRand').onclick=()=>{if(st.mode==='solo'){showName(st.solo||DEF);return}const L=live().map(s=>s.n);if(!L.length){toast('Thêm danh sách lớp trước nha!');board();$('#ovBoard').classList.add('on');return}
 let pool=L.filter(n=>!st.called.includes(n));if(!pool.length){st.called=[];pool=L}const n=rnd(pool);st.called.push(n);
 let k=0;const el=$('#drop');const spin=()=>{el.textContent='🧧 '+rnd(L);el.classList.add('on');sfx('tap');if(++k<8)setTimeout(spin,80+k*12);else showName(n)};spin()};
$('#bPick').onclick=()=>{const L=st.mode==='solo'?[st.solo||DEF]:live().map(s=>s.n);$('#pickList').innerHTML=L.length?L.map(n=>`<button class="btn ghost" data-pk="${esc(n)}">${esc(n)}</button>`).join(''):'<p>Chưa có danh sách lớp.</p>';$('#ovPick').classList.add('on')};
$('#pickList').onclick=e=>{const b=e.target.closest('[data-pk]');if(!b)return;$('#ovPick').classList.remove('on');showName(b.dataset.pk)};
function head(){$('#bClass').textContent=st.mode==='solo'?'Lớp 8 · '+(st.solo||DEF):'Lớp 8'+(st.cur?' · đang gọi: '+st.cur:'')}
$('#bClass').onclick=()=>$('#bBoard').click();

/* timer: runs only when the teacher presses Start */
let tLeft=st.tmin*60,tRun=null;
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const tShow=()=>{$('#timer').textContent=fmt(tLeft);$('#tBig').textContent=fmt(tLeft);$('#tGo').textContent=tRun?'Tạm dừng':'Bắt đầu'};
$('#bTimer').onclick=()=>{tShow();$('#ovTimer').classList.add('on')};
$('#ovTimer').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b)return;st.tmin=Math.max(1,st.tmin+ +b.dataset.tm);if(!tRun)tLeft=st.tmin*60;save();tShow()});
$('#tGo').onclick=()=>{if(tRun){clearInterval(tRun);tRun=null}else{tRun=setInterval(()=>{tLeft--;if(tLeft<=0){tLeft=0;clearInterval(tRun);tRun=null;sfx('end');toast('⏰ Hết giờ rồi!')}tShow()},1000);sfx('tap')}tShow()};
$('#tReset').onclick=()=>{clearInterval(tRun);tRun=null;tLeft=st.tmin*60;tShow()};
document.querySelectorAll('.ov').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('on')}));

/* decoration */
$('#lights').innerHTML=Array.from({length:28},(_,i)=>`<i style="background:${['#F2B33D','#1E7F4F','#fff','#F2B33D'][i%4]};animation-delay:${(i%5)*.3}s"></i>`).join('');
const snowT=setInterval(()=>{if(window.PU){clearInterval(snowT);return}if(document.hidden)return;const s=document.createElement('span');s.className='snow';s.innerHTML='<svg class="tt-e" aria-hidden="true"><use href="#tt-mai"/></svg>';s.style.left=Math.random()*100+'vw';s.style.fontSize=(8+Math.random()*10)+'px';s.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),13500)},900);

/* bridge with Ms.Pu Classroom web kit */
document.addEventListener('pu:ready',e=>{const d=e.detail||{};
 if(d.mode==='solo'){st.mode='solo';st.solo=d.name||DEF}
 else{st.mode='group';const old=Object.fromEntries(st.roster.map(s=>[s.n,s]));st.roster=(d.roster||[]).map(n=>old[n]||{n,p:0,off:false});st.called=st.called.filter(n=>(d.roster||[]).includes(n))}
 $('#modeSeg').style.display='none';document.querySelectorAll('.snow').forEach(x=>x.remove());save();head()});

head();render();
}
