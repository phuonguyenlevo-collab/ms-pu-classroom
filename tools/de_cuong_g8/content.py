# -*- coding: utf-8 -*-
# Đề cương ôn tập Cuối HK1 · Tiếng Anh 8 (Global Success) · bản Ms.Uyên (Pu)
# Cú pháp đáp án viết: [x] = có thể bỏ; {a|b} = chọn 1.
LESSON = {"key": "g8-de-cuong-hk1", "title": "Đề cương ôn tập Cuối HK1 · Tiếng Anh 8",
          "sub": "Đề cương Cuối kì 1 · Units 1–6 · 8 phần bài tập", "min": 45}

# ---------- PHẦN I. PHONETICS ----------
# (n, words(html), ipa, nghĩa, đáp án, giải thích)
STRESS = [
 (1, ["collection","snowboarding","creation","enjoyment"], ["/kəˈlekʃn/","/ˈsnəʊbɔːdɪŋ/","/kriˈeɪʃn/","/ɪnˈdʒɔɪmənt/"], ["bộ sưu tập","trượt ván tuyết","sự sáng tạo","sự thích thú"], 1, "<b>SNOW</b>boarding nhấn âm 1 · còn lại nhấn âm 2 (col<b>LEC</b>tion, cre<b>A</b>tion: -tion nhấn ngay trước đuôi; en<b>JOY</b>ment giữ trọng âm của enjoy)"),
 (2, ["fancy","collect","prefer","detest"], ["/ˈfænsi/","/kəˈlekt/","/prɪˈfɜː(r)/","/dɪˈtest/"], ["thích, muốn","sưu tầm","thích hơn","ghét"], 0, "<b>FAN</b>cy nhấn âm 1 · 3 động từ còn lại nhấn âm 2"),
 (3, ["cycling","cooking","dislike","knitting"], ["/ˈsaɪklɪŋ/","/ˈkʊkɪŋ/","/dɪsˈlaɪk/","/ˈnɪtɪŋ/"], ["đạp xe","nấu ăn","không thích","đan len"], 2, "dis<b>LIKE</b> nhấn âm 2 · còn lại nhấn âm 1 (đuôi -ing không nhận trọng âm)"),
 (4, ["listen","travel","knitting","adore"], ["/ˈlɪsn/","/ˈtrævl/","/ˈnɪtɪŋ/","/əˈdɔː(r)/"], ["nghe","đi du lịch","đan len","rất thích"], 3, "a<b>DORE</b> nhấn âm 2 · còn lại nhấn âm 1"),
 (5, ["pressure","relax","connect","prefer"], ["/ˈpreʃə(r)/","/rɪˈlæks/","/kəˈnekt/","/prɪˈfɜː(r)/"], ["áp lực","thư giãn","kết nối","thích hơn"], 0, "<b>PRES</b>sure (danh từ) nhấn âm 1 · 3 động từ nhấn âm 2"),
 (6, ["forum","village","relax","costume"], ["/ˈfɔːrəm/","/ˈvɪlɪdʒ/","/rɪˈlæks/","/ˈkɒstjuːm/"], ["diễn đàn","ngôi làng","thư giãn","trang phục"], 2, "re<b>LAX</b> (động từ) nhấn âm 2 · 3 danh từ nhấn âm 1"),
 (7, ["costume","machine","village","custom"], ["/ˈkɒstjuːm/","/məˈʃiːn/","/ˈvɪlɪdʒ/","/ˈkʌstəm/"], ["trang phục","máy móc","ngôi làng","phong tục"], 1, "ma<b>CHINE</b> nhấn âm 2 (ngoại lệ của danh từ) · còn lại nhấn âm 1"),
 (8, ["bully","website","pressure","account"], ["/ˈbʊli/","/ˈwebsaɪt/","/ˈpreʃə(r)/","/əˈkaʊnt/"], ["bắt nạt","trang web","áp lực","tài khoản"], 3, "ac<b>COUNT</b> nhấn âm 2 · còn lại nhấn âm 1"),
 (9, ["stressful","worried","focused","relaxed"], ["/ˈstresfl/","/ˈwʌrid/","/ˈfəʊkəst/","/rɪˈlækst/"], ["căng thẳng","lo lắng","tập trung","thư thái"], 3, "re<b>LAXED</b> nhấn âm 2 (giữ trọng âm của relax) · còn lại nhấn âm 1"),
 (10, ["avoid","message","explore","connect"], ["/əˈvɔɪd/","/ˈmesɪdʒ/","/ɪkˈsplɔː(r)/","/kəˈnekt/"], ["tránh","tin nhắn","khám phá","kết nối"], 1, "<b>MES</b>sage (danh từ) nhấn âm 1 · 3 động từ nhấn âm 2"),
 (11, ["forum","teenage","event","tablet"], ["/ˈfɔːrəm/","/ˈtiːneɪdʒ/","/ɪˈvent/","/ˈtæblət/"], ["diễn đàn","tuổi thiếu niên","sự kiện","máy tính bảng"], 2, "e<b>VENT</b> nhấn âm 2 (ngoại lệ) · còn lại nhấn âm 1"),
 (12, ["express","tribal","lifestyle","costume"], ["/ɪkˈspres/","/ˈtraɪbl/","/ˈlaɪfstaɪl/","/ˈkɒstjuːm/"], ["bày tỏ","thuộc bộ lạc","lối sống","trang phục"], 0, "ex<b>PRESS</b> (động từ) nhấn âm 2 · còn lại nhấn âm 1"),
 (13, ["internet","computer","festival","exercise"], ["/ˈɪntənet/","/kəmˈpjuːtə(r)/","/ˈfestɪvl/","/ˈeksəsaɪz/"], ["mạng internet","máy tính","lễ hội","bài tập; tập thể dục"], 1, "com<b>PU</b>ter nhấn âm 2 · còn lại nhấn âm 1"),
 (14, ["important","exercise","family","festival"], ["/ɪmˈpɔːtnt/","/ˈeksəsaɪz/","/ˈfæməli/","/ˈfestɪvl/"], ["quan trọng","bài tập","gia đình","lễ hội"], 0, "im<b>POR</b>tant nhấn âm 2 · còn lại nhấn âm 1"),
]
SOUND = [
 (15, ["ri<u>c</u>e","<u>c</u>lub","<u>c</u>ake","<u>c</u>raft"], ["/raɪs/","/klʌb/","/keɪk/","/krɑːft/"], ["gạo, cơm","câu lạc bộ","bánh ngọt","nghề thủ công"], 0, "ri<b>c</b>e → /s/ (c trước e) · còn lại /k/"),
 (16, ["<u>ch</u>ess","<u>ch</u>eap","s<u>ch</u>ool","<u>ch</u>air"], ["/tʃes/","/tʃiːp/","/skuːl/","/tʃeə(r)/"], ["cờ vua","rẻ","trường học","cái ghế"], 2, "s<b>ch</b>ool → /k/ · còn lại /tʃ/"),
 (17, ["<u>c</u>ustom","<u>c</u>ostume","<u>c</u>ulture","<u>c</u>entre"], ["/ˈkʌstəm/","/ˈkɒstjuːm/","/ˈkʌltʃə(r)/","/ˈsentə(r)/"], ["phong tục","trang phục","văn hóa","trung tâm"], 3, "<b>c</b>entre → /s/ (c trước e) · còn lại /k/"),
 (18, ["<u>g</u>ame","<u>g</u>ym","<u>g</u>ong","<u>g</u>uest"], ["/ɡeɪm/","/dʒɪm/","/ɡɒŋ/","/ɡest/"], ["trò chơi","phòng tập","cái cồng","khách"], 1, "<b>g</b>ym → /dʒ/ (g trước y) · còn lại /ɡ/"),
 (19, ["<u>g</u>inger","<u>g</u>reeting","<u>g</u>iving","<u>g</u>arden"], ["/ˈdʒɪndʒə(r)/","/ˈɡriːtɪŋ/","/ˈɡɪvɪŋ/","/ˈɡɑːdn/"], ["gừng","lời chào","việc cho","khu vườn"], 0, "<b>g</b>inger → /dʒ/ · còn lại /ɡ/ (giving là ngoại lệ: g trước i vẫn đọc /ɡ/)"),
 (20, ["<u>c</u>ultural","<u>c</u>ommunal","<u>c</u>elebrate","<u>c</u>omputer"], ["/ˈkʌltʃərəl/","/kəˈmjuːnl/","/ˈselɪbreɪt/","/kəmˈpjuːtə(r)/"], ["thuộc văn hóa","thuộc cộng đồng","tổ chức, kỷ niệm","máy tính"], 2, "<b>c</b>elebrate → /s/ (c trước e) · còn lại /k/"),
 (21, ["e<u>x</u>act","e<u>x</u>ist","e<u>x</u>am","e<u>x</u>tra"], ["/ɪɡˈzækt/","/ɪɡˈzɪst/","/ɪɡˈzæm/","/ˈekstrə/"], ["chính xác","tồn tại","kỳ thi","thêm"], 3, "e<b>x</b>tra → /ks/ · còn lại /ɡz/"),
 (22, ["wash<u>es</u>","go<u>es</u>","mix<u>es</u>","watch<u>es</u>"], ["/ˈwɒʃɪz/","/ɡəʊz/","/ˈmɪksɪz/","/ˈwɒtʃɪz/"], ["rửa","đi","trộn","xem"], 1, "go<b>es</b> → /z/ · còn lại /ɪz/ (sau /ʃ/, /s/, /tʃ/)"),
 (23, ["make<u>s</u>","keep<u>s</u>","meet<u>s</u>","join<u>s</u>"], ["/meɪks/","/kiːps/","/miːts/","/dʒɔɪnz/"], ["làm","giữ","gặp","tham gia"], 3, "join<b>s</b> → /z/ · còn lại /s/ (sau /k/, /p/, /t/)"),
 (24, ["club<u>s</u>","park<u>s</u>","book<u>s</u>","kit<u>s</u>"], ["/klʌbz/","/pɑːks/","/bʊks/","/kɪts/"], ["câu lạc bộ","công viên","sách","bộ dụng cụ"], 0, "club<b>s</b> → /z/ (sau /b/) · còn lại /s/"),
 (25, ["game<u>s</u>","club<u>s</u>","sport<u>s</u>","friend<u>s</u>"], ["/ɡeɪmz/","/klʌbz/","/spɔːts/","/frendz/"], ["trò chơi","câu lạc bộ","thể thao","bạn bè"], 2, "sport<b>s</b> → /s/ (sau /t/) · còn lại /z/"),
 (26, ["member<u>s</u>","project<u>s</u>","photo<u>s</u>","pudding<u>s</u>"], ["/ˈmembəz/","/ˈprɒdʒekts/","/ˈfəʊtəʊz/","/ˈpʊdɪŋz/"], ["thành viên","dự án","bức ảnh","bánh pudding"], 1, "project<b>s</b> → /s/ (sau /t/) · còn lại /z/"),
 (27, ["dog<u>s</u>","map<u>s</u>","bag<u>s</u>","song<u>s</u>"], ["/dɒɡz/","/mæps/","/bæɡz/","/sɒŋz/"], ["con chó","bản đồ","cái túi","bài hát"], 1, "map<b>s</b> → /s/ (sau /p/) · còn lại /z/"),
 (28, ["parent<u>s</u>","farmer<u>s</u>","teacher<u>s</u>","member<u>s</u>"], ["/ˈpeərənts/","/ˈfɑːməz/","/ˈtiːtʃəz/","/ˈmembəz/"], ["bố mẹ","nông dân","giáo viên","thành viên"], 0, "parent<b>s</b> → /s/ (sau /t/) · còn lại /z/"),
 (29, ["brother<u>s</u>","sister<u>s</u>","student<u>s</u>","cousin<u>s</u>"], ["/ˈbrʌðəz/","/ˈsɪstəz/","/ˈstjuːdnts/","/ˈkʌznz/"], ["anh/em trai","chị/em gái","học sinh","anh chị em họ"], 2, "student<b>s</b> → /s/ (sau /t/) · còn lại /z/"),
]

