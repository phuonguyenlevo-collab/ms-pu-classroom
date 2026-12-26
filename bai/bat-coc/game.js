/* BẮT CÓC WORD FORM – game lớp học kinh dị vui (Ms.Uyên).
   Luồng: chuẩn bị (danh sách lớp, hang ổ, luật) → sân (cả lớp túm tụm) → hồn ma dẫn 1 bạn đi → hang ổ (câu bài tập điền dạng đúng của từ, cô bấm ✓ / ✗) → sân … → tổng kết.
   Câu bài tập: window.BC_CAU (<bộ từ>-cau.js, sinh bằng tools/bat_coc/cau.py). Kiểu cũ (nói dạng từ / cả họ từ) vẫn chọn được ở Game rules.
   Dữ liệu: window.BC_DATA (g9u7.js). Danh sách lớp lấy từ cổng vào bài của web (localStorage pu-roster…). */
(function(){
const D=window.BC_DATA,CAU=(window.BC_CAU||[]).map(([i,k,q,a,why,w,val,mb,mf])=>({i,k,q,a,why,w,val,mb,mf}));
/* lớp đang học (cổng vào bài của pu-kit) → mỗi lớp 1 ván riêng, điểm thưởng cộng về đúng bảng điểm của bài */
let SES=null;try{SES=JSON.parse(sessionStorage.getItem('pu-session')||'null')}catch(e){}if(!SES||SES.mode!=='group'||!SES.cls||!SES.roster)SES=null;
const KEY='pu-batcoc-'+D.id+(SES?'-'+SES.cls:''),LKEY=SES&&D.lesson?'pu-'+D.lesson+'-group-'+SES.cls:null;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.random()*a.length|0],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const app=$('#app');

/* ================= TỪ ================= */
const CELL=['','v','n','p','a','r'],POSS={v:'v',n:'n',p:'n · person',a:'adj',r:'adv'},
 ASK={v:'Give me the VERB!',n:'Give me the NOUN!',p:'Give me the noun for a PERSON!',a:'Give me the ADJECTIVE!',r:'Give me the ADVERB!',o:'Give me the OPPOSITE!',f:'Give me the WHOLE word family!'};
const FAM=D.fam.map(r=>{const c={};r.slice(1).forEach((x,i)=>{const L=[];if(x!=='−'){const t=x.split(/\s*(·|≠)\s*/);for(let k=0;k<t.length;k+=2){const raw=t[k],w=raw.replace(/\s*\(.*?\)/g,'').trim();
  L.push({w,opp:k>0&&t[k-1]==='≠',note:/\(\*\)/.test(raw),m:D.wfm[raw+'@'+(i+1)]||D.wfm[raw]||D.wfm[w]||''})}}c[CELL[i+1]]=L});return{root:r[0],c}});
/* mọi câu hỏi có thể: [họ từ, dạng cần tìm] */
function mkQs(){const out=[];FAM.forEach((f,i)=>{if(S.set.fams&&!S.set.fams.includes(i))return;
 if(S.set.mode==='fill'){CAU.forEach((c,n)=>{if(!S.set.fams||S.set.fams.includes(c.i))out.push([c.i,'s',n])});return out}
 if(S.set.mode!=='all')for(const t of ['v','n','p','a','r','o']){if(givens(i,t).length)out.push([i,t])}
 if(S.set.mode!=='one')out.push([i,'f'])});return out}
function answers(i,t){const c=FAM[i].c;if(t==='o'){const L=[];for(const k of CELL.slice(1))c[k].forEach(x=>{if(x.opp)L.push(Object.assign({k},x))});return L}
 return (c[t]||[]).filter(x=>!x.note&&!x.opp)}
function givens(i,t){const f=FAM[i],A=answers(i,t);if(!A.length)return[];
 if(t==='o'){const L=[];for(const k of CELL.slice(1))f.c[k].forEach((x,n)=>{if(x.opp)L.push(f.c[k][n-1].w)});return L}
 const no=new Set(A.map(x=>x.w)),L=[];if(!no.has(f.root))L.push(f.root,f.root);
 for(const k of CELL.slice(1))if(k!==t&&f.c[k][0]&&!f.c[k][0].note&&!no.has(f.c[k][0].w))L.push(f.c[k][0].w);return L}
function posOf(i,w){const p=CELL.slice(1).filter(k=>FAM[i].c[k].some(x=>x.w===w&&!x.note)).map(k=>POSS[k]);return p.length?p.join(' / '):(w==='year'?'n':'')}
/* giá trị câu hỏi (xu): dạng càng khó, đáp án càng dài thì càng nhiều xu */
const VALS=[10,20,30,40,50,60],BASE={v:20,a:20,n:20,r:30,p:30,o:40,f:60};
const worth=([i,t,n])=>S.set.val!=='auto'?+S.set.val:t==='s'?CAU[n].val:t==='f'?60:BASE[t]+(Math.max(...answers(i,t).map(x=>x.w.length))>=12?10:0)-(t==='v'||(t!=='o'&&answers(i,t)[0].w.length<=6)?10:0);
/* want = cô chọn trước giá (hoặc đổi từ giữa chừng): ưu tiên câu đúng độ khó đó */
function nextQ(want){if(!S.bag||!S.bag.length)S.bag=shuf(mkQs());const fresh=q=>!(S.recent||[]).includes(q[0]);let k=-1;
 if(want){k=S.bag.findIndex(q=>worth(q)===want&&fresh(q));if(k<0)k=S.bag.findIndex(q=>worth(q)===want)}if(k<0)k=S.bag.findIndex(fresh);if(k<0)k=0;const val=want||worth(S.bag[k]);const[i,t,n]=S.bag.splice(k,1)[0];S.recent=[i].concat(S.recent||[]).slice(0,3);
 if(t==='s'){const c=CAU[n];return{val,i,t,n,w:c.w,pos:'',a:c.a.map(w=>({w,m:''}))}}
 const w=t==='f'?FAM[i].root:pick(givens(i,t));let A=t==='f'?[]:answers(i,t);
 if(t==='o'){for(const c of CELL.slice(1)){const L=FAM[i].c[c],n=L.findIndex(x=>x.w===w);if(n>=0&&L[n+1]&&L[n+1].opp){A=[L[n+1]];break}}}
 return{val,i,t,w,pos:posOf(i,w),a:A.map(x=>({w:x.w,m:x.m}))}}

/* ================= NAM / NỮ + NHÂN VẬT ================= */
const strip=s=>s.toLowerCase().normalize('NFC').trim();
const NU=new Set('uyên hương hân linh trang thảo my mỹ ngọc nhi vy vi quỳnh trâm trinh thuỷ thủy thuý thúy loan lan hoa hồng hạnh hiền huyền hằng hà nga ngân như nhung nguyệt oanh phượng phụng quyên sương thơ thư thuỳ thùy thương tiên trúc tuyết vân xuân yến ánh diễm diệp diệu dung duyên giang châu chi cúc đào đoan hoài khuê kiều lam lê liên ly mai mẫn miên na nghi nương tâm thanh thi thoa trà uyển đan cát bích băng hiếu-nữ gấm kim khánh-nữ trân tú-nữ nhã vịnh yên ân-nữ ruby anna lisa lucy mary rose jenny emma lily sophia bella julia sara sarah alice hannah mia amy daisy jane kate nancy helen anh thy như-ý ý an-nữ nhiên hảo xoan mận lài thắm thu hậu-nữ lài phương di'.split(' '));
const NAM=new Set('quân tường khôi hùng dũng cường tuấn minh nam long phong phúc phát đạt đức duy khoa khang huy hoàng hiếu hải hào hưng kiên kiệt lâm lộc luân mạnh nghĩa nguyên nhân nhật phú quang quốc quý sang sơn tài tân thái thắng thành thiên thiện thịnh thông tiến tín toàn trí triết trọng trung trường tú tùng vinh vũ vương việt bách bảo bình chiến chính công cương danh điền đăng đông giáp hậu hiển hoà hòa huân khải khánh khiêm khương lợi lực nghị ninh phước sỹ sĩ tấn thạch thuận tính tiệp trình trực văn vỹ vĩ ân an kha tom peter john david nick jack ben leo max tony bill sam kevin dũ quyết sinh dương'.split(' '));
function guessG(n){const p=strip(n).split(/\s+/);if(p.includes('thị'))return'f';if(p.length>2&&p.includes('văn'))return'm';const l=p[p.length-1],m=p[p.length-2]||'';
 if(['anh','phương','thanh','an','tú','khánh','ân','bảo','minh','ngọc','thiên','châu','giang','hà','kim','hiếu','tâm','xuân','dương','nguyên','lâm','lam'].includes(l)){ /* tên dùng cho cả hai → xem chữ lót */
  if(/^(cẩm|ngọc|quỳnh|phương|lan|vân|mai|trâm|kim|diệu|bảo-?|thuỳ|thùy|hồng|mỹ|hoài|trúc|tú|uyên|hà|minh-?|ái|nhã|thiên-?|cát|thảo|tường|kỳ|châu|quế)$/.test(m)&&!(m==='tú'&&l==='anh'&&false))return'f';
  if(/^(đức|tuấn|hoàng|việt|quốc|nhật|duy|quang|thế|hữu|văn|gia|trung|đình|công|hải|xuân|chí|thành|minh|thiên|bảo)$/.test(m))return'm'}
 if(NU.has(l)&&!NAM.has(l))return'f';if(NAM.has(l)&&!NU.has(l))return'm';return NU.has(l)?'f':'m'}
const TOPC=['#ffd23f','#5bc0eb','#ff8fb3','#3fb68b','#ff8a2b','#b48cf2','#e8453c','#3567c9','#ffffff','#7a9a5a'];
const HM=['boy','messy','curtain','side','spiky','bowl'],HF=['long','bob','pony','pig','braids','wavy','bun','curly'],TM=['tee','stripe','hoodie','polo','jacket','track','sweater','blazer','overall','vest'],TF=['heart','cardigan','sailor','stripe','sweater','overall','tee','hoodie','blazer','jacket'];
/* mỗi bạn 1 dáng: kiểu tóc + kiểu áo + màu áo không trùng nhau trong lớp */
function mkLook(g,used){for(let t=0;t<400;t++){const f=g==='f';const o={skin:pick(['#ffe2cc','#ffe2cc','#f8d1b0','#e8b48c']),hair:pick(f?HF:HM),hairC:pick(['#1f1a17','#1f1a17','#4a3326','#8a5a32']),top:pick(f?TF:TM),topC:pick(TOPC),bottom:pick(f?['skirt','dress','jeans','shorts']:['pants','jeans','shorts']),pantsC:pick(['#3d5a98','#8a5a32','#c9a27a','#7a9a5a','#b48cf2','#e8453c']),shoe:pick(['#ffffff','#e8453c','#ffd23f','#3567c9']),hat:'',hatC:pick(TOPC),acc:[]};
  o.top2=o.topC==='#ffffff'?pick(['#e8453c','#3567c9','#3fb68b']):'#ffffff';if(o.bottom==='dress'){o.pantsC=o.topC}
  if(Math.random()<.3)o.hat=pick(f?['bow','band','beret','bucket']:['cap','beanie','bucket','newsboy']);if(Math.random()<.28)o.acc.push('glasses');if(f&&Math.random()<.4)o.acc.push(pick(['earring','clip','necklace']));if(Math.random()<.2)o.acc.push('backpack');
  const a=o.hair+o.topC,b=o.top+o.topC,c=o.hair+o.top;if(t<300&&(used.has(a)||used.has(b)||used.has(c)))continue;used.add(a);used.add(b);used.add(c);return o}}
function usedSet(ex){const u=new Set();S.kids.forEach(k=>{if(k!==ex){const o=k.look;u.add(o.hair+o.topC);u.add(o.top+o.topC);u.add(o.hair+o.top)}});return u}
const av=(k,face)=>GZ.url(Object.assign({},k.look,{face:face||'ok'}),'full');
const TEACH=GZ.url({hair:'long',hairC:'#4a3326',top:'blazer',topC:'#8f0500',top2:'#ffc928',bottom:'skirt',pantsC:'#1f1a17',face:'wink',acc:['glasses','earring']},'bust');

/* ================= TRẠNG THÁI ================= */
const PL={house:{n:'Haunted House',v:'The Lady in White',rate:.95,rev:.5,bgm:'ghost'},forest:{n:'Dark Forest',v:'The Long-Nosed Witch',rate:1.1,rev:.22,bgm:'forest'},ship:{n:'Pirate Ship',v:'Captain Bones',rate:.82,rev:.28,bgm:'bc_ship'},
 school:{n:'Night School',v:'Professor Zombie',rate:.86,rev:.35,bgm:'bc_school'},carnival:{n:'Creepy Carnival',v:'Jingles the Clown',rate:1.2,rev:.25,bgm:'bc_carnival'},tomb:{n:'Mummy’s Tomb',v:'The Mummy King',rate:.78,rev:.5,bgm:'bc_tomb'},
 castle:{n:'Vampire Castle',v:'Count Fangula',rate:.9,rev:.45,bgm:'bc_castle'},lab:{n:'Monster Lab',v:'Frankie the Monster',rate:.74,rev:.25,bgm:'bc_lab'},ice:{n:'Ice Cave',v:'The Hungry Yeti',rate:.8,rev:.5,bgm:'bc_ice'}};
/* nhạc riêng cho từng map (thêm vào sw-bgm.js từ đây; cú pháp xem sw-bgm.js) */
const X='x . . . . . . . . . . . . . . .';
try{Object.assign(SW_BGM.THEMES,{
 bc_ship:{n:'Pirate Ship',bpm:92,rev:.35,ch:'Dm C Dm A',tr:[{i:'pluck',k:'mel',v:.7,p:'D4 . . D4 E4 . F4 . A4 . . . F4 . . . E4 . . E4 F4 . E4 . C4 . . . . . . . D4 . . D4 E4 . F4 . A4 . . . D5 . . . C#5 . . A4 G4 . E4 . A4 . . . . . . .'},{i:'bass',k:'bass',o:2,v:.6,p:'R . . . . . 5 . R . . . . . . .'},{i:'creak',k:'hit',every:2,v:.7,p:'. . . . . . . . x . . . . . . .'},{i:'wind',k:'hit',every:4,dur:5,v:.7,p:X}]},
 bc_school:{n:'Night School',bpm:84,rev:.45,ch:'Am Dm E Am',tr:[{i:'pizz',k:'mel',v:.8,p:'A4 . . . C5 . . B4 . . A4 . . . . . D5 . . . F5 . . E5 . . D5 . . . . . E5 . . . G#4 . . B4 . . E5 . . . . . C5 . . B4 . . A4 . . . . . . . . .'},{i:'wood',k:'hit',v:.35,p:'x . . . x . . . x . . . x . . .'},{i:'drone',k:'hit',n:'A1',every:2,dur:7,v:.7,p:X},{i:'bell',k:'hit',n:'A5',every:4,v:.35,p:'. . . . . . . . . . . . x . . .'}]},
 bc_carnival:{n:'Creepy Carnival',bpm:112,rev:.4,ch:'Am E Am E Dm Am E Am',tr:[{i:'box',k:'mel',v:.6,p:'A5 . . . C6 . B5 . A5 . . . E5 . . . G#5 . . . B5 . A5 . G#5 . . . E5 . . . A5 . . . C6 . E6 . D6 . C6 . B5 . A5 . G#5 . . . . . . . B5 . . . . . . .'},{i:'bass',k:'bass',o:2,v:.6,p:'R . . . . . . . 5 . . . . . . .'},{i:'pizz',k:'comp',o:4,v:.35,p:'. . . . x . . . . . . . x . . .'}]},
 bc_tomb:{n:'Mummy’s Tomb',bpm:76,rev:.55,ch:'Dm Eb Dm Cm',tr:[{i:'koto',k:'mel',v:.75,p:'D5 . . Eb5 . . F#5 . G5 . . F#5 . Eb5 . . D5 . . . . . . . A4 . . Bb4 . . D5 . Eb5 . . D5 . . C5 . Bb4 . . . . . . . A4 . . Bb4 . A4 . . D4 . . . . . . .'.replace(/Eb/g,'D#').replace(/Bb/g,'A#')},{i:'drone',k:'hit',n:'D2',every:2,dur:8,p:X},{i:'wood',k:'hit',v:.4,p:'x . . . . . x . . . x . . . . .'},{i:'gong',k:'hit',n:'D2',every:4,v:.7,p:X}]},
 bc_castle:{n:'Vampire Castle',bpm:70,rev:.6,ch:'Cm Ab Fm G',tr:[{i:'pad',k:'comp',o:3,dur:.95,v:.9,p:X},{i:'box',k:'arp',o:4,v:.75,p:'0 . . 1 . . 2 . . 3 . . 2 . 1 .'},{i:'heart',k:'hit',v:.6,p:'x . . . . . . . x . . . . . . .'},{i:'wind',k:'hit',every:4,dur:5,v:.8,p:X}]},
 bc_lab:{n:'Monster Lab',bpm:96,rev:.3,ch:'Em F Em B',tr:[{i:'mallet',k:'arp',o:4,v:.55,p:'0 . . 1 . . 2 . . . 1 . 3 . . .'},{i:'bass',k:'bass',o:2,v:.6,p:'R . . . R . . . . . 5 . . . . .'},{i:'wood',k:'rand',set:'E5 B5 E6',prob:.18,step:2,v:.5},{i:'whoosh',k:'hit',every:4,dur:3,v:.8,p:X}]},
 bc_ice:{n:'Ice Cave',bpm:64,rev:.65,ch:'Bm G Em F#',tr:[{i:'bell',k:'arp',o:5,v:.5,p:'0 . . . 2 . . . 1 . . . 3 . . .'},{i:'pad',k:'comp',o:3,dur:.95,v:.7,p:X},{i:'wind',k:'hit',every:2,dur:6,p:X},{i:'box',k:'rand',set:'B5 D6 F#6 B6',prob:.07,step:2}]}})}catch(e){}
const DEF={place:'house',roam:'0',val:'auto',start:100,turns:3,time:20,mode:'fill',fams:null,award:'2'};
let S=LS.get(KEY,null)||{scr:'setup',kids:[],set:{},loot:0,n:0};S.set=Object.assign({},DEF,S.set);if(!PL[S.set.place])S.set.place='house';
if(!(S.v>=2)){/* ván lưu từ bản cũ (mất hết xu) → luật mới */S.v=2;delete S.set.pen;S.set.turns=DEF.turns;S.bag=null;S.cur=null;S.next=null;S.kids.forEach(k=>k.miss=k.miss.map(m=>m.replace('(cả họ từ)','(whole family)')))}
if(S.v<3){/* 26/12: hỏi bằng câu bài tập thay cho đọc dạng từ */S.v=3;S.set.mode='fill';S.bag=null;S.next=null;if(S.cur&&!S.cur.res){S.cur=null;if(S.scr==='cell')S.scr='yard'}}
const save=()=>LS.set(KEY,S);
let busy=false,timer=null;
const here=()=>S.kids.filter(k=>k.here),total=()=>S.set.turns?here().length*S.set.turns:0;
function addKid(n,g){n=String(n).replace(/^\s*\d+[.)\-]\s*/,'').replace(/\s+/g,' ').trim();if(!n||S.kids.some(k=>strip(k.n)===strip(n)))return false;const gg=g||guessG(n);S.kids.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),n,g:gg,look:mkLook(gg,usedSet()),coins:+S.set.start,calls:0,ok:0,bad:0,here:true,miss:[]});return true}
function siteRoster(){return SES&&SES.roster.length?SES.roster:LS.get('pu-roster',[])}
/* bạn thêm trong game (đi trễ…) → ghi luôn vào danh sách lớp của web */
function syncRoster(){if(!SES)return;const have=new Set(SES.roster.map(strip)),more=S.kids.filter(k=>!have.has(strip(k.n))).map(k=>k.n);if(!more.length)return;SES.roster=SES.roster.concat(more);try{sessionStorage.setItem('pu-session',JSON.stringify(SES))}catch(e){}LS.set('pu-roster-'+SES.cls,SES.roster);LS.set('pu-roster',SES.roster)}
const winners=()=>{const K=S.kids.filter(k=>k.here||k.calls),mx=Math.max(0,...K.map(k=>k.coins));return mx>0?K.filter(k=>k.coins===mx):[]};
/* cộng điểm thưởng vào bảng điểm của bài: đổi +2/+3 hay sửa xu rồi bấm lại thì chỉ bù phần chênh, không cộng đôi */
function due(){const w=/^\d+$/.test(S.set.award)?+S.set.award:0,o={};winners().forEach(k=>o[k.n]=w);return o}
const paidUp=()=>{const d=due(),p=S.paid||{};return[...new Set(Object.keys(d).concat(Object.keys(p)))].every(n=>(d[n]||0)===(p[n]||0))};
function pay(){if(!LKEY)return;syncRoster();const L=LS.get(LKEY,{}),d=due(),p=S.paid||{};L.pts=L.pts||{};new Set(Object.keys(d).concat(Object.keys(p))).forEach(n=>{const x=(d[n]||0)-(p[n]||0);if(x)L.pts[n]=Math.max(0,(L.pts[n]||0)+x)});L.upd=Date.now();LS.set(LKEY,L);S.paid=d}

