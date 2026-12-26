/* 🤖 ROBO RESCUE – game từ vựng Tiếng Anh 6 tập 2 (động cơ lấy từ starters-world/g-princess.js bản 25/12/2026)
   6 thế giới = Unit 7–12, mỗi thế giới 4 level, unit nào cũng mở sẵn level 1. Thử thách: spell · steps · bridge · find · form · family · mon · key · speak · boss
   Hình: worlds.js (G6W) + starters-world/castle-art.js (CS) · dữ liệu: data.js (G6, sinh từ tools/g6_hk2/game_data.js) · chữ trong game toàn tiếng Anh, tiếng Việt chỉ hiện khi đã lộ đáp án */
(function(){
const {$,$$,esc,shuffle,pick,LS}=SW;const {OUT,WP,PETS,petS}=CS;const {WD,FIG}=G6W;const GA=CS.GA;const {K,R,P,C,G:GG,T:TT,A}=GA;const D=SW_CASTLE,N=Object.assign({},D.N,G6N);
const LID=(SW.cfg&&SW.cfg.lid)||'sw-starters',KP=(SW.cfg&&SW.cfg.kp)||'sw-';const HARD=true;const UD=lv=>G6[WD[lv>>2].u],ST=lv=>lv&3;
const GY=592,H=700;const rnd=(a,b)=>a+Math.random()*(b-a);
const say=(t,who)=>SW.say(t,who);

/* ================= LƯU TIẾN ĐỘ (theo tên lớp / tên học sinh) ================= */
const skey=()=>KP+'robo-'+(window.PU_MODE==='group'?'L-'+(window.PU_CLASS||''):'S-'+(window.PU_STUDENT||''));
const DEF=()=>({coins:0,wp:['wood'],w:'wood',gear:{},pot:0,out:[],o:'',pets:[],p:'',bad:{},st:{},gems:{},last:0,open:0});
let V=DEF();const load=()=>{V=Object.assign(DEF(),LS.get(skey(),{}))},save=()=>LS.set(skey(),V);
const unlocked=l=>(l&3)===0||V.open||(V.st[l-1]||0)>0;
const power=()=>{const w=D.SHOP.weapon.find(x=>x[0]===V.w);return(w?w[4]:1)+(V.p==='dragon'?1:0)};
const price=p=>Math.max(5,p-(V.o==='princess'?5:0));
/* quà từ level trước */
const bonusOf=st=>st>=3?{h:1,c:1.5,t:'3 stars: 1 extra heart and coins ×1.5'}:st===2?{h:1,c:1,t:'2 stars: 1 extra heart'}:st===1?{h:0,c:1.2,t:'1 star: coins ×1.2'}:{h:0,c:1,t:''};
const gift=lv=>lv&3?bonusOf(V.st[lv-1]||0):bonusOf(0);

/* ================= KẾ HOẠCH 24 LEVEL ================= */
const CI={spell:['🔤','Spell the word'],steps:['👂','Listen and jump'],bridge:['🌉','Build a sentence bridge'],find:['🔎','Find things for a friend'],form:['🎯','Choose the right word form'],pads:['🧠','Choose the right answer'],family:['🧩','Find the word family'],mon:['⚔️','Fight the monster'],key:['🗝️','Type to open the chest'],speak:['🎤','Speak English'],boss:['👑','Beat the boss']};
const ALT=['spell','steps','find','bridge','pads'];
function plan(lv){const w=lv>>2,s=lv&3;let m=WD[w].main;if(m==='mix')m='spell';const a=ALT.filter(x=>x!==m),q=k=>a[(w+k)%4];
 return[[m,'mon',q(0),'key'],[q(1),'form','mon','speak','key'],[q(2),'family','mon','form','key'],[m,'family',q(3),'form','boss']][s]}
const LV=[];for(let i=0;i<24;i++)LV.push({t:'Unit '+WD[i>>2].u+' · Level '+((i&3)+1),d:plan(i).map(c=>CI[c][0]).join(' ')});

/* ================= HÌNH VẼ → BITMAP ================= */
const SPR=new Map();let RS=1.5;
function spr(key,inner,x0,y0,w,h,rs){const old=SPR.get(key);if(old)return old.p;const o={x0,y0,w,h,c:null};SPR.set(key,o);rs=rs||RS;
 o.p=new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=Math.ceil(w*rs);c.height=Math.ceil(h*rs);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o.c=c;res()};im.onerror=()=>{console.warn('sprite',key);res()};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w*rs)}" height="${Math.ceil(h*rs)}" viewBox="${x0} ${y0} ${w} ${h}">${inner}</svg>`)});return o.p}
function dr(g,key,x,y,o){const s=SPR.get(key);if(!s||!s.c)return;o=o||{};g.save();g.translate(x,y);if(o.a!=null)g.globalAlpha=o.a;if(o.r)g.rotate(o.r);const k=o.k||1;g.scale((o.f?-1:1)*k*(o.sx||1),k*(o.sy||1));g.drawImage(s.c,s.x0,s.y0,s.w,s.h);g.restore()}
/* nhân vật = tủ đồ của HS + trang phục mua trong game */
const myLook=()=>Object.assign({},GZ.DEF,(window.GZ&&GZ.load())||CS.HERO0);
function outfitOf(id){const o=OUT.find(x=>x[0]===id);return o?{op:o[2],e:o[3]}:{op:{},e:{}}}
const wpS=(id,x,y,r,k)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k||1})">${({wood:()=>CS.sword(0,0,0,1,'#d99a50'),silver:()=>CS.sword(0,0,0,1),fire:()=>CS.sword(0,0,0,1,'#ffe58a','#8a5a32',1),hammer:()=>`<g transform="rotate(-18) translate(0 -40)">${WP.hammer(0,0)}</g>`,bow:()=>`<g transform="rotate(-20) translate(14 0)">${WP.bow(0,0)}</g>`,wand:()=>`<g transform="rotate(-34) translate(26 -42)">${WP.wand(0,0)}</g>`})[id]()}</g>`;
function heroSvg(h,leg,l,r,o){o=o||{};const{op,e}=outfitOf(V.o);const base=myLook();const look=Object.assign({},base,op,{face:o.face||'grin'},e.head?{hat:'',acc:(base.acc||[]).filter(a=>a==='earring')}:{});
 const hand={side:[200,158],up:[174,92],low:[184,204]}[r]||[158,211];
 let s=CS.hero(0,0,h,leg,{l,r,noshadow:1,mid:e.mid||'',item:(o.now?'':wpS(V.w,hand[0],hand[1],o.wr==null?18:o.wr,.86))+(V.gear.shield&&!o.now?CS.shield(l==='side'?0:l==='low'?18:42,l==='side'?170:200,.62):'')},look);
 if(e.cape)s=s.replace(/^(<g [^>]*>)/,m=>m+CS.cape(e.cape));if(e.head)s=s.replace(/<\/g>$/,e.head+'</g>');return s}
const hkey=()=>[localStorage.getItem('sw-avatar'),V.o,V.w,V.gear.shield?1:0].join('|');
let HK='';
function heroSprites(){const k='H'+SW.hsh(hkey());HK=k;const B=[-130,-215,260,235];const f=[['st','','down','side',{wr:14}],['r1','run','low','side',{wr:26}],['r2','','side','side',{wr:8}],['ju','jump','low','up',{wr:24}],['at','run','low','side',{wr:78}],['hu','','side','side',{wr:40,face:'sad'}]];
 return Promise.all(f.map(([n,leg,l,r,o])=>spr(k+n,heroSvg(150,leg,l,r,o),...B)))}

/* ================= TỪ VỰNG + CÂU HỎI ================= */
/* từ vựng của unit đang chơi: từ từng sai được ưu tiên ra lại, mỗi từ ra 1 lần rồi mới lặp */
const PIC=x=>/^(n|v)/.test(x.pos)&&!/^(last|save|learn|take place|receive|understand|prefer|choice|type|tip|be in need|career)$/.test(x.w);
function words(n,f){const lv=S.lv,W=UD(lv).W.filter(x=>x.img&&(!f||f(x)));const bad=V.bad[WD[lv>>2].u]||{};S.seen=S.seen||{};const L=shuffle(W).sort((a,b)=>((S.seen[a.w]||0)-(S.seen[b.w]||0))||((bad[b.w]||0)-(bad[a.w]||0)));const o=[],im=new Set();for(const x of L){if(im.has(x.img))continue;im.add(x.img);o.push(x);if(o.length===n)break}o.forEach(x=>S.seen[x.w]=(S.seen[x.w]||0)+1);return o}
function miss(w,vi){if(!w)return;const u=WD[S.lv>>2].u,b=V.bad[u]=V.bad[u]||{};b[w]=Math.min(9,(b[w]||0)+1);S.bad.set(w,vi||'');save()}
function hit(w){const b=V.bad[WD[S.lv>>2].u];if(b&&b[w]){if(--b[w]<=0)delete b[w];save()}}
const pimg=(c,cls)=>(SW.pic3||SW.pic)(c,cls);
const IM=new Map();const H3=new Set(window.SW_3D||[]);const B3=((SW.cfg&&SW.cfg.base)||'')+'img3d/';
const cimg=c=>{if(!IM.has(c)){const i=new Image();i.src=H3.has(c)?B3+c+'.webp':PX.src(c);IM.set(c,i)}return IM.get(c)};
const parts=code=>{const[c,k]=String(code).split('*');const a=c.split('+');return Array(+k||1).fill(a).flat()};
function dpic(g,code,cx,cy,s){const a=parts(code),n=a.length,w=n>1?s*.62:s;a.forEach((c,i)=>{const im=cimg(c);if(!im.complete||!im.naturalWidth)return;const r=im.naturalWidth/im.naturalHeight,ww=r>=1?w:w*r,hh=r>=1?w/r:w;g.drawImage(im,cx-ww/2+(i-(n-1)/2)*w*.75,cy-hh/2,ww,hh)})}
/* câu hỏi chung: {q: html, t: chữ đọc to, o:[{t|img}], a: chỉ số đúng, key: đáp án viết ra, vi/why: giải thích (chỉ hiện khi đã trả lời), k: từ để ghi sổ} */
const gap=q=>`<b>${esc(q).replace('___','<u>&emsp;?&emsp;</u>')}</b>`;
function fresh(L,id){const a=shuffle(L);const x=a.find(z=>!S.used.has(id(z)))||a[0];if(S.used.has(id(x)))a.forEach(z=>S.used.delete(id(z)));S.used.add(id(x));return x}
const short=o=>o.every(t=>t.length<=14);
function gramQ(pad){const L=UD(S.lv).G.filter(g=>!g.o.includes('∅')&&(!pad||short(g.o)));const P2=L.filter(g=>g.p);const g=fresh(P2.length&&Math.random()<.6?P2:L,z=>z.q+z.o[0]);const o=shuffle(g.o).slice();const full=g.q.replace('___',g.o[0]);return{q:gap(g.q),t:N.choose,o:o.map(t=>({t})),a:o.indexOf(g.o[0]),key:full,sayKey:full,why:g.y}}
/* họ từ: [câu, đáp án, giải thích, gốc, các dạng] */
const forms=()=>UD(S.lv).F.flatMap(f=>f.q.map(q=>({q:q[0],a:q[1],y:q[2],r:f.r,w:f.w})));
function formQ(pad){const L=forms().filter(z=>!pad||short(z.w.map(x=>x[0]))),z=fresh(L,x=>x.q);let o=z.w.map(x=>x[0]);if(!o.includes(z.a)){let k=-1;o.forEach((t,i)=>{if(z.a.startsWith(t)&&(k<0||t.length>o[k].length))k=i});if(k>=0)o[k]=z.a;else o.unshift(z.a)}
 o=[z.a,...shuffle(o.filter(t=>t!==z.a))].slice(0,4);const pa=(z.w.find(x=>z.a.startsWith(x[0]))||[])[1];if(o.length<4){const ex=shuffle(UD(S.lv).F.filter(f=>f.r!==z.r).flatMap(f=>f.w).filter(x=>x[1]!==pa&&x[0].length<=14&&!o.includes(x[0])));while(o.length<Math.min(4,3+(pad?0:1))&&ex.length)o.push(ex.pop()[0])}
 o=shuffle(o);const full=z.q.replace('___',z.a);return{q:`${gap(z.q)} <span class="tl">(${esc(z.r.toUpperCase())})</span>`,t:N.form,o:o.map(t=>({t})),a:o.indexOf(z.a),key:full,sayKey:full,why:z.y,k:z.a,kv:(z.w.find(x=>x[0]===z.a)||[])[2]}}
function clozeQ(pad){const L=UD(S.lv).W.filter(x=>!pad||short([x.w,...x.ds])),x=fresh(L,z=>z.cl);const o=shuffle([x.w,...x.ds]);const full=x.cl.replace('___',x.w);return{q:gap(x.cl),t:N.choose,o:o.map(t=>({t})),a:o.indexOf(x.w),key:full,sayKey:full,vi:x.w+' = '+x.vi,k:x.w,kv:x.vi}}
function wordQ(kind,pad){const f=x=>(kind==='l2w'||PIC(x))&&(!pad||kind==='l2p'||x.w.length<=14);const[w]=words(1,f);const L=shuffle([w,...shuffle(UD(S.lv).W.filter(x=>f(x)&&x.w!==w.w&&x.img!==w.img)).slice(0,3)]);const b={a:L.indexOf(w),key:w.w,sayKey:w.w,vi:w.vi,k:w.w,kv:w.vi};
 if(kind==='p2w')return Object.assign(b,{q:pimg(w.img,'qpic'),t:N.what,o:L.map(x=>({t:x.w}))});
 return Object.assign(b,{q:'<b>🔊 Listen!</b>',t:w.w,o:L.map(x=>kind==='l2p'?{img:x.img}:{t:x.w})})}
