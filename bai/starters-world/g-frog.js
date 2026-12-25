/* 🐸 FROG JUMP bản 2 (25/12 chị dặn): 6 hồ · 6 chú ếch · 6 cách chơi, từ vựng lấy từ unit đang chọn.
   Chuyện: hôm nay sinh nhật Mama Frog, 6 chú ếch ở 6 hồ phải nhảy về dự tiệc, mỗi chú mang 1 món quà.
   L1 gõ đúng tên thứ đang nằm trên lá → nó rời đi → ếch nhảy      L4 băng: nhớ hình, tuyết phủ, tảng băng đổi chỗ, nghe rồi nhảy
   L2 hồ đêm: chữ chớp nháy biến thành chữ khác, nhảy đúng lúc     L5 đầm lầy: lưỡi ếch bắt bọ chữ cái, cá sấu đuổi
   L3 sông chảy xiết: lá trôi nhiều làn, nhảy theo từng chữ cái    L6 hồ hoàng gia: nói tiếng Anh với lính gác → tiệc sinh nhật
   Hình ở frog-art.js. Câu thoại: SW.FROG.lines() → tools/starters_world/mart_tts.py */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const FA=window.FA;if(!FA)return;const O=FA.O;
const HARD=/sw-(movers|flyers)/.test((SW.cfg&&SW.cfg.lid)||'')?1:0;
const css=`
.stage.frog{background:#d8f0c2;padding-bottom:3.2em;min-height:0;width:fit-content;max-width:100%;margin:0 auto}
.intro.frog .levels{grid-template-columns:repeat(auto-fit,minmax(max(230px,30%),1fr))}.intro.frog .lv{position:relative;padding-right:5.4em}.intro.frog .lv svg{position:absolute;right:.4em;bottom:.3em;width:4.8em}.intro.frog .lv:nth-child(4){background:#ffe3ee}.intro.frog .lv:nth-child(1){background:#e6f8d4}.intro.frog .lv:nth-child(2){background:#dcf0ff}.intro.frog .lv:nth-child(3){background:#ffeacb}.intro.frog .lv:nth-child(5){background:#ece2ff}.intro.frog .lv:nth-child(6){background:#fff3b8}
.intro.frog .ihead svg.big{width:clamp(110px,13vw,180px);flex:none}
.fr-wrap{position:relative;margin:0 auto;width:min(calc(100vw - 2.4em),1480px,calc((100vh - 180px) * 1200 / 620));overflow:hidden}
.fr-sv{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.fr-sv text{font-family:'Baloo 2',sans-serif;font-weight:800;fill:${O};text-anchor:middle;pointer-events:none}
.fr-sv .L{font-size:calc(42px * min(var(--z),1.4))}.fr-sv .hit{fill:#fff;fill-opacity:.001}
.fr-sv .tap{cursor:pointer}.fr-sv .tap:hover .pb0{filter:brightness(1.08)}
.fg .fair,.fg.up .fsit{display:none}.fg.up .fair{display:inline}
.fg .eyc{display:none}.fr-sv .blink .eyo{display:none}.fr-sv .blink .eyc{display:inline}
.fr-sv .wv{animation:frwv 7s ease-in-out infinite alternate}@keyframes frwv{from{transform:translateX(-26px)}to{transform:translateX(26px)}}
.fr-sv .tw{animation:frtw 1.6s ease-in-out infinite alternate}@keyframes frtw{to{opacity:.35}}
.fr-sv .sway{animation:frsw 3s ease-in-out infinite alternate;transform-origin:0 10px}@keyframes frsw{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.fr-sv .wing{animation:frwg .14s linear infinite alternate}@keyframes frwg{to{transform:scaleY(.6)}}
.fr-sv .jaw{animation:frjw .5s ease-in-out infinite alternate;transform-origin:-20px 0}@keyframes frjw{to{transform:rotate(16deg)}}
.fr-sv .zz{animation:frzz 2.2s ease-in-out infinite}@keyframes frzz{0%{opacity:0;transform:translate(0,8px)}50%{opacity:1}100%{opacity:0;transform:translate(10px,-16px)}}
.fr-sv .flk{animation:frfk .09s steps(2) infinite}@keyframes frfk{50%{opacity:.15}}
.fr-sv .sel .ring{display:inline}.fr-sv .ring{display:none}
.fr-sv .shk{animation:shake .4s}.fr-sv .pp{animation:frpp .3s}@keyframes frpp{from{opacity:0}}
.fr-sv image{pointer-events:none}
.fr-top{position:absolute;left:0;right:0;top:.4em;display:flex;justify-content:center;gap:.5em;align-items:center;pointer-events:none;flex-wrap:wrap}
.fr-top>*{pointer-events:auto}.fr-top:empty{display:none}
.fr-pic{background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);padding:.15em .6em;display:flex;align-items:center;gap:.5em;min-height:3.9em;font-family:'Baloo 2';font-size:1.05rem}
.fr-pic img{height:3.2em;width:auto;max-width:4.4em;border-radius:8px}.fr-pic i{font-style:normal;font-size:.95rem;color:#8f0500}
.fr-slots{display:flex;gap:.22em;flex-wrap:wrap;justify-content:center}
.fr-slots span{width:1.7em;height:2em;border:3px solid var(--ink);border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2';font-size:1.45rem;font-weight:800}
.fr-slots span.f{background:#b9f0a3;animation:pop .3s}.fr-slots span.now{background:#fff0a8}.fr-slots span.sp{border:0;background:none;width:.6em}
.fr-dock{position:absolute;left:1.2%;right:1.2%;bottom:1.2%;background:#fff6dc;border:4px solid var(--ink);border-radius:20px;box-shadow:0 4px 0 var(--ink);padding:.4em .6em;display:flex;flex-direction:column;align-items:center;gap:.35em}
.fr-dock[hidden]{display:none}.fr-dock .spk{border:0;box-shadow:none;background:none;padding:0;width:100%}.fr-dock .spk .mic{min-height:5.2em}
.fr-l{display:flex;gap:.5em;align-items:center;justify-content:center;flex-wrap:wrap}
.fr-keys{display:flex;gap:.3em;flex-wrap:wrap;justify-content:center}
.fr-keys button{min-width:2.1em;height:2em;border:3px solid var(--ink);border-radius:12px;background:#fff;box-shadow:0 3px 0 var(--ink);font-family:'Baloo 2';font-weight:800;font-size:1.35rem;line-height:1;padding:0 .3em;touch-action:manipulation}
.fr-keys button:active{transform:translateY(3px);box-shadow:none}.fr-keys button.bad{background:#ffb3b3;animation:shake .35s}
.fr-ask{font-size:1.02rem}
.fr-intro{position:absolute;inset:0;background:rgba(20,40,30,.45);display:flex;align-items:center;justify-content:center;padding:.6em;overflow:auto}
.fr-intro .c{background:#fff6dc;border:5px solid var(--ink);border-radius:26px;box-shadow:0 7px 0 var(--ink);padding:.8em 1.1em;display:flex;gap:1em;align-items:center;max-width:52em;margin:auto;animation:pop .3s}
.fr-intro svg{width:10em;flex:none}.fr-intro p{margin:.35em 0;font-weight:700}.fr-intro .en{font-family:'Baloo 2';font-weight:800;font-size:1.3rem;line-height:1.25;color:#8f0500}
.fr-rec{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center;max-height:11em;overflow:auto;padding:.3em}
.fr-rec button{border:3px solid var(--ink);border-radius:12px;background:#e6f8d4;padding:.15em .6em;display:flex;align-items:center;gap:.35em;font-weight:800}.fr-rec button.w{background:#ffd9d9}
.fr-rec img{height:1.7em;width:auto}.fr-rec i{display:none;font-style:normal;font-weight:700;color:#8f0500}.fr-rec.vi i{display:inline}
.stage.frog.shk2 .fr-wrap{animation:shake .4s}
@media(max-width:820px){.fr-wrap{overflow:visible;width:100%}.fr-dock{position:static;margin:.4em}.fr-top{position:static;padding:.4em}.fr-pic{min-height:3em}.fr-pic img{height:2.4em}.fr-intro .c{flex-direction:column;text-align:center}.fr-intro svg{width:6em}.fr-intro{position:fixed;z-index:60}}
`;
/* ---------- câu thoại (đã thu Heart/Bella) ---------- */
const T={
 i:["Hi! I'm Lime! Today is Mama Frog's birthday! But look, there is something on every lily pad. Spell its name and it will go away!",
  "Hello! I'm Skye! It's night, and the words are magic. They change! Jump when you see the right word!",
  "Hey! I'm Mango! The river is very fast. Jump on the right letters and spell the word!",
  "Brrr! I'm Berry! Look at the pictures and remember them. The snow is coming! Then listen and jump!",
  "Hi! I'm Plum! I'm very hungry! Catch the letters with my tongue. Hurry up! The crocodile is coming!",
  "Hello! I'm Goldie! This is Mama's pond. Talk to the guards, and they will open the way!"],
 hooray:"Hooray! We did it! Thank you!",wet:"Oh no! I'm wet!",slow:"Too slow! Try again!",look:"Look at the pictures!",snow:"Here comes the snow!",move:"They are moving! Watch carefully!",
 croc:"Oh no! The crocodile!",yummy:"Yummy! Thank you!",see:"Stop! What can you see?",many:"Stop! How many can you see?",go:"That's right! You can go!",sorry:"Sorry! Try again, please.",
 hb:"Happy birthday, Mama Frog!",love:"Thank you, my little frogs! I love you!"};
