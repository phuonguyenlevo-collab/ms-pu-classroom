/* ===== GS8 – Cuối kì 1 – Test 03 · dữ liệu (8 Anh 2) ===== */
const TEST={no:"03",cls:"8 Anh 2",grade:"8",min:60,db:"g8t3",key:"pu-g8a2-gs8-chk1-t3"};
const CLASS_DEFAULT=["Nguyễn Mỹ Phụng","Trương Thiên Di","Hoàng Nguyên","Hoàng Kim","Kiến Huy","Đỗ Phương Nhi","Khánh Ngọc","Hải My","Hai Chi","Trâm Anh","Thu Thảo","Khả Lam","Gia Bảo","Trường Huy","Đăng Khoa","Quỳnh Giang"];
const SOLO_NAME="";

/* từ vựng: key -> [IPA, loại từ, nghĩa] */
const VOC={
/* I. Phonetics */
"waterwheels":["/ˈwɔːtəwiːlz/","n","cối xay nước, guồng nước"],"posters":["/ˈpəʊstəz/","n","áp phích"],"leaves":["/liːvz/","n","lá cây (số nhiều)"],"steps":["/steps/","n","bậc thang; bước"],
"highland":["/ˈhaɪlənd/","n","vùng cao nguyên"],"village":["/ˈvɪlɪdʒ/","n","làng"],"island":["/ˈaɪlənd/","n","hòn đảo"],"rice":["/raɪs/","n","lúa, gạo"],
"feature":["/ˈfiːtʃə(r)/","n","đặc điểm"],"remote":["/rɪˈməʊt/","adj","xa xôi, hẻo lánh"],"local":["/ˈləʊkl/","adj","(thuộc) địa phương"],
"introduce":["/ˌɪntrəˈdjuːs/","v","giới thiệu"],"cucumber":["/ˈkjuːkʌmbə(r)/","n","quả dưa chuột"],"popular":["/ˈpɒpjələ(r)/","adj","phổ biến, được yêu thích"],"dominant":["/ˈdɒmɪnənt/","adj","chiếm ưu thế"],
/* II. Word form */
"charity":["/ˈtʃærəti/","n","tổ chức từ thiện"],"provide":["/prəˈvaɪd/","v","cung cấp"],"disadvantaged children":["/ˌdɪsədˈvɑːntɪdʒd ˈtʃɪldrən/","n","trẻ em có hoàn cảnh khó khăn"],
"habit":["/ˈhæbɪt/","n","thói quen, tập quán"],"practise":["/ˈpræktɪs/","v","thực hành, duy trì"],"ethnic community":["/ˈeθnɪk kəˈmjuːnəti/","n","cộng đồng dân tộc"],
"annual festival":["/ˈænjuəl ˈfestɪvl/","n","lễ hội thường niên"],"culture":["/ˈkʌltʃə(r)/","n","văn hóa"],"individually":["/ˌɪndɪˈvɪdʒuəli/","adv","một cách riêng lẻ"],"research project":["/rɪˈsɜːtʃ ˈprɒdʒekt/","n","dự án nghiên cứu"],
"collection":["/kəˈlekʃn/","n","bộ sưu tập"],"unique":["/juˈniːk/","adj","độc nhất, độc đáo"],"proper equipment":["/ˈprɒpə(r) ɪˈkwɪpmənt/","n","trang bị phù hợp"],"unsafe":["/ʌnˈseɪf/","adj","không an toàn"],
/* III. Rewrite */
"vocabulary":["/vəˈkæbjələri/","n","vốn từ vựng"],"perhaps":["/pəˈhæps/","adv","có lẽ"],"participate in":["/pɑːˈtɪsɪpeɪt ɪn/","phr v","tham gia"],"join":["/dʒɔɪn/","v","tham gia"],
/* IV. Exchanges */
"organiser":["/ˈɔːɡənaɪzə(r)/","n","người tổ chức"],"resident":["/ˈrezɪdənt/","n","cư dân"],"referee":["/ˌrefəˈriː/","n","trọng tài"],"contestant":["/kənˈtestənt/","n","thí sinh"],
"independent":["/ˌɪndɪˈpendənt/","adj","tự lập"],"furious":["/ˈfjʊəriəs/","adj","giận dữ"],"peaceful":["/ˈpiːsfl/","adj","yên bình"],"suitable":["/ˈsuːtəbl/","adj","phù hợp"],
"burn":["/bɜːn/","v","đốt"],"serve":["/sɜːv/","v","phục vụ"],"discuss":["/dɪˈskʌs/","v","thảo luận"],"hunt":["/hʌnt/","v","săn bắt"],
"unless":["/ənˈles/","conj","trừ khi, nếu… không"],"instructions":["/ɪnˈstrʌkʃnz/","n","hướng dẫn"],"stressed":["/strest/","adj","căng thẳng"],
/* V. Reading */
"Central Highlands":["/ˈsentrəl ˈhaɪləndz/","n","Tây Nguyên"],"central highlands":["/ˈsentrəl ˈhaɪləndz/","n","Tây Nguyên"],"be surrounded by":["/səˈraʊndɪd baɪ/","phr","được bao quanh bởi"],"longhouse":["/ˈlɒŋhaʊs/","n","nhà dài"],"extend":["/ɪkˈstend/","v","nối dài, mở rộng"],
"reflect":["/rɪˈflekt/","v","phản ánh"],"welcome guests":["/ˈwelkəm ɡests/","phr","đón khách"],"gong":["/ɡɒŋ/","n","cồng chiêng"],"community event":["/kəˈmjuːnəti ɪˈvent/","n","sự kiện cộng đồng"],
"heritage":["/ˈherɪtɪdʒ/","n","di sản"],"cultural symbol":["/ˈkʌltʃərəl ˈsɪmbl/","n","biểu tượng văn hóa"],"organise":["/ˈɔːɡənaɪz/","v","tổ chức"],"customs":["/ˈkʌstəmz/","n","phong tục"],"younger generations":["/ˈjʌŋɡə(r) ˌdʒenəˈreɪʃnz/","n","thế hệ trẻ"],
/* VI. Cloze */
"ethnic minority group":["/ˈeθnɪk maɪˈnɒrəti ɡruːp/","n","nhóm dân tộc thiểu số"],"costume":["/ˈkɒstjuːm/","n","trang phục"],"pattern":["/ˈpætn/","n","hoa văn"],"decorate with":["/ˈdekəreɪt wɪð/","phr","trang trí bằng"],
"fabric":["/ˈfæbrɪk/","n","vải"],"sew":["/səʊ/","v","may, khâu"],"dye":["/daɪ/","v","nhuộm"],"natural materials":["/ˈnætʃrəl məˈtɪəriəlz/","n","nguyên liệu tự nhiên"],
"pass from one generation to another":["/pɑːs frəm wʌn ˌdʒenəˈreɪʃn tu əˈnʌðə(r)/","phr","truyền từ đời này sang đời khác"],"be impressed by":["/ɪmˈprest baɪ/","phr","ấn tượng bởi"],"workmanship":["/ˈwɜːkmənʃɪp/","n","tay nghề"],
"colourful":["/ˈkʌləfl/","adj","sặc sỡ"],"cultural identity":["/ˈkʌltʃərəl aɪˈdentəti/","n","bản sắc văn hóa"],"roots":["/ruːts/","n","cội nguồn"],
"equipment":["/ɪˈkwɪpmənt/","n","thiết bị"],"vehicle":["/ˈviːəkl/","n","phương tiện"],"furniture":["/ˈfɜːnɪtʃə(r)/","n","đồ nội thất"],"repair":["/rɪˈpeə(r)/","v","sửa chữa"],"borrow":["/ˈbɒrəʊ/","v","mượn"],"destroy":["/dɪˈstrɔɪ/","v","phá hủy"],
"careless":["/ˈkeələs/","adj","cẩu thả"],"harmful":["/ˈhɑːmfl/","adj","có hại"],"ordinary":["/ˈɔːdnri/","adj","bình thường"],"industry":["/ˈɪndəstri/","n","ngành công nghiệp"],"pollution":["/pəˈluːʃn/","n","sự ô nhiễm"],
/* VII + VIII */
"grow rice":["/ɡrəʊ raɪs/","phr","trồng lúa"],"grow corn":["/ɡrəʊ kɔːn/","phr","trồng ngô"],"grow cucumber":["/ɡrəʊ ˈkjuːkʌmbə(r)/","phr","trồng dưa chuột"],"grow rubber":["/ɡrəʊ ˈrʌbə(r)/","phr","trồng cao su"],
"grow industrial trees":["/ɡrəʊ ɪnˈdʌstriəl triːz/","phr","trồng cây công nghiệp"],"grow crops":["/ɡrəʊ krɒps/","phr","trồng hoa màu"],"terraced fields":["/ˈterəst fiːldz/","n","ruộng bậc thang"],"plantation":["/plænˈteɪʃn/","n","đồn điền"],
"opening hours":["/ˈəʊpnɪŋ ˈaʊəz/","n","giờ mở cửa"],"cash machine":["/ˈkæʃ məʃiːn/","n","máy rút tiền (ATM)"],"in use":["/ɪn juːs/","phr","đang hoạt động"],"mend":["/mend/","v","sửa"],"shower":["/ˈʃaʊə(r)/","n","vòi sen"]
};

