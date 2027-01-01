/* Trả từ vựng. Hai cách dùng, cùng một máy chạy:
   1) Trên máy cô (giao/soan.html): GB.tra({root,bai,words,kieu,luu(kq) → Promise, dong()}) ; kq = {ok,tot,sai:{từ:số lần},kieu}
   2) Học sinh tự trả qua link (giao/index.html, bài có kind 'tra'): GB.tra({root,bai,words,kieu,on:1,demo,bao})
      Có trang luật trước khi vào, rời trang lần 1 thì cảnh báo, lần 2 thì tự nộp. Làm dở mở lại thì đi tiếp.
      bao({p,xong,min,ok,tot,sai,chep}, gửi ngay) ; chep = số câu đã trả lời × 10 + số lần rời trang (Code.gs chỉ có sẵn ô số này) */
{
const {esc,SFX,say,shuf,pic,same,rain,DD,chan}=GB;
GB.KT=[['hinh','Nhìn hình hoặc nghĩa, chọn từ','4 đáp án A B C D'],['chon','Nghe, chọn nghĩa tiếng Việt','4 đáp án A B C D'],['gap','Điền chữ còn thiếu','từ bị khuyết 1 đến 2 chữ cái'],['order','Xếp chữ thành từ','bấm chữ theo đúng thứ tự'],['go','Nhìn nghĩa, gõ từ tiếng Anh','thấy hình và nghĩa, tự nhớ cách viết'],['chinh','Nghe, gõ lại từ tiếng Anh','nghe giọng đọc rồi viết đúng chính tả'],['viet','Nghe, gõ nghĩa tiếng Việt','nghe từ tiếng Anh, gõ nghĩa'],['form','Viết word form','chỉ hỏi những từ có giao kèm word form'],['noi','Nhìn nghĩa, nói to từ đó','chị nghe rồi bấm đúng hay chưa, chỉ dùng khi trả trên máy chị']];
const TE={hinh:'Chọn từ đúng',gap:'Điền chữ còn thiếu',order:'Xếp chữ thành từ',form:'Viết word form',go:'Gõ từ tiếng Anh',chinh:'Nghe và gõ lại từ',viet:'Nghe và gõ nghĩa tiếng Việt',chon:'Nghe và chọn nghĩa',noi:'Nói to từ tiếng Anh'};
const LOAI={n:'danh từ',v:'động từ',a:'tính từ',r:'trạng từ'},loai=p=>String(p||'').split('/').map(x=>LOAI[x]).filter(Boolean).join(', ');
/* nghĩa tiếng Việt: chấp nhận không dấu, bỏ loại từ đầu (con, quả, cái…), đúng 1 trong các nghĩa là được */
const bo=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim(),
 lon=s=>bo(s).replace(/^(con|cai|qua|trai|cay|chiec|bong|hoa|ngoi|su|viec|mon|nguoi|to|cuon|quyen|mot) (?=\S)/,''),
 nghia=(a,vi)=>{const x=lon(a);if(!x)return false;return [vi,vi.replace(/\([^)]*\)/g,' '),...vi.replace(/\([^)]*\)/g,' ').split(/[,;/–=]| hoặc /)].some(v=>lon(v)===x)};
