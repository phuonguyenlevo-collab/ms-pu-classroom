// node tools/flyers_world/build.js
// Flyers World = động cơ Starters World (bai/starters-world) + từ vựng Cambridge A2 Flyers chia 12 chủ đề
// → bai/flyers-world/units.js (SW_UNITS + SW_ITEMS = đồ Starters + Movers + Flyers)
// → bai/flyers-world/resto.js (SW_CORD – order đồ chứa)
// → /tmp/fw_speech.json (mọi câu cần giọng, đã viết lại theo ngữ pháp Flyers qua fly.js)
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const ROOT=path.resolve(__dirname,'../..');const OUT=ROOT+'/bai/flyers-world';const SWD=ROOT+'/bai/starters-world';const IMG=ROOT+'/bai/starters-gr/img';
const ld=f=>{eval(fs.readFileSync(f,'utf8'))};

// [từ, mã Twemoji, nghĩa]
const UNITS=[
 {no:1,t:'Animals',vi:'Động vật',W:[['beetle','1fab2','con bọ cánh cứng'],['butterfly','1f98b','con bướm'],['dinosaur','1f995','khủng long'],['eagle','1f985','đại bàng'],
  ['swan','1f9a2','thiên nga'],['tortoise','1f422','con rùa (sống trên cạn)'],['nest','1faba','cái tổ'],['insect','1f41b','côn trùng'],['octopus','1f419','bạch tuộc'],
  ['kangaroo','1f998','chuột túi'],['bat','1f987','con dơi'],['penguin','1f427','chim cánh cụt'],['whale','1f40b','cá voi'],['dolphin','1f42c','cá heo']]},
 {no:2,t:'Clothes',vi:'Quần áo & phụ kiện',W:[['crown','1f451','vương miện'],['gloves','1f9e4','găng tay'],['handbag','1f45c','túi xách'],['ring','1f48d','chiếc nhẫn'],
  ['scarf','1f9e3','khăn quàng cổ'],['trainers','1f45f','giày thể thao'],['purse','1f45b','cái ví (nữ)'],['swimsuit','1fa71','đồ bơi'],['boots','1f462','đôi ủng'],
  ['coat','1f9e5','áo khoác dài'],['glasses','1f453','kính mắt'],['rucksack','1f392','ba lô']]},
 {no:3,t:'Food',vi:'Đồ ăn',W:[['biscuit','1f36a','bánh quy'],['butter','1f9c8','bơ'],['cereal','1f963','ngũ cốc (ăn sáng)'],['chopsticks','1f962','đôi đũa'],
  ['honey','1f36f','mật ong'],['jam','1fad9','mứt'],['salt','1f9c2','muối'],['strawberry','1f353','quả dâu tây'],['pancake','1f95e','bánh kếp'],['pizza','1f355','bánh pizza'],
  ['noodles','1f35c','mì sợi'],['sandwich','1f96a','bánh mì kẹp']]},
 {no:4,t:'Health',vi:'Sức khoẻ',W:[['ambulance','1f691','xe cứu thương'],['medicine','1f48a','thuốc'],['plaster','1fa79','miếng băng dán'],['temperature','1f321','nhiệt độ, sốt'],
  ['headache','1f915','đau đầu'],['cold','1f927','cảm lạnh'],['cough','1f637','ho'],['toothache','1f9b7','đau răng'],['doctor','1f9d1-200d-2695','bác sĩ'],
  ['nurse','1f469-200d-2695','y tá'],['hospital','1f3e5','bệnh viện'],['wheelchair','1f9bd','xe lăn']]},
 {no:5,t:'Home & materials',vi:'Đồ trong nhà & chất liệu',W:[['toothbrush','1faa5','bàn chải đánh răng'],['soap','1f9fc','xà phòng'],['mirror','1fa9e','cái gương'],
  ['candle','1f56f','cây nến'],['envelope','2709','phong bì'],['key','1f511','chìa khoá'],['scissors','2702','cái kéo'],['clock','1f570','đồng hồ treo'],
  ['wood','1fab5','gỗ'],['paper','1f4c4','giấy'],['gold','1f947','vàng'],['silver','1f948','bạc']]},
 {no:6,t:'Places',vi:'Nơi chốn trong thành phố',W:[['airport','1f6eb','sân bay'],['museum','1f3db','viện bảo tàng'],['post office','1f3e4','bưu điện'],
  ['police station','1f693','đồn cảnh sát'],['hotel','1f3e8','khách sạn'],['theatre','1f3ad','nhà hát'],['university','1f393','trường đại học'],['factory','1f3ed','nhà máy'],
  ['fire station','1f692','trạm cứu hoả'],['station','1f689','nhà ga'],['bridge','1f309','cây cầu'],['stadium','1f3df','sân vận động']]},
 {no:7,t:'School',vi:'Trường học & môn học',W:[['dictionary','1f4d6','từ điển'],['diary','1f4d4','nhật ký'],['calendar','1f4c5','lịch'],['notebook','1f4d3','sổ tay'],
  ['science','1f52c','môn khoa học'],['geography','1f30f','môn địa lý'],['history','1f3fa','môn lịch sử'],['maths','1f9ee','môn toán'],['art','1f3a8','môn mỹ thuật'],
  ['music','1f3b5','âm nhạc'],['ruler','1f4cf','thước kẻ'],['backpack','1f392','cặp sách']]},
 {no:8,t:'Work',vi:'Nghề nghiệp',W:[['artist','1f9d1-200d-1f3a8','hoạ sĩ'],['astronaut','1f9d1-200d-1f680','phi hành gia'],['cook','1f9d1-200d-1f373','đầu bếp'],
  ['farmer','1f9d1-200d-1f33e','nông dân'],['mechanic','1f9d1-200d-1f527','thợ máy'],['scientist','1f9d1-200d-1f52c','nhà khoa học'],['singer','1f9d1-200d-1f3a4','ca sĩ'],
  ['firefighter','1f9d1-200d-1f692','lính cứu hoả'],['police officer','1f46e','cảnh sát'],['pilot','1f9d1-200d-2708','phi công'],['king','1fac5','nhà vua'],
  ['businesswoman','1f469-200d-1f4bc','nữ doanh nhân']]},
 {no:9,t:'Sports & leisure',vi:'Thể thao & giải trí',W:[['chess','265f','cờ vua'],['violin','1f3bb','đàn vi-ô-lông'],['drum','1f941','cái trống'],['trumpet','1f3ba','kèn trumpet'],
  ['skiing','26f7','trượt tuyết'],['ice skates','26f8','giày trượt băng'],['skateboard','1f6f9','ván trượt'],['golf','26f3','môn gôn'],['hockey','1f3d1','khúc côn cầu'],
  ['sledge','1f6f7','xe trượt tuyết'],['tent','26fa','cái lều'],['kite','1fa81','con diều']]},
 {no:10,t:'Weather & seasons',vi:'Thời tiết & mùa',W:[['spring','1f338','mùa xuân'],['summer','1f3d6','mùa hè'],['autumn','1f342','mùa thu'],['winter','26c4','mùa đông'],
  ['fog','1f32b','sương mù'],['storm','26c8','cơn bão'],['rainbow','1f308','cầu vồng'],['ice','1f9ca','băng, đá'],['lightning','26a1','tia chớp'],['cloud','2601','đám mây'],
  ['wind','1f32c','gió'],['snow','2744','tuyết']]},
 {no:11,t:'Transport',vi:'Phương tiện',W:[['helicopter','1f681','trực thăng'],['rocket','1f680','tên lửa'],['taxi','1f695','xe taxi'],['underground','1f687','tàu điện ngầm'],
  ['motorbike','1f3cd','xe máy'],['ship','1f6a2','tàu thuỷ'],['plane','2708','máy bay'],['bicycle','1f6b2','xe đạp'],['tractor','1f69c','máy kéo'],['lorry','1f69b','xe tải'],
  ['fire engine','1f692','xe cứu hoả'],['train','1f686','tàu hoả']]},
 {no:12,t:'The world around us',vi:'Thế giới quanh ta',W:[['desert','1f3dc','sa mạc'],['forest','1f332','khu rừng'],['island','1f3dd','hòn đảo'],['mountain','26f0','ngọn núi'],
  ['volcano','1f30b','núi lửa'],['planet','1fa90','hành tinh'],['star','2b50','ngôi sao'],['moon','1f319','mặt trăng'],['wave','1f30a','con sóng'],['river','1f3de','dòng sông'],
  ['space','1f30c','vũ trụ'],['sky','1f305','bầu trời']]}];

