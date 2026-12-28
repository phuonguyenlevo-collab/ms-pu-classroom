/* mã file mp3 + các hàm chữ dùng chung cho trang học và tools/collo (thu giọng) */
(function(g){
const clean=t=>t.replace(/\{\d+\|/g,'').replace(/[{}]/g,'').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
const hash=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33+t.charCodeAt(i))>>>0;return h.toString(36)};
const voice=t=>parseInt(hash(t),36)%2?'b':'h';
const id=(t,v)=>{t=clean(t);return (v||voice(t))+hash(t)};
/* mẫu câu {a|b} chọn 1, [x] bỏ được → mọi cách viết (tối đa 4000) */
function expand(s){let out=[''];let i=0;const seq=stop=>{let a=[''];while(i<s.length&&!stop.includes(s[i])){let part;if(s[i]==='{'){i++;part=[];do{part.push(...seq('|}'))}while(s[i++]==='|')}else if(s[i]==='['){i++;part=[''];do{part.push(...seq('|]'))}while(s[i++]==='|')}else part=[s[i++]];const b=[];for(const x of a)for(const y of part)if(b.length<4000)b.push(x+y);a=b}return a};out=seq('');return [...new Set(out.map(x=>x.replace(/\s+([.,?!])/g,'$1').replace(/\s+/g,' ').trim()))]}
const cap=t=>t[0].toUpperCase()+t.slice(1);
const model=p=>{let t=p,k;do{k=t;t=t.replace(/\{([^{}|]*)(\|[^{}]*)?\}/g,'$1')}while(t!==k);t=t.replace(/\[([,])\]/g,'$1').replace(/\[[^\[\]]*\]/g,'').replace(/\s+([.,?!])/g,'$1').replace(/\s+/g,' ').trim();return cap(t)+(/^(can|could|will|would|have|did|do|does|is|are) /i.test(t)?'?':'.')};
const K={clean,hash,voice,id,expand,model,fill:q=>q.q.replace('___',q.o[0]),fixed:q=>q.q.replace(new RegExp('\\b'+q.w+'\\b'),q.r[0]),sents:x=>clean(x).match(/[^.?!]+[.?!]+/g).map(s=>s.trim())};
if(typeof module!=='undefined')module.exports=K;else g.CK=K;
})(this);
