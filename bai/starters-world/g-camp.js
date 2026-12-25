/* ⛺ ADVENTURE CAMP (chị duyệt demo 24/12) – school trip 6 map, HS là LEADER dẫn đoàn, thầy hướng dẫn nói tiếng Anh.
   L1 Rừng đêm · L2 Hòn đảo · L3 Đền cổ · L4 Thảo nguyên · L5 Trường cũ · L6 Vũ trụ
   Mỗi level nhiều bước nối nhau: nói câu hành động, nghe chỉ đường, tìm đồ/con vật giấu kỹ (💡 xin gợi ý thầy),
   đặt đồ đúng chỗ theo giới từ, đưa đồ, đánh đàn/đếm ngược, gặp nguy hiểm thì trả lời câu hỏi từ vựng unit. */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const CA=window.CA;if(!CA)return;
const {K,R,P,C,E,T,S:SK}=CA;
const HARD=/sw-(movers|flyers)/.test((SW.cfg&&SW.cfg.lid)||'');
/* Flyers: câu thoại nâng cấp (bai/flyers-world/fly.js → SW_CFG.camp) */
const FLY=SW.cfg&&SW.cfg.camp;const TF=x=>{if(!FLY||x==null||typeof x!=='string')return x;return FLY.map[x.replace(/’/g,"'")]||x};
const css=`
.stage.adventure{background:#fff6dc;display:flex;flex-direction:column}
.cp-q{display:flex;gap:.35em;flex-wrap:wrap;padding:.4em .7em;background:#fff;border-bottom:4px solid var(--ink)}
.cp-q span{display:inline-flex;align-items:center;gap:.3em;border:3px solid var(--ink);border-radius:14px;padding:.05em .55em;font-weight:800;font-size:.86rem;background:#f2f2f2;color:#777}
.cp-q span i{font-style:normal;width:1.4em;height:1.4em;border-radius:50%;border:2px solid var(--ink);display:inline-flex;align-items:center;justify-content:center;background:#fff;font-size:.75rem}
.cp-q span.d{background:#d8f5dc;color:#2b7a3a}.cp-q span.d i{background:#3fb68b;color:#fff}
.cp-q span.c{background:#ffe873;color:var(--ink);box-shadow:0 3px 0 var(--ink)}.cp-q span.c i{background:#fff}
.cp-main{display:flex;flex-direction:column;align-items:center;padding:0 .5em 4.5em}
@media(min-width:1000px){.cp-main{flex-direction:row;align-items:flex-start;justify-content:center;gap:.7em}.cp-main .cp-a{width:22em;flex:none;margin-top:.5em;background:#fff;border:4px solid var(--ink);border-radius:20px;box-shadow:0 4px 0 var(--ink);max-height:calc(100vh - 200px);overflow:auto}}
.cp-wrap{position:relative;margin:.5em 0 0;width:min(100%,calc((100vh - 215px) * 12 / 7));flex:0 1 auto;border:5px solid var(--ink);border-radius:22px;overflow:hidden;box-shadow:0 5px 0 var(--ink);background:#24305e}
.cp-sc svg{display:block;width:100%;height:auto;touch-action:manipulation}
.cp-sc .cp-t,.cp-sc .cp-s,.cp-sc .cp-o{cursor:pointer}
.cp-sc .hit{fill:#fff;fill-opacity:.001}
.cp-sc .cp-t.found{animation:cpPop .6s}.cp-sc .cp-t.found>g:first-child{filter:drop-shadow(0 0 6px #ffe873) drop-shadow(0 0 2px #fff)}
.cp-sc .cp-t .ring,.cp-sc .cp-t .tick{display:none}.cp-sc .cp-t.hint2 .ring{display:inline}.cp-sc .cp-t.found .tick{display:inline}.cp-sc .cp-t.found .ring{display:none}
@keyframes cpPop{40%{transform:translateY(-14px)}}
.cp-sc .hide{display:none}
.cp-sc .unlit .tch .fl,.cp-sc .unlit .tch circle{display:none}
.cp-sc .slot{display:none;fill:#ffe873;fill-opacity:.18;stroke:#ffe873;stroke-width:3;stroke-dasharray:7 6}.cp-sc .cp-s.pulse .slot{display:inline}.cp-sc .cp-s.full .slot{display:none}
.cp-sc .cp-s.pulse .slot{animation:cpGl .8s infinite alternate}@keyframes cpGl{to{fill-opacity:.45}}
.cp-sc .cp-o.on{filter:drop-shadow(0 0 8px #ffe873)}
.cp-sc .shake{animation:cpSh .4s}@keyframes cpSh{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
.cp-sc .walkgo{animation:cpWalk .9s ease-in-out}@keyframes cpWalk{50%{transform:translateX(26px) translateY(-6px)}}
.cp-sc .fly{animation:cpFly 1s ease-in forwards}@keyframes cpFly{to{transform:translate(0,-60px) scale(.3);opacity:0}}
.cp-sc .rain line{animation:cpRain .5s linear infinite}@keyframes cpRain{to{transform:translate(-12px,40px)}}
.cp-sc .dim{opacity:.35}
.cp-sc .sway{transform-box:fill-box;transform-origin:50% 100%;animation:cpSway 3.2s ease-in-out infinite}.cp-sc .sway.b{animation-duration:4.1s;animation-delay:-1.3s}.cp-sc .sway.c{animation-duration:2.7s;animation-delay:-.6s}
@keyframes cpSway{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.4deg)}}
.cp-sc .leaf{transform-box:fill-box;transform-origin:50% 100%;animation:cpLeaf 2.2s ease-in-out infinite}@keyframes cpLeaf{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(4deg) scaleY(.97)}}
.cp-sc .fl{transform-box:fill-box;transform-origin:50% 100%;animation:cpFl .35s ease-in-out infinite alternate}@keyframes cpFl{from{transform:scale(1,1) skewX(-4deg)}to{transform:scale(.88,1.14) skewX(5deg)}}
.cp-sc .glow{animation:cpGlow 1.1s ease-in-out infinite alternate}@keyframes cpGlow{from{opacity:.55}to{opacity:.9}}
.cp-sc .ff{animation:cpFF 4s ease-in-out infinite}.cp-sc .ff:nth-child(2n){animation-duration:5.3s;animation-delay:-2s}@keyframes cpFF{0%,100%{transform:translate(0,0);opacity:.3}50%{transform:translate(18px,-22px);opacity:1}}
.cp-sc .walk{animation:cpWk .55s ease-in-out infinite alternate}@keyframes cpWk{to{transform:translateY(-4px)}}
.cp-sc .wave{animation:cpWv 3s ease-in-out infinite}.cp-sc .wave.b{animation-duration:4s;animation-direction:reverse}@keyframes cpWv{50%{transform:translateX(-30px)}}
.cp-sc .bob{animation:cpBob 2.4s ease-in-out infinite}@keyframes cpBob{50%{transform:translateY(-6px) rotate(1.5deg)}}
.cp-sc .snk{transform-box:fill-box;transform-origin:20% 90%;animation:cpSnk 1.6s ease-in-out infinite}@keyframes cpSnk{50%{transform:rotate(-6deg) translateX(-6px)}}
.cp-sc .cloud{animation:cpCl 30s linear infinite}@keyframes cpCl{to{transform:translateX(140px)}}
.cp-sc .smoke{animation:cpSm 3s ease-in-out infinite;transform-box:fill-box}@keyframes cpSm{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}}
.cp-b{position:absolute;left:50%;top:.5em;transform:translateX(-50%);max-width:88%;background:#fff;border:4px solid var(--ink);border-radius:20px;padding:.35em .8em;font-weight:900;font-size:1.12rem;box-shadow:0 4px 0 var(--ink);display:flex;align-items:center;gap:.5em;z-index:3}
.cp-b:empty{display:none}.cp-b .who{font-size:1.5rem}.cp-b .rp{border:2px solid var(--ink);background:#ffd23f;border-radius:50%;width:1.9em;height:1.9em;cursor:pointer;flex:none}
.cp-b.alt{background:#e9ffe6}.cp-b.warn{background:#ffd6d6}
.cp-sc{position:relative}.cp-b{z-index:4}
.cp-trv{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2}
.cp-trv .bg{position:absolute;inset:0;overflow:hidden}.cp-trv .bg svg{display:block;width:100%;height:auto;transform-origin:50% 70%}
.cp-trv .pt{position:absolute;inset:0;width:100%;height:100%}
.cp-m{position:absolute;right:.5em;bottom:.5em;display:flex;gap:.3em;flex-wrap:wrap;justify-content:flex-end;z-index:3}
.cp-m span{background:#fff;border:3px solid var(--ink);border-radius:14px;padding:.05em .5em;font-weight:900;display:inline-flex;align-items:center;gap:.25em;font-size:.95rem}
.cp-m span svg{width:1.7em;height:1.7em}.cp-m span.ok{background:#b8f0a8}
.cp-a{padding:.6em .8em 1em;display:flex;flex-direction:column;align-items:center;gap:.55em;text-align:center}
.cp-a .big{font-size:1.5rem;font-weight:900;background:#fff;border:4px solid var(--ink);border-radius:18px;padding:.25em .8em;box-shadow:0 4px 0 var(--ink)}
.cp-a .vi{color:#666;font-weight:700}
.cp-row{display:flex;gap:.5em;flex-wrap:wrap;justify-content:center;align-items:center}
.cp-arw{width:3.4em;height:3.4em;font-size:1.6rem;border:4px solid var(--ink);border-radius:18px;background:#fff;box-shadow:0 4px 0 var(--ink);cursor:pointer;font-weight:900}
.cp-arw:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ink)}.cp-arw.ok{background:#b8f0a8}.cp-arw.no{background:#ffb3b3}
.cp-trail{display:flex;gap:.3em;min-height:2.2em;font-size:1.4rem}
.cp-op{background:#fff;border:4px solid var(--ink);border-radius:16px;box-shadow:0 4px 0 var(--ink);padding:.35em .8em;font-size:1.15rem;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:.4em;min-width:7em;justify-content:center}
.cp-op svg{width:3em;height:3em}.cp-op img{width:3.4em}.cp-op.on{background:#fff0a8;transform:translateY(-3px)}.cp-op.ok{background:#b8f0a8}.cp-op.no{background:#ffb3b3}
.cp-op.done{opacity:.4;pointer-events:none}
.cp-key{width:3em;height:5.4em;border:4px solid var(--ink);border-radius:0 0 12px 12px;font-weight:900;font-size:1.2rem;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding-bottom:.3em;box-shadow:0 4px 0 var(--ink)}
.cp-key.hit{transform:translateY(4px);box-shadow:0 0 0 var(--ink)}
.cp-num{width:2.8em;height:2.8em;border-radius:50%;border:4px solid var(--ink);font-size:1.3rem;font-weight:900;background:#ffd23f;box-shadow:0 4px 0 var(--ink);cursor:pointer}.cp-num.done{background:#3fb68b;color:#fff;opacity:.5}
.cp-hold{display:flex;align-items:center;gap:.5em;background:#fff8e6;border:3px dashed var(--ink);border-radius:16px;padding:.2em .8em;font-weight:900}.cp-hold svg{width:3em;height:3em}
.cp-tm{font-size:1.4rem;font-weight:900;color:#e8453c}
.cp-a .spk{width:min(36em,100%)}.cp-a .spk-t input{min-width:0;width:100%}
@media(min-width:1000px){.cp-a .cp-row{gap:.4em}.cp-a .cp-op{min-width:5.5em;font-size:1.02rem}.cp-a .qbig img{width:5em}.cp-a .big{font-size:1.2rem}.cp-arw{width:3em;height:3em}.cp-key{width:2.5em;height:4.6em}}
.cp-q img.pxi,.cp-a .qbig img{width:6em}
@media(max-width:700px){.cp-b{font-size:.95rem}.cp-q span{font-size:.72rem}}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S.to.forEach(clearTimeout);S=null}
const wait=ms=>new Promise(r=>{const s=S;const t=setTimeout(()=>{if(S===s)r()},ms);S&&S.to.push(t)});
const alive=s=>S===s&&!S.dead;

/* ---------- câu nói (đều có mp3 Heart/Bella) ---------- */
const DIRW={straight:'go straight ahead',left:'turn left',right:'turn right',north:'go north',south:'go south',east:'go east',west:'go west',up:'fly up',down:'fly down',fleft:'fly left',fright:'fly right'};
const ARW={straight:'⬆️',left:'⬅️',right:'➡️',north:'N',south:'S',east:'E',west:'W',up:'⬆️',down:'⬇️',fleft:'⬅️',fright:'➡️'};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const dirLine=r=>cap(r.map(k=>DIRW[k]).join(', then '))+'!';

/* ---------- vẽ chung ---------- */
const svgWrap=(s)=>`<svg viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg"><defs>${CA.DEFS}<radialGradient id="cpHole"><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient></defs><g id="cpWorld">${s}</g></svg>`;
/* mục tiêu giấu: k = loại, id = mã gợi ý, (hx,hy) = tâm vùng bấm */
const tg=(k,id,svg,hx,hy,r=44)=>`<g class="cp-t" data-k="${k}" data-id="${id}"><g>${svg}</g><circle class="ring" cx="${hx}" cy="${hy}" r="${r+6}" fill="none" stroke="#ffe873" stroke-width="5" stroke-dasharray="10 8"/><g class="tick">${C(hx+r*.7,hy-r*.7,14,'#3fb68b',3)}${T(hx+r*.7,hy-r*.7+6,'✓',18,'#fff')}</g><circle class="hit" cx="${hx}" cy="${hy}" r="${r}"/></g>`;
const obj=(o,svg,extra='')=>`<g class="cp-o" data-o="${o}" ${extra}>${svg}</g>`;
const slot=(s,x,y,w,h,fill)=>`<g class="cp-s" data-s="${s}"><rect class="slot" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><g class="fill hide">${fill}</g><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/></g>`;
const ME=()=>Object.assign({},CA.ME0,(window.GZ&&GZ.load&&GZ.load())||{});
const myName=()=>(SW.myName&&SW.myName())||'ME';
/* đoàn: các bạn + leader + thầy, mặc định góc dưới trái */
function party(o){o=Object.assign({x:60,y:690,h:122,n:3,gap:70,torch:false,hat:null,guide:CA.GUIDE,gx:null},o||{});let s=`<g id="cpParty">`;
 for(let i=0;i<o.n;i++){const k=Object.assign({},CA.KIDS[(i+1)%5]);if(o.hat)Object.assign(k,{hat:o.hat,hatC:o.hatC||k.hatC});s+=CA.person(k,o.x+i*o.gap,o.y-i*3,o.h,o.torch,'walk',-i*.2)}
 const lx=o.x+o.n*o.gap+25,m=ME();if(o.hat)Object.assign(m,{hat:o.hat,hatC:o.meHat||'#ffd23f'});
 s+=`<g id="cpLeader">${CA.person(m,lx,o.y-2,o.h*1.16,o.torch,'walk',0)}${R(lx-70,o.y-22,140,26,'#ffd23f',12,3.5)}${T(lx,o.y-3,esc(myName())+' · LEADER',13,K)}</g>`;
 const gx=o.gx||lx+115;s+=obj('guide',CA.person(Object.assign({},o.guide,o.ghat?{hat:o.ghat}:{}),gx,o.y-6,o.h*1.3,false,'walk',-.3));return s+'</g>'};