# ---------- PHẦN II. CONVERSATIONS (30–108) ----------
CONV = [
 (30, "Mai: “___ water do people in this village need every day?” – Nam: “Quite a lot.”", ["How far","How long","How many","How much"], ["bao xa","bao lâu","bao nhiêu (N đếm được)","bao nhiêu (N không đếm được)"], 3, "water (không đếm được) → <b>How much</b> + N"),
 (31, "Mum: “How ___ sugar do you need for the cake?” – Lan: “Just a little, Mum.”", ["long","much","many","few"], ["lâu","nhiều (N không đếm được)","nhiều (N đếm được)","ít (N đếm được)"], 1, "sugar (không đếm được) → How <b>much</b>"),
 (32, "Mai: “If you study online every day, you ___ more independent.” – Chris: “I agree.”", ["will become","became","would become","becoming"], ["sẽ trở nên (tương lai đơn)","đã trở nên (quá khứ)","sẽ trở nên (ĐK loại 2)","V-ing"], 0, "ĐK loại 1: If + hiện tại đơn, S + <b>will + V</b>"),
 (33, "Mi: “Did you see ___ elephant when you visited Ban Don?” – Nick: “Yes, and I took lots of photos of it.”", ["the","Ø","an","a"], ["(xác định)","không mạo từ","một (trước nguyên âm)","một (trước phụ âm)"], 2, "elephant bắt đầu bằng nguyên âm /e/, nhắc lần đầu → <b>an</b>"),
 (34, "Nick: “How do farmers often carry rice home after the harvest?” – Mai: “They usually load it onto a ___.”", ["forum","farm truck","communal house","costume"], ["diễn đàn","xe tải nông trại","nhà rông, đình làng","trang phục"], 1, "load it onto a <b>farm truck</b>: chất lên xe tải"),
 (35, "Lan: “What do people do at the Hung Kings' Temple Festival?” – Mai: “They ___ the Hung Kings and pray for good things.”", ["worship","upload","weave","herd"], ["thờ cúng","tải lên","dệt","chăn (gia súc)"], 0, "<b>worship</b> the Hung Kings: thờ cúng các Vua Hùng"),
 (36, "Kate: “What do Vietnamese people do on ___ last day of the lunar year?” – Lan: “They clean their houses and prepare a big meal.”", ["an","Ø","the","a"], ["một (nguyên âm)","không mạo từ","(xác định, duy nhất)","một"], 2, "<b>the</b> last day: ngày cuối cùng là duy nhất, xác định"),
 (37, "Mum: “Why can't you ___ on your homework?” – Son: “Because there are too many notifications on my phone.”", ["connect","contact","compare","concentrate"], ["kết nối","liên lạc","so sánh","tập trung"], 3, "<b>concentrate on</b> sth: tập trung vào"),
 (38, "Tom: “Do you like ___ out with your friends at the weekend?” – Nam: “Yes. We often go to the park together.”", ["putting","taking","hanging","keeping"], ["đặt","lấy","(hang out) đi chơi","giữ"], 2, "<b>hang out</b> with friends: đi chơi với bạn bè · like + V-ing"),
 (39, "Hoa: “Many young people now work in ___ offices with flexible hours.” – Nam: “Yes, and some of them even work from home.”", ["traditional","modern","ancient","rural"], ["truyền thống","hiện đại","cổ xưa","nông thôn"], 1, "flexible hours, work from home → văn phòng <b>modern</b>"),
 (40, "Lan: “What does your brother dislike doing at weekends?” – Hoa: “He detests ___ too much time on social media.”", ["to spend","spend","spent","spending"], ["to V","V nguyên mẫu","V quá khứ","V-ing"], 3, "<b>detest + V-ing</b>"),
 (41, "Nick: “Which ethnic group has the ___ population in Viet Nam?” – Mai: “The Kinh.”", ["largest","larger","large","most large"], ["lớn nhất","lớn hơn","lớn","(sai dạng)"], 0, "the + so sánh nhất: <b>the largest</b>"),
 (42, "Mai: “Do you know when we celebrate ___ Mid-Autumn Festival?” – Lan: “Yes. It's on the fifteenth day of the eighth lunar month.”", ["an","the","Ø","a"], ["một","(tên lễ hội)","không mạo từ","một"], 1, "<b>the</b> + tên lễ hội: the Mid-Autumn Festival"),
 (43, "Teacher: “Turn off your notifications; ___, you can't concentrate.” – Students: “Yes, Mr Long.”", ["otherwise","however","therefore","and"], ["nếu không thì","tuy nhiên","vì vậy","và"], 0, "; <b>otherwise</b>, …: nếu không thì"),
 (44, "Tom: “What do we call the art of the people who have always lived in a place?” – Mai: “It is ___.”", ["street food","online learning","tribal dance","native art"], ["đồ ăn đường phố","học trực tuyến","điệu nhảy bộ lạc","nghệ thuật bản địa"], 3, "native = bản xứ, bản địa → <b>native art</b>"),
 (45, "Mai: “Do people in the countryside live in a hurry?” – Nam: “No. Life there moves ___ than in the city.”", ["slow","slowly","more slowly","most slowly"], ["chậm (adj)","một cách chậm","chậm hơn","chậm nhất"], 2, "so sánh hơn trạng từ dài: <b>more slowly than</b>"),
 (46, "Hoa: “Do you prefer studying online or at school?” – Duc: “At school. I like the ___ with my teachers and classmates.”", ["interaction","interest","invention","introduction"], ["sự tương tác","sở thích","phát minh","sự giới thiệu"], 0, "<b>interaction with</b> sb: sự tương tác với ai"),
 (47, "Mai: “Do you think people ___ more online courses in the future?” – Tom: “Yes, I think they will.”", ["take","took","will take","are taking"], ["hiện tại đơn","quá khứ","tương lai đơn","hiện tại tiếp diễn"], 2, "in the future, think → <b>will + V</b>"),
 (48, "Nick: “What does your father do in his free time?” – Phong: “He ___ fixing things around the house.”", ["wants","hopes","decides","enjoys"], ["muốn (+ to V)","hy vọng (+ to V)","quyết định (+ to V)","thích (+ V-ing)"], 3, "chỗ trống + V-ing → <b>enjoys</b>"),
 (49, "Tom: “What do the Hmong people often wear at festivals?” – Lan: “They wear their colourful traditional ___.”", ["terraces","costumes","gongs","offerings"], ["ruộng bậc thang","trang phục","cồng chiêng","lễ vật"], 1, "wear traditional <b>costumes</b>"),
 (50, "Tom: “___ ethnic group do you want to learn more about?” – Lan: “The Jrai.”", ["How","Which","When","Why"], ["như thế nào","nào (lựa chọn)","khi nào","tại sao"], 1, "<b>Which</b> + N: … nào"),
 (51, "Nick: “In my family, it's a ___ to have dinner together every evening.” – Mi: “That's a nice habit.”", ["tradition","traditional","traditionally","traditions"], ["truyền thống (n)","thuộc truyền thống (adj)","theo truyền thống (adv)","truyền thống (n số nhiều)"], 0, "a + N số ít: <b>a tradition</b> to + V"),
 (52, "Mark: “What is the ___ of the Hmong group in Viet Nam?” – Lan: “More than one million people.”", ["pollution","position","population","popularity"], ["sự ô nhiễm","vị trí","dân số","sự phổ biến"], 2, "one million people → <b>population</b>"),
 (53, "Mum: “If you eat too much street food, you ___ a stomachache.” – Son: “Don't worry. I'll be careful.”", ["would get","got","getting","will get"], ["ĐK loại 2","quá khứ","V-ing","tương lai đơn"], 3, "ĐK loại 1 → <b>will get</b>"),
 (54, "Tom: “___ do you go to the Museum of Ethnology?” – Lan: “Once a year, with my class.”", ["How often","How long","How much","How many"], ["bao lâu một lần","bao lâu","bao nhiêu (không đếm được)","bao nhiêu (đếm được)"], 0, "Once a year → hỏi tần suất <b>How often</b>"),
 (55, "Tom: “Why do children carry lanterns during the Mid-Autumn Festival?” – Mai: “It's a ___ that has been passed down for generations.”", ["custody","custom","costume","customer"], ["quyền nuôi con","phong tục","trang phục","khách hàng"], 1, "passed down for generations → <b>custom</b>"),
 (56, "Lan: “What do people usually do at ___ Mid-Autumn Festival?” – Mai: “Children carry lanterns and watch lion dances.”", ["Ø","a","an","the"], ["không mạo từ","một","một","(tên lễ hội)"], 3, "<b>the</b> + tên lễ hội"),
 (57, "Mark: “How do the Hmong grow rice on the mountains?” – Mai: “They grow it on ___ fields.”", ["sandy","frozen","terraced","flat"], ["nhiều cát","đóng băng","bậc thang","bằng phẳng"], 2, "<b>terraced fields</b>: ruộng bậc thang"),
 (58, "Phong: “My brother plays ___ guitar very well.” – Nick: “Really? Who taught him?”", ["any","the","a","an"], ["bất kỳ","(nhạc cụ)","một","một"], 1, "play + <b>the</b> + nhạc cụ"),
 (59, "Kate: “What do the Ede people often do on festival nights?” – Y Sun: “They gather around the ___ to sing and dance.”", ["firefighter","firework","fire station","bonfire"], ["lính cứu hỏa","pháo hoa","trạm cứu hỏa","đống lửa trại"], 3, "gather around the <b>bonfire</b>: quây quần quanh đống lửa"),
 (60, "Hoa: “What are those farmers doing near the river?” – Nam: “They are ___ the cows on the grass.”", ["worshipping","browsing","herding","uploading"], ["thờ cúng","lướt (web)","chăn (gia súc)","tải lên"], 2, "<b>herd</b> the cows: chăn bò"),
 (61, "Nick: “What musical instruments do the Ede often play at festivals?” – Phong: “They play ___ and drums.”", ["gongs","pianos","violins","saxophones"], ["cồng chiêng","đàn piano","đàn vi-ô-lông","kèn saxophone"], 0, "nhạc cụ truyền thống Tây Nguyên: <b>gongs</b>"),
 (62, "Mum: “We need ___ salt for the soup.” – Son: “There is some in the kitchen.”", ["a few","many","a","a little"], ["một vài (N đếm được)","nhiều (N đếm được)","một (N số ít)","một chút (N không đếm được)"], 3, "salt (không đếm được) → <b>a little</b>"),
 (63, "Lan: “What does your grandmother do before you go to bed?” – Minh: “She tells me ___ interesting story.”", ["a","an","the","Ø"], ["một (phụ âm)","một (nguyên âm)","(xác định)","không mạo từ"], 1, "interesting bắt đầu bằng nguyên âm → <b>an</b>"),
 (64, "Teacher: “What should we do to ___ our customs?” – Student: “We should teach them to younger generations.”", ["forget","change","maintain","break"], ["quên","thay đổi","duy trì, giữ gìn","phá vỡ"], 2, "<b>maintain</b> customs: giữ gìn phong tục"),
 (65, "Mai: “How ___ ethnic groups are there in Viet Nam?” – Nam: “There are 54.”", ["many","much","a few","an"], ["bao nhiêu (đếm được)","bao nhiêu (không đếm được)","một vài","một"], 0, "groups (đếm được, số nhiều) → How <b>many</b>"),
 (66, "Chris: “What will happen if we use smartphones too much?” – Mai: “If we ___ them too much, we will get headaches.”", ["using","will use","used","use"], ["V-ing","tương lai đơn","quá khứ","hiện tại đơn"], 3, "If + <b>hiện tại đơn</b>, … will + V"),
 (67, "Lan: “Do you think students ___ more online lessons in the future?” – Mai: “Yes, I think so.”", ["are having","have","will have","had"], ["hiện tại tiếp diễn","hiện tại đơn","tương lai đơn","quá khứ"], 2, "in the future → <b>will have</b>"),
 (68, "Nick: “What do farmers do when the rice is ready?” – Mai: “They ___ the rice in the fields.”", ["harvest","upload","weave","connect"], ["thu hoạch","tải lên","dệt","kết nối"], 0, "<b>harvest</b> the rice: gặt lúa"),
 (69, "Mai: “Why do you look so worried?” – Lan: “I feel stressed ___ I have too many tests this week.”", ["so","because","but","or"], ["vì vậy","bởi vì","nhưng","hoặc"], 1, "chỉ nguyên nhân → <b>because</b>"),
 (70, "Lan: “What do you usually do in your ___ time?” – Mai: “I do DIY or read comics.”", ["leisure","busy","working","rush"], ["rảnh rỗi","bận rộn","làm việc","vội vã"], 0, "<b>leisure time</b>: thời gian rảnh"),
 (71, "Lan: “What do people usually prepare for their ancestors during the festival?” – Hoa: “They prepare food and other ___.”", ["crafts","offerings","notifications","websites"], ["đồ thủ công","lễ vật","thông báo","trang web"], 1, "dâng tổ tiên → <b>offerings</b>"),
 (72, "Mi: “Farmers in my village get up very early.” – Nick: “Yes. They get up ___ than people in the city.”", ["earliest","early","earlier","more early"], ["sớm nhất","sớm","sớm hơn","(sai dạng)"], 2, "early → <b>earlier</b> than (đổi y → ier)"),
 (73, "Ann: “The people in your grandparents' village are very ___.” – Minh: “Yes. They always welcome visitors warmly.”", ["harmful","homesick","hopeless","hospitable"], ["có hại","nhớ nhà","vô vọng","hiếu khách"], 3, "welcome visitors warmly → <b>hospitable</b>"),
 (74, "Nga: “Someone has posted unkind comments about Lan online.” – Hung: “That's cyber___. We should tell our teacher.”", ["bullying","shopping","learning","chatting"], ["bắt nạt","mua sắm","học","trò chuyện"], 0, "<b>cyberbullying</b>: bắt nạt trên mạng"),
 (75, "Jack: “Where do your grandparents grow fruit?” – Lan: “In the ___ behind their house. They have mango and longan trees.”", ["pasture","stream","orchard","paddy field"], ["đồng cỏ","con suối","vườn cây ăn quả","cánh đồng lúa"], 2, "mango and longan trees → <b>orchard</b>"),
 (76, "Tom: “___ kind of house do the Ede live in?” – Lan: “They live in long houses.”", ["When","Where","Why","What"], ["khi nào","ở đâu","tại sao","gì, loại gì"], 3, "<b>What kind of</b> + N: loại … gì"),
 (77, "Nam: “My grandparents adore ___ in their garden every morning.” – Lan: “That's a healthy habit.”", ["worked","working","work","to working"], ["V quá khứ","V-ing","V nguyên mẫu","(sai dạng)"], 1, "<b>adore + V-ing</b>"),
 (78, "Tom: “Who plays the piano better, you or your sister?” – Lan: “My sister plays it ___ than me.”", ["gooder","more well","best","better"], ["(sai)","(sai)","tốt nhất","tốt hơn"], 3, "well → <b>better</b> than (bất quy tắc)"),
 (79, "Tom: “What will homes be like in the future?” – Mai: “I think they ___ more smart devices.”", ["had","are having","will have","have"], ["quá khứ","hiện tại tiếp diễn","tương lai đơn","hiện tại đơn"], 2, "in the future, I think → <b>will have</b>"),
 (80, "Mai: “Do you think online learning will remain popular?” – Chris: “___ Students can study anywhere.”", ["Certainly.","Not at all.","Never mind.","I don't know how."], ["Chắc chắn rồi.","Không hề.","Không sao đâu.","Mình không biết làm thế nào."], 0, "diễn tả sự chắc chắn: <b>Certainly.</b>"),
 (81, "Minh: “Why do you like online learning?” – An: “Because it is convenient and gives me more ___ to study at my own pace.”", ["pressure","freedom","harvest","costume"], ["áp lực","sự tự do","vụ thu hoạch","trang phục"], 1, "study at my own pace → <b>freedom</b>"),
 (82, "Mum: “Would you prefer ___ at home or go out tonight?” – Mai: “Let's stay at home and watch a film.”", ["staying","stay","stayed","to stay"], ["V-ing","V nguyên mẫu","V quá khứ","to V"], 3, "<b>would prefer + to V</b>"),
 (83, "Kate: “Do you have ___ special food at Tet?” – Hoa: “Yes. We always eat banh chung and pickled onions.”", ["an","many","any","a"], ["một","nhiều (đếm được)","nào (câu hỏi)","một"], 2, "câu hỏi + N không đếm được (food) → <b>any</b>"),
 (84, "Mai: “What do Vietnamese people often do on the first day of Tet?” – Nam: “It's a ___ to visit relatives and give lucky money.”", ["forum","custom","costume","craft"], ["diễn đàn","phong tục","trang phục","nghề thủ công"], 1, "It's a <b>custom</b> to + V"),
 (85, "Lan: “How do you keep ___ touch with your friends abroad?” – Mark: “We chat online every week.”", ["in","on","at","with"], ["trong","trên","tại","với"], 0, "<b>keep in touch</b> with sb: giữ liên lạc"),
 (86, "Lan: “How can Nam study when he cannot come to school?” – Hoa: “He can study at home through ___.”", ["tribal dances","bamboo weaving","online learning","street food"], ["điệu nhảy bộ lạc","đan tre","học trực tuyến","đồ ăn đường phố"], 2, "study at home → <b>online learning</b>"),
 (87, "Nam: “Do you think people will travel to Mars one day?” – Mi: “___ Technology is developing very fast.”", ["That's a pity.","I'm sure they will.","No, thank you.","You're welcome."], ["Tiếc quá.","Mình chắc chắn là họ sẽ.","Không, cảm ơn.","Không có gì."], 1, "diễn tả sự chắc chắn: <b>I'm sure they will.</b>"),
 (88, "Lan: “What did you see in the village?” – Nam: “I saw ___ big stilt house near the fields.”", ["a","an","the","Ø"], ["một (phụ âm)","một (nguyên âm)","(xác định)","không mạo từ"], 0, "big bắt đầu bằng phụ âm, nhắc lần đầu → <b>a</b>"),
 (89, "Mai: “Why do we ___ the elderly first at family gatherings?” – Mum: “Because it shows our respect for them.”", ["grill","grow","grab","greet"], ["nướng","trồng","chộp lấy","chào hỏi"], 3, "<b>greet</b> the elderly first: chào người lớn tuổi trước"),
 (90, "Mai: “I always feel ___ before exams.” – Teacher: “You should take deep breaths and relax.”", ["pleased","bored","stressed","relaxed"], ["hài lòng","chán","căng thẳng","thư thái"], 2, "take deep breaths and relax → <b>stressed</b>"),
 (91, "Lan: “___ do the Tay mainly live?” – Nam: “In the northern mountainous areas.”", ["Where","Why","What","When"], ["ở đâu","tại sao","cái gì","khi nào"], 0, "trả lời nơi chốn → <b>Where</b>"),
 (92, "Mai: “What do you like doing with your friends at weekends?” – Lan: “I like ___ badminton with them.”", ["played","to playing","play","playing"], ["V quá khứ","(sai dạng)","V nguyên mẫu","V-ing"], 3, "<b>like + V-ing</b>"),
 (93, "Hoa: “What machine do farmers use to cut and collect rice quickly?” – Nam: “They use a ___.”", ["stilt house","combine harvester","paddy field","orchard"], ["nhà sàn","máy gặt đập liên hợp","cánh đồng lúa","vườn cây ăn quả"], 1, "machine cut and collect rice → <b>combine harvester</b>"),
 (94, "Mark: “What do the children in the countryside often do in the afternoon?” – Hoa: “They ___ the buffaloes and fly kites.”", ["harvest","load","pick","herd"], ["thu hoạch","chất hàng","hái","chăn (gia súc)"], 3, "<b>herd</b> the buffaloes: chăn trâu"),
 (95, "Duc: “I'm going to join an online English course this summer.” – Mi: “That's great! You ___ learn a lot.”", ["were","have","will","did"], ["đã (quá khứ của be)","có","sẽ","đã (trợ động từ quá khứ)"], 2, "dự đoán tương lai → <b>will</b> + V"),
 (96, "Lan: “Do you fancy ___ to the cinema tonight?” – Mai: “Sure. What time?”", ["go","going","to going","went"], ["V nguyên mẫu","V-ing","(sai dạng)","V quá khứ"], 1, "<b>fancy + V-ing</b>"),
 (97, "Kate: “What is a stilt house usually made of?” – Tuan: “It is usually made of wood and ___.”", ["bamboo","glass","steel","plastic"], ["tre","kính","thép","nhựa"], 0, "nhà sàn làm bằng gỗ và <b>bamboo</b>"),
 (98, "Mai: “Are you sure street food is popular in many countries?” – Tom: “___ You can see it everywhere.”", ["Certainly.","Not at all.","Never mind.","I have no idea how."], ["Chắc chắn rồi.","Không hề.","Không sao đâu.","Mình không biết làm sao."], 0, "diễn tả sự chắc chắn: <b>Certainly.</b>"),
 (99, "Nick: “___ do the Thai people mainly live?” – Mai: “In the northwest of Viet Nam.”", ["Who","Where","When","What"], ["ai","ở đâu","khi nào","cái gì"], 1, "trả lời nơi chốn → <b>Where</b>"),
 (100, "Tom: “What do you enjoy doing in your free time?” – Mai: “I enjoy ___ DIY with my sister.”", ["to do","did","do","doing"], ["to V","V quá khứ","V nguyên mẫu","V-ing"], 3, "<b>enjoy + V-ing</b>"),
 (101, "Mai: “___ rice does your family grow every year?” – Nam: “Quite a lot.”", ["An","How many","How much","A few"], ["một","bao nhiêu (đếm được)","bao nhiêu (không đếm được)","một vài"], 2, "rice (không đếm được) → <b>How much</b>"),
 (102, "Nam: “I'm going to a family celebration tonight. What should I do when I meet the elderly?” – Lan: “___”", ["You should ignore them.","You can speak as loudly as possible.","You should greet them politely first.","You must leave immediately."], ["Bạn nên lờ họ đi.","Bạn có thể nói to hết cỡ.","Bạn nên chào họ lễ phép trước.","Bạn phải rời đi ngay."], 2, "lời khuyên phù hợp: <b>You should greet them politely first.</b>"),
 (103, "Mai: “I'm travelling to Sa Pa in winter. What should I take?” – Lan: “___”", ["You should leave your coat at home.","You should bring warm clothes.","You should wear sandals all day.","You should take a swimsuit."], ["Bạn nên để áo khoác ở nhà.","Bạn nên mang quần áo ấm.","Bạn nên đi dép cả ngày.","Bạn nên mang đồ bơi."], 1, "Sa Pa mùa đông lạnh → <b>bring warm clothes</b>"),
 (104, "Minh: “I'm visiting my friend's family during Tet. What should I remember?” – Lan: “___”", ["You should arrive after everyone leaves.","You should refuse all the food.","You should make a lot of noise.","You shouldn't say bad words or argue."], ["Bạn nên đến sau khi mọi người về.","Bạn nên từ chối hết đồ ăn.","Bạn nên làm ồn thật nhiều.","Bạn không nên nói lời xấu hay cãi nhau."], 3, "kiêng kị ngày Tết → <b>You shouldn't say bad words or argue.</b>"),
 (105, "Mai: “Would you like to visit a Tay village with us this summer?” – Kate: “___”", ["I'd love to. When are you going?","Yes, I do.","No, I'm not.","It's very kind."], ["Mình rất thích. Khi nào các bạn đi?","Vâng, mình có.","Không, mình không phải.","Thật là tốt bụng."], 0, "Would you like to …? → <b>I'd love to.</b>"),
 (106, "Nick: “What a beautiful costume!” – Mai: “___”", ["Yes, please.","You're right. It isn't.","Never mind.","Thank you. My grandmother made it for me."], ["Vâng, làm ơn.","Bạn đúng. Nó không đẹp.","Không sao đâu.","Cảm ơn. Bà mình may cho mình đấy."], 3, "đáp lời khen → <b>Thank you. …</b>"),
 (107, "Tom: “Could you tell me about the customs in your village?” – Hoa: “___”", ["Yes, I could.","It doesn't matter.","Sure. We always greet the elderly first.","No, I'm not."], ["Vâng, mình đã có thể.","Không thành vấn đề.","Chắc chắn rồi. Bọn mình luôn chào người lớn tuổi trước.","Không, mình không phải."], 2, "đồng ý + kể phong tục → <b>Sure. We always greet the elderly first.</b>"),
 (108, "Mark: “I think teenagers will use smart devices even more in the future.” – Lan: “___”", ["Good luck.","I agree with you.","Yes, please.","Thanks a lot."], ["Chúc may mắn.","Mình đồng ý với bạn.","Vâng, làm ơn.","Cảm ơn nhiều."], 1, "đáp lại ý kiến → <b>I agree with you.</b>"),
]

