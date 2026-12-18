// Dựng 3 bài Revision (r01–r03) từ dữ liệu các unit + phần tự soạn theo trang Revision của sách.
// Chạy: node tools/starters_gr/revision.js   (từ gốc repo)
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../../bai/starters-gr');
global.window={};const UN={};
for(let i=0;i<16;i++){const u='u'+String(i).padStart(2,'0');delete require.cache[require.resolve(path.join(ROOT,u,'data.js'))];require(path.join(ROOT,u,'data.js'));UN[u]=window.UNIT}
const cl=o=>JSON.parse(JSON.stringify(o));
function word(w,from){for(const u of from){const r=UN[u].W.find(x=>x[0]===w);if(r)return r}throw new Error('no word '+w)}
// chọn n câu từ 1 nhóm grammar: mỗi dạng 1 câu trước, rồi thêm cho đủ
function pick(u,g,n){const G=UN[u].G.find(x=>x.id===g);const it=G.items.map(cl);const out=[],seen=new Set();
 for(const x of it){if(!seen.has(x.t)){seen.add(x.t);out.push(x)}}
 for(const x of it){if(out.length>=n)break;if(!out.includes(x)&&x.t!=='order')out.push(x)}
 return out.slice(0,Math.max(n,seen.size)).map(x=>(x._o=it.indexOf(x),x)).sort((a,b)=>a._o-b._o).map(x=>(delete x._o,x))}
// trộn xen kẽ các nhóm, câu 'order' và 'sort' để cuối
function mix(...ls){const a=[],tail=[];let k=0,more=true;while(more){more=false;for(const l of ls){if(l[k]){more=true;(['order','sort'].includes(l[k].t)?tail:a).push(l[k])}}k++}return a.concat(tail)}