const VN=['Choose a lily pad (there are <b>3 paths</b> to go, ⭐ pads have longer words and more points). Type the name of the thing sleeping on the pad so it moves away and the frog can jump.',
 'Look at the picture (or listen) and watch the pads: the words <b>flash and change into other words</b>. When you see the right word, jump!',
 'The pads float down the river, one letter in each lane. Tap the pad in the <b>nearest lane</b> with the next letter. Watch out for letters on the crocodile 🐊!',
 'Remember the picture on each ice block. Snow covers them and <b>the ice moves around</b>. Listen to the word and jump onto the ice with that picture.',
 'Tap the bug with the next letter so the frog can <b>shoot its tongue</b> and catch it. Spell slowly and the crocodile swims closer!',
 'The guard asks in English. You <b>say</b> (or type) the answer. Get it right and the guard lets you into the birthday party!'];

/* ---------- từ vựng ---------- */
const SKIP=new Set(['big','small','funny','animal','hobby','game','clothes','beautiful','ugly','clean','dirty','story','lift','face']);
const NOTC=new Set(('happy,sad,angry,write,run,ride,walk,kick,sing,swim,read,paint,play,rice,bread,juice,milk,water,music,hair,chocolate,breakfast,lunch,dinner,homework,cheese,soup,lemonade,salad,medicine,apple juice,orange juice,butter,cereal,honey,jam,salt,wood,paper,gold,silver,science,geography,history,maths,art,chess,golf,hockey,skiing,football,basketball,tennis,badminton,baseball,table tennis,fog,lightning,ice,snow,space,sand,wind,rain,healthy food,unhealthy food,oil,spring,summer,autumn,winter,morning,afternoon,evening,night,underground,sea,sun,sky,seaside,coral reef,'
 +'grapes,chips,beans,jeans,socks,shoes,glasses,mice,sweets,vegetables,peas,leaves,seeds,sunglasses,crutches,boots,swimming boots,gloves,trainers,chopsticks,noodles,scissors,ice skates,teeth,family,school,park,street,kitchen,zoo,beach,garden,playground,home,soap,moon,sister,brother,cousin,friend,party,song,page,picnic,bath,cold,cough,headache,toothache,temperature,television,mother,father,mum,dad,grandmother,grandfather,grandma,grandpa,donkey ride').split(','));
