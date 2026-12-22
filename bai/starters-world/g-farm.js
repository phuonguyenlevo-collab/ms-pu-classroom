/* 🐄 NÔNG TRẠI VUI VẺ 3D (bản 2 – 22/12 chị góp ý): thú nuôi đi lại thật trong nông trại 3D (three.js)
   L1 Cho ăn: “Feed the brown cow.” → bấm đúng con (màu + con vật) cho ăn
   L2 Chó chăn cừu: “Put the black sheep in the barn.” → bấm con vật, chó chạy tới lùa vào barn / pond / field
   L3 Chuồng màu: chỉ nghe · “Put two white sheep in the red pen.” → lùa đúng số con vào đúng chuồng màu, có giờ */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const css=`
.stage.farm{display:grid;grid-template-columns:minmax(13em,17em) 1fr;gap:.7em;padding:.7em;background:#bfe89a;min-height:34em}
.fm-left{display:flex;flex-direction:column;gap:.6em}
.fm-task{background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);padding:.6em .8em}
.fm-task .who{display:flex;align-items:flex-end;gap:.4em}.fm-task .who img{width:4em}
.fm-task .ln{display:flex;align-items:center;gap:.4em;font-size:1.2rem;font-weight:800;padding:.25em 0;line-height:1.25}.fm-task .ln.ok{color:#2b9a3a}.fm-task .ln.ok:after{content:'✔';margin-left:auto}
.fm-task .ln .sw{flex:none;width:1.3em;height:1.3em;border-radius:50%;border:3px solid var(--ink)}
.fm-task .ln .cnt{margin-left:auto;background:#ffe066;border:2px solid var(--ink);border-radius:10px;padding:0 .4em;font-size:.9rem}
.fm-help{font-size:.9rem;background:#fffbe6;border:3px dashed #c9a06a;border-radius:14px;padding:.4em .6em;line-height:1.35}
.fm-3d{position:relative;border:5px solid var(--ink);border-radius:24px;overflow:hidden;background:#9bd667;min-height:30em;box-shadow:0 5px 0 var(--ink)}
.fm-3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation}
.fm-tag{position:absolute;pointer-events:none;transform:translate(-50%,-100%);background:#fff;border:3px solid var(--ink);border-radius:12px;padding:0 .45em;font-weight:900;font-size:.85rem;white-space:nowrap;z-index:2}
.fm-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.2rem}
@media(max-width:760px){.stage.farm{grid-template-columns:1fr}.fm-3d{min-height:24em}}
`;
/* con vật · màu (từ Starters) */
const KINDS={cow:['brown','black','white'],sheep:['white','black','grey'],pig:['pink','brown'],horse:['brown','black','white'],goat:['white','grey','brown'],chicken:['white','brown'],duck:['yellow','white']};
const HEX={white:'#f4f4f0',black:'#3a3a40',brown:'#9a5f2e',grey:'#9aa3ad',pink:'#ffb3c7',yellow:'#ffd43b'};
const PL={sheep:'sheep'};const pl=w=>PL[w]||w+'s';
const PLACES=['barn','pond','field'];const PENS=['red','blue','green','yellow'];const PENC={red:'#e63946',blue:'#3a86ff',green:'#2b9348',yellow:'#ffbe0b'};
const okPlace=(k,p)=>k==='duck'?p==='pond':p!=='pond';
const nm=(c,k)=>`the ${c} ${k}`;
const feedS=(c,k)=>`Feed the ${c} ${k}.`;
const putS=(n,c,k,p)=>`Put ${n===1?'the '+c+' '+k:SW.n2w(n)+' '+c+' '+pl(k)} in the ${p}${PENS.includes(p)?' pen':''}.`;
const CFG=[{mode:'feed',R:8,show:'pic+text'},{mode:'herd',R:6,show:'text',zones:PLACES},{mode:'pen',R:5,show:'audio',zones:PENS,t:50}];
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();(S.to||[]).forEach(clearTimeout);cancelAnimationFrame(S.raf);S.ro&&S.ro.disconnect();if(S.R3){S.R3.dispose()}S=null}
const later=(f,ms)=>{const t=setTimeout(()=>{if(S)f()},ms);S.to.push(t)};
function start(el,lv){const C=CFG[lv];S={lv,C,r:0,ok:0,miss:0,to:[],anims:[],busy:false,tasks:[]};
  el.innerHTML=`<div class="fm-left"><div class="fm-task"><div class="who"><img class="pxi" src="${PX.cast('bear','happy',{cap:'#3a86ff'})}"><b>👨‍🌾 Bác nông dân nhờ:</b></div><button class="pb sm" id="fmH">🔊 Nghe lại</button><div id="fmT"></div></div>
    <div class="fm-help">${C.mode==='feed'?'🥕 Nghe bác nhờ rồi <b>bấm đúng con vật</b> (đúng màu!) để cho nó ăn.':C.mode==='herd'?'🐕 Bấm <b>con vật</b> → chú chó chạy tới → bấm <b>nơi cần lùa vào</b> (barn · pond · field).':'🎧 Chỉ nghe! Lùa <b>đúng số con, đúng màu</b> vào <b>chuồng màu</b> bác nói. Nhanh lên trước khi hết giờ!'}</div></div>
   <div class="fm-3d" id="fm3"><div class="fm-load">🚜 Đang mở nông trại…</div></div>`;
  $('#fmH').onclick=()=>say();
  SW.three().then(T=>{if(!S||S.dead)return;try{scene(T)}catch(e){console.warn(e);$('#fm3').innerHTML='<div class="fm-load">Máy này chưa chạy được 3D 😢</div>'}}).catch(()=>{$('#fm3').innerHTML='<div class="fm-load">Máy này chưa chạy được 3D 😢</div>'})}
