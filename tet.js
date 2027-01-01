/* Theme Tết mai vàng dùng chung cho trang chủ + mọi bài (Ms.Uyên (Pu) Classroom)
   TET.ic(id)      hình SVG: mai, nu, den, lixi, tet, dua, phao, trong, but, quat, en, heo, neu, de, co, k500, dola, xu
   TET.tree(n)     cây mai thay cây thông: n bông (class .lt, thêm .on là nở), #glow = 1 thì có pháo hoa + băng chúc Tết
   TET.money(n)    tiền lì xì rơi (đúng)      TET.goat()  chú dê phun cỏ / lè lưỡi (sai)
   TET.snd.*       âm thanh Tết: tap pick ok win no end warn     TET.rain(canvas,opt)  hoa mai rơi, né theo chuột */
(function(){
if(window.TET)return;
/* ===== hình Tết vẽ bằng SVG ===== */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const R=Array.from.bind(Array),N=(n,f)=>R({length:n},(_,i)=>f(i)).join(''),f1=n=>(+n).toFixed(1);
const five=f=>N(5,i=>`<g transform="rotate(${i*72})">${f}</g>`);
const stam=(n,r,c,d)=>N(n,i=>{const a=i/n*6.283+.2,q=r*(i%2?1:.72);return `<path d="M0 0L${f1(Math.cos(a)*q)} ${f1(Math.sin(a)*q)}" stroke="${c}" stroke-width="1.6"/><circle cx="${f1(Math.cos(a)*q)}" cy="${f1(Math.sin(a)*q)}" r="2.3" fill="${d}"/>`});
const coin=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f6c343" stroke="#b97a12" stroke-width="2"/><circle r="${r*.78}" fill="none" stroke="#b97a12" stroke-width="1.4"/><rect x="${-r*.28}" y="${-r*.28}" width="${r*.56}" height="${r*.56}" fill="#b3140f" stroke="#b97a12" stroke-width="1.5"/></g>`;
const DEFS=()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="tt-gMai" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset="0" stop-color="#f59a00"/><stop offset=".35" stop-color="#ffcb16"/><stop offset="1" stop-color="#ffe35a"/></radialGradient>
<radialGradient id="tt-gDao" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset="0" stop-color="#d32a63"/><stop offset=".4" stop-color="#f58cab"/><stop offset="1" stop-color="#ffd0dc"/></radialGradient>
<linearGradient id="tt-gDen" x1="0" x2="1"><stop offset="0" stop-color="#8c0b0b"/><stop offset=".45" stop-color="#ef3a26"/><stop offset=".62" stop-color="#ff6a3c"/><stop offset="1" stop-color="#9c0f0f"/></linearGradient>
<linearGradient id="tt-gVang" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#d9951c"/></linearGradient>
<radialGradient id="tt-gQuat" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd06a"/><stop offset=".45" stop-color="#ff9d1c"/><stop offset="1" stop-color="#dd6400"/></radialGradient>
<radialGradient id="tt-gSang"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient>
<linearGradient id="tt-gSu" x1="0" x2="1"><stop offset="0" stop-color="#cfdcea"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#a9bdd3"/></linearGradient>
<linearGradient id="tt-gDo" x1="0" x2="1"><stop offset="0" stop-color="#8f0c0c"/><stop offset=".4" stop-color="#d9261c"/><stop offset="1" stop-color="#8a0a0a"/></linearGradient>
<symbol id="tt-mai" viewBox="-50 -50 100 100">${five('<path d="M0 -3C-13 -10 -23 -27 -15 -41C-10 -47 -4 -45 0 -41C4 -45 10 -47 15 -41C23 -27 13 -10 0 -3Z" fill="url(#tt-gMai)" stroke="#e39a00" stroke-width="1.2"/><path d="M0 -10V-30" stroke="#f0a400" stroke-width="1.2" opacity=".7"/>')}${stam(12,17,'#c4410c','#8a2508')}<circle r="4" fill="#9dbb2c"/></symbol>
<symbol id="tt-nu" viewBox="-20 -20 40 40"><path d="M0 14V4" stroke="#6b8f2a" stroke-width="3"/><path d="M0 -12C9 -4 9 6 0 8C-9 6 -9 -4 0 -12Z" fill="var(--nu,#a8bf3a)"/><path d="M-6 6Q0 0 6 6Q0 12 -6 6Z" fill="#5d8a2b"/></symbol>
<symbol id="tt-la" viewBox="-30 -50 60 60"><path d="M0 8C-20 -8 -16 -34 0 -48C16 -34 20 -8 0 8Z" fill="#5fa03a"/><path d="M0 8C20 -8 16 -34 0 -48Z" fill="#3f7f2b"/><path d="M0 8V-44" stroke="#cfe59a" stroke-width="1.6"/></symbol>
<symbol id="tt-den" viewBox="-60 -80 120 220"><path d="M0 -80V-52" stroke="#8a5a12" stroke-width="3"/><rect x="-22" y="-56" width="44" height="12" rx="3" fill="url(#tt-gVang)" stroke="#8a5a12" stroke-width="1.5"/><ellipse rx="54" ry="46" fill="url(#tt-gDen)"/><g fill="none" stroke="#ffc65a" stroke-width="1.8" opacity=".85"><ellipse rx="36" ry="46"/><ellipse rx="16" ry="46"/><path d="M-51 -14Q0 -4 51 -14M-51 16Q0 28 51 16"/></g><rect x="-22" y="43" width="44" height="12" rx="3" fill="url(#tt-gVang)" stroke="#8a5a12" stroke-width="1.5"/><path d="M0 55V74" stroke="#d9261c" stroke-width="4"/><circle cy="76" r="7" fill="#f6c343"/>${N(7,i=>`<path d="M${(i-3)*2} 82Q${(i-3)*4} 105 ${(i-3)*3.6} 132" stroke="${i%2?'#e8352a':'#b3140f'}" stroke-width="3.4" fill="none"/>`)}</symbol>
<symbol id="tt-lixi" viewBox="0 0 100 130"><rect x="8" y="5" width="84" height="120" rx="7" fill="#d11f18"/><rect x="8" y="5" width="84" height="120" rx="7" fill="none" stroke="#ffd25e" stroke-width="3"/><path d="M8 12Q8 5 15 5H85Q92 5 92 12V26Q50 62 8 26Z" fill="#a50f0f" stroke="#ffd25e" stroke-width="2.5"/>${coin(50,46,15)}<use href="#tt-mai" x="22" y="70" width="56" height="56"/><path d="M16 118Q30 104 40 118M60 118Q70 104 84 118" stroke="#ffd25e" stroke-width="2" fill="none"/></symbol>
<symbol id="tt-tet" viewBox="0 0 70 150"><rect x="9" y="16" width="52" height="122" rx="22" fill="#3d8a3b"/><path d="M35 16H40Q61 16 61 38V116Q61 138 39 138H35Z" fill="#2b6b2c"/><path d="M22 20V134M48 20V134" stroke="#66b356" stroke-width="2" opacity=".6"/><path d="M12 14Q35 -8 58 14Q35 28 12 14Z" fill="#55a548"/><g stroke="#f3e2a4" stroke-width="4">${N(7,i=>`<path d="M9 ${32+i*15}Q35 ${38+i*15} 61 ${32+i*15}" fill="none"/>`)}<path d="M35 10V138"/></g><path d="M35 10Q20 -6 30 -2Q36 4 35 10Q46 -6 48 2Q44 8 35 10" fill="#d11f18"/></symbol>
<symbol id="tt-dua" viewBox="0 0 130 120"><ellipse cx="65" cy="66" rx="58" ry="50" fill="#2f7d32"/><g fill="none" stroke="#174f1d" stroke-width="8" opacity=".85"><path d="M65 16Q20 66 65 116M65 16Q110 66 65 116M65 16V116M50 18Q-14 66 50 115M80 18Q144 66 80 115" stroke-dasharray="9 3 15 4"/></g><ellipse cx="45" cy="38" rx="17" ry="9" fill="#fff" opacity=".25" transform="rotate(-28 45 38)"/><path d="M65 17Q62 6 74 3" stroke="#5a7a2a" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(65 68)"><rect x="-23" y="-23" width="46" height="46" fill="#d11f18" stroke="#ffd25e" stroke-width="3" transform="rotate(45)"/><text text-anchor="middle" y="8" font-family="Paytone One,sans-serif" font-weight="800" font-size="24" fill="#ffd25e">Lộc</text></g></symbol>
<symbol id="tt-phao" viewBox="0 0 80 140"><path d="M40 2V128" stroke="#8a5a12" stroke-width="4"/>${N(6,i=>`<g transform="translate(40 ${18+i*19})"><g transform="rotate(28)"><rect x="-32" y="-7" width="30" height="14" rx="3" fill="url(#tt-gDen)"/><rect x="-32" y="-7" width="5" height="14" fill="#f6c343"/><rect x="-8" y="-7" width="5" height="14" fill="#f6c343"/></g><g transform="rotate(-28)"><rect x="2" y="-7" width="30" height="14" rx="3" fill="url(#tt-gDen)"/><rect x="27" y="-7" width="5" height="14" fill="#f6c343"/><rect x="3" y="-7" width="5" height="14" fill="#f6c343"/></g></g>`)}<path d="M40 126l4 7 8-2-5 6 3 3H30l3-3-5-6 8 2Z" fill="#ffb52e"/></symbol>
<symbol id="tt-trong" viewBox="0 0 130 120"><path d="M14 38Q-2 70 18 100Q65 122 112 100Q132 70 116 38Z" fill="url(#tt-gDo)"/><path d="M12 48Q65 76 118 48M16 96Q65 120 114 96" stroke="#f6c343" stroke-width="5" fill="none"/>${N(7,i=>`<circle cx="${20+i*15}" cy="${59+Math.sin(i/6*3.14)*13}" r="3.4" fill="#ffe08a"/>`)}<ellipse cx="65" cy="36" rx="53" ry="21" fill="#f7e3bb" stroke="#b97a12" stroke-width="4"/><ellipse cx="65" cy="36" rx="25" ry="9" fill="none" stroke="#d11f18" stroke-width="3"/><g stroke-linecap="round"><path d="M22 4L62 32M112 2L74 33" stroke="#8a4a18" stroke-width="7"/></g><circle cx="62" cy="32" r="6" fill="#d11f18"/><circle cx="74" cy="33" r="6" fill="#d11f18"/></symbol>
<symbol id="tt-but" viewBox="0 0 120 120"><rect x="10" y="6" width="66" height="104" fill="#d11f18" stroke="#f6c343" stroke-width="4"/><text x="43" y="54" text-anchor="middle" font-family="Great Vibes,cursive" font-size="31" fill="#1c0b06">Tâm</text><text x="43" y="96" text-anchor="middle" font-family="Great Vibes,cursive" font-size="31" fill="#1c0b06">Đức</text><g transform="rotate(24 90 70)"><rect x="84" y="8" width="12" height="70" rx="5" fill="#a9682c"/><rect x="83" y="70" width="14" height="10" fill="#f6c343"/><path d="M83 80H97Q99 100 90 116Q81 100 83 80Z" fill="#1c0b06"/></g></symbol>
<symbol id="tt-quat" viewBox="0 0 120 120"><use href="#tt-la" x="50" y="-6" width="58" height="58"/><use href="#tt-la" x="16" y="0" width="50" height="50" transform="rotate(-24 40 40)"/><circle cx="42" cy="74" r="33" fill="url(#tt-gQuat)"/><circle cx="80" cy="78" r="30" fill="url(#tt-gQuat)"/><circle cx="60" cy="92" r="24" fill="url(#tt-gQuat)"/><path d="M42 42L58 22L80 50" stroke="#4d7a25" stroke-width="4" fill="none"/></symbol>
<symbol id="tt-en" viewBox="0 0 160 100"><path d="M8 26Q44 22 68 46Q86 14 134 4Q112 34 98 52Q116 58 150 88L104 70L128 98Q90 84 74 66Q50 64 34 48Q24 40 8 26Z" fill="#1f2f5c"/><path d="M34 47Q50 63 76 66Q90 70 100 60Q80 58 62 47Q46 36 34 47Z" fill="#fff"/><path d="M24 34Q36 32 42 44Q32 46 26 40Z" fill="#c43a22"/><circle cx="30" cy="33" r="2.4" fill="#fff"/><path d="M8 26L20 29L18 33Z" fill="#e6a21c"/></symbol>
<symbol id="tt-heo" viewBox="0 0 140 110"><path d="M30 84L26 104H46L50 90M96 90L100 104H120L114 80" fill="#b71c12"/><path d="M16 56C16 24 50 12 78 14C112 16 130 38 128 62C126 88 100 98 72 98C42 98 16 86 16 56Z" fill="#e23122"/><path d="M36 20L28 2Q50 4 58 16Z" fill="#b71c12"/><ellipse cx="17" cy="60" rx="11" ry="15" fill="#ff7a5c"/><circle cx="14" cy="56" r="2.6" fill="#6b0d08"/><circle cx="15" cy="65" r="2.6" fill="#6b0d08"/><circle cx="40" cy="44" r="5" fill="#2a0805"/><circle cx="42" cy="42" r="1.7" fill="#fff"/><rect x="66" y="13" width="28" height="6" rx="3" fill="#5a0d08"/><path d="M128 52Q142 44 134 60Q128 68 138 68" stroke="#b71c12" stroke-width="5" fill="none"/><use href="#tt-mai" x="64" y="32" width="50" height="50"/><path d="M50 86Q70 94 92 86" stroke="#ffd25e" stroke-width="3" fill="none"/></symbol>
<symbol id="tt-neu" viewBox="0 0 90 130"><path d="M20 128Q26 40 48 14Q58 4 70 12" stroke="#7a9a35" stroke-width="6" fill="none"/><path d="M20 128Q26 40 48 14" stroke="#4d6b1d" stroke-width="6" stroke-dasharray="2 15" fill="none"/>${N(5,i=>`<path d="M${46+i*5} ${14-i%2*4}l${10+i*3} -9l-4 12z" fill="#5fa03a"/>`)}<path d="M70 12V30" stroke="#8a5a12" stroke-width="2"/><rect x="58" y="30" width="24" height="46" fill="#d11f18" stroke="#ffd25e" stroke-width="2.5"/><path d="M58 76l6 12 6-12 6 12 6-12" fill="#ffd25e"/><text x="70" y="60" text-anchor="middle" font-family="Paytone One,sans-serif" font-weight="800" font-size="9.5" fill="#ffd25e">Phúc</text></symbol>
<symbol id="tt-de" viewBox="0 0 200 250">
<ellipse cx="100" cy="243" rx="62" ry="6" fill="#3b120622"/>
<path d="M76 224V238Q76 243 82 243H92Q97 243 97 238V224ZM103 224V238Q103 243 109 243H119Q125 243 125 238V224Z" fill="#6b4530"/>
<path d="M70 152C56 176 47 206 45 226Q72 236 100 236Q128 236 155 226C153 206 144 176 130 152Z" fill="#c9201c"/>
<path d="M118 152H130C144 176 153 206 155 226Q142 231 127 233.500C131 206 128 178 118 152Z" fill="#a31415"/>
<path d="M45 226Q72 236 100 236Q128 236 155 226L154.300 217.500Q128 227 100 227Q72 227 46 217.500Z" fill="#f3bf4a"/>
<path d="M57 214q5 -8 10 0q5 -8 10 0M123 214q5 -8 10 0q5 -8 10 0" fill="none" stroke="#f3bf4a" stroke-width="2.200" stroke-linecap="round" opacity=".85"/>
<path d="M80 146Q100 162 120 146L124 156Q100 174 76 156Z" fill="#f3bf4a"/>
<path d="M70 156C52 164 44 182 52 196C62 206 80 202 92 196L88 180C80 182 74 180 74 174Z" fill="#d92a24"/>
<path d="M130 156C148 164 156 182 148 196C138 206 120 202 108 196L112 180C120 182 126 180 126 174Z" fill="#b81a19"/>
<path d="M88 179L93 197Q88 199 84 199.500L80 181.500Q84 181 88 179ZM112 179L107 197Q112 199 116 199.500L120 181.500Q116 181 112 179Z" fill="#f3bf4a"/>
<g transform="rotate(-4 100 194)"><rect x="83" y="172" width="34" height="46" rx="4" fill="#e8372c" stroke="#f3bf4a" stroke-width="2"/><path d="M83 180Q100 194 117 180" fill="none" stroke="#f3bf4a" stroke-width="2"/><circle cx="100" cy="199" r="7.500" fill="#f3bf4a"/><rect x="97.300" y="196.300" width="5.400" height="5.400" fill="#c9201c"/></g>
<path d="M84 186Q93 181 97 188Q98 197 89 199Q81 198 84 186ZM116 186Q107 181 103 188Q102 197 111 199Q119 198 116 186Z" fill="#fff6e6" stroke="#e2cdb0" stroke-width="1.200"/>
<g><path d="M78 56C70 30 48 14 28 22C12 29 10 50 24 56C33 59 40 52 37 45C34 40 28 42 28 46C24 40 28 33 36 33C48 33 58 48 62 66Z" fill="#c99552"/><path d="M78 56C70 30 48 14 28 22C46 20 60 36 68 61Z" fill="#e6bd80"/><path d="M24 24L30 34M41 20L41 33M55 27L50 38M66 39L58 48" stroke="#9c6b31" stroke-width="2.200" stroke-linecap="round" fill="none"/></g>
<g transform="matrix(-1 0 0 1 200 0)"><path d="M78 56C70 30 48 14 28 22C12 29 10 50 24 56C33 59 40 52 37 45C34 40 28 42 28 46C24 40 28 33 36 33C48 33 58 48 62 66Z" fill="#b98546"/><path d="M78 56C70 30 48 14 28 22C46 20 60 36 68 61Z" fill="#dcb072"/><path d="M24 24L30 34M41 20L41 33M55 27L50 38M66 39L58 48" stroke="#9c6b31" stroke-width="2.200" stroke-linecap="round" fill="none"/></g>
<path d="M58 78C40 70 18 74 8 90C20 104 44 104 60 94Z" fill="#fff3df"/><path d="M53 83C40 78 26 80 17 90C28 97 44 96 55 91Z" fill="#f6b9a8"/>
<path d="M142 78C160 70 182 74 192 90C180 104 156 104 140 94Z" fill="#f7e6cb"/><path d="M147 83C160 78 174 80 183 90C172 97 156 96 145 91Z" fill="#eda996"/>
<path d="M100 44C132 44 149 64 147 90C146 106 138 116 132 128C125 145 114 154 100 154C86 154 75 145 68 128C62 116 54 106 53 90C51 64 68 44 100 44Z" fill="#fffaf0"/>
<path d="M124 50C140 57 149 71 147 90C146 106 138 116 132 128C125 145 114 154 100 154C118 146 124 132 128 116C134 94 136 70 124 50Z" fill="#f4e4c9"/>
<path d="M100 112C116 112 126 122 124 134C121 147 111 154 100 154C89 154 79 147 76 134C74 122 84 112 100 112Z" fill="#fff" opacity=".9"/>
<path d="M92 150C94 164 98 172 104 174C104 168 110 162 109 149Q100 156 92 150Z" fill="#f0dfc3"/>
<path d="M66 66C62 54 72 42 82 44C84 34 98 32 103 40C112 34 122 40 121 48C132 48 138 58 133 67C126 74 118 70 115 65C109 73 100 72 97 66C91 73 82 73 80 67C76 71 70 71 66 66Z" fill="#fff"/><path d="M80 67C78 61 82 57 86 58M97 66C94 59 99 54 104 56M115 65C112 60 115 55 120 56" fill="none" stroke="#e6d3b5" stroke-width="2.200" stroke-linecap="round"/>
<ellipse cx="78" cy="97" rx="8" ry="10" fill="#3a1d12"/><ellipse cx="122" cy="97" rx="8" ry="10" fill="#3a1d12"/><circle cx="81" cy="93" r="3.200" fill="#fff"/><circle cx="125" cy="93" r="3.200" fill="#fff"/><circle cx="75.500" cy="101" r="1.600" fill="#fff" opacity=".8"/><circle cx="119.500" cy="101" r="1.600" fill="#fff" opacity=".8"/>
<path d="M70 82Q77 77 84 81M116 81Q123 77 130 82" fill="none" stroke="#a87b4d" stroke-width="2.600" stroke-linecap="round"/>
<ellipse cx="70" cy="111" rx="7" ry="5" fill="#ffb8a2" opacity=".75"/><ellipse cx="130" cy="111" rx="7" ry="5" fill="#ffab94" opacity=".75"/>
<path d="M92 121Q100 117 108 121Q107 129 100 131Q93 129 92 121Z" fill="#e08a78"/><path d="M100 131V136M100 136Q94 143 87 138M100 136Q106 143 113 138" fill="none" stroke="#8a4a35" stroke-width="2.600" stroke-linecap="round"/>
<use href="#tt-mai" x="120" y="44" width="30" height="30"/>
</symbol>
${COC_()}${TIEN_()}</defs></svg>`;
const U=(id,x,y,w,h,ex='')=>`<use href="#tt-${id}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h==null?w:h)}" ${ex}/>`;

/* cành / cây: mọc nhánh có hạt giống cố định, trả về nét + điểm nở hoa */
function grow(seed,starts,o={}){const r=rng(seed),paths=[],pts=[],col=o.col||'#5b3520',hi=o.hi||'#8d5a36';
  const go=(x,y,a,len,w,d)=>{const b=(r()-.5)*(o.bend||.9),mx=x+Math.cos(a+b*.6)*len*.5,my=y+Math.sin(a+b*.6)*len*.5,ex=x+Math.cos(a)*len+(r()-.5)*len*.12,ey=y+Math.sin(a)*len+(r()-.5)*len*.12;
    paths.push([x,y,2*mx-(x+ex)/2,2*my-(y+ey)/2,ex,ey,w]);
    if(w<(o.fw||9)){const k=Math.max(1,Math.round(len/(o.gap||30)));for(let i=0;i<k;i++){const t=(i+.6)/k,q=1-t,cx=2*mx-(x+ex)/2,cy=2*my-(y+ey)/2;pts.push([q*q*x+2*q*t*cx+t*t*ex+(r()-.5)*14,q*q*y+2*q*t*cy+t*t*ey+(r()-.5)*14,r()])}}
    if(d<=0)return;const n=d>(o.d||4)-1?2:(r()<.55?2:3);
    for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(o.sp||.95)+(r()-.5)*.45,up=o.up==null?-.12:o.up;let na=a+s;na+=Math.sin(-Math.PI/2-na)*-up;go(ex,ey,na,len*(.68+r()*.22),w*.64,d-1)}};
  starts.forEach(s=>go(...s));
  const svg=paths.map(p=>`<path d="M${f1(p[0])} ${f1(p[1])}Q${f1(p[2])} ${f1(p[3])} ${f1(p[4])} ${f1(p[5])}" stroke="${col}" stroke-width="${f1(p[6])}"/>`).join('')+paths.filter(p=>p[6]>5).map(p=>`<path d="M${f1(p[0]-p[6]*.2)} ${f1(p[1])}Q${f1(p[2]-p[6]*.2)} ${f1(p[3])} ${f1(p[4]-p[6]*.2)} ${f1(p[5])}" stroke="${hi}" stroke-width="${f1(p[6]*.24)}"/>`).join('');
  return{svg:`<g fill="none" stroke-linecap="round">${svg}</g>`,pts}}
const spread=(pts,n,min)=>{const o=[];for(const p of pts){if(o.length>=n)break;if(o.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>min))o.push(p)}return o};
const shuf=(a,s)=>{const r=rng(s);a=a.slice();for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* cành hoa trang trí */
function canh(fl,seed,starts,o={}){const g=grow(seed,starts,o),p=spread(shuf(g.pts,seed),o.n||60,o.min||20);const S=o.s||46;
  return g.svg+p.map((q,i)=>{const s=S*(.62+q[2]*.6);return i%5===4?U('nu',q[0]-11,q[1]-11,22,22,`transform="rotate(${q[2]*200-100} ${f1(q[0])} ${f1(q[1])})"`):U(fl,q[0]-s/2,q[1]-s/2,s,s,`transform="rotate(${f1(q[2]*72)} ${f1(q[0])} ${f1(q[1])})"`)}).join('')}
/* pháo hoa */
const bong=(x,y,r,c,c2,n=18)=>`<g transform="translate(${x} ${y})" stroke-linecap="round">${N(n,i=>{const a=i/n*6.283,q=i%2?1:.74;return `<path d="M${f1(Math.cos(a)*r*.22)} ${f1(Math.sin(a)*r*.22)}L${f1(Math.cos(a)*r*q)} ${f1(Math.sin(a)*r*q)}" stroke="${i%2?c:c2}" stroke-width="${f1(r*.03+1)}" stroke-dasharray="${f1(r*.3)} ${f1(r*.07)} ${f1(r*.1)} ${f1(r*.08)}"/><circle cx="${f1(Math.cos(a)*r*q*1.09)}" cy="${f1(Math.sin(a)*r*q*1.09)}" r="${f1(r*.032+1)}" fill="${i%2?c2:c}"/>`})}<circle r="${r*.1}" fill="#fff6d0"/></g>`;
/* chậu */
const chau=(x,y,w,h,k)=>{const f=k==='do'?'url(#tt-gDo)':'url(#tt-gSu)',s=k==='do'?'#ffd25e':'#2a5a9c';return `<g><ellipse cx="${x}" cy="${y+h}" rx="${w*.62}" ry="12" fill="#0002"/><path d="M${x-w/2} ${y}Q${x-w*.52} ${y+h*.8} ${x-w*.3} ${y+h}H${x+w*.3}Q${x+w*.52} ${y+h*.8} ${x+w/2} ${y}Z" fill="${f}"/><rect x="${x-w*.55}" y="${y-8}" width="${w*1.1}" height="16" rx="7" fill="${f}" stroke="${s}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y-6}" rx="${w*.46}" ry="5" fill="#4a2c17"/><path d="M${x-w*.46} ${y+h*.78}Q${x} ${y+h*.95} ${x+w*.46} ${y+h*.78}M${x-w*.5} ${y+18}H${x+w*.5}" stroke="${s}" stroke-width="3" fill="none"/>${k==='do'?`<text x="${x}" y="${y+h*.68}" text-anchor="middle" font-family="Paytone One,sans-serif" font-weight="800" font-size="${h*.36}" fill="#ffd25e">Xuân</text>`:`<g fill="none" stroke="${s}" stroke-width="2.6"><circle cx="${x}" cy="${y+h*.52}" r="${h*.19}"/><path d="M${x-w*.36} ${y+h*.5}q8 -14 16 0t16 0M${x+w*.36} ${y+h*.5}q-8 -14 -16 0t-16 0"/></g>${U('mai',x-h*.15,y+h*.37,h*.3)}`}</g>`};

/* ---------- hình thêm: tiền lì xì, cỏ, dê lè lưỡi / phun cỏ ---------- */
const blade=(x,y,a,l,w,c)=>{const dx=Math.cos(a),dy=Math.sin(a),px=-dy*w,py=dx*w,k=l*.55,b=l*.18;return `<path d="M${f1(x-px)} ${f1(y-py)}Q${f1(x+dx*k-px+py/w*b)} ${f1(y+dy*k-py-px/w*b)} ${f1(x+dx*l)} ${f1(y+dy*l)}Q${f1(x+dx*k+px+py/w*b)} ${f1(y+dy*k+py-px/w*b)} ${f1(x+px)} ${f1(y+py)}Z" fill="${c}"/>`};
const GC=['#4d8431','#6fa03a','#3a6d25','#8dbb45','#5a9434'];
const dam=(seed,n,r0,l0,w0)=>{const r=rng(seed);return N(n,i=>{const a=i/n*6.283+r()*.5,q=r()*r0;return blade(Math.cos(a)*q,Math.sin(a)*q,a+(r()-.5)*.9,l0*(.55+r()*.6),w0*(.7+r()*.6),GC[i%5])})};
const COC_=()=>`<symbol id="tt-co" viewBox="-60 -60 120 120">${dam(7,22,12,48,5.5)}</symbol>
<symbol id="tt-cobep" viewBox="-150 -150 300 300">${dam(3,30,46,104,10)}${dam(12,26,34,74,9)}<g transform="translate(-96 78) rotate(30) scale(.42)">${dam(5,12,10,58,8)}</g><g transform="translate(104 -70) scale(.36)">${dam(9,12,10,58,8)}</g><use href="#tt-mai" x="22" y="14" width="34" height="34"/></symbol>`;
const TIEN_=()=>`<symbol id="tt-k500" viewBox="0 0 170 80"><rect x="2" y="2" width="166" height="76" rx="5" fill="#46b7c4" stroke="#14606e" stroke-width="3"/><rect x="9" y="9" width="152" height="62" rx="3" fill="#c9f0ee" stroke="#14606e" stroke-width="1.5"/><path d="M9 52Q40 34 74 54T161 44V71H9Z" fill="#8fd9da"/><g transform="translate(40 44)"><path d="M0 14C-24 14 -28 -4 -22 -10Q-13 -8 -9 0Q-11 -13 0 -24Q11 -13 9 0Q13 -8 22 -10C28 -4 24 14 0 14Z" fill="#f2749b" stroke="#b13362" stroke-width="2"/></g><text x="112" y="42" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="24" fill="#0f4f5c">500.000</text><text x="112" y="61" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="12" fill="#0f4f5c">LÌ XÌ MAY MẮN</text></symbol>
<symbol id="tt-dola" viewBox="0 0 170 80"><rect x="2" y="2" width="166" height="76" rx="5" fill="#6fae5c" stroke="#24592a" stroke-width="3"/><rect x="10" y="10" width="150" height="60" rx="3" fill="#e3f3cd" stroke="#24592a" stroke-width="1.5"/><circle cx="85" cy="40" r="25" fill="#a9d48f" stroke="#24592a" stroke-width="2"/><text x="85" y="53" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="36" fill="#1d4d23">$</text><text x="34" y="33" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="19" fill="#1d4d23">100</text><text x="136" y="62" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="19" fill="#1d4d23">100</text></symbol>
${(()=>{const g=cayHoa('mai',26,{s:50,col:'#5b3520',hi:'#94613a'}),c=chau(280,418,150,88,'do');return `<symbol id="tt-caykho" viewBox="0 0 560 560">${g.t}${g.buds}${c}</symbol><symbol id="tt-cay" viewBox="0 0 560 560">${g.t}${g.buds}${g.p.slice(0,46).map(q=>{const s=54*(.75+q[2]*.45);return U('mai',q[0]-s/2,q[1]-s/2,s,s)}).join('')}${c}</symbol>`})()}
<symbol id="tt-xu" viewBox="-30 -30 60 60">${coin(0,0,27)}</symbol>`;

const hills=(y,c,s,a)=>{const r=rng(s);let d=`M-10 900V${y}`,x=-10;while(x<1450){const w=150+r()*170;d+=`Q${f1(x+w/2)} ${f1(y-a*(.5+r()))} ${f1(x+w)} ${f1(y-r()*16)}`;x+=w}return `<path d="${d}V900Z" fill="${c}"/>`};
const PI=-Math.PI;
const cayHoa=(fl,seed,o)=>{const g=grow(seed,[[280,418,PI/2-.12,o.len||98,24,5]],{sp:o.sp||1,up:o.up==null?.1:o.up,bend:1.1,gap:22,fw:8,col:o.col,hi:o.hi});
  const p=spread(shuf(g.pts.filter(q=>q[0]>34&&q[0]<526&&q[1]>38&&q[1]<390),seed),80,24);
  return{p,t:g.svg,buds:p.map(q=>U('nu',q[0]-9,q[1]-9,18,18)).join(''),fl:p.map((q,i)=>{const s=o.s*(.75+q[2]*.45);return `<g class="i no" style="transform-origin:${f1(q[0])}px ${f1(q[1])}px">${U(fl,q[0]-s/2,q[1]-s/2,s,s)}</g>`}).join('')}};

const PM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const sv=(vb,h,c='',x='')=>`<svg class="${c}" viewBox="${vb}" aria-hidden="true" ${x}>${h}</svg>`;
const CSS=`.tt-an{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483250;will-change:transform}.tt-an svg{display:block;width:100%;height:100%;overflow:visible}
.tt-de{position:fixed;right:2vw;bottom:0;z-index:2147483300;pointer-events:none;transform:translateY(110%)}.tt-de>svg{display:block;width:100%;height:auto;overflow:visible}
.tt-say{position:absolute;right:86%;top:0;white-space:nowrap;background:#fffdf4;color:#5a1a0a;border:3px solid #5a1a0a;border-radius:18px 18px 4px 18px;padding:7px 15px;font:900 19px/1.25 "Be Vietnam Pro",system-ui,sans-serif;opacity:0;transform:scale(.5);transform-origin:right bottom;transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.6,1)}.tt-say.on{opacity:1;transform:none}
svg.tt-tree{border-radius:22px;overflow:hidden}svg.tt-tree .lt{transform:scale(0);filter:none!important;transition:transform .7s cubic-bezier(.3,1.7,.5,1)}svg.tt-tree .lt.on{transform:none}svg.tt-tree .phg{opacity:0;transition:opacity .6s}svg.tt-tree #glow[opacity="1"]~.phg{opacity:1}
.clock:has(svg.tt-tree){background:linear-gradient(180deg,#b3121a,#c8161d 70%,#d9322a)}.clock:has(svg.tt-tree) h1{color:#ffdf7a}.clock:has(svg.tt-tree) .sub{opacity:1;color:#fff1cf}.clock:has(svg.tt-tree) .cmsg{color:#ffdf7a}.clock:has(svg.tt-tree) .cane i{background:repeating-linear-gradient(-45deg,#fff6d8 0 12px,#ffc21a 12px 24px)}.clock:has(svg.tt-tree) .cb.main{background:#ffc21a;border-color:#ffc21a;color:#5a1a0a}.clock:has(svg.tt-tree) .digits.warn{color:#ffd453}.clock:has(svg.tt-tree) .digits.end{color:#ffdf7a}
.tt-e{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em}
html[data-tet="0"] .tt-do{display:none}html[data-tet="0"] .tt-dat{fill:#86ba5f}html[data-tet="0"] svg.tt-tree #tt-ck stop{stop-color:#e4f3ee}html[data-tet="0"] .clock:has(svg.tt-tree){background:linear-gradient(180deg,#2c5a38,#3f7a40 70%,#4f8f4a)}html[data-tet="0"] .clock:has(svg.tt-tree) .cane i{background:repeating-linear-gradient(-45deg,#fffdf4 0 12px,#8cc152 12px 24px)}
@media(prefers-reduced-motion:reduce){svg.tt-tree .lt{transition:none}}`;
const st=document.createElement('style');st.textContent=CSS;(document.head||document.documentElement).appendChild(st);
const put=()=>{if(document.getElementById('tt-defs'))return;const d=document.createElement('div');d.id='tt-defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=DEFS();document.body.insertBefore(d,document.body.firstChild)};
document.body?put():document.addEventListener('DOMContentLoaded',put);
const VB={mai:'-50 -50 100 100',co:'-60 -60 120 120',cobep:'-150 -150 300 300',xu:'-30 -30 60 60'};
const ic=(id,c='',s='')=>`<svg class="${c}" ${s?`style="${s}"`:''} aria-hidden="true"><use href="#tt-${id}" width="100%" height="100%"/></svg>`;

/* ---------- cây mai đếm giờ ---------- */
function tree(n=35){const g=cayHoa('mai',26,{s:50,col:'#5b3520',hi:'#94613a'});const p=g.p.slice(0,n);
  return `<svg class="tree tt-tree" viewBox="0 0 560 560" role="img" aria-label="Cây mai nở hoa dần theo thời gian"><defs><linearGradient id="tt-ck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><rect width="560" height="560" fill="url(#tt-ck)"/><circle cx="280" cy="220" r="200" fill="#fffbe6" opacity=".7"/><circle id="glow" cx="280" cy="215" r="225" fill="#ffd453" opacity="0"/><path class="tt-dat" d="M0 500Q280 476 560 500V560H0Z" fill="#c8161d"/>${g.t}${g.buds}${p.map((q,i)=>{const s=50*(.75+q[2]*.45)*(n<50?1.18:1);return `<g class="lt" data-l="${i}" style="transform-origin:${f1(q[0])}px ${f1(q[1])}px">${U('mai',q[0]-s/2,q[1]-s/2,s,s)}</g>`}).join('')}${chau(280,418,150,88,'do')}<g class="tt-do">${U('dua',50,430,104,96)}${U('tet',408,404,56,120)}${U('tet',454,414,52,111)}</g><g class="phg">${bong(110,100,70,'#ff5b4d','#e08a00')}${bong(450,90,78,'#e2437f','#e08a00')}${bong(285,66,52,'#2f9a6a','#ff5b4d',14)}<g class="tt-do" transform="translate(280 505) rotate(-3)"><rect x="-205" y="-46" width="410" height="84" rx="16" fill="#c8161d" stroke="#ffd25e" stroke-width="5"/><text text-anchor="middle" y="14" font-family="Great Vibes,cursive" font-size="42" fill="#ffe9a6">Chúc Mừng Năm Mới</text></g></g></svg>`}

/* ---------- đúng: lì xì, tiền 500.000, đô la rơi ---------- */
let mT=0;
function money(n=18){const now=Date.now();if(PM()||now-mT<500||document.hidden)return;mT=now;const W=innerWidth,H=innerHeight;n=Math.min(60,Math.round(n*(W<600?.6:1)));
  const K=['lixi','k500','dola','lixi','k500','xu'];const box=document.createElement('div');box.setAttribute('aria-hidden','true');document.body.appendChild(box);let mx=0;
  for(let i=0;i<n;i++){const k=K[i%6],e=document.createElement('div'),z=.75+Math.random()*.5,w=(k==='lixi'?54:k==='xu'?34:104)*z,h=k==='lixi'?w*1.3:k==='xu'?w:w*.47;e.className='tt-an';e.style.width=w+'px';e.style.height=h+'px';
    e.innerHTML=ic(k);box.appendChild(e);const x=(i+Math.random())/n*W-w/2,sw=(Math.random()*2-1)*90,r=Math.random()*60-30,r2=r+(Math.random()*2-1)*200,d=1500+Math.random()*1300,dl=Math.random()*450,fl=k==='lixi'?0:360*(Math.random()<.5?-1:1);mx=Math.max(mx,d+dl);
    e.animate([{transform:`translate(${x}px,${-h-60}px) rotate(${r}deg) rotateX(0deg)`},{transform:`translate(${x+sw}px,${H*.5}px) rotate(${(r+r2)/2}deg) rotateX(${fl/2}deg)`,offset:.5},{transform:`translate(${x-sw*.3}px,${H+h+60}px) rotate(${r2}deg) rotateX(${fl}deg)`}],{duration:d,delay:dl,easing:'linear',fill:'both'})}
  setTimeout(()=>box.remove(),mx+100)}

/* ---------- sai: chú dê phun cỏ hoặc lè lưỡi ---------- */
let gB=false,gM=Math.random()<.5?0:1;
const SAY=[['Bê ê ê! Sai rồi nha!','Phụt! Ăn cỏ hông nè?','Ê ê, cỏ nè!'],['Lêu lêu! Sai rồi nha!','Bê ê ê! Trật lất rồi!','Lêu lêu! Thử lại đi!']];
function deSVG(m){let s=document.getElementById('tt-de').innerHTML;
  /* thay mặt: miệng há phun cỏ, hoặc nhắm một mắt lè lưỡi */
  const i=s.lastIndexOf('<path',s.lastIndexOf('<use')-1),j=s.indexOf('<use',i);
  const mouth=m?`<path d="M82 133Q100 143 118 133Q117 152 100 153Q83 152 82 133Z" fill="#7a2017"/><g class="luoi" style="transform-origin:100px 141px"><path d="M90 140H110V170Q110 183 100 183Q90 183 90 170Z" fill="#ff6f7d" stroke="#d63f55" stroke-width="2"/><path d="M100 144V172" stroke="#d63f55" stroke-width="2"/></g>`
   :`<ellipse cx="100" cy="143" rx="14" ry="12" fill="#7a2017"/><g transform="translate(100 146) scale(.36)">${dam(4,14,6,44,7)}</g><ellipse cx="68" cy="122" rx="14" ry="12" fill="#ffb8a2"/><ellipse cx="132" cy="122" rx="14" ry="12" fill="#ffab94"/>`;
  s=s.slice(0,i)+mouth+s.slice(j);
  if(m)s=s.replace(/<ellipse cx="122" cy="97"[^>]*>(<\/ellipse>)?/,'<rect x="111" y="84" width="23" height="25" rx="11" fill="#f9efdc"/><path d="M112 99Q122 90 132 99" fill="none" stroke="#3a1d12" stroke-width="4.5" stroke-linecap="round"/>').replace(/<circle cx="(125|119\.500)"[^>]*>(<\/circle>)?/g,'');
  return sv('0 0 200 250',s)}
function goat(){if(gB||document.hidden)return;put();gB=true;gM=1-gM;const m=gM,rm=PM(),W=innerWidth,H=innerHeight,sz=Math.min(m?290:230,Math.max(140,W*(m?.24:.19)));
  const b=document.createElement('div');b.className='tt-de';b.setAttribute('aria-hidden','true');b.style.width=sz+'px';b.innerHTML=deSVG(m)+`<div class="tt-say">${SAY[m][Math.random()*3|0]}</div>`;document.body.appendChild(b);const g=b.querySelector('svg');g.style.transformOrigin='50% 95%';
  b.animate([{transform:'translateY(110%)'},{transform:'translateY(4%)'}],{duration:rm?1:320,easing:'cubic-bezier(.3,1.5,.6,1)',fill:'forwards'});
  setTimeout(()=>b.querySelector('.tt-say').classList.add('on'),260);
  const spit=(n,t0)=>{for(let i=0;i<n;i++)setTimeout(()=>{const r=b.getBoundingClientRect(),sx=r.left+r.width*.5,sy=r.top+r.height*.57,tx=W*(.16+Math.random()*.56),ty=H*(.16+Math.random()*.5),z=Math.min(W,H)*(.3+Math.random()*.14),e=document.createElement('div');
      e.className='tt-an';e.style.cssText='width:80px;height:80px;margin:-40px 0 0 -40px';e.innerHTML=ic('co');document.body.appendChild(e);const a=e.animate([{transform:`translate(${sx}px,${sy}px) scale(.3)`},{transform:`translate(${(sx+tx)/2}px,${Math.min(sy,ty)-H*.12}px) scale(1.1) rotate(-240deg)`,offset:.5},{transform:`translate(${tx}px,${ty}px) scale(1.7) rotate(-460deg)`}],{duration:rm?1:430,fill:'forwards'});
      setTimeout(()=>{e.remove();S.bep();const p=document.createElement('div');p.className='tt-an';p.style.cssText=`width:${z}px;height:${z}px;margin:${-z/2}px 0 0 ${-z/2}px;z-index:2147483240`;p.innerHTML=ic('cobep');document.body.appendChild(p);const q=Math.random()*360;
        p.animate([{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(.3)`,opacity:1},{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(1.08)`,opacity:1,offset:.08},{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(1)`,opacity:1,offset:.55},{transform:`translate(${tx}px,${ty+H*.16}px) rotate(${q+8}deg) scale(1)`,opacity:0}],{duration:1500,fill:'forwards'}).onfinish=()=>p.remove();setTimeout(()=>p.remove(),1700)},rm?10:430)},t0+i*150)};
  if(m){if(!rm){g.animate([{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'}],{duration:210,iterations:8,direction:'alternate',delay:300,easing:'ease-in-out'});b.querySelector('.luoi').animate([{transform:'scaleY(.35)'},{transform:'scaleY(1.25)'}],{duration:170,iterations:10,direction:'alternate',delay:250})}setTimeout(S.leu,420)}
  else{if(!rm)g.animate([{transform:'none'},{transform:'scale(1.06,.9) rotate(5deg)',offset:.5},{transform:'scale(.97,1.05) rotate(-9deg)',offset:.7},{transform:'none'}],{duration:620,delay:260});setTimeout(S.phut,620);spit(W<600?2:3,600)}
  setTimeout(()=>{b.animate([{transform:'translateY(4%)'},{transform:'translateY(115%)'}],{duration:rm?1:300,easing:'ease-in',fill:'forwards'});setTimeout(()=>{b.remove();gB=false},rm?10:320)},m?2000:2100)}

/* ---------- âm thanh Tết: đàn tranh, đàn t’rưng, trống, chũm choẹ, pháo, tiếng dê ---------- */
let AC=null,OUT=null;const BUF={};
const ac=()=>{try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createDynamicsCompressor();OUT.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
const play=(b,t,v,rate=1)=>{const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(OUT);s.start(c.currentTime+t);return s};
const mk=(k,d,f)=>BUF[k]||(BUF[k]=(()=>{const sr=AC.sampleRate,n=sr*d|0,b=AC.createBuffer(1,n,sr);f(b.getChannelData(0),n,sr);return b})());
/* dây gảy kiểu đàn tranh */
const tranh=(f,t,v=.3)=>play(mk('t'+f,1.1,(a,n,sr)=>{const p=Math.round(sr/f),r=[];for(let i=0;i<p;i++)r.push(Math.random()*2-1);let m=0;for(let i=0;i<n;i++){const j=i%p,x=r[j];r[j]=.4975*(x+r[(j+1)%p]);a[i]=x*Math.min(1,(n-i)/2000);m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=.8/m}),t,v);
/* thanh tre t’rưng */
const trung=(f,t,v=.3)=>play(mk('r'+f,.35,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*f*x)*Math.exp(-x*13)+.35*Math.sin(6.283*f*2.94*x)*Math.exp(-x*34)+.2*(Math.random()*2-1)*Math.exp(-x*260))*.7}}),t,v);
const trong=(t,v=.7,hi)=>play(mk('d'+(hi?1:0),.5,(a,n,sr)=>{let ph=0;for(let i=0;i<n;i++){const x=i/sr,f=(hi?150:82)+(hi?90:95)*Math.exp(-x*28);ph+=6.283*f/sr;a[i]=Math.sin(ph)*Math.exp(-x*(hi?13:8))+.3*(Math.random()*2-1)*Math.exp(-x*120)}}),t,v);
const choe=(t,v=.16,d=.6)=>play(mk('c'+d,d,(a,n,sr)=>{let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1,x=i/sr;a[i]=((w-l)*.6+.25*Math.sin(6.283*5230*x)*Math.sin(6.283*3170*x))*Math.exp(-x*(4/d));l=w}}),t,v);
const cac=(t,v=.35)=>play(mk('k',.09,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*1180*x)+.5*Math.sin(6.283*2350*x))*Math.exp(-x*75)*.7}}),t,v);
const keng=(t,v=.16)=>play(mk('x',.45,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*2637*x)+.7*Math.sin(6.283*4186*x)+.4*Math.sin(6.283*6340*x))*Math.exp(-x*11)*.45}}),t,v,.9+Math.random()*.35);
const phao=(t,v=.4)=>play(mk('p',.12,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.random()*2-1)*Math.exp(-x*52)}}),t,v,.6+Math.random()*.9);
/* dê kêu be be: giọng răng cưa qua 2 cộng hưởng, rung 9 lần/giây */
const be=(t,d=.75,f=390,v=.5)=>play(mk('b'+f+d,d,(a,n,sr)=>{let ph=0,y1=0,y2=0,z1=0,z2=0;const F=(f0,q)=>{const w=6.283*f0/sr,r=Math.exp(-w/(2*q));return[2*r*Math.cos(w),-r*r,(1-r)]},A=F(820,5),B=F(1750,7);let m=0;for(let i=0;i<n;i++){const x=i/sr,u=x/d,tr=Math.sin(6.283*9.5*x);ph+=(f*(1.06-.2*u)*(1+.035*tr))/sr;const s=(ph%1)*2-1+.15*(Math.random()*2-1);const p=A[2]*s+A[0]*y1+A[1]*y2;y2=y1;y1=p;const q=B[2]*s+B[0]*z1+B[1]*z2;z2=z1;z1=q;a[i]=(p+.8*q)*(.55+.45*tr)*Math.min(1,x*25)*Math.min(1,(d-x)*9);m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=.8/m}),t,v);
const xi=(k,t,d,v,lp)=>play(mk(k,d,(a,n)=>{let l=0;for(let i=0;i<n;i++){l+=lp*((Math.random()*2-1)-l);a[i]=l*Math.pow(1-i/n,2.2)*1.6}}),t,v);
/* thang ngũ cung Đô Rê Fa Sol La */
const P5=[523,587,698,784,880,1047,1175,1397,1568,1760];
const LICK=[[3,4,5,7],[0,3,5,8],[5,4,5,7,8],[2,4,5,7]];let lk=0;
const run=f=>(...a)=>{if(!ac())return;try{f(...a)}catch(e){}};
const S={
 tap:run(()=>trung(P5[3+(Math.random()*4|0)],0,.2)),
 pick:run(()=>{[0,2,3,5,7].forEach((i,k)=>trung(P5[i],k*.065,.26));cac(.36,.2)}),
 ok:run(()=>{const l=LICK[lk++%4];l.forEach((i,k)=>tranh(P5[i],k*.085,.34));trong(0,.4,1);const e=l.length*.085;for(let i=0;i<6;i++)keng(e+i*.07+Math.random()*.03,.1)}),
 win:run(()=>{[[0,1],[.18,1],[.36,0],[.54,1],[.63,1],[.72,0],[.95,0]].forEach(([t,h])=>trong(t,h?.45:.65,h));[.36,.72,.95].forEach(t=>choe(t,.13));[3,4,5,4,5,7,8,9].forEach((i,k)=>tranh(P5[i],k*.13,.34));for(let i=0;i<9;i++)keng(1.05+i*.06,.09)}),
 no:run(()=>{be(.05,.75,390,.42);trung(392,0,.2);trung(330,.14,.2)}),
 end:run(()=>{for(let i=0;i<30;i++)phao(i*.055+Math.random()*.04,.16+Math.random()*.2);[1.7,1.95,2.2,2.32,2.45].forEach((t,i)=>trong(t,.6,i%2));choe(1.7,.16,1.2);choe(2.45,.16,1.2);[5,4,5,7,8,7,8,9].forEach((i,k)=>tranh(P5[i],1.75+k*.17,.34))}),
 warn:run(()=>[0,.16,.32,.6,.76,.92].forEach(t=>{cac(t,.4);trong(t,.3,1)})),
 phut:run(()=>{xi('ph',0,.28,.5,.35);trong(0,.25,1)}),bep:run(()=>{xi('bp',0,.22,.42,.12);trong(0,.2,1)}),leu:run(()=>{be(.45,.3,470,.26);be(.85,.45,440,.28)}),
 ctx:()=>AC};

/* ---------- hoa mai rơi nhẹ, né theo chuột ---------- */
const MAI=[];function rain(cv,o){const cx=cv.getContext('2d');let W=0,H=0,F=[],n=o.n,mx=-999,my=-999,run=false;
  const D=Math.min(2,devicePixelRatio||1),sp=[0,1].map(k=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);const pe=()=>{g.beginPath();g.moveTo(0,-2);g.bezierCurveTo(-15,-8,-15,-28,-1,-27);g.bezierCurveTo(15,-28,15,-8,0,-2);g.fill();g.stroke()};g.fillStyle='#ffcb16';g.strokeStyle='#e39a00';g.lineWidth=1.5;
    if(k){for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);pe();g.restore()}g.fillStyle='#c4410c';for(let i=0;i<8;i++){g.beginPath();g.arc(Math.cos(i*.785)*8,Math.sin(i*.785)*8,1.8,0,7);g.fill()}}else{g.translate(0,16);g.scale(1.1,1.1);pe()}return c});
  const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)};
  const mk=y=>({k:Math.random()<.35?1:0,x:Math.random()*W,y:y===undefined?Math.random()*H:y,s:13+Math.random()*13,vy:.45+Math.random()*.75,vx:0,ph:Math.random()*6.3,r:Math.random()*6.3,w:(Math.random()-.5)*.03});
  const fill=()=>{const m=Math.round(n*(W<600?.6:1));while(F.length<m)F.push(mk());F.length=m};
  const tick=()=>{if(!run)return;cx.clearRect(0,0,W,H);for(const f of F){f.ph+=.014;const dx=f.x-mx,dy=f.y-my,d=Math.hypot(dx,dy);if(d<110&&d>0){f.vx+=dx/d*(1-d/110)*1.3}f.vx*=.94;f.x+=Math.sin(f.ph)*.5+f.vx;f.y+=f.vy;f.r+=f.w;if(f.y>H+20)Object.assign(f,mk(-20));if(f.x<-20)f.x=W+18;if(f.x>W+20)f.x=-18;
    cx.save();cx.translate(f.x,f.y);cx.rotate(f.r);cx.scale(1,f.k?1:.45+.55*Math.abs(Math.cos(f.ph*1.3)));cx.drawImage(sp[f.k],-f.s/2,-f.s/2,f.s,f.s);cx.restore()}requestAnimationFrame(tick)};
  addEventListener('resize',()=>{size();fill()});addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
  const A={set(k){n=k;fill();const r=n>0;if(r&&!run){run=true;tick()}else if(!r){run=false;cx.clearRect(0,0,W,H)}}};size();A.set(n);MAI.push((x,y,r)=>{if(!run)return null;let g=null,d=r;for(const f of F){const k=Math.hypot(f.x-x,f.y-y);if(k<d){d=k;g=f}}if(!g)return null;const o=[g.x,g.y];Object.assign(g,mk(-20));return o});return A}
/* bấm trúng hoa mai đang rơi: trả vị trí để vườn cho bung ra (tools/vuon/cham.js) */
const chamMai=(x,y,r)=>{for(const f of MAI){const o=f(x,y,r);if(o)return o}return null};

/* cảnh trang chủ + cổng vào bài */
const back=()=>`<defs><linearGradient id="tt-skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd453"/><stop offset=".75" stop-color="#fff1b8"/></linearGradient></defs><rect width="1440" height="860" fill="url(#tt-skA)"/><circle cx="560" cy="330" r="260" fill="#fff8d6" opacity=".55"/><circle cx="560" cy="330" r="170" fill="#fffbe6" opacity=".8"/>${hills(690,'#e6d36a',3,70)}${hills(745,'#a9c24a',8,50)}${hills(800,'#6fa03a',12,34)}<path d="M0 812Q360 780 720 812T1440 806V860H0Z" fill="#4d8431"/>`;
const scene=()=>`<svg class="tt-nen" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${back()}</svg>`;
const dc={tl:()=>sv('0 0 520 380',canh('mai',21,[[-10,40,.35,150,22,4]],{n:44,s:58,min:27,up:-.02})),tr:()=>sv('0 0 520 420',canh('mai',9,[[530,20,2.7,150,22,4]],{n:46,s:60,min:27,up:-.02})),
 bl:()=>sv('0 0 430 210',U('dua',14,60,150,138)+U('tet',165,34,80,172)+U('tet',226,46,74,160)+U('heo',300,100,130,102)),br:()=>sv('0 0 300 330',U('de',60,70,205,256)+U('lixi',10,205,82,108,'transform="rotate(-12 50 260)"'))};
/* Tết Đinh Mùi: mùng 1 = 6/2/2027 */
const conNgay=()=>{const d=new Date();return Math.round((Date.UTC(2027,1,6)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)};
/* ngoài mùa Tết (VUON gọi): hoa mai thành hoa táo hồng, chú dê / bánh tét thành hình trong vườn (moi = {de, tet}) */
const GOC={};function doi(tet,moi={}){put();const g=(id,v)=>{const e=document.getElementById(id);if(!e)return;if(GOC[id]===undefined)GOC[id]=e.innerHTML;const h=tet?GOC[id]:v(GOC[id]);if(e.__h!==h){e.innerHTML=h;e.__h=h}};
  const T={'#f59a00':'#ee8fae','#ffcb16':'#fbc4d3','#ffe35a':'#fff4f6','#e39a00':'#e593ab','#f0a400':'#f0a6bb','#c4410c':'#c9507a','#8a2508':'#b23a62'},hong=s=>s.replace(/#[0-9a-f]{6}/g,c=>T[c]||c);
  g('tt-gMai',hong);g('tt-mai',hong);for(const k in moi)g('tt-'+k,()=>moi[k])}
window.TET={doi,ic,U,tree,money,goat,snd:S,rain,chamMai,scene,dc,put,conNgay,N};
})();
