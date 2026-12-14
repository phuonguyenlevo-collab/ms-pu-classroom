/* Introduction to Reproduction · "video" hoạt hình chức năng từng bộ phận hoa (SVG tự vẽ, chạy theo thời gian) */
(function(){
const R=window.RP=window.RP||{};
const f1=n=>Math.round(n*10)/10;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const lp=(a,b,u)=>a+(b-a)*cl(u,0,1);
const ez=u=>{u=cl(u,0,1);return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};
const mix=(c1,c2,u)=>{u=cl(u,0,1);const a=[1,3,5].map(i=>parseInt(c1.substr(i,2),16)),b=[1,3,5].map(i=>parseInt(c2.substr(i,2),16));return '#'+a.map((x,i)=>Math.round(x+(b[i]-x)*u).toString(16).padStart(2,'0')).join('')};

const DEFS=`<defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff1ff"/><stop offset="1" stop-color="#fffbe9"/></linearGradient>
<filter id="cGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feFlood flood-color="#ffd23f"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const BG=`<rect width="640" height="440" fill="url(#cSky)"/><circle cx="560" cy="70" r="34" fill="#ffe38a"/><path d="M0,404Q160,386 320,400T640,396V440H0Z" fill="#8cc66b"/>`;
const leaf=(len,w)=>`M0,0C${-w},${-len*.3} ${-w*.8},${-len*.75} 0,${-len}C${w*.8},${-len*.75} ${w},${-len*.3} 0,0Z`;
const G=(on,s)=>on?`<g filter="url(#cGlow)">${s}</g>`:s;

/* bee: x,y, scale, pollen dots, wing phase */
function bee(x,y,s,pol,t,flip){const w=Math.sin(t*60)*.5+.5;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${flip?-s:s},${s})">
<ellipse cx="-4" cy="-14" rx="12" ry="${f1(6+w*5)}" fill="#e8f6ff" stroke="#7aa7c7" stroke-width="1.5" opacity=".9"/><ellipse cx="8" cy="-14" rx="11" ry="${f1(5+w*5)}" fill="#e8f6ff" stroke="#7aa7c7" stroke-width="1.5" opacity=".9"/>
<ellipse cx="0" cy="0" rx="22" ry="14" fill="#ffc928" stroke="#3a2a1e" stroke-width="2"/><path d="M-8,-13v26M2,-14v28M12,-11v22" stroke="#3a2a1e" stroke-width="5"/>
<circle cx="22" cy="-3" r="9" fill="#3a2a1e"/><circle cx="25" cy="-6" r="2.4" fill="#fff"/><path d="M-22,0l-7,3l7,3z" fill="#3a2a1e"/>
${pol?[[-10,8],[-2,11],[6,9],[-14,2],[10,12],[0,5]].slice(0,Math.ceil(pol*6)).map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.2" fill="#f2c230" stroke="#b98a12" stroke-width=".8"/>`).join(''):''}</g>`}

/* parametric flower (same look as the lesson diagram) */
function flower(o){o=Object.assign({open:1,sep:1,pc:'#f07b58',hl:'',fall:0,ovS:1,fruit:0,fil:1,ripe:0,sec:true,sticky:0,ovules:1,seed:0,stig:1},o);
 const h=o.hl;let s='';
 s+=`<path d="M320,440V330" stroke="#3d8b46" stroke-width="16" stroke-linecap="round"/><path d="M320,410q40,-10 70,-40q-45,5 -70,25z" fill="#4f9d57"/>`;
 if(o.open<.35){const k=1-o.open/.35;s+=G(h==='petal'&&false,`<path d="M320,330C${f1(276-6*(1-k))},300 ${f1(284)},${f1(236-20*(1-k))} 320,${f1(196-30*(1-k))}C${f1(356)},${f1(236-20*(1-k))} ${f1(364+6*(1-k))},300 320,330Z" fill="${o.pc}" stroke="#c9563a" stroke-width="2" opacity="${f1(k)}"/><path d="M320,326V${f1(206-30*(1-k))}" stroke="#c9563a" stroke-width="1.5" opacity="${f1(k*.6)}"/>`)}
 /* sepals: angle 0 = wrapping the bud, 1 = open */
 const sa=lp(6,118,o.sep);
 s+=G(h==='sepal',`<path d="${leaf(lp(112,70,o.sep),lp(26,20,o.sep))}" transform="translate(${lp(304,306,o.sep)},326) rotate(${f1(-sa)})" fill="#3f8f48" stroke="#2f6e36" stroke-width="2"/><path d="${leaf(lp(112,70,o.sep),lp(26,20,o.sep))}" transform="translate(${lp(336,334,o.sep)},326) rotate(${f1(sa)})" fill="#3f8f48" stroke="#2f6e36" stroke-width="2"/>`);
 /* petals */
 if(o.open>0&&o.fall<1){const op=1-o.fall;const L=lp(30,165,o.open),W=lp(10,52,o.open);const dy=o.fall*120;
  s+=G(h==='petal',`<g opacity="${f1(op)}">`+[[-58,-1],[-30,-1],[30,1],[58,1]].map(([a,sd],i)=>{const ang=lp(sd*6,a,o.open)+sd*o.fall*40;return `<path d="${leaf(L,W)}" transform="translate(${320+sd*(8+o.fall*60*(i%2?1:.6))},${f1(318+dy*(i%2?1.2:.8))}) rotate(${f1(ang)})" fill="${o.pc}" stroke="#c9563a" stroke-width="2" opacity="${i===1||i===2?.92:1}"/>`}).join('')+`</g>`)}
 s+=G(h==='receptacle',`<ellipse cx="320" cy="324" rx="42" ry="17" fill="#5aa860" stroke="#2f7a3a" stroke-width="2"/>`);
 /* stamens */
 if(o.fall<1&&o.open>.3){const fo=cl((o.open-.3)/.7,0,1)*(1-o.fall);const F=o.fil;
  const st=[[252,180,-22],[278,204,-18],[362,204,18],[388,180,22]];
  s+=`<g opacity="${f1(fo)}">`+st.map(([x,y,r],i)=>{const bx=i<2?304+i*6:330+(i-2)*6;const ex=lp(bx,x,1),ey=lp(302,y,F);
   const fil=`<path d="M${bx},302L${f1(ex)},${f1(ey)}" stroke="#e7c25a" stroke-width="${h==='filament'?6:4}" stroke-linecap="round"/>`;
   const sz=i===0||i===3?1:.82;
   const an=`<g transform="translate(${f1(ex)},${f1(ey-12*sz)}) rotate(${r})"><ellipse rx="${f1(11*sz)}" ry="${f1(19*sz)}" fill="#d89a2b" stroke="#9c6512" stroke-width="2"/>${o.ripe>0?`<path d="M0,${f1(-17*sz)}V${f1(17*sz)}" stroke="#7a4b0a" stroke-width="${f1(1+o.ripe*3)}"/>`:''}</g>`;
   return G(h==='filament',fil)+G(h==='anther'||h==='stamen',an)}).join('')+`</g>`}
 /* pistil */
 const ovR=o.ovS;const fr=o.fruit;
 const ovCol=mix('#bfe6b4','#e2402f',fr);
 s+=G(h==='style',`<path d="M314,${f1(282-36*ovR+6)}V146h12V${f1(282-36*ovR+6)}z" fill="#8fd18b" stroke="#2f7a3a" stroke-width="2" opacity="${f1(o.stig*(1-fr))}"/>`);
 s+=G(h==='stigma',`<ellipse cx="320" cy="138" rx="20" ry="11" fill="#5fae4e" stroke="#2f7a3a" stroke-width="2" opacity="${f1(o.stig*(1-fr))}"/>`+(o.sticky?[[306,132],[320,128],[333,133],[313,142]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${f1(2+o.sticky*2.5)}" fill="#fff" opacity="${f1(.4+o.sticky*.5)}"/>`).join(''):''));
 s+=G(h==='ovary',`<ellipse cx="320" cy="${f1(282-(ovR-1)*20)}" rx="${f1(28*ovR)}" ry="${f1(36*ovR)}" fill="${ovCol}" stroke="${mix('#2f7a3a','#9e1f12',fr)}" stroke-width="2.5" opacity="${f1(Math.max(o.stig,fr))}"/>`+(fr>.5?`<path d="M320,${f1(282-(ovR-1)*20-36*ovR)}q4,-16 16,-22" stroke="#5b3a1a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${f1(300-ovR*8)},${f1(262-(ovR-1)*20)}q-6,14 0,30" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>`:''));
 if(o.ovules){const sc=ovR;const cy=282-(ovR-1)*20;
  s+=G(h==='ovule',[[-10,-16],[10,-16],[-10,4],[10,4],[0,20]].map(([dx,dy])=>{const c=mix('#fff3c4','#8a5a2b',o.seed);return `<ellipse cx="${f1(320+dx*sc)}" cy="${f1(cy+dy*sc)}" rx="${f1(6*sc*(1+o.seed*.25))}" ry="${f1(7.5*sc*(1+o.seed*.25))}" fill="${c}" stroke="#c8913a" stroke-width="1.6"/>`}).join(''))}
 return s}
