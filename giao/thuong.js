/* =====================================================================
   thuong.js · hình thưởng theo theme: gõ xong ô nào thì ô đó hiện một món sống động (ly cà phê bốc khói, bánh thơm, xe chạy vào…)
   THUONG.o(theme, số thứ tự, phần đã gõ 0..1) → HTML hình trong ô: chưa gõ là bóng mờ, gõ tới đâu hình đầy tới đó, xong thì có màu và cử động
   THUONG.no(ô, theme, số)  → lúc vừa xong: kêu tiếng riêng của món đó + bắn hạt chung quanh
   THUONG.cham(x, y, theme) → vài hạt nhỏ ở chỗ vừa bấm
   Hình 3D: Microsoft Fluent Emoji (giấy phép MIT) ở giao/3d/. Món viết dạng "hình:kiểu", kiểu xem bảng K.
   ===================================================================== */
{
const G=new URL('3d/',document.currentScript.src).href;
const F=e=>G+[...e].map(c=>c.codePointAt(0).toString(16)).join('-')+'.webp';
/* kiểu cử động: [lớp hạt bay lên từ món, số hạt, hạt nổ ra lúc vừa xong, tiếng] */
const K={s:['khoi',3,'〰','ly'],a:['thom',3,'💛','ly'],g:['sang',1,'✨','chuong'],p:['lap',3,'✨','chuong'],d:['bui',3,'💨','xe'],b:['bong',4,'🫧','nuoc'],w:['la',2,'🍃','dan'],r:['lap',2,'✨','vut'],f:['lap',2,'✨','dan'],m:['not',3,'🎵','dan'],e:['canh',4,'🌸','dan'],j:['tim',2,'💛','nhay'],c:['giay',5,'🎉','no'],l:['lua',3,'🔥','lua'],z:['bui',4,'💨','vut'],i:['mua',4,'💧','nuoc']};
const D={
bien:'🐠:b 🐙:j 🐚:p 🐬:j 🪸:b 🐢:b 🦀:j 🐳:i',banh:'🧁:a 🍓:j 🍩:r 🎂:l 🍪:a 🎁:c 🍰:a 🍭:r',vutru:'🚀:z 🪐:r 🛸:f 🌟:g 👽:j 🛰️:f ☄️:l 🌙:g',
long:'🥚:j 🦕:j 🌋:l 🦖:j 🍖:s 🌴:w 🦋:f 🌺:e',trai:'🐔:j 🌽:p 🚜:d 🐷:j 🥕:j 🐮:j 🌻:e 🐤:j',vien:'🎡:r 🎈:f 🍿:c 🎠:j 🍦:p 🎪:c 🎢:d 🍭:r',
pho:'🚕:d 🍜:s 🌃:g 🛵:d 🎆:c 🧋:b 🌉:g 🚇:d',nhac:'🎸:m 🥁:m 🎤:m 🪩:g 🎹:m 🎧:m 💿:r 🎷:m',nui:'🏕️:g 🎒:j 🦅:f 🔥:l 🌲:w 🥾:j 🏔️:p 🥇:g',
xe:'🏎️:d 🚦:g 🚨:g ⛽:b 🏁:w 🔧:r 🏆:c 🏍️:d',pixel:'👾:j 🪙:r 💎:p 🍄:j 🗝️:p 🕹️:j ❤️:g ⭐:g',
cafe:'☕:s 🥐:a 🍰:a 📖:p 🫖:s 🍪:a 🐈:j 🧋:b',vuon:'🪴:w 🌷:e 🦋:f 🌱:w 🐦:f 🌸:e 🌵:p 🌿:w',doc:'🍵:s 📚:p 🕯️:l 🛋️:a 🐈:j 🧣:w 🍪:a 🖼️:p',
mua:'🌧️:i ☕:s 🧶:r 🍲:s ☂️:w 🕯️:l 🐈:j 🌈:g',bep:'🍞:s 🥐:a 🥧:s 🍪:a 🫖:s 🧁:a 🥖:s 🍳:s',hoa:'💐:e 🌷:e 🎀:p 🌹:e 🦋:f 🌻:e 🪻:e 🌸:e',
dong:'🪻:e 🦋:f 🍯:a 🐝:f 🧺:w 🌾:w 🫖:s 🌤️:g',ho:'🔥:l ⛺:g 🍢:s 🦆:i ☕:s 🛶:i 🌟:g 🎣:i',hoian:'🏮:g 🍜:s 🪷:e 🛶:i 🍵:s 🥮:a 🌕:g 🪭:w',
buom:'⛵:i 🐬:j 🌅:g 🐚:p ⚓:i 🥥:b 🕊️:f 🧭:r',dulich:'✈️:z 🗼:g 📸:p 🧳:j 🌍:r 🗺️:p 🍜:s 🗽:g'};
for(const k in D)D[k]=D[k].split(' ').map(x=>x.split(':'));
const lay=(th,i)=>{const L=D[th]||D.bien;return L[i%L.length]};
const o=(th,i,f=0)=>{const[e,k]=lay(th,i),[h,n]=K[k];return `<span class="tq k-${k}" style="--f:${f}" aria-hidden="true"><img class="bo" src="${F(e)}" alt=""><img class="day" src="${F(e)}" alt=""><img class="mo" src="${F(e)}" alt=""><span class="hat h-${h}">${'<i></i>'.repeat(n)}</span></span>`};

/* ---------- tiếng của từng món (máy tự tạo) ---------- */
let AC=null,NZ=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.state==='suspended'&&AC.resume()}catch(e){}return AC};
const fx=()=>{try{return Math.max(0,Math.min(1,(+(localStorage.getItem('pu-fx-vol')||100))/100))}catch(e){return 1}};
const tone=(f,t,d,ty='sine',v=.18,f2)=>{const c=ac();if(!c||!fx())return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v*fx(),s+.012);g.gain.exponentialRampToValueAtTime(.0005,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)};
const gio=(t,d,f,f2,v=.16,q=.8)=>{const c=ac();if(!c||!fx())return;if(!NZ){NZ=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NZ.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const n=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),s=c.currentTime+t;n.buffer=NZ;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,s);b.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v*fx(),s+d*.25);g.gain.exponentialRampToValueAtTime(.0005,s+d);n.connect(b).connect(g).connect(c.destination);n.start(s,Math.random()*.3);n.stop(s+d+.05)};
const P=[523,587,659,784,880,1047];let np=0;
const KEU={ly(){tone(2350,0,.22,'sine',.12);tone(3520,.015,.16,'sine',.06);gio(.08,.5,2600,5200,.05)},chuong(){tone(1319,0,.5,'sine',.13);tone(1976,.07,.55,'sine',.1);tone(2637,.14,.6,'sine',.06)},xe(){tone(70,0,.55,'sawtooth',.11,210);tone(105,.02,.5,'square',.04,320);gio(.1,.45,500,1500,.09)},nuoc(){[380,560,760].forEach((f,i)=>tone(f,i*.075,.11,'sine',.2,f*1.9))},dan(){const f=P[np++%6];tone(f,0,.5,'triangle',.2);tone(f*1.5,.09,.5,'triangle',.12);tone(f*2,.18,.5,'sine',.08)},nhay(){tone(300,0,.16,'triangle',.22,760);tone(520,.14,.16,'triangle',.18,980)},no(){gio(0,.12,1500,500,.3);[784,1047,1319].forEach((f,i)=>tone(f,.05+i*.05,.22,'triangle',.14))},lua(){gio(0,.55,400,2200,.2);tone(660,.15,.35,'sine',.08)},vut(){gio(0,.4,500,3800,.18,1.6);tone(500,.02,.3,'sine',.1,1500)},go(){tone(900+Math.random()*250,0,.045,'triangle',.07)}};
const keu=k=>{try{KEU[k]()}catch(e){}};