const dark=(op=.55)=>`<mask id="cpMask"><rect width="1200" height="700" fill="#fff"/><circle id="cpLight" cx="600" cy="420" r="165" fill="url(#cpHole)"/><circle cx="230" cy="600" r="160" fill="url(#cpHole)"/></mask><rect id="cpDark" width="1200" height="700" fill="#08102a" opacity="${op}" mask="url(#cpMask)" pointer-events="none"/>`;
const flies=n=>{let s='';for(let i=0;i<n;i++)s+=CA.fly(60+(i*137)%1100,300+(i*71)%300);return s};

/* ---------- biểu tượng nhỏ (nút chọn, túi đồ) ---------- */
const ic=(inner,vb='-40 -40 80 80')=>`<svg viewBox="${vb}">${inner}</svg>`;
const ICON={
 grass:ic(`<path d="M-26 26 Q-24 -6 -30 -28 M-10 26 Q-8 -14 -2 -32 M6 26 Q8 -4 18 -26 M20 26 Q22 0 30 -14" fill="none" stroke="#3a8c3a" stroke-width="9" stroke-linecap="round"/>`),
 water:ic(`<path d="M0 -30 C14 -10 24 4 24 14 A24 24 0 0 1 -24 14 C-24 4 -14 -10 0 -30Z" fill="#5bc8f0" ${SK(4)}/><path d="M-10 10 q0 10 10 12" stroke="#fff" stroke-width="4" fill="none"/>`),
 fish:ic(`<path d="M-26 0 C-10 -20 16 -20 24 0 C16 20 -10 20 -26 0Z" fill="#ff8a2b" ${SK(4)}/><path d="M-26 0 L-38 -12 V12Z" fill="#ff8a2b" ${SK(3.5)}/><circle cx="12" cy="-4" r="3" fill="${K}"/>`),
 cake:ic(`<rect x="-26" y="-6" width="52" height="30" rx="5" fill="#ffb3c7" ${SK(4)}/><path d="M-26 4 H26" stroke="#fff" stroke-width="5"/><rect x="-3" y="-26" width="6" height="18" fill="#ffd23f" ${SK(2.5)}/>`),
 icecream:ic(`<path d="M-14 0 L0 32 L14 0Z" fill="#e0a95c" ${SK(3.5)}/><circle cy="-10" r="17" fill="#ffc2d6" ${SK(3.5)}/>`),
 hammer:ic(CA.hammer(0,0,1.1)),nails:ic(CA.nails(0,0,1.4)),bucket:ic(CA.bucket(0,4,1.2)),
 rope:ic(`<circle r="20" fill="none" stroke="#c9a27a" stroke-width="9"/><circle r="20" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="6 6"/>`),
 cloth:ic(`<path d="M-24 -18 L22 -24 L26 16 L-20 22Z" fill="#9fe0ff" ${SK(4)}/><path d="M-12 -6 L14 -10 M-10 6 L16 2" stroke="#fff" stroke-width="4"/>`),
 helmet:ic(`<path d="M-28 14 C-28 -30 28 -30 28 14Z" fill="#f4f8ff" ${SK(4)}/><path d="M-18 6 C-18 -16 18 -16 18 6Z" fill="#5bc0eb" ${SK(3)}/><rect x="-30" y="12" width="60" height="10" rx="4" fill="#ffd23f" ${SK(3)}/>`),
 boots:ic(`<path d="M-28 -24 H-8 V10 H8 V24 H-28Z" fill="#e8453c" ${SK(4)}/><path d="M6 -24 H24 V10 H36 V24 H6" fill="#e8453c" ${SK(4)} transform="translate(-6 0)"/>`),
 gloves:ic(`<path d="M-14 26 V0 C-24 -4 -26 -14 -18 -16 L-12 -10 V-28 h6 V-12 V-30 h6 V-12 V-28 h6 V-8 C4 4 0 14 2 26Z" fill="#f4f8ff" ${SK(3.5)}/>`),
 scarf:ic(`<path d="M-26 -16 C0 -4 0 -4 26 -16 V-4 C0 8 0 8 -26 -4Z M8 -2 V28 H20 V-6" fill="#ff8fb3" ${SK(3.5)}/>`),
 sunglasses:ic(`<circle cx="-15" cy="0" r="12" fill="#333" ${SK(3)}/><circle cx="15" cy="0" r="12" fill="#333" ${SK(3)}/><path d="M-3 -2 H3 M-27 -4 L-36 -10 M27 -4 L36 -10" stroke="${K}" stroke-width="3"/>`),
 vase:ic(CA.vase(0,30,.85)),fan:ic(CA.fan(0,16,.9)),bell:ic(CA.bell(0,24,.9)),coin:ic(CA.coin(0,0,1.4)),scroll:ic(CA.scroll(0,0,1)),key:ic(CA.keyI(4,0,1.4)),
 teddy:ic(CA.teddy(0,16,1)),photo:ic(`<rect x="-28" y="-24" width="56" height="48" rx="5" fill="#c9a27a" ${SK(4)}/><rect x="-20" y="-16" width="40" height="32" fill="#dfe8f5" ${SK(2.5)}/><circle cy="-4" r="7" fill="#999"/><rect x="-9" y="4" width="18" height="10" fill="#999"/>`),
 grasshopper:ic(CA.grasshopper(-6,4,.9)),beetle:ic(CA.beetle(0,0,1,'#7a5233')),butterfly:ic(CA.butterfly(0,0,.9)),
 crab:ic(CA.crab(0,4,.8)),starfish:ic(CA.star(0,0,1)),turtle:ic(CA.turtle(-6,4,.7)),lamb:ic(CA.lamb(6,0,.8)),
 crystalP:ic(CA.crystal(0,10,.8,'#9b7de6')),crystalB:ic(CA.crystal(0,10,.8,'#5bc0eb'))
};
const NAMEK={grasshopper:'grasshopper',beetle:'beetle',butterfly:'butterfly',crab:'crab',starfish:'starfish',turtle:'turtle',vase:'vase',fan:'fan',bell:'bell',coin:'coin',lamb:'lamb',key:'key',teddy:'teddy bear',crystalP:'purple crystal',crystalB:'blue crystal'};

