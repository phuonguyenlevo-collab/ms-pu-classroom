/* Introduction to Reproduction · mô hình 3D (three.js): hoa xoay được + tế bào phân đôi / nảy chồi */
import * as THREE from './three.module.min.js';

function base(el,camPos,look){
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const W=()=>el.clientWidth||600,H=()=>el.clientHeight||400;r.setSize(W(),H());el.appendChild(r.domElement);
 r.domElement.style.touchAction='none';r.domElement.style.display='block';
 const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(38,W()/H(),.1,100);cam.position.set(...camPos);cam.lookAt(...look);
 scene.add(new THREE.HemisphereLight(0xfff6e0,0xf0c8a0,1.6));const fl=new THREE.DirectionalLight(0xffffff,1.1);cam.add(fl);fl.position.set(0,1,1);scene.add(cam);const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(3,6,5);scene.add(dl);
 const dl2=new THREE.DirectionalLight(0xffe2c0,.6);dl2.position.set(-4,2,-3);scene.add(dl2);const dl3=new THREE.DirectionalLight(0xffffff,.9);dl3.position.set(0,-3,6);scene.add(dl3);
 const root=new THREE.Group();scene.add(root);
 /* drag to rotate */
 let drag=null,moved=0,auto=true,idle=0;
 const dom=r.domElement;
 dom.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0;dom.setPointerCapture(e.pointerId)});
 dom.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);drag={x:e.clientX,y:e.clientY};
  root.rotation.y+=dx*.01;root.rotation.x=Math.max(-.6,Math.min(.8,root.rotation.x+dy*.008));idle=0});
 const ups=[];dom.addEventListener('pointerup',e=>{const was=drag;drag=null;if(was&&moved<6)ups.forEach(f=>f(e))});
 const ro=new ResizeObserver(()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()});ro.observe(el);
 let raf=0;const ticks=[];let last=performance.now();
 const loop=t=>{raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;idle+=dt;if(auto&&!drag&&idle>1.5)root.rotation.y+=dt*.35;ticks.forEach(f=>f(dt));r.render(scene,cam)};
 raf=requestAnimationFrame(loop);
 return {r,scene,cam,root,dom,ups,ticks,setAuto:v=>{auto=v},getAuto:()=>auto,
  dispose(){cancelAnimationFrame(raf);ro.disconnect();r.dispose();r.forceContextLoss&&r.forceContextLoss();el.innerHTML=''}}}

const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:0},o||{}));
function between(a,b,rad,mat){const d=new THREE.Vector3().subVectors(b,a);const g=new THREE.CylinderGeometry(rad*.8,rad,d.length(),12);const m=new THREE.Mesh(g,mat);
 m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return m}