const cam=(cx,cy,z,inner)=>`<g transform="translate(${f1(320-cx*z)},${f1(220-cy*z)}) scale(${f1(z*100)/100})">${inner}</g>`;
const tag=(x,y,t,c)=>`<g transform="translate(${x},${y})"><rect x="${-t.length*6.2-12}" y="-19" width="${t.length*12.4+24}" height="34" rx="17" fill="${c||'#8f0500'}"/><text y="6" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${t}</text></g>`;
const pollenAt=(pts)=>pts.map(([x,y,r])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r||3.4}" fill="#f2c230" stroke="#b98a12" stroke-width=".8"/>`).join('');
const scent=(u,t)=>[0,1,2].map(i=>{const y=lp(230,90,(u*1.4+i*.3)%1);return `<path d="M${260+i*60},${f1(y)}q12,-14 0,-28q-12,-14 0,-28" stroke="#d96fb3" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${f1(.7*Math.sin(Math.PI*((u*1.4+i*.3)%1)))}"/>`}).join('');

/* each clip: segments {d:seconds, en, vi, f:(u,t)=>svg}  (u = progress of the segment 0..1, t = clip time) */
const C={};
C.petal={ic:'🌸',name:'Petal · Cánh hoa',seg:[
 {d:3,en:'Petals are big and brightly coloured.',vi:'Cánh hoa to và có màu sắc rực rỡ.',f:u=>flower({pc:mix('#d9d2c7','#f07b58',u),hl:u>.4?'petal':''})+tag(320,40,'petals')},
 {d:3,en:'They often have a sweet scent.',vi:'Cánh hoa thường có mùi thơm.',f:(u,t)=>flower({hl:'petal'})+scent(u,t)+tag(320,40,'scent = mùi thơm','#d96fb3')},
 {d:4,en:'The colours and the scent attract insects, such as bees.',vi:'Màu sắc và mùi thơm thu hút côn trùng, ví dụ như con ong.',f:(u,t)=>flower({})+scent(u,t)+bee(lp(40,250,ez(u)),lp(90,150,ez(u))+Math.sin(t*6)*12,1.1,0,t)},
 {d:3.5,en:'The bee lands on the flower. This helps pollination.',vi:'Ong đậu lên hoa. Việc này giúp hoa thụ phấn.',f:(u,t)=>flower({})+bee(lp(250,300,ez(u)),lp(150,120,ez(u)),1.1,u,t)+tag(320,40,'pollination','#044529')}]};
