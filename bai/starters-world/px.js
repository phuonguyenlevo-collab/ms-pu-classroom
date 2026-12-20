/* =========================================================================
   PX – bộ vẽ pixel art cho Thế giới game Starters
   · PX.chibi(o)      : nhân vật chibi tự vẽ (đầu to, thân nhỏ, viền đậm)
   · PX.load(code)    : biến hình Twemoji thành hình pixel (lưới nhỏ + viền đen)
   · <img data-px="1f34e"> tự đổi thành hình pixel (MutationObserver)
   ========================================================================= */
(function(){
const OUT='#241c33';
const PX=window.PX={};
const own=new Set(['1f335','1f50d','1f912','1fa79','1faa8','1f332','1f333','1f33b','1f344','1fab5','2601','1f3c6','1f4cd','1fa99','2764','1f511','1f6d2','1f4b5','1f37d','1f9fa','1f33f','1f338','1f3f0','1f409','1f48e','2b50','1f4dc','1f3ea','1f6aa','1f9ed','1f5fa','26f0','1f4b0','1f9fe','1f478','1f3c3','1f575','1f404','1fa7a','1f68c','1f457','1f354','1fab4','1f343','1f490','1f3d5','1f30b','1f3de','1f309','1f573','1f47e','1f525','1fa75','1f4a8','26a1','1f6a9','1f392','1f9c3','1f469-200d-1f373','1f373','1f374','1f6ce','1f964','1f3f7','1f4b2']);
const B=(window.SW_CFG&&window.SW_CFG.base)||''; /* bài Movers chạy từ thư mục khác → đường dẫn tới starters-world/ */
PX.src=c=>c.includes('/')?c:own.has(c)?B+'img/'+c+'.svg':'../starters-gr/img/'+c+'.svg';
const cache=new Map();
function hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
/* lưới màu → canvas phóng to (nét pixel sắc) */
function toURL(g,W,H,s){const c=document.createElement('canvas');c.width=W*s;c.height=H*s;const x=c.getContext('2d');
  for(let y=0;y<H;y++)for(let i=0;i<W;i++){const v=g[y*W+i];if(!v)continue;x.fillStyle=v;x.fillRect(i*s,y*s,s,s)}return c.toDataURL()}
function outline(g,W,H,col){const o=g.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y*W+x])continue;
  const n=(x>0&&g[y*W+x-1])||(x<W-1&&g[y*W+x+1])||(y>0&&g[(y-1)*W+x])||(y<H-1&&g[(y+1)*W+x]);if(n)o[y*W+x]=col}return o}
function shade(g,W,H,k){const o=g.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=g[y*W+x];if(!v||v===OUT)continue;
  const below=y<H-1?g[(y+1)*W+x]:null;const right=x<W-1?g[y*W+x+1]:null;if(!below||below===OUT||(!right||right===OUT)&&y>H*.3){const [r,gg,b]=hex(v);o[y*W+x]=`rgb(${r*k|0},${gg*k|0},${b*k|0})`}}return o}

/* ---------- hình Twemoji → pixel ---------- */
PX.load=function(code,n){n=n||22;const key=code+'@'+n;if(cache.has(key))return cache.get(key);
  const p=new Promise(res=>{const im=new Image();im.onload=()=>{try{const W=n+2,c=document.createElement('canvas');c.width=W;c.height=W;const x=c.getContext('2d');
      x.imageSmoothingEnabled=true;x.drawImage(im,1,1,n,n);const d=x.getImageData(0,0,W,W).data;const g=new Array(W*W).fill(null);
      for(let i=0;i<W*W;i++){if(d[i*4+3]<120)continue;const q=v=>Math.min(255,Math.round(v/24)*24);g[i]=`rgb(${q(d[i*4])},${q(d[i*4+1])},${q(d[i*4+2])})`}
      let o=outline(g,W,W,OUT);o=shade(o,W,W,.86);res({url:toURL(o,W,W,8),grid:o,W})}catch(e){res({url:im.src,grid:null,W:0})}};
    im.onerror=()=>res({url:'',grid:null,W:0});im.src=PX.src(code)});
  cache.set(key,p);return p};