/* Các phần của bài kiểm tra */
const SECS=[
{id:"s1",tag:"I",title:"Phonetics",ins:"Choose the word whose bold part is pronounced differently (1–2) · differs in primary stress (3–4).",
 voc:["waterwheels","posters","leaves","steps","highland","village","island","rice","feature","remote","local","introduce","cucumber","popular","dominant"],
 gram:["Đuôi <b>-s/-es</b>: /s/ sau âm vô thanh /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ dʒ/ · /z/ với các âm còn lại","<b>i</b>: highland, island, rice → /aɪ/ · village → /ɪ/","Từ 2 âm tiết: danh từ/tính từ thường nhấn âm 1 · re<b>MOTE</b> là ngoại lệ · đuôi <b>-duce</b> nhận trọng âm (intro<b>DUCE</b>)"],
 items:[
 {n:1,type:"mcq",o:["waterwheel<u>s</u>","poster<u>s</u>","leave<u>s</u>","step<u>s</u>"],p:["/ˈwɔːtəwiːlz/","/ˈpəʊstəz/","/liːvz/","/steps/"],m:["guồng nước","áp phích","lá cây","bậc thang"],a:3,g:"step → /p/ vô thanh → <b>/s/</b> · còn lại /z/"},
 {n:2,type:"mcq",o:["h<u>i</u>ghland","v<u>i</u>llage","<u>i</u>sland","r<u>i</u>ce"],p:["/ˈhaɪlənd/","/ˈvɪlɪdʒ/","/ˈaɪlənd/","/raɪs/"],m:["cao nguyên","làng","hòn đảo","lúa, gạo"],a:1,g:"village → <b>/ɪ/</b> · còn lại /aɪ/"},
 {n:3,type:"mcq",o:["island","feature","remote","local"],p:["/ˈaɪlənd/","/ˈfiːtʃə(r)/","/rɪˈməʊt/","/ˈləʊkl/"],m:["hòn đảo","đặc điểm","xa xôi","địa phương"],a:2,g:"re<b>MOTE</b> nhấn âm 2 · còn lại nhấn âm 1"},
 {n:4,type:"mcq",o:["introduce","cucumber","popular","dominant"],p:["/ˌɪntrəˈdjuːs/","/ˈkjuːkʌmbə(r)/","/ˈpɒpjələ(r)/","/ˈdɒmɪnənt/"],m:["giới thiệu","dưa chuột","phổ biến","chiếm ưu thế"],a:0,g:"intro<b>DUCE</b> nhấn âm 3 · còn lại nhấn âm 1"}
 ]},
{id:"s2",tag:"II",title:"Word form",ins:"Give the correct form of the words in brackets. (Bấm 📐 Mẫu để hỏi họ từ trước khi mở key.)",
 voc:["charity","provide","disadvantaged children","habit","practise","ethnic community","annual festival","culture","individually","research project","collection","unique","proper equipment","unsafe"],
 gram:["hope to + <b>V nguyên mẫu</b> · Many + adj + <b>N số nhiều</b>","the local + <b>N</b> · V + <b>adv</b> (worked individually)","is / would be + <b>adj</b>","Tiền tố phủ định: <b>un-</b> (unsafe) · đuôi trạng từ: <b>-ly</b>"],
 items:[
 {n:5,type:"input",q:"The charity hopes to @@ better learning opportunities for disadvantaged children.",w:"PROVISION",a:["provide"],g:"hope <b>to + V</b> · họ từ: <b>provide</b> (v) · provision (n) · provider (n)"},
 {n:6,type:"input",q:"Many traditional @@ are still practised by ethnic communities in mountainous areas.",w:"HABIT",a:["habits"],g:"Many + <b>N số nhiều</b> + are → <b>habits</b>"},
 {n:7,type:"input",q:"The annual festival gives visitors a chance to experience the local @@.",w:"CULTURAL",a:["culture"],g:"the local + <b>N</b> · họ từ: <b>culture</b> (n) · cultural (adj) · culturally (adv)"},
 {n:8,type:"input",q:"The students worked @@ on different parts of the research project.",w:"INDIVIDUAL",a:["individually"],g:"worked + <b>adv</b> · individual (adj/n) → <b>individually</b> (adv)"},
 {n:9,type:"input",q:"The museum's collection is @@ because it contains objects found nowhere else in the country.",w:"UNIQUENESS",a:["unique"],g:"is + <b>adj</b> · found nowhere else → <b>unique</b> · uniqueness (n)"},
 {n:10,type:"input",q:"Travelling without proper equipment in such weather would be @@.",w:"SAFETY",a:["unsafe"],g:"would be + <b>adj</b> · without proper equipment → nghĩa phủ định → <b>unsafe</b> · safety (n) · safe (adj)"}
 ]},
{id:"s3",tag:"III",title:"Rewrite",ins:"Rewrite the sentences without changing their original meanings. (GV gõ câu HS nói rồi bấm Check.)",
 voc:["vocabulary","perhaps","participate in","join"],
 gram:["V…, <b>and</b> you will… → <b>If you + V</b>, you will…","S + <b>might</b> + V → <b>Perhaps</b>, S + <b>will</b> + V","<b>join</b> = participate <b>in</b> = take part <b>in</b>","Câu hỏi Yes/No (HTTD): <b>Am / Is / Are + S + V-ing</b>…?"],
 items:[
 {n:11,type:"input",wide:1,q:"Read more books, and you will improve your vocabulary.",lead:"If you",a:["If you read more books, you will improve your vocabulary.","If you read more books, you'll improve your vocabulary."],g:"Mệnh lệnh, <b>and</b> … → <b>If you read</b> more books, you will…"},
 {n:12,type:"input",wide:1,q:"Mai might attend the school festival tomorrow evening.",lead:"Perhaps, Mai",a:["Perhaps, Mai will attend the school festival tomorrow evening.","Perhaps Mai will attend the school festival tomorrow evening.","Perhaps, Mai'll attend the school festival tomorrow evening."],g:"might + V → <b>Perhaps</b>, S <b>will + V</b>"},
 {n:13,type:"input",wide:1,q:"Nam joined the basketball club at the beginning of the school year.",lead:"Nam participated",a:["Nam participated in the basketball club at the beginning of the school year."],g:"join = <b>participate in</b>"},
 {n:14,type:"input",wide:1,q:"Hoa is cooking dinner in the kitchen. [make a yes/no question]",a:["Is Hoa cooking dinner in the kitchen?"],g:"Đảo <b>is</b> lên trước chủ ngữ: <b>Is Hoa cooking</b>…?"}
 ]},
{id:"s4",tag:"IV",title:"Exchanges",ins:"Choose the best answer A, B, C, or D to complete the following exchanges.",
 voc:["organiser","resident","referee","contestant","independent","furious","peaceful","suitable","burn","serve","discuss","hunt","unless","instructions","stressed"],
 gram:["<b>Unless</b> + S + V(s/es) (HTĐ), S + will / may + V","Tương lai đơn: <b>will + V</b> (dự định, quyết định chắc chắn)","<b>in</b> the morning / afternoon / evening · <b>at</b> night","Lời khuyên: <b>should</b> + V · <b>Why</b>…? → Because…","Nhờ giúp → <b>Sure</b> · Cảm ơn → <b>You’re welcome</b>"],
 items:[
 {n:15,type:"mcq",q:"Nam: “What do we call a person who takes part in a competition?” – Minh: “A ______.”",o:["organiser","resident","referee","contestant"],m:["người tổ chức","cư dân","trọng tài","thí sinh"],a:3,g:"takes part in a competition → <b>contestant</b>"},
 {n:16,type:"mcq",q:"Peter: “Jack was so angry about the unfair result that he could hardly speak.” – Tom: “He was ______.”",o:["independent","furious","peaceful","suitable"],m:["tự lập","giận dữ","yên bình","phù hợp"],a:1,g:"so angry → <b>furious</b>"},
 {n:17,type:"mcq",q:"Lan: “The teacher wants everyone to share ideas before choosing the best solution.” – Mai: “Then we should ______ the problem together.”",o:["burn","serve","discuss","hunt"],m:["đốt","phục vụ","thảo luận","săn bắt"],a:2,g:"share ideas → <b>discuss</b> the problem"},
 {n:18,type:"mcq",q:"Tom: “Could you help me fix this computer?” – Jerry: “____________. Let me have a look.”",o:["Never mind","I disagree","Sure","What a shame"],m:["Không sao đâu","Mình không đồng ý","Được chứ","Tiếc quá"],a:2,g:"Nhờ giúp → đồng ý: <b>Sure</b>"},
 {n:19,type:"mcq",q:"Hoa: “Thank you for the birthday present.” – Lan: “____________. I’m glad you like it.”",o:["That’s too bad","You’re welcome","I’m sorry","Good luck"],m:["Tệ quá","Không có gì","Mình xin lỗi","Chúc may mắn"],a:1,g:"Thank you → <b>You’re welcome</b>"},
 {n:20,type:"mcq",q:"Hoa: “Unless you ______ the instructions carefully, you may make a mistake.”",o:["will read","read","readed","reading"],m:["sẽ đọc","đọc (HTĐ)","sai (read không thêm -ed)","đang đọc"],a:1,g:"<b>Unless + HTĐ</b> → read"},
 {n:21,type:"mcq",q:"Lan: “Will Nam join us tomorrow?” – Mai: “Yes. He ______ us at the school gate.”",o:["meets","meeting","will meet","met"],m:["gặp (HTĐ)","đang gặp","sẽ gặp","đã gặp"],a:2,g:"tomorrow, Will…? → <b>will meet</b>"},
 {n:22,type:"mcq",q:"Nam: “When do you usually study?” – Minh: “______ the evening.”",o:["On","From","In","At"],m:["vào (ngày)","từ","vào (buổi)","lúc (giờ)"],a:2,g:"<b>in</b> the evening"},
 {n:23,type:"mcq",q:"Peter: “I’ve been feeling stressed lately.” – Tom: “You ______ talk to someone you trust.”",o:["won’t","will","should","shouldn’t"],m:["sẽ không","sẽ","nên","không nên"],a:2,g:"Lời khuyên → <b>should</b> + V"},
 {n:24,type:"mcq",q:"Mai: “______ did you leave the party early?” – Hoa: “Because I wasn’t feeling well.”",o:["Where","What","Why","When"],m:["Ở đâu","Cái gì","Tại sao","Khi nào"],a:2,g:"Because… → hỏi lý do: <b>Why</b>"}
 ]},
{id:"s5",tag:"V",title:"Reading 1 · True / False",ins:"Decide whether statements 25–28 are True (T) or False (F). Then choose the best answer for questions 29–30.",split:1,
 ptitle:"The Ede Longhouse",
 passage:"<p><span data-ev='r25'>The Ede mainly live in the [Central Highlands] of Viet Nam.</span> Their villages [are surrounded by|be surrounded by] forests, farms, and open land. Traditionally, many Ede families lived together in [longhouses|longhouse] made of wood and bamboo. <span data-ev='r26'>An Ede longhouse can be [extended|extend] when a daughter gets married and starts her own family.</span> <span data-ev='r27'>This [reflects|reflect] the important role of women in traditional Ede family life.</span> The house is also a place where family members eat, talk, and [welcome guests].</p><p>Music is an important part of Ede culture. <span data-ev='r28'>At festivals and [community events|community event], people may play [gongs|gong], dance, and sing traditional songs.</span> These activities bring villagers together and help young people learn about their [heritage].</p><p>Today, some families live in modern houses, but longhouses are still an important [cultural symbol]. Many communities also [organise] cultural events to introduce traditional music, clothing, and [customs] to visitors and [younger generations].</p>",
 voc:["Central Highlands","be surrounded by","longhouse","extend","reflect","welcome guests","gong","community event","heritage","cultural symbol","organise","customs","younger generations"],
 gram:["be surrounded <b>by</b>: được bao quanh bởi","can be + <b>V3</b> (bị động với động từ khuyết thiếu)","help sb <b>(to) V</b> · bring sb <b>together</b>: gắn kết mọi người"],
 items:[
 {n:25,type:"tf",q:"The Ede mainly live in the Central Highlands of Viet Nam.",a:true,ev:"r25"},
 {n:26,type:"tf",q:"An Ede longhouse becomes shorter when a daughter gets married.",a:false,ev:"r26"},
 {n:27,type:"tf",q:"Women traditionally have an important role in Ede family life.",a:true,ev:"r27"},
 {n:28,type:"tf",q:"Gongs are never played at Ede festivals and community events.",a:false,ev:"r28"},
 {n:29,type:"mcq",q:"Which of the following best describes the main idea of the passage?",o:["The importance of longhouses and cultural traditions in Ede life","The different types of farming machines used by the Ede","The development of modern cities in the Central Highlands","The advantages of living alone instead of with a family"],m:["Tầm quan trọng của nhà dài và truyền thống văn hóa trong đời sống người Ê Đê","Các loại máy móc nông nghiệp người Ê Đê dùng","Sự phát triển các thành phố hiện đại ở Tây Nguyên","Lợi ích của việc sống một mình thay vì với gia đình"],a:0,g:"Bài nói về nhà dài + âm nhạc, phong tục → <b>longhouses and cultural traditions</b>"},
 {n:30,type:"mcq",q:"Which of the following is NOT mentioned in the passage?",o:["Longhouses made of wood and bamboo","Cultural events for younger generations","Traditional gong performances","Fishing activities in coastal villages"],m:["Nhà dài làm bằng gỗ và tre","Sự kiện văn hóa cho thế hệ trẻ","Biểu diễn cồng chiêng truyền thống","Hoạt động đánh cá ở làng ven biển"],a:3,g:"Bài không nhắc đến <b>fishing / coastal villages</b>"}
 ]},
{id:"s6",tag:"VI",title:"Reading 2 · Cloze",ins:"Read the passage and choose the best answer A, B, C, or D to fill in each blank.",split:1,
 ptitle:"Traditional Clothing of the Hmong People",
 passage:"<p>The Hmong are one of the [ethnic minority groups|ethnic minority group] living in the mountainous regions of Viet Nam. They are well known for their beautiful traditional {31}, which often have bright colours and interesting [patterns|pattern]. Hmong women usually make their own clothes using traditional methods. They [decorate the fabric|decorate with] {32} colourful designs and carefully [sewn|sew] patterns. Many women also use [natural materials] to {33} the cloth before making skirts, jackets, and scarves.</p><p>Creating these clothes takes {34} time because most of the work is done by hand. Mothers often teach their daughters the necessary skills when they are young. In this way, traditional knowledge is [passed from one generation to another|pass from one generation to another].</p><p>During important festivals, Hmong people wear their most beautiful clothes and join cultural activities. Visitors [are often impressed by|be impressed by] the {35} patterns and careful [workmanship]. Traditional clothing is more than something to wear; it represents the group's cultural {36} and helps younger generations remember their [roots].</p>",
 voc:["ethnic minority group","costume","pattern","decorate with","fabric","sew","dye","natural materials","pass from one generation to another","be impressed by","workmanship","colourful","cultural identity","roots","equipment","vehicle","furniture","repair","borrow","destroy","careless","harmful","ordinary","industry","pollution"],
 gram:["decorate sth <b>with</b> sth: trang trí bằng","use sth <b>to + V</b> · takes <b>a lot of</b> + N (time)","<b>cultural identity</b>: bản sắc văn hóa"],
 items:[
 {n:31,type:"mcq",o:["costumes","equipment","vehicles","furniture"],m:["trang phục","thiết bị","phương tiện","đồ nội thất"],a:0,g:"traditional <b>costumes</b>: trang phục truyền thống"},
 {n:32,type:"mcq",o:["from","at","for","with"],m:["từ","tại","cho","với, bằng"],a:3,g:"decorate sth <b>with</b> sth"},
 {n:33,type:"mcq",o:["repair","borrow","dye","destroy"],m:["sửa chữa","mượn","nhuộm","phá hủy"],a:2,g:"dùng nguyên liệu tự nhiên để <b>dye</b> (nhuộm) vải"},
 {n:34,type:"mcq",o:["many","a lot of","several","a few"],m:["nhiều (đếm được)","nhiều (cả 2 loại)","vài","một vài"],a:1,g:"time không đếm được → <b>a lot of</b>"},
 {n:35,type:"mcq",o:["careless","harmful","colourful","ordinary"],m:["cẩu thả","có hại","sặc sỡ","bình thường"],a:2,g:"bright colours → <b>colourful</b> patterns"},
 {n:36,type:"mcq",o:["industry","transport","pollution","identity"],m:["công nghiệp","giao thông","ô nhiễm","bản sắc"],a:3,g:"cultural <b>identity</b>: bản sắc văn hóa"}
 ]},
{id:"s7",tag:"VII",title:"Dictionary entry",ins:"Read the Cambridge Dictionary-style entry and complete sentences 37–38 with appropriate phrases.",split:1,img:"img/dict.jpg",imgAlt:"Dictionary entry: grow",
 voc:["grow rice","grow corn","grow cucumber","grow rubber","grow industrial trees","grow crops","terraced fields","plantation"],
 gram:["terraced fields → ruộng bậc thang → <b>grow rice</b>","plantations … for use in the economy → <b>grow industrial trees / rubber</b>"],
 items:[
 {n:37,type:"input",wide:1,q:"Farmers use the terraced fields to @@ in the highlands.",a:["grow rice"],g:"terraced fields = ruộng bậc thang → <b>grow rice</b>"},
 {n:38,type:"input",wide:1,q:"Some large plantations @@ for use in the economy.",a:["grow industrial trees","grow rubber"],g:"plantations (đồn điền) + for use in the economy → <b>grow industrial trees / grow rubber</b>"}
 ]},
{id:"s8",tag:"VIII",title:"Signs",ins:"Look at the sign/picture. Choose the best answer (A, B, C or D) for each sign.",
 voc:["opening hours","cash machine","in use","mend","shower"],
 gram:["Saturday: 9 a.m. to 11 a.m. → <b>chiều thứ Bảy đóng cửa</b>","You can’t use it when you want a <b>cold</b> one → không tắm nước nóng được"],
 items:[
 {n:39,type:"mcq",img:"img/sign39.jpg",q:"What does the notice say?",o:["You can’t go into the bank on Saturday afternoons.","The cash machine can only be used when the bank is open.","The bank closes at the same time every day.","The bank is open on Sunday mornings."],m:["Chiều thứ Bảy bạn không vào ngân hàng được.","Máy ATM chỉ dùng được khi ngân hàng mở cửa.","Ngân hàng đóng cửa cùng một giờ mỗi ngày.","Ngân hàng mở cửa sáng Chủ nhật."],a:0,g:"Saturday chỉ mở <b>9–11 a.m.</b> → chiều đóng cửa"},
 {n:40,type:"mcq",img:"img/sign40.jpg",q:"What does the message say?",o:["Someone is mending the shower at the moment.","It isn’t possible to have a hot shower this morning.","Max will have to take a cold shower tomorrow.","The shower will be repaired tomorrow afternoon."],m:["Có người đang sửa vòi sen ngay lúc này.","Sáng nay không thể tắm nước nóng.","Ngày mai Max sẽ phải tắm nước lạnh.","Chiều mai vòi sen sẽ được sửa."],a:1,g:"can’t use it unless you want a <b>cold</b> one · fix it <b>this afternoon</b>"}
 ]}
];
