(function(){
const $=s=>document.querySelector(s),root=document.documentElement;
const ALL=PHO.flatMap(z=>z.h.map(h=>({...h,z}))),BY=Object.fromEntries(ALL.map(h=>[h.id,h]));
const css=document.head.appendChild(document.createElement('style'));const flush=()=>{css.textContent+=PART.css()};
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
/* ---- phố ---- */
const S=PART.street();$('#bg').innerHTML=PART.sky()+PART.far();$('#sc').innerHTML=S.svg;
const sc=$('#sc'),far=document.querySelector('.far'),k=()=>sc.clientHeight*.86/900;
$('#kh').innerHTML=PHO.map((z,i)=>`<button data-z="${i}">${z.n}<small>${z.s}</small></button>`).join('');
const go=x=>sc.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('#kh').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(location.hash.startsWith('#tiem')){pos=S.zones[b.dataset.z].x*k();location.hash='pho'}else go(S.zones[b.dataset.z].x*k())};
let pos=0,cur=-1;const mark=a=>{if(a===cur)return;cur=a;[...$('#kh').children].forEach((b,i)=>b.classList.toggle('on',i===a));const n=$('#kh'),b=n.children[a];n.scrollLeft=b.offsetLeft-n.offsetLeft-20};
function onS(){if($('#pho').hidden)return;const x=sc.scrollLeft,m=(x+sc.clientWidth*.3)/k();far.style.transform=`translateX(${-x*.22}px)`;$('#hero').classList.toggle('off',x>90);
 const a=sc.scrollWidth-sc.clientWidth-x<8?S.zones.length-1:S.zones.reduce((r,z,i)=>z.x<=m?i:r,0);mark(a);$('#aL').disabled=x<8;$('#aR').disabled=sc.scrollWidth-sc.clientWidth-x<8}
sc.addEventListener('scroll',onS,{passive:true});new ResizeObserver(onS).observe(sc);
sc.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){sc.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('#aL').onclick=()=>go(sc.scrollLeft-sc.clientWidth*.75);$('#aR').onclick=()=>go(sc.scrollLeft+sc.clientWidth*.75);
let d=null,moved=false;
sc.onpointerdown=e=>{moved=false;if(e.pointerType==='mouse')d={x:e.clientX,l:sc.scrollLeft}};
addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientX-d.x)>6){moved=true;sc.classList.add('drag')}if(moved)sc.scrollLeft=d.l-(e.clientX-d.x)});
addEventListener('pointerup',()=>{d=null;sc.classList.remove('drag')});
const open=t=>{const b=t.closest('[data-h]');if(b)location.hash='tiem-'+b.dataset.h};
sc.onclick=e=>{if(!moved)open(e.target)};sc.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open(e.target)};
/* ---- sáng, tối, theo giờ ---- */
let mode=LS.get('pho-buoi')||'auto';
function light(){const h=new Date().getHours(),t=mode==='auto'?(h>=6&&h<18?'sang':'toi'):mode;root.dataset.t=t;root.style.colorScheme=t==='toi'?'dark':'light';
 document.querySelectorAll('.seg button').forEach(b=>{const on=b.dataset.m===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $('#hi').textContent=t==='toi'?'Phố lên đèn rồi':'Chào buổi sáng';$('#hs').textContent=t==='toi'?'Học xong bước nào, ô cửa sổ đó sáng đèn.':'Học xong bước nào, ô cửa sổ đó mở ra và nở hoa.'}
document.querySelector('.seg').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;LS.set('pho-buoi',mode);light()}};
setInterval(()=>{light();clock()},30000);
function clock(){const n=new Date(),m=n.getMinutes(),h=n.getHours()%12+m/60,c=280,y=-326;$('#ckh').setAttribute('transform',`rotate(${h*30} ${c} ${y})`);$('#ckm').setAttribute('transform',`rotate(${m*6} ${c} ${y})`)}
/* ---- trong tiệm ---- */
const LINE={0:`<p>Trục ngang là <mark>thời gian</mark> (năm, tháng…), mỗi đường là một đối tượng.</p><h3>Câu đề thường gặp</h3><p><i>The line graph shows the number / percentage of … from … to …</i></p><h3>Trọng tâm</h3><p>Xu hướng (tăng, giảm, dao động, ổn định), <mark>đỉnh và đáy</mark>, <mark>điểm giao nhau</mark>. Có năm tương lai thì bắt buộc dùng ngôn ngữ dự đoán.</p>`,
1:`<h3>Mở bài</h3><p>Paraphrase đề: <mark>shows → illustrates</mark>, <mark>the number of → the quantity of</mark>, <mark>from … to … → between … and …</mark></p><h3>Overview, 2 câu, không số liệu</h3><p>From an overall perspective, it is evident that … whereas …, rồi nêu đối tượng luôn cao nhất hoặc thấp nhất.</p><h3>Body 1</h3><p>So sánh số liệu năm đầu, từ cao nhất tới thấp nhất, rồi tả xu hướng nhóm 1.</p><h3>Body 2</h3><p>Xu hướng các đối tượng còn lại, đỉnh, đáy, năm cuối, dự đoán (be forecast to…).</p>`};
function shop(o){const T=$('#tiem'),st=!o.t,i0=st?o.done%6:0;
 T.innerHTML=PART.inside(o,o.z)+`<div class="wrap"><div class="th"><div><h1>${o.en}</h1><p>${o.vi}${o.k?' · '+o.k:''}. ${o.y}</p></div><a class="b pri" href="#pho">Ra lại phố</a></div>${o.id==='home'?`<div class="sts wks">${PHO_WEEKS.map((w,i)=>`<button class="${i<o.done?'ok':''}" tabindex="-1"><span class="wi">${i+1}</span><b>Tuần ${i+1}</b><small>${w}</small></button>`).join('')}</div>`:st&&['t1','t2'].includes(o.z.id)?`<div class="g"><div class="sts" id="sts">${PHO_STEPS.map((s,i)=>`<button data-i="${i}" class="${i<o.done?'ok':''}"><span class="wi">${i+1}</span><b>${s[0]}</b><small>${s[1]}</small></button>`).join('')}</div><div class="pan" id="pn"></div></div>`:`<div class="pan"><h2>${o.vi}</h2><p>${o.y}</p><p>Bấm vào nhà này trên bản thật sẽ mở thẳng mục ${o.en} đang có trên web.</p></div>`}<p class="note">Đây là bản demo hình ảnh. Bài học chưa đổi gì, số cửa sổ sáng đèn chỉ là ví dụ.</p></div>`;flush();T.scrollTop=0;
 const p=$('#pn');if(!p)return;const show=i=>{[...$('#sts').children].forEach((b,j)=>b.classList.toggle('on',j===i));p.innerHTML=`<h2>${PHO_STEPS[i][0]}</h2>`+(o.id==='line'&&LINE[i]||`<p>${PHO_STEPS[i][1]}.</p><p class="vs">Phần này sẽ lấy nguyên nội dung ${o.en} đang có trên web, chỉ thay áo mới theo phố.</p>`)};
 $('#sts').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)};show(o.id==='line'?1:i0)}
function route(){const o=BY[location.hash.replace('#tiem-','')];if($('#dl').open)$('#dl').close();
 if(o){if(!$('#pho').hidden)pos=sc.scrollLeft;$('#pho').hidden=true;$('#tiem').hidden=false;shop(o);mark(PHO.indexOf(o.z))}
 else{$('#tiem').hidden=true;$('#pho').hidden=false;sc.scrollLeft=pos;onS()}}
addEventListener('hashchange',route);
/* ---- danh sách ---- */
const ICN={home:'train'};
$('#dc').innerHTML=PHO.map(z=>`<h3>${z.n} · ${z.s}</h3><div class="ls">${z.h.map(h=>`<a href="#tiem-${h.id}">${PART.icon(h.ic||ICN[h.id],52)}<b>${h.en}</b><small>${h.n}</small></a>`).join('')}</div>`).join('');
$('#ds').onclick=()=>$('#dl').showModal();$('#dx').onclick=()=>$('#dl').close();$('#dl').onclick=e=>{if(e.target===$('#dl'))$('#dl').close()};
flush();light();clock();route();
})();