// ---------- hình: tải Twemoji còn thiếu vào kho chung ----------
const NEED=new Set();UNITS.forEach(U=>U.W.forEach(w=>w[1].split(/[+*]/).forEach(c=>NEED.add(c))));
const own=new Set(fs.readdirSync(SWD+'/img').map(f=>f.replace('.svg','')));
for(const c of NEED){const f=`${IMG}/${c}.svg`;if(own.has(c)||fs.existsSync(f))continue;
  try{execSync(`curl -sf -o "${f}" https://raw.githubusercontent.com/jdecked/twemoji/main/assets/svg/${c}.svg`);console.log('img',c)}catch(e){console.log('MISSING',c)}}

// ---------- đồ vật có giá: Starters + Movers + Flyers ----------
global.window={};ld(ROOT+'/bai/movers-world/units.js');const ITEMS=Object.assign({},window.SW_ITEMS);
const F={biscuit:{k:'food',p:1},butter:{k:'food',c:'m',p:2},cereal:{k:'food',c:'m',p:3},honey:{k:'food',c:'m',p:4},jam:{k:'food',c:'m',p:3},
 strawberry:{k:'fruit',p:1,pl:'strawberries'},pancake:{k:'food',p:2},pizza:{k:'food',c:'m',p:5},noodles:{k:'food',c:'m',p:3},sandwich:{k:'food',p:3,pl:'sandwiches'},
 gloves:{k:'clothes',c:'m',p:4},scarf:{k:'clothes',p:5,pl:'scarves'},handbag:{k:'clothes',p:9},ring:{k:'toy',p:9},crown:{k:'toy',p:6},trainers:{k:'clothes',c:'m',p:9},
 purse:{k:'clothes',p:6},swimsuit:{k:'clothes',p:7},coat:{k:'clothes',p:9},rucksack:{k:'school',p:8},
 toothbrush:{k:'home',p:2,pl:'toothbrushes'},soap:{k:'home',c:'m',p:1},mirror:{k:'home',p:6},candle:{k:'home',p:2},envelope:{k:'school',p:1},key:{k:'home',p:2},
 scissors:{k:'school',c:'m',p:3},clock:{k:'home',p:8},dictionary:{k:'school',p:7,pl:'dictionaries'},diary:{k:'school',p:4,pl:'diaries'},calendar:{k:'school',p:3},
 notebook:{k:'school',p:2},violin:{k:'toy',p:9},drum:{k:'toy',p:8},trumpet:{k:'toy',p:9},skateboard:{k:'toy',p:9},chess:{k:'toy',c:'m',p:7}};
