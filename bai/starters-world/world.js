/* =========================================================================
   STARTERS WORLD – thế giới game dùng chung cho mọi unit Starters
   · chọn 1 hoặc nhiều unit → mọi game lấy từ vựng của các unit đó
   · 3 giọng Kokoro (Heart, Bella, George) + tốc độ + kiểu giọng
   · lượt chơi chia đều + cộng điểm vào bảng Thi đua của pu-kit
   ========================================================================= */
(function(){
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
function hsh(t){let h=5381;for(const ch of t)h=(((h*33)>>>0)^ch.codePointAt(0))>>>0;return h.toString(36)}
const SW=window.SW={$,$$,esc,LS,shuffle,pick,hsh};
const LID='sw-starters';

/* ---------- cài đặt ---------- */
const DEF={units:[4],v:'auto',spd:1,mood:'n',hero:'pinky',z:1,gs:1};
const ST=SW.st=Object.assign({},DEF,LS.get('sw-set',{}));
const save=()=>LS.set('sw-set',ST);
const UN=window.SW_UNITS,IT=window.SW_ITEMS,LN=window.SW_LINES;
SW.units=()=>UN.filter(u=>ST.units.includes(u.no));
/* từ vựng của các unit đã chọn (không trùng) */
SW.words=function(){const seen=new Set(),out=[];SW.units().forEach(u=>u.W.forEach(([w,img,vi])=>{if(seen.has(w))return;seen.add(w);out.push({w,img,vi,u:u.no})}));return out};
/* đồ vật có nhãn (đồ ăn, quần áo…) – ưu tiên unit đã chọn, thiếu thì mượn unit khác */
SW.items=function(kinds,min){const sel=new Set(SW.words().map(x=>x.w));const all=Object.entries(IT).filter(([w,m])=>kinds.includes(m.k)).map(([w,m])=>Object.assign({w},m));
  const mine=all.filter(x=>sel.has(x.w));let extra=[];if(mine.length<min){extra=shuffle(all.filter(x=>!sel.has(x.w))).slice(0,min-mine.length);extra.forEach(x=>x.borrow=1)}
  return {list:mine.concat(extra),borrowed:extra.length}};
SW.vi=w=>{for(const u of UN)for(const x of u.W)if(x[0]===w)return x[2];return''};
SW.unitLabel=()=>{const n=ST.units.slice().sort((a,b)=>a-b);if(!n.length)return'Chưa chọn unit';if(n.length===UN.length)return'Tất cả unit';
  const r=[];let s=n[0],p=n[0];for(let i=1;i<=n.length;i++){if(n[i]===p+1){p=n[i];continue}r.push(s===p?(s===0?'Hello':'U'+s):(s===0?'Hello':'U'+s)+'–'+p);s=p=n[i]}return r.join(', ')};

/* ---------- âm thanh 8-bit ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function beep(f,t,d,type,v,slide){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=type||'square';o.frequency.setValueAtTime(f,T);if(slide)o.frequency.exponentialRampToValueAtTime(slide,T+d);
  g.gain.setValueAtTime(v||.07,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d+.02)}
const SFX={
 coin(){beep(988,0,.07);beep(1319,.07,.25)},
 ok(){[523,659,784,1047].forEach((f,i)=>beep(f,i*.07,.16,'square',.06));beep(1568,.3,.3,'triangle',.08)},
 no(){beep(220,0,.18,'sawtooth',.06,140);beep(160,.17,.3,'sawtooth',.06,90)},
 tap(){beep(660,0,.05,'square',.04)},
 pop(){beep(400,0,.12,'square',.06,900)},
 step(){beep(300,0,.04,'triangle',.05)},
 jump(){beep(330,0,.2,'square',.05,880)},
 whoosh(){beep(900,0,.25,'triangle',.05,200)},
 win(){[523,523,659,784,659,784,1047].forEach((f,i)=>beep(f,i*.11,.14,'square',.06));[262,330,392,523].forEach((f,i)=>beep(f,i*.2,.25,'triangle',.06))},
 lose(){[392,349,311,262].forEach((f,i)=>beep(f,i*.16,.2,'square',.05))},
 door(){beep(200,0,.1,'square',.05);beep(260,.1,.1,'square',.05)},
 cash(){beep(1200,0,.06);beep(1600,.06,.06);beep(2000,.12,.2,'triangle',.06)},
};
SW.sfx=k=>{try{SFX[k]&&SFX[k]()}catch(e){}};

/* ---------- giọng đọc (mp3 Kokoro 3 giọng) ---------- */
const AU=window.SW_AUDIO||{};const AS={};for(const v in AU)AS[v]=new Set(AU[v]);
const VNAME={h:'Heart',b:'Bella',g:'George'};
const MOOD={n:{r:1,keep:true,t:'Bình thường'},fun:{r:1.1,keep:false,t:'😄 Vui tươi'},calm:{r:.9,keep:false,t:'😌 Trầm ấm'}};
let cur=null,curEnd=null;
SW.stop=function(){if(cur){cur.onended=cur.onerror=null;try{cur.pause()}catch(e){}cur=null}try{speechSynthesis.cancel()}catch(e){}const e=curEnd;curEnd=null;e&&e(false)};
/* who = giọng gợi ý của nhân vật ('h'|'b'|'g') */
SW.voiceFor=function(text,who){if(ST.v==='h'||ST.v==='b'||ST.v==='g')return ST.v;if(ST.v==='auto'&&who)return who;return 'hbg'[parseInt(hsh(text),36)%3]};
SW.say=function(text,who){return new Promise(res=>{SW.stop();text=String(text).replace(/’/g,"'");const h=hsh(text);let v=SW.voiceFor(text,who);
  if(!(AS[v]&&AS[v].has(h)))v=['h','b','g'].find(x=>AS[x]&&AS[x].has(h));
  const md=MOOD[ST.mood]||MOOD.n;curEnd=res;
  if(v){const a=new Audio('audio/'+v+'/'+h+'.mp3');cur=a;a.playbackRate=ST.spd*md.r;try{a.preservesPitch=md.keep;a.mozPreservesPitch=md.keep;a.webkitPreservesPitch=md.keep}catch(e){}
    a.onended=()=>{if(cur===a){cur=null;curEnd=null;res(true)}};a.onerror=()=>{if(cur===a){cur=null;fb()}};a.play().catch(()=>{if(cur===a){cur=null;fb()}});return}
  fb();
  function fb(){try{const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.85*ST.spd;u.onend=u.onerror=()=>{if(curEnd===res){curEnd=null;res(true)}};speechSynthesis.speak(u)}catch(e){curEnd=null;res(true)}}})};
SW.sayAll=async function(list,who,gap){for(const t of list){const ok=await SW.say(t,who);if(ok===false)return false;await new Promise(r=>setTimeout(r,gap||260))}return true};
SW.line=(k,who)=>SW.say(LN[k],who);

/* ---------- lượt chơi & điểm (dùng chung bảng Thi đua của pu-kit) ---------- */
let RO={mode:'solo',name:'',roster:[],cls:''},bag=[];SW.turn='';
document.addEventListener('pu:ready',e=>{RO=e.detail||RO;if(RO.mode==='group'&&RO.roster&&RO.roster.length){bag=[];nextTurn(true)}else{SW.turn=RO.name||'';}turnLbl()});
const TKEY=()=>'pu-thidua-'+LID+(RO.cls?'-'+RO.cls:'');
function nextTurn(silent){const R=(RO.roster||[]).filter(Boolean);if(!R.length)return;if(!bag.length)bag=shuffle(R.filter(n=>n!==SW.turn));if(!bag.length)bag=shuffle(R);SW.turn=bag.shift();turnLbl();
  if(!silent){SW.sfx('pop');SW.toast('🎲 Tới lượt: <b>'+esc(SW.turn)+'</b>')}}
SW.nextTurn=nextTurn;
function turnLbl(){const b=$('#bTurn');if(!b)return;if(RO.mode!=='group'){b.style.display=RO.name?'':'none';$('#tLbl').textContent=RO.name||'';return}
  b.style.display='';const p=(LS.get(TKEY(),{pts:{}}).pts||{})[SW.turn]||0;$('#tLbl').innerHTML='Lượt: <b>'+esc(SW.turn)+'</b> · '+p+'⭐'}
const STAT={dung:0,tong:0};
SW.good=function(n){n=n||1;STAT.dung++;STAT.tong++;if(RO.mode==='group'&&SW.turn){const d=LS.get(TKEY(),null)||{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};d.pts=d.pts||{};d.pts[SW.turn]=(d.pts[SW.turn]||0)+n;LS.set(TKEY(),d);turnLbl()}};
SW.bad=function(){STAT.tong++};
window.PU_GETSCORE=()=>({dung:STAT.dung,tong:STAT.tong,chua:0});

/* ---------- giao diện chung ---------- */
let tT=null;SW.toast=function(h,ms){const t=$('#toast');t.innerHTML=h;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms||1800)};
SW.modal=function(html,cls){const o=$('#ov'),b=$('#ovBox');b.className='box '+(cls||'');b.innerHTML=html;o.classList.add('on');return b};
SW.close=()=>{$('#ov').classList.remove('on')};
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov'||e.target.closest('[data-close]'))SW.close()});
SW.confetti=function(n){const f=$('#fx');const C=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff9f1c'];for(let i=0;i<(n||40);i++){const d=document.createElement('i');d.style.left=Math.random()*100+'vw';d.style.background=pick(C);d.style.animationDelay=Math.random()*.5+'s';d.style.animationDuration=1.4+Math.random()*1.2+'s';f.appendChild(d);setTimeout(()=>d.remove(),3200)}};
/* bay hình từ phần tử a tới b */
SW.fly=function(html,a,b,ms){return new Promise(res=>{if(!a||!b)return res();const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();const d=document.createElement('div');d.className='flyer';d.innerHTML=html;document.body.appendChild(d);
  const s=Math.min(ra.width,ra.height,90);d.style.cssText=`left:${ra.left+ra.width/2-s/2}px;top:${ra.top+ra.height/2-s/2}px;width:${s}px;height:${s}px`;
  const dx=rb.left+rb.width/2-(ra.left+ra.width/2),dy=rb.top+rb.height/2-(ra.top+ra.height/2);
  d.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx/2}px,${dy/2-80}px) scale(1.15)`},{transform:`translate(${dx}px,${dy}px) scale(.6)`}],{duration:ms||650,easing:'ease-in-out'}).onfinish=()=>{d.remove();res()}})};
SW.hero=(face)=>PX.cast(ST.hero,face);
SW.pic=(c,cls)=>PX.pic(c,cls);

/* cỡ chữ 70–210% */
function zoom(){document.documentElement.style.setProperty('--z',ST.z);$('#zv').textContent=Math.round(ST.z*100)+'%'}
$('#zm').onclick=()=>{ST.z=Math.max(.7,Math.round((ST.z-.1)*10)/10);save();zoom()};$('#zp').onclick=()=>{ST.z=Math.min(2.1,Math.round((ST.z+.1)*10)/10);save();zoom()};
zoom();

/* ---------- bảng chọn unit ---------- */
function unitsP(){const firstImg=u=>(u.W.find(w=>!/\*|\+/.test(w[1]))||u.W[0])[1];
  const b=SW.modal(`<div class="mh"><h3>📚 Hôm nay ôn unit nào?</h3><button class="pb sm" data-close>✕</button></div>
  <p class="note">Tick 1 hoặc nhiều unit. Mọi game trên bản đồ sẽ dùng từ vựng của các unit này.</p>
  <div class="row"><button class="pb sm" data-q="all">Tất cả</button><button class="pb sm" data-q="none">Bỏ hết</button><button class="pb sm" data-q="0-5">Hello–U5</button><button class="pb sm" data-q="6-10">U6–U10</button><button class="pb sm" data-q="11-15">U11–U15</button></div>
  <div class="ugrid">${UN.map(u=>`<label class="uc ${ST.units.includes(u.no)?'on':''}"><input type="checkbox" value="${u.no}" ${ST.units.includes(u.no)?'checked':''}>${PX.pic(firstImg(u),'ui')}<span><b>${u.no?'Unit '+u.no:'Hello!'}</b><small>${esc(u.t)}</small><i>${esc(u.vi)} · ${u.W.length} từ</i></span></label>`).join('')}</div>
  <div class="row end"><span class="note" id="uCnt"></span><button class="pb go" data-close>✔ Xong</button></div>`,'wide');
  const sync=()=>{ST.units=$$('.uc input',b).filter(i=>i.checked).map(i=>+i.value);$$('.uc',b).forEach(l=>l.classList.toggle('on',l.querySelector('input').checked));save();$('#uLbl').textContent=SW.unitLabel();$('#uCnt').textContent=SW.words().length+' từ vựng được chọn';document.dispatchEvent(new Event('sw:units'))};
  b.addEventListener('change',sync);b.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(!q)return;const v=q.dataset.q;$$('.uc input',b).forEach(i=>{const n=+i.value;i.checked=v==='all'?true:v==='none'?false:(n>=+v.split('-')[0]&&n<=+v.split('-')[1])});sync()});sync()}
/* ---------- bảng giọng đọc ---------- */
function voiceP(){const card=(k,ch,t,d)=>`<button class="vc ${ST.v===k?'on':''}" data-v="${k}"><img class="pxi" src="${PX.cast(ch,'happy')}"><b>${t}</b><small>${d}</small></button>`;
  const b=SW.modal(`<div class="mh"><h3>🔊 Giọng đọc</h3><button class="pb sm" data-close>✕</button></div>
  <div class="vgrid">${card('auto','frog','🎭 Theo nhân vật','Bạn nữ: Heart/Bella · bạn nam: George')}${card('h','pinky','Heart','Nữ · Mỹ · ấm áp')}${card('b','bow','Bella','Nữ · Mỹ · tươi vui')}${card('g','cap','George','Nam · Anh')}${card('mix','bee','🔀 Luân phiên','Đổi giọng theo từng câu')}</div>
  <h4>Tốc độ đọc</h4><div class="seg" id="sSeg">${[[.8,'🐢 Chậm'],[.9,'Hơi chậm'],[1,'Vừa'],[1.15,'🐇 Nhanh']].map(([v,t])=>`<button data-s="${v}" class="${ST.spd==v?'on':''}">${t}</button>`).join('')}</div>
  <h4>Kiểu giọng</h4><div class="seg" id="mSeg">${Object.entries(MOOD).map(([k,m])=>`<button data-m="${k}" class="${ST.mood===k?'on':''}">${m.t}</button>`).join('')}</div>
  <p class="note">“Vui tươi” đọc cao và nhanh hơn một chút, “Trầm ấm” đọc thấp và chậm hơn (máy chỉnh cao độ, không phải cảm xúc thật).</p>
  <div class="row end"><button class="pb" id="vTry">▶ Nghe thử</button><button class="pb go" data-close>✔ Xong</button></div>`);
  b.onclick=e=>{const v=e.target.closest('[data-v]'),s=e.target.closest('[data-s]'),m=e.target.closest('[data-m]');
    if(v){ST.v=v.dataset.v;$$('.vc',b).forEach(x=>x.classList.toggle('on',x===v))}if(s){ST.spd=+s.dataset.s;$$('#sSeg button',b).forEach(x=>x.classList.toggle('on',x===s))}if(m){ST.mood=m.dataset.m;$$('#mSeg button',b).forEach(x=>x.classList.toggle('on',x===m))}
    if(v||s||m){save();vLbl();SW.say("I'd like a banana, please.",v&&v.dataset.v==='auto'?'b':null)}
    if(e.target.id==='vTry')SW.say("Can I have some orange juice, please?")}}
function vLbl(){$('#vLbl').textContent=ST.v==='auto'?'Theo nhân vật':ST.v==='mix'?'Luân phiên':VNAME[ST.v]}
/* ---------- chọn nhân vật ---------- */
const HEROES=['pinky','cap','cat','frog','bee','bunny','bear','mush','flower','santa','beanie','bow','graycat','princess','explorer','straw'];
function heroP(){const b=SW.modal(`<div class="mh"><h3>🧒 Chọn nhân vật của em</h3><button class="pb sm" data-close>✕</button></div><div class="hgrid">${HEROES.map(h=>`<button class="hc ${ST.hero===h?'on':''}" data-h="${h}"><img class="pxi" src="${PX.cast(h)}"></button>`).join('')}</div>`);
  b.onclick=e=>{const h=e.target.closest('[data-h]');if(!h)return;ST.hero=h.dataset.h;save();SW.sfx('coin');$$('.hc',b).forEach(x=>x.classList.toggle('on',x===h));heroLbl();document.dispatchEvent(new Event('sw:hero'))}}
function heroLbl(){$('#heroImg').src=PX.cast(ST.hero,'happy')}
$('#bUnits').onclick=unitsP;$('#bVoice').onclick=voiceP;$('#bHero').onclick=heroP;$('#bTurn').onclick=()=>{if(RO.mode==='group')nextTurn()};
$('#bHome').onclick=()=>{location.hash=''};
$('#uLbl').textContent=SW.unitLabel();vLbl();heroLbl();

/* ===================== BẢN ĐỒ PIXEL ===================== */
const GW=240,GH=135;
const CP=[[6,124],[40,121],[82,118],[108,106],[104,90],[72,84],[40,78],[26,62],[40,48],[76,46],[112,52],[142,64],[176,70],[204,60],[212,42],[194,28],[160,24],[180,12],[214,10],[236,10]];
function spline(P,step){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||P[i+1];for(let t=0;t<1;t+=step){const t2=t*t,t3=t2*t;
  out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}out.push(P[P.length-1]);return out}
const PATH=spline(CP,.02);const LEN=[0];for(let i=1;i<PATH.length;i++)LEN.push(LEN[i-1]+Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]));const TOT=LEN[LEN.length-1];
const at=f=>{const d=f*TOT;let i=LEN.findIndex(x=>x>=d);if(i<=0)return PATH[0];const k=(d-LEN[i-1])/(LEN[i]-LEN[i-1]);return[PATH[i-1][0]+(PATH[i][0]-PATH[i-1][0])*k,PATH[i-1][1]+(PATH[i][1]-PATH[i-1][1])*k]};
const STATIONS=[
 {id:'restaurant',f:.1,icon:'1f354',t:'Nhà hàng Ms.Uyên',en:'RESTAURANT',side:1},
 {id:'market',f:.2,icon:'1f6d2',t:'Đi siêu thị',en:'SUPERMARKET',side:-1},
 {id:'adventure',f:.3,icon:'1f5fa',t:'Phiêu lưu khám phá',en:'ADVENTURE',side:1},
 {id:'princess',f:.4,icon:'1f478',t:'Giải cứu công chúa',soon:1,side:1},
 {id:'run',f:.49,icon:'1f3c3',t:'Chạy nhảy vượt ải',soon:1,side:1},
 {id:'detective',f:.58,icon:'1f575',t:'Thám tử tìm đồ',soon:1,side:-1},
 {id:'farm',f:.67,icon:'1f404',t:'Nông trại vui vẻ',soon:1,side:1},
 {id:'doctor',f:.76,icon:'1fa7a',t:'Bác sĩ nhí',soon:1,side:-1},
 {id:'bus',f:.85,icon:'1f68c',t:'Hướng dẫn viên',soon:1,side:-1},
 {id:'fashion',f:.935,icon:'1f457',t:'Tiệm thời trang',soon:1,side:1},
];
SW.STATIONS=STATIONS;
let heroF=LS.get('sw-heroF',0);
async function drawMap(cv){const x=cv.getContext('2d');let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // cỏ
  for(let y=0;y<GH;y++)for(let i=0;i<GW;i++){const n=R();x.fillStyle=n<.08?'#5fb23e':n<.16?'#84d052':((i>>3)+(y>>3))%2?'#72c247':'#6dbd43';x.fillRect(i,y,1,1)}
  // đường
  const dist=(px,py)=>{let m=1e9;for(let k=0;k<PATH.length;k+=1){const d=(PATH[k][0]-px)**2+(PATH[k][1]-py)**2;if(d<m)m=d}return Math.sqrt(m)};
  const D=new Float32Array(GW*GH);for(let y=0;y<GH;y++)for(let i=0;i<GW;i++)D[y*GW+i]=dist(i+.5,y+.5);
  for(let y=0;y<GH;y++)for(let i=0;i<GW;i++){const d=D[y*GW+i];if(d<6.2){x.fillStyle=d>5.2?'#2b2d36':d>4.6?'#4a4e5a':'#3c3f4a';x.fillRect(i,y,1,1)}}
  // vạch giữa đường
  for(let k=0;k<PATH.length;k+=1){if(Math.floor(LEN[k]/4)%2)continue;x.fillStyle='#f4f1e8';x.fillRect(Math.round(PATH[k][0]),Math.round(PATH[k][1]),1,1)}
  // trang trí: tránh đường
  const ok=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let i=cx-r;i<=cx+r;i++){if(i<0||y<0||i>=GW||y>=GH)return false;if(D[y*GW+i]<8)return false}return true};
  const deco=[['1f332',14,26],['1f333',14,10],['1f33b',9,14],['1f344',7,8],['1f338',6,10],['1f338',7,6]];const placed=[];
  for(const [c,n,cnt] of deco){let tries=0,k=0;while(k<cnt&&tries<900){tries++;const cx=4+R()*(GW-8-n)|0,cy=14+R()*(GH-20-n)|0;if(cx<70&&cy<26)continue;if(!ok(cx+n/2|0,cy+n/2|0,n/2|0))continue;if(placed.some(p=>Math.abs(p[0]-cx)<n&&Math.abs(p[1]-cy)<n))continue;placed.push([cx,cy]);await PX.stamp(x,c,n,cx,cy);k++}}}
function worldHTML(){return `<div class="mapwrap" id="mapwrap"><canvas id="mapcv" width="${GW}" height="${GH}"></canvas>
  <div class="title"><img data-px="1f5fa" class="px"><span><b>ROAD</b><b>MAP</b></span></div>
  <div class="start" style="left:${(CP[0][0]+2)/GW*100}%;top:${(CP[0][1]-12)/GH*100}%">START</div>
  <div class="trophy" style="left:${(CP[CP.length-1][0]-10)/GW*100}%;top:${(CP[CP.length-1][1]-4)/GH*100}%" data-st="board"><img data-px="1f3c6" class="px"><small>Bảng vàng</small></div>
  ${STATIONS.map((s,i)=>{const [px,py]=at(s.f);const L=px/GW*100,T=py/GH*100;return `<button class="pin ${s.soon?'soon':''}" data-st="${s.id}" style="left:${L}%;top:${T}%"><i class="pinic"></i><span class="sign ${s.side>0?'r':'l'} ${py<30?'dn':''}"><img data-px="${s.icon}" class="px"><span><b>${i+1}. ${esc(s.t)}</b>${s.soon?'<small>🔒 Sắp ra mắt</small>':`<small class="en">${s.en}</small>`}</span></span></button>`}).join('')}
  <img class="pxi walker" id="walker" alt="">
  <div class="cloud c1"><img data-px="2601" class="px"></div><div class="cloud c2"><img data-px="2601" class="px"></div>
 </div>
 <div class="bricks"></div>
 <div class="mapfoot"><span>📚 Đang ôn: <b id="mfU"></b> · <b id="mfN"></b> từ</span><span class="note">Bấm vào cột ghim trên đường để chơi. Đổi unit ở nút 📚 phía trên.</span></div>`}
function placeWalker(f){const w=$('#walker');if(!w)return;const [px,py]=at(f);w.style.left=px/GW*100+'%';w.style.top=py/GH*100+'%'}
function walkTo(f){return new Promise(res=>{const w=$('#walker');const a=heroF,b=f,t0=performance.now(),dur=Math.min(1600,300+Math.abs(b-a)*3000);w.classList.add('walk');
  const step=t=>{const k=Math.min(1,(t-t0)/dur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;placeWalker(a+(b-a)*e);if(Math.random()<.12)SW.sfx('step');if(k<1)requestAnimationFrame(step);else{w.classList.remove('walk');heroF=f;LS.set('sw-heroF',f);res()}};requestAnimationFrame(step)})}
function mapFoot(){if(!$('#mfU'))return;$('#mfU').textContent=SW.unitLabel();$('#mfN').textContent=SW.words().length}
let mapReady=false;
function showWorld(){SW.stop();SW.close();$('#game').hidden=true;$('#game').innerHTML='';$('#world').hidden=false;document.body.dataset.scr='world';
  if(!mapReady){$('#world').innerHTML=worldHTML();drawMap($('#mapcv'));mapReady=true;
    $('#mapwrap').addEventListener('click',async e=>{const p=e.target.closest('[data-st]');if(!p)return;const id=p.dataset.st;
      if(id==='board'){boardP();return}const s=STATIONS.find(x=>x.id===id);SW.sfx('tap');
      if(s.soon){SW.toast('🔒 <b>'+esc(s.t)+'</b> đang được xây, sắp ra mắt nha!');return}
      await walkTo(s.f);location.hash=id})}
  $('#walker').src=SW.hero();placeWalker(heroF);mapFoot()}
document.addEventListener('sw:units',mapFoot);document.addEventListener('sw:hero',()=>{const w=$('#walker');if(w)w.src=SW.hero()});
function boardP(){const d=LS.get(TKEY(),{pts:{}});const L=Object.entries(d.pts||{}).sort((a,b)=>b[1]-a[1]);SW.sfx('win');
  SW.modal(`<div class="mh"><h3>🏆 Bảng vàng hôm nay</h3><button class="pb sm" data-close>✕</button></div>${L.length?`<ol class="gold">${L.map(([n,p],i)=>`<li><b>${i<3?['🥇','🥈','🥉'][i]:i+1+'.'}</b> ${esc(n)} <span>${p} ⭐</span></li>`).join('')}</ol>`:`<p class="note">Chọn “Lớp đông” ở cổng vào bài để có bảng điểm cả lớp. Mỗi câu đúng, bạn đang tới lượt được +1 ⭐.</p>`}`)}

/* ===================== KHUNG GAME ===================== */
SW.GAMES={};
SW.gspd=()=>({.7:'🐢',1:'',1.4:'🐇'})[ST.gs];
/* màn chọn level của 1 game */
SW.intro=function(id){const G=SW.GAMES[id];if(!G){showWorld();return}SW.stop();SW.close();
  $('#world').hidden=true;const g=$('#game');g.hidden=false;document.body.dataset.scr='game';
  const st=STATIONS.find(s=>s.id===id);const done=LS.get('sw-done-'+id,{});
  g.innerHTML=`<div class="intro ${id}"><div class="ihead"><img class="pxi big bob" src="${PX.cast(G.host,'happy')}"><div><h1 class="ptitle">${G.en}</h1><h2>${esc(G.title)}</h2><p>${G.story}</p></div></div>
   <div class="irow"><span class="chip">📚 ${esc(SW.unitLabel())} · ${SW.words().length} từ</span><button class="pb sm" id="iU">Đổi unit</button>
   <span class="chip">⏱ Tốc độ game:</span><div class="seg sm" id="gsSeg">${[[1.4,'🐢 Thong thả'],[1,'Vừa'],[.7,'🐇 Nhanh']].map(([v,t])=>`<button data-g="${v}" class="${ST.gs==v?'on':''}">${t}</button>`).join('')}</div></div>
   <div class="levels">${G.levels.map((L,i)=>`<button class="lv" data-lv="${i}"><span class="lvn">LEVEL ${i+1}</span><b>${esc(L.t)}</b><small>${L.d}</small><span class="stars">${'★'.repeat(done[i]||0)}${'☆'.repeat(3-(done[i]||0))}</span></button>`).join('')}</div>
   <div class="row"><button class="pb" id="iBack">← Về bản đồ</button></div></div>`;
  $('#iU').onclick=()=>{unitsP();const re=()=>{document.removeEventListener('sw:units',re);$('.intro .chip').textContent='📚 '+SW.unitLabel()+' · '+SW.words().length+' từ'};document.addEventListener('sw:units',re)};
  $('#iBack').onclick=()=>location.hash='';
  $('#gsSeg').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;ST.gs=+b.dataset.g;save();$$('#gsSeg button').forEach(x=>x.classList.toggle('on',x===b))};
  g.querySelector('.levels').onclick=e=>{const b=e.target.closest('[data-lv]');if(!b)return;if(!SW.words().length){SW.toast('Chị chọn ít nhất 1 unit nha 📚');unitsP();return}SW.sfx('coin');SW.play(id,+b.dataset.lv)}};
SW.play=function(id,lv){const G=SW.GAMES[id];SW.cur={id,lv};const g=$('#game');g.innerHTML=`<div class="gbar"><button class="pb sm" id="gBack">← Thoát</button><b class="ptitle sm">${G.en}</b><span class="chip">LEVEL ${lv+1} · ${esc(G.levels[lv].t)}</span><span class="sp"></span><span id="hud"></span></div><div class="stage ${id}" id="stage"></div>`;
  $('#gBack').onclick=()=>{SW.stop();G.stop&&G.stop();SW.intro(id)};G.start($('#stage'),lv)};
/* kết thúc level: stars 0–3 */
SW.finish=function(stars,msg,extra){const {id,lv}=SW.cur;const G=SW.GAMES[id];const done=LS.get('sw-done-'+id,{});if(stars>(done[lv]||0)){done[lv]=stars;LS.set('sw-done-'+id,done)}
  if(stars>0){SW.sfx('win');SW.confetti(60)}else SW.sfx('lose');
  const b=SW.modal(`<div class="win"><img class="pxi big ${stars?'bob':''}" src="${SW.hero(stars?'happy':'sad')}"><div class="bigstars">${'★'.repeat(stars)}<span>${'★'.repeat(3-stars)}</span></div><h3>${msg}</h3>${extra||''}
   <div class="row" style="justify-content:center"><button class="pb" data-w="again">↺ Chơi lại</button>${lv<G.levels.length-1?`<button class="pb go" data-w="next">Level ${lv+2} ▶</button>`:''}<button class="pb" data-w="map">🗺️ Bản đồ</button></div></div>`,'center');
  b.onclick=e=>{const w=e.target.closest('[data-w]');if(!w)return;SW.close();if(w.dataset.w==='again')SW.play(id,lv);else if(w.dataset.w==='next')SW.play(id,lv+1);else location.hash=''}};
/* đồng hồ đếm ngược dùng trong game (nhân tốc độ game) */
SW.timer=function(sec,onTick,onEnd){sec=sec*ST.gs;const t0=Date.now();let stop=false;const it=setInterval(()=>{if(stop)return;const l=sec-(Date.now()-t0)/1000;onTick&&onTick(Math.max(0,l),sec);if(l<=0){clearInterval(it);stop=true;onEnd&&onEnd()}},200);return{stop(){stop=true;clearInterval(it)},left(){return Math.max(0,sec-(Date.now()-t0)/1000)}}};

function route(){const id=location.hash.slice(1);if(id&&SW.GAMES[id])SW.intro(id);else showWorld()}
window.addEventListener('hashchange',route);
window.addEventListener('load',route);
})();