/* ================= ÂM THANH ================= */
let ac,out,rev,mute=false;const BUF={};
function AC(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();out=ac.createGain();out.connect(ac.destination);rev=ac.createConvolver();const n=ac.sampleRate*1.8,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}rev.buffer=b;rev.connect(out)}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,t,d,type,v,f2){const a=AC();if(!a||mute)return;const o=a.createOscillator(),g=a.createGain(),T=a.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v||.2,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(out);const r=a.createGain();r.gain.value=.3;g.connect(r);r.connect(rev);o.start(T);o.stop(T+d+.05)}
function noise(t,d,f,v,f2){const a=AC();if(!a||mute)return;const n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const l=a.createBiquadFilter(),g=a.createGain(),T=a.currentTime+t;l.type='lowpass';l.frequency.setValueAtTime(f,T);if(f2)l.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(l);l.connect(g);g.connect(out);s.start(T)}
const fx={tap(){tone(520,0,.08,'triangle',.18)},tick(i){tone(300+i*14,0,.07,'square',.09)},heart(){tone(62,0,.18,'sine',.6,40);tone(58,.2,.2,'sine',.5,38)},
 thunder(){noise(0,1.8,900,.7,60);noise(.1,.25,3000,.4,400)},whoosh(){noise(0,.6,300,.35,2600);tone(300,0,1.1,'sine',.16,760);tone(760,.5,.9,'sine',.12,240)},
 slam(){noise(0,.4,500,.8,60);tone(110,0,.7,'sawtooth',.25,45);tone(156,0,.7,'sawtooth',.18,64)},creak(){for(let i=0;i<9;i++)tone(180+i*22+(i%2)*30,i*.07,.08,'sawtooth',.06)},
 clank(){[0,.12,.26].forEach((t,i)=>{tone(900+i*170,t,.22,'square',.05);tone(1430+i*90,t,.3,'triangle',.09)})},
 coins(){for(let i=0;i<12;i++){tone(1500+Math.random()*900,i*.07,.16,'triangle',.13);tone(2600+Math.random()*700,i*.07+.02,.1,'sine',.07)}},
 ok(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.35,'triangle',.24));for(let i=0;i<6;i++)noise(.5+i*.09,.07,5200,.18)},no(){tone(330,0,.3,'sawtooth',.2,220);tone(247,.28,.3,'sawtooth',.2,165);tone(175,.56,.8,'sawtooth',.22,70)},
 gong(){tone(98,0,2,'sine',.5);tone(147,0,1.6,'triangle',.25);tone(233,0,1.2,'sine',.15)},win(){[392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i*.13,.4,'triangle',.24));for(let i=0;i<14;i++)noise(.8+i*.06,.06,5600,.16)}};