const CONT={butter:['some butter'],cereal:['a bowl of cereal','two bowls of cereal'],honey:['a jar of honey','two jars of honey'],jam:['a jar of jam','two jars of jam'],
 pizza:['a slice of pizza','two slices of pizza'],noodles:['a bowl of noodles','two bowls of noodles'],gloves:['a pair of gloves','two pairs of gloves'],
 trainers:['a pair of trainers','two pairs of trainers'],scissors:['a pair of scissors'],soap:['a bar of soap','two bars of soap'],chess:['a chess set']};
const an=w=>/^[aeiou]/i.test(w)&&!/^uni/i.test(w)?'an':'a';
const qf=(w,m)=>CONT[w]||(m.c==='m'?['some '+w]:[an(w)+' '+w,'two '+(m.pl||w+'s'),'three '+(m.pl||w+'s')]);
const imgOf=w=>{for(const U of UNITS){const x=U.W.find(v=>v[0]===w);if(x)return x[1]}};
for(const [w,m] of Object.entries(F)){const img=imgOf(w)||(ITEMS[w]&&ITEMS[w].img);if(!img){console.log('no img',w);continue}ITEMS[w]={...m,img,q:qf(w,m)}}
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(OUT+'/units.js','/* sinh tự động bởi tools/flyers_world/build.js – từ vựng Cambridge A2 Flyers theo 12 chủ đề */\n'+
 'window.SW_UNITS='+JSON.stringify(UNITS)+';\nwindow.SW_ITEMS='+JSON.stringify(ITEMS)+';\n');

