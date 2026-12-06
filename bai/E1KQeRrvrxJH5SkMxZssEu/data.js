/* ===== GS7 – Cuối kì 1 – Test 01 · dữ liệu ===== */
const CLASS_DEFAULT=["Quỳnh Anh","Minh Khoa","Bảo Ngọc","Linh Phương","Quốc Thịnh","Thiên Ân","Hiểu Đông","Quang Anh","Thiệu Nghi","Thúy Vy","Cao Minh","Tiến Thịnh","Thảo Ngân","Đăng Quang"];

/* từ vựng: key -> [IPA, loại từ, nghĩa] */
const VOC={
"works":["/wɜːks/","n","tác phẩm; công việc"],"games":["/ɡeɪmz/","n","trò chơi"],"strings":["/strɪŋz/","n","dây (đàn), sợi dây"],"shows":["/ʃəʊz/","n","chương trình, buổi biểu diễn"],
"bright":["/braɪt/","adj","sáng; thông minh"],"arrive":["/əˈraɪv/","v","đến nơi"],"decide":["/dɪˈsaɪd/","v","quyết định"],"similar":["/ˈsɪmələ(r)/","adj","tương tự"],
"actress":["/ˈæktrəs/","n","nữ diễn viên"],"agree":["/əˈɡriː/","v","đồng ý"],"animal":["/ˈænɪml/","n","động vật"],"artistic":["/ɑːˈtɪstɪk/","adj","có tính nghệ thuật"],"attention":["/əˈtenʃn/","n","sự chú ý"],"beginning":["/bɪˈɡɪnɪŋ/","n","sự bắt đầu"],
"celebration":["/ˌselɪˈbreɪʃn/","n","lễ kỷ niệm"],"classmates":["/ˈklɑːsmeɪts/","n","bạn cùng lớp"],"useful":["/ˈjuːsfl/","adj","hữu ích"],"unsuitable":["/ʌnˈsuːtəbl/","adj","không phù hợp"],"correctly":["/kəˈrektli/","adv","một cách chính xác"],"be involved in":["/ɪnˈvɒlvd ɪn/","phr","tham gia vào"],
"public library":["/ˈpʌblɪk ˈlaɪbrəri/","n","thư viện công cộng"],"sports centre":["/ˈspɔːts ˌsentə(r)/","n","trung tâm thể thao"],"dolphin":["/ˈdɒlfɪn/","n","cá heo"],"blue whale":["/ˌbluː ˈweɪl/","n","cá voi xanh"],"motorbike":["/ˈməʊtəbaɪk/","n","xe máy"],
"travel agent":["/ˈtrævl ˌeɪdʒənt/","n","nhân viên đại lý du lịch"],"arrange":["/əˈreɪndʒ/","v","sắp xếp, lên kế hoạch"],"well-known":["/ˌwel ˈnəʊn/","adj","nổi tiếng"],"talented":["/ˈtæləntɪd/","adj","tài năng"],"facilities":["/fəˈsɪlətiz/","n","cơ sở vật chất"],
"sports hall":["/ˈspɔːts hɔːl/","n","nhà thi đấu"],"principal":["/ˈprɪnsəpl/","n","hiệu trưởng"],"main entrance":["/meɪn ˈentrəns/","n","lối vào chính"],"lunch break":["/ˈlʌntʃ breɪk/","n","giờ nghỉ trưa"],"examination":["/ɪɡˌzæmɪˈneɪʃn/","n","kỳ thi"],"stay calm":["/steɪ ˈkɑːm/","phr","giữ bình tĩnh"],
"instruments":["/ˈɪnstrəmənts/","n","nhạc cụ"],"choir":["/ˈkwaɪə(r)/","n","dàn hợp xướng"],"practice":["/ˈpræktɪs/","v","luyện tập"],"prepare for":["/prɪˈpeə fə(r)/","phr","chuẩn bị cho"],"school events":["/skuːl ɪˈvents/","n","sự kiện của trường"],
"perform":["/pəˈfɔːm/","v","biểu diễn"],"festival":["/ˈfestɪvl/","n","lễ hội"],"receive a lot of praise":["/rɪˈsiːv … preɪz/","phr","nhận được nhiều lời khen"],"work together":["/wɜːk təˈɡeðə(r)/","phr","làm việc cùng nhau"],"confident":["/ˈkɒnfɪdənt/","adj","tự tin"],"after-school activity":["/ˌɑːftə skuːl ækˈtɪvəti/","n","hoạt động ngoại khóa sau giờ học"],
"play an important role in":["/pleɪ ən ɪmˈpɔːtnt rəʊl ɪn/","phr","đóng vai trò quan trọng trong"],"musical instruments":["/ˈmjuːzɪkl ˈɪnstrəmənts/","n","nhạc cụ"],"encourage":["/ɪnˈkʌrɪdʒ/","v","khuyến khích"],"art exhibition":["/ɑːt ˌeksɪˈbɪʃn/","n","triển lãm nghệ thuật"],
"display":["/dɪˈspleɪ/","v","trưng bày"],"paintings and drawings":["/ˈpeɪntɪŋz ənd ˈdrɔːɪŋz/","n","tranh vẽ màu và tranh vẽ"],"landscapes":["/ˈlændskeɪps/","n","phong cảnh"],"everyday life":["/ˈevrideɪ laɪf/","n","cuộc sống hằng ngày"],"be held in":["/held ɪn/","phr","được tổ chức ở"],
"on display":["/ɒn dɪˈspleɪ/","phr","được trưng bày"],"express her feelings":["/ɪkˈspres … ˈfiːlɪŋz/","phr","bày tỏ cảm xúc"],"be interested in":["/ˈɪntrəstɪd ɪn/","phr","thích, quan tâm (+ V-ing)"],"classical music":["/ˈklæsɪkl ˈmjuːzɪk/","n","nhạc cổ điển"],"relaxed":["/rɪˈlækst/","adj","thư giãn"],
"creativity and imagination":["/ˌkriːeɪˈtɪvəti … ɪˌmædʒɪˈneɪʃn/","n","sự sáng tạo và trí tưởng tượng"],"artistic talents":["/ɑːˈtɪstɪk ˈtælənts/","n","năng khiếu nghệ thuật"],"develop":["/dɪˈveləp/","v","phát triển"],
"art gallery":["/ˈɑːt ˌɡæləri/","n","phòng trưng bày nghệ thuật"],"modern art gallery":["/ˈmɒdn ˈɑːt ˌɡæləri/","n","phòng trưng bày nghệ thuật hiện đại"],"famous art gallery":["/ˈfeɪməs ˈɑːt ˌɡæləri/","n","phòng trưng bày nổi tiếng"],"art gallery exhibition":["/ˈɑːt ˌɡæləri ˌeksɪˈbɪʃn/","n","triển lãm tại phòng trưng bày"],"art gallery visitor":["/ˈɑːt ˌɡæləri ˈvɪzɪtə(r)/","n","khách tham quan phòng trưng bày"],"art gallery event":["/ˈɑːt ˌɡæləri ɪˈvent/","n","sự kiện ở phòng trưng bày"],"original works of art":["/əˈrɪdʒənl wɜːks əv ˈɑːt/","n","tác phẩm nghệ thuật nguyên bản"],"sculptures":["/ˈskʌlptʃəz/","n","tác phẩm điêu khắc"],
"shallow":["/ˈʃæləʊ/","adj","nông, cạn"],"diving":["/ˈdaɪvɪŋ/","n","việc lặn, nhảy cầu"],"beyond":["/bɪˈjɒnd/","prep","phía bên kia, vượt quá"],"forbidden":["/fəˈbɪdn/","adj","bị cấm"],"reserved":["/rɪˈzɜːvd/","adj","được đặt trước; dành riêng"],"order tickets":["/ˈɔːdə ˈtɪkɪts/","phr","đặt vé"],"theatre":["/ˈθɪətə(r)/","n","nhà hát, kịch"]
};