let cur=null,vtok=0;
function stopV(){vtok++;if(cur){try{cur.stop()}catch(e){}cur=null}document.body.classList.remove('talk')}
async function clip(url,o){o=o||{};const a=AC();if(!a)return;const tk=vtok;try{if(!BUF[url]){let ab;const em=window.BC_AUD&&BC_AUD[url]; /* bản demo nhúng sẵn giọng */if(em)ab=Uint8Array.from(atob(em),c=>c.charCodeAt(0)).buffer;else{const r=await fetch(url);if(!r.ok)throw 0;ab=await r.arrayBuffer()}BUF[url]=await a.decodeAudioData(ab)}}catch(e){return}
 if(tk!==vtok)return;return new Promise(res=>{const s=a.createBufferSource();s.buffer=BUF[url];s.playbackRate.value=o.rate||1;const g=a.createGain();g.gain.value=1.15;s.connect(g);g.connect(out);if(o.rev){const r=a.createGain();r.gain.value=o.rev;g.connect(r);r.connect(rev)}
  cur=s;if(o.talk)document.body.classList.add('talk');s.onended=()=>{if(cur===s)cur=null;document.body.classList.remove('talk');res()};s.start();setTimeout(res,(s.buffer.duration/(o.rate||1)+1)*1000)})}
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const vil=k=>{const p=PL[S.set.place];return clip('voice/'+k+'.mp3',{rate:p.rate,rev:p.rev,talk:1})};
const word=(w,t)=>clip(D.audio+hsh(w)+'.mp3',{talk:t});
async function seq(L){stopV();const tk=vtok;duck(1);for(const f of L){if(tk!==vtok)return;await f()}if(tk===vtok)duck(0)}
const duck=x=>{try{SW_BGM.setDuck(!!x)}catch(e){}};
const bgm=()=>{try{SW_BGM.play(PL[S.set.place].bgm)}catch(e){}};

