/* 3D thật cho game Giải cứu công chúa (three.js, MIT) – dựng thế giới khối nổi có ánh sáng, đổ bóng, đồng xu xoay, quái vật 3D
   window.PR3D(THREE, S, canvas, opts) → {draw(t), resize(), dispose()} · đơn vị: 1 ô = 1 (T px trong logic game) */
window.PR3D=function(THREE,S,canvas,o){
const {T,H,B3,heroSrc,heroSad}=o;const M=S.M;const L=S.lv;
const R=new THREE.WebGLRenderer({canvas,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const sc=new THREE.Scene();const skyC=new THREE.Color(M.sky[1]);sc.background=skyC;sc.fog=new THREE.Fog(skyC,18,46);
const cam=new THREE.PerspectiveCamera(42,1,.1,200);
sc.add(new THREE.HemisphereLight(L===2?0x8899ff:0xffffff,L===2?0x221133:0x886644,L===2?2.2:2.8));
const sun=new THREE.DirectionalLight(L===2?0xbfc8ff:0xfff2d6,L===2?2.2:3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-16,right:16,top:12,bottom:-6,near:1,far:60});sc.add(sun,sun.target);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.8,flatShading:true});
const tex=new THREE.TextureLoader();
const ctex=src=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const im=new Image();im.onload=()=>{const k=Math.min(256/im.naturalWidth,256/im.naturalHeight)||1,w=im.naturalWidth*k,h=im.naturalHeight*k;cv.getContext('2d').drawImage(im,(256-w)/2,256-h,w,h);t.needsUpdate=true};im.src=src;return t};
const sprite=(src,w,h)=>{const t=ctex(src);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.1,side:THREE.DoubleSide}));m.castShadow=true;return m};
const wy=py=>H-py/T; // đổi toạ độ y game (px, hướng xuống) → y 3D (hướng lên)
/* ---- nền đất: khối có mặt trên cỏ ---- */
const cols=S.map.cols;const box=new THREE.BoxGeometry(1,1,4);
const mTop=mat(M.top),mSide=mat(M.side),mSide2=mat(M.side2);
const nTop=[],nIn=[];cols.forEach((c,x)=>c.forEach((ch,r)=>{if(ch==='#')((r===0||c[r-1]!=='#')?nTop:nIn).push([x,r])}));
const mk=(list,mats,geo)=>{const im=new THREE.InstancedMesh(geo,mats,list.length);const m4=new THREE.Matrix4();list.forEach(([x,r],i)=>{m4.makeTranslation(x+.5,H-r-.5,0);im.setMatrixAt(i,m4)});im.castShadow=im.receiveShadow=true;sc.add(im);return im};
cols.forEach((c,x)=>{if(c[H-1]==='#')for(let r=H;r<H+4;r++)nIn.push([x,r])});
mk(nTop,[mSide,mSide,mTop,mSide,mSide,mSide],box);mk(nIn,(L===2?mSide:mSide2),box);
// viền cỏ dày trên mặt khối
const grass=new THREE.BoxGeometry(1.02,.22,4.04);const gm=mat(M.top);mk(nTop.map(([x,r])=>[x,r-.4]),gm,grass);
// bục nổi '='
const plats=[];cols.forEach((c,x)=>c.forEach((ch,r)=>{if(ch==='=')plats.push([x,r])}));
const pg=new THREE.BoxGeometry(1,.5,2.2);mk(plats.map(([x,r])=>[x,r-.25]),[mat('#c98a3e'),mat('#c98a3e'),mat(M.top),mat('#a86e2a'),mat('#c98a3e'),mat('#c98a3e')],pg);
// dung nham
if(M.lava){const lg=new THREE.Mesh(new THREE.PlaneGeometry(cols.length,4),new THREE.MeshStandardMaterial({color:0xff5a1f,emissive:0xff3300,emissiveIntensity:1.2}));lg.rotation.x=-Math.PI/2;lg.position.set(cols.length/2,.6,0);sc.add(lg);
  const pl=new THREE.PointLight(0xff6a00,30,10);pl.position.set(cols.length/2,1.5,2);sc.add(pl)}