/* vẽ thẳng 1 hình pixel lên canvas bản đồ (mỗi ô = 1 pixel) */
PX.stamp=async function(ctx,code,n,x0,y0){const r=await PX.load(code,n);if(!r.grid)return;const W=r.W;
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){const v=r.grid[y*W+x];if(v){ctx.fillStyle=v;ctx.fillRect(x0+x,y0+y,1,1)}}};
PX.pic=function(code,cls){if(window.KW)return PX.stk(code,cls);if(!code)return'';code=String(code);let k=1;const m=code.match(/\*(\d)$/);if(m){k=+m[1];code=code.replace(/\*\d$/,'')}
  const parts=code.split('+');let h='';for(let i=0;i<k;i++)parts.forEach(c=>{h+=`<img class="px ${cls||''}" data-px="${c}" alt="">`});
  return parts.length>1||k>1?`<span class="pxg">${h}</span>`:h};
function hydrate(root){if(window.KW){(root.querySelectorAll?root:document).querySelectorAll('img[data-px]:not([data-ok])').forEach(im=>{im.dataset.ok=1;im.classList.add('stk');im.src=PX.src(im.dataset.px)});return}(root.querySelectorAll?root:document).querySelectorAll('img[data-px]:not([data-ok])').forEach(im=>{im.dataset.ok=1;
  PX.load(im.dataset.px).then(r=>{if(r.url)im.src=r.url})})}
PX.hydrate=hydrate;
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches&&n.matches('img[data-px]'))hydrate(n.parentNode||document);else if(n.querySelector&&n.querySelector('img[data-px]'))hydrate(n)})}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>hydrate(document));

/* ---------- nhân vật chibi tự vẽ ----------
   o = {skin, shirt, pants, hat:'cap|chef|straw|santa|safari|bow|crown|beanie|mushroom|flower|frog|bee|none',
        hatC, hair:'#màu'|null, hs:'bob|short|pig|long', ears:'cat|bunny|bear', earC, face:'ok|happy|angry|sad|wow',
        extra:'apron|scarf|backpack|tie|cape', exC, hold:'tray|cart|map|none'} */
