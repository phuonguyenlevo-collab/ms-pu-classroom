// node tools/movers_world/build.js
// Movers World = động cơ Starters World (bai/starters-world) + từ vựng 9 unit Super Minds 3 (bai/movers-sm/uNN/data.js)
// → bai/movers-world/units.js  (SW_UNITS: chỉ danh từ có hình; SW_ITEMS: đồ Movers + đồ Starters)
// → /tmp/mw_speech.json         (chỉ những câu CHƯA có giọng trong bai/starters-world/audio – câu trùng dùng lại)
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const ROOT=path.resolve(__dirname,'../..');const SRC=ROOT+'/bai/movers-sm';const OUT=ROOT+'/bai/movers-world';const SWD=ROOT+'/bai/starters-world';
const hsh=t=>{let h=5381;for(const ch of t)h=(((h*33)>>>0)^ch.codePointAt(0))>>>0;return h.toString(36)};

// Twemoji thay cho ảnh cắt sách khi có hình rõ (game cần hình vật thể tách nền)
const TW={puzzle:'1f9e9',bee:'1f41d',lunch:'1f371',teeth:'1f9b7',
 'apple juice':'1f9c3',roll:'1f956',cheese:'1f9c0',water:'1f4a7',soup:'1f372',vegetables:'1f966',lemonade:'1f34b+1f964',salad:'1f957',picnic:'1f9fa',
 onion:'1f9c5',beans:'1fad8',fish:'1f41f',potato:'1f954',peas:'1fadb',chicken:'1f357',carrot:'1f955',tomato:'1f345',sausage:'1f32d',sandwich:'1f96a',
 mushroom:'1f344',lettuce:'1f96c',watermelon:'1f349',leaves:'1f343',seeds:'1f331',medicine:'1f48a',snake:'1f40d',
 'fire fighter':'1f9d1-200d-1f692','police officer':'1f46e',pilot:'1f9d1-200d-2708',vet:'1f9d1-200d-2695',
 bank:'1f3e6',funfair:'1f3a1',supermarket:'1f6d2','bus station':'1f68c',castle:'1f3f0','café':'2615',map:'1f5fa','car park':'1f17f','bus stop':'1f68f',skyscraper:'1f3d9',
 dolphin:'1f42c',seal:'1f9ad',turtle:'1f422',octopus:'1f419',anchor:'2693',shell:'1f41a',shark:'1f988',sea:'1f30a',ship:'1f6a2',beach:'1f3d6',
 'swimming pool':'1f3ca',cinema:'1f3a6',sofa:'1f6cb','coral reef':'1fab8',ice:'1f9ca',oil:'1f6e2',
 'mobile phone':'1f4f1','electric toothbrush':'1faa5',lift:'1f6d7',torch:'1f526',laptop:'1f4bb','games console':'1f3ae',button:'1f518',sunglasses:'1f576',camera:'1f4f7',lamp:'1f4a1',
 headache:'1f915',cold:'1f927',cough:'1f637',doctor:'1f9d1-200d-2695',nurse:'1f469-200d-2695',hospital:'1f3e5',wheelchair:'1f9bd',crutches:'1fa7c',injection:'1f489',
 'healthy food':'1f957','unhealthy food':'1f354',
 volcano:'1f30b',mountain:'26f0',ticket:'1f39f',stadium:'1f3df',postcard:'1f4ec',camel:'1f42a',
 thunderstorm:'26c8',lightning:'26a1',umbrella:'2602',raincoat:'1f9e5',boots:'1f462',seaside:'1f3d6',statue:'1f5fd','steam train':'1f682',tent:'26fa',
 'picnic basket':'1f9fa','ice cream cart':'1f366'};
// bỏ: từ trừu tượng / tên riêng / không vẽ được thành 1 vật
const SKIP=new Set(['subject','side','angle','triangle','pentagon','hexagon','roots','stems','meal','mess','leather','elves','visitor','fin','tail','scales','pollution',
 'climate change','plastic','gadget','cave painting','charcoal','rock powder','twig','ceiling','idea','trick','message','operation','fresh air','wonder','continent',
 'finders','friends – friendship','change','reef','the Amazon','tower','airport tower','high','market square','fruit','cage','harbour','cleaner','shoemaker',
 'earache','toothache','stomach-ache','exercise','sleep','rest']);
