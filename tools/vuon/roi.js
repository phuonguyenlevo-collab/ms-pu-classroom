/* Đúng: cánh hoa, lá rơi · Sai: nhánh cây khô rơi. VUON_ROI.dat(nơi vẽ, vườn đang chọn) rồi .hoa(n) / .canh() */
window.VUON_ROI=(()=>{let HO,VO;const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.random()*a.length|0];
const HOA_MAU={rau:[0,['#6aa843','#8cc152','#4f8a3a'],['#ef5f94','#f7b52c','#ffd0dd','#f08a5a','#b98ad6']],thu:[0,['#d9602c','#f0962e','#f8c645'],['#c8364a','#f7b52c','#f7cdb0','#e2768e','#fff1d6']],tao:[0,['#6ba56b','#8cc152','#4f8a55'],['#f7aec4','#ffe3ec','#ef8fae','#ffc9d8','#fff']],cam:[0,['#6f9a3a','#8cc152','#b0c652'],['#fff','#ffd9b0','#f7902a','#f7c62e','#ffe9cf']]};
const LA=(c,d)=>`<path d="M0-15C11-9 11 7 0 15C-11 7-11-9 0-15Z" fill="${c}"/><path d="M0-12V18M0-3L5-7M0 4L-5 0" stroke="${d}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".55"/>`;
const PHONG=c=>`<path d="M0-16L4-8L11-11L9-3L17-1L10 5L11 11L3 9L0 14L-3 9L-11 11L-10 5L-17-1L-9-3L-11-11L-4-8Z" fill="${c}"/><path d="M0-9V20" stroke="#7a3a1c" stroke-width="1.600" opacity=".5"/>`;
const CANH=c=>`<path d="M0-12C9-13 12-2 6 6C3 10-3 10-6 6C-12-2-9-13 0-12Z" fill="${c}"/><path d="M0 8C-1 2 0-4 0-8" stroke="#000" stroke-width="1.200" opacity=".13" fill="none"/>`;
const HOA=c=>[0,72,144,216,288].map(a=>`<ellipse cy="-9" rx="6.500" ry="8.500" transform="rotate(${a})" fill="${c}"/>`).join('')+'<circle r="5" fill="#f3b32c"/>';
/* nhánh khô: thân cong thon dần, nhánh con, vài lá héo */
function KHO(){const L=R(80,170),k=R(-16,16),c=P(['#7a5233','#8a5f3a','#6a452b']),s=P(['#a87a4e','#b98c5c']);let o='';
 const pt=t=>[L*(t-.5),k*Math.sin(t*Math.PI)+Math.sin(t*9)*3];
 let up='',dn='';for(let i=0;i<=8;i++){const t=i/8,[x,y]=pt(t),w=(1-t*.8)*L*.05;up+=(i?'L':'M')+x.toFixed(1)+' '+(y-w).toFixed(1);dn='L'+x.toFixed(1)+' '+(y+w).toFixed(1)+dn}
 [.28,.46,.62,.78].forEach((t,i)=>{const[x,y]=pt(t),z=i%2?1:-1,l=L*R(.16,.3)*(1.15-t*.4),x2=x+l*.75,y2=y+z*l*.8,w=(1-t*.8)*L*.045;
  o+=`<path d="M${x} ${y}Q${x+l*.25} ${y+z*l*.5} ${x2} ${y2}" stroke="${c}" stroke-width="${w*1.3}" fill="none" stroke-linecap="round"/><path d="M${x+l*.3} ${y+z*l*.45}l${l*.1} ${z*l*.32}" stroke="${c}" stroke-width="${w*.7}" stroke-linecap="round"/>`;
  if(Math.random()<.45)o+=`<g transform="translate(${x2} ${y2}) rotate(${z>0?-40:-140}) scale(.7)"><path d="M0 0C9 3 9 15 1 21C-7 15-8 5 0 0Z" fill="${P(['#b5793a','#c9934c','#9c5f33'])}"/><path d="M0 2L1 17" stroke="#6a452b" opacity=".6"/></g>`});
 return o+`<path d="${up}${dn}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M${-L*.42} ${pt(.08)[1]-L*.018}L${-L*.12} ${pt(.38)[1]-L*.014}" stroke="${s}" stroke-width="2.200" stroke-linecap="round" opacity=".8"/><ellipse cx="${-L/2}" cy="0" rx="${L*.022}" ry="${L*.052}" fill="#d9b483"/>`}
let D=[],raf=0,tr=0;
function them(h,o){const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('width',1);e.setAttribute('height',1);e.innerHTML=`<g class="ne"><g transform="scale(${o.k})">${h}</g></g>`;e.style.transform='translate(-300px,-300px)';HO().append(e);D.push({e,t:-o.tre,...o});if(!raf){tr=performance.now();raf=requestAnimationFrame(ve)}}
function ve(n){const d=Math.min(.05,(n-tr)/1000);tr=n;const H=innerHeight;D=D.filter(o=>{o.t+=d;if(o.t<0)return 1;let x,y,a,op=1;
 if(o.canh){ // nhánh khô: rơi nhanh dần, chạm đáy nảy nhẹ rồi nằm yên, mờ đi
  if(!o.nam){o.vy+=1500*d;o.y+=o.vy*d;o.a+=o.va*d;o.x+=o.vx*d;if(o.y>H-o.day&&o.vy>0){o.y=H-o.day;o.vy*=-.3;o.va*=-.35;o.vx*=.4;if(++o.nay>2){o.nam=o.t}}}
  else op=1-Math.max(0,o.t-o.nam-.9)/.6;x=o.x;y=o.y;a=o.a}
 else{y=-40+o.v*o.t;x=o.x+Math.sin(o.t*o.f+o.p)*o.w+o.g*o.t;a=Math.sin(o.t*o.f+o.p+.8)*55+o.r*o.t;op=Math.min(1,(H+30-y)/140)}
 if(op<=0||y>H+60){o.e.remove();return 0}
 o.e.style.opacity=op;o.e.style.transform=`translate(${x}px,${y}px) rotate(${a}deg)`+(o.canh?'':` scaleX(${(.55+.45*Math.cos(o.t*o.f*.9+o.p)).toFixed(3)})`);return 1});
 raf=D.length?requestAnimationFrame(ve):0}
/* một chiếc lá, cánh hoa hoặc bông hoa bất kỳ theo màu vườn đang chọn */
function motHoa(){const[,l,h]=HOA_MAU[VO()],z=Math.random(),c=P(h);return z<.38?(VO()==='thu'&&Math.random()<.5?PHONG(P(l)):LA(P(l),'#2c4a1c')):z<.88?CANH(c):HOA(c)}
function hoaRoi(n){const W=innerWidth;n=Math.min(n,70-D.length);for(let i=0;i<n;i++){const m=motHoa();
 them(m,{k:R(.95,1.8),tre:R(0,1.1),x:(i+Math.random())/n*W,v:R(210,360),f:R(1.6,3),p:R(0,6.3),w:R(24,60),g:R(-26,26),r:R(-50,50)})}}
function canhRoi(){D=D.filter(o=>!o.canh||(o.e.remove(),0));const W=innerWidth,n=W<600?5:8;for(let i=0;i<n;i++)them(KHO(),{canh:1,k:W<600?.75:1.1,tre:i*.06+R(0,.12),x:(i+R(.2,.8))/n*W,y:-90,vx:R(-40,40),vy:R(60,220),a:R(-70,70),va:R(-130,130),day:R(14,46),nay:0});
 for(let i=0;i<6;i++)them(LA('#b5793a','#6a452b'),{k:R(.6,1),tre:R(.1,.7),x:R(0,W),v:R(240,340),f:2,p:R(0,6),w:36,g:0,r:40})}
return{dat(h,v){HO=h;VO=v},hoa:hoaRoi,canh:canhRoi,mot:motHoa,manh:(l,c)=>l===2?LA(P(HOA_MAU[VO()][1]),'#2c4a1c'):l?CANH(c):HOA(c)}})();