/* =================== CẢNH 1 · RỪNG ĐÊM =================== */
function scForest(){const {pine,tree,bigTree,camoG,camoB,camoF,flower,leafy,fern,signpost,snake}=CA;
 let s=`<rect width="1200" height="700" fill="#24305e"/>`;for(let y=0;y<260;y+=36)s+=`<rect y="${y}" width="1200" height="18" fill="#2a3768"/>`;
 s+=C(1010,90,42,'#fff3b0',4)+C(1028,80,38,'#24305e',0)+[[150,60],[330,110],[560,50],[720,120],[880,40],[1130,150]].map(([x,y])=>`<path d="M${x} ${y-8} l2.5 6 6 .5 -4.5 4 1.5 6 -5.5 -3 -5.5 3 1.5 -6 -4.5 -4 6 -.5z" fill="#ffd23f"/>`).join('');
 for(let i=0;i<14;i++)s+=pine(40+i*90,330,.85+(i%3)*.12,'#2f5d57','sway '+['','b','c'][i%3]);
 s+=`<rect y="250" width="1200" height="110" fill="url(#fog)"/>`+P('M-10 330 H1210 V710 H-10Z','#2f7a4a',0)+P('M-10 330 H1210','none',4);
 s+=`<path d="M-10 640 C300 610 600 600 760 520 C840 480 860 400 840 330 H890 C920 400 900 490 820 560 C660 680 360 690 -10 700Z" fill="#b98a55" ${SK(4)}/>`;
 s+=bigTree(110,470,1.05,'#3f9a5a','#4fb36a','','sway')+tg('grasshopper','g0',camoG(140,332,.85,'#45a362','#2f7a4a',-15)+leafy(162,340,12,'#3f9a5a'),146,334,40);
 s+=tree(300,400,.75,'#3a8c55','#45a362','sway b')+tree(470,380,.62,'#367f55','#3f9a5a','sway c');
 s+=bigTree(1090,500,1.1,'#3f9a5a','#4fb36a','','sway b')+tg('beetle','b0',camoB(1094,430,.6,'#6b4a2f','#4a3120',8),1094,430,36)+tree(940,380,.7,'#367f55','#3f9a5a','sway');
 const bsh=(x,y,k,inn='')=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="leaf">${C(-34,-22,30,'#3fa66a')}${C(34,-22,30,'#3fa66a')}${C(0,-42,36,'#56c07a')}${inn}${P('M-60 0 H60',undefined,4)}</g></g>`;
 s+=bsh(390,560,.95)+bsh(720,610,1.1)+bsh(960,580,1)+bsh(230,600,.9);
 s+=bsh(560,520,1)+tg('grasshopper','g1',camoG(548,482,.7,'#56c07a','#3a9a5f',10)+leafy(532,488,13,'#3fa66a'),552,484,40);
 s+=R(600,600,180,38,'#8a5a32',19,4)+E(600,619,15,19,'#c9a27a',4)+P('M640 612 h40 M700 626 h50','none',2.5)+tg('beetle','b1',camoB(735,612,.55,'#86603b','#5e3f24',-80),735,612,34);
 [[860,520,'#ff9ec4'],[900,505,'#ffb3d1'],[935,525,'#ff9ec4'],[880,545,'#ffb3d1'],[955,500,'#ff9ec4'],[915,550,'#ffb3d1']].forEach(([x,y,c])=>s+=flower(x,y,.75,c));
 s+=tg('butterfly','f0',camoF(910,528,.48,'#ff9ec4'),910,528,40);
 s+=signpost(1010,470)+fern(500,700,1,'#56c07a')+fern(1180,700,.9,'#56c07a')+fern(660,520,.7,'#56c07a');
 s+=`<g id="cpSnake" class="hide">${snake(840,665,.85)}</g>`;
 s+=party({torch:true})+flies(14)+dark();return svgWrap(s)}
/* =================== CẢNH 2 · ĐẢO =================== */
function scIsland(){const {palmG,coral,starC,rock,turtleC,shellP,crabS,tent,jelly}=CA;
 let s=`<rect width="1200" height="700" fill="#8fd8ff"/>`;for(let y=0;y<220;y+=36)s+=`<rect y="${y}" width="1200" height="18" fill="#9fe0ff"/>`;
 s+=C(150,80,40,'#ffd23f',4)+`<g class="cloud">${A2.cloud(420,70,.7)+A2.cloud(760,110,.55)}</g>`;
 s+=`<rect y="210" width="1200" height="500" fill="url(#sea)"/>`+P('M-10 210 H1210','none',4)+P('M860 215 Q930 160 1000 195 Q1050 170 1110 215Z','#6cc566',3.5);
 for(let i=0;i<3;i++)s+=`<g class="wave ${i%2?'b':''}">`+[...Array(9)].map((_,k)=>P(`M${k*150-40+i*40} ${240+i*36} q20 -12 40 0 q20 12 40 0`,'none',3.5).replace(`stroke="${K}"`,'stroke="#fff"')).join('')+'</g>';
 s+=`<g id="cpJelly" class="hide">${jelly(380,300,1)+jelly(470,330,.7)}</g>`;
 s+=`<path d="M560 300 C700 280 860 300 960 330 C900 370 700 380 560 360Z" fill="#7fd3e8" opacity=".7"/>`;
 [[640,350,'#ff9d4a'],[690,340,'#ffb35c'],[735,352,'#ff9d4a'],[780,342,'#ffb35c'],[830,352,'#ff9d4a']].forEach(([x,y,c])=>s+=coral(x,y,.8,c));
 s+=tg('starfish','s0',starC(712,326,.5,'#ffa24f','#d9762a',20),712,326,34);
 s+=`<path d="M-10 400 C200 360 420 380 620 370 C820 360 1000 380 1210 350 V710 H-10Z" fill="#f6dc9a" ${SK(4)}/>`;
 for(let i=0;i<40;i++)s+=`<circle cx="${(i*197)%1200}" cy="${420+(i*67)%270}" r="${2+i%3}" fill="#e3c27a"/>`;
 s+=palmG(70,520,1,'sway')+palmG(1130,500,.95,'sway b');
 s+=rock(930,480,70,60)+rock(1060,486,60,52,'#7f8a7a')+tg('turtle','t0',turtleC(992,480,.6)+rock(1010,492,26,20,'#8f9a8a'),995,470,40);
 [[460,580,'#ffd0c2'],[490,595,'#f7e6c4'],[515,575,'#ffc2b3'],[545,592,'#f2dcb4'],[478,610,'#ffd0c2'],[530,615,'#f7e6c4']].forEach(([x,y,c])=>s+=shellP(x,y,.6,c));
 s+=tg('starfish','s1',starC(506,620,.42,'#f2c98a','#c99a55',-10),506,620,30);
 s+=tg('crab','c0',crabS(640,520,.7)+`<path d="M600 528 q40 -8 80 0" stroke="#f6dc9a" stroke-width="10" fill="none"/>`,640,512,36);
 s+=tg('crab','c1',crabS(810,630,.6)+`<g class="leaf">${[-30,-12,6,24].map(a=>`<path d="M${810+a} 640 q${a*.3} -30 ${a*.6+6} -54" stroke="#4f8a4a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${810+a} 640 q${a*.3} -30 ${a*.6+6} -54" stroke="#6fbf62" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`,810,615,40);
 // trại: túi lều + củi (trước) → lều + lửa (sau)
 s+=`<g id="cpTentBag">${R(620,410,70,40,'#ff8a2b',14,4)+R(700,416,60,34,'#3567c9',14,4)}</g><g id="cpTents" class="hide">${tent(640,450,'#ff8a2b')+tent(790,440,'#3567c9')}</g>`;
 s+=`<g id="cpWood">${P('M880 600 L960 584 M880 584 L960 600','none',12)}</g><g id="cpFire" class="hide" transform="translate(920 596)"><circle r="70" fill="url(#tg)" class="glow"/><g class="fl">${P('M0 -60 C24 -30 22 0 0 6 C-22 0 -24 -30 0 -60Z','#ff8a2b',3.5)}<path d="M0 -36 C10 -20 10 -6 0 0 C-10 -6 -10 -20 0 -36Z" fill="#ffd23f"/></g></g>`;
 s+=`<g id="cpRunner" class="hide">${CA.person(Object.assign({},CA.KIDS[0],{face:'grin'}),330,400,110,false,'walk',0)}</g>`;
 s+=party({hat:'bucket',hatC:'#ffd23f',meHat:'#ffd23f',ghat:'straw'});
 s+=`<g transform="translate(1140 650)">${C(0,0,36,'#fff',4)}${T(0,-14,'N',15,'#e8453c')}${T(0,28,'S',13)}${T(-24,6,'W',13)}${T(24,6,'E',13)}${P('M0 -8 L7 6 L0 2 L-7 6Z','#e8453c',2.5)}</g>`;
 return svgWrap(s)}
/* =================== CẢNH 3 · ĐỀN CỔ =================== */
function scTemple(){const {vase,bell,fan,scroll,coin,lanternR,incense}=CA;
 let s=`<rect width="1200" height="700" fill="#7a2f22"/>`;for(let x=0;x<1200;x+=60)s+=`<rect x="${x}" y="70" width="30" height="400" fill="#843528"/>`;
 s+=P('M-10 0 H1210 V70 C1100 70 1080 100 1040 110 H160 C120 100 100 70 -10 70Z','#2d3b36',4)+P('M160 110 H1040 V128 H160Z','#e0a92e',4);
 for(let x=180;x<1040;x+=40)s+=P(`M${x} 70 V104`,'none',2.5).replace(`stroke="${K}"`,'stroke="#4b5c55"');
 s+=tg('bell','be',bell(330,126,.42,'#e8b53a'),330,112,30);
 s+=R(40,110,56,380,'#c8322a',4,4)+R(1104,110,56,380,'#c8322a',4,4)+R(30,470,76,24,'#e0a92e',4,4)+R(1094,470,76,24,'#e0a92e',4,4);
 s+=tg('fan','fa',fan(68,300,.5,'#d63a30'),68,288,32);
 s+=lanternR(220,180,1)+lanternR(600,170,.8)+lanternR(1000,180,.9);
 s+=R(440,330,320,24,'#5a2a1e',4,4)+R(460,354,280,110,'#6b3224',4,4)+P('M480 380 H720 M480 410 H720','none',2.5);
 s+=`<g id="cpInc">${incense(600,330,1.1)}</g>`+R(480,280,16,50,'#fff3e0',3,3)+R(704,280,16,50,'#fff3e0',3,3);
 s+=`<g id="cpBox">${CA.box(600,470,false)}</g><g id="cpBoxO" class="hide">${CA.box(600,470,true)}</g>`;
 // kệ 3 tầng · 6 chỗ (2 chỗ có đồ sẵn: ấm trà, sách)
 s+=R(800,170,280,300,'#8a5a32',8,4);[250,340,430].forEach(y=>s+=R(812,y,256,14,'#6b4a2f',3,3));
 const pot=`<g>${P('M890 335 C870 335 866 312 878 304 H922 C934 312 930 335 910 335Z','#3fb68b',3.5)}${P('M922 312 q16 -2 14 12','none',3.5)}${R(888,294,24,10,'#3fb68b',3,3)}</g>`;
 const books=`<g>${R(870,384,16,46,'#e8453c',2,3)}${R(888,390,16,40,'#3567c9',2,3)}${R(906,380,16,50,'#ffd23f',2,3)}</g>`;
 s+=slot('t-l',822,180,120,68,bell(882,248,.6))+slot('t-r',948,180,120,68,vase(1008,248,.55));
 s+=pot+slot('m-r',948,270,120,68,fan(1008,334,.6));
 s+=books+slot('b-r',948,360,120,68,coin(1008,406,.8));
 s+=`<rect x="822" y="270" width="120" height="68" fill="none"/><rect x="822" y="360" width="120" height="68" fill="none"/>`;
 s+=`<rect y="490" width="1200" height="220" fill="#b07a4a"/>`;for(let y=490;y<710;y+=34)s+=P(`M0 ${y} H1200`,'none',2.5);
 s+=`<rect x="330" y="500" width="540" height="200" rx="10" fill="#c8322a" opacity=".85" ${SK(3)}/><rect x="350" y="515" width="500" height="170" rx="6" fill="none" stroke="#e0a92e" stroke-width="4"/>`;
 s+=tg('coin','co',coin(846,520,.5),846,520,28);
 // chậu hoa xanh trắng giống bình cổ
 const pot2=(x,c)=>`<g>${P(`M${x-24} 640 C${x-34} 600 ${x-26} 580 ${x-14} 574 H${x+14} C${x+26} 580 ${x+34} 600 ${x+24} 640Z`,c,4)}${P(`M${x-26} 604 C${x-10} 612 ${x+10} 612 ${x+26} 604`,'none',3).replace(`stroke="${K}"`,'stroke="#fff"')}<g class="leaf">${C(x-10,560,16,'#3fa66a')}${C(x+12,556,14,'#56c07a')}</g></g>`;
 s+=pot2(960,'#3567c9')+pot2(1040,'#4a76d6')+tg('vase','va',vase(1000,646,.6,'#3a6ad0','#fff'),1000,618,34)+pot2(1100,'#3567c9');
 s+=obj('keeper',CA.person(CA.KEEPER,1150,690,170,false,'walk',-.5));
 s+=party({});return svgWrap(s)}
/* =================== CẢNH 4 · THẢO NGUYÊN =================== */
function scFarm(){const {lamb,lambC,daisy,hay}=CA;
 let s=`<rect width="1200" height="700" fill="#9fe0ff"/>`;for(let y=0;y<240;y+=36)s+=`<rect y="${y}" width="1200" height="18" fill="#aee6ff"/>`;
 s+=`<g class="cloud">${A2.cloud(300,70,.6)}</g><g id="cpStorm" class="hide">${P('M760 120 C760 70 820 50 860 80 C880 30 980 30 1000 80 C1040 50 1120 70 1110 120Z','#6f7a8e',4)}</g>`;
 s+=P('M-10 300 C200 220 420 260 600 240 C820 220 1000 270 1210 230 V710 H-10Z','#8fd36a',4)+P('M-10 380 C260 330 520 370 760 340 C960 320 1100 350 1210 330 V710 H-10Z','#6fbf55',4);
 // cừu lẫn trên đồi giữa các tảng đá trắng
 [[300,300],[350,290],[420,296]].forEach(([x,y])=>s+=E(x,y,22,14,'#f1efe6',3));s+=tg('lamb','l0',lambC(386,286,.42),382,284,30);
 s+=`<path d="M-10 470 C200 440 360 500 560 470 C760 440 900 480 1210 450 V500 C900 530 760 490 560 520 C360 550 200 490 -10 520Z" fill="#5bc8f0" ${SK(4)}/>`;
 s+=R(280,440,80,96,'#b07a4a',6,4)+[460,476,492,508,524].map(y=>P(`M280 ${y} H360`,'none',2.5)).join('')+P('M276 436 V540 M364 436 V540','none',5);
 s+=R(880,200,200,150,'#d0463a',6,4)+P('M870 205 L980 140 L1090 205Z','#7a2f22',4)+obj('door',R(950,270,60,80,'#fff3e0',4,4)+P('M950 270 L1010 350 M1010 270 L950 350','none',4))+`<g id="cpDoorC" class="hide">${R(950,270,60,80,'#8a3b2a',4,4)}</g>`;
 for(let x=660;x<880;x+=36)s+=R(x,300,12,60,'#fff3e0',3,3);s+=P('M660 318 H760 M660 342 H760 M800 318 H880 M800 342 H880','none',5);
 s+=`<g id="cpBroken">${P('M772 360 L786 318 M790 360 L776 330','none',5)}</g><g id="cpFixed" class="hide">${P('M760 318 H800 M760 342 H800','none',5)}${R(774,300,12,60,'#fff3e0',3,3)}</g>`;
 s+=`<g id="cpPen" class="hide">${lamb(700,292,.5)+lamb(740,296,.5,-1)+lamb(840,292,.5,-1)+lamb(810,298,.45)+lamb(860,300,.45)}</g>`;
 s+=hay(130,420,.9)+tg('lamb','l1',lambC(176,394,.45),176,392,30)+hay(200,410,.6);
 [[600,580],[660,620],[720,570],[760,640],[640,670],[700,690],[560,640],[790,590],[830,640],[600,690]].forEach(([x,y])=>s+=daisy(x,y,.8));
 s+=tg('lamb','l2',lambC(716,628,.5),712,624,32);
 s+=tg('lamb','l3',`<g class="leaf">${[...Array(10)].map((_,i)=>`<path d="M${1040+i*14} 700 q${(i%3-1)*8} -50 ${(i%3-1)*14} -80" stroke="#4f9a3e" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`+lambC(1100,668,.5)+`<g class="leaf">${[...Array(6)].map((_,i)=>`<path d="M${1070+i*16} 700 q${(i%2?6:-6)} -40 ${(i%2?12:-8)} -64" stroke="#5fae4a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`,1100,664,34);
 s+=tg('lamb','l4',`<g>${C(470,250,18,'#fff',0)}${C(492,242,16,'#fff',0)}</g>`+lambC(560,262,.4),558,258,28);
 s+=`<g id="cpHays">${[[440,430],[520,420],[600,436]].map(([x,y],i)=>obj('hay',hay(x,y,.45),`data-i="${i}"`)).join('')}</g>`;
 s+=obj('farmer',CA.person(CA.FARMER,1010,520,170,false,'walk',-.4));
 s+=`<g id="cpRain" class="hide rain">${[...Array(40)].map((_,i)=>`<line x1="${(i*131)%1240}" y1="${(i*53)%600}" x2="${(i*131)%1240-10}" y2="${(i*53)%600+30}" stroke="#5b8fd8" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;
 s+=`<g id="cpPicnic" class="hide">${R(380,560,260,70,'#e8453c',10,4)}${[400,440,480,520,560,600].map(x=>R(x,560,20,70,'#fff',0,0)).join('')}${R(380,560,260,70,'none',10,4)}</g>`;
 s+=party({hat:'cap',gx:560});return svgWrap(s)}
/* =================== CẢNH 5 · TRƯỜNG CŨ =================== */
function scSchool(){const {teddy,ghost}=CA;
 let s=`<rect width="1200" height="700" fill="#3a3550"/>`;for(let x=0;x<1200;x+=50)s+=`<rect x="${x}" y="0" width="25" height="470" fill="#413c5a"/>`;
 s+=R(470,70,200,160,'#1d2340',8,5)+P('M570 70 V230 M470 150 H670','none',5)+C(620,112,24,'#fff3b0',0)+C(632,104,22,'#1d2340',0);
 s+=P('M1200 0 L1120 0 M1200 0 L1200 80 M1200 0 L1130 70 M1150 0 Q1170 30 1200 30 M1130 0 Q1160 50 1200 60','none',2).replace(`stroke="${K}"`,'stroke="#c8c4d8"');
 s+=obj('board',R(80,90,330,190,'#2f4a3a',8,5)+R(70,280,350,14,'#8a5a32',3,4)+`<g id="cpClue" class="hide">${T(245,150,'♪  ♫  ♪',40,'#f4f8ff')+T(245,200,'C – E – G – C',26,'#ffe873')+T(245,248,'Play me to open the door!',16,'#dfe8e0','middle',700)}</g>`);
 s+=R(720,250,330,190,'#1f1a17',10,4)+R(740,330,290,40,'#fff',2,3)+[...Array(13)].map((_,i)=>P(`M${762+i*22} 330 V370`,'none',2)).join('')+[...Array(10)].map((_,i)=>i%7==2||i%7==6?'':R(754+i*28,330,14,24,K,2,0)).join('')+R(760,270,90,40,'#f6e7c1',2,3)+P('M770 282 H840 M770 296 H826','none',2);
 // chỗ treo ảnh
 s+=slot('above-piano',830,150,110,90,`<g>${R(840,158,90,74,'#c9a27a',5,4)+R(852,170,66,50,'#dfe8f5',3,3)+C(885,190,10,'#999',2)+R(872,202,26,16,'#999',3,2)}</g>`);
 s+=slot('between',418,120,48,90,'')+slot('door-side',1090,140,90,90,'');
 s+=R(1080,250,110,220,'#5a4636',6,4)+C(1100,360,6,'#ffd23f',2.5);
 s+=`<rect y="470" width="1200" height="240" fill="#6b5442"/>`;for(let y=470;y<710;y+=34)s+=P(`M0 ${y} H1200`,'none',2.5).replace(`stroke="${K}"`,'stroke="#4b3a2e"');
 s+=R(480,420,200,22,'#8a5a32',4,4)+P('M496 442 V520 M664 442 V520','none',6)+R(900,520,150,18,'#8a5a32',4,4)+P('M914 538 V600 M1036 538 V600','none',6);
 s+=tg('key','k0',`<g transform="translate(640 432) scale(.55)">${CA.keyI(0,0,1).replace(/#ffd23f/g,'#8a6a3a').replace(/#fff8e6/g,'#6b5442')}</g>`,640,432,30);
 s+=tg('teddy','td',teddy(1060,452,.5,'#4b3a40','#2c2530',2.4),1060,440,32);
 s+=`<g id="cpGhost" class="hide">${ghost(980,200,1.05)}</g>`;
 s+=`<g id="cpCapsule" class="hide">${R(540,560,120,80,'#ffd23f',10,4)}${T(600,612,'⭐',30)}</g>`;
 s+=party({hat:null});s+=dark(.5);return svgWrap(s)}
/* =================== CẢNH 6 · VŨ TRỤ =================== */
function scSpace(){const {crystal,alien,rocket,rockP,plantA}=CA;
 let s=`<rect width="1200" height="700" fill="#1b1442"/>`;for(let y=0;y<380;y+=36)s+=`<rect y="${y}" width="1200" height="18" fill="#22195a"/>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${(i*211)%1200}" cy="${(i*97)%360}" r="${1+i%3}" fill="#fff" ${i%4?'':'class="glow"'}/>`;
 s+=C(400,110,50,'#ff8fb3',4)+E(400,110,80,16,'none',4)+C(180,90,26,'#ffd23f',4);
 s+=`<g id="cpRocks" class="hide">${[[700,120,30],[900,200,22],[1050,90,26]].map(([x,y,r])=>C(x,y,r,'#8a7a6a',4)+C(x-r*.3,y-r*.2,r*.25,'#6e604f',0)).join('')}</g>`;
 s+=`<path d="M-10 380 C200 340 420 370 640 350 C860 330 1020 360 1210 340 V710 H-10Z" fill="#8a6ad8" ${SK(4)}/>`+`<path d="M-10 470 C300 440 600 470 900 450 C1050 440 1150 455 1210 450 V710 H-10Z" fill="#9b7de6" ${SK(4)}/>`;
 [[200,520,60],[700,620,80],[1000,560,50],[420,430,40]].forEach(([x,y,r])=>s+=E(x,y,r,r*.3,'#7a5ac8',3.5));
 s+=rockP(560,520,70,60)+tg('crystalP','p0',crystal(586,500,.5,'#9b7de6','#5e44a8',2.4),586,494,28)+rockP(640,540,50,44);
 s+=rockP(470,640,60,40)+tg('crystalP','p1',crystal(500,622,.42,'#a98aef','#6c4fb8',2.4),500,616,26)+rockP(452,646,30,22);
 s+=rockP(240,430,50,40)+tg('crystalP','p2',crystal(262,416,.36,'#8a6ad8','#5e44a8',2.2),262,412,24);
 s+=plantA(140,470,1)+plantA(860,470,.8)+tg('crystalB','u0',crystal(846,412,.42,'#5bc0eb','#3d8fb8',2.4),846,406,26)+plantA(1150,520,1.1);
 s+=`<g id="cpOurRocket">${rocket(560,430,.6,false)}</g>`;
 s+=`<g id="cpRkB">${rocket(960,460,.85,true)}</g><g id="cpRkF" class="hide">${rocket(960,460,.85,false)}</g>`;
 s+=`<g id="cpAlien" class="hide">${alien(1080,640,.9)}</g>`;
 s+=party({hat:'helmet',hatC:'#f4f8ff',meHat:'#ffd23f',ghat:'helmet',x:110,gx:480});
 s+=`<g id="cpFlash" class="hide"><rect width="1200" height="700" fill="#fff" opacity=".85"/></g>`;
 return svgWrap(s)}

/* =================== LEVEL =================== */
const GL=t=>({type:'fx',t});
const LV=[
 {t:'Night Forest',d:'Light the torch · follow the guide · find insects hiding in the dark · scare the snake',map:'FOREST',scene:scForest,
  hint:{g0:'Look up! A grasshopper is in the big tree on the left.',g1:'There is a grasshopper in the bush in the middle, near the path.',b0:'Look at the big tree on the right. A beetle is on it.',b1:'Look at the log. There is a beetle on it.',f0:'The butterfly is in the pink flowers, under the tree on the right.'},
  steps:[
   {q:'Light the torch',type:'say',g:"It's dark! Let's light the torch.",t:"Let's light the torch.",vi:'Mình đốt đuốc nào!',fx:sc=>sc.querySelector('#cpParty').classList.remove('unlit'),pre:sc=>sc.querySelector('#cpParty').classList.add('unlit')},
   {q:'Follow the guide',type:'dir',keys:['straight','left','right'],rounds:HARD?[['straight','left'],['right','straight'],['left','right'],['straight','right']]:[['straight'],['left'],['straight','right']]},
   {q:'Find the insects',type:'find',light:true,g:'Find two grasshoppers, two beetles and one butterfly!',need:{grasshopper:2,beetle:2,butterfly:1}},
   {q:'Snake!',type:'quiz',n:HARD?4:3,show:'#cpSnake',g:"Look! A snake! It's very dangerous! Answer the questions to scare it away!",win:"Hooray! The snake is gone!",foe:'#cpSnake'},
   GL('Well done! We found all the insects. Let’s go back to the camp.')]},
 {t:'The Island',d:'Put up the tents · make a campfire · follow the compass · find sea animals · watch out for jellyfish',map:'ISLAND',scene:scIsland,
  hint:{s0:'Look in the sea. A starfish is in the orange coral.',s1:'A starfish is in the shells, near the teacher.',c0:'A crab is in the sand, in the middle of the beach. Look for its eyes!',c1:'A crab is under the green seaweed.',t0:'The turtle is between the two big rocks, on the right, near the sea.'},
  steps:[
   {q:'Put up the tent',type:'say',g:"We're on the island! Let's put up the tent.",t:"Let's put up the tent.",vi:'Mình dựng lều nào!',fx:sc=>{sc.querySelector('#cpTentBag').classList.add('hide');sc.querySelector('#cpTents').classList.remove('hide')}},
   {q:'Make a campfire',type:'say',g:"Good job! Now let's make a campfire.",t:"Let's make a campfire.",vi:'Mình nhóm lửa trại nào!',fx:sc=>{sc.querySelector('#cpWood').classList.add('hide');sc.querySelector('#cpFire').classList.remove('hide')}},
   {q:'Follow the compass',type:'dir',keys:HARD?['north','south','east','west']:['straight','left','right'],rounds:HARD?[['north','east'],['south','west'],['east','north'],['west','south']]:[['left','straight'],['right'],['straight','left']]},
   {q:'Find sea animals',type:'find',g:'Find two crabs, two starfish and one turtle!',need:{crab:2,starfish:2,turtle:1}},
   {q:'Jellyfish!',type:'choose',show:'#cpJelly,#cpRunner',who:'🧒',g:'Oh no! Your friend is running into the sea. There are jellyfish! What do you say?',opts:[{t:"Don't swim here! It's dangerous!",ok:1},{t:"Let's swim! It's fun!"},{t:'Look at the turtle!'}],after:sc=>sc.querySelector('#cpRunner').classList.add('hide')},
   {q:'Quiz',type:'quiz',n:HARD?3:2,g:'Good! Now answer the jellyfish questions to keep them away!',win:'Great! The jellyfish swim away.',foe:'#cpJelly'},
   GL("Fantastic! Let's sit by the campfire and sing a song.")]},
 {t:'Old Temple',d:'Find 4 old things · clean them · put them on the right shelf (prepositions) · open the old box · give the scroll · light the incense',map:'TEMPLE',scene:scTemple,
  hint:{va:'The old vase is with the flower pots, on the right.',fa:'The red fan is on the red pillar, on the left.',be:'Look up! The bell is on the roof, above the lantern on the left.',co:'The coin is on the red carpet, in the corner, near the shelf.'},
  steps:[
   {q:'Find 4 old things',type:'find',g:'Welcome to the old temple! Find the old vase, the fan, the bell and the coin.',need:{vase:1,fan:1,bell:1,coin:1}},
   {q:'Clean them',type:'clean',g:"They're very dirty. Let's clean them!",items:['vase','fan','bell','coin']},
   {q:'Put them on the shelf',type:'place',list:[{i:'bell',s:'t-l',t:'Put the bell on the top shelf, on the left.'},{i:'vase',s:'t-r',t:'Put the vase on the top shelf, next to the bell.'},{i:'fan',s:'m-r',t:'Put the fan on the middle shelf, next to the green teapot.'},{i:'coin',s:'b-r',t:'Put the coin on the bottom shelf, next to the books.'}]},
   {q:'Open the old box',type:'quiz',n:HARD?4:3,g:'Look! The old box has a lock. Answer the questions to open it!',win:'Click! The box is open. There is a scroll in it.',after:sc=>{sc.querySelector('#cpBox').classList.add('hide');sc.querySelector('#cpBoxO').classList.remove('hide')}},
   {q:'Give the scroll',type:'tap',o:'keeper',hold:'scroll',g:'Give the scroll to the keeper, please.',wrong:'Listen again. Who is the keeper?'},
   {q:'Light the incense',type:'say',who:'👵',g:'Thank you, children! Now, light the incense with me.',t:"Let's light the incense.",vi:'Mình thắp nhang nào!',fx:sc=>{sc.querySelector('#cpInc').innerHTML=CA.incense(600,330,1.1)+'<circle cx="600" cy="270" r="80" fill="url(#tg)" class="glow"/>'}},
   GL('Wonderful! The temple is beautiful again. Thank you for your help!')]},
 {t:'The Meadow',d:'Find 5 lost lambs · take them home · feed them · fix the fence · rain is coming: put the hay away and close the door',map:'GRASSLAND',scene:scFarm,
  hint:{l0:'A lamb is on the hill, with the white rocks.',l1:'Look at the haystacks on the left. A lamb is behind them.',l2:'A lamb is in the white flowers, in the middle.',l3:'A lamb is in the long grass, in the corner on the right.',l4:'Look at the hill near the clouds. A small lamb is there.'},
  steps:[
   {q:'Find 5 lost lambs',type:'find',who:'👨‍🌾',g:'Help! My five lambs are lost. Can you find them?',need:{lamb:5}},
   {q:'Take them home',type:'dir',keys:['straight','left','right'],rounds:HARD?[['straight','right'],['left','straight'],['right','left']]:[['straight'],['right'],['straight','left']],intro:'Cross the bridge and take the lambs home.',after:sc=>sc.querySelector('#cpPen').classList.remove('hide')},
   {q:'Feed the lambs',type:'choose',multi:1,who:'👨‍🌾',g:'Sheep eat grass. Give the lambs some grass and some water.',opts:[{i:'grass',t:'grass',ok:1},{i:'water',t:'water',ok:1},{i:'fish',t:'fish'},{i:'cake',t:'cake'},{i:'icecream',t:'ice cream'}]},
   {q:'Fix the fence',type:'choose',multi:1,who:'👨‍🌾',g:'The fence is broken! Can you pass me the hammer and the nails, please?',opts:[{i:'hammer',t:'hammer',ok:1},{i:'nails',t:'nails',ok:1},{i:'bucket',t:'bucket'},{i:'rope',t:'rope'}]},
   {q:'Here you are!',type:'say',t:'Here you are!',vi:'Của bác đây ạ!',fx:sc=>{sc.querySelector('#cpBroken').classList.add('hide');sc.querySelector('#cpFixed').classList.remove('hide')}},
   {q:'Rain is coming!',type:'tap',o:'hay',n:3,timer:HARD?20:30,show:'#cpStorm',g:'Oh no! Rain is coming! Put the hay in the barn, quick!',then:{o:'door',g:'Now close the barn door!'}},
   {q:'Say thank you',type:'say',show:'#cpPicnic',who:'👨‍🌾',g:"Thank you, children! Let's have a picnic.",t:'Thank you very much!',vi:'Cảm ơn bác nhiều ạ!'},
   GL('What a great day on the farm!')]},
 {t:'The Old School',d:'Find the key · read the code · meet the ghost · find the teddy bear · play C–E–G–C · hang the picture back',map:'OLD SCHOOL',scene:scSchool,
  hint:{k0:'The old key is on the desk in the middle.',td:'The teddy bear is next to the piano, in the dark corner.'},
  steps:[
   {q:'Find the key',type:'find',light:true,g:'This is our old school. Find the old key to the music room.',need:{key:1}},
   {q:'Read the clue',type:'tap',o:'board',g:"We're in the music room. Look at the board!",fx:sc=>sc.querySelector('#cpClue').classList.remove('hide'),after:'Play C, E, G, C to open the door!'},
   {q:'Meet the ghost',type:'say',show:'#cpGhost',who:'👻',g:'Boo-hoo! I lost my teddy bear.',t:"What's the matter? Can we help you?",vi:'Có chuyện gì vậy? Tụi mình giúp bạn nhé?'},
   {q:'Find the teddy',type:'find',light:true,who:'👻',g:'Please find my teddy bear!',need:{teddy:1}},
   {q:'Play the piano',type:'seq',g:'Now play the piano: C, E, G, C!',keys:['C','D','E','F','G','A','B'],order:['C','E','G','C']},
   {q:'Put the photo back',type:'place',list:[{i:'photo',s:'above-piano',t:'Put the old photo on the wall, above the piano.'}]},
   GL('Thank you! You are my best friends! Here is a time capsule for you.')]},
 {t:'Space Trip',d:'Put on space suits · count down · fly past the rocks · meet an alien friend · find crystals to fix the rocket',map:'SPACE',scene:scSpace,
  hint:{p0:'A purple crystal is on the big rock, in the middle.',p1:'A purple crystal is on the small rocks, at the bottom.',p2:'A purple crystal is on the rock on the left, near the pink plant.',u0:'The blue crystal is on the plant, next to the broken rocket.'},
  steps:[
   {q:'Put on your space suit',type:'choose',seq:1,g:'We are going to space! Put on your helmet.',opts:[{i:'helmet',t:'helmet',ok:1},{i:'scarf',t:'scarf'},{i:'sunglasses',t:'sunglasses'}],more:[{g:'Put on your boots.',ok:'boots'},{g:'Put on your gloves.',ok:'gloves'}],all:['helmet','boots','gloves','scarf','sunglasses']},
   {q:'Count down',type:'seq',num:1,g:"Let's count down from ten. Ten, nine, eight…",keys:['1','2','3','4','5','6','7','8','9','10'],order:['10','9','8','7','6','5','4','3','2','1'],after:'Blast off!',show:'#cpRocks'},
   {q:'Fly! No rocks!',type:'dir',keys:['up','down','fleft','fright'],rounds:HARD?[['up','fright'],['down','fleft'],['fright','up'],['fleft','down']]:[['up'],['fright'],['down'],['fleft']]},
   {q:'Meet a new friend',type:'qa',show:'#cpAlien',who:'👽',list:[{g:"Hello! What's your name?",opts:['My name is {NAME}.',"It's green.",'I like apples.'],ok:0},{g:'How old are you?',opts:["I'm fine, thank you.","I'm eight.","It's a rocket."],ok:1},{g:'Do you like my planet?',opts:['Yes, I do. It\'s beautiful!','No, it isn\'t.','Three bananas.'],ok:0}]},
   {q:'Find 4 crystals',type:'find',who:'👽',g:'My rocket is broken. Can you find three purple crystals and one blue crystal?',need:{crystalP:3,crystalB:1}},
   {q:'Fix the rocket',type:'quiz',n:HARD?4:3,who:'👽',g:'Now answer the rocket computer questions to fix it!',win:'Yay! My rocket works again!',after:sc=>{sc.querySelector('#cpRkB').classList.add('hide');sc.querySelector('#cpRkF').classList.remove('hide')}},
   {q:'Say goodbye',type:'say',who:'👽',g:"Let's take a photo! Goodbye, my friends!",t:'Goodbye! See you again!',vi:'Tạm biệt! Hẹn gặp lại!',fx:sc=>{const f=sc.querySelector('#cpFlash');f.classList.remove('hide');setTimeout(()=>f.classList.add('hide'),300)}},
   GL('What an amazing trip to space!')]}
];

if(FLY)LV.forEach(L=>{for(const k in L.hint||{})L.hint[k]=TF(L.hint[k]);L.steps.forEach(st=>{['g','t','win','intro','wrong'].forEach(k=>st[k]=TF(st[k]));if(typeof st.after==='string')st.after=TF(st.after);
 st.then&&(st.then.g=TF(st.then.g));(st.more||[]).forEach(m=>m.g=TF(m.g));(st.opts||[]).forEach(o=>o.t=TF(o.t));
 if(st.type==='place')st.list.forEach(x=>{x.r=TF(x.t.replace(/^Put/,'I put'));x.t=TF(x.t)});if(st.type==='qa'&&FLY.qa)st.list=FLY.qa})});
/* ---------- khung chơi ---------- */
function frame(el){el.innerHTML=`<div class="cp-q" id="cpQ"></div><div class="cp-main"><div class="cp-wrap"><div class="cp-sc" id="cpSc"></div><div class="cp-b" id="cpB"></div><div class="cp-m" id="cpM"></div></div><div class="cp-a" id="cpA"></div></div>`;
 const sc=$('#cpSc');sc.innerHTML=S.L.scene();S.sc=sc;const svg=sc.querySelector('svg');
 const mv=e=>{const L=svg.querySelector('#cpLight');if(!L)return;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());L.setAttribute('cx',q.x);L.setAttribute('cy',q.y)};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerdown',mv);
 svg.addEventListener('click',e=>{if(!S||!S.onTap)return;const t=e.target.closest('.cp-t,.cp-s,.cp-o');S.onTap(t,e)});
 $('#cpB').addEventListener('click',e=>{if(e.target.closest('[data-rp]')&&S&&S.bT)SW.say(S.bT,S.bV)});
 $('#cpA').addEventListener('click',e=>{if(S&&S.onAct)S.onAct(e)})}
function vQ(){$('#cpQ').innerHTML=S.L.steps.filter(x=>x.q).map((x,i)=>`<span class="${i<S.qi?'d':i===S.qi?'c':''}"><i>${i<S.qi?'✓':i+1}</i>${esc(x.q)}</span>`).join('')}
function hud(){$('#hud').innerHTML=`<span class="chip">✔ ${S.ok}</span><span class="chip">✘ ${S.err}</span><span class="chip">💡 ${S.hl}</span>`}
/* nói: who = emoji người nói · giọng: thầy/bạn gái Heart, nhân vật khác Bella */
function say(t,who,cls){if(!S)return Promise.resolve();t=TF(t);who=who||'🧑‍🏫';S.bT=t;S.bV=who==='🧑‍🏫'?'h':'b';const b=$('#cpB');b.className='cp-b '+(cls||'');b.innerHTML=`<span class="who">${who}</span><span>${esc(t)}</span><button class="rp" data-rp title="Listen again">🔊</button>`;return SW.say(t,S.bV)}
const act=h=>{$('#cpA').innerHTML=h};
const q$=s=>S.sc.querySelector(s);
const show=sel=>sel&&sel.split(',').forEach(x=>{const e=q$(x);e&&e.classList.remove('hide')});
function good(){S.ok++;SW.good();SW.sfx('ok');hud()}
function bad(msg){S.err++;SW.bad();SW.sfx('no');if(msg)SW.toast(msg,2200);hud()}

/* ---------- các loại bước ---------- */
const STEP={};
STEP.fx=async st=>{const s=S;await say(st.t,'🧑‍🏫');if(!alive(s))return;act(`<button class="pb go" data-go>Next ▶</button>`);await new Promise(r=>{S.onAct=e=>{if(e.target.closest('[data-go]'))r()}});};
STEP.say=async st=>{const s=S;show(st.show);st.pre&&st.pre(S.sc);if(st.g)await say(st.g,st.who);if(!alive(s))return;
 const box=()=>{act(`<div class="big">🎤 “${esc(st.t)}” <button class="pb blue sm" data-hear>🔊</button></div>${st.vi?`<div class="vi"><button class="pb sm" onclick="this.outerHTML=this.dataset.v" data-v="🇻🇳 ${esc(st.vi)}">🇻🇳 Meaning</button></div>`:''}<div id="cpSpk" style="width:100%;display:flex;justify-content:center"></div><button class="pb sm" data-class>👏 The class said it</button>`)};
 box();let done=false;
 const ok=async()=>{if(done)return;done=true;good();st.fx&&st.fx(S.sc);await say(st.t,'🙋',"alt");};
 await new Promise(r=>{S.onAct=async e=>{if(e.target.closest('[data-hear]'))SW.say(st.t,'b');if(e.target.closest('[data-class]')){await ok();r()}};
  const loop=async()=>{const sp=$('#cpSpk');if(!sp)return;const said=await SW.speak(sp,{ask:'Tap the mic and say the sentence!',hint:esc(st.t)});if(!alive(s)||done)return;
   if(SW.sim(said,st.t)>=.6){await ok();r()}else{bad('Almost! Listen and say it again 💪');SW.say(st.t,'b');setTimeout(()=>{if(alive(s)&&!done)loop()},1200)}};loop()});
 await wait(500)};
/* ---------- đoàn đi thật theo lời thầy (25/12 chị góp ý): đi thẳng / rẽ trái / rẽ phải → cả đoàn bước đi, cảnh chuyển sang khu mới ---------- */
const VAR=['scale(1.22) translateX(7%)','scale(1.18) translateX(-8%) translateY(-3%)','scale(1.3) translateX(-2%)','scale(1.15) translateX(9%) translateY(-4%)'];const VFX=['hue-rotate(-14deg) brightness(1.05)','hue-rotate(16deg) saturate(1.15)','brightness(.92) hue-rotate(8deg)','saturate(1.2) hue-rotate(-24deg)'];
const PROPS=['Party','Tents','TentBag','Fire','Wood','Jelly','Runner','Snake','Box','BoxO','Inc','Pen','Picnic','Hays','Broken','Fixed','Ghost','Capsule','Clue','Alien','OurRocket','RkB','RkF','Rocks','Rain','Storm','Flash','DoorC','Spk'].map(x=>'#cp'+x).join(',');
function trvOpen(){if(S.trv)return S.trv;const host=$('#cpSc'),svg=host.querySelector('svg'),P=svg.querySelector('#cpParty');const bb=P.getBBox();
 const mk=()=>{const c=svg.cloneNode(true);c.querySelectorAll('.cp-t,.cp-s,.cp-o,'+PROPS).forEach(e=>e.parentNode&&e.parentNode.removeChild(e));c.removeAttribute('id');return c};
 const d=document.createElement('div');d.className='cp-trv';const vb=svg.getAttribute('viewBox')||'0 0 1200 700';
 d.innerHTML=`<div class="bg"></div><div class="bg"></div><svg class="pt" viewBox="${vb}" preserveAspectRatio="xMidYMin meet"><g class="pg"></g></svg>`;
 const [a,b]=d.querySelectorAll('.bg');a.appendChild(mk());b.appendChild(mk());b.style.opacity=0;
 const pc=P.cloneNode(true);pc.removeAttribute('id');pc.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));d.querySelector('.pg').appendChild(pc);
 host.appendChild(d);P.style.visibility='hidden';const W=+vb.split(/\s+/)[2]||1200;
 S.trv={d,cur:a,nxt:b,pg:d.querySelector('.pg'),bb,W,vi:-1};return S.trv}
