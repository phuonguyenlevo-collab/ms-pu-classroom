/* Theoretical Probability · app (khung bài Forces 1 + 2 lớp 7 + từ vựng chú thích kỹ, tự gạch chân từ khó, dịch đề, dạng câu xác suất) */
{
const G=window.RP,TOP=G.TOPICS,TEST=G.TEST,ALL=[...TOP,TEST];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const L4='ABCDEFGHIJ';

/* ---------- vocabulary dictionary & [[word|key]] markup ---------- */
const VD={},VL=[];TOP.forEach(t=>t.voc.forEach(v=>{v.top=t.id;VL.push(v);VD[v.w.toLowerCase()]=v}));
const AK={};Object.keys(VD).forEach(k=>AK[k]=k);Object.entries(G.ALIAS).forEach(([a,b])=>{if(VD[b])AK[a]=b});
const ARE=new RegExp('(?<![\\w-])('+Object.keys(AK).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\w-])','gi');
/* tự gạch chân từ vựng trong câu tiếng Anh (mỗi từ 1 lần, không đụng thẻ HTML / SVG) */
const au=h=>{const seen=new Set();let sv=0;return String(h||'').split(/(<[^>]+>)/).map(x=>{if(x[0]==='<'){if(/^<svg/.test(x))sv++;if(/^<\/svg/.test(x))sv--;return x}return sv?x:x.replace(ARE,m=>{const k=AK[m.toLowerCase()];if(!k||seen.has(k))return m;seen.add(k);return `<span class="vw" data-vw="${esc(k)}">${m}</span>`})}).join('')};
const viB=(t,tag)=>t?`<${tag||'div'} class="vi">🇻🇳 ${t}</${tag||'div'}>`:'';
const vw=au;
const plain=h=>String(h||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<span class="fr[^"]*"><i[^>]*>(.*?)<\/i><i[^>]*>(.*?)<\/i><\/span>/g,' $1/$2 ').replace(/<li>/g,'. ').replace(/<\/(p|div|h3|td|tr)>/g,'. ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'and').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&nbsp;/g,' ');
/* text → what is spoken (also the key of the recorded audio) */
function clean(s){return plain(s)
 .replace(/\bP\(not E\)/g,'P of not E').replace(/\bP\(([^)]*)\)/g,'the probability of $1').replace(/\bP\b(?! of)/g,'P').replace(/(\d) ?%/g,'$1 percent').replace(/(\d+)\/(\d+)/g,'$1 over $2').replace(/ \/ /g,', ').replace(/a\.m\./g,'a m')
 .replace(/ − | - /g,' minus ').replace(/ ÷ /g,' divided by ').replace(/ × /g,' times ').replace(/≈/g,' about ').replace(/≥/g,' at least ').replace(/≤/g,' at most ')
 .replace(/[\u{1F000}-\u{1FFFF}☀-➿⬀-⯿️‍⬆⬇]/gu,' ').replace(/→|➜/g,', ').replace(/ \+ /g,' plus ').replace(/ = /g,' equals ')
 .replace(/(\S)…/g,'$1').replace(/ …$/,'').replace(/…/g,' blank ').replace(/probability of (?=Team A|Mia is|both pens)/g,'probability that ').replace(/of draw/g,'of a draw').replace(/_{2,}/g,' blank ').replace(/[“”"⭐]/g,'').replace(/[‘’]/g,"'").replace(/ – | — /g,', ').replace(/·/g,',')
 .replace(/(\.\s*){2,}/g,'. ').replace(/^\s*[.,]\s*/,'').replace(/\s+([.,?!:;])/g,'$1').replace(/\s+/g,' ').trim()}
const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
const AUDS=new Set(window.RP_AUDIO||[]);
const say=t=>{const c=clean(t);return c?`<button class="say" data-say="${esc(c)}" aria-label="Nghe">${SPK}</button>`:''};

/* ---------- speech: recorded natural voice, fallback to browser voice ---------- */
let curA=null,voice=null;
const pickV=()=>{try{const v=speechSynthesis.getVoices();voice=v.find(x=>/en-GB/i.test(x.lang)&&/Natural|Online/i.test(x.name))||v.find(x=>/Google UK English Female/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}catch(e){}};
try{pickV();speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}
function stopAll(){try{if(curA){curA.onended=null;curA.pause()}speechSynthesis.cancel()}catch(e){}}
function tts(t,done){try{const u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.lang='en-GB';u.rate=.85;u.onend=()=>done&&done();speechSynthesis.speak(u)}catch(e){done&&done()}}
function speak(text,done){stopAll();const t=clean(text),h=hsh(t);if(!t){done&&done();return}
 if(AUDS.has(h)){const B=window.RP_AUDB;const a=new Audio(B&&B[h]?'data:audio/mpeg;base64,'+B[h]:'audio/'+h+'.mp3');curA=a;a.onended=()=>done&&done();a.play().catch(()=>tts(t,done));return}
 tts(t,done)}

/* ---------- state ---------- */
const MODE=window.PU_MODE==='solo'?'solo':'group',CLS=String(window.PU_CLASS||'chung');
const KEY='pu-'+LESSON.key+'-'+MODE+'-'+CLS;
let st=null;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!st.ans)st={tab:'home',zoom:130,ans:{},chk:{},rev:{},mode:MODE,solo:'',roster:[],called:[],cur:'',tmin:45,fold:{}};
if(window.PU_MODE){st.mode=MODE;if(MODE==='solo')st.solo=window.PU_STUDENT||'';else{const old=Object.fromEntries(st.roster.map(s=>[s.n,s])),R0=window.PU_ROSTER||[];if(R0.length)st.roster=R0.map(n=>old[n]||{n,p:0,off:false});st.called=st.called.filter(n=>st.roster.some(s=>s.n===n))}}
if(st.bi==null)st.bi=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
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
function confetti(n=40){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cols=['#d8403a','#2fa45a','#f5b81f','#2f7fd0','#8a5cc7','#fff'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='cf';s.style.left=Math.random()*100+'vw';s.style.background=rnd(cols);s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.animationDelay=Math.random()*.3+'s';s.style.borderRadius=Math.random()>.5?'50%':'2px';document.body.appendChild(s);setTimeout(()=>s.remove(),2100)}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
const praise=ok=>{const N=curName()||'cả lớp';return ok?rnd([`Dữ vậy chòi ${N}!`,'Số một luôn!','Quá là vuýp!','Dữ z shaoooo!',`Quá đỉnh ${N}!`,`${N} số 1!`]):rnd([`Ê ê ê ${N}…`,'Rồi xong :)))','Huhuhu…',`Nào nào nào ${N}!`,'Rồi xong bó tay!'])};

/* ---------- questions: ids & scoring ---------- */
const Q={};let seed0=7;
const shuf=(arr,id)=>{let s=[...id].reduce((a,c)=>a+c.charCodeAt(0),seed0);return arr.map(w=>({w,r:(s=(s*9301+49297)%233280)})).sort((a,b)=>a.r-b.r).map(x=>x.w)};
ALL.forEach(t=>t.qs.forEach((q,i)=>{q.id=t.id+i;q.top=t.id;q.k=i+1;Q[q.id]=q;
 if(q.t==='l')q.keys=q.s.map(s=>s[2]);
 if(q.t==='cz'){q.keys=[];q.txt.replace(/\{\{([^}]+)\}\}/g,(m,w)=>{q.keys.push(w);return m})}
 if(q.t==='bx'){const sp=G.TREES[q.tree].sp;q.a=q.hide.map(h=>h[0]==='a'?sp.a[h[1]][1]:sp.b[h[1]][h[2]][1])}
 if(q.t==='cel'){q.cells=q.dice?[1,2,3,4,5,6].map(j=>[1,2,3,4,5,6].map(i=>G.opv(q.dice,i,j))):q.grid;q.key=[];q.cells.forEach((row,r)=>row.forEach((v,c)=>{if(q.f(v))q.key.push(r+'-'+c)}))}
 const n=q.t==='l'||q.t==='cz'?q.keys.length:q.t==='mt'?q.L.length:q.t==='cat'?q.it.length:['nb','bt','bx'].includes(q.t)?q.a.length:1;
 q.items=n>1||['l','cz','mt','cat','nb','bt','bx'].includes(q.t)?Array.from({length:n},(_,j)=>q.id+'_'+j):[q.id];
 if(q.keys)q.bank=shuf(q.keys.concat(q.x||[]),q.id)}));
/* số học sinh gõ: phân số, số thập phân (chấm hoặc phẩy), phần trăm. Kết quả vô hạn (1/3…) chấp nhận làm tròn từ 2 chữ số thập phân */
const pval=v=>{let s=String(v==null?'':v).trim().replace(/\s+/g,'').replace(/,/g,'.').replace(/^[≈=]/,'');if(!s)return null;let m;
 if(m=s.match(/^(\d+)\/(\d+)$/))return +m[2]?{x:m[1]/m[2],f:1}:null;if(m=s.match(/^(\d*\.?\d+)%$/))return{x:m[1]/100,d:(m[1].split('.')[1]||'').length+2};if(/^\d*\.?\d+$/.test(s))return{x:+s,d:(s.split('.')[1]||'').length};return null};
const vA=a=>Array.isArray(a)?a[0]/a[1]:a;
const pOK=(v,a)=>{const p=pval(v),x=vA(a);if(!p)return false;if(Math.abs(p.x-x)<1e-9)return true;const vh=Math.abs(x*1e4-Math.round(x*1e4))>1e-6;return !p.f&&vh&&p.d>=2&&Math.abs(p.x-x)<=.5*Math.pow(10,-p.d)+1e-9};
const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const jx=iid=>+String(iid).split('_')[1];
function itemOk(q,iid){const v=st.ans[iid],j=jx(iid);
 if(q.t==='m')return v===q.a;
 if(q.t==='l'||q.t==='cz')return v===q.keys[j];
 if(q.t==='mt')return v===q.a[j];
 if(q.t==='cat')return v===q.it[j][1];
 if(q.t==='tick')return (v||[]).slice().sort().join(',')===q.a.slice().sort().join(',');
 if(q.t==='p')return pOK(v,q.a);
 if(q.t==='nb'||q.t==='bt'||q.t==='bx')return pOK(v,q.a[j]);
 if(q.t==='cel')return (v||[]).slice().sort().join()===q.key.slice().sort().join();
 if(q.t==='t'){if(st.ans[q.id+'#ok'])return true;const s=norm(v);return !!s&&q.acc.some(ws=>ws.every(w=>s.includes(w)))}
 return false}
const answered=(q,iid)=>{const v=st.ans[iid];return q.t==='tick'||q.t==='cel'?(v||[]).length>0:v!=null&&v!==''};
function topScore(t){let d=0,n=0;t.qs.forEach(q=>q.items.forEach(i=>{n++;if(st.chk[q.id]&&itemOk(q,i))d++}));return{d,n}}
window.PU_GETSCORE=()=>{let dung=0,tong=0,chua=0;ALL.forEach(t=>t.qs.forEach(q=>q.items.forEach(i=>{tong++;if(itemOk(q,i))dung++;if(!answered(q,i))chua++})));
 const lop=st.mode==='group'&&st.roster.length?Object.fromEntries(st.roster.map(s=>[s.n,s.p])):null;return{dung,tong,chua,lop}};

/* ---------- figures ---------- */
const svg=d=>{const D=G.D[d];return `<svg viewBox="${D.v}" class="dsvg" font-family="Nunito,Be Vietnam Pro,sans-serif">${D.g}</svg>`};
const vb=d=>G.D[d].v.split(' ').map(Number);
const showTags=(d,upto,lk)=>{const L=G.LB[d];if(!L)return '';const [,,W,H]=vb(d);return L.map((s,j)=>{const k=lk?lk[j]:j;return `<span class="slot show${upto!=null&&k>upto?' hid':''}" data-lk="${k}" style="left:${s[0]/W*100}%;top:${s[1]/H*100}%">${s[2]}</span>`}).join('')};

/* ---------- render a question ---------- */
function slotBtn(q,j,extra){const iid=q.id+'_'+j,v=st.ans[iid],c=st.chk[q.id];let cl='slot';if(act===iid)cl+=' act';if(v)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-slot="${iid}" ${extra||''}><b>${j+1}</b>${v?esc(v):'?'}</button>`}
function bankHTML(q){const used=new Set(q.items.map(i=>st.ans[i]).filter(Boolean));return `<div class="bank">${q.bank.map(w=>`<button class="chip${used.has(w)?' used':''}" data-chip="${q.id}" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`}
function box(q,j){const iid=q.id+'_'+j,c=st.chk[q.id];const cl=c?(itemOk(q,iid)?' okf':' badf'):'';return `<input class="inp nbx${cl}" data-inp="${iid}" value="${esc(st.ans[iid]||'')}" inputmode="text" autocomplete="off" placeholder="?">`}
const qAll=q=>q.items.every(i=>itemOk(q,i));
/* cây xác suất có ô trống: đặt ô nhập đúng chỗ phân số bị ẩn */
function treeQ(q){const T0=G.TREES[q.tree].sp,cp=JSON.parse(JSON.stringify(T0));cp.nr=1;const g=G.treeGeo(cp),pos=q.hide.map(h=>{if(h[0]==='a'){const y=g.N1[h[1]];return[143+6,(g.ry+y)/2+(y<g.ry?-14:8)]}const l=g.L.find(l=>l.a===h[1]&&l.j===h[2]);const w=T0.a[h[1]][0].length*11.5+18,xs=244+Math.max(68,w)+3;return[(xs+490)/2+2,(g.N1[h[1]]+l.y)/2+(l.y<g.N1[h[1]]?-12:8)]});
 q.hide.forEach(h=>{if(h[0]==='a')cp.a[h[1]][1]='';else cp.b[h[1]][h[2]][1]=''});
 return `<div class="dwrap trq">${G.tree(cp)}${q.hide.map((h,j)=>`<span class="trb" style="left:${pos[j][0]/g.W*100}%;top:${pos[j][1]/g.H*100}%">${box(q,j)}</span>`).join('')}</div>`}
function celHTML(q){const v=st.ans[q.id]||[],c=st.chk[q.id];const td=(x,r,k)=>{const id=r+'-'+k,on=v.includes(id),ok=q.key.includes(id);return `<td class="${on?'on':''}${c?(ok?' okf':on?' badf':''):''}"><button data-cel="${q.id}" data-c="${id}">${x}</button></td>`};
 return q.dice?`<div class="tbw"><table class="d2 cel"><tr><th>${G.OPS[q.dice][0]}</th>${[1,2,3,4,5,6].map(i=>`<th>${i}</th>`).join('')}</tr>${q.cells.map((row,r)=>`<tr><th>${r+1}</th>${row.map((x,k)=>td(x,r,k)).join('')}</tr>`).join('')}</table></div>`:`<div class="tbw"><table class="d2 cel one">${q.cells.map((row,r)=>`<tr>${row.map((x,k)=>td(x,r,k)).join('')}</tr>`).join('')}</table></div>`}
function qHTML(q){const c=st.chk[q.id];let body='';
 if(q.t==='m'){const showM=st.rev['m_'+q.id];body=`<div class="opts${q.o.length===2?' tf':''}">${q.o.map((o,i)=>{let cl='opt';if(st.ans[q.id]===i)cl+=' sel';if(c){if(i===q.a)cl+=' ok';else if(st.ans[q.id]===i)cl+=' bad'}return `<button class="${cl}" data-mc="${q.id}" data-i="${i}"><span class="l"><b class="k">${L4[i]}</b><span>${mf(o)}</span></span>${showM&&q.m?`<span class="m">${q.m[i]}</span>`:''}</button>`}).join('')}</div>`}
 else if(q.t==='l'){const [,,W,H]=vb(q.d);
  body=`<div class="labq"><div class="dwrap">${svg(q.d)}${q.s.map((s,j)=>slotBtn(q,j,`style="left:${s[0]/W*100}%;top:${s[1]/H*100}%"`)).join('')}</div>${bankHTML(q)}<p class="hint">Bấm một ô số trên hình, rồi bấm từ đúng trong khung. Bấm lại ô đã điền để xoá.</p></div>`}
 else if(q.t==='cz'){let j=-1;const txt=q.txt.replace(/\{\{[^}]+\}\}/g,()=>{j++;return slotBtn(q,j,'data-inl="1"').replace('class="slot','class="slot inl')});
  body=`<div class="czwrap"><p class="cz">${txt}</p>${q.z&&st.rev['z_'+q.id]?viB(q.z,'p'):''}${bankHTML(q)}<p class="hint">Bấm ô trống rồi bấm từ trong khung (hoặc bấm từ là tự điền vào ô trống kế tiếp).</p></div>`}
 else if(q.t==='mt'){body=`<div class="mt"><div class="mtl">${q.L.map((l,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];let cl='mrow';if(act===iid)cl+=' act';if(v!=null)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-mrow="${iid}"><b class="mn">${j+1}</b><span>${vw(l)}</span><b class="ml">${v!=null?L4[v]:'?'}</b></button>`}).join('')}</div>
  <div class="mtr">${q.R.map((r,i)=>{const used=q.items.some(x=>st.ans[x]===i);return `<button class="mdef${used?' used':''}" data-mdef="${q.id}" data-i="${i}"><b class="k">${L4[i]}</b><span>${vw(r)}${q.Rv&&(c||st.rev['v_'+q.id])?viB(q.Rv[i],'small'):''}</span></button>`}).join('')}</div></div><p class="hint">Bấm một dòng bên trái, rồi bấm định nghĩa đúng bên phải.</p>`}
 else if(q.t==='cat'){body=`<div class="cat">${q.it.map((it,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];const cl=c?(itemOk(q,iid)?' okf':' badf'):'';return `<div class="crow${cl}"><span class="ct"><b>${j+1}.</b> ${vw(it[0])}</span><span class="cb">${q.o.map((o,i)=>`<button class="cbtn c${i}${v===i?' on':''}" data-cat="${iid}" data-i="${i}">${o}</button>`).join('')}</span></div>`}).join('')}</div>`}
 else if(q.t==='tick'){const v=st.ans[q.id]||[];body=`<div class="opts">${q.o.map((o,i)=>{const on=v.includes(i);let cl='tick'+(on?' sel':'');if(c){if(q.a.includes(i))cl+=' okf';else if(on)cl+=' badf'}return `<button class="${cl}" data-tick="${q.id}" data-i="${i}"><span class="bx">${on?'✓':''}</span><span>${mf(o)}</span></button>`}).join('')}</div>`}
 else if(q.t==='p'){const cl=c?(itemOk(q,q.id)?'okf':'badf'):'';body=`<div class="row"><b>P =</b><input class="inp ${cl}" style="max-width:9em" data-inp="${q.id}" value="${esc(st.ans[q.id]||'')}" inputmode="text" placeholder="1/2 · 0.5 · 50%" autocomplete="off"><span class="hint">gõ phân số, số thập phân hoặc % đều được</span></div>`}
 else if(q.t==='t'){const cl=c?(itemOk(q,q.id)?'okf':'badf'):'';body=`<textarea class="inp ${cl}" rows="2" data-inp="${q.id}" placeholder="Type your answer…">${esc(st.ans[q.id]||'')}</textarea>`}
 else if(q.t==='nb'){let j=-1;body=`<div class="nbw">${q.tpl.replace(/_/g,()=>{j++;return box(q,j)})}</div>`}
 else if(q.t==='bt'){let j=-1;body=`<div class="tbw"><table class="vt ${q.cls||''}">${q.rows.map((row,r)=>`<tr>${row.map((x,k)=>{const h=k===0||(r===0&&q.rows.length>1);return `<${h?'th':'td'}>${x==='_'?(j++,box(q,j)):x}</${h?'th':'td'}>`}).join('')}</tr>`).join('')}</table></div>`}
 else if(q.t==='bx')body=treeQ(q);
 else if(q.t==='cel')body=celHTML(q);
 let fb='';
 if(c){const all=qAll(q);const nOk=q.items.filter(i=>itemOk(q,i)).length;
  let det='';if(q.t==='l')det=`<ul class="why">${q.s.map((s,j)=>`<li class="${itemOk(q,q.id+'_'+j)?'y':'n'}"><b>${j+1}. ${s[2]}</b> – ${s[3]}</li>`).join('')}</ul>`;
  fb=`<div class="fb ${all?'good':'nope'}"><strong>${esc(c)}</strong> ${q.items.length>1?`(${nOk}/${q.items.length} đúng)`:''} ${all||q.t==='l'?'':'<br>Đáp án: <b>'+keyText(q)+'</b>'}${det}<p>${q.t==='t'?'<b>Gợi ý đáp án:</b> '+q.m+'<br>':''}${mf(q.e||'')}</p>${q.t==='t'&&!all?`<div class="qa"><button class="btn" data-grade="${q.id}">Cô chấm: Đạt ✓</button></div>`:''}</div>`}
 const zh=q.t==='cz'&&q.z?`<button class="btn ghost" data-zh="${q.id}">${st.rev['z_'+q.id]?'Ẩn gợi ý':'💡 Nghĩa đoạn văn'}</button>`:'';
 const mean=q.t==='m'&&q.m?`<button class="btn gold" data-mean="${q.id}">${st.rev['m_'+q.id]?'Ẩn nghĩa':'Hiện nghĩa & nghe'}</button>`:'';
 const tag={m:'🔤 Choose',l:'🏷️ Label',cz:'🧩 Fill in',mt:'🔗 Match',cat:'🗂️ Sort',tick:'☑️ Tick',p:'🧮 Probability',t:'✏️ Write',nb:'🧮 Step by step',bt:'📋 Table',bx:'🌳 Tree',cel:'👆 Tap'}[q.t];
 const dv=q.v?`<button class="btn ghost" data-dv="${q.id}">${st.rev['v_'+q.id]?'Ẩn bản dịch':'🇻🇳 Dịch đề'}</button>`:'';
 return `<div class="q" id="b-${q.id}"><div class="qt"><span class="qn">${q.n||q.k}</span><span class="tag">${tag}</span> ${mf(au(q.q))} ${say(q.q)}</div>${q.v&&st.rev['v_'+q.id]?`<p class="vq">🇻🇳 ${q.v}</p>`:''}${q.svg?`<div class="dwrap qfig qsvg">${q.svg}</div>`:''}${body}
 <div class="qa"><button class="btn" data-chk="${q.id}">Check</button>${dv}${mean}${zh}<button class="btn ghost" data-redo="${q.id}">Làm lại</button></div>${fb}</div>`}
/* a/b trong chữ → phân số đẹp */
const mf=h=>String(h||'').split(/(<[^>]+>)/).map(x=>x[0]==='<'?x:x.replace(/(?<![\w\/])(\d{1,3})\/(\d{1,3})(?![\w\/])/g,(m,a,b)=>G.FR(a,b))).join('');
function keyText(q){if(q.t==='nb'){let j=0;return mf(q.tpl.replace(/_/g,()=>q.show[j++]))}
 if(q.t==='bt')return q.show.map((s,j)=>`(${j+1}) ${mf(s)}`).join(' &nbsp; ');
 if(q.t==='bx')return q.hide.map((h,j)=>{const sp=G.TREES[q.tree].sp;return `${h[0]==='a'?sp.a[h[1]][0]:sp.a[h[1]][0]+' → '+sp.b[h[1]][h[2]][0]}: ${G.phtml(q.a[j])}`}).join(' · ');
 if(q.t==='cel')return q.key.map(k=>{const[r,c]=k.split('-').map(Number);return q.dice?`(${c+1}, ${r+1})`:q.cells[r][c]}).join(', ');
 if(q.t==='p')return G.three(q.a[0],q.a[1]);
if(q.t==='m')return L4[q.a]+'. '+mf(q.o[q.a]);if(q.t==='l'||q.t==='cz')return q.keys.map((s,j)=>`${j+1}. ${s}`).join(' · ');
 if(q.t==='mt')return q.L.map((l,j)=>`${j+1}–${L4[q.a[j]]}`).join(' · ');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${q.o[it[1]]}`).join(' · ');
 if(q.t==='tick')return q.a.map(i=>mf(q.o[i])).join(', ');if(q.t==='t')return q.m;return ''}