C.sepal={ic:'🍃',name:'Sepal · Đài hoa',seg:[
 {d:3,en:'Before a flower opens, it is a bud.',vi:'Trước khi nở, bông hoa là một cái nụ.',f:()=>flower({open:0,sep:0,fil:0,ovules:0,stig:0})+tag(320,40,'bud = nụ hoa')},
 {d:4.5,en:'The green sepals wrap around the bud and protect it from rain, cold and insects.',vi:'Các đài hoa màu xanh ôm lấy nụ và bảo vệ nụ khỏi mưa, lạnh và côn trùng.',f:(u,t)=>flower({open:0,sep:0,fil:0,ovules:0,stig:0,hl:'sepal'})+[0,1,2,3,4].map(i=>{const k=(u*2+i*.21)%1;const y=lp(40,250,k);const bounce=y>196;return `<path d="M${262+i*29},${f1(bounce?196-(y-196)*1.5:y)}q-5,10 0,14q5,-4 0,-14z" fill="#5aa7e0" opacity="${f1(1-k*.6)}" transform="translate(${bounce?(i%2?20:-20)*(k-.75)*4:0},0)"/>`}).join('')+tag(320,40,'sepals protect','#044529')},
 {d:4.5,en:'When the flower is ready, the sepals open and the petals come out.',vi:'Khi hoa sẵn sàng, đài hoa mở ra và cánh hoa xòe ra ngoài.',f:u=>flower({sep:ez(u),open:ez(cl(u*1.3-.15,0,1)),fil:ez(u),ovules:0,stig:ez(u),hl:u<.5?'sepal':''})}]};
