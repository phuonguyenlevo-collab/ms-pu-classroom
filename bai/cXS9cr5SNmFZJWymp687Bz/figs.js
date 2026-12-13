/* Introduction to Reproduction · hình vẽ SVG (tự vẽ, không có chữ đáp án) */
(function(){
const R=window.RP=window.RP||{};
const D=R.D={};
const f1=n=>Math.round(n*10)/10;
/* amoeba-like blob */
function blob(cx,cy,r,seed,rx){rx=rx||1;let p='';const N=36;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;const k=r*(1+.13*Math.sin(3*a+seed)+.07*Math.sin(5*a+seed*2));p+=(i?'L':'M')+f1(cx+Math.cos(a)*k*rx)+','+f1(cy+Math.sin(a)*k)}return p+'Z'}
/* starfish with arm lengths */
function star(cx,cy,L,rot,fill){const N=L.length;let p='';for(let i=0;i<N;i++){const a=rot+i/N*Math.PI*2-Math.PI/2,b=a+Math.PI/N,l=Math.max(L[i],16);
 p+=(i?'L':'M')+f1(cx+Math.cos(a)*l)+','+f1(cy+Math.sin(a)*l)+'L'+f1(cx+Math.cos(b)*17)+','+f1(cy+Math.sin(b)*17)}
 const c=fill||'#e8553e';
 return `<path d="${p}Z" fill="${c}" stroke="${c}" stroke-width="15" stroke-linejoin="round"/>`+
 L.map((l,i)=>{if(l<24)return '';const a=rot+i/N*Math.PI*2-Math.PI/2;return [.4,.6,.8].map(t=>`<circle cx="${f1(cx+Math.cos(a)*l*t)}" cy="${f1(cy+Math.sin(a)*l*t)}" r="2.6" fill="#ffd1a6"/>`).join('')}).join('')+`<circle cx="${cx}" cy="${cy}" r="6" fill="#ffd1a6"/>`}
const arrow=(x1,y,x2)=>`<path d="M${x1},${y}H${x2-8}" stroke="#c8913a" stroke-width="5" stroke-linecap="round"/><path d="M${x2-14},${y-9}L${x2},${y}L${x2-14},${y+9}Z" fill="#c8913a"/>`;
const stg=(k,s)=>`<g class="stg" data-k="${k}">${s}</g>`;
const defs=`<defs><radialGradient id="gEgg" cx=".4" cy=".35"><stop offset="0" stop-color="#fff3dc"/><stop offset="1" stop-color="#f6c98a"/></radialGradient>
<radialGradient id="gCell" cx=".4" cy=".35"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#f2cf73"/></radialGradient>
<radialGradient id="gAm" cx=".4" cy=".35"><stop offset="0" stop-color="#e9f6ea"/><stop offset="1" stop-color="#a9d8b0"/></radialGradient>
<linearGradient id="gPet" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f07b58"/><stop offset="1" stop-color="#ffc58a"/></linearGradient>
<linearGradient id="gSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset="1" stop-color="#5d3a1d"/></linearGradient></defs>`;

/* ---------- 1. flower (longitudinal section) ---------- */
const lead=(x1,y1,x2,y2)=>`<path d="M${x1},${y1}L${x2},${y2}" stroke="#562400" stroke-width="1.6"/><circle cx="${x2}" cy="${y2}" r="3.5" fill="#562400"/>`;
const flowerArt=`
<path d="M320,440V330" stroke="#3d8b46" stroke-width="16" stroke-linecap="round"/>
<path d="M320,410q40,-10 70,-40q-45,5 -70,25z" fill="#4f9d57"/>
<path d="M320,180Q250,120 320,62Q390,120 320,180Z" fill="#ffd9b0" opacity=".8"/>
<path d="M302,322Q232,330 196,378Q258,360 308,336Z" fill="#3f8f48"/><path d="M338,322Q408,330 444,378Q382,360 332,336Z" fill="#3f8f48"/>
<path d="M300,312Q170,305 112,182Q205,190 306,292Z" fill="url(#gPet)" stroke="#d9603f" stroke-width="2"/>
<path d="M340,312Q470,305 528,182Q435,190 334,292Z" fill="url(#gPet)" stroke="#d9603f" stroke-width="2"/>
<path d="M170,236q40,30 120,64M470,236q-40,30 -120,64" stroke="#d9603f" stroke-width="1.4" fill="none" opacity=".6"/>
<ellipse cx="320" cy="324" rx="42" ry="17" fill="#5aa860" stroke="#2f7a3a" stroke-width="2"/>
<path d="M304,302L252,180M336,302L388,180M310,302L278,204M330,302L362,204" stroke="#e7c25a" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="249" cy="168" rx="11" ry="19" fill="#d89a2b" stroke="#9c6512" stroke-width="2" transform="rotate(-22 249 168)"/>
<ellipse cx="391" cy="168" rx="11" ry="19" fill="#d89a2b" stroke="#9c6512" stroke-width="2" transform="rotate(22 391 168)"/>
<ellipse cx="276" cy="193" rx="9" ry="15" fill="#d89a2b" stroke="#9c6512" stroke-width="2" transform="rotate(-18 276 193)"/>
<ellipse cx="364" cy="193" rx="9" ry="15" fill="#d89a2b" stroke="#9c6512" stroke-width="2" transform="rotate(18 364 193)"/>
${[[232,150],[238,140],[262,148],[400,146],[409,154],[385,148]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#f2c230"/>`).join('')}
<path d="M314,252V146h12v106z" fill="#8fd18b" stroke="#2f7a3a" stroke-width="2"/>
<ellipse cx="320" cy="138" rx="20" ry="11" fill="#5fae4e" stroke="#2f7a3a" stroke-width="2"/>
<ellipse cx="320" cy="282" rx="28" ry="36" fill="#bfe6b4" stroke="#2f7a3a" stroke-width="2.5"/>
${[[310,266],[330,266],[310,286],[330,286],[320,302]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="7.5" fill="#fff3c4" stroke="#c8913a" stroke-width="1.6"/>`).join('')}`;
D.flower={v:'0 0 640 440',g:defs+flowerArt+
 lead(132,150,245,160)+lead(132,215,282,250)+lead(132,290,178,238)+lead(132,365,236,352)+
 lead(508,110,336,136)+lead(508,178,326,190)+lead(508,250,346,262)+lead(508,318,330,288)+lead(508,392,352,330)};

/* ---------- 2. genetic variation ---------- */
const sq=(x,y,s,st)=>`<rect x="${x-s}" y="${y-s}" width="${s*2}" height="${s*2}" fill="#5aa7e0" stroke="${st||'#5aa7e0'}" stroke-width="${st?6:0}"/>`;
const ci=(x,y,r,fill,st)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${st||fill}" stroke-width="${st?6:0}"/>`;
D.variation={v:'0 0 640 270',g:
 `<text x="150" y="26" text-anchor="middle" font-weight="800" font-size="20" fill="#8f0500">Sexual reproduction</text><text x="490" y="26" text-anchor="middle" font-weight="800" font-size="20" fill="#044529">Asexual reproduction</text>
 <path d="M20,140H620" stroke="#562400" stroke-dasharray="8 6" stroke-width="2"/><text x="628" y="128" text-anchor="end" font-size="14" fill="#562400">↑ Parents</text><text x="628" y="160" text-anchor="end" font-size="14" fill="#562400">↓ Offspring</text>`+
 stg(0,ci(95,85,34,'#f4a9c8','#d7263d')+`<text x="150" y="92" text-anchor="middle" font-size="24">×</text>`+sq(205,85,32)+`<text x="490" y="92" text-anchor="middle" font-size="0">.</text>`+ci(490,85,34,'#a66fe0','#c7a6f0'))+
 stg(1,`<path d="M110,122L135,175M190,122L165,175" stroke="#562400" stroke-width="2.5"/><path d="M135,175l-12,-6M135,175l2,-13M165,175l12,-6M165,175l-2,-13" stroke="#562400" stroke-width="2.5"/>`+ci(95,215,32,'#f4a9c8','#5aa7e0')+sq(205,215,30,'#d7263d')+
  `<path d="M480,122L450,175M500,122L530,175" stroke="#562400" stroke-width="2.5"/>`+ci(440,215,32,'#a66fe0','#c7a6f0')+ci(540,215,32,'#a66fe0','#c7a6f0'))};

/* ---------- 3. fertilisation ---------- */
const sperm=(x,y,rot,s)=>{s=s||1;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M10,0c14,-8 22,8 36,0s22,-8 36,0" stroke="#7a5ab8" stroke-width="2.4" fill="none"/><ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#b89be8" stroke="#7a5ab8" stroke-width="2"/></g>`};
const egg=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gEgg)" stroke="#e2a25a" stroke-width="5" stroke-dasharray="2 3"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="#e85d75"/>`;
D.fert={v:'0 0 680 250',g:defs+
 stg(0,egg(92,68,36)+`<text x="92" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">23</text>`+sperm(70,170,0,1.1)+`<text x="70" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#7a5ab8">23</text>`)+
 stg(1,arrow(150,120,200)+egg(270,112,46)+sperm(222,84,30,1)+`<path d="M232,98l8,6" stroke="#d7263d" stroke-width="3"/>`)+
 stg(2,arrow(325,120,375)+`<circle cx="440" cy="112" r="46" fill="url(#gEgg)" stroke="#e2a25a" stroke-width="3"/><circle cx="440" cy="112" r="17" fill="#d7263d"/><text x="440" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">46</text>`)+
 stg(3,arrow(495,120,545)+`<g>${[[0,0],[-15,-10],[15,-10],[-15,10],[15,10],[0,-20],[0,20],[-24,0],[24,0]].map(([a,b])=>`<circle cx="${612+a}" cy="${112+b}" r="13" fill="#ffc6a8" stroke="#e0866a" stroke-width="2"/>`).join('')}</g>`)};

/* ---------- 4. binary fission (amoeba) ---------- */
const nuc=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||11}" fill="#8f0500"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#ff9f8f"/>`;
const am=(cx,cy,r,s,rx)=>`<path d="${blob(cx,cy,r,s,rx)}" fill="url(#gAm)" stroke="#2f7a3a" stroke-width="3"/>`;
D.fission={v:'0 0 680 210',g:defs+
 stg(0,am(85,95,52,1)+nuc(85,95))+
 stg(1,arrow(148,95,190)+am(255,95,50,2,1.25)+nuc(238,95,10)+nuc(272,95,10))+
 stg(2,arrow(320,95,362)+am(398,95,36,3)+am(452,95,36,4)+nuc(395,95,10)+nuc(455,95,10))+
 stg(3,arrow(492,95,530)+am(560,72,30,5)+am(630,120,30,6)+nuc(560,72,9)+nuc(630,120,9))};

/* bacteria */
const rod=(x,y,w,dna)=>`<rect x="${x-w/2}" y="${y-20}" width="${w}" height="40" rx="20" fill="#9ed4e8" stroke="#2a7a9a" stroke-width="3"/>`+(dna||[x]).map(c=>`<path d="M${c-14},${y}c5,-10 9,10 14,0s9,-10 14,0" stroke="#8f0500" stroke-width="3" fill="none"/>`).join('');
D.bact={v:'0 0 680 150',g:
 stg(0,rod(80,75,90))+stg(1,arrow(140,75,180)+rod(260,75,130,[235,285]))+
 stg(2,arrow(340,75,380)+`<path d="M392,55h46q12,0 12,10v0q0,10 12,10q-12,0 -12,10v0q0,10 -12,10h-46" fill="none"/>`+rod(440,75,62,[440])+rod(500,75,62,[500]))+
 stg(3,arrow(545,75,575)+rod(620,45,62,[620])+rod(620,110,62,[620]))};

/* ---------- 5. yeast budding ---------- */
const yc=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gCell)" stroke="#b98a1e" stroke-width="3"/>`;
const yn=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||8}" fill="#d7263d"/>`;
D.yeast={v:'0 0 680 220',g:defs+
 stg(0,yc(85,120,50)+yn(85,125))+
 stg(1,arrow(145,120,185)+yc(250,125,48)+yc(286,82,16)+yn(250,128))+
 stg(2,arrow(320,120,360)+yc(410,128,46)+yc(452,80,26)+`<path d="M418,118Q432,100 446,86" stroke="#d7263d" stroke-width="5"/>`+yn(416,122,7)+yn(450,82,7))+
 stg(3,arrow(500,120,540)+yc(580,135,42)+yn(580,138,7)+yc(640,66,28)+yn(640,66,7))};