function keyFull(q){if(q.t==='mt')return q.L.map((l,j)=>`${j+1}. ${l} → <b>${L4[q.a[j]]}</b> (${vw(q.R[q.a[j]])})`).join('<br>');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${it[0]} → <b>${q.o[it[1]]}</b>`).join('<br>');return '<b>'+keyText(q)+'</b>'}
const reQ=id=>{const el=document.getElementById('b-'+id);if(!el)return;el.outerHTML=qHTML(Q[id]);tabs()};

/* ---------- notes: step-by-step graph animations (with pause), tables, labs ---------- */
const STEP={};let stepN=0;
function stepHTML(n){const id='s'+(stepN++);const s=G.ST[n.st];STEP[id]={cap:s.cap,cur:-1,tok:0};
 return `<div class="stepper" id="${id}"><div class="dwrap phs">${s.svg}</div>
 <div class="row stc"><button class="btn ghost" data-stp="${id}" data-v="-1">◀ Lùi</button><button class="btn" data-stplay="${id}">▶ Xem từng bước</button><button class="btn ghost" data-stp="${id}" data-v="1">Tới ▶</button><button class="btn ghost" data-stall="${id}">Xem tất cả</button><span class="stn"></span></div>
 <div class="cap">${s.cap.map((c,k)=>`<p data-k="${k}"><b>${k+1}.</b> ${mf(au(c[0]))} ${say(c[0])}${viB(c[1],'span')}</p>`).join('')}</div></div>`}
function stepSet(id,k){const S=STEP[id],el=document.getElementById(id);if(!S||!el)return;const N=S.cap.length;S.cur=Math.max(-1,Math.min(N-1,k));
 el.querySelectorAll('.stg').forEach(g=>{const kk=+g.dataset.k;g.classList.toggle('dim',S.cur>=0&&kk>S.cur);g.classList.remove('cur')});
 void el.offsetWidth;el.querySelectorAll('.stg').forEach(g=>{if(+g.dataset.k===S.cur)g.classList.add('cur')});
 el.querySelectorAll('.cap p').forEach(p=>p.classList.toggle('on',+p.dataset.k===S.cur));
 el.querySelector('.stn').textContent=S.cur<0?'Tất cả các bước':`Bước ${S.cur+1}/${N}`}
let playing=null;
function stepBtn(id,t){const el=document.getElementById(id);if(el)el.querySelector('[data-stplay]').textContent=t}
function stepStop(){if(!playing)return;const id=playing;playing=null;stopAll();const S=STEP[id];if(S){S.tok++;S.paused=false}const el=document.getElementById(id);if(el)el.classList.remove('paused');stepBtn(id,'▶ Xem từng bước')}
function stepPlay(id){const S=STEP[id],el=document.getElementById(id);if(!S||!el)return;
 if(playing===id){playing=null;S.tok++;stopAll();S.paused=true;el.classList.add('paused');stepBtn(id,'▶ Tiếp tục');sfx('tap');return}
 if(playing)stepStop();playing=id;const tok=++S.tok;el.classList.remove('paused');stepBtn(id,'⏸ Tạm dừng');
 let k;const go=()=>{if(playing!==id||S.tok!==tok)return;if(k>=S.cap.length){playing=null;S.paused=false;stepSet(id,-1);stepBtn(id,'🔁 Xem lại');return}
  stepSet(id,k);sfx('tap');speak(S.cap[k][0],()=>{if(playing!==id||S.tok!==tok)return;k++;setTimeout(go,900)})};
 if(S.paused&&S.cur>=0){S.paused=false;k=S.cur+1;setTimeout(go,700)}else{S.paused=false;k=0;go()}}
function noteHTML(n){let fig='';
 if(n.ph)fig=`<div class="phl" data-ph="${n.ph}"></div>`;else if(n.w3)fig=`<div class="f3" data-f3="${n.w3}"></div>`;else if(n.st)fig=stepHTML(n);
 const sayT=n.say===true?plain(n.html):n.say;
 return `<div class="card note${fig||/<svg|<table|class="two"/.test(n.html||'')?' wide':''}"><h3>${n.h} ${sayT?say(sayT):''}</h3>${n.html?vw(n.html):''}${fig}${viB(n.vi)}</div>`}

/* ---------- pages ---------- */
const tabList=()=>[['home','🏠'],['words','📚 Words'],...TOP.map(t=>[t.id,t.ic+' '+t.n]),['test','🏆 Final Test'],['res','🔑 Kết quả & Key']];
function tabs(){const el=$('#tabs'),x=el.scrollLeft;el.innerHTML=tabList().map(([id,l])=>{const t=ALL.find(x=>x.id===id);const sc=t?topScore(t):null;return `<button data-tab="${id}" class="${st.tab===id?'on':''}">${l}${sc?`<span class="cnt">${sc.d}/${sc.n}</span>`:''}</button>`}).join('');el.scrollLeft=x}
const heroPic=()=>{const S=G.SV,C=G.C;return S(520,330,`<rect width="520" height="330" rx="26" fill="url(#gDay)"/><path d="M0,250Q130,205 260,245T520,235V304Q520,330 494,330H26Q0,330 0,304Z" fill="#a9d67f"/>${G.spin(135,150,98,[{c:C.r},{c:C.y},{c:C.g},{c:C.b},{c:C.p},{c:C.o}],38)}<path d="M125,255H145L160,305H110Z" fill="#8b6a35"/><g transform="rotate(-12 300 240)">${G.die(262,196,82,5)}</g><g transform="rotate(10 390 262)">${G.die(352,226,72,3,{c:C.r})}</g>${G.coin(300,95,40,'H')}${G.coin(388,64,32,'T')}<path d="M300,150q8,20 -4,34M388,108q8,40 -2,74" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 13" fill="none"/>${G.mar(468,290,20,'S')}${G.mar(446,222,17,'D')}${G.mar(480,240,15,'Y')}`)};
function home(){let D=0,N0=0;ALL.forEach(t=>{const s=topScore(t);D+=s.d;N0+=s.n});
 const gift=(t,lab)=>{const s=topScore(t);const pc=s.n?s.d/s.n:0;return `<button class="gift${t.id==='test'?' big':''}" data-tab="${t.id}"><span class="gi">${t.ic}</span><span class="gn">${lab}${t.n}</span><span class="gv">${t.vn}</span><span class="bar"><i style="width:${pc*100}%"></i></span><span class="gs">${s.d}/${s.n} ⭐</span></button>`};
 return `<div class="hero"><div><p class="pos" style="margin:0">Maths · Grade 8</p><h1 class="title">Theoretical Probability</h1><p class="lead">Xác suất lý thuyết</p>
 <ul class="agenda"><li>Possible outcomes of single events</li><li>Multiple events</li><li>Mutually exclusive events</li><li>Probability trees</li></ul>
 <div class="row"><button class="btn red" data-tab="wp">▶ Start the lesson</button><button class="btn" data-tab="words">📚 ${VL.length} từ vựng có chú thích</button></div>
 <p class="pos"><b>${D}/${N0}</b> ý đã đúng ⭐</p></div><div class="heroP">${heroPic()}</div></div>
 ${[1,2,3,4].map(k=>`<h2 class="sec ph">${G.SECT[k][0]} ${G.SECT[k][1]} <small class="pos">${G.SECT[k][2]}</small></h2><div class="gifts">${TOP.filter(t=>t.part===k).map(t=>gift(t,(TOP.indexOf(t)+1)+'. ')).join('')}</div>`).join('')}
 <h2 class="sec ph">🏆 Final Test</h2><div class="gifts">${gift(TEST,'')}</div>`}
/* thẻ từ vựng: hình, phiên âm, nghĩa, định nghĩa dễ, hiểu nôm na, ví dụ, dễ nhầm */
const CV=()=>st.cv||'';
const vcard=(v,i,id)=>{const k='c_'+v.w,op=st.rev[k],hV=CV()==='vi'&&!op,hE=CV()==='en'&&!op;return `<div class="vcard" id="v-${id}-${i}"><div class="vc-t"><span class="vc-i">${v.c}</span><div><span class="w">${hE?'<button class="rv" data-op="'+esc(k)+'">? bấm để xem từ</button>':v.w}</span> ${hE?'':say(v.w)}<br>${hE?'':`<span class="pos">(${v.pos})</span> <span class="ipa">${v.ipa}</span>`}</div></div>
 ${hV?`<button class="rv" data-op="${esc(k)}">? bấm để xem nghĩa</button>`:`<div class="vn">${v.vi}</div>${hE?'':`<div class="vc-e">${mf(v.e)} ${say(v.e)}</div>`}${hE?'':`<div class="vc-h">💡 ${mf(v.h)}</div><div class="vc-x">“${mf(v.x)}” ${say(v.x)}<small>${mf(v.xv)}</small></div>${v.t?`<div class="vc-w">⚠️ ${v.t}</div>`:''}`}`}</div>`};
const cvBar=()=>`<div class="seg cvs">${[['','👀 Hiện hết'],['vi','🙈 Che nghĩa'],['en','🙈 Che từ']].map(([k,l])=>`<button data-cv="${k}" class="${CV()===k?'on':''}">${l}</button>`).join('')}</div>`;
function wordsHTML(){return `<div class="thead"><span class="ticon">📚</span><div><h1 class="title">Words</h1><p class="lead">${VL.length} từ khó của bài, có hình, cách đọc, nghĩa, cách hiểu dễ nhất và chỗ hay nhầm</p></div></div>${cvBar()}
 <div class="jump">${TOP.map(t=>`<a href="#w-${t.id}">${t.ic} ${t.n}</a>`).join('')}</div>${TOP.map(t=>`<div id="w-${t.id}">${vocabHTML(t,1)}</div>`).join('')}`}
function vocabHTML(t,all){const f=!all&&st.fold[t.id];return `<div class="card"><div class="row" style="justify-content:space-between"><h2 class="sec">${all?t.ic+' '+t.n:'📖 Vocabulary'} · ${t.voc.length} words</h2><div class="row"><button class="btn gold" data-radio="${t.id}">${radio===t.id?'⏹ Dừng Radio':'📻 Radio'}</button>${all?'':`<button class="btn ghost" data-fold="${t.id}">${f?'Mở rộng':'Thu gọn'}</button>`}</div></div>
 ${f?'':(all?'':cvBar())+`<div class="vgrid">${t.voc.map((v,i)=>vcard(v,i,t.id)).join('')}</div>`}</div>`}
const tools=id=>`<div class="row" style="margin:.3em 0 .8em"><button class="btn" data-chkall="${id}">Check cả phần</button><button class="btn ghost" data-redoall="${id}">Làm lại phần này</button></div>`;
const PART=G.PART;
function topicHTML(t){const i=ALL.indexOf(t),nx=ALL[i+1];
 const head=`<div class="thead"><span class="ticon">${t.ic}</span><div><h1 class="title">${t.n}</h1><p class="lead">${t.vn}</p></div></div>`;
 if(t.id==='test'){let lp='';return head+`<div class="card info">⏱ Gợi ý: 45 phút. Nháp phép tính ra vở rồi điền đáp án: phân số, số thập phân hoặc % đều được. Bấm đồng hồ trên thanh đầu trang để bắt đầu. Làm xong bấm <b>Check cả phần</b> rồi xem <b>Kết quả & Key</b>.</div>`+tools(t.id)+t.qs.map(q=>{const h=q.part!==lp?`<h2 class="sec">${PART[q.part]}</h2>`:'';lp=q.part;return h+qHTML(q)}).join('')+`<div class="next"><button class="btn red" data-tab="res">Xem kết quả & key →</button></div>`}
 const qs=`<h2 class="sec" id="prac-${t.id}">🎯 Practice · ${t.qs.length} câu</h2>${tools(t.id)}`;
 const body=t.read?`<div class="split rd"><div class="card passage">${(()=>{let pi=0;return vw(t.read).replace(/<p>([\s\S]*?)<\/p>/g,(m,x)=>`<p>${x} ${say(x)}${viB(t.rv[pi++],'span')}</p>`)})()}</div><div>${qs}${t.qs.map(qHTML).join('')}</div></div>`:`${qs}${t.qs.map(qHTML).join('')}`;
 return head+`<div class="jump">${t.voc.length?`<a href="#voc-${t.id}">📖 Vocab</a>`:''}${t.notes.length?`<a href="#notes-${t.id}">📝 Bài giảng</a>`:''}<a href="#prac-${t.id}">🎯 Practice</a></div>
 ${t.voc.length?`<div id="voc-${t.id}">${vocabHTML(t)}</div>`:''}${t.notes.length?`<h2 class="sec" id="notes-${t.id}">📝 Bài giảng và mô hình</h2><div class="notes">${t.notes.map(noteHTML).join('')}</div>`:''}
 ${body}<div class="next"><button class="btn red" data-tab="${nx.id}">Tiếp theo: ${nx.n} →</button></div>`}
function resHTML(){let D=0,N=0;const rows=ALL.map(t=>{const s=topScore(t);D+=s.d;N+=s.n;return `<tr><td>${t.ic} ${t.n}</td><td style="width:38%"><div class="bar"><i style="width:${s.n?s.d/s.n*100:0}%"></i></div></td><td style="text-align:right;white-space:nowrap"><b>${s.d}</b>/${s.n}</td></tr>`}).join('');const pc=N?Math.round(D/N*100):0;
 return `<h1 class="title">Kết quả & Key đáp án</h1><div class="card"><div class="row"><span class="big">${pc}%</span><div><b>${D}/${N} ý đúng</b> (tính các câu đã Check)<br><span class="pos">${pc>=85?'Hiểu bài rồi nè! 🌸':pc>=60?'Khá lắm, ôn lại phần còn sai nha.':'Xem lại bài giảng rồi làm lại nhé.'}</span></div></div></div><div class="card"><table>${rows}</table></div>
 <div class="row"><button class="btn gold" id="cele">🎉 Ăn mừng</button><button class="btn ghost" id="wipe">Xoá toàn bộ bài làm</button></div>
 <h2 class="sec">🔑 Key chi tiết · Final Test</h2>${TEST.qs.map(q=>`<div class="card"><b class="qn">${q.n}</b> ${mf(q.q)}<div style="margin-top:.3em">${keyFull(q)}</div><p class="pos" style="margin:.3em 0 0">${mf(q.e||'')}</p></div>`).join('')}
 <h2 class="sec">🔑 Key · Practice từng phần</h2>${TOP.map((t,i)=>`<details class="card"><summary><b>${i+1}. ${t.n}</b></summary>${t.qs.map(q=>`<div class="kq"><b>${q.k}.</b> ${mf(q.q)}<br>${keyFull(q)}<br><span class="pos">${mf(q.e||'')}</span></div>`).join('')}</details>`).join('')}`}
const view=$('#view');
let mounted=[];
function mount3d(){mounted.forEach(f=>{try{f()}catch(e){}});mounted=[];
 document.querySelectorAll('.phl').forEach(el=>{const L=G.LAB[el.dataset.ph];if(!L)return;el.innerHTML=L.html();try{const d=L.mount(el);mounted.push(()=>{if(typeof d==='function')d()})}catch(e){console.error(e)}});mountF3()}
function mountF3(){if(!window.P3F)return;document.querySelectorAll('.f3:empty').forEach(el=>{try{const o=P3F[el.dataset.f3](el);mounted.push(()=>o.dispose())}catch(e){console.error(e);el.innerHTML='<p class="hint">Máy này chưa hiển thị được 3D.</p>'}})}
document.addEventListener('p3f:ready',mountF3);
window.RP_SPEAK=(t,done)=>speak(t,done);window.RP_SFX=k=>sfx(k);
function render(){document.body.classList.toggle('nobi',!st.bi);const bb=$('#bBi');if(bb)bb.classList.toggle('off',!st.bi);tabs();view.style.fontSize=(16*st.zoom/100)+'px';$('#zv').textContent=st.zoom+'%';playing=null;
 if(st.tab==='home')view.innerHTML=home();else if(st.tab==='words')view.innerHTML=wordsHTML();else if(st.tab==='res')view.innerHTML=resHTML();else view.innerHTML=topicHTML(ALL.find(t=>t.id===st.tab)||TOP[0]);
 Object.keys(STEP).forEach(id=>{if(document.getElementById(id))stepSet(id,-1);else delete STEP[id]});mount3d()}

/* ---------- events ---------- */
function check(id,silent){const q=Q[id];
 if(!q.items.some(i=>answered(q,i))){if(!silent){sfx('no');toast('Chưa làm câu này nè!')}return null}
 const ok=qAll(q);st.chk[id]=praise(ok);save();act=null;
 if(!silent){sfx(ok?'ok':'no');if(ok)confetti();reQ(id)}return ok}
function nextEmpty(q,after){const L=q.items;const s0=after?L.indexOf(after)+1:0;for(let k=0;k<L.length;k++){const i=L[(s0+k)%L.length];if(st.ans[i]==null)return i}return null}
const qOf=iid=>Q[iid.split('_')[0]];
document.addEventListener('click',e=>{
 const w=e.target.closest('.vw');if(w){vpop(w);return}
 const b=e.target.closest('button,a');if(!b){if(!e.target.closest('#vpop'))$('#vpop').classList.remove('on');return}const d=b.dataset;
 if(d.say!=null){speak(d.say);return}
 if(d.tab){stepStop();st.tab=d.tab;act=null;save();stopRadio();stopAll();render();scrollTo({top:0});return}
 if(d.close!=null){b.closest('.ov').classList.remove('on');return}
 if(d.mc){const q=Q[d.mc];if(st.chk[q.id])return;st.ans[q.id]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.cel){const q=Q[d.cel];if(st.chk[q.id])return;const v=st.ans[q.id]||[];st.ans[q.id]=v.includes(d.c)?v.filter(x=>x!==d.c):v.concat(d.c);sfx('tap');save();reQ(q.id);return}
 if(d.dv){const k='v_'+d.dv;st.rev[k]=!st.rev[k];save();sfx('tap');reQ(d.dv);return}
 if(d.cv!=null&&b.closest('.cvs')){st.cv=d.cv;Object.keys(st.rev).forEach(k=>{if(k.startsWith('c_'))delete st.rev[k]});save();sfx('tap');const y=scrollY;render();scrollTo(0,y);return}
 if(d.op&&d.op.startsWith('c_')){st.rev[d.op]=1;save();sfx('pick');const c=b.closest('.vcard'),m=c.id.match(/^v-(\w+)-(\d+)$/),t=TOP.find(x=>x.id===m[1]);c.outerHTML=vcard(t.voc[+m[2]],+m[2],t.id);speak(t.voc[+m[2]].w);return}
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
 if(d.zh){const k='z_'+d.zh;st.rev[k]=!st.rev[k];save();sfx('pick');reQ(d.zh);return}
 if(d.mean){const k='m_'+d.mean;st.rev[k]=!st.rev[k];save();if(st.rev[k]){sfx('pick');readOpts(Q[d.mean].o)}reQ(d.mean);return}
 if(d.chkall){const t=ALL.find(x=>x.id===d.chkall);let r=0,n=0;t.qs.forEach(q=>{const ok=check(q.id,true);if(ok!=null){n++;if(ok)r++}});
  if(n&&r/n>=.7){sfx('win');confetti(90)}else sfx(n?'no':'tap');toast(`${r}/${n} câu đúng hoàn toàn`);render();return}
 if(d.redoall){ALL.find(x=>x.id===d.redoall).qs.forEach(q=>{delete st.chk[q.id];q.items.forEach(i=>delete st.ans[i]);});act=null;sfx('tap');save();render();return}
 if(d.fold){st.fold[d.fold]=!st.fold[d.fold];save();render();return}
 if(d.radio){radio===d.radio?stopRadio():startRadio(d.radio);return}
 if(d.stall){stepStop();stepSet(d.stall,-1);sfx('tap');return}
 if(d.stp){const S=STEP[d.stp];stepStop();stepSet(d.stp,(S.cur<0&&+d.v<0?S.cap.length:S.cur)+ +d.v);sfx('tap');if(S.cur>=0)speak(S.cap[S.cur][0]);return}
 if(d.stplay){stepPlay(d.stplay);return}
 if(b.id==='cele'){sfx('win');confetti(120);return}
 if(b.id==='wipe'){if(b.dataset.sure){st.ans={};st.chk={};st.rev={};save();render()}else{b.dataset.sure=1;b.textContent='Bấm lần nữa để xoá';b.className='btn red'}return}
});
view.addEventListener('input',e=>{const t=e.target;if(t.dataset.inp){st.ans[t.dataset.inp]=t.value;save()}});
view.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.inp&&e.target.tagName==='INPUT'){e.preventDefault();check(e.target.dataset.inp.split('_')[0])}});
function readOpts(o){let i=0;const go=()=>{if(i<o.length)speak(o[i++],()=>setTimeout(go,350))};go()}
/* underlined vocab popup */
function vpop(el){const v=VD[el.dataset.vw];if(!v)return;const p=$('#vpop');p.innerHTML=`<span style="font-size:1.5em">${v.c}</span> <b class="w">${v.w}</b> ${say(v.w)}<br><span class="pos">(${v.pos})</span> <span class="ipa">${v.ipa}</span><br><span class="vn">${v.vi}</span><br><small>${mf(v.e)}</small><br><small>💡 ${mf(v.h)}</small>${v.t?`<br><small>⚠️ ${v.t}</small>`:''}`;
 const r=el.getBoundingClientRect();p.classList.add('on');const pw=p.offsetWidth;p.style.left=Math.max(8,Math.min(innerWidth-pw-8,r.left+r.width/2-pw/2))+'px';p.style.top=(r.bottom+scrollY+8)+'px';sfx('tap');speak(v.w)}

