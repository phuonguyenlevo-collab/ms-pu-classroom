/* GZ – nhân vật 2D phẳng viền đậm (Gen-Z): mặt tròn, mắt chấm, mũi nét cong, má hồng to.
   GZ.svg(o, view) → chuỗi SVG.  view: 'bust' (chân dung) | 'full' (toàn thân)
   o = {skin, hair:'bob|boy|curly|pig|bun|side|wavy|spiky', hairC, top:'tee|stripe|check|overall|jacket|hoodie|sweater|apron|chef',
        topC, top2, pants, shoe, hat:'cap|beanie|chef|straw|crown', hatC, glasses, earring, clip, bag, face:'ok|happy|wink|wow|sad' } */
(function(){
const GZ=window.GZ={};
const K='#1f1a17',W=3.6;
const S=w=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const st=`stroke="${K}" stroke-width="${W}" stroke-linejoin="round" stroke-linecap="round"`;
let uid=0;
function hairBack(o){const c=o.hairC;switch(o.hair){
  case 'bob':return`<path d="M52 98 C46 46 78 34 100 34 C124 34 154 46 148 98 L150 132 Q142 140 132 134 L68 134 Q58 140 50 132 Z" fill="${c}" ${st}/>`;
  case 'pig':return`<path d="M54 98 C48 50 78 36 100 36 C122 36 152 50 146 98 L146 120 L54 120 Z" fill="${c}" ${st}/>`+
    `<path d="M50 112 C30 118 28 150 40 164 C46 170 56 160 54 148 C52 136 60 126 58 114Z" fill="${c}" ${st}/><path d="M150 112 C170 118 172 150 160 164 C154 170 144 160 146 148 C148 136 140 126 142 114Z" fill="${c}" ${st}/>`;
  case 'curly':{const P=[[100,34],[124,36],[142,48],[150,66],[154,86],[156,106],[152,126],[158,146],[150,164],[134,172],[120,168],[80,168],[66,172],[50,164],[42,146],[48,126],[44,106],[46,86],[50,66],[58,48],[76,36],[100,34]];
    let d=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<P.length;i++){const[x,y]=P[i];const big=(i===10||i===11);d+=big?` L${x} ${y}`:` A11 11 0 0 1 ${x} ${y}`}
    return`<path d="${d}Z" fill="${c}" ${st}/>`+[[60,140],[140,140],[56,112],[144,112]].map(([x,y])=>`<path d="M${x-5} ${y} q5 -7 10 0" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
  case 'wavy':return`<path d="M54 96 C46 44 80 34 100 34 C126 34 156 46 148 96 C156 116 146 132 152 150 C140 160 130 150 126 142 L74 142 C70 150 60 160 48 150 C54 132 44 116 52 96Z" fill="${c}" ${st}/>`;
  case 'bun':return`<circle cx="100" cy="30" r="17" fill="${c}" ${st}/><path d="M54 98 C48 52 78 40 100 40 C122 40 152 52 146 98 L146 116 L54 116 Z" fill="${c}" ${st}/>`;
  default:return'';}}
function hairFront(o){const c=o.hairC;switch(o.hair){
  case 'bob':return`<path d="M56 94 C52 54 78 40 100 40 C124 40 150 54 144 94 C142 86 140 80 136 78 Q100 86 64 78 C60 80 58 86 56 94Z" fill="${c}" ${st}/><path d="M84 66 q-2 8 0 14 M112 64 q2 8 0 16" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`;
  case 'pig':case 'bun':return`<path d="M56 96 C50 56 78 40 102 40 C128 40 152 58 144 96 C140 84 134 76 126 74 C110 80 90 74 80 62 C74 76 64 84 56 96Z" fill="${c}" ${st}/>`;
  case 'boy':return`<path d="M54 96 C48 60 62 42 82 40 C96 30 118 32 128 42 C146 48 152 72 146 96 C142 84 138 78 132 74 C118 80 96 80 76 70 C68 78 60 84 54 96Z" fill="${c}" ${st}/>`;
  case 'spiky':return`<path d="M54 98 C50 72 56 58 64 52 L58 38 L74 44 L76 28 L90 40 L100 24 L110 40 L124 28 L126 44 L142 38 L136 54 C146 62 150 78 146 98 C140 84 132 76 124 74 L118 84 L110 72 L100 84 L90 72 L82 84 L76 74 C66 78 58 86 54 98Z" fill="${c}" ${st}/>`;
  case 'side':return`<path d="M54 98 C48 56 78 38 104 38 C130 38 152 58 146 98 C142 86 136 76 128 70 C116 76 104 74 94 64 C84 76 68 84 54 98Z" fill="${c}" ${st}/>`;
  case 'curly':case 'wavy':return`<path d="M56 94 C50 54 80 38 102 38 C128 38 152 56 144 94 C136 80 128 70 118 64 C104 74 80 70 70 64 C64 72 58 82 56 94Z" fill="${c}" ${st}/>`+(o.hair==='curly'?`<path d="M80 52 q6 6 12 2 M106 50 q6 6 12 2" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`:'');
  default:return'';}}
function hat(o){const c=o.hatC||'#ff5d4d';switch(o.hat){
  case 'cap':return`<path d="M56 78 C54 44 78 32 100 32 C124 32 146 44 144 78 Z" fill="${c}" ${st}/><path d="M58 78 C80 70 120 70 144 78 C158 80 172 82 170 90 C150 92 140 86 130 86 C110 82 84 82 58 88 Z" fill="${c}" ${st}/><circle cx="100" cy="34" r="4" fill="${c}" ${st}/><path d="M100 36 V74 M78 40 Q72 58 74 76 M122 40 Q128 58 126 76" fill="none" stroke="${K}" stroke-width="2.2" opacity=".55"/>`;
  case 'beanie':return`<path d="M56 74 C54 40 78 28 100 28 C122 28 146 40 144 74 Z" fill="${c}" ${st}/><rect x="52" y="66" width="96" height="20" rx="9" fill="${c}" ${st}/>${[62,72,82,92,102,112,122,132].map(x=>`<path d="M${x+2} 70 V82" stroke="${K}" stroke-width="2" opacity=".5"/>`).join('')}<rect x="92" y="70" width="16" height="10" rx="2" fill="#fff" ${S(2.4)}/>`;
  case 'chef':return`<path d="M64 80 C46 76 44 46 66 44 C66 24 92 18 100 30 C110 16 136 24 134 44 C156 46 154 76 136 80 Z" fill="#fff" ${st}/><rect x="62" y="70" width="76" height="18" rx="4" fill="#fff" ${st}/>`;
  case 'straw':return`<ellipse cx="100" cy="80" rx="70" ry="14" fill="#f6c453" ${st}/><path d="M66 80 C64 46 80 36 100 36 C120 36 136 46 134 80Z" fill="#f6c453" ${st}/><path d="M66 70 Q100 78 134 70 L134 78 Q100 86 66 78Z" fill="${c}" ${S(2.6)}/>`;
  case 'crown':return`<path d="M70 50 L70 24 L84 38 L100 18 L116 38 L130 24 L130 50 Z" fill="#ffd23f" ${st}/><circle cx="100" cy="36" r="4" fill="#ff4d6d" ${S(2.2)}/>`;
  default:return'';}}
function face(o){const f=o.face||'ok';let s='';
  const eye=(x)=>f==='happy'?`<path d="M${x-6} 98 q6 -7 12 0" fill="none" ${st}/>`:f==='wow'?`<ellipse cx="${x}" cy="97" rx="4.2" ry="5.4" fill="${K}"/>`:`<ellipse cx="${x}" cy="97" rx="3.6" ry="4.6" fill="${K}"/>`;
  s+=eye(83);s+=f==='wink'?`<path d="M111 98 q6 -6 12 0 M111 98 q6 3 12 0" fill="none" ${st}/>`:eye(117);
  if(f==='sad')s+=`<path d="M76 86 l12 -4 M124 86 l-12 -4" fill="none" ${S(3)}/>`;
  s+=`<ellipse cx="71" cy="112" rx="11" ry="8" fill="#ff9e9e" opacity=".85"/><ellipse cx="129" cy="112" rx="11" ry="8" fill="#ff9e9e" opacity=".85"/>`;
  s+=`<path d="M99 101 q8 3 2 10" fill="none" ${S(3)}/>`;
  s+=f==='wow'?`<ellipse cx="100" cy="121" rx="6" ry="7" fill="#c0392b" ${S(3)}/>`:f==='sad'?`<path d="M90 124 q10 -8 20 0" fill="none" ${st}/>`:f==='happy'?`<path d="M88 117 q12 12 24 0 Z" fill="#fff" ${S(3)}/>`:`<path d="M90 118 q10 8 20 0" fill="none" ${st}/>`;
  return s}
function top(o,id,full){const c=o.topC||'#ffd23f',c2=o.top2||'#fff';const body=`M50 196 C48 158 66 142 100 142 C134 142 152 158 150 196 L150 ${full?222:206} L50 ${full?222:206} Z`;
  const clip=`<clipPath id="cl${id}"><path d="${body}"/></clipPath>`;let s=`<defs>${clip}</defs><path d="${body}" fill="${c}" ${st}/>`;
  const inC=(x)=>`<g clip-path="url(#cl${id})">${x}</g>`;
  switch(o.top){
    case 'stripe':s+=inC([150,164,178,192,206,220].map(y=>`<rect x="40" y="${y}" width="120" height="7" fill="${c2}"/>`).join(''))+`<path d="${body}" fill="none" ${st}/>`;break;
    case 'check':{let q='';for(let j=0;j<8;j++)for(let i=0;i<12;i++)if((i+j)%2)q+=`<rect x="${40+i*10}" y="${146+j*10}" width="10" height="10" fill="${K}"/>`;s+=inC(q)+`<path d="${body}" fill="none" ${st}/>`;break}
    case 'overall':s+=inC(`<path d="M70 176 H130 V230 H70Z" fill="${c2}" ${st}/><path d="M74 144 L80 178 M126 144 L120 178" stroke="${c2}" stroke-width="9"/><path d="M74 144 L80 178 M126 144 L120 178" fill="none" stroke="${K}" stroke-width="2"/><circle cx="80" cy="180" r="3" fill="#ffd23f" ${S(1.8)}/><circle cx="120" cy="180" r="3" fill="#ffd23f" ${S(1.8)}/>`)+`<path d="${body}" fill="none" ${st}/>`;break;
    case 'jacket':s+=inC(`<path d="M84 142 L100 230 L116 142Z" fill="${c2}" ${st}/>`)+`<path d="M84 142 L76 160 L92 166 L100 150 L108 166 L124 160 L116 142" fill="${c}" ${st}/><path d="M100 168 V222" stroke="${K}" stroke-width="2.4"/>`;break;
    case 'hoodie':s+=`<path d="M68 146 C70 160 130 160 132 146" fill="${c}" ${st}/><path d="M92 158 V178 M108 158 V178" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/><circle cx="92" cy="180" r="2.6" fill="#fff" ${S(2)}/><circle cx="108" cy="180" r="2.6" fill="#fff" ${S(2)}/><path d="M76 196 H124 V214 H76Z" fill="none" stroke="${K}" stroke-width="2.4"/>`;break;
    case 'sweater':s+=`<path d="M82 142 Q100 160 118 142" fill="${c2}" ${st}/>`+inC(`<path d="M50 198 H150" stroke="${K}" stroke-width="2" opacity=".35"/>`);break;
    case 'apron':s+=inC(`<path d="M74 160 H126 V232 H74Z" fill="${c2}" ${st}/><path d="M74 160 L66 144 M126 160 L134 144" stroke="${K}" stroke-width="2.4"/><path d="M86 188 H114 V204 H86Z" fill="none" stroke="${K}" stroke-width="2.2"/>`)+`<path d="${body}" fill="none" ${st}/>`;break;
    case 'chef':s+=`<path d="M100 146 V220" stroke="${K}" stroke-width="2.2"/>${[164,184,204].map(y=>`<circle cx="90" cy="${y}" r="2.8" fill="${K}"/><circle cx="110" cy="${y}" r="2.8" fill="${K}"/>`).join('')}<path d="M86 142 L100 158 L114 142" fill="#ff5d73" ${st}/>`;break;
    default:s+=`<path d="M86 142 Q100 154 114 142" fill="none" stroke="${c2}" stroke-width="6"/><path d="M84 142 Q100 158 116 142" fill="none" ${st}/>`;}
  return s}
GZ.svg=function(o,view){o=Object.assign({skin:'#ffe2cc',hair:'boy',hairC:'#2b211c',top:'tee',topC:'#ffd23f',pants:'#3d5a98',shoe:'#fff'},o||{});const id=++uid;const full=view==='full';
  let s='';
  if(full){ // tay, chân
    if(o.dress)s+=`<path d="M80 236 V262 H94 V236 M106 236 V262 H120 V236" fill="${o.skin}" ${st}/><path d="M76 222 L60 250 Q100 262 140 250 L124 222Z" fill="${o.dress}" ${st}/><path d="M66 244 Q100 254 134 244" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`;
    else s+=`<path d="M74 220 V262 H96 V220 M104 220 V262 H126 V220" fill="${o.pants}" ${st}/><path d="M72 220 H128 V240 H72Z" fill="${o.pants}" ${st}/><path d="M100 226 V262" stroke="${K}" stroke-width="2.4"/>`;
    s+=`<path d="M70 262 H98 Q100 274 92 276 H68 Q62 270 70 262Z M102 262 H130 Q138 270 132 276 H108 Q100 274 102 262Z" fill="${o.shoe}" ${st}/>`;
    s+=`<path d="M60 156 C52 174 50 192 52 206" fill="none" stroke="${K}" stroke-width="${13+W*2}" stroke-linecap="round"/><path d="M60 156 C52 174 50 192 52 206" fill="none" stroke="${o.topC}" stroke-width="13" stroke-linecap="round"/>`;
    s+=`<path d="M140 156 C148 174 150 192 148 206" fill="none" stroke="${K}" stroke-width="${13+W*2}" stroke-linecap="round"/><path d="M140 156 C148 174 150 192 148 206" fill="none" stroke="${o.topC}" stroke-width="13" stroke-linecap="round"/>`;
    s+=`<circle cx="52" cy="211" r="6.5" fill="${o.skin}" ${st}/><circle cx="148" cy="211" r="6.5" fill="${o.skin}" ${st}/>`;}
  s+=hairBack(o);
  s+=`<path d="M90 126 V146 H110 V126Z" fill="${o.skin}" ${st}/>`;
  s+=top(o,id,full);
  if(o.top==='tee'||o.top==='sweater'||!o.top)s+=`<path d="M90 140 Q100 150 110 140" fill="${o.skin}" stroke="none"/>`;
  if(o.bag)s+=`<path d="M60 150 L140 214" stroke="${o.bag}" stroke-width="9"/><path d="M60 150 L140 214" stroke="${K}" stroke-width="2" fill="none" transform="translate(0 4)"/><path d="M60 150 L140 214" stroke="${K}" stroke-width="2" fill="none" transform="translate(0 -4)"/>`;
  s+=`<ellipse cx="56" cy="102" rx="9" ry="11" fill="${o.skin}" ${st}/><ellipse cx="144" cy="102" rx="9" ry="11" fill="${o.skin}" ${st}/>`;
  if(o.earring)s+=`<circle cx="56" cy="118" r="5" fill="none" stroke="${o.earring}" stroke-width="3"/><circle cx="144" cy="118" r="5" fill="none" stroke="${o.earring}" stroke-width="3"/>`;
  s+=`<path d="M100 48 C126 48 146 66 146 96 C146 124 126 136 100 136 C74 136 54 124 54 96 C54 66 74 48 100 48Z" fill="${o.skin}" ${st}/>`;
  s+=face(o);
  s+=hairFront(o);
  if(o.clip)s+=`<path d="M124 70 l14 -6 M126 78 l14 -6" stroke="${o.clip}" stroke-width="4.5" stroke-linecap="round"/>`;
  if(o.glasses)s+=`<circle cx="83" cy="98" r="12" fill="rgba(255,255,255,.25)" ${S(3)}/><circle cx="117" cy="98" r="12" fill="rgba(255,255,255,.25)" ${S(3)}/><path d="M95 98 H105 M71 96 L58 92 M129 96 L142 92" fill="none" ${S(3)}/>`;
  s+=hat(o);
  const vb=full?'20 6 160 276':'18 8 164 164';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`};
})();
