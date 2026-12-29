/* Trả từ vựng tại lớp: cô mở từ "Bài đã giao", học sinh trả đúng những từ đã được giao. Chạy trong giao/soan.html (dùng be.js, theme.js).
   GB.tra({root,bai,words,kieu:['go',…],luu(kq) → Promise, dong()}) ; kq = {ok,tot,sai:{từ:số lần},kieu} */
{
const {esc,SFX,GN,say,shuf,pic,same,rain}=GB;
GB.KT=[['go','Nhìn nghĩa, gõ từ tiếng Anh','thấy hình và nghĩa, tự nhớ cách viết'],['chinh','Nghe, gõ lại từ tiếng Anh','nghe giọng đọc rồi viết đúng chính tả'],['viet','Nghe, gõ nghĩa tiếng Việt','nghe từ tiếng Anh, gõ nghĩa'],['chon','Nghe, chọn nghĩa tiếng Việt','4 đáp án A B C D'],['noi','Nhìn nghĩa, nói to từ đó','chị nghe rồi bấm đúng hay chưa']];
const TE={go:'Gõ từ tiếng Anh',chinh:'Nghe và gõ lại từ',viet:'Nghe và gõ nghĩa tiếng Việt',chon:'Nghe và chọn nghĩa',noi:'Nói to từ tiếng Anh'};
/* nghĩa tiếng Việt: chấp nhận không dấu, bỏ loại từ đầu (con, quả, cái…), đúng 1 trong các nghĩa là được */
const bo=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim(),
 lon=s=>bo(s).replace(/^(con|cai|qua|trai|cay|chiec|bong|hoa|ngoi|su|viec|mon|nguoi|to|cuon|quyen|mot) (?=\S)/,''),
 nghia=(a,vi)=>{const x=lon(a);if(!x)return false;return [vi,vi.replace(/\([^)]*\)/g,' '),...vi.replace(/\([^)]*\)/g,' ').split(/[,;/–=]| hoặc /)].some(v=>lon(v)===x)};
