/* =========================================================================
   KW – nhân vật dễ thương kiểu sticker (nét viền nâu mềm, má hồng)
   KW.kid(o) → data URL SVG.  o = {hood, shirt, face, hair, apron, hat, item}
   hood: strawberry|tomato|apple|orange|pineapple|bread|mushroom|flower|frog|bear|bunny|cat|lettuce|lemon|peach|cookie|none
   face: ok|happy|sad|angry|wow
   ========================================================================= */
(function(){
const K=window.KW={};
const L='#5b3a29';           // màu viền
const SK='#ffe6d3',BL='#ffb3b8',EY='#3b2a20';
const sw=`stroke="${L}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
function petals(cx,cy,r,n,rx,ry,fill,rot){let s='';for(let i=0;i<n;i++){const a=i*360/n+(rot||0);s+=`<ellipse cx="${cx}" cy="${cy-r}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" fill="${fill}" ${sw}/>`}return s}
function scallop(cx,cy,r,n,fill){let d='';for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(!i)d+=`M${x} ${y}`;else{const am=(i-.5)/n*Math.PI*2;d+=`Q${cx+Math.cos(am)*(r+9)} ${cy+Math.sin(am)*(r+9)} ${x} ${y}`}}return`<path d="${d}Z" fill="${fill}" ${sw}/>`}
const leaves=(x,y,c)=>`<path d="M${x} ${y} q-16 -14 -26 -4 q12 10 26 4 q-6 -18 4 -26 q8 14 -4 26 q16 -12 26 -2 q-14 10 -26 2" fill="${c||'#5cc46b'}" ${sw}/>`;
/* phần mũ/áo trùm phía SAU khuôn mặt */
function hoodBack(h){
 switch(h){
 case 'strawberry':return`<path d="M60 18 C100 16 106 52 98 74 C90 98 72 108 60 110 C48 108 30 98 22 74 C14 52 20 16 60 18Z" fill="#ff5d73" ${sw}/>${[[30,40],[88,42],[26,66],[94,68],[36,92],[84,92]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4" fill="#ffe27a"/>`).join('')}${leaves(60,20,'#4fbf62')}`;
 case 'tomato':return`<circle cx="60" cy="62" r="44" fill="#ff5b4d" ${sw}/><path d="M60 18 l8 10 l13 -3 l-7 11 l9 9 l-13 0 l-10 8 l-10 -8 l-13 0 l9 -9 l-7 -11 l13 3Z" fill="#59c26a" ${sw}/>`;
 case 'apple':return`<path d="M60 26 C76 14 108 20 106 60 C104 92 84 108 60 106 C36 108 16 92 14 60 C12 20 44 14 60 26Z" fill="#ff5b5b" ${sw}/><path d="M60 26 q2 -12 8 -16" fill="none" ${sw}/><path d="M66 14 q16 -10 26 2 q-14 10 -26 -2Z" fill="#5cc46b" ${sw}/>`;
 case 'orange':return`<circle cx="60" cy="62" r="44" fill="#ffa33a" ${sw}/>${[[30,40],[92,46],[24,74],[96,80],[42,100],[80,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#e07d14"/>`).join('')}<path d="M62 18 q14 -14 28 -4 q-14 12 -28 4Z" fill="#5cc46b" ${sw}/>`;
 case 'lemon':return`<ellipse cx="60" cy="62" rx="44" ry="42" fill="#ffe14d" ${sw}/><path d="M60 20 q12 -12 24 -4 q-12 10 -24 4Z" fill="#5cc46b" ${sw}/>`;
 case 'peach':return`<path d="M60 24 C88 8 112 40 102 72 C94 98 76 108 60 108 C44 108 26 98 18 72 C8 40 32 8 60 24Z" fill="#ffb08a" ${sw}/><path d="M60 24 q-4 20 0 30" fill="none" stroke="#f08c6b" stroke-width="3"/><path d="M62 22 q12 -16 26 -10 q-10 14 -26 10Z" fill="#5cc46b" ${sw}/>`;
 case 'pineapple':return`<path d="M60 14 l-10 -10 l4 14 l-16 -8 l8 14 C18 30 16 56 18 74 C22 100 40 110 60 110 C80 110 98 100 102 74 C104 56 102 30 74 24 l8 -14 l-16 8 l4 -14Z" fill="#ffc93c" ${sw}/><path d="M38 10 l10 16 l12 -22 l12 22 l10 -16 l-4 22 h-36Z" fill="#5cc46b" ${sw}/>${[[34,44],[86,44],[28,70],[92,70],[40,96],[80,96],[60,104]].map(([x,y])=>`<path d="M${x-5} ${y-3} l5 5 l5 -5" fill="none" stroke="#d48a12" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`;
 case 'bread':return`<path d="M22 108 V60 C8 56 8 22 34 20 C42 8 78 8 86 20 C112 22 112 56 98 60 V108Z" fill="#e7a55c" ${sw}/><path d="M28 104 V58 C18 54 18 28 38 26 C46 16 74 16 82 26 C102 28 102 54 92 58 V104Z" fill="#fbe2b6"/>`;
 case 'cookie':return`<circle cx="60" cy="62" r="45" fill="#c98a4e" ${sw}/>${[[30,36],[88,40],[24,78],[96,76],[46,100],[78,102],[60,20]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.5" ry="3.5" fill="#6b3f22"/>`).join('')}`;
 case 'mushroom':return`<path d="M16 66 V96 Q60 112 104 96 V66Z" fill="#fbe9cf" ${sw}/><path d="M6 64 C6 22 40 6 60 6 C80 6 114 22 114 64 Q60 76 6 64Z" fill="#ff5d4d" ${sw}/><ellipse cx="34" cy="38" rx="9" ry="7" fill="#fff"/><ellipse cx="66" cy="22" rx="10" ry="7" fill="#fff"/><ellipse cx="92" cy="44" rx="7" ry="6" fill="#fff"/><ellipse cx="58" cy="52" rx="6" ry="4.5" fill="#fff"/>`;
 case 'flower':return petals(60,62,40,9,17,22,'#ff8fb1')+`<circle cx="60" cy="62" r="40" fill="#ffd1df" ${sw}/>`;
 case 'daisy':return petals(60,62,40,10,15,22,'#fffaf0')+`<circle cx="60" cy="62" r="40" fill="#fff3c4" ${sw}/>`;
 case 'lettuce':return scallop(60,62,40,12,'#9fd86b');
 case 'frog':return`<circle cx="36" cy="26" r="15" fill="#7cc95a" ${sw}/><circle cx="84" cy="26" r="15" fill="#7cc95a" ${sw}/><circle cx="60" cy="64" r="44" fill="#7cc95a" ${sw}/><circle cx="36" cy="25" r="7" fill="#fff" ${sw}/><circle cx="84" cy="25" r="7" fill="#fff" ${sw}/><circle cx="37" cy="26" r="3" fill="${EY}"/><circle cx="85" cy="26" r="3" fill="${EY}"/>`;
 case 'bear':return`<circle cx="24" cy="28" r="15" fill="#b9814f" ${sw}/><circle cx="96" cy="28" r="15" fill="#b9814f" ${sw}/><circle cx="24" cy="28" r="7" fill="#e7b88a"/><circle cx="96" cy="28" r="7" fill="#e7b88a"/><circle cx="60" cy="64" r="45" fill="#b9814f" ${sw}/>`;
 case 'bunny':return`<ellipse cx="40" cy="14" rx="11" ry="26" fill="#fff" ${sw}/><ellipse cx="80" cy="14" rx="11" ry="26" fill="#fff" ${sw}/><ellipse cx="40" cy="16" rx="5" ry="17" fill="#ffc2d1"/><ellipse cx="80" cy="16" rx="5" ry="17" fill="#ffc2d1"/><circle cx="60" cy="64" r="44" fill="#fff" ${sw}/>`;
 case 'cat':return`<path d="M18 46 L22 6 L52 26Z" fill="#b8bec9" ${sw}/><path d="M102 46 L98 6 L68 26Z" fill="#b8bec9" ${sw}/><path d="M24 38 L26 16 L42 28Z" fill="#ffc2d1"/><path d="M96 38 L94 16 L78 28Z" fill="#ffc2d1"/><circle cx="60" cy="64" r="44" fill="#b8bec9" ${sw}/>`;
 case 'fox':return`<path d="M16 46 L20 4 L52 24Z" fill="#ff9447" ${sw}/><path d="M104 46 L100 4 L68 24Z" fill="#ff9447" ${sw}/><circle cx="60" cy="64" r="44" fill="#ff9447" ${sw}/>`;
 case 'penguin':return`<circle cx="60" cy="64" r="45" fill="#4a5a78" ${sw}/>`;
 case 'chef':return`<path d="M34 34 C18 30 20 6 38 10 C42 -2 64 -4 70 8 C86 0 102 16 88 32Z" fill="#fff" ${sw}/><rect x="34" y="26" width="54" height="16" rx="4" fill="#fff" ${sw}/>`;
 case 'monster':return`<path d="M30 30 L22 6 L44 22Z M90 30 L98 6 L76 22Z" fill="#ffe27a" ${sw}/><path d="M14 70 C10 30 34 16 60 16 C86 16 110 30 106 70 C104 100 86 110 60 110 C34 110 16 100 14 70Z" fill="#a77bea" ${sw}/><circle cx="26" cy="88" r="5" fill="#c9a8ff"/><circle cx="96" cy="52" r="4" fill="#c9a8ff"/>`;
 case 'hair':return`<circle cx="60" cy="60" r="34" fill="#6b4226" ${sw}/>`;
 case 'long':return`<path d="M24 62 C20 24 100 24 96 62 L100 104 Q88 112 78 100 L60 70 L42 100 Q32 112 20 104Z" fill="#4a2e1a" ${sw}/>`;
 default:return'';}}
/* tóc mái + khuôn mặt */
function face(o){const f=o.face||'ok';const hc=o.hairC||'#6b4226';let s='';
 const fy=o.hood==='mushroom'?70:64;
 s+=`<circle cx="60" cy="${fy}" r="29" fill="${SK}" ${sw}/>`;
 // tóc mái
 s+=`<path d="M31 ${fy-4} C30 ${fy-30} 90 ${fy-30} 89 ${fy-4} C80 ${fy-14} 72 ${fy-8} 64 ${fy-18} C58 ${fy-8} 44 ${fy-10} 31 ${fy-4}Z" fill="${hc}" ${sw}/>`;
 const ey=fy+4;
 if(f==='happy')s+=`<path d="M43 ${ey+1} q5 -7 10 0 M67 ${ey+1} q5 -7 10 0" fill="none" stroke="${EY}" stroke-width="3.4" stroke-linecap="round"/>`;
 else if(f==='wow')s+=`<circle cx="48" cy="${ey}" r="4.2" fill="${EY}"/><circle cx="72" cy="${ey}" r="4.2" fill="${EY}"/>`;
 else s+=`<ellipse cx="48" cy="${ey}" rx="3.6" ry="4.6" fill="${EY}"/><ellipse cx="72" cy="${ey}" rx="3.6" ry="4.6" fill="${EY}"/><circle cx="49.3" cy="${ey-1.8}" r="1.4" fill="#fff"/><circle cx="73.3" cy="${ey-1.8}" r="1.4" fill="#fff"/>`;
 if(f==='angry')s+=`<path d="M41 ${ey-9} l12 4 M79 ${ey-9} l-12 4" stroke="${EY}" stroke-width="3" stroke-linecap="round"/>`;
 if(f==='sad')s+=`<path d="M42 ${ey-7} l10 -3 M78 ${ey-7} l-10 -3" stroke="${EY}" stroke-width="2.6" stroke-linecap="round"/><path d="M78 ${ey+5} q-3 6 0 8 q3 -2 0 -8Z" fill="#7cc8ff"/>`;
 s+=`<ellipse cx="40" cy="${ey+9}" rx="6" ry="4" fill="${BL}" opacity=".85"/><ellipse cx="80" cy="${ey+9}" rx="6" ry="4" fill="${BL}" opacity=".85"/>`;
 const my=ey+12;
 if(f==='happy')s+=`<path d="M53 ${my} q7 9 14 0Z" fill="#ff7b8a" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>`;
 else if(f==='wow')s+=`<ellipse cx="60" cy="${my+2}" rx="4" ry="5" fill="#ff7b8a" stroke="${EY}" stroke-width="2.2"/>`;
 else if(f==='sad'||f==='angry')s+=`<path d="M54 ${my+3} q6 -6 12 0" fill="none" stroke="${EY}" stroke-width="2.6" stroke-linecap="round"/>`;
 else s+=`<path d="M55 ${my} q5 5 10 0" fill="none" stroke="${EY}" stroke-width="2.6" stroke-linecap="round"/>`;
 return s}
function body(o){const c=o.shirt||'#ffd84d';let s='';
 s+=`<rect x="43" y="132" width="13" height="14" rx="5" fill="${o.pants||'#ffffff'}" ${sw}/><rect x="64" y="132" width="13" height="14" rx="5" fill="${o.pants||'#ffffff'}" ${sw}/>`;
 s+=`<ellipse cx="49" cy="146" rx="10" ry="5" fill="${o.shoe||'#ff7b6b'}" ${sw}/><ellipse cx="71" cy="146" rx="10" ry="5" fill="${o.shoe||'#ff7b6b'}" ${sw}/>`;
 s+=`<path d="M36 136 C34 112 40 98 60 98 C80 98 86 112 84 136Z" fill="${c}" ${sw}/>`;
 s+=`<ellipse cx="33" cy="116" rx="7" ry="11" transform="rotate(25 33 116)" fill="${c}" ${sw}/><ellipse cx="87" cy="116" rx="7" ry="11" transform="rotate(-25 87 116)" fill="${c}" ${sw}/>`;
 s+=`<circle cx="29" cy="125" r="5.5" fill="${SK}" ${sw}/><circle cx="91" cy="125" r="5.5" fill="${SK}" ${sw}/>`;
 if(o.apron)s+=`<path d="M46 108 h28 v26 h-28Z" fill="#fff" ${sw}/><path d="M55 116 h10" stroke="${o.apron}" stroke-width="4" stroke-linecap="round"/>`;
 else if(o.heart!==false)s+=`<path d="M60 124 c-6 -5 -9 -9 -6 -12 c2 -2 5 -1 6 1 c1 -2 4 -3 6 -1 c3 3 0 7 -6 12Z" fill="${o.heartC||'#ff5d73'}" stroke="${L}" stroke-width="1.8"/>`;
 if(o.bow)s+=`<path d="M60 102 l-9 -5 v10Z M60 102 l9 -5 v10Z" fill="${o.bow}" stroke="${L}" stroke-width="2"/>`;
 if(o.tray)s+=`<ellipse cx="96" cy="118" rx="18" ry="4.5" fill="#e3e6ee" ${sw}/>`;
 if(o.bag)s+=`<rect x="78" y="104" width="18" height="22" rx="5" fill="${o.bag}" ${sw}/>`;
 return s}
function hoodFront(o){ // phần viền mũ trùm trước trán (giữ khuôn mặt "chui" trong mũ)
 const h=o.hood;if(!h||h==='none'||h==='chef'||h==='mushroom')return'';
 return''}
const cache=new Map();
K.kid=function(o){o=o||{};const key=JSON.stringify(o);if(cache.has(key))return cache.get(key);
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -10 132 166">`;
 s+=body(o);s+=hoodBack(o.hood&&o.hood!=='chef'&&o.hood!=='none'?o.hood:(o.long?'long':'hair'));s+=face(o);
 if(o.hood==='chef')s+=hoodBack('chef');
 if(o.glasses)s+=`<circle cx="48" cy="68" r="8" fill="none" ${sw}/><circle cx="72" cy="68" r="8" fill="none" ${sw}/><path d="M56 68 h8" ${sw}/>`;
 if(o.cap)s+=`<path d="M30 52 C30 26 90 26 90 52Z" fill="${o.cap}" ${sw}/><path d="M86 50 q18 0 22 6 q-12 4 -26 0Z" fill="${o.cap}" ${sw}/>`;
 s+='</svg>';const u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);cache.set(key,u);return u};