C.anther={ic:'🟡',name:'Anther · Bao phấn',seg:[
 {d:3.5,en:'The anther is at the top of the stamen.',vi:'Bao phấn nằm ở đầu của nhị hoa.',f:u=>cam(lp(320,252,ez(u)),lp(220,170,ez(u)),lp(1,2.6,ez(u)),flower({hl:'anther'}))},
 {d:3.5,en:'It makes pollen grains.',vi:'Bao phấn tạo ra các hạt phấn.',f:u=>cam(252,170,2.6,flower({hl:'anther',ripe:u})+pollenAt([[248,160],[254,172],[246,180],[256,152]].slice(0,Math.ceil(u*4)).map(([x,y])=>[x,y,2]))) +tag(320,400,'pollen grains = hạt phấn','#c8913a')},
 {d:4,en:'When the anther is ripe, it opens and releases the pollen.',vi:'Khi bao phấn chín, nó mở ra và thả hạt phấn ra ngoài.',f:u=>cam(252,170,2.6,flower({ripe:1})+pollenAt([...Array(12)].map((_,i)=>[252+Math.cos(i*2.1)*u*(30+i*4),168+Math.sin(i*1.7)*u*(24+i*3)-u*10,2])))},
 {d:3.5,en:'Pollen contains the male gametes.',vi:'Hạt phấn chứa giao tử đực.',f:u=>cam(lp(252,320,ez(u)),lp(170,220,ez(u)),lp(2.6,1,ez(u)),flower({ripe:1}))+tag(320,40,'pollen = male gametes')}]};
C.filament={ic:'📏',name:'Filament · Chỉ nhị',seg:[
 {d:3,en:'The filament is a thin stalk.',vi:'Chỉ nhị là một cái cuống mảnh.',f:u=>flower({fil:.25,hl:'filament'})+tag(320,40,'filament = stalk')},
 {d:3.5,en:'It holds the anther up high.',vi:'Nó nâng bao phấn lên cao.',f:u=>flower({fil:lp(.25,1,ez(u)),hl:'filament'})},
 {d:4.5,en:'So insects can easily touch the anther and pick up pollen.',vi:'Nhờ vậy côn trùng dễ dàng chạm vào bao phấn và lấy hạt phấn.',f:(u,t)=>flower({ripe:1})+bee(lp(120,262,ez(u*1.5)),lp(110,152,ez(u*1.5)),1,cl(u*1.6-.6,0,1),t)}]};
C.stigma={ic:'🍯',name:'Stigma · Đầu nhụy',seg:[
 {d:3,en:'The stigma is at the top of the pistil.',vi:'Đầu nhụy nằm ở trên cùng của nhụy hoa.',f:u=>cam(320,lp(220,150,ez(u)),lp(1,2.2,ez(u)),flower({hl:'stigma'}))},
 {d:3,en:'It is sticky.',vi:'Đầu nhụy rất dính.',f:u=>cam(320,150,2.2,flower({hl:'stigma',sticky:Math.sin(u*Math.PI*3)*.5+.5}))+tag(320,400,'sticky = dính','#c8913a')},
 {d:4.5,en:'A bee brings pollen from another flower. The pollen sticks to the stigma.',vi:'Ong mang hạt phấn từ hoa khác tới. Hạt phấn dính lại trên đầu nhụy.',f:(u,t)=>cam(320,150,2.2,flower({sticky:1})+bee(lp(180,338,ez(u*1.4)),lp(60,124,ez(u*1.4)),.55,1-cl(u*2-1,0,1)*.6,t)+pollenAt(u>.6?[[312,130,2],[322,127,2],[330,132,2]].slice(0,Math.ceil((u-.6)*7.5)):[]))},
 {d:3,en:'This is pollination.',vi:'Đây gọi là sự thụ phấn.',f:u=>cam(lp(320,320,u),lp(150,220,ez(u)),lp(2.2,1,ez(u)),flower({sticky:1})+pollenAt([[312,130,2],[322,127,2],[330,132,2]]))+tag(320,40,'pollination = thụ phấn','#044529')}]};
