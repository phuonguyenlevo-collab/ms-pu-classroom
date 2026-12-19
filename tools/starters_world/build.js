// node tools/starters_world/build.js
// Gom từ vựng 16 unit Starters (bai/starters-gr/uNN/data.js) → bai/starters-world/units.js
// + gắn nhãn đồ ăn / đồ mua sắm / giá tiền cho game Nhà hàng & Siêu thị
// + in danh sách câu cần thu âm → /tmp/sw_speech.json
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const SRC=ROOT+'/bai/starters-gr';const OUT=ROOT+'/bai/starters-world';
global.window={};const UNITS=[];
for(const d of fs.readdirSync(SRC).filter(x=>/^u\d+$/.test(x)).sort()){
  eval(fs.readFileSync(`${SRC}/${d}/data.js`,'utf8'));const U=window.UNIT;
  UNITS.push({no:U.no,t:U.title,vi:U.vi,W:U.W.map(w=>[w[0],w[4],w[3]])});
}
// k: loại · c: 'n' đếm được | 'm' không đếm / số nhiều sẵn · p: giá ($) · pl: số nhiều đặc biệt
const M={
 // trái cây & rau
 apple:{k:'fruit',p:1},orange:{k:'fruit',p:1},banana:{k:'fruit',p:1},pear:{k:'fruit',p:1},mango:{k:'fruit',p:2,pl:'mangoes'},
 pineapple:{k:'fruit',p:3},grapes:{k:'fruit',c:'m',p:2},lemon:{k:'fruit',p:1},watermelon:{k:'fruit',p:3},coconut:{k:'fruit',p:2},
 potato:{k:'veg',p:1,pl:'potatoes'},carrot:{k:'veg',p:1},onion:{k:'veg',p:1},tomato:{k:'veg',p:1,pl:'tomatoes'},
 // món ăn
 bread:{k:'food',c:'m',p:1},rice:{k:'food',c:'m',p:2},burger:{k:'food',p:4},chips:{k:'food',c:'m',p:2},egg:{k:'food',p:1},
 beans:{k:'food',c:'m',p:2},cake:{k:'food',p:3},chocolate:{k:'food',c:'m',p:2},sweets:{k:'food',c:'m',p:1},sausage:{k:'food',p:2},
 'ice cream':{k:'food',p:2},
 // đồ uống
 juice:{k:'drink',c:'m',p:2},milk:{k:'drink',c:'m',p:1},lemonade:{k:'drink',c:'m',p:2},water:{k:'drink',c:'m',p:1},'orange juice':{k:'drink',c:'m',p:2},
 // quần áo
 shirt:{k:'clothes',p:6},'T-shirt':{k:'clothes',p:4},jeans:{k:'clothes',c:'m',p:8},dress:{k:'clothes',p:9,pl:'dresses'},socks:{k:'clothes',c:'m',p:2},
 shoes:{k:'clothes',c:'m',p:9},hat:{k:'clothes',p:3},glasses:{k:'clothes',c:'m',p:5},handbag:{k:'clothes',p:7},bag:{k:'clothes',p:5},
 jacket:{k:'clothes',p:9},watch:{k:'clothes',p:8,pl:'watches'},skirt:{k:'clothes',p:6},
 // đồ chơi & đồ dùng
 kite:{k:'toy',p:4},ball:{k:'toy',p:3},football:{k:'toy',p:5},basketball:{k:'toy',p:5},doll:{k:'toy',p:6},robot:{k:'toy',p:9},
 balloon:{k:'toy',p:1},camera:{k:'toy',p:9},guitar:{k:'toy',p:9},bike:{k:'toy',p:9},present:{k:'toy',p:5},
 book:{k:'school',p:3},pen:{k:'school',p:1},pencil:{k:'school',p:1},ruler:{k:'school',p:1},crayon:{k:'school',p:1},
 clock:{k:'home',p:6},radio:{k:'home',p:7},phone:{k:'home',p:9},umbrella:{k:'home',p:4},box:{k:'home',p:1,pl:'boxes'},
 mirror:{k:'home',p:5},picture:{k:'home',p:4},
 // cửa hàng thú cưng
 cat:{k:'pet',p:9},dog:{k:'pet',p:9},bird:{k:'pet',p:6},fish:{k:'pet',p:2,pl:'fish'},frog:{k:'pet',p:3},duck:{k:'pet',p:5},
 lizard:{k:'pet',p:4},spider:{k:'pet',p:2},snake:{k:'pet',p:8},
};
const SKIPIMG={'fish':'1f3a3','mouse':'',}; // fish (câu cá) không phải thú
const an=w=>/^[aeiou]/i.test(w)&&!/^uni/i.test(w)?'an':'a';
const plural=(w,m)=>m.pl||(w+'s');
// 19/12: đồ uống / đồ không đếm được gọi theo ly, chai, tô… cho tự nhiên (chị góp ý)
const CONT={rice:['a bowl of rice','two bowls of rice'],milk:['a glass of milk','two glasses of milk'],water:['a bottle of water','two bottles of water'],
 juice:['a glass of juice','two glasses of juice'],lemonade:['a glass of lemonade','two glasses of lemonade'],'orange juice':['a glass of orange juice','two glasses of orange juice'],
 chips:['a plate of chips','two plates of chips'],chocolate:['a bar of chocolate','two bars of chocolate'],bread:['some bread'],beans:['some beans'],grapes:['some grapes'],sweets:['some sweets']};
function qf(w,m){ // dạng số lượng
  if(CONT[w])return CONT[w];
  if(m.c==='m')return ['some '+w];
  return [an(w)+' '+w,'two '+plural(w,m),'three '+plural(w,m)];
}
const ITEMS={};
for(const U of UNITS)for(const [w,img] of U.W){const m=M[w];if(!m||ITEMS[w])continue;if(SKIPIMG[w]===img)continue;
  ITEMS[w]={...m,img,q:qf(w,m)}}