/* ---- phông nền: đồi/núi low-poly + mây ---- */
const hills=new THREE.Group();sc.add(hills);
for(let i=0;i<Math.ceil(cols.length/6)+4;i++){const h=3+Math.random()*4;const g=L===1?new THREE.ConeGeometry(3.4,h,5):new THREE.IcosahedronGeometry(3.2,0);const m=new THREE.Mesh(g,mat(i%2?M.hill:M.hill2));
  m.position.set(i*6-6,L===1?H-9+h/2:H-10.5+Math.random(),-9-Math.random()*5);m.scale.y=L===1?1:.8+Math.random()*.6;hills.add(m)}
if(L!==2)for(let i=0;i<Math.ceil(cols.length/9);i++){const c=new THREE.Group();for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.7+Math.random()*.5,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true}));s.position.set(k*.8,Math.random()*.4,0);c.add(s)}c.position.set(i*9+Math.random()*4,H+1.5+Math.random()*2,-7);sc.add(c)}
else{const st=new THREE.BufferGeometry();const p=[];for(let i=0;i<500;i++)p.push(Math.random()*cols.length*1.2-5,H-2+Math.random()*12,-20-Math.random()*10);st.setAttribute('position',new THREE.Float32BufferAttribute(p,3));sc.add(new THREE.Points(st,new THREE.PointsMaterial({color:0xffffff,size:.15})));
  const moon=new THREE.Mesh(new THREE.SphereGeometry(1.6,24,16),new THREE.MeshBasicMaterial({color:0xfff3b0}));moon.position.set(0,H+3,-22);sc.add(moon);S._moon=moon}
/* ---- trang trí 3D ---- */
const tree=(x,y,s)=>{const g=new THREE.Group();if(L===1){const c=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,1.6,7),mat('#5fa84a'));c.position.y=.8;const a=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.7,6),mat('#5fa84a'));a.position.set(.35,.9,0);a.rotation.z=-1;g.add(c,a)}
  else if(L===2){const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,1.4,6),mat('#555'));p.position.y=.7;const f=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,6),new THREE.MeshStandardMaterial({color:0xffa31a,emissive:0xff6a00,emissiveIntensity:2}));f.position.y=1.6;g.add(p,f);const li=new THREE.PointLight(0xffa040,6,5);li.position.y=1.7;g.add(li)}
  else{const tr=new THREE.Mesh(new THREE.CylinderGeometry(.15,.2,.9,6),mat('#8b5a2b'));tr.position.y=.45;const ld=new THREE.Mesh(new THREE.IcosahedronGeometry(.75,0),mat(Math.random()<.5?'#56c271':'#3fae5a'));ld.position.y=1.3;g.add(tr,ld);
    if(Math.random()<.4){const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),mat('#ff6fa5'));f.position.set(.4,1.5,.4);g.add(f)}}
  g.traverse(m=>{if(m.isMesh){m.castShadow=true}});g.scale.setScalar(s);g.position.set(x,y,-1.1-Math.random()*.6);sc.add(g)};
S.map.deco.forEach(d=>tree(d.x/T+.5,H-(H-2),d.s));
/* ---- vật: xu, chìa khoá, gươm, quái, bục di động, lồng ---- */
const gold=new THREE.MeshStandardMaterial({color:0xffc83a,metalness:.25,roughness:.35,emissive:0x8a5a00,emissiveIntensity:.45});
const coinG=new THREE.CylinderGeometry(.3,.3,.08,20).rotateX(Math.PI/2);
function keyMesh(){const g=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(.22,.08,10,20),gold);r.position.x=-.3;const s=new THREE.Mesh(new THREE.BoxGeometry(.6,.1,.1),gold);s.position.x=.15;
  const t1=new THREE.Mesh(new THREE.BoxGeometry(.08,.2,.1),gold);t1.position.set(.35,-.12,0);const t2=t1.clone();t2.position.x=.22;g.add(r,s,t1,t2);g.traverse(m=>m.isMesh&&(m.castShadow=true));return g}
function swordMesh(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.12,.9,.04),new THREE.MeshStandardMaterial({color:0xdfe6ee,metalness:.9,roughness:.15}));b.position.y=.45;
  const gd=new THREE.Mesh(new THREE.BoxGeometry(.45,.08,.1),gold);const hd=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.25,8),mat('#7a4a22'));hd.position.y=-.15;const pm=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),gold);pm.position.y=-.3;
  g.add(b,gd,hd,pm);g.traverse(m=>m.isMesh&&(m.castShadow=true));return g}