/* ---------------- flower ---------------- */
function flower(el){
 const B=base(el,[0,1.6,6.2],[0,.7,0]);const {root}=B;root.position.y=-.2;
 const parts={};const add=(n,m)=>{m.userData.part=n;(parts[n]=parts[n]||[]).push(m);return m};
 const stem=add('stem',new THREE.Mesh(new THREE.CylinderGeometry(.08,.11,2.4,16),M(0x3d8b46)));stem.position.y=-1.25;root.add(stem);
 const lf=add('stem',new THREE.Mesh(new THREE.SphereGeometry(1,20,12),M(0x4f9d57,{side:THREE.DoubleSide})));lf.scale.set(.28,.04,.7);lf.position.set(.45,-1.4,0);lf.rotation.set(0,Math.PI/2,.5);root.add(lf);
 const rec=add('receptacle',new THREE.Mesh(new THREE.SphereGeometry(.36,24,16),M(0x5aa860)));rec.scale.set(1,.55,1);root.add(rec);
 for(let i=0;i<5;i++){const p=new THREE.Group();p.rotation.y=i/5*Math.PI*2;const s=add('sepal',new THREE.Mesh(new THREE.SphereGeometry(1,20,12),M(0x3f8f48,{side:THREE.DoubleSide})));
  s.scale.set(.26,.04,.62);s.position.set(0,-.12,.62);s.rotation.x=.45;p.add(s);root.add(p)}
 const petM=[];
 for(let i=0;i<5;i++){const p=new THREE.Group();p.rotation.y=(i+.5)/5*Math.PI*2;const mat=M(0xf7906e,{side:THREE.DoubleSide,transparent:true,opacity:1,emissive:0x5a1a00,emissiveIntensity:.25});petM.push(mat);
  const s=add('petal',new THREE.Mesh(new THREE.SphereGeometry(1,28,16),mat));s.scale.set(.5,.05,1.05);s.position.set(0,.5,.95);s.rotation.x=-.62;p.add(s);
  const tip=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),M(0xffc58a,{side:THREE.DoubleSide,transparent:true}));tip.scale.set(.3,.052,.45);tip.position.set(0,.95,1.55);tip.rotation.x=-.62;add('petal',tip);petM.push(tip.material);p.add(tip);root.add(p)}
 const ovM=M(0xbfe6b4,{transparent:true,opacity:.55,depthWrite:false});
 const ov=add('ovary',new THREE.Mesh(new THREE.SphereGeometry(.34,28,20),ovM));ov.scale.set(1,1.25,1);ov.position.y=.38;root.add(ov);
 const ovules=[];[[0,.3,0],[.13,.38,.05],[-.12,.4,-.06],[.04,.5,-.12],[-.05,.24,.12]].forEach(([x,y,z])=>{const o=add('ovule',new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),M(0xfff3c4,{emissive:0x553300,emissiveIntensity:0})));o.position.set(x,y,z);o.scale.set(1,1.2,1);ovules.push(o);root.add(o)});
 const sty=add('style',new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,1.05,14),M(0x8fd18b)));sty.position.y=1.1;root.add(sty);
 const stg=add('stigma',new THREE.Mesh(new THREE.SphereGeometry(.16,20,14),M(0x5fae4e)));stg.scale.set(1.35,.6,1.35);stg.position.y=1.66;root.add(stg);
 const anthers=[];
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3;const b0=new THREE.Vector3(Math.cos(a)*.3,.15,Math.sin(a)*.3),t=new THREE.Vector3(Math.cos(a)*.78,1.3,Math.sin(a)*.78);
  root.add(add('filament',between(b0,t,.025,M(0xe7c25a))));
  const an=add('anther',new THREE.Mesh(new THREE.CapsuleGeometry(.07,.17,6,12),M(0xd89a2b)));an.position.copy(t).add(new THREE.Vector3(Math.cos(a)*.04,.1,Math.sin(a)*.04));
  an.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),t.clone().sub(b0).normalize());root.add(an);anthers.push(an);
  for(let k=0;k<3;k++){const pg=add('anther',new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),M(0xf2c230)));pg.position.copy(an.position).add(new THREE.Vector3((Math.random()-.5)*.2,.12+Math.random()*.1,(Math.random()-.5)*.2));root.add(pg)}}
 /* floating label */
 const tag=document.createElement('div');tag.className='p3tag';el.style.position='relative';el.appendChild(tag);tag.style.display='none';
 let sel=null;const GROUP={stamen:['anther','filament'],pistil:['stigma','style','ovary','ovule'],carpel:['stigma','style','ovary','ovule']};
 function highlight(n,label){sel=n;const on=new Set(GROUP[n]||[n]);
  Object.entries(parts).forEach(([k,ms])=>ms.forEach(m=>{const mt=m.material;if(!mt.emissive)return;if(!mt.userData.e0){mt.userData.e0=mt.emissive.getHex();mt.userData.i0=mt.emissiveIntensity}
   if(on.has(k)){mt.emissive.setHex(0xffb000);mt.emissiveIntensity=.55}else{mt.emissive.setHex(mt.userData.e0);mt.emissiveIntensity=mt.userData.i0}}));
  if(n&&parts[(GROUP[n]||[n])[0]]){tag.textContent=label||n;tag.style.display='block';tag.dataset.p=(GROUP[n]||[n])[0]}else tag.style.display='none'}
 const v=new THREE.Vector3();
 B.ticks.push(()=>{if(tag.style.display==='none')return;const m=parts[tag.dataset.p][0];m.getWorldPosition(v);v.project(B.cam);tag.style.left=((v.x+1)/2*el.clientWidth)+'px';tag.style.top=((1-v.y)/2*el.clientHeight)+'px'});
 const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
 B.ups.push(e=>{const rc=B.dom.getBoundingClientRect();mp.set((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1);ray.setFromCamera(mp,B.cam);
  const hit=ray.intersectObjects(root.children,true).find(h=>h.object.userData.part);if(hit)el.dispatchEvent(new CustomEvent('p3d:part',{detail:{part:hit.object.userData.part}}))});
 let see=false;const seeThrough=()=>{see=!see;petM.forEach(m=>{m.opacity=see?.18:1;m.depthWrite=!see});return see};
 /* pollination → pollen tube → fertilisation */
 let anim=null;const grain=new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),M(0xffd000,{emissive:0xffa000,emissiveIntensity:.8}));grain.visible=false;root.add(grain);
 let tube=null;
 function pollinate(cb){if(anim)return;if(tube){root.remove(tube);tube=null}ovules.forEach(o=>{o.material.emissiveIntensity=0});
  const a0=anthers[0].position.clone(),s0=stg.position.clone().add(new THREE.Vector3(0,.09,0)),o0=ovules[0].position.clone();grain.visible=true;anim={t:0};cb&&cb(0)}
 B.ticks.push(dt=>{if(!anim)return;anim.t+=dt;const t=anim.t;const a0=anthers[0].position,s0=stg.position.clone().add(new THREE.Vector3(0,.09,0)),o0=ovules[0].position;
  if(t<2){const k=t/2;grain.position.lerpVectors(a0,s0,k);grain.position.y+=Math.sin(k*Math.PI)*1.2;if(t>1.95)el.dispatchEvent(new CustomEvent('p3d:step',{detail:1}))}
  else if(t<4){const k=(t-2)/2;if(tube)root.remove(tube);const end=s0.clone().lerp(o0,k);if(k>.01){tube=between(s0,end,.018,M(0xffd000,{emissive:0xff9000,emissiveIntensity:.6}));root.add(tube)}grain.position.copy(s0);
   if(!anim.s2){anim.s2=1;el.dispatchEvent(new CustomEvent('p3d:step',{detail:2}))}}
  else if(t<6){ovules[0].material.emissive.setHex(0xff3000);ovules[0].material.emissiveIntensity=.5+.5*Math.sin(t*10);if(!anim.s3){anim.s3=1;el.dispatchEvent(new CustomEvent('p3d:step',{detail:3}))}}
  else{anim=null;grain.visible=false;ovules[0].material.emissiveIntensity=.35}});
 return {dispose:B.dispose,highlight,seeThrough,pollinate,setAuto:B.setAuto,getAuto:B.getAuto}}

