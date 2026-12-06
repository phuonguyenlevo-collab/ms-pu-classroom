/* ===== GS9 – Cuối kì 1 – Test 03 · dữ liệu ===== */
const CLASS_DEFAULT=["Nguyễn Hoàng Long","Phó Kim Ngân","Nguyễn Thị Thanh Hà","Phạm Quỳnh Anh","Trần Quân Bảo","Yến Thanh","Minh Thảo","Nguyễn Minh Trí","Nguyễn Phúc Vinh","Lê Ngọc Vân","Nguyễn Ng Mai Phương","Ngô Gia Bảo","Ngô Gia Kiệt","Yến Linh","Hồng Nguyên","Tiến Dũng","Phương Nhi","Thảo Trang"];
const SOLO_NAME="Quỳnh Anh";

const VOC={
/* I */
"shared":["/ʃeəd/","v","đã chia sẻ"],"recorded":["/rɪˈkɔːdɪd/","v","đã ghi lại"],"remembered":["/rɪˈmembəd/","v","đã nhớ"],"described":["/dɪˈskraɪbd/","v","đã miêu tả"],
"value":["/ˈvæljuː/","n","giá trị"],"gather":["/ˈɡæðə(r)/","v","tụ họp"],"party":["/ˈpɑːti/","n","bữa tiệc"],"happy":["/ˈhæpi/","adj","vui vẻ"],
"ancestor":["/ˈænsestə(r)/","n","tổ tiên"],"photograph":["/ˈfəʊtəɡrɑːf/","n","bức ảnh"],"memory":["/ˈmeməri/","n","ký ức, kỷ niệm"],"tradition":["/trəˈdɪʃn/","n","truyền thống"],
"maintain":["/meɪnˈteɪn/","v","duy trì, giữ gìn"],"childhood":["/ˈtʃaɪldhʊd/","n","tuổi thơ"],"connect":["/kəˈnekt/","v","kết nối"],"describe":["/dɪˈskraɪb/","v","miêu tả"],
/* II */
"tourist attraction":["/ˈtʊərɪst əˈtrækʃn/","n","điểm thu hút khách du lịch"],"province":["/ˈprɒvɪns/","n","tỉnh"],"pass down":["/pɑːs daʊn/","phr v","truyền lại"],"educate":["/ˈedʒukeɪt/","v","giáo dục, nâng cao hiểu biết"],
"exhibition":["/ˌeksɪˈbɪʃn/","n","triển lãm"],"mountainous":["/ˈmaʊntənəs/","adj","có nhiều núi, miền núi"],"high peaks":["/haɪ piːks/","n","những đỉnh núi cao"],"dissimilar":["/dɪˈsɪmɪlə(r)/","adj","không giống nhau"],
"origin":["/ˈɒrɪdʒɪn/","n","nguồn gốc"],"successfully":["/səkˈsesfəli/","adv","một cách thành công"],"survive":["/səˈvaɪv/","v","sống sót, tồn tại qua"],"earthquake":["/ˈɜːθkweɪk/","n","động đất"],
/* III */
"be built":["/bɪ bɪlt/","phr","được xây dựng"],"be satisfied with":["/ˈsætɪsfaɪd wɪð/","phr","hài lòng với"],"community project":["/kəˈmjuːnəti ˈprɒdʒekt/","n","dự án cộng đồng"],
/* IV */
"experiences":["/ɪkˈspɪəriənsɪz/","n","trải nghiệm"],"devices":["/dɪˈvaɪsɪz/","n","thiết bị"],"assignments":["/əˈsaɪnmənts/","n","bài tập được giao"],"uniforms":["/ˈjuːnɪfɔːmz/","n","đồng phục"],
"extended family":["/ɪkˌstendɪd ˈfæməli/","n","đại gia đình (nhiều thế hệ)"],"individual":["/ˌɪndɪˈvɪdʒuəl/","adj","riêng lẻ, cá nhân"],"lifestyle":["/ˈlaɪfstaɪl/","n","lối sống"],"fragrance":["/ˈfreɪɡrəns/","n","hương thơm"],"campsite":["/ˈkæmpsaɪt/","n","khu cắm trại"],
"reconsider":["/ˌriːkənˈsɪdə(r)/","v","xem xét lại"],"application":["/ˌæplɪˈkeɪʃn/","n","đơn xin"],"additional documents":["/əˈdɪʃənl ˈdɒkjumənts/","n","giấy tờ bổ sung"],"ambitious":["/æmˈbɪʃəs/","adj","tham vọng"],
"a valid concern":["/ə ˈvælɪd kənˈsɜːn/","phr","một mối lo hợp lý"],"scale back":["/skeɪl bæk/","phr v","thu nhỏ quy mô"],"considerate":["/kənˈsɪdərət/","adj","chu đáo, biết nghĩ cho người khác"],
"put off":["/pʊt ɒf/","phr v","hoãn lại"],"take over":["/teɪk ˈəʊvə(r)/","phr v","tiếp quản"],"bring about":["/brɪŋ əˈbaʊt/","phr v","gây ra, mang lại"],"carry on":["/ˈkæri ɒn/","phr v","tiếp tục"],
"severe weather":["/sɪˈvɪə ˈweðə(r)/","n","thời tiết khắc nghiệt"],"complain":["/kəmˈpleɪn/","v","phàn nàn"],"go nowhere":["/ɡəʊ ˈnəʊweə(r)/","phr","không đi đến đâu"],
/* V */
"memory box":["/ˈmeməri bɒks/","n","hộp kỷ niệm"],"traditional costume":["/trəˈdɪʃənl ˈkɒstjuːm/","n","trang phục truyền thống"],"village celebration":["/ˈvɪlɪdʒ ˌselɪˈbreɪʃn/","n","lễ hội làng"],"curious":["/ˈkjʊəriəs/","adj","tò mò"],
"living conditions":["/ˈlɪvɪŋ kənˈdɪʃnz/","n","điều kiện sống"],"electronic devices":["/ɪˌlekˈtrɒnɪk dɪˈvaɪsɪz/","n","thiết bị điện tử"],"with affection":["/wɪð əˈfekʃn/","phr","với lòng trìu mến"],"harvest":["/ˈhɑːvɪst/","n","mùa gặt"],
"reject":["/rɪˈdʒekt/","v","bác bỏ, chối bỏ"],"appreciate":["/əˈpriːʃieɪt/","v","trân trọng"],"healthcare":["/ˈhelθkeə(r)/","n","chăm sóc sức khỏe"],"family gathering":["/ˈfæməli ˈɡæðərɪŋ/","n","buổi họp mặt gia đình"],"possessions":["/pəˈzeʃnz/","n","đồ vật sở hữu, của cải"],
/* VI */
"presentation":["/ˌpreznˈteɪʃn/","n","bài thuyết trình"],"agricultural community":["/ˌæɡrɪˈkʌltʃərəl kəˈmjuːnəti/","n","cộng đồng nông nghiệp"],"generations":["/ˌdʒenəˈreɪʃnz/","n","các thế hệ"],"opportunities":["/ˌɒpəˈtjuːnətiz/","n","cơ hội"],
"write down":["/raɪt daʊn/","phr v","ghi lại, chép lại"],"meaningful":["/ˈmiːnɪŋfl/","adj","ý nghĩa"],"cultural identity":["/ˈkʌltʃərəl aɪˈdentəti/","n","bản sắc văn hóa"],"appreciative":["/əˈpriːʃətɪv/","adj","biết trân trọng"],
"praise":["/preɪz/","v","khen ngợi"],"be grateful to":["/ˈɡreɪtfl tə/","phr","biết ơn ai"],"patience":["/ˈpeɪʃns/","n","sự kiên nhẫn"],"turn down":["/tɜːn daʊn/","phr v","từ chối"],"run away":["/rʌn əˈweɪ/","phr v","bỏ chạy"],"put out":["/pʊt aʊt/","phr v","dập tắt"],
/* VII */
"get stuck in a traffic jam":["/ɡet stʌk ɪn ə ˈtræfɪk dʒæm/","phr","bị kẹt xe"],"be stuck in a traffic jam":["/bi stʌk ɪn ə ˈtræfɪk dʒæm/","phr","đang bị kẹt xe"],"cause a traffic jam":["/kɔːz ə ˈtræfɪk dʒæm/","phr","gây kẹt xe"],
"avoid traffic jams":["/əˈvɔɪd ˈtræfɪk dʒæmz/","phr","tránh kẹt xe"],"a serious traffic jam":["/ə ˈsɪəriəs ˈtræfɪk dʒæm/","phr","vụ kẹt xe nghiêm trọng"],"rush hour":["/ˈrʌʃ aʊə(r)/","n","giờ cao điểm"],"commuters":["/kəˈmjuːtəz/","n","người đi làm hằng ngày"],
"congested":["/kənˈdʒestɪd/","adj","đông nghẹt, tắc nghẽn"],"metro service":["/ˈmetrəʊ ˈsɜːvɪs/","n","tuyến tàu điện ngầm"],"conveniently":["/kənˈviːniəntli/","adv","một cách thuận tiện"],
"boat trip":["/ˈbəʊt trɪp/","n","chuyến đi thuyền"],"the rest of":["/ðə rest əv/","phr","phần còn lại của"],"arrange":["/əˈreɪndʒ/","v","sắp xếp"],"in A-Z order":["/ɪn eɪ tə zed ˈɔːdə(r)/","phr","theo thứ tự A–Z"],"put back":["/pʊt bæk/","phr v","để lại chỗ cũ"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["shared","recorded","remembered","described","value","gather","party","happy","ancestor","photograph","memory","tradition","maintain","childhood","connect","describe"],
 gram:["Đuôi <b>-ed</b>: /ɪd/ sau /t d/ · /t/ sau âm vô thanh · /d/ với các âm còn lại","<b>a</b>: value, gather, happy → /æ/ · party → /ɑː/","Động từ 2 âm tiết thường nhấn âm 2 · danh từ 2 âm tiết thường nhấn âm 1 (childhood)"],
 items:[
 {n:1,type:"mcq",o:["shar<u>ed</u>","record<u>ed</u>","remember<u>ed</u>","describ<u>ed</u>"],p:["/ʃeəd/","/rɪˈkɔːdɪd/","/rɪˈmembəd/","/dɪˈskraɪbd/"],m:["đã chia sẻ","đã ghi lại","đã nhớ","đã miêu tả"],a:1,g:"record → tận cùng /d/ → <b>/ɪd/</b> · còn lại /d/"},
 {n:2,type:"mcq",o:["v<u>a</u>lue","g<u>a</u>ther","p<u>a</u>rty","h<u>a</u>ppy"],p:["/ˈvæljuː/","/ˈɡæðə(r)/","/ˈpɑːti/","/ˈhæpi/"],m:["giá trị","tụ họp","bữa tiệc","vui vẻ"],a:2,g:"party → <b>/ɑː/</b> · còn lại /æ/ (key gốc ghi D – em đã sửa thành C)"},
 {n:3,type:"mcq",o:["ancestor","photograph","memory","tradition"],p:["/ˈænsestə(r)/","/ˈfəʊtəɡrɑːf/","/ˈmeməri/","/trəˈdɪʃn/"],m:["tổ tiên","bức ảnh","ký ức","truyền thống"],a:3,g:"tra<b>DI</b>tion nhấn âm 2 · còn lại nhấn âm 1"},
 {n:4,type:"mcq",o:["maintain","childhood","connect","describe"],p:["/meɪnˈteɪn/","/ˈtʃaɪldhʊd/","/kəˈnekt/","/dɪˈskraɪb/"],m:["duy trì","tuổi thơ","kết nối","miêu tả"],a:1,g:"<b>CHILD</b>hood (danh từ) nhấn âm 1 · 3 động từ nhấn âm 2 (key gốc ghi C – em đã sửa thành B)"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["tourist attraction","province","pass down","educate","exhibition","mountainous","high peaks","dissimilar","origin","successfully","survive","earthquake"],
 gram:["a major tourist + <b>N</b> · Many local + <b>N số nhiều</b> · aim <b>to + V</b>","a + <b>adj</b> + N · be + completely + <b>adj</b> · V + O + <b>adv</b>","Tiền tố phủ định: <b>dis</b>similar · <b>despite</b> similar origins → nghĩa ngược"],
 items:[
 {n:5,type:"input",q:"The festival has become a major tourist @@ in the province.",w:"ATTRACTIVE",a:["attraction"],g:"a major tourist + <b>N</b> · họ từ: attract (v) · <b>attraction</b> (n) · attractive (adj)"},
 {n:6,type:"input",q:"Many local @@ have been passed down from generation to generation.",w:"TRADITIONAL",a:["traditions"],g:"Many local + <b>N số nhiều</b> · họ từ: <b>tradition(s)</b> (n) · traditional (adj) · traditionally (adv)"},
 {n:7,type:"input",q:"The exhibition aims to @@ visitors about the history of the community.",w:"EDUCATION",a:["educate"],g:"aim <b>to + V</b> · họ từ: <b>educate</b> (v) · education (n) · educational (adj)"},
 {n:8,type:"input",q:"The village is located in a @@ region surrounded by high peaks.",w:"MOUNTAIN",a:["mountainous"],g:"a + <b>adj</b> + region · họ từ: mountain (n) · <b>mountainous</b> (adj)"},
 {n:9,type:"input",q:"The two customs are completely @@ despite their similar origins.",w:"SIMILARITY",a:["dissimilar"],g:"despite similar origins → nghĩa ngược · họ từ: similarity (n) · similar ↔ <b>dissimilar</b> (adj)"},
 {n:10,type:"input",q:"Fortunately, the ancient monument survived the earthquake @@.",w:"SUCCESSFUL",a:["successfully"],g:"survived + O + <b>adv</b> · họ từ: succeed (v) · success (n) · successful (adj) · <b>successfully</b> (adv)"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["be built","be satisfied with","community project"],
 gram:["Bị động TLĐ: S + <b>will be + V3</b>","When did S start V-ing? → <b>How long has/have + S + been V-ing / V3</b>?","sth satisfied sb → sb <b>was satisfied with</b> sth","S spent + time + V-ing = <b>It took</b> + sb + time + <b>to V</b>"],
 items:[
 {n:11,type:"input",wide:1,q:"The government will build a new hospital in this area next year.",lead:"A new hospital",a:["A new hospital will be built in this area next year.","A new hospital will be built in this area next year by the government.","A new hospital will be built by the government in this area next year."],g:"Bị động TLĐ: <b>will be built</b>"},
 {n:12,type:"input",wide:1,q:"When did Lan start learning Japanese?",lead:"How long",a:["How long has Lan been learning Japanese?","How long has Lan learned Japanese?","How long has Lan learnt Japanese?"],g:"→ <b>How long has Lan been learning / has Lan learned</b> Japanese?"},
 {n:13,type:"input",wide:1,q:"The final result of the project satisfied the manager.",lead:"The manager was",a:["The manager was satisfied with the final result of the project."],g:"satisfied sb → sb was <b>satisfied with</b> sth"},
 {n:14,type:"input",wide:1,q:"The students spent two weeks completing the community project.",lead:"It took",a:["It took the students two weeks to complete the community project.","It took them two weeks to complete the community project."],g:"spent time V-ing = <b>It took</b> sb time <b>to V</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["experiences","devices","assignments","uniforms","extended family","individual","lifestyle","fragrance","campsite","reconsider","application","additional documents","ambitious","a valid concern","scale back","considerate","put off","take over","bring about","carry on","severe weather","complain","go nowhere"],
 gram:["<b>wish + S + were</b> (ước ở hiện tại)","<b>because of</b> + N / V-ing · because + mệnh đề","HTHT + <b>so far / yet</b>","<b>stop + V-ing</b>: thôi làm gì · stop + to V: dừng lại để làm gì","Đáp lại lời đề nghị / góp ý lịch sự → trả lời đúng trọng tâm, có thiện chí"],
 items:[
 {n:15,type:"mcq",q:"Mai: “Why does your family keep those old photographs?” – Lan: “They remind us of memorable ________ with our grandparents.”",o:["devices","assignments","experiences","uniforms"],m:["thiết bị","bài tập được giao","trải nghiệm","đồng phục"],a:2,g:"memorable <b>experiences</b>: những trải nghiệm đáng nhớ"},
 {n:16,type:"mcq",q:"Tom: “What is the main difference between your grandparents' home and yours?” – Nam: “They lived in an ________ family with several generations together.”",o:["extended","electronic","unnecessary","individual"],m:["mở rộng (đại gia đình)","điện tử","không cần thiết","riêng lẻ"],a:0,g:"<b>extended family</b>: đại gia đình nhiều thế hệ"},
 {n:17,type:"mcq",q:"Hoa: “Why do you often interview elderly people?” – Minh: “Their stories help us understand the ________ of Vietnamese society.”",o:["fragrance","competition","campsite","lifestyle"],m:["hương thơm","cuộc thi","khu cắm trại","lối sống"],a:3,g:"the <b>lifestyle</b> of Vietnamese society"},
 {n:18,type:"mcq",q:"Brian: “I was wondering whether you’d be willing to reconsider my application.” – Manager: “________”",o:["I can review it again if you provide the additional documents.","Applications rarely reconsider managers.","You should have wondered more carefully.","I’m not willing because the document is additional."],m:["Tôi có thể xem lại nếu anh nộp thêm giấy tờ bổ sung.","Đơn hiếm khi xem xét lại quản lý. (vô lý)","Lẽ ra anh nên thắc mắc kỹ hơn. (lạc đề)","Tôi không sẵn lòng vì giấy tờ là bổ sung. (vô lý)"],a:0},
 {n:19,type:"mcq",q:"Nina: “I don’t mean to sound negative, but I think the plan is too ambitious.” – Tom: “________”",o:["Ambitious plans always sound negative.","That’s a valid concern. We may need to scale it back.","You shouldn’t sound like a plan.","The plan is too negative to mean."],m:["Kế hoạch tham vọng luôn nghe tiêu cực. (sai ý)","Lo ngại đó hợp lý. Có lẽ ta cần thu nhỏ quy mô lại.","Bạn không nên nghe giống một kế hoạch. (vô lý)","Kế hoạch quá tiêu cực để có nghĩa. (vô lý)"],a:1,g:"Đáp lại góp ý → đồng tình có lý: <b>That’s a valid concern</b> (key gốc ghi A – em đã sửa thành B)"},
 {n:20,type:"mcq",q:"Nam: “Our neighborhood is always noisy at night.” – Minh: “I wish people __________ more considerate of others.”",o:["are","were","have been","had been"],m:["là (HTĐ)","là (giả định)","đã là (HTHT)","đã là (QKHT)"],a:1,g:"Ước ở hiện tại: <b>wish + S + were</b>"},
 {n:21,type:"mcq",q:"Minh: “Can we postpone the discussion until tomorrow?” – Nam: “Sure. We can __________ it until everyone is available.”",o:["put off","take over","bring about","carry on"],m:["hoãn lại","tiếp quản","gây ra","tiếp tục"],a:0,g:"postpone = <b>put off</b>"},
 {n:22,type:"mcq",q:"Lan: “Why was the outdoor concert cancelled?” – Mai: “It was cancelled __________ the severe weather conditions.”",o:["although","despite","because of","however"],m:["mặc dù","mặc dù (+ N)","bởi vì (+ N)","tuy nhiên"],a:2,g:"<b>because of</b> + cụm danh từ"},
 {n:23,type:"mcq",q:"Peter: “Have they repaired the old bridge yet?” – Tom: “No. They __________ the work so far.”",o:["didn’t finish","haven’t finished","don’t finish","hadn’t finished"],m:["đã không xong (QKĐ)","chưa xong (HTHT)","không xong (HTĐ)","đã chưa xong (QKHT)"],a:1,g:"<b>so far</b> → HTHT"},
 {n:24,type:"mcq",q:"Tom: “Why did Jack stop _____ to the manager?” – Ben: “He realized the discussion was going nowhere.”",o:["complain","to complain","complaining","complained"],m:["V","to V","V-ing","V2/ed"],a:2,g:"<b>stop + V-ing</b>: thôi không làm nữa"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"The Value of a Family Memory Box",
 passage:"<p><span data-ev='r25'>When my grandmother turned seventy, our family prepared a special gift. Instead of buying something expensive, we created a [memory box] of photographs, letters and small objects.</span> <span data-ev='r27'>My father collected old photographs, some showing her in a [traditional costume] at a [village celebration]. My mother found letters my grandfather had written years earlier.</span></p><p>Organizing the objects made me [curious] about her [childhood]. She explained that [living conditions] were simpler then, with few [electronic devices], and travelling between villages took hours. Despite these difficulties, she remembered her childhood [with affection]. Children played traditional games, and neighbors supported one another during [harvest].</p><p><span data-ev='r26'>However, she did not [reject] modern lifestyles. She [appreciated|appreciate] improvements in education, [healthcare] and communication,</span> <span data-ev='r30'>but worried that busy younger relatives forgot family relationships.</span></p><p><span data-ev='r28'>On her birthday, we presented the box at a [family gathering]. She shared stories we had never heard before.</span> <span data-ev='r29'>The project taught me that family memories are more than [possessions]. They help us understand our [ancestors|ancestor] and the changes shaping our lives.</span></p>",
 voc:["memory box","traditional costume","village celebration","curious","childhood","living conditions","electronic devices","with affection","harvest","reject","appreciate","healthcare","family gathering","possessions","ancestor"],
 gram:["<b>Instead of + V-ing</b>: thay vì làm gì","<b>Despite</b> + N: mặc dù · make sb + <b>adj</b> (made me curious)","QKHT: letters my grandfather <b>had written</b> (xảy ra trước một mốc quá khứ)"],
 items:[
 {n:25,type:"tf",q:"The family prepared a memory box rather than purchasing an expensive present.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"The grandmother believed that modern healthcare and education were worse than those of the past.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"The box contained only photographs taken during the grandmother's childhood.",a:false,ev:"r27"},
 {n:28,type:"tf",q:"Preparing the gift helped younger family members discover stories they had not known before.",a:true,ev:"r28"},
 {n:29,type:"mcq",q:"Which statement best expresses the main idea?",o:["Traditional costumes should be worn at every family gathering.","Photographs are the only reliable source of historical information.","Modern electronic devices have completely damaged family relationships.","Preserving family memories helps connect generations and understand the past."],m:["Nên mặc trang phục truyền thống ở mọi buổi họp mặt gia đình.","Ảnh là nguồn thông tin lịch sử duy nhất đáng tin cậy.","Thiết bị điện tử đã phá hỏng hoàn toàn quan hệ gia đình.","Gìn giữ kỷ niệm gia đình giúp gắn kết các thế hệ và hiểu về quá khứ."],a:3,ev:"r29"},
 {n:30,type:"mcq",q:"Why was the grandmother concerned about younger relatives?",o:["They refused to use electronic communication.","They sometimes neglected family relationships because of busy lifestyles.","They preferred living in traditional village houses.","They spent too much time discussing their ancestors' experiences."],m:["Họ từ chối dùng phương tiện liên lạc điện tử.","Họ đôi khi lơ là tình cảm gia đình vì cuộc sống bận rộn.","Họ thích sống trong nhà làng truyền thống.","Họ dành quá nhiều thời gian bàn về trải nghiệm của tổ tiên."],a:1,ev:"r30"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"A Journey Through Family History",
 passage:"<p>Last semester, our English teacher asked us to create a [presentation] about changes in Vietnamese family life. We interviewed relatives and examined old photographs. At first, I thought the project would be simple. However, my grandparents' childhood was very different from mine. They grew up in an [agricultural community] where several [generations] shared a home. My grandmother described these relationships as part of her family's {31}.</p><p>Modern lifestyles have created new [opportunities], {32} some traditional habits have become less common. My grandparents miss the evening conversations. My grandfather encouraged me to {33} stories about our ancestors in a notebook. I asked him {34} the most [meaningful] experiences. He believed that the younger people understood their family history, {35} they would become of their [cultural identity].</p><p>After collecting the information, I prepared a presentation with photographs and interviews. My teacher [praised|praise] my effort. I [was grateful to|be grateful to] my grandparents for their [patience]. The project taught me to respect the {36} of elderly family members.</p>",
 voc:["presentation","agricultural community","generations","opportunities","write down","meaningful","cultural identity","appreciative","praise","be grateful to","patience"],
 gram:["family's + <b>N</b> (sở hữu cách + danh từ)","mệnh đề, <b>but</b> + mệnh đề · encourage sb <b>to V</b> · ask sb <b>how to + V</b>","<b>The + so sánh hơn</b> + S + V, <b>the + so sánh hơn</b> + S + V (be appreciative of)"],
 items:[
 {n:31,type:"mcq",o:["traditional","traditionally","tradition","traditionalize"],m:["truyền thống (adj)","theo truyền thống (adv)","truyền thống (n)","truyền thống hóa (v)"],a:2,g:"family's + <b>N</b> → tradition"},
 {n:32,type:"mcq",o:["but","so","because","therefore"],m:["nhưng","vì vậy","bởi vì","do đó"],a:0,g:"cơ hội mới ↔ thói quen cũ mai một → <b>but</b>"},
 {n:33,type:"mcq",o:["turn down","run away","put out","write down"],m:["từ chối","bỏ chạy","dập tắt","ghi lại"],a:3,g:"<b>write down</b> stories in a notebook"},
 {n:34,type:"mcq",o:["what choosing","how to choose","how choose","how he to choose"],m:["sai","cách chọn","sai (thiếu to)","sai"],a:1,g:"ask sb <b>how to + V</b>"},
 {n:35,type:"mcq",o:["more appreciative","most appreciative","the more appreciative","the appreciative"],m:["thiếu the","so sánh nhất","càng biết trân trọng","sai"],a:2,g:"the younger …, <b>the more appreciative</b> …"},
 {n:36,type:"mcq",o:["deadlines","devices","assignments","experiences"],m:["hạn chót","thiết bị","bài tập được giao","trải nghiệm"],a:3,g:"respect the <b>experiences</b> of elderly family members"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: traffic jam",
 voc:["get stuck in a traffic jam","be stuck in a traffic jam","cause a traffic jam","avoid traffic jams","a serious traffic jam","rush hour","commuters","congested","metro service","conveniently"],
 gram:["commuters + <b>V (chia theo chủ ngữ số nhiều)</b> + for over an hour → get / are stuck in a traffic jam","help sb <b>V</b> (nguyên mẫu) → help residents <b>avoid traffic jams</b>"],
 items:[
 {n:37,type:"input",wide:1,q:"During rush hour, many commuters @@ for over an hour because the downtown streets are heavily congested.",a:["get stuck in a traffic jam","are stuck in a traffic jam","get stuck in traffic jams","are stuck in traffic jams"],g:"<b>get / are stuck in a traffic jam</b>: bị kẹt xe"},
 {n:38,type:"input",wide:1,q:"The authorities have introduced a new metro service to help residents @@ and reach their workplaces more conveniently.",a:["avoid traffic jams","avoid a traffic jam"],g:"help sb + V → <b>avoid traffic jams</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["boat trip","the rest of","arrange","in A-Z order","put back"],
 gram:["<b>the rest of us</b>: những người còn lại (trong đó có người viết)","put sth back <b>correctly</b> = đặt lại đúng chỗ, đúng thứ tự"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"The writer is",o:["going home with the rest of the group tomorrow.","going on a boat with members of the group tomorrow.","going out with the whole group tomorrow.","staying on holiday longer than the other members of the group."],m:["sẽ về nhà cùng cả nhóm vào ngày mai.","sẽ đi thuyền cùng một số thành viên trong nhóm vào ngày mai.","sẽ đi chơi cùng cả nhóm vào ngày mai.","ở lại nghỉ lâu hơn các thành viên khác."],a:1},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the sign say?",o:["You should return your books to the assistant in the correct order.","The books are easy to find because they are all arranged by level.","You should replace books in the order that you found them.","Books must be returned to the library staff for sorting into alphabetical order."],m:["Bạn nên trả sách cho nhân viên theo đúng thứ tự.","Sách dễ tìm vì được xếp theo trình độ.","Bạn nên đặt sách lại đúng thứ tự như lúc lấy.","Sách phải được trả cho nhân viên để xếp theo bảng chữ cái."],a:2}
 ]}
];