const MC=[['#9b5de5','#f15bb5'],['#ff7b00','#ffd000'],['#5e60ce','#80ffdb'],['#06d6a0','#118ab2']];
function monMesh(i){const [c1,c2]=MC[(i+L)%MC.length];const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),new THREE.MeshStandardMaterial({color:c1,roughness:.5}));bd.scale.y=.85;bd.position.y=.38;
  const bl=new THREE.Mesh(new THREE.SphereGeometry(.3,16,10),new THREE.MeshStandardMaterial({color:c2,roughness:.5}));bl.position.set(0,.3,.18);bl.scale.set(1,.7,.6);
  const ew=new THREE.MeshStandardMaterial({color:0xffffff}),ep=new THREE.MeshStandardMaterial({color:0x222222});
  [-.15,.15].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),ew);e.position.set(x,.55,.33);const p=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),ep);p.position.set(x,.55,.44);g.add(e,p)});
  [-.25,.25].forEach(x=>{const h=new THREE.Mesh(new THREE.ConeGeometry(.08,.25,6),mat('#ffd166'));h.position.set(x,.8,0);h.rotation.z=-x*1.5;g.add(h)});
  const ft=mat(c1);[-.2,.2].forEach(x=>{const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),ft);f.position.set(x,.06,.05);f.scale.y=.6;g.add(f)});
  g.add(bd,bl);if(L===2){const w1=new THREE.Mesh(new THREE.ConeGeometry(.2,.5,3),mat(c2));w1.position.set(-.5,.5,0);w1.rotation.z=1.3;const w2=w1.clone();w2.position.x=.5;w2.rotation.z=-1.3;g.add(w1,w2)}
  g.traverse(m=>m.isMesh&&(m.castShadow=true));return g}
const ents=[];let mi=0;
S.map.ent.forEach(e=>{let m=null;const x=e.x/T,y=wy(e.y);
  if(e.t==='coin'){m=new THREE.Mesh(coinG,gold);m.castShadow=true;m.position.set(x+.4,y-.4,0)}
  else if(e.t==='key'){m=keyMesh();m.position.set(x+.5,y-.5,0)}
  else if(e.t==='sword'){m=swordMesh();m.position.set(x+.5,y-.9,0)}
  else if(e.t==='mon'){m=monMesh(mi++);m.position.set(x+.5,y-1,0)}
  else if(e.t==='plat'){m=new THREE.Mesh(new THREE.BoxGeometry(e.w/T,.45,2.2),[mat('#7b8cde'),mat('#7b8cde'),mat('#a5b4fc'),mat('#5c6bc0'),mat('#7b8cde'),mat('#7b8cde')]);m.castShadow=m.receiveShadow=true}
  else if(e.t==='cage'){m=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(2.6,.25,2),mat('#7a4a22'));base.position.y=.12;const top=base.clone();top.position.y=2.5;m.add(base,top);
    const bm=new THREE.MeshStandardMaterial({color:0x777777,metalness:.8,roughness:.3});for(let i=0;i<8;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.4,6),bm);b.position.set(-1.15+i*.33,1.3,.9);m.add(b)}
    let pr;if(SW.chibi3d){pr=SW.chibi3d(THREE,'peach','sad',{stand:true,crown:true});pr.scale.setScalar(1.25);pr.position.set(0,.25,0);pr.traverse(q=>q.isMesh&&(q.castShadow=true))}else{pr=sprite(B3+'1f478.webp',1.7,1.7);pr.position.set(0,1.1,0)}m.add(pr);m.userData.pr=pr;
    const lock=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.2),gold);lock.position.set(0,1.2,1);m.add(lock);m.userData.lock=lock;
    // lâu đài khối
    const cs=new THREE.Group();const wall=new THREE.Mesh(new THREE.BoxGeometry(4,3,1.5),mat(L===2?'#8d93ab':'#f1e3c8'));wall.position.y=1.5;cs.add(wall);
    [-2,2].forEach(x=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,4.4,10),mat(L===2?'#9aa0b8':'#f7ead2'));t.position.set(x,2.2,0);const r=new THREE.Mesh(new THREE.ConeGeometry(.8,1.3,10),mat('#e63946'));r.position.set(x,5,0);cs.add(t,r)});
    const dr=new THREE.Mesh(new THREE.BoxGeometry(1,1.6,.1),mat('#5b3a29'));dr.position.set(0,.8,.76);cs.add(dr);cs.traverse(q=>q.isMesh&&(q.castShadow=q.receiveShadow=true));cs.position.set(4.5,0,-1.8);m.add(cs);
    m.position.set(x+1.5,2,0)}
  if(m){sc.add(m);ents.push({e,m})}});
