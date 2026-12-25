/* Introduction to Reproduction · app (khung từ bài G8 Science Review, thêm matching / điền từ / phân loại / hình động / 3D) */
{
const G=window.RP,TOP=G.TOPICS,TEST=G.TEST,ALL=[...TOP,TEST];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const L4='ABCDEFGHIJ';

/* ---------- vocabulary dictionary & [[word|key]] markup ---------- */
const VD={};TOP.forEach(t=>t.voc.forEach(v=>{VD[v[0].toLowerCase()]=v}));(G.GL||[]).forEach(v=>{const k=v[0].toLowerCase();if(!VD[k])VD[k]=v});
const FN=G.FN||{},VI=G.VI||{},VIC=G.VIC||{},VIQ=G.VIQ||{},VIZ=G.VIZ||{},VIR=G.VIR||[];
const viB=(t,tag)=>t?`<${tag||'div'} class="vi">🇻🇳 ${t}</${tag||'div'}>`:'';
const vw=html=>String(html||'').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,a,b)=>{const k=(b||a).toLowerCase();return VD[k]?`<span class="vw" data-vw="${esc(k)}">${a}</span>`:`<u>${a}</u>`});
const plain=h=>String(h||'').replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g,'$1').replace(/<li>/g,'. ').replace(/<\/(p|div|h3|td|tr)>/g,'. ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'and').replace(/&nbsp;/g,' ');

/* text → what is spoken (also the key of the recorded audio) */
function clean(s){return plain(s)
 .replace(/\s*\((HCl|NaOH|NaCl)\)/g,'').replace(/CO₂/g,'carbon dioxide').replace(/H₂O/g,'water').replace(/H⁺/g,'H plus').replace(/OH⁻/g,'O H minus')
 .replace(/[\u{1F000}-\u{1FFFF}☀-➿⬀-⯿️‍]/gu,' ').replace(/→|➜/g,' gives ').replace(/ \+ /g,' plus ').replace(/ = /g,' equals ').replace(/ × /g,' and ')
 .replace(/\be\.g\./g,'for example').replace(/…/g,' blank ').replace(/_{2,}/g,' blank ').replace(/ \? /g,' what ').replace(/[“”"]/g,'').replace(/[‘’]/g,"'").replace(/ – | — /g,', ').replace(/·/g,',')
 .replace(/(\.\s*){2,}/g,'. ').replace(/^\s*[.,]\s*/,'').replace(/\s+([.,?!:;])/g,'$1').replace(/\s+/g,' ').trim()}
const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
const AUDS=new Set(window.RP_AUDIO||[]);
const say=t=>{const c=clean(t);return c?`<button class="say" data-say="${esc(c)}" aria-label="Nghe">${SPK}</button>`:''};

/* ---------- speech: recorded natural voice, fallback to browser voice ---------- */
let curA=null,voice=null;
const pickV=()=>{try{const v=speechSynthesis.getVoices();voice=v.find(x=>/en-GB/i.test(x.lang)&&/Natural|Online/i.test(x.name))||v.find(x=>/Google UK English Female/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}catch(e){}};
try{pickV();speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}
let spPaused=false;
function spUI(on){const b=document.getElementById('spBtn');if(!b)return;b.classList.toggle('on',!!on);b.innerHTML=spPaused?'▶ Đọc tiếp':'⏸ Tạm dừng đọc'}
function stopAll(){spPaused=false;spUI(false);try{if(curA){curA.onended=null;curA.pause()}speechSynthesis.cancel()}catch(e){}}
function pauseSpeech(){spPaused=true;try{if(curA&&!curA.ended)curA.pause();else speechSynthesis.pause()}catch(e){}spUI(true)}
function resumeSpeech(){spPaused=false;try{if(curA&&!curA.ended)curA.play().catch(()=>{});else speechSynthesis.resume()}catch(e){}spUI(true)}
function tts(t,done){try{curA=null;const u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.lang='en-GB';u.rate=.85;u.onend=()=>{spUI(!!playing);done&&done()};speechSynthesis.speak(u);spUI(true)}catch(e){done&&done()}}
function speak(text,done){stopAll();const t=clean(text),h=hsh(t);if(!t){done&&done();return}
 if(AUDS.has(h)){const B=window.RP_AUDB;const a=new Audio(B&&B[h]?'data:audio/mpeg;base64,'+B[h]:'audio/'+h+'.mp3');curA=a;a.onended=()=>{spUI(!!playing);done&&done()};a.play().then(()=>spUI(true)).catch(()=>tts(t,done));return}
 tts(t,done)}

/* ---------- state ---------- */
const KEY='pu-sci7-repro-v1';
let st=null;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!st.ans)st={tab:'home',zoom:150,ans:{},chk:{},rev:{},mode:'group',solo:'',roster:[],called:[],cur:'',tmin:40,fold:{}};
if(st.bi==null)st.bi=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const DEF='Cục Dàng';
const live=()=>st.roster.filter(s=>!s.off);
const curName=()=>st.mode==='solo'?(st.solo||DEF):(st.cur||'');
let act=null;/* active slot (label / blank / match row) */

/* ---------- sound ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,t,d,v,type){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T0=c.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T0);g.gain.setValueAtTime(.0001,T0);g.gain.exponentialRampToValueAtTime(v,T0+.015);g.gain.exponentialRampToValueAtTime(.0001,T0+d);o.connect(g);g.connect(c.destination);o.start(T0);o.stop(T0+d+.05)}
const bell=(f,t,d=.6,v=.15)=>{tone(f,t,d,v);tone(f*2.76,t,d*.5,v*.2)};
const OWN={tap(){bell(1568,0,.25,.09)},pick(){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.08,.5,.12))},ok(){[1047,1319,1568,2093].forEach((f,i)=>bell(f,i*.07,.55,.13))},
 no(){bell(523,0,.35,.12);bell(415,.16,.5,.12);tone(196,.05,.4,.07,'triangle')},end(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>bell(f,i*.16,.7,.16))},
 win(){[[659,0],[659,.14],[659,.28],[659,.5],[659,.64],[659,.78],[659,1],[784,1.14],[523,1.28],[587,1.42],[659,1.56]].forEach(([f,t])=>bell(f,t,.45,.14))}};
function sfx(k){if(window.PU&&PU.sfx){PU.sfx(k);return}try{OWN[k]&&OWN[k]()}catch(e){}}
function confetti(n=40){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cols=['#c8161d','#2f7a34','#e39a00','#fff','#f4896a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='cf';s.style.left=Math.random()*100+'vw';s.style.background=rnd(cols);s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.animationDelay=Math.random()*.3+'s';s.style.borderRadius=Math.random()>.5?'50%':'2px';document.body.appendChild(s);setTimeout(()=>s.remove(),2100)}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
const praise=ok=>{const N=curName()||'cả lớp';return ok?rnd([`Dữ vậy chòi ${N}!`,'Số một luôn!','Quá là vuýp!','Dữ z shaoooo!',`Quá đỉnh ${N}!`,`${N} số 1!`]):rnd([`Ê ê ê ${N}…`,'Rồi xong :)))','Huhuhu…',`Nào nào nào ${N}!`,'Rồi xong bó tay!'])};

/* ---------- questions: ids & scoring ---------- */
const Q={};let seed0=7;
const shuf=(arr,id)=>{let s=[...id].reduce((a,c)=>a+c.charCodeAt(0),seed0);return arr.map(w=>({w,r:(s=(s*9301+49297)%233280)})).sort((a,b)=>a.r-b.r).map(x=>x.w)};
ALL.forEach(t=>t.qs.forEach((q,i)=>{q.id=t.id+i;q.top=t.id;q.k=i+1;Q[q.id]=q;
 if(q.t==='l')q.keys=q.s.map(s=>s[2]);
 if(q.t==='cz'){q.keys=[];q.txt.replace(/\{\{([^}]+)\}\}/g,(m,w)=>{q.keys.push(w);return m})}
 const v=(G.QV||{})[q.id];if(v){if(!q.qv)q.qv=v.qv;if(!q.ov)q.ov=v.ov;if(!q.ovl)q.ovl=v.ovl}
 if(q.t==='mt'&&q.R.every(r=>/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáàãéèíìóòõúùý]/i.test(r)))q.vnm=true;
 const n=q.t==='l'||q.t==='cz'?q.keys.length:q.t==='mt'?q.L.length:q.t==='cat'||q.t==='ord'?q.it.length:1;
 if(q.t==='ord')q.sh=shuf(q.it.map((x,j)=>j),q.id+'o');
 q.items=n>1||['l','cz','mt','cat','ord'].includes(q.t)?Array.from({length:n},(_,j)=>q.id+'_'+j):[q.id];
 if(q.keys)q.bank=shuf(q.keys.concat(q.x||[]),q.id)}));
const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const jx=iid=>+String(iid).split('_')[1];
function itemOk(q,iid){const v=st.ans[iid],j=jx(iid);
 if(q.t==='m')return v===q.a;
 if(q.t==='l'||q.t==='cz')return v===q.keys[j];
 if(q.t==='mt')return v===q.a[j];
 if(q.t==='cat')return v===q.it[j][1];
 if(q.t==='ord')return v===j+1;
 if(q.t==='tick')return (v||[]).slice().sort().join(',')===q.a.slice().sort().join(',');
 if(q.t==='n'){const n=parseFloat(String(v||'').replace(',','.'));return !isNaN(n)&&Math.abs(n-q.a)<=q.tol}
 if(q.t==='t'){if(st.ans[q.id+'#ok'])return true;const s=norm(v);return !!s&&q.acc.some(ws=>ws.every(w=>s.includes(w)))}
 return false}
const answered=(q,iid)=>{const v=st.ans[iid];return q.t==='tick'?(v||[]).length>0:v!=null&&v!==''};
function topScore(t){let d=0,n=0;t.qs.forEach(q=>q.items.forEach(i=>{n++;if(st.chk[q.id]&&itemOk(q,i))d++}));return{d,n}}
window.PU_GETSCORE=()=>{let dung=0,tong=0,chua=0;ALL.forEach(t=>t.qs.forEach(q=>q.items.forEach(i=>{tong++;if(itemOk(q,i))dung++;if(!answered(q,i))chua++})));
 const lop=st.mode==='group'&&st.roster.length?Object.fromEntries(st.roster.map(s=>[s.n,s.p])):null;return{dung,tong,chua,lop}};

/* ---------- figures ---------- */
const svg=d=>{const D=G.D[d];return `<svg viewBox="${D.v}" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${D.g}</svg>`};
const vb=d=>G.D[d].v.split(' ').map(Number);
const showTags=(d,upto,lk)=>{const L=G.LB[d];if(!L)return '';const [,,W,H]=vb(d);return L.map((s,j)=>{const k=lk?lk[j]:j;return `<span class="slot show${upto!=null&&k>upto?' hid':''}" data-lk="${k}" style="left:${s[0]/W*100}%;top:${s[1]/H*100}%">${s[2]}</span>`}).join('')};

/* ---------- render a question ---------- */
function slotBtn(q,j,extra){const iid=q.id+'_'+j,v=st.ans[iid],c=st.chk[q.id];let cl='slot';if(act===iid)cl+=' act';if(v)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-slot="${iid}" ${extra||''}><b>${j+1}</b>${v?esc(v):'?'}</button>`}
function bankHTML(q){const used=new Set(q.items.map(i=>st.ans[i]).filter(Boolean));return `<div class="bank">${q.bank.map(w=>`<button class="chip${used.has(w)?' used':''}" data-chip="${q.id}" data-w="${esc(w)}">${esc(w)}${st.rev['v_'+q.id]&&VNx(w)?`<small class="vi2">${VNx(w)}</small>`:''}</button>`).join('')}</div>`}
const VNx=w=>{const v=VD[String(w).toLowerCase()];return v?v[3]:''};
function qHTML(q){const c=st.chk[q.id];let body='';const sv=!!st.rev['v_'+q.id];const vs=t=>sv&&t?`<small class="vi">🇻🇳 ${t}</small>`:'';
 if(q.t==='m'){const showM=st.rev['m_'+q.id];body=`<div class="opts${q.o.length===2?' tf':''}">${q.o.map((o,i)=>{let cl='opt';if(st.ans[q.id]===i)cl+=' sel';if(c){if(i===q.a)cl+=' ok';else if(st.ans[q.id]===i)cl+=' bad'}return `<button class="${cl}" data-mc="${q.id}" data-i="${i}"><span class="l"><b class="k">${L4[i]}</b><span>${o}</span></span>${(showM||sv)&&q.m?`<span class="m">${q.m[i]}</span>`:''}</button>`}).join('')}</div>`}
 else if(q.t==='l'){const [,,W,H]=vb(q.d);
  body=`<div class="labq"><div class="dwrap">${svg(q.d)}${q.s.map((s,j)=>slotBtn(q,j,`style="left:${s[0]/W*100}%;top:${s[1]/H*100}%"`)).join('')}</div>${bankHTML(q)}<p class="hint">Bấm một ô số trên hình, rồi bấm từ đúng trong khung. Bấm lại ô đã điền để xoá.</p></div>`}
 else if(q.t==='cz'){let j=-1;const txt=q.txt.replace(/\{\{[^}]+\}\}/g,()=>{j++;return slotBtn(q,j,'data-inl="1"').replace('class="slot','class="slot inl')});
  body=`<div class="czwrap"><p class="cz">${txt}</p>${VIZ[q.id]&&st.rev['z_'+q.id]?viB(VIZ[q.id],'p'):''}${bankHTML(q)}<p class="hint">Bấm ô trống rồi bấm từ trong khung (hoặc bấm từ là tự điền vào ô trống kế tiếp).</p></div>`}
 else if(q.t==='mt'){body=`<div class="mt"><div class="mtl">${q.L.map((l,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];let cl='mrow';if(act===iid)cl+=' act';if(v!=null)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-mrow="${iid}"><b class="mn">${j+1}</b><span>${vw(l)}${q.vnm?'':vs(VNx(l))}</span><b class="ml">${v!=null?L4[v]:'?'}</b></button>`}).join('')}</div>
  <div class="mtr">${q.R.map((r,i)=>{const used=q.items.some(x=>st.ans[x]===i);return `<button class="mdef${used?' used':''}" data-mdef="${q.id}" data-i="${i}"><b class="k">${L4[i]}</b><span>${vw(r)}${VIQ[q.id]?viB(VIQ[q.id][i],'small'):''}</span></button>`}).join('')}</div></div><p class="hint">Bấm một dòng bên trái, rồi bấm định nghĩa đúng bên phải.</p>`}
 else if(q.t==='cat'){body=`<div class="cat">${q.it.map((it,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];const cl=c?(itemOk(q,iid)?' okf':' badf'):'';return `<div class="crow${cl}"><span class="ct"><b>${j+1}.</b> ${vw(it[0])}${vs(q.ov&&q.ov[j])}</span><span class="cb">${q.o.map((o,i)=>`<button class="cbtn c${i%3}${v===i?' on':''}" data-cat="${iid}" data-i="${i}">${o}${sv&&q.ovl?`<small class="vi2">${q.ovl[i]}</small>`:''}</button>`).join('')}</span></div>`}).join('')}</div>`}
 else if(q.t==='tick'){const v=st.ans[q.id]||[];body=`<div class="opts">${q.o.map((o,i)=>{const on=v.includes(i);let cl='tick'+(on?' sel':'');if(c){if(q.a.includes(i))cl+=' okf';else if(on)cl+=' badf'}return `<button class="${cl}" data-tick="${q.id}" data-i="${i}"><span class="bx">${on?'✓':''}</span><span>${vw(o)}${vs(q.ov&&q.ov[i])}</span></button>`}).join('')}</div>`}
 else if(q.t==='ord'){body=`<div class="ord">${q.sh.map(j=>{const iid=q.id+'_'+j,v=st.ans[iid];let cl='orow';if(v!=null)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-ord="${iid}"><b class="on">${v!=null?v:'?'}</b><span>${vw(q.it[j])} ${vs(q.ov&&q.ov[j])}</span></button>`}).join('')}</div><p class="hint">Bấm lần lượt từng câu theo thứ tự 1, 2, 3… Bấm lại một câu để bỏ số.</p>`}
 else if(q.t==='n'||q.t==='t'){const cl=c?(itemOk(q,q.id)?'okf':'badf'):'';body=q.t==='t'?`<textarea class="inp ${cl}" rows="2" data-inp="${q.id}" placeholder="Type your answer…">${esc(st.ans[q.id]||'')}</textarea>`:`<div class="row"><input class="inp ${cl}" style="max-width:10em" data-inp="${q.id}" value="${esc(st.ans[q.id]||'')}" inputmode="decimal" placeholder="Số…" autocomplete="off">${q.u?`<b>${q.u}</b>`:''}</div>`}
 let fb='';
 if(c){const all=q.items.every(i=>itemOk(q,i));const nOk=q.items.filter(i=>itemOk(q,i)).length;
  let det='';if(q.t==='l')det=`<ul class="why">${q.s.map((s,j)=>`<li class="${itemOk(q,q.id+'_'+j)?'y':'n'}"><b>${j+1}. ${s[2]}</b> – ${s[3]}</li>`).join('')}</ul>`;
  fb=`<div class="fb ${all?'good':'nope'}"><strong>${esc(c)}</strong> ${q.items.length>1?`(${nOk}/${q.items.length} đúng)`:''} ${all||q.t==='l'?'':'<br>Đáp án: <b>'+keyText(q)+'</b>'}${det}<p>${q.t==='t'?'<b>Gợi ý đáp án:</b> '+q.m+'<br>':''}${q.e||''}</p>${q.t==='t'&&!all?`<div class="qa"><button class="btn" data-grade="${q.id}">Cô chấm: Đạt ✓</button></div>`:''}</div>`}
 const zh=q.t==='cz'&&VIZ[q.id]?`<button class="btn ghost" data-zh="${q.id}">${st.rev['z_'+q.id]?'Ẩn tiếng Việt':'🇻🇳 Gợi ý tiếng Việt'}</button>`:'';
 const mean=q.t==='m'&&q.m?`<button class="btn gold" data-mean="${q.id}">${st.rev['m_'+q.id]?'Ẩn nghĩa':'Hiện nghĩa & nghe'}</button>`:'';
 const tag={m:'🔤 Choose',l:'🏷️ Label',cz:'🧩 Fill in',mt:'🔗 Match',cat:'🗂️ Sort',tick:'☑️ Tick',n:'🧮 Number',t:'✏️ Write',ord:'🔢 Order'}[q.t];
 const vnb=`<button class="btn ghost" data-qvn="${q.id}">${sv?'Ẩn nghĩa TV':'🇻🇳 Nghĩa tiếng Việt'}</button>`;
 return `<div class="q" id="b-${q.id}"><div class="qt"><span class="qn">${q.n||q.k}</span><span class="tag">${tag}</span> ${vw(q.q)} ${say(q.q)}${sv&&q.qv?`<span class="vi">🇻🇳 ${q.qv}</span>`:''}</div>${q.pic&&G.PICF?`<img class="qpic" src="${G.PICF(q.pic)}" alt="">`:''}${body}
 <div class="qa"><button class="btn" data-chk="${q.id}">Check</button>${mean}${zh}${vnb}<button class="btn ghost" data-redo="${q.id}">Làm lại</button></div>${fb}</div>`}
function keyText(q){if(q.t==='m')return L4[q.a]+'. '+q.o[q.a];if(q.t==='l'||q.t==='cz')return q.keys.map((s,j)=>`${j+1}. ${s}`).join(' · ');
 if(q.t==='mt')return q.L.map((l,j)=>`${j+1}–${L4[q.a[j]]}`).join(' · ');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${q.o[it[1]]}`).join(' · ');
 if(q.t==='tick')return q.a.map(i=>q.o[i]).join(', ');if(q.t==='ord')return q.it.map((x,j)=>`${j+1}. ${x}`).join(' → ');if(q.t==='n')return q.a+' '+(q.u||'');if(q.t==='t')return q.m;return ''}