const tube=(u)=>{const L=130;return `<path d="M322,140V268" stroke="#e0752d" stroke-width="3.5" stroke-dasharray="${f1(L*u)} 400" fill="none"/>`+(u>0?`<circle cx="322" cy="${f1(lp(140,262,u))}" r="4.5" fill="#1d6fd6" stroke="#fff" stroke-width="1.2"/>`:'')};
C.style={ic:'🥤',name:'Style · Vòi nhụy',seg:[
 {d:3.5,en:'The style is a tube. It joins the stigma to the ovary.',vi:'Vòi nhụy là một cái ống. Nó nối đầu nhụy với bầu nhụy.',f:u=>flower({hl:'style'})+tag(500,110,'style = vòi nhụy')+`<path d="M440,122L330,190" stroke="#8f0500" stroke-width="3"/>`},
 {d:4.5,en:'After pollination, a pollen tube grows down the style.',vi:'Sau khi thụ phấn, một ống phấn mọc dài xuống theo vòi nhụy.',f:u=>cam(320,210,1.5,flower({})+pollenAt([[318,130,2.4]])+`<path d="M322,140V268" stroke="#e0752d" stroke-width="3.5" stroke-dasharray="${f1(130*ez(u))} 400" fill="none"/>`)+tag(320,40,'pollen tube = ống phấn','#e0752d')},
 {d:4,en:'The male gamete travels down the tube to the ovule.',vi:'Giao tử đực đi xuống theo ống phấn để tới noãn.',f:u=>cam(320,210,1.5,flower({})+pollenAt([[318,130,2.4]])+tube(ez(u)))}]};
C.ovary={ic:'🍎',name:'Ovary · Bầu nhụy',seg:[
 {d:3.5,en:'The ovary is at the bottom of the pistil. It contains the ovules.',vi:'Bầu nhụy ở phần dưới cùng của nhụy. Bầu nhụy chứa các noãn.',f:u=>cam(320,lp(220,270,ez(u)),lp(1,1.8,ez(u)),flower({hl:'ovary'}))},
 {d:3.5,en:'After fertilisation, the petals fall off.',vi:'Sau khi thụ tinh, cánh hoa rụng đi.',f:u=>flower({fall:ez(u)})},
 {d:4.5,en:'The ovary grows bigger and becomes the fruit.',vi:'Bầu nhụy lớn dần lên và trở thành quả.',f:u=>flower({fall:1,ovS:lp(1,2.6,ez(u)),fruit:ez(u),seed:ez(u),open:0})+(u>.7?tag(470,150,'fruit = quả','#9e1f12'):'')}]};
