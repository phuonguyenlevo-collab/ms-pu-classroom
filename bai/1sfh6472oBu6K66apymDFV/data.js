/* ===== GS7 – Cuối kì 1 – Test 02 · dữ liệu ===== */
const TEST_NO="02";
const CLASS_DEFAULT=["Quỳnh Anh","Minh Khoa","Bảo Ngọc","Linh Phương","Quốc Thịnh","Thiên Ân","Hiểu Đông","Quang Anh","Thiệu Nghi","Thúy Vy","Cao Minh","Tiến Thịnh","Thảo Ngân","Đăng Quang"];

const VOC={
"arrived":["/əˈraɪvd/","v","đã đến"],"agreed":["/əˈɡriːd/","v","đã đồng ý"],"composed":["/kəmˈpəʊzd/","v","đã sáng tác"],"discussed":["/dɪˈskʌst/","v","đã thảo luận"],
"gate":["/ɡeɪt/","n","cổng"],"taste":["/teɪst/","n/v","vị; nếm"],"vacation":["/veɪˈkeɪʃn/","n","kỳ nghỉ"],"father":["/ˈfɑːðə(r)/","n","bố"],
"complaint":["/kəmˈpleɪnt/","n","lời phàn nàn"],"compose":["/kəmˈpəʊz/","v","sáng tác"],"control":["/kənˈtrəʊl/","v","điều khiển"],"country":["/ˈkʌntri/","n","đất nước; nông thôn"],
"exciting":["/ɪkˈsaɪtɪŋ/","adj","thú vị, hào hứng"],"expensive":["/ɪkˈspensɪv/","adj","đắt"],"important":["/ɪmˈpɔːtnt/","adj","quan trọng"],"excellent":["/ˈeksələnt/","adj","xuất sắc"],
"building":["/ˈbɪldɪŋ/","n","tòa nhà"],"facilities":["/fəˈsɪlətiz/","n","cơ sở vật chất"],"beautiful":["/ˈbjuːtɪfl/","adj","đẹp"],"inappropriate":["/ˌɪnəˈprəʊpriət/","adj","không phù hợp"],"loudly":["/ˈlaʊdli/","adv","một cách to, lớn tiếng"],"encourage":["/ɪnˈkʌrɪdʒ/","v","khuyến khích"],
"spacious":["/ˈspeɪʃəs/","adj","rộng rãi"],"reading room":["/ˈriːdɪŋ ruːm/","n","phòng đọc"],"visitor center":["/ˈvɪzɪtə ˌsentə(r)/","n","trung tâm đón khách"],"in front of":["/ɪn ˈfrʌnt əv/","prep","phía trước"],"behind":["/bɪˈhaɪnd/","prep","phía sau"],
"souvenir shop":["/ˌsuːvəˈnɪə ʃɒp/","n","cửa hàng lưu niệm"],"information desk":["/ˌɪnfəˈmeɪʃn desk/","n","quầy thông tin"],"to the right of":["/tə ðə raɪt əv/","prep","bên phải của"],"to the left of":["/tə ðə left əv/","prep","bên trái của"],"documentary":["/ˌdɒkjuˈmentri/","n","phim tài liệu"],
"observe":["/əbˈzɜːv/","v","quan sát"],"convenient":["/kənˈviːniənt/","adj","thuận tiện"],"location":["/ləʊˈkeɪʃn/","n","vị trí"],"reference materials":["/ˈrefrəns məˈtɪəriəlz/","n","tài liệu tham khảo"],"festival":["/ˈfestɪvl/","n","lễ hội"],
"a bowl of":["/ə bəʊl əv/","phr","một bát"],"similar to":["/ˈsɪmələ tə/","phr","giống với"],"quieter":["/ˈkwaɪətə(r)/","adj","yên tĩnh hơn"],"Do you mind if…?":["/duː juː maɪnd ɪf/","phr","Bạn có phiền nếu…?"],"I'm afraid":["/aɪm əˈfreɪd/","phr","Tôi e là"],
"water puppetry":["/ˈwɔːtə ˈpʌpɪtri/","n","múa rối nước"],"traditional art form":["/trəˈdɪʃənl ɑːt fɔːm/","n","loại hình nghệ thuật truyền thống"],"century":["/ˈsentʃəri/","n","thế kỷ"],"flooded rice fields":["/ˈflʌdɪd raɪs fiːldz/","n","ruộng lúa ngập nước"],
"puppet":["/ˈpʌpɪt/","n","con rối"],"be made of":["/meɪd əv/","phr","được làm bằng"],"bamboo rods":["/ˌbæmˈbuː rɒdz/","n","sào tre"],"surface":["/ˈsɜːfɪs/","n","bề mặt"],"puppeteer":["/ˌpʌpɪˈtɪə(r)/","n","nghệ nhân múa rối"],
"screen":["/skriːn/","n","tấm màn"],"orchestra":["/ˈɔːkɪstrə/","n","dàn nhạc"],"legend":["/ˈledʒənd/","n","truyền thuyết"],"performance":["/pəˈfɔːməns/","n","buổi biểu diễn"],"foreign visitors":["/ˈfɒrən ˈvɪzɪtəz/","n","du khách nước ngoài"],"culture":["/ˈkʌltʃə(r)/","n","văn hóa"],
"art gallery":["/ˈɑːt ˌɡæləri/","n","phòng trưng bày nghệ thuật"],"works of art":["/wɜːks əv ˈɑːt/","n","tác phẩm nghệ thuật"],"guide":["/ɡaɪd/","n","hướng dẫn viên"],"artist":["/ˈɑːtɪst/","n","họa sĩ, nghệ sĩ"],"impressive":["/ɪmˈpresɪv/","adj","ấn tượng"],
"attractive":["/əˈtræktɪv/","adj","hấp dẫn, thu hút"],"sculpture":["/ˈskʌlptʃə(r)/","n","tác phẩm điêu khắc"],"atmosphere":["/ˈætməsfɪə(r)/","n","bầu không khí"],"materials":["/məˈtɪəriəlz/","n","chất liệu"],"educational":["/ˌedʒuˈkeɪʃənl/","adj","mang tính giáo dục"],"join":["/dʒɔɪn/","v","tham gia"],"skillful":["/ˈskɪlfl/","adj","khéo léo, giỏi"],
"concert hall":["/ˈkɒnsət hɔːl/","n","phòng hòa nhạc"],"famous concert hall":["/ˈfeɪməs ˈkɒnsət hɔːl/","n","phòng hòa nhạc nổi tiếng"],"central concert hall":["/ˈsentrəl ˈkɒnsət hɔːl/","n","phòng hòa nhạc ở trung tâm"],"concert hall event":["/ˈkɒnsət hɔːl ɪˈvent/","n","sự kiện ở phòng hòa nhạc"],
"musical performance":["/ˈmjuːzɪkl pəˈfɔːməns/","n","buổi biểu diễn âm nhạc"],"classical music orchestra":["/ˈklæsɪkl ˈmjuːzɪk ˈɔːkɪstrə/","n","dàn nhạc cổ điển"],"talented musician":["/ˈtæləntɪd mjuˈzɪʃn/","n","nhạc công tài năng"],
"washing machine":["/ˈwɒʃɪŋ məˌʃiːn/","n","máy giặt"],"soap powder":["/ˈsəʊp ˌpaʊdə(r)/","n","bột giặt"],"turn dial":["/tɜːn ˈdaɪəl/","phr","vặn núm"],"booked":["/bʊkt/","adj","đã được đặt"],"attached":["/əˈtætʃt/","v","đã đính kèm"],"available":["/əˈveɪləbl/","adj","rảnh, có thể đến"]
};

