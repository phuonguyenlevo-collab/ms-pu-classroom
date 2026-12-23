/* Nhân vật 2D viền đậm (GZ) thay cho dàn KW cũ – dùng chung mọi game Starters/Movers World.
   PX.cast(id, face, more) → data URL (khung 200×276, toàn thân).  id 'me' hoặc hero → nhân vật HS tự build trong tủ đồ. */
(function(){
if(!window.GZ||!window.KW)return;
const seed=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>((h=Math.imul(h^(h>>>15),2246822507)^Math.imul(h^(h>>>13),3266489909))>>>0)/4294967296};
const ROLE={
 chef:{hat:'chef',top:'chef',topC:'#fff',bottom:'pants',pantsC:'#1f1a17',shoe:'#1f1a17',hair:'boy',hairC:'#4a3326'},
 waiter:{top:'vest',topC:'#3567c9',top2:'#fff',bottom:'pants',pantsC:'#1f1a17',shoe:'#1f1a17',hair:'side',hairC:'#1f1a17'},
 mum:{build:'adult',hair:'long',hairC:'#4a3326',top:'cardigan',topC:'#ff8fb3',top2:'#fff',bottom:'skirt',pantsC:'#b48cf2',shoe:'#e8453c',acc:['bag']},
 cashier:{hat:'cap',hatC:'#e8453c',top:'apron',topC:'#fff',top2:'#3fb68b',bottom:'pants',pantsC:'#1f1a17',hair:'bob',hairC:'#1f1a17'},
 explorer:{hat:'bucket',hatC:'#c9a27a',top:'vest',topC:'#7a9a5a',top2:'#ffd23f',bottom:'shorts',pantsC:'#c9a27a',acc:['backpack'],hair:'messy',hairC:'#8a5a32'},
 peach:{hat:'crown',hair:'long',hairC:'#f2c14e',bottom:'dress',pantsC:'#ff8fb3',top:'tee',topC:'#ff8fb3',acc:['necklace']},
 bear:{hat:'straw',top:'overall',topC:'#3567c9',top2:'#e8453c',bottom:'jeans',pantsC:'#3567c9',hair:'boy',hairC:'#8a5a32',build:'adult'},
 cat:{hat:'newsboy',hatC:'#8a5a32',top:'blazer',topC:'#8a5a32',top2:'#e8453c',hair:'side',hairC:'#1f1a17',acc:['glasses']},
 frog:{top:'sweater',topC:'#3fb68b',top2:'#fff',hair:'curly',hairC:'#4a3326'}
};
const FACE={angry:'sad'};
const cache=new Map();
const look=id=>{if(id==='me'||id==null){const a=GZ.load();if(a)return a}
  if(ROLE[id])return Object.assign({},GZ.DEF,ROLE[id]);
  const o=GZ.rand(seed(String(id)));return o};
SW_GZ=window.SW_GZ={look};
const old=KW.cast;
KW.cast=function(id,face,more){if(id==='monster')return old(id,face,more);
  more=more||{};const key=id+'|'+face+'|'+JSON.stringify(more)+'|'+(id==='me'?localStorage.getItem('sw-avatar'):'');if(cache.has(key))return cache.get(key);
  const o=Object.assign({},look(id));if(face)o.face=FACE[face]||face;
  const acc=new Set(o.acc||[]);if(more.glasses)acc.add('glasses');if(more.bag)acc.add('backpack');o.acc=[...acc];
  if(more.cap){o.hat='cap';o.hatC=more.cap}
  if(more.build)o.build=more.build;if(more.wear)Object.assign(o,more.wear);if(more.apron){o.top='apron';o.topC='#fff';o.top2=more.apron}
  const u=GZ.url(o,'card');cache.set(key,u);return u};
if(window.PX)PX.cast=(id,face,more)=>KW.cast(id,face,more);
KW.HEROES=['me'].concat(KW.HEROES||[]);
})();