function anyQ(pad){const r=Math.random(),s=ST(S.lv);if(r<(s?.28:.3))return clozeQ(pad);if(r<(s?.58:.45))return formQ(pad);if(r<.8)return gramQ(pad);return wordQ(pick(s<2?['l2p','p2w','l2w']:['l2w','l2p']),pad)}
/* vẹt + đũa phép: bỏ bớt đáp án sai */
function trimQ(q){let n=(V.p==='parrot'?1:0)+(V.w==='wand'?1:0);const bad=shuffle(q.o.map((_,i)=>i).filter(i=>i!==q.a)).slice(0,n);bad.forEach(i=>q.o[i].off=1);return q}

/* ================= DỰNG LEVEL ================= */
let S=null;
function build(lv){const w=lv>>2,st=lv&3,W=WD[w];const L={g:[],p:[],e:[],ch:[],W:0};let x=-400,gs=-400;
 const ground=n=>{x+=n};const hole=n=>{if(x>gs)L.g.push({x:gs,w:x-gs});x+=n;gs=x};
 const coin=(cx,cy)=>L.e.push({t:'coin',x:cx,y:cy});const arc=(cx,cy,n,d,h)=>{for(let i=0;i<n;i++){const k=n>1?i/(n-1)*2-1:0;coin(cx+(i-(n-1)/2)*d,cy+h*k*k)}};
 const plat=(px,py,pw,o)=>{const q=Object.assign({x:px,y:py,w:pw,ox:px,oy:py},o||{});L.p.push(q);return q};
 ground(400+420);
 const filler=i=>{const r=pick(['gap','high','move','bounce','crate','gap','high']);
  if(r==='gap'){ground(140);const n=rnd(140,175+st*7);arc(x+n/2,400,3,62,40);hole(n);ground(200)}
  else if(r==='high'){ground(80);plat(x,440,150);arc(x+75,390,3,46,0);plat(x+230,330,150);arc(x+305,278,3,46,0);if(Math.random()<.35&&!L.hp){L.hp=1;L.e.push({t:'heart',x:x+305,y:230})}ground(440)}
  else if(r==='move'){ground(100);const n=430;plat(x+20,560,130,{mv:1,x1:x+16,x2:x+n-146,sp:1.5+st*.1,d:1});arc(x+n/2,440,4,60,20);hole(n);ground(190)}
  else if(r==='bounce'){ground(170);L.e.push({t:'bounce',x,y:GY});arc(x,150,5,48,40);ground(210)}
  else{ground(150);for(let k=0;k<2;k++)L.e.push({t:'crate',x:x+k*76,y:GY});arc(x+38,430,3,50,20);ground(270)}};
 const pl=plan(lv);
 pl.forEach((t,i)=>{if(i)filler(i);else{arc(x-60,520,4,54,0)}
  const c={t,i,x0:x,done:false,seen:false};L.ch.push(c);
  if(t==='spell'||t==='bridge'){let tk,ans;
   if(t==='spell'){const lo=3,hi=[7,8,10,10][st];const wd=words(1,y=>PIC(y)&&/^[a-z]+$/.test(y.w)&&y.w.length>=lo&&y.w.length<=hi)[0];c.w=wd;ans=wd.w.toUpperCase().split('');tk=ans.slice();const ex=st;for(let k=0;k<Math.min(3,ex);k++)tk.push(pick('ABCDEGHIKLMNOPRSTUW'.split('').filter(z=>!ans.includes(z))));}
   else{const[bt,bv]=fresh(UD(lv).B,z=>z[0]),b={t:bt,vi:bv};c.s=b;ans=b.t.split(' ');while(ans.length>6){let m=0,best=99;for(let k=0;k<ans.length-1;k++){const l=(ans[k]+ans[k+1]).length;if(l<best){best=l;m=k}}ans.splice(m,2,ans[m]+' '+ans[m+1])}tk=ans.slice()}
   let sh=shuffle(tk);for(let k=0;k<9&&sh.join()===tk.join();k++)sh=shuffle(tk);
   c.ans=ans;c.n=0;c.blk=[];ground(190);sh.forEach(z=>{const bw=t==='spell'?66:Math.max(84,z.length*15+34);c.blk.push({z,x:x+bw/2,y:262,w:bw,h:t==='spell'?66:50,dy:0});x+=bw+34});ground(110);c.gx=x;
   if(t==='bridge'){ground(70);let bx=x;c.pk=ans.map(z=>{const bw=Math.max(110,z.length*16+44);const q={z,x:bx,w:bw};bx+=bw+4;return q});hole(bx-x);ground(170)}else ground(150)}
  else if(t==='steps'){const n=st>1?4:3;const wd=words(n*2,st&1?null:PIC);c.txt=st&1;ground(150);c.rx=x-90;c.gx=null;c.r=[];const x1=x;for(let k=0;k<n;k++){const a=wd[k*2],b=wd[k*2+1];const px=x1+70+k*205;const flip=Math.random()<.5;const T=[a,b].map((z,j)=>plat(px+(j?18:0),(j?1:0)^(flip?1:0)?425:572,122,{fl:1,z,c,k,ok:j===0,col:pick(['#ff5d5d','#ffd23f','#5fcf72','#b48cf2','#5bc0eb'])}));c.r.push({w:a,pf:T})}c.n=0;hole(70+n*205+10);c.ex=x;ground(200)}
  else if(t==='pads'||t==='form'){ground(170);c.pad=[0,1,2,3].map(k=>plat(x+k*196,k%2?405:440,150,{pad:1,c,k,col:['#5bc0eb','#ff7d5d','#5fcf72','#b48cf2'][k]}));ground(4*196+70);c.gx=x;c.n=0;c.need=t==='form'?4:3;ground(150)}
  else if(t==='find'||t==='family'){let wd;if(t==='find'){wd=words(6,PIC);c.want=wd.slice(0,3)}else{const F=shuffle(UD(lv).F),f=F.find(z=>z.w.length>2)||F[0];c.fam=f;const z=x=>({w:x[0],vi:x[2],pos:x[1],txt:1});c.want=shuffle(f.w).slice(0,3).map(z);const o=[];F.filter(z=>z!==f).forEach(g=>{const x=pick(g.w);if(o.length+c.want.length<6)o.push(z(x))});wd=[...c.want,...o]}c.got=[];ground(170);shuffle(wd).forEach((z,k)=>{const hi=k%2;if(hi)plat(x-70,430,150);L.e.push({t:'item',x,y:(hi?430:GY)-46,z,c});if(k===2){coin(x+95,500);coin(x+95,440)}ground(190)});c.npc={k:WD[w].npc,x:x+60};ground(190);c.gx=x;ground(150)}
  else if(t==='mon'){ground(300);const hp=3+(st>1?1:0);L.e.push(c.m={t:'mon',x:x+150,y:GY,x1:x,x2:x+330,d:-1,c,hp,max:hp});arc(x+140,420,3,56,16);ground(430);c.gx=x;ground(150)}
  else if(t==='key'){ground(260);L.e.push(c.m={t:'chest',x,y:GY,c});ground(150);c.gx=x;ground(150)}
  else if(t==='speak'){ground(260);c.npc={k:WD[w].npc,x};ground(170);c.gx=x;ground(150)}
  else if(t==='boss'){ground(120);c.ax=x;c.pad=[0,1,2].map(k=>plat(x+140+k*205,k===1?395:440,150,{pad:1,c,k,col:['#5bc0eb','#ffd23f','#5fcf72'][k]}));ground(1110);c.bx=x-160;c.gx=x+40;const hp=w===5?11:9;c.hp=c.max=hp;ground(190)}
 });
 ground(330);L.e.push({t:'exit',x,y:GY});ground(1400);L.g.push({x:gs,w:x-gs});L.W=x;L.end=x-1400;return L}

