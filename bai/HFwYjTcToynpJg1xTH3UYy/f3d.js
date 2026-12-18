/* Forces 1 + 2 · mô hình 3D (three.js): xe bóng bay + lực ma sát/cản, thuyền buồm (vận tốc = tốc độ + hướng), hai bạn trượt băng đẩy nhau (định luật 3) */
import * as THREE from './three.module.min.js';
const sp=(t)=>{if(window.RP_SPEAK)window.RP_SPEAK(t)};
const fx=k=>{if(window.RP_SFX)window.RP_SFX(k)};

function base(el,camPos,look){
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const W=()=>el.clientWidth||600,H=()=>el.clientHeight||400;r.setSize(W(),H());el.appendChild(r.domElement);
 r.domElement.style.touchAction='none';r.domElement.style.display='block';
 const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(40,W()/H(),.1,200);cam.position.set(...camPos);cam.lookAt(...look);
 scene.add(new THREE.HemisphereLight(0xfff6e0,0xc8a070,1.5));const dl=new THREE.DirectionalLight(0xffffff,1.8);dl.position.set(4,8,6);scene.add(dl);const dl2=new THREE.DirectionalLight(0xffe2c0,.6);dl2.position.set(-5,3,-4);scene.add(dl2);
 const root=new THREE.Group();scene.add(root);
 let drag=null;const dom=r.domElement;
 dom.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};dom.setPointerCapture(e.pointerId)});
 dom.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};root.rotation.y+=dx*.01;root.rotation.x=Math.max(-.35,Math.min(.6,root.rotation.x+dy*.006))});
 dom.addEventListener('pointerup',()=>{drag=null});
 const ro=new ResizeObserver(()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()});ro.observe(el);
 let raf=0;const ticks=[];let last=performance.now();
 const loop=t=>{raf=requestAnimationFrame(loop);if(!document.body.contains(el)){dispose();return}const dt=Math.min(.05,(t-last)/1000);last=t;ticks.forEach(f=>f(dt));r.render(scene,cam)};
 raf=requestAnimationFrame(loop);
 function dispose(){cancelAnimationFrame(raf);ro.disconnect();r.dispose();r.forceContextLoss&&r.forceContextLoss()}
 return {r,scene,cam,root,ticks,dispose}}
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:0},o||{}));
const AR=(c)=>{const a=new THREE.ArrowHelper(new THREE.Vector3(1,0,0),new THREE.Vector3(),1,c,.35,.22);a.line.material.linewidth=3;
 /* thick shaft */const sh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1,10),M(c,{emissive:c,emissiveIntensity:.25}));sh.position.y=.5;a.add(sh);a.userData.sh=sh;a.cone.material=M(c,{emissive:c,emissiveIntensity:.25});return a};