function hud(){$('#hud').innerHTML=`<span class="chip">🐄 ${S.r+1}/${S.C.R}</span><span class="chip">✔ ${S.ok} · ✘ ${S.miss}</span>${S.C.t?'<span class="chip" id="fmTm"></span>':''}`}
const say=()=>SW.sayAll(S.tasks.map(t=>t.s),'h',300);
/* ================= cảnh 3D ================= */
function scene(T){const box=$('#fm3');box.innerHTML='';const cv=document.createElement('canvas');box.appendChild(cv);
  const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
  const sc=new T.Scene();sc.background=new T.Color('#bfe7ff');sc.fog=new T.Fog('#bfe7ff',30,60);
  const cam=new T.PerspectiveCamera(42,1,.1,200);cam.position.set(0,15.5,15);cam.lookAt(0,0,.6);
  sc.add(new T.HemisphereLight(0xffffff,0x6a8f3a,2.2));const sun=new T.DirectionalLight(0xfff3d6,2.8);sun.position.set(-8,16,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:14,bottom:-14,near:1,far:60});sc.add(sun);
  const M=c=>new T.MeshStandardMaterial({color:c,roughness:.75,flatShading:true});
  const add=(m,p,par)=>{if(p)m.position.set(...p);m.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}});(par||sc).add(m);return m};
  // cỏ có vệt
  const gc=document.createElement('canvas');gc.width=gc.height=256;const g=gc.getContext('2d');g.fillStyle='#8fd16a';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#86c95f':'#9adb74';g.fillRect(Math.random()*256,Math.random()*256,3,7)}
  const gt=new T.CanvasTexture(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(10,8);gt.colorSpace=T.SRGBColorSpace;
  const ground=new T.Mesh(new T.PlaneGeometry(80,60),new T.MeshStandardMaterial({map:gt,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;sc.add(ground);
  const Z={};// vùng: {x0,x1,z0,z1,c:[x,z]}
  const fence=(x0,z0,x1,z1,col,gap)=>{const grp=new T.Group();const pm=M(col||'#f1e3c8');const seg=(ax,az,bx,bz,skip)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(L/1.1));for(let i=0;i<=n;i++){const t=i/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(skip&&skip(x,z))continue;add(new T.Mesh(new T.BoxGeometry(.18,.9,.18),pm),[x,.45,z],grp)}
      [.35,.7].forEach(y=>{const r=new T.Mesh(new T.BoxGeometry(L,.1,.08),pm);r.position.set((ax+bx)/2,y,(az+bz)/2);r.rotation.y=-Math.atan2(bz-az,bx-ax);if(skip){/*chừa cổng*/}add(r,null,grp)})};
    seg(x0,z0,x1,z0);seg(x0,z0,x0,z1);seg(x1,z0,x1,z1);
    // cạnh trước có cổng ở giữa
    const mx=(x0+x1)/2;seg(x0,z1,mx-.8,z1);seg(mx+.8,z1,x1,z1);sc.add(grp);return grp};
  const sign=(txt,x,z,col)=>{const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext('2d');q.fillStyle=col||'#fff7e0';q.strokeStyle='#5b3a29';q.lineWidth=10;q.beginPath();q.roundRect(6,6,244,84,18);q.fill();q.stroke();q.fillStyle='#5b3a29';q.font='bold 52px Nunito, sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(txt,128,50);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Mesh(new T.PlaneGeometry(2,.75),new T.MeshBasicMaterial({map:t,transparent:true}));s.rotation.x=-.5;s.position.set(x,1.45,z);sc.add(s);add(new T.Mesh(new T.BoxGeometry(.12,1.2,.12),M('#7a4a22')),[x,.6,z-.05])};
  // CHUỒNG (barn) đỏ
  const barn=new T.Group();const bw=M('#d62828'),wt=M('#ffffff');add(new T.Mesh(new T.BoxGeometry(4.4,2.6,3),bw),[0,1.3,0],barn);
  const rs=new T.Shape();rs.moveTo(-2.55,0);rs.lineTo(2.55,0);rs.lineTo(0,1.7);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:3.3,bevelEnabled:false});rg.translate(0,0,-1.65);add(new T.Mesh(rg,M('#7a2e1e')),[0,2.6,0],barn);
  add(new T.Mesh(new T.BoxGeometry(1.6,1.9,.1),M('#5b2a12')),[0,.95,1.52],barn);[-1,1].forEach(s=>add(new T.Mesh(new T.BoxGeometry(.12,1.9,.12),wt),[s*.8,.95,1.58],barn));
  const xb=new T.Mesh(new T.BoxGeometry(.1,2.3,.1),wt);xb.rotation.z=.7;add(xb,[0,.95,1.6],barn);const xb2=xb.clone();xb2.rotation.z=-.7;add(xb2,[0,.95,1.6],barn);
  add(new T.Mesh(new T.BoxGeometry(.9,.7,.1),M('#fff3bf')),[0,2.5,1.52],barn);barn.position.set(8.6,0,-6.3);sc.add(barn);
  const hay=M('#f4d35e');for(let i=0;i<3;i++)add(new T.Mesh(new T.CylinderGeometry(.45,.45,.8,14),hay),[6.4+i*.95,.45,-4.3]).rotation.z=Math.PI/2;
  // AO (pond)
  const pond=new T.Mesh(new T.CircleGeometry(2.6,40),new T.MeshStandardMaterial({color:'#4cc9f0',roughness:.2,metalness:.1}));pond.rotation.x=-Math.PI/2;pond.position.set(9,.03,4.4);pond.scale.set(1.15,.85,1);sc.add(pond);
  const rim=new T.Mesh(new T.TorusGeometry(2.6,.18,8,40),M('#b5a48a'));rim.rotation.x=-Math.PI/2;rim.scale.set(1.15,.85,1);add(rim,[9,.06,4.4]);
  [[7.4,3.6],[10.3,5.2]].forEach(([x,z])=>{const lp=new T.Mesh(new T.CircleGeometry(.35,16),M('#52b788'));lp.rotation.x=-Math.PI/2;lp.position.set(x,.05,z);sc.add(lp)});
  // cây + hoa trang trí
  const tree=(x,z,s)=>{const t=new T.Group();add(new T.Mesh(new T.CylinderGeometry(.18,.25,1.2,7),M('#8b5a2b')),[0,.6,0],t);add(new T.Mesh(new T.IcosahedronGeometry(1,0),M(Math.random()<.5?'#55a630':'#80b918')),[0,1.7,0],t);if(Math.random()<.5)add(new T.Mesh(new T.SphereGeometry(.13,8,6),M('#e63946')),[.5,1.9,.5],t);t.scale.setScalar(s);t.position.set(x,0,z);sc.add(t)};
  [[-13,-8],[-11,-9.5],[13,-8],[14,1],[-14,3],[-13,8],[13.5,9],[2,-10],[-4,-10.5],[6,10.5],[-8,10.5]].forEach(([x,z])=>tree(x,z,1+Math.random()*.4));
  for(let i=0;i<40;i++){const f=new T.Mesh(new T.SphereGeometry(.09,6,4),M(pick(['#ffffff','#ffd6e0','#ffe066','#cdb4db'])));f.position.set((Math.random()-.5)*30,.08,(Math.random()-.5)*22);sc.add(f)}
  // vùng theo level
  const C=S.C;
  if(C.mode==='herd'){Z.barn={x0:6.6,x1:10.6,z0:-4.4,z1:-2.2};Z.pond={x0:7.5,x1:10.5,z0:3.6,z1:5.2};Z.field={x0:-12,x1:-7.6,z0:-5.2,z1:-.8};
    fence(-12.6,-5.8,-7,-.2,'#f1e3c8');sign('FIELD',-9.8,.4);sign('BARN',8.6,-2.4,'#ffe3e3');sign('POND',9,1.6,'#e3f6ff');
    for(let i=0;i<10;i++){const w=new T.Mesh(new T.ConeGeometry(.12,.5,5),M('#e9c46a'));w.position.set(-12+Math.random()*4.6,.25,-5.2+Math.random()*4.4);sc.add(w)}}
  if(C.mode==='pen'){PENS.forEach((p,i)=>{const x0=-12+i*4.6,x1=x0+3.8;fence(x0,-7.6,x1,-4.2,PENC[p]);Z[p]={x0:x0+.5,x1:x1-.5,z0:-7.1,z1:-4.8};
      const roofP=new T.Mesh(new T.BoxGeometry(3.8,.15,1),M(PENC[p]));add(roofP,[x0+1.9,1.4,-7.4])})}
  if(C.mode==='feed'){add(new T.Mesh(new T.BoxGeometry(3,.5,.8),M('#a0673a')),[-9,.25,-5]);for(let i=0;i<5;i++)add(new T.Mesh(new T.ConeGeometry(.25,.4,6),M('#ff8c42')),[-10.2+i*.6,.65,-5]).rotation.z=Math.PI/2}
  for(const k in Z){const z=Z[k];z.c=[(z.x0+z.x1)/2,(z.z0+z.z1)/2];z.gate=k==='barn'?[8.6,-2]:k==='pond'?[9,3.2]:k==='field'?[-9.8,0]:[z.c[0],-3.9]}
  const YARD={x0:-6.5,x1:5.6,z0:-3.4,z1:7};if(C.mode==='feed'){YARD.x0=-12;YARD.z0=-3.6}if(C.mode==='pen'){YARD.x0=-11;YARD.z0=-3}
  // vùng bấm vô hình
  const hits=[];for(const k in Z){const z=Z[k];const m=new T.Mesh(new T.BoxGeometry(z.x1-z.x0+1.4,.2,z.z1-z.z0+1.4),new T.MeshBasicMaterial({visible:false}));m.position.set(z.c[0],.1,z.c[1]);m.userData.zone=k;sc.add(m);hits.push(m)}
  // nhẫn chọn
  const ring=new T.Mesh(new T.TorusGeometry(.8,.08,8,30),new T.MeshBasicMaterial({color:'#ffd60a'}));ring.rotation.x=-Math.PI/2;ring.visible=false;sc.add(ring);
  S.T=T;S.sc=sc;S.cam=cam;S.M=M;S.add=add;S.Z=Z;S.YARD=YARD;S.hits=hits;S.ring=ring;
  // chó chăn cừu
  if(C.mode!=='feed'){S.dog=mkAnimal('dog','brown');S.dog.position.set(0,0,5);sc.add(S.dog);S.dog.userData.home=[0,5]}
  // nông dân
  const fm=new T.Group();add(new T.Mesh(new T.CylinderGeometry(.35,.4,1,10),M('#3a86ff')),[0,.9,0],fm);add(new T.Mesh(new T.SphereGeometry(.33,14,10),M('#ffd7b5')),[0,1.65,0],fm);const hat=new T.Mesh(new T.CylinderGeometry(.55,.55,.06,16),M('#e9c46a'));add(hat,[0,1.9,0],fm);add(new T.Mesh(new T.CylinderGeometry(.28,.3,.3,12),M('#e9c46a')),[0,2.05,0],fm);
  [-1,1].forEach(s=>add(new T.Mesh(new T.CylinderGeometry(.11,.11,.6,6),M('#3a3a40')),[s*.17,.3,0],fm));fm.position.set(C.mode==='pen'?12:-1,0,C.mode==='pen'?.5:-5.6);fm.rotation.y=C.mode==='pen'?-.6:.3;sc.add(fm);
  const fit=()=>{const r=box.getBoundingClientRect();R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;const far=r.width/r.height<1.3;cam.position.set(0,far?19:15,far?19:16.5);cam.lookAt(0,0,-.4);cam.updateProjectionMatrix()};fit();S.ro=new ResizeObserver(fit);S.ro.observe(box);
  // bấm
  const ray=new T.Raycaster(),v=new T.Vector2();
  cv.addEventListener('pointerdown',e=>{if(!S)return;const r=cv.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,cam);
    const objs=S.anims.filter(a=>!a.userData.gone);const h=ray.intersectObjects(objs,true)[0];
    if(h){let o=h.object;while(o&&!o.userData.kind)o=o.parent;if(o){tapAnimal(o);return}}
    const z=ray.intersectObjects(hits,false)[0];if(z)tapZone(z.object.userData.zone)});
  S.R3={dispose(){R.dispose();sc.traverse(m=>{m.geometry&&m.geometry.dispose()})}};
  let last=0;const loop=t=>{if(!S||S.dead)return;const dt=Math.min(.05,(t-(last||t))/1000);last=t;tick(dt,t/1000);R.render(sc,cam);S.raf=requestAnimationFrame(loop)};S.raf=requestAnimationFrame(loop);
  round()}
