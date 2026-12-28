/* Ngữ pháp nền tảng · engine dùng chung. Nội dung ở <bài>/data.js (window.LESSON). */
(()=>{'use strict';
const L=window.LESSON,ST=L.stages,MN=L.main||L.stages.length,MS=ST.slice(0,MN),$=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const GROUP=window.PU_MODE==='group',CLS=String(window.PU_CLASS||window.PU_STUDENT||'chung'),KEY='pu-'+L.key+'-'+(GROUP?'group':'solo')+'-'+CLS;
let S={fs:innerWidth<640?1:1.25,snd:1,hold:0,cur:0,st:{},err:{},rep:5};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let V={v:'map'},Q=null,timer=0;
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
const TOTAL=ST.reduce((a,s)=>a+s.items.length,0);
window.PU_GETSCORE=()=>{let ok=0,seen=0;ST.forEach((s,i)=>{const r=S.st[i];if(!r||s.mix)return;const f=r.best&&Object.keys(r.best).length>=Object.keys(r.first||{}).length?r.best:r.first||{};for(const k in f){seen++;ok+=f[k]?1:0}});return{dung:ok,tong:TOTAL,chua:TOTAL-seen}};
const sfx=k=>{if(window.PU&&S.snd)PU.sfx(k)};

/* ---- giọng đọc ---- */
const AU=new Set(window.GN_AUDIO||[]),AB=new URL('../audio/',location.href).href;let au=null,radio=0;
function say(t){t=plain(t);if(!t)return Promise.resolve();try{if(au){au.onended=null;au.pause()}window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
 const h=hsh(t);return new Promise(r=>{const tts=()=>{if(!window.speechSynthesis)return r();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;u.onend=u.onerror=()=>r();speechSynthesis.speak(u)};
  if(AU.has(h)){au=new Audio(AB+h+'.mp3?v=2');au.onended=()=>r();au.onerror=tts;au.play().catch(()=>r())}else tts()})}
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.5zm-2-7.6v2.1a6 6 0 0 1 0 11v2.1a8 8 0 0 0 0-15.2z"/></svg>';
const spk=t=>`<button class="spk" data-say="${esc(plain(t))}" aria-label="Nghe">${SPK}</button>`;

/* ---- tiện ích câu hỏi ---- */
const nrm=s=>plain(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/\bdon't\b|\bdont\b/g,'do not').replace(/\bdoesn't\b|\bdoesnt\b/g,'does not').replace(/\bisn't\b/g,'is not').replace(/\baren't\b/g,'are not').replace(/\bcan't\b|\bcant\b|\bcan not\b/g,'cannot').replace(/\bwon't\b|\bwont\b/g,'will not').replace(/\b(could|might)n't\b|\b(could|might)nt\b/g,'$1$2 not').replace(/\b(i|you|he|she|it|we|they)'ll\b/g,'$1 will').replace(/\bmust n[o']t\b|\bmustn't\b|\bmustnt\b/g,'must not').replace(/\bdidn't\b|\bdidnt\b/g,'did not').replace(/\b(was|were)n't\b|\b(was|were)nt\b/g,'$1$2 not').replace(/\bshouldn't\b|\bshouldnt\b/g,'should not').replace(/\b(has|have)n't\b/g,'$1 not').replace(/\bi'm\b/g,'i am').replace(/\b(i|he|she|we|they|you)'d like\b/g,'$1 would like').replace(/\b(he|she|it|that|there|what|where|who|how)'s\b/g,'$1 is').replace(/\b(we|you|they)'re\b/g,'$1 are').replace(/o'clock\b/g,'').replace(/\b6(:00)?\b/g,'six').replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
function perm(n,seed){const a=[...Array(n).keys()];let h=parseInt(hsh(seed),36)||1;for(let i=n-1;i>0;i--){h=(Math.imul(h,1103515245)+12345)>>>0;const j=(h>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const LET=['A','B','C','D'];
/* đáp án A B C D chia đều: vị trí đúng xoay vòng theo thứ tự câu trong chặng */
function order(si,i){const it=ST[si].items[i],n=it.o.length;const p=perm(n,it.q+it.o[0]+i);const k=ST[si].items.slice(0,i).filter(x=>x.t===it.t).length;const want=n===4?[1,3,0,2,3,1,2,0][(k+si)%8]:[0,1,1,0,1,0,0,1][(k+si)%8];const at=p.indexOf(0);[p[at],p[want]]=[p[want],p[at]];return p}
const hasGap=q=>q.includes('___');
function full(it){ /* câu đúng đầy đủ: hiện + đọc */
 if(it.full)return it.full;
 if(it.t==='mc'||it.t==='two'){if(it.vq||!hasGap(it.q))return plain(it.o[0]);const g=it.o[0].split(' … ');return g[1]?it.q.replace('___',g[0]).replace('___',g[1]):it.q.replace('___',it.o[0])}
 if(it.t==='ty')return it.q.replace('___',it.a[0]).replace(/\s*\([^)]*\)/,'');
 if(it.t==='or')return it.s;if(it.t==='wr')return it.a[0];if(it.t==='tf')return it.k;if(it.t==='so')return it.q;
 if(it.t==='fx')return fxw(it).map((x,k)=>k===fxi(it)?x.replace(it.w,it.a[0]):x).join(' ');return it.p.map(p=>p[0]).join(', ')}
/* lỗi 2 chữ (will snow): trong q dán bằng dấu ~ để thành 1 thẻ bấm */
const fxw=it=>it.q.split(' ').map(x=>x.replace(/~/g,' '));
const fxi=it=>it.wi!=null?it.wi:fxw(it).findIndex(x=>core(x)===it.w);
const core=x=>x.replace(/[.,!?]$/,'');
const sayT=it=>full(it).replace(/ – /g,' ').replace(/ …/g,'');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const isS=it=>it.t!=='so'&&it.t!=='ma'&&!( (it.t==='mc')&&/= \?$/.test(it.q));
function mean(o){const k=plain(o).toLowerCase().replace(/’/g,"'"),D=L.D||(L.D=Object.fromEntries(Object.entries(L.DIC).map(([a,b])=>[a.toLowerCase().replace(/’/g,"'"),b])));if(D[k])return D[k];if(L.mean){const m=L.mean(k);if(m)return m}
 const W=L.VERBS.concat(L.MORE||[]),vb=x=>W.find(v=>v[0]===x),vs=x=>W.find(v=>v[1]===x);if(vb(k))return vb(k)[3]+(L.VOC?'':' (V nguyên mẫu)');if(vs(k))return vs(k)[3]+' (đi với he/she/it)';
 let m=k.match(/^(don't|doesn't|isn't|aren't|am not) (.+)$/);if(m){if(/^(is|are|am)/.test(m[1]))return 'sai: '+m[1]+' không đi với V nguyên mẫu';if(vb(m[2]))return 'không '+vb(m[2])[3]+(m[1]==="don't"?' (I/you/we/they)':' (he/she/it)');return 'sai: sau '+m[1]+' là V nguyên mẫu'}
 m=k.match(/^(do|does|is|are|don't|doesn't|isn't) … (.+)$/);if(m){if(/^(is|are)/.test(m[1]))return 'sai: '+m[1]+' không đi với V nguyên mẫu';if(vb(m[2]))return /n't/.test(m[1])?'không … '+vb(m[2])[3]:'câu hỏi: … có '+vb(m[2])[3]+' không?';return 'sai: phải là V nguyên mẫu'}
 if(k.startsWith('to '))return 'để … (dạng to + V)';if(k.endsWith('ing'))return 'dạng V-ing (thiếu am/is/are)';return ''}
/* mn = nghĩa ghi sẵn cho từng đáp án (bài tổng ôn) */
const mnk=(it,k)=>it.mn&&it.mn[k]||mean(it.o[k]);
const LAB={mc:'Chọn đáp án đúng',two:'Chọn từ đúng',ty:'Gõ từ còn thiếu',or:'Xếp thành câu đúng',fx:'Bấm vào từ sai rồi sửa lại',tf:'Câu này đúng hay sai?',so:'Thuộc nhóm nào?',ma:'Nối từ với nghĩa',wr:''};
const labOf=(s,it)=>it.t==='wr'?it.lab:it.t==='tf'&&s.read?'Đúng hay sai so với bài đọc?':it.t==='ma'&&s.ins?s.ins:s.bank?(s.bkv?'Chọn động từ trong khung rồi chia cho đúng':'Bấm từ trong khung để điền'):it.t==='so'?(s.ins||(s.cols[0]==='Thói quen'?'Thói quen hay sự thật?':s.cols.length===3?'Thêm gì khi đi với he / she / it?':'Đổi về nhóm nào?')):it.bl?`Chỗ trống số ${it.bl}`:LAB[it.t];

/* ---- điểm lớp đông (chung với bảng Thi đua) ---- */
const TK='pu-thidua-'+L.key+(window.PU_CLASS?'-'+window.PU_CLASS:'');
const td=()=>{try{return JSON.parse(localStorage.getItem(TK))}catch(e){return null}};
const who=()=>{if(!GROUP)return window.PU_STUDENT||'';const d=td();return d&&d.cur&&!d.off.includes(d.cur)?d.cur:''};
function point(){if(!GROUP)return 0;const d=td(),n=d&&d.cur;if(!n)return 0;d.pts[n]=(d.pts[n]||0)+1;localStorage.setItem(TK,JSON.stringify(d));return 1}
function callRandom(){const R=(window.PU&&PU.roster)||[];const d=td()||{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};let live=R.filter(n=>!d.off.includes(n)),pool=live.filter(n=>!d.done.includes(n));if(!pool.length){d.done=[];pool=live}if(!pool.length)return;
 const n=pool[Math.floor(Math.random()*pool.length)];d.cur=n;d.done.push(n);if(d.pts[n]==null)d.pts[n]=0;localStorage.setItem(TK,JSON.stringify(d));sfx('pick');const e=document.createElement('div');e.id='call';e.innerHTML=`<b>${esc(n)}</b>`;document.body.appendChild(e);setTimeout(()=>e.remove(),1500);const c=$('#who');if(c)c.textContent='🙋 '+n}
const OK=[n=>`${n} số 1!`,n=>`Quá đỉnh ${n}!`,n=>`Dữ vậy chòi ${n}!`,n=>`${n} quá là vuýp!`,n=>`Dữ z shaoooo ${n}!`],NO=[n=>`Ê ê nha ${n}!`,n=>`Suýt đúng rồi ${n} ơi!`,n=>`Nào nào nào ${n}!`,n=>`Huhuhu ${n} ơi!`];
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---- khung ---- */
const HIK=`<path d="M-15 6h9v22h-10a5 5 0 0 1-5-5V11a5 5 0 0 1 6-5z" fill="#d39a35"/><path d="M-9 28h7l-1 16h-7zM2 28h7l2 16H4z" fill="#562400"/><path d="M-12 42h10v5h-12zM3 42h10l1 5H3z" fill="#2c1200"/><rect x="-10" y="3" width="20" height="28" rx="8" fill="#8f0500"/><path d="M8 9l11 9" stroke="#8f0500" stroke-width="6" stroke-linecap="round"/><path d="M20 4v43" stroke="#562400" stroke-width="3" stroke-linecap="round"/><circle cx="1" cy="-7" r="11" fill="#f3c79b"/><path d="M-11-9a12 12 0 0 1 24-1l-1 1z" fill="#044529"/><circle cx="1" cy="-22" r="4" fill="#fffbe9"/><rect x="-12" y="-11" width="26" height="5" rx="2.5" fill="#fffbe9"/><circle cx="6" cy="-3" r="1.6" fill="#2c1200"/>`;
const STAR='<path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.8 9.2l7.1-.9z"/>';
const TH=Object.assign({g:'#044529',mover:HIK,vb:'-24 -28 50 78',nav:'Đường leo',start:'Bắt đầu leo',go:'Vào chặng',next:'Leo chặng',again:'Leo lại Final Test',end:'Lên tới đỉnh rồi',label:'Đường leo núi',side:1},(window.GN_SCENE||{})[L.scene]&&Object.assign({side:0},GN_SCENE[L.scene]));if(TH.cls)document.documentElement.classList.add(TH.cls);else document.documentElement.classList.add('mount');
const NAV=[['map',TH.nav],['lab','Phòng luyện'],['voc',L.VOC?L.VOC.nav:'Động từ'],['sum','Công thức'],['err','Sổ lỗi'],['key','Đáp án']];
function head(){const e=Object.keys(S.err).length;return `<header class="hd"><span class="nm pt">${L.tab||L.title}</span><nav class="nav">${NAV.map(([k,t])=>`<button data-nav="${k}"${V.v===k||(V.v==='run'&&k===(S.cur>=MN?'lab':'map'))?' class="on"':''}>${t}${k==='err'&&e?` (${e})`:''}</button>`).join('')}</nav><span class="sp"></span><button data-a="snd" title="Bật/tắt âm thanh và tự đọc câu">${S.snd?'🔔':'🔕'}</button><span class="z"><button data-a="fm" aria-label="Chữ nhỏ hơn">A−</button><b>${Math.round(S.fs*100)}%</b><button data-a="fp" aria-label="Chữ to hơn">A+</button></span></header>`}
function fsApply(){document.documentElement.style.setProperty('--fs',S.fs)}
function draw(top){clearTimeout(timer);radio=0;fsApply();$('#pop')&&$('#pop').remove();app.innerHTML=head()+({map:vMap,lab:vLab,run:vRun,voc:vVoc,sum:vSum,err:vErr,key:vKey,copy:vCopy}[V.v])();scn();if(top)scrollTo(0,0);after()}
/* cảnh nền phía sau mọi trang (trừ bản đồ, vì bản đồ đã có cảnh); trôi nhẹ theo số câu đã làm */
function scn(){let e=$('#scn');if(V.v==='map'){e&&e.remove();return}
 if(!e){e=document.createElement('div');e.id='scn';e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 -50 1600 1000" preserveAspectRatio="xMidYMid slice">${TH.bg?TH.bg():mount()}</svg>`;document.body.prepend(e)}
 const u=$('.rope u');e.firstChild.style.transform=`translateX(${-(u?parseFloat(u.style.width)||0:0)*.05}%)`}
function after(){const w=$('.lock');if(w){const ms=+w.dataset.ms;timer=setTimeout(()=>{w.classList.remove('lock');const x=$('.wait');x&&x.remove()},ms)}
 const f=$('.q input:not([readonly]),.wi:not([readonly])');if(f&&matchMedia('(hover:hover)').matches)f.focus({preventScroll:true})}

/* ---- bản đồ ---- */
const P=[[330,800],[590,790],[850,800],[1110,785],[1370,745],[1210,625],[950,640],[690,625],[455,600],[590,465],[830,480],[1070,460],[940,325],[690,330],[800,205],[800,62]];
const pi=i=>Math.round(i*((TH.P||P).length-1)/(MS.length-1)),pos=i=>(TH.P||P)[pi(i)],at=i=>TH.at?TH.at(pi(i)):`transform:translate(${pos(i)[0]+52}px,${pos(i)[1]-20}px)`;
const stars=i=>(S.st[i]&&S.st[i].stars)||0,next=()=>{const i=MS.findIndex((s,i)=>!stars(i));return i<0?MS.length-1:i};
function curve(){let d=`M150 845 Q230 800 ${P[0]}`;for(let i=1;i<MS.length;i++){const a=pos(i-1),b=pos(i),dy=b[1]-a[1];d+=Math.abs(dy)>70?` C${a[0]+(a[0]>b[0]?1:-1)*(i===4||i===8?110:60)*(Math.abs(b[0]-a[0])<20?0:1)} ${a[1]+dy*.35} ${b[0]+(a[0]>b[0]?1:-1)*110} ${b[1]-dy*.1} ${b}`:` Q${(a[0]+b[0])/2} ${(a[1]+b[1])/2-22} ${b}`}return d}
const pine=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0-92l25 40H13l21 32H18l22 20H-40l22-20h-16l21-32h-12z"/><rect x="-5" width="10" height="13" fill="#562400"/></g>`;
const mount=()=>`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf87"/><stop offset=".55" stop-color="#ffecc5"/></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8f74"/><stop offset="1" stop-color="#1d5d3f"/></linearGradient></defs>
 <rect x="-1400" y="-900" width="4400" height="1000" fill="#ffcf87"/><rect x="-1400" width="4400" height="900" fill="url(#sky)"/><circle cx="1180" cy="215" r="92" fill="#fffbe9"/>
 <path d="M-1400 560L-900 400-600 620L-60 330 170 470 420 300 700 560 1000 420 1300 340 1480 440 1690 300 2200 600 2600 420 3000 560V1000H-1400z" fill="#e9b98a" opacity=".55"/><path d="M-1400 700L-1000 560-600 700L0 480 260 590 1300 560 1540 450 2200 720 2600 600 3000 720V1000H-1400z" fill="#b98f62" opacity=".45"/>
 <path d="M800 90L930 200 980 262 1130 345 1225 455 1390 545 1475 640 1700 770 3000 860V1000H-1400V860L60 790 235 650 330 545 450 460 540 345 660 262 700 190z" fill="url(#mt)"/>
 <path d="M800 90L930 200 980 262 940 252 905 292 868 246 822 300 782 250 742 288 700 248 660 262 700 190z" fill="#fffbe9"/>
 <path d="M1130 345l95 110 40 22-52 6-30-38-34 14z M330 545l120-85 38 22-60 12-30 34z" fill="#fffbe9" opacity=".85"/>
 ${[[120,770,.8],[200,735,.62],[1560,790,.9],[1480,715,.6],[1315,600,.55],[1290,690,.55],[330,690,.62],[370,560,.45],[1200,510,.42],[475,500,.4],[820,570,.45],[1080,560,.42],[720,720,.5],[980,725,.52],[460,735,.5],[560,395,.36],[1050,395,.36]].map(([x,y,s],i)=>pine(x,y,s,i%2?'#0a5535':'#044529')).join('')}
 <path d="${curve()}" fill="none" stroke="#562400" stroke-opacity=".35" stroke-width="20" stroke-linecap="round"/><path d="${curve()}" fill="none" stroke="#ffecc5" stroke-width="11" stroke-linecap="round" stroke-dasharray="2 21"/>
 <g><path d="M800 62V-8" stroke="#562400" stroke-width="5"/></g><path d="M802-6q34-14 58 2t44-4v34q-24 12-46-2t-56 4z" fill="#8f0500"/>`;
function vMap(){const n=next(),tot=MS.reduce((a,s,i)=>a+stars(i),0),allDone=MS.every((s,i)=>stars(i)),r=S.st[n],mid=r&&r.q&&Object.keys(r.first||{}).length;
 const cam=MS.map((s,i)=>{const [x,y]=pos(i),st=stars(i),cur=i===n&&!allDone,last=i===MS.length-1,nm=s.m||s.n,w=Math.max(130,nm.length*11.2+28),dy=last&&TH.side?0:52,dx=last&&TH.side?w/2+48:0;
  return `<g class="cp" data-go="${i}" tabindex="0" role="button" aria-label="Chặng ${i+1}: ${esc(s.n)}"><rect class="lb" x="${x+dx-w/2}" y="${y+dy-19}" width="${w}" height="38" rx="10"/><text x="${x+dx}" y="${y+dy+7}" text-anchor="middle" font-size="21">${esc(nm)}</text>
  <circle class="dot" cx="${x}" cy="${y}" r="29" fill="${st?TH.g:cur?'#8f0500':'#fffbe9'}" stroke="${st||cur?'#fffbe9':TH.g}" stroke-width="5"/><text class="num" x="${x}" y="${y+11}" text-anchor="middle" style="fill:${st||cur?'#fffbe9':TH.g}">${i+1}</text>
  ${st?`<g transform="translate(${x-39} ${y-60})" stroke="#562400" stroke-width="1.6">${[0,1,2].map(k=>`<g transform="translate(${k*27} ${k===1?-7:0})" fill="${k<st?'#f2b84b':'#fffbe9'}">${STAR}</g>`).join('')}</g>`:''}</g>`}).join('');
 const a0=at(S.at==null?n:S.at);if(S.at!==n){S.at=n;save();setTimeout(()=>{const h=$('#hiker');if(h)h.setAttribute('style',at(n))},350)}
 return `<main class="map"><svg viewBox="0 -50 1600 1000" preserveAspectRatio="xMidYMax meet" overflow="visible" aria-label="${TH.label} ${MS.length} chặng">
 ${TH.bg?TH.bg():mount()}
 ${cam}<g id="hiker" style="${a0}"><g class="bob">${TH.mover}</g></g></svg>
 <div class="intro"><h1 class="pt">${L.title}</h1><p>${L.en}. ${MS.length} chặng ngắn, đi từ dễ tới khó.</p><button class="btn p" data-go="${n}">${allDone?TH.again:mid?`Đi tiếp chặng ${n+1}`:n?`${TH.go} ${n+1}`:TH.start}</button></div>
 <div class="tot"><b>${tot}/${MS.length*3}</b>ngôi sao</div>
 <div class="mlist">${MS.map((s,i)=>`<button data-go="${i}"${i===n?' class="cur"':''}><span class="N">${i+1}</span>${esc(s.n)}<span>${'★'.repeat(stars(i))}</span></button>`).join('')}</div></main>`}

/* ---- chạy 1 chặng ---- */
function enter(i){const s=ST[i];S.cur=i;let r=S.st[i];if(!r)r=S.st[i]={};if(!r.q||!r.q.length){r.q=s.items.map((_,k)=>k);r.first={};r.ans={};r.card=0}if(!s.cards)r.card=null;V={v:'run',card:r.card!=null?r.card:null};if(s.cards&&r.card!=null)V.card=Math.min(r.card,s.cards.length-1);newQ();save();draw(1)}
function newQ(){Q={sel:null,res:null,tok:[],show:0}}
const RS=()=>S.st[S.cur];const nameOf=i=>ST[i].mix?'Ôn trộn':ST[i].lab?esc(ST[i].grp)+': '+esc(ST[i].n):(i+1)+'. '+esc(ST[i].n);
function bar(){const s=ST[S.cur],r=RS(),done=V.end?s.items.length:s.test?Object.keys(r.ans||{}).length:s.items.length-new Set(r.q).size,p=done/s.items.length*100;
 return `<div class="rb"><button class="btn" data-nav="${s.lab?'lab':'map'}">← ${s.lab?'Phòng luyện':'Bản đồ'}</button><span class="st pt">${nameOf(S.cur)}</span><div class="rope"><i></i><u style="width:${p}%"></u><svg viewBox="${TH.vb}" style="left:${p*.94}%">${TH.mover}</svg><span>${done}/${s.items.length}</span></div>
 ${GROUP?`<button class="btn" data-a="rand">🎲</button><b id="who">${who()?'🙋 '+esc(who()):''}</b>`:''}${V.card==null&&!V.end&&!s.test&&s.cards?'<button class="btn" data-a="cards">Xem lại bài</button>':''}<button class="btn" data-a="lock" title="Khoá đáp án vài giây để đọc đề">Đọc đề: ${S.hold?String(S.hold).replace('.',',')+' giây':'tắt'}</button></div>`}
function vRun(){const s=ST[S.cur],r=RS();if(V.end)return `<main class="run">${bar()}${vEnd()}</main>`;
 if(V.card!=null)return `<main class="run">${bar()}<div class="stagew">${card(s.cards[V.card])}<div class="dots">${s.cards.length>1?s.cards.map((_,k)=>`<i${k===V.card?' class="on"':''}></i>`).join(''):''}</div><div class="act">${V.card?'<button class="btn" data-a="cp">← Quay lại</button>':''}<button class="btn p" data-a="cn">${V.card<s.cards.length-1?'Hiểu rồi, tiếp':'Vào luyện tập'}</button></div></div></main>`;
 const i=r.q[0],it=s.items[i];
 return `<main class="run">${bar()}<div class="stagew${s.read?' wide':''}">${s.read?`<div class="sl"><section class="pg">${passage(s,it,i)}</section><section>${quest(s,it,i)}</section></div>`:quest(s,it,i)}</div></main>`}
function exs(a){return `<div class="ex">${a.map(([e,v])=>`<div>${spk(e.replace(/ – /g,' '))}<p>${e}<small>${v}</small></p></div>`).join('')}</div>`}
function card(c){let h=`<div class="cd"><h2 class="pt">${c.h}</h2>${c.sub?`<p class="sub">${c.sub}</p>`:''}`;
 if(c.f)h+=`<div class="fm">${c.f.map(([t,k])=>`<span class="${k}">${t}</span>`).join('')}</div>`;
 if(c.two)h+=`<div class="tw">${c.two.map(([a,b,d])=>`<div><b class="t">${a}</b>${b}<br>${d}</div>`).join('')}</div>`;
 if(c.list)h+=`<div class="ls">${c.list.map(([a,b])=>`<div>${spk(a)}<b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
 if(c.steps)h+=`<ol class="sp3">${c.steps.map(x=>`<li>${x}</li>`).join('')}</ol>`;
 if(c.jump)h+=`<div class="jp">${c.bad||/ am go/.test(c.jump[0])?`<s>${c.jump[0]}</s>`:`<span>${c.jump[0].replace('likes','like<i>s</i>')}</span>`}<span>${c.jump[1].replace('doesn','doe<i>s</i>n')}</span></div>`;
 if(c.bars)h+=`<div class="br">${c.bars.map(([a,b,n])=>`<div>${spk(a)}<b>${a}</b><u><i style="width:${n}%"></i></u><span>${b}</span></div>`).join('')}</div>`;
 if(c.ex)h+=exs(c.ex);if(c.n)h+=`<p class="nt">${c.n}</p>`;return h+'</div>'}
function passage(s,it,i){const r=RS();let h=s.read.p.replace(/\[([^\]|]+)\|([^\]]+)\]([.,!?]?)/g,(m,a,b,c)=>`<span class="nw"><button class="vw" data-w="${esc(a)}" data-m="${esc(b)}">${a}</button>${c}</span>`).replace(/<(\/?)s(\d+)>/g,(m,c,n)=>c?'</span>':`<span${Q.res!=null&&it.ev===+n?' class="hl"':''}>`);
 h=h.replace(/\{(\d+)\} \(([^)]+)\)/g,(m,n,w)=>{const k=s.items.findIndex(x=>x.bl===+n),ok=!r.q.includes(k)||(k===i&&Q.res!=null);return `<span class="bl${ok?' ok':''}${it.bl===+n?' on':''}">(${n}) ${ok?s.items[k].a[0]:'____ <small>('+w+')</small>'}</span>`});
 return `<h3 class="pt">${s.read.h} ${spk(readText(s))}</h3>${h}`}
const readText=s=>plain(s.read.p.replace(/\{(\d+)\} \([^)]+\)/g,(m,n)=>s.items.find(x=>x.bl===+n).a[0]).replace(/\[([^\]|]+)\|[^\]]+\]/g,'$1').replace(/<\/p>/g,' '));
function derange(s){const n=s.bank.length;for(let z=0;z<60;z++){const p=perm(n,s.n+z);if(p.every((x,k)=>x!==k))return p}return perm(n,s.n)}
function quest(s,it,i){let pre='';const done=Q.res!=null,retry=!s.test&&RS().first[i]===0&&!done;let q='',b='';
 const ms=done||Q.free||!S.hold||!['mc','two','so','tf'].includes(it.t)?0:Math.min(S.hold,it.t==='so'&&plain(it.q).length<22?2:S.hold)*1000;
 const lk=ms?` lock" data-ms="${ms}`:'';
 const gap=t=>it.q.replace('___',t).replace(/\(([^)]*)\)(?!.*<)/,(m,x)=>it.t==='ty'?`<span class="hint">(${x})</span>`:m);
 const opb=(o,k,cls,l)=>`<button class="op ${cls||''}${done?(k===Q.right?' right':k===Q.sel?' miss':' dim'):Q.sel===k?' sel':''}" data-o="${k}"${done?' disabled':''}>${l?`<span class="L">${l}</span>`:''}<span>${o}</span></button>`;
 if(it.t==='mc'||it.t==='two'){Q.right=0;const p=order(S.cur,i);q=hasGap(it.q)?gap(`<span class="gap${done?' ok':''}">${done?it.o[0].split(' … ')[0]:'&nbsp;'}</span>`).replace('___',done?(it.o[0].split(' … ')[1]||''):'<span class="gap">&nbsp;</span>'):it.q;
  b=`<div class="ops${lk}">${p.map((k,n)=>`<div>${opb(it.o[k],k,it.t==='two'&&!it.vq?'big':'',it.t==='mc'?LET[n]:'')}${Q.show&&mnk(it,k)?`<div class="om">${/^(sai|dạng|để)/.test(mnk(it,k))?'':spk(it.o[k])}${esc(mnk(it,k))}</div>`:''}</div>`).join('')}</div>`}
 else if(it.t==='so'){Q.right=it.c;q=it.q;b=`<div class="ops ${s.cols.length===3?'c3':''}${lk}">${s.cols.map((c,k)=>opb(c,k,'big')).join('')}</div>`}
 else if(it.t==='tf'){Q.right=it.a?0:1;q=it.q;b=`<div class="ops${lk}">${opb('✓ Đúng',0,'big')}${opb('✗ Sai',1,'big')}</div>`}
 else if(it.t==='ty'){if(s.bank){const p=derange(s),us=s.items.map((x,k)=>k).filter(k=>!RS().q.includes(k)||(k===i&&done));pre=`<div class="bk">${p.map(k=>`<button class="tk" data-b="${esc(s.bank[k])}"${us.includes(k)||done?' disabled':''}>${esc(s.bank[k])}</button>`).join('')}</div>`}q=gap(done?`<span class="gap ok">${it.a[0]}</span>`:`<input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(Q.sel||'')}" aria-label="Đáp án">`)}
 else if(it.t==='wr'){q=it.q+(it.lab.includes('tiếng Anh')?'':' '+spk(plain(it.q).replace(/\s*\(.*\)/,'')));b=`<input id="in" class="wi" autocomplete="off" spellcheck="false" placeholder="Gõ cả câu vào đây" value="${esc(Q.sel||'')}"${done?' readonly':''}>${Q.hint&&!done?`<p class="lab" style="margin-top:.6rem">Gợi ý: <b>${it.h}</b></p>`:''}`}
 else if(it.t==='or'){const w=core(it.s).split(' '),e=it.s.slice(-1),p=perm(w.length,it.s);if(p.every((x,k)=>x===k))p.reverse();q=it.v?`<span style="font-weight:500">${it.v}</span>`:'';
  b=`<div class="slot">${Q.tok.length?Q.tok.map((k,n)=>`<button class="tk" data-u="${n}"${done?' disabled':''}>${esc(w[k])}</button>`).join('')+`<b class="q" style="margin:0">${e}</b>`:'<span class="ph">Bấm từng từ theo thứ tự…</span>'}</div>${done?'':`<div class="toks">${p.map(k=>`<button class="tk${Q.tok.includes(k)?' used':''}" data-t="${k}">${esc(w[k])}</button>`).join('')}</div>`}`}
 else if(it.t==='fx'){const w=fxw(it);q=w.map((x,k)=>`<button class="fxw${done?(k===fxi(it)?' bad':''):Q.at===k?' on':''}" data-f="${k}"${done?' disabled':''}>${esc(x)}</button>`).join(' ');b=Q.at!=null&&!done?`<div class="q" style="font-size:1.5rem">Sửa <b style="color:var(--r)">${esc(core(w[Q.at]))}</b> thành <input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(Q.sel||'')}"></div>`:''}
 else if(it.t==='ma'){if(!Q.m)Q.m={ok:[],a:null,b:null,bad:0};const pr=perm(it.p.length,'r'+it.p[0][0]);const em=w=>{const v=L.VERBS.find(v=>v[0]===w);return v?`<span class="em">${v[4]}</span>`:''};
  b=`<div class="mt">${it.p.map((x,k)=>{const j=pr[k];return `<button class="op${Q.m.ok.includes(k)?' right':Q.m.a===k?' sel':''}" data-ma="${k}"${Q.m.ok.includes(k)?' disabled':''}>${em(x[0])}${x[0]}</button><button class="op${Q.m.ok.includes(j)?' right':Q.m.b===j?' sel':''}" data-mb="${j}"${Q.m.ok.includes(j)?' disabled':''}>${it.p[j][1]}</button>`}).join('')}</div>`}
 const acts=[];if(!done){if(['ty','wr','or','fx'].includes(it.t))acts.push(`<button class="btn p" data-a="chk">${s.test?'Câu tiếp theo':'Kiểm tra'}</button>`);
  if(it.t==='or'&&Q.tok.length)acts.push('<button class="btn s" data-a="clr">Xếp lại</button>');if(it.t==='wr'&&!s.test&&!Q.hint)acts.push('<button class="btn s" data-a="hint">Gợi ý từ</button>');
  if(!s.test){if(it.v&&!['or','wr'].includes(it.t))acts.push(Q.vi?`<span class="lab" style="margin:0">${it.v}</span>`:`<button class="btn s" data-a="vi">Nghĩa tiếng Việt</button>`);if(it.t==='mc')acts.push(`<button class="btn s" data-a="om">${Q.show?'Ẩn nghĩa đáp án':'Nghĩa và nghe đáp án'}</button>`)}}
 return `<p class="lab">${labOf(s,it)}${retry?'<span class="re">Câu này làm lại nè</span>':''}${ms?`<span class="wait"><i style="animation-duration:${ms}ms;--w:${ms}ms"></i></span>`:''}</p>${pre}${q?`<div class="q">${q}</div>`:''}${b}${acts.length?`<div class="act">${acts.join('')}</div>`:''}${done?fb(s,it):''}`}
function why(it){return it.t==='so'?it.g:it.g||''}
function fb(s,it){const ok=Q.res,f=full(it);return `<div class="fb ${ok?'ok':'no'}" role="status"><div class="h pt">${esc(Q.msg)}</div>${it.t==='ma'?'':`<div class="s">${spk(sayT(it))}<span>${it.t==='so'?esc(cap(it.q).replace(/\.$/,''))+': '+s.cols[it.c]:/= \?$/.test(it.q||'')?it.q.replace('?',it.o[0]):f}</span></div>`}${it.v?`<div class="v">${it.v}</div>`:''}${it.g?`<div class="w">${it.g}</div>`:''}<div class="nx"><button class="btn p" data-a="nx">${RS().q.length>(ok?1:0)?'Tiếp':'Xong rồi'}</button>${!ok&&['ty','wr'].includes(it.t)?'<button class="btn s" data-a="ovr">Cô chấm đúng</button>':''}</div></div>`}
const ek=(si,i)=>ST[si].mix?S.mix[i]:si+'.'+i;
function grade(it){const v=Q.sel;const raw=x=>plain(x).toLowerCase().replace(/[’‘`´]/g,"'");if(it.t==='ty')return it.a.some(a=>it.strict?raw(a)===raw(v):nrm(a)===nrm(v));if(it.t==='wr')return it.a.some(a=>nrm(a)===nrm(v));
 if(it.t==='or'){const w=core(it.s).split(' '),t=nrm(Q.tok.map(k=>w[k]).join(' '));return [it.s,...it.alt].some(a=>nrm(a)===t)}
 if(it.t==='fx')return fxi(it)===Q.at&&it.a.some(a=>nrm(a)===nrm(v));
 return Q.sel===Q.right}
function check(){const s=ST[S.cur],r=RS(),i=r.q[0],it=s.items[i];if(Q.res!=null)return;
 if(['ty','wr'].includes(it.t)&&!String(Q.sel||'').trim())return shake();if(it.t==='or'&&Q.tok.length<core(it.s).split(' ').length)return shake();if(it.t==='fx'&&(Q.at==null||!String(Q.sel||'').trim()))return shake();
 const ok=it.t==='ma'?Q.m.bad<=1:grade(it);
 if(s.test){r.ans[i]={ok:ok?1:0,a:it.t==='or'?Q.tok.map(k=>core(it.s).split(' ')[k]).join(' '):it.t==='fx'?core(fxw(it)[Q.at])+' → '+Q.sel:['mc','two'].includes(it.t)?it.o[Q.sel]:Q.sel};r.first[i]=ok?1:0;if(!ok)S.err[ek(S.cur,i)]=(S.err[ek(S.cur,i)]||0)+1;sfx('tap');r.q.shift();newQ();if(!r.q.length)return finish();save();return draw(1)}
 if(r.first[i]==null)r.first[i]=ok?1:0;Q.res=ok;const n=who();Q.msg=n?(ok?pick(OK):pick(NO))(n):ok?pick(['Số một luôn!','Quá đỉnh!','Dữ vậy chòi!','Quá là vuýp!']):pick(['Ê ê ê!','Suýt đúng rồi!','Nào nào nào!']);
 if(ok&&point())Q.msg+=' +1 điểm';if(!ok)S.err[ek(S.cur,i)]=(S.err[ek(S.cur,i)]||0)+1;
 sfx(ok?'ok':'no');save();draw();const f=$('.fb');f&&f.scrollIntoView({block:'nearest',behavior:'smooth'});if(S.snd&&it.t!=='ma'&&(it.t!=='mc'||!/= \?$/.test(it.q)))setTimeout(()=>{if(Q&&Q.res!=null)say(sayT(it))},ok?650:900)}
function shake(){const e=$('.stagew');e.classList.remove('shk');void e.offsetWidth;e.classList.add('shk');sfx('tap');const f=$('#in');f&&f.focus()}
function go(){const s=ST[S.cur],r=RS(),i=r.q.shift();if(!Q.res)r.q.splice(Math.min(3,r.q.length),0,i);newQ();if(!r.q.length)return finish();save();draw(1)}
function finish(){const s=ST[S.cur],r=RS(),n=s.items.length,ok=Object.values(r.first).filter(Boolean).length,p=ok/n;r.last=ok;r.stars=Math.max(r.stars||0,p>=.9?3:p>=.7?2:1);if(!r.best||ok>=Object.values(r.best).filter(Boolean).length)r.best={...r.first};r.lt=r.ans;r.q=[];r.card=s.cards?0:null;V={v:'run',card:null,end:1,got:p>=.9?3:p>=.7?2:1};save();draw(1);sfx('end');conf()}
function conf(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<46;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:${['#8f0500','#044529','#d39a35','#ffecc5'][i%4]};animation-duration:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.5}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),4200)}}
function vEnd(){const s=ST[S.cur],r=RS(),n=s.items.length,last=S.cur===MN-1||S.cur===ST.length-1||s.mix,w=who(),er=s.items.map((_,i)=>i).filter(i=>r.first[i]===0);
 return `<div class="stagew"><div class="end"><svg class="hero" viewBox="${TH.vb}" aria-hidden="true">${TH.mover}</svg><h2 class="pt">${S.cur===MN-1?TH.end:s.lab?'Xong bộ này rồi':'Xong chặng '+(S.cur+1)}${w?', '+esc(w):''}!</h2><div class="stars">${[0,1,2].map(k=>`<svg viewBox="0 0 24 24"${k<V.got?' class="on"':''}>${STAR}</svg>`).join('')}</div><p>${s.test?`Điểm: <b>${r.last}/${n}</b>`:`Đúng ngay lần đầu <b>${r.last}/${n}</b> câu.`}</p>${er.length&&!s.test?`<p>${er.length} câu sai đã được cất vào Sổ lỗi.</p>`:''}
 <div class="act">${last?'':`<button class="btn p" data-go="${S.cur+1}">${s.lab?'Bộ tiếp: '+nameOf(S.cur+1):TH.next+' '+(S.cur+2)+': '+esc(ST[S.cur+1].n)}</button>`}<button class="btn" data-a="again">Làm lại từ đầu</button>${S.cur===MN-1?'<button class="btn p" data-nav="lab">Vào Phòng luyện</button>':''}<button class="btn" data-nav="${s.lab?'lab':'map'}">${s.lab?'Về Phòng luyện':'Về bản đồ'}</button></div></div>
 ${s.test?`<div class="rv">${s.items.map((it,i)=>{const a=r.ans[i]||{};return `<div class="${a.ok?'':'bad'}"><span class="m">${a.ok?'✓':'✗'} ${i+1}</span><div><b>${full(it)}</b> ${spk(sayT(it))}${a.ok?'':`<small>Em chọn: ${esc(a.a)}</small>`}<small>${it.v} ${it.g}</small></div></div>`}).join('')}</div>`:''}</div>`}

/* ---- phòng luyện ---- */
function vLab(){const G=[...new Set(ST.filter(s=>s.lab&&!s.mix).map(s=>s.grp))];const cnt=s=>s.items.reduce((a,it)=>a+(it.t==='ma'?it.p.length:1),0);
 return `<main class="pgx"><h2 class="pt">Phòng luyện</h2>Luyện theo dạng bài cho tới khi nhuyễn. Chọn bộ nào cũng được.<div class="act"><button class="btn p" data-mix="1">Ôn trộn 20 câu ngẫu nhiên</button><span>Mỗi lần một đề mới, câu từng sai được hỏi nhiều hơn.</span></div>
 <div class="lb">${G.map(g=>{const L2=ST.map((s,i)=>[s,i]).filter(([s])=>s.grp===g&&!s.mix);return `<section><h3>${g}<small>${L2.reduce((a,[s])=>a+cnt(s),0)} câu</small></h3>${L2.map(([s,i])=>{const r=S.st[i]||{},n=s.items.length,d=r.q&&r.q.length&&Object.keys(r.first||{}).length;return `<button data-go="${i}"><b>${esc(s.n)}</b><i>${stars(i)?'★'.repeat(stars(i))+'☆'.repeat(3-stars(i)):d?'đang làm':cnt(s)+' câu'}</i></button>`}).join('')}</section>`}).join('')}</div></main>`}
function mix(){const all=[];ST.forEach((s,si)=>{if(s.mix||s.read||s.bank)return;s.items.forEach((it,i)=>{if(!it.nx&&!['ma','so'].includes(it.t)&&!/= \?$/.test(it.q||''))all.push([si+'.'+i,it])})});
 const w=k=>Math.random()*(S.err[k]?.25:1);S.mix=all.map(a=>[w(a[0]),a[0]]).sort((a,b)=>a[0]-b[0]).slice(0,20).map(a=>a[1]);buildMix();S.st[MIXI]={};enter(MIXI)}
const MIXI=ST.length;function buildMix(){ST[MIXI]={mix:1,lab:1,n:'Ôn trộn',grp:'Ôn trộn',cards:null,items:(S.mix||[]).map(k=>{const [a,b]=k.split('.').map(Number);return ST[a]&&ST[a].items[b]}).filter(Boolean)}}
buildMix();
/* ---- trang phụ ---- */
function vVoc(){return `<main class="pgx"><h2 class="pt">${L.VOC?L.VOC.h:L.VERBS.length+' động từ hay gặp'}</h2>${L.VOC?L.VOC.note:'Chữ đỏ là dạng đi với he / she / it.'}<div class="act"><button class="btn p s" data-a="radio">${'▶ Radio: nghe hết'}</button><button class="btn s" data-a="hm">${V.hm?'Hiện nghĩa':'Che nghĩa'}</button><button class="btn s" data-a="hf">${V.hf?(L.VOC?L.VOC.show:'Hiện dạng he / she / it'):(L.VOC?L.VOC.hide:'Che dạng he / she / it')}</button></div><div class="vb${V.hm?' hm':''}${V.hf?' hf':''}">${L.VERBS.map((v,i)=>`<div id="v${i}">${spk(v[0]+', '+v[1])}<span class="em">${v[4]}</span><span><b>${v[0]}</b> <small>${v[2]}</small></span><span class="f">${v[1]}</span><span class="mn">${v[3]}</span></div>`).join('')}</div></main>`}
async function playRadio(){if(radio){radio=0;return draw()}const id=radio=Date.now();const b=$('[data-a="radio"]');b.textContent='■ Dừng radio';for(let i=0;i<L.VERBS.length;i++){if(radio!==id)return;const e=$('#v'+i);e.classList.add('pl');e.scrollIntoView({block:'center',behavior:'smooth'});await say(L.VERBS[i][0]+', '+L.VERBS[i][1]);await new Promise(r=>setTimeout(r,800));e.classList.remove('pl')}if(radio===id)draw()}
const vSum=()=>`<main class="pgx"><h2 class="pt">Tóm tắt công thức</h2>${MS.map((s,i)=>s.read||s.test||s.cards[0].steps&&s.cards.length<2&&i>10?'':s.cards.map(c=>`<section class="sm"><h3>Chặng ${i+1}</h3>${card(c)}</section>`).join('')).join('')}</main>`;
function vErr(){const E=Object.entries(S.err).sort((a,b)=>b[1]-a[1]);return `<main class="pgx"><h2 class="pt">Sổ lỗi</h2>${E.length?`Câu sai tự nằm ở đây. Sai từ 2 lần trở lên thì chép lại cho nhớ.<div class="act"><b>Số lần chép:</b>${[3,5,10,20].map(n=>`<button class="btn s${S.rep===n?' p':''}" data-rep="${n}">${n}</button>`).join('')}</div><div class="er">${E.map(([k,n])=>{const [a,b]=k.split('.').map(Number),it=ST[a].items[b];return `<div>${spk(sayT(it))}<span class="t">${it.t==='so'?`${it.q}: ${ST[a].cols[it.c]}`:it.t==='ma'?it.p.map(p=>`${p[0]} = ${p[1]}`).join(', '):/= \?$/.test(it.q||'')?it.q.replace('?',it.o[0]):full(it)}<small>${it.v||''} ${it.g||''}</small></span><span class="n">sai ${n} lần</span>${isS(it)?`<button class="btn s${n>1?' p':''}" data-copy="${k}">Chép ${S.rep} lần</button>`:''}<button class="btn s" data-del="${k}">Đã nhớ</button></div>`}).join('')}</div>`:'<p>Chưa có câu nào sai. Giỏi ghê!</p>'}</main>`}
function vCopy(){const [a,b]=V.k.split('.').map(Number),it=ST[a].items[b],t=full(it),K=window.PEN,pen=K&&K.pen(),ck=nrm(t);return `<main class="run"><div class="rb"><button class="btn" data-nav="err">← Sổ lỗi</button><span class="st pt">Chép lại ${pen?S.rep+' lần':V.c+'/'+S.rep}</span>${pen?'':`<div class="rope"><i></i><u style="width:${V.c/S.rep*100}%"></u></div>`}</div><div class="stagew">${K?K.bar(S.rep,{num:0}):''}<p class="lab">Nhìn, đọc to, rồi ${pen?'viết':'gõ'} lại cả câu</p><div class="q">${spk(sayT(it))} ${t}</div>${pen?K.pads(ck,S.rep):`<input id="in" class="wi" autocomplete="off" spellcheck="false" placeholder="Gõ lại câu trên"><div class="act"><button class="btn p" data-a="cpk">Xong 1 lần</button></div>`}</div></main>`}
function copyCheck(){const [a,b]=V.k.split('.').map(Number),t=full(ST[a].items[b]);if(nrm($('#in').value)!==nrm(t))return shake();V.c++;if(V.c>=S.rep)return copyDone();sfx('ok');draw()}
function copyDone(){delete S.err[V.k];save();sfx('end');conf();V={v:'err'};draw()}
if(window.PEN){PEN.onchange=()=>{if(V.v==='copy')draw()};PEN.onbox=()=>sfx('ok');PEN.onfull=w=>{if(V.v==='copy'){PEN.clear(w);copyDone()}}}
function keyLine(s,it){if(it.t==='ma')return it.p.map(p=>`<b>${p[0]}</b> = ${p[1]}`).join('; ');if(it.t==='so')return `${it.q} → <b>${s.cols[it.c]}</b><small>${it.v}. ${it.g}</small>`;
 const q=it.t==='or'?'':it.t==='fx'?`${it.q.replace(it.w,`<u>${it.w}</u>`)} → `:it.t==='tf'?`${it.q} → ${it.a?'Đúng':'Sai'}. `:it.t==='wr'?`${it.q} → `:hasGap(it.q)?`${it.q} → `:`${it.q} → `;
 const i=s.items.indexOf(it),l=it.t==='mc'?LET[order(ST.indexOf(s),i).indexOf(0)]+'. ':'';const a=it.t==='mc'||it.t==='two'?it.o[0]:it.t==='ty'||it.t==='fx'?it.a.join(' / '):it.t==='wr'?it.a.join(' <i>hoặc</i> '):it.t==='or'?[it.s,...it.alt].join(' <i>hoặc</i> '):it.a?'':it.k;
 return `${q}<b>${l}${a}</b><small>${it.v} ${it.g}</small>`}
function vKey(){return `<main class="pgx ky"><h2 class="pt">Đáp án chi tiết</h2>Cô bấm vào từng chặng để mở.<div class="act"><button class="btn s" data-a="ko">Mở hết</button><button class="btn s" data-a="kc">Đóng hết</button></div>${ST.map((s,i)=>s.mix?'':`<details><summary>${nameOf(i)}</summary><ol>${s.items.map(it=>`<li>${keyLine(s,it)}</li>`).join('')}</ol></details>`).join('')}</main>`}

/* ---- sự kiện ---- */
function pop(t){const o=$('#pop');o&&o.remove();const p=document.createElement('div');p.id='pop';p.innerHTML=`<b>${esc(t.dataset.w)}</b> ${esc(t.dataset.m)}`;document.body.appendChild(p);const r=t.getBoundingClientRect();p.style.left=Math.max(8,Math.min(r.left,innerWidth-p.offsetWidth-8))+'px';p.style.top=(r.top-p.offsetHeight-8<4?r.bottom+8:r.top-p.offsetHeight-8)+'px';say(t.dataset.w)}
document.addEventListener('click',e=>{const T=e.target.closest?e.target:null;if(!T)return;const o=$('#pop');if(o&&!T.closest('.vw'))o.remove();if(!app.contains(T))return;
 const t=T.closest('[data-say],[data-w],[data-go],[data-nav],[data-o],[data-t],[data-u],[data-b],[data-f],[data-ma],[data-mb],[data-a],[data-lab],[data-mix],[data-rep],[data-copy],[data-del],.hm .mn,.hf .f');if(!t||t.disabled)return;const d=t.dataset;
 if(d.say)return void say(d.say);if(d.w)return pop(t);if(d.go!=null){sfx('tap');return enter(+d.go)}if(d.nav){sfx('tap');if(d.nav==='map'||d.nav!==V.v){V={v:d.nav};draw(1)}return}
 if(d.o!=null){if(t.closest('.lock'))return;Q.sel=+d.o;return check()}
 if(d.t!=null){Q.tok.push(+d.t);sfx('tap');return draw()}if(d.u!=null){Q.tok.splice(+d.u,1);sfx('tap');return draw()}
 if(d.b!=null){Q.sel=d.b;sfx('tap');draw();const f=$('#in');if(f){f.focus();f.setSelectionRange(99,99)}return}
 if(d.lab){S.grp=d.lab;save();return draw()}if(d.mix!=null)return mix();
 if(d.f!=null){Q.at=+d.f;Q.sel='';sfx('tap');return draw()}
 if(d.ma!=null||d.mb!=null)return match(d);
 if(d.rep){S.rep=+d.rep;save();return draw()}if(d.copy){V={v:'copy',k:d.copy,c:0};return draw(1)}if(d.del){delete S.err[d.del];save();return draw()}
 if(t.matches('.mn,.f')){t.style.cssText='background:none;color:var(--'+(t.matches('.f')?'r':'g')+')';return}
 act(d.a)});
function match(d){const it=ST[S.cur].items[RS().q[0]],m=Q.m;if(d.ma!=null){m.a=+d.ma;say(it.p[m.a][0])}else m.b=+d.mb;if(m.a==null||m.b==null)return draw();
 const same=m.a===m.b||it.p[m.a][1]===it.p[m.b][1];if(same){m.ok.push(m.a);m.a=m.b=null;sfx('pick');if(m.ok.length===it.p.length)return check()}else{m.bad++;m.a=m.b=null;draw();return shake()}draw()}
function act(a){const r=RS(),s=ST[S.cur];
 if(a==='fm'||a==='fp'){S.fs=Math.max(1,Math.min(2.1,+(S.fs+(a==='fp'?.05:-.05)).toFixed(2)));save();fsApply();$('.hd .z b').textContent=Math.round(S.fs*100)+'%'}
 else if(a==='snd'){S.snd=S.snd?0:1;save();if(!S.snd&&au)au.pause();$('[data-a="snd"]').textContent=S.snd?'🔔':'🔕'}
 else if(a==='lock'){S.hold={0:1.5,1.5:2,2:0}[S.hold]||0;save();draw()}
 else if(a==='rand')callRandom();
 else if(a==='cards'){V.card=0;r.card=0;newQ();draw(1)}
 else if(a==='cp'){r.card=--V.card;save();draw(1)}
 else if(a==='cn'){sfx('tap');if(V.card<s.cards.length-1)r.card=++V.card;else r.card=V.card=null;save();draw(1)}
 else if(a==='chk')check();else if(a==='nx')go();
 else if(a==='ovr'){const i=r.q[0],k=ek(S.cur,i);Q.res=true;Q.msg='Cô chấm đúng!';r.first[i]=1;if(--S.err[k]<=0)delete S.err[k];point();sfx('ok');save();draw()}
 else if(a==='vi'){Q.vi=1;Q.free=1;draw()}else if(a==='om'){Q.show=!Q.show;Q.free=1;draw()}else if(a==='hint'){Q.hint=1;draw()}else if(a==='clr'){Q.tok=[];draw()}
 else if(a==='again'){r.q=[];enter(S.cur);r.card=V.card=null;save();draw(1)}
 else if(a==='radio')playRadio();else if(a==='hm'||a==='hf'){V[a]=!V[a];draw()}
 else if(a==='ko'||a==='kc')document.querySelectorAll('.ky details').forEach(x=>x.open=a==='ko');
 else if(a==='cpk')copyCheck()}
document.addEventListener('input',e=>{if(e.target.id==='in'&&Q)Q.sel=e.target.value});
document.addEventListener('paste',e=>{if(e.target.id==='in'&&V.v==='copy')e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('.pu,.pu-panel,.pu-ov'))return;if(e.key==='Enter'){if(e.target.classList&&e.target.classList.contains('cp'))return enter(+e.target.dataset.go);if(e.target.tagName==='BUTTON')return;if(V.v==='copy'){e.preventDefault();return copyCheck()}if(V.v!=='run'||V.end)return;e.preventDefault();if(V.card!=null)act('cn');else if(Q.res!=null)go();else check()}
 else if(V.v==='run'&&V.card==null&&!V.end&&e.target.tagName!=='INPUT'&&Q.res==null&&!$('.lock')){const k='abcd'.indexOf(e.key.toLowerCase()),b=[...document.querySelectorAll('.ops .op')];if(e.key.length===1&&k>=0&&b[k])b[k].click()}});
/* danh sách câu cần thu giọng (tools/nen_tang/speech.js) */
window.__speech=()=>{const o=new Set(),add=t=>{t=plain(t);if(/[a-z]/i.test(t))o.add(t)};L.VERBS.forEach(v=>{add(v[0]);add(v[0]+', '+v[1])});
 ST.forEach(s=>{(s.cards||[]).forEach(c=>{(c.ex||[]).forEach(x=>add(x[0].replace(/ – /g,' ')));(c.list||[]).forEach(x=>add(x[0]));(c.bars||[]).forEach(x=>add(x[0]))});if(s.read){add(readText(s));s.read.p.replace(/\[([^\]|]+)\|/g,(m,w)=>add(w))}
  s.items.forEach(it=>{if(it.t==='ma')it.p.forEach(p=>add(p[0]));add(sayT(it));if(it.t==='wr'&&!it.lab.includes('tiếng Anh'))add(plain(it.q).replace(/\s*\(.*\)/,''));if(it.t==='mc')it.o.forEach((o,k)=>/^(sai|dạng|để)/.test(mnk(it,k))||add(o))})});return[...o].map(t=>[hsh(t),t])};
window.__gn={mnk,ST:ST.slice(0,MIXI),derange,fxi,full,mean,grade:(it,q)=>{Q=Object.assign({tok:[]},q);return grade(it)},order,get S(){return S},enter};
draw(1);
})();
