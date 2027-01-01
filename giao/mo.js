/* Mở link giao bài: đọc mã trên link → lấy đúng bài đó từ Google Sheet → cho bé làm → báo kết quả về bảng theo dõi của cô.
   Trang này cố ý KHÔNG có link hay nút nào ra trang chủ. ?xem=1 = cô xem thử: không lưu, không báo. */
{
const Q=new URLSearchParams(location.search),ID=(Q.get('b')||'').toUpperCase().replace(/[^A-Z0-9]/g,''),XEM=Q.get('xem')==='1',URL_=(window.PU_CONFIG||{}).scriptUrl,$=s=>document.querySelector(s);
const LK='pu-giao-bai-'+ID,QK='pu-giao-q-'+ID,ls={g(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const loi=(t,b)=>{$('#ms').textContent=t;if(b&&!$('#lai')){const n=document.createElement('button');n.id='lai';n.className='go';n.textContent='Thử lại';n.onclick=()=>location.reload();$('#ms').after(n)}};
/* chỉ gửi trạng thái mới nhất; mất mạng thì giữ lại, có mạng gửi tiếp */
let dang=0,hen=0,luc=0;
async function gui(){if(dang||XEM)return;const d=ls.g(QK);if(!d)return ghi('');dang=1;luc=Date.now();let ok=0;try{const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),keepalive:true}),j=await r.json();ok=j.ok||j.error==='Không có bài này'}catch(e){}
 dang=0;const x=ls.g(QK);if(ok&&JSON.stringify(x)===JSON.stringify(d)){ls.s(QK,null);ghi('ok')}else{if(!ok)ghi('loi');clearTimeout(hen);hen=setTimeout(gui,ok?500:12000)}}
let xong=0,nh='be',xg='con';function ghi(k){const e=$('#gui');if(!e||!xong)return;e.textContent=k==='loi'?`Chưa gửi được cho cô vì mạng yếu. ${nh==='be'?'Ba mẹ':xg==='em'?'Em':'Bạn'} để trang mở thêm chút nha, máy đang gửi lại.`:ls.g(QK)?'Đang gửi kết quả cho cô…':`Cô Uyên đã nhận được kết quả của ${xg}.`}
function bao(o,ngay){if(XEM)return;xong=o.xong;ls.s(QK,Object.assign({action:'giaoBao',id:ID},o));ghi('');clearTimeout(hen);if(o.xong||ngay||Date.now()-luc>20000)gui();else hen=setTimeout(gui,20000)}
addEventListener('online',gui);addEventListener('pagehide',()=>{const d=!XEM&&ls.g(QK);if(d&&navigator.sendBeacon)navigator.sendBeacon(URL_,new Blob([JSON.stringify(d)],{type:'text/plain;charset=utf-8'}))});
function chay(B){document.title=(B.kind==='tra'?'Trả từ vựng · ':'Bài tập của ')+B.name;nh=(THEME[B.th]||THEME.bien).nh;xg=THEME_XH(B.th);const o={root:$('#be'),bai:B,demo:XEM,bao};if(B.kind==='part')GB.phan(o);else if(B.kind==='tra'){GNHAC.nut();GB.tra(Object.assign(o,{words:B.words,kieu:B.kieu,on:1}))}else{GNHAC.nut();GB.run(o)}if(ls.g(QK))gui()}
(async()=>{if(!ID)return loi('Link này thiếu mã bài. Mở lại đúng link cô gửi giúp cô nha.');
 let B=null,net=1;try{const j=await(await fetch(URL_+'?action=giao&id='+ID)).json();if('giao' in j)B=j.giao;else net=0}catch(e){net=0}
 if(B)ls.s(LK,B);else if(!net)B=ls.g(LK);
 if(!B)return net?loi('Bài này cô đã cất rồi. Nhắn cô Uyên để lấy link mới nha.'):loi('Mạng đang yếu nên chưa mở được bài.',1);
 /* làm dở trên máy khác lưu riêng từng máy; ô viết bút của bài khác thì xoá */
 try{if(localStorage.getItem('pu-giao-cuoi')!==ID){PEN.clear();localStorage.setItem('pu-giao-cuoi',ID)}}catch(e){}
 chay(B)})();
}