/* ---------- dựng con vật 3D (tự vẽ, low-poly) ---------- */
function mkAnimal(kind,color){const T=S.T,M=S.M,add=S.add;const g=new T.Group();const body=new T.Group();g.add(body);const c=HEX[color];const legs=[];
  const leg=(x,z,h,r,col)=>{const p=new T.Group();p.position.set(x,h,z);add(new T.Mesh(new T.CylinderGeometry(r,r*.9,h,7),M(col)),[0,-h/2,0],p);body.add(p);legs.push(p)};
  const eyes=(par,x,y,z,s)=>[-1,1].forEach(k=>{add(new T.Mesh(new T.SphereGeometry(.07*s,8,6),M('#111')),[k*x,y,z],par)});
  let head;
  if(kind==='chicken'||kind==='duck'){const s=kind==='duck'?1:.95;add(new T.Mesh(new T.SphereGeometry(.38*s,14,10),M(c)),[0,.5,0],body).scale.set(1,.9,1.2);
    head=new T.Group();head.position.set(0,.95,.25);body.add(head);add(new T.Mesh(new T.SphereGeometry(.24*s,12,10),M(c)),[0,0,0],head);eyes(head,.12,.05,.18,1);
    if(kind==='duck'){const b=new T.Mesh(new T.BoxGeometry(.26,.08,.3),M('#ff8c1a'));add(b,[0,-.04,.28],head)}else{add(new T.Mesh(new T.ConeGeometry(.07,.18,6),M('#ff9f1c')),[0,-.02,.27],head).rotation.x=Math.PI/2;add(new T.Mesh(new T.BoxGeometry(.06,.18,.22),M('#e63946')),[0,.24,0],head);add(new T.Mesh(new T.SphereGeometry(.05,6,4),M('#e63946')),[0,-.14,.2],head)}
    [-1,1].forEach(k=>add(new T.Mesh(new T.SphereGeometry(.2,8,6),M(c)),[k*.36,.55,-.05],body).scale.set(.4,.8,1.1));
    [-1,1].forEach(k=>leg(k*.13,0,.28,.04,'#ff9f1c'));g.userData.sz=.7}
  else{const D={cow:[1.5,.8,.75,.55,'#ffc2d1'],sheep:[1.1,.75,.55,.45,'#ffd7c2'],pig:[1.05,.7,.4,.5,'#ff8fab'],horse:[1.6,.75,1,.5,c],goat:[.95,.55,.6,.42,c],dog:[.9,.5,.45,.4,c]}[kind];const [L,Wd,lh,hs]=D;
    if(kind==='sheep'){for(let i=0;i<9;i++){const p=new T.Mesh(new T.IcosahedronGeometry(.33,1),M(c));p.position.set((Math.random()-.5)*Wd*.9,lh+.32+Math.random()*.25,(i/8-.5)*L*.85);add(p,null,body)}}
    else{const b=new T.Mesh(new T.BoxGeometry(Wd,Wd*.85,L),M(c));add(b,[0,lh+Wd*.42,0],body);if(kind==='pig'){b.geometry=new T.SphereGeometry(.5,14,10);b.scale.set(1,.85,1.2)}}
    head=new T.Group();head.position.set(0,lh+Wd*(kind==='horse'?1.25:.85),L/2+hs*.3);body.add(head);
    const hc=kind==='sheep'?(color==='white'?'#f3d9c4':color==='black'?'#2a2a2e':'#6c757d'):c;
    if(kind==='horse'){add(new T.Mesh(new T.BoxGeometry(.35,.9,.4),M(c)),[0,-.3,-.25],head).rotation.x=.5;add(new T.Mesh(new T.BoxGeometry(.12,.7,.3),M('#2b2b2b')),[0,-.1,-.42],head)}
    add(new T.Mesh(new T.BoxGeometry(hs*.9,hs*.85,hs*(kind==='horse'?1.3:1)),M(hc)),[0,0,hs*.25],head);eyes(head,hs*.3,hs*.15,hs*.72,1.1);
    if(kind==='pig'){add(new T.Mesh(new T.CylinderGeometry(.14,.14,.1,12),M('#ff8fab')),[0,-.05,hs*.8],head).rotation.x=Math.PI/2}
    if(kind==='cow'){add(new T.Mesh(new T.BoxGeometry(hs*.8,hs*.35,.15),M('#ffc2d1')),[0,-hs*.25,hs*.78],head);[-1,1].forEach(k=>add(new T.Mesh(new T.ConeGeometry(.06,.25,6),M('#fff3bf')),[k*hs*.38,hs*.5,hs*.1],head))}
    if(kind==='goat'){[-1,1].forEach(k=>add(new T.Mesh(new T.ConeGeometry(.05,.3,6),M('#cfc3a8')),[k*.12,hs*.55,0],head).rotation.x=-.4);add(new T.Mesh(new T.ConeGeometry(.06,.2,5),M('#e9ecef')),[0,-hs*.55,hs*.55],head).rotation.x=Math.PI}
    [-1,1].forEach(k=>{const e=new T.Mesh(new T.BoxGeometry(.1,kind==='dog'?.28:.14,.2),M(kind==='dog'?'#5b3a29':hc));add(e,[k*hs*.55,hs*.35,hs*.1],head);e.rotation.z=k*(kind==='dog'?.2:.9)});
    if(kind==='dog'){add(new T.Mesh(new T.TorusGeometry(.22,.05,6,16),M('#e63946')),[0,-hs*.45,0],head).rotation.x=Math.PI/2;add(new T.Mesh(new T.BoxGeometry(.18,.1,.15),M('#222')),[0,-hs*.05,hs*.78],head)}
    const tl=new T.Mesh(new T.BoxGeometry(.08,.08,kind==='horse'?.6:.35),M(kind==='horse'?'#2b2b2b':hc));tl.position.set(0,lh+Wd*.6,-L/2-.12);tl.rotation.x=kind==='dog'?-.8:.6;add(tl,null,body);g.userData.tail=tl;
    const lr=kind==='horse'?.09:.08;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>leg(a*Wd*.32,b*L*.34,lh,lr,kind==='sheep'?hc:kind==='horse'||kind==='cow'?c:hc));g.userData.sz=L}
  g.userData.legs=legs;g.userData.head=head;g.userData.body=body;g.userData.kind=kind;g.userData.color=color;g.userData.sp=kind==='horse'?1.5:kind==='dog'?3.6:1;g.userData.ph=Math.random()*6;
  g.traverse(q=>{if(q.isMesh)q.castShadow=true});return g}