# ---------- PHẦN III. SIGNS ----------
# sign: (dòng chữ [(text, size_class)], icon)  icon: None | 'nofood' | 'shh' | 'nofield' | 'notouch' | 'nofeed'
SIGNS = [
 (1, ([("NOW STARTING","s"),("GUITAR CLASS","l"),("SIGN UP TODAY!","m")], None),
  ["Sign up for the guitar class.","Join the school music competition.","Buy a new guitar in the music room.","Practise the guitar with your friends."],
  ["Đăng ký lớp học guitar.","Tham gia cuộc thi âm nhạc của trường.","Mua đàn guitar mới ở phòng nhạc.","Tập guitar với bạn bè."], 0, "SIGN UP TODAY = hãy <b>đăng ký</b> ngay hôm nay"),
 (2, ([("WATERCOLOUR","l"),("PAINTING CLUB","l"),("Once a month: last Friday of each month","t")], None),
  ["There are two watercolour classes each month.","The watercolour class takes place once a month.","You can learn watercolour painting every weekend.","The watercolour class is held every Friday."],
  ["Mỗi tháng có hai buổi học màu nước.","Lớp màu nước diễn ra mỗi tháng một lần.","Bạn có thể học vẽ màu nước mỗi cuối tuần.","Lớp màu nước được tổ chức mỗi thứ Sáu."], 1, "<b>Once a month</b> = mỗi tháng một lần (chỉ thứ Sáu cuối tháng, không phải mọi thứ Sáu)"),
 (3, ([("CLUB MEETING","l"),("NO PHONES","l"),("Please switch them off","t")], None),
  ["Students may make phone calls during the meeting.","Students should use social media during the meeting.","Students should turn off their phones during the club meeting.","Students must bring phones to the club meeting."],
  ["HS được gọi điện trong buổi họp.","HS nên dùng mạng xã hội trong buổi họp.","HS nên tắt điện thoại trong buổi họp câu lạc bộ.","HS phải mang điện thoại tới buổi họp."], 2, "<b>switch off</b> = <b>turn off</b>: tắt"),
 (4, ([("SCHOOL CLUB","l"),("MEETING IN PROGRESS","m"),("PLEASE KEEP QUIET","m")], None),
  ["Students should leave the meeting immediately.","Students can make as much noise as they like.","Students must bring a musical instrument.","Students should be quiet while the meeting is taking place."],
  ["HS nên rời buổi họp ngay.","HS có thể làm ồn tùy thích.","HS phải mang theo nhạc cụ.","HS nên giữ yên lặng khi buổi họp đang diễn ra."], 3, "<b>in progress</b> = đang diễn ra · <b>keep quiet</b> = giữ yên lặng"),
 (5, ([("COMPUTER CLUB","s"),("NO FOOD","m"),("OR DRINKS","m")], "nofood"),
  ["Students may cook food during club meetings.","Students should bring snacks to the computer club.","Students must not eat or drink in the computer club.","Students can buy drinks in the computer club."],
  ["HS được nấu ăn trong buổi sinh hoạt.","HS nên mang đồ ăn vặt tới CLB máy tính.","HS không được ăn uống trong CLB máy tính.","HS có thể mua đồ uống ở CLB máy tính."], 2, "<b>NO</b> food or drinks = <b>must not</b> eat or drink"),
 (6, ([("CHESS CLUB","m"),("KEEP","l"),("SILENT","l")], "shh"),
  ["Students should keep quiet during the chess match.","Students must leave the chess club.","The chess match is online.","Students should speak loudly during the chess match."],
  ["HS nên giữ yên lặng trong trận cờ.","HS phải rời CLB cờ vua.","Trận cờ diễn ra trực tuyến.","HS nên nói to trong trận cờ."], 0, "keep <b>silent</b> = keep <b>quiet</b>"),
 (7, ([("ETHNIC CULTURE DAY","m"),("Costumes, food and music of ethnic groups","t"),("Friday, Oct 16 – School Hall","tb")], None),
  ["Discover traditional costumes and games on October 16.","Learn about ethnic costumes, food and music on October 16.","Learn about ethnic groups at the school library.","Enjoy traditional food and drinks in the school yard."],
  ["Khám phá trang phục và trò chơi truyền thống ngày 16/10.","Tìm hiểu trang phục, ẩm thực và âm nhạc các dân tộc ngày 16/10.","Tìm hiểu các dân tộc ở thư viện trường.","Thưởng thức đồ ăn thức uống truyền thống ở sân trường."], 1, "Biển ghi costumes, food and <b>music</b> · <b>School Hall</b> (A sai vì 'games', C sai 'library', D sai 'school yard')"),
 (8, ([("TRADITIONAL HOUSES","m"),("Stilt houses of the Tay, Thai and other ethnic groups","t"),("Sunday, Oct 25 – School Museum","tb")], None),
  ["Discover traditional houses at home on Sunday, October 25.","Learn about only Tay and Thai stilt houses.","Try traditional food at the School Museum.","Visit the School Museum on Sunday, October 25."],
  ["Khám phá nhà truyền thống tại nhà vào Chủ nhật 25/10.","Chỉ tìm hiểu nhà sàn của người Tày và Thái.","Thử đồ ăn truyền thống ở Bảo tàng trường.","Tham quan Bảo tàng trường vào Chủ nhật 25/10."], 3, "Sunday, Oct 25 – <b>School Museum</b> (B sai vì còn 'other ethnic groups')"),
 (9, ([("STILT HOUSE","l"),("PLEASE REMOVE","m"),("YOUR SHOES","m")], None),
  ["Visitors should wear traditional costumes.","Visitors should bring food offerings.","Visitors should close all the windows.","Visitors should take off their shoes."],
  ["Khách nên mặc trang phục truyền thống.","Khách nên mang lễ vật.","Khách nên đóng hết cửa sổ.","Khách nên cởi giày."], 3, "<b>remove</b> your shoes = <b>take off</b> your shoes"),
 (10, ([("COMMUNAL HOUSE","m"),("Visitors welcome","t"),("PLEASE DO NOT TOUCH","s"),("TRADITIONAL OBJECTS","s")], None),
  ["Visitors should take the traditional objects home.","Visitors may enter, but they should not touch traditional objects.","Visitors must bring traditional objects into the communal house.","Visitors are not allowed to enter the communal house."],
  ["Khách nên mang đồ vật truyền thống về nhà.","Khách được vào nhưng không nên chạm vào đồ vật truyền thống.","Khách phải mang đồ vật truyền thống vào nhà rông.","Khách không được vào nhà rông."], 1, "Visitors <b>welcome</b> (được vào) + do not touch (không chạm)"),
 (11, ([("TERRACED FIELDS","s"),("PLEASE","m"),("KEEP OFF","m")], "nofield"),
  ["Visitors should not enter or walk on the terraced fields.","Visitors may camp in the terraced fields.","Visitors should walk across the terraced fields.","Farmers must leave the terraced fields."],
  ["Khách không nên đi vào hoặc đi trên ruộng bậc thang.","Khách được cắm trại trên ruộng bậc thang.","Khách nên đi băng qua ruộng bậc thang.","Nông dân phải rời ruộng bậc thang."], 0, "<b>keep off</b> = không đi vào, tránh xa"),
 (12, ([("DO NOT","l"),("TOUCH","l"),("THE GONG","s")], "notouch"),
  ["Visitors may play the gong whenever they want.","Visitors should move the gong outside.","Visitors must not touch the gong.","Visitors should buy a gong."],
  ["Khách được đánh cồng bất cứ lúc nào.","Khách nên mang cồng ra ngoài.","Khách không được chạm vào cồng.","Khách nên mua một cái cồng."], 2, "DO NOT touch = <b>must not</b> touch"),
 (13, ([("DO NOT FEED","m"),("THE LIVESTOCK","m")], "nofeed"),
  ["Visitors should bring food for the farm animals.","Visitors may ride the buffaloes in the village.","Visitors must not give food to the farm animals.","Visitors should keep the livestock inside the stilt house."],
  ["Khách nên mang đồ ăn cho vật nuôi.","Khách được cưỡi trâu trong làng.","Khách không được cho vật nuôi ăn.","Khách nên giữ gia súc trong nhà sàn."], 2, "<b>feed</b> = give food to · <b>livestock</b> = farm animals"),
]