/* ---------- 6. hydra budding ---------- */
function hydra(x,y,s,bud){s=s||1;const t=(a,b)=>`<path d="M${x},${y-58*s}q${a*s},${-30*s} ${b*s},${-48*s}" stroke="#c9922f" stroke-width="${4*s}" fill="none" stroke-linecap="round"/>`;
 let g=`<path d="M${x-10*s},${y+70*s}Q${x-16*s},${y} ${x-9*s},${y-60*s}H${x+9*s}Q${x+16*s},${y} ${x+10*s},${y+70*s}Z" fill="#f1c45a" stroke="#c9922f" stroke-width="${2.5*s}"/>`+t(-30,-44)+t(-12,-22)+t(10,8)+t(28,40)+t(-2,-6)+`<ellipse cx="${x}" cy="${y+72*s}" rx="${14*s}" ry="${5*s}" fill="#c9922f"/>`;
 if(bud){const b=bud;g+=`<g transform="translate(${x+14*s} ${y+10*s}) rotate(55) scale(${b})"><path d="M-8,0Q-11,-30 -6,-52H6Q11,-30 8,0Z" fill="#f6d27a" stroke="#c9922f" stroke-width="2.5"/>${b>.45?`<path d="M-4,-52q-14,-18 -22,-30M4,-52q12,-18 20,-30M0,-52v-26" stroke="#c9922f" stroke-width="3" fill="none" stroke-linecap="round"/>`:''}</g>`}
 return g}