const ccache=new Map();
PX.chibi=function(o){o=Object.assign({skin:'#ffffff',shirt:'#5aa7ff',pants:'#ffffff',hat:'none',face:'ok'},o||{});
  const key=JSON.stringify(o);if(ccache.has(key))return ccache.get(key);
  const W=26,H=34,g=new Array(W*H).fill(null);
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)g[y*W+x]=c};
  const rect=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,c)};
  const ell=(cx,cy,rx,ry,c,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1&&(!f||f(x,y)))set(x,y,c)}};
  const tri=(ax,ay,bx,by,cx,cy,c)=>{const mnx=Math.min(ax,bx,cx),mxx=Math.max(ax,bx,cx),mny=Math.min(ay,by,cy),mxy=Math.max(ay,by,cy);
    const s=(x1,y1,x2,y2,x3,y3)=>(x1-x3)*(y2-y3)-(x2-x3)*(y1-y3);for(let y=mny;y<=mxy;y++)for(let x=mnx;x<=mxx;x++){const d1=s(x+.5,y+.5,ax,ay,bx,by),d2=s(x+.5,y+.5,bx,by,cx,cy),d3=s(x+.5,y+.5,cx,cy,ax,ay);
      if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))set(x,y,c)}};
  const CX=13,CY=15,RX=9.6,RY=8.6;
  // tai / hoa sau đầu
  if(o.ears==='cat'){tri(4,4,10,8,4,11,o.earC||o.skin);tri(22,4,16,8,22,11,o.earC||o.skin);tri(5,6,8,8,5,9,'#f6a5b7');tri(21,6,18,8,21,9,'#f6a5b7')}
  if(o.ears==='bunny'){ell(8,4,2,5,o.earC||o.skin);ell(18,4,2,5,o.earC||o.skin);ell(8,4,.8,3.5,'#f6a5b7');ell(18,4,.8,3.5,'#f6a5b7')}
  if(o.ears==='bear'){ell(5,8,3,3,o.earC||o.skin);ell(21,8,3,3,o.earC||o.skin);ell(5,8,1.4,1.4,'#c98b5a');ell(21,8,1.4,1.4,'#c98b5a')}
  if(o.hat==='flower'){for(let a=0;a<12;a++){const t=a/12*Math.PI*2;ell(CX+Math.cos(t)*10.5,CY+Math.sin(t)*9.6,2.6,2.6,a%2?'#ffd21f':'#ffbf00')}}
  if(o.hair&&o.hs==='long'){rect(3,13,6,25,o.hair);rect(20,13,23,25,o.hair)}
  if(o.hair&&o.hs==='pig'){ell(3,17,2.5,3.5,o.hair);ell(23,17,2.5,3.5,o.hair)}
  // thân
  rect(8,23,18,28,o.shirt);rect(6,24,7,26,o.shirt);rect(19,24,20,26,o.shirt);set(6,27,o.skin);set(20,27,o.skin);
  rect(9,29,11,31,o.pants);rect(15,29,17,31,o.pants);
  if(o.extra==='apron'){rect(10,24,16,30,'#ffffff');rect(12,26,14,27,o.exC||'#ff6b6b')}
  if(o.extra==='tie'){rect(12,23,14,24,o.exC||'#e63946');rect(13,25,13,27,o.exC||'#e63946')}
  if(o.extra==='scarf'){rect(7,22,19,23,o.exC||'#e63946');rect(16,24,17,26,o.exC||'#e63946')}
  if(o.extra==='backpack'){rect(3,22,6,28,o.exC||'#b5651d');rect(4,23,5,24,'#e8b04a')}
  if(o.extra==='cape'){tri(6,22,20,22,13,32,o.exC||'#e63946');rect(8,23,18,28,o.shirt)}
  if(o.extra==='bee'){rect(8,25,18,25,'#2b2b2b');rect(8,27,18,27,'#2b2b2b')}
  // đầu
  ell(CX,CY,RX,RY,o.skin);
  if(o.hat==='bee'){ell(CX,CY,RX,RY,'#2b2b2b',(x,y)=>y===8||y===9);}
  // tóc
  if(o.hair){ell(CX,CY,RX,RY,o.hair,(x,y)=>y<=10||(y<=12&&(x<=6||x>=20))||(o.hs!=='short'&&y<=19&&(x<=4||x>=22)));
    if(o.hs!=='short'){set(9,11,o.hair);set(10,11,o.hair);set(16,11,o.hair);set(17,11,o.hair)}}
  // mũ
  const hc=o.hatC;
  if(o.hat==='cap'){ell(CX,CY,RX+.3,RY+.3,hc||'#e63946',(x,y)=>y<=10);rect(4,10,22,11,hc?hc:'#e63946');rect(13,6,13,6,'#ffffff');rect(12,7,14,7,'#ffffff');set(13,8,'#ffffff')}
  if(o.hat==='beanie'){ell(CX,CY,RX+.4,RY+.4,hc||'#7b5cff',(x,y)=>y<=10);rect(4,10,22,11,'#ffffff');ell(CX,4.5,2.2,2.2,'#ffffff')}
  if(o.hat==='chef'){ell(8,5,4,3.2,'#ffffff');ell(13,3.6,4.4,3.4,'#ffffff');ell(18,5,4,3.2,'#ffffff');rect(5,6,21,9,'#ffffff');rect(5,9,21,9,'#e6e6ee')}
  if(o.hat==='straw'){ell(CX,9,12.4,2.4,hc||'#f2c14e');ell(CX,6,6.6,4.6,hc||'#f2c14e',(x,y)=>y<=9);rect(7,8,19,8,'#e63946')}
  if(o.hat==='safari'){ell(CX,9,12,2.2,hc||'#c8a165');ell(CX,6,6.8,4.8,hc||'#c8a165',(x,y)=>y<=9);rect(7,8,19,8,'#6b4226')}
  if(o.hat==='santa'){tri(4,9,22,9,21,0,'#e63946');rect(3,8,23,10,'#ffffff');ell(21,1,1.8,1.8,'#ffffff')}
  if(o.hat==='crown'){rect(7,5,19,8,'#ffcc33');tri(7,5,9,1,11,5,'#ffcc33');tri(11,5,13,0,15,5,'#ffcc33');tri(15,5,17,1,19,5,'#ffcc33');set(13,6,'#e63946');set(9,6,'#3fa7ff');set(17,6,'#3fa7ff')}
  if(o.hat==='bow'){tri(13,7,18,4,18,10,hc||'#ff6fae');tri(13,7,8,4,8,10,hc||'#ff6fae');ell(13,7,1.2,1.2,'#ffffff')}
  if(o.hat==='mushroom'){ell(CX,10,12,7,hc||'#e63946',(x,y)=>y<=11);ell(8,7,1.8,1.5,'#ffffff');ell(16,5,2,1.6,'#ffffff');ell(20,9,1.3,1.2,'#ffffff');ell(12,10,1.2,1,'#ffffff')}
  if(o.hat==='frog'){ell(8,7,3.4,3.2,o.skin);ell(18,7,3.4,3.2,o.skin);ell(8,7,2,2,'#ffffff');ell(18,7,2,2,'#ffffff');set(8,7,'#241c33');set(18,7,'#241c33')}
  if(o.hat==='bee'){set(9,4,'#2b2b2b');set(9,5,'#2b2b2b');set(8,3,'#2b2b2b');set(17,4,'#2b2b2b');set(17,5,'#2b2b2b');set(18,3,'#2b2b2b')}
  // mặt
  const E='#241c33',f=o.face;
  if(f==='happy'){set(8,15,E);set(9,14,E);set(10,15,E);set(16,15,E);set(17,14,E);set(18,15,E);set(12,18,E);set(13,19,E);set(14,18,E)}
  else if(f==='wow'){rect(8,14,9,15,E);rect(17,14,18,15,E);rect(12,18,14,19,E)}
  else{rect(9,14,9,16,E);rect(17,14,17,16,E);set(9,14,'#ffffff');set(17,14,'#ffffff');set(9,14,E);set(17,14,E)}
  if(f==='angry'){set(7,12,E);set(8,12,E);set(9,13,E);set(19,12,E);set(18,12,E);set(17,13,E);set(12,19,E);set(13,18,E);set(14,19,E)}
  if(f==='sad'){set(8,12,E);set(18,12,E);rect(9,17,9,18,'#5ab8ff');set(12,19,E);set(13,18,E);set(14,19,E)}
  set(6,17,'#f6a0b0');set(7,17,'#f6a0b0');set(19,17,'#f6a0b0');set(20,17,'#f6a0b0');
  if(o.glasses){rect(7,13,11,13,E);rect(15,13,19,13,E);rect(7,13,7,16,E);rect(11,13,11,16,E);rect(15,13,15,16,E);rect(19,13,19,16,E);rect(7,16,11,16,E);rect(15,16,19,16,E);rect(12,14,14,14,E)}
  if(o.beard){ell(13,21,6,3,o.beard,(x,y)=>y>=19)}
  // đồ cầm tay
  if(o.hold==='tray'){rect(17,22,25,22,'#c0c4d0');rect(18,21,24,21,'#e6e8ef')}
  let out=outline(g,W,H,OUT);out=shade(out,W,H,.88);
  const url=toURL(out,W,H,6);ccache.set(key,url);return url};