/* ================= KHUNG CHUNG ================= */
const place=w=>{const k=S.set.place+w;if($('#bg').dataset.k!==k){$('#bg').dataset.k=k;$('#bg').innerHTML=BA.scene(S.set.place,w)}};
function topbar(){const p=S.scr!=='setup',t=total();
 $('#top').innerHTML=`<div class="goth ttl">Word Form Kidnappers<small>${esc(D.title)}${SES?' · '+esc(SES.cls):''}${p&&S.scr!=='end'?` · Turn ${Math.min(S.n+(S.scr==='cell'&&!S.cur.res?1:0),t||1e9)}${t?' / '+t:''}`:''}</small></div>
 ${p?`<div class="b loot" title="Coins the kidnappers have taken">${BA.chest}<span>${S.loot} coins</span></div><button class="b" data-a="class">👥 Class & coins</button>`:''}
 ${p&&S.scr!=='end'?'<button class="b mapb" data-a="map">🗺 Map</button>':''}<button class="b" data-a="key">📜 Answer key</button>${p&&S.scr!=='end'?'<button class="b" data-a="end">🏁 Finish</button>':''}
 <button class="b" id="bBgm" data-a="bgm" title="Music">🎵</button><button class="b" data-a="z-" aria-label="Smaller text">A−</button><b style="color:#fff">${Math.round(Z*100)}%</b><button class="b" data-a="z+" aria-label="Bigger text">A+</button><button class="b" data-a="fs" title="Full screen">⛶</button>${window.BC_NOBACK?'':`<a class="b" href="${esc(D.back)}" title="Back to the lesson" style="text-decoration:none;color:inherit">🏠</a>`}`;
 document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px')}
let Z=LS.get('bc-zoom',1);const setZ=z=>{Z=Math.max(.7,Math.min(2.1,Math.round(z*10)/10));LS.set('bc-zoom',Z);document.documentElement.style.setProperty('--z',Z);render()};
function toast(t){const o=$('#toast');o&&o.remove();const d=document.createElement('div');d.id='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function render(){document.body.classList.toggle('zb',Z>1.25);clearInterval(timer);topbar();({setup:rSetup,yard:rYard,cell:rCell,end:rEnd})[S.scr]();save()}

/* ---------- CHUẨN BỊ ---------- */
const seg=(k,L)=>`<div class="seg">${L.map(([v,t])=>`<button data-set="${k}" data-v="${v}" class="${String(S.set[k])===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
const maps=()=>`<div class="places">${Object.entries(PL).map(([k,p])=>`<button class="place ${S.set.place===k?'on':''}" data-map="${k}">${BA.scene(k,'out')}<div class="v">${BA.villain(k,'evil')}</div><span>${p.n}<small>${p.v}</small></span></button>`).join('')}</div>
 <div class="row" style="margin-top:.8rem"><b>During the game:</b>${seg('roam',[['0','Stay on this map'],['1','🎲 New map after every turn']])}</div>`;
/* đổi map lúc nào cũng được: giữ nguyên lượt, câu hỏi, xu; đang ở hang ổ thì tên bắt cóc mới hỏi lại câu đó */
function setMap(k){if(!PL[k]||busy)return;$('#ov').hidden=true;if(S.set.place===k)return;S.set.place=k;stopV();if(S.scr==='setup'){keepOpen();return}
 busy=true;fx.whoosh();$('#wipe').classList.add('on');setTimeout(()=>{busy=false;render();bgm();slam(PL[k].n,1200);$('#wipe').classList.remove('on');if(S.scr==='cell'&&!S.cur.res)setTimeout(()=>{if(S.scr==='cell'&&!busy&&!S.cur.res)ask()},700)},480)}
function rSetup(){place('out');const cls=LS.get('pu-classes',[]).filter(c=>LS.get('pu-roster-'+c,null));
 app.innerHTML=`<div class="setup"><div class="hero"><span class="g">${BA.ghost()}</span><div><h1>Word Form Kidnappers</h1><p>Someone is hiding in the dark tonight… Complete the sentence with the right word form and win the coins!</p></div>${BA.villain(S.set.place,'joy')}</div>
 <section class="box card"><h2>1. Who is here today? <small>${here().length} player${here().length===1?'':'s'}${S.kids.length>here().length?` · ${S.kids.length-here().length} absent`:''}</small></h2>
 <textarea id="names" placeholder="Type or paste the students' names, one name per line (or use commas)"></textarea>
 <div class="row" style="margin-top:.6rem"><button class="b grn" data-a="add">＋ Add to class</button>${siteRoster().length?'<button class="b gold" data-a="site">📋 Use today’s class list</button>':''}${cls.map(c=>`<button class="b" data-cls="${esc(c)}">📋 ${esc(c)}</button>`).join('')}${S.kids.length?`<button class="b" data-a="wipe">🗑 Clear all</button>`:'<button class="b" data-a="demo">🎭 Try with sample names</button>'}</div>
 ${S.kids.length?`<div class="names">${S.kids.map(k=>`<div class="kidc ${k.here?'':'off'}" data-id="${k.id}"><img src="${av(k,k.here?'wow':'shy')}" alt=""><b>${esc(k.n)}</b><div class="mini"><button data-k="g" class="${k.g==='f'?'nu':'nam'}" title="Change boy / girl">${k.g==='f'?'Girl':'Boy'}</button><button data-k="look" title="Change the outfit">👕</button><button data-k="here" title="Here / absent">${k.here?'✓':'absent'}</button><button data-k="del" title="Remove">✕</button></div></div>`).join('')}</div><p style="margin:.7rem 0 0">Wrong guess? Press <b>Boy / Girl</b> to change it. 👕 gives a new outfit.</p>`:''}</section>
 <section class="box card"><h2>2. Where is the hideout?</h2>${maps()}</section>
 <section class="box card"><h2>3. Game rules</h2><div class="rules">
 <div><b>Each question is worth</b>${seg('val',[['auto','10 – 60 (by difficulty)'],['20','20 coins'],['30','30 coins'],['50','50 coins']])}<small>Right: win the coins. Wrong: lose the same number.</small></div>
 <div><b>Everyone starts with</b>${seg('start',[[100,'100 coins'],[200,'200 coins']])}</div>
 <div><b>Each student is taken</b>${seg('turns',[[1,'once'],[2,'twice'],[3,'3 times'],[5,'5 times'],[0,'Until I stop']])}</div>
 <div><b>Thinking time</b>${seg('time',[[10,'10 seconds'],[20,'20 seconds'],[30,'30 seconds'],[0,'No limit']])}</div>
 <div><b>The kidnapper asks for</b>${seg('mode',[['fill','✏️ Fill in the sentence'],['one','Say one word form'],['all','Say the whole family']])}</div>
 <div><b>Prize for the most coins</b>${seg('award',[['2','+2 points'],['3','+3 points'],['x50','+50 coins']])}</div></div>
 <details style="margin-top:1rem"><summary style="font-weight:800;cursor:pointer">Choose the words (${S.set.fams?S.set.fams.length:FAM.length} / ${FAM.length} word families)</summary><div class="seg" style="margin-top:.6rem"><button data-a="fall">Select all</button>${FAM.map((f,i)=>`<button data-fam="${i}" class="${!S.set.fams||S.set.fams.includes(i)?'on':''}">${f.root}</button>`).join('')}</div></details></section></div>
 <div class="go"><button class="b red big" data-a="start" ${here().length?'':'disabled'}>${here().length?'Start the game':'Add the students first'}</button></div>`}

/* ---------- SÂN: CẢ LỚP TÚM TỤM ---------- */
const FEAR=['wow','sad','wow','sad','sad'];
function rYard(){place('out');if(!S.next)S.next=nextQ();const V=S.next.val,K=here();const left=S.set.turns?K.filter(k=>k.calls<S.set.turns).length:K.length;
 app.innerHTML=`<div class="yard"><div class="hint box">${left?`<div class="nx"><span class="nl">Next question</span><button class="b" data-a="v-" aria-label="Fewer coins" ${V<=10?'disabled':''}>−</button><span class="nv">${BA.coin}${V} coins</span><button class="b" data-a="v+" aria-label="More coins" ${V>=60?'disabled':''}>＋</button><span class="nr"><b>Right +${V}</b> <i>Wrong −${V}</i></span></div>`:'No more turns! Play another round or count the coins.'}</div>
 ${K.map((k,i)=>`<button class="kid ${k.coins?'':'poor'} ${S.set.turns&&k.calls>=S.set.turns?'done':''}" data-kid="${k.id}" title="Take this student"><img src="${av(k,k.coins?FEAR[i%5]:'sad')}" alt="" style="--d:-${(i*7%10)/20}s"><span class="tag">${esc(k.n)}<i>${k.coins}</i></span></button>`).join('')}
 <div class="yb">${left?`<button class="b red big" data-a="hunt">👻 Take someone!</button>`:`<button class="b red big" data-a="more">👻 One more round</button><button class="b gold big" data-a="end!">🏆 Who has the most coins?</button>`}</div></div>`;huddle()}
/* công bố giá trị câu kế tiếp trước khi bắt */
const tell=ms=>{if(S.scr==='yard'&&S.next&&$('.nx'))seq([()=>wait(ms||250),()=>vil('val'+S.next.val)])};
function setV(d){if(busy||!S.next)return;const v=Math.max(10,Math.min(60,S.next.val+d)),o=S.next;S.next=nextQ(v);S.bag.push([o.i,o.t]);render();tell()}
function huddle(){const y=$('.yard');if(!y)return;const E=[...y.querySelectorAll('.kid')],n=E.length,W=y.clientWidth,H=y.clientHeight;if(!n)return;
 const rows=n<=5?1:n<=13?2:n<=24?3:4;const per=[];let r=n;for(let i=0;i<rows;i++){const c=Math.ceil(r/(rows-i));per.push(c);r-=c}
 const maxc=Math.max(...per),top=(y.querySelector('.hint').offsetHeight||40)+16,avail=H-90-top; /* chừa nút dưới + khung chữ trên */
 const kh=Math.min(avail/(1+.52*(rows-1))-34,H*.46,(W*.96/maxc)/.5),dy=kh*.52+14;
 const cw=Math.min(kh*(n>16?.95:n>8?.68:.62),W*.96/maxc);let e=0;y.classList.toggle('dense',cw<150*Math.min(Z,1.4));
 /* cỡ chữ bảng tên: to nhất có thể mà không cắt tên */
 const tags=[...y.querySelectorAll('.tag')];let tf=Math.min(22,Math.max(15,cw*.13))*Math.min(Z,1.5);y.style.setProperty('--tf',tf+'px');const mw=Math.max(...tags.map(t=>t.offsetWidth));if(mw>cw*1.02)y.style.setProperty('--tf',Math.max(9,tf*cw*1.02/mw)+'px');
 for(let i=0;i<rows;i++)for(let c=0;c<per[i];c++){const el=E[e++],x=W/2+(c-(per[i]-1)/2)*cw+(i%2?cw*.12:-cw*.12)*(rows>1?1:0);const jy=((c*37+i*11)%5-2)*kh*.018;
  el.style.cssText=`left:${x}px;top:${H-84-(rows-1-i)*dy+jy}px;height:${kh}px;z-index:${10+i*20+(c%2)}`}}

/* ---------- HỒN MA ĐI BẮT ---------- */
function nextKid(){const K=here(),pool=S.set.turns?K.filter(k=>k.calls<S.set.turns):K;if(!pool.length)return null;const m=Math.min(...pool.map(k=>k.calls));let L=pool.filter(k=>k.calls===m);if(L.length>1)L=L.filter(k=>k.id!==S.last);return pick(L)}
async function hunt(id){if(busy)return;const k=id?S.kids.find(x=>x.id===id):nextKid();if(!k)return;busy=true;AC();bgm();stopV();
 const NQ=S.next||nextQ(),y=$('.yard'),els=[...y.querySelectorAll('.kid')],me=els.find(e=>e.dataset.kid===k.id),dk=$('#dark');y.querySelector('.yb').style.visibility='hidden';y.querySelectorAll('.nx button').forEach(b=>b.style.display='none');
 fx.thunder();const spot=e=>{const r=e.getBoundingClientRect();dk.style.setProperty('--x',r.left+r.width/2+'px');dk.style.setProperty('--y',r.top+r.height*.42+'px');dk.style.setProperty('--r',Math.max(70,r.height*.62)+'px');els.forEach(q=>q.classList.toggle('lit',q===e))};
 dk.classList.add('on');await wait(500);
 if(!id&&els.length>1){let last=null;const st=16;for(let i=0;i<st;i++){let e;do e=pick(els);while(e===last);last=e;if(i===st-1&&e===me){e=els.find(q=>q!==me)}spot(e);fx.tick(i);if(i%4===0)fx.heart();await wait(80+Math.pow(i/st,2.4)*430)}}
 spot(me);fx.heart();me.querySelector('img').src=av(k,'wow');await wait(700);
 /* hồn ma bay vào, nắm tay dẫn bạn đó đi */
 const r=me.getBoundingClientRect(),F=$('#fly'),h=r.height;const p=document.createElement('div');p.className='pair';p.style.height=h+'px';p.innerHTML=`<span class="gh" style="height:${h*.92}px">${BA.ghost()}</span>`;F.appendChild(p);
 const gw=h*.8,X=r.left+r.width/2-gw-h*.18,Y=r.top;fx.whoosh();
 await p.animate([{transform:`translate(${-gw*1.6}px,${Y-h*1.1}px) rotate(12deg)`},{transform:`translate(${X*.5}px,${Y-h*.5}px) rotate(-6deg)`,offset:.6},{transform:`translate(${X}px,${Y}px)`}],{duration:1150,easing:'ease-in-out',fill:'forwards'}).finished;
 fx.slam();me.classList.add('gone');const kd=document.createElement('img');kd.className='kd walk';kd.src=av(k,'wow');p.appendChild(kd);
 slam(`Got you, ${esc(k.n)}!`,1500);vil(pick(['catch1','catch2','catch3','catch4']));await wait(650);dk.style.setProperty('--r','2400px');
 const cx=innerWidth/2-gw,sy=S.set.place==='ship'?innerHeight*.62:innerHeight*.56; /* đi xa dần về phía hang ổ */
 await p.animate([{transform:`translate(${X}px,${Y}px) scale(1)`},{transform:`translate(${(X+cx)/2}px,${(Y+sy-h*.5)/2}px) scale(.72)`,offset:.5},{transform:`translate(${cx+gw*.35}px,${sy-h*.55}px) scale(.28)`}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).finished;
 fx.creak();$('#wipe').classList.add('on');await wait(520);p.remove();dk.classList.remove('on');dk.style.removeProperty('--r');
 S.scr='cell';S.last=k.id;S.cur={id:k.id,q:NQ,res:null,show:false};S.next=null;render();await wait(120);$('#wipe').classList.remove('on');fx.clank();busy=false;await wait(500);ask()}
function slam(h,ms){const s=$('#slam');s.innerHTML='<div>'+h+'</div>';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),ms)}

/* ---------- HANG Ổ ---------- */
const kid=()=>S.kids.find(k=>k.id===S.cur.id);
const famHTML=i=>{const c=FAM[i].c;return CELL.slice(1).filter(k=>c[k].length).map(k=>`<b>${POSS[k]}</b><span>${c[k].map(x=>`${x.opp?'≠ ':''}<button class="say" data-say="${esc(x.w)}"><u>${esc(x.w)}</u></button> <small>${esc(x.m)}</small>`).join(' · ')}</span>`).join('')};
function rCell(){place('in');const C=S.cur,q=C.q,k=kid(),R=C.res,cau=q.t==='s'?CAU[q.n]:null,md=!R?'evil':R.ok?'mad':'joy',A=ASK[q.t],sh=C.show||R;
 const senH=!cau?'':esc(cau.q).replace('___',sh?`<button class="gapw" data-a="ansay">${esc(cau.a[0])}</button>`:'<span class="gap">?</span>')+` <b class="giv"><button class="say" data-say="${esc(q.w)}">(${esc(q.w.toUpperCase())})</button></b>`;
 const ansH=q.t==='f'?'':q.a.map(x=>`<button class="al" data-say="${esc(x.w)}"><span>🔊 ${esc(x.w)}</span><em>${esc(x.m)}</em></button>`).join('or');
 app.innerHTML=`<div class="cell ${cau?'cs':''}"><div class="vilbox">${BA.villain(S.set.place,md)}</div>
 <div class="mid"><div class="box q">${S.set.time&&!R?'<div class="fuse"><i></i></div>':''}<div class="lead">${PL[S.set.place].v} asks <b>${esc(k.n)}</b>:</div><div class="pr">${BA.coin}${q.val} coins</div>${cau?`<div class="sen">${senH}</div>${sh?`<div class="why">${cau.a.length>1?`<b>Also correct:</b> ${cau.a.slice(1).map(esc).join(', ')} · `:''}<b>Why?</b> ${esc(cau.why)}</div>`:''}${C.list||sh?`<div class="famt">${famHTML(q.i)}</div>`:'<div class="ask">Write the correct word form!</div>'}`:`<div class="w"><button class="say" data-say="${esc(q.w)}">${esc(q.w)}</button><sup>${esc(q.pos)}</sup></div><div class="ask">${A}</div>`}
 ${cau?'':sh?`<div class="ans">${ansH}${R||q.t==='f'?`<div class="famt" ${ansH?'':'style="border:0;padding:0;margin:0"'}>${famHTML(q.i)}</div>`:''}</div>`:'<div class="ans hid">? ? ?</div>'}</div>
 <div class="box judge"><img src="${TEACH}" alt="">${R?`<div class="res" style="color:${R.ok?'var(--grn)':'var(--red)'}">${R.ok?`Correct! ${esc(k.n)} wins ${R.won} coins and goes free.`:R.took?`Wrong! ${esc(k.n)} loses ${R.took} coins.`:`Wrong! But ${esc(k.n)} has no coins left to lose.`}</div><div class="row"><button class="b gold" data-a="next">Next ▶</button><button class="b" data-a="undo">↶ Undo</button><button class="b" data-a="ansay">🔊 Hear the answer</button></div>`
  :`<p>My assistant, whisper to me: is the answer right or wrong?</p><div class="row"><button class="b grn yes" data-a="yes">✓ Right +${q.val}</button><button class="b red no" data-a="no">✗ Wrong −${q.val}</button><button class="b" data-a="show">${C.show?'🙈 Hide':'👁 Answer'}</button>${cau?`<button class="b" data-a="list">${C.list?'🙈 Hide words':'📋 Word list'}</button>`:''}<button class="b" data-a="again">🔊 Ask again</button><button class="b" data-a="swap">🔁 New word</button></div>`}</div></div>
 <div class="cage ${R&&R.ok?'open':''}">${BA.cageB}<img class="${!R?'sc':R.ok?'hop':'shake'}" src="${av(k,!R?'wow':R.ok?'laugh':'sad')}" alt="">${BA.cageF.replace('<svg ','<svg class="f" ')}<div class="plate">${esc(k.n)}<i>${k.coins} coins</i></div></div></div>`}
function fuse(){clearInterval(timer);const T=S.set.time;if(!T||S.cur.res)return;const t0=Date.now();let lt=T;timer=setInterval(()=>{const f=$('.fuse'),i=f&&f.firstElementChild;if(!i){clearInterval(timer);return}const l=T-(Date.now()-t0)/1000;i.style.transform=`scaleX(${Math.max(0,l/T)})`;const c=Math.ceil(l);if(c!==lt&&c<=5&&c>0){lt=c;fx.tick(10-c)}
 if(l<=0){clearInterval(timer);f.classList.add('up');setTimeout(()=>f.classList.remove('up'),700);fx.gong();seq([()=>vil('time1')])}},100)}
async function ask(){const q=S.cur.q,id=S.cur;clearInterval(timer);const f=$('.fuse i');if(f)f.style.transform='';await seq(q.t==='s'?[()=>vil(pick(['s1','s2'])),()=>wait(200),()=>sent(CAU[q.n].mb),()=>wait(250),()=>vil('word1'),()=>word(q.w,1)]:[()=>vil(pick(['word1','word2','word3'])),()=>word(q.w,1),()=>vil(q.t+pick(['1','2'])),()=>wait(250),()=>word(q.w,1)]);if(S.cur===id&&S.cur.q===q&&S.scr==='cell'&&!S.cur.res)fuse()}
const sent=(h,t)=>clip('voice/s/'+h+'.mp3',{talk:t!==0});
const sayAns=()=>{const q=S.cur.q;if(q.t==='s')return[()=>sent(CAU[q.n].mf,0)];const L=q.t==='f'?CELL.slice(1).flatMap(c=>FAM[q.i].c[c].filter(x=>!x.note).map(x=>x.w)):q.a.map(x=>x.w);return L.map(w=>()=>word(w))};
async function judge(ok){if(busy||S.cur.res)return;busy=true;clearInterval(timer);stopV();const k=kid(),C=S.cur;
 slam(ok?'Psst… right!':'Psst… wrong!',900);await wait(850);
 const from=$('.cage').getBoundingClientRect();
 const V=C.q.val,won=ok?V:0,took=ok?0:Math.min(k.coins,V); /* đúng +giá trị câu, sai −giá trị câu (không âm) */k.calls++;S.n++;
 if(ok){k.ok++;k.coins+=won}else{k.bad++;k.coins-=took;S.loot+=took;k.miss.push(missOf(C.q))}
 C.res={ok,took,won};render();if(ok){fx.ok();fx.clank();fx.coins();flyCoins($('.loot').getBoundingClientRect(),4+won/10|0,$('.cage').getBoundingClientRect())}else{fx.no();if(took){flyCoins(from,Math.min(14,4+took/10|0));fx.coins()}}busy=false;
 seq([()=>wait(ok?500:700),()=>vil(ok?pick(['ok2','ok3','ok4']):took?pick(['no2','no3','no4']):'broke1'),...(C.q.t==='f'?[]:sayAns())])}
const missOf=q=>q.t==='s'?CAU[q.n].q.replace('___',CAU[q.n].a[0].toUpperCase()):q.t==='f'?`${q.w} (whole family)`:`${q.w} → ${q.a.map(x=>x.w).join(' / ')}`;
function undo(){const k=kid(),R=S.cur.res;if(!R||busy)return;stopV();k.calls--;S.n--;if(R.ok){k.ok--;k.coins-=R.won}else{k.bad--;k.coins+=R.took;S.loot-=R.took;k.miss.pop()}S.cur.res=null;S.cur.show=false;render()}
function flyCoins(r,n,to){const t=to?{left:to.left+to.width/2-20,top:to.top+to.height*.55}:$('.loot').getBoundingClientRect();for(let i=0;i<n;i++){const d=document.createElement('div');d.className='cf';d.innerHTML=BA.coin;document.body.appendChild(d);const x=r.left+r.width*(.35+Math.random()*.3),y=r.top+r.height*.7;
 d.animate([{transform:`translate(${x}px,${y}px) scale(.6)`},{transform:`translate(${x-60+Math.random()*120}px,${y-140-Math.random()*90}px) scale(1.3) rotate(200deg)`,offset:.4},{transform:`translate(${t.left+10}px,${t.top}px) scale(.6) rotate(540deg)`}],{duration:1100,delay:i*70,easing:'ease-in-out',fill:'both'}).onfinish=()=>d.remove();d.style.left=d.style.top=0}}

/* ---------- TỔNG KẾT ---------- */
function rEnd(){place('out');const K=S.kids.filter(k=>k.here||k.calls).slice().sort((a,b)=>b.coins-a.coins||b.ok-a.ok||a.n.localeCompare(b.n,'vi')),mx=K.length?K[0].coins:0,W=mx>0?K.filter(k=>k.coins===mx):[],aw=S.set.award,bon=aw[0]==='x'?`+${aw.slice(1)} coins`:`+${aw} points`;
 app.innerHTML=`<div class="endw"><h1>${W.length?(W.length===1?`${esc(W[0].n)} escapes with ${mx} coins!`:`${W.length} students share first place!`):'The kidnappers took everything!'}</h1>
 <div class="pod ${W.length>5?'sm':''}">${W.length?W.map(k=>`<div><img src="${GZ.url(Object.assign({},k.look,{face:'laugh',hat:'crown'}),'full')}" alt=""><b>${esc(k.n)} · ${bon}</b></div>`).join(''):`<div style="width:220px">${BA.villain(S.set.place,'joy')}</div>`}</div>
 <section class="box card"><div class="row" style="justify-content:space-between"><h2>Final coins</h2><div class="row"><b>Prize:</b>${seg('award',[['2','+2 points'],['3','+3 points'],['x50','+50 coins']])}</div></div>
 <div class="scr"><table class="tb"><tr><th class="n">#</th><th>Student</th><th class="n">Coins</th><th class="n">Right</th><th class="n">Wrong</th><th class="n">Prize</th><th>To review</th></tr>${K.map(k=>{const t=W.includes(k);return `<tr class="${t?'top':''}"><td class="n">${K.findIndex(x=>x.coins===k.coins)+1}</td><td><b>${esc(k.n)}</b></td><td class="n">${t&&aw[0]==='x'?k.coins+ +aw.slice(1):k.coins} coins</td><td class="n">${k.ok}</td><td class="n">${k.bad}</td><td class="n"><b>${t?bon:''}</b></td><td>${k.miss.map(esc).join('<br>')}</td></tr>`}).join('')}</table></div>
 <p>The kidnappers took <b>${S.loot} coins</b> tonight.</p><div class="row">${LKEY&&(W.length||S.paid)&&(aw[0]!=='x'||S.paid)?(paidUp()?`<span class="b on">✓ Added to the class scoreboard</span>`:`<button class="b grn" data-a="pay">🏆 Add to the class scoreboard</button>`):''}<button class="b red" data-a="replay">🔄 New game (same class)</button><button class="b" data-a="setup">⚙ Change class / rules</button>${S.back?'<button class="b" data-a="resume">↩ Keep playing</button>':''}</div></section></div>`}
function finish(){stopV();if(S.scr==='cell'&&!S.cur.res)S.cur=null;S.back=true;S.scr='end';render();scrollTo(0,0);const any=here().some(k=>k.coins>0);fx.win();seq([()=>vil('end1'),...(any?[]:[()=>vil('win1')])])}
function reset(){if(S.turns0){S.set.turns=S.turns0;S.turns0=null}S.kids.forEach(k=>Object.assign(k,{coins:+S.set.start,calls:0,ok:0,bad:0,miss:[]}));S.loot=0;S.n=0;S.cur=null;S.next=null;S.last=null;S.bag=null;S.back=false;S.paid=null}

/* ---------- KHUNG NỔI ---------- */
function ov(t,h){const o=$('#ov');o.innerHTML=`<div class="box"><div class="hd"><h2>${t}</h2><button class="b" data-a="x">✕ Close</button></div>${h}</div>`;o.hidden=false}
function ovClass(){ov('Class & coins',`<div class="row" style="margin-bottom:.7rem"><input id="one" placeholder="Late student? Type the name…" style="border:3px solid var(--k);border-radius:12px;padding:.5rem .7rem;font-weight:700;background:#fff;flex:1 1 12rem"><button class="b grn" data-a="add1">＋ Add</button></div>
 <div class="scr"><table class="tb"><tr><th>Student</th><th class="n">Boy/Girl</th><th class="n">Coins</th><th class="n">Taken</th><th class="n">Here</th></tr>${S.kids.map(k=>`<tr data-id="${k.id}"><td><b>${esc(k.n)}</b></td><td class="n mini"><button data-k="g" class="${k.g==='f'?'nu':'nam'}">${k.g==='f'?'Girl':'Boy'}</button></td><td class="n"><span class="mini"><button data-k="-">−10</button> <b>${k.coins}</b> <button data-k="+">＋10</button></span></td><td class="n">${k.calls}</td><td class="n mini"><button data-k="here">${k.here?'✓':'absent'}</button></td></tr>`).join('')}</table></div>`)}
const cauKey=i=>S.set.mode!=='fill'?'':`<ol class="ck">${CAU.filter(c=>c.i===i).map(c=>`<li>${esc(c.q).replace('___',`<b>${c.a.map(esc).join(' / ')}</b>`)} <small>(${esc(c.w.toUpperCase())}) ${esc(c.why)} · ${c.val} coins</small></li>`).join('')}</ol>`;
function ovKey(){ov(`Answer key · ${FAM.length} word families${S.set.mode==='fill'?` · ${CAU.length} sentences`:''}`,`<p style="margin-top:0">Close this before you ask a question. Tap a word to hear it.</p>${FAM.map((f,i)=>`<div style="margin-bottom:.9rem"><b style="font-size:1.15rem;color:var(--red)">${i+1}. ${f.root}</b><div class="famt" style="margin-top:.2rem">${famHTML(i)}</div>${cauKey(i)}</div>`).join('')}`)}

/* ================= BẤM ================= */
const add=L=>{let n=0;L.forEach(x=>{if(addKid(x))n++});return n};
const ACT={
 add(){const n=add($('#names').value.split(/[\n,;]+/));if(n){fx.ok()}else toast('Type a name first (repeated names are skipped).');render()},
 site(){add(siteRoster());fx.ok();render()},demo(){add(['Gia Hưng','Bảo Ngọc','Thị Mận','Tuấn Kiệt','Ánh Tuyết','Văn Tèo','Lan Hương','Quốc Bảo','Cẩm Tú','Đức Mạnh','Hoài Thương','Hải Đăng'].map(x=>x));fx.ok();render()},
 wipe(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='⚠ Press again to clear';return}S.kids=[];render()},
 start(){reset();syncRoster();S.scr='yard';render();scrollTo(0,0);AC();bgm();fx.thunder();tell(1300)},hunt(){hunt()},yes(){judge(true)},no(){judge(false)},
 list(){S.cur.list=!S.cur.list;S.cur.show=!S.cur.show;ACT.show()},
 show(){S.cur.show=!S.cur.show;const w=$('.fuse i'),tr=w&&w.style.transform;const t=timer;rCell();if(w&&$('.fuse i'))$('.fuse i').style.transform=tr;save()},
 again(){ask()},swap(){S.cur.list=false;S.cur.q=nextQ(S.cur.q.val);S.cur.show=false;render();ask()},undo,next(){stopV();S.cur=null;S.scr='yard';if(S.set.roam==='1'){S.set.place=pick(Object.keys(PL).filter(k=>k!==S.set.place));bgm()}render();if(S.set.roam==='1')slam(PL[S.set.place].n,1100);tell(S.set.roam==='1'?900:0)},map(){if(!busy)ov('Choose a map',maps())},'v-'(){setV(-10)},'v+'(){setV(10)},more(){S.turns0=S.turns0||S.set.turns;S.set.turns=Math.max(...here().map(k=>k.calls),S.set.turns)+1;render();tell()},ansay(){seq(sayAns())},
 end(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='⚠ Press again to finish';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='🏁 Finish'}},3000);return}if(!busy)finish()},'end!'(){finish()},
 pay(){pay();fx.coins();render()},
 replay(){reset();S.scr='yard';render();bgm();fx.thunder();tell(1300)},setup(){reset();S.scr='setup';render()},resume(){S.scr='yard';S.cur=null;S.back=false;render()},
 class(){ovClass()},key(){ovKey()},x(){$('#ov').hidden=true;if(!busy){if(S.scr==='yard')render();else if(S.scr==='cell'){const p=$('.plate i');if(p)p.textContent=kid().coins+' coins'}else render()}},add1(){if(addKid($('#one').value)){fx.ok();save();ovClass()}else toast('This name is already here, or the box is empty.')},
 bgm(b){try{SW_BGM.pop(b)}catch(e){}},'z-'(){if(!busy)setZ(Z-.1)},'z+'(){if(!busy)setZ(Z+.1)},fs(){const e=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().catch(()=>{})}catch(e){}},
 fall(){S.set.fams=null;keepOpen()}};
