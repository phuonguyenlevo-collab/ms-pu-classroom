/* Câu gọi món nói liền 1 câu (dùng chung cho game + công cụ thu âm) */
(function(){
function order(qs){ // 20/12 chị dặn: nói liền 1 câu, không chào, không ngắt dấu phẩy – kiểu "Can I have some bread and two carrots please?"
  return `Can I have ${qs.length>1?qs[0]+' and '+qs[1]:qs[0]} please?`}
if(typeof module!=='undefined')module.exports=order;if(typeof window!=='undefined')window.SW_ORDER=order;
})();
