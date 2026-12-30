/* Nhạc nền của trang làm bài: dùng đúng nhạc vườn của web chính (../pu-music.js + ../ielts/nhac.js), theo bài chị chọn cho cả web.
   GNHAC.nut()  gắn nút Nhạc góc trên · GNHAC.bat()  bật nhạc ở cú bấm Bắt đầu (học sinh đã tự tắt trên máy này thì thôi) */
window.GNHAC=(()=>{const K='pu-giao-nhac',g=k=>{try{return localStorage.getItem(k)}catch(e){return null}};let co=0;
const bat=()=>{if(!co||g(K)==='off'||PUM.on())return;const r=g('pu-nhac-rieng');PUM.set(true);/* máy tự bật, không tính là học sinh tự chỉnh */try{r===null?localStorage.removeItem('pu-nhac-rieng'):localStorage.setItem('pu-nhac-rieng',r)}catch(e){}};
return{chay:0,bat,nut(){if(co||!window.PUM||!window.NHAC)return;co=1;const b=document.createElement('button');b.type='button';b.id='nutnhac';document.body.appendChild(b);NHAC.button(b);
 document.addEventListener('click',e=>{if(e.target.closest('#nhac [data-m=tog]')){try{localStorage.setItem(K,PUM.on()?'off':'on')}catch(x){}}},true);
 /* bộ nhạc chị chọn cho cả web về trễ, có thể đang ghi là tắt: trang này vẫn giữ nhạc đang bật */
 PUM.onChange(()=>{if(GNHAC.chay&&!PUM.on())setTimeout(()=>GNHAC.chay&&bat(),60)})}}})();