/* ================= CSS ================= */
const css=`
#game .stage.robo{padding:0;background:#8edbff;border-color:#1f1a17;box-shadow:0 8px 0 #1f1a17;min-height:0;height:max(430px,calc(100vh - 11.5em));font-family:'Baloo 2','Nunito',sans-serif;color:#1f1a17}
.stage.robo canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.pc-hud{position:absolute;left:.7em;right:.7em;top:.6em;display:flex;justify-content:space-between;align-items:flex-start;gap:.5em;z-index:3;pointer-events:none;flex-wrap:wrap}
.pc-pill{background:#fff;border:4px solid #1f1a17;border-radius:999px;padding:.05em .75em;font-weight:800;font-size:1.15rem;display:flex;align-items:center;gap:.35em;white-space:nowrap}
.pc-pill svg{width:1.35em;height:1.35em;flex:none}.pc-pill em{font-style:normal;color:#e8453c}
.pc-ch i{font-style:normal;width:1.75em;height:1.75em;border-radius:50%;border:3px solid #1f1a17;background:#eee7dc;display:inline-flex;align-items:center;justify-content:center;font-size:.92em}.pc-ch i.on{background:#ffd23f;animation:pcb 1s infinite}.pc-ch i.ok{background:#3fb68b;color:#fff;font-weight:900}@keyframes pcb{50%{transform:scale(1.14)}}
.pc-task{position:absolute;left:50%;top:4.1em;transform:translateX(-50%);max-width:94%;background:#fff8e4;border:4px solid #1f1a17;border-radius:20px;padding:.3em .8em;display:none;align-items:center;gap:.7em;z-index:3;font-weight:800;font-size:1.2rem;box-shadow:0 5px 0 rgba(31,26,23,.9)}
.pc-task.on{display:flex}.pc-task .tl{color:#e8453c;font-size:.88em;white-space:nowrap}.pc-task b{font-size:1.25em}.pc-task .sl{letter-spacing:.14em;font-size:1.3em}.pc-task img{width:3em;height:3em;object-fit:contain}.pc-task u{text-decoration-thickness:3px;text-underline-offset:4px}.pc-task span{white-space:normal}.pc-task .tl{flex:none;white-space:nowrap}.pc-task .q{line-height:1.25}.pc-ops.wait button{opacity:.4;pointer-events:none}.pc-rd{height:7px;border-radius:9px;background:#ffe9b8;overflow:hidden;margin:0 0 .5em}.pc-rd i{display:block;height:100%;background:#ffb02e;animation:pcrd 2s linear forwards}@keyframes pcrd{from{width:0}to{width:100%}}.pc-bad{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center}.pc-bad span{border:3px solid #1f1a17;border-radius:12px;background:#fff;padding:.05em .55em;font-weight:800}.pc-task .chk{color:#3fb68b}
.pc-sp{border:3px solid #1f1a17;background:#ffd23f;border-radius:14px;font:inherit;font-weight:800;padding:.1em .6em;box-shadow:0 3px 0 #1f1a17;cursor:pointer;pointer-events:auto}
.pc-pad{position:absolute;left:0;right:0;bottom:.6em;display:flex;justify-content:space-between;padding:0 .9em;z-index:3;pointer-events:none}.pc-pad div{display:flex;gap:.7em;align-items:flex-end}
.pc-pad button{pointer-events:auto;width:3.4rem;height:3.4rem;border-radius:50%;border:4px solid #1f1a17;background:rgba(255,255,255,.88);box-shadow:0 4px 0 #1f1a17;font-size:1.4rem;font-weight:900;touch-action:none;user-select:none;-webkit-user-select:none;padding:0;color:#1f1a17}.pc-pad .j{width:4.3rem;height:4.3rem;background:rgba(255,210,63,.94)}.pc-pad button:active{transform:translateY(3px);box-shadow:0 1px 0 #1f1a17}
@media (pointer:coarse){.pc-pad button{width:4.4rem;height:4.4rem}.pc-pad .j{width:5.4rem;height:5.4rem}}
.pc-q{position:absolute;inset:0;background:rgba(20,10,40,.5);display:none;align-items:center;justify-content:center;z-index:6;padding:.6em;overflow:auto}.pc-q.on{display:flex}
.pc-card{background:#fff8e4;border:5px solid #1f1a17;border-radius:26px;box-shadow:0 8px 0 #1f1a17;padding:.9em 1.1em;width:min(36em,100%);max-height:100%;overflow:auto;text-align:center;font-family:'Baloo 2','Nunito',sans-serif;color:#1f1a17;animation:pop .25s}
.pc-card h3{margin:0 0 .3em;color:#e8453c;font-size:1.35rem;line-height:1.2}.pc-card .qq{font-size:1.7rem;font-weight:800;line-height:1.3;margin:.15em 0 .4em}.pc-card .qq img{width:6.4rem;height:6.4rem;object-fit:contain}
.pc-ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55em}.pc-ops button{border:4px solid #1f1a17;border-radius:18px;background:#fff;box-shadow:0 4px 0 #1f1a17;font:inherit;font-size:1.35rem;font-weight:800;min-height:3em;padding:.2em .5em;display:flex;align-items:center;gap:.5em;cursor:pointer;color:#1f1a17}.pc-ops button img{width:4rem;height:4rem;object-fit:contain;margin:auto}.pc-ops button s{text-decoration:none;background:#ffd23f;border:3px solid #1f1a17;border-radius:50%;width:1.6em;height:1.6em;display:inline-flex;align-items:center;justify-content:center;font-size:.8em;flex:none}
.pc-ops .ok{background:#b9f0a3}.pc-ops .bad{background:#ffb3b3}.pc-ops .off{opacity:.25;pointer-events:none}.pc-why{margin-top:.5em;font-size:1.05rem;background:#fff;border:3px dashed #d99a50;border-radius:14px;padding:.3em .7em;text-align:left}
.pc-hp{height:20px;border:4px solid #1f1a17;border-radius:99px;background:#fff;overflow:hidden;margin:.2em auto .4em;max-width:18em}.pc-hp i{display:block;height:100%;background:#ff4d6a;transition:width .3s}
.pc-card input{font:inherit;font-size:1.6rem;font-weight:800;text-align:center;width:min(11em,90%);border:4px solid #1f1a17;border-radius:16px;letter-spacing:.1em;padding:.05em;background:#fff}
.pc-btn{border:4px solid #1f1a17;border-radius:16px;background:#fff;box-shadow:0 4px 0 #1f1a17;font:inherit;font-weight:800;font-size:1.15rem;padding:.2em .9em;cursor:pointer;color:#1f1a17}.pc-btn.go{background:#5fcf72}.pc-btn.y{background:#ffd23f}.pc-btn:disabled{opacity:.45;cursor:default}
.pc-row{display:flex;gap:.6em;justify-content:center;flex-wrap:wrap;margin-top:.6em;align-items:center}
.pc-map{position:relative;max-width:max(560px,calc((100vh - 14em)*1.714));margin:0 auto;border:5px solid #1f1a17;border-radius:26px;overflow:hidden;box-shadow:0 8px 0 #1f1a17;background:#8edbff}.pc-map svg.m{display:block;width:100%;height:auto}.pc-map [data-w],.pc-map [data-shop]{cursor:pointer}.pc-map [data-w]:hover,.pc-map [data-shop]:hover{filter:brightness(1.07)}
.gbar .chip{display:none}.pc-foot{padding-bottom:3.6em;display:flex;gap:.6em;flex-wrap:wrap;align-items:center;margin-top:.7em}
.pc-st{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7em;text-align:left}.pc-st button{border:4px solid #1f1a17;border-radius:20px;background:#fff;box-shadow:0 5px 0 #1f1a17;padding:.5em .8em;font:inherit;color:#1f1a17;text-align:left;cursor:pointer}.pc-st button.lk{opacity:.5}.pc-st b{font-size:1.2rem;display:block}.pc-st .s{color:#ffb400;font-size:1.35rem;letter-spacing:.06em;-webkit-text-stroke:1.2px #1f1a17}.pc-st small{font-size:.92rem;font-weight:700}
.pc-shop{display:flex;gap:1em;align-items:stretch}.pc-me{flex:0 0 13em;background:#dff4ff;border:4px solid #1f1a17;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.5em;text-align:center;align-self:flex-start;position:sticky;top:0}.pc-me svg{width:100%;max-height:19em}
.pc-tabs{display:flex;gap:.4em;flex-wrap:wrap;margin-bottom:.6em}.pc-tabs button.on{background:#ffd23f}
.pc-its{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.4em,1fr));gap:.6em;flex:1;align-content:start}.pc-it{border:4px solid #1f1a17;border-radius:18px;background:#fffdf6;padding:.35em .45em .5em;text-align:center;display:flex;flex-direction:column;gap:.1em;align-items:center;font-size:1rem}.pc-it.eq{background:#d8f5e4}.pc-it svg{width:6.2em;height:6.2em}.pc-btn.cn{display:inline-flex;align-items:center;gap:.3em}.pc-it .cn svg{width:1.2em;height:1.2em}.pc-it b{font-size:1.1rem;line-height:1.1}.pc-it small{font-weight:700;font-size:.84rem;line-height:1.25;flex:1}.pc-it .pc-btn{font-size:.98rem;padding:.05em .7em}
.pc-tiles{display:flex;gap:.45em;flex-wrap:wrap;justify-content:center;min-height:3em;margin:.4em 0}.pc-tiles button{border:4px solid #1f1a17;border-radius:14px;background:#ffe9b8;box-shadow:0 4px 0 #1f1a17;font:inherit;font-size:1.3rem;font-weight:800;padding:.05em .6em;cursor:pointer;color:#1f1a17}.pc-tiles.a{border:4px dashed #d99a50;border-radius:18px;background:#fff;padding:.4em}
@media(max-width:700px){.pc-shop{flex-direction:column}.pc-me{flex:none}.pc-me svg{max-height:9em}.pc-st{grid-template-columns:1fr}.pc-pill{font-size:.95rem;border-width:3px}.pc-task{font-size:1rem;top:5.6em}}
.ov .box.pcbox{max-width:min(1080px,97vw);border:5px solid #1f1a17;box-shadow:0 8px 0 #1f1a17;background:#fff8e4;color:#1f1a17;font-family:'Baloo 2','Nunito',sans-serif}.pcbox .mh h3{color:#e8453c;font-size:1.6rem}
`;
const sv=(inner,vb)=>`<svg viewBox="${vb}">${inner}</svg>`;const coinI=sv(CS.coin(0,0,17),'-20 -20 40 40'),heartI=on=>sv(CS.heart(0,2,1.05,on),'-23 -21 46 40');