# ---------- PHẦN IV. CLOZE ----------
CLOZE = [
 ("A", "A Village Festival",
  "Every year, people in my village look forward to the festival at the [communal house]. In the morning, there is a special {1} on the river. After that, villagers {2} a traditional meal for the elderly and their guests. Each family brings a home-made dish, and everyone shares food together. One important [custom] is to {3} the [ancestors|ancestor] and show [respect] for older family members. Children often wear new clothes, {4} adults prepare special dishes and decorate the house. These activities help people stay close to one another. {5}, the festival is not only a time for fun but also a chance to strengthen family and community bonds. For this reason, many young people who live far away still try to {6} home for the festival. This is a way to [maintain] our village's [traditions|tradition].",
  [(1, ["website","pressure","workshop","boat race"], ["trang web","áp lực","hội thảo","cuộc đua thuyền"], 3, "on the river → <b>boat race</b>: đua thuyền"),
   (2, ["prepare","prepares","preparing","prepared"], ["V (chủ ngữ số nhiều)","V-s","V-ing","V-ed"], 0, "villagers (số nhiều), thì hiện tại đơn → <b>prepare</b>"),
   (3, ["browse","message","worship","upload"], ["lướt web","nhắn tin","thờ cúng","tải lên"], 2, "<b>worship</b> the ancestors: thờ cúng tổ tiên"),
   (4, ["therefore","while","because","otherwise"], ["vì vậy","trong khi","bởi vì","nếu không thì"], 1, "2 hành động song song → <b>while</b>"),
   (5, ["However","Therefore","Otherwise","Although"], ["Tuy nhiên","Vì vậy","Nếu không thì","Mặc dù"], 1, "câu trước nêu lý do → kết quả: <b>Therefore</b>"),
   (6, ["return","log on","upload","connect"], ["trở về","đăng nhập","tải lên","kết nối"], 0, "<b>return home</b>: về nhà")]),
 ("B", "The Spring Festival",
  "The spring festival is the biggest event of the year in my village. It takes place in the [communal house] yard. The festival begins with a traditional {1} to honour the village [ancestors|ancestor]. In the morning, {2} oldest villager leads the opening activities. After that, young people join folk games and dances, which bring everyone {3}. One important {4} is that visitors wait for the elders to start the meal. Families also prepare food [offerings|offering], {5} they share a meal with neighbours and guests. For us, the festival is a chance to {6} our [traditions|tradition] for younger [generations|generation]. That is why everyone is proud to take part in it each year.",
  [(1, ["pressure","lifestyle","harvest","ceremony"], ["áp lực","lối sống","vụ thu hoạch","nghi lễ"], 3, "a traditional <b>ceremony</b> to honour ancestors: nghi lễ"),
   (2, ["a","an","the","Ø"], ["một","một","(so sánh nhất)","không mạo từ"], 2, "<b>the</b> + so sánh nhất (the oldest)"),
   (3, ["slowly","alone","together","outside"], ["chậm","một mình","cùng nhau","bên ngoài"], 2, "bring everyone <b>together</b>: gắn kết mọi người"),
   (4, ["landscape","custom","hobby","website"], ["phong cảnh","phong tục","sở thích","trang web"], 1, "One important <b>custom</b> is that …"),
   (5, ["because","although","but","and"], ["bởi vì","mặc dù","nhưng","và"], 3, "nối 2 hành động bổ sung → <b>and</b>"),
   (6, ["maintain","avoid","upload","borrow"], ["duy trì, giữ gìn","tránh","tải lên","mượn"], 0, "<b>maintain</b> traditions: giữ gìn truyền thống")]),
 ("C", "Technology and Teenagers",
  "Modern technology is changing the way teenagers live and study. Many students now take part in {1} lessons from home. [Online learning] is [convenient] {2} students do not have to travel to school. However, it can be difficult to {3} when there are many [notifications|notification] on the screen. Technology also helps people keep in {4} with friends who live far away. In the future, I think more people {5} [smart devices|smart device] at home. If we use technology wisely, it {6} make our lives easier and more enjoyable. We should also spend time with our families and go outdoors.",
  [(1, ["outdoor","traditional","communal","online"], ["ngoài trời","truyền thống","thuộc cộng đồng","trực tuyến"], 3, "lessons from home → <b>online</b> lessons"),
   (2, ["or","because","but","although"], ["hoặc","bởi vì","nhưng","mặc dù"], 1, "nêu lý do → <b>because</b>"),
   (3, ["concentrated","concentrating","concentrate","concentration"], ["V-ed","V-ing","V nguyên mẫu","danh từ"], 2, "difficult <b>to + V</b> → concentrate"),
   (4, ["touch","hand","time","line"], ["(keep in touch) liên lạc","tay","thời gian","dòng"], 0, "<b>keep in touch</b> with: giữ liên lạc"),
   (5, ["are used","will use","used","use"], ["bị động","tương lai đơn","quá khứ","hiện tại đơn"], 1, "In the future, I think → <b>will use</b>"),
   (6, ["will","did","was","has"], ["sẽ","đã (trợ ĐT)","đã là","có"], 0, "ĐK loại 1: If + hiện tại đơn, it <b>will</b> + V")]),
 ("D", "My Free Time",
  "My name is Hoa, and I am in grade 8. In my free time, I enjoy doing many different activities. On weekdays, I usually {1} messages with my friends after finishing my homework. I am also {2} in [DIY], so I often make cards and small gifts for my family. At weekends, my best friend and I often {3} out at the park near my house. We love {4} badminton there. Sometimes my parents take me to my grandparents' house in the countryside, {5} I can fly kites and pick fruit in the [orchard]. I think [leisure] activities help me relax {6} forget about the stress of school. I always try to balance my study time and my free time.",
  [(1, ["change","charge","choose","exchange"], ["thay đổi","sạc, tính phí","chọn","trao đổi"], 3, "<b>exchange messages</b>: nhắn tin qua lại"),
   (2, ["interest","interests","interested","interesting"], ["sở thích (n/v)","V-s","quan tâm (người)","thú vị (vật)"], 2, "be <b>interested in</b>"),
   (3, ["take","put","look","hang"], ["lấy","đặt","nhìn","(hang out) đi chơi"], 3, "<b>hang out</b>: đi chơi"),
   (4, ["plays","to playing","playing","played"], ["V-s","(sai dạng)","V-ing","V-ed"], 2, "<b>love + V-ing</b>"),
   (5, ["when","where","which","who"], ["khi","nơi mà","cái mà","người mà"], 1, "thay cho nơi chốn (grandparents' house) → <b>where</b>"),
   (6, ["and","but","because","so"], ["và","nhưng","bởi vì","vì vậy"], 0, "relax <b>and</b> forget: 2 hành động song song")]),
 ("E", "A Summer in the Countryside",
  "Last summer, I spent two weeks in my uncle's village in Nam Dinh. Life there was quite different from life in the city. People got up early and worked very {1} in the fields. At [harvest] time, my uncle used a combine {2} to cut the rice. I helped my aunt {3} the ducks and chickens every morning. In the afternoon, I went to the river with the village children to catch fish. The villagers were very {4}, and they often invited me to their houses for meals. The air was fresher, and life moved more {5} than in the city. I enjoyed the trip {6} much that I want to go back there next summer. I will never forget those peaceful days.",
  [(1, ["hardly","harder","hardest","hard"], ["hầu như không","chăm hơn","chăm nhất","chăm chỉ (adv)"], 3, "worked very <b>hard</b> (hard vừa là adj vừa là adv; hardly = hầu như không)"),
   (2, ["harvested","harvester","harvest","harvesting"], ["V-ed","máy gặt","thu hoạch","V-ing"], 1, "<b>combine harvester</b>: máy gặt đập liên hợp"),
   (3, ["fed","feeds","feed","feeding"], ["V-ed","V-s","V nguyên mẫu","V-ing"], 2, "help sb <b>V</b> (nguyên mẫu) → feed"),
   (4, ["hospitable","hospital","hospitality","hospitably"], ["hiếu khách (adj)","bệnh viện","lòng hiếu khách (n)","(adv)"], 0, "be very + <b>adj</b> → hospitable"),
   (5, ["slowly","slow","slower","slowest"], ["chậm (adv)","chậm (adj)","chậm hơn","chậm nhất"], 0, "moved <b>more slowly</b> than: so sánh hơn trạng từ dài"),
   (6, ["very","so","such","too"], ["rất","quá… đến nỗi","quá… đến nỗi (+ N)","quá"], 1, "<b>so</b> much that: quá … đến nỗi")]),
]