function trvClose(){const T=S&&S.trv;if(!T)return;T.d.parentNode&&T.d.parentNode.removeChild(T.d);const P=q$('#cpParty');if(P)P.style.visibility='';S.trv=null}
const anim=(el,kf,ms,ease)=>el.animate(kf,{duration:ms,easing:ease||'ease-in-out',fill:'forwards'}).finished.catch(()=>{});
/* 25/12 lần 2 (chị góp ý: đừng đẩy nguyên khối cảnh) → cảnh đứng yên, TỪNG BẠN bước đi (nhún từng bước, lần lượt nối đuôi), ra khỏi khung rồi cảnh mờ dần sang khu mới, cả đoàn bước vào */
function mems(T){if(T.ms)return T.ms;const pc=T.pg.firstElementChild;const out=[];
 [...pc.children].forEach(ch=>{const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('class','mv');pc.insertBefore(w,ch);w.appendChild(ch);
  let bx;try{bx=w.getBBox()}catch(e){bx={x:0,y:0,width:0,height:0}}if(bx.width<20)return;
  out.push({w,x:bx.x,r:bx.x+bx.width,cx:bx.x+bx.width/2,foot:bx.y+bx.height,legs:[...w.querySelectorAll('.walk')]})});
 return T.ms=out}
function stepOn(m,i){m.st=m.legs.map(l=>{l.style.transformBox='fill-box';l.style.transformOrigin='50% 100%';
  return l.animate([{transform:'translateY(0) rotate(-3deg)'},{transform:'translateY(-10px) rotate(0deg)',offset:.25},{transform:'translateY(0) rotate(3deg)',offset:.5},{transform:'translateY(-10px) rotate(0deg)',offset:.75},{transform:'translateY(0) rotate(-3deg)'}],{duration:720,iterations:Infinity,delay:-(i*190)%720})})}
