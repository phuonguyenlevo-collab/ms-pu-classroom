/* Forces 1 + 2 · app (khung bài Graphs 1 & 2 + lab chuyển động, mô hình 3D lực) */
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
 .replace(/\s*\((N|m|s|kg|ft|m\/s|km\/h|m\/s²)\)/g,'').replace(/\bF = ma\b/g,'F equals m a').replace(/m\/s²/g,' metres per second squared').replace(/km\/h/g,' kilometres per hour').replace(/m\/s\b/g,' metres per second').replace(/(\d) ?N\b/g,'$1 newtons').replace(/(\d) ?kg\b/g,'$1 kilograms').replace(/(\d) ?ft\b/g,'$1 feet').replace(/(\d) ?km\b/g,'$1 kilometres').replace(/(\d) ?cm\b/g,'$1 centimetres').replace(/(\d) ?m\b/g,'$1 metres').replace(/(\d) ?s\b/g,'$1 seconds').replace(/(\d) ?h\b/g,'$1 hours').replace(/²/g,' squared').replace(/₁/g,' 1').replace(/(\d)(st|nd|rd) law/g,'$1$2 law')
 .replace(/[₁]/g,' 1').replace(/[₂]/g,' 2').replace(/⁴/g,' to the power of 4').replace(/½/g,' a half ').replace(/(\d)\/(\d)/g,'$1 over $2')
 .replace(/\(\s*([−-]?\d+(?:\.\d+)?)\s*,\s*([−-]?\d+(?:\.\d+)?)\s*\)/g,' $1, $2 ').replace(/−(?=[\dx(])/g,'negative ').replace(/ − /g,' minus ').replace(/ ÷ /g,' divided by ').replace(/ × /g,' times ').replace(/≈/g,' about ')
 .replace(/\b([Qq]uadrants?) (IV|III|II|I)\b/g,(m,q,r)=>q+' '+{I:'one',II:'two',III:'three',IV:'four'}[r]).replace(/\by = /g,'y equals ').replace(/\b(\d)x\b/g,'$1 x').replace(/\(\+, \+\)/g,'positive, positive').replace(/\(−, \+\)/g,'negative, positive').replace(/\(−, −\)/g,'negative, negative').replace(/\(\+, −\)/g,'positive, negative')
 .replace(/[\u{1F000}-\u{1FFFF}☀-➿⬀-⯿️‍]/gu,' ').replace(/→|➜/g,' gives ').replace(/ \+ /g,' plus ').replace(/ = /g,' equals ')
 .replace(/\be\.g\./g,'for example').replace(/…/g,' blank ').replace(/_{2,}/g,' blank ').replace(/ \? /g,' what ').replace(/[“”"]/g,'').replace(/[‘’]/g,"'").replace(/ – | — /g,', ').replace(/·/g,',')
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
const KEY='pu-s7-forces-v1';
let st=null;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!st.ans)st={tab:'home',zoom:150,ans:{},chk:{},rev:{},mode:'group',solo:'',roster:[],called:[],cur:'',tmin:45,fold:{}};
if(!st.lab)st.lab={m:2,b:-1,A:[-2,-1],B:[2,5]};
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
 if(q.t==='g')q.gn=q.need.pts.length+(q.need.line?1:0)+(q.sc?1:0);
 const n=q.t==='l'||q.t==='cz'?q.keys.length:q.t==='mt'?q.L.length:q.t==='cat'?q.it.length:q.t==='nb'||q.t==='tb'?q.a.length:q.t==='g'?q.gn:1;
 q.items=n>1||['l','cz','mt','cat','nb','tb','g'].includes(q.t)?Array.from({length:n},(_,j)=>q.id+'_'+j):[q.id];
 if(q.keys)q.bank=shuf(q.keys.concat(q.x||[]),q.id)}));
const pnum=v=>{let s=String(v==null?'':v).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(',','.');if(!s)return NaN;const f=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);if(f)return +f[1]/ +f[2];if(s==='½')return .5;if(s==='-')return NaN;return /^-?\d*\.?\d+$/.test(s)?+s:NaN};
const near=(a,b)=>Math.abs(a-b)<1e-6;
const gA=q=>st.ans[q.id]||{p:[],l:[]};
const onLine=(L,m,b)=>near(L[1],m*L[0]+b)&&near(L[3],m*L[2]+b);
const scOf=q=>q.sc?st.ans[q.id+'#sc']:null;
/* data value of a stored point (the board stores grid steps when the student chooses the scale) */
function gEval(q){const A=gA(q);const pts=A.p.map(p=>[p[0],p[1]]);const ls=A.l.map(L=>[L[0],L[1],L[2],L[3]]);
 const hit=q.need.pts.map(P=>pts.findIndex(p=>near(p[0],P[0])&&near(p[1],P[1])));
 const stray=pts.map((p,i)=>hit.includes(i)?-1:i).filter(i=>i>=0);
 const lineOk=q.need.line?ls.findIndex(L=>onLine(L,q.need.line[0],q.need.line[1])):-1;
 return {pts,ls,hit,stray,lineOk}}
const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const jx=iid=>+String(iid).split('_')[1];
function itemOk(q,iid){const v=st.ans[iid],j=jx(iid);
 if(q.t==='m')return v===q.a;
 if(q.t==='l'||q.t==='cz')return v===q.keys[j];
 if(q.t==='mt')return v===q.a[j];
 if(q.t==='cat')return v===q.it[j][1];
 if(q.t==='tick')return (v||[]).slice().sort().join(',')===q.a.slice().sort().join(',');
 if(q.t==='n'){const n=pnum(v);return !isNaN(n)&&Math.abs(n-q.a)<=(q.tol||1e-6)}
 if(q.t==='nb'||q.t==='tb'){const n=pnum(v);return !isNaN(n)&&near(n,q.a[j])}
 if(q.t==='g'){const E=gEval(q),np=q.need.pts.length;if(q.sc&&j===q.gn-1)return (q.sc.a||[]).includes(scOf(q));if(q.sc&&!scOf(q))return false;
  if(j<np)return E.hit[j]>=0;return E.lineOk>=0}
 if(q.t==='t'){if(st.ans[q.id+'#ok'])return true;const s=norm(v);return !!s&&q.acc.some(ws=>ws.every(w=>s.includes(w)))}
 return false}
