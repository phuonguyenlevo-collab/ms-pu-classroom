/* =====================================================================
   yle-kit.js · bộ dùng chung cho bài Cambridge YLE (Movers / Flyers)
   - YLE.grade({q, ans, level, model_answer, keywords, context}) → Promise<{score, ok, corrected, errors[], tip_vi, praise, src}>
       gọi Google Apps Script (action 'grade' → Gemini). Không có khoá AI / mất mạng → tự chấm bằng luật đơn giản (src:'local').
   - YLE.mic(lang) → Promise<string>   (nhận giọng nói bằng Web Speech; YLE.canMic cho biết máy có hỗ trợ không)
   - YLE.aiStatus() → Promise<bool>;  YLE.setKey(pin, key) → Promise<result>
   ===================================================================== */
(function(){
if(window.YLE)return;
const CFG=()=>window.PU_CONFIG||{};
const post=(o,ms)=>{const url=CFG().scriptUrl;if(!url)return Promise.reject(new Error('nourl'));
 const ctl=window.AbortController?new AbortController():null;const t=setTimeout(()=>ctl&&ctl.abort(),ms||20000);
 return fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o),signal:ctl&&ctl.signal}).then(r=>r.json()).finally(()=>clearTimeout(t))};

/* ---------- chấm tại máy (dự phòng) ---------- */
const N=s=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
const CONTR=[[/\bit is\b/g,"it's"],[/\bhe is\b/g,"he's"],[/\bshe is\b/g,"she's"],[/\bthey are\b/g,"they're"],[/\bthere is\b/g,"there's"],[/\bwe are\b/g,"we're"],[/\bwhat is\b/g,"what's"],[/\bhas got\b/g,"'s got"]];
const RULES=[
 [/\b(he|she|it)\s+are\b/gi,(m,a)=>a+' is'],[/\b(i)\s+(is|are)\b/gi,'I am'],[/\b(they|we|you)\s+is\b/gi,(m,a)=>a+' are'],
 [/\b(he|she|it)\s+have\s+got\b/gi,(m,a)=>a+' has got'],[/\b(he|she|it)\s+have\b/gi,(m,a)=>a+' has'],[/\b(he|she|it)\s+don'?t\b/gi,(m,a)=>a+" doesn't"],
 [/\b(the (?:boy|girl|man|woman|doctor|nurse|farmer|dad|mum|grandfather|grandmother|teacher|baby))\s+are\b/gi,(m,a)=>a+' is'],
 [/\b(the (?:boy|girl|man|woman|doctor|nurse|farmer|dad|mum|grandfather|grandmother))\s+have\b/gi,(m,a)=>a+' has'],
 [/\bthere is (two|three|four|five|six|some|many|lots of)\b/gi,(m,a)=>'there are '+a],[/\bthere are (a|an|one)\b/gi,(m,a)=>'there is '+a],
 [/\ba ([aeiou]\w+)/gi,(m,a)=>/^(uni|use|eu|one)/i.test(a)?m:'an '+a],[/\ban ([b-df-hj-np-tv-z]\w+)/gi,(m,a)=>/^h(our|onest)/i.test(a)?m:'a '+a],
 [/\b(he|she|it|they|we|i|you)\s+(\w+ing)\b/gi,(m,a,b)=>/^(thing|nothing|something|king|ring|morning|evening|spring|wing|building|ceiling|swing|ring|sing|bring)$/i.test(b)?m:a+' '+({he:'is',she:'is',it:'is',they:'are',we:'are',you:'are',i:'am'}[a.toLowerCase()])+' '+b],
 [/\b(he|she|it|they|we|i|you)\s+(tall|short|fat|thin|happy|sad|old|young|tired|hungry|thirsty|ill|angry|surprised|cold|hot|kind|beautiful|funny|small|big|asleep|awake)\b/gi,(m,a,b)=>a+' '+({he:'is',she:'is',it:'is',they:'are',we:'are',you:'are',i:'am'}[a.toLowerCase()])+' '+b],
 [/\b(the (?:boy|girl|man|woman|doctor|nurse|farmer|dad|mum|grandfather|grandmother|baby|dog|puppy|cat|sky|weather|water))\s+(tall|short|fat|thin|happy|sad|old|young|tired|hungry|ill|angry|surprised|cold|hot|kind|beautiful|funny|small|big|blue|sunny|asleep|awake)\b/gi,(m,a,b)=>a+' is '+b],
 [/\bhe got\b/gi,"he's got"],[/\bshe got\b/gi,"she's got"],[/\b(\w+) hairs\b/gi,(m,a)=>a+' hair'],[/\bmany hair\b/gi,'a lot of hair'],
 [/\bchilds\b/gi,'children'],[/\bmans\b/gi,'men'],[/\bwomans\b/gi,'women'],[/\bfishs\b/gi,'fish'],[/\bteeths\b/gi,'teeth'],[/\bleafs\b/gi,'leaves'],
];
function localGrade(o){
 const raw=String(o.ans||'').trim();const a=N(raw);const kws=(o.keywords||[]).map(N).filter(Boolean);
 const has=k=>{const w=k.split(' ');return w.every(x=>new RegExp('\\b'+x.replace(/[-]/g,'.?').replace(/(s|es|ing|ed)$/,'')).test(a))};
 const hit=kws.filter(has).length;let fixed=raw;const errors=[];
 RULES.forEach(([re,to])=>{fixed=fixed.replace(re,(...m)=>{const r=typeof to==='function'?to(...m):to;if(r.toLowerCase()!==m[0].toLowerCase())errors.push(m[0]+' → '+r);return r})});
 const words=a.split(' ').filter(Boolean).length;
 let score=0;const okKw=kws.length?hit/kws.length:0;
 if(o.free){const sn=raw.split(/[.!?]+|\band\b/i).filter(x=>x.trim().split(/\s+/).length>=3).length;score=Math.min(10,2+hit*2+Math.min(3,sn))-Math.min(4,errors.length);}
 else if(!words)score=0;else if(hit===0&&kws.length)score=words>=3?3:2;else{score=okKw>=.5||hit>=2?9:7;if(words<3)score-=2;score-=Math.min(4,errors.length*2)}
 score=Math.max(0,Math.min(10,score));
 if(fixed){fixed=fixed[0].toUpperCase()+fixed.slice(1);if(!/[.!?]$/.test(fixed))fixed+='.'}
 const corrected=hit===0&&kws.length&&!o.free?o.model_answer:fixed;
 const tip=errors.length?'Chú ý ngữ pháp: '+errors.join('; '):(words<3?'Hãy nói thành câu đầy đủ nhé (ví dụ bắt đầu bằng He’s / She’s / There’s / It’s).':(hit===0&&kws.length?'Nhìn kĩ lại bức tranh nhé, câu mẫu ở dưới.':'Tốt lắm! Thử nói dài hơn một chút nhé.'));
 return {score,ok:score>=7,corrected,errors,tip_vi:tip,praise:score>=9?'Excellent!':score>=7?'Well done!':score>=4?'Good try!':'Try again!',src:'local'};
}

let aiOK=null;
function grade(o){
 o=Object.assign({level:'movers'},o);
 if(!String(o.ans||'').trim())return Promise.resolve({score:0,ok:false,corrected:o.model_answer,errors:[],tip_vi:'Em chưa trả lời. Hãy nói hoặc gõ câu trả lời nhé!',praise:'',src:'local'});
 if(aiOK===false||!CFG().scriptUrl)return Promise.resolve(localGrade(o));
 return post(Object.assign({action:'grade'},o),25000).then(r=>{
   if(!r||r.error||typeof r.score!=='number'){if(r&&r.error==='nokey')aiOK=false;const l=localGrade(o);l.why=r&&r.error;return l}
   aiOK=true;r.src='ai';r.errors=r.errors||[];return r}).catch(()=>localGrade(o));
}
function aiStatus(){if(!CFG().scriptUrl)return Promise.resolve(false);return post({action:'aiStatus'},12000).then(r=>{aiOK=!!(r&&r.ai);return aiOK}).catch(()=>false)}
function setKey(pin,key){return post({action:'setAIKey',pin,key},40000).then(r=>{if(r&&r.ok)aiOK=!!key;return r})}

/* ---------- nhận giọng nói ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let cur=null;
function mic(lang){return new Promise((res,rej)=>{if(!SR)return rej(new Error('nomic'));try{if(cur)cur.abort()}catch(e){}
 const r=new SR();cur=r;r.lang=lang||'en-GB';r.interimResults=false;r.maxAlternatives=1;r.continuous=false;let got='';
 r.onresult=e=>{got=[...e.results].map(x=>x[0].transcript).join(' ')};r.onerror=e=>{cur=null;rej(new Error(e.error||'mic'))};r.onend=()=>{cur=null;res(got)};
 try{r.start()}catch(e){rej(e)}})}
function stopMic(){try{cur&&cur.stop()}catch(e){}}

window.YLE={grade,localGrade,mic,stopMic,canMic:!!SR,aiStatus,setKey};
})();