function stepOff(m){(m.st||[]).forEach(a=>a.cancel());m.st=null}
/* mỗi bạn đi theo một chuỗi khung hình; lead = thứ tự xuất phát (người dẫn đầu đi trước) */
function walkAll(ms,order,kf,ms0,gap){return Promise.all(order.map((m,i)=>new Promise(res=>{setTimeout(()=>{stepOn(m,i);
  const a=m.w.animate(kf(m),{duration:ms0,easing:'linear',fill:'forwards'});a.finished.catch(()=>{}).then(()=>{stepOff(m);res()})},i*gap)})))}
async function travel(k,last){const T=trvOpen();const {W}=T;const ms=mems(T);
 const kind={straight:'up',north:'up',up:'up',south:'down',down:'down',left:'left',west:'left',fleft:'left',right:'right',east:'right',fright:'right'}[k]||'up';
 T.vi=(T.vi+1)%VAR.length;const sv=T.nxt.querySelector('svg');sv.style.transform=last?'none':VAR[T.vi];sv.style.filter=last?'none':VFX[T.vi];
 const cur=T.cur,nxt=T.nxt;const minX=Math.min(...ms.map(m=>m.x)),maxX=Math.max(...ms.map(m=>m.r));
 const tr=(x,y,sc,op)=>({transform:`translate(${x}px,${y}px) scale(${sc==null?1:sc})`,opacity:op==null?1:op});
 ms.forEach(m=>{m.w.style.transformOrigin=`${m.cx}px ${m.foot}px`});
 const SP=.55,gap=160;let order,dur;
 if(kind==='left'||kind==='right'){const R=kind==='right';order=[...ms].sort((p,q)=>R?q.cx-p.cx:p.cx-q.cx);
  const dOut=R?W-minX+40:-(maxX+40);dur=Math.abs(dOut)/SP;
  await walkAll(ms,order,()=>[tr(0,0),tr(dOut*.5,-4),tr(dOut,0)],dur,gap);
  await fade(cur,nxt);
  const dIn=R?-(maxX+40):W-minX+40;dur=Math.abs(dIn)/SP;
  await walkAll(ms,order,()=>[tr(dIn,0),tr(dIn*.5,-4),tr(0,0)],dur,gap)}
 else{const U=kind==='up';const hz=-230;
  order=[...ms].sort((p,q)=>U?Math.abs(p.cx-W/2)-Math.abs(q.cx-W/2):Math.abs(q.cx-W/2)-Math.abs(p.cx-W/2));
  const vx=m=>(W/2-m.cx)*.55;
  if(U)await walkAll(ms,order,m=>[tr(0,0,1,1),tr(vx(m)*.5,hz*.5,.68,1),tr(vx(m),hz,.4,0)],2100,gap);
  else await walkAll(ms,order,()=>[tr(0,0,1,1),tr(0,150,1.12,1),tr(0,330,1.22,1)],1500,gap);
  await fade(cur,nxt);
  if(U)await walkAll(ms,order.slice().reverse(),()=>[tr(0,330,1.22,1),tr(0,150,1.12,1),tr(0,0,1,1)],1500,gap);
  else await walkAll(ms,order.slice().reverse(),m=>[tr(vx(m),hz,.4,0),tr(vx(m)*.5,hz*.5,.68,1),tr(0,0,1,1)],2100,gap)}
 T.cur=nxt;T.nxt=cur;cur.getAnimations().forEach(a=>a.cancel());cur.style.opacity=0;
 if(last)trvClose()}