const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["arrived","agreed","composed","discussed","gate","taste","vacation","father","complaint","compose","control","country","exciting","expensive","important","excellent"],
 gram:["Đuôi <b>-ed</b>: /t/ sau âm vô thanh /p k f s ʃ tʃ/ · /ɪd/ sau t, d · /d/ với các âm còn lại","Danh từ / tính từ 2 âm tiết → thường nhấn âm 1 · động từ 2 âm tiết → thường nhấn âm 2"],
 items:[
 {n:1,type:"mcq",o:["arriv<u>ed</u>","agre<u>ed</u>","compos<u>ed</u>","discuss<u>ed</u>"],p:["/əˈraɪvd/","/əˈɡriːd/","/kəmˈpəʊzd/","/dɪˈskʌst/"],m:["đã đến","đã đồng ý","đã sáng tác","đã thảo luận"],a:3},
 {n:2,type:"mcq",o:["g<u>a</u>te","t<u>a</u>ste","vac<u>a</u>tion","f<u>a</u>ther"],p:["/ɡeɪt/","/teɪst/","/veɪˈkeɪʃn/","/ˈfɑːðə(r)/"],m:["cổng","vị; nếm","kỳ nghỉ","bố"],a:3},
 {n:3,type:"mcq",o:["complaint","compose","control","country"],p:["/kəmˈpleɪnt/","/kəmˈpəʊz/","/kənˈtrəʊl/","/ˈkʌntri/"],m:["lời phàn nàn","sáng tác","điều khiển","đất nước; nông thôn"],a:3},
 {n:4,type:"mcq",o:["exciting","expensive","important","excellent"],p:["/ɪkˈsaɪtɪŋ/","/ɪkˈspensɪv/","/ɪmˈpɔːtnt/","/ˈeksələnt/"],m:["thú vị","đắt","quan trọng","xuất sắc"],a:3}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets.",
 voc:["building","facilities","beautiful","inappropriate","loudly","encourage"],
 gram:["the new school + <b>N</b> (danh từ ghép) · several modern + <b>N số nhiều</b>","be + (especially) + <b>adj</b> · V + O + <b>adv</b>","S số ít + <b>V-s/es</b> · encourage sb <b>to V</b>"],
 items:[
 {n:5,type:"input",q:"The new school @@ has a large library and a modern science room.",w:"BUILD",a:["building"],g:"the new school + <b>N</b> → building (tòa nhà)"},
 {n:6,type:"input",q:"The school has several modern @@ for science and physical education.",w:"FACILITATE",a:["facilities"],g:"several modern + <b>N số nhiều</b> → facilities"},
 {n:7,type:"input",q:"The countryside is especially @@ at the beginning of the new season.",w:"BEAUTIFULLY",a:["beautiful"],g:"be + (especially) + <b>adj</b> → beautiful"},
 {n:8,type:"input",q:"His suggestion was completely @@ for the class meeting.",w:"APPROPRIATE",a:["inappropriate"],g:"completely + nghĩa phủ định → <b>in</b>appropriate"},
 {n:9,type:"input",q:"The student read the literature passage @@ to the whole class.",w:"LOUD",a:["loudly"],g:"bổ nghĩa động từ read → <b>adv</b>: loudly"},
 {n:10,type:"input",q:"The teacher @@ students to attend the science meeting.",w:"COURAGE",a:["encourages","encouraged"],g:"The teacher + <b>V-s</b> · encourage sb <b>to V</b>"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["spacious","reading room","visitor center","in front of","behind","souvenir shop","information desk","to the right of","to the left of","documentary"],
 gram:["S1 + more adj + than S2 = S2 + <b>not as + adj + as</b> S1","A <b>in front of</b> B = B <b>behind</b> A · A <b>to the right of</b> B = B <b>to the left of</b> A","not … <b>until</b> = <b>stay … until</b>"],
 items:[
 {n:11,type:"input",wide:1,q:"The new public library is more spacious than the old reading room.",lead:"The old reading room is not",a:["The old reading room is not as spacious as the new public library."],g:"more spacious than → <b>not as spacious as</b>"},
 {n:12,type:"input",wide:1,q:"The visitor center is in front of the main entrance to the national park.",lead:"The main entrance to the national park is",a:["The main entrance to the national park is behind the visitor center.","The main entrance to the national park is behind the visitor centre."],g:"in front of ↔ <b>behind</b>"},
 {n:13,type:"input",wide:1,q:"The souvenir shop is to the right of the information desk.",lead:"The information desk is",a:["The information desk is to the left of the souvenir shop."],g:"to the right of ↔ <b>to the left of</b>"},
 {n:14,type:"input",wide:1,q:"The students did not leave the museum until the final documentary had finished.",lead:"The students stayed",a:["The students stayed at the museum until the final documentary had finished.","The students stayed in the museum until the final documentary had finished."],g:"did not leave … until = <b>stayed at … until</b>"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the exchanges.",
 voc:["observe","convenient","location","reference materials","festival","a bowl of","similar to","quieter","Do you mind if…?","I'm afraid"],
 gram:["<b>in</b> + tháng (in December)","S1 + adj-er + <b>than</b> S2 · be <b>similar to</b> = giống","Do you mind if…? → <b>Not at all.</b> (không phiền)"],
 items:[
 {n:15,type:"mcq",q:"Peter: “What did the students do during the school trip?” – Tom: “They ______ the old buildings and wrote down important details.”",o:["hated","served","boiled","observed"],m:["ghét","phục vụ","đun sôi","quan sát"],a:3},
 {n:16,type:"mcq",q:"Hoa: “Is the museum easy to find?” – Lan: “Yes. It’s in a very ______ location near the city center.”",o:["compulsory","gifted","convenient","foreign"],m:["bắt buộc","có năng khiếu","thuận tiện","nước ngoài"],a:2,g:"a <b>convenient location</b>: vị trí thuận tiện"},
 {n:17,type:"mcq",q:"Nam: “What can students borrow from the school ______?” – Minh: “Books, magazines, and reference materials.”",o:["library","entrance","canteen","meeting"],m:["thư viện","lối vào","căng tin","cuộc họp"],a:0},
 {n:18,type:"mcq",q:"Mai: “The school festival is ______ December.” – Peter: “It will be fantastic.”",o:["at","in","on","during"],m:["lúc (giờ)","vào (tháng/năm/mùa)","vào (thứ/ngày)","trong suốt"],a:1,g:"<b>in</b> + tháng"},
 {n:19,type:"mcq",q:"Lan: “We need ______ soup for each guest.” – Minh: “Oh no, there won’t be enough.”",o:["a bowl of","a kilo of","a teaspoon of","a bottle of"],m:["một bát","một ký","một thìa cà phê","một chai"],a:0,g:"<b>a bowl of soup</b>: một bát súp"},
 {n:20,type:"mcq",q:"Peter: “The school is small, ______ it has excellent facilities.” – Mary: “I see your point.”",o:["so","because","but","therefore"],m:["vì vậy","bởi vì","nhưng","do đó"],a:2,g:"Hai ý trái ngược → <b>but</b>"},
 {n:21,type:"mcq",q:"Hoa: “Is your school ______ ours?” – Mai: “Yes. Both were built in the same style.”",o:["similar to","different from","less large than","more modern"],m:["giống với","khác với","ít rộng hơn","hiện đại hơn (thiếu than)"],a:0,g:"be <b>similar to</b> = giống với"},
 {n:22,type:"mcq",q:"Minh: “Which room is quieter?” – Nam: “The library is ______ than the canteen.”",o:["quiet","quieter","as quiet","quietest"],m:["yên tĩnh","yên tĩnh hơn","yên tĩnh bằng (thiếu as)","yên tĩnh nhất"],a:1,g:"adj ngắn + <b>-er than</b>"},
 {n:23,type:"mcq",q:"Tom: “Do you mind if I sit here?” – Peter: “______”",o:["Not at all.","Yes, it’s a chair.","I sat yesterday.","The room is large."],m:["Không phiền đâu.","Ừ, đó là cái ghế.","Hôm qua tôi đã ngồi.","Phòng rộng."],a:0,g:"Do you mind if…? → <b>Not at all.</b>"},
 {n:24,type:"mcq",q:"Lan: “I’m afraid I can’t attend the school meeting tonight.” – Hoa: “______”",o:["That’s okay. I’ll tell you what happens.","Congratulations!","It tastes great.","Yes, you attended."],m:["Không sao. Mình sẽ kể bạn nghe.","Chúc mừng!","Ngon tuyệt.","Ừ, bạn đã dự."],a:0}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for 29–30.",split:1,
 ptitle:"The Art of Water Puppetry",
 passage:"<p>[Water puppetry] is a [traditional art form] in Viet Nam. <span data-ev='r25'>It began many [centuries|century] ago in villages near the Red River.</span> In the past, farmers performed puppet shows in [flooded rice fields] after working hard in the fields. Today, people can enjoy this special art in theatres. <span data-ev='r26'>The [puppets|puppet] [are made of|be made of] wood and painted in bright colours.</span> <span data-ev='r27'>They move on the water with the help of long [bamboo rods] hidden under the [surface]. The [puppeteers|puppeteer] stand behind a [screen] and control the puppets carefully.</span> <span data-ev='r30'>A small [orchestra] plays traditional music during the show.</span> Stories often describe village life, old [legends|legend], and funny animals. <span data-ev='r28'>A [performance] is interesting for both children and adults.</span> Many [foreign visitors] also watch water puppet shows when they travel to Viet Nam because they want to learn about Vietnamese [culture].</p>",
 voc:["water puppetry","traditional art form","century","flooded rice fields","puppet","be made of","bamboo rods","surface","puppeteer","screen","orchestra","legend","performance","foreign visitors","culture"],
 gram:["be <b>made of</b> + chất liệu (wood, metal…)","<b>both</b> A <b>and</b> B: cả A và B"],
 items:[
 {n:25,type:"tf",q:"Water puppetry began in villages near the Red River.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"The puppets are usually made of metal.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Puppeteers control the puppets using bamboo rods.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"Water puppet shows are only interesting for children.",a:false,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["The history of farming in northern Viet Nam.","The different kinds of theatres in Viet Nam.","The features and cultural importance of Vietnamese water puppetry.","The daily activities of people living near the Red River."],m:["Lịch sử nghề nông ở miền Bắc Việt Nam.","Các loại nhà hát ở Việt Nam.","Đặc điểm và giá trị văn hóa của múa rối nước Việt Nam.","Sinh hoạt hằng ngày của người dân ven sông Hồng."],a:2},
 {n:30,type:"mcq",q:"Which of the following is NOT mentioned in the passage?",o:["Wooden puppets.","Bamboo rods.","Traditional music.","Colourful costumes."],m:["Con rối bằng gỗ.","Sào tre.","Nhạc truyền thống.","Trang phục sặc sỡ."],a:3,ev:"r30"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer to fill in each blank.",split:1,
 ptitle:"A Visit to the Art Gallery",
 passage:"<p>Last Sunday, my family visited an [art gallery] in the city centre. It was a wonderful place with many beautiful [works of art]. When we entered the building, a [guide] welcomed us and introduced some famous {31}. Their paintings were very [impressive] and showed different styles. My younger sister especially enjoyed the pictures of flowers and animals. She said that the colours were bright and [attractive]. My father was more interested in the [sculptures|sculpture] because they looked very {32}. He spent nearly twenty minutes looking at one of them. There were {33} visitors in the gallery that day, but the [atmosphere] was still quiet and comfortable. We learned that some paintings were created {34} the nineteenth century. The guide explained how artists used different [materials] to produce their works. I found the visit both enjoyable and [educational]. It helped me understand why art is important in our daily lives. Before leaving, I decided to {35} a painting class at my school. I hope to become more {36} at drawing in the future.</p>",
 voc:["art gallery","works of art","guide","artist","impressive","attractive","sculpture","atmosphere","materials","educational","join","skillful"],
 gram:["<b>many</b> + N số nhiều · <b>much</b> + N không đếm được","<b>in</b> + thế kỷ (in the nineteenth century)","decide <b>to V</b> · be skillful <b>at</b> + N/V-ing"],
 items:[
 {n:31,type:"mcq",o:["musicians","artists","dancers","singers"],m:["nhạc sĩ","họa sĩ, nghệ sĩ","vũ công","ca sĩ"],a:1,g:"Their <b>paintings</b> → artists"},
 {n:32,type:"mcq",o:["impressive","boring","careless","ordinary"],m:["ấn tượng","nhàm chán","cẩu thả","bình thường"],a:0},
 {n:33,type:"mcq",o:["many","much","little","any"],m:["nhiều (+ N số nhiều)","nhiều (+ N không đếm được)","ít (+ N không đếm được)","nào (câu hỏi/phủ định)"],a:0,g:"<b>many</b> + visitors"},
 {n:34,type:"mcq",o:["at","on","in","from"],m:["lúc","vào (ngày)","vào (thế kỷ, năm)","từ"],a:2,g:"<b>in</b> the nineteenth century"},
 {n:35,type:"mcq",o:["join","miss","leave","cancel"],m:["tham gia","bỏ lỡ","rời đi","hủy"],a:0,g:"decide <b>to join</b> a class"},
 {n:36,type:"mcq",o:["famous","skillful","noisy","modern"],m:["nổi tiếng","khéo léo, giỏi","ồn ào","hiện đại"],a:1,g:"be <b>skillful at</b> drawing"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",
 voc:["concert hall","famous concert hall","central concert hall","concert hall event","musical performance","classical music orchestra","talented musician"],
 gram:["Cụm danh từ: <b>N + N</b> (concert hall event) · <b>adj + N</b> (central concert hall)"],
 items:[
 {n:37,type:"input",wide:1,q:"The @@, which takes place on Saturday evening, will attract many music lovers.",a:["concert hall event"],g:"takes place on Saturday evening → <b>event</b> (sự kiện)"},
 {n:38,type:"input",wide:1,q:"The @@ will host a musical performance there.",a:["central concert hall"],g:"nơi tổ chức ở trung tâm → <b>central concert hall</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the signs. Choose the best answer (A, B, C or D).",
 voc:["washing machine","soap powder","turn dial","booked","attached","available"],
 gram:[],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does Dan have to do?",o:["Remember to make sure his football shirt is clean in time for the match.","Remember where he put the football shirt that he needs for the match.","Remember to wash his football shirt after the match.","Remember to add soap powder to the washing machine before the match."],m:["Nhớ đảm bảo áo bóng đá sạch kịp cho trận đấu.","Nhớ chỗ đã để áo bóng đá cần cho trận đấu.","Nhớ giặt áo bóng đá sau trận đấu.","Nhớ cho bột giặt vào máy giặt trước trận đấu."],a:2},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does Sarah need to know?",o:["if Janine will be available to go to the restaurant","if the food at the restaurant will be all right for Janine","if Janine wants to see the restaurant menu before Saturday","if Janine would prefer to celebrate Sarah's birthday at another restaurant"],m:["Janine có rảnh để đến nhà hàng không","Đồ ăn ở nhà hàng có hợp với Janine không","Janine có muốn xem thực đơn trước thứ Bảy không","Janine có muốn tổ chức sinh nhật Sarah ở nhà hàng khác không"],a:1}
 ]}
];