D.hydra={v:'0 0 680 250',g:`<path d="M0,240H680" stroke="#7fb6e0" stroke-width="6"/>`+
 stg(0,hydra(85,150,1))+stg(1,arrow(135,130,175)+hydra(240,150,1,.38))+stg(2,arrow(300,130,340)+hydra(400,150,1,.85))+
 stg(3,arrow(470,130,505)+hydra(560,150,1)+hydra(640,178,.6))};

/* ---------- 7. starfish fragmentation ---------- */
D.starfish={v:'0 0 680 240',g:`<rect width="680" height="240" rx="18" fill="#d6eef2"/>`+
 stg(0,star(90,120,[62,62,62,62,62],0))+
 stg(1,arrow(160,120,195)+star(255,125,[58,58,58,58,8],.2)+`<g transform="translate(310 60) rotate(40)">${star(0,0,[48,10,10,10,10],0)}</g><path d="M290,85l10,-8M296,94l12,-4" stroke="#562400" stroke-width="2"/>`)+
 stg(2,arrow(345,120,380)+star(430,125,[56,56,56,56,26],.2)+star(470,48,[46,18,18,18,18],.6))+
 stg(3,arrow(520,120,555)+star(600,150,[52,52,52,52,52],.2)+star(625,55,[40,40,40,40,40],.6))};