async function fade(cur,nxt){const pt=nxt.parentNode.querySelector('.pt');nxt.parentNode.insertBefore(nxt,pt);nxt.style.opacity=0;cur.style.opacity=1;await anim(nxt,[{opacity:0},{opacity:1}],750);nxt.getAnimations().forEach(a=>a.cancel());nxt.style.opacity=1}
STEP.dir=async st=>{const s=S;const btn=k=>`<button class="cp-arw" data-k="${k}">${ARW[k]}</button>`;
 if(st.intro)await say(st.intro);
 for(let ri=0;ri<st.rounds.length;ri++){if(!alive(s))return;const r=st.rounds[ri];const line=dirLine(r);let k=0;
  act(`<div class="vi">Listen to the guide and tap the buttons in order (${ri+1}/${st.rounds.length})</div><div class="cp-trail" id="cpTr">${r.map(()=>'⬜').join('')}</div><div class="cp-row">${st.keys.map(btn).join('')}</div><button class="pb sm blue" data-again>🔊 Listen again</button>`);
  say(line);
  await new Promise(res=>{S.onAct=e=>{if(e.target.closest('[data-again]')){say(line);return}const b=e.target.closest('[data-k]');if(!b)return;
   if(S.mv)return;if(b.dataset.k===r[k]){k++;SW.sfx('tap');$('#cpTr').innerHTML=r.map((x,i)=>i<k?ARW[x]:'⬜').join('');const done=k>=r.length,last=done&&ri===st.rounds.length-1;S.mv=1;$$('.cp-arw').forEach(x=>x.disabled=true);travel(r[k-1],last).then(()=>{if(!alive(s))return;S.mv=0;$$('.cp-arw').forEach(x=>x.disabled=false);if(done){good();setTimeout(res,300)}})}
   else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);bad('Listen again: “'+esc(line)+'”');k=0;$('#cpTr').innerHTML=r.map(()=>'⬜').join('');say(line)}}})}
 st.after&&st.after(S.sc);await say(HARD?'Great! You are a good leader.':'Great job, leader!');};