// ---------- câu thoại Flyers (fly.js vá lên dữ liệu chung) ----------
global.window={};ld(SWD+'/lines.js');ld(SWD+'/mart-data.js');ld(OUT+'/flines.js');
window.SW_RESTO=require(SWD+'/resto-data.js');require(OUT+'/fly.js')(window);
const W=window,R=W.SW_RESTO,ORD=W.SW_ORDER,M=W.SW_MART,CF=W.SW_CFG;
const S=new Set();const add=t=>t&&S.add(String(t).replace(/’/g,"'"));
UNITS.forEach(U=>U.W.forEach(w=>add(w[0])));
Object.values(W.SW_LINES).forEach(add);
// nhà hàng L1–L2: món × số lượng, cặp món trong cùng chủ đề, món + đồ uống
const FOODK=['fruit','veg','food','drink'];const foods=Object.entries(ITEMS).filter(([w,m])=>FOODK.includes(m.k));
const qs2=m=>m.q.slice(0,2);
foods.forEach(([w,m])=>qs2(m).forEach(q=>add(ORD([q]))));
global.window={};ld(SWD+'/units.js');const SU=window.SW_UNITS;global.window={};ld(ROOT+'/bai/movers-world/units.js');const MU=window.SW_UNITS;
[...SU,...MU,...UNITS].forEach(U=>{const fs2=foods.filter(([w])=>U.W.some(x=>x[0]===w));
  for(let i=0;i<fs2.length;i++)for(let j=i+1;j<fs2.length;j++)qs2(fs2[i][1]).forEach(a=>qs2(fs2[j][1]).forEach(b=>add(ORD([a,b]))))});
const drinks=foods.filter(([w,m])=>m.k==='drink');
foods.filter(([w,m])=>m.k!=='drink').forEach(([w,m])=>qs2(m).forEach(a=>drinks.forEach(([dw,dm])=>add(ORD([a,dm.q[0]])))));
// nhà hàng L3 đồ chứa
let seed=31;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pk=a=>a[Math.floor(rnd()*a.length)];
const CF0=foods.filter(([w])=>R.opts(w));const ph=([w,c,n])=>R.phrase(w,ITEMS[w],c,n);
const CORD=[];const key=new Set();const addC=o=>{const s=R.ORDER(o.map(ph));if(key.has(s))return;key.add(s);CORD.push(o);add(s)};
CF0.forEach(([w])=>R.opts(w).forEach(c=>[1,2].forEach(n=>addC([[w,c,n]]))));
const dr=CF0.filter(([w,m])=>m.k==='drink').map(x=>x[0]);
[...SU,...MU,...UNITS].forEach(U=>{const f2=CF0.filter(([w,m])=>m.k!=='drink'&&U.W.some(x=>x[0]===w)).map(x=>x[0]);const pairs=[];
  for(let i=0;i<f2.length;i++)for(let j=i+1;j<f2.length;j++)pairs.push([f2[i],f2[j]]);
  pairs.sort(()=>rnd()-.5).slice(0,16).forEach(([a,b])=>addC([[a,pk(R.opts(a)),rnd()<.4?2:1],[b,pk(R.opts(b)),rnd()<.3?2:1]]));
  f2.forEach(a=>dr.slice().sort(()=>rnd()-.5).slice(0,2).forEach(d=>addC([[a,pk(R.opts(a)),rnd()<.35?2:1],[d,pk(R.opts(d)),1]])))});