const answered=(q,iid)=>{if(q.t==='g'){const A=gA(q);return A.p.length+A.l.length>0}const v=st.ans[iid];return q.t==='tick'?(v||[]).length>0:v!=null&&v!==''};
function topScore(t){let d=0,n=0;t.qs.forEach(q=>q.items.forEach(i=>{n++;if(st.chk[q.id]&&itemOk(q,i))d++}));return{d,n}}
window.PU_GETSCORE=()=>{let dung=0,tong=0,chua=0;ALL.forEach(t=>t.qs.forEach(q=>q.items.forEach(i=>{tong++;if(itemOk(q,i))dung++;if(!answered(q,i))chua++})));
 const lop=st.mode==='group'&&st.roster.length?Object.fromEntries(st.roster.map(s=>[s.n,s.p])):null;return{dung,tong,chua,lop}};

/* ---------- figures ---------- */
const svg=d=>{const D=G.D[d];return `<svg viewBox="${D.v}" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${D.g}</svg>`};
const vb=d=>G.D[d].v.split(' ').map(Number);
const showTags=(d,upto,lk)=>{const L=G.LB[d];if(!L)return '';const [,,W,H]=vb(d);return L.map((s,j)=>{const k=lk?lk[j]:j;return `<span class="slot show${upto!=null&&k>upto?' hid':''}" data-lk="${k}" style="left:${s[0]/W*100}%;top:${s[1]/H*100}%">${s[2]}</span>`}).join('')};