STEP.find=async st=>{const s=S;show(st.show);const need=Object.assign({},st.need);const got={};Object.keys(need).forEach(k=>got[k]=0);
 if(st.light){q$('#cpDark')&&q$('#cpDark').classList.remove('hide')}
 const mis=()=>{$('#cpM').innerHTML=Object.keys(need).map(k=>`<span class="${got[k]>=need[k]?'ok':''}">${ICON[k]}${got[k]}/${need[k]}</span>`).join('')};mis();
 const hintMax=HARD?2:3;let hl=hintMax;const used={};
 const panel=()=>act(`<div class="vi">${st.light?'Move the light to look, ':''}Look carefully and tap what you need to find.</div><div class="cp-row"><button class="pb ${hl?'':'dim'}" data-hint>💡 Ask for a hint (${hl})</button><button class="pb sm blue" data-again>🔊 Hear the task again</button></div><div class="vi" style="font-size:.85rem">To get a hint, say: “Can you help me, please?”</div>`);
 panel();await say(st.g,st.who);if(!alive(s))return;
 await new Promise(res=>{
  S.onTap=t=>{if(!t||!t.classList.contains('cp-t')||t.classList.contains('found'))return;const k=t.dataset.k;if(!(k in need))return;
   if(got[k]>=need[k]){SW.toast('You’ve got all '+NAMEK[k]+' now. Find something else!');return}
   t.classList.add('found');got[k]++;good();mis();SW.say((/^[aeiou]/.test(NAMEK[k])?'An ':'A ')+NAMEK[k]+'!','b');
   if(Object.keys(need).every(x=>got[x]>=need[x])){S.onTap=null;$('#cpM').innerHTML='';setTimeout(res,900)}};
  S.onAct=async e=>{if(e.target.closest('[data-again]')){say(st.g,st.who);return}
   if(!e.target.closest('[data-hint]'))return;if(!hl){SW.toast('No more hints. Keep looking!');return}
   const t=[...S.sc.querySelectorAll('.cp-t:not(.found)')].find(x=>x.dataset.k in need&&got[x.dataset.k]<need[x.dataset.k]);if(!t)return;
   hl--;S.hl++;hud();panel();const id=t.dataset.id;
   await say('Can you help me, please?','🙋','alt');if(!alive(s))return;
   if(!used[id]){used[id]=1;say(S.L.hint[id]||'Look carefully!')}else{t.classList.add('hint2');say(S.L.hint[id]||'Look here!')}}});
 S.sc.querySelectorAll('.cp-t.found').forEach(x=>x.classList.add('hide'))};
STEP.quiz=async st=>{const s=S;show(st.show);if(st.g)await say(st.g,st.who,'warn');if(!alive(s))return;
 const W=SW.pool(st.n*3,null,{quiet:1});let ok=0,qi=0;const foe=st.foe&&q$(st.foe);
 while(ok<st.n){if(!alive(s))return;const w=W[qi%W.length];qi++;const opts=shuffle([w].concat(shuffle(W.filter(x=>x!==w)).slice(0,2)));const type=qi%2?'p2w':'w2p';
  act(`<div class="vi">Answer ${st.n} questions (${ok}/${st.n}) ${'⭐'.repeat(ok)}</div>`+(type==='p2w'?`<div class="qbig">${SW.pic(w.img)}</div><div class="cp-row">${opts.map((o,i)=>`<button class="cp-op" data-o="${i}">${esc(o.w)}</button>`).join('')}</div>`
   :`<div class="big">🔊 Listen and choose the picture <button class="pb blue sm" data-hear>🔊</button></div><div class="cp-row">${opts.map((o,i)=>`<button class="cp-op" data-o="${i}">${SW.pic(o.img)}</button>`).join('')}</div>`));
  if(type==='w2p')SW.say(w.w);
  const r=await new Promise(res=>{S.onAct=e=>{if(e.target.closest('[data-hear]')){SW.say(w.w);return}const b=e.target.closest('[data-o]');if(!b)return;S.onAct=null;const right=opts[+b.dataset.o]===w;b.classList.add(right?'ok':'no');res(right)}});
  if(r){ok++;good();SW.say(w.w);foe&&(foe.classList.remove('shake'),void foe.getBBox(),foe.classList.add('shake'))}else{bad('Answer: <b>'+esc(w.w)+'</b>');SW.say(w.w)}
  await wait(r?900:1700)}
 st.after&&st.after(S.sc);if(foe)foe.classList.add('hide');if(st.win)await say(st.win,st.who);await wait(300)};
