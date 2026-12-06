/* ===== GS8 – Cuối kì 1 – Test 02 · dữ liệu (8 Anh 2) ===== */
const TEST={no:"02",cls:"8 Anh 2",grade:"8",min:60,db:"g8t2",key:"pu-g8a2-gs8-chk1-t2"};
const CLASS_DEFAULT=["Nguyễn Mỹ Phụng","Trương Thiên Di","Hoàng Nguyên","Hoàng Kim","Kiến Huy","Đỗ Phương Nhi","Khánh Ngọc","Hải My","Hai Chi","Trâm Anh","Thu Thảo","Khả Lam","Gia Bảo","Trường Huy","Đăng Khoa","Quỳnh Giang"];
const SOLO_NAME="";

/* từ vựng: key -> [IPA, loại từ, nghĩa] */
const VOC={
/* I. Phonetics */
"introduced":["/ˌɪntrəˈdjuːst/","v","giới thiệu (quá khứ)"],"discussed":["/dɪˈskʌst/","v","thảo luận (quá khứ)"],"allowed":["/əˈlaʊd/","v","cho phép (quá khứ)"],"focused":["/ˈfəʊkəst/","v","tập trung (quá khứ)"],
"cucumber":["/ˈkjuːkʌmbə(r)/","n","quả dưa chuột"],"discuss":["/dɪˈskʌs/","v","thảo luận"],"rubber":["/ˈrʌbə(r)/","n","cao su"],"culture":["/ˈkʌltʃə(r)/","n","văn hóa"],
"allow":["/əˈlaʊ/","v","cho phép"],"prepare":["/prɪˈpeə(r)/","v","chuẩn bị"],"receive":["/rɪˈsiːv/","v","nhận"],"harvest":["/ˈhɑːvɪst/","n/v","(vụ) thu hoạch"],
"plantation":["/plænˈteɪʃn/","n","đồn điền"],"musical":["/ˈmjuːzɪkl/","adj","(thuộc) âm nhạc"],"important":["/ɪmˈpɔːtnt/","adj","quan trọng"],"attention":["/əˈtenʃn/","n","sự chú ý"],
/* II. Word form */
"presentation":["/ˌpreznˈteɪʃn/","n","bài thuyết trình"],"skilled":["/skɪld/","adj","lành nghề"],"drummer":["/ˈdrʌmə(r)/","n","người đánh trống / làm trống"],"musical instrument":["/ˌmjuːzɪkl ˈɪnstrəmənt/","n","nhạc cụ"],
"public education":["/ˌpʌblɪk edʒuˈkeɪʃn/","n","giáo dục công"],"essential":["/ɪˈsenʃl/","adj","thiết yếu"],"community":["/kəˈmjuːnəti/","n","cộng đồng"],
"ceremony":["/ˈserəməni/","n","nghi lễ"],"communal house":["/kəˈmjuːnl haʊs/","n","đình làng"],"probably":["/ˈprɒbəbli/","adv","có lẽ"],
"spectacular scenery":["/spekˈtækjələ(r) ˈsiːnəri/","n","phong cảnh ngoạn mục"],"famous":["/ˈfeɪməs/","adj","nổi tiếng"],
"transport system":["/ˈtrænspɔːt ˈsɪstəm/","n","hệ thống giao thông"],"elderly residents":["/ˈeldəli ˈrezɪdənts/","n","cư dân lớn tuổi"],"advantageous":["/ˌædvənˈteɪdʒəs/","adj","có lợi"],"disadvantageous":["/ˌdɪsædvænˈteɪdʒəs/","adj","bất lợi"],
/* III. Rewrite */
"glass vase":["/ɡlɑːs vɑːz/","n","bình thủy tinh"],"promise":["/ˈprɒmɪs/","v","hứa"],"be eager to":["/ˈiːɡə(r) tə/","phr","háo hức (+ V)"],"look forward to":["/lʊk ˈfɔːwəd tə/","phr v","mong đợi (+ V-ing)"],"ancient town":["/ˈeɪnʃənt taʊn/","n","phố cổ"],
/* IV. Exchanges */
"atmosphere":["/ˈætməsfɪə(r)/","n","bầu không khí"],"population":["/ˌpɒpjuˈleɪʃn/","n","dân số"],"technique":["/tekˈniːk/","n","kỹ thuật"],"economy":["/ɪˈkɒnəmi/","n","nền kinh tế"],
"traditional":["/trəˈdɪʃənl/","adj","truyền thống"],"furious":["/ˈfjʊəriəs/","adj","giận dữ"],"independent":["/ˌɪndɪˈpendənt/","adj","độc lập, tự lập"],"harmful":["/ˈhɑːmfl/","adj","có hại"],
"chase away":["/tʃeɪs əˈweɪ/","phr v","xua đuổi"],"find out":["/faɪnd aʊt/","phr v","tìm ra, tìm hiểu"],"cut down":["/kʌt daʊn/","phr v","chặt hạ; cắt giảm"],"lay on":["/leɪ ɒn/","phr v","cung cấp, tổ chức (đồ ăn, dịch vụ)"],
"local customs":["/ˈləʊkl ˈkʌstəmz/","n","phong tục địa phương"],"clean-up":["/ˈkliːn ʌp/","n","buổi dọn vệ sinh"],"out of battery":["/aʊt əv ˈbætri/","phr","hết pin"],
/* V. Reading */
"ethnic group":["/ˈeθnɪk ɡruːp/","n","dân tộc"],"mountainous area":["/ˈmaʊntənəs ˈeəriə/","n","vùng núi"],"be located":["/ləʊˈkeɪtɪd/","phr","nằm ở"],"be well known for":["/wel nəʊn fə(r)/","phr","nổi tiếng về"],
"colourful":["/ˈkʌləfl/","adj","sặc sỡ, nhiều màu"],"by hand":["/baɪ hænd/","phr","bằng tay"],"decorate":["/ˈdekəreɪt/","v","trang trí"],"pattern":["/ˈpætn/","n","hoa văn"],"silver jewellery":["/ˈsɪlvə(r) ˈdʒuːəlri/","n","trang sức bạc"],
"special occasion":["/ˈspeʃl əˈkeɪʒn/","n","dịp đặc biệt"],"farming":["/ˈfɑːmɪŋ/","n","việc trồng trọt, chăn nuôi"],"raise":["/reɪz/","v","nuôi"],"local market":["/ˈləʊkl ˈmɑːkɪt/","n","chợ phiên địa phương"],
"younger generations":["/ˈjʌŋɡə(r) ˌdʒenəˈreɪʃnz/","n","thế hệ trẻ"],"keep customs alive":["/kiːp ˈkʌstəmz əˈlaɪv/","phr","giữ gìn phong tục"],
/* VI. Cloze */
"terraced fields":["/ˈterəst fiːldz/","n","ruộng bậc thang"],"ethnic minority":["/ˈeθnɪk maɪˈnɒrəti/","n","dân tộc thiểu số"],"lifestyle":["/ˈlaɪfstaɪl/","n","lối sống"],"steep":["/stiːp/","adj","dốc"],
"admire":["/ədˈmaɪə(r)/","v","chiêm ngưỡng"],"ripe":["/raɪp/","adj","chín"],"patience":["/ˈpeɪʃns/","n","sự kiên nhẫn"],"handmade products":["/ˌhændˈmeɪd ˈprɒdʌkts/","n","sản phẩm thủ công"],
"activities":["/ækˈtɪvətiz/","n","hoạt động"],"preserve":["/prɪˈzɜːv/","v","bảo tồn"],"cultural heritage":["/ˈkʌltʃərəl ˈherɪtɪdʒ/","n","di sản văn hóa"],
"entertainment":["/ˌentəˈteɪnmənt/","n","sự giải trí"],"advertisement":["/ədˈvɜːtɪsmənt/","n","quảng cáo"],"narrow":["/ˈnærəʊ/","adj","hẹp"],"crowded":["/ˈkraʊdɪd/","adj","đông đúc"],"equipment":["/ɪˈkwɪpmənt/","n","thiết bị"],"inventions":["/ɪnˈvenʃnz/","n","phát minh"],
/* VII + VIII */
"bamboo house":["/ˌbæmˈbuː haʊs/","n","nhà tre"],"bamboo flute":["/ˌbæmˈbuː fluːt/","n","sáo trúc"],"bamboo staircase":["/ˌbæmˈbuː ˈsteəkeɪs/","n","cầu thang tre"],"bamboo posts":["/ˌbæmˈbuː pəʊsts/","n","cột tre"],"bamboo leaves":["/ˌbæmˈbuː liːvz/","n","lá tre"],
"natural materials":["/ˈnætʃrəl məˈtɪəriəlz/","n","vật liệu tự nhiên"],"remote area":["/rɪˈməʊt ˈeəriə/","n","vùng xa xôi"],
"band practice":["/bænd ˈpræktɪs/","n","buổi tập ban nhạc"],"delay":["/dɪˈleɪ/","n","sự chậm trễ"],"warn":["/wɔːn/","v","cảnh báo"],"remind":["/rɪˈmaɪnd/","v","nhắc nhở"],
"invitation":["/ˌɪnvɪˈteɪʃn/","n","lời mời"],"go camping":["/ɡəʊ ˈkæmpɪŋ/","phr","đi cắm trại"],"make an apology":["/meɪk ən əˈpɒlədʒi/","phr","xin lỗi"]
};