# ---------- PHẦN V. READING (T/F + MCQ) ----------
# items: ('tf', n, q, a, ev, g) | ('mc', n, q, o, m, a, ev, g)
READ = [
 ("A", "Ethnic Groups of Viet Nam",
  "<span data-ev='a1'>Viet Nam has 54 [ethnic groups|ethnic group]. Among the [ethnic minorities|ethnic minority], the largest ones are the Tay, Thai, Muong, Hmong, Khmer and Nung, with more than one million people each.</span> <span data-ev='a2'>The smallest groups, such as the Brau, Ro Mam and O Du, have only a few hundred people each.</span> <span data-ev='a5'>Each group has its own culture, which is rich and special.</span> <span data-ev='a3'>In the past, the Muong, Hmong, Dao and Thai groups lived under the rule of local leaders.</span> <span data-ev='a6'>Some ethnic minorities were very good at farming. They grew rice in wet [paddy fields|paddy field] and built [irrigation systems|irrigation system].</span> Others went hunting, fishing and collecting food in the forests. <span data-ev='a4'>The beliefs and religions of the ethnic minority groups were also different from one another.</span>",
  [('tf',1,"The Tay, Thai, Muong, Hmong, Khmer and Nung are among the largest ethnic minorities.",True,'a1',"the largest ones are the Tay, Thai, Muong, Hmong, Khmer and Nung"),
   ('tf',2,"The Brau, Ro Mam and O Du have about one million people each.",False,'a2',"chỉ có <b>a few hundred people</b> (vài trăm người)"),
   ('tf',3,"In the past, the Muong, Hmong, Dao and Thai lived under the rule of local leaders.",True,'a3',"lived under the rule of local leaders"),
   ('tf',4,"All ethnic minority groups had the same beliefs and religions.",False,'a4',"were <b>different</b> from one another"),
   ('mc',5,"What is the passage mainly about?",["The social classes of the largest groups","Farming methods in the mountains","The religions of ethnic groups","The cultures and ways of life of ethnic minorities in Viet Nam"],["Các tầng lớp xã hội của nhóm lớn nhất","Cách làm nông ở vùng núi","Tôn giáo của các dân tộc","Văn hóa và lối sống của các dân tộc thiểu số ở Việt Nam"],3,'a5',"Bài nói chung về dân số, văn hóa, cách sống, tín ngưỡng → ý chính là D"),
   ('mc',6,"Which of the following is TRUE about ethnic minorities in Viet Nam?",["Their beliefs were the same as the Kinh's.","Some groups built irrigation systems.","All groups had the same customs.","Most groups lived only by hunting."],["Tín ngưỡng giống người Kinh.","Một số dân tộc xây hệ thống thủy lợi.","Mọi dân tộc có phong tục giống nhau.","Phần lớn chỉ sống bằng săn bắn."],1,'a6',"They grew rice … and <b>built irrigation systems</b>")]),
 ("B", "The Tay People",
  "<span data-ev='b1'>The Tay mainly live in the northern [mountainous] areas of Viet Nam.</span> <span data-ev='b2'>Many families traditionally live in [stilt houses|stilt house] made from wood and bamboo.</span> <span data-ev='b3'>The raised floor keeps the living space dry, and the area under the house can hold tools or animals.</span> People often grow rice, [raise] [livestock] and make [handicrafts|handicraft]. At community events, they enjoy folk songs and traditional games. <span data-ev='b4'>Today, some homes use modern materials and young people use smartphones, but families still teach children local [customs|custom].</span> Visitors should respect local rules and follow the host's instructions.",
  [('tf',1,"The Tay mainly live in northern mountainous areas.",True,'b1',"mainly live in the northern mountainous areas"),
   ('tf',2,"Traditional Tay stilt houses are made only of concrete.",False,'b2',"made from <b>wood and bamboo</b>"),
   ('tf',3,"The space under a stilt house can hold tools or animals.",True,'b3',"the area under the house can hold tools or animals"),
   ('tf',4,"Tay families have stopped teaching children local customs.",False,'b4',"families <b>still teach</b> children local customs"),
   ('mc',5,"What is the passage mainly about?",["A mountain sports event","Building city houses","Tay homes and lifestyle","Smartphone rules"],["Sự kiện thể thao vùng núi","Xây nhà thành phố","Nhà ở và lối sống của người Tày","Quy tắc dùng điện thoại"],2,'b2',"Bài nói về nơi sống, nhà sàn, công việc, sinh hoạt của người Tày"),
   ('mc',6,"What can be inferred from the passage?",["Modern and traditional life can exist together.","All Tay families live in cities.","Traditions have disappeared.","Visitors cannot enter Tay villages."],["Cuộc sống hiện đại và truyền thống có thể song hành.","Mọi gia đình Tày sống ở thành phố.","Truyền thống đã biến mất.","Khách không được vào bản Tày."],0,'b4',"dùng vật liệu hiện đại, smartphone <b>but</b> vẫn dạy phong tục → song hành")]),
 ("C", "The Jrai People",
  "<span data-ev='c1'>The Jrai are one of the [ethnic groups|ethnic group] living mainly in the Central [Highlands|highlands] of Viet Nam, especially in Gia Lai.</span> <span data-ev='c2'>Many Jrai people grow crops and industrial trees, and some families [raise] buffaloes and cattle.</span> <span data-ev='c3'>Their traditional culture is rich in [folk dances|folk dance], songs, games and musical instruments.</span> At community events, people may wear traditional clothes and perform dances together. <span data-ev='c4'>Today, modern life is changing some daily activities, but many families still value their [customs|custom] and pass them on to younger people.</span> Visitors can learn a lot by listening to local people and respecting community traditions.",
  [('tf',1,"The Jrai mainly live in the Central Highlands of Viet Nam.",True,'c1',"living mainly in the Central Highlands"),
   ('tf',2,"Jrai people never grow crops or raise animals.",False,'c2',"Many Jrai people <b>grow crops</b> … <b>raise buffaloes and cattle</b>"),
   ('tf',3,"Folk dances and musical instruments are part of Jrai traditional culture.",True,'c3',"rich in folk dances, songs, games and musical instruments"),
   ('tf',4,"Jrai families have completely stopped passing customs to younger people.",False,'c4',"many families <b>still</b> … pass them on to younger people"),
   ('mc',5,"What is the passage mainly about?",["How to use social media at school","A city shopping centre","Online learning rules","The Jrai people and their life and culture"],["Cách dùng mạng xã hội ở trường","Một trung tâm mua sắm","Quy tắc học trực tuyến","Người Jrai, cuộc sống và văn hóa của họ"],3,'c1',"Cả bài nói về người Jrai"),
   ('mc',6,"What can be inferred from the passage?",["Visitors should avoid community events.","Jrai traditions have disappeared completely.","Modern life and traditional culture can exist together.","All Jrai people live in large cities."],["Khách nên tránh các sự kiện cộng đồng.","Truyền thống Jrai đã mất hết.","Cuộc sống hiện đại và văn hóa truyền thống có thể song hành.","Mọi người Jrai sống ở thành phố lớn."],2,'c4',"modern life is changing … <b>but</b> families still value their customs")]),
 ("D", "Customs at Family Meals",
  "In Viet Nam, family meals are an important part of daily life, and there are some [customs|custom] that children learn from a young age. <span data-ev='d1'>First, before eating, the younger members of the family must invite the older ones to start the meal.</span> For example, a child may say, “Grandpa, Grandma, please have your meal.” <span data-ev='d2'>Second, people usually share all the dishes in the middle of the table, and each person has their own bowl of rice.</span> It is not polite to choose the best pieces of food for yourself. <span data-ev='d3'>Instead, people often put food into the bowls of the elderly to show their [respect].</span> <span data-ev='d5'>Third, the person sitting nearest to the rice pot usually serves rice to the others.</span> <span data-ev='d4'>Finally, people should not leave the table before the others have finished.</span> These customs help family members feel close to one another, and they are [passed down|pass down] from [generation] to generation.",
  [('tf',1,"Younger members invite the older ones to start the meal.",True,'d1',"the younger members … must invite the older ones to start the meal"),
   ('tf',2,"Each person has their own plate of different dishes.",False,'d2',"<b>share all the dishes</b>; mỗi người chỉ có bát cơm riêng"),
   ('tf',3,"People often put food into the bowls of the elderly to show respect.",True,'d3',"put food into the bowls of the elderly to show their respect"),
   ('tf',4,"It is polite to leave the table as soon as you finish eating.",False,'d4',"should <b>not</b> leave the table before the others have finished"),
   ('mc',5,"Who usually serves rice to the others?",["The guest","The person sitting nearest to the rice pot","The youngest child","The oldest person"],["Khách","Người ngồi gần nồi cơm nhất","Đứa trẻ nhỏ nhất","Người lớn tuổi nhất"],1,'d5',"the person sitting nearest to the rice pot usually serves rice"),
   ('mc',6,"What is the passage mainly about?",["Customs at Vietnamese family meals","How to cook rice","Differences between Vietnamese and Western meals","Why Vietnamese people eat rice"],["Phong tục trong bữa cơm gia đình Việt","Cách nấu cơm","Khác biệt giữa bữa ăn Việt và phương Tây","Vì sao người Việt ăn cơm"],0,'d1',"First, Second, Third, Finally: các phong tục trong bữa cơm")]),
 ("E", "Mai and Social Media",
  "<span data-ev='e1'>Mai is a grade 8 student in Hai Phong. Like many teenagers, she uses social media every day. She says it helps her [keep in touch] with her friends and learn about things she is interested in.</span> <span data-ev='e2'>However, last year Mai spent too much time online. She often stayed up late chatting with her friends, so she felt tired at school and could not [concentrate] in class.</span> <span data-ev='e3'>Her marks went down, and she felt stressed.</span> Her parents and her form teacher talked to her about the problem, and Mai decided to make some changes. <span data-ev='e5'>Now she turns off [notifications|notification] when she studies, and she does not use her phone after 10 p.m.</span> She has also joined the school basketball club, where she has made many new friends. Mai feels much healthier and happier now. <span data-ev='e4'>She thinks that social media is useful, but teenagers should use it wisely.</span>",
  [('tf',1,"Mai uses social media to keep in touch with her friends.",True,'e1',"it helps her keep in touch with her friends"),
   ('tf',2,"Last year, Mai went to bed early every night.",False,'e2',"She often <b>stayed up late</b> chatting"),
   ('tf',3,"Mai's marks went down because she could not concentrate in class.",True,'e2',"could not concentrate in class. Her marks went down"),
   ('tf',4,"Mai has stopped using social media completely.",False,'e4',"she thinks social media is useful → vẫn dùng, chỉ dùng hợp lý"),
   ('mc',5,"What does Mai do now when she studies?",["She plays basketball.","She watches videos online.","She turns off notifications.","She chats with her friends."],["Chơi bóng rổ.","Xem video trên mạng.","Tắt thông báo.","Trò chuyện với bạn."],2,'e5',"Now she <b>turns off notifications</b> when she studies"),
   ('mc',6,"The word “wisely” in the last sentence is closest in meaning to ___.",["sensibly","quickly","rarely","secretly"],["một cách hợp lý, khôn ngoan","nhanh chóng","hiếm khi","bí mật"],0,'e4',"wisely = <b>sensibly</b>: một cách khôn ngoan, hợp lý")]),
 ("F", "Street Food in Viet Nam",
  "Street food is a popular part of the [lifestyle] in many Asian countries, and Viet Nam is no exception. <span data-ev='f1'>In Vietnamese cities, you can find food stalls on almost every street.</span> People often sit on small plastic stools to enjoy bowls of pho, bun cha or banh mi. <span data-ev='f2'>Street food is cheap, tasty and quick, so it suits busy workers and students.</span> It is also a great way for tourists to experience local culture. <span data-ev='f3'>However, some people worry about food hygiene because some stalls are not very clean.</span> <span data-ev='f4'>To stay healthy, people should choose stalls that look clean and busy, because busy stalls usually serve fresh food.</span> <span data-ev='f6'>In recent years, many cities have organised street food festivals to introduce local dishes to visitors.</span> Street food will probably [remain] an important part of Vietnamese lifestyle for many years to come.",
  [('tf',1,"Food stalls can be found on almost every street in Vietnamese cities.",True,'f1',"you can find food stalls on almost every street"),
   ('tf',2,"Street food is expensive but tasty.",False,'f2',"Street food is <b>cheap</b>, tasty and quick"),
   ('tf',3,"Some people are worried about food hygiene.",True,'f3',"some people worry about food hygiene"),
   ('tf',4,"Busy stalls usually serve old food.",False,'f4',"busy stalls usually serve <b>fresh</b> food"),
   ('mc',5,"Why does street food suit busy workers and students?",["It is always very clean.","It is served in big restaurants.","It is only sold at festivals.","It is cheap, tasty and quick."],["Luôn rất sạch.","Được phục vụ ở nhà hàng lớn.","Chỉ bán ở lễ hội.","Rẻ, ngon và nhanh."],3,'f2',"cheap, tasty and quick, <b>so</b> it suits busy workers"),
   ('mc',6,"According to the passage, what have many cities done in recent years?",["They have built many new restaurants.","They have organised street food festivals.","They have closed all food stalls.","They have banned plastic stools."],["Xây nhiều nhà hàng mới.","Tổ chức lễ hội ẩm thực đường phố.","Đóng cửa mọi quầy ăn.","Cấm ghế nhựa."],1,'f6',"many cities have organised street food festivals")]),
]

