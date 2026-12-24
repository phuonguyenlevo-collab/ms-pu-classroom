/* Cấu hình Flyers World – dùng lại động cơ của Starters World (bai/starters-world)
   Từ vựng: Cambridge A2 Flyers word list theo chủ đề · câu thoại theo ngữ pháp Flyers:
   quá khứ đơn / quá khứ tiếp diễn, hiện tại hoàn thành (already, yet, ever, since, for), be going to / will,
   should / could / might, so sánh hơn – nhất, câu điều kiện loại 1 (if … will). */
(function(){
const BUS={
 airport:"Could you take me to the airport, please? My plane leaves at ten o'clock.",
 museum:"I'd like to go to the museum. I want to see the dinosaurs.",
 'post office':"Could you take me to the post office? I need to send this letter.",
 'police station':"Please take me to the police station. Someone has stolen my bag!",
 hotel:"Could you take me to the hotel, please? I've just arrived in this town.",
 theatre:"I'm going to watch a play at the theatre tonight. Could you take me there?",
 university:"Could you take me to the university, please? My sister studies there.",
 factory:"I work at the chocolate factory. Could you take me there, please?",
 'fire station':"Please take me to the fire station, quickly! There's a fire in my street!"};
const HURT={
 face:"I fell off my bike yesterday and hurt my face.",
 eye:"Something flew into my eye this morning. It really hurts!",
 arm:"I fell over while I was playing football. Now my arm hurts!",
 hand:"I cut my hand when I was cooking dinner.",
 leg:"I hurt my leg when I was skiing last weekend.",
 foot:"I've walked a long way today, and now my foot hurts."};
const cap=s=>s[0].toUpperCase()+s.slice(1);
window.SW_CFG={lid:'sw-flyers',kp:'fw-',base:'../starters-world/',au2:'../starters-world/',units:[1,3],
 sub:'Thế giới Flyers của Ms.Uyên',
 presets:[['1-4','Chủ đề 1–4'],['5-8','Chủ đề 5–8'],['9-12','Chủ đề 9–12']],
 sick:{hair:"I've had a terrible headache since this morning.",ear:"I've had an earache for two days.",
  mouth:"I ate too many sweets, and now I've got a toothache.",nose:"I've got a bad cold. I've been ill since Monday."},
 hurt:p=>HURT[p]||`I hurt my ${p} yesterday.`,
 docStory:'Em là bác sĩ ở bệnh viện! Bệnh nhân kể <i>“I\'ve had a terrible headache since this morning.”</i> hoặc <i>“I hurt my leg when I was skiing last weekend.”</i> – em nghe hiểu cả câu rồi bấm đúng <b>chỗ đau</b> (headache → đầu, earache → tai, toothache → miệng, a cold → mũi). Level 3 chỗ đau đỏ lên, em <b>nói</b> tên bộ phận đó.',
 places:[['airport','1f6eb'],['museum','1f3db'],['post office','1f3e4'],['police station','1f693'],['hotel','1f3e8'],['theatre','1f3ad'],['university','1f393'],['factory','1f3ed'],['fire station','1f692']],
 busLine:p=>BUS[p]||`Could you take me to the ${p}, please?`,
 busStory:'Em lái xe buýt quanh thành phố! Lái tới đón khách 🙋, nghe khách kể <i>“Could you take me to the post office? I need to send this letter.”</i> rồi chở khách tới <b>đúng nơi</b> (airport, museum, post office, police station, hotel, theatre…). Đỗ ở góc đường ngay cạnh nơi đó là được.',
 /* thám tử: quá khứ đơn + hiện tại hoàn thành */
 clue:(w,p,f,be,k)=>{k=k||((window.SW_ITEMS||{})[w]||{}).k;return k==='pet'?`My ${w} has run away! I think it's hiding ${p} the ${f}.`:`I've lost my ${w}! I think I left ${be==='are'?'them':'it'} ${p} the ${f}.`},
 /* nông trại: hiện tại hoàn thành (yet, has run away) */
 feedS:(c,k)=>`The ${c} ${k} hasn't eaten yet. Could you feed it, please?`,
 putS:(ph,p)=>{const one=/^the /.test(ph);return `${cap(ph)} ${one?'has':'have'} run away! Put ${one?'it':'them'} in the ${p}.`},
 /* tiệm thời trang: would like to */
 req:x=>`I'd like to try on ${x}, please.`};
window.SW_CFG.BUS=BUS;window.SW_CFG.HURT=HURT;
})();
