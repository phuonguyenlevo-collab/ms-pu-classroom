/* Nhân vật chibi 3D tròn trịa (three.js) theo dàn nhân vật dễ thương KW.CAST: mũ trùm trái cây / thú, mặt to, má hồng.
   SW.chibi3d(THREE, id, face) → Group (gốc = mông khi ngồi, mặt hướng +z, cao ~1.3) · face: ok | happy | sad | angry */
(function(){
const SW=window.SW;
const HOOD={strawberry:'#ff4d6d',tomato:'#ff5a4e',apple:'#e63946',orange:'#ff9f1c',lemon:'#ffd93d',peach:'#ffb4a2',pineapple:'#ffc93c',bread:'#e9b872',cookie:'#d9a066',
  mushroom:'#fff4e0',flower:'#ff8fb1',daisy:'#ffffff',lettuce:'#8fd16a',frog:'#7bd36b',bear:'#b07a4f',bunny:'#f3e8ff',cat:'#c9ccd6',fox:'#ff8c42',penguin:'#2f3542',chef:'#ffffff',none:null,monster:'#8e5bd6'};
SW.chibi3d=function(T,id,face,opt){opt=opt||{};const C=(window.KW&&KW.CAST&&KW.CAST[id])||{hood:id,shirt:'#ffe27a'};const hood=C.hood||id;face=face||'ok';
  const MS={};const mt=(c,r)=>MS[c+(r||'')]||(MS[c+(r||'')]=new T.MeshStandardMaterial({color:c,roughness:r||.55}));
  const g=new T.Group();
  const sp=(r,c,x,y,z,sx,sy,sz,par)=>{const m=new T.Mesh(new T.SphereGeometry(r,28,20),mt(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||sx||1,sz||sx||1);(par||g).add(m);return m};
  const cap=(r,l,c,x,y,z,rx,rz,par)=>{const m=new T.Mesh(new T.CapsuleGeometry(r,l,8,18),mt(c));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);(par||g).add(m);return m};
  const cone=(r,h,c,x,y,z,rx,rz,par,seg)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,seg||18),mt(c));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);(par||g).add(m);return m};
  // thân
  const shirt=C.shirt||'#ffe27a';cap(.27,.18,shirt,0,.3,0);if(C.apron)sp(.2,C.apron,0,.27,.16,1.1,1,.4);
  if(C.heart!==false){const hc=C.heartC||'#ff5d73';sp(.05,hc,-.03,.36,.27,1,1,.5);sp(.05,hc,.03,.36,.27,1,1,.5);cone(.068,.08,hc,0,.31,.27,Math.PI,0,null,4).scale.z=.5}
  [-1,1].forEach(k=>{cap(.08,.18,shirt,k*.27,.32,.12,1.1,k*.35);sp(.075,'#ffe3d0',k*.3,.28,.3)});
  // đầu
  const H=new T.Group();H.position.set(0,.88,0);g.add(H);g.userData.head=H;
  const hc=HOOD[hood]!==undefined?HOOD[hood]:'#ff4d6d';
  if(hc){const hs=sp(.47,hc,0,.02,-.06,1,1,1,H);if(hood==='lemon')hs.scale.set(1,1.08,1);if(hood==='bread')hs.scale.set(1.12,.98,1)}
  // tóc mái + mặt
  sp(.37,'#ffe3d0',0,-.04,.08,1,.95,.92,H);
  const hair=C.hairC||'#5a3b26';const fr=new T.Mesh(new T.SphereGeometry(.378,28,12,0,Math.PI*2,0,Math.PI*.3),mt(hair));fr.position.set(0,-.03,.08);fr.rotation.x=.3;fr.scale.set(1.01,.95,.93);H.add(fr);
  if(!hc){sp(.4,hair,0,.04,-.05,1,1,1,H);if(C.long)cap(.18,.4,hair,0,-.25,-.18,0,0,H)}
  // mắt, má, miệng
  const ey=face==='happy'?-.04:-.06;
  [-1,1].forEach(k=>{if(face==='happy'){const a=new T.Mesh(new T.TorusGeometry(.045,.013,8,16,Math.PI),mt('#2b2b2b'));a.position.set(k*.13,ey,.42);H.add(a)}
    else{sp(.062,'#2b2b2b',k*.135,ey,.385,1,1.25,.6,H);sp(.022,'#ffffff',k*.135+.018,ey+.03,.425,1,1,1,H)}
    sp(.055,'#ff9aae',k*.21,-.15,.35,1.2,.7,.5,H);
    if(face==='angry'){const b=cap(.012,.07,'#2b2b2b',k*.13,ey+.09,.4,0,k*-1.1,H)}});
  const smile=face==='sad'||face==='angry';const mo=new T.Mesh(new T.TorusGeometry(.05,.013,8,16,Math.PI),mt('#8a3b3b'));mo.position.set(0,smile?-.2:-.15,.405);mo.rotation.z=smile?0:Math.PI;H.add(mo);
  // trang trí theo mũ
  const leafC='#4caf50',dot=(c,n,r)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.3,y=.05+Math.sin(i*2.1)*.22;const x=Math.cos(a)*.44,z=Math.sin(a)*.44-.06;if(z>.18)continue;sp(r||.025,c,x,y,z,1,1.3,1,H)}};
  const leaves=(n,c,y,l)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const lf=sp(.1,c||leafC,Math.cos(a)*.1,y||.47,Math.sin(a)*.1-.06,.6,.25,l||1.6,H);lf.rotation.y=-a}};
  switch(hood){
    case 'strawberry':dot('#ffe27a',18,.028);leaves(6);cap(.025,.06,'#3e8e41',0,.55,-.06,0,0,H);break;
    case 'tomato':leaves(5,'#3e8e41',.47,1.3);cap(.025,.05,'#3e8e41',0,.54,-.06,0,0,H);break;
    case 'apple':cap(.025,.1,'#7a4a22',0,.55,-.06,0,.3,H);sp(.1,leafC,.1,.55,-.06,1.4,.3,.7,H).rotation.z=-.5;break;
    case 'orange':sp(.08,leafC,.06,.5,-.06,1.4,.35,.8,H);for(let i=0;i<14;i++){const a=i*2.4;sp(.012,'#e8890c',Math.cos(a)*.44,Math.sin(i*1.7)*.25+.05,Math.sin(a)*.44-.08,1,1,1,H)}break;
    case 'lemon':cone(.06,.1,'#ffd93d',0,.56,-.06,0,0,H);sp(.07,leafC,.08,.52,-.06,1.5,.3,.7,H);break;
    case 'peach':sp(.09,leafC,.07,.5,-.06,1.5,.3,.8,H);break;
    case 'pineapple':for(let i=0;i<7;i++){const a=i/7*Math.PI*2;cone(.05,.32,'#3e8e41',Math.cos(a)*.08,.6,Math.sin(a)*.08-.06,Math.sin(a)*.4,-Math.cos(a)*.4,H,6)}cone(.05,.38,'#2e7d32',0,.64,-.06,0,0,H,6);
      for(let i=0;i<16;i++){const a=i*1.9;const x=Math.cos(a)*.45,z=Math.sin(a)*.45-.06;if(z<.15)sp(.02,'#d9822b',x,Math.sin(i*1.3)*.25,z,1,1,1,H)}break;
    case 'bread':sp(.47,'#c98a3e',0,.06,-.1,1.13,.6,1.02,H).position.y=.2;break;
    case 'cookie':dot('#5b3a29',12,.04);break;
    case 'mushroom':{const capM=new T.Mesh(new T.SphereGeometry(.62,32,16,0,Math.PI*2,0,Math.PI/2),mt('#ff4d4d'));capM.position.set(0,.18,-.06);capM.scale.y=.7;H.add(capM);[[0,.58,0],[.33,.4,.25],[-.33,.4,.25],[.45,.3,-.2],[-.45,.3,-.2],[0,.45,-.4]].forEach(([x,y,z])=>sp(.08,'#ffffff',x,y,z-.06,1,.6,1,H));break}
    case 'flower':case 'daisy':{const pc=hood==='daisy'?'#ffffff':'#ff8fb1';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;sp(.15,pc,Math.cos(a)*.48,Math.sin(a)*.48,.0,1,.6,.5,H).rotation.z=a}if(hood==='daisy')sp(.08,'#ffd84d',0,.5,0,1,1,1,H);break}
    case 'lettuce':for(let i=0;i<9;i++){const a=i/9*Math.PI*2;sp(.16,i%2?'#a5e07f':'#7cc95a',Math.cos(a)*.42,Math.sin(a)*.42,-.04,1,1,.6,H)}if(C.bow){sp(.07,C.bow,-.1,.42,.1,1,.7,.6,H);sp(.07,C.bow,.1,.42,.1,1,.7,.6,H)}break;
    case 'frog':[-1,1].forEach(k=>{sp(.13,'#7bd36b',k*.2,.43,.02,1,1,1,H);sp(.08,'#ffffff',k*.2,.46,.1,1,1,.7,H);sp(.045,'#2b2b2b',k*.2,.46,.15,1,1,.6,H)});break;
    case 'bear':[-1,1].forEach(k=>{sp(.13,'#b07a4f',k*.33,.38,-.05,1,1,.6,H);sp(.07,'#e8b996',k*.33,.38,.02,1,1,.4,H)});break;
    case 'bunny':[-1,1].forEach(k=>{const e=cap(.08,.4,'#f3e8ff',k*.15,.7,-.08,0,k*-.15,H);sp(.05,'#ffb3c7',k*.15,.7,-.02,1,4.5,.4,H).rotation.z=k*-.15});break;
    case 'cat':case 'fox':{const ec=hood==='fox'?'#ff8c42':'#c9ccd6';[-1,1].forEach(k=>{cone(.13,.24,ec,k*.26,.45,-.05,0,k*-.4,H,4);cone(.07,.13,hood==='fox'?'#ffffff':'#ffb3c7',k*.26,.43,.02,0,k*-.4,H,4)});break}
    case 'penguin':cone(.06,.12,'#ffa41b',0,.36,.36,-1.2,0,H);[-1,1].forEach(k=>{sp(.05,'#ffffff',k*.1,.42,.3,1,1,.6,H);sp(.025,'#1d1d1f',k*.1,.42,.34,1,1,.6,H)});break;
    case 'chef':{const t=cap(.3,.2,'#ffffff',0,.5,-.06,0,0,H);sp(.22,'#ffffff',-.15,.72,-.06,1,1,1,H);sp(.22,'#ffffff',.15,.72,-.06,1,1,1,H);sp(.24,'#ffffff',0,.8,-.06,1,1,1,H);break}
  }
  if(C.cap){const cp=new T.Mesh(new T.SphereGeometry(.4,24,12,0,Math.PI*2,0,Math.PI/2),mt(C.cap));cp.position.set(0,.12,0);H.add(cp);sp(.18,C.cap,0,.12,.38,1.3,.15,1,H)}
  if(opt.stand){const pants=C.pants||'#5b6b8c';const legs=[];[-1,1].forEach(k=>{const L=new T.Group();L.position.set(k*.11,.12,0);cap(.085,.2,pants,0,-.16,0,0,0,L);sp(.1,'#5b3a29',0,-.33,.04,1,.6,1.3,L);g.add(L);legs.push(L)});
    g.children.forEach(ch=>{if(!legs.includes(ch))ch.position.y+=.38});legs.forEach(L=>L.position.y+=.38);g.userData.legs=legs}
  if(opt.trolley){const tg=new T.Group();const wm=new T.MeshStandardMaterial({color:'#c3cad3',metalness:.7,roughness:.3});const bx=new T.Mesh(new T.BoxGeometry(.6,.38,.55),new T.MeshStandardMaterial({color:'#e9eef3',metalness:.4,roughness:.35,transparent:true,opacity:.55}));bx.position.y=.55;tg.add(bx);
    const ed=new T.LineSegments(new T.EdgesGeometry(bx.geometry),new T.LineBasicMaterial({color:'#7d8794'}));ed.position.y=.55;tg.add(ed);const hd=new T.Mesh(new T.CylinderGeometry(.025,.025,.62,8),mt('#ff5d73'));hd.rotation.z=Math.PI/2;hd.position.set(0,.85,-.32);tg.add(hd);
    [[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2]].forEach(([x,z])=>{const w=new T.Mesh(new T.CylinderGeometry(.05,.05,.04,12),mt('#333'));w.rotation.z=Math.PI/2;w.position.set(x,.05,z);tg.add(w)});
    const pole=new T.Mesh(new T.CylinderGeometry(.02,.02,.32,6),wm);pole.position.set(0,.2,0);tg.add(pole);tg.position.set(0,0,.62);g.add(tg);g.userData.trolley=tg}
  if(opt.crown){const cr=new T.Group();const gm=new T.MeshStandardMaterial({color:'#ffcf33',metalness:.7,roughness:.25});const ring=new T.Mesh(new T.CylinderGeometry(.2,.22,.1,20,1,true),gm);cr.add(ring);
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const sp2=new T.Mesh(new T.ConeGeometry(.05,.14,6),gm);sp2.position.set(Math.cos(a)*.2,.11,Math.sin(a)*.2);cr.add(sp2);const j=new T.Mesh(new T.SphereGeometry(.025,8,6),mt(['#ff4d6d','#4dabf7','#51cf66'][i%3]));j.position.set(Math.cos(a)*.21,.0,Math.sin(a)*.21);cr.add(j)}
    cr.position.set(0,.5,-.04);g.userData.head.add(cr)}
  if(opt.tray){const tr=new T.Group();const pl=new T.Mesh(new T.CylinderGeometry(.24,.22,.03,28),new T.MeshStandardMaterial({color:'#d9dde3',metalness:.6,roughness:.3}));tr.add(pl);tr.position.set(.36,.78,.22);g.add(tr)}
  g.traverse(q=>{if(q.isMesh)q.castShadow=true});return g};