/* ---------- đi lại ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
function wanderTarget(a){const z=a.userData.zone?S.Z[a.userData.zone]:S.YARD;return [rnd(z.x0,z.x1),rnd(z.z0,z.z1)]}
function tick(dt,t){const all=S.anims.concat(S.dog?[S.dog]:[]);
  for(const a of all){const u=a.userData;if(u.gone)continue;
    if(u.path&&u.path.length){const [tx,tz]=u.path[0];const dx=tx-a.position.x,dz=tz-a.position.z,d=Math.hypot(dx,dz);const sp=(u.fast?u.fast:u.sp)*dt*1.4;
      if(d<.12){u.path.shift();if(!u.path.length&&u.done){const f=u.done;u.done=null;f()}}else{a.position.x+=dx/d*Math.min(d,sp);a.position.z+=dz/d*Math.min(d,sp);a.rotation.y=lerpA(a.rotation.y,Math.atan2(dx,dz),.18)}
      walkAnim(a,t,1)}
    else if(u.eat>0){u.eat-=dt;u.head.rotation.x=.5+Math.sin(t*14)*.25;walkAnim(a,t,0)}
    else if(u.wait>0){u.wait-=dt;walkAnim(a,t,0);u.head.rotation.x*=.9}
    else if(a!==S.dog&&!u.hold){u.path=[wanderTarget(a)];u.fast=0;u.wait=0;if(Math.random()<.5)u.wait=rnd(1,3.5);else u.path=[wanderTarget(a)]}
    else walkAnim(a,t,0);
    if(u.hop>0){u.hop-=dt;a.position.y=Math.abs(Math.sin(u.hop*12))*.35}else a.position.y=0;
    if(u.shake>0){u.shake-=dt;u.head.rotation.y=Math.sin(u.shake*30)*.5}else if(u.head)u.head.rotation.y*=.85}
  if(S.sel&&!S.sel.userData.gone){S.ring.visible=true;S.ring.position.set(S.sel.position.x,.06,S.sel.position.z);S.ring.scale.setScalar(Math.max(.7,S.sel.userData.sz*.75)*(1+Math.sin(t*6)*.06))}else S.ring.visible=false;
  (S.fx||[]).forEach(f=>{f.life-=dt;f.m.position.y+=dt*1.2;f.m.material.opacity=Math.max(0,f.life)});S.fx=(S.fx||[]).filter(f=>{if(f.life<=0){S.sc.remove(f.m);return false}return true})}
const lerpA=(a,b,k)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k};
function walkAnim(a,t,on){const u=a.userData;const s=on?Math.sin(t*(u.kind==='dog'?16:9)+u.ph)*.55:0;u.legs.forEach((l,i)=>{l.rotation.x=(i%2?s:-s)*(i<2||u.legs.length===2?1:-1)});if(u.tail)u.tail.rotation.y=Math.sin(t*6+u.ph)*.4;u.body.position.y=on?Math.abs(Math.sin(t*9+u.ph))*.05:0}
function heart(x,z,ch){const T=S.T;const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');q.font='48px serif';q.textAlign='center';q.textBaseline='middle';q.fillText(ch||'❤️',32,36);const tx=new T.CanvasTexture(c);
  const m=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true}));m.scale.set(.8,.8,.8);m.position.set(x,1.8,z);S.sc.add(m);(S.fx=S.fx||[]).push({m,life:1.2})}
/* ---------- đàn thú mỗi lượt ---------- */
function spawn(list){list.forEach(([k,c])=>{const a=mkAnimal(k,c);const z=S.YARD;a.position.set(rnd(z.x0,z.x1),0,rnd(z.z0,z.z1));a.rotation.y=rnd(0,6);S.sc.add(a);S.anims.push(a)})}
const combos=()=>Object.entries(KINDS).flatMap(([k,cs])=>cs.map(c=>[k,c]));
const have=(k,c)=>S.anims.filter(a=>!a.userData.gone&&!a.userData.zone&&a.userData.kind===k&&a.userData.color===c).length;
function round(){const C=S.C;hud();S.sel=null;S.busy=false;
  // thú đã vào chuồng thì quay ra sân
  S.anims.forEach(a=>{if(a.userData.zone){const z=a.userData.zone;a.userData.zone=null;a.userData.hold=false;const g=S.Z[z].gate;a.userData.path=[g,wanderTarget(a)]}});
  if(!S.anims.length){const cs=shuffle(combos());spawn(cs.slice(0,C.mode==='feed'?14:12))}
  let tasks=[];
  if(C.mode==='feed'){const [k,c]=pick(combos().filter(([k,c])=>have(k,c)));tasks=[{k,c,n:1,s:feedS(c,k)}]}
  else if(C.mode==='herd'){const cand=combos().filter(([k,c])=>have(k,c));const [k,c]=pick(cand);const p=pick(PLACES.filter(p=>okPlace(k,p)));tasks=[{k,c,n:1,p,s:putS(1,c,k,p)}]}
  else{const [k,c]=pick(combos().filter(([k])=>k!=='duck'));const n=1+(Math.random()*3|0);const need=n-have(k,c);if(need>0)spawn(Array(need).fill([k,c]));const p=pick(PENS);tasks=[{k,c,n,p,s:putS(n,c,k,p)}]}
  tasks.forEach(t=>t.got=0);S.tasks=tasks;vTask();say();
  if(C.t){S.tm&&S.tm.stop();S.tm=SW.timer(C.t,l=>{const e=$('#fmTm');if(e)e.textContent='⏱ '+Math.ceil(l)},()=>{if(!S)return;S.miss++;SW.sfx('no');SW.toast('Hết giờ rồi! ⏰');next()})}}