/* ---------------- cell: fission / budding ---------------- */
function cell(el,mode){
 const B=base(el,[0,.6,6],[0,0,0]);const {root}=B;
 const fis=mode==='fission';
 const cm=M(fis?0x9fd8a8:0xf2cf73,{transparent:true,opacity:.6,depthWrite:false,roughness:.3});
 const nm=M(fis?0x8f0500:0xd7263d,{roughness:.4});
 const A=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),cm),Bc=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),cm);root.add(A,Bc);
 const n1=new THREE.Mesh(new THREE.SphereGeometry(.26,24,16),nm),n2=n1.clone();root.add(n1,n2);
 /* little organelles for texture */
 const dots=[];for(let i=0;i<14;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(fis?0x2f7a3a:0xb98a1e));d.userData.p=new THREE.Vector3((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2);dots.push(d);root.add(d)}
 let T=0;const dir=new THREE.Vector3(.6,.8,0).normalize();
 function set(t){T=t;
  if(fis){const nd=Math.min(1,t/.3)*.42;const d=t<.3?0:t<.75?(t-.3)/.45*.85:.85+(t-.75)/.25*.55;const r=t<.3?1:t<.75?1-(t-.3)/.45*.2:.8;
   A.position.set(-d,0,0);Bc.position.set(d,0,0);A.scale.setScalar(r);Bc.scale.setScalar(r);A.scale.x=Bc.scale.x=r*(t<.3?1+t*.4:1.12);
   n1.position.set(-Math.max(nd,d),0,0);n2.position.set(Math.max(nd,d),0,0);n2.visible=t>.05;
   dots.forEach((o,i)=>{o.position.copy(o.userData.p).multiplyScalar(r*.8);o.position.x+=(i%2?d:-d)})}
  else{const rb=Math.min(1,t/.55)*.55;const dist=t<.75?1+rb*.6:1+.33+(t-.75)/.25*.9;A.position.set(0,0,0);A.scale.setScalar(1);Bc.scale.setScalar(Math.max(.01,rb));Bc.position.copy(dir).multiplyScalar(dist);
   n1.position.set(0,-.05,0);const k=t<.4?0:Math.min(1,(t-.4)/.3);n2.visible=t>.4;n2.position.copy(dir).multiplyScalar(k*dist);n2.scale.setScalar(t<.7?.8:.6);
   dots.forEach((o,i)=>{o.position.copy(o.userData.p).multiplyScalar(i%4?.75:rb*.9);if(!(i%4))o.position.add(Bc.position)})}}
 set(0);let play=false;
 B.ticks.push(dt=>{if(!play)return;let t=T+dt/7;if(t>=1){t=1;play=false;el.dispatchEvent(new CustomEvent('p3d:done'))}set(t);el.dispatchEvent(new CustomEvent('p3d:t',{detail:t}))});
 return {dispose:B.dispose,set,play(){if(T>=1)set(0);play=true},pause(){play=false},get t(){return T}}}

window.P3D={flower,cell};
document.dispatchEvent(new Event('p3d:ready'));