/* ---------- hạt bay ra ---------- */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function ban(x,y,e,n,xa,z){if(RM()||document.hidden)return;for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.7,r=xa*(.65+Math.random()*.6),s=z*(.7+Math.random()*.6),h=document.createElement('img');h.className='hatno';h.alt='';h.src=F(e);h.style.width=h.style.height=s+'px';document.body.appendChild(h);
 h.animate([{transform:`translate(${x-s/2}px,${y-s/2}px) scale(.3)`,opacity:1},{transform:`translate(${x-s/2+Math.cos(a)*r}px,${y-s/2+Math.sin(a)*r}px) scale(1) rotate(${(Math.random()-.5)*160}deg)`,opacity:1,offset:.55},{transform:`translate(${x-s/2+Math.cos(a)*r*1.15}px,${y-s/2+Math.sin(a)*r+26}px) scale(.5)`,opacity:0}],{duration:760+Math.random()*260,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=()=>h.remove()}}
const hat=k=>{const e=K[k][2];return e==='〰'?'💛':e};
function no(el,th,i){const[,k]=lay(th,i),b=el.getBoundingClientRect(),lon=(THEME[th]||{}).nh==='lon';el.classList.add('vua');setTimeout(()=>el.classList.remove('vua'),900);keu(K[k][3]);ban(b.left+b.width/2,b.top+b.height*.4,hat(k),lon?5:9,lon?52:78,lon?17:25)}
const cham=(x,y,th)=>ban(x,y,hat(lay(th,0)[1]),4,34,16);
window.THUONG={o,no,cham,ban,keu,F,D,lay,tone,gio};
}