function vTask(){const C=S.C;$('#fmT').innerHTML=S.tasks.map(t=>{const done=t.got>=t.n;return `<div class="ln ${done?'ok':''}">${C.show==='audio'&&!done?'🎧 Nghe bác nói…':(C.show==='pic+text'?`<i class="sw" style="background:${HEX[t.c]}"></i>`:'')+esc(t.s)}${t.n>1&&!done?`<span class="cnt">${t.got}/${t.n}</span>`:''}</div>`}).join('')}
/* ---------- bấm con vật / nơi ---------- */
function tapAnimal(a){const u=a.userData;if(S.done)return;
  if(S.C.mode==='feed'){const t=S.tasks[0];if(u.kind===t.k&&u.color===t.c){u.path=null;u.eat=1.6;u.wait=1.6;heart(a.position.x,a.position.z);heart(a.position.x+.4,a.position.z,'🥕');SW.sfx(u.kind==='cow'?'moo':'ok');t.got=1;vTask();win()}
    else{u.shake=.6;u.path=null;u.wait=.8;miss(`Đây là <b>${esc(nm(u.color,u.kind))}</b>, chưa đúng con bác nhờ!`);SW.say(nm(u.color,u.kind))}return}
  if(u.zone){SW.toast('Con này đã vào chuồng rồi 🙂');return}
  if(S.busy){SW.toast('Chú chó đang lùa, đợi chút nhé 🐕');return}
  S.sel=a;SW.sfx('pick');SW.say(nm(u.color,u.kind));u.path=null;u.wait=30;u.hold=true;
  const d=S.dog;d.userData.fast=4.2;d.userData.path=[[a.position.x-.9,a.position.z+.6]];d.userData.done=()=>{d.userData.wait=99}}
