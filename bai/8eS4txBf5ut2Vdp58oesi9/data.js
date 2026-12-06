/* ===== GS9 – Cuối kì 1 – Test 02 · dữ liệu ===== */
const CLASS_DEFAULT=["Nguyễn Hoàng Long","Phó Kim Ngân","Nguyễn Thị Thanh Hà","Phạm Quỳnh Anh","Trần Quân Bảo","Yến Thanh","Minh Thảo","Nguyễn Minh Trí","Nguyễn Phúc Vinh","Lê Ngọc Vân","Nguyễn Ng Mai Phương","Ngô Gia Bảo","Ngô Gia Kiệt","Yến Linh","Hồng Nguyên","Tiến Dũng","Phương Nhi","Thảo Trang"];
const SOLO_NAME="Quỳnh Anh";

/* từ vựng: key -> [IPA, loại từ, nghĩa] */
const VOC={
/* I. Phonetics */
"camped":["/kæmpt/","v","cắm trại (quá khứ)"],"trained":["/treɪnd/","v","huấn luyện (quá khứ)"],"enjoyed":["/ɪnˈdʒɔɪd/","v","thích thú (quá khứ)"],"arrived":["/əˈraɪvd/","v","đã đến nơi"],
"course":["/kɔːs/","n","khóa học"],"four":["/fɔː(r)/","num","số bốn"],"young":["/jʌŋ/","adj","trẻ"],"source":["/sɔːs/","n","nguồn"],
"outdoor":["/ˈaʊtdɔː(r)/","adj","ngoài trời"],"campsite":["/ˈkæmpsaɪt/","n","khu cắm trại"],"uniform":["/ˈjuːnɪfɔːm/","n","đồng phục"],"instructor":["/ɪnˈstrʌktə(r)/","n","người hướng dẫn, huấn luyện viên"],
"assignment":["/əˈsaɪnmənt/","n","bài tập, nhiệm vụ được giao"],"determined":["/dɪˈtɜːmɪnd/","adj","quyết tâm"],"memorable":["/ˈmemərəbl/","adj","đáng nhớ"],
/* II. Word form */
"significance":["/sɪɡˈnɪfɪkəns/","n","tầm quan trọng, ý nghĩa"],"religious":["/rɪˈlɪdʒəs/","adj","(thuộc) tôn giáo"],"organizer":["/ˈɔːɡənaɪzə(r)/","n","người / đơn vị tổ chức"],"organisation":["/ˌɔːɡənaɪˈzeɪʃn/","n","tổ chức"],
"contribute":["/kənˈtrɪbjuːt/","v","đóng góp"],"restore":["/rɪˈstɔː(r)/","v","trùng tu, khôi phục"],"explain":["/ɪkˈspleɪn/","v","giải thích"],"ceremony":["/ˈserəməni/","n","nghi lễ"],
"typical":["/ˈtɪpɪkl/","adj","tiêu biểu, đặc trưng"],"harmful":["/ˈhɑːmfl/","adj","có hại"],"surrounding environment":["/səˈraʊndɪŋ ɪnˈvaɪrənmənt/","n","môi trường xung quanh"],"warmly":["/ˈwɔːmli/","adv","một cách nồng nhiệt"],
/* III. Rewrite */
"steal":["/stiːl/","v","ăn trộm (stole – stolen)"],"exhausted":["/ɪɡˈzɔːstɪd/","adj","kiệt sức (người cảm thấy)"],"exhausting":["/ɪɡˈzɔːstɪŋ/","adj","gây kiệt sức (sự việc)"],"decorate":["/ˈdekəreɪt/","v","trang trí"],"learning app":["/ˈlɜːnɪŋ æp/","n","ứng dụng học tập"],
/* IV. Exchanges */
"valuable":["/ˈvæljuəbl/","adj","quý giá, có giá trị"],"independent":["/ˌɪndɪˈpendənt/","adj","độc lập, tự lập"],"rely on":["/rɪˈlaɪ ɒn/","phr","dựa dẫm vào"],"excursion":["/ɪkˈskɜːʃn/","n","chuyến tham quan, dã ngoại"],
"ankle":["/ˈæŋkl/","n","mắt cá chân"],"ancestor":["/ˈænsestə(r)/","n","tổ tiên"],"monument":["/ˈmɒnjumənt/","n","đài tưởng niệm, di tích"],"costume":["/ˈkɒstjuːm/","n","trang phục"],
"a sense of achievement":["/ə sens əv əˈtʃiːvmənt/","phr","cảm giác thành tựu"],"conflict":["/ˈkɒnflɪkt/","n","xung đột"],"entertainment":["/ˌentəˈteɪnmənt/","n","sự giải trí"],"tradition":["/trəˈdɪʃn/","n","truyền thống"],
"you’d better":["/juːd ˈbetə(r)/","phr","bạn nên (+ V nguyên mẫu)"],"would you mind":["/wʊd juː maɪnd/","phr","bạn có phiền… không (+ V-ing)"],
"go over":["/ɡəʊ ˈəʊvə(r)/","phr v","xem xét kỹ, kiểm tra lại"],"turn up":["/tɜːn ʌp/","phr v","xuất hiện; vặn to"],"break down":["/breɪk daʊn/","phr v","hỏng hóc"],"take after":["/teɪk ˈɑːftə(r)/","phr v","giống (người lớn trong nhà)"],"revise":["/rɪˈvaɪz/","v","ôn tập"],
/* V. Reading */
"army course":["/ˈɑːmi kɔːs/","n","khóa học quân đội"],"encourage":["/ɪnˈkʌrɪdʒ/","v","khuyến khích"],"participate in":["/pɑːˈtɪsɪpeɪt ɪn/","phr","tham gia vào"],"reluctant":["/rɪˈlʌktənt/","adj","miễn cưỡng, ngần ngại"],
"board games":["/ˈbɔːd ɡeɪmz/","n","trò chơi cờ bàn"],"electronic devices":["/ɪˌlekˈtrɒnɪk dɪˈvaɪsɪz/","n","thiết bị điện tử"],"anxious":["/ˈæŋkʃəs/","adj","lo lắng"],
"personal belongings":["/ˈpɜːsənl bɪˈlɒŋɪŋz/","n","đồ dùng cá nhân"],"assigned duties":["/əˈsaɪnd ˈdjuːtiz/","n","nhiệm vụ được giao"],"punctually":["/ˈpʌŋktʃuəli/","adv","đúng giờ"],
"be accustomed to":["/əˈkʌstəmd tə/","phr","quen với (+ V-ing)"],"wooded area":["/ˈwʊdɪd ˈeəriə/","n","khu vực rừng cây"],"narrow path":["/ˈnærəʊ pɑːθ/","n","lối đi hẹp"],"slip":["/slɪp/","v","trượt chân"],
"problem-solving":["/ˈprɒbləm ˌsɒlvɪŋ/","n","giải quyết vấn đề"],"praise":["/preɪz/","v","khen ngợi"],"cooperation":["/kəʊˌɒpəˈreɪʃn/","n","sự hợp tác"],"determination":["/dɪˌtɜːmɪˈneɪʃn/","n","sự quyết tâm"],
"attitude":["/ˈætɪtjuːd/","n","thái độ"],"independently":["/ˌɪndɪˈpendəntli/","adv","một cách tự lập"],"household duties":["/ˈhaʊshəʊld ˈdjuːtiz/","n","việc nhà"],"a sign of weakness":["/ə saɪn əv ˈwiːknəs/","phr","dấu hiệu của sự yếu đuối"],
"demanding":["/dɪˈmɑːndɪŋ/","adj","khắt khe, đòi hỏi nhiều"],"independence":["/ˌɪndɪˈpendəns/","n","sự tự lập"],"responsibility":["/rɪˌspɒnsəˈbɪləti/","n","trách nhiệm"],"recommend":["/ˌrekəˈmend/","v","giới thiệu, khuyên"],
/* VI. Cloze */
"practical skills":["/ˈpræktɪkl skɪlz/","n","kỹ năng thực tế"],"unexpectedly":["/ˌʌnɪkˈspektɪdli/","adv","bất ngờ"],"stress the importance of":["/stres ði ɪmˈpɔːtns əv/","phr","nhấn mạnh tầm quan trọng của"],
"magnificent scenery":["/mæɡˈnɪfɪsnt ˈsiːnəri/","n","phong cảnh hùng vĩ"],"patience":["/ˈpeɪʃns/","n","sự kiên nhẫn"],"misplace":["/ˌmɪsˈpleɪs/","v","để thất lạc"],"teamwork":["/ˈtiːmwɜːk/","n","làm việc nhóm"],
"personal achievements":["/ˈpɜːsənl əˈtʃiːvmənts/","n","thành tích cá nhân"],"carry out":["/ˈkæri aʊt/","phr v","thực hiện"],"deal with":["/diːl wɪð/","phr v","giải quyết, xử lý"],"arise":["/əˈraɪz/","v","nảy sinh"],
"gain confidence":["/ɡeɪn ˈkɒnfɪdəns/","phr","có thêm tự tin"],"overcome challenges":["/ˌəʊvəˈkʌm ˈtʃælɪndʒɪz/","phr","vượt qua thử thách"],"run out of":["/rʌn aʊt əv/","phr v","hết, cạn"],"turn down":["/tɜːn daʊn/","phr v","từ chối; vặn nhỏ"],"hand down":["/hænd daʊn/","phr v","truyền lại (đời sau)"],
"fragrance":["/ˈfreɪɡrəns/","n","hương thơm"],"competition":["/ˌkɒmpəˈtɪʃn/","n","cuộc thi"],
/* VII. Dictionary + signs */
"make a decision":["/meɪk ə dɪˈsɪʒn/","phr","đưa ra quyết định"],"reach a decision":["/riːtʃ ə dɪˈsɪʒn/","phr","đi đến quyết định (sau khi bàn bạc)"],"come to a decision":["/kʌm tu ə dɪˈsɪʒn/","phr","đi đến quyết định"],
"a decision on":["/ə dɪˈsɪʒn ɒn/","phr","quyết định về (vấn đề cụ thể)"],"a decision about":["/ə dɪˈsɪʒn əˈbaʊt/","phr","quyết định về việc gì"],"advantages and disadvantages":["/ədˈvɑːntɪdʒɪz ənd ˌdɪsədˈvɑːntɪdʒɪz/","n","ưu và nhược điểm"],
"management":["/ˈmænɪdʒmənt/","n","ban quản lý"],
"entrance":["/ˈentrəns/","n","lối vào"],"locked":["/lɒkt/","adj","bị khóa"],"press":["/pres/","v","nhấn"],"contact":["/ˈkɒntækt/","v","liên hệ"],"reception":["/rɪˈsepʃn/","n","quầy lễ tân"],
"give sb a lift":["/ɡɪv ə lɪft/","phr","cho ai đi nhờ xe"],"band practice":["/bænd ˈpræktɪs/","n","buổi tập ban nhạc"],"in uniform":["/ɪn ˈjuːnɪfɔːm/","phr","mặc đồng phục"],"remind":["/rɪˈmaɪnd/","v","nhắc nhở"]
};