/* ---- nhân vật (hình giấy kiểu sticker trong thế giới 3D) ---- */
const mk3=f=>{const k=SW.chibi3d(THREE,(SW.st&&SW.st.hero)||'strawberry',f,{stand:true});k.scale.setScalar(1.15);sc.add(k);return k};
const hero=SW.chibi3d?null:sprite(heroSrc,1.62,1.62);if(hero)sc.add(hero);const heroT2=hero&&ctex(heroSad);const heroT1=hero&&hero.material.map;
const hk=SW.chibi3d?[mk3('happy'),mk3('sad')]:null;
const hs=new THREE.Mesh(new THREE.CircleGeometry(.45,20),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.25}));hs.rotation.x=-Math.PI/2;sc.add(hs);
const hsw=swordMesh();hsw.scale.setScalar(.75);sc.add(hsw);
function resize(){const r=canvas.parentElement.getBoundingClientRect();R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
resize();
let cx=null;
function draw(t){const h=S.hero;const hx=(h.x+h.w/2)/T,hy=H-(h.y+h.h)/T;
  cx=cx==null?hx:cx+(hx-cx)*.08;cam.position.set(cx+2.2,H-3.2,13.5);cam.lookAt(cx+2.6,H-5.6,0);
  sun.position.set(cx-6,H+10,10);sun.target.position.set(cx+2,H-6,0);
  hills.position.x=cx*.35;if(S._moon)S._moon.position.x=cx+8;
  const blink=h.inv>0&&Math.floor(t/90)%2;const sq=h.on&&h.vx?1+Math.sin(t/60)*.05:1;
  if(hero){hero.visible=!blink;hero.material.map=h.inv>0?heroT2:heroT1;hero.scale.set(h.face<0?-1:1,sq,1);hero.position.set(hx,hy+.81*sq,.3)}
  else hk.forEach((k,i)=>{k.visible=!blink&&(i===1)===(h.inv>0);k.position.set(hx,hy,.3);k.rotation.y=h.face>0?1.05:-1.05;const run=h.on&&h.vx?Math.sin(t/55)*.8:0;(k.userData.legs||[]).forEach((L,j)=>L.rotation.x=h.on?(j?run:-run):(j?.6:-.3));k.scale.set(1.15,1.15*sq,1.15)});
  let gy=hy;for(let r=Math.floor((h.y+h.h)/T);r<H;r++){const c=Math.floor((h.x+h.w/2)/T);if(cols[c]&&(cols[c][r]==='#'||cols[c][r]==='=')){gy=H-r;break}}
  hs.position.set(hx,gy+.02,.3);hs.scale.setScalar(Math.max(.3,1-(gy<hy?(hy-gy)*.15:0)));
  hsw.visible=S.sword&&!blink;hsw.position.set(hx+h.face*.55,hy+.7,.45);hsw.rotation.z=h.face*-.6;
  ents.forEach(({e,m})=>{m.visible=!e.dead;if(e.dead)return;const bob=Math.sin(t/300+e.x)*.08;
    if(e.t==='coin'){m.rotation.y=t/300}
    else if(e.t==='key'){m.rotation.y=t/500;m.position.y=wy(e.y)-.5+bob;m.traverse(q=>q.material&&(q.material.opacity=1))}
    else if(e.t==='sword'){m.rotation.y=t/400;m.position.y=wy(e.y)-.9+bob}
    else if(e.t==='mon'){m.position.x=e.x/T+.5;m.position.y=wy(e.y)-1+Math.abs(Math.sin(t/160))*.15;m.rotation.y=e.d>0?.6:-.6}
    else if(e.t==='plat'){m.position.set(e.x/T+e.w/T/2,wy(e.y)-.22,0)}
    else if(e.t==='cage'){m.userData.pr.position.y=(SW.chibi3d?.25:1.1)+Math.abs(Math.sin(t/250))*.1;m.userData.lock.visible=S.keyN<S.keyT}});
  R.render(sc,cam)}
function dispose(){R.dispose();sc.traverse(m=>{m.geometry&&m.geometry.dispose()})}
return{draw,resize,dispose}};