function keyFull(q){if(q.t==='ord')return q.it.map((x,j)=>`<b>${j+1}.</b> ${x}${q.ov?` <span class="pos">(${q.ov[j]})</span>`:''}`).join('<br>');if(q.t==='mt')return q.L.map((l,j)=>`${j+1}. ${l} → <b>${L4[q.a[j]]}</b> (${vw(q.R[q.a[j]])})`).join('<br>');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${it[0]} → <b>${q.o[it[1]]}</b>`).join('<br>');return '<b>'+keyText(q)+'</b>'}
const reQ=id=>{const el=document.getElementById('b-'+id);if(!el)return;el.outerHTML=qHTML(Q[id]);tabs()};

/* ---------- notes: images, steppers, 3D ---------- */
const STEP={};let stepN=0;
function stepHTML(n){const vc=VIC[n.h]||[];const id='s'+(stepN++);const s=n.step;STEP[id]={d:s.d,cap:s.cap,lk:s.lk,labels:n.labels,cur:-1};
 return `<div class="stepper" id="${id}"><div class="dwrap">${svg(s.d)}${n.labels?showTags(s.d,null,s.lk):''}</div>
 <div class="row stc"><button class="btn ghost" data-stp="${id}" data-v="-1">◀</button><button class="btn" data-stplay="${id}">▶ Xem từng bước</button><button class="btn red" data-ststop="${id}" style="display:none">⏹ Dừng</button><button class="btn ghost" data-stp="${id}" data-v="1">▶</button><span class="stn"></span></div>
 <div class="cap">${s.cap.map((c,k)=>`<p data-k="${k}"><b>${k+1}.</b> ${c} ${say(c)}${viB(vc[k],'span')}</p>`).join('')}</div></div>`}
function stepSet(id,k){const S=STEP[id],el=document.getElementById(id);if(!S||!el)return;const N=S.cap.length;S.cur=Math.max(-1,Math.min(N-1,k));
 el.querySelectorAll('.stg').forEach(g=>{const kk=+g.dataset.k;g.classList.toggle('dim',S.cur>=0&&kk>S.cur);g.classList.toggle('cur',kk===S.cur)});
 el.querySelectorAll('.slot.show').forEach(t=>t.classList.toggle('hid',S.cur>=0&&+t.dataset.lk>S.cur));
 el.querySelectorAll('.cap p').forEach(p=>p.classList.toggle('on',+p.dataset.k===S.cur));
 el.querySelector('.stn').textContent=S.cur<0?'Tất cả các bước':`Bước ${S.cur+1}/${N}`}
let playing=null;
function stepBtn(id){const b=document.querySelector(`[data-stplay="${id}"]`);if(b)b.textContent=playing!==id?'▶ Xem từng bước':spPaused?'▶ Tiếp tục':'⏸ Tạm dừng';const x=document.querySelector(`[data-ststop="${id}"]`);if(x)x.style.display=playing===id?'':'none'}
function stepStop(){const o=playing;playing=null;stopAll();if(o){STEP[o]&&(STEP[o].wait=null);stepBtn(o)}}
function stepPlay(id){const S=STEP[id];
 if(playing===id){if(spPaused){spPaused=false;if(S.wait){const w=S.wait;S.wait=null;spUI(true);w()}else resumeSpeech()}else pauseSpeech();stepBtn(id);return}
 stepStop();playing=id;let k=S.cur>0?S.cur:0;
 const go=()=>{if(playing!==id)return;if(spPaused){S.wait=go;return}if(k>=S.cap.length){playing=null;stepSet(id,-1);stepBtn(id);spUI(false);return}stepSet(id,k);sfx('tap');speak(S.cap[k],()=>{k++;setTimeout(()=>{if(playing!==id)return;if(spPaused)S.wait=go;else go()},700)})};
 go();stepBtn(id)}
function imgHTML(L){return `<div class="pics">${L.map(([f,c])=>`<figure><img src="img/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${c} ${say(c)}</figcaption></figure>`).join('')}</div>`}
const W3={flower:`<div class="w3wrap"><div class="w3d" data-w3d="flower"></div><div class="w3side"><p class="hint" style="text-align:left">🖱️ Kéo để xoay hoa · bấm vào một bộ phận để xem tên, nghĩa và nghe.</p>
 <div class="row">${['Anther','Filament','Stamen','Stigma','Style','Ovary','Ovule','Pistil','Petal','Sepal','Receptacle'].map(p=>`<button class="chip" data-part="${p.toLowerCase()}">${p}</button>`).join('')}</div>
 <div class="row" style="margin-top:.5em"><button class="btn gold" data-w3x="see">👁 Nhìn xuyên cánh hoa</button><button class="btn" data-w3x="poll">🐝 Thụ phấn &amp; thụ tinh</button><button class="btn ghost" data-w3x="spin">⏸ Dừng xoay</button></div><div class="w3info" id="w3info">Chọn một bộ phận…</div></div></div>`,
 cell:m=>`<div class="w3wrap"><div class="w3d" data-w3d="${m}"></div><div class="w3side"><p class="hint" style="text-align:left">🖱️ Kéo để xoay · kéo thanh trượt hoặc bấm ▶ để xem.</p>
 <input type="range" min="0" max="100" value="0" class="w3rng" data-w3r="${m}"><div class="row"><button class="btn" data-w3x="play">▶ Play</button><button class="btn ghost" data-w3x="reset">↺</button></div><div class="w3info" data-w3cap="${m}"></div></div></div>`};
const CELLCAP={fission:t=>t<.02?'Parent cell: one cell with one nucleus.':t<.3?'Duplicate genetic material: the nucleus copies itself.':t<.75?'Segregate: the nuclei move apart and the cell pinches in the middle.':'Two daughter cells – identical clones of the parent.',
 budding:t=>t<.02?'Parent cell: a yeast cell with one nucleus.':t<.4?'Bud forming: a small bud grows on the parent cell.':t<.7?'Nucleus division: one copy of the nucleus moves into the bud.':'Bud separates: a new daughter cell.'};
function noteHTML(n){let fig='';
 if(n.w3d)fig=n.w3d==='flower'?W3.flower:W3.cell(n.w3d);
 else if(n.step)fig=stepHTML(n);
 else if(n.fig)fig=`<div class="dwrap">${svg(n.fig.d)}${n.labels?showTags(n.fig.d):''}</div>`;
 if(n.fn)fig=fnHTML(n.fn);
 if(n.clips)fig=clipGrid();
 if(n.cards)fig=`<div class="pcards">${n.cards.map(([f,en,vn])=>`<figure class="pcard"><img src="${G.PICF(f)}" alt="" loading="lazy"><figcaption><b>${vw(en)}</b> ${say(en)}<span class="vi">🇻🇳 ${vn}</span></figcaption></figure>`).join('')}</div>`;
 const sayT=n.say===true?plain(n.html):n.say;
 return `<div class="card note${n.w3d||n.step||n.fig||n.fn||n.clips||n.cards?' wide':''}"><h3>${n.h} ${sayT?say(sayT):''}</h3>${fig}${n.html?vw(n.html):''}${viB(VI[n.h])}${n.img?imgHTML(n.img):''}</div>`}
function fnHTML(L){return `<table class="fntab"><tr><th></th><th>Part · Bộ phận</th><th>Function (what it does)</th><th>Chức năng</th></tr>${L.map(p=>{const f=FN[p]||['','',''],v=VD[p];return `<tr data-fnp="${p}"><td class="fi">${f[2]}</td><td><b class="w">${p[0].toUpperCase()+p.slice(1)}</b>${v?`<br><span class="vn">${v[3]}</span>`:''}</td><td>${vw(f[0])} ${say(f[0])}</td><td class="vn">${f[1]}</td>${G.CLIPS&&G.CLIPS[p]?`<td><button class="btn gold sm" data-clipopen="${p}">🎬 Video</button></td>`:'<td></td>'}</tr>`}).join('')}</table>`}
/* ---------- "video" clips: function of each flower part ---------- */
function clipGrid(){return `<div class="clipgrid">${G.CLIP_ORDER.map(k=>{const c=G.CLIPS[k],n=c.seg.length-1;return `<button class="clipcard" data-clipopen="${k}"><span class="cth">${G.clipThumb(k)}<b class="cplay">▶</b></span><span class="ctn">${c.ic} ${c.name}</span></button>`}).join('')}</div>`}
const CL={k:null,i:0,u:0,t:0,paused:false,aud:false,raf:0,last:0,done:false};
function clipOpen(k){CL.k=k;$('#ovClip').classList.add('on');document.body.classList.add('clipon');clipSeg(0);clipRun()}
function clipClose(){cancelAnimationFrame(CL.raf);CL.k=null;stopAll();$('#ovClip').classList.remove('on');document.body.classList.remove('clipon')}
function clipSeg(i){const c=G.CLIPS[CL.k];CL.i=i;CL.u=0;CL.aud=false;CL.done=false;CL.paused=false;const s=c.seg[i];CL.hold=0;
 $('#clipT').textContent=c.ic+' '+c.name;$('#clipCap').innerHTML=`<b>${i+1}/${c.seg.length}.</b> ${vw(s.en)} ${say(s.en)}`;$('#clipVi').innerHTML='🇻🇳 '+s.vi;
 $('#clipSegs').innerHTML=c.seg.map((x,j)=>`<button data-clipseg="${j}" class="${j<i?'past':j===i?'cur':''}"><i style="width:${j<i?100:0}%"></i></button>`).join('');
 $('#clipChips').innerHTML=G.CLIP_ORDER.map(k=>`<button class="chip${k===CL.k?' on':''}" data-clipopen="${k}">${G.CLIPS[k].ic} ${k}</button>`).join('');
 speak(s.en,()=>{CL.aud=true});clipBtn();clipDraw()}
function clipDraw(){$('#clipStage').innerHTML=G.clipFrame(CL.k,CL.i,CL.u,CL.t);const b=document.querySelector('#clipSegs .cur i');if(b)b.style.width=Math.round(CL.u*100)+'%'}
function clipBtn(){const b=document.querySelector('[data-clip=play]');if(b)b.textContent=CL.done?'↺ Xem lại':CL.paused?'▶ Tiếp tục':'⏸ Tạm dừng'}
function clipRun(){cancelAnimationFrame(CL.raf);CL.last=performance.now();const tick=now=>{if(!CL.k)return;const dt=Math.min(.1,(now-CL.last)/1000);CL.last=now;
  if(!CL.paused&&!CL.done){const c=G.CLIPS[CL.k],s=c.seg[CL.i];CL.t+=dt;CL.u=Math.min(1,CL.u+dt/s.d);
   if(CL.u>=1){CL.hold=(CL.hold||0)+dt;if((CL.aud&&CL.hold>.6)||CL.hold>s.en.split(' ').length*.45+2){CL.hold=0;if(CL.i<c.seg.length-1)clipSeg(CL.i+1);else{CL.done=true;clipBtn();sfx('ok')}}}
   clipDraw()}
  CL.raf=requestAnimationFrame(tick)};CL.raf=requestAnimationFrame(tick)}
function clipCtl(a){const c=G.CLIPS[CL.k];
 if(a==='play'){if(CL.done){clipSeg(0);return}CL.paused=!CL.paused;if(CL.paused)pauseSpeech();else resumeSpeech();clipBtn();return}
 if(a==='replay'){clipSeg(CL.i);return}
 const o=G.CLIP_ORDER,j=o.indexOf(CL.k);if(a==='next'){CL.k=o[(j+1)%o.length];clipSeg(0)}if(a==='prev'){CL.k=o[(j-1+o.length)%o.length];clipSeg(0)}}

/* ---------- pages ---------- */
const tabList=()=>[['home','🏠'],...TOP.map((t,i)=>[t.id,`${i+1}. ${t.n}`]),['test',`🧧 Final Test`],['res',`🔑 Kết quả & Key`]];
function tabs(){$('#tabs').innerHTML=tabList().map(([id,l])=>{const t=ALL.find(x=>x.id===id);const sc=t?topScore(t):null;return `<button data-tab="${id}" class="${st.tab===id?'on':''}">${l}${sc?`<span class="cnt">${sc.d}/${sc.n}</span>`:''}</button>`}).join('')}
function home(){let D=0,N=0;ALL.forEach(t=>{const s=topScore(t);D+=s.d;N+=s.n});
 return `<div class="hero"><div><p class="pos" style="margin:0">Science · Grade 7 · Exploring Science Biology p.90–96</p><h1 class="title">Introduction to Reproduction</h1>
 <p><b>Agenda</b> 🎯</p><ul class="agenda"><li>Know the difference between sexual and asexual reproduction</li><li>Give examples of asexual reproduction in plants</li><li>Know the characteristics of offspring produced by sexual and asexual reproduction</li></ul>
 <p class="pos"><b>${D}/${N}</b> ý đã đúng ⭐</p></div><div class="tree">🌸</div></div>
 <div class="gifts">${ALL.map((t,i)=>{const s=topScore(t);const pc=s.n?s.d/s.n:0;return `<button class="gift${t.id==='test'?' big':''}" data-tab="${t.id}"><span class="gi">${t.ic}</span><span class="gn">${t.id==='test'?'':i+1+'. '}${t.n}</span><span class="gv">${t.vn}</span><span class="bar"><i style="width:${pc*100}%"></i></span><span class="gs">${s.d}/${s.n} ⭐</span></button>`}).join('')}</div>`}
function vocabHTML(t){const f=st.fold[t.id];return `<div class="card"><div class="row" style="justify-content:space-between"><h2 class="sec">📖 Vocabulary · ${t.voc.length} words</h2><div class="row"><button class="btn gold" data-radio="${t.id}">${radio===t.id?'⏹ Dừng Radio':'📻 Radio'}</button><button class="btn ghost" data-fold="${t.id}">${f?'Mở rộng':'Thu gọn'}</button></div></div>
 ${f?'':t.voc.map((v,i)=>`<div class="vrow" id="v-${t.id}-${i}"><b class="pos">${i+1}</b><div>${G.PIC&&G.PIC[v[0].toLowerCase()]?`<img class="vpic" src="${G.PICF(G.PIC[v[0].toLowerCase()])}" alt="" loading="lazy">`:''}<span class="w">${v[0]}</span> ${say(v[0])}</div><div><span class="pos">(${v[1]})</span> <span class="ipa">${v[2]}</span></div><div class="vn">${v[3]}</div></div>`).join('')}</div>`}
const tools=id=>`<div class="row" style="margin:.3em 0 .8em"><button class="btn" data-chkall="${id}">Check cả phần</button><button class="btn ghost" data-redoall="${id}">Làm lại phần này</button></div>`;
const PART={A:'Part A · Multiple choice (20)',B:'Part B · Label the diagrams',C:'Part C · Matching',D:'Part D · Sexual or asexual?',E:'Part E · Fill in the blanks',F:'Part F · Tick & short answers'};
function topicHTML(t){const i=ALL.indexOf(t),nx=ALL[i+1];
 const head=`<div class="thead"><span class="ticon">${t.ic}</span><div><h1 class="title">${t.id==='test'?'':i+1+'. '}${t.n}</h1><p class="lead">${t.vn}</p></div></div>`;
 if(t.id==='test'){let lp='';return head+`<div class="card info">⏱ Gợi ý: 40 phút. Bấm đồng hồ trên thanh đỏ để bắt đầu. Làm xong bấm <b>Check cả phần</b> rồi xem <b>Kết quả & Key</b>.</div>`+tools(t.id)+t.qs.map(q=>{const h=q.part!==lp?`<h2 class="sec">${PART[q.part]}</h2>`:'';lp=q.part;return h+qHTML(q)}).join('')+`<div class="next"><button class="btn red" data-tab="res">Xem kết quả & key →</button></div>`}
 const qs=`<h2 class="sec" id="prac-${t.id}">🎯 Practice · ${t.qs.length} bài</h2>${tools(t.id)}`;
 const body=t.read?`<div class="split rd"><div class="card passage">${(()=>{let pi=0;return vw(t.read).replace(/<p>([\s\S]*?)<\/p>/g,(m,x)=>`<p>${x} ${say(x)}${viB(VIR[pi++],'span')}</p>`)})()}</div><div>${qs}${t.qs.map(qHTML).join('')}</div></div>`:`${qs}${t.qs.map(qHTML).join('')}`;
 return head+`<div class="jump"><a href="#voc-${t.id}">📖 Vocab</a>${t.notes.length?`<a href="#notes-${t.id}">📝 Bài giảng</a>`:''}<a href="#prac-${t.id}">🎯 Practice</a></div>
 <div id="voc-${t.id}">${vocabHTML(t)}</div>${t.notes.length?`<h2 class="sec" id="notes-${t.id}">📝 Bài giảng</h2><div class="notes">${t.notes.map(noteHTML).join('')}</div>`:''}
 ${body}<div class="next"><button class="btn red" data-tab="${nx.id}">Tiếp theo: ${nx.n} →</button></div>`}
function resHTML(){let D=0,N=0;const rows=ALL.map(t=>{const s=topScore(t);D+=s.d;N+=s.n;return `<tr><td>${t.ic} ${t.n}</td><td style="width:38%"><div class="bar"><i style="width:${s.n?s.d/s.n*100:0}%"></i></div></td><td style="text-align:right;white-space:nowrap"><b>${s.d}</b>/${s.n}</td></tr>`}).join('');const pc=N?Math.round(D/N*100):0;
 return `<h1 class="title">Kết quả & Key đáp án</h1><div class="card"><div class="row"><span class="big">${pc}%</span><div><b>${D}/${N} ý đúng</b> (tính các câu đã Check)<br><span class="pos">${pc>=85?'Hiểu bài rồi nè! 🌸':pc>=60?'Khá lắm, ôn lại phần còn sai nha.':'Xem lại bài giảng rồi làm lại nhé.'}</span></div></div></div><div class="card"><table>${rows}</table></div>
 <div class="row"><button class="btn gold" id="cele">🎉 Ăn mừng</button><button class="btn ghost" id="wipe">Xoá toàn bộ bài làm</button></div>
 <h2 class="sec">🔑 Key chi tiết · Final Test</h2>${TEST.qs.map(q=>`<div class="card"><b class="qn">${q.n}</b> ${vw(q.q)}<div style="margin-top:.3em">${keyFull(q)}</div>${q.t==='m'?'':`<p class="pos" style="margin:.3em 0 0">${q.e||''}</p>`}</div>`).join('')}
 <h2 class="sec">🔑 Key · Practice từng phần</h2>${TOP.map((t,i)=>`<details class="card"><summary><b>${i+1}. ${t.n}</b></summary>${t.qs.map(q=>`<div class="kq"><b>${q.k}.</b> ${vw(q.q)}<br>${keyFull(q)}<br><span class="pos">${q.e||''}</span></div>`).join('')}</details>`).join('')}`}
const view=$('#view');
let mounted=[];
function mount3d(){mounted.forEach(m=>{try{m.dispose()}catch(e){}});mounted=[];if(!window.P3D)return;
 document.querySelectorAll('.w3d').forEach(el=>{const k=el.dataset.w3d;let o;try{o=k==='flower'?P3D.flower(el):P3D.cell(el,k)}catch(e){el.innerHTML='<p class="hint">Máy này chưa hiển thị được 3D.</p>';return}o.kind=k;o.el=el;mounted.push(o);
  const side=el.parentNode.querySelector('.w3side');
  if(k==='flower'){el.addEventListener('p3d:part',e=>partInfo(o,e.detail.part));el.addEventListener('p3d:step',e=>{const c=['','Pollination: a pollen grain lands on the stigma.','A pollen tube grows down the style to the ovule.','Fertilisation: the male gamete fuses with the egg in the ovule. The ovule will become a seed.'][e.detail];side.querySelector('.w3info').innerHTML=c+' '+say(c);speak(c)})}
  else{const cap=side.querySelector('[data-w3cap]'),rng=side.querySelector('.w3rng');let last='';const upd=t=>{const c=CELLCAP[k](t);if(c!==last){last=c;cap.innerHTML=c+' '+say(c);if(o.playing)speak(c)}rng.value=Math.round(t*100)};
   upd(0);el.addEventListener('p3d:t',e=>upd(e.detail));el.addEventListener('p3d:done',()=>{o.playing=false;side.querySelector('[data-w3x=play]').textContent='▶ Play'});o.upd=upd}})}
document.addEventListener('p3d:ready',()=>mount3d());
function partInfo(o,p){const v=VD[p];const box=o.el.parentNode.querySelector('.w3info');o.highlight(p,p[0].toUpperCase()+p.slice(1));sfx('pick');
 const f=FN[p];box.innerHTML=(v?`<b class="w">${v[0]}</b> <span class="ipa">${v[2]}</span> ${say(v[0])}<br><span class="vn">${v[3]}</span>`:p)+(f?`<div class="fnb"><b>${f[2]} Function:</b> ${vw(f[0])} ${say(f[0])}<br><span class="vn">🇻🇳 ${f[1]}</span>${G.CLIPS&&G.CLIPS[p]?`<br><button class="btn gold sm" data-clipopen="${p}">🎬 Xem video chức năng</button>`:''}</div>`:'');
 document.querySelectorAll('.fntab tr.on').forEach(r=>r.classList.remove('on'));document.querySelectorAll(`.fntab tr[data-fnp="${p}"]`).forEach(r=>r.classList.add('on'));
 speak(p,()=>{if(f)setTimeout(()=>speak(f[0]),250)})}
function render(){document.body.classList.toggle('nobi',!st.bi);const bb=$('#bBi');if(bb)bb.classList.toggle('off',!st.bi);tabs();view.style.fontSize=(16*st.zoom/100)+'px';$('#zv').textContent=st.zoom+'%';stepStop();
 if(st.tab==='home')view.innerHTML=home();else if(st.tab==='res')view.innerHTML=resHTML();else view.innerHTML=topicHTML(ALL.find(t=>t.id===st.tab)||TOP[0]);
 Object.keys(STEP).forEach(id=>{if(document.getElementById(id))stepSet(id,-1);else delete STEP[id]});mount3d()}

/* ---------- events ---------- */
function check(id,silent){const q=Q[id];
 if(!q.items.some(i=>answered(q,i))){if(!silent){sfx('no');toast('Chưa làm câu này nè!')}return null}
 const ok=q.items.every(i=>itemOk(q,i));st.chk[id]=praise(ok);save();act=null;
 if(!silent){sfx(ok?'ok':'no');if(ok)confetti();reQ(id)}return ok}
function nextEmpty(q,after){const L=q.items;const s0=after?L.indexOf(after)+1:0;for(let k=0;k<L.length;k++){const i=L[(s0+k)%L.length];if(st.ans[i]==null)return i}return null}
const qOf=iid=>Q[iid.split('_')[0]];
document.addEventListener('click',e=>{
 const w=e.target.closest('.vw');if(w){vpop(w);return}
 const fr=e.target.closest('tr[data-fnp]');if(fr&&!e.target.closest('button')){const p=fr.dataset.fnp,o=mounted.find(m=>m.kind==='flower');if(o){partInfo(o,p)}else{sfx('pick');speak(FN[p][0])}document.querySelectorAll('.fntab tr.on').forEach(r=>r.classList.remove('on'));fr.classList.add('on');return}
 const b=e.target.closest('button,a');if(!b){if(!e.target.closest('#vpop'))$('#vpop').classList.remove('on');return}const d=b.dataset;
 if(d.say!=null){speak(d.say);return}
 if(d.tab){st.tab=d.tab;act=null;save();stopRadio();stopAll();render();scrollTo({top:0});return}
 if(d.close!=null){if(b.closest('#ovClip')){clipClose();return}b.closest('.ov').classList.remove('on');return}
 if(d.mc){const q=Q[d.mc];if(st.chk[q.id])return;st.ans[q.id]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.tick){if(st.chk[d.tick])return;const v=st.ans[d.tick]||[],i=+d.i;st.ans[d.tick]=v.includes(i)?v.filter(x=>x!==i):v.concat(i);sfx('tap');save();reQ(d.tick);return}
 if(d.cat){const q=qOf(d.cat);if(st.chk[q.id])return;st.ans[d.cat]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.slot||d.mrow){const iid=d.slot||d.mrow,q=qOf(iid);if(st.chk[q.id])return;if(st.ans[iid]!=null&&act===iid){delete st.ans[iid]}act=iid;sfx('tap');save();reQ(q.id);return}
 if(d.chip){const q=Q[d.chip];if(st.chk[q.id])return;const w=d.w;const target=act&&act.startsWith(q.id+'_')?act:nextEmpty(q);if(!target){toast('Bấm vào một ô trống trước nha!');return}
  q.items.forEach(i=>{if(st.ans[i]===w)delete st.ans[i]});st.ans[target]=w;act=nextEmpty(q,target);sfx('pick');speak(w);save();reQ(q.id);return}
 if(d.mdef){const q=Q[d.mdef];if(st.chk[q.id])return;const target=act&&act.startsWith(q.id+'_')?act:nextEmpty(q);if(!target){toast('Bấm một dòng bên trái trước nha!');return}
  st.ans[target]=+d.i;act=nextEmpty(q,target);sfx('pick');save();reQ(q.id);return}
 if(d.chk){check(d.chk);return}
 if(d.redo){const q=Q[d.redo];delete st.chk[q.id];delete st.ans[q.id+'#ok'];q.items.forEach(i=>delete st.ans[i]);act=null;sfx('tap');save();reQ(q.id);return}
 if(d.grade){const q=Q[d.grade];st.ans[q.id+'#ok']=1;st.chk[q.id]=praise(true);sfx('ok');confetti();save();reQ(q.id);return}
 if(d.clipopen){if(CL.k){CL.k=d.clipopen;clipSeg(0)}else clipOpen(d.clipopen);return}
 if(d.clip){clipCtl(d.clip);return}
 if(d.clipseg!=null){clipSeg(+d.clipseg);return}
 if(b.id==='clipX'){clipClose();return}
 if(d.qvn){const k='v_'+d.qvn;st.rev[k]=!st.rev[k];save();sfx('pick');reQ(d.qvn);return}
 if(d.ord){const q=qOf(d.ord);if(st.chk[q.id])return;const v=st.ans[d.ord];if(v!=null){delete st.ans[d.ord];q.items.forEach(i=>{if(st.ans[i]>v)st.ans[i]--})}else{st.ans[d.ord]=q.items.filter(i=>st.ans[i]!=null).length+1}sfx('tap');save();reQ(q.id);return}
 if(d.zh){const k='z_'+d.zh;st.rev[k]=!st.rev[k];save();sfx('pick');reQ(d.zh);return}
 if(d.mean){const k='m_'+d.mean;st.rev[k]=!st.rev[k];save();if(st.rev[k]){sfx('pick');readOpts(Q[d.mean].o)}reQ(d.mean);return}
 if(d.chkall){const t=ALL.find(x=>x.id===d.chkall);let r=0,n=0;t.qs.forEach(q=>{const ok=check(q.id,true);if(ok!=null){n++;if(ok)r++}});
  if(n&&r/n>=.7){sfx('win');confetti(90)}else sfx(n?'no':'tap');toast(`${r}/${n} câu đúng hoàn toàn`);render();return}
 if(d.redoall){ALL.find(x=>x.id===d.redoall).qs.forEach(q=>{delete st.chk[q.id];q.items.forEach(i=>delete st.ans[i])});act=null;sfx('tap');save();render();return}
 if(d.fold){st.fold[d.fold]=!st.fold[d.fold];save();render();return}
 if(d.radio){radio===d.radio?stopRadio():startRadio(d.radio);return}
 if(d.ststop){stepStop();return}
 if(d.stp){const S=STEP[d.stp];stepStop();stepSet(d.stp,(S.cur<0&&+d.v<0?S.cap.length:S.cur)+ +d.v);sfx('tap');if(S.cur>=0)speak(S.cap[S.cur]);return}
 if(d.stplay){stepPlay(d.stplay);return}
 if(d.part){const o=mounted.find(m=>m.kind==='flower');if(o)partInfo(o,d.part);return}
 if(d.w3x){const wrap=b.closest('.w3wrap'),o=mounted.find(m=>m.el===wrap.querySelector('.w3d'));if(!o)return;
  if(d.w3x==='see'){const on=o.seeThrough();b.textContent=on?'🌸 Hiện cánh hoa':'👁 Nhìn xuyên cánh hoa';sfx('tap')}
  else if(d.w3x==='poll'){if(o.getAuto())o.setAuto(true);o.highlight(null);o.pollinate();sfx('pick')}
  else if(d.w3x==='spin'){const a=!o.getAuto();o.setAuto(a);b.textContent=a?'⏸ Dừng xoay':'🔄 Tự xoay'}
  else if(d.w3x==='play'){if(o.playing){o.pause();o.playing=false;b.textContent='▶ Play'}else{o.playing=true;o.play();b.textContent='⏸ Pause';sfx('tap')}}
  else if(d.w3x==='reset'){o.pause();o.playing=false;o.set(0);o.upd(0);wrap.querySelector('[data-w3x=play]').textContent='▶ Play'}return}
 if(b.id==='cele'){sfx('win');confetti(120);return}
 if(b.id==='wipe'){if(b.dataset.sure){st.ans={};st.chk={};st.rev={};save();render()}else{b.dataset.sure=1;b.textContent='Bấm lần nữa để xoá';b.className='btn red'}return}
});
view.addEventListener('input',e=>{const t=e.target;if(t.dataset.inp){st.ans[t.dataset.inp]=t.value;save()}
 if(t.dataset.w3r){const o=mounted.find(m=>m.el===t.closest('.w3wrap').querySelector('.w3d'));if(o){o.pause();o.playing=false;o.set(t.value/100);o.upd(t.value/100)}}});
view.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.inp&&e.target.tagName==='INPUT'){e.preventDefault();check(e.target.dataset.inp)}});
function readOpts(o){let i=0;const go=()=>{if(i<o.length)speak(o[i++],()=>setTimeout(go,350))};go()}
/* underlined vocab popup */
function vpop(el){const v=VD[el.dataset.vw];if(!v)return;const p=$('#vpop');p.innerHTML=`<b class="w">${v[0]}</b> ${say(v[0])}<br><span class="pos">(${v[1]})</span> <span class="ipa">${v[2]}</span><br><span class="vn">${v[3]}</span>${FN[el.dataset.vw]?`<br><small>${FN[el.dataset.vw][2]} ${FN[el.dataset.vw][1]}</small>`:''}`;
 const r=el.getBoundingClientRect();p.classList.add('on');const pw=p.offsetWidth;p.style.left=Math.max(8,Math.min(innerWidth-pw-8,r.left+r.width/2-pw/2))+'px';p.style.top=(r.bottom+scrollY+8)+'px';sfx('tap');speak(v[0])}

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
function head(){$('#bClass').textContent=st.mode==='solo'?'Lớp 7 · '+(st.solo||DEF):'Lớp 7'+(st.cur?' · đang gọi: '+st.cur:'')}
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
$('#lights').innerHTML=Array.from({length:28},(_,i)=>`<i style="background:${['#e39a00','#2f7a34','#fff','#e39a00'][i%4]};animation-delay:${(i%5)*.3}s"></i>`).join('');
const snowT=setInterval(()=>{if(window.PU){clearInterval(snowT);return}if(document.hidden)return;const s=document.createElement('span');s.className='snow';s.innerHTML='<svg class="tt-e" aria-hidden="true"><use href="#tt-mai"/></svg>';s.style.left=Math.random()*100+'vw';s.style.fontSize=(8+Math.random()*10)+'px';s.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),13500)},900);

/* bridge with Ms.Pu Classroom web kit */
document.addEventListener('pu:ready',e=>{const d=e.detail||{};
 if(d.mode==='solo'){st.mode='solo';st.solo=d.name||DEF}
 else{st.mode='group';const old=Object.fromEntries(st.roster.map(s=>[s.n,s]));st.roster=(d.roster||[]).map(n=>old[n]||{n,p:0,off:false});st.called=st.called.filter(n=>(d.roster||[]).includes(n))}
 $('#modeSeg').style.display='none';document.querySelectorAll('.snow').forEach(x=>x.remove());save();head()});

/* list of every spoken text (for recording natural voice) */
window.RP_SAYS=()=>{const out=new Set();const add=x=>{const c=clean(x);if(c)out.add(c)};
 TOP.forEach(t=>{t.voc.forEach(v=>add(v[0]));if(t.read)t.read.replace(/<p>([\s\S]*?)<\/p>/g,(m,x)=>{add(x);return m});t.notes.forEach(n=>{if(n.say)add(n.say===true?plain(n.html):n.say);if(n.step)n.step.cap.forEach(add);(n.img||[]).forEach(i=>add(i[1]));(n.cards||[]).forEach(c=>add(c[1]))})});
 ['anther','filament','stamen','stigma','style','ovary','ovule','pistil','petal','sepal','receptacle'].forEach(add);Object.values(FN).forEach(f=>add(f[0]));Object.values(G.CLIPS||{}).forEach(c=>c.seg.forEach(x=>add(x.en)));(G.GL||[]).forEach(v=>add(v[0]));
 Object.values(CELLCAP).forEach(f=>[0,.1,.5,.9].forEach(t=>add(f(t))));
 ['Pollination: a pollen grain lands on the stigma.','A pollen tube grows down the style to the ovule.','Fertilisation: the male gamete fuses with the egg in the ovule. The ovule will become a seed.'].forEach(add);
 ALL.forEach(t=>t.qs.forEach(q=>{add(q.q);if(q.t==='m')q.o.forEach(add);if(q.t==='tick')q.o.forEach(add);if(q.t==='ord')q.it.forEach(add);if(q.bank)q.bank.forEach(add)}));return [...out]};

$('#bBi').onclick=()=>{st.bi=!st.bi;save();sfx('tap');render();toast(st.bi?'Đã bật song ngữ Anh – Việt':'Đã tắt tiếng Việt')};
document.body.insertAdjacentHTML('beforeend','<button id="spBtn" class="spbtn" title="Tạm dừng / đọc tiếp"></button>');
$('#spBtn').onclick=()=>{if(playing){stepPlay(playing);return}if(spPaused)resumeSpeech();else pauseSpeech()};
head();render();
}
