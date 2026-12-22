/* Phòng 3D thật làm nền cho game (three.js, MIT): sàn, tường, đèn, đổ bóng + đồ vật 3D đặt khớp đúng vị trí các ô HTML của game.
   SW.room3d(host,{kind:'resto'|'market',anchors:[{sel,type}]}) → {relayout(), dispose()}
   - host: khung chứa (được đặt isolation:isolate), canvas 3D nằm dưới mọi nội dung HTML.
   - Máy không chạy được WebGL thì lặng lẽ bỏ qua (game vẫn chơi bình thường như bản cũ). */
(function(){
const SW=window.SW;let TP=null;
SW.three=()=>TP||(TP=import(new URL(((SW.cfg&&SW.cfg.base)||'')+'three.module.min.js',location.href).href));
const css=`.r3d-host{isolation:isolate;position:relative}.r3d{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;display:block}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
SW.room3d=function(host,o){let dead=false;const api={relayout(){},render(){},dispose(){dead=true}};
  SW.three().then(THREE=>{if(dead||!host.isConnected)return;try{const b=build(THREE,host,o);api.relayout=b.relayout;api.render=b.render;api.dispose=()=>{dead=true;b.dispose()}}catch(e){console.warn('3D off',e)}}).catch(e=>console.warn('3D off',e));
  return api};
function build(THREE,host,o){
  const K=o.kind;host.classList.add('r3d-host');const cv=document.createElement('canvas');cv.className='r3d';host.prepend(cv);
  const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:false});R.setPixelRatio(Math.min(2,devicePixelRatio));
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
  const sc=new THREE.Scene();sc.background=new THREE.Color(K==='resto'?'#f7dcb4':'#e7f3ff');
  const cam=new THREE.PerspectiveCamera(K==='resto'?42:30,1,.1,200);
  if(K==='resto'){cam.position.set(0,6.2,12);cam.lookAt(0,.4,-1.5)}else{cam.position.set(0,3.4,17);cam.lookAt(0,2.6,0)}
  sc.add(new THREE.HemisphereLight(0xffffff,0x9a7a5a,2.2));
  const sun=new THREE.DirectionalLight(0xfff1dc,2.6);sun.position.set(-5,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-16,right:16,top:14,bottom:-10,near:1,far:50});sun.shadow.bias=-.0005;sc.add(sun);
  const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});
  const tx=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  const root=new THREE.Group();sc.add(root);const props=new THREE.Group();sc.add(props);
  const shadowAll=g=>g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
  /* ---------- sàn + tường ---------- */
  let floor,wall;
  if(K==='resto'){
    const ft=tx(512,512,(g,w,h)=>{for(let r=0;r<8;r++){const off=(r%2)*128;for(let i=-1;i<3;i++){const x=i*256+off;g.fillStyle=['#d9a066','#cf9456','#e2ad75','#c88a4c'][(r+i+4)%4];g.fillRect(x,r*64,256,64);g.strokeStyle='rgba(90,50,20,.45)';g.lineWidth=3;g.strokeRect(x,r*64,256,64);
      g.strokeStyle='rgba(120,70,30,.18)';g.lineWidth=1.5;for(let k=0;k<4;k++){g.beginPath();g.moveTo(x+10,r*64+12+k*12);g.bezierCurveTo(x+90,r*64+6+k*12,x+160,r*64+20+k*12,x+246,r*64+10+k*12);g.stroke()}}}});
    ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(8,6);
    floor=new THREE.Mesh(new THREE.PlaneGeometry(40,30),new THREE.MeshStandardMaterial({map:ft,roughness:.55}));
    const wt=tx(512,256,(g,w,h)=>{g.fillStyle='#fff1dc';g.fillRect(0,0,w,h);g.fillStyle='#ffe2bd';for(let x=0;x<w;x+=32)g.fillRect(x,0,14,h*.86);g.fillStyle='#b0643a';g.fillRect(0,h*.86,w,h);g.fillStyle='#8f4e2c';for(let x=0;x<w;x+=64)g.fillRect(x,h*.86,4,h);g.fillStyle='#fff';g.fillRect(0,h*.85,w,6)});
    wt.wrapS=THREE.RepeatWrapping;wt.repeat.set(6,1);
    wall=new THREE.Mesh(new THREE.PlaneGeometry(40,9),new THREE.MeshStandardMaterial({map:wt,roughness:.9}));wall.position.set(0,4.5,-7);
  }else{
    const ft=tx(256,256,(g,w,h)=>{for(let r=0;r<4;r++)for(let c=0;c<4;c++){g.fillStyle=(r+c)%2?'#f4f6f8':'#dfe7ef';g.fillRect(c*64,r*64,64,64)}g.strokeStyle='rgba(0,0,0,.08)';g.lineWidth=2;for(let i=0;i<=256;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.moveTo(0,i);g.lineTo(256,i);g.stroke()}});
    ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(12,8);
    floor=new THREE.Mesh(new THREE.PlaneGeometry(60,30),new THREE.MeshStandardMaterial({map:ft,roughness:.35,metalness:.05}));
    const wt=tx(512,256,(g,w,h)=>{g.fillStyle='#d8efff';g.fillRect(0,0,w,h);g.fillStyle='#bfe3ff';g.fillRect(0,h*.72,w,h);g.fillStyle='#ff6b6b';g.fillRect(0,h*.7,w,8);g.fillStyle='#fff';for(let x=0;x<w;x+=48){g.globalAlpha=.35;g.fillRect(x,10,26,40);g.globalAlpha=1}});
    wt.wrapS=THREE.RepeatWrapping;wt.repeat.set(5,1);
    wall=new THREE.Mesh(new THREE.PlaneGeometry(60,14),new THREE.MeshStandardMaterial({map:wt,roughness:.9}));wall.position.set(0,7,-5);
  }
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;wall.receiveShadow=true;root.add(floor,wall);
  /* ---------- đồ vật 3D ---------- */
  const wood=M('#a8693a'),wood2=M('#7d4a26'),white=M('#ffffff'),cloth=M('#ff8f8f'),metal=new THREE.MeshStandardMaterial({color:'#c9d1d9',metalness:.7,roughness:.3});
  const P={
    table(w){w*=.72;const g=new THREE.Group();const r=w/2,h=w*.42;
      const top=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w*.05,40),white);top.position.y=h;
      const cl=new THREE.Mesh(new THREE.CylinderGeometry(r*1.02,r*1.08,w*.12,40,1,true),cloth);cl.position.y=h-w*.06;
      const leg=new THREE.Mesh(new THREE.CylinderGeometry(w*.04,w*.05,h,12),wood2);leg.position.y=h/2;const base=new THREE.Mesh(new THREE.CylinderGeometry(w*.2,w*.22,w*.04,24),wood2);base.position.y=w*.02;
      g.add(top,cl,leg,base);const c=P.chair(w*.55);c.position.set(0,0,-r*1.55);g.add(c);
      g.userData.h=h;return g},
    chair(w){const g=new THREE.Group();const sh=w*.9;const seat=new THREE.Mesh(new THREE.BoxGeometry(w,w*.12,w),wood);seat.position.y=sh;
      const back=new THREE.Mesh(new THREE.BoxGeometry(w,w*1.1,w*.12),wood);back.position.set(0,sh+w*.6,-w*.45);g.add(seat,back);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(w*.1,sh,w*.1),wood2);l.position.set(a*w*.42,sh/2,b*w*.42);g.add(l)});
      const cu=new THREE.Mesh(new THREE.BoxGeometry(w*.9,w*.1,w*.9),M('#ffd166'));cu.position.y=sh+w*.1;g.add(cu);return g},
    kitchen(w,hh){const g=new THREE.Group();const d=w*.35;
      const ct=new THREE.Mesh(new THREE.BoxGeometry(w,hh*.42,d),M('#f1f3f5'));ct.position.set(0,hh*.21,-d/2);const top=new THREE.Mesh(new THREE.BoxGeometry(w*1.02,hh*.03,d*1.05),M('#495057'));top.position.set(0,hh*.43,-d/2);
      g.add(ct,top);for(let i=0;i<3;i++){const dr=new THREE.Mesh(new THREE.BoxGeometry(w*.3,hh*.3,.02),M('#dee2e6'));dr.position.set((i-1)*w*.33,hh*.21,.01);const hd=new THREE.Mesh(new THREE.BoxGeometry(w*.12,hh*.015,.04),metal);hd.position.set((i-1)*w*.33,hh*.33,.04);g.add(dr,hd)}
      [-.25,.2].forEach((x,i)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(w*.11,w*.1,hh*.09,24),i?M('#e03131'):metal);p.position.set(x*w,hh*.49,-d*.5);g.add(p)});
      const hood=new THREE.Mesh(new THREE.CylinderGeometry(w*.12,w*.3,hh*.12,4),metal);hood.rotation.y=Math.PI/4;hood.position.set(0,hh*.88,-d*.6);g.add(hood);
      const shelf=new THREE.Mesh(new THREE.BoxGeometry(w*.9,hh*.025,d*.4),wood);shelf.position.set(0,hh*.7,-d*.85);g.add(shelf);
      ['#ffd43b','#69db7c','#4dabf7','#ff8787'].forEach((c,i)=>{const j=new THREE.Mesh(new THREE.CylinderGeometry(w*.04,w*.04,hh*.08,12),M(c));j.position.set((i-1.5)*w*.18,hh*.75,-d*.85);g.add(j)});
      return g},
    rack(w,hh){const g=new THREE.Group();const d=w*.45;const fr=M('#8d5b34'),sh=M('#c08552'),bk=M('#f8f0e3');
      const back=new THREE.Mesh(new THREE.BoxGeometry(w,hh,w*.04),bk);back.position.set(0,hh/2,-d);g.add(back);
      [-1,1].forEach(s=>{const side=new THREE.Mesh(new THREE.BoxGeometry(w*.05,hh*1.04,d),fr);side.position.set(s*w/2,hh*.52,-d/2);g.add(side)});
      for(let i=1;i<=3;i++){const y=hh*i/3;const b=new THREE.Mesh(new THREE.BoxGeometry(w,hh*.04,d),sh);b.position.set(0,y-hh*.02,-d/2);g.add(b);
        const lip=new THREE.Mesh(new THREE.BoxGeometry(w,hh*.035,w*.03),M(['#ff6b6b','#ffd43b','#51cf66'][i-1]));lip.position.set(0,y-hh*.03,0);g.add(lip)}
      const base=new THREE.Mesh(new THREE.BoxGeometry(w*1.02,hh*.06,d*1.05),fr);base.position.set(0,hh*.03,-d/2);g.add(base);return g},
    counter(w,hh){const g=new THREE.Group();const d=w*.5;
      const body=new THREE.Mesh(new THREE.BoxGeometry(w,hh*.75,d),M('#dee2e6'));body.position.set(0,hh*.375,-d/2);const front=new THREE.Mesh(new THREE.BoxGeometry(w*.98,hh*.5,.03),M('#2b8a3e'));front.position.set(0,hh*.33,.01);
      const belt=new THREE.Mesh(new THREE.BoxGeometry(w*.95,hh*.04,d*.7),M('#343a40'));belt.position.set(0,hh*.77,-d/2);
      const reg=new THREE.Group();const rb=new THREE.Mesh(new THREE.BoxGeometry(w*.3,hh*.22,d*.45),M('#495057'));rb.position.y=hh*.11;const scr=new THREE.Mesh(new THREE.BoxGeometry(w*.26,hh*.2,.03),new THREE.MeshStandardMaterial({color:'#74c0fc',emissive:'#1c7ed6',emissiveIntensity:.6}));scr.position.set(0,hh*.32,0);scr.rotation.x=-.3;reg.add(rb,scr);reg.position.set(w*.28,hh*.77,-d*.4);
      g.add(body,front,belt,reg);return g}};
  /* ---------- đặt đồ vật theo vị trí ô HTML ---------- */
  const ray=new THREE.Raycaster(),v2=new THREE.Vector2(),pl=new THREE.Plane(),hit=new THREE.Vector3();
  const at=(x,y,W,Hh,plane)=>{v2.set(x/W*2-1,-(y/Hh)*2+1);ray.setFromCamera(v2,cam);return ray.ray.intersectPlane(plane,hit)?hit.clone():null};
  let floorY=0;const TX={};const texOf=src=>{if(TX[src])return TX[src];const cv2=document.createElement('canvas');cv2.width=cv2.height=256;const t=new THREE.CanvasTexture(cv2);t.colorSpace=THREE.SRGBColorSpace;
    const im=new Image();im.onload=()=>{const k=Math.min(256/(im.naturalWidth||256),256/(im.naturalHeight||256)),w=(im.naturalWidth||256)*k,h=(im.naturalHeight||256)*k;cv2.getContext('2d').drawImage(im,(256-w)/2,256-h,w,h);t.needsUpdate=true;render()};im.src=src;return TX[src]=t};
  function relayout(){const hr=host.getBoundingClientRect();const W=hr.width,Hh=hr.height;if(!W||!Hh)return;R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix();cam.updateMatrixWorld();
    props.clear();floorY=0;
    (o.anchors||[]).forEach(a=>host.querySelectorAll(a.sel).forEach(el=>{if(el.offsetParent===null)return;const r=el.getBoundingClientRect();const x0=r.left-hr.left,x1=r.right-hr.left,y0=r.top-hr.top,y1=r.bottom-hr.top;
      if(a.type==='table'){let w=1.6;for(let k=0;k<2;k++){pl.set(new THREE.Vector3(0,1,0),-w*.42);const L=at(x0,(y0+y1)/2,W,Hh,pl),Rr=at(x1,(y0+y1)/2,W,Hh,pl);if(!L||!Rr)return;w=L.distanceTo(Rr)*1.05}
        pl.set(new THREE.Vector3(0,1,0),-w*.42);const c=at((x0+x1)/2,(y0+y1)/2,W,Hh,pl);if(!c)return;const g=P.table(w);g.position.set(c.x,0,c.z);props.add(g);
        const cu=a.who&&el.closest(a.who[0])&&el.closest(a.who[0]).querySelector(a.who[1]);
        if(cu&&cu.getAttribute('src')&&cu.style.visibility!=='hidden'){const tw=w*.62;
          if(cu.dataset.who&&SW.chibi3d){const k=SW.chibi3d(THREE,cu.dataset.who,cu.dataset.face);k.scale.setScalar(tw*.95);k.userData.head.rotation.x=-.28;k.position.set(c.x,g.userData.h*.48,c.z-tw*.55);k.traverse(q=>{if(q.isMesh)q.castShadow=true});props.add(k)}
          else{const sh=tw*1.25;const sp=new THREE.Mesh(new THREE.PlaneGeometry(sh,sh),new THREE.MeshBasicMaterial({map:texOf(cu.src),transparent:true,alphaTest:.15}));sp.scale.y=1.12;sp.position.set(c.x,g.userData.h*.4+sh*.56,c.z-tw*.5);props.add(sp)}}}
      else{let z=a.z!=null?a.z:0;if(a.ground){pl.set(new THREE.Vector3(0,1,0),0);const q=at((x0+x1)/2,y1,W,Hh,pl);if(q)z=q.z}pl.set(new THREE.Vector3(0,0,1),-z);const tl=at(x0,y0,W,Hh,pl),br=at(x1,y1,W,Hh,pl);if(!tl||!br)return;const w=br.x-tl.x,h=tl.y-br.y;
        const g=P[a.type](w,a.hw?w*a.hw:h*(a.k||1));g.position.set((tl.x+br.x)/2,a.hw?0:br.y,z);props.add(g);if(a.floor)floorY=Math.min(floorY,br.y)}}));
    floor.position.y=floorY;shadowAll(props);render()}
  function render(){R.render(sc,cam)}
  const ro=new ResizeObserver(()=>relayout());ro.observe(host);
  const tm=[setTimeout(relayout,60),setTimeout(relayout,500)];
  // ô HTML xê dịch (thêm hàng, đổi chữ…) mà khung không đổi cỡ → kiểm tra mỗi 0,5s, có lệch thì đặt lại
  let sig='';const sigOf=()=>(o.anchors||[]).map(a=>[...host.querySelectorAll(a.sel)].map(e=>{const r=e.getBoundingClientRect();const q=a.who&&e.closest(a.who[0])&&e.closest(a.who[0]).querySelector(a.who[1]);return (r.left|0)+','+(r.top|0)+','+(r.width|0)+(q?q.getAttribute('src')+q.style.visibility:'')}).join(';')).join('|');
  const iv=setInterval(()=>{if(!host.isConnected){clearInterval(iv);return}const s2=sigOf();if(s2!==sig){sig=s2;relayout()}},500);
  /* chỉ vẽ lại khi cần; đèn treo đung đưa nhẹ ở nhà hàng */
  if(K==='resto'){for(let i=-2;i<=2;i++){const g=new THREE.Group();const cord=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,3,6),M('#333'));cord.position.y=1.5;
      const sh=new THREE.Mesh(new THREE.ConeGeometry(.55,.5,24,1,true),new THREE.MeshStandardMaterial({color:'#ffb347',side:THREE.DoubleSide,roughness:.5}));const bulb=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),new THREE.MeshStandardMaterial({color:'#fff7d6',emissive:'#ffd27a',emissiveIntensity:2}));bulb.position.y=-.2;
      g.add(cord,sh,bulb);g.position.set(i*3.6,6.4,-4.5);root.add(g)}
    // cửa sổ + chậu cây trên tường
    [-9,-3,3,9].forEach(x=>{const fr=new THREE.Mesh(new THREE.BoxGeometry(3,2.2,.15),M('#8f4e2c'));fr.position.set(x,2.6,-6.9);const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.8),new THREE.MeshStandardMaterial({color:'#bde0fe',emissive:'#8ecae6',emissiveIntensity:.5}));gl.position.set(x,2.6,-6.8);root.add(fr,gl)});
    [-10,10].forEach(x=>{const pot=new THREE.Mesh(new THREE.CylinderGeometry(.5,.38,.8,16),M('#e76f51'));pot.position.set(x,.4,-6);const bush=new THREE.Mesh(new THREE.IcosahedronGeometry(.9,1),M('#52b788'));bush.position.set(x,1.4,-6);root.add(pot,bush)})}
  else{if(o.deco){const cols=['#ff6b6b','#ffd43b','#51cf66','#4dabf7','#cc5de8','#ff922b','#f783ac'];let n=0;
      for(let i=-3;i<=3;i++){const w=3.2,hh=3.6;const r=P.rack(w,hh);r.position.set(i*3.7,0,-3.2);root.add(r);
        for(let t=0;t<3;t++)for(let k=0;k<5;k++){const c=cols[(n++)%cols.length];const box=(n%3)?new THREE.Mesh(new THREE.BoxGeometry(.42,.7,.35),M(c)):new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.6,14),M(c));
          box.position.set(i*3.7-1.2+k*.6,t*hh/3+(n%3?.35:.3)+.05,-3.2-.7);root.add(box)}}
      const ct=P.counter(5,2.4);ct.position.set(0,0,2.5);root.add(ct)}
    const sign=new THREE.Mesh(new THREE.BoxGeometry(10,.9,.2),M('#e63946'));sign.position.set(0,9.6,-4.8);root.add(sign);
    for(let i=-3;i<=3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(2.2,.08,.5),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#fff',emissiveIntensity:1}));l.position.set(i*4,11,-1);root.add(l)}}
  shadowAll(root);floor.castShadow=false;wall.castShadow=false;
  /* người đi lại (bồi bàn, người mua hàng…): nhân vật 3D bám theo ô HTML, chỉ vẽ lại khi có người di chuyển */
  let wraf=0;const WK=[];
  if(o.walker&&SW.chibi3d){[].concat(o.walker).forEach(w=>{const el0=host.querySelector(w.sel);if(!el0)return;const k=SW.chibi3d(THREE,w.who(),'happy',Object.assign({stand:true},w.opt||{}));k.userData.head.rotation.x=w.tilt!=null?w.tilt:-.2;k.visible=false;sc.add(k);
      (w.hide?el0.querySelectorAll(w.hide):[el0]).forEach(e=>e.style.opacity='0');WK.push({w,k,last:''})});
    const wtick=t=>{if(!host.isConnected)return;const hr=host.getBoundingClientRect();let dirty=false;
      WK.forEach(q=>{const {w,k}=q;const el=host.querySelector(w.sel);if(!el)return;const r=el.getBoundingClientRect();const key=(r.left|0)+','+(r.top|0)+','+(hr.width|0)+','+(hr.height|0);const moving=key!==q.last;
        if(!(moving||k.userData.mv>0||Math.abs(k.rotation.y-(w.face||0))>.02))return;
        let p;if(w.z!=null){pl.set(new THREE.Vector3(0,1,0),-floorY);p=at(r.left-hr.left+r.width*(w.ax||.5),r.bottom-hr.top-2,hr.width,hr.height,pl);if(p)pl.set(new THREE.Vector3(0,0,1),-p.z)}else{pl.set(new THREE.Vector3(0,1,0),0);p=at(r.left-hr.left+r.width/2,r.bottom-hr.top-r.height*.08,hr.width,hr.height,pl)}
        if(!p)return;if(k.visible&&moving){const dx=p.x-k.position.x,dz=p.z-k.position.z;if(Math.abs(dx)+Math.abs(dz)>.01)k.rotation.y=Math.atan2(dx,dz)}
        k.visible=true;k.position.copy(p);if(w.z==null)k.position.y=0;else k.position.y=floorY;
        let scl=w.scale?w.scale(r,hr):1.35;if(w.fit&&w.z!=null){const p2=at(r.left-hr.left+r.width*(w.ax||.5),r.top-hr.top,hr.width,hr.height,pl);if(p2)scl=Math.max(.3,(p2.y-p.y)/1.75)}k.scale.setScalar(scl);k.userData.mv=moving?12:k.userData.mv-1;const sw=moving?Math.sin(t/70)*.6:0;(k.userData.legs||[]).forEach((L,i)=>L.rotation.x=i?sw:-sw);
        if(!moving&&k.userData.mv<=0)k.rotation.y=(w.face||0)+(k.rotation.y-(w.face||0))*.8;q.last=key;dirty=true});
      if(dirty)render();wraf=requestAnimationFrame(wtick)};wraf=requestAnimationFrame(wtick)}
  return{relayout,render,dispose(){ro.disconnect();clearInterval(iv);cancelAnimationFrame(wraf);tm.forEach(clearTimeout);R.dispose();cv.remove();host.classList.remove('r3d-host')}}}
})();