/* ảnh nhân vật (img) → khung 3D nhỏ cùng cỡ, đứng yên nhún nhẹ */
SW.chibiBox=function(img,id,face,opt){if(!SW.three||!img)return;SW.three().then(T=>{if(!img.isConnected)return;try{const r=img.getBoundingClientRect();const W=Math.max(60,r.width),Hh=Math.max(70,r.height);
  const cv=document.createElement('canvas');cv.className=img.className;cv.style.cssText=`width:${W}px;height:${Hh*1.05}px;display:block;margin:0 auto`;img.replaceWith(cv);
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(W,Hh*1.05,false);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;
  const sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x9a7a5a,2.3));const d=new T.DirectionalLight(0xffffff,2.2);d.position.set(-2,4,5);sc.add(d);
  const k=SW.chibi3d(T,id,face,Object.assign({stand:true},opt||{}));sc.add(k);const cam=new T.PerspectiveCamera(30,W/(Hh*1.05),.1,50);cam.position.set(0,1.25,4);cam.lookAt(0,1.0,0);
  let t0=performance.now();const loop=t=>{if(!cv.isConnected){R.dispose();return}k.rotation.y=Math.sin((t-t0)/900)*.35;k.position.y=Math.abs(Math.sin((t-t0)/400))*.04;R.render(sc,cam);setTimeout(()=>requestAnimationFrame(loop),40)};requestAnimationFrame(loop)}catch(e){console.warn(e)}})};
})();
/* 23/12: chị chốt nhân vật 2D viền đậm → trong cảnh 3D (công chúa, nông trại) nhân vật là tấm hình GZ luôn quay về phía camera */
(function(){const SW=window.SW;const TX={};
SW.chibi3d=function(T,id,face,opt){opt=opt||{};const g=new T.Group();const key=id+'|'+face+(opt.crown?'|c':'');
  let tex=TX[key];if(!tex){const cv=document.createElement('canvas');cv.width=400;cv.height=552;tex=TX[key]=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const im=new Image();im.onload=()=>{cv.getContext('2d').drawImage(im,0,0,400,552);tex.needsUpdate=true};im.src=PX.cast(opt.crown?'peach':id,face)}
  const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,alphaTest:.05}));sp.center.set(.5,0);const H=opt.stand?1.5:1.25;sp.scale.set(H*200/276,H,1);sp.position.y=opt.stand?0:-.25;g.add(sp);
  const head=new T.Object3D();head.position.y=1.1;g.add(head);g.userData.head=head;g.userData.legs=[];return g};
SW.chibiBox=function(){};})();
