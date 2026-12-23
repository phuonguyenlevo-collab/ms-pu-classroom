/* GZ – nhân vật 2D phẳng viền đậm (Ms.Uyên tự vẽ): mặt tròn, mắt chấm, mũi nét cong, má hồng to.
   GZ.svg(o, view) → chuỗi SVG.  view: 'bust' (chân dung) | 'full' (toàn thân) | 'head'
   GZ.url(o, view) → data URL.   GZ.OPT = danh sách lựa chọn cho tủ đồ.  GZ.rand() → nhân vật ngẫu nhiên. */
(function(){
const GZ=window.GZ={};
const K='#1f1a17',W=3.6;
const S=w=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const st=S(W);
const ln=(d,w,op)=>`<path d="${d}" fill="none" ${S(w||2.4)}${op?` opacity="${op}"`:''}/>`;
let uid=0;

/* ---------- TÓC ---------- */
function hairBack(o){const c=o.hairC;switch(o.hair){
  case 'bob':return`<path d="M52 98 C46 46 78 34 100 34 C124 34 154 46 148 98 L150 132 Q142 140 132 134 L68 134 Q58 140 50 132 Z" fill="${c}" ${st}/>`;
  case 'long':return`<path d="M52 98 C46 46 78 34 100 34 C124 34 154 46 148 98 L152 176 Q140 184 128 176 L72 176 Q60 184 48 176 Z" fill="${c}" ${st}/>`+ln('M62 130 V170 M138 130 V170',2.2,.5);
  case 'pig':return`<path d="M54 98 C48 50 78 36 100 36 C122 36 152 50 146 98 L146 120 L54 120 Z" fill="${c}" ${st}/>`+
    `<path d="M50 112 C30 118 28 150 40 164 C46 170 56 160 54 148 C52 136 60 126 58 114Z" fill="${c}" ${st}/><path d="M150 112 C170 118 172 150 160 164 C154 170 144 160 146 148 C148 136 140 126 142 114Z" fill="${c}" ${st}/>`+
    `<circle cx="54" cy="114" r="5" fill="${o.clip||'#ff5d73'}" ${S(2.4)}/><circle cx="146" cy="114" r="5" fill="${o.clip||'#ff5d73'}" ${S(2.4)}/>`;
  case 'braids':{let s=`<path d="M54 98 C48 50 78 36 100 36 C122 36 152 50 146 98 L146 120 L54 120 Z" fill="${c}" ${st}/>`;
    [[58,-1],[142,1]].forEach(([x,k])=>{for(let i=0;i<4;i++)s+=`<ellipse cx="${x+k*2}" cy="${124+i*14}" rx="9" ry="8.5" fill="${c}" ${S(3)}/>`;s+=`<path d="M${x+k*2-6} 182 h12 l-2 10 h-8z" fill="${c}" ${S(2.6)}/><rect x="${x+k*2-6}" y="176" width="12" height="6" rx="2" fill="${o.clip||'#ff5d73'}" ${S(2.2)}/>`});return s}
  case 'curly':{const P=[[100,34],[124,36],[142,48],[150,66],[154,86],[156,106],[152,126],[158,146],[150,164],[134,172],[120,168],[80,168],[66,172],[50,164],[42,146],[48,126],[44,106],[46,86],[50,66],[58,48],[76,36],[100,34]];
    let d=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<P.length;i++){const[x,y]=P[i];d+=(i===11)?` L${x} ${y}`:` A11 11 0 0 1 ${x} ${y}`}
    return`<path d="${d}Z" fill="${c}" ${st}/>`+[[60,140],[140,140],[56,112],[144,112]].map(([x,y])=>ln(`M${x-5} ${y} q5 -7 10 0`)).join('')}
  case 'wavy':return`<path d="M54 96 C46 44 80 34 100 34 C126 34 156 46 148 96 C156 116 146 132 152 150 C140 160 130 150 126 142 L74 142 C70 150 60 160 48 150 C54 132 44 116 52 96Z" fill="${c}" ${st}/>`;
  case 'bun':return`<circle cx="100" cy="30" r="17" fill="${c}" ${st}/><path d="M54 98 C48 52 78 40 100 40 C122 40 152 52 146 98 L146 116 L54 116 Z" fill="${c}" ${st}/>`;
  case 'pony':return`<path d="M132 46 C166 40 176 84 160 120 C154 132 146 126 150 112 C158 88 152 64 134 60Z" fill="${c}" ${st}/><circle cx="138" cy="50" r="6" fill="${o.clip||'#ff5d73'}" ${S(2.6)}/>`;
  case 'bowl':return`<path d="M52 104 C46 50 76 36 100 36 C124 36 154 50 148 104 Z" fill="${c}" ${st}/>`;
  default:return'';}}
function hairFront(o){const c=o.hairC;switch(o.hair){
  case 'bob':case 'long':return`<path d="M56 94 C52 54 78 40 100 40 C124 40 150 54 144 94 C142 86 140 80 136 78 Q100 86 64 78 C60 80 58 86 56 94Z" fill="${c}" ${st}/>`+ln('M84 66 q-2 8 0 14 M112 64 q2 8 0 16',2.2,.6);
  case 'pig':case 'bun':case 'braids':return`<path d="M56 96 C50 56 78 40 102 40 C128 40 152 58 144 96 C140 84 134 76 126 74 C110 80 90 74 80 62 C74 76 64 84 56 96Z" fill="${c}" ${st}/>`;
  case 'pony':return`<path d="M56 98 C50 56 78 40 102 40 C128 40 152 58 144 98 C142 84 138 76 132 72 Q112 70 100 58 Q88 74 64 80 C60 86 58 92 56 98Z" fill="${c}" ${st}/>`;
  case 'boy':return`<path d="M54 96 C48 60 62 42 82 40 C96 30 118 32 128 42 C146 48 152 72 146 96 C142 84 138 78 132 74 C118 80 96 80 76 70 C68 78 60 84 54 96Z" fill="${c}" ${st}/>`;
  case 'messy':return`<path d="M54 98 C48 62 60 44 80 40 C92 32 116 32 128 42 C148 50 152 74 146 98 C140 84 136 80 130 76 L126 84 L118 72 C106 80 92 78 84 70 L78 82 L72 74 C64 80 58 88 54 98Z" fill="${c}" ${st}/>`+ln('M100 34 C98 24 108 20 112 26',3.2);
  case 'curtain':return`<path d="M54 100 C48 60 70 40 100 40 C130 40 152 60 146 100 C142 84 132 70 116 66 Q106 64 100 58 Q94 64 84 66 C68 70 58 84 54 100Z" fill="${c}" ${st}/>`;
  case 'spiky':return`<path d="M54 98 C50 72 56 58 64 52 L58 38 L74 44 L76 28 L90 40 L100 24 L110 40 L124 28 L126 44 L142 38 L136 54 C146 62 150 78 146 98 C140 84 132 76 124 74 L118 84 L110 72 L100 84 L90 72 L82 84 L76 74 C66 78 58 86 54 98Z" fill="${c}" ${st}/>`;
  case 'side':return`<path d="M54 98 C48 56 78 38 104 38 C130 38 152 58 146 98 C142 86 136 76 128 70 C116 76 104 74 94 64 C84 76 68 84 54 98Z" fill="${c}" ${st}/>`;
  case 'bowl':return`<path d="M54 100 C50 56 76 42 100 42 C124 42 150 56 146 100 L146 82 Q100 76 54 82 Z" fill="${c}" ${st}/>`+ln('M70 60 q-2 10 0 20 M100 50 v28 M130 60 q2 10 0 20',2.2,.5);
  case 'curly':case 'wavy':return`<path d="M56 94 C50 54 80 38 102 38 C128 38 152 56 144 94 C136 80 128 70 118 64 C104 74 80 70 70 64 C64 72 58 82 56 94Z" fill="${c}" ${st}/>`+(o.hair==='curly'?ln('M80 52 q6 6 12 2 M106 50 q6 6 12 2'):'');
  default:return'';}}

/* ---------- MŨ ---------- */
function hat(o){const c=o.hatC||'#ff5d4d';switch(o.hat){
  case 'cap':return`<path d="M56 78 C54 44 78 32 100 32 C124 32 146 44 144 78 Z" fill="${c}" ${st}/><path d="M58 78 C80 70 120 70 144 78 C158 80 172 82 170 90 C150 92 140 86 130 86 C110 82 84 82 58 88 Z" fill="${c}" ${st}/><circle cx="100" cy="34" r="4" fill="${c}" ${st}/>`+ln('M100 36 V74 M78 40 Q72 58 74 76 M122 40 Q128 58 126 76',2.2,.5);
  case 'beanie':return`<path d="M56 74 C54 40 78 28 100 28 C122 28 146 40 144 74 Z" fill="${c}" ${st}/><rect x="52" y="66" width="96" height="20" rx="9" fill="${c}" ${st}/>${[62,72,82,92,102,112,122,132].map(x=>`<path d="M${x+2} 70 V82" ${S(2)} opacity=".45"/>`).join('')}`;
  case 'bucket':return`<path d="M62 76 C60 44 80 34 100 34 C120 34 140 44 138 76Z" fill="${c}" ${st}/><path d="M60 72 Q100 80 140 72 L160 92 Q100 104 40 92Z" fill="${c}" ${st}/>`+ln('M64 66 Q100 72 136 66',2.2,.55)+ln('M74 46 l8 6 M96 40 l8 6 M118 44 l8 6',2,.4);
  case 'beret':return`<path d="M50 74 C40 50 70 30 104 32 C140 34 160 54 150 74 Q100 84 50 74Z" fill="${c}" ${st}/><path d="M102 32 v-8" ${S(4)}/>`;
  case 'newsboy':return`<path d="M54 76 C50 46 74 32 100 32 C128 32 152 46 146 76Z" fill="${c}" ${st}/><path d="M60 76 Q100 70 140 76 Q130 90 100 90 Q70 90 60 76Z" fill="${c}" ${st}/><circle cx="100" cy="34" r="4" fill="${c}" ${st}/>`+ln('M100 36 L100 72 M74 44 L84 72 M126 44 L116 72',2,.5);
  case 'bow':return`<path d="M100 44 L76 30 Q66 44 76 58Z M100 44 L124 30 Q134 44 124 58Z" fill="${c}" ${st}/><circle cx="100" cy="44" r="7" fill="${c}" ${st}/>`;
  case 'band':return`<path d="M58 72 C64 46 136 46 142 72" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M58 72 C64 46 136 46 142 72" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>`;
  case 'chef':return`<path d="M64 80 C46 76 44 46 66 44 C66 24 92 18 100 30 C110 16 136 24 134 44 C156 46 154 76 136 80 Z" fill="#fff" ${st}/><rect x="62" y="70" width="76" height="18" rx="4" fill="#fff" ${st}/>`;
  case 'straw':return`<ellipse cx="100" cy="80" rx="70" ry="14" fill="#f6c453" ${st}/><path d="M66 80 C64 46 80 36 100 36 C120 36 136 46 134 80Z" fill="#f6c453" ${st}/><path d="M66 70 Q100 78 134 70 L134 78 Q100 86 66 78Z" fill="${c}" ${S(2.6)}/>`;
  case 'crown':return`<path d="M70 50 L70 24 L84 38 L100 18 L116 38 L130 24 L130 50 Z" fill="#ffd23f" ${st}/><circle cx="100" cy="36" r="4" fill="#ff4d6d" ${S(2.2)}/>`;
  case 'helmet':return`<path d="M50 86 C46 44 76 28 100 28 C124 28 154 44 150 86 Z" fill="${c}" ${st}/><path d="M50 86 H150" ${S(W)}/><rect x="84" y="30" width="32" height="10" rx="5" fill="#fff" ${S(2.6)}/>`;
  default:return'';}}

/* ---------- MẶT ---------- */
function face(o){const f=o.face||'ok';let s='';
  const dot=x=>`<ellipse cx="${x}" cy="97" rx="3.6" ry="4.6" fill="${K}"/>`, arc=x=>`<path d="M${x-6} 98 q6 -7 12 0" fill="none" ${st}/>`, shut=x=>`<path d="M${x-6} 96 q6 6 12 0" fill="none" ${st}/>`;
  const L={ok:[dot,dot],happy:[arc,arc],grin:[dot,dot],laugh:[arc,arc],wink:[dot,x=>`<path d="M${x-6} 98 q6 -6 12 0 M${x-6} 98 q6 3 12 0" fill="none" ${st}/>`],shy:[shut,shut],wow:[x=>`<ellipse cx="${x}" cy="97" rx="4.4" ry="5.6" fill="${K}"/>`,x=>`<ellipse cx="${x}" cy="97" rx="4.4" ry="5.6" fill="${K}"/>`],sad:[dot,dot],cool:[x=>`<path d="M${x-6} 97 h12" ${st}/>`,dot],star:[x=>`<path d="M${x} 89 l2.6 5.4 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8z" fill="#ffd23f" ${S(2.2)}/>`,x=>`<path d="M${x} 89 l2.6 5.4 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8z" fill="#ffd23f" ${S(2.2)}/>`]}[f]||[dot,dot];
  s+=L[0](83)+L[1](117);
  if(f==='sad')s+=`<path d="M76 86 l12 -4 M124 86 l-12 -4" fill="none" ${S(3)}/>`;
  const bl=f==='shy'?.95:.82;s+=`<ellipse cx="71" cy="112" rx="11" ry="8" fill="#ff9e9e" opacity="${bl}"/><ellipse cx="129" cy="112" rx="11" ry="8" fill="#ff9e9e" opacity="${bl}"/>`;
  if(f==='shy')s+=ln('M64 110 l4 -4 M70 112 l4 -4 M126 110 l4 -4 M132 112 l4 -4',2,.6);
  s+=`<path d="M99 101 q8 3 2 10" fill="none" ${S(3)}/>`;
  s+={wow:`<ellipse cx="100" cy="121" rx="6" ry="7" fill="#c0392b" ${S(3)}/>`,sad:`<path d="M90 124 q10 -8 20 0" fill="none" ${st}/>`,
    happy:`<path d="M88 117 q12 12 24 0 Z" fill="#fff" ${S(3)}/>`,grin:`<path d="M84 115 Q100 132 116 115 Z" fill="#fff" ${S(3)}/>`+ln('M86 118 H114',2),
    laugh:`<path d="M84 114 Q100 136 116 114 Z" fill="#c0392b" ${S(3)}/><path d="M92 126 q8 -6 16 0 q-8 6 -16 0" fill="#ff8a8a"/>`,
    cool:`<path d="M90 118 q12 6 20 -2" fill="none" ${st}/>`,shy:`<path d="M94 119 q6 4 12 0" fill="none" ${st}/>`,star:`<path d="M86 116 Q100 132 114 116 Z" fill="#fff" ${S(3)}/>`}[f]||`<path d="M90 118 q10 8 20 0" fill="none" ${st}/>`;
  return s}

/* ---------- ÁO ---------- */
const BODY=full=>`M50 196 C48 158 66 142 100 142 C134 142 152 158 150 196 L150 ${full?222:206} L50 ${full?222:206} Z`;
function top(o,id,full){const c=o.topC||'#ffd23f',c2=o.top2||'#fff';const body=BODY(full);
  let s=`<defs><clipPath id="cl${id}"><path d="${body}"/></clipPath></defs><path d="${body}" fill="${c}" ${st}/>`;
  const inC=x=>`<g clip-path="url(#cl${id})">${x}</g>`+`<path d="${body}" fill="none" ${st}/>`;
  const neck=`<path d="M86 142 Q100 154 114 142" fill="none" stroke="${c2}" stroke-width="6"/><path d="M84 142 Q100 158 116 142" fill="none" ${st}/>`;
  switch(o.top){
    case 'stripe':s+=inC([150,164,178,192,206,220].map(y=>`<rect x="40" y="${y}" width="120" height="7" fill="${c2}"/>`).join(''))+neck;break;
    case 'check':{let q='';for(let j=0;j<8;j++)for(let i=0;i<12;i++)if((i+j)%2)q+=`<rect x="${40+i*10}" y="${146+j*10}" width="10" height="10" fill="${c2}"/>`;s+=inC(q)+neck;break}
    case 'heart':s+=neck+`<path d="M100 192 C84 180 86 166 96 168 Q100 170 100 174 Q100 170 104 168 C114 166 116 180 100 192Z" fill="${c2}" ${S(2.8)}/>`;break;
    case 'sweater':s+=`<path d="M82 142 Q100 160 118 142" fill="${c2}" ${st}/>`+inC(`<path d="M50 ${full?214:200} H150" ${S(2)} opacity=".35"/>`+[60,70,80,90,100,110,120,130,140].map(x=>`<path d="M${x} ${full?216:202} v10" ${S(1.8)} opacity=".35"/>`).join(''));break;
    case 'cardigan':s+=inC(`<path d="M84 142 L100 186 L116 142 Z" fill="${c2}" ${st}/>`)+`<path d="M100 186 V222" ${S(2.4)}/>${[192,204].map(y=>`<circle cx="106" cy="${y}" r="2.8" fill="#fff" ${S(1.8)}/>`).join('')}<path d="M62 190 h14 v10 h-14z M124 190 h14 v10 h-14z" fill="none" ${S(2.2)}/>`;break;
    case 'polo':s+=`<path d="M86 142 L80 156 L98 152 L100 146 L102 152 L120 156 L114 142" fill="${c2}" ${st}/><path d="M100 152 V172" ${S(2.4)}/>${[158,166].map(y=>`<circle cx="104" cy="${y}" r="2.2" fill="${K}"/>`).join('')}`;break;
    case 'overall':s+=inC(`<path d="M70 176 H130 V230 H70Z" fill="${c2}" ${st}/><path d="M74 144 L80 178 M126 144 L120 178" stroke="${c2}" stroke-width="9"/><path d="M74 144 L80 178 M126 144 L120 178" fill="none" ${S(2)}/><circle cx="80" cy="180" r="3" fill="#ffd23f" ${S(1.8)}/><circle cx="120" cy="180" r="3" fill="#ffd23f" ${S(1.8)}/><path d="M90 192 h20 v12 h-20z" fill="none" ${S(2)}/>`);break;
    case 'jacket':s+=inC(`<path d="M84 142 L100 230 L116 142Z" fill="${c2}" ${st}/>`)+`<path d="M84 142 L76 160 L92 166 L100 150 L108 166 L124 160 L116 142" fill="${c}" ${st}/><path d="M100 168 V222" ${S(2.4)}/><path d="M64 186 h14 M122 186 h14" ${S(2.4)}/>`;break;
    case 'track':s+=`<path d="M84 140 L84 150 Q100 156 116 150 L116 140" fill="${c}" ${st}/><path d="M100 152 V222" ${S(2.4)}/>`+inC(`<path d="M58 146 L52 222 M64 146 L58 222 M142 146 L148 222 M136 146 L142 222" stroke="${c2}" stroke-width="3.4"/>`);break;
    case 'blazer':s+=inC(`<path d="M82 142 L100 230 L118 142Z" fill="#fff" ${st}/>`)+`<path d="M95 146 L100 152 L105 146 L104 182 L100 190 L96 182Z" fill="${c2}" ${S(2.4)}/><path d="M82 142 L74 166 L90 172 L100 200 L110 172 L126 166 L118 142" fill="none" ${st}/><circle cx="100" cy="208" r="2.8" fill="${K}"/>`;break;
    case 'vest':s+=inC(`<path d="M40 140 H160 V230 H40Z" fill="#fff"/><path d="M58 146 C60 170 62 196 60 230 H140 C138 196 140 170 142 146 L120 142 L100 186 L80 142Z" fill="${c}" ${st}/>`+[0,1,2].map(i=>`<path d="M${68+i*0} ${180+i*14} l8 -7 8 7 -8 7z M${116} ${180+i*14} l8 -7 8 7 -8 7z" fill="${c2}" ${S(1.6)}/>`).join(''))+`<path d="M88 142 L100 152 L112 142" fill="#fff" ${S(2.6)}/>`;break;
    case 'sailor':s+=`<path d="M70 146 L100 180 L130 146 L124 142 L100 168 L76 142Z" fill="${c2}" ${st}/>`+ln('M78 150 L100 174 L122 150',2,.8)+`<path d="M100 178 l-12 -6 v12z M100 178 l12 -6 v12z" fill="#e8453c" ${S(2.4)}/>`;break;
    case 'hoodie':s+=`<path d="M68 146 C70 160 130 160 132 146" fill="${c}" ${st}/><path d="M92 158 V178 M108 158 V178" ${S(2.6)}/><circle cx="92" cy="180" r="2.6" fill="#fff" ${S(2)}/><circle cx="108" cy="180" r="2.6" fill="#fff" ${S(2)}/><path d="M76 196 H124 V214 H76Z" fill="none" ${S(2.4)}/>`;break;
    case 'apron':s+=inC(`<path d="M74 160 H126 V232 H74Z" fill="${c2}" ${st}/><path d="M74 160 L66 144 M126 160 L134 144" ${S(2.4)}/><path d="M86 188 H114 V204 H86Z" fill="none" ${S(2.2)}/>`)+neck;break;
    case 'chef':s+=`<path d="M100 146 V220" ${S(2.2)}/>${[164,184,204].map(y=>`<circle cx="90" cy="${y}" r="2.8" fill="${K}"/><circle cx="110" cy="${y}" r="2.8" fill="${K}"/>`).join('')}<path d="M86 142 L100 158 L114 142" fill="#ff5d73" ${st}/>`;break;
    default:s+=neck;}
  return s}
/* tay áo có sọc / tay ngắn */
function arms(o){const c=o.topC||'#ffd23f';const short=['tee','heart','stripe','polo','apron','sailor'].includes(o.top)&&o.sleeve!=='long';const L='M58 156 C44 174 40 192 42 206',R='M142 156 C156 174 160 192 158 206';
  let s='';[L,R].forEach(d=>{s+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="${13+W*2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.skin}" stroke-width="13" stroke-linecap="round"/>`;
    s+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" ${short?'stroke-dasharray="22 99"':''}/>`;
    if(short)s+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="${13+W*2}" stroke-dasharray="0 22 1.2 99" opacity=".9"/>`;
    if(o.top==='track')s+=`<path d="${d}" fill="none" stroke="${o.top2||'#fff'}" stroke-width="3" stroke-linecap="round"/>`;
    if(o.top==='stripe'&&!short)s+=`<path d="${d}" fill="none" stroke="${o.top2||'#fff'}" stroke-width="13" stroke-dasharray="4 8"/>`});
  s+=`<circle cx="42" cy="211" r="7" fill="${o.skin}" ${st}/><circle cx="158" cy="211" r="7" fill="${o.skin}" ${st}/>`;return s}
/* quần, váy, giày */
function legs(o){const p=o.pantsC||'#3d5a98',sk=o.skin;let s='';
  const bare=o.bottom==='shorts'||o.bottom==='skirt'||o.bottom==='dress';
  s+=`<path d="M76 222 V262 H96 V222 M104 222 V262 H124 V222" fill="${bare?sk:p}" ${st}/>`;
  if(o.socks)s+=`<path d="M76 248 H96 V262 H76Z M104 248 H124 V262 H104Z" fill="${o.socks}" ${S(3)}/>`;
  if(o.bottom==='shorts')s+=`<path d="M72 216 H128 L130 240 H102 L100 232 L98 240 H70Z" fill="${p}" ${st}/>`;
  else if(!bare)s+=`<path d="M72 216 H128 V240 H72Z" fill="${p}" ${st}/><path d="M100 226 V262" ${S(2.4)}/>`+(o.bottom==='jeans'?ln('M80 230 V258 M120 230 V258',1.6,.5):'');
  const sh=o.shoe||'#fff';s+=`<path d="M70 262 H98 Q100 274 92 276 H68 Q62 270 70 262Z M102 262 H130 Q138 270 132 276 H108 Q100 274 102 262Z" fill="${sh}" ${st}/>`;
  return s}
function skirt(o){const p=o.pantsC||'#ff8fb3';if(o.bottom==='skirt')return`<path d="M70 212 L60 246 Q100 256 140 246 L130 212Z" fill="${p}" ${st}/>`+ln('M84 216 L78 250 M100 216 V252 M116 216 L122 250',2,.5);
  if(o.bottom==='dress')return`<path d="M72 206 L56 252 Q100 264 144 252 L128 206Z" fill="${o.pantsC||'#ff8fb3'}" ${st}/><path d="M60 244 Q100 256 140 244" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`;return''}

GZ.DEF={skin:'#ffe2cc',hair:'boy',hairC:'#2b211c',face:'ok',top:'tee',topC:'#ffd23f',top2:'#fff',bottom:'pants',pantsC:'#3d5a98',shoe:'#ffffff',hat:'',hatC:'#ff5d4d',acc:[]};
GZ.svg=function(o,view){o=Object.assign({},GZ.DEF,o||{});const A=new Set(o.acc||[]);if(A.has('earring'))o.earring='#ffd23f';const id=++uid;const card=view==='card';if(card)view='full';const full=view==='full'||view==='torso'||view==='legs';
  let s='';
  const BS={small:[.92,.82],tall:[1,1.2],big:[1.28,1.06],adult:[1.05,1.14]}[o.build]||[1,1];const tf=`transform="translate(100 142) scale(${BS[0]} ${BS[1]}) translate(-100 -142)"`;
  if(full){s+=`<g ${tf}>`+legs(o);if(A.has('backpack'))s+=`<path d="M56 160 H144 V214 H56Z" fill="${o.bagC||'#3fb68b'}" ${st}/>`;s+=arms(o)+'</g>'}
  s+=hairBack(o);
  s+=`<path d="M90 126 V146 H110 V126Z" fill="${o.skin}" ${st}/>`;
  s+=`<g ${full?tf:''}>`+top(o,id,full);
  if(['tee','heart','stripe','check','apron','sweater'].includes(o.top))s+=`<path d="M90 140 Q100 150 110 140" fill="${o.skin}" stroke="none"/>`;
  if(full)s+=skirt(o);
  if(A.has('necklace'))s+=`<path d="M86 144 Q100 166 114 144" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><circle cx="100" cy="162" r="3.6" fill="#ffd23f" ${S(1.8)}/>`;
  if(A.has('bag'))s+=`<path d="M62 148 L138 206" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M62 148 L138 206" stroke="${o.bagC||'#8a5a32'}" stroke-width="5.5" stroke-linecap="round"/>`+(full?`<rect x="128" y="200" width="24" height="20" rx="5" fill="${o.bagC||'#8a5a32'}" ${st}/>`:'');
  if(A.has('backpack'))s+=`<path d="M70 146 V200 M130 146 V200" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M70 146 V200 M130 146 V200" stroke="${o.bagC||'#3fb68b'}" stroke-width="5.5" stroke-linecap="round"/>`;
  s+='</g>';
  s+=`<ellipse cx="56" cy="102" rx="9" ry="11" fill="${o.skin}" ${st}/><ellipse cx="144" cy="102" rx="9" ry="11" fill="${o.skin}" ${st}/>`;
  if(o.earring)s+=`<circle cx="56" cy="118" r="5" fill="none" stroke="${o.earring}" stroke-width="3"/><circle cx="144" cy="118" r="5" fill="none" stroke="${o.earring}" stroke-width="3"/>`;
  s+=`<path d="M100 48 C126 48 146 66 146 96 C146 124 126 136 100 136 C74 136 54 124 54 96 C54 66 74 48 100 48Z" fill="${o.skin}" ${st}/>`;
  s+=face(o);
  s+=hairFront(o);
  if(A.has('clip'))s+=`<path d="M124 70 l14 -6 M126 78 l14 -6" stroke="${o.clip||'#ffd23f'}" stroke-width="4.5" stroke-linecap="round"/>`;
  if(A.has('glasses'))s+=`<circle cx="83" cy="98" r="12" fill="rgba(255,255,255,.25)" ${S(3)}/><circle cx="117" cy="98" r="12" fill="rgba(255,255,255,.25)" ${S(3)}/><path d="M95 98 H105 M71 96 L58 92 M129 96 L142 92" fill="none" ${S(3)}/>`;
  if(A.has('sunglasses'))s+=`<path d="M68 90 H96 Q96 108 84 108 Q70 108 68 90Z M104 90 H132 Q130 108 116 108 Q104 108 104 90Z" fill="#1f1a17" ${S(3)}/><path d="M74 94 l6 0 M110 94 l6 0" stroke="#7fd1ff" stroke-width="2.4" stroke-linecap="round"/><path d="M96 92 H104 M68 92 L58 90 M132 92 L142 90" ${S(3)}/>`;
  s+=hat(o);
  const f=Math.max(1,BS[0],BS[1]);const vb=card?`${100-100*f} ${142+140*BS[1]-276*f} ${200*f} ${276*f}`:view==='torso'?'22 56 156 170':view==='legs'?'34 150 132 132':full?(BS[0]!==1||BS[1]!==1?`${100-80*Math.max(1,BS[0])} 6 ${160*Math.max(1,BS[0])} ${136+140*BS[1]}`:'20 6 160 276'):view==='head'?'34 14 132 132':'18 8 164 164';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`};
GZ.url=(o,v)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(GZ.svg(o,v));

/* ---------- TỦ ĐỒ ---------- */
GZ.OPT={
 skin:[['#ffe2cc','Sáng'],['#f8d1b0','Hồng'],['#e8b48c','Bánh mật'],['#c98d62','Nâu']],
 face:[['ok','Mỉm cười'],['happy','Vui'],['grin','Cười tươi'],['laugh','Cười lớn'],['wink','Nháy mắt'],['shy','Thẹn'],['cool','Ngầu'],['star','Mắt sao'],['wow','Ngạc nhiên'],['sad','Buồn']],
 hair:[['boy','Ngắn'],['messy','Rối'],['curtain','Rẽ ngôi'],['side','Mái lệch'],['spiky','Dựng'],['bowl','Úp tô'],['bob','Bob'],['long','Dài'],['wavy','Gợn sóng'],['curly','Xoăn'],['pony','Đuôi ngựa'],['pig','Buộc 2 bên'],['braids','Tết 2 bên'],['bun','Búi']],
 hairC:[['#1f1a17','Đen'],['#4a3326','Nâu đậm'],['#8a5a32','Nâu'],['#c98a4a','Nâu sáng'],['#f2c14e','Vàng'],['#ff9eb5','Hồng'],['#8fb8ff','Xanh'],['#b48cf2','Tím']],
 hat:[['','Không'],['cap','Lưỡi trai'],['beanie','Mũ len'],['bucket','Mũ tai bèo'],['beret','Nồi'],['newsboy','Mũ bánh tiêu'],['bow','Nơ'],['band','Băng đô'],['helmet','Mũ bảo hiểm'],['straw','Mũ rơm'],['crown','Vương miện'],['chef','Đầu bếp']],
 top:[['tee','Áo thun'],['heart','Áo tim'],['stripe','Áo sọc'],['check','Áo ca rô'],['polo','Áo polo'],['sweater','Áo len'],['cardigan','Cardigan'],['hoodie','Hoodie'],['jacket','Áo khoác'],['track','Áo thể thao'],['blazer','Vest cà vạt'],['vest','Gi-lê'],['sailor','Thuỷ thủ'],['overall','Quần yếm'],['apron','Tạp dề'],['chef','Áo đầu bếp']],
 topC:['#ffd23f','#ff8a2b','#e8453c','#ff8fb3','#b48cf2','#3567c9','#5bc0eb','#3fb68b','#7a9a5a','#c9a27a','#ffffff','#1f1a17'],
 top2:['#ffffff','#1f1a17','#e8453c','#ffd23f','#3567c9','#ff8fb3','#3fb68b','#b48cf2'],
 bottom:[['pants','Quần dài'],['jeans','Quần jean'],['shorts','Quần short'],['skirt','Chân váy'],['dress','Váy liền']],
 pantsC:['#3d5a98','#1f1a17','#8a5a32','#c9a27a','#7a9a5a','#ff8fb3','#e8453c','#b48cf2','#ffffff'],
 shoe:['#ffffff','#1f1a17','#e8453c','#ffd23f','#3567c9','#8a5a32','#ff8fb3'],
 acc:[['glasses','Kính tròn'],['sunglasses','Kính râm'],['earring','Khuyên tai'],['clip','Kẹp tóc'],['necklace','Vòng cổ'],['bag','Túi đeo chéo'],['backpack','Ba lô']]
};
GZ.rand=function(rng){const Rn=rng||Math.random;const p=a=>a[Rn()*a.length|0];const v=a=>{const x=p(a);return Array.isArray(x)?x[0]:x};const O=GZ.OPT;
  const o={skin:v(O.skin),face:p(['ok','happy','grin','wink']),hair:v(O.hair),hairC:v(O.hairC.slice(0,5)),hat:Rn()<.4?v(O.hat.slice(1,9)):'',hatC:v(O.topC),top:v(O.top.slice(0,13)),topC:v(O.topC),top2:v(O.top2),bottom:v(O.bottom),pantsC:v(O.pantsC),shoe:v(O.shoe),acc:[]};
  if(Rn()<.3)o.acc.push(p(['glasses','sunglasses']));if(Rn()<.4)o.acc.push('earring');if(Rn()<.25)o.acc.push(p(['bag','necklace','clip']));if(o.top2===o.topC)o.top2=o.topC==='#ffffff'?'#1f1a17':'#ffffff';return o};
GZ.load=key=>{try{return JSON.parse(localStorage.getItem(key||'sw-avatar'))}catch(e){return null}};
GZ.save=(o,key)=>localStorage.setItem(key||'sw-avatar',JSON.stringify(o));
})();
