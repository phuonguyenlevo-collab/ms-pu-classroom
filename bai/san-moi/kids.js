/* Tên học sinh → nam/nữ + dáng nhân vật (chép từ game Bắt cóc, giữ nguyên cách đoán tên). window.KIDS */
(function(){
const pick=a=>a[Math.random()*a.length|0];
const strip=s=>s.toLowerCase().normalize('NFC').trim();
const NU=new Set('uyên hương hân linh trang thảo my mỹ ngọc nhi vy vi quỳnh trâm trinh thuỷ thủy thuý thúy loan lan hoa hồng hạnh hiền huyền hằng hà nga ngân như nhung nguyệt oanh phượng phụng quyên sương thơ thư thuỳ thùy thương tiên trúc tuyết vân xuân yến ánh diễm diệp diệu dung duyên giang châu chi cúc đào đoan hoài khuê kiều lam lê liên ly mai mẫn miên na nghi nương tâm thanh thi thoa trà uyển đan cát bích băng hiếu-nữ gấm kim khánh-nữ trân tú-nữ nhã vịnh yên ân-nữ ruby anna lisa lucy mary rose jenny emma lily sophia bella julia sara sarah alice hannah mia amy daisy jane kate nancy helen anh thy như-ý ý an-nữ nhiên hảo xoan mận lài thắm thu hậu-nữ lài phương di'.split(' '));
const NAM=new Set('quân tường khôi hùng dũng cường tuấn minh nam long phong phúc phát đạt đức duy khoa khang huy hoàng hiếu hải hào hưng kiên kiệt lâm lộc luân mạnh nghĩa nguyên nhân nhật phú quang quốc quý sang sơn tài tân thái thắng thành thiên thiện thịnh thông tiến tín toàn trí triết trọng trung trường tú tùng vinh vũ vương việt bách bảo bình chiến chính công cương danh điền đăng đông giáp hậu hiển hoà hòa huân khải khánh khiêm khương lợi lực nghị ninh phước sỹ sĩ tấn thạch thuận tính tiệp trình trực văn vỹ vĩ ân an kha tom peter john david nick jack ben leo max tony bill sam kevin dũ quyết sinh dương'.split(' '));
function guessG(n){const p=strip(n).split(/\s+/);if(p.includes('thị'))return'f';if(p.length>2&&p.includes('văn'))return'm';const l=p[p.length-1],m=p[p.length-2]||'';
 if(['anh','phương','thanh','an','tú','khánh','ân','bảo','minh','ngọc','thiên','châu','giang','hà','kim','hiếu','tâm','xuân','dương','nguyên','lâm','lam'].includes(l)){ /* tên dùng cho cả hai → xem chữ lót */
  if(/^(cẩm|ngọc|quỳnh|phương|lan|vân|mai|trâm|kim|diệu|bảo-?|thuỳ|thùy|hồng|mỹ|hoài|trúc|tú|uyên|hà|minh-?|ái|nhã|thiên-?|cát|thảo|tường|kỳ|châu|quế)$/.test(m)&&!(m==='tú'&&l==='anh'&&false))return'f';
  if(/^(đức|tuấn|hoàng|việt|quốc|nhật|duy|quang|thế|hữu|văn|gia|trung|đình|công|hải|xuân|chí|thành|minh|thiên|bảo)$/.test(m))return'm'}
 if(NU.has(l)&&!NAM.has(l))return'f';if(NAM.has(l)&&!NU.has(l))return'm';return NU.has(l)?'f':'m'}
const TOPC=['#ffd23f','#5bc0eb','#ff8fb3','#3fb68b','#ff8a2b','#b48cf2','#e8453c','#3567c9','#ffffff','#7a9a5a'];
const HM=['boy','messy','curtain','side','spiky','bowl'],HF=['long','bob','pony','pig','braids','wavy','bun','curly'],TM=['tee','stripe','hoodie','polo','jacket','track','sweater','blazer','overall','vest'],TF=['heart','cardigan','sailor','stripe','sweater','overall','tee','hoodie','blazer','jacket'];
/* mỗi bạn 1 dáng: kiểu tóc + kiểu áo + màu áo không trùng nhau trong lớp */
function mkLook(g,used){for(let t=0;t<400;t++){const f=g==='f';const o={skin:pick(['#ffe2cc','#ffe2cc','#f8d1b0','#e8b48c']),hair:pick(f?HF:HM),hairC:pick(['#1f1a17','#1f1a17','#4a3326','#8a5a32']),top:pick(f?TF:TM),topC:pick(TOPC),bottom:pick(f?['skirt','dress','jeans','shorts']:['pants','jeans','shorts']),pantsC:pick(['#3d5a98','#8a5a32','#c9a27a','#7a9a5a','#b48cf2','#e8453c']),shoe:pick(['#ffffff','#e8453c','#ffd23f','#3567c9']),hat:'',hatC:pick(TOPC),acc:[]};
  o.top2=o.topC==='#ffffff'?pick(['#e8453c','#3567c9','#3fb68b']):'#ffffff';if(o.bottom==='dress'){o.pantsC=o.topC}
  if(Math.random()<.3)o.hat=pick(f?['bow','band','beret','bucket']:['cap','beanie','bucket','newsboy']);if(Math.random()<.28)o.acc.push('glasses');if(f&&Math.random()<.4)o.acc.push(pick(['earring','clip','necklace']));if(Math.random()<.2)o.acc.push('backpack');
  const a=o.hair+o.topC,b=o.top+o.topC,c=o.hair+o.top;if(t<300&&(used.has(a)||used.has(b)||used.has(c)))continue;used.add(a);used.add(b);used.add(c);return o}}
window.KIDS={strip,guessG,mkLook};
})();