# ---------- PHẦN VI. WORD FORM ----------
# (n, câu có ___, từ gợi ý, [đáp án], giải thích)
VERBF = [
 (1,"My sister adores ___ cakes at weekends.","bake",["baking"],"<b>adore + V-ing</b>"),
 (2,"Do you fancy ___ to the craft village with us on Sunday?","go",["going"],"<b>fancy + V-ing</b>"),
 (3,"My father detests ___ in traffic jams.","wait",["waiting"],"<b>detest + V-ing</b>"),
 (4,"Nick doesn't mind ___ his mum with the housework.","help",["helping"],"<b>don't mind + V-ing</b>"),
 (5,"If it ___ tomorrow, we will stay at home and watch films.","rain",["rains"],"ĐK loại 1: If + hiện tại đơn (it → rain<b>s</b>)"),
 (6,"If you ___, you will miss the school bus.","not hurry",["don't hurry","do not hurry"],"ĐK loại 1: If you <b>don't + V</b>"),
 (7,"I think robots ___ most of the housework in the future.","do",["will do"],"I think … in the future → <b>will + V</b>"),
 (8,"I think teenagers ___ even more time online in ten years.","spend",["will spend"],"in ten years → <b>will + V</b>"),
 (9,"Look! The children ___ around the bonfire.","dance",["are dancing"],"Look! → hiện tại tiếp diễn <b>are + V-ing</b>"),
 (10,"Last year, my family ___ a Hmong village in Ha Giang.","visit",["visited"],"Last year → quá khứ đơn <b>V-ed</b>"),
 (11,"The Tay ___ mainly in the northern mountainous areas.","live",["live"],"sự thật hiển nhiên → hiện tại đơn; The Tay (số nhiều) → <b>live</b>"),
 (12,"___ the Ede ___ in long houses?","live",["Do … live","Do live","Do, live"],"câu hỏi hiện tại đơn: <b>Do</b> + S (số nhiều) + <b>V</b>?"),
 (13,"My grandparents ___ smartphones when they were young.","not use",["didn't use","did not use"],"when they were young → quá khứ phủ định <b>didn't + V</b>"),
 (14,"If we ___ our traditions, the next generations will know more about our culture.","keep",["keep"],"ĐK loại 1: If we + <b>V</b> (hiện tại đơn)"),
]
WORDF = [
 (15,"Social media has changed the way teenagers ___ with their friends.","communication",["communicate"],"teenagers (chủ ngữ) + <b>V</b> → communicate"),
 (16,"Many ___ groups live in the mountains of northern Viet Nam.","minor",["minority"],"<b>minority groups</b>: các nhóm thiểu số (N + N)"),
 (17,"The Tay are famous for their ___ stilt houses.","tradition",["traditional"],"<b>adj</b> + N → traditional"),
 (18,"The village is famous for its ___ costumes and folk dances.","colour",["colourful","colorful"],"<b>adj</b> + N → colourful"),
 (19,"Gong music is an important part of the ___ life of some ethnic groups.","culture",["cultural"],"<b>adj</b> + N (life) → cultural"),
 (20,"The north of Viet Nam is very ___ and has many terraced fields.","mountain",["mountainous"],"very + <b>adj</b> → mountainous"),
 (21,"Many teenagers are too ___ on their smartphones.","depend",["dependent"],"be <b>dependent on</b>: phụ thuộc vào"),
 (22,"Students' ___ in school clubs can help them make new friends.","participate",["participation"],"sở hữu cách + <b>N</b> → participation"),
 (23,"The school is organising a chess ___ for club members.","compete",["competition"],"a chess + <b>N</b> → competition (cuộc thi)"),
 (24,"School clubs help teenagers build new ___.","friend",["friendships","friendship"],"new + <b>N</b> → friendships (tình bạn)"),
 (25,"Parents sometimes have high ___ for their children.","expect",["expectations","expectation"],"high + <b>N</b> → expectations"),
 (26,"School clubs offer many useful ___ for teenagers.","active",["activities"],"many useful + <b>N số nhiều</b> → activities"),
 (27,"Visitors often ___ local people for their skills in making traditional handicrafts.","admiration",["admire"],"Visitors often + <b>V</b> → admire"),
 (28,"Many young people ___ in traditional games during local festivals.","competition",["compete"],"S + <b>V</b> → compete in: thi đấu"),
 (29,"The ___ of Tet usually lasts for several days.","celebrate",["celebration"],"The + <b>N</b> + of → celebration"),
 (30,"My father ___ his birthday with a big family dinner every year.","celebration",["celebrates"],"every year, he → hiện tại đơn <b>celebrates</b>"),
 (31,"Families often ___ their houses with flowers before Tet.","decoration",["decorate"],"Families often + <b>V</b> → decorate"),
 (32,"She arranged the furniture ___ to make her room more welcoming.","attract",["attractively"],"bổ nghĩa cho động từ arranged → <b>adv</b>"),
 (33,"Teenagers can express their personality by dressing ___.","fashion",["fashionably"],"dressing + <b>adv</b> → fashionably"),
 (34,"People in different countries may greet one another ___.","different",["differently"],"greet + <b>adv</b> → differently"),
 (35,"Online classes allow students to study more ___ at home.","flexible",["flexibly"],"study more + <b>adv</b> → flexibly"),
 (36,"Technology helps us communicate more ___.","easy",["easily"],"communicate more + <b>adv</b> → easily"),
 (37,"Students can study more ___ at home.","comfortable",["comfortably"],"study more + <b>adv</b> → comfortably"),
 (38,"Many young people are interested in learning about their ___ heritage.","culture",["cultural"],"<b>adj</b> + N (heritage) → cultural"),
 (39,"The festival was very ___. Everyone had a great time.","enjoy",["enjoyable"],"very + <b>adj</b> → enjoyable"),
 (40,"Online learning gives students more ___ to choose when to study.","free",["freedom"],"more + <b>N</b> → freedom"),
 (41,"It is ___ to wear shorts when visiting a pagoda.","polite",["impolite"],"mặc quần short đi chùa là <b>không</b> lịch sự → impolite"),
]

