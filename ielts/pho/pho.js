/* Phố IELTS: đầu trang, con phố, sáng/tối. Trang IELTS gọi PHOUI.mount({done,open}) sau khi mở khoá.
   Buổi: localStorage pho-buoi = sang | toi | auto (theo giờ máy, 6–18h là sáng). Dùng chung cho shadow.html */
window.PHOUI=(function(){
const $=s=>document.querySelector(s),root=document.documentElement;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
/* ---- sáng, tối, theo giờ ---- */
let mode=LS.get('pho-buoi')||'auto';const onL=[];
function light(){const h=new Date().getHours(),t=mode==='auto'?(h>=6&&h<18?'sang':'toi'):mode;root.dataset.t=t;root.style.colorScheme=t==='toi'?'dark':'light';
 document.querySelectorAll('#buoi button').forEach(b=>{const on=b.dataset.m===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});onL.forEach(f=>f(t))}
function bindSeg(){const s=$('#buoi');if(s)s.onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;LS.set('pho-buoi',mode);light()}};light()}
light();setInterval(light,30000);addEventListener('storage',e=>{if(e.key==='pho-buoi'){mode=e.newValue||'auto';light()}});
/* ---- phố ---- */
let S,sc,far,pos=0,cur=-1,css,opt,sig='';
const k=()=>sc.clientHeight*.86/900,flush=()=>{css=css||document.head.appendChild(document.createElement('style'));const c=PHOART.css();if(c)css.textContent+=c};
const shown=()=>document.body.classList.contains('onpho');
function mark(a){if(a===cur)return;cur=a;const n=$('#kh');[...n.children].forEach((b,i)=>b.classList.toggle('on',i===a));const b=n.children[a];if(b)n.scrollLeft=b.offsetLeft-n.offsetLeft-20}
const go=x=>sc.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
function onS(){if(!shown())return;const x=sc.scrollLeft,m=(x+sc.clientWidth*.3)/k(),end=sc.scrollWidth-sc.clientWidth-x<8;far.style.transform=`translateX(${-x*.22}px)`;$('#hero').classList.toggle('off',x>90);
 mark(end?S.zones.length-1:S.zones.reduce((r,z,i)=>z.x<=m?i:r,0));$('#aL').disabled=x<8;$('#aR').disabled=end}
function draw(){const s=PHO.flatMap(z=>z.h.map(h=>h.done=opt.done(h.id))).join();if(s===sig)return;sig=s;S=PHOART.street();sc.innerHTML=S.svg;flush();clock()}
function clock(){const n=new Date(),m=n.getMinutes(),h=n.getHours()%12+m/60,a=$('#ckh');if(!a)return;a.setAttribute('transform',`rotate(${h*30} 280 -326)`);$('#ckm').setAttribute('transform',`rotate(${m*6} 280 -326)`)}
function mount(o){opt=o;sc=$('#sc');$('#bg').innerHTML=PHOART.sky()+PHOART.far();far=$('.far');draw();
 $('#kh').innerHTML=PHO.map((z,i)=>`<button data-z="${i}">${z.n}<small>${z.s}</small></button>`).join('');
 $('#kh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=S.zones[b.dataset.z].x;if(shown())go(x*k());else{pos=-x;location.hash='pho'}};
 sc.addEventListener('scroll',onS,{passive:true});new ResizeObserver(onS).observe(sc);setInterval(clock,30000);
 sc.addEventListener('wheel',e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){sc.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
 $('#aL').onclick=()=>go(sc.scrollLeft-sc.clientWidth*.75);$('#aR').onclick=()=>go(sc.scrollLeft+sc.clientWidth*.75);
 let d=null,moved=false;sc.onpointerdown=e=>{moved=false;if(e.pointerType==='mouse')d={x:e.clientX,l:sc.scrollLeft}};
 addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientX-d.x)>6){moved=true;sc.classList.add('drag')}if(moved)sc.scrollLeft=d.l-(e.clientX-d.x)});
 addEventListener('pointerup',()=>{d=null;sc.classList.remove('drag')});
 const open=t=>{const b=t.closest('[data-h]');if(b)opt.open(b.dataset.h)};
 sc.onclick=e=>{if(!moved&&!PHODONG.hit(e))open(e.target)};sc.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-h]')){e.preventDefault();open(e.target)}};
 sc.addEventListener('focusin',e=>{const g=e.target.closest('.bd');if(g&&g.matches(':focus-visible')){const r=g.getBoundingClientRect();if(r.left<0||r.right>innerWidth)go(sc.scrollLeft+r.left-innerWidth/2+r.width/2)}});
 onL.push(t=>{$('#hi').textContent=t==='toi'?'Phố lên đèn rồi':'Chào buổi sáng';$('#hs').textContent='Học xong bước nào, ô cửa sổ đó '+(t==='toi'?'sáng đèn.':'mở ra và nở hoa.')});
 $('#dc').innerHTML=PHO.map(z=>`<h3>${z.n} · ${z.s}</h3><div class="ls">${z.h.map(h=>`<a href="${opt.href(h.id)}">${PHOART.icon(h.ic||'train',52)}<b>${h.en}</b><small>${h.n}</small></a>`).join('')}</div>`).join('');
 const dl=$('#dl');$('#ds').onclick=()=>dl.showModal();$('#dx').onclick=()=>dl.close();dl.onclick=e=>{if(e.target===dl||e.target.closest('a'))dl.close()};
 bindSeg();PHODONG.init()}
return {mount,bindSeg,mark,
 show(){document.body.classList.add('onpho');$('#room').innerHTML='';draw();sc.scrollLeft=pos<0?-pos*k():pos;onS()},
 hide(){if(shown())pos=sc.scrollLeft;document.body.classList.remove('onpho')},
 room(id){let o=null,zi=-1;PHO.forEach((z,i)=>z.h.forEach(h=>{if(h.id===id){o=h;zi=i}}));$('#room').innerHTML=o?PHOART.inside(o):'';flush();if(o)mark(zi)}}
})();