const REV=[
{id:'r01',title:'Revision 1',vi:'Ôn tập Hello! – Unit 5',page:'tr. 36–39',from:['u00','u01','u02','u03','u04','u05'],
 W:['cat','duck','frog','goat','sheep','mice','sofa','mirror','clock','bed','bath','garden','sister','grandfather','happy','sad','banana','grapes','onion','mango','shirt','dress','socks','glasses','elephant','umbrella'],
 G:[
 {id:'g1',tab:'Where is it?',t:'Where is it? · in / on / under / next to…',rt:'Ôn giới từ (Unit 1, 2, 5)',
  rule:'Hỏi vị trí: <b>Where’s the … ?</b> (1 vật) · <b>Where are the … ?</b> (nhiều vật).<br><b>in</b> trong · <b>on</b> trên · <b>under</b> dưới · <b>next to</b> bên cạnh · <b>behind</b> phía sau · <b>in front of</b> phía trước · <b>between</b> ở giữa.<br>{{Where’s the cat? It’s on the house.}} {{The frog is in the water.}}',
  items:()=>mix(pick('u01','g3',4),pick('u02','g1',4),pick('u05','g3',3))},
 {id:'g2',tab:'have got · his / her',t:'have got · his / her · this / these',rt:'Ôn Unit 3, 4',
  rule:'<b>I / you / we / they + have got</b> · <b>he / she / it + has got</b>.<br><b>his</b> = của cậu ấy · <b>her</b> = của cô ấy.<br><b>this</b> + 1 vật · <b>these</b> + nhiều vật.<br>{{I’ve got a sister.}} {{Her name’s Anna.}} {{These are grapes.}}',
  items:()=>mix(pick('u03','g1',4),pick('u03','g2',3),pick('u04','g1',4))},
 {id:'g3',tab:'is / are · wearing',t:'is / are · wearing · Would you like…?',rt:'Ôn Unit 1, 4, 5',
  rule:'1 vật → <b>is / It’s</b> · nhiều vật → <b>are / They’re</b>.<br>Mặc gì: <b>He’s wearing a hat. She’s wearing a dress.</b><br>Mời: <b>Would you like a / an / some …? Yes, please. / No, thank you.</b><br>{{They’re red socks.}} {{She’s wearing glasses.}} {{Would you like an orange?}}',
  items:()=>mix(pick('u01','g4',3),pick('u05','g1',3),pick('u05','g2',3),pick('u04','g2',3))},
 {id:'g4',tab:'At the farm',t:'Look at the picture · Nhìn tranh trả lời',rt:'Hoạt động 1–2 trang Revision 1',
  rule:'Nhìn tranh nông trại trong sách (tr. 36) và trả lời câu hỏi.<br>Nhớ: <b>How many … ? → There are …</b> · <b>Where’s … ? → It’s in / on / under …</b><br>{{How many ducks are there? One.}} {{What colour is the cow? It’s black and white.}}',
  items:()=>[
  {t:'mc',q:'Where’s the cat?',pic:{prep:'on',a:'1f408',b:'1f3e0'},o:['under the house','on the house','in the water','next to the tree'],a:1,s:'The cat is on the house.',m:['dưới ngôi nhà','trên ngôi nhà','trong nước','cạnh cái cây']},
  {t:'mc',q:'Where’s the frog?',pic:{prep:'in',a:'1f438',b:'1f30a'},o:['in the water','on the house','behind the tree','under the bed'],a:0,s:'The frog is in the water.',m:['trong nước','trên ngôi nhà','sau cái cây','dưới giường']},
  {t:'mc',q:'What colour is the cow?',pic:'1f404',o:['pink','black and white','green','orange'],a:1,s:'It’s black and white.',m:['hồng','đen và trắng','xanh lá','cam']},
  {t:'tf',q:'The bird is next to the tree.',pic:{prep:'next to',a:'1f426',b:'1f333'},a:true},
  {t:'tf',q:'The fish is on the house.',pic:{prep:'in',a:'1f41f',b:'1f30a'},a:false,fix:'The fish is in the water.'},
  {t:'mc',q:'Where do you have a bath?',pic:'1f6c1',o:['in the garden','in the kitchen','in the bathroom','in the hall'],a:2,s:'In the bathroom.',m:['trong vườn','trong bếp','trong phòng tắm','ở sảnh']},
  {t:'mc',q:'Where’s the sofa?',pic:'1f6cb',o:['in the living room','in the garden','in the bath','on the tree'],a:0,s:'The sofa is in the living room.',m:['trong phòng khách','trong vườn','trong bồn tắm','trên cây']},
  {t:'type',q:'Look! It’s a ___. (🐐)',pic:'1f410',ans:['goat'],s:'Look! It’s a goat.'},
  {t:'sort',bins:['in','on','under'],items:[['The fish is ___ the water.',0,'1f41f','The fish is in the water.'],['The cat is ___ the house.',1,'1f408','The cat is on the house.'],['The ball is ___ the table.',2,'26bd','The ball is under the table.'],['The frog is ___ the pond.',0,'1f438','The frog is in the pond.'],['The bird is ___ the wall.',1,'1f426','The bird is on the wall.']]},
  {t:'order',s:'The duck is next to the frog.',pic:'1f986+1f438',vi:'Con vịt ở cạnh con ếch.'}]}
 ],
 R:[{w:'Anna',s:'Hello! I’m Anna. This is my house.'},{w:'Ben',s:'Wow! It’s big! Where’s your cat?'},{w:'Anna',s:'It’s on the house. Look!'},{w:'Ben',s:'And there are two ducks in the water.'},{w:'Anna',s:'Yes. They’re white and yellow.'},{w:'Ben',s:'Have you got a dog?'},{w:'Anna',s:'No, I haven’t. But I’ve got a goat!'},{w:'Ben',s:'Would you like a banana?'},{w:'Anna',s:'Yes, please. Thank you!'},{img:'1f455',s:'Ben is wearing a blue shirt and red socks.'}]},

{id:'r02',title:'Revision 2',vi:'Ôn tập Unit 6 – Unit 10',page:'tr. 70–73',from:['u06','u07','u08','u09','u10'],
 W:['face','nose','mouth','hair','foot','monster','pen','ruler','teacher','crayon','football','tennis','bike','kick','sing','swim','guitar','piano','breakfast','lunch','dinner','morning','night','park'],
 G:[
 {id:'g1',tab:'has got · can',t:'has got · can / can’t',rt:'Ôn Unit 6, 8',
  rule:'Tả người: <b>She’s got long hair. He’s got big eyes.</b> (1 foot → 2 <b>feet</b>).<br>Khả năng: <b>I can swim. He can’t ride a bike.</b> Hỏi: <b>Can you …? Yes, I can. / No, I can’t.</b><br>{{The monster has got three eyes.}} {{Can you kick a ball? Yes, I can.}}',
  items:()=>mix(pick('u06','g1',4),pick('u08','g1',4),pick('u06','g2',3))},
 {id:'g2',tab:'What’s he doing?',t:'is + -ing · Who’s…?',rt:'Ôn Unit 7, 8',
  rule:'Đang làm gì: <b>am / is / are + V-ing</b>. <b>What’s she doing? She’s writing.</b><br>Chú ý: run → <b>running</b>, ride → <b>riding</b>, swim → <b>swimming</b>.<br>{{Who’s holding a ruler? Bill.}} {{The boys are kicking a ball.}}',
  items:()=>mix(pick('u07','g2',4),pick('u07','g3',3),pick('u08','g2',4))},
 {id:'g3',tab:'like · Do you…?',t:'like + -ing · Do you…? · hằng ngày',rt:'Ôn Unit 9, 10',
  rule:'Sở thích: <b>I like singing. She likes playing the guitar.</b><br>Hằng ngày: <b>I have breakfast in the morning.</b> · <b>in the morning / afternoon / evening</b> · <b>at night</b>.<br>Hỏi: <b>Do you …? Yes, I do. / No, I don’t.</b><br>{{Do you like swimming? Yes, I do.}} {{I watch TV in the evening.}}',
  items:()=>mix(pick('u09','g1',4),pick('u10','g1',3),pick('u10','g2',2),pick('u10','g3',3))},
 {id:'g4',tab:'The monster',t:'Colour the monster · Tô màu quái vật',rt:'Hoạt động 1 trang Revision 2',
  rule:'Đọc và tô màu quái vật trong sách (tr. 70): <b>face – blue, mouth – red, feet – grey, eyes – orange, hands – brown, ears – pink, nose – black, hair – yellow, legs – green, body – purple and pink</b>.<br>{{What colour is its face? It’s blue.}} {{Its feet are grey.}}',
  items:()=>[
  {t:'mc',q:'What colour is the monster’s face?',pic:'1f47e',o:['red','blue','green','pink'],a:1,s:'Its face is blue.',m:['đỏ','xanh dương','xanh lá','hồng']},
  {t:'mc',q:'What colour are its feet?',pic:'1f9b6',o:['grey','yellow','orange','black'],a:0,s:'Its feet are grey.',m:['xám','vàng','cam','đen']},
  {t:'mc',q:'What colour is its mouth?',pic:'1f444',o:['brown','purple','red','white'],a:2,s:'Its mouth is red.',m:['nâu','tím','đỏ','trắng']},
  {t:'mc',q:'What colour are its eyes?',pic:'1f440',o:['blue','orange','pink','green'],a:1,s:'Its eyes are orange.',m:['xanh dương','cam','hồng','xanh lá']},
  {t:'tf',q:'Its hair is yellow.',pic:'1f47e',a:true},
  {t:'tf',q:'Its nose is pink.',pic:'1f443',a:false,fix:'Its nose is black.'},
  {t:'tf',q:'Its legs are green.',pic:'1f9b5',a:true},
  {t:'type',q:'Its hands are ___. (nâu)',pic:'270b',ans:['brown'],s:'Its hands are brown.'},
  {t:'sort',bins:['is','are'],items:[['Its face ___ blue.',0,'1f47e','Its face is blue.'],['Its ears ___ pink.',1,'1f442','Its ears are pink.'],['Its nose ___ black.',0,'1f443','Its nose is black.'],['Its legs ___ green.',1,'1f9b5','Its legs are green.'],['Its body ___ purple and pink.',0,'1f47e','Its body is purple and pink.']]},
  {t:'order',s:'The monster has got orange eyes.',pic:'1f47e',vi:'Con quái vật có đôi mắt màu cam.'}]}
 ],
 R:[{w:'Tom',s:'Look at my monster! It’s got three eyes.'},{w:'Grace',s:'Ha ha! And it’s got a big red mouth.'},{w:'Tom',s:'Can your monster swim?'},{w:'Grace',s:'Yes, it can. But it can’t ride a bike!'},{w:'Tom',s:'What’s it doing now?'},{w:'Grace',s:'It’s playing the guitar and singing.'},{w:'Tom',s:'I like singing too!'},{w:'Grace',s:'Me too! Do you play football in the afternoon?'},{w:'Tom',s:'Yes, I do. I play in the park.'},{img:'1f319',s:'At night, the monster is sleeping in bed.'}]},

{id:'r03',title:'Revision 3',vi:'Ôn tập Unit 11 – Unit 15',page:'tr. 104–107',from:['u11','u12','u13','u14','u15'],
 W:['helicopter','motorbike','man','woman','child','angry','clean','dirty','beautiful','ugly','cousin','crocodile','tiger','hippo','lizard','balloon','present','chocolate','lemonade','sea','beach','sand','shell','sausage'],
 G:[
 {id:'g1',tab:'Opposites',t:'Opposites · Tính từ trái nghĩa',rt:'Ôn Unit 11, 12 · crossword tr. 104',
  rule:'Cặp trái nghĩa: <b>big – small · clean – dirty · beautiful – ugly · old – young · happy – sad · long – short</b>.<br>Số nhiều đặc biệt: <b>man → men, woman → women, child → children</b>.<br>{{This box is small.}} {{The man is old. The baby is young.}}',
  items:()=>mix(pick('u12','g1',5),pick('u11','g1',4),[
   {t:'mc',q:'This box is ___. (không to)',pic:'1f4e6',o:['big','small','long','dirty'],a:1,s:'This box is small.',m:['to','nhỏ','dài','bẩn']},
   {t:'mc',q:'The monster is ___. (không đẹp)',pic:'1f47e',o:['beautiful','ugly','young','clean'],a:1,s:'The monster is ugly.',m:['đẹp','xấu','trẻ','sạch']}])},
 {id:'g2',tab:'Whose? · mine',t:'this / that · Whose…? · mine / yours',rt:'Ôn Unit 13, 14',
  rule:'Gần: <b>this / these</b> · xa: <b>that / those</b>.<br>Hỏi của ai: <b>Whose camera is this? It’s Sam’s.</b><br><b>mine</b> của tớ · <b>yours</b> của bạn · <b>his</b> của cậu ấy · <b>hers</b> của cô ấy.<br>{{Whose balloon is that? It’s mine.}} {{Those are tigers.}}',
  items:()=>mix(pick('u13','g1',4),pick('u14','g1',4),pick('u14','g2',4))},
 {id:'g3',tab:'is / are + -ing',t:'is / are + -ing · Let’s · There’s / There are',rt:'Ôn Unit 11, 12, 13, 14',
  rule:'<b>The man is driving. The children are running.</b><br>Rủ: <b>Let’s …! Can we …?</b><br><b>There’s</b> + 1 vật · <b>There are</b> + nhiều vật.<br>{{Let’s go to the beach!}} {{There are three balloons.}}',
  items:()=>mix(pick('u11','g2',3),pick('u13','g3',3),pick('u12','g2',3),pick('u14','g3',3))},
 {id:'g4',tab:'Questions',t:'Question words · Ôn câu hỏi',rt:'Ôn Unit 12, 15',
  rule:'<b>What</b> cái gì · <b>Who</b> ai · <b>Where</b> ở đâu · <b>What colour</b> màu gì · <b>How many</b> bao nhiêu · <b>How old</b> mấy tuổi.<br>{{What colour’s the shell? It’s pink.}} {{What’s he doing? He’s reading.}}',
  items:()=>mix(pick('u15','g3',5),pick('u12','g3',5))}
 ],
 R:[{w:'Lucy',s:'Let’s go to the beach today!'},{w:'Dad',s:'OK! Let’s go by bus.'},{w:'Lucy',s:'Look! There are a lot of children on the sand.'},{w:'Dad',s:'And that man is riding a motorbike.'},{w:'Lucy',s:'Whose ball is this?'},{w:'Dad',s:'It’s mine! Can we play with it?'},{w:'Lucy',s:'Yes! Oh, my hands are dirty now.'},{w:'Dad',s:'Don’t worry. The sea is clean.'},{img:'1f41a',s:'What colour’s the shell? It’s pink and white.'},{img:'1f40a',s:'That crocodile is ugly, but it’s happy!'}]}
];

const TPL=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
for(const r of REV){
 const W=r.W.map(w=>word(w,r.from));
 const G=r.G.map(g=>{const o={...g};o.items=g.items();return o});
 const U={id:r.id,no:0,title:r.title,vi:r.vi,page:r.page,W,G,R:r.R};
 const dir=path.join(ROOT,r.id);fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'data.js'),`/* Get Ready for Starters · ${r.title} (sách ${r.page}) — sinh bằng tools/starters_gr/revision.js */\nwindow.UNIT=${JSON.stringify(U)};\n`);
 fs.writeFileSync(path.join(dir,'index.html'),TPL.replace(/Starters Unit __NO__ · __TITLE__/,'Starters · '+r.title).replace(/__ID__/g,'grs-'+r.id).replace(/__NO__/g,'').replace(/__TITLE__/g,r.title));
 console.log(r.id,'W',W.length,'G',G.map(g=>g.items.length).join('/'),'R',r.R.length);
}