const IRR={mouse:'mice',fish:'fish',sheep:'sheep',child:'children',man:'men',woman:'women',foot:'feet',tooth:'teeth',potato:'potatoes',tomato:'tomatoes',mango:'mangoes',scarf:'scarves',businesswoman:'businesswomen'};
const plural=w=>IRR[w]||(/(s|sh|ch|x)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s');
const an=w=>(/^[aeiou]/i.test(w)&&!/^uni/i.test(w)?'an ':'a ')+w;
const flat=w=>w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const okW=x=>x.img&&!/[*+]/.test(x.img)&&!SKIP.has(x.w)&&/^[a-z -]+$/.test(flat(x.w));
const cntb=x=>okW(x)&&!NOTC.has(x.w.toLowerCase());
function bag(min,f){let A=SW.words().filter(x=>okW(x)&&(!f||f(x)));if(A.length<min)A=SW.pool(min,x=>okW(x)&&(!f||f(x)));let q=[];
 return {all:A,next(ban){for(let k=0;k<60;k++){if(!q.length)q=shuffle(A);const x=q.shift();if(!(ban||[]).some(b=>b.w===x.w||b.img===x.img))return x}return pick(A)}}}
const others=(x,n)=>{const P=shuffle(S.bag.all.filter(y=>y.w!==x.w&&y.img!==x.img));const near=P.filter(y=>y.w[0]===x.w[0]);return near.concat(P.filter(y=>y.w[0]!==x.w[0])).slice(0,n)};

/* ---------- khung cảnh ---------- */
const NS='http://www.w3.org/2000/svg';const HX=600;
let S=null;
const G=(html,cls,par)=>{const g=document.createElementNS(NS,'g');if(cls)g.setAttribute('class',cls);g.innerHTML=html||'';(par||S.L.pads).appendChild(g);return g};
const at=(g,x,y,s,r)=>g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s==null?1:s).toFixed(3)})${r?` rotate(${r.toFixed(1)})`:''}`);
const Y=k=>116+(S.H0-116)*Math.pow(.74,k),SC=k=>.44+.62*Math.pow(.74,k);
const img=(x,s,cx,cy)=>/\.(jpe?g|png|webp)$/i.test(x.img)?`<rect x="${(cx||0)-s*.62}" y="${(cy||0)-s*.5}" width="${s*1.24}" height="${s}" rx="10" fill="#fff" stroke="${O}" stroke-width="5"/><image href="${PX.src(x.img)}" x="${(cx||0)-s*.58}" y="${(cy||0)-s*.46}" width="${s*1.16}" height="${s*.92}" preserveAspectRatio="xMidYMid slice"/>`
 :`<image href="${PX.src(x.img)}" x="${(cx||0)-s/2}" y="${(cy||0)-s/2}" width="${s}" height="${s}" style="filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 1px #fff)"/>`;
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
/* tween theo đồng hồ game (dừng game là dừng) */
const tw=(ms,fn)=>new Promise(r=>{const me=S;me.tws.push({t:0,d:ms/1000,fn,r})});
const wait=ms=>tw(ms,()=>{});
const alive=me=>S===me&&!me.dead;
function stop(){if(!S)return;S.dead=true;cancelAnimationFrame(S.raf);document.removeEventListener('keydown',S.kd);SW.stop();S=null}
const say=(t,w)=>Promise.race([SW.say(t,w),new Promise(r=>setTimeout(r,14000))]);
const WHO=()=>'hb'[S.lv%2];

const CF=[{n:8,H0:436},{n:8,H0:545},{n:HARD?6:5,H0:548},{n:9,H0:548},{n:HARD?7:6,H0:540},{n:6,H0:420}];
function start(el,lv){
 S={lv,C:CF[lv],H0:CF[lv].H0,i:0,hearts:3,ok:0,t:0,last:0,tws:[],log:new Map(),busy:true,frog:FA.FROGS[lv],dead:false,bub:0};const me=S;
 try{const B=window.SW_BGM;if(B){B.THEMES.frice=B.THEMES.frice||{n:'Ice Pond',bpm:100,rev:.45,ch:'C Em F G',tr:[{i:'bell',k:'arp',o:5,v:.6,p:'0 . 2 . 1 . 2 . 0 . 2 . 4 . 2 .'},{i:'pad',k:'comp',o:3,v:.6,dur:.95,p:'x . . . . . . . . . . . . . . .'},{i:'pizz',k:'bass',o:2,p:'R . . . 5 . . . 8 . . . 5 . . .'}]};B.GAME.frog=['island','forest','action','frice','detective','town']}}catch(e){}
 el.innerHTML=`<div class="fr-wrap" id="frW"><svg class="fr-sv" id="frS" viewBox="0 0 1200 620"><g>${FA.bg(lv)}</g><g id="fgD"></g><g id="fgA"></g><g id="fgP"></g><g id="fgF"></g><g id="fgX"></g></svg><div class="fr-top" id="frTop"></div><div class="fr-dock" id="frDock" hidden></div></div>`;
 S.L={dec:$('#fgD'),amb:$('#fgA'),pads:$('#fgP'),frog:$('#fgF'),fx:$('#fgX')};S.svg=$('#frS');
 // cây cỏ hai bên
 S.dec=[];const D=FA.DECOR[lv];for(let i=0;i<10;i++){const g=G(D[i%D.length](),'',S.L.dec);const right=i%2;S.dec.push({g,k:.2+i*.52,x:right?1130+(i*31%50):70-(i*23%50),s:.75+(i*7%5)*.07})}
 S.dec.slice().sort((a,b)=>b.k-a.k).forEach(d=>S.L.dec.appendChild(d.g));
 ambient(lv);
 S.home=mkPad(HX,S.H0,1.05);S.fr=G(FA.frog(S.frog),'',S.L.frog);S.fg=S.fr.querySelector('.fg');S.fp={x:HX,y:S.H0,s:1.05,sq:1};S.on=S.home;
 S.kd=e=>{if(!S||S.lv!==0||/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[a-z]$/i.test(e.key)&&S.typ){e.preventDefault();typeK(e.key.toLowerCase())}};document.addEventListener('keydown',S.kd);
 S.svg.addEventListener('pointerdown',e=>{const g=e.target.closest('.tap');if(!g||!S||S.busy||!g._p)return;g._p.tap&&g._p.tap()});
 S.bag=bag(lv===5?8:10,lv===2?(x=>/^[a-z]+$/.test(flat(x.w))&&x.w.length>=3&&x.w.length<=(HARD?8:6)):lv===4?(x=>/^[a-z]+$/.test(flat(x.w))&&x.w.length>=3&&x.w.length<=(HARD?10:7)):lv===5?cntb:null);
 hud();S.last=performance.now();S.raf=requestAnimationFrame(loop);
 intro()}
function intro(){const lv=S.lv,me=S;const d=document.createElement('div');d.className='fr-intro';
 d.innerHTML=`<div class="c"><svg viewBox="-90 -195 180 215">${FA.frog(S.frog)}</svg><div><div class="en">“${esc(T.i[lv])}”</div><p>${VN[lv]}</p><div class="row"><button class="pb go" data-go>▶ Start jumping!</button><button class="pb sm" data-re>🔊 Listen again</button></div></div></div>`;
 $('#frW').appendChild(d);say(T.i[lv],WHO());
 d.onclick=e=>{if(!alive(me))return;if(e.target.closest('[data-re]'))say(T.i[lv],WHO());if(e.target.closest('[data-go]')){SW.stop();SW.sfx('coin');d.remove();S.busy=false;PLAY[lv]()}}}
function hud(){const h=$('#hud');if(!h)return;h.innerHTML=`<span class="chip">🐸 ${S.frog.n}</span><span class="chip">🪷 ${Math.min(S.i,S.C.n)}/${S.C.n}</span>${S.bub?`<span class="chip">⭐ ${S.bub}</span>`:''}<span class="chip hearts">${'❤️'.repeat(S.hearts)}${'🤍'.repeat(3-S.hearts)}</span>`}
function ambient(lv){const A=S.amb=[];const add=(h,f)=>{const g=G(h,'',S.L.amb);A.push({g,f})};
 const swim=(y,v,s,ph)=>t=>{const L=1500;let x=((t*v+ph)%L+L)%L-150;return[x,y+Math.sin(t*1.3+ph)*6,s,v<0]};
 if(lv===0){add(FA.koi('#ff8a5c'),swim(330,-26,1.1,200));add(FA.koi('#ffb63f'),swim(420,22,1.3,900));add(FA.duck(),swim(163,-16,.42,500))}
 if(lv===1)for(let i=0;i<16;i++)add('<circle r="13" fill="#ffe873" opacity=".25"/><circle r="4.5" fill="#fff3a8" class="tw"/>',t=>[600+560*Math.sin(t*.13*(1+i%3*.3)+i*1.7),300+190*Math.sin(t*.21+i*2.3),1]);
 if(lv===2){add(FA.koi('#e8453c'),swim(200,60,.8,100));add(FA.koi('#2f7d9b'),swim(470,-70,1.1,700))}
 if(lv===3){[[70,196],[1128,206]].forEach(([x,y],i)=>add(FA.penguin(),t=>[x+i*0,y-Math.abs(Math.sin(t*2.4+i))*7,.62]));for(let i=0;i<26;i++)add(`<circle r="${3+i%3*1.5}" fill="#fff"/>`,t=>[((i*97+Math.sin(t*.7+i)*26)%1200+1200)%1200,((t*(34+i%4*12)+i*61)%640),1])}
 if(lv===4)for(let i=0;i<7;i++)add(`<ellipse rx="150" ry="20" fill="#dfe9c9" opacity=".16"/>`,t=>[((t*(10+i*2)+i*230)%1600)-200,190+i*58,1]);
 if(lv===5)for(let i=0;i<5;i++)add(`<g transform="scale(.7)">${FA.lotus(0,0,1,i%2?'#ff9cc2':'#fff0f6')}</g>`,t=>[((t*9+i*290)%1500)-150,190+i*38+Math.sin(t+i)*4,.6+i*.08])}
function loop(now){const me=S;if(!me||me.dead)return;const dt=Math.min(.05,Math.max(0,(now-me.last)/1000));me.last=now;step(dt);if(S===me&&!me.dead)me.raf=requestAnimationFrame(loop)}
function step(dt){const me=S;me.t+=dt;const t=me.t;
 for(const w of me.tws.slice()){w.t+=dt;const k=Math.min(1,w.t/w.d);w.fn(k);if(k>=1){me.tws.splice(me.tws.indexOf(w),1);w.r()}if(me.dead)return}
 me.amb.forEach(a=>{const [x,y,s,fl]=a.f(t);a.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${fl?s:-s} ${s})`)});
 me.dec.forEach(d=>at(d.g,d.x,Y(d.k),d.s*SC(d.k)));
 me.upd&&me.upd(dt,t);
 const h=me.home;if(h&&!h.free)at(h.g,h.x,h.y+Math.sin(t*1.6)*3+(h.sink||0),h.s);
 const f=me.fp;if(me.on){f.x=me.on.x;f.y=me.on.y+(me.on===h?Math.sin(t*1.6)*3:0)+(me.on.dy||0)+(me.on.sink||0);if(me.on.fs)f.s=me.on.fs}
 const br=1+Math.sin(t*3)*.012;me.fr.setAttribute('transform',`translate(${f.x.toFixed(1)} ${(f.y-(f.up||0)).toFixed(1)}) rotate(${f.r||0}) scale(${(f.s*(2-f.sq)*.98).toFixed(3)} ${(f.s*f.sq*br*.98).toFixed(3)})`);
 me.fg.classList.toggle('blink',t%3.7<.14)}
/* ---------- động tác chung ---------- */
function mkPad(x,y,s,html,tap){const g=G(`<g class="pb0">${FA.pad(S.lv)}</g><g class="in">${html||''}</g><ellipse class="hit" cx="0" cy="-20" rx="100" ry="76"/>`,tap?'tap':'');const p={g,x,y,s,inn:g.querySelector('.in')};g._p=p;if(tap)p.tap=()=>tap(p);at(g,x,y,s);return p}
async function hop(p,o){o=o||{};const me=S,f=S.fp,x0=f.x,y0=f.y,s0=f.s;S.on=null;f.sq=.75;await tw(80,()=>{});if(!alive(me))return;f.sq=1;SW.sfx('jump');S.fg.classList.add('up');
 await tw(o.ms||400,k=>{const x1=p.x,y1=p.y+(p.dy||0),s1=p.fs||p.s||1;f.x=x0+(x1-x0)*k;f.y=y0+(y1-y0)*k;f.s=s0+(s1-s0)*k;f.up=Math.sin(Math.PI*k)*(o.h||115);f.r=(x1-x0)*.02*Math.sin(Math.PI*k)});
 if(!alive(me))return;f.up=0;f.r=0;S.fg.classList.remove('up');S.on=p;ripple(p.x,p.y+12,p.s);SW.sfx('boing');tw(220,k=>{f.sq=1-.28*Math.sin(Math.PI*k)})}