GB.nghia=nghia;
/* số câu sẽ hỏi: mỗi từ một câu cho mỗi cách, riêng word form hỏi từng dạng */
GB.soCau=(W,K)=>K.reduce((a,t)=>a+(t==='form'?W.reduce((b,w)=>b+(w.fam||[]).length,0):W.length),0);
GB.tra=o=>{
 const R=o.root,B=o.bai,T=THEME[B.th]||THEME.bien,ON=!!o.on,xg=THEME_XH(B.th),Xg=xg[0].toUpperCase()+xg.slice(1),KEY='pu-giao-tra-'+B.id;
 let cau=[],k=0,ok=0,sai={},chet=0,to=+localStorage.getItem('pu-giao-to')||100,gui='',vong=1,vao1=!ON,xong=0,roi=0,ms=0,moc=Date.now(),khoa=null;
 const tron=w=>{const L=[...w.w],lt=L.map((c,j)=>/[a-z]/i.test(c)?j:-1).filter(j=>j>=0);return{L,lt}};
 const nap=(W,K)=>{const all=[...new Map([...B.words,...(B.moi||[])].map(x=>[x.w.toLowerCase(),x])).values()];
  cau=K.flatMap(t=>shuf(t==='form'?W.flatMap(w=>(w.fam||[]).map(f=>({...f,goc:w.w,im:w.im}))):W).map(w=>{const x=shuf(all.filter(y=>y.vi&&y.vi!==w.vi&&y.w.toLowerCase()!==w.w.toLowerCase())),khac=t==='chon'?[...new Map(x.map(y=>[y.vi,y])).values()]:x,q={t,w,st:0};
   if(t==='chon'||t==='hinh')q.o=shuf([w,...khac.slice(0,3)]);
   if(t==='gap'||t==='order'){const{L,lt}=tron(w);q.hole=t==='gap'?shuf(lt).slice(0,lt.length>5?2:1).sort((a,b)=>a-b):lt;const low=q.hole.map(j=>L[j].toLowerCase());q.tiles=shuf([...low,...(t==='gap'?shuf([...'aeioultrsnm'].filter(c=>!low.includes(c))).slice(0,4):[])]);q.put=[];q.used=[]}
   return q}));k=0;ok=0;sai={};gui=''};
 nap(o.words,o.kieu);
 const giu=()=>{if(ON&&!o.demo&&vao1)try{localStorage.setItem(KEY,JSON.stringify({upd:B.upd,cau:xong?[]:cau,n:cau.length,k,ok,sai,xong,roi,ms}))}catch(e){}};
 let cu=null;if(ON&&!o.demo)try{cu=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(cu&&cu.upd===B.upd){({k,ok,sai,xong,roi,ms}=cu);vao1=1;cau=cu.cau.length?cu.cau:Array(cu.n).fill(0)}else cu=null;
 if(ON&&!cu&&B.da&&!o.demo)xong=vao1=2; // đã nộp bằng máy khác
 R.className='be tra';R.style.cssText=T.css;R.dataset.nh=T.nh;
 const nghe=q=>q.t==='chinh'||q.t==='viet'||q.t==='chon',la=(a,b)=>a.w===b.w&&a.vi===b.vi;
 const SPK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',ear=`<button class="nghe" data-a="hear" aria-label="Nghe lại">${SPK}</button>`;
 const het1=()=>xong||k>=cau.length;
 const thanh=()=>`<div class="tbt"><b>Trả ${ON?'từ vựng':'bài'}${B.name?' · '+esc(B.name):''}</b><span class="seg"><button data-to="-10" aria-label="Chữ nhỏ lại">A−</button><button data-to="10" aria-label="Chữ to lên">A+</button></span>${ON?'':`<button class="pl" data-a="${het1()?'dong':'ket'}">${het1()?'Đóng':'Kết thúc sớm'}</button>`}</div>`;
 const bia=()=>`<p>Cô Uyên mời trả từ vựng</p><h1>${esc(B.name)}</h1><div class="tags"><span>${o.words.length} từ</span><span>${cau.length} câu</span>${DD(B.due)?`<span>Hạn ${DD(B.due)}</span>`:''}</div><ol class="luat"><li>Chỉ trả <b>một lần</b>, làm tới đâu kết quả gửi về cho cô tới đó.</li><li>Bấm Bắt đầu rồi thì <b>không mở tab khác, không qua ứng dụng khác, không tải lại trang</b>.</li><li>Rời trang lần 1: máy cảnh báo. Lần 2: <b>máy tự nộp bài</b> và cô sẽ biết.</li></ol><button class="go" data-a="vao">Bắt đầu</button>`;
 function hoi(){const q=cau[k],w=q.w;let h=`<div class="ask">${nghe(q)?ear+(q.st?`<div class="en">${esc(w.w)}</div>`:''):q.t==='form'?`<div><div class="en">${esc(w.goc)}</div><b>Viết ${loai(w.p)||'dạng từ'} nghĩa là “${esc(w.vi)}”</b></div>`:(w.im||q.t==='noi'?pic(w):'')+`<b>${esc(w.vi)}</b>`}</div>`;
  if(q.o)h+=`<div class="o4">${q.o.map((x,j)=>`<button data-o="${j}" ${q.st?'disabled':''} class="${q.st?(la(x,w)?'ok':j===q.pick?'no':'dim'):''}">${'ABCD'[j]}. ${esc(q.t==='hinh'?x.w:x.vi)}</button>`).join('')}</div>`;
  else if(q.hole){let n=0;h+=`<div class="sl">${[...w.w].map((c,j)=>{if(c===' ')return '<span class="sp"></span>';if(!q.hole.includes(j))return `<span>${esc(c)}</span>`;const p=q.put[n++];return `<span class="hole ${q.st?(q.st===1?'ok':'no'):''}">${p==null?'':esc(p)}</span>`}).join('')}</div><div class="tl">${q.tiles.map((c,j)=>`<button data-t="${j}" ${q.used.includes(j)||q.st?'disabled':''}>${esc(c)}</button>`).join('')}</div>${q.put.length&&!q.st?'<button class="pl" data-a="undo">Bỏ chữ vừa chọn</button>':''}`}
  else if(q.t==='noi')h+=q.st?'':`<div class="cham"><button class="go sm" data-a="hien">${q.hien?esc(w.w)+(w.ipa?' '+esc(w.ipa):''):'Hiện từ đúng'}</button><button class="go dg" data-a="dung">Đúng rồi</button><button class="go sai" data-a="sai">Chưa đúng</button></div>`;
  else h+=`<form class="wf"><input id="tra" ${q.t==='viet'?'data-vi':''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${q.t==='viet'?'gõ nghĩa tiếng Việt':'gõ từ tiếng Anh'}" aria-label="Câu trả lời" ${q.st?'readonly':''} value="${esc(q.val||'')}"><button class="go" ${q.st?'disabled':''}>Trả lời</button></form>`;
  if(q.st)h+=q.st===1?`<div class="fb g"><span>Đúng rồi! ${esc(w.w)}: ${esc(w.vi)}</span></div>`:`<div class="fb"><span>Đáp án: <b>${esc(w.w)}</b> ${esc(w.ipa)} ${esc(w.vi)}</span>${q.t==='viet'&&!ON?'<button class="go sm" data-a="tinh">Tính đúng</button>':''}<button class="go sm" data-a="next">Câu tiếp</button></div>`;
  return `<div class="hd"><h2>${TE[q.t]}</h2><span class="cnt">Câu ${k+1}/${cau.length} · đúng ${ok}</span></div>`+h}
 function hetOn(){if(xong===2)return `<h1>Bài này đã nộp rồi</h1><p>${Xg} đã trả từ vựng xong. Muốn trả lại thì nhắn cô Uyên nha.</p>`;const W=Object.keys(sai),n=cau.length;
  return `<h1>${roi>1?'Máy đã tự nộp bài':esc(T.end)}</h1>${roi>1?`<p>${Xg} rời trang 2 lần nên bài được nộp tới câu đang làm.</p>`:`<p>${esc(B.name)} trả từ vựng xong rồi!</p>`}<div class="kq"><div><b>${ok}/${n}</b>câu đúng</div><div><b>${Math.max(1,Math.round(ms/6e4))}</b>phút</div></div>${W.length?`<p>Từ cần học lại: <b>${W.map(esc).join(', ')}</b></p>`:''}<p class="say" id="gui" role="status">${o.demo?'Khi học sinh làm thật, kết quả tự gửi về cho chị ở đây.':''}</p>`}
 function het(){if(ON)return hetOn();const W=Object.keys(sai),n=cau.length,m=new Set(cau.map(q=>q.w.w)).size;return `<h1>${W.length?'Trả bài xong!':esc(T.end)}</h1><div class="kq"><div><b>${ok}/${n}</b>câu đúng</div><div><b>${m-W.length}/${m}</b>từ đã thuộc</div></div>${W.length?`<p>Từ chưa thuộc: <b>${W.map(esc).join(', ')}</b></p>`:`<p>${esc(B.name)||'Bạn'} thuộc hết rồi, giỏi quá!</p>`}<p class="say" role="status">${gui}</p><div class="cham">${gui.startsWith('Chưa')?'<button class="go sm" data-a="luu">Lưu lại lần nữa</button>':''}${W.length?'<button class="go sm" data-a="lai">Hỏi lại từ chưa thuộc</button>':''}<button class="pl" data-a="dong">Xong</button></div>`}
 function ve(){if(chet)return;const x=het1(),b=!vao1;if(!R.querySelector('#tb'))R.innerHTML='<div id="tb"></div>'+T.svg()+'<div class="sheet"></div>';R.querySelector('#tb').innerHTML=thanh();const s=R.querySelector('.sheet');s.className='sheet'+(x||b?' mid':'');s.style.zoom=to/100;s.innerHTML=b?bia():x?het():hoi();THEME.set(R,x||b?1:k/cau.length*.94);giu();
  const f=R.querySelector('#tra:not([readonly])')||R.querySelector('[data-a=next]');if(f&&!b)f.focus({preventScroll:true})}
 const vao=()=>{ve();if(!het1()&&nghe(cau[k]))say(cau[k].w)};
 /* ---------- phần chỉ có khi học sinh tự trả qua link ---------- */
 const bao=ngay=>{if(!ON||!o.bao||xong===2)return;const lam=cau.filter(q=>q&&q.st).length;o.bao({p:Math.round(lam/cau.length*100),xong:!!xong,min:Math.max(1,Math.round(ms/6e4)),ok,tot:xong?cau.length:lam,sai,chep:(xong&&!lam?k:lam)*10+Math.min(9,roi)},ngay)};
 const nopBai=()=>{xong=1;TREU.cat();GB.hush();ve();bao(1)};
 const dh=setInterval(()=>{const n=Date.now();if(ON&&vao1&&!xong&&!document.hidden)ms+=Math.min(2000,n-moc);moc=n},1000);
 function canhBao(){if(R.querySelector('.canhbao'))return;const d=document.createElement('div');d.className='canhbao';d.setAttribute('role','alertdialog');d.innerHTML=`<h2>CHEATING?</h2><p><b>${Xg} vừa rời trang trả bài. Cô Uyên đã thấy rồi nha!</b></p><p>Đây là lần cảnh báo duy nhất. Rời trang thêm một lần nữa là máy tự nộp bài luôn.</p><button class="go" data-a="hieu">${Xg} hiểu rồi, làm tiếp</button>`;R.appendChild(d);d.querySelector('button').focus()}
 const sang=()=>{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(x=>khoa=x,()=>{})};
 const doi=()=>{if(!vao1||xong||chet)return;if(document.hidden){roi++;GB.hush();TREU.cat();if(roi>1)nopBai();else{giu();bao(1)}}else{sang();if(roi===1){SFX.no();canhBao()}}};
 if(ON){document.addEventListener('visibilitychange',doi);document.documentElement.style.overscrollBehavior='none'}
 const tha=ON&&chan(R,xg,1);

 function cham(d,p){const q=cau[k];if(q.st)return;q.st=d?1:2;q.pick=p;const w=q.w;if(d){ok++;SFX.ok();rain(T,T.nh==='lon'?42:20)}else{const g=w.goc||w.w;sai[g]=(sai[g]||0)+1;SFX.no();TREU.hien(()=>{if(!chet&&cau[k]===q&&q.st===2)say(w)})}if(d&&(!nghe(q)||q.t==='chinh'))say(w);ve();if(ON)bao();if(d)setTimeout(()=>{if(!chet&&cau[k]===q)tiep()},1700)}
 function tiep(){if(xong)return;TREU.cat();k++;if(k>=cau.length){if(ON)nopBai();else ve();SFX.win();rain(T,36);return ON?0:luu()}vao()}
 /* chỉ lần trả đầu tiên được ghi điểm; hỏi lại từ chưa thuộc là để luyện thêm */
 let kq=null;function luu(){if(!o.luu)return;if(vong===1&&!kq)kq={ok,tot:cau.length,sai:{...sai},kieu:o.kieu};if(vong>1)return;gui='Đang lưu kết quả…';ve();o.luu(kq).then(()=>{gui='Đã lưu vào Bài đã giao.'},()=>{gui='Chưa lưu được vì mạng yếu.'}).then(()=>{if(k>=cau.length&&vong===1)ve()})}
 const click=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a,q=cau[k];
  if(b.dataset.to){to=Math.min(210,Math.max(80,to+ +b.dataset.to));localStorage.setItem('pu-giao-to',to);return ve()}
  if(a==='vao'){vao1=1;moc=Date.now();SFX.ting();if(window.GNHAC){GNHAC.chay=1;GNHAC.bat()}sang();vao();return bao(1)}
  if(a==='hieu'){R.querySelector('.canhbao').remove();if(window.GNHAC){GNHAC.chay=1;GNHAC.bat()}return vao()}
  if(a==='dong')return o.dong();
  if(a==='lai'){const W=o.words.filter(w=>sai[w.w]);vong++;nap(W,o.kieu);return vao()}
  if(a==='luu')return luu();if(het1())return;
  if(b.dataset.o)return cham(la(q.o[b.dataset.o],q.w),+b.dataset.o);
  if(b.dataset.t){if(q.st||q.used.includes(+b.dataset.t))return;q.used.push(+b.dataset.t);q.put.push(q.tiles[b.dataset.t]);if(q.put.length===q.hole.length)return cham(q.hole.every((j,n)=>q.w.w[j].toLowerCase()===q.put[n]));SFX.tap();return ve()}
  if(a==='undo'){q.used.pop();q.put.pop();return ve()}
  if(a==='hear')say(q.w);if(a==='hien'){q.hien=1;ve()}if(a==='dung')cham(true);if(a==='sai')cham(false);if(a==='next')tiep();
  if(a==='tinh'){TREU.cat();q.st=1;ok++;if(!--sai[q.w.w])delete sai[q.w.w];SFX.ok();ve();setTimeout(()=>{if(!chet&&cau[k]===q)tiep()},900)}
  if(a==='ket'){TREU.cat();cau=cau.slice(0,q.st?k+1:k);k=cau.length;if(!k)return o.dong();ve();luu()}};
 const nop=e=>{e.preventDefault();e.stopPropagation();const q=cau[k],v=R.querySelector('#tra').value;if(!v.trim()||q.st)return;q.val=v;cham(q.t==='viet'?nghia(v,q.w.vi):same(v,q.w.w))};
 R.addEventListener('click',click);R.addEventListener('submit',nop);
 if(cu&&!xong){if(cau[k]&&cau[k].st===1)k++;if(k>=cau.length)nopBai();else{ve();canhBao()}}else if(ON)ve();else vao();
 return{stop(){chet=1;TREU.cat();clearInterval(dh);if(tha)tha();document.removeEventListener('visibilitychange',doi);R.removeEventListener('click',click);R.removeEventListener('submit',nop)}}};
}
