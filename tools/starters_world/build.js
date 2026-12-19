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
function qf(w,m){ // 3 dạng số lượng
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
const FIX=Object.values(require('../../bai/starters-world/lines.js'));FIX.forEach(s=>S.add(s));
for(let n=1;n<=40;n++)S.add(`That's ${n} dollars, please.`);
fs.writeFileSync('/tmp/sw_speech.json',JSON.stringify([...S]));
console.log('units',UNITS.length,'items',Object.keys(ITEMS).length,'speech',S.size);