/* Các phần của bài kiểm tra */
const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["introduced","discussed","allowed","focused","cucumber","discuss","rubber","culture","allow","prepare","receive","harvest","plantation","musical","important","attention"],
 gram:["Đuôi <b>-ed</b>: /t/ sau âm vô thanh /p k f s ʃ tʃ θ/ · /ɪd/ sau /t d/ · /d/ với các âm còn lại","<b>u</b>: cucumber → /juː/ · discuss, rubber, culture → /ʌ/","Động từ 2 âm tiết thường nhấn âm 2 (al<b>LOW</b>) · danh từ 2 âm tiết thường nhấn âm 1 (<b>HAR</b>vest) · đuôi <b>-tion</b> nhấn ngay âm trước nó"],
 items:[
 {n:1,type:"mcq",o:["introduc<u>ed</u>","discuss<u>ed</u>","allow<u>ed</u>","focus<u>ed</u>"],p:["/ˌɪntrəˈdjuːst/","/dɪˈskʌst/","/əˈlaʊd/","/ˈfəʊkəst/"],m:["giới thiệu","thảo luận","cho phép","tập trung"],a:2,g:"allow → nguyên âm → <b>/d/</b> · còn lại /s/ vô thanh → /t/"},
 {n:2,type:"mcq",o:["c<u>u</u>cumber","disc<u>u</u>ss","r<u>u</u>bber","c<u>u</u>lture"],p:["/ˈkjuːkʌmbə(r)/","/dɪˈskʌs/","/ˈrʌbə(r)/","/ˈkʌltʃə(r)/"],m:["dưa chuột","thảo luận","cao su","văn hóa"],a:0,g:"cucumber → <b>/juː/</b> · còn lại /ʌ/"},
 {n:3,type:"mcq",o:["allow","prepare","receive","harvest"],p:["/əˈlaʊ/","/prɪˈpeə(r)/","/rɪˈsiːv/","/ˈhɑːvɪst/"],m:["cho phép","chuẩn bị","nhận","thu hoạch"],a:3,g:"<b>HAR</b>vest nhấn âm 1 · còn lại nhấn âm 2"},
 {n:4,type:"mcq",o:["plantation","musical","important","attention"],p:["/plænˈteɪʃn/","/ˈmjuːzɪkl/","/ɪmˈpɔːtnt/","/əˈtenʃn/"],m:["đồn điền","(thuộc) âm nhạc","quan trọng","sự chú ý"],a:1,g:"<b>MU</b>sical nhấn âm 1 · còn lại nhấn âm 2"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["presentation","skilled","drummer","musical instrument","public education","essential","community","ceremony","communal house","probably","spectacular scenery","famous","transport system","elderly residents","advantageous","disadvantageous"],
 gram:["to + <b>V nguyên mẫu</b> · several + adj + <b>N số nhiều</b>","Public + <b>N</b> · is + <b>adv</b> + V3 (bị động)","become + <b>adj</b> · be + <b>adj</b> + for sb","Đuôi danh từ: <b>-tion, -er</b> · tính từ: <b>-ous</b> · trạng từ: <b>-ly</b> · tiền tố phủ định: <b>dis-</b>"],
 items:[
 {n:5,type:"input",q:"The teacher asked students to @@ their presentations carefully before speaking to the class.",w:"PREPARATION",a:["prepare"],g:"asked sb <b>to + V</b> · họ từ: <b>prepare</b> (v) · preparation (n) · prepared (adj)"},
 {n:6,type:"input",q:"The village has several skilled @@ who make traditional drums and other musical instruments.",w:"DRUM",a:["drummers"],g:"several skilled + <b>N số nhiều (người)</b> · who → chỉ người · drum (n) → <b>drummer(s)</b>"},
 {n:7,type:"input",q:"Public @@ is essential for children in every community.",w:"EDUCATE",a:["education"],g:"Public + <b>N</b> làm chủ ngữ · họ từ: educate (v) · <b>education</b> (n) · educational (adj)"},
 {n:8,type:"input",q:"The traditional ceremony is @@ held at the communal house each spring.",w:"PROBABLE",a:["probably"],g:"is + <b>adv</b> + V3 · họ từ: probable (adj) · <b>probably</b> (adv) · probability (n)"},
 {n:9,type:"input",q:"The mountain area has become @@ among tourists because of its spectacular scenery.",w:"FAME",a:["famous"],g:"become + <b>adj</b> · be famous among / for · fame (n) → <b>famous</b> (adj)"},
 {n:10,type:"input",q:"The new transport system is @@ for elderly residents who live far from the station.",w:"ADVANTAGE",a:["disadvantageous","advantageous"],g:"is + <b>adj</b> + for sb · advantage (n) → advantageous (adj) ↔ <b>disadvantageous</b> · key ghi: disadvantageous"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["glass vase","promise","be eager to","look forward to","ancient town"],
 gram:["Be careful, <b>or</b> you will… → <b>If you are not careful</b>, you will…","promise <b>to V</b> → promise (that) S <b>will + V</b>","be eager <b>to V</b> → look forward <b>to + V-ing</b>","a little + N không đếm được → <b>not much</b> + N"],
 items:[
 {n:11,type:"input",wide:1,q:"Be careful, or you will break the glass vase.",lead:"If you are",a:["If you are not careful, you will break the glass vase.","If you are not careful, you'll break the glass vase."],g:"Mệnh lệnh, <b>or</b> … → <b>If you are not careful</b>, you will…"},
 {n:12,type:"input",wide:1,q:"My brother promises to clean his room this afternoon.",lead:"My brother promises he",a:["My brother promises he will clean his room this afternoon.","My brother promises he'll clean his room this afternoon."],g:"promise to V → promise (that) S <b>will + V</b>"},
 {n:13,type:"input",wide:1,q:"Lan is eager to visit Hoi An Ancient Town.",lead:"Lan looks forward",a:["Lan looks forward to visiting Hoi An Ancient Town."],g:"look forward <b>to + V-ing</b>"},
 {n:14,type:"input",wide:1,q:"There is a little cheese in the fridge.",lead:"There isn't",a:["There isn't much cheese in the fridge.","There isn't a lot of cheese in the fridge.","There isn't lots of cheese in the fridge."],g:"a little (một ít) → <b>not much</b> + N không đếm được"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["atmosphere","population","technique","economy","traditional","furious","independent","harmful","chase away","find out","cut down","lay on","local customs","clean-up","out of battery"],
 gram:["Câu ĐK loại 1: <b>If + S + V(s/es), S + will + V</b>","<b>a little</b> + N không đếm được · <b>a few / many / several</b> + N số nhiều","Danh từ không đếm được nói chung (tea, milk…) → <b>không dùng mạo từ (Ø)</b>","<b>When</b>…? → … ago · <b>but</b>: nhưng (2 ý trái ngược)","Tin buồn → <b>I’m sorry to hear that</b> · Lời rủ → <b>That’s a good idea</b>"],
 items:[
 {n:15,type:"mcq",q:"Hoa: “What word describes the general feeling you notice at a festival with music, lights, and excited crowds?” – Lan: “Its ______.”",o:["atmosphere","population","technique","economy"],m:["bầu không khí","dân số","kỹ thuật","nền kinh tế"],a:0,g:"general feeling = <b>atmosphere</b>"},
 {n:16,type:"mcq",q:"Nam: “My cousin has lived alone since entering college and manages everything himself.” – Minh: “He’s very ______.”",o:["traditional","furious","independent","harmful"],m:["truyền thống","giận dữ","tự lập","có hại"],a:2,g:"lives alone, manages everything himself → <b>independent</b>"},
 {n:17,type:"mcq",q:"Peter: “Why do students interview elderly villagers?” – Tom: “They want to ______ how local customs have changed over time.”",o:["chase away","find out","cut down","lay on"],m:["xua đuổi","tìm hiểu, tìm ra","chặt hạ; cắt giảm","cung cấp, tổ chức"],a:1,g:"<b>find out</b> + how…: tìm hiểu xem…"},
 {n:18,type:"mcq",q:"Nam: “I’m afraid I’ve failed the maths test.” – Minh: “____________. You can try harder next time.”",o:["Congratulations","That’s wonderful","Well done","I’m sorry to hear that"],m:["Chúc mừng","Tuyệt quá","Làm tốt lắm","Mình rất tiếc khi nghe vậy"],a:3,g:"Tin buồn → <b>I’m sorry to hear that</b>"},
 {n:19,type:"mcq",q:"Lan: “What about joining the school clean-up this Saturday?” – Mai: “____________. It’ll be useful for our community.”",o:["That’s a good idea","Never mind","I’m afraid so","What a pity"],m:["Ý hay đó","Không sao đâu","E là vậy","Tiếc quá"],a:0,g:"What about + V-ing? (rủ) → <b>That’s a good idea</b>"},
 {n:20,type:"mcq",q:"Lan: “I wanted to call you, ______ my phone was out of battery.”",o:["so","therefore","but","because"],m:["vì vậy","do đó","nhưng","bởi vì"],a:2,g:"muốn gọi ↔ hết pin → <b>but</b> (tương phản)"},
 {n:21,type:"mcq",q:"Nam: “If your team wins this match, you ______ in the final.”",o:["played","play","playing","will play"],m:["đã chơi","chơi","đang chơi","sẽ chơi"],a:3,g:"ĐK loại 1: If + HTĐ, <b>will + V</b>"},
 {n:22,type:"mcq",q:"Hoa: “Do we need to buy bread?” – Mai: “No. There is still ______ bread in the kitchen.”",o:["many","a little","a few","several"],m:["nhiều (đếm được)","một ít (không đếm được)","một vài (đếm được)","vài (đếm được)"],a:1,g:"bread không đếm được → <b>a little</b>"},
 {n:23,type:"mcq",q:"Tom: “What do you usually have after dinner?” – Peter: “I sometimes drink ______ tea.”",o:["Ø","the","an","a"],m:["không dùng mạo từ","mạo từ xác định","mạo từ (trước nguyên âm)","mạo từ (trước phụ âm)"],a:0,g:"tea nói chung, không đếm được → <b>Ø</b>"},
 {n:24,type:"mcq",q:"Lan: “______ did your brother start learning the guitar?” – Mai: “Two years ago.”",o:["Why","When","How much","Where"],m:["Tại sao","Khi nào","Bao nhiêu (tiền)","Ở đâu"],a:1,g:"Two years <b>ago</b> → hỏi thời gian: <b>When</b>"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"Life in a Hmong Village",
 passage:"<p><span data-ev='r25'>The Hmong are one of the [ethnic groups|ethnic group] living mainly in the [mountainous areas|mountainous area] of northern Viet Nam.</span> Many Hmong villages [are located|be located] on high hills where the weather can be cool for much of the year. Hmong people [are well known for|be well known for] their [colourful] traditional clothes. <span data-ev='r26'>Women often make clothes [by hand] and [decorate] them with beautiful [patterns|pattern].</span> They may also use [silver jewellery] during festivals, weddings, and other [special occasions|special occasion].</p><p><span data-ev='r30'>[Farming] is an important part of daily life. Families grow corn, rice, and vegetables on mountain fields.</span> In some places, people also [raise] cows, pigs, and chickens. <span data-ev='r27'>[Local markets|local market] are important because villagers can buy food, sell products, and meet friends there.</span></p><p><span data-ev='r28'>Although modern clothes and technology are becoming more common, many Hmong families still teach traditional skills to [younger generations].</span> This helps children understand their culture and [keep important customs alive|keep customs alive].</p>",
 voc:["ethnic group","mountainous area","be located","be well known for","colourful","by hand","decorate","pattern","silver jewellery","special occasion","farming","raise","local market","younger generations","keep customs alive"],
 gram:["be well known <b>for</b> sth: nổi tiếng về","<b>Although</b> + S + V, S + V: mặc dù","help sb <b>(to) V</b> · teach sth <b>to</b> sb"],
 items:[
 {n:25,type:"tf",q:"The Hmong mainly live in mountainous areas in northern Viet Nam.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"Hmong traditional clothes are always produced in large factories.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Local markets are places where Hmong villagers can trade products and meet other people.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"Modern technology is not used at all in Hmong communities today.",a:false,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["Why farming is impossible in mountainous areas","The development of modern clothing factories","How northern markets have changed over time","The lifestyle and traditions of the Hmong people"],m:["Vì sao không thể trồng trọt ở vùng núi","Sự phát triển của các nhà máy may hiện đại","Chợ miền Bắc đã thay đổi thế nào theo thời gian","Lối sống và truyền thống của người H’Mông"],a:3,g:"Cả bài nói về quần áo, trồng trọt, chợ, truyền thống → <b>lifestyle and traditions</b>"},
 {n:30,type:"mcq",q:"Which of the following is NOT mentioned in the passage?",o:["Buying and selling products at local markets","Making and decorating traditional clothes","Building wooden boats for transportation","Growing crops on mountain fields"],m:["Mua bán sản phẩm ở chợ phiên","May và trang trí quần áo truyền thống","Đóng thuyền gỗ để đi lại","Trồng cây trên nương rẫy"],a:2,g:"Bài không hề nhắc đến <b>boats</b>"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"The Beautiful Terraced Fields",
 passage:"<p>The northern mountains of Viet Nam are famous for their beautiful [terraced fields]. These fields are an important part of the {31} of several [ethnic minority] groups. Local farmers have developed special farming methods to grow rice on [steep] mountainsides. Every year, tourists travel {32} these mountainous areas to [admire] the wonderful scenery.</p><p>During the growing season, the fields are covered with green rice plants. When the rice becomes {33}, the mountains turn golden and attract many photographers. Building terraced fields requires {34} hard work and [patience]. Farmers must carefully prepare the land and control the water flowing between different levels. They often use simple tools and traditional farming techniques.</p><p>Besides growing rice, local families also raise animals and make [handmade products]. Visitors can enjoy traditional food and learn about the farmers' daily {35}. By protecting these fields, local communities can [preserve] their cultural {36} while creating more opportunities for tourism.</p>",
 voc:["terraced fields","ethnic minority","lifestyle","steep","admire","ripe","patience","handmade products","activities","preserve","cultural heritage","entertainment","advertisement","narrow","crowded","equipment","inventions"],
 gram:["travel <b>to</b> + nơi chốn","<b>much</b> + N không đếm được (hard work) · many / a few / several + N số nhiều","<b>cultural heritage</b>: di sản văn hóa · daily <b>activities</b>: hoạt động thường ngày"],
 items:[
 {n:31,type:"mcq",o:["entertainment","advertisement","transport","lifestyle"],m:["sự giải trí","quảng cáo","giao thông","lối sống"],a:3,g:"ruộng bậc thang là một phần trong <b>lifestyle</b> (lối sống) của các dân tộc"},
 {n:32,type:"mcq",o:["under","to","across","from"],m:["bên dưới","đến","băng qua","từ"],a:1,g:"travel <b>to</b> + nơi đến"},
 {n:33,type:"mcq",o:["narrow","crowded","ripe","empty"],m:["hẹp","đông đúc","chín","trống rỗng"],a:2,g:"lúa <b>ripe</b> (chín) → núi chuyển vàng"},
 {n:34,type:"mcq",o:["much","many","several","a few"],m:["nhiều (không đếm được)","nhiều (đếm được)","vài","một vài"],a:0,g:"hard work: không đếm được → <b>much</b>"},
 {n:35,type:"mcq",o:["equipment","inventions","advertisements","activities"],m:["thiết bị","phát minh","quảng cáo","hoạt động"],a:3,g:"farmers' daily <b>activities</b>"},
 {n:36,type:"mcq",o:["technology","heritage","competition","pollution"],m:["công nghệ","di sản","cuộc thi","ô nhiễm"],a:1,g:"preserve cultural <b>heritage</b>: bảo tồn di sản văn hóa"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: bamboo",
 voc:["bamboo house","bamboo flute","bamboo staircase","bamboo posts","bamboo leaves","natural materials","remote area"],
 gram:["played a + <b>nhạc cụ</b> → bamboo flute","live in a + <b>nơi ở</b> + made from… → bamboo house"],
 items:[
 {n:37,type:"input",wide:1,q:"The musician played a @@ during the village festival.",a:["bamboo flute"],g:"musician <b>played</b> → nhạc cụ: <b>bamboo flute</b>"},
 {n:38,type:"input",wide:1,q:"In some remote areas, people live in a @@ made mainly from natural materials.",a:["bamboo house"],g:"<b>live in</b> a … → nơi ở: <b>bamboo house</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the sign/picture. Choose the best answer (A, B, C or D) for each sign.",
 voc:["band practice","delay","warn","remind","invitation","go camping","make an apology"],
 gram:["might + V: có thể (không chắc) → <b>warn sb that…</b>","I’m afraid I can’t… → từ chối lời mời + <b>xin lỗi</b>"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"Why has Henry written the text?",o:["to warn Mia that he may not be on time","to remind Mia about delays on the buses","to ask which bus he should get to band practice","to tell Mia that band practice has been delayed"],m:["để báo trước Mia là cậu có thể không đến đúng giờ","để nhắc Mia về việc xe buýt bị trễ","để hỏi nên đi xe buýt nào đến buổi tập","để báo Mia buổi tập ban nhạc bị hoãn"],a:0,g:"I <b>might be late</b> → báo trước có thể trễ"},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"Why has Sara sent an email?",o:["to accept Lily’s invitation","to ask Lily to go camping","to make an apology to Lily","to suggest meeting Lily before going camping"],m:["để nhận lời mời của Lily","để rủ Lily đi cắm trại","để xin lỗi Lily","để đề nghị gặp Lily trước khi đi cắm trại"],a:2,g:"<b>I’m afraid I can’t come</b> → xin lỗi vì không đến được"}
 ]}
];