const UNITS=[];const NEED=new Set();
for(const d of fs.readdirSync(SRC).filter(x=>/^u\d+$/.test(x)).sort()){
  global.window={};eval(fs.readFileSync(`${SRC}/${d}/data.js`,'utf8'));const U=window.UNIT;const seen=new Set();
  const W=[];for(const w of U.W){let word=w[0].split(' – ')[0].trim();
    if(!/^n/.test(w[2]||'')||SKIP.has(w[0])||SKIP.has(word)||/^[A-Z]/.test(word)||/^the /.test(word)||seen.has(word))continue;
    let img=TW[word]||w[4];
    if(img.startsWith('s:'))continue;
    if(img.startsWith('b:'))img=`../movers-sm/${d}/img/${img.slice(2)}.jpg`;
    else img.split(/[+*]/).forEach(c=>{if(/^[0-9a-f-]+$/.test(c))NEED.add(c)});
    seen.add(word);W.push([word,img,w[3]])}
  UNITS.push({no:U.no,t:U.title,vi:U.vi,W});
}
// Twemoji còn thiếu → tải về bai/starters-gr/img (kho hình dùng chung)
const own=new Set(fs.readdirSync(SWD+'/img').map(f=>f.replace('.svg','')));
for(const c of NEED){const f=`${ROOT}/bai/starters-gr/img/${c}.svg`;if(own.has(c)||fs.existsSync(f))continue;
  if(fs.existsSync(`${SRC}/img/${c}.svg`)){fs.copyFileSync(`${SRC}/img/${c}.svg`,f);continue}
  try{execSync(`curl -sf -o "${f}" https://raw.githubusercontent.com/jdecked/twemoji/main/assets/svg/${c}.svg`);console.log('img',c)}catch(e){console.log('MISSING',c)}}

// ---------- đồ vật có nhãn: lấy toàn bộ đồ của Starters + đồ Movers ----------
global.window={};eval(fs.readFileSync(SWD+'/units.js','utf8'));const ITEMS=Object.assign({},window.SW_ITEMS);
const M={roll:{k:'food',p:1},cheese:{k:'food',c:'m',p:2},soup:{k:'food',p:3},vegetables:{k:'veg',c:'m',p:2},salad:{k:'food',p:3},peas:{k:'veg',c:'m',p:1},
 chicken:{k:'food',p:4},fish:{k:'food',p:4,pl:'fish'},sandwich:{k:'food',p:3,pl:'sandwiches'},mushroom:{k:'veg',p:1},lettuce:{k:'veg',p:1},'apple juice':{k:'drink',c:'m',p:2},
 onion:{k:'veg',p:1},potato:{k:'veg',p:1,pl:'potatoes'},carrot:{k:'veg',p:1},tomato:{k:'veg',p:1,pl:'tomatoes'},sausage:{k:'food',p:2},watermelon:{k:'fruit',p:3},
 beans:{k:'food',c:'m',p:2},water:{k:'drink',c:'m',p:1},lemonade:{k:'drink',c:'m',p:2},
 'mobile phone':{k:'home',p:9},'electric toothbrush':{k:'home',p:6,pl:'electric toothbrushes'},torch:{k:'home',p:3,pl:'torches'},laptop:{k:'home',p:9},
 'games console':{k:'toy',p:9},camera:{k:'toy',p:9},lamp:{k:'home',p:5},puzzle:{k:'toy',p:3},
 sunglasses:{k:'clothes',c:'m',p:5},raincoat:{k:'clothes',p:8},boots:{k:'clothes',c:'m',p:9},umbrella:{k:'home',p:4},
 shell:{k:'toy',p:1},postcard:{k:'school',p:1},ticket:{k:'school',p:2}};
const CONT={soup:['a bowl of soup','two bowls of soup'],salad:['a bowl of salad','two bowls of salad'],chicken:['a plate of chicken','two plates of chicken'],
 fish:['a plate of fish','two plates of fish'],'apple juice':['a glass of apple juice','two glasses of apple juice'],cheese:['some cheese'],vegetables:['some vegetables'],
 peas:['some peas'],beans:['some beans'],water:['a bottle of water','two bottles of water'],lemonade:['a glass of lemonade','two glasses of lemonade']};