// đảm bảo đủ món (lấy từ unit nào có)
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(OUT+'/units.js','/* sinh tự động bởi tools/starters_world/build.js – từ vựng 16 unit Get Ready for Starters */\n'+
 'window.SW_UNITS='+JSON.stringify(UNITS)+';\nwindow.SW_ITEMS='+JSON.stringify(ITEMS)+';\n');
// ---------- câu cần thu âm ----------
const S=new Set();
UNITS.forEach(U=>U.W.forEach(w=>S.add(w[0])));
for(const [w,m] of Object.entries(ITEMS)){
  m.q.forEach(q=>S.add(q));
  if(['fruit','veg','food','drink'].includes(m.k))m.q.forEach(q=>{S.add(`I'd like ${q}, please.`);S.add(`Can I have ${q}, please?`)});
}
// câu gọi món nói liền 1 câu (dùng chung công thức với g-restaurant.js: SW.order)
const ORD=require('../../bai/starters-world/order.js');
const FOODK=['fruit','veg','food','drink'];
const qs2=it=>it.q.slice(0,2);
const ORDERS=new Set();
const foods=Object.entries(ITEMS).filter(([w,m])=>FOODK.includes(m.k));
foods.forEach(([w,m])=>qs2(m).forEach(q=>ORDERS.add(ORD([q]))));
UNITS.forEach(U=>{const fs=foods.filter(([w])=>U.W.some(x=>x[0]===w));
  for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++)qs2(fs[i][1]).forEach(a=>qs2(fs[j][1]).forEach(b=>ORDERS.add(ORD([a,b])))) });
const drinks=foods.filter(([w,m])=>m.k==='drink');
foods.filter(([w,m])=>m.k!=='drink').forEach(([w,m])=>qs2(m).forEach(a=>drinks.forEach(([dw,dm])=>ORDERS.add(ORD([a,dm.q[0]])))));
ORDERS.forEach(x=>S.add(x));
// cửa hàng: thử đồ + giá
Object.entries(ITEMS).filter(([w,m])=>m.k==='clothes').forEach(([w,m])=>S.add(`Do you want to try on ${/s$/.test(w)&&m.c==='m'?'these':'this'} ${w}?`));
for(let n=1;n<=40;n++)S.add(`It's ${n} dollars.`);
console.log('orders',ORDERS.size);
const FIX=Object.values(require('../../bai/starters-world/lines.js'));FIX.forEach(s=>S.add(s));
for(let n=1;n<=40;n++)S.add(`That's ${n} dollars, please.`);

// ---------- 19/12 tối: câu cho các game mới ----------
{ // Thám tử: The X is <prep> the <furniture>.
  const SP=[['on','bed'],['under','bed'],['on','table'],['under','table'],['on','sofa'],['behind','sofa'],['in','box'],['next to','box'],['on','chair'],['under','chair']];
  Object.entries(ITEMS).filter(([w,m])=>['toy','school','home','clothes','pet'].includes(m.k)).forEach(([w,m])=>{const be=(m.c==='m'&&/s$/.test(w))||w==='glasses'?'are':'is';SP.forEach(([p,f])=>S.add(`The ${w} ${be} ${p} the ${f}.`))});
}
{ // Nông trại
  const n2w=['zero','one','two','three','four','five'];const PL={sheep:'sheep'};
  const PLACE={field:['cow','sheep','goat','horse','chicken'],pond:['duck','frog'],barn:['dog','cat','horse','cow']};
  for(const [pl,an] of Object.entries(PLACE))an.forEach(w=>{for(let n=1;n<=5;n++){const ph=n===1?(/^[aeiou]/.test(w)?'an ':'a ')+w:n2w[n]+' '+(PL[w]||w+'s');S.add(`Put ${ph} in the ${pl}.`)}});
  ['cow','sheep','goat','horse','chicken','duck','frog','dog','cat'].forEach(w=>S.add(w));
}
// Bác sĩ
['hair','face','eye','ear','nose','mouth','arm','hand','leg','foot'].forEach(p=>{S.add(`My ${p} hurts!`);S.add(p)});
// Hướng dẫn viên
['zoo','park','beach','school','shop','house','playground','garden','flat'].forEach(p=>S.add(`Can you take me to the ${p}, please?`));
// Tiệm thời trang
{const COL=['red','blue','green','yellow','pink','purple','orange','brown','black','white'];const IT=['T-shirt','shirt','dress','jacket','jeans','skirt','shoes','socks','hat','bag','glasses'];const PLU=new Set(['jeans','shoes','socks','glasses']);
 COL.forEach(c=>{S.add(c);IT.forEach(w=>S.add(`I want ${PLU.has(w)?'':'a '}${c} ${w}.`))});IT.forEach(w=>S.add(w))}
// Nói theo tranh
{const PL={mouse:'mice',fish:'fish',sheep:'sheep',child:'children',man:'men',woman:'women',foot:'feet',bus:'buses',box:'boxes',watch:'watches',dress:'dresses',potato:'potatoes',tomato:'tomatoes',mango:'mangoes'};
 const pl=w=>PL[w]||(/(s|sh|ch|x)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s');
 UNITS.forEach(U=>U.W.forEach(([w])=>{if(!/^[a-z]+$/i.test(w))return;S.add(`Where's the ${w}?`);S.add(`How many ${pl(w)} can you see?`)}));
 ['one','two','three','four','five','six'].forEach(n=>S.add(n))}
fs.writeFileSync('/tmp/sw_speech.json',JSON.stringify([...S]));
console.log('units',UNITS.length,'items',Object.keys(ITEMS).length,'speech',S.size);