fs.writeFileSync(OUT+'/resto.js','/* sinh tự động bởi tools/flyers_world/build.js – order đồ chứa (câu Flyers) */\nwindow.SW_CORD='+JSON.stringify(CORD)+';\n');
// phụ bếp + pha chế
R.chefAll().forEach(ix=>add(R.need(ix.map(i=>R.TOOLS[i]))));R.barAll().forEach(([b,a])=>add(R.drink(b,a)));
R.TOOLS.forEach(t=>add(t.t));R.BASE.forEach(b=>add(b.t));
['bottle','cup','glass','plate','bowl','slice','teaspoon of sugar','spoon of honey','slice of lemon','ice cube'].forEach(add);
// siêu thị
M.all().forEach(add);
// thám tử
{const SP=[['on','bed'],['under','bed'],['on','table'],['under','table'],['on','sofa'],['behind','sofa'],['in','box'],['next to','box'],['on','chair'],['under','chair']];
 Object.entries(ITEMS).filter(([w,m])=>['toy','school','home','clothes','pet'].includes(m.k)).forEach(([w,m])=>{const be=(m.c==='m'&&/s$/.test(w))||w==='glasses'?'are':'is';
  SP.forEach(([p,f])=>add(CF.clue(w,p,f,be,m.k)))})}
// nông trại
{const KINDS={cow:['brown','black','white'],sheep:['white','black','grey'],pig:['pink','brown'],horse:['brown','black','white'],goat:['white','grey','brown'],chicken:['white','brown'],duck:['yellow','white']};
 const pl=w=>w==='sheep'?'sheep':w+'s';const N=['','one','two','three'];
 for(const [k,cs] of Object.entries(KINDS))cs.forEach(c=>{add(CF.feedS(c,k));(k==='duck'?['pond']:['barn','field']).forEach(p=>add(CF.putS('the '+c+' '+k,p)));
  if(k!=='duck')['red','blue','green','yellow'].forEach(p=>{add(CF.putS('the '+c+' '+k,p+' pen'));[2,3].forEach(n=>add(CF.putS(N[n]+' '+c+' '+pl(k),p+' pen')))})})}
// bác sĩ, xe buýt
Object.values(CF.sick).forEach(add);Object.values(CF.HURT).forEach(add);CF.places.forEach(([p])=>{add(CF.busLine(p));add(p)});
// tiệm thời trang
{const COL=['red','blue','green','yellow','pink','purple','orange','brown','black','white'];const IT=['T-shirt','shirt','dress','jacket','jeans','skirt','shoes','socks','hat','bag','glasses'];
 const PLUR=new Set(['jeans','shoes','socks','glasses']);COL.forEach(c=>IT.forEach(w=>add(CF.req((PLUR.has(w)?'':'a ')+c+' '+w))))}
// Adventure Camp
{const SWm={cfg:CF,GAMES:{},$:()=>null,$$:()=>[],esc:s=>s,shuffle:a=>a,pick:a=>a[0]};global.window=global;global.SW_CFG=CF;global.SW=SWm;
 global.A2={K:'#000',R:()=>'',P:()=>'',C:()=>'',E:()=>'',T:()=>'',IMG:()=>'',cloud:()=>''};global.GZ={url:()=>''};const src=fs.readFileSync(SWD+'/g-camp.js','utf8');
 try{ld(SWD+'/camp-art.js')}catch(e){}
 try{eval(src)}catch(e){console.log('camp eval',e.message)}
 if(window.SW_CAMP)window.SW_CAMP.all().forEach(add);else console.log('NO CAMP')}
fs.writeFileSync('/tmp/fw_speech.json',JSON.stringify([...S]));
console.log('units',UNITS.map(u=>u.no+':'+u.W.length).join(' '),'items',Object.keys(ITEMS).length,'cord',CORD.length,'speech',S.size);