const an=w=>/^[aeiou]/i.test(w)&&!/^uni/i.test(w)?'an':'a';
const qf=(w,m)=>CONT[w]||(m.c==='m'?['some '+w]:[an(w)+' '+w,'two '+(m.pl||w+'s'),'three '+(m.pl||w+'s')]);
const imgOf=w=>{for(const U of UNITS){const x=U.W.find(v=>v[0]===w);if(x)return x[1]}return TW[w]};
for(const [w,m] of Object.entries(M)){const img=imgOf(w)||(ITEMS[w]&&ITEMS[w].img);if(!img)continue;ITEMS[w]={...m,img,q:qf(w,m)}}
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(OUT+'/units.js','/* sinh tự động bởi tools/movers_world/build.js – từ vựng 9 unit Super Minds 3 (Movers) */\n'+
 'window.SW_UNITS='+JSON.stringify(UNITS)+';\nwindow.SW_ITEMS='+JSON.stringify(ITEMS)+';\n');

// ---------- câu cần thu âm ----------
const S=new Set();const MV=new Set(Object.keys(M));
UNITS.forEach(U=>U.W.forEach(w=>S.add(w[0])));
const FOODK=['fruit','veg','food','drink'];const ORD=require(SWD+'/order.js');const qs2=it=>it.q.slice(0,2);
const foods=Object.entries(ITEMS).filter(([w,m])=>FOODK.includes(m.k));
foods.forEach(([w,m])=>qs2(m).forEach(q=>S.add(ORD([q]))));
UNITS.forEach(U=>{const fs=foods.filter(([w])=>U.W.some(x=>x[0]===w));
  for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++)qs2(fs[i][1]).forEach(a=>qs2(fs[j][1]).forEach(b=>S.add(ORD([a,b])))) });
const drinks=foods.filter(([w,m])=>m.k==='drink');
foods.filter(([w,m])=>m.k!=='drink'&&MV.has(w)).forEach(([w,m])=>qs2(m).forEach(a=>drinks.forEach(([dw,dm])=>S.add(ORD([a,dm.q[0]])))));
Object.entries(ITEMS).forEach(([w,m])=>{if(MV.has(w))m.q.forEach(q=>S.add(q))});
Object.entries(ITEMS).filter(([w,m])=>m.k==='clothes').forEach(([w,m])=>S.add(`Do you want to try on ${/s$/.test(w)&&m.c==='m'?'these':'this'} ${w}?`));
{const SP=[['on','bed'],['under','bed'],['on','table'],['under','table'],['on','sofa'],['behind','sofa'],['in','box'],['next to','box'],['on','chair'],['under','chair']];
 Object.entries(ITEMS).filter(([w,m])=>MV.has(w)&&['toy','school','home','clothes','pet'].includes(m.k)).forEach(([w,m])=>{const be=(m.c==='m'&&/s$/.test(w))?'are':'is';SP.forEach(([p,f])=>S.add(`The ${w} ${be} ${p} the ${f}.`))})}
{const PL={fish:'fish',sheep:'sheep',teeth:'teeth',leaves:'leaves',crutches:'crutches',boots:'boots',sunglasses:'sunglasses',beans:'beans',peas:'peas',
  potato:'potatoes',tomato:'tomatoes',sandwich:'sandwiches',torch:'torches',bus:'buses',box:'boxes',starfish:'starfish',octopus:'octopuses',café:'cafés',
  'fire fighter':'fire fighters','police officer':'police officers'};
 const pl=w=>PL[w]||(/(s|sh|ch|x)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s');
 UNITS.forEach(U=>U.W.forEach(([w])=>{if(!/^[a-z]+$/.test(w))return;S.add(`Where's the ${w}?`);S.add(`How many ${pl(w)} can you see?`)}))}
// Movers: bác sĩ (bị ốm gì) + hướng dẫn viên (địa điểm thị trấn) + câu thoại riêng
global.window={};eval(fs.readFileSync(OUT+"/mlines.js","utf8"));const CF=window.SW_CFG;
Object.values(CF.sick).forEach(s=>S.add(s));CF.places.forEach(([p])=>{S.add(`Can you take me to the ${p}, please?`);S.add(p)});
// bỏ câu đã có giọng ở Starters World
const have={};for(const v of 'hb')have[v]=new Set(fs.readdirSync(SWD+'/audio/'+v).map(f=>f.replace('.mp3','')));
const NEW=[...S].map(t=>t.replace(/’/g,"'")).filter(t=>!(have.h.has(hsh(t))&&have.b.has(hsh(t))));
fs.writeFileSync('/tmp/mw_speech.json',JSON.stringify(NEW));
console.log('units',UNITS.map(u=>u.no+':'+u.W.length).join(' '),'items',Object.keys(ITEMS).length,'speech',S.size,'new',NEW.length);
