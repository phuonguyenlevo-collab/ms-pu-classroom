/* ===== GS9 – Cuối kì 1 – Test 01 · dữ liệu ===== */
const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[];
const SOLO_NAME=(window.PU_MODE==='solo'&&window.PU_STUDENT)?window.PU_STUDENT:((window.PU_CONFIG&&window.PU_CONFIG.defaultName)||'Cục Dàng');

const VOC={
/* I */
"preserved":["/prɪˈzɜːvd/","v","bảo tồn (quá khứ)"],"visited":["/ˈvɪzɪtɪd/","v","đã thăm"],"explained":["/ɪkˈspleɪnd/","v","đã giải thích"],"observed":["/əbˈzɜːvd/","v","đã quan sát"],
"head":["/hed/","n","cái đầu"],"ready":["/ˈredi/","adj","sẵn sàng"],"break":["/breɪk/","v/n","làm vỡ; giờ nghỉ"],"weather":["/ˈweðə(r)/","n","thời tiết"],
"heritage":["/ˈherɪtɪdʒ/","n","di sản"],"ancestor":["/ˈænsestə(r)/","n","tổ tiên"],"monument":["/ˈmɒnjumənt/","n","đài tưởng niệm, di tích"],"historic":["/hɪˈstɒrɪk/","adj","có tính lịch sử, nổi tiếng trong lịch sử"],
"generation":["/ˌdʒenəˈreɪʃn/","n","thế hệ"],"celebration":["/ˌselɪˈbreɪʃn/","n","lễ kỷ niệm"],"education":["/ˌedʒuˈkeɪʃn/","n","giáo dục"],"community":["/kəˈmjuːnəti/","n","cộng đồng"],
/* II */
"restoration project":["/ˌrestəˈreɪʃn ˈprɒdʒekt/","n","dự án trùng tu"],"a great deal of":["/ə ɡreɪt diːl əv/","phr","rất nhiều (+ N không đếm được)"],"effort":["/ˈefət/","n","nỗ lực"],"local authorities":["/ˈləʊkl ɔːˈθɒrətiz/","n","chính quyền địa phương"],
"discover":["/dɪˈskʌvə(r)/","v","khám phá, tìm ra"],"origin":["/ˈɒrɪdʒɪn/","n","nguồn gốc"],"significant":["/sɪɡˈnɪfɪkənt/","adj","quan trọng, có ý nghĩa"],"occasion":["/əˈkeɪʒn/","n","dịp"],
"inaccessible":["/ˌɪnækˈsesəbl/","adj","không thể tiếp cận, không vào được"],"natural disaster":["/ˈnætʃrəl dɪˈzɑːstə(r)/","n","thiên tai"],"perform live":["/pəˈfɔːm laɪv/","phr","biểu diễn trực tiếp"],
/* III */
"allow sb to":["/əˈlaʊ … tə/","phr","cho phép ai làm gì"],"stay out late":["/steɪ aʊt leɪt/","phr","đi chơi về khuya"],"give up":["/ɡɪv ʌp/","phr v","từ bỏ (+ V-ing)"],
/* IV */
"communal house":["/kəˈmjuːnl haʊs/","n","đình làng"],"cultural heritage":["/ˈkʌltʃərəl ˈherɪtɪdʒ/","n","di sản văn hóa"],"assignment":["/əˈsaɪnmənt/","n","bài tập được giao"],"competition":["/ˌkɒmpəˈtɪʃn/","n","cuộc thi"],"excursion":["/ɪkˈskɜːʃn/","n","chuyến tham quan"],
"army course":["/ˈɑːmi kɔːs/","n","khóa học quân đội"],"instructor":["/ɪnˈstrʌktə(r)/","n","người hướng dẫn"],"independence":["/ˌɪndɪˈpendəns/","n","sự tự lập"],"invention":["/ɪnˈvenʃn/","n","phát minh"],"popularity":["/ˌpɒpjuˈlærəti/","n","sự phổ biến"],
"previous generations":["/ˈpriːviəs ˌdʒenəˈreɪʃnz/","n","các thế hệ trước"],"experiences":["/ɪkˈspɪəriənsɪz/","n","trải nghiệm"],"appreciate":["/əˈpriːʃieɪt/","v","trân trọng"],"facilities":["/fəˈsɪlətiz/","n","cơ sở vật chất"],"devices":["/dɪˈvaɪsɪz/","n","thiết bị"],"deadlines":["/ˈdedlaɪnz/","n","hạn chót"],
"deserve":["/dɪˈzɜːv/","v","xứng đáng"],"announcement":["/əˈnaʊnsmənt/","n","thông báo"],"argue":["/ˈɑːɡjuː/","v","tranh cãi"],"invest in":["/ɪnˈvest ɪn/","phr","đầu tư vào"],"tourism":["/ˈtʊərɪzəm/","n","du lịch"],
"shocked":["/ʃɒkt/","adj","bị sốc (người cảm thấy)"],"postpone":["/pəˈspəʊn/","v","hoãn lại (+ V-ing)"],"apply for":["/əˈplaɪ fə(r)/","phr","nộp đơn xin"],"scholarship":["/ˈskɒləʃɪp/","n","học bổng"],"requirements":["/rɪˈkwaɪəmənts/","n","yêu cầu"],
/* V */
"interview":["/ˈɪntəvjuː/","v","phỏng vấn"],"elderly relative":["/ˈeldəli ˈrelətɪv/","n","người thân lớn tuổi"],"lifestyle changes":["/ˈlaɪfstaɪl ˈtʃeɪndʒɪz/","n","những thay đổi trong lối sống"],
"household duties":["/ˈhaʊshəʊld ˈdjuːtiz/","n","việc nhà"],"learning facilities":["/ˈlɜːnɪŋ fəˈsɪlətiz/","n","điều kiện / cơ sở học tập"],"entertainment":["/ˌentəˈteɪnmənt/","n","sự giải trí"],"electronic devices":["/ɪˌlekˈtrɒnɪk dɪˈvaɪsɪz/","n","thiết bị điện tử"],
"traditional games":["/trəˈdɪʃənl ɡeɪmz/","n","trò chơi dân gian"],"hide-and-seek":["/ˌhaɪd ən ˈsiːk/","n","trốn tìm"],"with affection":["/wɪð əˈfekʃn/","phr","với lòng trìu mến"],"medical services":["/ˈmedɪkl ˈsɜːvɪsɪz/","n","dịch vụ y tế"],
"living conditions":["/ˈlɪvɪŋ kənˈdɪʃnz/","n","điều kiện sống"],"educational opportunities":["/ˌedʒuˈkeɪʃənl ˌɒpəˈtjuːnətiz/","n","cơ hội học tập"],"healthcare":["/ˈhelθkeə(r)/","n","chăm sóc sức khỏe"],
"concern":["/kənˈsɜːn/","v","làm lo lắng"],"decline":["/dɪˈklaɪn/","n","sự suy giảm"],"face to face":["/ˌfeɪs tə ˈfeɪs/","phr","trực tiếp, mặt đối mặt"],"maintain":["/meɪnˈteɪn/","v","duy trì, giữ gìn"],"family traditions":["/ˈfæməli trəˈdɪʃnz/","n","truyền thống gia đình"],
/* VI */
"mountainous village":["/ˈmaʊntənəs ˈvɪlɪdʒ/","n","ngôi làng miền núi"],"customs":["/ˈkʌstəmz/","n","phong tục"],"artisan":["/ˌɑːtɪˈzæn/","n","nghệ nhân"],"from generation to generation":["/frəm ˌdʒenəˈreɪʃn tə ˌdʒenəˈreɪʃn/","phr","từ đời này sang đời khác"],
"memorable":["/ˈmemərəbl/","adj","đáng nhớ"],"glutinous rice":["/ˈɡluːtənəs raɪs/","n","gạo nếp"],"take pride in":["/teɪk praɪd ɪn/","phr","tự hào về"],"hand down":["/hænd daʊn/","phr v","truyền lại (cho đời sau)"],"weaving techniques":["/ˈwiːvɪŋ tekˈniːks/","n","kỹ thuật dệt"],
"think critically":["/θɪŋk ˈkrɪtɪkli/","phr","suy nghĩ có phản biện"],"significantly":["/sɪɡˈnɪfɪkəntli/","adv","đáng kể"],"participate in":["/pɑːˈtɪsɪpeɪt ɪn/","phr","tham gia vào"],"preserve":["/prɪˈzɜːv/","v","bảo tồn"],
"unforgettable memories":["/ˌʌnfəˈɡetəbl ˈmeməriz/","n","kỷ niệm khó quên"],"a sense of gratitude":["/ə sens əv ˈɡrætɪtjuːd/","phr","lòng biết ơn"],"turn down":["/tɜːn daʊn/","phr v","từ chối"],"run away":["/rʌn əˈweɪ/","phr v","bỏ chạy"],
/* VII */
"a long tradition of":["/ə lɒŋ trəˈdɪʃn əv/","phr","truyền thống lâu đời về"],"according to tradition":["/əˈkɔːdɪŋ tə trəˈdɪʃn/","phr","theo truyền thống"],"in keeping with tradition":["/ɪn ˈkiːpɪŋ wɪð trəˈdɪʃn/","phr","phù hợp với truyền thống"],
"break with tradition":["/breɪk wɪð trəˈdɪʃn/","phr","phá vỡ truyền thống, làm khác lệ thường"],"carry on the family tradition":["/ˈkæri ɒn ðə ˈfæməli trəˈdɪʃn/","phr","tiếp nối truyền thống gia đình"],"extended family":["/ɪkˌstendɪd ˈfæməli/","n","đại gia đình"],
"pursue":["/pəˈsjuː/","v","theo đuổi"],"profession":["/prəˈfeʃn/","n","nghề nghiệp"],"wildlife photographer":["/ˈwaɪldlaɪf fəˈtɒɡrəfə(r)/","n","nhiếp ảnh gia động vật hoang dã"],
"wait here":["/weɪt hɪə(r)/","phr","đợi ở đây"],"check":["/tʃek/","v","kiểm tra"],"register for":["/ˈredʒɪstə fə(r)/","phr","đăng ký"],"film course":["/fɪlm kɔːs/","n","khóa học làm phim"],"remind sb to":["/rɪˈmaɪnd … tə/","phr","nhắc ai làm gì"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["preserved","visited","explained","observed","head","ready","break","weather","heritage","ancestor","monument","historic","generation","celebration","education","community"],
 gram:["Đuôi <b>-ed</b>: /ɪd/ sau /t d/ · /t/ sau âm vô thanh /p k f s ʃ tʃ θ/ · /d/ với các âm còn lại","<b>ea</b>: head, ready, weather → /e/ · break → /eɪ/ (như great, steak)","Từ đuôi <b>-tion</b>: nhấn âm ngay trước -tion · đuôi <b>-ic, -ity</b>: nhấn âm ngay trước đuôi"],
 items:[
 {n:1,type:"mcq",o:["preserv<u>ed</u>","visit<u>ed</u>","explain<u>ed</u>","observ<u>ed</u>"],p:["/prɪˈzɜːvd/","/ˈvɪzɪtɪd/","/ɪkˈspleɪnd/","/əbˈzɜːvd/"],m:["bảo tồn","đã thăm","đã giải thích","đã quan sát"],a:1,g:"visit → tận cùng /t/ → <b>/ɪd/</b> · còn lại /d/"},
 {n:2,type:"mcq",o:["h<u>ea</u>d","r<u>ea</u>dy","br<u>ea</u>k","w<u>ea</u>ther"],p:["/hed/","/ˈredi/","/breɪk/","/ˈweðə(r)/"],m:["cái đầu","sẵn sàng","làm vỡ; giờ nghỉ","thời tiết"],a:2,g:"break → <b>/eɪ/</b> · còn lại /e/"},
 {n:3,type:"mcq",o:["heritage","ancestor","monument","historic"],p:["/ˈherɪtɪdʒ/","/ˈænsestə(r)/","/ˈmɒnjumənt/","/hɪˈstɒrɪk/"],m:["di sản","tổ tiên","di tích","có tính lịch sử"],a:3,g:"hi<b>STO</b>ric nhấn âm 2 (đuôi -ic) · còn lại nhấn âm 1"},
 {n:4,type:"mcq",o:["generation","celebration","education","community"],p:["/ˌdʒenəˈreɪʃn/","/ˌselɪˈbreɪʃn/","/ˌedʒuˈkeɪʃn/","/kəˈmjuːnəti/"],m:["thế hệ","lễ kỷ niệm","giáo dục","cộng đồng"],a:3,g:"com<b>MU</b>nity nhấn âm 2 · 3 từ -tion nhấn âm 3"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["restoration project","a great deal of","effort","local authorities","discover","origin","significant","occasion","inaccessible","natural disaster","perform live"],
 gram:["time and + <b>N</b> · Several + adj + <b>N số nhiều</b> · hope <b>to + V</b>","a + <b>adj</b> + N · become + <b>adj</b> · V + <b>adv</b>","Tiền tố phủ định: <b>in-</b>accessible, <b>un-</b>, <b>dis-</b> · <b>live</b> (adv) /laɪv/: trực tiếp"],
 items:[
 {n:5,type:"input",q:"The restoration project required a great deal of time and @@.",w:"EFFORTLESS",a:["effort"],g:"time and + <b>N</b> · họ từ: <b>effort</b> (n) · effortless (adj) · effortlessly (adv)"},
 {n:6,type:"input",q:"Several historic @@ have been protected by the local authorities.",w:"BUILD",a:["buildings"],g:"Several + adj + <b>N số nhiều</b> · họ từ: build (v) · builder (n) · <b>building(s)</b> (n)"},
 {n:7,type:"input",q:"Researchers hope to @@ the exact origin of the ancient tradition.",w:"DISCOVERY",a:["discover"],g:"hope <b>to + V</b> · họ từ: <b>discover</b> (v) · discovery (n) · discoverer (n)"},
 {n:8,type:"input",q:"The festival is a @@ occasion for the whole community.",w:"SIGNIFICANCE",a:["significant"],g:"a + <b>adj</b> + N · họ từ: significance (n) · <b>significant</b> (adj) · significantly (adv)"},
 {n:9,type:"input",q:"The area became @@ after the natural disaster destroyed most of the roads.",w:"ACCESS",a:["inaccessible"],g:"became + <b>adj</b>, đường bị phá → nghĩa phủ định · họ từ: access (n/v) · accessible ↔ <b>inaccessible</b> (adj)"},
 {n:10,type:"input",q:"Traditional music was performed @@ throughout the evening.",w:"LIVELY",a:["live"],g:"performed + <b>adv</b> · <b>live</b> /laɪv/ (adv): trực tiếp · lively (adj): sôi nổi – không dùng làm trạng từ"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["allow sb to","stay out late","give up"],
 gram:["Ước ở hiện tại: S + <b>wish</b> + S + <b>V2/ed</b> (to be → were) · phủ định ↔ khẳng định","QKTD <b>when</b> QKĐ: hành động đang xảy ra thì hành động khác xen vào","stop + V-ing = <b>give up</b> + V-ing","Mệnh lệnh + <b>and</b> + S will V → <b>If you</b> + V, S will V"],
 items:[
 {n:11,type:"input",wide:1,q:"My parents don’t allow me to stay out late.",lead:"I wish",a:["I wish my parents allowed me to stay out late.","I wish my parents would allow me to stay out late."],g:"don’t allow → wish + <b>allowed</b> (đảo phủ định thành khẳng định)"},
 {n:12,type:"input",wide:1,q:"I did my homework. My mother called me.",lead:"I was",a:["I was doing my homework when my mother called me."],g:"<b>was doing</b> (QKTD) … <b>when</b> + called (QKĐ)"},
 {n:13,type:"input",wide:1,q:"My grandfather stopped smoking several years ago.",lead:"My grandfather gave",a:["My grandfather gave up smoking several years ago."],g:"stopped V-ing = <b>gave up</b> V-ing"},
 {n:14,type:"input",wide:1,q:"Finish your project today and the teacher will check it tomorrow.",lead:"If you",a:["If you finish your project today, the teacher will check it tomorrow.","If you finish your project today the teacher will check it tomorrow."],g:"ĐK loại 1: <b>If you finish</b> …, the teacher <b>will check</b> …"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["communal house","cultural heritage","assignment","competition","excursion","army course","instructor","independence","invention","popularity","previous generations","experiences","appreciate","facilities","devices","deadlines","deserve","announcement","argue","invest in","tourism","shocked","postpone","apply for","scholarship","requirements"],
 gram:["Tin buồn → <b>I’m sorry to hear that.</b> · Tin vui → <b>Well done! / Congratulations!</b>","<b>wish + S + were</b> (ước ở hiện tại)","QKTD: đang làm gì <b>at that moment</b> trong quá khứ","<b>because</b> + mệnh đề (lý do) · người cảm thấy: <b>-ed</b> (shocked)","<b>postpone + V-ing</b>: hoãn làm gì"],
 items:[
 {n:15,type:"mcq",q:"Lan: “Why are people trying to protect this ancient communal house?” – Minh: “Because it is an important part of our cultural ________.”",o:["assignment","heritage","competition","excursion"],m:["bài tập được giao","di sản","cuộc thi","chuyến tham quan"],a:1,g:"<b>cultural heritage</b>: di sản văn hóa"},
 {n:16,type:"mcq",q:"Tom: “What was the most memorable part of your army course?” – Nam: “The instructor helped us develop ________ by completing difficult tasks without help.”",o:["entertainment","invention","independence","popularity"],m:["sự giải trí","phát minh","sự tự lập","sự phổ biến"],a:2,g:"without help → <b>independence</b>"},
 {n:17,type:"mcq",q:"Hoa: “Why should teenagers learn about their ancestors?” – Mai: “Because understanding previous generations’ ________ helps us appreciate how lifestyles have changed.”",o:["experiences","facilities","devices","deadlines"],m:["trải nghiệm","cơ sở vật chất","thiết bị","hạn chót"],a:0,g:"previous generations’ <b>experiences</b>"},
 {n:18,type:"mcq",q:"Nam: “My family is moving to another city next month.” – Minh: “____________. I’ll really miss you.”",o:["I’m sorry to hear that","Congratulations on your exam","That’s delicious","You should take medicine"],m:["Mình rất tiếc khi nghe vậy","Chúc mừng bạn thi tốt","Ngon quá","Bạn nên uống thuốc"],a:0,g:"Tin buồn → <b>I’m sorry to hear that</b>"},
 {n:19,type:"mcq",q:"Mai: “I won first prize in the school speaking contest.” – Lan: “____________! You really deserved it.”",o:["Well done","Never mind","I’m afraid not","What a shame"],m:["Giỏi lắm!","Không sao đâu (an ủi)","E là không","Tiếc quá"],a:0,g:"Khen ngợi → <b>Well done!</b>"},
 {n:20,type:"mcq",q:"Peter: “I don’t know much about our local traditions.” – Tom: “I wish you __________ more interested in cultural heritage.”",o:["are","were","have been","would have been"],m:["là (HTĐ)","là (giả định)","đã là (HTHT)","lẽ ra đã là"],a:1,g:"Ước ở hiện tại: <b>wish + S + were</b>"},
 {n:21,type:"mcq",q:"Peter: “Did Jack hear the announcement?” – Tom: “Probably not. He __________ with another student at that moment.”",o:["argued","was arguing","has argued","had argued"],m:["đã tranh cãi (QKĐ)","đang tranh cãi (QKTD)","đã tranh cãi (HTHT)","đã tranh cãi (QKHT)"],a:1,g:"<b>at that moment</b> (quá khứ) → QKTD"},
 {n:22,type:"mcq",q:"Hoa: “The town has invested heavily in tourism.” – Linh: “Yes, __________ it hopes to create more jobs for local people.”",o:["because","despite","however","although"],m:["bởi vì","mặc dù (+ N/V-ing)","tuy nhiên","mặc dù"],a:0,g:"<b>because</b> + mệnh đề chỉ lý do"},
 {n:23,type:"mcq",q:"Minh: “How did you feel after hearing the result?” – Nam: “I was absolutely __________ because I had expected to pass.”",o:["shocking","shocked","shock","shockingly"],m:["gây sốc (sự việc)","bị sốc (người)","cú sốc (n)","một cách sốc (adv)"],a:1,g:"Người cảm thấy → <b>-ed</b>: shocked"},
 {n:24,type:"mcq",q:"Minh: “Why did you postpone __________ for the scholarship?” – Nam: “I wasn’t sure whether I met all the requirements.”",o:["apply","to apply","applying","applied"],m:["nộp đơn (V)","to V","V-ing","V2/ed"],a:2,g:"<b>postpone + V-ing</b>"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"The Changing Lifestyle of a Vietnamese Family",
 passage:"<p>My name is Minh, and I live in Ha Noi with my parents. <span data-ev='r25'>Last month, our English teacher asked us to [interview] an [elderly relative] about [lifestyle changes]. My grandfather grew up in a small village sixty years ago.</span> Most families lived in simple houses, and several [generations|generation] shared one home. <span data-ev='r26'>Children helped with [household duties] and had fewer [learning facilities].</span></p><p>[Entertainment] was also different. Instead of [electronic devices], children played [traditional games] such as [hide-and-seek]. Families gathered in the evening to share stories he remembers [with affection].</p><p><span data-ev='r27'>However, he does not think everything was better in the past. [Medical services] were limited, [living conditions] were difficult, and children had fewer [educational opportunities].</span> <span data-ev='r30'>He [appreciates|appreciate] modern [healthcare] and communication.</span> <span data-ev='r28'>What [concerns|concern] him most is the [decline] in communication in the family. Although modern devices keep people connected, they sometimes spend less time talking [face to face].</span></p><p><span data-ev='r29'>After the interview, I realized that every generation has advantages and difficulties. We should appreciate modern developments while [maintaining|maintain] valuable [family traditions].</span></p>",
 voc:["interview","elderly relative","lifestyle changes","household duties","learning facilities","entertainment","electronic devices","traditional games","hide-and-seek","with affection","medical services","living conditions","educational opportunities","healthcare","concern","decline","face to face","maintain","family traditions"],
 gram:["What concerns him most <b>is</b> + N: điều khiến ông lo nhất là…","<b>Although</b> + mệnh đề, mệnh đề (tương phản)","appreciate A <b>while</b> maintaining B: trân trọng A đồng thời giữ gìn B"],
 items:[
 {n:25,type:"tf",q:"Minh interviewed his grandfather as part of an English assignment about changes in Vietnamese lifestyles.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"According to Minh's grandfather, children in the past generally had better learning facilities than children today.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Minh's grandfather believes that all aspects of traditional life were better than modern life.",a:false,ev:"r27"},
 {n:28,type:"tf",q:"The grandfather is concerned that electronic devices may reduce face-to-face communication among family members.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["The difficulties of growing up in a mountainous village without modern transportation.","The reasons why traditional Vietnamese games should replace electronic entertainment.","A comparison of Vietnamese lifestyles in the past and present, highlighting both improvements and the importance of preserving family values.","The development of medical services and educational facilities in modern Vietnamese cities."],m:["Khó khăn khi lớn lên ở làng miền núi không có phương tiện hiện đại.","Lý do trò chơi dân gian nên thay thế giải trí điện tử.","So sánh lối sống Việt xưa và nay, nêu cả sự tiến bộ lẫn tầm quan trọng của việc giữ giá trị gia đình.","Sự phát triển dịch vụ y tế và cơ sở giáo dục ở các thành phố hiện đại."],a:2,ev:"r29"},
 {n:30,type:"mcq",q:"Which of the following can be inferred from the passage?",o:["Minh's grandfather values technological progress but believes it should not weaken family relationships.","Minh's grandfather wants every family to return to traditional living conditions.","Minh believes modern technology has completely destroyed Vietnamese traditions.","Minh's family intends to give up using electronic devices after the interview."],m:["Ông trân trọng tiến bộ công nghệ nhưng cho rằng nó không nên làm yếu đi tình cảm gia đình.","Ông muốn mọi gia đình quay về điều kiện sống ngày xưa.","Minh cho rằng công nghệ đã phá hủy hoàn toàn truyền thống Việt.","Gia đình Minh định bỏ dùng thiết bị điện tử sau buổi phỏng vấn."],a:0,ev:"r30"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"A Memorable Journey into the Past",
 passage:"<p>Last summer, our school organized an [excursion] to a [mountainous village] where traditional [customs] are still [maintained|maintain]. An elderly [artisan] welcomed us and explained how his family had passed its skills [from generation to generation]. One of the most {31} experiences was learning to prepare traditional [glutinous rice] dishes. Many young villagers now use modern equipment, {32} they still [take pride in] traditional customs.</p><p>In the afternoon, one elderly woman described how her parents had {33} traditional [weaving techniques] to her. Our teacher encouraged us to [think critically]. We had to decide {34} the experiences we observed. The village had changed [significantly]. Modern facilities created new opportunities, but traditional activities were becoming less common.</p><p>Before leaving, we agreed that the more actively young people [participated in|participate in] cultural activities, {35} the village's traditions would be. The excursion was enjoyable and educational. We returned home with [unforgettable memories] and a greater sense of {36} towards the people who shared their experiences.</p>",
 voc:["excursion","mountainous village","customs","artisan","from generation to generation","memorable","glutinous rice","take pride in","hand down","weaving techniques","think critically","significantly","participate in","preserve","unforgettable memories","a sense of gratitude"],
 gram:["the most + <b>adj</b> + N · mệnh đề, <b>but</b> + mệnh đề (tương phản)","decide <b>how to + V</b>","<b>The more</b> + adv + S + V, <b>the more</b> + adv/adj + …","a sense of <b>gratitude towards</b> sb: lòng biết ơn đối với ai"],
 items:[
 {n:31,type:"mcq",o:["memory","memorable","memorably","memorize"],m:["kỷ niệm (n)","đáng nhớ (adj)","một cách đáng nhớ (adv)","ghi nhớ (v)"],a:1,g:"the most + <b>adj</b> + experiences → memorable"},
 {n:32,type:"mcq",o:["because","but","therefore","so"],m:["bởi vì","nhưng","do đó","vì vậy"],a:1,g:"dùng đồ hiện đại ↔ vẫn tự hào truyền thống → <b>but</b>"},
 {n:33,type:"mcq",o:["handed down","turned down","given up","run away"],m:["truyền lại","từ chối","từ bỏ","bỏ chạy"],a:0,g:"<b>hand down</b> sth to sb: truyền lại cho ai"},
 {n:34,type:"mcq",o:["how presenting","how present","how to present","how they to presenting"],m:["sai (how + V-ing)","sai (thiếu to)","cách trình bày","sai"],a:2,g:"decide <b>how to + V</b>"},
 {n:35,type:"mcq",o:["the more effectively preserved","more effectively preserved","the most effectively preserved","the effective preservation"],m:["được bảo tồn càng hiệu quả","thiếu the","so sánh nhất (sai)","sự bảo tồn hiệu quả (sai)"],a:0,g:"The more…, <b>the more</b> effectively preserved"},
 {n:36,type:"mcq",o:["relationship","gratitude","competition","entertainment"],m:["mối quan hệ","lòng biết ơn","cuộc thi","sự giải trí"],a:1,g:"a sense of <b>gratitude</b> towards sb"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: tradition",
 voc:["a long tradition of","according to tradition","in keeping with tradition","break with tradition","carry on the family tradition","extended family","pursue","profession","wildlife photographer"],
 gram:["<b>According to tradition</b>, + mệnh đề: theo truyền thống, …","decide <b>to + V</b> → decided to <b>break with tradition</b> (làm khác truyền thống)"],
 items:[
 {n:37,type:"input",wide:1,q:"@@, members of the extended family gather at their ancestors' house to celebrate important occasions.",a:["according to tradition","in keeping with tradition"],g:"Đầu câu + dấu phẩy, theo lệ thường → <b>According to tradition</b> (in keeping with tradition cũng chấp nhận)"},
 {n:38,type:"input",wide:1,q:"Although his parents wanted him to pursue a traditional profession, Minh decided to @@ and become a wildlife photographer.",a:["break with tradition"],g:"Although … traditional profession → làm khác: <b>break with tradition</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["wait here","check","register for","film course","remind sb to"],
 gram:["Please wait here <b>while</b> we check… = Đừng đi cho đến khi chúng tôi kiểm tra xong","remember <b>to + V</b> (nhớ phải làm) → mục đích: <b>remind</b> sb to do sth"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the sign say?",o:["Do not go away until we have checked your books.","Check you have all your books before you leave the library.","Do not leave books here for checking without telling us.","Return your books to the library staff before leaving."],m:["Đừng đi đâu cho đến khi chúng tôi kiểm tra sách của bạn xong.","Kiểm tra xem bạn có đủ sách trước khi rời thư viện.","Đừng để sách ở đây chờ kiểm tra mà không báo chúng tôi.","Trả sách cho nhân viên thư viện trước khi về."],a:0},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"Why has Kim emailed Sally?",o:["to give her some details","to let her know that he's ill","to remind her to do something","to ask her to help organise the film course"],m:["để cung cấp vài thông tin chi tiết","để báo là anh ấy bị ốm","để nhắc cô ấy làm một việc","để nhờ cô ấy giúp tổ chức khóa học phim"],a:2}
 ]}
];