/* ---------- render a question ---------- */
function slotBtn(q,j,extra){const iid=q.id+'_'+j,v=st.ans[iid],c=st.chk[q.id];let cl='slot';if(act===iid)cl+=' act';if(v)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-slot="${iid}" ${extra||''}><b>${j+1}</b>${v?esc(v):'?'}</button>`}
function bankHTML(q){const used=new Set(q.items.map(i=>st.ans[i]).filter(Boolean));return `<div class="bank">${q.bank.map(w=>`<button class="chip${used.has(w)?' used':''}" data-chip="${q.id}" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`}
const N=GR.num,EQ=GR.eq;
function subst(m,b,x){const xs=x<0?`(${N(x)})`:N(x);const mm=m===1?xs:m===-1?`${N(-1).replace('1','')}${xs}`:`${N(m)}×${xs}`;return b?`${mm} ${b<0?'−':'+'} ${Math.abs(b)}`:mm}
function box(q,j){const iid=q.id+'_'+j,c=st.chk[q.id];const cl=c?(itemOk(q,iid)?' okf':' badf'):'';return `<input class="inp nbx${cl}" data-inp="${iid}" value="${esc(st.ans[iid]||'')}" inputmode="text" autocomplete="off" placeholder="?">`}
const qAll=q=>q.items.every(i=>itemOk(q,i))&&(q.t!=='g'||gEval(q).stray.length===0);
/* ---------- graph board question ---------- */
const TOOL={},ANC={},HIST={};
function bSpec(q){const g=q.gr;if(!q.sc)return g;const ch=scOf(q);return ch?Object.assign({},g,{y:[0,q.sc.n*ch],sy:ch}):Object.assign({},g,{hideY:true})}
function gHTML(q){const c=st.chk[q.id],tool=TOOL[q.id]||'p',A=gA(q);let fb=null;
 if(c){const E=gEval(q);fb={show:!qAll(q),pts:q.need.pts,lines:q.need.line?[q.need.line]:[],goodP:E.hit.filter(i=>i>=0),badP:E.stray,goodL:E.lineOk>=0?[E.lineOk]:[],badL:A.l.map((L,i)=>i).filter(i=>i!==E.lineOk)}}
 const sc=q.sc?`<div class="scrow"><b>📏 Chia thang trục y</b> (${q.sc.n} ô): 1 ô = ${q.sc.o.map(v=>`<button class="chip${scOf(q)===v?' on':''}" data-sc="${q.id}" data-v="${v}">${v}</button>`).join('')}</div>`:'';
 const tools=[['p','● Chấm điểm'],['l','📏 Kẻ đường thẳng'],['e','🧽 Tẩy']].map(([k,l])=>`<button class="tool${tool===k?' on':''}" data-tool="${q.id}" data-v="${k}">${l}</button>`).join('')+`<button class="tool" data-gundo="${q.id}">↶ Hoàn tác</button><button class="tool" data-gclr="${q.id}">🗑 Xoá hết</button>`;
 const hint={p:'Bấm vào chỗ hai đường kẻ cắt nhau để chấm điểm (bấm lại điểm đó để xoá).',l:ANC[q.id]?'Bấm điểm thứ hai để kẻ đường thẳng đi qua hai điểm.':'Bấm 2 điểm trên lưới: máy kẻ đường thẳng đi qua 2 điểm đó (như dùng thước).',e:'Bấm vào điểm hoặc đường thẳng muốn xoá.'}[tool];
 return `<div class="gq">${sc}<div class="toolbar">${tools}</div><div class="dwrap gwrap bwrap" data-gq="${q.id}">${GR.board(bSpec(q),A,ANC[q.id],fb)}</div><p class="hint">${q.sc&&!scOf(q)?'👆 Chọn thang chia trục y trước nha!':hint}</p></div>`}
function gDet(q){const E=gEval(q);const L=[];
 if(q.sc)L.push(`<li class="${itemOk(q,q.id+'_'+(q.gn-1))?'y':'n'}">Thang trục y: 1 ô = ${scOf(q)||'?'} ${itemOk(q,q.id+'_'+(q.gn-1))?'✓':'→ nên chọn '+q.sc.best}</li>`);
 q.need.pts.forEach((p,j)=>L.push(`<li class="${E.hit[j]>=0?'y':'n'}">(${N(p[0])}, ${N(p[1])}) ${E.hit[j]>=0?'✓':'– chưa chấm đúng'}</li>`));
 if(q.need.line)L.push(`<li class="${E.lineOk>=0?'y':'n'}">Đường thẳng ${EQ(q.need.line[0],q.need.line[1])} ${E.lineOk>=0?'✓':'– chưa kẻ đúng'}</li>`);
 if(E.stray.length)L.push(`<li class="n">Có ${E.stray.length} điểm thừa / sai (màu đỏ)</li>`);
 return `<ul class="why">${L.join('')}</ul>${qAll(q)?'':'<p class="pos">Đáp án đúng hiện bằng nét đứt màu xanh trên lưới.</p>'}`}
function gTap(q,svg,ev){if(st.chk[q.id]){toast('Bấm “Làm lại” để vẽ lại nha!');return}if(q.sc&&!scOf(q)){toast('Chọn thang chia trục y trước nha!');sfx('no');return}
 const h=GR.hit(bSpec(q),svg,ev);if(!h)return;const A=JSON.parse(JSON.stringify(gA(q))),tool=TOOL[q.id]||'p';const before=JSON.stringify(A);
 const same=(p)=>near(p[0],h.x)&&near(p[1],h.y);
 if(tool==='p'){const i=A.p.findIndex(same);if(i>=0)A.p.splice(i,1);else A.p.push([h.x,h.y]);sfx(i>=0?'tap':'pick')}
 else if(tool==='l'){const a=ANC[q.id];if(!a){ANC[q.id]=[h.x,h.y];sfx('tap');reQ(q.id);return}if(same(a)){delete ANC[q.id];reQ(q.id);return}A.l.push([a[0],a[1],h.x,h.y]);delete ANC[q.id];sfx('pick')}
 else{const i=A.p.findIndex(same);if(i>=0)A.p.splice(i,1);else if(A.l.length){const g=GR.geo(bSpec(q));const d=A.l.map(L=>{const x1=g.X(L[0]),y1=g.Y(L[1]),x2=g.X(L[2]),y2=g.Y(L[3]);return Math.abs((y2-y1)*h.px-(x2-x1)*h.py+x2*y1-y2*x1)/Math.hypot(y2-y1,x2-x1)});const k=d.indexOf(Math.min(...d));if(d[k]<h.u*.8)A.l.splice(k,1)}sfx('tap')}
 if(JSON.stringify(A)!==before){(HIST[q.id]=HIST[q.id]||[]).push(before);st.ans[q.id]=A;save()}reQ(q.id)}
function qHTML(q){const c=st.chk[q.id];let body='';
 if(q.t==='m'){const showM=st.rev['m_'+q.id];body=`<div class="opts${q.o.length===2?' tf':''}">${q.o.map((o,i)=>{let cl='opt';if(st.ans[q.id]===i)cl+=' sel';if(c){if(i===q.a)cl+=' ok';else if(st.ans[q.id]===i)cl+=' bad'}return `<button class="${cl}" data-mc="${q.id}" data-i="${i}"><span class="l"><b class="k">${L4[i]}</b><span>${o}</span></span>${showM&&q.m?`<span class="m">${q.m[i]}</span>`:''}</button>`}).join('')}</div>`}
 else if(q.t==='l'){const [,,W,H]=vb(q.d);
  body=`<div class="labq"><div class="dwrap">${svg(q.d)}${q.s.map((s,j)=>slotBtn(q,j,`style="left:${s[0]/W*100}%;top:${s[1]/H*100}%"`)).join('')}</div>${bankHTML(q)}<p class="hint">Bấm một ô số trên hình, rồi bấm từ đúng trong khung. Bấm lại ô đã điền để xoá.</p></div>`}
 else if(q.t==='cz'){let j=-1;const txt=q.txt.replace(/\{\{[^}]+\}\}/g,()=>{j++;return slotBtn(q,j,'data-inl="1"').replace('class="slot','class="slot inl')});
  body=`<div class="czwrap"><p class="cz">${txt}</p>${VIZ[q.id]&&st.rev['z_'+q.id]?viB(VIZ[q.id],'p'):''}${bankHTML(q)}<p class="hint">Bấm ô trống rồi bấm từ trong khung (hoặc bấm từ là tự điền vào ô trống kế tiếp).</p></div>`}
 else if(q.t==='mt'){body=`<div class="mt"><div class="mtl">${q.L.map((l,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];let cl='mrow';if(act===iid)cl+=' act';if(v!=null)cl+=' fill';if(c)cl+=itemOk(q,iid)?' okf':' badf';return `<button class="${cl}" data-mrow="${iid}"><b class="mn">${j+1}</b><span>${vw(l)}</span><b class="ml">${v!=null?L4[v]:'?'}</b></button>`}).join('')}</div>
  <div class="mtr">${q.R.map((r,i)=>{const used=q.items.some(x=>st.ans[x]===i);return `<button class="mdef${used?' used':''}" data-mdef="${q.id}" data-i="${i}"><b class="k">${L4[i]}</b><span>${vw(r)}${q.Rv?viB(q.Rv[i],'small'):''}</span></button>`}).join('')}</div></div><p class="hint">Bấm một dòng bên trái, rồi bấm định nghĩa đúng bên phải.</p>`}
 else if(q.t==='cat'){body=`<div class="cat">${q.it.map((it,j)=>{const iid=q.id+'_'+j,v=st.ans[iid];const cl=c?(itemOk(q,iid)?' okf':' badf'):'';return `<div class="crow${cl}"><span class="ct"><b>${j+1}.</b> ${vw(it[0])}</span><span class="cb">${q.o.map((o,i)=>`<button class="cbtn c${i}${v===i?' on':''}" data-cat="${iid}" data-i="${i}">${o}</button>`).join('')}</span></div>`}).join('')}</div>`}
 else if(q.t==='tick'){const v=st.ans[q.id]||[];body=`<div class="opts">${q.o.map((o,i)=>{const on=v.includes(i);let cl='tick'+(on?' sel':'');if(c){if(q.a.includes(i))cl+=' okf';else if(on)cl+=' badf'}return `<button class="${cl}" data-tick="${q.id}" data-i="${i}"><span class="bx">${on?'✓':''}</span><span>${vw(o)}</span></button>`}).join('')}</div>`}
 else if(q.t==='n'||q.t==='t'){const cl=c?(itemOk(q,q.id)?'okf':'badf'):'';body=q.t==='t'?`<textarea class="inp ${cl}" rows="2" data-inp="${q.id}" placeholder="Type your answer…">${esc(st.ans[q.id]||'')}</textarea>`:`<div class="row"><input class="inp ${cl}" style="max-width:10em" data-inp="${q.id}" value="${esc(st.ans[q.id]||'')}" inputmode="text" placeholder="Số…" autocomplete="off">${q.u?`<b>${q.u}</b>`:''}</div>`}
 else if(q.t==='nb'){let j=-1;body=`<div class="nbw">${q.tpl.replace(/_/g,()=>{j++;return box(q,j)})}</div>`}
 else if(q.t==='tb'){const hint=c||st.rev['h_'+q.id];body=`<div class="tbw"><table class="vt"><tr><th>x</th>${q.xs.map(x=>`<td>${N(x)}</td>`).join('')}</tr>${hint?`<tr class="sub"><th>${EQ(q.m,q.b)}</th>${q.xs.map(x=>`<td>${subst(q.m,q.b,x)}</td>`).join('')}</tr>`:''}<tr><th>y</th>${q.xs.map((x,j)=>`<td>${box(q,j)}</td>`).join('')}</tr>${c?`<tr class="sub"><th>(x, y)</th>${q.xs.map((x,j)=>`<td>(${N(x)}, ${N(q.a[j])})</td>`).join('')}</tr>`:''}</table></div>`}
 else if(q.t==='g')body=gHTML(q);
 let fb='';
 if(c){const all=qAll(q);const nOk=q.items.filter(i=>itemOk(q,i)).length;
  let det='';if(q.t==='g')det=gDet(q);else if(q.t==='l')det=`<ul class="why">${q.s.map((s,j)=>`<li class="${itemOk(q,q.id+'_'+j)?'y':'n'}"><b>${j+1}. ${s[2]}</b> – ${s[3]}</li>`).join('')}</ul>`;
  fb=`<div class="fb ${all?'good':'nope'}"><strong>${esc(c)}</strong> ${q.items.length>1?`(${nOk}/${q.items.length} đúng)`:''} ${all||q.t==='l'||q.t==='g'?'':'<br>Đáp án: <b>'+keyText(q)+'</b>'}${det}<p>${q.t==='t'?'<b>Gợi ý đáp án:</b> '+q.m+'<br>':''}${q.e||''}</p>${q.t==='t'&&!all?`<div class="qa"><button class="btn" data-grade="${q.id}">Cô chấm: Đạt ✓</button></div>`:''}</div>`}
 const zh=q.t==='cz'&&VIZ[q.id]?`<button class="btn ghost" data-zh="${q.id}">${st.rev['z_'+q.id]?'Ẩn tiếng Việt':'🇻🇳 Gợi ý tiếng Việt'}</button>`:'';
 const hb=q.t==='tb'&&!c?`<button class="btn ghost" data-hint="${q.id}">${st.rev['h_'+q.id]?'Ẩn gợi ý':'💡 Gợi ý cách thay số'}</button>`:'';
 const mean=q.t==='m'&&q.m?`<button class="btn gold" data-mean="${q.id}">${st.rev['m_'+q.id]?'Ẩn nghĩa':'Hiện nghĩa & nghe'}</button>`:'';
 const tag={m:'🔤 Choose',l:'🏷️ Label',cz:'🧩 Fill in',mt:'🔗 Match',cat:'🗂️ Sort',tick:'☑️ Tick',n:'🧮 Number',t:'✏️ Write',nb:'🧮 Numbers',tb:'📋 Table',g:'📈 Draw'}[q.t];
 return `<div class="q" id="b-${q.id}"><div class="qt"><span class="qn">${q.n||q.k}</span><span class="tag">${tag}</span> ${vw(q.q)} ${say(q.q)}</div>${q.fig?`<div class="dwrap gwrap qfig">${GR.svg(q.fig)}</div>`:''}${q.svg?`<div class="dwrap qfig qsvg">${q.svg}</div>`:''}${body}
 <div class="qa"><button class="btn" data-chk="${q.id}">Check</button>${mean}${zh}${hb}<button class="btn ghost" data-redo="${q.id}">Làm lại</button></div>${fb}</div>`}
function keyText(q){if(q.t==='nb'){let j=0;return q.tpl.replace(/_/g,()=>GR.frac(q.a[j++])).replace(/&nbsp;/g,' ')}
 if(q.t==='tb')return q.xs.map((x,j)=>`(${N(x)}, ${N(q.a[j])})`).join(' ');
 if(q.t==='g')return (q.sc?`1 ô = ${q.sc.best} · `:'')+(q.need.pts.length?'Điểm: '+q.need.pts.map(p=>`(${N(p[0])}, ${N(p[1])})`).join(' '):'')+(q.need.line?(q.need.pts.length?' · ':'')+'Đường thẳng '+EQ(q.need.line[0],q.need.line[1]):'');
 if(q.t==='n')return GR.frac(q.a)+(q.u?' '+q.u:'');if(q.t==='m')return L4[q.a]+'. '+q.o[q.a];if(q.t==='l'||q.t==='cz')return q.keys.map((s,j)=>`${j+1}. ${s}`).join(' · ');
 if(q.t==='mt')return q.L.map((l,j)=>`${j+1}–${L4[q.a[j]]}`).join(' · ');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${q.o[it[1]]}`).join(' · ');
 if(q.t==='tick')return q.a.map(i=>q.o[i]).join(', ');if(q.t==='n')return q.a+' '+(q.u||'');if(q.t==='t')return q.m;return ''}
function keyFull(q){if(q.t==='mt')return q.L.map((l,j)=>`${j+1}. ${l} → <b>${L4[q.a[j]]}</b> (${vw(q.R[q.a[j]])})`).join('<br>');if(q.t==='cat')return q.it.map((it,j)=>`${j+1}. ${it[0]} → <b>${q.o[it[1]]}</b>`).join('<br>');return '<b>'+keyText(q)+'</b>'}
const reQ=id=>{const el=document.getElementById('b-'+id);if(!el)return;el.outerHTML=qHTML(Q[id]);tabs()};

/* ---------- notes: step-by-step graph animations (with pause), tables, labs ---------- */
const STEP={};let stepN=0;
function stepHTML(n){const id='s'+(stepN++);const s=n.gs||G.ST[n.st];STEP[id]={cap:s.cap,cur:-1,tok:0};
 return `<div class="stepper" id="${id}"><div class="dwrap${s.svg?' phs':' gwrap'}">${s.svg||GR.svg(s.fig)}</div>
 <div class="row stc"><button class="btn ghost" data-stp="${id}" data-v="-1">◀ Lùi</button><button class="btn" data-stplay="${id}">▶ Xem từng bước</button><button class="btn ghost" data-stp="${id}" data-v="1">Tới ▶</button><button class="btn ghost" data-stall="${id}">Xem tất cả</button><span class="stn"></span></div>
 <div class="cap">${s.cap.map((c,k)=>`<p data-k="${k}"><b>${k+1}.</b> ${c[0]} ${say(c[0])}${viB(c[1],'span')}</p>`).join('')}</div></div>`}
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
function tabHTML(T){const ys=T.xs.map(x=>T.m*x+T.b);return `<table class="vt show"><tr><th>x</th>${T.xs.map(x=>`<td>${N(x)}</td>`).join('')}</tr><tr class="sub"><th>${EQ(T.m,T.b)}</th>${T.xs.map(x=>`<td>${subst(T.m,T.b,x)}</td>`).join('')}</tr><tr><th>y</th>${ys.map(y=>`<td><b>${GR.frac(y)}</b></td>`).join('')}</tr><tr class="sub"><th>(x, y)</th>${T.xs.map((x,j)=>`<td>(${N(x)}, ${GR.frac(ys[j])})</td>`).join('')}</tr></table>`}
/* lab 1: any equation y = mx + b, drawn step by step */
function eqLabBody(m,b){const xs=[-2,-1,0,1,2,3].filter(x=>Math.abs(m*x+b)<=8);const el=[],cap=[];
 xs.forEach((x,i)=>{const y=m*x+b;el.push({p:[x,y],t:`(${N(x)}, ${GR.frac(y)})`,k:i,tp:'nw'});cap.push([`x = ${N(x)}: y = ${subst(m,b,x)} = ${GR.frac(y)}. Plot (${N(x)}, ${GR.frac(y)}).`,`x = ${N(x)} thì y = ${GR.frac(y)}. Chấm điểm (${N(x)}, ${GR.frac(y)}).`])});
 el.push({ln:[m,b],k:xs.length,t:EQ(m,b)});cap.push(['Draw a straight line through the points.','Kẻ đường thẳng đi qua các điểm.']);
 return (xs.length?tabHTML({m,b,xs}):'')+stepHTML({gs:{fig:{x:[-6,6],y:[-8,8],el},cap}})}
/* lab 2: move two points → rise, run, gradient, midpoint, equation */
const LABG={x:[-6,6],y:[-6,6]};
function gradLabBody(){const [x1,y1]=st.lab.A,[x2,y2]=st.lab.B;const ru=x2-x1,ri=y2-y1;const el=[{sg:[x1,y1,x2,y2],c:'#5a1a0a',w:3}];
 if(ru&&ri)el.push({tri:[x1,y1,x2,y2]});
 let info=`<div class="li"><b>A</b> = (${N(x1)}, ${N(y1)}) &nbsp; <b>B</b> = (${N(x2)}, ${N(y2)})</div><div class="li">run = ${N(x2)} − ${x1<0?'('+N(x1)+')':x1} = <b>${N(ru)}</b></div><div class="li">rise = ${N(y2)} − ${y1<0?'('+N(y1)+')':y1} = <b>${N(ri)}</b></div>`;
 if(ru){const m=ri/ru,b=y1-m*x1;el.unshift({ln:[m,b],c:'#c0281b',w:3,arr:false});info+=`<div class="li big">gradient = <span class="fr"><i>${N(ri)}</i><i>${N(ru)}</i></span> = <b>${GR.frac(m)}</b> ${m>0?'↗':m<0?'↘':'→'}</div><div class="li">equation: <b>${EQ(m,b)}</b></div>`}
 else info+=`<div class="li big">run = 0 → đường thẳng đứng, không tính được gradient</div>`;
 const M=[(x1+x2)/2,(y1+y2)/2];el.push({p:M,t:`M (${GR.frac(M[0])}, ${GR.frac(M[1])})`,c:'#0b6b3a',tp:'se',r:6});info+=`<div class="li">midpoint M = (${GR.frac(M[0])}, ${GR.frac(M[1])})</div>`;
 el.push({p:[x1,y1],t:'A',c:'#1f5fae',tp:'nw',r:9},{p:[x2,y2],t:'B',c:'#1f5fae',tp:'nw',r:9});
 return `<div class="labg"><div class="dwrap gwrap bwrap" data-glab="1">${GR.svg(Object.assign({},LABG,{el}),'board')}</div><div class="labinfo">${info}<p class="hint" style="text-align:left">👆 Bấm vào lưới: điểm A hoặc B (điểm gần hơn) sẽ nhảy tới đó.</p></div></div>`}
function labHTML(k){if(k==='eq')return `<div class="lab" data-lab="eq"><div class="row labin"><b>y =</b><input class="inp lnum" id="labM" value="${esc(st.lab.m)}" inputmode="text"><b>x +</b><input class="inp lnum" id="labB" value="${esc(st.lab.b)}" inputmode="text"><button class="btn" data-labgo="1">▶ Vẽ từng bước</button></div><div class="labout">${eqLabBody(st.lab.m,st.lab.b)}</div></div>`;
 return `<div class="lab" data-lab="grad">${gradLabBody()}</div>`}
function noteHTML(n){let fig='';
 if(n.ph)fig=`<div class="phl" data-ph="${n.ph}"></div>`;else if(n.w3)fig=`<div class="f3" data-f3="${n.w3}"></div>`;else if(n.lab)fig=labHTML(n.lab);else if(n.gs||n.st)fig=stepHTML(n);else if(n.fig)fig=`<div class="dwrap gwrap">${GR.svg(n.fig)}</div>`;
 const sayT=n.say===true?plain(n.html):n.say;
 return `<div class="card note${fig||n.tab?' wide':''}"><h3>${n.h} ${sayT?say(sayT):''}</h3>${n.html?vw(n.html):''}${n.tab?tabHTML(n.tab):''}${fig}${viB(n.vi)}</div>`}

/* ---------- pages ---------- */
const tabList=()=>[['home','🏠'],...TOP.map(t=>[t.id,`${t.part===1?'F1':'F2'} · ${t.n.replace(/^Final Test · Forces \d/,'🏁 Final Test')}`]),['test',`🧧 Final Test`],['res',`🔑 Kết quả & Key`]];
function tabs(){$('#tabs').innerHTML=tabList().map(([id,l])=>{const t=ALL.find(x=>x.id===id);const sc=t?topScore(t):null;return `<button data-tab="${id}" class="${st.tab===id?'on':''}">${l}${sc?`<span class="cnt">${sc.d}/${sc.n}</span>`:''}</button>`}).join('')}
function home(){let D=0,N0=0;ALL.forEach(t=>{const s=topScore(t);D+=s.d;N0+=s.n});
 const gift=(t,lab)=>{const s=topScore(t);const pc=s.n?s.d/s.n:0;return `<button class="gift${t.id==='test'?' big':''}${/^ft[12]$/.test(t.id)?' fin':''}" data-tab="${t.id}"><span class="gi">${t.ic}</span><span class="gn">${lab}${t.n}</span><span class="gv">${t.vn}</span><span class="bar"><i style="width:${pc*100}%"></i></span><span class="gs">${s.d}/${s.n} ⭐</span></button>`};
 const part=k=>TOP.filter(t=>t.part===k).map((t,i)=>gift(t,/^ft[12]$/.test(t.id)?'':(i+1)+'. ')).join('');
 return `<div class="hero"><div><p class="pos" style="margin:0">Science · Grade 7 · Exploring Science Physics p.134–135 · p.140–145</p><h1 class="title">Forces 1 + 2</h1>
 <div class="two"><div><p><b>🏃 Forces 1 · Speed &amp; Resistance</b></p><ul class="agenda"><li>Understand speed, velocity and acceleration</li><li>Calculate speed, distance and time</li><li>Define resistance and types of resistance</li></ul></div>
 <div><p><b>🍎 Forces 2 · Newton’s Laws of Motion</b></p><ul class="agenda"><li>Learn Newton’s Laws of Motion and forces</li><li>Calculate forces using F = ma</li><li>Build and race a balloon car</li></ul></div></div>
 <p class="pos"><b>${D}/${N0}</b> ý đã đúng ⭐</p></div>${G.SV(420,300,`<rect width="420" height="300" rx="24" fill="url(#gSky)"/><rect y="230" width="420" height="70" fill="#c9a57a"/>${G.bcar(250,232,.9,1.4)}${G.arrow(330,130,400,130,G.FC.push,8)}${G.arrow(110,130,40,130,G.FC.act,8)}`)}</div>
 <h2 class="sec ph">🏃 Forces 1 · Speed &amp; Resistance</h2><div class="gifts">${part(1)}</div>
 <h2 class="sec ph">🍎 Forces 2 · Newton’s Laws of Motion</h2><div class="gifts">${part(2)}</div>
 <h2 class="sec ph">🧧 Final Test · Forces 1 + 2</h2><div class="gifts">${gift(TEST,'')}</div>`}
function vocabHTML(t){const f=st.fold[t.id];return `<div class="card"><div class="row" style="justify-content:space-between"><h2 class="sec">📖 Vocabulary · ${t.voc.length} words</h2><div class="row"><button class="btn gold" data-radio="${t.id}">${radio===t.id?'⏹ Dừng Radio':'📻 Radio'}</button><button class="btn ghost" data-fold="${t.id}">${f?'Mở rộng':'Thu gọn'}</button></div></div>
 ${f?'':t.voc.map((v,i)=>`<div class="vrow" id="v-${t.id}-${i}"><b class="pos">${i+1}</b><div><span class="w">${v[0]}</span> ${say(v[0])}</div><div><span class="pos">(${v[1]})</span> <span class="ipa">${v[2]}</span></div><div class="vn">${v[3]}</div></div>`).join('')}</div>`}
const tools=id=>`<div class="row" style="margin:.3em 0 .8em"><button class="btn" data-chkall="${id}">Check cả phần</button><button class="btn ghost" data-redoall="${id}">Làm lại phần này</button></div>`;
const PART={A:'Part A · Multiple choice (10)',B:'Part B · Forces & arrows',C:'Part C · Speed, acceleration & graphs',D:'Part D · F = ma',E:'Part E · Newton’s laws in real life'};
function topicHTML(t){const i=ALL.indexOf(t),nx=ALL[i+1];
 const head=`<div class="thead"><span class="ticon">${t.ic}</span><div><h1 class="title">${t.id==='test'||/^ft[12]$/.test(t.id)?'':'Forces '+t.part+' · '}${t.n}</h1><p class="lead">${t.vn}</p></div></div>`;
 if(t.id==='test'){let lp='';return head+`<div class="card info">⏱ Gợi ý: 45 phút. Có máy tính bỏ túi thì càng tốt nha – nháp phép tính ra vở rồi điền số. Bấm đồng hồ trên thanh đỏ để bắt đầu. Làm xong bấm <b>Check cả phần</b> rồi xem <b>Kết quả & Key</b>.</div>`+tools(t.id)+t.qs.map(q=>{const h=q.part!==lp?`<h2 class="sec">${PART[q.part]}</h2>`:'';lp=q.part;return h+qHTML(q)}).join('')+`<div class="next"><button class="btn red" data-tab="res">Xem kết quả & key →</button></div>`}
 const qs=`<h2 class="sec" id="prac-${t.id}">🎯 Practice · ${t.qs.length} bài</h2>${tools(t.id)}`;
 const body=t.read?`<div class="split rd"><div class="card passage">${(()=>{let pi=0;return vw(t.read).replace(/<p>([\s\S]*?)<\/p>/g,(m,x)=>`<p>${x} ${say(x)}${viB(VIR[pi++],'span')}</p>`)})()}</div><div>${qs}${t.qs.map(qHTML).join('')}</div></div>`:`${qs}${t.qs.map(qHTML).join('')}`;
 return head+`<div class="jump">${t.voc.length?`<a href="#voc-${t.id}">📖 Vocab</a>`:''}${t.notes.length?`<a href="#notes-${t.id}">📝 Bài giảng</a>`:''}<a href="#prac-${t.id}">🎯 Practice</a></div>
 ${t.voc.length?`<div id="voc-${t.id}">${vocabHTML(t)}</div>`:''}${t.notes.length?`<h2 class="sec" id="notes-${t.id}">📝 Bài giảng · xem hình động từng bước</h2><div class="notes">${t.notes.map(noteHTML).join('')}</div>`:''}
 ${body}<div class="next"><button class="btn red" data-tab="${nx.id}">Tiếp theo: ${nx.n} →</button></div>`}
function resHTML(){let D=0,N=0;const rows=ALL.map(t=>{const s=topScore(t);D+=s.d;N+=s.n;return `<tr><td>${t.ic} ${t.n}</td><td style="width:38%"><div class="bar"><i style="width:${s.n?s.d/s.n*100:0}%"></i></div></td><td style="text-align:right;white-space:nowrap"><b>${s.d}</b>/${s.n}</td></tr>`}).join('');const pc=N?Math.round(D/N*100):0;
 return `<h1 class="title">Kết quả & Key đáp án</h1><div class="card"><div class="row"><span class="big">${pc}%</span><div><b>${D}/${N} ý đúng</b> (tính các câu đã Check)<br><span class="pos">${pc>=85?'Hiểu bài rồi nè! 🌸':pc>=60?'Khá lắm, ôn lại phần còn sai nha.':'Xem lại bài giảng rồi làm lại nhé.'}</span></div></div></div><div class="card"><table>${rows}</table></div>
 <div class="row"><button class="btn gold" id="cele">🎉 Ăn mừng</button><button class="btn ghost" id="wipe">Xoá toàn bộ bài làm</button></div>
 <h2 class="sec">🔑 Key chi tiết · Final Test</h2>${TEST.qs.map(q=>`<div class="card"><b class="qn">${q.n}</b> ${vw(q.q)}<div style="margin-top:.3em">${keyFull(q)}</div>${q.t==='m'?'':`<p class="pos" style="margin:.3em 0 0">${q.e||''}</p>`}</div>`).join('')}
 <h2 class="sec">🔑 Key · Practice từng phần</h2>${TOP.map((t,i)=>`<details class="card"><summary><b>${i+1}. ${t.n}</b></summary>${t.qs.map(q=>`<div class="kq"><b>${q.k}.</b> ${vw(q.q)}<br>${keyFull(q)}<br><span class="pos">${q.e||''}</span></div>`).join('')}</details>`).join('')}`}
const view=$('#view');
let mounted=[];
function mount3d(){mounted.forEach(f=>{try{f()}catch(e){}});mounted=[];
 document.querySelectorAll('.phl').forEach(el=>{const L=G.LAB[el.dataset.ph];if(!L)return;el.innerHTML=L.html();try{const d=L.mount(el);mounted.push(()=>{if(typeof d==='function')d()})}catch(e){console.error(e)}});mountF3()}
function mountF3(){if(!window.P3F)return;document.querySelectorAll('.f3:empty').forEach(el=>{try{const o=P3F[el.dataset.f3](el);mounted.push(()=>o.dispose())}catch(e){console.error(e);el.innerHTML='<p class="hint">Máy này chưa hiển thị được 3D.</p>'}})}
document.addEventListener('p3f:ready',mountF3);
window.RP_SPEAK=(t,done)=>speak(t,done);window.RP_SFX=k=>sfx(k);
function render(){document.body.classList.toggle('nobi',!st.bi);const bb=$('#bBi');if(bb)bb.classList.toggle('off',!st.bi);tabs();view.style.fontSize=(16*st.zoom/100)+'px';$('#zv').textContent=st.zoom+'%';playing=null;
 if(st.tab==='home')view.innerHTML=home();else if(st.tab==='res')view.innerHTML=resHTML();else view.innerHTML=topicHTML(ALL.find(t=>t.id===st.tab)||TOP[0]);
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
const gq=e.target.closest('[data-gq]');if(gq&&e.target.closest('svg')){gTap(Q[gq.dataset.gq],gq.querySelector('svg'),e);return}
 const gl=e.target.closest('[data-glab]');if(gl&&e.target.closest('svg')){const h=GR.hit(LABG,gl.querySelector('svg'),e);if(h){const dA=Math.hypot(h.x-st.lab.A[0],h.y-st.lab.A[1]),dB=Math.hypot(h.x-st.lab.B[0],h.y-st.lab.B[1]);
  const k=dA<=dB?'A':'B',o=k==='A'?'B':'A';if(!(st.lab[o][0]===h.x&&st.lab[o][1]===h.y)){st.lab[k]=[h.x,h.y];save();sfx('pick');gl.closest('.lab').innerHTML=gradLabBody();const ru=st.lab.B[0]-st.lab.A[0],ri=st.lab.B[1]-st.lab.A[1];if(ru)speak(`rise ${ri}, run ${ru}. The gradient is ${GR.frac(ri/ru)}.`)}}return}
 const b=e.target.closest('button,a');if(!b){if(!e.target.closest('#vpop'))$('#vpop').classList.remove('on');return}const d=b.dataset;
 if(d.say!=null){speak(d.say);return}
 if(d.tab){stepStop();st.tab=d.tab;act=null;save();stopRadio();stopAll();render();scrollTo({top:0});return}
 if(d.close!=null){b.closest('.ov').classList.remove('on');return}
 if(d.mc){const q=Q[d.mc];if(st.chk[q.id])return;st.ans[q.id]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.tick){if(st.chk[d.tick])return;const v=st.ans[d.tick]||[],i=+d.i;st.ans[d.tick]=v.includes(i)?v.filter(x=>x!==i):v.concat(i);sfx('tap');save();reQ(d.tick);return}
 if(d.cat){const q=qOf(d.cat);if(st.chk[q.id])return;st.ans[d.cat]=+d.i;sfx('tap');save();reQ(q.id);return}
 if(d.slot||d.mrow){const iid=d.slot||d.mrow,q=qOf(iid);if(st.chk[q.id])return;if(st.ans[iid]!=null&&act===iid){delete st.ans[iid]}act=iid;sfx('tap');save();reQ(q.id);return}
 if(d.chip){const q=Q[d.chip];if(st.chk[q.id])return;const w=d.w;const target=act&&act.startsWith(q.id+'_')?act:nextEmpty(q);if(!target){toast('Bấm vào một ô trống trước nha!');return}
  q.items.forEach(i=>{if(st.ans[i]===w)delete st.ans[i]});st.ans[target]=w;act=nextEmpty(q,target);sfx('pick');speak(w);save();reQ(q.id);return}
 if(d.mdef){const q=Q[d.mdef];if(st.chk[q.id])return;const target=act&&act.startsWith(q.id+'_')?act:nextEmpty(q);if(!target){toast('Bấm một dòng bên trái trước nha!');return}
  st.ans[target]=+d.i;act=nextEmpty(q,target);sfx('pick');save();reQ(q.id);return}
 if(d.chk){check(d.chk);return}
 if(d.redo){const q=Q[d.redo];delete st.chk[q.id];delete st.ans[q.id+'#ok'];if(q.t==='g'){delete st.ans[q.id];delete st.ans[q.id+'#sc'];delete ANC[q.id];HIST[q.id]=[]}q.items.forEach(i=>delete st.ans[i]);act=null;sfx('tap');save();reQ(q.id);return}
 if(d.grade){const q=Q[d.grade];st.ans[q.id+'#ok']=1;st.chk[q.id]=praise(true);sfx('ok');confetti();save();reQ(q.id);return}
 if(d.zh){const k='z_'+d.zh;st.rev[k]=!st.rev[k];save();sfx('pick');reQ(d.zh);return}
 if(d.mean){const k='m_'+d.mean;st.rev[k]=!st.rev[k];save();if(st.rev[k]){sfx('pick');readOpts(Q[d.mean].o)}reQ(d.mean);return}
 if(d.chkall){const t=ALL.find(x=>x.id===d.chkall);let r=0,n=0;t.qs.forEach(q=>{const ok=check(q.id,true);if(ok!=null){n++;if(ok)r++}});
  if(n&&r/n>=.7){sfx('win');confetti(90)}else sfx(n?'no':'tap');toast(`${r}/${n} câu đúng hoàn toàn`);render();return}
 if(d.redoall){ALL.find(x=>x.id===d.redoall).qs.forEach(q=>{delete st.chk[q.id];q.items.forEach(i=>delete st.ans[i]);if(q.t==='g'){delete st.ans[q.id];delete st.ans[q.id+'#sc']}});act=null;sfx('tap');save();render();return}
 if(d.fold){st.fold[d.fold]=!st.fold[d.fold];save();render();return}
 if(d.radio){radio===d.radio?stopRadio():startRadio(d.radio);return}
 if(d.stall){stepStop();stepSet(d.stall,-1);sfx('tap');return}
 if(d.tool){TOOL[d.tool]=d.v;delete ANC[d.tool];sfx('tap');reQ(d.tool);return}
 if(d.gundo){const H=HIST[d.gundo];if(st.chk[d.gundo])return;if(H&&H.length){st.ans[d.gundo]=JSON.parse(H.pop());save();sfx('tap')}else toast('Hết bước để hoàn tác');delete ANC[d.gundo];reQ(d.gundo);return}
 if(d.gclr){if(st.chk[d.gclr])return;(HIST[d.gclr]=HIST[d.gclr]||[]).push(JSON.stringify(gA(Q[d.gclr])));st.ans[d.gclr]={p:[],l:[]};delete ANC[d.gclr];save();sfx('tap');reQ(d.gclr);return}
 if(d.sc){if(st.chk[d.sc])return;const v=+d.v;if(scOf(Q[d.sc])!==v){st.ans[d.sc+'#sc']=v;st.ans[d.sc]={p:[],l:[]};HIST[d.sc]=[];save()}sfx('pick');toast(`1 ô = ${v}`);reQ(d.sc);return}
 if(d.hint){const k='h_'+d.hint;st.rev[k]=!st.rev[k];save();sfx('pick');reQ(d.hint);return}
 if(d.labgo){const m=pnum($('#labM').value),bb=pnum($('#labB').value);if(isNaN(m)||isNaN(bb)){toast('Nhập số cho m và b nha (vd: 2 và -1)');sfx('no');return}st.lab.m=m;st.lab.b=bb;save();stepStop();const out=b.closest('.lab').querySelector('.labout');out.innerHTML=eqLabBody(m,bb);const sid=out.querySelector('.stepper').id;stepSet(sid,-1);stepPlay(sid);return}
 if(d.stp){const S=STEP[d.stp];stepStop();stepSet(d.stp,(S.cur<0&&+d.v<0?S.cap.length:S.cur)+ +d.v);sfx('tap');if(S.cur>=0)speak(S.cap[S.cur][0]);return}
 if(d.stplay){stepPlay(d.stplay);return}
 if(b.id==='cele'){sfx('win');confetti(120);return}
 if(b.id==='wipe'){if(b.dataset.sure){st.ans={};st.chk={};st.rev={};save();render()}else{b.dataset.sure=1;b.textContent='Bấm lần nữa để xoá';b.className='btn red'}return}
});
view.addEventListener('input',e=>{const t=e.target;if(t.dataset.inp){st.ans[t.dataset.inp]=t.value;save()}
 if(t.dataset.w3r){const o=mounted.find(m=>m.el===t.closest('.w3wrap').querySelector('.w3d'));if(o){o.pause();o.playing=false;o.set(t.value/100);o.upd(t.value/100)}}});
view.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.inp&&e.target.tagName==='INPUT'){e.preventDefault();check(e.target.dataset.inp.split('_')[0])}if(e.key==='Enter'&&(e.target.id==='labM'||e.target.id==='labB')){e.preventDefault();document.querySelector('[data-labgo]').click()}});
/* ghost dot that follows the pointer on a board */
view.addEventListener('pointermove',e=>{const w=e.target.closest('[data-gq],[data-glab]');if(!w)return;const svg=w.querySelector('svg'),gh=svg&&svg.querySelector('.ghost');if(!gh)return;const spec=w.dataset.gq?bSpec(Q[w.dataset.gq]):LABG;const h=GR.hit(spec,svg,e);if(h){gh.setAttribute('cx',h.px);gh.setAttribute('cy',h.py)}else gh.setAttribute('cx',-50)});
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
 TOP.forEach(t=>{t.voc.forEach(v=>add(v[0]));t.notes.forEach(n=>{if(n.say)add(n.say===true?plain(n.html):n.say);if(n.gs)n.gs.cap.forEach(c=>add(c[0]));if(n.st)G.ST[n.st].cap.forEach(c=>add(c[0]))})});(G.LABSAY?G.LABSAY():[]).forEach(add);(window.F3SAY||[]).forEach(add);(G.GL||[]).forEach(v=>add(v[0]));
 ['Draw a straight line through the points.'].forEach(add);
 ALL.forEach(t=>t.qs.forEach(q=>{add(q.q);if(q.t==='m')q.o.forEach(add);if(q.bank)q.bank.forEach(add);if(q.t==='mt')q.L.forEach(add)}));return [...out]};

$('#bBi').onclick=()=>{st.bi=!st.bi;save();sfx('tap');render();toast(st.bi?'Đã bật song ngữ Anh – Việt':'Đã tắt tiếng Việt')};
head();render();
}