/* Các phần của bài kiểm tra */
const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["works","games","strings","shows","bright","arrive","decide","similar","actress","agree","animal","artistic","attention","beginning"],
 gram:["Đuôi <b>-s/-es</b>: /s/ sau âm vô thanh /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ dʒ/ · /z/ với các âm còn lại","Danh từ / tính từ 2 âm tiết → thường nhấn âm 1 · động từ 2 âm tiết → thường nhấn âm 2"],
 items:[
 {n:1,type:"mcq",o:["work<u>s</u>","game<u>s</u>","string<u>s</u>","show<u>s</u>"],p:["/wɜːks/","/ɡeɪmz/","/strɪŋz/","/ʃəʊz/"],m:["tác phẩm; công việc","trò chơi","dây đàn","chương trình"],a:0},
 {n:2,type:"mcq",o:["br<u>i</u>ght","arr<u>i</u>ve","dec<u>i</u>de","s<u>i</u>milar"],p:["/braɪt/","/əˈraɪv/","/dɪˈsaɪd/","/ˈsɪmələ(r)/"],m:["sáng","đến nơi","quyết định","tương tự"],a:3},
 {n:3,type:"mcq",o:["actress","agree","arrive","decide"],p:["/ˈæktrəs/","/əˈɡriː/","/əˈraɪv/","/dɪˈsaɪd/"],m:["nữ diễn viên","đồng ý","đến nơi","quyết định"],a:0},
 {n:4,type:"mcq",o:["animal","artistic","attention","beginning"],p:["/ˈænɪml/","/ɑːˈtɪstɪk/","/əˈtenʃn/","/bɪˈɡɪnɪŋ/"],m:["động vật","có tính nghệ thuật","sự chú ý","sự bắt đầu"],a:0}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets.",
 voc:["celebration","classmates","useful","unsuitable","correctly","be involved in"],
 gram:["a/an/the + (adj) + <b>N</b> · very + <b>adj</b> + N · be + <b>adj</b> · V + O + <b>adv</b>","Several + <b>N số nhiều</b> · be <b>involved in</b> sth: tham gia vào"],
 items:[
 {n:5,type:"input",q:"The school held a large @@ to mark its beginning.",w:"CELEBRATE",a:["celebration"],g:"a large + <b>N</b> → celebration"},
 {n:6,type:"input",q:"Several @@ discussed the new science activity after the meeting.",w:"CLASS",a:["classmates"],g:"Several + <b>N số nhiều</b> chỉ người → classmates"},
 {n:7,type:"input",q:"The school library is a very @@ place for students who enjoy literature.",w:"USE",a:["useful"],g:"very + <b>adj</b> + N → useful"},
 {n:8,type:"input",q:"The information on this old poster is @@ for the modern school activity.",w:"SUITABLE",a:["unsuitable"],g:"old poster ↔ modern activity → nghĩa phủ định: <b>un</b>suitable"},
 {n:9,type:"input",q:"The student answered every examination question @@.",w:"CORRECT",a:["correctly"],g:"bổ nghĩa động từ answered → <b>adv</b>: correctly"},
 {n:10,type:"input",q:"Many students are @@ in the science activity this term.",w:"INVOLVE",a:["involved"],g:"be <b>involved in</b> sth: tham gia vào"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["public library","sports centre","dolphin","blue whale","motorbike"],
 gram:["S1 be <b>different from</b> S2 = S1 be <b>not like / not the same as</b> S2","Hỏi phương tiện: <b>How + do/does + S + V…?</b>","S1 + adj-er + than S2 = S2 + <b>not as + adj + as</b> S1"],
 items:[
 {n:11,type:"input",wide:1,q:"The school library is different from the public library.",lead:"The school library is not",a:["The school library is not like the public library.","The school library is not the same as the public library."],g:"be different from = be <b>not like / not the same as</b>"},
 {n:12,type:"input",wide:1,q:"Mary goes to the sports centre by bike every Saturday. <i>[make a question]</i>",lead:"",a:["How does Mary go to the sports centre every Saturday?"],g:"by bike → hỏi <b>How</b> + does + S + V?"},
 {n:13,type:"input",wide:1,q:"The dolphin is smaller than the blue whale.",lead:"The blue whale is",a:["The blue whale is larger than the dolphin.","The blue whale is bigger than the dolphin."],g:"smaller ↔ <b>larger / bigger</b> (đảo chủ ngữ)"},
 {n:14,type:"input",wide:1,q:"A motorbike is faster than a bicycle.",lead:"A bicycle is not",a:["A bicycle is not as fast as a motorbike."],g:"faster than → <b>not as fast as</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the exchanges.",
 voc:["travel agent","arrange","well-known","talented","facilities","sports hall","principal","main entrance","lunch break","examination","stay calm"],
 gram:["Câu hỏi + <b>any</b> + N số nhiều / không đếm được","Bằng nhau: <b>as + adj + as</b> · không bằng: <b>not as + adj + as</b>","<b>Shall we…?</b> → Fine. / Good idea. · Lo lắng → khuyên: <b>try to stay calm</b>"],
 items:[
 {n:15,type:"mcq",q:"Nam: “What did the travel agent do for your class?” – Minh: “She ______ a suitable school trip for us.”",o:["passed","forgot","arranged","covered"],m:["vượt qua, đi qua","quên","sắp xếp, lên kế hoạch","che phủ; đưa tin"],a:2},
 {n:16,type:"mcq",q:"Hoa: “Why does everyone know that school?” – Lan: “It’s very ______ for its talented students and excellent facilities.”",o:["overseas","private","compulsory","well-known"],m:["ở nước ngoài","tư thục, riêng tư","bắt buộc","nổi tiếng"],a:3,g:"be well-known <b>for</b> sth: nổi tiếng vì"},
 {n:17,type:"mcq",q:"Peter: “Where do students play basketball when it rains?” – Tom: “In the ______.”",o:["sports hall","school library","staffroom","office"],m:["nhà thi đấu","thư viện trường","phòng giáo viên","văn phòng"],a:0},
 {n:18,type:"mcq",q:"Mai: “Do we need ______ chairs for the meeting?” – Hoa: “Yes, about twenty more.”",o:["any","much","a little","some of"],m:["nào, chút nào (câu hỏi/phủ định)","nhiều (+ N không đếm được)","một ít (+ N không đếm được)","một vài trong số (+ the/my…)"],a:0,g:"Câu hỏi: <b>any</b> + N số nhiều"},
 {n:19,type:"mcq",q:"Lan: “Where is the principal’s office?” – Nam: “It’s ______ the main entrance.”",o:["near","next","until","between of"],m:["gần","kế tiếp (phải là next to)","cho đến khi","sai (between … and …)"],a:0,g:"<b>near</b> sth = <b>next to</b> sth"},
 {n:20,type:"mcq",q:"Peter: “______ does your lunch break begin?” – Tom: “At 11:30.”",o:["How long","Where","What time","How often"],m:["bao lâu","ở đâu","mấy giờ","bao lâu một lần"],a:2,g:"At + giờ → <b>What time</b>"},
 {n:21,type:"mcq",q:"Hoa: “This year’s school trip is ______ last year’s.” – Mai: “Yes, both are three days long.”",o:["as long as","longer than","different from","less long"],m:["dài bằng","dài hơn","khác với","ít dài hơn (sai)"],a:0,g:"Bằng nhau: <b>as + adj + as</b>"},
 {n:22,type:"mcq",q:"Minh: “The science test was harder than the maths test.” – Nam: “So the maths test wasn’t ______ the science test.”",o:["harder than","as hard as","more difficult","the hardest"],m:["khó hơn","khó bằng","khó hơn (thiếu than)","khó nhất"],a:1,g:"<b>not as + adj + as</b> = không … bằng"},
 {n:23,type:"mcq",q:"Lan: “Shall we meet in the library after school?” – Hoa: “______”",o:["Fine. I’ll be there at four.","No, of course.","What a pity!","No, I am free."],m:["Được. Mình sẽ có mặt lúc 4 giờ.","Không, tất nhiên rồi. (vô lý)","Tiếc quá!","Không, mình rảnh. (mâu thuẫn)"],a:0,g:"<b>Shall we…?</b> → Fine. / Good idea. / Sure."},
 {n:24,type:"mcq",q:"Peter: “I’m worried about tomorrow’s examination.” – Tom: “______”",o:["You’ve prepared carefully, so try to stay calm.","You are welcome.","Thanks, it is kind of you to say so.","My pleasure."],m:["Bạn đã chuẩn bị kỹ rồi, cố giữ bình tĩnh nhé.","Không có gì. (đáp lời cảm ơn)","Cảm ơn, bạn thật tốt khi nói vậy. (đáp lời khen)","Rất hân hạnh. (đáp lời cảm ơn)"],a:0}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for 29–30.",split:1,
 ptitle:"A Music Club at School",
 passage:"<p>Our school has a music club for students who enjoy singing and playing [instruments]. <span data-ev='r25'>The club meets every Wednesday afternoon in the music room.</span> <span data-ev='r26'>About twenty students are members.</span> Some students play the guitar, piano, or drums, while others sing in a small [choir]. <span data-ev='r27'>The music teacher, Mr. Brown, helps students [practice] new songs and [prepare for] [school events].</span> <span data-ev='r28'>Last month, the club [performed|perform] at the school [festival] and [received a lot of praise|receive a lot of praise] from teachers and parents.</span> <span data-ev='r29'>Members also learn how to [work together] and become more [confident].</span> Many students say the music club is their favorite [after-school activity].</p>",
 voc:["instruments","choir","practice","prepare for","school events","perform","festival","receive a lot of praise","work together","confident","after-school activity"],
 gram:["learn <b>how to + V</b>: học cách làm gì","help sb <b>V / to V</b>: giúp ai làm gì"],
 items:[
 {n:25,type:"tf",q:"The music club meets every Wednesday afternoon.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"There are fewer than ten students in the club.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Mr. Brown helps students prepare for school events.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"The club has never performed at a school festival.",a:false,ev:"r28"},
 {n:29,type:"mcq",q:"What do students learn from joining the music club?",o:["How to cook meals","How to work together","How to play football","How to draw pictures"],m:["Cách nấu ăn","Cách làm việc cùng nhau","Cách chơi bóng đá","Cách vẽ tranh"],a:1,ev:"r29"},
 {n:30,type:"mcq",q:"What is the main idea of the passage?",o:["A school music club gives students opportunities to enjoy music and develop useful skills.","Students should only study academic subjects after school.","School festivals are difficult to organize.","Playing musical instruments is more important than singing."],m:["CLB âm nhạc giúp HS thưởng thức âm nhạc và phát triển kỹ năng hữu ích.","HS chỉ nên học các môn học thuật sau giờ học.","Các lễ hội ở trường rất khó tổ chức.","Chơi nhạc cụ quan trọng hơn ca hát."],a:0}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer to fill in each blank.",split:1,
 ptitle:"Music and Arts at School",
 passage:"<p>Music and arts [play an important role in] students' school lives. At my school, we have a music club that meets every Friday afternoon. Students can learn to play different musical {31}, such as guitars, drums and keyboards. Our music teacher is very friendly and always [encourages|encourage] us to practice. Last month, our school organized an [art exhibition]. Many students [displayed|display] their [paintings and drawings]. Some pictures showed beautiful [landscapes], while others described [everyday life]. The exhibition was held {32} the school library, where everyone could visit it. There were {33} interesting paintings [on display], so visitors had many choices. My best friend enjoys painting because it helps her [express her feelings]. She [is also interested in|be interested in] {34} pictures of famous people. I prefer listening to [classical music] because it makes me feel {35} after a busy day. Both activities are useful because they develop our [creativity and imagination]. I believe that every student should have a chance to {36} their [artistic talents].</p>",
 voc:["play an important role in","musical instruments","encourage","art exhibition","display","paintings and drawings","landscapes","everyday life","be held in","on display","express her feelings","be interested in","classical music","relaxed","creativity and imagination","artistic talents","develop"],
 gram:["<b>many</b> + N số nhiều · <b>much</b> + N không đếm được","be interested in + <b>V-ing</b> · make sb feel + <b>adj</b>","have a chance <b>to + V</b>"],
 items:[
 {n:31,type:"mcq",o:["instruments","performances","artists","audiences"],m:["nhạc cụ","buổi biểu diễn","nghệ sĩ","khán giả"],a:0,g:"<b>musical instruments</b>: nhạc cụ"},
 {n:32,type:"mcq",o:["on","in","between","from"],m:["trên","trong, ở","ở giữa","từ"],a:1,g:"<b>in</b> the library (bên trong tòa nhà)"},
 {n:33,type:"mcq",o:["much","little","many","any"],m:["nhiều (+ N không đếm được)","ít (+ N không đếm được)","nhiều (+ N số nhiều)","nào (câu hỏi/phủ định)"],a:2,g:"There were <b>many</b> + N số nhiều"},
 {n:34,type:"mcq",o:["creating","singing","watching","performing"],m:["tạo ra, sáng tác","hát","xem","biểu diễn"],a:0,g:"be interested in + <b>V-ing</b>"},
 {n:35,type:"mcq",o:["noisy","relaxed","crowded","difficult"],m:["ồn ào","thư giãn","đông đúc","khó khăn"],a:1,g:"make sb feel + <b>adj</b>"},
 {n:36,type:"mcq",o:["develop","destroy","forget","avoid"],m:["phát triển","phá hủy","quên","tránh"],a:0,g:"have a chance <b>to + V</b>"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",
 voc:["art gallery","modern art gallery","famous art gallery","art gallery exhibition","art gallery visitor","art gallery event","original works of art","sculptures"],
 gram:["Cụm danh từ: <b>N + N</b> (art gallery + exhibition / visitor / event)"],
 items:[
 {n:37,type:"input",wide:1,q:"The @@, which opens this weekend, will display paintings and sculptures by talented artists.",a:["art gallery exhibition"],g:"opens this weekend + display paintings → <b>exhibition</b> (triển lãm)"},
 {n:38,type:"input",wide:1,q:"An @@ can explore the exhibition and enjoy the event there.",a:["art gallery visitor"],g:"An + người tham quan → <b>visitor</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["shallow","diving","beyond","forbidden","reserved","order tickets","theatre"],
 gram:[],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the sign say?",o:["Part of the pool is not deep enough for diving.","Diving is forbidden in all areas of the pool.","The far end of the pool is reserved for divers only.","Swimming is not allowed beyond the red line because the water is too shallow."],m:["Một phần hồ bơi không đủ sâu để lặn.","Cấm lặn ở mọi khu vực của hồ.","Đầu xa của hồ chỉ dành cho người lặn.","Không được bơi qua vạch đỏ vì nước quá nông."],a:0},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the message say?",o:["You can order your tickets for the trip tomorrow.","Reserved tickets must be paid for by tomorrow.","You should return unwanted tickets to Miss Phelps tomorrow.","Students can still buy theatre tickets if they pay Miss Phelps tomorrow."],m:["Bạn có thể đặt vé cho chuyến đi vào ngày mai.","Vé đã đặt phải được trả tiền trước ngày mai.","Bạn nên trả lại vé không cần cho cô Phelps vào ngày mai.","HS vẫn có thể mua vé kịch nếu trả tiền cho cô Phelps ngày mai."],a:1}
 ]}
];