function keepOpen(){const d=$('details')&&$('details').open,y=scrollY,t=$('#names')?$('#names').value:'';render();if($('details'))$('details').open=d;if($('#names'))$('#names').value=t;scrollTo(0,y)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;AC();const d=b.dataset;
 if(d.say){stopV();word(d.say);return}
 if(d.k){const k=S.kids.find(x=>x.id===b.closest('[data-id]').dataset.id),inOv=!!b.closest('#ov');fx.tap();if(d.k==='g'){k.g=k.g==='f'?'m':'f';k.look=mkLook(k.g,usedSet(k))}else if(d.k==='look')k.look=mkLook(k.g,usedSet(k));else if(d.k==='here')k.here=!k.here;else if(d.k==='del')S.kids=S.kids.filter(x=>x!==k);else if(d.k==='+')k.coins+=10;else if(d.k==='-')k.coins=Math.max(0,k.coins-10);save();if(inOv){const s=$('#ov>.box').scrollTop;ovClass();$('#ov>.box').scrollTop=s}else keepOpen();return}
 if(d.map){fx.tap();setMap(d.map);return}
 if(d.kid){hunt(d.kid);return}
 if(d.cls){add(LS.get('pu-roster-'+d.cls,[]));render();return}
 if(d.set){fx.tap();S.set[d.set]=/^(start|turns|time)$/.test(d.set)?+d.v:d.v;if(d.set==='start')S.kids.forEach(k=>k.coins=+d.v);if(!$('#ov').hidden&&d.set==='roam'){save();ACT.map();return}keepOpen();return}
 if(d.fam){let f=S.set.fams||FAM.map((_,i)=>i);const i=+d.fam;f=f.includes(i)?f.filter(x=>x!==i):f.concat(i);S.set.fams=f.length&&f.length<FAM.length?f:null;S.bag=null;keepOpen();return}
 if(d.a&&ACT[d.a]){if(!/^(hunt|yes|no|start|end)/.test(d.a))fx.tap();ACT[d.a](b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden)ACT.x();if(e.key==='Enter'&&e.target.id==='one')ACT.add1();if(e.target.matches('input,textarea,button')||busy||!$('#ov').hidden)return;if(e.key==='Enter'){if(S.scr==='yard'){const b=$('.yb .b');b&&b.click()}else if(S.scr==='cell'&&S.cur.res)ACT.next()}});
addEventListener('resize',()=>{document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px');huddle()});
document.fonts&&document.fonts.ready.then(()=>{document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px');huddle()});
if(S.scr==='setup'&&(SES||!S.kids.length)){const R=siteRoster(),off=(LKEY&&LS.get(LKEY,{}).absent)||{};R.forEach(n=>addKid(n));if(SES){const inR=new Set(R.map(strip));S.kids=S.kids.filter(k=>inR.has(strip(k.n)));S.kids.forEach(k=>{k.here=!off[k.n]})}}if(S.scr==='cell'&&!S.cur)S.scr='yard';
document.documentElement.style.setProperty('--z',Z);window.BC={S,mkQs,FAM,givens,answers,guessG,get busy(){return busy}};render();
})();