# ---------- PHẦN VII. DICTIONARY ENTRIES ----------
DICT = [
 ("leisure","noun","/ˈleʒə(r)/","the time when you are not working or studying and can relax and do things you enjoy",
  ["<b>Leisure activities</b> such as cycling or gardening help reduce stress.","Most people only have a little <b>leisure time</b> during the week.","The new centre offers excellent <b>leisure facilities</b>."],
  [(1,"The local government is building new ___ like swimming pools and parks.",["leisure facilities"],"swimming pools and parks = cơ sở vật chất giải trí"),
   (2,"Playing sports and collecting stamps are healthy ___ that help teenagers relax after school.",["leisure activities"],"playing sports, collecting stamps = hoạt động giải trí")]),
 ("picturesque","adjective","/ˌpɪktʃəˈresk/","(of a place, building, scene, etc.) pretty, especially in a way that looks old-fashioned",
  ["Cat Cat is a <b>picturesque village</b> in Sa Pa.","They stayed in a <b>picturesque cottage</b> by the lake.","The hotel is in a <b>picturesque setting</b>."],
  [(3,"Cat Cat is a ___ where Hmong people live in wooden houses.",["picturesque village"],"nơi người Hmong sinh sống → village"),
   (4,"My grandparents live in a small ___ with a flower garden in front of it.",["picturesque cottage"],"ngôi nhà nhỏ có vườn hoa → cottage")]),
 ("pressure","noun","/ˈpreʃə(r)/","the feeling of worry or stress caused by a difficult situation or too many things to do",
  ["Teenagers may find it difficult to resist <b>peer pressure</b>.","Many teenagers feel <b>under pressure</b> when they have too many tests.","Parents should not <b>put pressure on</b> their children to get high marks."],
  [(5,"Lan's parents never ___ her to get top marks; they just want her to be happy.",["put pressure on"],"put pressure on sb to do sth: gây áp lực cho ai"),
   (6,"Minh has three tests this week, so he is ___.",["under pressure"],"be under pressure: chịu áp lực")]),
 ("costume","noun","/ˈkɒstjuːm/","the clothes worn by people from a particular place or during a particular period; the clothes worn by actors",
  ["She wore a <b>traditional costume</b> of bright pink silk.","The film won a prize for its <b>costume design</b>.","The actors were still <b>in costume</b> and make-up."],
  [(7,"Nam loves making clothes for actors, so he wants to study ___.",["costume design"],"thiết kế trang phục"),
   (8,"After the show, the actors stayed ___ to take photos with the audience.",["in costume"],"in costume: vẫn mặc trang phục diễn")]),
 ("ethnic","adjective","/ˈeθnɪk/","relating to or belonging to a group of people that share a cultural tradition",
  ["People from different <b>ethnic groups</b> live in this area.","The Hmong are an <b>ethnic minority</b> in Viet Nam.","The students come from different <b>ethnic backgrounds</b>."],
  [(9,"Viet Nam has 54 ___, such as the Kinh, the Tay and the Hmong.",["ethnic groups"],"54 dân tộc → ethnic groups"),
   (10,"With about two million people, the Tay are the largest ___ in Viet Nam.",["ethnic minority"],"the largest ethnic minority: dân tộc thiểu số đông nhất")]),
 ("custom","noun","/ˈkʌstəm/","an accepted way of behaving or of doing things in a society or a community",
  ["Greeting the elderly first is <b>a local custom</b>.","They still <b>follow the custom</b> of wearing traditional clothes at festivals.","<b>According to custom</b>, the eldest son looks after his parents."],
  [(11,"When you visit a Hmong family, you should ___ and take off your shoes.",["follow the custom","follow the local custom"],"follow the custom: làm theo phong tục"),
   (12,"___, Vietnamese children receive lucky money from adults at Tet.",["According to custom"],"According to custom: theo phong tục")]),
 ("generation","noun","/ˌdʒenəˈreɪʃn/","all the people who were born at about the same time",
  ["<b>The older generation</b> tends to have more traditional views.","Social media is very popular with <b>the younger generation</b>.","These stories were passed down <b>from generation to generation</b>."],
  [(13,"Young people use smartphones all day, but my grandparents belong to ___ and prefer reading newspapers.",["the older generation"],"ông bà → thế hệ lớn tuổi"),
   (14,"Folk games like tug of war are becoming less popular with ___, who prefer computer games.",["the younger generation"],"thích game máy tính → thế hệ trẻ")]),
 ("lifestyle","noun","/ˈlaɪfstaɪl/","the way a person or group lives",
  ["Students should adopt a <b>healthy lifestyle</b> to stay fit.","The new job meant a big <b>change in lifestyle</b>.","They enjoy a very <b>comfortable lifestyle</b>."],
  [(15,"To have a very ___, you should eat well and do exercise every day.",["healthy lifestyle"],"ăn uống tốt, tập thể dục → lối sống lành mạnh"),
   (16,"My uncle earns a lot of money, so his family has a very ___.",["comfortable lifestyle"],"kiếm nhiều tiền → lối sống sung túc, thoải mái")]),
]

# ---------- PHẦN VIII. REWRITE ----------
# (n, câu gốc, phần đầu cho sẵn, [đáp án đầy đủ – cú pháp [x]/{a|b}], giải thích)
REWRITE = [
 (1,"Lan likes messaging her friends in her free time.","Lan is interested in",["Lan is interested in messaging her friends in her free time."],"like + V-ing = <b>be interested in + V-ing</b>"),
 (2,"Turn off your phone, or you will disturb the meeting.","If you",["If you don't turn off your phone, you will disturb the meeting.","If you do not turn off your phone, you will disturb the meeting."],"Mệnh lệnh + or … = <b>If you don't</b> + V, … will …"),
 (3,"Eat a healthy breakfast, or you will feel tired at school.","If you don't",["If you don't eat a healthy breakfast, you will feel tired at school."],"Mệnh lệnh + or … = <b>If you don't</b> + V, … will …"),
 (4,"My brother likes playing chess.","My brother is fond",["My brother is fond of playing chess."],"<b>be fond of + V-ing</b>"),
 (5,"I don't like getting up early at weekends.","I dislike",["I dislike getting up early at weekends."],"don't like = <b>dislike + V-ing</b>"),
 (6,"Phong hates doing housework.","Phong detests",["Phong detests doing housework."],"hate = <b>detest + V-ing</b>"),
 (7,"Nam runs faster than Minh.","Minh runs",["Minh runs {more slowly|slower} than Nam [does].","Minh doesn't run as fast as Nam [does]."],"đảo chủ ngữ → nghĩa ngược: faster ↔ <b>more slowly</b>"),
 (8,"My sister doesn't cook as well as my mother.","My mother cooks",["My mother cooks better than my sister [does]."],"not as well as ↔ <b>better than</b>"),
 (9,"Because it rained heavily, we stayed at home.","It rained heavily,",["It rained heavily, so we stayed at home.","It rained heavily; therefore, we stayed at home."],"Because (nguyên nhân) → <b>so</b> (kết quả)"),
 (10,"You should study hard, or you will fail the test.","You should study hard;",["You should study hard; otherwise, you will fail the test.","You should study hard; otherwise you will fail the test."],"or = <b>; otherwise,</b>"),
 (11,"The test was difficult. However, I passed it.","Although",["Although the test was difficult, I passed it."],"However ↔ <b>Although</b> + S + V, S + V"),
 (12,"There are 54 ethnic groups in Viet Nam.","Viet Nam has",["Viet Nam has 54 ethnic groups."],"There are … in X = <b>X has</b> …"),
 (13,"How much does this costume cost?","What is",["What is the price of this costume?"],"How much does … cost? = <b>What is the price of</b> …?"),
 (14,"Studying online is convenient for many students.","It is convenient",["It is convenient for many students to study online."],"V-ing … is adj = <b>It is adj (for sb) to V</b>"),
 (15,"Spending time with our families is important.","It is important",["It is important to spend time with our families."],"V-ing … is adj = <b>It is adj to V</b>"),
 (16,"Our village has a custom of greeting the elderly first.","It is a custom",["It is a custom in our village to greet the elderly first.","It is a custom of our village to greet the elderly first."],"have a custom of V-ing = <b>It is a custom (in …) to V</b>"),
 (17,"My brother enjoys playing computer games.","My brother is keen",["My brother is keen on playing computer games."],"<b>be keen on + V-ing</b>"),
 (18,"I find waiting for the bus boring.","I don't like",["I don't like waiting for the bus.","I don't like to wait for the bus."],"find V-ing boring = <b>don't like + V-ing</b>"),
 (19,"Lan sings better than her brother.","Her brother doesn't",["Her brother doesn't sing as well as Lan [does]."],"better than ↔ <b>not as well as</b>"),
 (20,"People in the countryside work harder than people in the city.","People in the city don't",["People in the city don't work as hard as people in the countryside [do]."],"harder than ↔ <b>not as hard as</b>"),
 (21,"My friends live in Hai Phong.","Where",["Where do your friends live?"],"hỏi nơi chốn: <b>Where do</b> + S + V? (My → your)"),
 (22,"I usually get up at six o'clock.","What time",["What time do you usually get up?"],"hỏi giờ: <b>What time do</b> you … ?"),
 (23,"She goes to the library twice a week.","How often",["How often does she go to the library?"],"hỏi tần suất: <b>How often does</b> she + V?"),
 (24,"They visited the Temple of Literature yesterday.","When",["When did they visit the Temple of Literature?"],"quá khứ: <b>When did</b> + S + V?"),
 (25,"He learns English because he wants to study abroad.","Why",["Why does he learn English?"],"hỏi lý do: <b>Why does</b> he + V?"),
 (26,"My favourite hobby is collecting stamps.","What",["What is your favourite hobby?"],"<b>What is your</b> favourite hobby?"),
 (27,"There are forty students in my class.","How many",["How many students are there in your class?"],"<b>How many</b> + N số nhiều + <b>are there</b> …?"),
 (28,"It took her two hours to do her housework yesterday.","How long",["How long did it take her to do her housework yesterday?"],"<b>How long did it take</b> sb to V?"),
]

# ---------- TÓM TẮT (chỉ dùng trong PDF) ----------
def _v(s):  # "word|type|ipa|nghĩa; ..."
    return [tuple(x.strip() for x in r.split('|')) for r in s.strip().split('\n') if r.strip()]