function ripple(x,y,s,c){for(let i=0;i<2;i++){const g=G(`<ellipse rx="70" ry="28" fill="none" stroke="${c||'#fff'}" stroke-width="5"/>`,'',S.L.amb);tw(700+i*200,k=>{at(g,x,y,s*(.8+k*.8));g.setAttribute('opacity',(1-k)*.8)}).then(()=>g.remove())}}
function drops(x,y,c){for(let i=0;i<12;i++){const g=G(`<circle r="${5+i%3*3}" fill="${c||'#d9f6ff'}" stroke="${O}" stroke-width="2.5"/>`,'',S.L.fx);const a=-Math.PI*(.15+.7*i/11),v=120+Math.random()*120;tw(650,k=>{at(g,x+Math.cos(a)*v*k,y+Math.sin(a)*v*k+230*k*k,1-k*.4)}).then(()=>g.remove())}}
/* rơi xuống nước rồi trồi lên lại lá cũ */
async function splash(back,line){const me=S,f=S.fp;S.on=null;SW.sfx('splash');drops(f.x,f.y);ripple(f.x,f.y,1.2);SW.bad();heart();
 await tw(420,k=>{f.y+=1.6;f.s=1.05*(1-k*.6);S.fr.setAttribute('opacity',1-k)});if(!alive(me))return;
 if(line!==false)say(T.wet,WHO());await wait(350);if(!alive(me))return;
 if(S.hearts<=0){over();return}
 f.s=back.fs||back.s||1;S.on=back;f.x=back.x;f.y=back.y;await tw(260,k=>{S.fr.setAttribute('opacity',k);f.sq=.7+.3*k})}
