/* Câu gọi món nói liền 1 câu (dùng chung cho game + công cụ thu âm) */
(function(){
function order(qs){const k=[...qs.join('|')].reduce((a,c)=>a+c.charCodeAt(0),0)%2;
  if(qs.length===1)return k?`Excuse me! Can I have ${qs[0]}, please?`:`Hello! I'd like ${qs[0]}, please.`;
  return k?`Excuse me! Can I have ${qs[0]} and ${qs[1]}, please?`:`Hi! I'd like ${qs[0]} and ${qs[1]}, please.`}
if(typeof module!=='undefined')module.exports=order;if(typeof window!=='undefined')window.SW_ORDER=order;
})();
