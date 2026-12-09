/* ===== GS7 – Cuối kì 1 – Test 04 · dữ liệu ===== */
const TEST_NO="04";
const CLASS_DEFAULT=(window.PU_MODE==='group'&&window.PU_ROSTER)?window.PU_ROSTER.slice():[(window.PU_STUDENT||(window.PU_CONFIG||{}).defaultName||'Cục Dàng')];

const VOC={
"contributed":["/kənˈtrɪbjuːtɪd/","v","đã đóng góp"],"included":["/ɪnˈkluːdɪd/","v","đã bao gồm"],"originated":["/əˈrɪdʒɪneɪtɪd/","v","đã bắt nguồn"],"described":["/dɪˈskraɪbd/","v","đã mô tả"],
"science":["/ˈsaɪəns/","n","khoa học"],"season":["/ˈsiːzn/","n","mùa"],"suitable":["/ˈsuːtəbl/","adj","phù hợp"],"visual":["/ˈvɪʒuəl/","adj","thuộc về thị giác, hình ảnh"],
"display":["/dɪˈspleɪ/","v","trưng bày"],"include":["/ɪnˈkluːd/","v","bao gồm"],"prefer":["/prɪˈfɜː(r)/","v","thích hơn"],"drawing":["/ˈdrɔːɪŋ/","n","bức vẽ; môn vẽ"],
"character":["/ˈkærəktə(r)/","n","nhân vật; tính cách"],"charity":["/ˈtʃærəti/","n","tổ chức từ thiện"],"similar":["/ˈsɪmələ(r)/","adj","giống nhau"],"relaxing":["/rɪˈlæksɪŋ/","adj","thư giãn"],
"suggestion":["/səˈdʒestʃən/","n","lời gợi ý"],"attendees":["/əˌtenˈdiːz/","n","người tham dự"],"interesting":["/ˈɪntrəstɪŋ/","adj","thú vị"],"impressive":["/ɪmˈpresɪv/","adj","ấn tượng"],"correctly":["/kəˈrektli/","adv","một cách chính xác"],"founded":["/ˈfaʊndɪd/","v","được thành lập"],
"evidence":["/ˈevɪdəns/","n","bằng chứng"],"custom":["/ˈkʌstəm/","n","phong tục"],"appear":["/əˈpɪə(r)/","v","xuất hiện"],"experienced":["/ɪkˈspɪəriənst/","adj","có kinh nghiệm"],"craftsman":["/ˈkrɑːftsmən/","n","thợ thủ công, nghệ nhân"],"ancient technique":["/ˈeɪnʃənt tekˈniːk/","n","kỹ thuật cổ xưa"],"family ticket":["/ˈfæməli ˈtɪkɪt/","n","vé gia đình"],"price":["/praɪs/","n","giá"],"cultural performance":["/ˈkʌltʃərəl pəˈfɔːməns/","n","buổi biểu diễn văn hóa"],"remote village":["/rɪˈməʊt ˈvɪlɪdʒ/","n","ngôi làng hẻo lánh"],"crowded":["/ˈkraʊdɪd/","adj","đông đúc"],"the same as":["/ðə seɪm əz/","phr","giống với"],"different from":["/ˈdɪfrənt frəm/","phr","khác với"],
"encourage":["/ɪnˈkʌrɪdʒ/","v","khuyến khích"],"reading club":["/ˈriːdɪŋ klʌb/","n","câu lạc bộ đọc sách"],"improve":["/ɪmˈpruːv/","v","cải thiện"],"equipment":["/ɪˈkwɪpmənt/","n","thiết bị"],"staffroom":["/ˈstɑːfruːm/","n","phòng giáo viên"],"laboratory":["/ləˈbɒrətri/","n","phòng thí nghiệm"],"between":["/bɪˈtwiːn/","prep","ở giữa (2 vật)"],"among":["/əˈmʌŋ/","prep","ở giữa (nhiều vật)"],"however":["/haʊˈevə(r)/","adv","tuy nhiên"],"appointment":["/əˈpɔɪntmənt/","n","cuộc hẹn"],"timetable":["/ˈtaɪmteɪbl/","n","thời khóa biểu"],"i'd rather":["/aɪd ˈrɑːðə(r)/","phr","tôi thích … hơn"],"midterm examination":["/ˌmɪdtɜːm ɪɡˌzæmɪˈneɪʃn/","n","kỳ thi giữa kỳ"],"well done!":["/wel dʌn/","phr","Làm tốt lắm!"],
"folk singing":["/fəʊk ˈsɪŋɪŋ/","n","hát dân ca"],"province":["/ˈprɒvɪns/","n","tỉnh"],"perform":["/pəˈfɔːm/","v","biểu diễn"],"in pairs":["/ɪn peəz/","phr","theo cặp"],"traditional clothes":["/trəˈdɪʃənl kləʊðz/","n","trang phục truyền thống"],"take turns":["/teɪk tɜːnz/","phr","lần lượt, thay phiên"],"melody":["/ˈmelədi/","n","giai điệu"],"gentle":["/ˈdʒentl/","adj","nhẹ nhàng"],"meaningful":["/ˈmiːnɪŋfl/","adj","ý nghĩa"],"village festival":["/ˈvɪlɪdʒ ˈfestɪvl/","n","lễ hội làng"],"local club":["/ˈləʊkl klʌb/","n","câu lạc bộ địa phương"],"cultural heritage":["/ˈkʌltʃərəl ˈherɪtɪdʒ/","n","di sản văn hóa"],"keep it alive":["/kiːp ɪt əˈlaɪv/","phr","giữ gìn, duy trì"],"drum":["/drʌm/","n","cái trống"],
"musical instrument":["/ˌmjuːzɪkl ˈɪnstrəmənt/","n","nhạc cụ"],"hobby":["/ˈhɒbi/","n","sở thích"],"note":["/nəʊt/","n","nốt nhạc"],"give up":["/ɡɪv ˈʌp/","phr","bỏ cuộc"],"practise":["/ˈpræktɪs/","v","luyện tập"],"technique":["/tekˈniːk/","n","kỹ thuật"],"community centre":["/kəˈmjuːnəti ˈsentə(r)/","n","nhà văn hóa cộng đồng"],"audience":["/ˈɔːdiəns/","n","khán giả"],"progress":["/ˈprəʊɡres/","n","sự tiến bộ"],"passion":["/ˈpæʃn/","n","niềm đam mê"],"inspiring":["/ɪnˈspaɪərɪŋ/","adj","truyền cảm hứng"],"skill":["/skɪl/","n","kỹ năng"],
"folk music festival":["/fəʊk ˈmjuːzɪk ˈfestɪvl/","n","lễ hội nhạc dân gian"],"traditional folk music":["/trəˈdɪʃənl fəʊk ˈmjuːzɪk/","n","nhạc dân gian truyền thống"],"folk music event":["/fəʊk ˈmjuːzɪk ɪˈvent/","n","sự kiện nhạc dân gian"],"folk music composer":["/fəʊk ˈmjuːzɪk kəmˈpəʊzə(r)/","n","nhạc sĩ sáng tác nhạc dân gian"],"folk song":["/ˈfəʊk sɒŋ/","n","bài dân ca"],"musical performance":["/ˈmjuːzɪkl pəˈfɔːməns/","n","buổi biểu diễn âm nhạc"],"choir":["/ˈkwaɪə(r)/","n","dàn hợp xướng"],
"reserved":["/rɪˈzɜːvd/","adj","đã được đặt trước"],"birthday party":["/ˈbɜːθdeɪ ˈpɑːti/","n","tiệc sinh nhật"],"lend":["/lend/","v","cho mượn"],"borrow":["/ˈbɒrəʊ/","v","mượn"],"return":["/rɪˈtɜːn/","v","trả lại"],"textbook":["/ˈtekstbʊk/","n","sách giáo khoa"],"get it back":["/ɡet ɪt bæk/","phr","nhận lại"],
"contribute":["/kənˈtrɪbjuːt/","v","đóng góp"],"originate":["/əˈrɪdʒɪneɪt/","v","bắt nguồn"],"attendee":["/əˌtenˈdiː/","n","người tham dự"],"found":["/faʊnd/","v","thành lập"],
"much":["/mʌtʃ/","det","nhiều (+ N không đếm được)"],"many":["/ˈmeni/","det","nhiều (+ N đếm được số nhiều)"],"same":["/seɪm/","adj","giống"],"from":["/frəm/","prep","(different) from: khác với"],"at":["/æt/","prep","lúc (+ giờ)"],"to":["/tə/","prep","encourage sb to V"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["contributed","included","originated","described","science","season","suitable","visual","display","include","prefer","drawing","character","charity","similar","relaxing"],
 gram:["Đuôi <b>-ed</b>: /ɪd/ sau t, d (contributed, included) · /t/ sau âm vô thanh /p k f s ʃ tʃ/ · /d/ với các âm còn lại (described)","<b>s</b> thường đọc /s/ · <b>s</b> trong <b>-sual / -sure</b> đọc /ʒ/: visual, usual, pleasure","Động từ 2 âm tiết → thường nhấn âm 2 · danh từ 2 âm tiết → thường nhấn âm 1 (DRAWing)","Đuôi <b>-ing</b> không làm đổi trọng âm: re<b>LAX</b>ing"],
 items:[
 {n:1,type:"mcq",o:["contribut<u>ed</u>","includ<u>ed</u>","originat<u>ed</u>","describ<u>ed</u>"],p:["/kənˈtrɪbjuːtɪd/","/ɪnˈkluːdɪd/","/əˈrɪdʒɪneɪtɪd/","/dɪˈskraɪbd/"],m:["đã đóng góp","đã bao gồm","đã bắt nguồn","đã mô tả"],a:3,g:"describ<b>ed</b> → /d/ · còn lại /ɪd/ (sau t, d)"},
 {n:2,type:"mcq",o:["<u>s</u>cience","<u>s</u>eason","<u>s</u>uitable","vi<u>s</u>ual"],p:["/ˈsaɪəns/","/ˈsiːzn/","/ˈsuːtəbl/","/ˈvɪʒuəl/"],m:["khoa học","mùa","phù hợp","thị giác"],a:3,g:"vi<b>s</b>ual → /ʒ/ · còn lại /s/"},
 {n:3,type:"mcq",o:["display","include","prefer","drawing"],p:["/dɪˈspleɪ/","/ɪnˈkluːd/","/prɪˈfɜː(r)/","/ˈdrɔːɪŋ/"],m:["trưng bày","bao gồm","thích hơn","bức vẽ"],a:3,g:"<b>DRAW</b>ing nhấn âm 1 · còn lại nhấn âm 2"},
 {n:4,type:"mcq",o:["character","charity","similar","relaxing"],p:["/ˈkærəktə(r)/","/ˈtʃærəti/","/ˈsɪmələ(r)/","/rɪˈlæksɪŋ/"],m:["nhân vật","từ thiện","giống nhau","thư giãn"],a:3,g:"re<b>LAX</b>ing nhấn âm 2 · còn lại nhấn âm 1"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets.",
 voc:["suggestion","attendees","interesting","impressive","correctly","founded"],
 gram:["a useful + <b>N</b> (a useful suggestion) · Many + <b>N số nhiều</b>","very + <b>adj</b> · large, modern, and very + <b>adj</b>","V + O + <b>adv</b> (completed … correctly)","was + <b>V3</b> (bị động: was founded = được thành lập)"],
 items:[
 {n:5,type:"input",q:"The teacher gave us a useful @@ about the school activity.",w:"SUGGEST",a:["suggestion"],g:"a useful + <b>N</b> → suggest<b>ion</b>"},
 {n:6,type:"input",q:"Many @@ attended the meeting about modern technology.",w:"ATTEND",a:["attendees"],g:"Many + <b>N số nhiều (người)</b> → attend<b>ees</b>"},
 {n:7,type:"input",q:"The science examination was difficult but very @@.",w:"INTEREST",a:["interesting"],g:"very + <b>adj</b> (vật gây hứng thú) → interest<b>ing</b>"},
 {n:8,type:"input",q:"The new school hall is large, modern, and very @@.",w:"IMPRESS",a:["impressive"],g:"very + <b>adj</b> → impress<b>ive</b>"},
 {n:9,type:"input",q:"The talented student completed the maths activity @@.",w:"CORRECT",a:["correctly"],g:"bổ nghĩa động từ completed → <b>adv</b>: correct<b>ly</b>"},
 {n:10,type:"input",q:"The school was @@ many years ago in this neighborhood.",w:"FOUND",a:["founded"],g:"was + <b>V3</b> → found<b>ed</b> (found – founded – founded: thành lập)"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["evidence","custom","appear","experienced","craftsman","ancient technique","family ticket","price","cultural performance","remote village","crowded","the same as","different from"],
 gram:["only a little + N không đếm được = <b>not much</b> + N","only a few + N số nhiều = <b>not many</b> + N","How much is …? = <b>What is the price of</b> …?","different from = <b>not the same as</b>"],
 items:[
 {n:11,type:"input",wide:1,q:"There is only a little evidence showing exactly when this custom first appeared.",lead:"There isn’t",a:["There isn’t much evidence showing exactly when this custom first appeared."],g:"a little (ít) → <b>isn’t much</b>"},
 {n:12,type:"input",wide:1,q:"There are a few experienced craftsmen who still know how to use this ancient technique.",lead:"There aren’t",a:["There aren’t many experienced craftsmen who still know how to use this ancient technique."],g:"a few (vài) → <b>aren’t many</b>"},
 {n:13,type:"input",wide:1,q:"How much is a family ticket to the cultural performance?",lead:"What",a:["What is the price of a family ticket to the cultural performance?","What’s the price of a family ticket to the cultural performance?","What does a family ticket to the cultural performance cost?"],g:"How much is …? → <b>What is the price of</b> …?"},
 {n:14,type:"input",wide:1,q:"Life in this remote village is different from life in the crowded city center.",lead:"Life in this remote village is not",a:["Life in this remote village is not the same as life in the crowded city center.","Life in this remote village is not like life in the crowded city center.","Life in this remote village is not similar to life in the crowded city center."],g:"different from → <b>not the same as</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the exchanges.",
 voc:["encourage","reading club","improve","equipment","staffroom","laboratory","between","among","however","appointment","timetable","i'd rather","midterm examination","well done!"],
 gram:["<b>encourage</b> sb <b>to V</b>: khuyến khích ai làm gì","<b>at</b> + giờ (at 7:15)","<b>between</b> A <b>and</b> B (2 vật) · <b>among</b> (từ 3 trở lên)","…; <b>however</b>, … (tuy nhiên – 2 ý trái ngược)","What about + V-ing? → <b>I’d rather</b> + V (tôi thích … hơn)"],
 items:[
 {n:15,type:"mcq",q:"Lan: “Why did the teacher ______ us to join the reading club?” – Hoa: “She thinks it will improve our vocabulary.”",o:["leave","cover","pass","encourage"],m:["rời đi","che phủ","đi qua","khuyến khích"],a:3,g:"<b>encourage</b> sb <b>to V</b>"},
 {n:16,type:"mcq",q:"Nam: “Is the new computer room useful?” – Minh: “Very. It has ______ equipment for online lessons and projects.”",o:["compulsory","royal","modern","beautiful"],m:["bắt buộc","hoàng gia","hiện đại","đẹp"],a:2,g:"<b>modern equipment</b>: thiết bị hiện đại"},
 {n:17,type:"mcq",q:"Tom: “Who works in this room?” – Peter: “The teachers. It’s the ______.”",o:["laboratory","entrance","staffroom","break time"],m:["phòng thí nghiệm","lối vào","phòng giáo viên","giờ ra chơi"],a:2},
 {n:18,type:"mcq",q:"Mai: “When does your first lesson start?” – Hoa: “______ 7:15 every morning.”",o:["In","At","On","During"],m:["vào (tháng/năm)","lúc (giờ)","vào (thứ/ngày)","trong suốt"],a:1,g:"<b>at</b> + giờ"},
 {n:19,type:"mcq",q:"Lan: “Where’s the library?” – Nam: “It’s ______ the computer room and the school office.”",o:["between","among","through","under of"],m:["ở giữa (2 vật)","ở giữa (nhiều vật)","xuyên qua","(sai: thừa of)"],a:0,g:"<b>between</b> A <b>and</b> B"},
 {n:20,type:"mcq",q:"Peter: “I wanted to attend the meeting; ______, I had a doctor’s appointment.”",o:["therefore","and","however","so"],m:["do đó","và","tuy nhiên","vì vậy"],a:2,g:"2 ý trái ngược → <b>however</b>"},
 {n:21,type:"mcq",q:"Hoa: “Your timetable is ______ mine.” – Mai: “Yes. We have exactly the same subjects.”",o:["different from","the same as","more difficult than","less busy than"],m:["khác với","giống với","khó hơn","ít bận hơn"],a:1,g:"exactly the same → <b>the same as</b>"},
 {n:22,type:"mcq",q:"Minh: “This school is older than ours.” – Nam: “Yes, ours is ______.”",o:["newer","newest","as old","more old"],m:["mới hơn","mới nhất","cũ bằng","(sai)"],a:0,g:"older ↔ <b>newer</b>"},
 {n:23,type:"mcq",q:"Lan: “What about joining the school football club?” – Hoa: “______”",o:["I’d rather join the badminton club.","It’s behind the library.","I joined at 7 a.m.","No, that’s a classroom."],m:["Mình thích tham gia CLB cầu lông hơn.","Nó ở sau thư viện.","Mình tham gia lúc 7 giờ sáng.","Không, đó là lớp học."],a:0,g:"What about + V-ing? → <b>I’d rather</b> + V"},
 {n:24,type:"mcq",q:"Tom: “I passed my midterm examination!” – Peter: “______”",o:["Well done!","Never mind.","What a pity!","I don’t agree."],m:["Giỏi quá!","Đừng bận tâm.","Tiếc quá!","Mình không đồng ý."],a:0,g:"Tin vui → <b>Well done! / Congratulations!</b>"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for 29–30.",split:1,
 ptitle:"A Traditional Folk Song",
 passage:"<p><span data-ev='r25'>Quan ho is a type of traditional [folk singing] from Bac Ninh [Province] in northern Viet Nam.</span> <span data-ev='r26'>It is usually [performed|perform] by groups of men and women who sing [in pairs].</span> The singers wear [traditional clothes], and they often [take turns] singing questions and answers to each other. <span data-ev='r27'>Quan ho songs are about love, friendship, and daily life.</span> The [melodies|melody] are [gentle], and the words are often beautiful and [meaningful]. In the past, people sang these songs at [village festivals|village festival] or when friends met. Today, [local clubs|local club] teach young people how to sing quan ho. My grandmother enjoys this music and sometimes sings it at home. <span data-ev='r28'>She says folk songs help children understand the feelings and [customs|custom] of people in the past.</span> <span data-ev='r29'>I think quan ho is an important part of our [cultural heritage], so we should [keep it alive].</span></p>",
 voc:["folk singing","province","perform","in pairs","traditional clothes","take turns","melody","gentle","meaningful","village festival","local club","custom","cultural heritage","keep it alive","drum"],
 gram:["be <b>performed</b> by: được biểu diễn bởi (bị động)","help sb <b>V</b> (help children understand) · <b>take turns</b> + V-ing: lần lượt làm gì"],
 items:[
 {n:25,type:"tf",q:"Quan ho is a traditional type of singing from northern Viet Nam.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"Quan ho is usually performed by groups of women only.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Quan ho songs often describe love, friendship, and daily life.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"My grandmother believes that folk songs help children understand traditional customs.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["The history and cultural importance of quan ho folk singing.","The different musical instruments used in Vietnamese festivals.","The daily activities of young people in Bac Ninh Province.","The reasons why traditional clothes are popular in Viet Nam."],m:["Lịch sử và giá trị văn hóa của dân ca quan họ.","Các nhạc cụ dùng trong lễ hội Việt Nam.","Sinh hoạt hằng ngày của giới trẻ Bắc Ninh.","Lý do trang phục truyền thống phổ biến ở Việt Nam."],a:0,ev:"r29"},
 {n:30,type:"mcq",q:"Which of the following is NOT mentioned in the passage?",o:["Village festivals.","Singing in pairs.","Traditional clothes.","Drums."],m:["Lễ hội làng.","Hát theo cặp.","Trang phục truyền thống.","Trống."],a:3}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer to fill in each blank.",split:1,
 ptitle:"Learning to Play the Guitar",
 passage:"<p>Playing a [musical instrument] is a popular [hobby] among young people. My brother Minh started learning the guitar two years ago. At first, he found it difficult to remember the [notes|note] and play simple songs. However, he did not [give up] because he really loved music. Every evening, he spends about thirty minutes [practising|practise] in his bedroom. He usually listens to his favourite songs and tries to play them. His guitar teacher says that regular practice is the best way to improve musical {31}. Minh also watches online videos to learn new [techniques|technique]. Last month, he performed {32} a small music event at our [community centre]. There were {33} people watching him, and everyone enjoyed his performance. He played a beautiful song that made the [audience] feel happy. His teacher said that he had made great {34} since his first lesson. Now, Minh wants to join the school music club. He believes that music can bring people together and make life more interesting. I think his [passion] is truly {35}, and I hope he will continue to {36} his musical skills.</p>",
 voc:["musical instrument","hobby","note","give up","practise","technique","community centre","audience","skill","progress","passion","inspiring","improve"],
 gram:["<b>at</b> + địa điểm/sự kiện cụ thể (at a music event)","<b>many</b> + N số nhiều (many people)","<b>make progress</b>: tiến bộ","spend + time + <b>V-ing</b> · continue <b>to V</b>"],
 items:[
 {n:31,type:"mcq",o:["skills","galleries","paintings","audiences"],m:["kỹ năng","phòng trưng bày","bức tranh","khán giả"],a:0,g:"improve musical <b>skills</b>"},
 {n:32,type:"mcq",o:["on","at","between","from"],m:["trên","tại","ở giữa","từ"],a:1,g:"performed <b>at</b> a music event"},
 {n:33,type:"mcq",o:["much","little","many","any"],m:["nhiều (N không đếm được)","ít","nhiều (N đếm được)","nào"],a:2,g:"<b>many</b> + people"},
 {n:34,type:"mcq",o:["progress","noise","damage","trouble"],m:["sự tiến bộ","tiếng ồn","thiệt hại","rắc rối"],a:0,g:"<b>make great progress</b>"},
 {n:35,type:"mcq",o:["inspiring","disappointing","harmful","ordinary"],m:["truyền cảm hứng","đáng thất vọng","có hại","bình thường"],a:0},
 {n:36,type:"mcq",o:["improve","waste","forget","reduce"],m:["cải thiện","lãng phí","quên","giảm"],a:0,g:"continue to <b>improve</b> his skills"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: folk music",
 voc:["folk music festival","traditional folk music","folk music event","folk music composer","folk song","musical performance","choir"],
 gram:["Cụm danh từ: <b>N + N</b> (folk music festival) · <b>adj + N</b> (traditional folk music)","festival/event = sự kiện · composer = người <b>viết</b> nhạc"],
 items:[
 {n:37,type:"input",wide:1,q:"The @@, which celebrates music from different regions, takes place every year.",a:["folk music festival","folk music event"],g:"celebrates music from different regions → <b>folk music festival / event</b>"},
 {n:38,type:"input",wide:1,q:"The @@ wrote a folk song for the choir.",a:["folk music composer"],g:"wrote a folk song → <b>composer</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["reserved","birthday party","lend","borrow","return","textbook","get it back"],
 gram:["<b>lend</b> sb sth: cho ai mượn ≠ <b>borrow</b> sth from sb: mượn của ai","be <b>reserved for</b>: được đặt trước cho"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the sign say?",o:["Don't sit at the front of the café unless you're attending the party.","Only people invited to the party can come into the café.","If you're coming to the party, you shouldn't use the tables at the front.","All tables in the café are reserved for the birthday party."],m:["Đừng ngồi phía trước quán nếu bạn không dự tiệc.","Chỉ khách được mời dự tiệc mới vào quán được.","Nếu đến dự tiệc thì đừng dùng bàn phía trước.","Tất cả bàn trong quán đã đặt cho tiệc sinh nhật."],a:0,g:"Chỉ <b>bàn phía trước</b> được đặt cho tiệc"},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the message say?",o:["Marie is offering to lend Sylviane a book.","Marie wants to return one of Sylviane's books to her.","Marie is asking Sylviane to give back a book she has borrowed.","Marie wants to borrow another science textbook from Sylviane."],m:["Marie đề nghị cho Sylviane mượn sách.","Marie muốn trả lại 1 cuốn sách cho Sylviane.","Marie nhờ Sylviane trả lại cuốn sách đã mượn.","Marie muốn mượn thêm sách khoa học của Sylviane."],a:0,g:"“You can borrow my chemistry one” → Marie <b>cho mượn</b>"}
 ]},
{id:"s9",tag:"✔1",title:"Vocab check",ins:"Đọc nghĩa tiếng Việt → viết từ tiếng Anh. Cô bấm vào ô trống rồi bấm từ trong ô từ (có 2 từ thừa).",split:1,check:1,vclosed:1,
 bank:["contribute","originate","suggestion","attendee","impressive","found","staffroom","evidence","custom","craftsman","cultural heritage","melody","inspiring","folk song","equipment","appointment"],
 voc:["contribute","originate","suggestion","attendee","impressive","found","staffroom","evidence","custom","craftsman","cultural heritage","melody","inspiring","folk song"],
 gram:[],
 items:[
 {n:"V1",type:"input",q:"đóng góp → @@",a:["contribute"]},
 {n:"V2",type:"input",q:"bắt nguồn → @@",a:["originate"]},
 {n:"V3",type:"input",q:"lời gợi ý → @@",a:["suggestion"]},
 {n:"V4",type:"input",q:"người tham dự → @@",a:["attendee"]},
 {n:"V5",type:"input",q:"ấn tượng → @@",a:["impressive"]},
 {n:"V6",type:"input",q:"thành lập → @@",a:["found"]},
 {n:"V7",type:"input",q:"phòng giáo viên → @@",a:["staffroom"]},
 {n:"V8",type:"input",q:"bằng chứng → @@",a:["evidence"]},
 {n:"V9",type:"input",q:"phong tục → @@",a:["custom"]},
 {n:"V10",type:"input",q:"thợ thủ công, nghệ nhân → @@",a:["craftsman"]},
 {n:"V11",type:"input",q:"di sản văn hóa → @@",a:["cultural heritage"]},
 {n:"V12",type:"input",q:"giai điệu → @@",a:["melody"]},
 {n:"V13",type:"input",q:"truyền cảm hứng → @@",a:["inspiring"]},
 {n:"V14",type:"input",q:"bài dân ca → @@",a:["folk song"]}
 ]},
{id:"s10",tag:"✔2",title:"Phrase & structure check",ins:"Điền cụm từ / cấu trúc đã gặp trong đề (gợi ý tiếng Việt trong ngoặc). Bấm ô trống rồi bấm từ (có 3 từ thừa).",split:1,check:1,vclosed:1,
 bank:["much","many","price","same","from","however","at","between","progress","to","rather","therefore","among","cost"],
 voc:["much","many","price","the same as","different from","however","at","between","progress","encourage","i'd rather"],
 gram:["a little → <b>not much</b> + N không đếm được · a few → <b>not many</b> + N số nhiều","How much is …? = <b>What is the price of</b> …?","different <b>from</b> = not <b>the same as</b>","…; <b>however</b>, … · <b>at</b> + giờ · <b>between</b> A and B","make great <b>progress</b> · encourage sb <b>to</b> V · I’d <b>rather</b> + V"],
 items:[
 {n:"P1",type:"input",q:"There isn’t @@ evidence about this custom. (nhiều – N không đếm được)",a:["much"]},
 {n:"P2",type:"input",q:"There aren’t @@ craftsmen in the village now. (nhiều – N đếm được)",a:["many"]},
 {n:"P3",type:"input",q:"What is the @@ of a family ticket? (giá = How much is…?)",a:["price"]},
 {n:"P4",type:"input",q:"Life here is not the @@ as life in the city. (giống)",a:["same"]},
 {n:"P5",type:"input",q:"My timetable is different @@ yours. (khác với)",a:["from"]},
 {n:"P6",type:"input",q:"I wanted to go; @@, I had a doctor’s appointment. (tuy nhiên)",a:["however"]},
 {n:"P7",type:"input",q:"My first lesson starts @@ 7:15. (lúc + giờ)",a:["at"]},
 {n:"P8",type:"input",q:"The library is @@ the computer room and the office. (ở giữa 2 nơi)",a:["between"]},
 {n:"P9",type:"input",q:"Minh has made great @@ since his first lesson. (sự tiến bộ)",a:["progress"]},
 {n:"P10",type:"input",q:"The teacher encourages us @@ join the reading club. (encourage sb … V)",a:["to"]},
 {n:"P11",type:"input",q:"I’d @@ join the badminton club. (thích … hơn)",a:["rather"]}
 ]}
];