/* ---------- 8. fern spores ---------- */
function frond(x,y,h,sori){let g=`<path d="M${x},${y}Q${x+8},${y-h/2} ${x},${y-h}" stroke="#2f7a3a" stroke-width="4" fill="none"/>`;const n=7;
 for(let i=1;i<=n;i++){const yy=y-h*i/(n+1),w=24*(1-i/(n+2))+8;g+=`<ellipse cx="${x-w/2-2}" cy="${yy}" rx="${w/2}" ry="7" fill="#5fae4e" transform="rotate(-20 ${x-w/2-2} ${yy})"/><ellipse cx="${x+w/2+4}" cy="${yy}" rx="${w/2}" ry="7" fill="#5fae4e" transform="rotate(20 ${x+w/2+4} ${yy})"/>`;
  if(sori)g+=`<circle cx="${x-w/2-2}" cy="${yy}" r="2.6" fill="#9a4b16"/><circle cx="${x+w/2+4}" cy="${yy}" r="2.6" fill="#9a4b16"/>`}return g}
D.fern={v:'0 0 680 250',g:`<rect x="0" y="218" width="680" height="32" fill="url(#gSoil)"/>`+defs+
 stg(0,frond(70,218,190,1)+frond(105,218,150,1))+
 stg(1,arrow(140,120,175)+`<circle cx="245" cy="115" r="56" fill="#eef8e9" stroke="#2f7a3a" stroke-width="3"/><ellipse cx="245" cy="130" rx="40" ry="18" fill="#5fae4e"/><circle cx="245" cy="120" r="16" fill="#9a4b16"/>`+[[228,96],[262,90],[245,78],[276,104],[214,108],[236,70],[268,72]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.2" fill="#9a4b16"/>`).join(''))+
 stg(2,arrow(312,120,347)+[[370,210],[395,205],[420,212]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#9a4b16"/>`).join('')+`<path d="M410,212c-18,-30 10,-40 22,-22c12,-18 40,-8 22,22z" fill="#7cc46a" stroke="#2f7a3a" stroke-width="2"/><path d="M430,214v10M440,214v8" stroke="#8a5a33" stroke-width="2"/>`)+
 stg(3,arrow(475,120,510)+frond(580,218,120,0)+frond(610,218,90,0))};

/* ---------- 9. vegetative propagation ---------- */
const pot=(x,y)=>`<path d="M${x-40},${y}h80l-10,56h-60z" fill="#c8693a" stroke="#8a4220" stroke-width="2.5"/><rect x="${x-44}" y="${y-8}" width="88" height="12" rx="4" fill="#d97d4b" stroke="#8a4220" stroke-width="2.5"/>`;
const leaf=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${14}" ry="7" fill="${c||'#5fae4e'}" transform="rotate(${r} ${x} ${y})"/>`;
const roots=(x,y,s)=>`<path d="M${x},${y}l-${10*s},${18*s}M${x},${y}l${2*s},${22*s}M${x},${y}l${12*s},${17*s}M${x-5*s},${y+9*s}l-${9*s},${5*s}M${x+6*s},${y+9*s}l${9*s},${6*s}" stroke="#d9c7a0" stroke-width="2.4" stroke-linecap="round"/>`;
D.veg={v:'0 0 680 250',g:`<rect x="0" y="160" width="680" height="45" fill="url(#gSoil)" opacity=".9"/>`+defs+
 /* cutting */
 `<path d="M85,165V80" stroke="#3d7a3a" stroke-width="5"/>${leaf(72,88,-35,'#7a3e7a')}${leaf(98,98,35,'#7a3e7a')}${leaf(74,112,-30,'#9b4f8f')}${leaf(97,124,30,'#9b4f8f')}`+roots(85,165,1.2)+
 /* runner */
 `<path d="M200,158c-4,-22 -20,-40 -30,-52M200,158c0,-28 4,-46 6,-60M200,158c6,-22 22,-38 32,-48" stroke="#3d8b46" stroke-width="3" fill="none"/>${leaf(166,100,-40)}${leaf(206,92,0)}${leaf(234,104,40)}<circle cx="182" cy="140" r="7" fill="#d7263d"/>`+roots(200,160,1)+
 `<path d="M206,160Q250,128 296,158" stroke="#7a9a3a" stroke-width="3.5" fill="none" stroke-dasharray="1 0"/><path d="M296,158c-3,-14 -10,-22 -16,-28M296,158c0,-16 3,-26 4,-32M296,158c4,-12 12,-20 18,-24" stroke="#3d8b46" stroke-width="2.5" fill="none"/>${leaf(282,128,-40)}${leaf(301,122,0)}${leaf(316,132,40)}`+roots(296,160,.7)+
 /* tuber */
 `<ellipse cx="430" cy="182" rx="56" ry="34" fill="#c9a06a" stroke="#8a6a3a" stroke-width="3"/>${[[400,170],[440,165],[465,190],[415,198]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3" fill="#7a5a2a"/>`).join('')}<path d="M440,165q4,-30 -6,-58M400,170q-10,-26 -26,-40" stroke="#b78ad0" stroke-width="5" stroke-linecap="round" fill="none"/>${leaf(430,104,-20,'#5fae4e')}${leaf(372,128,-50,'#5fae4e')}`+
 /* bulb */
 `<path d="M590,200c-46,0 -50,-50 0,-80c50,30 46,80 0,80z" fill="#f2ebe0" stroke="#b9a58a" stroke-width="3"/><path d="M590,122v76M572,130c-12,24 -10,52 4,68M608,130c12,24 10,52 -4,68" stroke="#d6c7ae" stroke-width="2" fill="none"/><path d="M590,122c-2,-30 4,-50 -6,-72M590,122c6,-26 16,-42 24,-58" stroke="#4f9d57" stroke-width="5" stroke-linecap="round" fill="none"/>`+roots(590,200,1.1)};

/* ---------- 10. how the flower parts work together (function) ---------- */
const bee=(x,y,pol)=>`<g transform="translate(${x} ${y})"><ellipse cx="-6" cy="-16" rx="13" ry="8" fill="#e8f4ff" stroke="#8ab" stroke-width="1.5" opacity=".9"/><ellipse cx="8" cy="-17" rx="12" ry="7" fill="#e8f4ff" stroke="#8ab" stroke-width="1.5" opacity=".9"/><ellipse cx="0" cy="0" rx="22" ry="14" fill="#f6c21c" stroke="#3a2a10" stroke-width="2"/><path d="M-8,-13v26M2,-14v28M12,-11v22" stroke="#3a2a10" stroke-width="4"/><circle cx="-22" cy="-2" r="7" fill="#3a2a10"/>${pol?[[-8,6],[2,9],[10,4],[-2,-2],[14,-6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.2" fill="#ffe14a" stroke="#c89a00"/>`).join(''):''}</g>`;
const glowC=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffb000" stroke-width="5" stroke-dasharray="6 5" opacity=".9"/>`;
D.flowerFn={v:'0 0 640 440',g:defs+flowerArt+
 stg(0,`${glowC(160,240,46)}${glowC(480,240,46)}<path d="M560,90q-30,10 -40,30M548,70q-10,6 -22,4M575,112q-8,8 -6,22" stroke="#d7263d" stroke-width="3" fill="none" stroke-linecap="round"/>${bee(590,92)}<text x="590" y="140" text-anchor="middle" font-size="15" font-weight="800" fill="#8f0500">attract</text>`)+
 stg(1,`${glowC(391,166,26)}${bee(420,150,1)}`)+
 stg(2,`${glowC(320,136,28)}${[[312,128],[322,126],[331,130]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#ffe14a" stroke="#c89a00"/>`).join('')}${bee(250,96,0)}`)+
 stg(3,`<path d="M322,142V300" stroke="#ffb000" stroke-width="5" stroke-dasharray="7 4"/><path d="M314,288l8,14l8,-14" fill="none" stroke="#ffb000" stroke-width="4"/>${glowC(320,300,14)}`)+
 stg(4,`<path d="M380,330q40,10 70,40" stroke="#c8913a" stroke-width="4" fill="none" stroke-dasharray="5 5"/><circle cx="500" cy="380" r="34" fill="#e8553e" stroke="#9c2b1a" stroke-width="3"/><path d="M500,346q4,-14 16,-18" stroke="#3d8b46" stroke-width="4" fill="none"/><ellipse cx="490" cy="385" rx="7" ry="10" fill="#fff3c4" stroke="#8a5a33" stroke-width="2"/><ellipse cx="510" cy="378" rx="7" ry="10" fill="#fff3c4" stroke="#8a5a33" stroke-width="2"/><text x="500" y="432" text-anchor="middle" font-size="15" font-weight="800" fill="#562400">fruit + seeds</text>`)};
})();
