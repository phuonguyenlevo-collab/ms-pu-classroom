/* ===== GS9 – Cuối kì 1 – Test 04 · dữ liệu ===== */
const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[];
const SOLO_NAME=(window.PU_MODE==='solo'&&window.PU_STUDENT)?window.PU_STUDENT:((window.PU_CONFIG&&window.PU_CONFIG.defaultName)||'Cục Dàng');

const VOC={
/* I */
"explored":["/ɪkˈsplɔːd/","v","đã khám phá"],"arrived":["/əˈraɪvd/","v","đã đến nơi"],"photographed":["/ˈfəʊtəɡrɑːft/","v","đã chụp ảnh"],"enjoyed":["/ɪnˈdʒɔɪd/","v","đã thích thú"],
"mountain":["/ˈmaʊntən/","n","núi"],"found":["/faʊnd/","v","tìm thấy (quá khứ)"],"group":["/ɡruːp/","n","nhóm"],"around":["/əˈraʊnd/","prep","xung quanh"],
"excursion":["/ɪkˈskɜːʃn/","n","chuyến tham quan, dã ngoại"],"impression":["/ɪmˈpreʃn/","n","ấn tượng"],"effective":["/ɪˈfektɪv/","adj","hiệu quả"],"landscape":["/ˈlændskeɪp/","n","phong cảnh"],
"magnificent":["/mæɡˈnɪfɪsnt/","adj","hùng vĩ, tráng lệ"],"awareness":["/əˈweənəs/","n","nhận thức, sự hiểu biết"],"experience":["/ɪkˈspɪəriəns/","n","trải nghiệm, kinh nghiệm"],"fortunate":["/ˈfɔːtʃənət/","adj","may mắn"],
/* II */
"monument":["/ˈmɒnjumənt/","n","đài tưởng niệm"],"in memory of":["/ɪn ˈmeməri əv/","phr","để tưởng nhớ"],"national hero":["/ˈnæʃnəl ˈhɪərəʊ/","n","anh hùng dân tộc"],"antiques":["/ænˈtiːks/","n","đồ cổ"],
"recognise":["/ˈrekəɡnaɪz/","v","nhận ra, công nhận"],"preserve":["/prɪˈzɜːv/","v","bảo tồn"],"cultural heritage":["/ˈkʌltʃərəl ˈherɪtɪdʒ/","n","di sản văn hóa"],"ceremony":["/ˈserəməni/","n","nghi lễ"],
"cultural":["/ˈkʌltʃərəl/","adj","(thuộc) văn hóa"],"irresponsible":["/ˌɪrɪˈspɒnsəbl/","adj","vô trách nhiệm"],"safety rules":["/ˈseɪfti ruːlz/","n","quy tắc an toàn"],"beautifully":["/ˈbjuːtɪfli/","adv","một cách đẹp đẽ"],
/* III */
"application":["/ˌæplɪˈkeɪʃn/","n","ứng dụng; đơn xin"],"knock at the door":["/nɒk ət ðə dɔː(r)/","phr","gõ cửa"],"turn down":["/tɜːn daʊn/","phr v","từ chối"],"job offer":["/dʒɒb ˈɒfə(r)/","n","lời mời làm việc"],
"salary":["/ˈsæləri/","n","tiền lương"],"take part in":["/teɪk pɑːt ɪn/","phr","tham gia"],"community activities":["/kəˈmjuːnəti ækˈtɪvətiz/","n","hoạt động cộng đồng"],
/* IV */
"ordinary":["/ˈɔːdnri/","adj","bình thường"],"unnecessary":["/ʌnˈnesəsəri/","adj","không cần thiết"],"frightening":["/ˈfraɪtnɪŋ/","adj","đáng sợ"],"instructor":["/ɪnˈstrʌktə(r)/","n","người hướng dẫn"],
"injure":["/ˈɪndʒə(r)/","v","làm bị thương"],"ankle":["/ˈæŋkl/","n","mắt cá chân"],"stream":["/striːm/","n","con suối"],"costume":["/ˈkɒstjuːm/","n","trang phục"],"ancestor":["/ˈænsestə(r)/","n","tổ tiên"],
"understanding":["/ˌʌndəˈstændɪŋ/","n","sự hiểu biết"],"traditional lifestyles":["/trəˈdɪʃənl ˈlaɪfstaɪlz/","n","lối sống truyền thống"],"scholarship":["/ˈskɒləʃɪp/","n","học bổng"],
"social media":["/ˌsəʊʃl ˈmiːdiə/","n","mạng xã hội"],"distract":["/dɪˈstrækt/","v","làm xao nhãng"],"workload":["/ˈwɜːkləʊd/","n","khối lượng công việc"],"take notes":["/teɪk nəʊts/","phr","ghi chép"],
"public transport":["/ˌpʌblɪk ˈtrænspɔːt/","n","giao thông công cộng"],"convenient":["/kənˈviːniənt/","adj","tiện lợi"],"residents":["/ˈrezɪdənts/","n","cư dân"],"tired":["/ˈtaɪəd/","adj","mệt (người cảm thấy)"],
"tiring":["/ˈtaɪərɪŋ/","adj","gây mệt (sự việc)"],"delayed flight":["/dɪˈleɪd flaɪt/","n","chuyến bay bị hoãn"],"volunteer project":["/ˌvɒlənˈtɪə(r) ˈprɒdʒekt/","n","dự án tình nguyện"],"participate in":["/pɑːˈtɪsɪpeɪt ɪn/","phr","tham gia vào"],
/* V */
"local traditions":["/ˈləʊkl trəˈdɪʃnz/","n","truyền thống địa phương"],"practical skills":["/ˈpræktɪkl skɪlz/","n","kỹ năng thực tế"],"scenery":["/ˈsiːnəri/","n","phong cảnh"],"terraced fields":["/ˈterəst fiːldz/","n","ruộng bậc thang"],
"craft workshop":["/krɑːft ˈwɜːkʃɒp/","n","xưởng thủ công"],"artisan":["/ˌɑːtɪˈzæn/","n","nghệ nhân"],"natural materials":["/ˈnætʃrəl məˈtɪəriəlz/","n","nguyên liệu tự nhiên"],"celebrations":["/ˌselɪˈbreɪʃnz/","n","lễ hội, lễ kỷ niệm"],
"interview":["/ˈɪntəvjuː/","v","phỏng vấn"],"presentation":["/ˌpreznˈteɪʃn/","n","bài thuyết trình"],"struggle":["/ˈstrʌɡl/","v","chật vật, gặp khó khăn"],"shy":["/ʃaɪ/","adj","nhút nhát"],
"nature walk":["/ˈneɪtʃə wɔːk/","n","buổi đi bộ khám phá thiên nhiên"],"slippery":["/ˈslɪpəri/","adj","trơn trượt"],"unexpected problems":["/ˌʌnɪkˈspektɪd ˈprɒbləmz/","n","vấn đề bất ngờ"],
/* VI */
"campsite":["/ˈkæmpsaɪt/","n","khu cắm trại"],"comfortable clothes":["/ˈkʌmftəbl kləʊðz/","n","quần áo thoải mái"],"on arrival":["/ɒn əˈraɪvl/","phr","khi đến nơi"],"peaceful":["/ˈpiːsfl/","adj","yên bình"],
"magnificent scenery":["/mæɡˈnɪfɪsnt ˈsiːnəri/","n","phong cảnh hùng vĩ"],"friendliness":["/ˈfrendlinəs/","n","sự thân thiện"],"make a strong impression on":["/meɪk ə strɒŋ ɪmˈpreʃn ɒn/","phr","gây ấn tượng mạnh với"],
"carry out":["/ˈkæri aʊt/","phr v","thực hiện"],"overcome challenges":["/ˌəʊvəˈkʌm ˈtʃælɪndʒɪz/","phr","vượt qua thử thách"],"teamwork":["/ˈtiːmwɜːk/","n","làm việc nhóm"],"confident":["/ˈkɒnfɪdənt/","adj","tự tin"],
"responsibility":["/rɪˌspɒnsəˈbɪləti/","n","trách nhiệm"],"cultural awareness":["/ˈkʌltʃərəl əˈweənəs/","n","nhận thức về văn hóa"],"inspire":["/ɪnˈspaɪə(r)/","v","truyền cảm hứng"],
"run out of":["/rʌn aʊt əv/","phr v","hết, cạn"],"put out":["/pʊt aʊt/","phr v","dập tắt"],"device":["/dɪˈvaɪs/","n","thiết bị"],"assignment":["/əˈsaɪnmənt/","n","bài tập được giao"],"deadline":["/ˈdedlaɪn/","n","hạn chót"],
/* VII */
"pay attention to":["/peɪ əˈtenʃn tə/","phr","chú ý đến"],"draw someone's attention to":["/drɔː ˈsʌmwʌnz əˈtenʃn tə/","phr","làm ai chú ý đến"],"attract someone's attention":["/əˈtrækt ˈsʌmwʌnz əˈtenʃn/","phr","thu hút sự chú ý của ai"],
"get someone's attention":["/ɡet ˈsʌmwʌnz əˈtenʃn/","phr","khiến ai chú ý"],"special attention":["/ˈspeʃl əˈtenʃn/","phr","sự chú ý đặc biệt"],"directions":["/dəˈrekʃnz/","n","chỉ dẫn"],"feature":["/ˈfiːtʃə(r)/","n","đặc điểm"],
"increased charges":["/ɪnˈkriːst ˈtʃɑːdʒɪz/","n","mức phí tăng"],"borrow":["/ˈbɒrəʊ/","v","mượn"],"be in place":["/bi ɪn pleɪs/","phr","có hiệu lực, được áp dụng"],"think about":["/θɪŋk əˈbaʊt/","phr","nghĩ đến, quan tâm đến"],"music system":["/ˈmjuːzɪk ˈsɪstəm/","n","hệ thống âm thanh"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["explored","arrived","photographed","enjoyed","mountain","found","group","around","excursion","impression","effective","landscape","magnificent","awareness","experience","fortunate"],
 gram:["Đuôi <b>-ed</b>: /t/ sau âm vô thanh /p k <b>f</b> s ʃ tʃ θ/ (photograph → /f/) · /ɪd/ sau /t d/ · /d/ với các âm còn lại","<b>ou</b>: mountain, found, around → /aʊ/ · group → /uː/","Từ đuôi <b>-sion, -tion, -ive, -ness</b> thường nhấn âm ngay trước đuôi / âm 2 · landscape, fortunate nhấn âm 1"],
 items:[
 {n:1,type:"mcq",o:["explor<u>ed</u>","arriv<u>ed</u>","photograph<u>ed</u>","enjoy<u>ed</u>"],p:["/ɪkˈsplɔːd/","/əˈraɪvd/","/ˈfəʊtəɡrɑːft/","/ɪnˈdʒɔɪd/"],m:["đã khám phá","đã đến","đã chụp ảnh","đã thích thú"],a:2,g:"photograph → âm /f/ vô thanh → <b>/t/</b> · còn lại /d/"},
 {n:2,type:"mcq",o:["m<u>ou</u>ntain","f<u>ou</u>nd","gr<u>ou</u>p","ar<u>ou</u>nd"],p:["/ˈmaʊntən/","/faʊnd/","/ɡruːp/","/əˈraʊnd/"],m:["núi","tìm thấy","nhóm","xung quanh"],a:2,g:"group → <b>/uː/</b> · còn lại /aʊ/"},
 {n:3,type:"mcq",o:["excursion","impression","effective","landscape"],p:["/ɪkˈskɜːʃn/","/ɪmˈpreʃn/","/ɪˈfektɪv/","/ˈlændskeɪp/"],m:["chuyến tham quan","ấn tượng","hiệu quả","phong cảnh"],a:3,g:"<b>LAND</b>scape nhấn âm 1 · còn lại nhấn âm 2"},
 {n:4,type:"mcq",o:["magnificent","awareness","experience","fortunate"],p:["/mæɡˈnɪfɪsnt/","/əˈweənəs/","/ɪkˈspɪəriəns/","/ˈfɔːtʃənət/"],m:["hùng vĩ","nhận thức","trải nghiệm","may mắn"],a:3,g:"<b>FOR</b>tunate nhấn âm 1 · còn lại nhấn âm 2"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["monument","in memory of","national hero","antiques","recognise","preserve","cultural heritage","ceremony","cultural","irresponsible","safety rules","beautifully"],
 gram:["<b>in memory of</b> sb: để tưởng nhớ ai · Several + adj + <b>N số nhiều</b> · should + <b>V</b>","a + <b>adj</b> + N · It would be + <b>adj</b> + to V (nghĩa tiêu cực → tiền tố <b>ir-</b>) · V + <b>adv</b>"],
 items:[
 {n:5,type:"input",q:"The monument was built in @@ of a famous national hero.",w:"MEMORABLE",a:["memory"],g:"<b>in memory of</b> · họ từ: memory (n) · memorable (adj) · memorise (v) · memorial (n/adj)"},
 {n:6,type:"input",q:"Several valuable @@ were displayed in the local museum.",w:"ANTIQUE",a:["antiques"],g:"Several valuable + <b>N số nhiều</b> → antiques"},
 {n:7,type:"input",q:"Students should @@ the importance of preserving cultural heritage.",w:"RECOGNITION",a:["recognise","recognize"],g:"should + <b>V</b> · họ từ: <b>recognise / recognize</b> (v) · recognition (n) · recognisable (adj)"},
 {n:8,type:"input",q:"The ceremony is a @@ event for people in the region.",w:"CULTURE",a:["cultural"],g:"a + <b>adj</b> + event · họ từ: culture (n) · <b>cultural</b> (adj) · culturally (adv)"},
 {n:9,type:"input",q:"It would be @@ to ignore the safety rules during the mountain excursion.",w:"RESPONSIBILITY",a:["irresponsible"],g:"be + <b>adj</b>, phớt lờ quy tắc → tiêu cực · họ từ: responsibility (n) · responsible ↔ <b>irresponsible</b> (adj)"},
 {n:10,type:"input",q:"The dancers performed @@ in front of hundreds of visitors.",w:"BEAUTIFUL",a:["beautifully"],g:"performed + <b>adv</b> · họ từ: beauty (n) · beautiful (adj) · <b>beautifully</b> (adv)"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["application","knock at the door","turn down","job offer","salary","take part in","community activities"],
 gram:["Ước ở hiện tại: S + <b>wish(es)</b> + S + <b>V2/ed</b> (doesn't know → <b>knew</b>)","<b>When</b> + S + was/were V-ing, S + V2 (QKTD bị QKĐ xen vào)","refuse sth = <b>turn down</b> sth","Mệnh lệnh + <b>and</b> + S will V → <b>If you</b> + V, S will V"],
 items:[
 {n:11,type:"input",wide:1,q:"Hoa doesn’t know how to use this application.",lead:"Hoa wishes",a:["Hoa wishes she knew how to use this application.","Hoa wishes she could use this application."],g:"doesn't know → wishes she <b>knew</b>"},
 {n:12,type:"input",wide:1,q:"Hoa was talking to her friend. Someone knocked at the door.",lead:"When",a:["When Hoa was talking to her friend, someone knocked at the door.","When Hoa was talking to her friend someone knocked at the door.","When Hoa was talking to her friend, someone knocked on the door."],g:"<b>When</b> Hoa <b>was talking</b> …, someone <b>knocked</b> …"},
 {n:13,type:"input",wide:1,q:"Nam refused the job offer because the salary was too low.",lead:"Nam turned",a:["Nam turned down the job offer because the salary was too low.","Nam turned the job offer down because the salary was too low."],g:"refused = <b>turned down</b>"},
 {n:14,type:"input",wide:1,q:"Take part in community activities and you will make more friends.",lead:"If you",a:["If you take part in community activities, you will make more friends.","If you take part in community activities you will make more friends."],g:"<b>If you take part</b> …, you <b>will make</b> …"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["magnificent","ordinary","unnecessary","frightening","instructor","injure","ankle","stream","costume","ancestor","understanding","traditional lifestyles","scholarship","social media","distract","workload","take notes","public transport","convenient","residents","tired","tiring","delayed flight","volunteer project","participate in"],
 gram:["Tin buồn → <b>I’m sorry to hear that.</b> · Đồng ý → <b>I completely agree.</b>","<b>wish + S + V2</b> (ước ở hiện tại): wish you didn’t have","QKTD <b>while</b> QKTD/QKĐ · <b>However</b>, + mệnh đề (tương phản)","Người cảm thấy → <b>-ed</b> (tired) · sự việc gây ra → <b>-ing</b> (tiring)","<b>The last time</b> + S + <b>V2</b> + was + thời gian"],
 items:[
 {n:15,type:"mcq",q:"Lan: “What impressed you most during the excursion?” – Hoa: “The ________ scenery of the mountains. I've never seen anything so beautiful.”",o:["ordinary","magnificent","unnecessary","frightening"],m:["bình thường","hùng vĩ","không cần thiết","đáng sợ"],a:1,g:"<b>magnificent scenery</b>: phong cảnh hùng vĩ"},
 {n:16,type:"mcq",q:"Peter: “Why did the instructor stop the outdoor activity?” – Nam: “Because one student had injured his ________ while crossing the stream.”",o:["ankle","costume","monument","ancestor"],m:["mắt cá chân","trang phục","đài tưởng niệm","tổ tiên"],a:0,g:"injured his <b>ankle</b>"},
 {n:17,type:"mcq",q:"Minh: “What did you learn from visiting the village?” – Lan: “I gained a better ________ of traditional lifestyles.”",o:["device","competition","uniform","understanding"],m:["thiết bị","cuộc thi","đồng phục","sự hiểu biết"],a:3,g:"gain a better <b>understanding of</b> sth"},
 {n:18,type:"mcq",q:"Mai: “I didn’t get the scholarship I applied for.” – Lan: “____________. Maybe you’ll have another chance next time.”",o:["I’m sorry to hear that","Well done","That’s fantastic","You’re absolutely right"],m:["Mình rất tiếc khi nghe vậy","Giỏi lắm","Tuyệt quá","Bạn hoàn toàn đúng"],a:0,g:"Tin buồn → <b>I’m sorry to hear that</b>"},
 {n:19,type:"mcq",q:"Nam: “I think students should spend less time on social media.” – Minh: “____________. It can easily distract them from studying.”",o:["I completely agree","You’re welcome","That’s very kind of you","I’m afraid I can"],m:["Mình hoàn toàn đồng ý","Không có gì","Bạn thật tốt bụng","E là mình có thể (sai)"],a:0,g:"Đồng tình ý kiến → <b>I completely agree</b>"},
 {n:20,type:"mcq",q:"Lan: “I hardly have any free time after school.” – Mai: “I wish you __________ such a heavy workload.”",o:["don’t have","didn’t have","haven’t had","wouldn’t have"],m:["không có (HTĐ)","không có (giả định)","chưa có (HTHT)","sẽ không có"],a:1,g:"Ước ở hiện tại: <b>wish + S + didn’t have</b>"},
 {n:21,type:"mcq",q:"Minh: “Why didn’t you notice the teacher calling your name?” – Nam: “I __________ notes while she was speaking.”",o:["took","was taking","have taken","had taken"],m:["đã ghi (QKĐ)","đang ghi (QKTD)","đã ghi (HTHT)","đã ghi (QKHT)"],a:1,g:"<b>was taking</b> … <b>while</b> she was speaking (2 hành động song song)"},
 {n:22,type:"mcq",q:"Minh: “The new public transport system is more convenient.” – Nam: “True. __________, many residents still prefer driving their own cars.”",o:["Therefore","However","Because","So that"],m:["Do đó","Tuy nhiên","Bởi vì","Để mà"],a:1,g:"tiện hơn ↔ vẫn thích lái xe → <b>However</b>,"},
 {n:23,type:"mcq",q:"Tom: “Why does Anna look so __________?” – Ben: “She has been waiting for the delayed flight for five hours.”",o:["tiring","tired","tire","tiresome"],m:["gây mệt","mệt (người)","làm mệt (v)","gây chán, phiền"],a:1,g:"look + <b>adj -ed</b> (người cảm thấy) → tired"},
 {n:24,type:"mcq",q:"Hoa: “When did you last take part in a volunteer project?” – Linh: “The last time I __________ in one was last summer.”",o:["participate","participated","have participated","had participated"],m:["tham gia (HTĐ)","tham gia (QKĐ)","đã tham gia (HTHT)","đã tham gia (QKHT)"],a:1,g:"<b>The last time + S + V2</b> + was …"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"A Visit Beyond the Classroom",
 passage:"<p><span data-ev='r25'>Last October, our Grade 9 class joined a two-day [excursion] to a mountainous village to discover [local traditions] and learn [practical skills].</span> After a three-hour journey, the [scenery] changed from busy streets to green hills and [terraced fields]. Although tired, everybody was excited.</p><p>First, we visited a [craft workshop] where an [artisan] explained how his community made clothing from [natural materials] and why [costumes|costume] mattered during [celebrations]. <span data-ev='r26'>In the afternoon, we [interviewed|interview] residents for a school [presentation]. My group [struggled|struggle] at first because villagers were [shy], but a local teacher helped.</span></p><p><span data-ev='r27'>The second day included a [nature walk]. While we were crossing a [stream], the weather changed suddenly, so we returned early because the path was [slippery].</span> <span data-ev='r29'>Despite this, our teacher considered the excursion successful. We had learned about local culture and solved [unexpected problems] together.</span> <span data-ev='r28'>The experience made me realize that travelling is not only about scenery but also about understanding the people who live there.</span></p>",
 voc:["excursion","local traditions","practical skills","scenery","terraced fields","craft workshop","artisan","natural materials","costume","celebrations","interview","presentation","struggle","shy","nature walk","stream","slippery","unexpected problems"],
 gram:["<b>Although</b> + adj/mệnh đề, … · <b>Despite</b> + N/this, …","<b>While</b> + QKTD, QKĐ (đang làm thì việc khác xảy ra)","<b>not only</b> about A <b>but also</b> about B"],
 items:[
 {n:25,type:"tf",q:"The main purpose of the excursion was to combine cultural learning with practical experience.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"Every villager immediately agreed to be interviewed by the students.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"The students completed their nature walk exactly as originally planned.",a:false,ev:"r27"},
 {n:28,type:"tf",q:"The writer learned that understanding local residents is an important part of travelling.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"What is the main idea of the passage?",o:["How to build a campsite in a mountainous area.","Why students should avoid visiting remote communities.","A cultural excursion that combined discovery, teamwork and unexpected challenges.","The advantages of studying only through textbooks."],m:["Cách dựng trại ở vùng núi.","Vì sao học sinh nên tránh đến các cộng đồng xa xôi.","Một chuyến tham quan văn hóa kết hợp khám phá, làm việc nhóm và thử thách bất ngờ.","Lợi ích của việc chỉ học qua sách giáo khoa."],a:2,ev:"r29"},
 {n:30,type:"mcq",q:"Why did the students return early from their nature walk?",o:["Because the weather changed and the path became unsafe.","Because the villagers cancelled their cultural activities.","Because they did not want to complete their assignment.","Because the instructor forgot to bring a map."],m:["Vì thời tiết thay đổi và đường đi trở nên nguy hiểm.","Vì dân làng hủy các hoạt động văn hóa.","Vì các bạn không muốn hoàn thành bài tập.","Vì người hướng dẫn quên mang bản đồ."],a:0,ev:"r27"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"An Experience I Will Never Forget",
 passage:"<p>My cousin and I joined a school [excursion] to a mountainous village. Neither of us had slept in a [campsite], so we were excited and slightly worried. Before the trip, our [instructor] explained the rules and told us to bring water, [comfortable clothes] and a notebook.</p><p>[On arrival], we found a [peaceful] village surrounded by [magnificent scenery]. Residents described their history, and their [friendliness] made a strong {31} on everyone. The weather was warm in the morning, {32} it became much cooler after sunset. Our instructor helped them.</p><p>The next day, we took part in a craft activity. An [artisan] encouraged us to {33} the instructions carefully before the difficult steps. Our group had to choose {34} the information collected from villagers in our presentation. At the end, our instructor reminded us that the more challenges we [overcame|overcome challenges] together, {35} our [teamwork] would become. I returned home more [confident]. The trip taught me about [responsibility] and cultural {36}, and [inspired|inspire] me to learn more.</p>",
 voc:["campsite","comfortable clothes","on arrival","peaceful","magnificent scenery","friendliness","make a strong impression on","carry out","overcome challenges","teamwork","confident","responsibility","cultural awareness","inspire","run out of","put out","device","assignment","deadline"],
 gram:["make a strong <b>impression</b> on sb (a + adj + <b>N</b>)","mệnh đề, <b>but</b> + mệnh đề (tương phản) · encourage sb <b>to V</b> · choose <b>what to + V</b>","The more …, <b>the + so sánh hơn</b> (the stronger)"],
 items:[
 {n:31,type:"mcq",o:["impressive","impressively","impression","impress"],m:["ấn tượng (adj)","một cách ấn tượng (adv)","ấn tượng (n)","gây ấn tượng (v)"],a:2,g:"a strong + <b>N</b> → impression"},
 {n:32,type:"mcq",o:["but","because","so that","therefore"],m:["nhưng","bởi vì","để mà","do đó"],a:0,g:"ấm buổi sáng ↔ lạnh sau hoàng hôn → <b>but</b>"},
 {n:33,type:"mcq",o:["turn down","run out of","put out","carry out"],m:["từ chối","hết, cạn","dập tắt","thực hiện"],a:3,g:"<b>carry out</b> the instructions: làm theo / thực hiện chỉ dẫn"},
 {n:34,type:"mcq",o:["what including","what to include","what include","what they to include"],m:["sai (what + V-ing)","điều gì cần đưa vào","sai (thiếu to)","sai"],a:1,g:"choose <b>what to + V</b>"},
 {n:35,type:"mcq",o:["strong","strongest","the stronger","stronger"],m:["mạnh","mạnh nhất","càng mạnh hơn","mạnh hơn (thiếu the)"],a:2,g:"The more …, <b>the stronger</b> …"},
 {n:36,type:"mcq",o:["device","assignment","deadline","awareness"],m:["thiết bị","bài tập được giao","hạn chót","nhận thức"],a:3,g:"<b>cultural awareness</b>: nhận thức về văn hóa"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: attention",
 voc:["pay attention to","draw someone's attention to","attract someone's attention","get someone's attention","special attention","directions","feature"],
 gram:["must + <b>V</b> → <b>pay attention to</b> + N (chú ý, làm theo)","to + <b>V</b> → <b>draw sb's attention to</b> sth (làm ai chú ý đến cái gì)"],
 items:[
 {n:37,type:"input",wide:1,q:"Students must @@ the instructor's directions before crossing the mountain stream.",a:["pay attention to","pay special attention to","pay close attention to"],g:"must + V · listen carefully → <b>pay attention to</b>"},
 {n:38,type:"input",wide:1,q:"The guide used a large photograph to @@ an interesting feature of the ancient workshop.",a:["draw someone's attention to","draw attention to","draw our attention to","draw visitors' attention to","draw the visitors' attention to","draw their attention to","draw people's attention to","draw everyone's attention to","draw students' attention to","draw the students' attention to"],g:"make sb notice sth → <b>draw (someone's) attention to</b> · HS có thể thay someone's bằng our / visitors' / their…"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["increased charges","borrow","be in place","think about","music system"],
 gram:["Increased charges … will <b>be in place</b> from … = sẽ áp dụng mức phí cao hơn từ …","Please <b>think about</b> other users = hãy để ý / tôn trọng người khác"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the sign say?",o:["You will have to pay more to borrow DVDs after 1st January.","Please return all borrowed DVDs before 1st January.","There will be additional DVDs to borrow from 1st January.","The library will stop lending DVDs from 1st January."],m:["Từ sau 1/1, bạn phải trả nhiều tiền hơn để mượn DVD.","Hãy trả hết DVD đã mượn trước 1/1.","Từ 1/1 sẽ có thêm DVD để mượn.","Thư viện sẽ ngừng cho mượn DVD từ 1/1."],a:0},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the sign say?",o:["The members of the gym think the music system is very useful.","When using the music system in the gym, please remember to switch it off.","If you put on some music, consider the other people in the gym.","Gym members must ask permission before using the music system."],m:["Hội viên thấy hệ thống âm thanh rất hữu ích.","Khi dùng loa trong phòng tập, nhớ tắt đi.","Nếu bật nhạc, hãy nghĩ đến những người khác trong phòng tập.","Hội viên phải xin phép trước khi dùng loa."],a:2}
 ]}
];