function setA(a,dir,len){if(len<.05){a.visible=false;return}a.visible=true;a.setDirection(dir.clone().normalize());const hl=Math.min(.45,len*.45);a.setLength(len,hl,hl*.6);const sh=a.userData.sh;sh.scale.y=Math.max(.01,len-hl);sh.position.y=(len-hl)/2}
const panel=(el,html)=>{el.innerHTML=`<div class="w3wrap"><div class="w3d"></div><div class="w3side">${html}</div></div>`;return [el.querySelector('.w3d'),el.querySelector('.w3side')]};
const leg=(L)=>`<div class="w3leg">${L.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;

/* ===== 1. balloon car on a track ===== */
function car(host){
 const [el,side]=panel(host,`<div class="row"><button class="btn" data-x="go">🎈 Thổi bóng & thả xe</button><button class="btn ghost" data-x="fr">Ma sát: BẬT</button><button class="btn ghost" data-x="m">Xe: NHẸ</button></div>
 ${leg([['#0b7a3e','thrust: air pushes the car (lực đẩy)'],['#c0281b','friction (ma sát)'],['#e07b00','air resistance (lực cản không khí)'],['#1f5fae','velocity (vận tốc)']])}
 <div class="w3info"><b class="c3s">speed = 0.0 m/s</b><br><span class="c3t">Bấm “Thổi bóng & thả xe”. Kéo chuột/ngón tay để xoay hình.</span></div>`);
 const B=base(el,[0,3.2,8.5],[0,.6,0]);const root=B.root;
 const gr=new THREE.Mesh(new THREE.BoxGeometry(40,.2,4),M(0xb5b5b5));gr.position.y=-.1;root.add(gr);
 const marks=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.9,.02,.12),M(0xffffff));m.position.set(-14+i*2,.01,0);root.add(m);marks.push(m)}
 const flags=[];for(let i=0;i<5;i++){const f=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.4),M(0x562400));p.position.y=.7;const fl=new THREE.Mesh(new THREE.BoxGeometry(.5,.3,.02),M([0xc0281b,0xc8913a,0x044529][i%3]));fl.position.set(.25,1.25,0);f.add(p,fl);f.position.set(-12+i*6,0,-1.7);root.add(f);flags.push(f)}
 const carG=new THREE.Group();root.add(carG);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,2.2,24),M(0xbfe3f5,{transparent:true,opacity:.85,roughness:.1}));body.rotation.z=Math.PI/2;body.position.y=.75;carG.add(body);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,.3,16),M(0x2d6aa0));cap.rotation.z=-Math.PI/2;cap.position.set(1.25,.75,0);carG.add(cap);
 const wheels=[];[[-.75,.45],[.75,.45],[-.75,-.45],[.75,-.45]].forEach(([x,z])=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.1,24),M(0xf4b23a));w.rotation.x=Math.PI/2;w.position.set(x,.32,z*1.25);carG.add(w);wheels.push(w)});
 [-.75,.75].forEach(x=>{const ax=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.3),M(0x8a5a10));ax.rotation.x=Math.PI/2;ax.position.set(x,.32,0);carG.add(ax)});
 const straw=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.7),M(0xc8913a));straw.rotation.z=Math.PI/2;straw.position.set(-1.35,.95,0);carG.add(straw);
 const bal=new THREE.Mesh(new THREE.SphereGeometry(.6,24,18),M(0xe53b3b,{roughness:.3}));bal.position.set(-1.9,1.05,0);carG.add(bal);
 const wt=new THREE.Mesh(new THREE.BoxGeometry(.6,.35,.5),M(0x7a4b14));wt.position.set(.2,1.3,0);wt.visible=false;carG.add(wt);
 const aT=AR(0x0b7a3e),aF=AR(0xc0281b),aD=AR(0xe07b00),aV=AR(0x1f5fae);[aT,aF,aD,aV].forEach(a=>root.add(a));
 const puffs=[];for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),M(0x9fd3ef,{transparent:true,opacity:.7}));p.visible=false;root.add(p);puffs.push(p)}
 let x=0,v=0,t=-1,fr=true,heavy=false,said=2;const T=2.2;
 const sS=side.querySelector('.c3s'),sT=side.querySelector('.c3t');
 side.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;
  if(k==='go'){t=0;said=0;fx('pick');sT.textContent='Bóng xì hơi: khí bị đẩy ra sau → khí đẩy xe về phía trước.';sp('The balloon pushes air backwards, and the air pushes the car forwards.')}
  if(k==='fr'){fr=!fr;b.textContent='Ma sát: '+(fr?'BẬT':'TẮT');fx('tap');sp(fr?'Friction is on.':'No friction and no air resistance. Watch: the car will never stop!')}
  if(k==='m'){heavy=!heavy;wt.visible=heavy;b.textContent='Xe: '+(heavy?'NẶNG':'NHẸ');fx('tap');sp(heavy?'A heavy car needs more force to move.':'A light car.')}});
 B.ticks.push(dt=>{if(t>=0)t+=dt;const m=heavy?2:1;const on=t>=0&&t<T;const thrust=on?3.2*(1-t/T*.5):0;const s=Math.max(.15,1-t/T);const bs=t<0?1:on?s:.15;bal.scale.setScalar(bs);bal.position.x=-1.68-.6*bs;
  const fF=fr&&v>0.01?.9:0,fD=fr?.08*v*v:0;const a=(thrust-fF-fD)/m;v=Math.max(0,v+a*dt);x+=v*dt;
  if(t>=T&&!said){said=1;sT.textContent=fr?'Bóng đã xẹp nhưng xe vẫn chạy tiếp (quán tính)… rồi ma sát và lực cản làm xe chậm lại.':'Không có ma sát, không có lực cản → xe chạy mãi với vận tốc không đổi! (Định luật 1)';
   sp(fr?'The balloon is empty, but the car keeps moving. This is inertia. Then friction and air resistance slow it down.':'No friction, no air resistance: the car keeps moving at the same velocity forever. This is Newton\'s first law.')}
  if(said===1&&fr&&v<.02&&t>T){said=2;sT.textContent='Xe dừng lại vì lực không cân bằng (ma sát + lực cản) tác dụng ngược chiều chuyển động.';sp('The car stops, because friction and air resistance act against the motion.')}
  const off=x%2;marks.forEach((mk,i)=>{mk.position.x=-14+((i*2-off)%28+28)%28});flags.forEach((f,i)=>{f.position.x=-15+((i*6-x)%30+30)%30});
  wheels.forEach(w=>w.rotation.y+=v*dt/.32);
  const L=v=>Math.min(3,v);
  setA(aT,new THREE.Vector3(1,0,0),thrust*.6);aT.position.set(1.4,.75,0);
  setA(aF,new THREE.Vector3(-1,0,0),fF*1.2);aF.position.set(-.5,.05,.9);
  setA(aD,new THREE.Vector3(-1,0,0),fD*1.6);aD.position.set(1.5,1.2,0);
  setA(aV,new THREE.Vector3(1,0,0),L(v*.6));aV.position.set(-.8,2.2,0);
  puffs.forEach((p,i)=>{p.visible=on;if(on){const u=((t*3+i/8)%1);p.position.set(-2.4-u*2,1.05+Math.sin(i)*.2*u,Math.cos(i*2)*.2*u);p.scale.setScalar(1-u*.6)}});
  sS.textContent=`speed = ${v.toFixed(1)} m/s · mass = ${heavy?'heavy':'light'} · friction ${fr?'on':'off'}`});
 return B}

/* ===== 2. sailing boat: velocity = speed + direction ===== */
function boat(host){
 const [el,side]=panel(host,`<div class="row"><button class="btn ghost" data-x="up">⏩ Nhanh hơn</button><button class="btn ghost" data-x="down">⏪ Chậm lại</button><button class="btn ghost" data-x="l">↶ Rẽ trái 45°</button><button class="btn ghost" data-x="r">↷ Rẽ phải 45°</button></div>
 ${leg([['#1f5fae','velocity (vận tốc): chiều mũi tên = hướng, độ dài = tốc độ']])}<div class="w3info"><b class="b3v"></b><br><span class="b3t">Speed chỉ cho biết nhanh hay chậm. Velocity cho biết cả tốc độ VÀ hướng đi.</span></div>`);
 const B=base(el,[0,7,10],[0,0,0]);const root=B.root;
 const sea=new THREE.Mesh(new THREE.CircleGeometry(9,48),M(0x4fa3d6,{roughness:.3}));sea.rotation.x=-Math.PI/2;root.add(sea);
 const buoys=[];for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),M(i%2?0xc0281b:0xffffff));b.userData.p=new THREE.Vector2((i*7.3)%14-7,(i*4.1)%14-7);root.add(b);buoys.push(b)}
 /* compass letters */
 const mkT=(t,x,z)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#562400';g.font='bold 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,32,34);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.position.set(x,.6,z);s.scale.setScalar(.9);root.add(s)};
 mkT('N',0,-8.4);mkT('S',0,8.4);mkT('E',8.4,0);mkT('W',-8.4,0);
 const bt=new THREE.Group();root.add(bt);
 const hull=new THREE.Mesh(new THREE.BoxGeometry(2.4,.45,.9),M(0x8a4b20));hull.position.y=.2;bt.add(hull);
 const bow=new THREE.Mesh(new THREE.ConeGeometry(.45,.8,4),M(0x8a4b20));bow.rotation.z=-Math.PI/2;bow.rotation.x=Math.PI/4;bow.position.set(1.55,.2,0);bow.scale.set(1,1,1);bt.add(bow);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.4),M(0x4d2a10));mast.position.set(.1,1.6,0);bt.add(mast);
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute([.15,.5,0, .15,2.7,0, 1.2,.5,0, .05,.5,0, .05,2.4,0, -.9,.5,0],3));sg.computeVertexNormals();
 const sail=new THREE.Mesh(sg,new THREE.MeshStandardMaterial({color:0xffffff,side:THREE.DoubleSide}));bt.add(sail);
 const aV=AR(0x1f5fae);root.add(aV);
 let h=-45,spd=20,px=0,pz=0;const DIR=['E','NE','N','NW','W','SW','S','SE'];
 const vT=side.querySelector('.b3v');
 const say=()=>{const d=DIR[Math.round(((h%360)+360)%360/45)%8];vT.textContent=`velocity = ${spd} km/h ${d}`;return d};
 const full={E:'east',NE:'north-east',N:'north',NW:'north-west',W:'west',SW:'south-west',S:'south',SE:'south-east'};
 side.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;if(k==='up')spd=Math.min(40,spd+10);if(k==='down')spd=Math.max(0,spd-10);if(k==='l')h+=45;if(k==='r')h-=45;fx('pick');const d=say();
  sp(k==='up'||k==='down'?`The speed changes to ${spd} kilometres per hour. The velocity changes too.`:`Same speed, new direction: ${full[d]}. The velocity has changed!`)});
 say();
 B.ticks.push(dt=>{const a=h*Math.PI/180;const dx=Math.cos(a),dz=-Math.sin(a);bt.rotation.y=a;px+=dx*spd*dt*.06;pz+=dz*spd*dt*.06;
  buoys.forEach(b=>{let x=((b.userData.p.x-px)%14+21)%14-7,z=((b.userData.p.y-pz)%14+21)%14-7;b.position.set(x,.1+Math.sin(performance.now()/500+x)*.05,z)});
  bt.position.y=Math.sin(performance.now()/400)*.05;setA(aV,new THREE.Vector3(dx,0,dz),spd/40*3.4);aV.position.set(dx*1.9,.9,dz*1.9)});
 return B}

/* ===== 3. two skaters push each other ===== */
function skate(host){
 const [el,side]=panel(host,`<div class="row"><button class="btn" data-x="go">🤲 Đẩy nhau!</button><button class="btn ghost" data-x="reset">↺ Về chỗ cũ</button></div>
 <p><b>Khối lượng bạn áo đỏ:</b> <button class="chip" data-m="30">30 kg</button><button class="chip" data-m="60">60 kg</button><button class="chip" data-m="90">90 kg</button> · bạn áo xanh: 60 kg</p>
 ${leg([['#c0281b','action: blue pushes red (lực tác dụng)'],['#1f6fc4','reaction: red pushes blue (phản lực)'],['#c8913a','velocity (vận tốc)']])}<div class="w3info s3t">Bấm “Đẩy nhau!” – hai lực luôn bằng nhau, ngược chiều.</div>`);
 const B=base(el,[0,3.4,8.5],[0,1,0]);const root=B.root;
 const ice=new THREE.Mesh(new THREE.BoxGeometry(18,.15,6),M(0xdff3fb,{roughness:.1}));ice.position.y=-.08;root.add(ice);
 const mk=(col,s)=>{const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.CylinderGeometry(.32*s,.38*s,1.1*s,16),M(col));bd.position.y=1.15*s;const hd=new THREE.Mesh(new THREE.SphereGeometry(.26*s,16,12),M(0xf2c29b));hd.position.y=1.95*s;
  const lg=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.12*s,.65*s),M(0x2a3b5c));lg.position.set(0,.35*s,.14*s);const lg2=lg.clone();lg2.position.z=-.14*s;const bl=new THREE.Mesh(new THREE.BoxGeometry(.6*s,.04,.08),M(0x999999));bl.position.set(0,.02,.14*s);const bl2=bl.clone();bl2.position.z=-.14*s;
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(.08*s,.08*s,.7*s),M(0xf2c29b));arm.rotation.z=Math.PI/2;arm.position.set(.38*s,1.45*s,.22*s);const arm2=arm.clone();arm2.position.z=-.25*s;g.add(bd,hd,lg,lg2,bl,bl2,arm,arm2);g.userData.arms=[arm,arm2];return g};
 const A=mk(0x1f5fae,1),Bk=mk(0xc0281b,1);root.add(A,Bk);
 const aAct=AR(0xc0281b),aRea=AR(0x1f6fc4),vA=AR(0xc8913a),vB=AR(0xc8913a);[aAct,aRea,vA,vB].forEach(a=>root.add(a));
 let mB=60,xa=-.75,xb=.75,va=0,vb=0,tp=-1;const sT=side.querySelector('.s3t');
 const setM=m=>{mB=m;const s=Math.cbrt(m/60);Bk.scale.setScalar(s);side.querySelectorAll('[data-m]').forEach(c=>c.classList.toggle('on',+c.dataset.m===m))};setM(60);
 const reset=()=>{xa=-.75;xb=.75;va=vb=0;tp=-1};
 side.addEventListener('click',e=>{const c=e.target.closest('[data-m]');if(c){setM(+c.dataset.m);reset();fx('tap');return}const b=e.target.closest('[data-x]');if(!b)return;reset();if(b.dataset.x==='go'){tp=0;fx('pick')}});
 B.ticks.push(dt=>{if(tp>=0){tp+=dt;if(tp<.45){const F=1;/* equal impulse */va-=F/60*dt*110;vb+=F/mB*dt*110}
   if(tp>.45&&tp-dt<=.45){const r=(vb/(-va));sT.innerHTML=`Lực đẩy bằng nhau. Bạn đỏ ${mB} kg, bạn xanh 60 kg → ${mB<60?'bạn đỏ nhẹ hơn nên trượt nhanh hơn':mB>60?'bạn đỏ nặng hơn nên trượt chậm hơn':'nặng bằng nhau nên trượt nhanh như nhau'} (vận tốc ${r.toFixed(1)} lần).`;
    sp(mB<60?'Equal forces. The lighter skater moves away faster.':mB>60?'Equal forces. The heavier skater moves away more slowly.':'Equal forces and equal masses, so they move at the same speed.')}}
  va*=Math.pow(.6,dt);vb*=Math.pow(.6,dt);xa=Math.max(-4.6,xa+va*dt);xb=Math.min(4.6,xb+vb*dt);if(xa<=-4.6)va=0;if(xb>=4.6)vb=0;A.position.x=xa;Bk.position.x=xb;A.rotation.y=0;Bk.rotation.y=Math.PI;
  const push=tp>=0&&tp<.8;setA(aAct,new THREE.Vector3(1,0,0),push?1.4:0);aAct.position.set(xb+.1,2.7,0);setA(aRea,new THREE.Vector3(-1,0,0),push?1.4:0);aRea.position.set(xa-.1,2.4,0);
  setA(vA,new THREE.Vector3(-1,0,0),Math.min(3,Math.abs(va)*1.6));vA.position.set(xa,.4,1.2);setA(vB,new THREE.Vector3(1,0,0),Math.min(3,Math.abs(vb)*1.6));vB.position.set(xb,.4,1.2)});
 return B}

window.P3F={car,boat,skate};
window.F3SAY=["A heavy car needs more force to move.", "Equal forces and equal masses, so they move at the same speed.", "Equal forces. The heavier skater moves away more slowly.", "Equal forces. The lighter skater moves away faster.", "Friction is on.", "No friction and no air resistance. Watch: the car will never stop!", "No friction, no air resistance: the car keeps moving at the same velocity forever. This is Newton's first law.", "The balloon is empty, but the car keeps moving. This is inertia. Then friction and air resistance slow it down.", "The balloon pushes air backwards, and the air pushes the car forwards.", "The car stops, because friction and air resistance act against the motion.", "A light car.", "Same speed, new direction: east. The velocity has changed!", "Same speed, new direction: north-east. The velocity has changed!", "Same speed, new direction: north. The velocity has changed!", "Same speed, new direction: north-west. The velocity has changed!", "Same speed, new direction: west. The velocity has changed!", "Same speed, new direction: south-west. The velocity has changed!", "Same speed, new direction: south. The velocity has changed!", "Same speed, new direction: south-east. The velocity has changed!", "The speed changes to 0 kilometres per hour. The velocity changes too.", "The speed changes to 10 kilometres per hour. The velocity changes too.", "The speed changes to 20 kilometres per hour. The velocity changes too.", "The speed changes to 30 kilometres per hour. The velocity changes too.", "The speed changes to 40 kilometres per hour. The velocity changes too."];
document.dispatchEvent(new Event('p3f:ready'));