SUM_VOC = [
 ("REVIEW: UNITS 1–3 · Key vocabulary", _v("""
adore|v|/əˈdɔː(r)/|rất thích, mê
detest|v|/dɪˈtest/|ghét cay ghét đắng
fancy|v|/ˈfænsi/|thích, muốn
DIY (do-it-yourself)|n|/ˌdiː aɪ ˈwaɪ/|tự làm, tự sửa
hang out|phr.v|/hæŋ ˈaʊt/|đi chơi (với bạn bè)
leisure|n|/ˈleʒə(r)/|thời gian rảnh rỗi
combine harvester|n.phr|/ˌkɒmbaɪn ˈhɑːvɪstə(r)/|máy gặt đập liên hợp
harvest|v, n|/ˈhɑːvɪst/|thu hoạch; vụ thu hoạch
herd|v|/hɜːd/|chăn (gia súc)
hospitable|adj|/hɒˈspɪtəbl/|hiếu khách
orchard|n|/ˈɔːtʃəd/|vườn cây ăn quả
paddy field|n.phr|/ˈpædi fiːld/|cánh đồng lúa
account|n|/əˈkaʊnt/|tài khoản
bully|v, n|/ˈbʊli/|bắt nạt; kẻ bắt nạt
concentrate|v|/ˈkɒnsntreɪt/|tập trung
forum|n|/ˈfɔːrəm/|diễn đàn
notification|n|/ˌnəʊtɪfɪˈkeɪʃn/|thông báo
pressure|n|/ˈpreʃə(r)/|áp lực""")),
 ("UNIT 4: ETHNIC GROUPS OF VIET NAM · Vocabulary", _v("""
communal house|n.phr|/kəˈmjuːnl haʊs/|nhà rông, đình làng
costume|n|/ˈkɒstjuːm/|trang phục
cultural|adj|/ˈkʌltʃərəl/|thuộc về văn hóa
ethnic group|n.phr|/ˈeθnɪk ɡruːp/|dân tộc
ethnic minority|n.phr|/ˈeθnɪk maɪˈnɒrəti/|dân tộc thiểu số
folk dance|n.phr|/ˈfəʊk dɑːns/|điệu múa dân gian
gong|n|/ɡɒŋ/|cái cồng, chiêng
handicraft|n|/ˈhændikrɑːft/|đồ thủ công
highlands|n|/ˈhaɪləndz/|vùng cao nguyên
livestock|n|/ˈlaɪvstɒk/|vật nuôi, gia súc
mountainous|adj|/ˈmaʊntənəs/|có nhiều núi
raise|v|/reɪz/|nuôi (gia súc)
stilt house|n.phr|/ˈstɪlt haʊs/|nhà sàn
terraced field|n.phr|/ˈterəst fiːld/|ruộng bậc thang
weave|v|/wiːv/|dệt, đan
feature|n|/ˈfiːtʃə(r)/|nét đặc trưng
population|n|/ˌpɒpjuˈleɪʃn/|dân số
unique|adj|/juˈniːk/|độc đáo, duy nhất
waterwheel|n|/ˈwɔːtəwiːl/|cối xay nước""")),
 ("UNIT 5: OUR CUSTOMS AND TRADITIONS · Vocabulary", _v("""
altar|n|/ˈɔːltə(r)/|bàn thờ
ancestor|n|/ˈænsestə(r)/|tổ tiên
ceremony|n|/ˈserəməni/|nghi lễ, buổi lễ
custom|n|/ˈkʌstəm/|phong tục
family reunion|n.phr|/ˈfæməli riːˈjuːniən/|sum họp gia đình
generation|n|/ˌdʒenəˈreɪʃn/|thế hệ
greet|v|/ɡriːt/|chào hỏi
lantern|n|/ˈlæntən/|đèn lồng
maintain|v|/meɪnˈteɪn/|duy trì, giữ gìn
offering|n|/ˈɒfərɪŋ/|lễ vật
pass down|phr.v|/pɑːs ˈdaʊn/|truyền lại
respect|n, v|/rɪˈspekt/|sự tôn trọng; tôn trọng
tradition|n|/trəˈdɪʃn/|truyền thống
worship|v|/ˈwɜːʃɪp/|thờ cúng
crowd|n|/kraʊd/|đám đông
Mid-Autumn Festival|n.phr|/mɪd ˈɔːtəm ˈfestɪvl/|Tết Trung thu
reunite|v|/ˌriːjuˈnaɪt/|đoàn tụ
spiritual|adj|/ˈspɪrɪtʃuəl/|thuộc về tinh thần, tâm linh""")),
 ("UNIT 6: LIFESTYLES · Vocabulary", _v("""
convenient|adj|/kənˈviːniənt/|thuận tiện
flexible|adj|/ˈfleksəbl/|linh hoạt
freedom|n|/ˈfriːdəm/|sự tự do
habit|n|/ˈhæbɪt/|thói quen
interaction|n|/ˌɪntərˈækʃn/|sự tương tác
keep in touch|v.phr|/kiːp ɪn ˈtʌtʃ/|giữ liên lạc
lifestyle|n|/ˈlaɪfstaɪl/|lối sống
native|adj|/ˈneɪtɪv/|bản xứ, bản địa
online learning|n.phr|/ˌɒnlaɪn ˈlɜːnɪŋ/|học trực tuyến
smart device|n.phr|/smɑːt dɪˈvaɪs/|thiết bị thông minh
street food|n.phr|/ˈstriːt fuːd/|đồ ăn đường phố
tribal dance|n.phr|/ˈtraɪbl dɑːns/|điệu nhảy của bộ lạc
communicate|v|/kəˈmjuːnɪkeɪt/|giao tiếp
eco-friendly|adj|/ˌiːkəʊ ˈfrendli/|thân thiện với môi trường
remain|v|/rɪˈmeɪn/|vẫn, duy trì
workplace|n|/ˈwɜːkpleɪs/|nơi làm việc""")),
]
# Bảng ngữ pháp: (tiêu đề, [tên cột], [[ô…]])
SUM_GRAM = [
 ("Review Units 1–3 · Grammar", ["Grammar","Form / Use","Example"], [
  ["Verbs of liking + V-ing (Unit 1)","like, love, enjoy, adore, fancy, prefer, dislike, hate, detest, don't mind + <b>V-ing</b> (like / love / hate / prefer + to V cũng được)","I <b>enjoy making</b> cards.<br>My dad <b>detests cleaning</b> the car."],
  ["be interested in / be fond of / be keen on + V-ing","Diễn tả sở thích","Nam <b>is interested in learning</b> about history."],
  ["Comparative adverbs (Unit 2)","Ngắn: adv-er + than (fast → faster, hard → harder)<br>Dài: more + adv + than (more slowly)<br>Bất quy tắc: well → better, badly → worse","Tom speaks English <b>more fluently than</b> his sister."],
  ["Simple / compound sentences (Unit 3)","S + V, and / but / or / so + S + V<br>S + V; however, / therefore, / otherwise, + S + V","Hurry up; <b>otherwise</b>, you will miss the bus."]]),
 ("Review Units 1–3 · Pronunciation", ["Point","Rule","Examples"], [
  ["/k/ and /ɡ/","/k/: c, k, ck, ch (school); x = /ks/ (extra)<br>/ɡ/: g, gu, gh; x = /ɡz/ (exam)<br>Lưu ý: c trước e, i, y → /s/ (centre, rice); g trước e, i, y thường → /dʒ/ (gym, ginger)","costume, culture, kitchen, folk<br>gong, guest, guitar, game"],
  ["Ending -s / -es","/s/ sau /p/, /t/, /k/, /f/, /θ/<br>/ɪz/ sau /s/, /z/, /ʃ/, /tʃ/, /dʒ/<br>/z/ các trường hợp còn lại","makes, books, projects, parents<br>watches, relaxes, practises<br>clubs, friends, enjoys, members"],
  ["Word stress","2 âm tiết: danh từ / tính từ nhấn âm 1; động từ nhấn âm 2<br>Đuôi -tion, -ic, -ity: nhấn ngay trước đuôi","ˈcostume, ˈforum<br>deˈtest, conˈnect<br>colˈlection, traˈdition"]]),
 ("Unit 4 · Yes/No questions and Wh-questions", ["Type","Form","Example"], [
  ["Yes/No question","Be / Do / Does / Did / Can … + S + V …?","<b>Do</b> the Tay live in stilt houses? – Yes, they do."],
  ["Wh-question","What / Where / When / Which / Who / Why / How + trợ động từ + S + V …?","<b>Where</b> do the Ede mainly live? – In the Central Highlands."]]),
 ("Unit 4 · Countable & uncountable nouns – Quantifiers", ["","Countable nouns (đếm được)","Uncountable nouns (không đếm được)"], [
  ["Hỏi số lượng","How many + N(s)?","How much + N?"],
  ["Ít / một vài","a few","a little"],
  ["Nhiều","many, a lot of, lots of","much, a lot of, lots of"]]),
 ("Unit 5 · Articles: a / an, the, zero article", ["Article","Use","Example"], [
  ["a / an","Danh từ đếm được số ít, nhắc đến lần đầu (an trước nguyên âm)","I saw <b>a</b> buffalo in the field. He has <b>an</b> old bike."],
  ["the","Vật đã xác định / duy nhất, tên lễ hội, so sánh nhất","<b>the</b> Mid-Autumn Festival, <b>the</b> tallest building"],
  ["Ø (không mạo từ)","Danh từ số nhiều / không đếm được nói chung; tên bữa ăn, môn học","People eat Ø banh chung at Tet."]]),
 ("Unit 6 · The Future Simple and the First Conditional", ["Structure","Use","Example"], [
  ["S + will + V<br>S + won't + V<br>Will + S + V?","Dự đoán, quyết định tức thì, lời hứa","I think it <b>will rain</b> tomorrow."],
  ["If + S + V (hiện tại đơn), S + will + V","Điều kiện có thể xảy ra ở hiện tại / tương lai","If you <b>don't go</b> to bed early, you <b>will feel</b> tired."],
  ["Câu mệnh lệnh + or = If you don't …","","Wear a coat, <b>or</b> you will catch a cold. → <b>If you don't wear</b> a coat, you will catch a cold."]]),
 ("Useful expressions (Units 4–6)", ["Function","Expressions","Example"], [
  ["Expressing certainty (diễn tả sự chắc chắn)","Certainly. / Definitely. / Of course. / I'm sure (that) …","Will you come to the festival? – <b>Certainly.</b>"],
  ["Giving advice (đưa ra lời khuyên)","You should / shouldn't + V … / It's a good idea to + V …","<b>You should</b> bring a raincoat."],
  ["Talking about customs (nói về phong tục)","It's a custom / tradition (in …) to + V … / We have a custom of + V-ing …","<b>It's a tradition</b> to eat banh chung at Tet."]]),
]
SUM_WF = _v("""
communicate|v|giao tiếp
communication|n|sự giao tiếp
friend|n|bạn
friendship|n|tình bạn
active|adj|năng động
activity|n|hoạt động
minor|adj|nhỏ, thứ yếu
minority|n|thiểu số
tradition|n|truyền thống
traditional|adj|thuộc truyền thống
culture|n|văn hóa
cultural|adj|thuộc văn hóa
mountain|n|núi
mountainous|adj|có nhiều núi
colour|n|màu sắc
colourful|adj|nhiều màu sắc
depend|v|phụ thuộc
dependent|adj|phụ thuộc
participate|v|tham gia
participation|n|sự tham gia
compete|v|thi đấu
competition|n|cuộc thi
expect|v|mong đợi
expectation|n|sự kỳ vọng
admire|v|ngưỡng mộ
admiration|n|sự ngưỡng mộ
celebrate|v|tổ chức, kỷ niệm
celebration|n|lễ kỷ niệm
decorate|v|trang trí
decoration|n|sự trang trí
fashion|n|thời trang
fashionably|adv|hợp thời trang
different|adj|khác nhau
differently|adv|một cách khác nhau
flexible|adj|linh hoạt
flexibly|adv|một cách linh hoạt
comfortable|adj|thoải mái
comfortably|adv|một cách thoải mái
attract|v|thu hút
attractively|adv|một cách hấp dẫn
easy|adj|dễ
easily|adv|một cách dễ dàng
enjoy|v|thích
enjoyable|adj|thú vị
free|adj|tự do
freedom|n|sự tự do
polite|adj|lịch sự
impolite|adj|bất lịch sự""")