/* Các phần của bài kiểm tra */
const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["camped","trained","enjoyed","arrived","course","four","young","source","outdoor","campsite","uniform","instructor","assignment","determined","memorable"],
 gram:["Đuôi <b>-ed</b>: /t/ sau âm vô thanh /p k f s ʃ tʃ θ/ · /ɪd/ sau /t d/ · /d/ với các âm còn lại","<b>ou</b>: course, four, source → /ɔː/ · young → /ʌ/","Danh từ / tính từ 2 âm tiết → thường nhấn âm 1 · từ có tiền tố <b>in-, de-, as-</b> thường nhấn âm 2"],
 items:[
 {n:1,type:"mcq",o:["camp<u>ed</u>","train<u>ed</u>","enjoy<u>ed</u>","arriv<u>ed</u>"],p:["/kæmpt/","/treɪnd/","/ɪnˈdʒɔɪd/","/əˈraɪvd/"],m:["cắm trại","huấn luyện","thích thú","đến nơi"],a:0,g:"camp → /p/ vô thanh → <b>/t/</b> · còn lại /d/"},
 {n:2,type:"mcq",o:["c<u>ou</u>rse","f<u>ou</u>r","y<u>ou</u>ng","s<u>ou</u>rce"],p:["/kɔːs/","/fɔː(r)/","/jʌŋ/","/sɔːs/"],m:["khóa học","số bốn","trẻ","nguồn"],a:2,g:"young → <b>/ʌ/</b> · còn lại /ɔː/"},
 {n:3,type:"mcq",o:["outdoor","campsite","uniform","instructor"],p:["/ˈaʊtdɔː(r)/","/ˈkæmpsaɪt/","/ˈjuːnɪfɔːm/","/ɪnˈstrʌktə(r)/"],m:["ngoài trời","khu cắm trại","đồng phục","người hướng dẫn"],a:3,g:"in<b>STRUC</b>tor nhấn âm 2 · còn lại nhấn âm 1"},
 {n:4,type:"mcq",o:["assignment","determined","instructor","memorable"],p:["/əˈsaɪnmənt/","/dɪˈtɜːmɪnd/","/ɪnˈstrʌktə(r)/","/ˈmemərəbl/"],m:["bài tập được giao","quyết tâm","người hướng dẫn","đáng nhớ"],a:3,g:"<b>ME</b>morable nhấn âm 1 · còn lại nhấn âm 2"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["significance","religious","organizer","organisation","contribute","restore","explain","ceremony","typical","harmful","surrounding environment","warmly"],
 gram:["adj + and + adj + <b>N</b> · Several + <b>N số nhiều</b> · will + <b>V nguyên mẫu</b>","be + <b>adj</b> + of / to · V + O + <b>adv</b>","Đuôi danh từ: <b>-ance / -ence, -tion, -er / -or</b> · tính từ: <b>-ful, -al, -ous</b> · trạng từ: adj + <b>-ly</b>"],
 items:[
 {n:5,type:"input",q:"The temple has great historical and religious @@.",w:"SIGNIFICANT",a:["significance"],g:"great historical and religious + <b>N</b> · họ từ: signify (v) · significant (adj) · <b>significance</b> (n) · significantly (adv)"},
 {n:6,type:"input",q:"Several local @@ contributed money to restore the damaged building.",w:"ORGANISE",a:["organizers","organisers","organizations","organisations"],g:"Several local + <b>N số nhiều</b> · họ từ: organise (v) · <b>organiser / organizer</b> (n, người tổ chức) · organisation (n, tổ chức) · organised (adj)"},
 {n:7,type:"input",q:"The guide will @@ how the traditional ceremony developed.",w:"EXPLANATION",a:["explain"],g:"will + <b>V nguyên mẫu</b> · họ từ: <b>explain</b> (v) · explanation (n) · explanatory (adj)"},
 {n:8,type:"input",q:"This dish is @@ of the northern region and is often served during festivals.",w:"TYPE",a:["typical"],g:"be <b>typical of</b>: tiêu biểu, đặc trưng cho · họ từ: type (n) · <b>typical</b> (adj) · typically (adv)"},
 {n:9,type:"input",q:"The proposed construction project would be @@ to the surrounding environment.",w:"HARM",a:["harmful"],g:"be <b>harmful to</b>: có hại cho · họ từ: harm (n/v) · <b>harmful</b> ↔ harmless (adj)"},
 {n:10,type:"input",q:"The villagers welcomed foreign visitors @@ during the celebration.",w:"WARM",a:["warmly"],g:"welcomed + O + <b>adv</b> · họ từ: warm (adj) · warmth (n) · <b>warmly</b> (adv)"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["steal","exhausted","exhausting","decorate","learning app"],
 gram:["Bị động QKĐ: S + <b>was / were + V3</b> (steal – stole – <b>stolen</b>)","When did S <b>begin / start</b> V-ing? → <b>How long have/has + S + been V-ing / V3</b>?","make sb <b>-ed</b> (cảm thấy) → sth is <b>-ing</b> for sb (gây ra cảm giác)","It took sb + time + <b>to V</b> = sb <b>spent</b> + time + <b>V-ing</b>"],
 items:[
 {n:11,type:"input",wide:1,q:"Someone stole my bicycle while I was shopping.",lead:"My bicycle",a:["My bicycle was stolen while I was shopping.","My bicycle was stolen when I was shopping."],g:"Bị động QKĐ: <b>was stolen</b>"},
 {n:12,type:"input",wide:1,q:"When did they begin using this learning app?",lead:"How long",a:["How long have they been using this learning app?","How long have they used this learning app?"],g:"When did … begin V-ing? → <b>How long have they been using / have they used</b>…?"},
 {n:13,type:"input",wide:1,q:"The long journey made all of us exhausted.",lead:"The long journey was",a:["The long journey was exhausting for all of us.","The long journey was exhausting for us all."],g:"made sb exhausted → was <b>exhausting for</b> sb"},
 {n:14,type:"input",wide:1,q:"It took Hoa three hours to decorate the room for the party.",lead:"Hoa spent",a:["Hoa spent three hours decorating the room for the party."],g:"It took sb time to V = sb <b>spent</b> time <b>V-ing</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["valuable","independent","rely on","excursion","ankle","ancestor","monument","costume","a sense of achievement","conflict","entertainment","tradition","you’d better","would you mind","go over","turn up","break down","take after","revise"],
 gram:["Câu ĐK loại 1: <b>If + S + V(s/es), S + will + V</b> · keep + <b>V-ing</b>","QKTD <b>while</b> QKTD: 2 hành động xảy ra song song trong quá khứ","HTHT + <b>several times</b> / already / ever…","<b>The + so sánh hơn</b> + S + V, <b>the + so sánh hơn</b> + S + V","<b>Would you mind + V-ing?</b> → Of course not. / Not at all. (đồng ý) · <b>You’d better + V</b>"],
 items:[
 {n:15,type:"mcq",q:"Nam: “What made the course valuable?” – Mai: “Because I learned how to become more ________ and solve problems without relying on my parents.”",o:["frightening","old-fashioned","independent","unnecessary"],m:["đáng sợ","lỗi thời","độc lập, tự lập","không cần thiết"],a:2,g:"without relying on parents → <b>independent</b>"},
 {n:16,type:"mcq",q:"Minh: “What happened during the mountain excursion?” – Hoa: “I hurt my ________ when I slipped on a wet rock.”",o:["ankle","ancestor","monument","costume"],m:["mắt cá chân","tổ tiên","đài tưởng niệm","trang phục"],a:0,g:"hurt my <b>ankle</b>: bị đau mắt cá chân"},
 {n:17,type:"mcq",q:"Mai: “How did you feel when you completed the final challenge?” – Peter: “It was a real sense of ________. I had never done anything so difficult before.”",o:["conflict","entertainment","tradition","achievement"],m:["xung đột","sự giải trí","truyền thống","thành tựu"],a:3,g:"<b>a sense of achievement</b>: cảm giác thành tựu"},
 {n:18,type:"mcq",q:"Lan: “I have an important exam tomorrow, but I haven’t studied much.” – Mai: “____________. You should start reviewing now.”",o:["You’d better hurry","That’s wonderful","Don’t mention it","I’d love some"],m:["Bạn nên khẩn trương lên","Tuyệt vời quá (khen)","Không có gì (đáp lời cảm ơn)","Mình muốn một ít (nhận lời mời ăn uống)"],a:0,g:"<b>You’d better + V</b>: bạn nên…"},
 {n:19,type:"mcq",q:"Peter: “Would you mind taking a photo of us?” – Hoa: “____________. Give me your camera.”",o:["Of course not","I’m afraid you do","That’s impossible","No, I wasn’t"],m:["Tất nhiên là không (phiền) rồi","E là bạn có (sai)","Không thể nào","Không, mình đã không (sai thì)"],a:0,g:"Would you mind…? → <b>Of course not / Not at all</b> = đồng ý giúp"},
 {n:20,type:"mcq",q:"Tom: “Do you think Peter can finish the project on time?” – Ben: “Yes, if he __________ working hard, he will complete it before Friday.”",o:["keeps","kept","will keep","would keep"],m:["tiếp tục (HTĐ)","tiếp tục (QKĐ)","sẽ tiếp tục","sẽ tiếp tục (ĐK loại 2)"],a:0,g:"ĐK loại 1: <b>If + HTĐ</b>, will + V · keep + V-ing"},
 {n:21,type:"mcq",q:"Lan: “What happened when you saw the fire?” – Mai: “Some people __________ out of the building while others were calling for help.”",o:["ran","were running","have run","had run"],m:["đã chạy (QKĐ)","đang chạy (QKTD)","đã chạy (HTHT)","đã chạy (QKHT)"],a:1,g:"<b>QKTD while QKTD</b>: were running … while … were calling"},
 {n:22,type:"mcq",q:"Tom: “Why are you checking the report again?” – Ben: “I want to ________ it carefully before submitting it.”",o:["go over","turn up","break down","take after"],m:["xem xét kỹ","xuất hiện","hỏng hóc","giống (ai)"],a:0,g:"<b>go over</b> sth = kiểm tra lại kỹ"},
 {n:23,type:"mcq",q:"Lan: “Why does Mai know the city so well?” – Hoa: “She __________ here several times.”",o:["stayed","has stayed","was staying","had stayed"],m:["đã ở (QKĐ)","đã ở (HTHT)","đang ở (QKTD)","đã ở (QKHT)"],a:1,g:"<b>several times</b> + kết quả hiện tại → HTHT: has stayed"},
 {n:24,type:"mcq",q:"Tom: “Why does Peter spend so much time revising?” – Ben: “Because the harder he studies, __________ his exam results are likely to be.”",o:["better","the better","the best","more better"],m:["tốt hơn (thiếu the)","càng tốt hơn","tốt nhất","sai (more + better)"],a:1,g:"<b>The + so sánh hơn</b>…, <b>the + so sánh hơn</b>…"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"Five Days That Changed My Attitude",
 passage:"<p>Last summer, my parents [encouraged|encourage] me to [participate in] a five-day [army course] organized for secondary school students. <span data-ev='r25'>At first, I was [reluctant] because I preferred spending my holidays at home, playing [board games] and using [electronic devices]. I had never stayed away from my family for more than one night, so the thought of sleeping at a [campsite] made me [anxious].</span></p><p>On the first morning, our [instructor] divided thirty students into small teams. We were given [uniforms|uniform] and introduced to several rules. <span data-ev='r26'>Each student had to keep [personal belongings] organized, complete [assigned duties] and arrive [punctually] for group activities. I struggled with the schedule because I [was accustomed to|be accustomed to] waking up late.</span></p><p>The most challenging experience happened on the third day. Our group had to follow a route through a [wooded area], using a map and directions. While we were crossing a [narrow path], one of my teammates [slipped|slip] and hurt his [ankle]. Our instructor helped him, while the rest of us remained together and waited calmly.</p><p>During the final two days, we practiced [problem-solving] and prepared a short performance. <span data-ev='r27'>Our team did not win the competition, but our instructor [praised|praise] our [cooperation] and [determination].</span></p><p><span data-ev='r28'>After returning home, I noticed a change in my [attitude]. I began preparing my school materials [independently] and helped with [household duties] more regularly.</span> <span data-ev='r30'>I also realized that asking for support when necessary was not [a sign of weakness].</span> <span data-ev='r29'>The army course was more [demanding] than I had expected, yet it taught me valuable lessons about [independence], [responsibility] and friendship.</span> I would gladly [recommend] it to other teenagers.</p>",
 voc:["army course","encourage","participate in","reluctant","board games","electronic devices","campsite","anxious","instructor","personal belongings","assigned duties","punctually","be accustomed to","wooded area","narrow path","slip","ankle","problem-solving","praise","cooperation","determination","attitude","independently","household duties","a sign of weakness","demanding","independence","responsibility","recommend"],
 gram:["be accustomed to + <b>V-ing</b> = be used to + V-ing: quen với","prefer + <b>V-ing</b> · encourage sb <b>to V</b>","more + adj + <b>than I had expected</b>: hơn mình đã nghĩ"],
 items:[
 {n:25,type:"tf",q:"The writer initially felt worried about joining the course because staying away from home was unfamiliar.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"Students were allowed to ignore the daily schedule if they found it difficult.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"The writer's team won first prize in the final competition.",a:false,ev:"r27"},
 {n:28,type:"tf",q:"The writer developed more responsible habits after the course.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"Which title best reflects the passage?",o:["Why teenagers should spend all their holidays at home.","An army course that helped a teenager develop independence and responsibility.","The advantages of winning outdoor competitions.","The history of army uniforms in Vietnamese schools."],m:["Vì sao thiếu niên nên ở nhà suốt kỳ nghỉ.","Một khóa học quân đội giúp một bạn trẻ rèn tính tự lập và trách nhiệm.","Lợi ích của việc thắng các cuộc thi ngoài trời.","Lịch sử đồng phục quân đội ở các trường Việt Nam."],a:1,ev:"r29"},
 {n:30,type:"mcq",q:"What can be inferred from the writer's experience?",o:["Independence means refusing help from everyone.","Strict schedules prevent teenagers from making friends.","Difficult experiences always have negative consequences.","Unexpected challenges can help young people develop useful life skills."],m:["Tự lập nghĩa là từ chối sự giúp đỡ của mọi người.","Lịch trình nghiêm ngặt khiến thiếu niên không kết bạn được.","Trải nghiệm khó khăn luôn có hậu quả xấu.","Những thử thách bất ngờ có thể giúp người trẻ phát triển kỹ năng sống hữu ích."],a:3,ev:"r30"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"A Challenging Mountain Excursion",
 passage:"<p>Last month, a group of Grade 9 students joined a mountain [excursion] organized by their school to develop [practical skills] and [cooperation]. Their [instructor] warned that mountain weather could change [unexpectedly] and [stressed the importance of|stress the importance of] keeping together. Most participants were excited but nervous.</p><p>On the first day, the group reached a [campsite] surrounded by [magnificent scenery]. Later, they joined an activity requiring {31} and [patience]. The weather became cloudy, {32} the instructor shortened the final exercise. While returning, one participant [misplaced|misplace] his water bottle. Fortunately, another student helped him search for it. Their instructor explained that [teamwork] involved supporting others rather than seeking [personal achievements] and encouraged everyone to {33} their responsibilities carefully.</p><p>The following morning, the students learned {34} different problems that might [arise]. They practiced responding to unexpected situations. By the end of the trip, everyone had [gained confidence|gain confidence]. The more challenges they [overcame|overcome challenges], {35} they became in their own abilities. Many valued the lessons about cooperation and {36} most.</p>",
 voc:["excursion","practical skills","cooperation","unexpectedly","stress the importance of","magnificent scenery","patience","misplace","teamwork","personal achievements","carry out","deal with","arise","gain confidence","overcome challenges"],
 gram:["requiring + <b>N</b> (and N) · adj + <b>so</b> + kết quả","encourage sb <b>to V</b> · learn <b>how to + V</b>","<b>The more</b> + N + S + V, <b>the + so sánh hơn</b> + S + V"],
 items:[
 {n:31,type:"mcq",o:["determine","determined","determination","determinately"],m:["quyết tâm (v)","quyết tâm (adj)","sự quyết tâm (n)","một cách quyết tâm (adv)"],a:2,g:"requiring + <b>N</b> and patience → determination"},
 {n:32,type:"mcq",o:["so","although","however","despite"],m:["vì vậy","mặc dù (+ mệnh đề)","tuy nhiên","mặc dù (+ N/V-ing)"],a:0,g:"nguyên nhân, <b>so</b> + kết quả"},
 {n:33,type:"mcq",o:["run out of","turn down","hand down","carry out"],m:["hết, cạn","từ chối","truyền lại","thực hiện"],a:3,g:"<b>carry out</b> responsibilities: thực hiện trách nhiệm"},
 {n:34,type:"mcq",o:["how dealing with","how to deal with","how deal with","how they to deal with"],m:["sai (how + V-ing)","cách giải quyết","sai (thiếu to)","sai (thừa they)"],a:1,g:"learn <b>how to + V</b>"},
 {n:35,type:"mcq",o:["more confident","most confident","the more confident","the confident"],m:["tự tin hơn (thiếu the)","tự tin nhất","càng tự tin hơn","sai"],a:2,g:"The more…, <b>the + so sánh hơn</b>"},
 {n:36,type:"mcq",o:["entertainment","competition","fragrance","responsibility"],m:["sự giải trí","cuộc thi","hương thơm","trách nhiệm"],a:3,g:"cooperation and <b>responsibility</b> (2 bài học)"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: decision",
 voc:["make a decision","reach a decision","come to a decision","a decision on","a decision about","advantages and disadvantages","management"],
 gram:["manage <b>to + V</b> (nguyên mẫu) → make / reach / come to a decision","has not yet + <b>V3</b> → reached / come to a decision (on sth)"],
 items:[
 {n:37,type:"input",wide:1,q:"After discussing the advantages and disadvantages of the army course, Minh finally managed to @@ about whether to participate.",a:["make a decision","reach a decision","come to a decision"],g:"managed to + <b>V nguyên mẫu</b> · key: make a decision (reach / come to a decision cũng chấp nhận)"},
 {n:38,type:"input",wide:1,q:"The school management has not yet @@ on the location of next year's excursion.",a:["come to a decision","reached a decision"],g:"has not yet + <b>V3</b>: <b>reached</b> / <b>come to</b> a decision · a decision <b>on</b> sth"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["entrance","locked","press","contact","reception","give sb a lift","band practice","in uniform","remind"],
 gram:["If + S + V, please + <b>V</b> (câu mệnh lệnh lịch sự)","need <b>a lift</b> to…: cần người chở đến… · make sure + S + V: đảm bảo rằng…"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the sign say?",o:["Use this button to call hotel staff if you cannot get in.","If you cannot lock the door, please contact hotel reception.","Press this button to unlock the entrance door.","Hotel guests must contact reception before entering the building."],m:["Dùng nút này gọi nhân viên khách sạn nếu bạn không vào được.","Nếu bạn không khóa được cửa, hãy liên hệ lễ tân.","Nhấn nút này để mở khóa cửa ra vào.","Khách phải liên hệ lễ tân trước khi vào tòa nhà."],a:0},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What should David do?",o:["He should remind Carla that someone is picking her up for band practice.","He should check Carla is dressed properly and take her to band practice.","He should make Carla practice before she goes to her school band meeting.","He should ask Carla's teacher to arrange transport to band practice."],m:["Nhắc Carla là có người đón em đi tập ban nhạc.","Kiểm tra Carla mặc đồ đúng (đồng phục) và chở em đi tập ban nhạc.","Bắt Carla luyện tập trước khi đi họp ban nhạc.","Nhờ cô giáo của Carla sắp xếp xe đưa đón."],a:1}
 ]}
];
