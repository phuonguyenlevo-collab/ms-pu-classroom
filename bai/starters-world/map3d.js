/* Bản đồ Road Map 3D thật (three.js, MIT): đồng cỏ, đường đất nổi, cây/thông/bụi/đá/nấm/hoa, ao nước, đổ bóng.
   Toạ độ khớp đúng bản đồ cũ (1600×900) nên ghim, bảng tên, nhân vật (HTML) vẫn nằm đúng chỗ.
   SW.map3d(wrap,{P:[[x,y]...], STP:[[x,y]...]}) – máy không chạy được WebGL thì giữ bản vẽ phẳng. */
(function(){
const SW=window.SW;
SW.map3d=function(wrap,o){if(!SW.three)return;let dead=false;const api={dispose(){dead=true}};
  SW.three().then(T=>{if(dead||!wrap.isConnected)return;try{const b=build(T,wrap,o);api.dispose=()=>{dead=true;b.dispose()}}catch(e){console.warn('map 3D off',e)}}).catch(e=>console.warn('map 3D off',e));return api};
function build(T,wrap,o){
  const cv=document.createElement('canvas');cv.id='map3d';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none';
  const svg=wrap.querySelector('#mapsvg');(svg||wrap.firstChild).after(cv);
  const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
  const sc=new T.Scene();sc.background=new T.Color('#9bd667');
  const EL=52*Math.PI/180;const cam=new T.OrthographicCamera(-800,800,450,-450,1,8000);
  const tgt=new T.Vector3(800,0,0);cam.position.set(800,Math.sin(EL)*3000,Math.cos(EL)*3000);cam.up.set(0,1,0);cam.lookAt(tgt);cam.updateMatrixWorld();
  sc.add(new T.HemisphereLight(0xffffff,0x5f8f3a,2.1));const sun=new T.DirectionalLight(0xfff2d8,2.7);sun.position.set(300,1400,700);sun.target.position.set(800,0,0);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);
  Object.assign(sun.shadow.camera,{left:-1300,right:1300,top:1100,bottom:-1100,near:10,far:4000});sun.shadow.bias=-.0004;sc.add(sun,sun.target);
  // điểm trên bản đồ (px,py) → điểm trên mặt đất 3D
  const ray=new T.Raycaster(),v=new T.Vector2(),pl=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3();
  const G=(x,y)=>{v.set(x/1600*2-1,-(y/900*2-1));ray.setFromCamera(v,cam);ray.ray.intersectPlane(pl,hit);return hit.clone()};
  const g0=G(0,0),g1=G(1600,900);const zS=(g1.z-g0.z)/900; // hệ số kéo dãn trục z
  let seed=11;const Rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const M=(c,f)=>new T.MeshStandardMaterial({color:c,roughness:.8,flatShading:f!==false});
  const add=(m,p)=>{if(p)m.position.copy(p);m.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}});sc.add(m);return m};
  // cỏ: kết cấu loang
  const gc=document.createElement('canvas');gc.width=1024;gc.height=576;const g=gc.getContext('2d');g.fillStyle='#9bd667';g.fillRect(0,0,1024,576);
  for(let i=0;i<70;i++){g.fillStyle=Rn()<.5?'rgba(168,222,118,.6)':'rgba(140,204,90,.55)';g.beginPath();g.ellipse(Rn()*1024,Rn()*576,40+Rn()*80,20+Rn()*40,0,0,7);g.fill()}
  for(let i=0;i<2600;i++){g.fillStyle=Rn()<.5?'#86c757':'#b2e389';g.fillRect(Rn()*1024,Rn()*576,2,5)}
  const gt=new T.CanvasTexture(gc);gt.colorSpace=T.SRGBColorSpace;
  const gw=g1.x-g0.x+800,gd=(g1.z-g0.z)+800;const ground=new T.Mesh(new T.PlaneGeometry(gw,gd),new T.MeshStandardMaterial({map:gt,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.set(800,0,(g0.z+g1.z)/2);ground.receiveShadow=true;sc.add(ground);
  // đường đất nổi (dải băng theo đường cong)
  const P=o.P.map(p=>G(p[0],p[1]));
  const ribbon=(w,y,col,rough)=>{const pos=[],idx=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];const dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;const nx=-dz/L*w/2,nz=dx/L*w/2*zS;
      pos.push(P[i].x+nx,y,P[i].z+nz,P[i].x-nx,y,P[i].z-nz);if(i)idx.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:rough||1,side:T.DoubleSide}));m.receiveShadow=true;sc.add(m);return m};
  ribbon(128,.5,'#7db34f');ribbon(110,1.5,'#c99a5b');ribbon(96,3,'#e8c78c');ribbon(48,3.6,'#f1d8a6');
  // sỏi đá trên đường
  const peb=new T.DodecahedronGeometry(1,0);for(let k=0;k<o.P.length;k+=3){const [x,y]=o.P[k];const p=G(x+(Rn()-.5)*76,y+(Rn()-.5)*76);const r=4+Rn()*8;const m=new T.Mesh(peb,M(Rn()<.75?'#d9b276':'#cfc8bd'));m.scale.set(r,r*.45,r*.7);p.y=4;add(m,p)}
  // ao nước
  const pc=G(1020,760);const pond=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshStandardMaterial({color:'#5cc8f0',roughness:.15,metalness:.1}));pond.rotation.x=-Math.PI/2;pond.scale.set(120,52*zS,1);pond.position.set(pc.x,2,pc.z);sc.add(pond);
  const rim=new T.Mesh(new T.TorusGeometry(1,.06,8,48),M('#b9a98c'));rim.rotation.x=-Math.PI/2;rim.scale.set(122,54*zS,140);rim.position.set(pc.x,3,pc.z);add(rim);
  [[-40,-6,18],[34,10,15]].forEach(([dx,dy,r])=>{const lp=new T.Mesh(new T.CircleGeometry(r,16),M('#52b788'));lp.rotation.x=-Math.PI/2;const p=G(1020+dx,760+dy);lp.position.set(p.x,3,p.z);sc.add(lp)});
  // đồ trang trí 3D, đặt theo đúng luật né đường / bảng tên như bản cũ
  const near=(x,y,r)=>o.P.some(p=>(p[0]-x)**2+(p[1]-y)**2<r*r);
  const busy=(x,y)=>near(x,y,95)||o.STP.some(p=>Math.abs(p[0]-x)<150&&Math.abs(p[1]-y)<70)||(x<430&&y<170)||(x>1450&&y<190);
  const items=[];const put=(n,fn,r)=>{let t=0,k=0;while(k<n&&t<1500){t++;const x=30+Rn()*1540,y=40+Rn()*830;if(busy(x,y))continue;if(Math.abs(x-1020)<150&&Math.abs(y-760)<70)continue;if(items.some(p=>Math.abs(p[0]-x)<r&&Math.abs(p[1]-y)<r*.8))continue;items.push([x,y]);fn(G(x,y));k++}};
  const leaf=['#5cb85c','#6cc566','#4fae4f'];
  const tree=(p,s)=>{const gr=new T.Group();const tr=new T.Mesh(new T.CylinderGeometry(7,9,40,7),M('#a86b3c'));tr.position.y=20;gr.add(tr);
    [[0,62,0,30],[-20,48,4,22],[20,48,-4,22],[4,74,-6,18]].forEach(([x,y,z,r])=>{const b=new T.Mesh(new T.IcosahedronGeometry(r,1),M(leaf[(Rn()*3)|0]));b.position.set(x,y,z);gr.add(b)});
    for(let i=0;i<3;i++){const a=new T.Mesh(new T.SphereGeometry(4,8,6),M('#ff6b6b',false));const th=Rn()*6;a.position.set(Math.cos(th)*24,50+Rn()*20,Math.sin(th)*24+8);gr.add(a)}
    gr.scale.setScalar(s);gr.rotation.y=Rn()*6;add(gr,p)};
  const pine=(p,s)=>{const gr=new T.Group();const tr=new T.Mesh(new T.CylinderGeometry(6,7,22,6),M('#a86b3c'));tr.position.y=11;gr.add(tr);
    [[30,34,30],[24,30,52],[16,26,70]].forEach(([r,h,y])=>{const c=new T.Mesh(new T.ConeGeometry(r,h,7),M('#3f9a58'));c.position.y=y;gr.add(c)});gr.scale.setScalar(s);add(gr,p)};
  const bush=(p,s)=>{const gr=new T.Group();[[-14,10,0,14],[14,10,0,14],[0,16,0,18]].forEach(([x,y,z,r])=>{const b=new T.Mesh(new T.IcosahedronGeometry(r,1),M('#64bd54'));b.position.set(x,y,z);gr.add(b)});gr.scale.setScalar(s);add(gr,p)};
  const rock=(p,s)=>{const m=new T.Mesh(new T.DodecahedronGeometry(20,0),M('#cdc7bc'));m.scale.set(1.2*s,.7*s,s);m.position.copy(p);m.position.y=8*s;m.rotation.y=Rn()*6;add(m)};
  const mush=p=>{const gr=new T.Group();const st=new T.Mesh(new T.CylinderGeometry(4,5,12,8),M('#fff4e0'));st.position.y=6;const cap=new T.Mesh(new T.SphereGeometry(12,14,8,0,Math.PI*2,0,Math.PI/2),M('#ff6b5a',false));cap.position.y=11;gr.add(st,cap);
    [[-5,18,4],[5,16,6],[0,20,-3]].forEach(([x,y,z])=>{const d=new T.Mesh(new T.SphereGeometry(2.2,6,4),M('#ffffff'));d.position.set(x,y-4,z+3);gr.add(d)});add(gr,p)};
  const FC=['#ffffff','#ff9ec0','#ffd84d','#c9a8ff','#ff8a7a'];const fGeo=new T.SphereGeometry(4,6,4);
  const flower=p=>{const c=FC[(Rn()*5)|0];const gr=new T.Group();for(let a=0;a<5;a++){const pt=new T.Mesh(fGeo,M(c,false));pt.position.set(Math.cos(a*1.256)*6,3,Math.sin(a*1.256)*6);pt.scale.y=.5;gr.add(pt)}const ce=new T.Mesh(fGeo,M('#ffd84d',false));ce.position.y=4;ce.scale.setScalar(.8);gr.add(ce);gr.position.copy(p);sc.add(gr)};
  put(16,p=>tree(p,.9+Rn()*.4),80);put(18,p=>pine(p,.8+Rn()*.4),60);put(16,p=>bush(p,.7+Rn()*.4),55);put(12,p=>rock(p,.6+Rn()*.5),40);put(14,mush,30);put(60,flower,22);
  // cờ ở các trạm (cột gỗ nhỏ dưới ghim để ghim như cắm xuống đất)
  o.STP.forEach(([x,y])=>{const p=G(x,y);const s=new T.Mesh(new T.CylinderGeometry(14,16,4,18),M('#bf935a'));p.y=4;add(s,p)});
  // nhân vật trên bản đồ: chibi 3D đi theo ô #walker
  let wk=null,wl='',raf=0,heroId='';const mkW=()=>{if(wk)sc.remove(wk);heroId=(SW.st&&SW.st.hero)||'strawberry';wk=SW.chibi3d(T,heroId,'happy',{stand:true});wk.scale.setScalar(80);wk.userData.head.rotation.x=-.2;wk.traverse(q=>q.isMesh&&(q.castShadow=true));sc.add(wk)};
  if(SW.chibi3d)mkW();
  const wt=t=>{if(!wrap.isConnected)return;const el=wrap.querySelector('#walker');if(wk&&el){el.style.opacity='0';const r=el.getBoundingClientRect(),wr=wrap.getBoundingClientRect();const key=(r.left|0)+','+(r.top|0)+','+(wr.width|0);
      if(((SW.st&&SW.st.hero)||'strawberry')!==heroId){mkW();wl=''}
      if(key!==wl||wk.userData.mv>0){const mv=key!==wl;const x=(r.left+r.width/2-wr.left)/wr.width*1600,y=(r.bottom-wr.top-r.height*.06)/wr.height*900;const p=G(x,y);
        if(mv&&wk.userData.px!=null){const dx=p.x-wk.position.x,dz=p.z-wk.position.z;if(Math.abs(dx)+Math.abs(dz)>.5)wk.rotation.y=Math.atan2(dx,dz)}wk.position.set(p.x,4,p.z);wk.userData.px=1;
        wk.userData.mv=mv?14:wk.userData.mv-1;const sw=mv?Math.sin(t/70)*.6:0;(wk.userData.legs||[]).forEach((L,i)=>L.rotation.x=i?sw:-sw);if(!mv)wk.rotation.y*=.75;wl=key;R.render(sc,cam)}}
    raf=requestAnimationFrame(wt)};
  const fit=()=>{const r=wrap.getBoundingClientRect();if(!r.width)return;R.setSize(r.width,r.height,false);R.render(sc,cam)};fit();raf=requestAnimationFrame(wt);
  const ro=new ResizeObserver(fit);ro.observe(wrap);if(svg)svg.style.visibility='hidden';
  return{dispose(){ro.disconnect();cancelAnimationFrame(raf);R.dispose();cv.remove();if(svg)svg.style.visibility=''}}}
})();