/* ---------- phong cách mới (19/12): sticker vector dễ thương ---------- */
PX.stk=function(code,cls){if(!code)return'';code=String(code);let k=1;const m=code.match(/\*(\d)$/);if(m){k=+m[1];code=code.replace(/\*\d$/,'')}
  const parts=code.split('+');let h='';for(let i=0;i<k;i++)parts.forEach(c=>{h+=`<img class="px stk ${cls||''}" src="${PX.src(c)}" alt="">`});
  return parts.length>1||k>1?`<span class="pxg">${h}</span>`:h};
const OLD={pinky:'strawberry',cap:'cashier',straw:'orange',graycat:'cat',bee:'lemon',santa:'tomato',bow:'peach',grandpa:'bread',grandma:'daisy',princess:'flower',beanie:'cashier',mush:'mushroom'};
/* các nhân vật có sẵn */
PX.CAST={
 pinky:{skin:'#fff',hair:'#ff9cc2',hs:'bob',shirt:'#ff6fae'},
 cap:{skin:'#fff',hat:'cap',shirt:'#3fa7ff'},
 straw:{skin:'#fff',hat:'straw',shirt:'#ffb703',pants:'#3fa7ff',hair:'#3a2a1a',hs:'short'},
 cat:{skin:'#ffb065',ears:'cat',shirt:'#ffe08a'},
 graycat:{skin:'#b8bcc8',ears:'cat',shirt:'#7dd3fc'},
 bee:{skin:'#ffd23f',hat:'bee',shirt:'#ffd23f',extra:'bee'},
 frog:{skin:'#7ed957',hat:'frog',shirt:'#3aa34b'},
 flower:{skin:'#fff',hat:'flower',shirt:'#5bbf5b'},
 mush:{skin:'#fff',hat:'mushroom',shirt:'#ffd6a5'},
 santa:{skin:'#fff',hat:'santa',shirt:'#e63946',extra:'scarf',exC:'#2a9d8f'},
 bunny:{skin:'#fff',ears:'bunny',shirt:'#c3a6ff'},
 bear:{skin:'#c98b5a',ears:'bear',shirt:'#5aa7ff'},
 grandpa:{skin:'#fff',hair:'#d9d9e3',hs:'short',glasses:1,beard:'#e9e9f2',shirt:'#8d6e63'},
 grandma:{skin:'#fff',hair:'#c9c9d6',hs:'pig',glasses:1,shirt:'#b388eb'},
 princess:{skin:'#fff',hair:'#ffd166',hs:'long',hat:'crown',shirt:'#ff8fab'},
 beanie:{skin:'#fff',hat:'beanie',hatC:'#2ec4b6',shirt:'#ff9f1c'},
 bow:{skin:'#fff',hair:'#5a3a22',hs:'long',hat:'bow',shirt:'#ffafcc'},
 chef:{skin:'#fff',hat:'chef',shirt:'#ffffff',extra:'tie',exC:'#e63946'},
 waiter:{skin:'#fff',hair:'#3a2a1a',hs:'short',shirt:'#264653',extra:'apron',exC:'#e76f51'},
 explorer:{skin:'#fff',hat:'safari',shirt:'#6a994e',extra:'backpack'},
 monster:{skin:'#8e5bd6',ears:'cat',earC:'#6a3fb0',shirt:'#6a3fb0',pants:'#6a3fb0'},
};
PX.cast=(id,face,more)=>window.KW?KW.cast(KW.CAST[id]?id:(OLD[id]||'strawberry'),face,more):PX.chibi(Object.assign({},PX.CAST[id]||PX.CAST.pinky,{face:face||'ok'},more||{}));
})();
