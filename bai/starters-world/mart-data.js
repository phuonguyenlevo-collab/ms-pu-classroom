/* SIÊU THỊ MỚI (23/12) – dữ liệu + câu thoại dùng chung (game g-mart.js và tools/starters_world/mart_build.js để thu giọng) */
(function(){
const M=window.SW_MART={};
const N=['','one','two','three','four','five'];
M.FV=['apple','orange','banana','pear','mango','pineapple','lemon','watermelon','coconut','grapes','potato','carrot','onion','tomato'];
const PL={mango:'mangoes',potato:'potatoes',tomato:'tomatoes',grapes:'grapes'};
const an=w=>/^[aeiou]/.test(w)?'an':'a';
M.qty=(w,n)=>w==='grapes'?'some grapes':n===1?an(w)+' '+w:N[n]+' '+(PL[w]||w+'s');
const join=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
M.orderFV=list=>'Can I have '+join(list.map(([w,n])=>M.qty(w,n)))+', please?';
/* danh sách order cố định (seed) để thu giọng sẵn: 2 món (Starters) và 3 món (Movers) */
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const mk=(k,cnt)=>{const out=[],seen=new Set();let t=0;while(out.length<cnt&&t<9999){t++;const pick=[];while(pick.length<k){const w=M.FV[rnd()*M.FV.length|0];if(!pick.some(p=>p[0]===w))pick.push([w,w==='grapes'?1:1+(rnd()*(k>2?5:4)|0)])}const key=pick.map(p=>p.join(':')).join('|');if(seen.has(key))continue;seen.add(key);out.push(pick)}return out};
M.L1=mk(2,120);M.L1h=mk(3,90);
/* quần áo + màu */
M.CL=[{w:'T-shirt',a:'tshirt',g:{top:'tee'}},{w:'shirt',a:'shirt',g:{top:'polo'}},{w:'jacket',a:'jacket',g:{top:'jacket'}},{w:'dress',a:'dress',g:{bottom:'dress'}},{w:'skirt',a:'skirt',g:{bottom:'skirt'}},
 {w:'trousers',a:'trousers',pair:1,g:{bottom:'pants'}},{w:'jeans',a:'trousers',pair:1,g:{bottom:'jeans'}},{w:'shorts',a:'shorts',pair:1,g:{bottom:'shorts'}},{w:'socks',a:'socks',pair:1},{w:'shoes',a:'shoes',pair:1,g:{shoe:1}},{w:'cap',a:'cap',g:{hat:'cap'}},{w:'hat',a:'sunhat',g:{hat:'straw'}}];
M.COL={red:'#e8453c',blue:'#3567c9',yellow:'#ffd23f',green:'#3fb68b',pink:'#ff8fb3',purple:'#b48cf2',orange:'#ff8a2b',white:'#ffffff',black:'#2b2b2b',brown:'#8a5a32'};
M.cloth=(c,w)=>{const x=M.CL.find(o=>o.w===w);return (x&&x.pair?'a pair of '+c+' ':an(c)+' '+c+' ')+w};
M.orderCL=(c,w,k)=>(k?'Can I have ':"I'd like ")+M.cloth(c,w)+', please.';
/* size */
M.SIZES=[['S','small'],['M','medium'],['L','large'],['XL','extra large']];
M.sizeSay=i=>M.SIZES[i][1][0].toUpperCase()+M.SIZES[i][1].slice(1)+', please.';
M.FIT={small:"It doesn't fit me. It's too small. I need a bigger one.",big:"It doesn't fit me. It's too big. I need a smaller one.",short:"They're too short. I need longer ones.",long:"They're too long. I need shorter ones.",ok:'It fits me! Thank you.'};
M.ASK_Q=['What size are you?','What colour do you like?','How old are you?','Where do you live?'];
/* phối đồ theo dịp */
M.OCC=[
 {id:'beach',say:"I'm going to the beach. What should I wear?",ok:['T-shirt','shorts','hat','cap','skirt','dress'],ic:'🏖️'},
 {id:'cold',say:"It's very cold today. What should I wear?",ok:['jacket','trousers','jeans','socks','shoes'],ic:'❄️'},
 {id:'party',say:"I'm going to a party. What should I wear?",ok:['dress','shirt','skirt','shoes','trousers'],ic:'🎉'},
 {id:'park',say:"I'm going to play football in the park. What should I wear?",ok:['T-shirt','shorts','socks','shoes','cap'],ic:'⚽'},
 {id:'school',say:"I'm going to school. What should I wear?",ok:['shirt','trousers','skirt','socks','shoes','jeans'],ic:'🏫'}];
M.LIKE=c=>'I like '+c+'.';
M.REACT={good:'I love it! Thank you.',bad:"Hmm, I can't wear that!"};
/* tiền */
M.NOTE=[5,10,20,50,100];
const NW=n=>{const o=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];if(n<20)return o[n];if(n<100)return t[n/10|0]+(n%10?'-'+o[n%10]:'');return 'one hundred'};
M.nw=NW;
M.here=n=>"Here's "+NW(n)+' dollars.';
M.its=n=>"It's "+NW(n)+' dollars.';
M.CART={cart:'Can I have a shopping cart, please?',basket:'Can I have a basket, please?'};
M.STAFF={hi:'Hello! Can I help you?',size:'What size are you?',here:'Here you are.',thanks:'Thank you! Goodbye!',sorry:'Sorry, can you say that again?',much:'How much is it?',shop:"Thank you! I'm going shopping now.",back:"I'm ready to pay."};
/* tất cả câu cần thu giọng */
M.all=function(){const s=new Set();M.L1.concat(M.L1h).forEach(l=>s.add(M.orderFV(l)));
 Object.keys(M.COL).forEach(c=>M.CL.forEach(o=>{s.add(M.orderCL(c,o.w));s.add(M.orderCL(c,o.w,1))}));
 M.SIZES.forEach((_,i)=>s.add(M.sizeSay(i)));Object.values(M.FIT).forEach(x=>s.add(x));M.ASK_Q.forEach(x=>s.add(x));
 M.OCC.forEach(o=>s.add(o.say));Object.keys(M.COL).forEach(c=>s.add(M.LIKE(c)));Object.values(M.REACT).forEach(x=>s.add(x));
 M.NOTE.forEach(n=>s.add(M.here(n)));for(let n=1;n<=100;n++)s.add(M.its(n));Object.values(M.CART).forEach(x=>s.add(x));Object.values(M.STAFF).forEach(x=>s.add(x));return[...s]};
})();