/* dàn nhân vật */
K.CAST={
 strawberry:{hood:'strawberry',shirt:'#ffe27a'},
 tomato:{hood:'tomato',shirt:'#ffe27a',heartC:'#ff5d73'},
 apple:{hood:'apple',shirt:'#8fd3ff'},
 orange:{hood:'orange',shirt:'#9be37a'},
 lemon:{hood:'lemon',shirt:'#ffb3c7'},
 peach:{hood:'peach',shirt:'#c9b6ff'},
 pineapple:{hood:'pineapple',shirt:'#ff9db0'},
 bread:{hood:'bread',shirt:'#8fd3ff',heart:false},
 cookie:{hood:'cookie',shirt:'#ff8a7a'},
 mushroom:{hood:'mushroom',shirt:'#9be37a'},
 flower:{hood:'flower',shirt:'#9be37a',pants:'#ff8fb1'},
 daisy:{hood:'daisy',shirt:'#ffd84d'},
 lettuce:{hood:'lettuce',shirt:'#8fd3ff',bow:'#ffd84d',heart:false},
 frog:{hood:'frog',shirt:'#ffd84d'},
 bear:{hood:'bear',shirt:'#ff8fb1'},
 bunny:{hood:'bunny',shirt:'#c9b6ff'},
 cat:{hood:'cat',shirt:'#8fd3ff'},
 fox:{hood:'fox',shirt:'#9be37a'},
 chef:{hood:'chef',shirt:'#fff',apron:'#ff5d73',heart:false},
 waiter:{shirt:'#3e6e8e',apron:'#ffb703',heart:false,cap:null,hairC:'#4a2e1a'},
 mum:{shirt:'#ff8fb1',apron:'#ff5d73',hairC:'#4a2e1a',hood:'none',long:1,heart:false},
 cashier:{shirt:'#7cc95a',cap:'#ff5d73',heart:false},
 monster:{hood:'monster',shirt:'#8e5bd6',pants:'#8e5bd6',heart:false},
 explorer:{hood:'none',cap:'#c8a165',shirt:'#6a994e',bag:'#b5651d',heart:false},
};
K.cast=(id,face,more)=>K.kid(Object.assign({},K.CAST[id]||K.CAST.strawberry,{face:face||'ok'},more||{}));
K.HEROES=['strawberry','tomato','apple','orange','pineapple','bread','mushroom','flower','frog','bear','bunny','cat','lettuce','lemon','peach','fox'];
})();
