/* ===== Grammar – Passive Voice (câu bị động 5 thì) · dữ liệu ===== */
const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];
const LESSON={"key": "grammar-passive-voice", "title": "Passive Voice · Câu bị động", "sub": "Grammar · Câu bị động 5 thì (HTĐ · QKĐ · TLĐ · HTTD · HTHT) · 36 câu viết lại", "min": 30};
const VOC={
"teach – taught – taught": [
"/tiːtʃ – tɔːt – tɔːt/",
"v",
"dạy"
],
"send – sent – sent": [
"/send – sent – sent/",
"v",
"gửi"
],
"find – found – found": [
"/faɪnd – faʊnd – faʊnd/",
"v",
"tìm thấy"
],
"put – put – put": [
"/pʊt – pʊt – pʊt/",
"v",
"đặt, để"
],
"eat – ate – eaten": [
"/iːt – et – ˈiːtn/",
"v",
"ăn"
],
"buy – bought – bought": [
"/baɪ – bɔːt – bɔːt/",
"v",
"mua"
],
"sing – sang – sung": [
"/sɪŋ – sæŋ – sʌŋ/",
"v",
"hát"
],
"make – made – made": [
"/meɪk – meɪd – meɪd/",
"v",
"làm, chế biến"
],
"grow – grew – grown": [
"/ɡrəʊ – ɡruː – ɡrəʊn/",
"v",
"trồng"
],
"meet – met – met": [
"/miːt – met – met/",
"v",
"gặp"
],
"translate": [
"/trænzˈleɪt/",
"v",
"dịch"
],
"attend lectures": [
"/əˈtend ˈlektʃəz/",
"phr",
"dự các buổi giảng"
],
"relatives": [
"/ˈrelətɪvz/",
"n",
"họ hàng"
],
"write – wrote – written": [
"/raɪt – rəʊt – ˈrɪtn/",
"v",
"viết"
],
"bring – brought – brought": [
"/brɪŋ – brɔːt – brɔːt/",
"v",
"mang đến"
],
"get – got – got": [
"/ɡet – ɡɒt – ɡɒt/",
"v",
"nhận được, có được"
],
"lend – lent – lent": [
"/lend – lent – lent/",
"v",
"cho mượn"
],
"repair": [
"/rɪˈpeə(r)/",
"v",
"sửa chữa"
],
"prepare the report": [
"/prɪˈpeə ðə rɪˈpɔːt/",
"phr",
"chuẩn bị bản báo cáo"
],
"turn off": [
"/ˌtɜːn ˈɒf/",
"phr v",
"tắt"
]
};
const SECS=[{"id": "sA", "tag": "A", "title": "Câu 1–12 · 5 thì trộn lẫn", "ins": "Rewrite the sentences in Passive Voice. (GV gõ câu HS nói rồi bấm Check · chấp nhận có/không có by + đại từ, các cách viết đúng khác.)", "voc": ["teach – taught – taught", "send – sent – sent", "find – found – found", "put – put – put", "eat – ate – eaten"], "gram": ["<b>Hiện tại đơn</b>: S + am / is / are + <b>V3/ed</b>", "<b>Quá khứ đơn</b>: S + was / were + <b>V3/ed</b>", "<b>Tương lai đơn</b>: S + will be + <b>V3/ed</b>", "<b>Hiện tại tiếp diễn</b>: S + am / is / are + being + <b>V3/ed</b>", "<b>Hiện tại hoàn thành</b>: S + have / has + been + <b>V3/ed</b>", "Cách làm: lấy <b>tân ngữ</b> câu chủ động làm <b>chủ ngữ</b> mới → chia <b>be</b> theo thì của câu gốc + V3/ed → <b>by + tác nhân</b>", "by me / him / her / us / them / you / people thường <b>lược bỏ</b>; giữ by + tên riêng hoặc người cụ thể (by Tom, by my sister)", "Nơi chốn đứng trước <b>by …</b>, thời gian đứng cuối: <i>… was bought by Tom yesterday.</i>"], "vclosed": 1, "items": [{"n": 1, "type": "input", "wide": 1, "q": "Tim sent an SMS to his friend.", "a": ["An SMS was sent to his friend by Tim.", "An sms was sent to his friend by Tim.", "An SMS was sent by Tim to his friend.", "An sms was sent by Tim to his friend.", "His friend was sent an SMS by Tim.", "His friend was sent an sms by Tim."], "k": ["An SMS was sent to his friend by Tim.", "His friend was sent an SMS by Tim."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b> · send – sent – sent · động từ 2 tân ngữ → 2 cách"}, {"n": 2, "type": "input", "wide": 1, "q": "He will correct the mistakes.", "a": ["The mistakes will be corrected.", "The mistakes will be corrected by him."], "k": ["The mistakes will be corrected (by him)."], "g": "<b>Tương lai đơn</b> (Future Simple): S + will be + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 3, "type": "input", "wide": 1, "q": "Pam has found the keys on the table.", "a": ["The keys have been found on the table by Pam.", "The keys have been found by Pam on the table."], "k": ["The keys have been found on the table by Pam."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · find – found – found · the keys số nhiều → have been"}, {"n": 4, "type": "input", "wide": 1, "q": "He put the candle on the table.", "a": ["The candle was put on the table.", "The candle was put on the table by him.", "The candle was put by him on the table."], "k": ["The candle was put on the table (by him)."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b> · put – put – put · ngôi He mà không có -s → quá khứ đơn · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 5, "type": "input", "wide": 1, "q": "We receive e-mails every day.", "a": ["E-mails are received every day.", "Emails are received every day.", "E mails are received every day.", "E-mails are received by us every day.", "E mails are received by us every day.", "Emails are received by us every day.", "E-mails are received every day by us.", "E mails are received every day by us.", "Emails are received every day by us."], "k": ["E-mails are received (by us) every day."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 6, "type": "input", "wide": 1, "q": "He will copy this text.", "a": ["This text will be copied.", "This text will be copied by him."], "k": ["This text will be copied (by him)."], "g": "<b>Tương lai đơn</b> (Future Simple): S + will be + <b>V3/ed</b> · copy → copied (y → ied) · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 7, "type": "input", "wide": 1, "q": "Nick is eating an ice-cream now.", "a": ["An ice-cream is being eaten by Nick now.", "An ice cream is being eaten by Nick now.", "An icecream is being eaten by Nick now.", "An ice-cream is being eaten now by Nick.", "An ice cream is being eaten now by Nick.", "An icecream is being eaten now by Nick."], "k": ["An ice-cream is being eaten by Nick now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · eat – ate – eaten"}, {"n": 8, "type": "input", "wide": 1, "q": "They visited that museum yesterday.", "a": ["That museum was visited yesterday.", "That museum was visited by them yesterday.", "That museum was visited yesterday by them."], "k": ["That museum was visited (by them) yesterday."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 9, "type": "input", "wide": 1, "q": "I clean my room every day.", "a": ["My room is cleaned every day.", "My room is cleaned by me every day.", "My room is cleaned every day by me."], "k": ["My room is cleaned (by me) every day."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 10, "type": "input", "wide": 1, "q": "The cat dropped the vase yesterday.", "a": ["The vase was dropped by the cat yesterday.", "The vase was dropped yesterday by the cat."], "k": ["The vase was dropped by the cat yesterday."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b> · drop → dropped (gấp đôi p)"}, {"n": 11, "type": "input", "wide": 1, "q": "Helen teaches French at school.", "a": ["French is taught at school by Helen.", "French is taught by Helen at school."], "k": ["French is taught at school by Helen."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · teach – taught – taught"}, {"n": 12, "type": "input", "wide": 1, "q": "I visit Paris every year.", "a": ["Paris is visited every year.", "Paris is visited by me every year.", "Paris is visited every year by me."], "k": ["Paris is visited (by me) every year."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}]}, {"id": "sB", "tag": "B", "title": "Câu 13–24 · 5 thì trộn lẫn", "ins": "Rewrite the sentences in Passive Voice. (GV gõ câu HS nói rồi bấm Check · chấp nhận có/không có by + đại từ, các cách viết đúng khác.)", "voc": ["buy – bought – bought", "sing – sang – sung", "make – made – made", "grow – grew – grown", "meet – met – met", "translate", "attend lectures", "relatives"], "gram": ["<b>Hiện tại đơn</b>: S + am / is / are + <b>V3/ed</b>", "<b>Quá khứ đơn</b>: S + was / were + <b>V3/ed</b>", "<b>Tương lai đơn</b>: S + will be + <b>V3/ed</b>", "<b>Hiện tại tiếp diễn</b>: S + am / is / are + being + <b>V3/ed</b>", "<b>Hiện tại hoàn thành</b>: S + have / has + been + <b>V3/ed</b>", "Cách làm: lấy <b>tân ngữ</b> câu chủ động làm <b>chủ ngữ</b> mới → chia <b>be</b> theo thì của câu gốc + V3/ed → <b>by + tác nhân</b>", "by me / him / her / us / them / you / people thường <b>lược bỏ</b>; giữ by + tên riêng hoặc người cụ thể (by Tom, by my sister)", "Nơi chốn đứng trước <b>by …</b>, thời gian đứng cuối: <i>… was bought by Tom yesterday.</i>"], "vclosed": 1, "items": [{"n": 13, "type": "input", "wide": 1, "q": "They attend lectures every day.", "a": ["Lectures are attended every day.", "Lectures are attended by them every day.", "Lectures are attended every day by them."], "k": ["Lectures are attended (by them) every day."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 14, "type": "input", "wide": 1, "q": "They grow strawberries every year.", "a": ["Strawberries are grown every year.", "Strawberries are grown by them every year.", "Strawberries are grown every year by them."], "k": ["Strawberries are grown (by them) every year."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · grow – grew – grown · strawberries số nhiều → are · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 15, "type": "input", "wide": 1, "q": "Pam has bought a new ring recently.", "a": ["A new ring has been bought by Pam recently.", "A new ring has been bought recently by Pam.", "A new ring has recently been bought by Pam."], "k": ["A new ring has been bought by Pam recently.", "A new ring has recently been bought by Pam."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · buy – bought – bought · recently có thể đứng sau has"}, {"n": 16, "type": "input", "wide": 1, "q": "Ann will sing a beautiful song.", "a": ["A beautiful song will be sung by Ann."], "k": ["A beautiful song will be sung by Ann."], "g": "<b>Tương lai đơn</b> (Future Simple): S + will be + <b>V3/ed</b> · sing – sang – sung"}, {"n": 17, "type": "input", "wide": 1, "q": "Tom bought a nice present yesterday.", "a": ["A nice present was bought by Tom yesterday.", "A nice present was bought yesterday by Tom."], "k": ["A nice present was bought by Tom yesterday."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b> · buy – bought – bought"}, {"n": 18, "type": "input", "wide": 1, "q": "She is watching a comedy film now.", "a": ["A comedy film is being watched now.", "A comedy film is being watched by her now.", "A comedy film is being watched now by her."], "k": ["A comedy film is being watched (by her) now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 19, "type": "input", "wide": 1, "q": "You have made a lot of mistakes.", "a": ["A lot of mistakes have been made.", "A lot of mistakes have been made by you."], "k": ["A lot of mistakes have been made (by you)."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · a lot of mistakes số nhiều → have been · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 20, "type": "input", "wide": 1, "q": "We have bought tickets to the concert.", "a": ["Tickets to the concert have been bought.", "Tickets to the concert have been bought by us."], "k": ["Tickets to the concert have been bought (by us)."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · tickets (số nhiều) → have been · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 21, "type": "input", "wide": 1, "q": "We are playing volley-ball now.", "a": ["Volleyball is being played now.", "Volley ball is being played now.", "Volley-ball is being played now.", "Volleyball is being played by us now.", "Volley-ball is being played by us now.", "Volley ball is being played by us now.", "Volleyball is being played now by us.", "Volley-ball is being played now by us.", "Volley ball is being played now by us."], "k": ["Volleyball is being played (by us) now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 22, "type": "input", "wide": 1, "q": "I am playing the piano now.", "a": ["The piano is being played now.", "The piano is being played by me now.", "The piano is being played now by me."], "k": ["The piano is being played (by me) now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 23, "type": "input", "wide": 1, "q": "She translates the texts every day.", "a": ["The texts are translated every day.", "The texts are translated by her every day.", "The texts are translated every day by her."], "k": ["The texts are translated (by her) every day."], "g": "<b>Hiện tại đơn</b> (Present Simple): S + am / is / are + <b>V3/ed</b> · the texts số nhiều → are · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 24, "type": "input", "wide": 1, "q": "We are meeting the relatives now.", "a": ["The relatives are being met now.", "The relatives are being met by us now.", "The relatives are being met now by us."], "k": ["The relatives are being met (by us) now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · meet – met – met · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}]}, {"id": "sC", "tag": "C", "title": "Câu 25–36 · 5 thì trộn lẫn", "ins": "Rewrite the sentences in Passive Voice. (GV gõ câu HS nói rồi bấm Check · chấp nhận có/không có by + đại từ, các cách viết đúng khác.)", "voc": ["buy – bought – bought", "make – made – made", "write – wrote – written", "bring – brought – brought", "get – got – got", "lend – lent – lent", "repair", "prepare the report", "turn off"], "gram": ["<b>Hiện tại đơn</b>: S + am / is / are + <b>V3/ed</b>", "<b>Quá khứ đơn</b>: S + was / were + <b>V3/ed</b>", "<b>Tương lai đơn</b>: S + will be + <b>V3/ed</b>", "<b>Hiện tại tiếp diễn</b>: S + am / is / are + being + <b>V3/ed</b>", "<b>Hiện tại hoàn thành</b>: S + have / has + been + <b>V3/ed</b>", "Cách làm: lấy <b>tân ngữ</b> câu chủ động làm <b>chủ ngữ</b> mới → chia <b>be</b> theo thì của câu gốc + V3/ed → <b>by + tác nhân</b>", "by me / him / her / us / them / you / people thường <b>lược bỏ</b>; giữ by + tên riêng hoặc người cụ thể (by Tom, by my sister)", "Nơi chốn đứng trước <b>by …</b>, thời gian đứng cuối: <i>… was bought by Tom yesterday.</i>"], "vclosed": 1, "items": [{"n": 25, "type": "input", "wide": 1, "q": "I am watching a football match now.", "a": ["A football match is being watched now.", "A football match is being watched by me now.", "A football match is being watched now by me."], "k": ["A football match is being watched (by me) now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 26, "type": "input", "wide": 1, "q": "Ben repaired my computer yesterday.", "a": ["My computer was repaired by Ben yesterday.", "My computer was repaired yesterday by Ben."], "k": ["My computer was repaired by Ben yesterday."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b>"}, {"n": 27, "type": "input", "wide": 1, "q": "I have got a beautiful present.", "a": ["A beautiful present has been got.", "A beautiful present has been got by me.", "A beautiful present has been gotten.", "A beautiful present has been gotten by me."], "k": ["A beautiful present has been got (by me).", "A beautiful present has been gotten.", "A beautiful present has been gotten by me."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · get – got – got (Anh-Mỹ: gotten) · lưu ý: have got nghĩa 'có, sở hữu' thì không dùng bị động; câu này hiểu là 'đã nhận được' · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 28, "type": "input", "wide": 1, "q": "She has written a test today.", "a": ["A test has been written today.", "A test has been written by her today.", "A test has been written today by her."], "k": ["A test has been written (by her) today."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · write – wrote – written · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 29, "type": "input", "wide": 1, "q": "Mona is washing the clothes now.", "a": ["The clothes are being washed by Mona now.", "The clothes are being washed now by Mona."], "k": ["The clothes are being washed by Mona now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · the clothes số nhiều → are being"}, {"n": 30, "type": "input", "wide": 1, "q": "My sister is making a tasty cake now.", "a": ["A tasty cake is being made by my sister now.", "A tasty cake is being made now by my sister."], "k": ["A tasty cake is being made by my sister now."], "g": "<b>Hiện tại tiếp diễn</b> (Present Continuous): S + am / is / are + being + <b>V3/ed</b> · make – made – made"}, {"n": 31, "type": "input", "wide": 1, "q": "Our teacher explained the rule.", "a": ["The rule was explained by our teacher."], "k": ["The rule was explained by our teacher."], "g": "<b>Quá khứ đơn</b> (Past Simple): S + was / were + <b>V3/ed</b>"}, {"n": 32, "type": "input", "wide": 1, "q": "Bill will bring sandwiches.", "a": ["Sandwiches will be brought by Bill."], "k": ["Sandwiches will be brought by Bill."], "g": "<b>Tương lai đơn</b> (Future Simple): S + will be + <b>V3/ed</b> · bring – brought – brought"}, {"n": 33, "type": "input", "wide": 1, "q": "She will lend money to her friend.", "a": ["Money will be lent to her friend.", "Money will be lent to her friend by her.", "Money will be lent by her to her friend.", "Her friend will be lent money.", "Her friend will be lent money by her."], "k": ["Money will be lent to her friend (by her).", "Her friend will be lent money.", "Her friend will be lent money by her."], "g": "<b>Tương lai đơn</b> (Future Simple): S + will be + <b>V3/ed</b> · lend – lent – lent · động từ 2 tân ngữ → 2 cách · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 34, "type": "input", "wide": 1, "q": "He has turned off the TV set.", "a": ["The TV set has been turned off.", "The TV set has been turned off by him."], "k": ["The TV set has been turned off (by him)."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · cụm động từ turn off giữ nguyên · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 35, "type": "input", "wide": 1, "q": "He has bought a new car.", "a": ["A new car has been bought.", "A new car has been bought by him."], "k": ["A new car has been bought (by him)."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · buy – bought – bought · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}, {"n": 36, "type": "input", "wide": 1, "q": "He has already prepared the report.", "a": ["The report has already been prepared.", "The report has already been prepared by him."], "k": ["The report has already been prepared (by him)."], "g": "<b>Hiện tại hoàn thành</b> (Present Perfect): S + have / has + been + <b>V3/ed</b> · already đứng giữa has và been · <i>by + đại từ (me, him, us, them…) thường lược bỏ</i>"}]}];