GB.nghia=nghia;
GB.tra=o=>{
 const R=o.root,B=o.bai,T=THEME[B.th]||THEME.bien;let cau=[],k=0,ok=0,sai={},chet=0,to=+localStorage.getItem('pu-giao-to')||100,gui='',vong=1;
 const nap=(W,K)=>{cau=K.flatMap(t=>shuf(W).map(w=>{const khac=shuf([...new Map([...B.words,...(B.moi||[])].map(x=>[x.vi,x])).values()].filter(x=>x.vi&&x.vi!==w.vi)).slice(0,3);return{t,w,o:shuf([w,...khac]),st:0}}));k=0;ok=0;sai={};gui=''};nap(o.words,o.kieu);
 R.className='be tra';R.style.cssText=T.css;
 const nghe=q=>q.t!=='go'&&q.t!=='noi';
 const ear=`<button class="nghe" data-a="hear" aria-label="Nghe lại"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></button>`;
 const thanh=()=>`<div class="tbt"><b>Trả bài${B.name?' · '+esc(B.name):''}</b><span class="seg"><button data-to="-10" aria-label="Chữ nhỏ lại">A−</button><button data-to="10" aria-label="Chữ to lên">A+</button></span><button class="pl" data-a="${k<cau.length?'ket':'dong'}">${k<cau.length?'Kết thúc sớm':'Đóng'}</button></div>`;
 function hoi(){const q=cau[k],w=q.w;let h=`<div class="ask">${nghe(q)?ear+(q.st?`<div class="en">${esc(w.w)}</div>`:''):pic(w)+`<b>${esc(w.vi)}</b>`}</div>`;
  if(q.t==='chon')h+=`<div class="o4">${q.o.map((x,j)=>`<button data-o="${j}" ${q.st?'disabled':''} class="${q.st?(x===w?'ok':j===q.pick?'no':'dim'):''}">${'ABCD'[j]}. ${esc(x.vi)}</button>`).join('')}</div>`;
  else if(q.t==='noi')h+=q.st?'':`<div class="cham"><button class="go sm" data-a="hien">${q.hien?esc(w.w)+(w.ipa?' '+esc(w.ipa):''):'Hiện từ đúng'}</button><button class="go dg" data-a="dung">Đúng rồi</button><button class="go sai" data-a="sai">Chưa đúng</button></div>`;
  else h+=`<form class="wf"><input id="tra" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${q.t==='viet'?'gõ nghĩa tiếng Việt':'gõ từ tiếng Anh'}" aria-label="Câu trả lời" ${q.st?'readonly':''} value="${esc(q.val||'')}"><button class="go" ${q.st?'disabled':''}>Trả lời</button></form>`;
  if(q.st)h+=q.st===1?`<div class="fb g"><span>Đúng rồi! ${esc(w.w)}: ${esc(w.vi)}</span></div>`:`<div class="fb"><span>Đáp án: <b>${esc(w.w)}</b> ${esc(w.ipa)} ${esc(w.vi)}</span>${q.t==='viet'?'<button class="go sm" data-a="tinh">Tính đúng</button>':''}<button class="go sm" data-a="next">Câu tiếp</button></div>`;
  return `<div class="hd"><h2>${TE[q.t]}</h2><span class="cnt">Câu ${k+1}/${cau.length} · đúng ${ok}</span></div>`+h}
 function het(){const W=Object.keys(sai),n=cau.length;return `<h1>${W.length?'Trả bài xong!':esc(T.end)}</h1><div class="kq"><div><b>${ok}/${n}</b>câu đúng</div><div><b>${new Set(cau.map(q=>q.w.w)).size-W.length}/${new Set(cau.map(q=>q.w.w)).size}</b>từ đã thuộc</div></div>${W.length?`<p>Từ chưa thuộc: <b>${W.map(esc).join(', ')}</b></p>`:`<p>${esc(B.name)||'Bạn'} thuộc hết rồi, giỏi quá!</p>`}<p class="say" role="status">${gui}</p><div class="cham">${gui.startsWith('Chưa')?'<button class="go sm" data-a="luu">Lưu lại lần nữa</button>':''}${W.length?'<button class="go sm" data-a="lai">Hỏi lại từ chưa thuộc</button>':''}<button class="pl" data-a="dong">Xong</button></div>`}
 R.dataset.nh=T.nh;
function ve(){if(chet)return;const x=k>=cau.length;if(!R.querySelector('.sheet'))R.innerHTML='<div id="tb"></div>'+T.svg()+'<div class="sheet"></div>';R.querySelector('#tb').innerHTML=thanh();const s=R.querySelector('.sheet');s.className='sheet'+(x?' mid':'');s.style.zoom=to/100;s.innerHTML=x?het():hoi();THEME.set(R,x?1:k/cau.length*.94);
  const f=R.querySelector('#tra:not([readonly])')||R.querySelector('[data-a=next]');if(f)f.focus({preventScroll:true})}
 const vao=()=>{ve();if(k<cau.length&&nghe(cau[k]))say(cau[k].w)};
 function cham(d,p){const q=cau[k];if(q.st)return;q.st=d?1:2;q.pick=p;if(d){ok++;SFX.ok();rain(T,8)}else{sai[q.w.w]=(sai[q.w.w]||0)+1;SFX.no()}if(!nghe(q)||q.t==='chinh')say(q.w);ve();if(d)setTimeout(()=>{if(!chet&&cau[k]===q)tiep()},1500)}
 function tiep(){k++;if(k>=cau.length){ve();SFX.win();rain(T,30);return luu()}vao()}
 /* chỉ lần trả đầu tiên được ghi điểm; hỏi lại từ chưa thuộc là để luyện thêm */
 let kq=null;function luu(){if(!o.luu)return;if(vong===1&&!kq)kq={ok,tot:cau.length,sai:{...sai},kieu:o.kieu};if(vong>1)return;gui='Đang lưu kết quả…';ve();o.luu(kq).then(()=>{gui='Đã lưu vào Bài đã giao.'},()=>{gui='Chưa lưu được vì mạng yếu.'}).then(()=>{if(k>=cau.length&&vong===1)ve()})}
 const click=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a,q=cau[k];
  if(b.dataset.to){to=Math.min(210,Math.max(80,to+ +b.dataset.to));localStorage.setItem('pu-giao-to',to);return ve()}
  if(b.dataset.o)return cham(q.o[b.dataset.o]===q.w,+b.dataset.o);
  if(a==='hear')say(q.w);if(a==='hien'){q.hien=1;ve()}if(a==='dung')cham(true);if(a==='sai')cham(false);if(a==='next')tiep();if(a==='luu')luu();
  if(a==='tinh'){q.st=1;ok++;if(!--sai[q.w.w])delete sai[q.w.w];SFX.ok();ve();setTimeout(()=>{if(!chet&&cau[k]===q)tiep()},900)}
  if(a==='ket'){cau=cau.slice(0,q.st?k+1:k);k=cau.length;if(!k)return o.dong();ve();luu()}
  if(a==='lai'){const W=o.words.filter(w=>sai[w.w]);vong++;nap(W,o.kieu);vao()}
  if(a==='dong')o.dong()};
 const nop=e=>{e.preventDefault();e.stopPropagation();const q=cau[k],v=R.querySelector('#tra').value;if(!v.trim()||q.st)return;q.val=v;cham(q.t==='viet'?nghia(v,q.w.vi):same(v,q.w.w))};
 R.addEventListener('click',click);R.addEventListener('submit',nop);vao();
 return{stop(){chet=1;R.removeEventListener('click',click);R.removeEventListener('submit',nop)}}};
}