C.ovule={ic:'🥚',name:'Ovule · Noãn',seg:[
 {d:3.5,en:'The ovule is inside the ovary. It contains the female gamete, the egg cell.',vi:'Noãn nằm bên trong bầu nhụy. Noãn chứa giao tử cái là tế bào trứng.',f:u=>cam(320,lp(220,272,ez(u)),lp(1,2.6,ez(u)),flower({hl:'ovule'}))},
 {d:4.5,en:'The male gamete from the pollen fuses with the egg. This is fertilisation.',vi:'Giao tử đực từ hạt phấn hợp nhất với trứng. Đây là sự thụ tinh.',f:u=>cam(320,272,2.6,flower({})+`<circle cx="${f1(lp(320,320,u))}" cy="${f1(lp(240,302,ez(u)))}" r="3.5" fill="#1d6fd6"/>`+(u>.85?`<circle cx="320" cy="302" r="${f1(8+(u-.85)*60)}" fill="none" stroke="#ffd23f" stroke-width="2"/>`:''))+tag(320,40,'fertilisation = thụ tinh','#044529')},
 {d:3.5,en:'The fertilised ovule becomes a seed.',vi:'Noãn đã thụ tinh trở thành hạt.',f:u=>cam(320,272,2.6,flower({seed:ez(u)}))+tag(320,400,'ovule → seed','#8a5a2b')},
 {d:4.5,en:'The seed can grow into a new plant.',vi:'Hạt có thể mọc thành một cây mới.',f:u=>`<rect y="300" width="640" height="140" fill="#8a5a33"/><ellipse cx="320" cy="340" rx="22" ry="15" fill="#8a5a2b" stroke="#5b3a1a" stroke-width="2"/>`+(u>.2?`<path d="M320,328Q${f1(316)},${f1(lp(320,200,ez((u-.2)/.8)))} 320,${f1(lp(326,170,ez((u-.2)/.8)))}" stroke="#3d8b46" stroke-width="7" fill="none" stroke-linecap="round"/>`:'')+(u>.6?`<path d="${leaf(lp(0,60,(u-.6)/.4),22)}" transform="translate(320,${f1(lp(326,170,ez((u-.2)/.8)))}) rotate(-60)" fill="#4f9d57"/><path d="${leaf(lp(0,60,(u-.6)/.4),22)}" transform="translate(320,${f1(lp(326,170,ez((u-.2)/.8)))}) rotate(60)" fill="#4f9d57"/>`:'')+tag(320,40,'germination = nảy mầm','#044529')}]};
C.receptacle={ic:'🪑',name:'Receptacle · Đế hoa',seg:[
 {d:3.5,en:'The receptacle is the top of the flower stalk.',vi:'Đế hoa là phần đầu của cuống hoa.',f:u=>cam(320,lp(220,300,ez(u)),lp(1,1.8,ez(u)),flower({hl:'receptacle'}))},
 {d:4.5,en:'All the parts of the flower are joined to it.',vi:'Tất cả các bộ phận của hoa đều gắn vào đế hoa.',f:u=>{const k=ez(u);return `<path d="M320,440V330" stroke="#3d8b46" stroke-width="16" stroke-linecap="round"/>`+G(true,`<ellipse cx="320" cy="324" rx="42" ry="17" fill="#5aa860" stroke="#2f7a3a" stroke-width="2"/>`)+`<g transform="translate(0,${f1(-200*(1-k))})" opacity="${f1(.3+.7*k)}">${flower({}).replace(/<path d="M320,440V330"[^>]*\/>/,'')}</g>`}},
 {d:4,en:'It holds the flower together, even in the wind.',vi:'Đế hoa giữ cho bông hoa liền một khối, kể cả khi có gió.',f:(u,t)=>`<g transform="rotate(${f1(Math.sin(t*4)*6)} 320 440)">${flower({hl:'receptacle'})}</g>`+[0,1,2].map(i=>`<path d="M${f1(lp(-80,700,(u+i*.33)%1))},${120+i*60}h60" stroke="#9ec7e6" stroke-width="4" stroke-linecap="round"/>`).join('')}]};
R.CLIPS=C;
R.CLIP_ORDER=['petal','sepal','anther','filament','stigma','style','ovary','ovule','receptacle'];
R.clipThumb=k=>`<svg viewBox="0 0 640 440" class="clipsvg">${DEFS}${BG}${k==='sepal'?flower({open:0,sep:0,fil:0,ovules:0,stig:0,hl:'sepal'}):k==='ovule'?cam(320,240,1.5,flower({hl:'ovule'})):k==='anther'?cam(300,200,1.4,flower({hl:'anther',ripe:1})):flower({hl:k})}</svg>`;
R.clipFrame=(k,i,u,t)=>`<svg viewBox="0 0 640 440" class="clipsvg" font-family="Be Vietnam Pro,sans-serif">${DEFS}${BG}${C[k].seg[i].f(u,t)}</svg>`;
})();