STEP.choose=async st=>{const s=S;show(st.show);
 const rounds=[{g:st.g,ok:st.opts.filter(o=>o.ok).map(o=>o.i||o.t)}].concat((st.more||[]).map(m=>({g:m.g,ok:[m.ok]})));
 const pool=st.all?st.all.map(i=>({i,t:i})):st.opts;
 for(const rd of rounds){if(!alive(s))return;const opts=st.all?shuffle(pool.slice()):(st.multi?shuffle(pool.slice()):shuffle(pool.slice()));const need=rd.ok.length;const pickd=new Set();
  act(`<div class="vi">${need>1?'Choose '+need+' things, then tap ✔':'Choose the right answer'}</div><div class="cp-row">${opts.map((o,k)=>`<button class="cp-op" data-o="${k}">${o.i&&ICON[o.i]?ICON[o.i]:''}${esc(o.t)}</button>`).join('')}</div>${need>1?'<button class="pb go" data-done>✔ Done</button>':''}<button class="pb sm blue" data-again>🔊 Listen again</button>`);
  say(rd.g,st.who||'🧑‍🏫');
  await new Promise(res=>{S.onAct=e=>{if(e.target.closest('[data-again]')){say(rd.g,st.who);return}
   const b=e.target.closest('[data-o]');if(b){const o=opts[+b.dataset.o];const key=o.i||o.t;
    if(need===1){if(rd.ok.includes(key)){b.classList.add('ok');good();say(o.t.match(/[.!?]$/)?o.t:o.t+'!','🙋','alt');S.onAct=null;setTimeout(res,1100)}else{b.classList.add('no');bad('Listen again!');setTimeout(()=>b.classList.remove('no'),500)}return}
    b.classList.toggle('on');pickd.has(key)?pickd.delete(key):pickd.add(key);SW.sfx('tap');return}
   if(e.target.closest('[data-done]')){const okAll=pickd.size===need&&rd.ok.every(k=>pickd.has(k));if(okAll){good();S.onAct=null;$$('.cp-op.on').forEach(x=>x.classList.add('ok'));setTimeout(res,900)}else{bad('Not quite. Listen again!');say(rd.g,st.who)}}}})}
 st.after&&st.after(S.sc)};
STEP.qa=async st=>{const s=S;show(st.show);for(const it of st.list){if(!alive(s))return;
  act(`<div class="vi">What does the alien ask? Choose the right answer</div><div class="cp-row" style="flex-direction:column">${it.opts.map((o,k)=>`<button class="cp-op" data-o="${k}">${esc(o.replace('{NAME}',cap(myName().toLowerCase())))}</button>`).join('')}</div><button class="pb sm blue" data-again>🔊 Listen again</button>`);
  say(it.g,st.who);
  await new Promise(res=>{S.onAct=e=>{if(e.target.closest('[data-again]')){say(it.g,st.who);return}const b=e.target.closest('[data-o]');if(!b)return;
   if(+b.dataset.o===it.ok){b.classList.add('ok');good();S.onAct=null;setTimeout(res,1000)}else{b.classList.add('no');bad('That doesn’t fit. Read the question again!')}}})}};
STEP.clean=async st=>{const s=S;await say(st.g);if(!alive(s))return;const left=new Set(st.items);
 act(`<div class="vi">Tap each thing to clean it</div><div class="cp-row">${st.items.map(i=>`<button class="cp-op" data-i="${i}" style="filter:grayscale(.85) brightness(.8)">${ICON[i]}${i}</button>`).join('')}</div><div class="cp-hold">${ICON.cloth} cloth</div>`);
 await new Promise(res=>{S.onAct=async e=>{const b=e.target.closest('[data-i]');if(!b||!left.has(b.dataset.i))return;left.delete(b.dataset.i);b.style.filter='';b.classList.add('ok','done');good();SW.sfx('pop');
  await say(`Let's clean the ${b.dataset.i}.`,'🙋','alt');if(!left.size)setTimeout(res,600)}});};
STEP.place=async st=>{const s=S;for(const it of st.list){if(!alive(s))return;
  act(`<div class="cp-hold">You’re holding: ${ICON[it.i]} <b>${it.i}</b></div><div class="vi">Listen and tap the right place in the picture</div><button class="pb sm blue" data-again>🔊 Listen again</button>`);
  [...S.sc.querySelectorAll('.cp-s')].forEach(x=>{if(!x.classList.contains('full'))x.classList.add('pulse')});say(it.t);
  await new Promise(res=>{S.onAct=e=>{if(e.target.closest('[data-again]'))say(it.t)};
   S.onTap=t=>{if(!t||!t.classList.contains('cp-s')||t.classList.contains('full'))return;
    if(t.dataset.s===it.s){S.onTap=null;t.classList.add('full');t.classList.remove('pulse');t.querySelector('.fill').classList.remove('hide');good();say(it.r||it.t.replace(/^Put/,'I put'),'🙋','alt');setTimeout(res,1400)}
    else{t.classList.add('shake');setTimeout(()=>t.classList.remove('shake'),400);bad('Wrong place. Listen again!');say(it.t)}}})}
 [...S.sc.querySelectorAll('.cp-s')].forEach(x=>x.classList.remove('pulse'))};
STEP.tap=async st=>{const s=S;show(st.show);let n=st.n||1,tm=null;
 act(`${st.hold?`<div class="cp-hold">You’re holding: ${ICON[st.hold]} <b>${st.hold}</b></div>`:''}<div class="vi">Tap the right place in the picture</div>${st.timer?'<div class="cp-tm" id="cpTm"></div>':''}<button class="pb sm blue" data-again>🔊 Listen again</button>`);
 say(st.g,st.who,st.timer?'warn':'');
 const run=(o,need)=>new Promise(res=>{let k=0;S.onAct=e=>{if(e.target.closest('[data-again]'))say(st.g,st.who)};
  S.onTap=t=>{if(!t||!t.classList.contains('cp-o'))return;if(t.dataset.o===o){k++;good();if(o==='hay'){t.classList.add('fly')}else t.classList.add('on');if(k>=need){S.onTap=null;setTimeout(res,600)}}
   else{bad(st.wrong||'Not quite. Listen again!');}}});
 if(st.timer){q$('#cpRain').classList.remove('hide');let late=false;tm=SW.timer(st.timer,l=>{const e=$('#cpTm');if(e)e.textContent='⏰ '+Math.ceil(l)+' s'},()=>{late=true;SW.toast('Everything is wet! Hurry up ☔',2000);S&&(S.err+=2,hud())});S.tm=tm}
 await run(st.o,n);if(!alive(s))return;
 if(st.then){await say(st.then.g,st.who);await run(st.then.o,1);if(!alive(s))return;q$('#cpDoorC')&&q$('#cpDoorC').classList.remove('hide')}
 tm&&tm.stop();if(st.timer){q$('#cpRain').classList.add('hide');q$('#cpStorm').classList.add('hide')}
 st.fx&&st.fx(S.sc);if(st.after)await say(st.after);await wait(400)};
STEP.seq=async st=>{const s=S;show(st.show);await say(st.g,st.who);if(!alive(s))return;const keys=st.num?shuffle(st.keys.slice()):st.keys;let k=0;
 const COLS=['#ff6b6b','#ffa94d','#ffe066','#8ce99a','#74c0fc','#b197fc','#f783ac'];
 act(`<div class="cp-trail" id="cpTr">${st.order.map(()=>'⬜').join('')}</div><div class="cp-row">${keys.map((x,i)=>st.num?`<button class="cp-num" data-k="${x}">${x}</button>`:`<button class="cp-key" data-k="${x}" style="background:${COLS[i%7]}">${x}</button>`).join('')}</div>`);
 await new Promise(res=>{S.onAct=e=>{const b=e.target.closest('[data-k]');if(!b)return;
  if(!st.num)SW.sfx('pick');
  if(b.dataset.k===st.order[k]){k++;if(st.num){b.classList.add('done');SW.say(SW.n2w(+b.dataset.k))}else{b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),200)}
   $('#cpTr').innerHTML=st.order.map((x,i)=>i<k?x:'⬜').join(' ');if(k>=st.order.length){good();S.onAct=null;setTimeout(res,700)}}
  else{bad(st.num?'Count down from 10!':'Wrong note! Play again from the start: C – E – G – C');k=0;if(st.num)$$('.cp-num').forEach(x=>x.classList.remove('done'));$('#cpTr').innerHTML=st.order.map(()=>'⬜').join(' ')}}});
 if(st.after)await say(st.after,st.who)};

async function play(){const s=S;for(let i=0;i<S.L.steps.length;i++){if(!alive(s))return;const st=S.L.steps[i];S.i=i;S.onTap=null;S.onAct=null;$('#cpM').innerHTML='';
  if(st.q){S.qi=S.L.steps.filter(x=>x.q).indexOf(st);vQ()}else{S.qi=99;vQ()}
  await STEP[st.type](st)}
 if(!alive(s))return;const pen=S.err+S.hl*.5;const stars=pen<=1?3:pen<=4?2:1;
 SW.line&&0;SW.finish(stars,'Mission complete! You’re a great leader ⛺',`<p>✔ ${S.ok} · ✘ ${S.err} · 💡 ${S.hl}</p>`);stop()}

SW.GAMES.adventure={title:'Adventure Camp',en:'ADVENTURE CAMP',host:'explorer',
 story:'School trip! You are the LEADER of the group, and the guide speaks English. Each level is a new place (night forest, island, old temple, meadow, old school, space) with many missions: say action sentences, follow directions, find well-hidden things (stuck? 💡 ask for a hint), put things in the right place, help friends… When there’s danger, answer vocabulary questions from your units.',
 levels:LV.map(L=>({t:L.t,d:L.d})),
 start(el,lv){stop();SW.css('cp-css',css);S={L:LV[lv],lv,to:[],ok:0,err:0,hl:0,qi:0};frame(el);hud();play()},stop};
/* danh sách câu để thu giọng: node -e "…require camp…; SW_CAMP.all()" */
window.__cpS=()=>S;
window.SW_CAMP={LV,dirLine,all(){const out=new Set();const add=t=>t&&out.add(String(TF(t)).replace(/’/g,"'"));
 LV.forEach(L=>{Object.values(L.hint||{}).forEach(add);L.steps.forEach(st=>{add(st.g);add(st.t);add(st.win);add(st.intro);typeof st.after==='string'&&add(st.after);st.then&&add(st.then.g);
  (st.list||[]).forEach(x=>{add(x.t);add(x.g);x.t&&add(x.r||x.t.replace(/^Put/,'I put'))});(st.more||[]).forEach(m=>add(m.g));
  (st.opts||[]).forEach(o=>{if(o.t&&o.ok&&st.type==='choose')add(/[.!?]$/.test(o.t)?o.t:o.t+'!')});(st.all||[]).forEach(x=>add(x+'!'));
  if(st.type==='dir')st.rounds.forEach(r=>add(dirLine(r)));if(st.type==='clean')st.items.forEach(i=>add(`Let's clean the ${i}.`))})});
 Object.values(NAMEK).forEach(n=>add((/^[aeiou]/.test(n)?'An ':'A ')+n+'!'));
 ['Can you help me, please?','Look carefully!','Look here!','Great job, leader!','Great! You are a good leader.','Blast off!'].forEach(add);
 for(let i=1;i<=10;i++)add(SW.n2w?SW.n2w(i):['one','two','three','four','five','six','seven','eight','nine','ten'][i-1]);
 return [...out]}};
})();