function heart(){S.hearts--;hud();const s=$('#stage');if(s){s.classList.add('shk2');setTimeout(()=>s.classList.remove('shk2'),450)}}
function flat0(){S.typ=null;S.upd=null;$('#frDock').hidden=true;$('#frTop').innerHTML=''}
function recap(){const a=[...S.log.entries()];if(!a.length)return'';return `<div class="fr-rec" onclick="var b=event.target.closest('button[data-w]');b&&SW.say(b.dataset.w)">${a.map(([w,o])=>`<button data-w="${esc(w)}" class="${o.bad?'w':''}">${SW.pic(o.x.img)}${esc(w)}<i>${esc(o.x.vi||'')}</i> 🔊</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="pb sm" onclick="this.closest('.win').querySelector('.fr-rec').classList.toggle('vi')">🇻🇳 Show / hide meaning</button></div><p class="note">Tap a word to hear it again${a.some(([,o])=>o.bad)?', red words are the ones you missed':''}.</p>`}
function over(){const me=S,n=S.C.n,ok=S.i;const st=ok>=n*.6?1:0;const rc=recap();stop();SW.finish(st,`${me.frog.n} jumped ${ok}/${n} lily pads. Try again!`,rc)}
function mark(x,bad){const o=S.log.get(x.w)||{x,bad:0};if(bad)o.bad++;S.log.set(x.w,o)}
/* chữ từ vừa đúng bay lên */
function flash(w){const g=G(`<g><rect x="${-w.length*15-28}" y="-34" width="${w.length*30+56}" height="62" rx="31" fill="#fff" stroke="${O}" stroke-width="5"/><text y="15" font-size="42" style="fill:#2b8a3e">${esc(w)}</text></g>`,'',S.L.fx);const x=Math.max(200,Math.min(1000,S.fp.x)),y=S.fp.y-190*S.fp.s;tw(1300,k=>{at(g,x,Math.max(70,y)-k*24,k<.15?k/.15:1);g.setAttribute('opacity',k>.8?(1-k)*5:1)}).then(()=>g.remove())}
/* cuộn hồ: lá vừa nhảy trôi về chỗ đứng, cảnh lùi lại phía sau */
async function advance(p,rest,ks){const me=S,old=S.home;p.mv=null;p.free=0;const x0=p.x,y0=p.y,s0=p.s;S.home=null;const R=(rest||[]).filter(q=>q!==p);R.forEach(q=>{q.y0=q.y;q.s0=q.s});const oy=old.y;let lk=0;
 S.L.pads.appendChild(p.g);
 await tw(620,k=>{const e=ease(k);p.x=x0+(HX-x0)*e;p.y=y0+(S.H0-y0)*e;p.s=s0+(1.05-s0)*e;p.fs=p.s;at(p.g,p.x,p.y,p.s);old.y=oy+260*e;at(old.g,old.x,old.y,1.05+.3*e);old.g.setAttribute('opacity',1-e);
  R.forEach(q=>{at(q.g,q.x+(q.x-HX)*.5*e,q.y0+280*e,q.s0*(1+.4*e));q.g.setAttribute('opacity',1-e)});decK((ks||1.6)*(e-lk));lk=e});
 if(!alive(me))return;old.g.remove();R.forEach(q=>q.g.remove());p.inn.innerHTML='';p.g.classList.remove('tap','sel');p.tap=null;S.home=p;p.fs=null}
function decK(d){S.dec.forEach(q=>{q.k-=d;if(q.k<-.9){q.k+=5.2;S.L.dec.insertBefore(q.g,S.L.dec.firstChild)}})}
/* về tới đảo có quà → xong level */
async function goal(){const me=S;S.busy=true;flat0();const c=FA.PCOL[S.lv];const isl={x:HX,y:S.H0-190,s:.95,dy:-14,fs:.9};const g=G(FA.island(FA.present(c[0],c[1])),'',S.L.pads);
 S.L.pads.insertBefore(g,S.L.pads.firstChild);await tw(700,k=>{const e=ease(k);isl.y=160+(S.H0-190-160)*e;at(g,isl.x,isl.y,.6+.35*e);g.setAttribute('opacity',Math.min(1,k*2))});if(!alive(me))return;
 await hop(isl,{ms:560,h:150});if(!alive(me))return;SW.confetti(50);SW.sfx('win');say(T.hooray,WHO());for(let i=0;i<3;i++){await tw(330,k=>{S.fp.up=Math.sin(Math.PI*k)*46;S.fg.classList.toggle('up',k>.1&&k<.9)});if(!alive(me))return}
 await wait(900);if(!alive(me))return;done()}
function done(){const f=S.frog,st=Math.max(1,S.hearts),rc=recap(),lv=S.lv;stop();SW.finish(st,lv===5?'🎂 All 6 little frogs made it to Mama Frog’s birthday!':`${f.n} crossed the pond and brought a present for Mama Frog! 🎁`,rc)}
/* bảng từ mục tiêu ở trên */
const picB=(x,txt)=>`<div class="fr-pic">${x?SW.pic(x.img):''}${txt||''}</div>`;
const btns=(x)=>`<button class="pb sm" data-h>🔊 Listen</button><button class="pb sm" data-v>🇻🇳 Meaning</button>`;
function bindTop(el,x,hint){el.onclick=e=>{if(!S)return;if(e.target.closest('[data-h]'))say(x.w);const v=e.target.closest('[data-v]');if(v)v.textContent=/Meaning/.test(v.textContent)?'🇻🇳 '+(x.vi||'—'):'🇻🇳 Meaning';if(e.target.closest('[data-hint]')&&hint)hint();const k=e.target.closest('[data-k]');if(k&&S.typ)typeK(k.dataset.k,k)}}
const slots=(w,pos)=>`<div class="fr-slots">${[...w].map((c,i)=>/[ -]/.test(c)?`<span class="sp">${c==='-'?'-':''}</span>`:`<span class="${i<pos?'f':i===pos?'now':''}">${i<pos?esc(c):''}</span>`).join('')}</div>`;

/* ================= L1 · gõ tên thứ nằm trên lá ================= */
const FLY=new Set('bird,plane,helicopter,bee,butterfly,kite,balloon,eagle,bat,rocket,insect,cloud,sun,moon,star,planet,beetle'.split(','));
const DIVE=new Set('fish,duck,frog,crocodile,dolphin,seal,turtle,octopus,shark,seahorse,whale,penguin,hippo,swan,starfish,shell,ship,boat,anchor'.split(','));
function row1(){const me=S;S.typ=null;S.busy=false;$('#frDock').hidden=true;$('#frTop').innerHTML='<div class="fr-pic">👆 Choose a lily pad to jump to</div>';
 const ws=[];for(let i=0;i<3;i++)ws.push(S.bag.next(ws.concat(S.lastW||[])));const long=ws.reduce((a,b)=>b.w.length>a.w.length?b:a);
 S.pads=ws.map((w,i)=>{const x=300+i*300,y=258+(i===1?-22:8);const p=mkPad(x,y,.98,`<g class="ring"><ellipse cx="0" cy="-2" rx="98" ry="54" fill="none" stroke="#ffe03a" stroke-width="9" stroke-dasharray="16 11"/></g><g class="it">${img(w,88,0,-46)}</g><text class="zz" x="56" y="-82" font-size="30" style="fill:#fff;stroke:${O};stroke-width:5px;paint-order:stroke">z Z</text>${w===long&&w.w.length>4?`<text x="-62" y="-64" font-size="36">⭐</text>`:''}`,sel1);p.w=w;p.star=w===long&&w.w.length>4;p.ph=i*2;p.x0=x;p.y0=y;return p});
 S.pads.forEach((p,i)=>{p.g.setAttribute('opacity',0);tw(260+i*110,k=>p.g.setAttribute('opacity',k))});
 S.upd=(dt,t)=>{S.pads.forEach(p=>{if(p.hold)return;p.x=p.x0+Math.sin(t*.8+p.ph)*(HARD?52:34);p.y=p.y0+Math.sin(t*1.5+p.ph)*7;at(p.g,p.x,p.y,p.s,Math.sin(t+p.ph)*2)});
  /* lá đang đứng chìm dần (Movers/Flyers nhanh hơn) */
  const lim=(HARD?45:75)*SW.st.gs;S.sk=(S.sk||0)+(S.busy?0:dt);const h=S.home;if(h)h.sink=Math.max(0,(S.sk/lim-.6)/.4)*46;if(S.sk>=lim&&!S.busy){S.busy=true;S.sk=0;if(h)h.sink=0;(async()=>{await splash(S.home,false);if(!alive(me))return;say(T.slow,WHO());S.busy=false})()}}}
function sel1(p){if(S.typ&&S.typ.p===p)return;S.pads.forEach(q=>q.g.classList.toggle('sel',q===p));SW.sfx('pop');const w=flat(p.w.w);S.typ={p,w,x:p.w,pos:0,miss:0};
 const need=[...new Set(w.replace(/[^a-z]/g,''))];const ex=shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter(c=>!need.includes(c))).slice(0,Math.max(3,(HARD?14:10)-need.length));S.typ.keys=shuffle(need.concat(ex));skip1();
 $('#frTop').innerHTML='';const d=$('#frDock');d.hidden=false;dock1()}
const skip1=()=>{const T1=S.typ;while(T1.pos<T1.w.length&&/[ -]/.test(T1.w[T1.pos]))T1.pos++};
function dock1(){const t=S.typ,d=$('#frDock');d.innerHTML=`<div class="fr-l">${SW.pic(t.x.img).replace('<img','<img style="height:2.6em;width:auto"')}${slots(t.x.w,t.pos)}${btns()}<button class="pb sm" data-hint>💡 1 letter</button></div><div class="fr-keys">${t.keys.map(c=>`<button data-k="${c}">${c}</button>`).join('')}</div>`;
 bindTop(d,t.x,()=>{t.hint=1;typeK(t.w[t.pos])})}
function typeK(c,b){const t=S.typ;if(!t||S.busy||!c)return;if(c===t.w[t.pos]){t.pos++;skip1();SW.sfx('tap');if(t.pos>=t.w.length){dock1();win1();return}
  const v=$('#frDock [data-v]').textContent;dock1();$('#frDock [data-v]').textContent=v;return}
 b=b||$(`#frDock [data-k="${c}"]`);if(b){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}SW.sfx('no');t.miss++;mark(t.x,1);if(t.miss===3){t.miss=0;SW.bad();heart();if(S.hearts<=0){S.busy=true;setTimeout(()=>S&&over(),600);return}SW.toast('💡 Listen again and keep typing!');say(t.x.w)}}
async function win1(){const me=S,t=S.typ,p=t.p;S.busy=true;S.typ=null;mark(t.x);SW.good(p.star?2:1);if(p.star)S.bub+=2;else S.bub++;SW.sfx('ok');say(t.x.w);
 /* thứ trên lá thức dậy rồi rời đi */
 p.hold=1;const it=p.inn.querySelector('.it');p.inn.querySelectorAll('text,.ring').forEach(z=>z.remove());p.g.classList.remove('sel');
 await tw(420,k=>it.setAttribute('transform',`translate(0 ${-Math.abs(Math.sin(k*Math.PI*2))*22})`));if(!alive(me))return;
 const w=t.x.w,dir=p.x<HX?-1:p.x>HX+10?1:(Math.random()<.5?-1:1);
 if(FLY.has(w)){SW.sfx('whoosh');await tw(700,k=>{it.setAttribute('transform',`translate(${dir*k*260} ${-k*330+Math.sin(k*14)*12}) rotate(${dir*k*16})`);it.setAttribute('opacity',1-k*k)})}
 else{await tw(420,k=>it.setAttribute('transform',`translate(${dir*k*135} ${-Math.sin(Math.PI*k)*90+k*58}) rotate(${dir*k*(DIVE.has(w)?70:14)})`));if(!alive(me))return;SW.sfx('splash');drops(p.x+dir*132,p.y+10);ripple(p.x+dir*132,p.y+20,.9);
  if(DIVE.has(w))await tw(200,k=>it.setAttribute('opacity',1-k));else await tw(520,k=>{it.setAttribute('transform',`translate(${dir*(135+k*110)} ${58+Math.sin(k*9)*7}) rotate(${dir*14+Math.sin(k*9)*8})`);it.setAttribute('opacity',1-k*k)})}
 if(!alive(me))return;$('#frDock').hidden=true;await hop(p);if(!alive(me))return;S.i++;S.sk=0;hud();flash(w);S.lastW=[t.x];S.upd=null;await advance(p,S.pads);if(!alive(me))return;S.i>=S.C.n?goal():row1()}

/* ================= L2 · chữ biến hoá trong đêm ================= */
function scram(w){const a=[...w];if(a.length<4)return null;for(let k=0;k<20;k++){const i=1+(Math.random()*(a.length-2)|0);if(a[i]!==a[i+1]&&/[a-z]/i.test(a[i])&&/[a-z]/i.test(a[i+1])){[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('')}}return null}
const sign2=w=>{const L=Math.max(80,w.length*24+34);return `<rect x="${-L/2}" y="-46" width="${L}" height="62" rx="20" fill="#fffbe0" stroke="${O}" stroke-width="5"/><text class="L" y="${0}" style="font-size:calc(40px * min(var(--z),1.2))">${esc(w)}</text>`};
function row2(){const me=S;const x=S.x=S.bag.next(S.lastW);S.lastW=[x];S.busy=false;S.seen=0;S.sk=0;
 const top=$('#frTop');top.innerHTML=picB(x,'<i>Find this word!</i>')+btns();bindTop(top,x);say(x.w);
 const sp=1+S.i*.07;const fast=(HARD?1.9:2.7)*SW.st.gs/sp;const N=HARD?5:4;
 S.pads=[...Array(N)].map((_,i)=>{const p=mkPad(HX,280,.9,'<g class="wd"></g>',tap2);p.a=i/N*Math.PI*2;p.cd=.6+i*.55;p.word='';p.wd=p.inn.firstChild;return p});
 const pool=others(x,8).map(y=>y.w);const scr=[1,2,3].map(()=>scram(x.w)).filter(w=>w&&w!==x.w);
 const set=(p,w)=>{p.prev=p.word;p.word=w;p.at=S.t;p.wd.innerHTML=sign2(w)};
 S.pads.forEach((p,i)=>set(p,pool[i%pool.length]));const dir=S.i%2?-1:1;
 S.upd=(dt,t)=>{S.sk+=dt;if(!S.pads.some(p=>p.word===x.w))S.seen+=dt;else S.seen=0;
  S.pads.forEach(p=>{if(p.hold)return;p.a+=dt*dir*.38*sp*(1+.5*Math.sin(t*.5))/SW.st.gs;p.x=HX+385*Math.cos(p.a);p.y=300+Math.sin(p.a)*100+Math.sin(t*2+p.a*3)*5;p.s=.72+(p.y-180)/240*.3;at(p.g,p.x,p.y,p.s);
   p.cd-=dt;if(p.cd<.32&&!p.fk){p.fk=1;p.wd.classList.add('flk')}
   if(p.cd<=0){p.fk=0;p.wd.classList.remove('flk');p.cd=fast*(.8+Math.random()*.5);const has=S.pads.some(q=>q!==p&&q.word===x.w);let w;
    if(!has&&p.word!==x.w&&(S.seen>1.6||Math.random()<.3))w=x.w;else{const used=S.pads.map(q=>q.word);const c=pool.concat(HARD||S.i>4?scr:[]).filter(y=>!used.includes(y));w=pick(c.length?c:pool)}set(p,w)}})}}
async function tap2(p){const me=S,x=S.x;S.busy=true;p.hold=1;const right=p.word===x.w||(p.prev===x.w&&S.t-p.at<.38);p.wd.classList.remove('flk');if(right)p.wd.innerHTML=sign2(x.w);await hop(p);if(!alive(me))return;
 if(right){mark(x);SW.good();S.i++;S.bub++;hud();SW.sfx('ok');flash(x.w);say(x.w);p.wd.innerHTML='';S.upd=null;await advance(p,S.pads);if(!alive(me))return;await wait(250);if(!alive(me))return;S.i>=S.C.n?goal():row2()}
 else{mark(x,1);await splash(S.home);if(!alive(me))return;p.hold=0;p.cd=.4;S.busy=false;setTimeout(()=>alive(me)&&!S.busy&&S.x===x&&say(x.w),1100)}}

/* ================= L3 · sông chảy xiết, đánh vần qua từng làn ================= */
const ABC='abcdefghijklmnopqrstuvwxyz'.split('');
function let3(p,c,cr){p.c=c;p.croc=cr;p.g.querySelector('.pb0').innerHTML=cr?FA.crocPad():FA.pad(2);p.inn.innerHTML=c?`<g class="pp"><circle cx="0" cy="-6" r="29" fill="#fff" stroke="${O}" stroke-width="5"/><text class="L" y="8">${c}</text></g>`:FA.lotus(0,0,.8)}
function lane3(k){const n=S.ln=(S.ln||0)+1;const v=(n%2?1:-1)*(HARD?92:62)*(1+S.i*.06)*(.85+Math.random()*.4)/SW.st.gs;const L={k,off:Math.random()*240,v,it:[]};for(let i=0;i<6;i++){const p=mkPad(0,0,1,'',tap3);p.lane=L;p.i=i;S.L.pads.insertBefore(p.g,S.L.pads.firstChild);L.it.push(p)}return L}
function fill3(L,idx){const need=S.w3[idx];const r=Math.random()*3|0;const ds=shuffle(ABC.filter(c=>c!==need));const ci=S.i>0||HARD?(r+1+(Math.random()*2|0))%6:-1;L.it.forEach((p,i)=>let3(p,need?(i%3===r?need:ds[i]):'',need&&i===ci))}
function word3(){const x=S.x=S.bag.next(S.lastW);S.lastW=[x];S.w3=flat(x.w);S.pos=0;S.lanes.forEach((L,i)=>fill3(L,i));top3();S.busy=false;say(x.w)}
function top3(){const x=S.x,t=$('#frTop');t.innerHTML=picB(x)+slots(x.w,S.pos)+btns()+'<button class="pb sm" data-hint>💡 Show the word</button>';bindTop(t,x,()=>{const s=t.querySelector('.fr-slots');s.outerHTML=slots(x.w,99);setTimeout(()=>S&&S.x===x&&top3(),1300)})}
function play3(){S.lanes=[1,2,3,4].map(lane3);S.ks=0;S.home.v=0;S.raft=S.home;
 S.upd=(dt)=>{S.lanes.forEach(L=>{const k=L.k-S.ks;L.off+=L.v*dt;const y=Y(k),s=SC(k)*.98;L.it.forEach(p=>{if(p===S.raft)return;p.x=((p.i*240+L.off)%1440+1440)%1440-120;p.y=y;p.s=s;if(p.dive>0){p.dive-=dt;p.g.setAttribute('opacity',p.dive>0?.12:1)}p.g.style.opacity=k>1.6?.72:1;at(p.g,p.x,y,s)})});
  const r=S.raft;if(r&&r.k!=null){const k=r.k-S.ks;r.x+=r.v*dt;r.y=Y(k);r.s=SC(k);r.fs=r.s;at(r.g,r.x,r.y,r.s);if(k>.5)return;
   if((r.x<70&&r.v<0)||(r.x>1130&&r.v>0)){if(!HARD){r.v=-r.v}else if(!S.busy){S.busy=true;const me=S;r.v=0;splash(r).then(()=>{if(!alive(me))return;r.x=HX;S.busy=false})}}}};
 word3()}
async function tap3(p){const me=S;if(p.dive>0||p===S.raft)return;if(Math.abs(p.lane.k-1)>.01){SW.toast('Jump to the lane nearest the frog first! 🐸');return}
 if(p.x<30||p.x>1170)return;S.busy=true;const ok=p.c&&p.c===S.w3[S.pos]&&!p.croc;await hop(p,{ms:360});if(!alive(me))return;
 if(!ok){mark(S.x,1);if(p.croc){SW.sfx('hit');say(T.croc,WHO())}p.dive=2.5;const need=S.w3[S.pos];await splash(S.raft,!p.croc);if(!alive(me))return;let3(p,p.c||'',p.croc);S.busy=false;return}
 S.pos++;top3();SW.sfx('ok');const old=S.raft,L=p.lane;p.k=1;p.v=Math.abs(L.v)*.4*(p.x<340?1:p.x>860?-1:Math.sign(L.v));S.raft=p;p.inn.innerHTML='';p.g.classList.remove('tap');L.it=L.it.filter(q=>q!==p);const nl=lane3(5);fill3(nl,S.pos+3);S.lanes.push(nl);const oy=old.y;S.home=null;let lk=0;
 await tw(420,k=>{const e=ease(k);S.ks=e;if(old.k==null){at(old.g,old.x,oy+200*e,1.05+.2*e)}decK(e-lk);lk=e;old.g.setAttribute('opacity',1-e);L.it.forEach(q=>q.g.setAttribute('opacity',1-e))});if(!alive(me))return;
 old.g.remove();L.it.forEach(q=>q.g.remove());S.lanes=S.lanes.filter(q=>q!==L);S.lanes.forEach(q=>q.k-=1);p.k=0;S.ks=0;
 if(S.pos>=S.w3.length){const x=S.x;mark(x);SW.good();S.i++;S.bub++;hud();SW.confetti(16);flash(x.w);await Promise.all([say(x.w),wait(900)]);if(!alive(me))return;
  if(S.i>=S.C.n){S.upd=null;S.lanes.forEach(q=>q.it.forEach(z=>z.g.remove()));await tw(300,k=>{p.x+=(HX-p.x)*k;at(p.g,p.x,p.y,p.s)});if(!alive(me))return;goal();return}word3();return}
 S.busy=false}

/* ================= L4 · hồ băng, nhớ hình ================= */
function snow4(p,on){const g=p.sn;return tw(420,k=>{const e=on?k:1-k;g.setAttribute('transform',`translate(0 ${(1-e)*-90})`);g.setAttribute('opacity',e)}).then(()=>{if(!on)g.setAttribute('opacity',0)})}
const SNOWCAP=`<path d="M-62 8 Q-68 -42 -40 -62 Q-30 -98 4 -96 Q40 -96 46 -62 Q70 -42 62 8 Q0 26 -62 8Z" fill="#fff" stroke="${O}" stroke-width="5"/><path d="M-40 -4 Q-20 6 6 2" stroke="#cfe6f5" stroke-width="8" fill="none" stroke-linecap="round"/><text y="-22" font-size="50" style="fill:#7fb2d6">?</text>`;
async function round4(){const me=S;S.busy=true;const N=HARD?8:6,c=N/2;const ws=[];for(let i=0;i<N;i++)ws.push(S.bag.next(ws));
 const cx=i=>HARD?225+(i%4)*250:300+(i%3)*300,cy=i=>i<c?245:392;
 S.pads=ws.map((w,i)=>{const p=mkPad(cx(i),cy(i),i<c?.86:.98,`<g class="it">${img(w,84,0,-42)}</g><g class="sn" opacity="0">${SNOWCAP}</g>`,tap4);p.w=w;p.x0=cx(i);p.y0=cy(i);p.sn=p.inn.querySelector('.sn');p.ph=i;return p});
 S.upd=(dt,t)=>S.pads.forEach(p=>{if(p.hold)return;p.x=p.x0;p.y=p.y0+Math.sin(t*1.4+p.ph)*4;at(p.g,p.x,p.y,p.s)});
 const top=$('#frTop');const sec=(HARD?6:7)*SW.st.gs;top.innerHTML=`<div class="fr-pic">👀 Remember the pictures! <i id="cd4"></i></div>`;say(T.look,WHO());
 await tw(sec*1000,k=>{const e=$('#cd4');if(e)e.textContent='❄️ '+Math.ceil(sec*(1-k))});if(!alive(me))return;
 say(T.snow,WHO());SW.sfx('whoosh');await Promise.all(S.pads.map(p=>snow4(p,true)));if(!alive(me))return;
 const rd=Math.floor(S.i/3),sw=rd===0?(HARD?1:0):rd+(HARD?2:1);
 if(sw){top.innerHTML='<div class="fr-pic">👀 The ice is moving!</div>';await wait(900);if(!alive(me))return;say(T.move,WHO());for(let j=0;j<sw;j++){const [a,b]=shuffle(S.pads).slice(0,2);a.hold=b.hold=1;const A=[a.x0,a.y0,a.s],B=[b.x0,b.y0,b.s];SW.sfx('whoosh');
   await tw((HARD?800:1100)*SW.st.gs,k=>{const e=ease(k),q=Math.sin(Math.PI*k)*46;a.x=A[0]+(B[0]-A[0])*e;a.y=A[1]+(B[1]-A[1])*e-q;a.s=A[2]+(B[2]-A[2])*e;b.x=B[0]+(A[0]-B[0])*e;b.y=B[1]+(A[1]-B[1])*e+q;b.s=B[2]+(A[2]-B[2])*e;at(a.g,a.x,a.y,a.s);at(b.g,b.x,b.y,b.s)});if(!alive(me))return;
   [a.x0,a.y0,b.x0,b.y0]=[B[0],B[1],A[0],A[1]];a.hold=b.hold=0}}
 S.todo=shuffle(S.pads).slice(0,3);ask4()}
function ask4(){const p=S.goalP=S.todo[0],x=p.w;const t=$('#frTop');t.innerHTML=picB(null,'🎧 Listen and jump!')+btns()+'<button class="pb sm" data-hint>💡 Show the word</button>';bindTop(t,x,()=>{const b=t.querySelector('[data-hint]');b.textContent='💡 '+x.w});S.busy=false;say(x.w)}
async function tap4(p){const me=S;if(p===S.on)return;if(p.open){SW.toast('You already jumped on this one!');return}S.busy=true;await hop(p);if(!alive(me))return;const ok=p===S.goalP,x=S.goalP.w;
 SW.sfx('pop');drops(p.x,p.y-50,'#fff');await snow4(p,false);if(!alive(me))return;
 if(ok){p.open=1;const it=p.inn.querySelector('.it');it.setAttribute('transform','translate(58 -34) scale(.72)');mark(x);SW.good();S.i++;S.bub++;hud();SW.sfx('ok');flash(x.w);await Promise.all([say(x.w),wait(800)]);if(!alive(me))return;S.todo.shift();S.safe=p;
  if(S.todo.length)ask4();else{S.upd=null;S.safe=null;$('#frTop').innerHTML='';await advance(p,S.pads);if(!alive(me))return;S.i>=S.C.n?goal():round4()}}
 else{mark(x,1);p.g.classList.add('shk');await wait(650);if(!alive(me))return;p.g.classList.remove('shk');await splash(S.safe||S.home);if(!alive(me))return;await snow4(p,true);if(!alive(me))return;S.busy=false;say(x.w)}}

/* ================= L5 · lưỡi ếch bắt bọ chữ cái ================= */
function setBug(b,c){b.c=c;b.g.querySelector('text').textContent=c}
function play5(){const N=HARD?10:8;S.bugs=[...Array(N)].map((_,i)=>{const g=G(`${FA.bug(i)}<text class="L" y="14"></text><circle class="hit" r="54"/>`,'tap',S.L.pads);const b={g,x:0,y:0,a:.28+Math.random()*.3,b:.5+Math.random()*.4,f:i*1.9,h:i*2.7,sg:i%2?1:-1};b.tap=()=>tap5(b);g._p=b;return b});
 S.tg=G('','',S.L.frog);S.cr=G(FA.croc(true),'',S.L.frog);S.cp=0;
 S.upd=(dt,t)=>{const v=(HARD?1.35:1)*(1+S.i*.05)/SW.st.gs;S.bt=(S.bt||0)+dt*v;const q=S.bt;S.bugs.forEach((b,i)=>{if(b.hold)return;b.x=HX+b.sg*470*Math.sin(b.a*q+b.f);b.y=268+118*Math.sin(b.b*q+b.h)+Math.sin(t*7+i)*5;at(b.g,b.x,b.y,.98)});
  if(HARD){S.mt=(S.mt||0)+dt;if(S.mt>2.6*SW.st.gs){S.mt=0;const b=pick(S.bugs.filter(z=>!z.hold&&z.c!==S.w3[S.pos]));if(b)setBug(b,pick(ABC.filter(c=>c!==S.w3[S.pos])))}}
  if(!S.busy)S.cp+=dt/((HARD?30:40)*SW.st.gs);const cx=-150+S.cp*560;at(S.cr,-cx,0,1);S.cr.setAttribute('transform',`translate(${cx.toFixed(1)} ${(560+Math.sin(t*2)*4).toFixed(1)}) scale(-.95 .95)`);
  if(S.cp>=1&&!S.busy){const me=S;S.busy=true;SW.sfx('hit');say(T.croc,WHO());splash(S.home,false).then(()=>{if(!alive(me))return;S.cp=.1;S.busy=false})}};
 word5()}
function word5(){const x=S.x=S.bag.next(S.lastW);S.lastW=[x];S.w3=flat(x.w);S.pos=0;S.cp=Math.min(S.cp,.12);const L=[...S.w3];const fill=shuffle(L.concat(shuffle(ABC.filter(c=>!L.includes(c)))).slice(0,S.bugs.length));S.bugs.forEach((b,i)=>setBug(b,fill[i]));need5();S.miss=0;top3();S.busy=false;say(x.w)}
function need5(){const c=S.w3[S.pos];if(!c||S.bugs.some(b=>b.c===c))return;const rest=S.w3.slice(S.pos);const b=pick(S.bugs.filter(z=>!rest.includes(z.c)))||pick(S.bugs);setBug(b,c)}
async function tap5(b){const me=S;S.busy=true;b.hold=1;const f=S.fp,mx=f.x,my=f.y-60*f.s;S.fg.classList.add('up');SW.sfx('whoosh');
 const T5=k=>{const x=mx+(b.x-mx)*k,y=my+(b.y-my)*k;S.tg.innerHTML=`<path d="M${mx} ${my} L${x} ${y}" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M${mx} ${my} L${x} ${y}" stroke="#ff6f8f" stroke-width="13" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="15" fill="#ff6f8f" stroke="${O}" stroke-width="4"/>`};
 await tw(150,T5);if(!alive(me))return;const ok=b.c===S.w3[S.pos];SW.sfx(ok?'pop':'no');
 if(ok){const x0=b.x,y0=b.y;await tw(190,k=>{T5(1);b.x=x0+(mx-x0)*k;b.y=y0+(my-y0)*k;at(b.g,b.x,b.y,.98*(1-k*.55));T5(1)})}
 else{b.g.classList.add('shk');await tw(170,k=>T5(1-k))}
 if(!alive(me))return;S.tg.innerHTML='';S.fg.classList.remove('up');
 if(ok){S.pos++;top3();S.cp=Math.max(0,S.cp-.07);b.g.setAttribute('opacity',0);tw(240,k=>{f.sq=1+.12*Math.sin(Math.PI*k)});
  if(S.pos>=S.w3.length){const x=S.x;mark(x);SW.good();S.i++;S.bub++;hud();SW.sfx('ok');SW.confetti(16);flash(x.w);await Promise.all([say(x.w),wait(700)]);if(!alive(me))return;
   const p=mkPad(pick([420,600,780]),330,.7);S.L.pads.insertBefore(p.g,S.L.pads.firstChild);const c0=S.cp;tw(500,k=>S.cp=c0*(1-k));await hop(p);if(!alive(me))return;await advance(p,[],1.6);if(!alive(me))return;b.hold=0;b.g.setAttribute('opacity',1);
   if(S.i>=S.C.n){S.bugs.forEach(z=>z.g.remove());S.cr.remove();goal();return}word5();return}
  const rest=S.w3.slice(S.pos);setBug(b,pick(ABC.filter(c=>c!==S.w3[S.pos]&&!S.bugs.some(z=>z!==b&&z.c===c))));b.f+=2.3;b.hold=0;tw(300,k=>b.g.setAttribute('opacity',k));need5();S.busy=false}
 else{mark(S.x,1);S.miss++;S.cp=Math.min(.98,S.cp+.08);b.hold=0;setTimeout(()=>b.g.classList.remove('shk'),400);if(S.miss%2===0){SW.bad();heart();if(S.hearts<=0){over();return}}else SW.toast('Yuck! 🤢 Wrong letter. One more mistake and you lose a heart!');S.busy=false}}

/* ================= L6 · nói chuyện với lính gác ================= */
const GD=[()=>FA.duck(),()=>FA.turtle(),()=>FA.penguin(),()=>FA.duck(),()=>FA.turtle(),()=>`<g transform="translate(30 0)">${FA.croc(false)}</g>`];
const isL=w=>`Is it ${an(w)}?`;
async function row6(){const me=S;S.busy=true;const j=S.i,x=S.x=S.bag.next(S.lastW);S.lastW=[x];const kind=S.kind=['see','is','many','see','is','many'][j];
 S.n=2+(Math.random()*(HARD?6:4)|0);S.yes=Math.random()<.5;S.alt=S.yes?x:others(x,1)[0]||x;if(S.alt===x)S.yes=true;
 const p=S.gp=mkPad(HX-170,250,1.05,`<g class="gd" transform="translate(0 -8)">${GD[j]()}</g>`);const n=kind==='many'?S.n:1;
 const cols=n<=1?1:n<=4?2:3,rows=Math.ceil(n/cols),sz=n<=1?118:Math.min(150/cols,128/rows);
 const sg=S.sg=G(`<path d="M-6 60 L-6 112" stroke="${O}" stroke-width="16"/><path d="M-6 60 L-6 112" stroke="#c98a4a" stroke-width="8"/><rect x="-100" y="-84" width="190" height="150" rx="18" fill="#fffbe9" stroke="${O}" stroke-width="6"/>${[...Array(n)].map((_,i)=>img(x,sz*.9,-5+(i%cols-(cols-1)/2)*sz*(cols>1?1.08:1),-9+((i/cols|0)-(rows-1)/2)*sz)).join('')}`,'',S.L.pads);
 S.upd=(dt,t)=>{at(p.g,p.x,258+Math.sin(t*1.4)*4,p.s);at(sg,p.x+385,196+Math.sin(t*1.4)*4,1)};
 await tw(350,k=>{p.g.setAttribute('opacity',k);sg.setAttribute('opacity',k)});if(!alive(me))return;S.try=0;ask6()}
async function ask6(){const me=S,x=S.x,k=S.kind;const q=k==='see'?T.see:k==='many'?T.many:isL(S.alt.w);
 const hint=k==='see'?`I can see ${an(x.w)}.`:k==='many'?`I can see ${SW.n2w(S.n)} ${plural(x.w)}.`:S.yes?'Yes, it is.':`No, it isn't. It's ${an(x.w)}.`;
 const top=$('#frTop');top.innerHTML=`<div class="fr-pic fr-ask">💬 “${esc(q)}”</div><button class="pb sm" data-q>🔊 Listen</button>`;top.onclick=e=>{if(e.target.closest('[data-q]'))say(q,'hb'[S.i%2])};say(q,'hb'[S.i%2]);
 const d=$('#frDock');d.hidden=false;const said=await SW.speak(d,{ask:'Answer the guard in English!',hint:esc(hint)});if(!alive(me))return;
 const nm=SW.norm(said);let ok;if(k==='see')ok=SW.has(said,x.w);else if(k==='many'){const f=SW.find(said,[{w:x.w,pl:plural(x.w)}])[0];ok=!!f&&f.n===S.n}else ok=S.yes?/\b(yes|yeah|yep|it is)\b/.test(nm)&&!SW.no(said):(/\b(no|isn't|not)\b/.test(nm)&&!/\byes\b/.test(nm));
 if(ok){mark(x);SW.good();S.i++;S.bub++;SW.sfx('ok');hud();await say(T.go,'hb'[S.i%2]);if(!alive(me))return;d.hidden=true;top.innerHTML='';const p=S.gp,gd=p.inn.firstChild,sg=S.sg;SW.sfx('splash');
  await tw(750,z=>{gd.setAttribute('transform',`translate(${-z*430} ${-8+z*24+Math.sin(z*9)*6})`);gd.setAttribute('opacity',1-z*z);sg.setAttribute('opacity',1-z)});if(!alive(me))return;sg.remove();p.inn.innerHTML='';await hop(p);if(!alive(me))return;S.upd=null;flash(k==='many'?SW.n2w(S.n)+' '+plural(x.w):x.w);await advance(p,[]);if(!alive(me))return;S.i>=S.C.n?party():row6();return}
 S.try++;mark(x,1);SW.sfx('no');if(S.try>1){SW.bad();heart()}if(S.hearts<=0){setTimeout(()=>alive(me)&&over(),700);return}
 await say(T.sorry,'hb'[S.i%2]);if(!alive(me))return;ask6();if(S.try>=1)setTimeout(()=>{const b=alive(me)&&$('#frDock [data-k="hint"]');b&&$('#frDock [data-k="hb"]').hidden&&b.click()},50)}
/* tiệc sinh nhật: cả 6 chú ếch + Mama + bánh kem */
async function party(){const me=S;S.busy=true;flat0();S.home.g.remove();S.home=null;S.on=null;S.fr.setAttribute('opacity',0);
 const g=G('','',S.L.fx);const pos=[[170,500],[330,540],[870,540],[1030,500],[260,390],[940,390]];
 g.innerHTML=`<g transform="translate(600 430) scale(2.9 2.3)">${FA.pad(5)}</g><g class="mm">${FA.frog(FA.MAMA)}</g><g transform="translate(600 556) scale(1.05)">${FA.cake()}</g>${[4,5,0,1,2,3].map(i=>`<g class="kid" data-i="${i}">${FA.frog(FA.FROGS[i])}</g>`).join('')}${FA.PCOL.map((c,i)=>`<g transform="translate(${[430,480,770,725,395,808][i]} ${[575,600,575,600,520,520][i]}) scale(.62)">${FA.present(c[0],c[1])}</g>`).join('')}`;
 const mm=g.querySelector('.mm'),kids=[...g.querySelectorAll('.kid')];at(mm,600,425,1.5);
 S.upd=(dt,t)=>{at(mm,600,425+Math.sin(t*2)*4,1.5);kids.forEach((k,i)=>{const b=Math.max(0,Math.sin(t*4.2+i*1.05));const p=pos[+k.dataset.i];at(k,p[0],p[1]-b*48,.95);k.firstChild.classList.toggle('up',b>.25)})};
 SW.confetti(80);SW.sfx('win');await Promise.all([say(T.hb,'b'),wait(2200)]);if(!alive(me))return;SW.confetti(50);await Promise.all([say(T.love,'h'),wait(2600)]);if(!alive(me))return;done()}

const PLAY=[row1,row2,play3,round4,play5,row6];
SW.FROG={get S(){return S},step,
 lines(){const a=new Set([...T.i,...Object.entries(T).filter(([k])=>k!=='i').map(([,v])=>v)]);(window.SW_UNITS||[]).forEach(u=>u.W.forEach(([w,img])=>{if(cntb({w,img}))a.add(isL(w))}));return[...a]}};
SW.GAMES.frog={title:'Frog Pond',en:'FROG JUMP',host:'frog',
 story:'Today is the birthday of <b>Mama Frog</b> 🎂! Six little frogs live in 6 different ponds, and they all want to bring a present to the party. Each pond has its own challenge. Help each frog jump across!',
 levels:[{t:'Lime · Morning Lily Pond',d:'⌨️ Type the name of the thing on the pad to make it move'},{t:'Skye · Firefly Pond',d:'✨ Words flash and change, jump in time'},{t:'Mango · Jungle River',d:'🌊 Pads float in lanes, jump letter by letter, dodge the crocodile'},{t:'Berry · Ice Pond',d:'❄️ Remember, snow covers, ice moves, listen and jump'},{t:'Plum · Crocodile Swamp',d:'👅 Catch the letter bugs before the crocodile comes'},{t:'Goldie · Royal Pond',d:'🎤 Talk to the guard in English and go to the party'}],
 start(el,lv){stop();start(el,lv)},stop};
SW.css('fr-css',css);
/* màn giới thiệu: Mama Frog + mỗi level 1 chú ếch */
const IN=SW.intro;SW.intro=function(id){const r=IN.apply(this,arguments);if(id==='frog'){const v=(f,c)=>`<svg class="${c||''}" viewBox="-90 -205 180 225">${FA.frog(f)}</svg>`;const im=$('#game .ihead img.big');if(im)im.outerHTML=v(FA.MAMA,'big bob');$$('#game .lv').forEach((b,i)=>b.insertAdjacentHTML('beforeend',v(FA.FROGS[i])))}return r};
})();