function tapZone(z){if(S.C.mode==='feed'||S.done)return;const a=S.sel;if(!a){SW.toast('Bấm chọn một con vật trước nhé 🐑');return}if(S.busy)return;
  const u=a.userData;const t=S.tasks.find(t=>t.p===z&&t.k===u.kind&&t.c===u.color&&t.got<t.n);
  if(!t){u.shake=.6;u.wait=.8;u.hold=false;S.sel=null;const d=S.dog;d.userData.path=[d.userData.home];
    miss(!okPlace(u.kind,z)?`${esc(pl(u.kind))} ${u.kind==='duck'?'thích ở pond':'không ở pond'} đâu!`:`Đây là <b>${esc(nm(u.color,u.kind))}</b> – bác đâu có nhờ lùa con này vào <b>${esc(z)}</b>!`);return}
  // lùa: chó đi sau, con vật chạy tới cổng rồi vào trong
  S.busy=true;S.sel=null;SW.sfx('boing');const Zn=S.Z[z];const tgt=[rnd(Zn.x0,Zn.x1),rnd(Zn.z0,Zn.z1)];
  u.hold=true;u.fast=2.6;u.path=[Zn.gate,tgt];const d=S.dog;d.userData.fast=2.6;d.userData.path=[[(a.position.x+Zn.gate[0])/2,(a.position.z+Zn.gate[1])/2+1],[Zn.gate[0],Zn.gate[1]+1.2]];
  u.done=()=>{if(!S)return;u.zone=z;u.hold=false;u.fast=0;u.hop=.6;heart(a.position.x,a.position.z);SW.sfx(u.kind==='cow'?'moo':'pop');t.got++;vTask();S.busy=false;d.userData.path=[d.userData.home];if(S.tasks.every(x=>x.got>=x.n))win();else SW.sfx('ok')}}