/* radio: read the vocab list of one topic */
let radio=null,ri=0;
function startRadio(id){stopRadio();radio=id;ri=0;st.fold[id]=false;const y=scrollY;render();scrollTo(0,y);step()}
function step(){document.querySelectorAll('.vcard.play').forEach(x=>x.classList.remove('play'));const t=TOP.find(x=>x.id===radio);if(!t||ri>=t.voc.length){stopRadio();return}
 const el=document.getElementById(`v-${t.id}-${ri}`);if(el){el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'})}speak(t.voc[ri].w,()=>{ri++;setTimeout(step,800)})}
function stopRadio(){if(!radio)return;radio=null;stopAll();document.querySelectorAll('.vcard.play').forEach(x=>x.classList.remove('play'));document.querySelectorAll('[data-radio]').forEach(b=>b.textContent='📻 Radio')}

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
function showName(n){const el=$('#drop');el.textContent='🎲 '+n;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');sfx('pick');confetti(30);clearTimeout(showName.t);showName.t=setTimeout(()=>el.classList.remove('on'),1900);st.cur=n;save();head()}
$('#bRand').onclick=()=>{if(st.mode==='solo'){showName(st.solo||DEF);return}const L=live().map(s=>s.n);if(!L.length){toast('Thêm danh sách lớp trước nha!');board();$('#ovBoard').classList.add('on');return}
 let pool=L.filter(n=>!st.called.includes(n));if(!pool.length){st.called=[];pool=L}const n=rnd(pool);st.called.push(n);
 let k=0;const el=$('#drop');const spin=()=>{el.textContent='🎲 '+rnd(L);el.classList.add('on');sfx('tap');if(++k<8)setTimeout(spin,80+k*12);else showName(n)};spin()};
$('#bPick').onclick=()=>{const L=st.mode==='solo'?[st.solo||DEF]:live().map(s=>s.n);$('#pickList').innerHTML=L.length?L.map(n=>`<button class="btn ghost" data-pk="${esc(n)}">${esc(n)}</button>`).join(''):'<p>Chưa có danh sách lớp.</p>';$('#ovPick').classList.add('on')};
$('#pickList').onclick=e=>{const b=e.target.closest('[data-pk]');if(!b)return;$('#ovPick').classList.remove('on');showName(b.dataset.pk)};
function head(){$('#bClass').textContent=st.mode==='solo'?(st.solo||DEF):(window.PU_CLASS&&CLS!=='chung'?CLS:'Lớp 8')+(st.cur?' · đang gọi: '+st.cur:'')}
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

if(window.PU_MODE)$('#modeSeg').style.display='none';

/* list of every spoken text (for recording natural voice) */
window.RP_SAYS=()=>{const W=new Set(),out=new Set();const add=x=>{const c=clean(x);if(c)out.add(c)};
 VL.forEach(v=>{add(v.w);W.add(clean(v.w));add(v.e);add(v.x)});TOP.forEach(t=>{t.notes.forEach(n=>{if(n.say)add(n.say===true?n.html:n.say);if(n.st)G.ST[n.st].cap.forEach(c=>add(c[0]))});if(t.read)t.read.replace(/<p>([\s\S]*?)<\/p>/g,(m,x)=>{add(x)})});G.LABSAY().forEach(add);
 ALL.forEach(t=>t.qs.forEach(q=>{add(q.q);if(q.t==='m')q.o.forEach(add);if(q.bank)q.bank.forEach(add)}));return [...out]};

$('#bBi').onclick=()=>{st.bi=!st.bi;save();sfx('tap');render();toast(st.bi?'Đã bật song ngữ Anh – Việt':'Đã tắt tiếng Việt')};
head();render();
}
