/* Dữ liệu chung cho game Nhà hàng (bản 3, 22/12 chị góp ý) – dùng cả trong game lẫn tools/starters_world/resto_build.js để câu thu âm khớp 100%
   - Đồ chứa: a bottle / cup / glass / plate / bowl / slice of …
   - Phụ bếp: “I need a knife and a big bowl.”
   - Pha chế: “Can I have a cup of tea with two teaspoons of sugar please?” */
(function(){
const ORDER=qs=>`Can I have ${qs.length>1?qs[0]+' and '+qs[1]:qs[0]} please?`; // giống order.js
// đồ chứa hợp lệ của từng món (món đầu = cách gọi tự nhiên nhất)
const DR={milk:['glass','cup','bottle'],water:['bottle','glass'],juice:['glass','bottle'],'orange juice':['glass','bottle'],'apple juice':['glass','bottle'],lemonade:['glass','bottle']};
const BOWL=new Set(['rice','soup','salad','peas','beans','vegetables','grapes','ice cream','sweets','apple','orange','banana','pear','mango','lemon']);
const SLICE=new Set(['bread','cake','watermelon','pineapple','cheese']);
const PLATE=new Set(['chips','chicken','fish','sausage','egg','burger','potato','carrot','tomato','onion','mushroom','sandwich','roll','lettuce']);
const MASS=new Set(['soup','salad','ice cream','chicken','fish','lettuce','rice','beans','peas','vegetables','grapes','sweets','chips']);
function opts(w){if(DR[w])return DR[w];if(SLICE.has(w))return['slice'];if(BOWL.has(w))return['bowl'];if(PLATE.has(w))return['plate'];return null}
const cpl=(c,n)=>n>1?(c==='glass'?'glasses':c+'s'):c;
function noun(w,it,c){if(c==='slice'||MASS.has(w)||(it&&it.c==='m'))return w;const p=it&&it.q&&it.q[1];return p?p.replace(/^two /,''):w+'s'}
function phrase(w,it,c,n){return `${n>1?'two':'a'} ${cpl(c,n)} of ${noun(w,it,c)}`}
// phụ bếp
const TOOLS=[{id:'knife',t:'knife'},{id:'fork',t:'fork'},{id:'spoon',t:'spoon'},{id:'pan',t:'frying pan'},{id:'pot',t:'pot'},
 {id:'bowl',sz:'big',t:'big bowl'},{id:'bowl',sz:'small',t:'small bowl'},{id:'plate',sz:'big',t:'big plate'},{id:'plate',sz:'small',t:'small plate'},{id:'cup',t:'cup'},{id:'glass',t:'glass'}];
const need=ts=>`I need a ${ts[0].t}${ts[1]?' and a '+ts[1].t:''}.`;
function chefAll(){const o=[];TOOLS.forEach((a,i)=>{o.push([i]);TOOLS.forEach((b,j)=>{if(j>i&&!(a.id===b.id))o.push([i,j])})});return o}
// pha chế
const BASE=[{id:'tea',c:'cup',t:'a cup of tea'},{id:'milk',c:'glass',t:'a glass of milk'},{id:'lemonade',c:'glass',t:'a glass of lemonade'},{id:'water',c:'glass',t:'a glass of water'}];
const ADD=[{id:'sugar',max:3,t:n=>`${n>1?['','','two','three'][n]+' teaspoons':'a teaspoon'} of sugar`},
 {id:'honey',max:2,t:n=>`${n>1?'two spoons':'a spoon'} of honey`},
 {id:'lemon',max:2,t:n=>`${n>1?'two slices':'a slice'} of lemon`},
 {id:'ice',max:3,min:2,t:n=>`${['','','two','three'][n]} ice cubes`}];
const drink=(b,adds)=>`Can I have ${BASE[b].t} with ${adds.map(([a,n])=>ADD[a].t(n)).join(' and ')} please?`;
function barAll(){const o=[];const q=a=>{const r=[];for(let n=ADD[a].min||1;n<=ADD[a].max;n++)r.push(n);return r};
 BASE.forEach((_,b)=>{ADD.forEach((A,a)=>q(a).forEach(n=>o.push([b,[[a,n]]])));
  for(let a=0;a<ADD.length;a++)for(let c=a+1;c<ADD.length;c++)q(a).forEach(n=>q(c).forEach(m=>o.push([b,[[a,n],[c,m]]])))});return o}
const R={ORDER,opts,phrase,TOOLS,need,chefAll,BASE,ADD,drink,barAll};
if(typeof module!=='undefined')module.exports=R;if(typeof window!=='undefined')window.SW_RESTO=R;
})();
