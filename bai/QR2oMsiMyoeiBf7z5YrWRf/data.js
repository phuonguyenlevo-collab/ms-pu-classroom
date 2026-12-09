/* ===== GS7 – Cuối kì 1 – Test 03 · dữ liệu ===== */
const TEST_NO="03";
const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];

const VOC={
"festivals":["/ˈfestɪvlz/","n","lễ hội"],"visitors":["/ˈvɪzɪtəz/","n","khách tham quan"],"works":["/wɜːks/","n","tác phẩm"],"musicians":["/mjuˈzɪʃnz/","n","nhạc sĩ, nhạc công"],
"choir":["/ˈkwaɪə(r)/","n","dàn hợp xướng"],"character":["/ˈkærəktə(r)/","n","nhân vật; tính cách"],"charity":["/ˈtʃærəti/","n","tổ chức từ thiện"],"orchestra":["/ˈɔːkɪstrə/","n","dàn nhạc"],
"central":["/ˈsentrəl/","adj","ở trung tâm"],"famous":["/ˈfeɪməs/","adj","nổi tiếng"],"hobby":["/ˈhɒbi/","n","sở thích"],"discuss":["/dɪˈskʌs/","v","thảo luận"],
"comedy":["/ˈkɒmədi/","n","hài kịch"],"festival":["/ˈfestɪvl/","n","lễ hội"],"history":["/ˈhɪstri/","n","lịch sử"],"musician":["/mjuˈzɪʃn/","n","nhạc sĩ, nhạc công"],
"preparation":["/ˌprepəˈreɪʃn/","n","sự chuẩn bị"],"information":["/ˌɪnfəˈmeɪʃn/","n","thông tin"],"enjoyable":["/ɪnˈdʒɔɪəbl/","adj","thú vị, đáng thưởng thức"],"unmodern":["/ʌnˈmɒdn/","adj","không hiện đại, lỗi thời"],"intelligently":["/ɪnˈtelɪdʒəntli/","adv","một cách thông minh"],"begins":["/bɪˈɡɪnz/","v","bắt đầu"],
"bus route":["/ˈbʌs ruːt/","n","tuyến xe buýt"],"railway station":["/ˈreɪlweɪ ˌsteɪʃn/","n","ga tàu hỏa"],"heritage village":["/ˈherɪtɪdʒ ˈvɪlɪdʒ/","n","làng di sản"],"residential district":["/ˌrezɪˈdenʃl ˈdɪstrɪkt/","n","khu dân cư"],
"performer":["/pəˈfɔːmə(r)/","n","người biểu diễn"],"technician":["/tekˈnɪʃn/","n","kỹ thuật viên"],"sound system":["/ˈsaʊnd ˌsɪstəm/","n","hệ thống âm thanh"],"guesthouse":["/ˈɡesthaʊs/","n","nhà nghỉ"],"old quarter":["/əʊld ˈkwɔːtə(r)/","n","phố cổ"],"cultural center":["/ˈkʌltʃərəl ˈsentə(r)/","n","trung tâm văn hóa"],"town square":["/taʊn ˈskweə(r)/","n","quảng trường thị trấn"],
"remind":["/rɪˈmaɪnd/","v","nhắc nhở"],"suitable":["/ˈsuːtəbl/","adj","phù hợp"],"collaborative work":["/kəˈlæbərətɪv wɜːk/","n","làm việc hợp tác, theo nhóm"],"facility":["/fəˈsɪləti/","n","cơ sở vật chất"],"laboratory":["/ləˈbɒrətri/","n","phòng thí nghiệm"],"free time":["/ˌfriː ˈtaɪm/","n","thời gian rảnh"],"behind":["/bɪˈhaɪnd/","prep","phía sau"],"how long":["/haʊ lɒŋ/","phr","bao lâu"],"quieter than":["/ˈkwaɪətə ðən/","phr","yên tĩnh hơn"],"lend":["/lend/","v","cho mượn"],"no problem":["/nəʊ ˈprɒbləm/","phr","không có gì"],
"art exhibition":["/ɑːt ˌeksɪˈbɪʃn/","n","triển lãm nghệ thuật"],"painting":["/ˈpeɪntɪŋ/","n","bức tranh"],"photograph":["/ˈfəʊtəɡrɑːf/","n","bức ảnh"],"paper model":["/ˈpeɪpə ˌmɒdl/","n","mô hình giấy"],"lunch break":["/ˈlʌntʃ breɪk/","n","giờ nghỉ trưa"],"watercolors":["/ˈwɔːtəkʌləz/","n","màu nước"],"local people":["/ˈləʊkl ˈpiːpl/","n","người dân địa phương"],"recycled paper":["/ˌriːˈsaɪkld ˈpeɪpə(r)/","n","giấy tái chế"],"arrange":["/əˈreɪndʒ/","v","sắp xếp"],"comment":["/ˈkɒment/","n","lời nhận xét"],"creative":["/kriˈeɪtɪv/","adj","sáng tạo"],"organize":["/ˈɔːɡənaɪz/","v","tổ chức"],"clay statue":["/kleɪ ˈstætʃuː/","n","tượng đất sét"],
"music show":["/ˈmjuːzɪk ʃəʊ/","n","buổi biểu diễn âm nhạc"],"take part in":["/teɪk ˈpɑːt ɪn/","phr","tham gia"],"programme":["/ˈprəʊɡræm/","n","chương trình"],"on stage":["/ɒn steɪdʒ/","phr","trên sân khấu"],"musical instruments":["/ˌmjuːzɪkl ˈɪnstrəmənts/","n","nhạc cụ"],"violin":["/ˌvaɪəˈlɪn/","n","đàn vi-ô-lông"],"nervous":["/ˈnɜːvəs/","adj","lo lắng, hồi hộp"],"audience":["/ˈɔːdiəns/","n","khán giả"],"costume":["/ˈkɒstjuːm/","n","trang phục biểu diễn"],"graceful":["/ˈɡreɪsfl/","adj","duyên dáng, uyển chuyển"],"round of applause":["/raʊnd əv əˈplɔːz/","phr","tràng pháo tay"],"prize":["/praɪz/","n","giải thưởng"],"work together":["/wɜːk təˈɡeðə(r)/","phr","làm việc cùng nhau"],"confident":["/ˈkɒnfɪdənt/","adj","tự tin"],"participate":["/pɑːˈtɪsɪpeɪt/","v","tham gia"],
"classical music festival":["/ˈklæsɪkl ˈmjuːzɪk ˈfestɪvl/","n","lễ hội nhạc cổ điển"],"classical music composer":["/ˈklæsɪkl ˈmjuːzɪk kəmˈpəʊzə(r)/","n","nhà soạn nhạc cổ điển"],"classical music orchestra":["/ˈklæsɪkl ˈmjuːzɪk ˈɔːkɪstrə/","n","dàn nhạc cổ điển"],"musical performance":["/ˈmjuːzɪkl pəˈfɔːməns/","n","buổi biểu diễn âm nhạc"],"famous composer":["/ˈfeɪməs kəmˈpəʊzə(r)/","n","nhà soạn nhạc nổi tiếng"],"talented musician":["/ˈtæləntɪd mjuˈzɪʃn/","n","nhạc công tài năng"],"music lover":["/ˈmjuːzɪk ˌlʌvə(r)/","n","người yêu nhạc"],
"sell":["/sel/","v","bán"],"ask first":["/ɑːsk fɜːst/","phr","hỏi trước"],"let me know":["/let mi nəʊ/","phr","cho tôi biết"],"hand in":["/hænd ˈɪn/","phr","nộp (bài)"],"extra time":["/ˈekstrə taɪm/","n","thêm thời gian"],"difficult":["/ˈdɪfɪkəlt/","adj","khó"],"instead of":["/ɪnˈsted əv/","prep","thay vì"],
"composer":["/kəmˈpəʊzə(r)/","n","nhà soạn nhạc"],"exhibition":["/ˌeksɪˈbɪʃn/","n","cuộc triển lãm"],"gallery":["/ˈɡæləri/","n","phòng trưng bày"],"portrait":["/ˈpɔːtreɪt/","n","tranh chân dung"],"musical instrument":["/ˌmjuːzɪkl ˈɪnstrəmənt/","n","nhạc cụ"],
"between … and …":["/bɪˈtwiːn … ənd …/","prep","ở giữa … và …"],"far from":["/fɑː frəm/","phr","xa"],"had closed":["/hæd kləʊzd/","v","đã đóng cửa (QKHT)"],"much":["/mʌtʃ/","det","nhiều (+ N không đếm được)"],"many":["/ˈmeni/","det","nhiều (+ N đếm được số nhiều)"],"at":["/æt/","prep","lúc (+ giờ)"],"together":["/təˈɡeðə(r)/","adv","cùng nhau"],"in":["/ɪn/","prep","trong; vào"],"than":["/ðæn/","conj","hơn"],"round":["/raʊnd/","n","tràng (vỗ tay)"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["festivals","visitors","works","musicians","choir","character","charity","orchestra","central","famous","hobby","discuss","comedy","festival","history","musician"],
 gram:["Đuôi <b>-s/-es</b>: /s/ sau âm vô thanh /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ dʒ/ · /z/ với các âm còn lại","<b>ch</b> đọc /k/ trong choir, character, orchestra, school, chemistry · đọc /tʃ/ trong charity, child, cheap","Danh từ / tính từ 2 âm tiết → thường nhấn âm 1 · động từ 2 âm tiết → thường nhấn âm 2 (discuss)","Đuôi <b>-ian</b> → nhấn ngay trước nó: mu<b>SI</b>cian"],
 items:[
 {n:1,type:"mcq",o:["festival<u>s</u>","visitor<u>s</u>","work<u>s</u>","musician<u>s</u>"],p:["/ˈfestɪvlz/","/ˈvɪzɪtəz/","/wɜːks/","/mjuˈzɪʃnz/"],m:["lễ hội","khách tham quan","tác phẩm","nhạc sĩ"],a:2,g:"work<b>s</b> → /s/ (sau âm /k/) · còn lại /z/"},
 {n:2,type:"mcq",o:["<u>ch</u>oir","<u>ch</u>aracter","<u>ch</u>arity","or<u>ch</u>estra"],p:["/ˈkwaɪə(r)/","/ˈkærəktə(r)/","/ˈtʃærəti/","/ˈɔːkɪstrə/"],m:["dàn hợp xướng","nhân vật","từ thiện","dàn nhạc"],a:2,g:"<b>ch</b>arity → /tʃ/ · còn lại /k/"},
 {n:3,type:"mcq",o:["central","famous","hobby","discuss"],p:["/ˈsentrəl/","/ˈfeɪməs/","/ˈhɒbi/","/dɪˈskʌs/"],m:["ở trung tâm","nổi tiếng","sở thích","thảo luận"],a:3,g:"dis<b>CUSS</b> (động từ) nhấn âm 2 · còn lại nhấn âm 1"},
 {n:4,type:"mcq",o:["comedy","festival","history","musician"],p:["/ˈkɒmədi/","/ˈfestɪvl/","/ˈhɪstri/","/mjuˈzɪʃn/"],m:["hài kịch","lễ hội","lịch sử","nhạc sĩ"],a:3,g:"mu<b>SI</b>cian nhấn âm 2 · còn lại nhấn âm 1"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets.",
 voc:["preparation","information","enjoyable","unmodern","intelligently","begins"],
 gram:["adj + <b>N</b> (careful preparation) · many useful + <b>N số nhiều</b>","very + <b>adj</b> · look + <b>adj</b> (look modern / unmodern)","V + <b>adv</b> (spoke intelligently)","S số ít + <b>V-s/es</b> (thì hiện tại đơn – lịch trình)"],
 items:[
 {n:5,type:"input",q:"The school needs careful @@ before the important examination.",w:"PREPARE",a:["preparation"],g:"careful + <b>N</b> → prepar<b>ation</b>"},
 {n:6,type:"input",q:"The library contains many useful @@ about history and science.",w:"INFORM",a:["information"],g:"many useful + <b>N</b> → inform<b>ation</b> (thường không đếm được)"},
 {n:7,type:"input",q:"The football activity was very @@ for all the students.",w:"ENJOY",a:["enjoyable"],g:"very + <b>adj</b> → enjoy<b>able</b>"},
 {n:8,type:"input",q:"The old office looks @@ beside the modern school building.",w:"MODERN",a:["unmodern"],g:"look + <b>adj</b>, nghĩa ngược với modern → <b>un</b>modern"},
 {n:9,type:"input",q:"The gifted student spoke @@ during the class discussion.",w:"INTELLIGENT",a:["intelligently"],g:"spoke + <b>adv</b> → intelligent<b>ly</b>"},
 {n:10,type:"input",q:"The meeting @@ at eight in the school library.",w:"BEGINNER",a:["begins","began"],g:"The meeting (số ít) + <b>V-s</b> → begin<b>s</b>"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["bus route","railway station","heritage village","residential district","performer","technician","sound system","guesthouse","old quarter","cultural center","town square"],
 gram:["from A to B = <b>between A and B</b>","outside = <b>not inside</b> · near = <b>not far from</b>","A before B → B <b>after</b> A <b>had V3</b> (việc xảy ra trước dùng quá khứ hoàn thành)"],
 items:[
 {n:11,type:"input",wide:1,q:"The bus route from the railway station to the heritage village passes through several residential districts.",lead:"The bus route between",a:["The bus route between the railway station and the heritage village passes through several residential districts."],g:"from A to B → <b>between A and B</b>"},
 {n:12,type:"input",wide:1,q:"The performers were outside the theatre while the technicians were checking the sound system.",lead:"The performers were not",a:["The performers were not inside the theatre while the technicians were checking the sound system.","The performers were not in the theatre while the technicians were checking the sound system."],g:"outside = <b>not inside</b>"},
 {n:13,type:"input",wide:1,q:"The guesthouse is near the old quarter, so visitors can easily walk there.",lead:"The guesthouse is not",a:["The guesthouse is not far from the old quarter, so visitors can easily walk there."],g:"near = <b>not far from</b>"},
 {n:14,type:"input",wide:1,q:"The cultural center closed before the tourists reached the town square.",lead:"The tourists reached the town square",a:["The tourists reached the town square after the cultural center had closed.","The tourists reached the town square after the cultural center closed."],g:"A before B → B <b>after</b> A <b>had closed</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the exchanges.",
 voc:["remind","suitable","collaborative work","facility","laboratory","free time","behind","how long","quieter than","lend","no problem"],
 gram:["<b>much</b> + N không đếm được (much free time) · <b>many</b> + N số nhiều","<b>How long</b> …? → hỏi bao lâu · <b>How often</b> …? → hỏi bao nhiêu lần","adj ngắn + <b>-er than</b> (quieter than, larger than)","<b>in front of</b> (đủ 3 chữ) · across from (không có of)"],
 items:[
 {n:15,type:"mcq",q:"Hoa: “What should we do if we forget the meeting time?” – Lan: “Check the timetable; it will ______ you.”",o:["leave","search","attend","remind"],m:["rời đi","tìm kiếm","tham dự","nhắc nhở"],a:3,g:"it will <b>remind</b> you: nó sẽ nhắc bạn"},
 {n:16,type:"mcq",q:"Peter: “Can students use this room for group projects?” – Tom: “Yes. It’s very ______ for collaborative work.”",o:["royal","famous","suitable","short"],m:["hoàng gia","nổi tiếng","phù hợp","ngắn"],a:2,g:"be <b>suitable for</b> sth: phù hợp cho"},
 {n:17,type:"mcq",q:"Nam: “What is the most useful school ______ for science students?” – Minh: “Probably the laboratory.”",o:["subject","suggestion","facility","holiday brochure"],m:["môn học","lời gợi ý","cơ sở vật chất","tờ quảng cáo kỳ nghỉ"],a:2,g:"laboratory là một <b>facility</b> (cơ sở vật chất)"},
 {n:18,type:"mcq",q:"Mai: “Do you have ______ free time after school?” – Hoa: “Not really. I have lots of homework.”",o:["many","much","a few","some of"],m:["nhiều (N đếm được)","nhiều (N không đếm được)","một vài (N đếm được)","một vài trong số"],a:1,g:"<b>much</b> + time (không đếm được)"},
 {n:19,type:"mcq",q:"Lan: “Where is the swimming pool?” – Nam: “It’s ______ the sports hall.”",o:["behind","in front","until","across from of"],m:["phía sau","phía trước (thiếu of)","cho đến khi","(sai: thừa of)"],a:0},
 {n:20,type:"mcq",q:"Tom: “______ do you usually stay at the library?” – Peter: “About an hour.”",o:["How often","When","How long","Where"],m:["bao lâu một lần","khi nào","bao lâu","ở đâu"],a:2,g:"About an hour → hỏi <b>How long</b>"},
 {n:21,type:"mcq",q:"Minh: “The countryside school is quieter ______ the city school.”",o:["as","than","like","from"],m:["như","hơn","giống như","từ"],a:1,g:"quiet<b>er than</b>"},
 {n:22,type:"mcq",q:"Hoa: “Is your classroom as large as ours?” – Mai: “No. Yours is ______ than mine.”",o:["larger","largest","as large","more large"],m:["rộng hơn","rộng nhất","rộng bằng","(sai)"],a:0,g:"large → <b>larger than</b>"},
 {n:23,type:"mcq",q:"Nam: “I can’t find my English book.” – Minh: “______”",o:["Why don’t you check your desk again?","It’s an interesting subject.","I bought a book yesterday.","The lesson starts at nine."],m:["Sao bạn không kiểm tra lại bàn học?","Đó là môn học thú vị.","Hôm qua mình mua 1 cuốn sách.","Tiết học bắt đầu lúc 9 giờ."],a:0,g:"<b>Why don’t you</b> + V? → đưa lời khuyên"},
 {n:24,type:"mcq",q:"Lan: “Thank you for lending me your notes.” – Hoa: “______”",o:["No problem.","That’s too bad.","I disagree.","It was yesterday."],m:["Không có gì.","Tệ quá.","Mình không đồng ý.","Đó là hôm qua."],a:0,g:"Thank you → <b>No problem. / You’re welcome.</b>"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for 29–30.",split:1,
 ptitle:"Our School Art Exhibition",
 passage:"<p><span data-ev='r25'>Last Friday, our school held an [art exhibition] in the library.</span> <span data-ev='r26'>Students from different classes showed their [paintings|painting], [photographs|photograph], and [paper models|paper model].</span> The exhibition was part of our school's Arts Week, and everyone could visit it during the [lunch break]. <span data-ev='r30'>My class prepared a large picture of our town. We used [watercolors] to paint the river, the market, and the old bridge.</span> <span data-ev='r27'>Lan took photographs of [local people], while Minh made a model of a small house from [recycled paper].</span> Our art teacher helped us [arrange] the works on tables and walls. <span data-ev='r28'>Many students and teachers visited the exhibition. They wrote short [comments|comment] on cards next to their favorite works.</span> <span data-ev='r29'>The exhibition helped us see how [creative] our classmates were.</span> We hope to [organize] another one next year, perhaps in the school hall.</p>",
 voc:["art exhibition","painting","photograph","paper model","lunch break","watercolors","local people","recycled paper","arrange","comment","creative","organize","clay statue"],
 gram:["<b>while</b>: trong khi (nối 2 hành động song song)","help sb <b>V</b> (helped us arrange) · hope <b>to V</b>"],
 items:[
 {n:25,type:"tf",q:"The school organized the art exhibition last Friday.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"All the artworks in the exhibition were made by professional artists.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Minh made a small house model using recycled paper.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"Visitors could write comments about their favorite artworks.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["Students learn how to use recycled materials in their lessons.","The school library organizes a photography competition every year.","An exhibition gives students a chance to display their creative artworks.","Teachers show students how to paint pictures of famous places."],m:["Học sinh học cách dùng vật liệu tái chế trong giờ học.","Thư viện trường tổ chức thi nhiếp ảnh hằng năm.","Triển lãm cho học sinh cơ hội trưng bày tác phẩm sáng tạo.","Giáo viên dạy học sinh vẽ các địa danh nổi tiếng."],a:2,ev:"r29"},
 {n:30,type:"mcq",q:"Which of the following is NOT mentioned in the passage?",o:["Watercolor paintings.","Photographs.","Paper models.","Clay statues."],m:["Tranh màu nước.","Ảnh chụp.","Mô hình giấy.","Tượng đất sét."],a:3,ev:"r26"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer to fill in each blank.",split:1,
 ptitle:"My Favorite Musical Performance",
 passage:"<p>Last weekend, our school held a special [music show] in the school hall. Many students [took part in|take part in] the event, and their performances were excellent. The [programme] included traditional songs, modern music and exciting dances. Everyone was excited to see their friends perform [on stage]. My class prepared a short [musical performance]. We played several musical {31}, including the piano, guitar and [violin]. Our teacher helped us practice for three weeks before the show. Although we were [nervous], we tried our best to give a good performance. The show started {32} 7 p.m. and lasted for nearly two hours. There were {33} people in the [audience], including teachers, parents and students. The most exciting part was a traditional dance performed by Grade 8 students. Their [costumes|costume] were colorful and their movements were very {34}. At the end, the audience gave them a big [round of applause]. I felt proud because our class received a special [prize]. The experience taught me to work {35} with others and be more [confident]. I hope we can {36} in another music show next year.</p>",
 voc:["music show","take part in","programme","on stage","musical instruments","violin","nervous","audience","costume","graceful","round of applause","prize","work together","confident","participate"],
 gram:["<b>at</b> + giờ (at 7 p.m.)","<b>many</b> + N số nhiều (many people)","<b>Although</b> + mệnh đề, mệnh đề: mặc dù","<b>participate in</b> = <b>take part in</b>: tham gia"],
 items:[
 {n:31,type:"mcq",o:["instruments","galleries","portraits","exhibitions"],m:["nhạc cụ","phòng trưng bày","tranh chân dung","triển lãm"],a:0,g:"musical <b>instruments</b>: piano, guitar, violin"},
 {n:32,type:"mcq",o:["in","on","at","from"],m:["vào (tháng/năm)","vào (thứ/ngày)","lúc (giờ)","từ"],a:2,g:"<b>at</b> 7 p.m."},
 {n:33,type:"mcq",o:["much","many","little","any"],m:["nhiều (N không đếm được)","nhiều (N đếm được)","ít","nào"],a:1,g:"<b>many</b> + people"},
 {n:34,type:"mcq",o:["graceful","terrible","careless","boring"],m:["duyên dáng, uyển chuyển","tệ","cẩu thả","nhàm chán"],a:0},
 {n:35,type:"mcq",o:["alone","together","badly","rudely"],m:["một mình","cùng nhau","tệ","thô lỗ"],a:1,g:"work <b>together</b> with others"},
 {n:36,type:"mcq",o:["participate","disappear","refuse","complain"],m:["tham gia","biến mất","từ chối","phàn nàn"],a:0,g:"<b>participate in</b> sth: tham gia"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: classical music",
 voc:["classical music festival","classical music composer","classical music orchestra","musical performance","famous composer","talented musician","music lover"],
 gram:["Cụm danh từ: <b>N + N</b> (classical music festival) · <b>adj + N</b> (talented musician)","festival = sự kiện diễn ra định kỳ · composer = người <b>viết</b> nhạc"],
 items:[
 {n:37,type:"input",wide:1,q:"The @@, which takes place every spring, attracts music lovers from many countries.",a:["classical music festival"],g:"takes place every spring → <b>festival</b>"},
 {n:38,type:"input",wide:1,q:"A @@ wrote the music for the festival.",a:["classical music composer","famous composer"],g:"wrote the music → <b>composer</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["sell","ask first","let me know","hand in","extra time","difficult","instead of"],
 gram:["<b>Let me know</b> …: cho tôi biết …","<b>hand in</b> = nộp (bài)"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the message say?",o:["Juan will sell Maria his guitar if she wants it.","Pedro has a guitar which Maria might want to buy.","Juan would prefer to sell his guitar to Pedro.","Juan has promised to sell his guitar to Pedro instead of Maria."],m:["Juan sẽ bán đàn cho Maria nếu cô ấy muốn.","Pedro có cây đàn Maria có thể muốn mua.","Juan muốn bán đàn cho Pedro hơn.","Juan đã hứa bán đàn cho Pedro thay vì Maria."],a:0,g:"“you asked me first” → Maria được ưu tiên mua"},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the notice say?",o:["The homework given out on Friday must be returned by Monday.","Students who wish to hand in their homework on Monday should tell Mr Peters.","Anyone having problems with their homework may have extra time to complete it.","All students must hand in their homework on Monday instead of Friday."],m:["Bài tập phát hôm thứ Sáu phải nộp trước thứ Hai.","HS muốn nộp bài thứ Hai phải báo thầy Peters.","Ai gặp khó khăn với bài tập có thể có thêm thời gian để làm xong.","Tất cả HS phải nộp bài vào thứ Hai thay vì thứ Sáu."],a:2,g:"“if you haven’t finished it by Friday, you can hand it in on Monday”"}
 ]},
{id:"s9",tag:"✔1",title:"Vocab check",ins:"Đọc nghĩa tiếng Việt → viết từ tiếng Anh. Cô bấm vào ô trống rồi bấm từ trong ô từ (có 2 từ thừa).",split:1,check:1,vclosed:1,
 bank:["choir","orchestra","charity","musical instrument","facility","suitable","remind","preparation","enjoyable","graceful","composer","exhibition","watercolors","residential district","gallery","portrait"],
 voc:["choir","orchestra","charity","musical instrument","facility","suitable","remind","preparation","enjoyable","graceful","composer","exhibition","watercolors","residential district"],
 gram:[],
 items:[
 {n:"V1",type:"input",q:"dàn hợp xướng → @@",a:["choir"]},
 {n:"V2",type:"input",q:"dàn nhạc → @@",a:["orchestra"]},
 {n:"V3",type:"input",q:"tổ chức từ thiện → @@",a:["charity"]},
 {n:"V4",type:"input",q:"nhạc cụ → @@",a:["musical instrument","instrument"]},
 {n:"V5",type:"input",q:"cơ sở vật chất → @@",a:["facility"]},
 {n:"V6",type:"input",q:"phù hợp → @@",a:["suitable"]},
 {n:"V7",type:"input",q:"nhắc nhở → @@",a:["remind"]},
 {n:"V8",type:"input",q:"sự chuẩn bị → @@",a:["preparation"]},
 {n:"V9",type:"input",q:"thú vị, đáng thưởng thức → @@",a:["enjoyable"]},
 {n:"V10",type:"input",q:"duyên dáng, uyển chuyển → @@",a:["graceful"]},
 {n:"V11",type:"input",q:"nhà soạn nhạc → @@",a:["composer"]},
 {n:"V12",type:"input",q:"cuộc triển lãm → @@",a:["exhibition"]},
 {n:"V13",type:"input",q:"màu nước → @@",a:["watercolors","watercolours","watercolor","watercolour"]},
 {n:"V14",type:"input",q:"khu dân cư → @@",a:["residential district"]}
 ]},
{id:"s10",tag:"✔2",title:"Phrase & structure check",ins:"Điền cụm từ / cấu trúc đã gặp trong đề (gợi ý tiếng Việt trong ngoặc). Bấm ô trống rồi bấm từ (có 3 từ thừa).",split:1,check:1,vclosed:1,
 bank:["between","far from","had closed","How long","much","many","at","together","in","than","round","How often","on","among"],
 voc:["between … and …","far from","had closed","how long","much","many","at","together","in","than","round"],
 gram:["from A to B = <b>between A and B</b> · near = <b>not far from</b>","A before B → B <b>after</b> A <b>had V3</b>","<b>How long</b> (bao lâu) ≠ <b>How often</b> (bao lâu một lần)","<b>much</b> + N không đếm được · <b>many</b> + N số nhiều","<b>at</b> + giờ · <b>participate in</b> · adj-er <b>than</b>","work <b>together</b> · a big <b>round</b> of applause"],
 items:[
 {n:"P1",type:"input",q:"The cinema is @@ the bank and the post office. (ở giữa)",a:["between"]},
 {n:"P2",type:"input",q:"My house is not @@ the school, so I walk there. (không xa)",a:["far from"]},
 {n:"P3",type:"input",q:"We arrived after the museum @@. (đã đóng cửa – quá khứ hoàn thành)",a:["had closed"]},
 {n:"P4",type:"input",q:"@@ do you stay at the library? – About an hour. (bao lâu)",a:["How long"]},
 {n:"P5",type:"input",q:"I don’t have @@ free time today. (nhiều – N không đếm được)",a:["much"]},
 {n:"P6",type:"input",q:"There were @@ people in the audience. (nhiều – N đếm được)",a:["many"]},
 {n:"P7",type:"input",q:"The show started @@ 7 p.m. (lúc + giờ)",a:["at"]},
 {n:"P8",type:"input",q:"The project taught me to work @@ with others. (cùng nhau)",a:["together"]},
 {n:"P9",type:"input",q:"I hope we can participate @@ another music show. (tham gia vào)",a:["in"]},
 {n:"P10",type:"input",q:"The countryside school is quieter @@ the city school. (hơn)",a:["than"]},
 {n:"P11",type:"input",q:"The audience gave them a big @@ of applause. (tràng pháo tay)",a:["round"]}
 ]}
];