/* ================= VÀO LEVEL ================= */
function stop(){if(!S)return;const s=S;S=null;s.dead=true;cancelAnimationFrame(s.raf);s.off.forEach(f=>f())}
async function start(el,lv){load();if(!unlocked(lv)){SW.intro('robo');return}
 const w=lv>>2,W=WD[w],st0=lv&3;SPR.forEach((v,k)=>{if(/^(bg|H|pf)/.test(k))SPR.delete(k)});
 const g0=gift(lv);const max=3+g0.h+(V.o==='knight'?1:0);
 const me=S={lv,w,W,bad:new Map(),wi:0,used:new Set(),L:null,off:[],K:{},cam:0,hearts:max,max,got:0,mul:g0.c*(V.o==='pirate'?1.2:1),miss:0,soft:0,shield:!!V.gear.shield,peng:V.p==='penguin',pause:true,t:0,fx:[],pr:[],cur:null,safe:0,done:false,
  h:{x:0,y:GY,vx:0,vy:0,f:1,on:true,inv:0,at:0,run:0},pet:{x:-80,y:GY,f:1}};
 S.L=build(lv);S.h.x=60;
 el.innerHTML=`<canvas id="pcv"></canvas><div class="pc-hud"><span class="pc-pill" id="pcH"></span><span class="pc-pill"><em>UNIT ${W.u} · LEVEL ${st0+1}</em> ${W.n}</span><span class="pc-pill pc-ch" id="pcC"></span></div>
  <div class="pc-task" id="pcT"></div><div class="pc-pad"><div><button data-b="l" aria-label="Left">◀</button><button data-b="r" aria-label="Right">▶</button></div><div><button class="j" data-b="j" aria-label="Jump">▲</button></div></div><div class="pc-q on" id="pcQ"><div class="pc-card" id="pcK"><h3>${W.n}</h3><p style="font-size:1.2rem">⏳ Building the map…</p></div></div>`;
 const cv=$('#pcv');const fit=()=>{if(S!==me)return;const r=el.getBoundingClientRect();const d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(2,r.width*d);cv.height=Math.max(2,r.height*d);me.sc=cv.height/H;me.VW=cv.width/me.sc};fit();RS=Math.min(2,Math.max(1,me.sc));
 const on=(t,e,f,o)=>{t.addEventListener(e,f,o);me.off.push(()=>t.removeEventListener(e,f,o))};on(window,'resize',fit);
 const kk={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'j',w:'j',W:'j',' ':'j'};
 on(window,'keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=kk[e.key];if(!k)return;if(!me.pause){if(k==='j'&&!e.repeat)me.jb=8;me.K[k]=true}e.preventDefault()});on(window,'keyup',e=>{const k=kk[e.key];if(k)me.K[k]=false});on(window,'blur',()=>{me.K={}});
 $$('.pc-pad button',el).forEach(b=>{const k=b.dataset.b;const f=e=>{e.preventDefault();me.K[k]=false};b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}if(me.pause)return;if(k==='j')me.jb=8;me.K[k]=true});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,f));b.oncontextmenu=e=>e.preventDefault()});
 hud();
 /* nạp hình */
 const jobs=[heroSprites(),spr('bg0'+w,W.sky(),0,0,1200,700,1.4),spr('bg1'+w,W.far(),0,0,1500,700,1.3),spr('bg2'+w,W.mid(),0,0,1500,700,1.4),
  spr('coin',CS.coin(0,0,17),-20,-20,40,40),spr('heart',CS.heart(0,0,1.6),-34,-34,68,64),spr('gate'+w,CS.gate(W.gc),-24,-344,90,350),spr('exit'+w,CS.portal(W.gem),-180,-270,360,280),
  spr('bounce',CS.bounce(),-60,-90,120,94),spr('crate',CS.crate(),-42,-78,84,84),spr('chest0',CS.chest(0,0,1.3),-84,-130,168,145),spr('chest1',CS.chest(0,0,1.3,1),-84,-130,168,145),spr('key',CS.key(0,0,1),-70,-60,140,130),
  spr('mon'+w,G6W.mon(W.mon),-120,-190,240,210)];
 me.L.p.forEach(p=>{if(!p.fl){const k='pf'+w+'-'+p.w;jobs.push(spr(k,W.stone?CS.pf(p.w,5).replace(/#8d86ad/g,W.dirt).replace(/#aaa3c9/g,W.top):pfl(p.w,W),-12,-14,p.w+24,80));p.sk=k}});
 if(V.p)jobs.push(spr('pet'+V.p,petS[V.p](1),-110,-130,220,140));
 me.L.ch.forEach(c=>{if(c.npc)jobs.push(spr('npc'+c.npc.k,FIG[c.npc.k](),-140,-230,280,245))});
 if(me.L.ch.some(c=>c.t==='boss')){jobs.push(spr('boss'+w,G6W.B[W.boss](),-240,-330,480,350));if(w===5)jobs.push(spr('prin',FIG.bit('happy'),-90,-190,180,205));else jobs.push(spr('gem'+w,CS.gemS(0,0,1.7,W.gem),-50,-50,100,100))}
 UD(lv).W.forEach(x=>parts(x.img).forEach(cimg));
 await Promise.all(jobs);if(S!==me)return;
 const tips=[];if(g0.t)tips.push('🎁 Bonus from the last level · '+g0.t);if(V.o){const o=D.SHOP.outfit.find(x=>x[0]===V.o);tips.push('👗 '+o[3])}if(V.p){const p=PETS.find(x=>x[0]===V.p);tips.push('🐾 '+p[3])}tips.push('⚔️ Power: '+'💥'.repeat(power()));
 $('#pcK').innerHTML=`<h3>UNIT ${W.u} · LEVEL ${st0+1} · ${W.n}</h3><div class="pc-row" style="margin:.2em 0 .5em">${plan(lv).map(c=>`<span class="pc-pill" style="font-size:1rem">${CI[c][0]} ${CI[c][1]}</span>`).join('')}</div><div class="pc-why">${tips.join('<br>')}</div><p style="margin:.6em 0 0;font-size:1.02rem">◀ ▶ to run · ▲ or the space bar to jump</p><div class="pc-row"><button class="pc-btn go" id="pcGo">▶ LET'S GO!</button></div>`;
 $('#pcGo').onclick=()=>{close();say(lv===20?N.save:N.go)};me.raf=requestAnimationFrame(loop);
 if(window.SW_BGM)setTimeout(()=>S===me&&SW_BGM.play((lv&3)===3?'action':W.mus),60)}
const pfl=(w,d)=>R(0,2,w,34,d.dirt,12)+R(-5,-7,w+10,22,d.top,11)+`<path d="M10 -1 H${w-12}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
function hud(){if(!$('#pcH'))return;$('#pcH').innerHTML=Array.from({length:S.max},(_,i)=>heartI(i<S.hearts)).join('')+(S.shield?'🛡️':'')+(V.pot?'🧪'+V.pot:'')+' '+coinI+'<span id="pcG">'+Math.round(V.coins+S.got)+'</span>';
 $('#pcC').innerHTML=S.L.ch.map(c=>`<i class="${c.done?'ok':c===S.cur?'on':''}">${c.done?'✓':CI[c.t][0]}</i>`).join('')}
function task(html){const t=$('#pcT');if(!t)return;t.classList.toggle('on',!!html);if(html){t.innerHTML=html;const b=t.querySelector('[data-say]');if(b)b.onclick=()=>{b.blur();say(b.dataset.say)}}}
const spb=t=>`<button class="pc-sp" data-say="${esc(t)}">🔊</button>`;
function card(html){S.pause=true;S.K={};$('#pcK').innerHTML=html;$('#pcQ').classList.add('on');const b=$('#pcK [data-say]');if(b)b.onclick=()=>say(b.dataset.say)}
function close(){$('#pcQ').classList.remove('on');if(S){S.pause=false;S.last=0}}
function money(n,x,y,raw){const v=raw?n:n*S.mul;S.got+=v;hud();if(x!=null)S.fx.push({t:'txt',x,y,s:'+'+(Math.round(v*10)/10),l:50})}
function burst(x,y,c,n){for(let i=0;i<(n||14);i++)S.fx.push({t:'dot',x,y,vx:rnd(-6,6),vy:rnd(-9,1),c:c||pick(['#ffd23f','#ff7d9c','#5bc0eb','#5fcf72']),r:rnd(4,9),l:44})}

/* ================= MẤT TIM / ĐÚNG / SAI ================= */
function hurt(why){if(S.done)return;if(S.shield){S.shield=false;SW.sfx('hit');SW.toast('🛡️ Your shield saved you once!');S.h.inv=90;hud();return}
 S.hearts--;S.h.inv=90;SW.sfx('hit');burst(S.h.x,S.h.y-70,'#ff4d6a',8);
 if(S.hearts<=0&&V.pot>0){V.pot--;save();S.hearts=1;SW.toast('🧪 Your heart potion saved you! +1 heart',2200);SW.sfx('ok')}
 hud();if(S.hearts<=0)lose()}
function good(){SW.good();SW.sfx('ok')}
/* sai: 2 lần sai mới mất 1 tim (trừ quái vật, trùm) */
function wrong(hard){S.miss++;SW.bad();if(window.PU&&PU.sfx)PU.sfx('no');else SW.sfx('no');if(hard){hurt();return}S.soft++;if(S.soft%2===0)hurt();else SW.toast('Not right! One more mistake and you lose a heart 💔',1700)}
function chDone(c){if(c.done)return;c.done=true;money(5,S.h.x,S.h.y-170);burst(S.h.x,S.h.y-120,null,22);SW.sfx('win');task('');S.cur=null;hud();if(window.PU_MODE==='group'&&S.L.ch.some(x=>!x.done))setTimeout(()=>S&&SW.nextTurn(),900)}
function lose(){S.done=true;const keep=Math.floor(S.got/2);V.coins+=keep;save();SW.sfx('lose');const lv=S.lv;setTimeout(()=>{if(!S)return;S.pause=true;card(`<h3>💔 No more hearts!</h3><p style="font-size:1.2rem">You keep <b>${keep} coins</b> (half of the coins you found). Go to the store, get stronger and come back!</p><div class="pc-row"><button class="pc-btn go" id="lA">↺ Play again</button><button class="pc-btn y" id="lS">🛒 Store</button><button class="pc-btn" id="lM">🗺️ Map</button></div>`);
  $('#lA').onclick=()=>SW.play('robo',lv);$('#lM').onclick=()=>SW.intro('robo');$('#lS').onclick=()=>{SW.intro('robo');shop('weapon')}},900)}
function win(){if(S.done)return;S.done=true;const lv=S.lv,W=S.W,BL=[...S.bad];const st=S.miss<=3?3:S.miss<=8?2:1;const got=Math.round(S.got)+st*3;V.coins+=got;const old=V.st[lv]||0;V.st[lv]=Math.max(old,st);if((lv&3)===3)V.gems[lv>>2]=1;V.last=Math.min(23,lv+1);save();
 const dn=LS.get(KP+'done-robo',{});dn[lv]=V.st[lv];LS.set(KP+'done-robo',dn);SW.sfx('win');SW.confetti(70);const nb=bonusOf(V.st[lv]);const fin=lv===23;if(fin)say(N.free);else if((lv&3)===3)say(N.gem);else say(SW_LINES.a_well);
 S.pause=true;card(`<h3>${fin?'🤖 YOU SAVED BIT THE ROBOT!':'UNIT '+W.u+' · LEVEL '+((lv&3)+1)+' COMPLETE!'}</h3><div class="pc-st" style="display:block;text-align:center"><span class="s" style="font-size:3rem">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span></div><p style="font-size:1.25rem;margin:.2em 0">+${got} coins · total <b>${Math.round(V.coins)} coins</b> · ${S.miss} ${S.miss===1?'mistake':'mistakes'}</p>${(lv&3)===3&&!fin?`<p style="font-size:1.15rem;margin:.2em 0">🔋 You got the power core of ${W.n}!</p>`:''}
  ${BL.length?`<div class="pc-why" style="text-align:center">📌 <b>Words to practise</b><div class="pc-bad">${BL.slice(0,10).map(([k,v])=>`<span>${esc(k)}${v?' = '+esc(v):''}</span>`).join('')}</div></div>`:''}${(lv&3)===3?'':`<div class="pc-why">🎁 <b>In the next level you get:</b> ${nb.t.replace(/^\d stars?: /,'')}. Your weapon, outfit and pet come with you.</div>`}
  <div class="pc-row">${fin?'':`<button class="pc-btn go" id="wN">Next level ▶</button>`}<button class="pc-btn y" id="wS">🛒 Store</button><button class="pc-btn" id="wA">↺ Play again</button><button class="pc-btn" id="wM">🗺️ Map</button></div>`);
 if($('#wN'))$('#wN').onclick=()=>SW.play('robo',lv+1);$('#wA').onclick=()=>SW.play('robo',lv);$('#wM').onclick=()=>SW.intro('robo');$('#wS').onclick=()=>{SW.intro('robo');shop('weapon')}}

/* ================= THỬ THÁCH ================= */
function enter(c){c.seen=true;S.cur=c;hud();
 if(c.t==='spell'){say(c.w.w);taskSeq(c)}
 else if(c.t==='bridge'){say(c.s.t);taskSeq(c)}
 else if(c.t==='steps')stepAsk(c,true);
 else if(c.t==='pads'||c.t==='form'){SW.toast('Jump onto the right answer and <b>stand still</b> for a moment!',2600);padAsk(c)}
 else if(c.t==='find'){say(N.help);taskFind(c)}else if(c.t==='family'){say(N.family);taskFind(c)}
 else if(c.t==='mon'){say(N.mon);task(`<span class="tl">⚔️ MONSTER</span> Touch the monster to fight!`)}
 else if(c.t==='key')task(`<span class="tl">🗝️ TREASURE CHEST</span> Touch the chest to open it!`);
 else if(c.t==='speak')task(`<span class="tl">🎤 SPEAK</span> Go to your friend and talk!`);
 else if(c.t==='boss'){c.on=true;c.fire=220;c.bw=0;say(N.boss);setTimeout(()=>S&&!c.done&&padAsk(c),1900)}}
function taskSeq(c){const sp=c.t==='spell';const hint=sp&&(ST(S.lv)<2||V.o==='wizard');task(`<span class="tl">${sp?'🔤 SPELL IT!':'🌉 BUILD THE BRIDGE!'}</span>${sp?pimg(c.w.img):''}<span class="${sp?'sl':''}">${sp?c.ans.map((z,i)=>i<c.n?z:(hint&&i===c.n)?`<u style="opacity:.4">${z}</u>`:'_').join(sp?' ':''):c.ans.map((z,i)=>i<c.n?esc(z):'__').join(' ')}</span>${spb(sp?c.w.w:c.s.t)}`)}
function hitBlock(c,b){b.dy=-16;if(b.z===c.ans[c.n]){b.used=true;c.n++;SW.sfx('coin');burst(b.x,b.y,'#ffd23f',7);if(c.t==='bridge'){const q=c.pk[c.n-1];S.L.p.push({x:q.x,y:GY,w:q.w,ox:q.x,oy:GY,plank:q.z,born:S.t})}taskSeq(c);
  if(c.n===c.ans.length){good();say(c.t==='spell'?c.w.w:c.s.t);{const k=c.t==='spell'?c.w:{w:c.s.t,vi:c.s.vi};if(k.vi)SW.toast(`✔ <b>${esc(k.w)}</b> = ${esc(k.vi)}`,3000)}chDone(c)}}else{SW.sfx('no');b.bad=30;if(c.t==='spell')miss(c.w.w,c.w.vi);wrong()}}
function stepAsk(c,first){const r=c.r[c.n];task(`<span class="tl">👂 LISTEN &amp; JUMP!</span><b>${c.show||(S.lv&3)===0?esc(r.w.w):'???'}</b>${spb(r.w.w)}<span>${c.n}/${c.r.length}</span>`);if(first)say(N.listenJ).then(ok=>{if(ok!==false&&S&&S.cur===c)say(r.w.w)});else say(r.w.w)}
function landFloat(p){const c=p.c;if(c.done||p.k!==c.n||p.sink)return;if(p.ok){p.good=true;c.n++;good();burst(p.x+p.w/2,p.y,'#ffd23f',8);c.show=false;c.r[p.k].pf.forEach(q=>{if(q!==p)q.gone=true});money(2,p.x+60,p.y-60);S.safeP=p;if(c.n===c.r.length){task('');chDone(c)}else setTimeout(()=>S&&S.cur===c&&stepAsk(c),500)}
 else{p.sink=1;S.miss++;SW.bad();SW.sfx('no');SW.sfx('splash');miss(c.r[c.n].w.w,c.r[c.n].w.vi);SW.toast(`That is <b>${esc(p.z.w)}</b> (${esc(p.z.vi)}). You need <b>${esc(c.r[c.n].w.w)}</b>!`,2600);c.show=true;setTimeout(()=>{p.sink=0;p.y=p.oy},2600)}}
function padAsk(c){let q;const n=c.pad.length;if(c.t==='boss'){q=anyQ(1);if(n<q.o.length){const bad=shuffle(q.o.map((_,i)=>i).filter(i=>i!==q.a)).slice(0,n-1);const L=shuffle([q.a,...bad]);q.a2=L.indexOf(q.a);q.o=L.map(i=>q.o[i]);q.a=q.a2}}else q=c.t==='form'?formQ(1):anyQ(1);
 trimQ(q);const st=S.h.pf&&S.h.pf.c===c&&S.t-(S.h.pf.dt||0)<4?S.h.pf.k:-1;if(st===q.a){const j=q.a?0:1;[q.o[j],q.o[st]]=[q.o[st],q.o[j]];q.a=j}c.pad.forEach(p=>{p.arm=0;p.dw=0});c.q=q;c.lock=60;task(`<span class="tl">${c.t==='boss'?'👑 '+S.W.bn.toUpperCase():CI[c.t][0]+' '+(c.n+1)+'/'+c.need}</span><span class="q">${q.q}</span>${spb(q.t)}`);say(q.t)}
function landPad(p){const c=p.c;if(!c.q||c.done||c.lock>0||p.dead||S.cur!==c)return;const o=c.q.o[p.k];if(!o||o.off)return;const q=c.q;
 if(p.k===q.a){c.q=null;p.flash=30;good();if(!q.bad)hit(q.k);const wy=[q.vi&&!q.vi.includes(' = ')?q.key+' = '+q.vi:q.vi,q.why].filter(Boolean).join(' · ');if(wy)SW.toast('✔ '+esc(wy),3000);if(q.sayKey)say(q.sayKey);burst(p.x+p.w/2,p.y,'#ffd23f',12);
  if(c.t==='boss'){S.h.at=22;const k=power();for(let i=0;i<k;i++)S.pr.push({me:1,x:S.h.x,y:S.h.y-80,tx:c.bx,ty:GY-130,c,l:0,dl:i*9});task(`<span class="tl">✔ ${esc(q.key)}</span>`);S.h.bounce=1}
  else{c.n++;money(2,p.x+70,p.y-60);if(c.n>=c.need)chDone(c);else{task(`<span class="chk">✔ ${esc(q.key)}</span>`);setTimeout(()=>S&&S.cur===c&&padAsk(c),2400)}}}
 else{p.dead=70;p.dw=0;o.off=1;q.bad=1;miss(q.k||q.key,q.kv);wrong();if(S)S.h.vy=-9}}
function taskFind(c){if(c.fam){task(`<span class="tl">🧩 WORD FAMILY</span><b>${esc(c.fam.r.toUpperCase())}</b><span>${c.want.map((z,i)=>c.got[i]?`<span class="chk">✔ ${esc(c.got[i].w)}</span>`:'▢').join(' ')}</span>${spb(c.fam.w.some(x=>x[0]===c.fam.r)?c.fam.r:c.want[0].w)}`);return}task(`<span class="tl">🔎 FIND!</span>${c.want.map(z=>{const g=c.got.includes(z);return`<span class="${g?'chk':''}">${g?'✔ ':''}${esc(z.w)}</span>`}).join(' · ')}${spb(c.want.filter(z=>!c.got.includes(z)).map(z=>z.w)[0]||N.thanks)}`);const b=$('#pcT [data-say]');if(b)b.onclick=async()=>{b.blur();for(const z of c.want.filter(z=>!c.got.includes(z)))if(await say(z.w)===false)break}}
function qCard(title,q,hp,cb){trimQ(q);S.qa=q.a;card(`<h3>${title}</h3>${hp?`<div class="pc-hp"><i style="width:${hp*100}%"></i></div>`:''}<div class="qq">${q.q}</div><p style="margin:.1em 0 .5em"><button class="pc-sp" data-say="${esc(q.t)}">🔊 Listen</button></p><div class="pc-rd"><i></i></div><div class="pc-ops wait">${q.o.map((o,i)=>`<button data-o="${i}" class="${o.off?'off':''}"><s>${'ABCD'[i]}</s>${o.img?pimg(o.img):esc(o.t)}</button>`).join('')}</div><div id="qW"></div>`);say(q.t);const OP=$('#pcK .pc-ops');setTimeout(()=>OP.classList.remove('wait'),window.__pc?0:2000);let dn=false;
 $$('#pcK [data-o]').forEach(b=>b.onclick=()=>{if(dn)return;dn=true;const ok=+b.dataset.o===q.a;b.classList.add(ok?'ok':'bad');if(!ok)$(`#pcK [data-o="${q.a}"]`).classList.add('ok');
  $('#qW').innerHTML=`<div class="pc-why">${ok?'✔':'✘ Answer:'} <b>${esc(q.key)}</b>${q.vi?(q.vi.includes(' = ')?'<br>📘 ':' = ')+esc(q.vi):''}${q.why?'<br>💡 '+esc(q.why):''}</div>`;if(ok){good();hit(q.k)}else miss(q.k||q.key,q.kv);if(q.sayKey)setTimeout(()=>S&&say(q.sayKey),ok?250:500);
  if(ok)setTimeout(()=>S&&cb(true),q.why?2600:1700);else{$('#qW').insertAdjacentHTML('beforeend','<div class="pc-row"><button class="pc-btn y" id="qN">Next ▶</button></div>');$('#qN').onclick=()=>S&&cb(false)}})}
function fight(e){const c=e.c;const go=()=>{if(!S||S.done)return;qCard(`⚔️ ${S.W.me} Answer correctly to hit the monster!`,anyQ(),e.hp/e.max,ok=>{if(ok){e.hp-=power();S.h.at=20;SW.sfx('hit');if(e.hp<=0){e.dead=true;close();burst(e.x,e.y-50,'#b48cf2',26);SW.confetti(12);money(5,e.x,e.y-90);chDone(c);say(N.lose);return}go()}
   else{if(V.w==='bow'&&!e.free){e.free=1;S.miss++;SW.bad();SW.toast('🏹 Your bow keeps you safe. No heart lost this time!',2000)}else wrong(true);if(S.done){close();return}go()}})};go()}
function openChest(e){const c=e.c;const s=ST(S.lv),need=s?3:2;const L=s<2?words(need,x=>PIC(x)&&/^[a-z ]+$/i.test(x.w)&&x.w.length<=(s?14:9)).map(w=>({h:pimg(w.img),t:w.w,a:[w.w],k:w.w,vi:w.vi,hint:!s||V.o==='wizard'})):Array.from({length:need},()=>{const z=fresh(forms(),x=>x.q);return{h:`${gap(z.q)} <span style="color:#e8453c">(${esc(z.r.toUpperCase())})</span>`,t:N.form,a:[z.a],k:z.a,vi:(z.w.find(x=>x[0]===z.a)||[])[2]||'',why:z.y,full:z.q.replace('___',z.a),hint:V.o==='wizard'}});
 let i=0;const go=()=>{const w=L[i];S.qa=w.k;card(`<h3>🗝️ ${w.full?'Type the right form of the word!':'Type the word to open the chest!'} (${i+1}/${need})</h3><div class="qq">${w.h}</div><p style="margin:.1em 0 .5em"><button class="pc-sp" data-say="${esc(w.t)}">🔊 Listen</button>${w.hint?` <span style="font-size:1.4rem;letter-spacing:.25em;opacity:.6">${esc(w.k).split('').map((z,k)=>k===0||z===' '?z:'_').join('')}</span>`:''}</p><input id="kI" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type here…"><div class="pc-row"><button class="pc-btn go" id="kO">Open ▶</button></div><div id="qW"></div>`);say(w.t);const I=$('#kI');setTimeout(()=>I.focus(),60);let bad=0,dn=false;
  const ok=()=>{if(dn||!I.value.trim())return;if(w.a.some(a=>SW.norm(I.value)===SW.norm(a))){dn=true;good();if(!bad)hit(w.k);say(w.full||w.k);$('#qW').innerHTML=`<div class="pc-why">✔ <b>${esc(w.full||w.k)}</b>${w.vi?`<br>📘 ${esc(w.k)} = ${esc(w.vi)}`:''}${w.why?'<br>💡 '+esc(w.why):''}</div>`;i++;if(i<need&&L[i])setTimeout(()=>S&&go(),w.full?2600:1500);else{e.open=true;e.wait=1e9;setTimeout(()=>{if(!S)return;close();for(let k=0;k<10;k++)S.L.e.push({t:'coin',x:e.x,y:e.y-90,vx:rnd(-5,5),vy:rnd(-13,-7),fly:1});chDone(c)},w.full?2200:1200)}}
   else{bad++;miss(w.k,w.vi);I.select();wrong();if(S.done){close();return}$('#qW').innerHTML=`<div class="pc-why">✘ Not right.${bad>=2?` Answer: <b>${esc(w.k)}</b>${w.vi?' = '+esc(w.vi):''}.${w.why?' 💡 '+esc(w.why):''} Now type it!`:w.full?' Which form does the sentence need? Try again!':' Listen again and have another try!'}</div>`}};$('#kO').onclick=ok;I.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter')ok()}};go()}
function talk(c){const n=c.npc;c.talk=true;let step=0,tries=0;const ws=words(1,PIC)[0],[st1,st2]=fresh(UD(S.lv).B,z=>z[0]),st={t:st1,vi:st2};
 const go=()=>{const rep=step===1;S.qa=rep?st.t:ws.w;card(`<h3>🎤 ${rep?'Listen and repeat the sentence!':'What’s this? Say the word!'}</h3><div class="qq">${rep?esc(st.t):pimg(ws.img)}</div><p style="margin:.1em 0 .5em"><button class="pc-sp" data-say="${esc(rep?st.t:N.what)}">🔊 Listen</button></p><div id="spH" style="text-align:left"></div><div id="qW"></div>`);say(rep?st.t:N.what);
  SW.speak($('#spH'),{hint:rep?esc(st.t.split(' ').map((z,i)=>i%2?z[0]+'_'.repeat(Math.max(1,z.replace(/[.,?!]/g,'').length-1)):z).join(' ')):`It's … ${esc(ws.w[0])}${'_'.repeat(ws.w.length-1)}`}).then(t=>{if(!S)return;const ok=rep?SW.sim(t,st.t)>=.7:SW.has(t,ws.w);if(ok)good();else{tries++;SW.bad();SW.sfx('no')}
   const nx=ok||tries>=2;$('#qW').innerHTML=`<div class="pc-why">${ok?'✔ Great job! ':nx?'Answer: ':'Almost! Say it again! '}${nx?`<b>${esc(rep?st.t:ws.w)}</b> = ${esc(rep?st.vi:ws.vi||'')}`:''}</div><div class="pc-row"><button class="pc-btn y" id="qN">${nx?'Next ▶':'↺ Say it again'}</button></div>`;if(ok)money(4,n.x,GY-200);if(nx&&!ok)say(rep?st.t:ws.w);
   $('#qN').onclick=()=>{if(!S)return;if(nx){tries=0;step++;if(step>1){close();say(N.thanks);chDone(c)}else go()}else go()}})};go()}
function bossHit(c,x,y){c.hp--;c.shake=16;burst(x,y,'#ffd23f',10);SW.sfx('hit');if(c.hp<=0&&!c.done){S.pr=[];c.bdead=1;task('');say(N.lose);money(15,c.bx,GY-260);for(let k=0;k<14;k++)S.L.e.push({t:'coin',x:c.bx,y:GY-150,vx:rnd(-8,6),vy:rnd(-14,-7),fly:1});chDone(c);S.L.e.push({t:S.w===5?'prin':'gem',x:c.bx+10,y:GY})}else if(!S.pr.some(p=>p.me)&&!c.q)setTimeout(()=>S&&!c.done&&!c.q&&S.cur===c&&padAsk(c),1100)}

/* ================= VẬT LÝ ================= */
function loop(t){if(!S)return;const dt=Math.min(2.2,(t-(S.last||t))/16.67)||0;S.last=t;S.t+=dt;if(!S.pause){let r=dt;while(r>0&&S&&!S.pause){const d=Math.min(1,r);step(d);r-=d}}if(!S)return;draw();S.raf=requestAnimationFrame(loop)}
const gAt=(x,m)=>S.L.g.find(g=>x>g.x+(m||0)&&x<g.x+g.w-(m||0));
function step(dt){const h=S.h,k=S.K,L=S.L;if(S.done){k.l=k.r=false}
 const sp=(V.o==='ninja'?6.6:5.3);const tx=(k.r?sp:0)-(k.l?sp:0);h.vx+=(tx-h.vx)*Math.min(1,.28*dt);if(Math.abs(tx)>0)h.f=Math.sign(tx);
 if(h.on)h.co=7;else h.co=Math.max(0,(h.co||0)-dt);S.jb=Math.max(0,(S.jb||0)-dt);
 if(S.jb>0&&h.co>0&&!S.done){h.vy=V.gear.boots?-20.6:-18.6;h.on=false;h.co=0;S.jb=0;SW.sfx('jump')}
 if(!k.j&&h.vy<-7&&!h.sup)h.vy+=.9*dt;h.vy=Math.min(17,h.vy+.8*dt);if(h.vy>=0)h.sup=0;
 const ox=h.x,oy=h.y;h.x+=h.vx*dt;h.y+=h.vy*dt;h.x=Math.max(30,Math.min(L.W-60,h.x));
 /* cổng + thùng gỗ + mép đất */
 for(const c of L.ch){if(!c.done&&c.gx!=null&&ox<=c.gx-24&&h.x>c.gx-24)h.x=c.gx-24;if(c.t==='boss'&&c.on&&!c.done&&h.x<c.ax-60)h.x=c.ax-60}
 for(const e of L.e){if(e.t!=='crate'||e.dead)continue;if(Math.abs(h.x-e.x)<60&&h.y>e.y-70+4&&h.y-120<e.y){if(V.w==='hammer'){e.dead=true;h.at=18;burst(e.x,e.y-36,'#d99a50',14);SW.sfx('hit');money(4,e.x,e.y-90);continue}if(oy<=e.y-70+6&&h.vy>=0){h.y=e.y-71}else h.x=e.x+(ox<e.x?-60:60)}}
 for(const g of L.g){if(oy>GY+12&&h.y>GY+12&&h.x>g.x-20&&h.x<g.x+g.w+20)h.x=ox<g.x+g.w/2?g.x-20:g.x+g.w+20}
 /* bục di động */
 for(const p of L.p){if(p.mv){const px=p.x;p.x+=p.sp*p.d*dt;if(p.x<p.x1){p.x=p.x1;p.d=1}if(p.x>p.x2){p.x=p.x2;p.d=-1}p.dx=p.x-px}if(p.sink){p.sink+=dt;p.y=p.oy+Math.min(260,p.sink*5)}if(p.dead>0)p.dead-=dt;if(p.flash>0)p.flash-=dt}
 const was=h.on;h.on=false;
 if(h.vy>=0){const g=L.g.find(g=>h.x>g.x-18&&h.x<g.x+g.w+18);if(g&&oy<=GY+12&&h.y>=GY){h.y=GY;h.vy=0;h.on=true}
  for(const e of L.e)if(e.t==='crate'&&!e.dead&&Math.abs(h.x-e.x)<56&&oy<=e.y-70+8&&h.y>=e.y-71){h.y=e.y-71;h.vy=0;h.on=true}
  if(!h.on)for(const p of L.p){if(p.gone||p.dead>0)continue;if(p.sink>6)continue;if(h.x>p.x-14&&h.x<p.x+p.w+14&&oy<=p.y+10&&h.y>=p.y){h.y=p.y;const v=h.vy;h.vy=0;h.on=true;if(p.mv)h.x+=p.dx||0;h.pf=p;if(p.fl&&!p.good)landFloat(p);if(p.pad){if(S.t-(p.dt||0)>4){p.dw=0;p.arm=1}p.dt=S.t;if(p.arm&&Math.abs(h.vx)<1.6)p.dw=(p.dw||0)+dt;if(p.dw>20){p.dw=0;landPad(p)}}if(!h.on||h.vy<0)h.on=false;break}}}
 else{/* đội khối chữ */const c=S.cur;if(c&&c.blk){let best=null,bd=1e9;for(const b of c.blk){if(b.used)continue;const top=h.y-126,bt=b.y+b.h/2;if(oy-126>=bt-3&&top<=bt&&Math.abs(h.x-b.x)<b.w/2+26){const d=Math.abs(h.x-b.x);if(d<bd){bd=d;best=b}}}if(best){h.y=best.y+best.h/2+127;h.vy=2;hitBlock(c,best);if(!S||S.done)return}}}
 if(h.on&&!was&&h.vy===0)h.sq=8;if(h.sq>0)h.sq-=dt;if(h.at>0)h.at-=dt;if(h.inv>0)h.inv-=dt;h.run+=Math.abs(h.vx)*dt;
 if(h.on&&h.y===GY&&gAt(h.x,90)&&!S.safeLock){S.safe=h.x;S.safeP=null}
 if(h.y>790){fall();return}
 /* vào vùng thử thách */
 const c=L.ch.find(c=>!c.done);if(c&&!c.seen&&h.x>c.x0+(c.t==='boss'?90:20))enter(c);if(!S||S.pause)return;
 if(c&&c.lock>0)c.lock-=dt;if(c&&c.blk)c.blk.forEach(b=>{b.dy*=.86;if(b.bad>0)b.bad-=dt});
 if(c&&c.npc&&c.seen&&!c.talk&&h.on&&Math.abs(h.x-c.npc.x)<95){if(c.t==='speak'){talk(c);return}else if(c.got.length===c.want.length){c.talk=true;good();say(N.thanks);SW.toast('✔ '+c.want.map(z=>`<b>${esc(z.w)}</b> = ${esc(z.vi)}`).join(' · '),4200);chDone(c)}else if(!c.nag||S.t-c.nag>220){c.nag=S.t;SW.toast(c.fam?`You need ${c.want.length-c.got.length} more from the family of <b>${esc(c.fam.r)}</b>!`:`Still missing: <b>${c.want.filter(z=>!c.got.includes(z)).map(z=>esc(z.w)).join(', ')}</b>`,2000)}}
 items(dt);if(!S||S.pause)return;if(c&&c.t==='boss'&&c.on&&!c.done)boss(c,dt);if(!S||S.pause)return;shots(dt);if(!S)return;
 pet(dt);S.fx=S.fx.filter(f=>{f.l-=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=.5*dt}else f.y-=1.1*dt;return f.l>0});
 let t=h.x-S.VW*(h.f>0?.38:.46);if(c&&c.t==='boss'&&c.on)t=(c.ax+c.gx)/2-S.VW/2;t=Math.max(0,Math.min(L.W-S.VW,t));S.cam+=(t-S.cam)*Math.min(1,.09*dt)}
function fall(){const h=S.h;SW.sfx('splash');const free=V.o==='superhero'||S.peng;if(V.o==='superhero')SW.toast('🦸 Superheroes can fly! No heart lost.');else if(S.peng){S.peng=false;SW.toast('🐧 Your penguin saved you! No heart lost.')}
 const p=S.safeP;if(p&&!p.gone&&p.good){h.x=p.x+p.w/2;h.y=p.y-60}else{h.x=S.safe||60;h.y=GY-120}h.vx=h.vy=0;S.K={};if(!free)hurt();else h.inv=90;if(S&&S.cur&&S.cur.t==='steps'&&!S.done)setTimeout(()=>S&&S.cur&&S.cur.t==='steps'&&stepAsk(S.cur),900)}
function items(dt){const h=S.h,L=S.L;const mg=V.p==='dragon'?300:V.p==='dog'?0:0;const cy=h.y-65;
 for(const e of L.e){if(e.dead)continue;const dx=e.x-h.x,dy=e.y-cy;
  if(e.t==='coin'){if(e.fly){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=.6*dt;if(e.y>GY-24){e.y=GY-24;e.vy*=-.4;e.vx*=.8;e.age=(e.age||0)+dt}e.life=(e.life||0)+dt;if(e.life>50){e.x+=-dx*.12*dt;e.y+=-dy*.12*dt}}
   if(mg&&Math.hypot(dx,dy)<mg){e.x-=dx*.11*dt;e.y-=dy*.11*dt}
   if(Math.abs(dx)<44&&Math.abs(dy)<82&&(!e.fly||e.life>14)){e.dead=true;SW.sfx('coin');money(1)}}
  else if(e.t==='heart'){if(Math.abs(dx)<50&&Math.abs(dy)<90){e.dead=true;S.hearts=Math.min(S.max+1,S.hearts+1);S.max=Math.max(S.max,S.hearts);SW.sfx('ding');hud()}}
  else if(e.t==='bounce'){if(Math.abs(dx)<60&&h.vy>=0&&h.y>GY-80&&h.y<GY+4&&!h.sup){if(h.y<GY-6||h.vy>3||Math.abs(dx)<30){h.y=GY-82;h.vy=-23;h.sup=1;h.on=false;e.sq=12;SW.sfx('boing')}}if(e.sq>0)e.sq-=dt}
  else if(e.t==='item'){if(e.c.seen&&!e.c.done&&Math.abs(dx)<48&&Math.abs(dy)<84&&!(e.wait>S.t)){const c=e.c;if(c.want.includes(e.z)){e.dead=true;c.got.push(e.z);good();say(e.z.w);burst(e.x,e.y,'#ffd23f',10);taskFind(c);if(c.got.length===c.want.length)SW.toast('You found them all! Take them to your friend 👉',2200)}else{e.wait=S.t+150;miss(e.z.w,e.z.vi);SW.toast(c.fam?`<b>${esc(e.z.w)}</b> is not in this family!`:`That is <b>${esc(e.z.w)}</b>. It's not on the list!`,2100);wrong();if(!S)return}}}
  else if(e.t==='mon'){e.x+=e.d*(1.1+ST(S.lv)*.15)*dt/Math.max(.7,SW.st.gs);if(e.x<e.x1){e.x=e.x1;e.d=1}if(e.x>e.x2){e.x=e.x2;e.d=-1}if(e.c.seen&&Math.abs(dx)<(V.w==='bow'?190:78)&&h.y>GY-170&&h.inv<=0){h.f=Math.sign(dx)||1;fight(e);return}}
  else if(e.t==='chest'){if(!e.open&&e.c.seen&&Math.abs(dx)<84&&h.on){openChest(e);return}}
  else if(e.t==='gem'){if(Math.abs(dx)<60&&h.y>GY-140){e.dead=true;SW.sfx('ding');burst(e.x,e.y-60,S.W.gem,20);SW.toast('🔋 You got a power core!',1800);say(N.gem)}}
  else if(e.t==='prin'){if(!e.sd&&Math.abs(dx)<230){e.sd=1;say(N.free)}}
  else if(e.t==='exit'){if(L.ch.every(c=>c.done)&&Math.abs(dx)<46&&h.on){win();return}}}}
function boss(c,dt){c.bw+=dt;if(c.shake>0)c.shake-=dt;const gs=SW.st.gs||1;c.fire-=dt;if(c.fire<=0){c.fire=(330-(S.w===5?50:0))*gs;S.pr.push({x:c.bx-90,y:GY-34,vx:-4.4/Math.sqrt(gs),l:0});SW.sfx('whoosh')}
 if(Math.abs(S.h.x-c.bx)<120&&S.h.inv<=0){S.h.vx=-14;S.h.vy=-9;hurt()}}
function shots(dt){const h=S.h;S.pr=S.pr.filter(p=>{if(p.dl>0){p.dl-=dt;return true}p.l+=dt;if(p.me){const k=Math.min(1,p.l/26);p.cx=p.x+(p.tx-p.x)*k;p.cy=p.y+(p.ty-p.y)*k-Math.sin(k*Math.PI)*90;if(k>=1){p.gone=1;setTimeout(()=>S&&bossHit(p.c,p.tx,p.ty),0);return false}return true}
  p.x+=p.vx*dt;if(Math.abs(p.x-h.x)<44&&h.y>GY-52&&h.inv<=0){hurt();h.vy=-8;return false}return p.x>S.cam-80})}
function pet(dt){if(!V.p)return;const h=S.h,q=S.pet;const fly=V.p==='parrot'||V.p==='dragon';let tx=h.x-h.f*82,ty=h.on?h.y:q.y;if(fly)ty=h.y-60;
 if(V.p==='dog'){let b=null,bd=380;for(const e of S.L.e)if(e.t==='coin'&&!e.dead){const d=Math.hypot(e.x-h.x,e.y-(h.y-60));if(d<bd&&e.x>h.x-300){bd=d;b=e}}if(b){tx=b.x;ty=Math.min(GY,b.y+36);if(Math.hypot(b.x-q.x,b.y+36-q.y)<44){b.dead=true;SW.sfx('coin');money(1,b.x,b.y-30)}}}
 const dx=tx-q.x;q.x+=dx*Math.min(1,(V.p==='dog'?.13:.09)*dt);q.y+=(ty-q.y)*Math.min(1,.16*dt);if(Math.abs(dx)>6)q.f=Math.sign(dx);q.m=Math.abs(dx)>14;if(Math.abs(h.x-q.x)>900){q.x=h.x-80;q.y=h.y}}

/* ================= VẼ ================= */
const GP=new Map();
function drawGround(g,s){const W=S.W,x=s.x,w=s.w;g.fillStyle=W.dirt;g.fillRect(x,GY+4,w,H-GY+20);g.strokeStyle=K;g.lineWidth=4;g.lineJoin='round';const a=Math.max(x,S.cam-60),b=Math.min(x+w,S.cam+S.VW+60);
 if(W.stone){g.globalAlpha=.3;g.lineWidth=2.6;g.beginPath();for(let j=0;j<3;j++){const y=GY+14+j*40;g.moveTo(a,y);g.lineTo(b,y);for(let i=Math.floor(a/90);i<b/90;i++){const xx=i*90+(j%2?45:0);if(xx>x&&xx<x+w){g.moveTo(xx,y);g.lineTo(xx,y+40)}}}g.stroke();g.globalAlpha=1}
 else{g.fillStyle='rgba(0,0,0,.13)';for(let i=Math.floor(a/130);i<b/130;i++){const q=Math.abs(Math.sin(i*12.9)*43758)%1,xx=i*130+q*70;if(xx>x+20&&xx<x+w-20){g.beginPath();g.ellipse(xx,GY+58+q*36,8+q*7,6+q*3,0,0,7);g.fill()}}}
 g.lineWidth=4;g.beginPath();g.moveTo(x,GY+10);g.lineTo(x,H+30);g.moveTo(x+w,GY+10);g.lineTo(x+w,H+30);g.stroke();
 g.fillStyle=W.top;g.beginPath();if(W.stone)g.roundRect(x-6,GY-7,w+12,20,7);else{const n=Math.max(1,Math.round(w/46)),st=w/n;g.moveTo(x-6,GY+16);g.quadraticCurveTo(x-6,GY-6,x+10,GY-6);g.lineTo(x+w-10,GY-6);g.quadraticCurveTo(x+w+6,GY-6,x+w+6,GY+16);for(let i=n;i>0;i--)g.quadraticCurveTo(x+(i-.5)*st,GY+(i%2?42:30),x+(i-1)*st-(i===1?6:0),GY+16);g.closePath()}g.fill();g.stroke();
 g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x+12,GY+1);g.lineTo(x+w-14,GY+1);g.stroke()}
const txt=(g,s,x,y,sz,f,o)=>{g.font=`800 ${sz}px 'Baloo 2','Nunito',sans-serif`;g.textAlign='center';g.textBaseline='middle';if(o){g.lineJoin='round';g.lineWidth=o;g.strokeStyle=K;g.strokeText(s,x,y+sz*.08)}g.fillStyle=f||K;g.fillText(s,x,y+sz*.08)};
const box=(g,x,y,w,h,f,r,lw)=>{g.fillStyle=f;g.strokeStyle=K;g.lineWidth=lw||4;g.beginPath();g.roundRect(x,y,w,h,r||10);g.fill();g.stroke()};
const shd=(g,x,y,w)=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y+3,w,w*.16,0,0,7);g.fill()};
function label(g,o,x,y,s){if(o.img){box(g,x-s*.62,y-s*.62,s*1.24,s*1.24,'#fff',16);dpic(g,o.img,x,y,s*.96)}else{let z=o.t.length>12?21:o.t.length>7?27:38;g.font=`800 ${z}px 'Baloo 2'`;const w=Math.max(70,g.measureText(o.t).width+30);box(g,x-w/2,y-27,w,54,'#fff',18);txt(g,o.t,x,y,z)}}
function draw(){const cv=$('#pcv');if(!cv||!S||!S.sc)return;const g=cv.getContext('2d'),sc=S.sc,VW=S.VW,W=S.W,L=S.L,h=S.h,w=S.w,t=S.t;let cx=S.cam;
 g.setTransform(sc,0,0,sc,0,0);const b0=SPR.get('bg0'+w);if(b0&&b0.c){const k=Math.max(1,VW/1200);g.drawImage(b0.c,0,0,1200*k,700*k)}
 const st=S.lv&3;if(st>1){g.fillStyle=st===2?'rgba(255,150,70,.16)':'rgba(50,20,110,.22)';g.fillRect(0,0,VW,H)}
 [['bg1'+w,.25],['bg2'+w,.55]].forEach(([k,r])=>{const s=SPR.get(k);if(!s||!s.c)return;let o=-((cx*r)%1500);for(;o<VW;o+=1500)g.drawImage(s.c,o,0,1500.5,700)});
 g.translate(-cx,0);const vis=(x,m)=>x>cx-(m||160)&&x<cx+VW+(m||160);
 /* nước dưới hố */
 g.fillStyle=W.pool;g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.moveTo(cx-20,H+20);for(let x=Math.floor((cx-20)/40)*40;x<cx+VW+60;x+=40){g.lineTo(x,646);g.quadraticCurveTo(x+20,646-9*(1+.4*Math.sin(t/20+x)),x+40,646)}g.lineTo(cx+VW+60,H+20);g.closePath();g.fill();g.stroke();
 
 L.g.forEach(s=>{if(s.x<cx+VW+50&&s.x+s.w>cx-50)drawGround(g,s)});
 /* cổng, cửa ra */
 L.ch.forEach(c=>{if(c.gx!=null&&vis(c.gx)){c.gy=(c.gy||0)+((c.done?1:0)-(c.gy||0))*.06;if(c.gy<.97)dr(g,'gate'+w,c.gx,GY+(c.gy)*330,{a:1-c.gy*.6})}});
 L.e.forEach(e=>{if(e.t==='exit'&&vis(e.x,260)){dr(g,'exit'+w,e.x,GY,{});txt(g,'EXIT',e.x,GY-190-Math.sin(t/16)*5,34,'#ffd23f',9)}});
 /* bục */
 L.p.forEach(p=>{if(p.gone||!vis(p.x+p.w/2,300))return;if(p.fl){const c=p.c,m=p.x+p.w/2;const bob=p.sink?0:Math.sin(t/22+p.x)*2;g.globalAlpha=p.sink?Math.max(0,1-p.sink/30):1;g.fillStyle=p.good?'#5fcf72':p.col;g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.roundRect(p.x,p.y+bob,p.w,24,12);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.roundRect(p.x+12,p.y+5+bob,p.w-24,6,3);g.fill();
    if(!p.good&&c.txt)label(g,{t:p.z.w},m,p.y+58+bob);else if(!p.good){box(g,m-42,p.y+30+bob,84,84,'#fff',14);dpic(g,p.z.img,m,p.y+72+bob,66)}else txt(g,p.z.w,m,p.y+48,25,'#fff',7);g.globalAlpha=1}
  else if(p.plank){const k=Math.min(1,(t-p.born)/14);box(g,p.x,p.y-2-(1-k)*200,p.w,40,'#d99a50',8);txt(g,p.plank,p.x+p.w/2,p.y+18-(1-k)*200,27)}
  else{dr(g,p.sk,p.x,p.y+4,{a:p.dead>0?.35:1});if(p.pad){const c=p.c,m=p.x+p.w/2;g.fillStyle=p.flash>0?'#ffe58a':p.col;g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.ellipse(m,p.y+3,58,12,0,0,7);g.fill();g.stroke();if(p.dw>0&&S.t-p.dt<4){g.fillStyle='#fff';g.beginPath();g.ellipse(m,p.y+3,54*Math.min(1,p.dw/20),9,0,0,7);g.fill()}const o=c.q&&c.q.o[p.k];if(o&&!o.off&&S.cur===c)label(g,o,m,p.y-(h.pf===p&&h.on?168:58)-Math.sin(t/18+p.k)*3,74)}}});
 /* khối chữ */
 const c=S.cur;L.ch.forEach(c=>{if(!c.blk||c.done||!vis((c.blk[0].x+c.blk[c.blk.length-1].x)/2,900))return;c.blk.forEach(b=>{if(b.used)return;const y=b.y+b.dy;box(g,b.x-b.w/2,y-b.h/2,b.w,b.h,b.bad>0?'#ff9b9b':c.t==='spell'?'#ffd23f':'#f2c078',12,4.5);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(b.x-b.w/2+12,y-b.h/2+9);g.lineTo(b.x-b.w/2+34,y-b.h/2+9);g.stroke();txt(g,b.z,b.x,y+1,c.t==='spell'?46:27)})});
 /* vật */
 L.e.forEach(e=>{if(e.dead||!vis(e.x,320))return;const bob=Math.sin(t/17+e.x)*4;
  if(e.t==='coin')dr(g,'coin',e.x,e.y+(e.fly?0:bob),{sx:e.fly?1:Math.max(.25,Math.abs(Math.cos(t/26+e.x/200)))});
  else if(e.t==='heart')dr(g,'heart',e.x,e.y+bob);else if(e.t==='bounce')dr(g,'bounce',e.x,GY,{sy:e.sq>0?.7+.3*(1-e.sq/12):1});else if(e.t==='crate')dr(g,'crate',e.x,GY);
  else if(e.t==='chest'){dr(g,'chest'+(e.open?1:0),e.x,GY);if(!e.open)dr(g,'key',e.x,GY-190+bob,{k:.9})}
  else if(e.t==='item'){if(!e.c.done){if(e.z.txt)label(g,{t:e.z.w},e.x,e.y+bob);else{box(g,e.x-41,e.y-41+bob,82,82,'#fff',18);dpic(g,e.z.img,e.x,e.y+bob,66)}}}
  else if(e.t==='mon'){const hy=GY-({bot:166,trash:172,tv:172,vac:124}[W.mon]||146);dr(g,'mon'+w,e.x,GY-Math.abs(Math.sin(t/11))*7,{f:e.d<0});box(g,e.x-34,hy,68,13,'#fff',7,3);g.fillStyle='#ff4d6a';g.fillRect(e.x-31,hy+3,62*Math.max(0,e.hp/e.max),7)}
  else if(e.t==='gem')dr(g,'gem'+w,e.x,GY-70+bob*2);else if(e.t==='prin'){shd(g,e.x,GY,46);dr(g,'prin',e.x,GY-Math.abs(Math.sin(t/9))*12,{f:true})}});
 L.ch.forEach(c=>{if(c.npc&&vis(c.npc.x,250)){dr(g,'npc'+c.npc.k,c.npc.x,GY,{});if(c.seen&&!c.done)txt(g,c.t==='speak'?'🎤':c.got.length===c.want.length?'💛':'❓',c.npc.x,GY-205-Math.abs(Math.sin(t/14))*8,38)}
  if(c.t==='boss'&&!c.bdead&&vis(c.bx,420)){const sx=c.shake>0?Math.sin(t*2)*9:0;dr(g,'boss'+w,c.bx+sx,GY-Math.abs(Math.sin(t/20))*6,{});if(c.on){box(g,c.bx-130,212,260,28,'#fff',14,4.5);g.fillStyle='#ff4d6a';g.beginPath();g.roundRect(c.bx-124,218,248*Math.max(0,c.hp/c.max),16,8);g.fill();txt(g,W.bn,c.bx,190,30,'#fff',8)}}});
 /* thú cưng + nhân vật */
 if(V.p){const q=S.pet,fly=V.p==='parrot'||V.p==='dragon';if(!fly)shd(g,q.x,q.y,26);dr(g,'pet'+V.p,q.x,q.y+(fly?Math.sin(t/10)*8:-Math.abs(Math.sin(t/7))*(q.m?12:2)),{f:V.p==='dragon'?q.f>0:q.f<0})}
 if(h.on)shd(g,h.x,h.y,42);
 if(!(h.inv>0&&Math.floor(t/5)%2)){const fr=h.inv>60?'hu':h.at>0?'at':!h.on?'ju':Math.abs(h.vx)>.6?(Math.floor(h.run/34)%2?'r1':'r2'):'st';const br=fr==='st'?1+Math.sin(t/22)*.008:1;const sq=h.sq>0?1-h.sq*.012:br;dr(g,HK+fr,h.x,h.y-(fr==='r1'?5:0),{f:h.f<0,sy:sq,sx:2-sq,r:fr==='ju'?h.f*.06:0})}
 /* đạn */
 S.pr.forEach(p=>{if(p.dl>0)return;if(p.me){g.save();g.translate(p.cx,p.cy);g.rotate(t/5);g.fillStyle=V.w==='fire'?'#ff8a2b':V.w==='wand'?'#b48cf2':'#ffd23f';g.strokeStyle=K;g.lineWidth=4;g.beginPath();for(let i=0;i<10;i++){const r=i%2?11:26,a=i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();g.restore()}
  else{g.save();g.translate(p.x,p.y);g.rotate(-t/7);g.fillStyle=['#7be0ff','#ffd23f','#ff9b54','#e9f4ff','#7bbf4a','#b48cf2'][w];g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.arc(0,0,27,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-9,-9,7,0,7);g.fill();g.beginPath();g.arc(9,8,4,0,7);g.fill();g.restore()}});
 S.fx.forEach(f=>{g.globalAlpha=Math.min(1,f.l/18);if(f.t==='txt')txt(g,f.s,f.x,f.y,34,'#ffd23f',8);else{g.fillStyle=f.c;g.strokeStyle=K;g.lineWidth=2.4;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();g.stroke()}});g.globalAlpha=1;
}

/* ================= BẢN ĐỒ HÀNH TRÌNH ================= */
const store=(x,y,c,t,ic,id)=>`<g data-shop="${id}" transform="translate(${x} ${y}) scale(.86)">${P('M-70 70 V-8 H70 V70Z','#fff3df')+P('M-82 -8 L-62 -58 H62 L82 -8Z',c)+P('M-50 -56 L-58 -8 M-18 -56 L-20 -8 M18 -56 L20 -8 M50 -56 L58 -8',undefined,3,'opacity=".35"')+P('M-20 70 V20 H20 V70Z','#a8643a')+CS.EM(-44,50,ic,30)+CS.EM(46,50,ic,30)+R(-74,-98,148,40,'#fff',12)+TT(0,-69,t,24)}</g>`;
function mapSvg(){const I=CS.ISL,cw=Math.min(5,(V.last||0)>>2);const d='M170 520 Q300 620 430 560 Q560 480 690 520 Q880 540 930 405 Q900 270 660 290 Q480 220 300 280';
 const EM=CS.EM,O=G6W.deco,deco=[O.camera(118,522,.5)+O.screen(150,436,84,60,'🐬','#7be0ff')+P('M192 496 V518',undefined,6)+EM(236,522,'🎬',30),O.goal(400,560,.62)+EM(486,556,'🏆',44)+EM(448,582,'⚽',24),O.eiffel(640,520,.32)+O.bigBen(706,520,.34)+O.bus(754,530,.36),O.dome(900,404,.5,'#c9d6ff')+O.ufoH(988,408,.42)+O.rocket(934,330,.34,18),O.wind(606,290,.46,20)+A.tree(664,292,.5)+O.bin(706,296,.4,'#3567c9','♻')+O.bin(740,296,.4,'#ffb02e','♻'),O.gear(232,214,34,'#8f7fe0')+O.gear(372,206,26,'#6f5fc0')+`<g transform="translate(300 292) scale(.62)">${G6W.B.glitch()}</g><g transform="translate(412 288) scale(.5)">${FIG.bit('sad')}</g>`+P('M386 292 V206 M400 292 V206 M424 292 V206 M438 292 V206 M380 206 H444',undefined,4)];
 const tag=[[170,612],[432,652],[694,612],[900,496],[668,382],[296,404]];const at=[[162,526],[424,574],[694,532],[950,424],[655,304],[300,300]][cw];
 const isl=i=>{const s=[0,1,2,3].reduce((a,k)=>a+(V.st[i*4+k]||0),0),lk=!unlocked(i*4);return`<g data-w="${i}" ${lk?'style="opacity:.62"':''}>${CS.isl([I[i][0],I[i][1],WD[i].top,WD[i].dirt],i===5?1.35:1)}${deco[i]}</g>`};
 const tg=i=>{const s=[0,1,2,3].reduce((a,k)=>a+(V.st[i*4+k]||0),0),lk=!unlocked(i*4);const[x,y]=tag[i];return`<g data-w="${i}">${CS.pinTag(x,y,WD[i].u,WD[i].n)}<g transform="translate(${x} ${y-15})">${R(-52,-15,104,30,lk?'#eee7dc':'#ffe58a',15,3.4)}${lk?CS.EM(0,9,'🔒',20):TT(0,8,'★ '+s+'/12',21)}</g>${V.gems[i]?CS.gemS(x+72,y-14,.7,WD[i].gem):''}</g>`};
 return`<svg class="m" viewBox="0 0 1200 700">${CS.bg('#8edbff','#fff1da')+A.cloud(90,190,.8)+A.cloud(520,140,.55)+A.cloud(1010,250,.6)+A.cloud(960,640,.8)+A.cloud(60,650,.9)+A.cloud(560,680,.7)+CS.TX(600,72,'ROBO RESCUE',64,'#ffd23f',13)}
  <path d="${d}" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffe9b8" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d99a50" stroke-width="5" stroke-dasharray="3 20" stroke-linecap="round"/>
  ${[5,4,3,0,1,2].map(isl).join('')}<g transform="translate(${at[0]} ${at[1]})">${V.p?`<g transform="translate(-62 0) scale(.62)">${petS[V.p](1)}</g>`:''}${heroSvg(104,'','down','side',{wr:14})}</g>${[0,1,2,3,4,5].map(tg).join('')}
  ${store(1110,186,'#ff6b5a','WEAPONS','🗡️','weapon')+store(1110,396,'#5fcf72','PETS','🐾','pet')+store(1110,618,'#b48cf2','OUTFITS','👗','outfit')}
  ${R(20,18,172,54,'#fff',27,4.5)+CS.coin(52,45,16)+TT(76,55,Math.round(V.coins)+(V.coins===1?' coin':' coins'),27,K,'start')}</svg>`}
function intro(){load();stop();SW.endCur();SW.stop();SW.close();SW.css('pc-css',css);if(window.SW_BGM){SW_BGM.GAME.robo=LV.map((_,i)=>(i&3)===3?'action':WD[i>>2].mus);SW_BGM.play(WD[Math.min(5,(V.last||0)>>2)].mus)}
 $('#world').hidden=true;const g=$('#game');g.hidden=false;document.body.dataset.scr='game';
 const nx=Math.min(23,V.last||0);g.innerHTML=`<div class="pc-map">${mapSvg()}</div><div class="pc-foot"><button class="pb" id="iB">← All lessons</button><button class="pb go" id="iN">▶ ${V.st[nx]||nx?'Continue':'Start'}: Unit ${WD[nx>>2].u} · Level ${(nx&3)+1}</button><span class="note">Each island is one unit. Click an island to choose a level, or click a store to go shopping.</span><span style="flex:1"></span><button class="pb sm" id="iO">${V.open?'🔓 All levels are open':'🔑 Teacher: open all levels'}</button><button class="pb sm" id="iR">↺ Start again</button></div>`;
 $('#iB').onclick=()=>{const h=$('.pu-dock [data-home]');location.href='../../../index.html'};$('#iN').onclick=()=>go(nx);
 $('.pc-map').onclick=e=>{const w=e.target.closest('[data-w]'),s=e.target.closest('[data-shop]');SW.sfx('tap');if(s)shop(s.dataset.shop);else if(w)stages(+w.dataset.w)};
 $('#iO').onclick=()=>{const b=SW.modal(`<div class="mh"><h3>🔑 Open all 24 levels</h3><button class="pb sm" data-close>✕</button></div><p>For teachers: type the teacher password to open (or lock) all levels.</p><input id="gP" type="password" inputmode="numeric" style="font:inherit;font-size:1.3rem;border:4px solid #1f1a17;border-radius:14px;padding:.2em .6em"> <button class="pc-btn go" id="gO">OK</button>`,'pcbox');const f=()=>{if(SW.hsh('pc'+$('#gP',b).value.trim())===GPW){V.open=V.open?0:1;save();SW.close();intro()}else{SW.sfx('no');SW.toast('Wrong password')}};$('#gO',b).onclick=f;$('#gP',b).onkeydown=e=>{if(e.key==='Enter')f()}};
 $('#iR').onclick=()=>{const b=SW.modal(`<div class="mh"><h3>↺ Start again?</h3></div><p>All your coins, items, pets and stars will be deleted.</p><div class="pc-row"><button class="pc-btn" data-close>Keep playing</button><button class="pc-btn y" id="rY">Delete and start again</button></div>`,'pcbox');$('#rY',b).onclick=()=>{V=DEF();save();LS.set(KP+'done-robo',{});SW.close();intro()}}}
const GPW=SW.hsh('pc2026');
function go(lv){if(!unlocked(lv)){SW.sfx('no');SW.toast('🔒 Finish Level '+(lv&3)+' first!');return}SW.close();SW.play('robo',lv)}
function stages(w){const W=WD[w];const b=SW.modal(`<div class="mh"><h3>Unit ${W.u} · ${G6[W.u].t}</h3><button class="pb sm" data-close>✕</button></div><div class="pc-st">${[0,1,2,3].map(k=>{const l=w*4+k,ok=unlocked(l),s=V.st[l]||0;return`<button data-l="${l}" class="${ok?'':'lk'}"><b>${ok?'':'🔒 '}LEVEL ${k+1}${k===3?' · 👑 '+W.bn:''}</b><span class="s">${'★'.repeat(s)}${'☆'.repeat(3-s)}</span><br><small>${plan(l).map(c=>CI[c][0]+' '+CI[c][1]).join(' · ')}</small></button>`}).join('')}</div>`,'pcbox');$('.pc-st',b).onclick=e=>{const x=e.target.closest('[data-l]');if(x)go(+x.dataset.l)}}

/* ================= CỬA HÀNG ================= */
const icon=(tab,id)=>tab==='weapon'?WP[id](0,0):tab==='pet'?petS[id](1.05):'';
const iconSvg=(tab,id)=>{if(tab==='outfit'){const keep=V.o;V.o=id;const s=heroSvg(150,'','down','down',{now:1});V.o=keep;return sv(s,'-85 -180 170 190')}if(tab==='pet')return sv(petS[id](id==='dragon'?1.05:1),id==='dragon'?'-60 -105 145 115':id==='dog'?'-60 -85 130 95':'-55 -100 110 110');return sv(WP[id](0,0),'-66 -70 132 134')};
function shop(tab){tab=tab||'weapon';const TB=[['weapon','🗡️ WEAPONS'],['outfit','👗 OUTFITS'],['pet','🐾 PETS']];
 const own=(t,id)=>t==='weapon'?V.wp.includes(id):t==='gear'?(id!=='potion'&&V.gear[id]):t==='outfit'?V.out.includes(id):V.pets.includes(id);const eq=(t,id)=>t==='weapon'?V.w===id:t==='outfit'?V.o===id:t==='pet'?V.p===id:false;
 const L=tab==='weapon'?D.SHOP.weapon.map(x=>['weapon',...x]).concat(D.SHOP.gear.map(x=>['gear',...x])):tab==='outfit'?D.SHOP.outfit.map(x=>['outfit',...x]):D.SHOP.pet.map(x=>['pet',...x,PETS.find(p=>p[0]===x[0])[3]]);
 const b=SW.modal(`<div class="mh"><h3>${tab==='weapon'?'WEAPON STORE':tab==='outfit'?'OUTFIT STORE':'PET STORE'}</h3><span class="pc-pill">${coinI}<b>${Math.round(V.coins)}</b></span><button class="pb sm" data-close>✕</button></div><div class="pc-tabs">${TB.map(([k,t])=>`<button class="pc-btn ${k===tab?'on':''}" data-tab="${k}">${t}</button>`).join('')}</div>
  <div class="pc-shop"><div class="pc-me">${sv((V.p?`<g transform="translate(-74 0) scale(.72)">${petS[V.p](1)}</g>`:'')+heroSvg(150,'','down','side',{wr:14}),'-130 -205 260 220')}<b>Power ${'💥'.repeat(power())}</b><small>${V.pot?'🧪 '+V.pot+' heart potion'+(V.pot>1?'s':''):''}</small></div>
  <div class="pc-its">${L.map(([t,id,n,p,d])=>{const o=own(t,id),e=eq(t,id);return`<div class="pc-it ${e||(t==='gear'&&o)?'eq':''}">${iconSvg(t==='gear'?'weapon':t,id)}<b>${n}</b><small>${esc(d||'')}</small>${o?(t==='gear'?'<b class="chk">✔ You have it</b>':`<button class="pc-btn ${e?'':'go'}" data-eq="${t}|${id}">${e?(t==='weapon'?'✔ Using':'✔ Using (put away)'):'Use'}</button>`):`<button class="pc-btn y cn" data-buy="${t}|${id}" ${V.coins<price(p)?'data-poor="1" style="opacity:.55"':''}>${coinI} ${price(p)}</button>`}</div>`}).join('')}</div></div>`,'pcbox');
 if(!shop.hi){shop.hi=1;say(N.buy)}
 b.onclick=e=>{const T=e.target.closest('[data-tab]'),q=e.target.closest('[data-eq]'),y=e.target.closest('[data-buy]');if(T){SW.sfx('tap');shop(T.dataset.tab)}
  else if(q){const[t,id]=q.dataset.eq.split('|');SW.sfx('pop');if(t==='weapon')V.w=id;else if(t==='outfit')V.o=V.o===id?'':id;else V.p=V.p===id?'':id;save();shop(tab);refreshMap()}
  else if(y){const[t,id]=y.dataset.buy.split('|');const it=L.find(x=>x[1]===id);if(V.coins<price(it[3])){SW.sfx('no');say(N.money);SW.toast(`You need ${price(it[3])-Math.floor(V.coins)} more coins. Play more levels!`,2200);return}buy(t,it,tab)}}}
function refreshMap(){const m=$('.pc-map');if(m&&!S)m.innerHTML=mapSvg()}
/* mua đồ: xếp câu (hoặc nói) → tính tiền → nhận hàng */
function buy(t,it,tab){const[,id,n,p0]=it,p=price(p0),line=D.ask(n,HARD);const words=line.replace(', please',' please').split(' ');const nw=n.split(' ').length,wi=words.indexOf('the');const tk=[...words.slice(0,wi+1),n,...words.slice(wi+1+nw)];
 const pic=iconSvg(t==='gear'?'weapon':t,id).replace('<svg','<svg style="width:7em;height:7em"');
 const ask=()=>{let a=[];const sh=shuffle(tk.map((z,i)=>({z,i})));const b=SW.modal(`<div class="mh"><h3>🛒 Say it to buy it!</h3><button class="pb sm" id="bX">← Back</button></div><div style="text-align:center">${pic}<p style="margin:.1em;font-size:1.1rem">Click the words in the right order, or press 🎤 and say the sentence.</p><div class="pc-tiles a" id="bA"></div><div class="pc-tiles" id="bT"></div><div class="pc-row"><button class="pc-btn" id="bU">↶ Undo</button><button class="pc-btn y" id="bM">🎤 Speak</button><button class="pc-sp" id="bS">🔊 Listen</button></div><p id="bR" style="min-height:1.5em;font-size:1.1rem;margin:.3em 0 0"></p></div>`,'pcbox');
  const ren=()=>{$('#bA',b).innerHTML=a.map(x=>`<button>${esc(x.z)}</button>`).join('')||'&nbsp;';$('#bT',b).innerHTML=sh.map((x,i)=>a.includes(x)?'':`<button data-i="${i}">${esc(x.z)}</button>`).join('')};ren();
  const ok=()=>{SW.good();SW.sfx('ok');say(line).then(()=>{if($('#bA',b))pay()})};
  $('#bT',b).onclick=e=>{const x=e.target.closest('[data-i]');if(!x)return;a.push(sh[+x.dataset.i]);SW.sfx('tap');ren();if(a.length===tk.length){if(a.map(x=>x.z).join(' ')===tk.join(' '))ok();else{SW.bad();SW.sfx('no');$('#bR',b).innerHTML='✘ Wrong order. Try again!';setTimeout(()=>{a=[];ren()},700)}}};
  $('#bU',b).onclick=()=>{a.pop();ren()};$('#bS',b).onclick=()=>say(line);$('#bX',b).onclick=()=>shop(tab);
  $('#bM',b).onclick=async()=>{if(!SW.canMic){SW.toast('This device can’t hear you. Please click the words!',2400);return}SW.stop();$('#bR',b).textContent='🎤 Listening…';try{const s=await SW.mic();if(!$('#bR',b))return;if(SW.sim(s,line)>=.7){$('#bR',b).innerHTML='✔ '+esc(s);ok()}else{SW.sfx('no');$('#bR',b).innerHTML='You said: “'+esc(s||'…')+'”. Try again!'}}catch(e){if($('#bR',b))$('#bR',b).textContent='🙉 I can’t hear you. Try again or click the words.'}}};
 const pay=()=>{const c=Math.round(V.coins),sub=c<=100||HARD;const r=sub?c-p:p;const O=new Set([r]);while(O.size<4){const d=pick([5,-5,10,-10,1,-1,15]);if(r+d>=0)O.add(r+d)}
  const b=SW.modal(`<div class="mh"><h3>💰 ${sub?'How many coins are left?':'How much is it?'}</h3></div><div style="text-align:center">${pic}<div style="font-size:1.9rem;font-weight:800">${sub?`${c} − ${p} = ?`:'🔊 Listen!'}</div><p><button class="pc-sp" id="yS">🔊 Listen again</button></p><div class="pc-ops">${shuffle([...O]).map((v,i)=>`<button data-v="${v}"><s>${'ABCD'[i]}</s>${v}</button>`).join('')}</div></div>`,'pcbox');const pl=`It's ${p} coins, please.`;say(pl);$('#yS',b).onclick=()=>say(pl);
  $('.pc-ops',b).onclick=e=>{const x=e.target.closest('[data-v]');if(!x||x.disabled)return;if(+x.dataset.v===r){x.classList.add('ok');SW.good();SW.sfx('cash');V.coins-=p;if(t==='weapon'){V.wp.push(id);V.w=id}else if(t==='gear'){if(id==='potion')V.pot++;else V.gear[id]=1}else if(t==='outfit'){V.out.push(id);V.o=id}else{V.pets.push(id);V.p=id}save();SW.confetti(40);say(t==='pet'?N.pet:N.great);$('.pc-ops',b).onclick=null;setTimeout(()=>{if($('.pc-ops',b)&&$('#ov').classList.contains('on'))shop(tab);refreshMap()},1500)}else{x.classList.add('bad');x.disabled=true;SW.bad();SW.sfx('no')}}};
 ask()}

/* ================= ĐĂNG KÝ ================= */
SW.css('pc-css',css);
const I0=SW.intro;SW.intro=function(id){if(id==='robo')intro();else{return I0.apply(this,arguments)}};
document.addEventListener('pu:ready',()=>{if(location.hash==='#robo'&&!S&&!$('#game').hidden)intro()});document.addEventListener('sw:hero',()=>{if(location.hash==='#robo'&&!S)refreshMap()});
if(/pctest/.test(location.search))window.__pc={get S(){return S},get V(){return V},save,step:n=>{for(let i=0;i<n&&S&&!S.pause;i++)step(1)},draw,shop,win,plan};
SW.GAMES.robo={title:'Save Bit the robot!',en:'ROBO RESCUE',host:'peach',story:'',levels:LV,start(el,lv){stop();start(el,lv)},stop};
})();