function miss(msg){S.miss++;SW.bad();SW.sfx('no');hud();SW.toast(msg,2400)}
function win(){S.ok++;SW.good();S.tm&&S.tm.stop();S.done=true;setTimeout(()=>SW.sfx('ok'),250);SW.confetti(18);later(()=>{SW.say(SW_LINES.a_well)},400);later(next,1700)}
function next(){S.done=false;S.r++;if(S.r>=S.C.R){const st=S.miss<=1?3:S.miss<=3?2:1;SW.finish(st,'Nông trại vui quá! Cảm ơn em 🐄🌾',`<p>✔ ${S.ok} · ✘ ${S.miss}</p>`);stop();return}round()}
if(/prtest/.test(location.search))window.__fm=()=>S;
SW.FARM_IMG={cow:'1f404',sheep:'1f411',goat:'1f410',horse:'1f40e',chicken:'1f414',duck:'1f986',pig:'1f416'};
SW.GAMES.farm={title:'Nông trại vui vẻ',en:'HAPPY FARM',host:'bear',
 story:'Nông trại 3D của bác nông dân! Các con vật đang đi lại khắp nơi. Nghe bác nhờ: <i>“Feed the brown cow.”</i> thì bấm đúng con bò nâu để cho ăn. Có chú <b>chó chăn cừu</b> giúp em lùa con vật vào <b>barn, pond, field</b> hay vào <b>chuồng màu</b>. Luyện tên con vật, màu sắc và số đếm.',
 levels:[{t:'Cho ăn',d:'Nghe + đọc · bấm đúng con vật, đúng màu để cho ăn'},{t:'Chó chăn cừu',d:'Chỉ có chữ · lùa con vật vào barn / pond / field'},{t:'Chuồng màu',d:'Chỉ nghe · đúng số con, đúng màu, đúng chuồng · 50 giây'}],
 start(el,lv){stop();SW.css('fm2-css',css);start(el,lv)},stop};
SW.FARM={KINDS,feedS,putS,PLACES,PENS,okPlace,nm,pl};
})();
