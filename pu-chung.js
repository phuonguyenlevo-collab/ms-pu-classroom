/* LỰA CHỌN CHUNG CHO CẢ WEB (window.CHUNG): hôm nay vườn nào, sáng hay tối, đồ Tết, nhạc gì. Chị chọn ở trang chủ: Giáo viên → 🌿 Khu vườn & nhạc.
   Lưu thành dòng ẩn id "__vuon" trong tab "Danh sách bài" của Google Sheet (cột Tài liệu = JSON [{t,v,troi,tet,roi,canh,nhac:{on,src,yt,bai,tn,vol,tnvol}}]).
   Mỗi máy nhớ tạm ở localStorage pu-chung nên mở trang là áp dụng ngay, sau đó hỏi lại Sheet để lấy bản mới nhất. VUON và PUM tự đọc bản nhớ tạm này.
   CHUNG.tai()            tải danh sách từ Sheet (chỉ gọi một lần cho mỗi trang), trả về Promise<json> và tự áp dụng
   CHUNG.dat(o)           áp dụng một bộ lựa chọn · CHUNG.cua()  bộ đang dùng · CHUNG.gom()  gom lựa chọn hiện tại thành một bộ
   Cần config.js nạp trước (hoặc cùng lúc) để biết link Sheet. */
(function(){
if(window.CHUNG)return;
const ID='__vuon',K='pu-chung';
const doc=()=>{try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}};
const ap=()=>{const c=C.o;if(!c)return;if(window.VUON&&VUON.chung)VUON.chung(c);if(window.PUM&&PUM.chung)PUM.chung(c.nhac)};
const C=window.CHUNG={ID,o:doc(),ap,cua:()=>C.o,
 dat(o){if(!o||!o.t)return;if(C.o&&C.o.t===o.t)return;C.o=o;try{localStorage.setItem(K,JSON.stringify(o));/* trang không nạp vuon.js (góc IELTS) đọc các khoá này */for(const[k,n]of[['v','pu-vuon'],['troi','pu-troi'],['tet','pu-tet'],['roi','pu-snow'],['canh','pu-canh-bai']])if(o[k])localStorage.setItem(n,o[k])}catch(e){}ap()},
 lay(ds){const l=(ds||[]).find(x=>x&&x.id===ID);const o=l&&Array.isArray(l.files)&&l.files[0];/* máy vừa lưu xong mà Sheet chưa kịp đổi thì giữ bản mới hơn */if(o&&!(C.o&&C.o.t>o.t))C.dat(o)},
 tai(){return C.p||(C.p=(async()=>{const u=(window.PU_CONFIG||{}).scriptUrl;if(!u)return null;const j=await(await fetch(u+'?action=lessons')).json();C.lay(j.lessons);return j})().catch(e=>{C.p=null;return null}))},
 gom(){const o={t:Date.now()};if(window.VUON)Object.assign(o,VUON.st);if(window.PUM){const s=PUM.state;o.nhac={on:s.on,src:s.src,yt:s.yt,bai:s.bai,tn:s.tn,vol:s.vol,tnvol:s.tnvol}}return o}};
/* chị đổi ở tab trang chủ thì các tab bài học đang mở trên cùng máy đổi theo ngay */
addEventListener('storage',e=>{if(e.key===K&&e.newValue){try{C.o=JSON.parse(e.newValue);ap()}catch(x){}}});
})();
