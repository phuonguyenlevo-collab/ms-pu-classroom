# -*- coding: utf-8 -*-
# Bài tập 2: ngữ pháp (It – khoảng cách · How far/How long/How · should/shouldn't) + nói + viết
from c_ex1 import M, I, Q
G1 = [
 Q("It is about two kilometres ___ my house to school.", "at|from|on|in", "B", "It is + khoảng cách + <b>from</b> A to B"),
 Q("My school is about one kilometre ___ my house.", "from|to|at|for", "A", "A is + khoảng cách + <b>from</b> B = A cách B bao xa"),
 Q("___ is it from your house to the bus stop?", "How old|How much|How far|How many", "C", "hỏi khoảng cách → How far"),
 Q("The park ___ about 500 metres from our school.", "are|is|do|does", "B", "chủ ngữ “The park” số ít → is"),
 Q("It is three kilometres from the station ___ the museum.", "at|in|to|from", "C", "from A <b>to</b> B"),
 Q("The supermarket is about 800 metres ___ here.", "from|to|on|of", "A", "A is + khoảng cách + <b>from</b> here"),
 Q("The sports centre is about 700 metres ___ my school.", "from|to|at|on", "A", "A is + khoảng cách + <b>from</b> B"),
 Q("The library is ___ from my house.", "about 600 metres|about 600 metre|about 600 metres to|about 600 metres at", "A", "số nhiều → metres; sau đó đã có “from”, không thêm to/at"),
 Q("\"How far is it from your home to school?\" – \"___\"", "It is about one kilometre.|It is ten minutes.|I go there every day.|I am at school.", "A", "How far hỏi khoảng cách → trả lời bằng kilometre / metre"),
 Q("How far ___ from the library to the museum?", "it is|is it|does it|it does", "B", "câu hỏi: How far <b>is it</b> from … to …?"),
]
# G2: viết câu với It (bổ sung): (A, B, khoảng cách)
G2 = [("my house", "the bus stop", "300 metres"), ("Mai's house", "her school", "2 kilometres"), ("the station", "the hospital", "1.5 kilometres"), ("our school", "the swimming pool", "800 metres"),
 ("Ha Noi", "Hai Phong", "120 kilometres"), ("the market", "the post office", "450 metres"), ("Nam's house", "the park", "1 kilometre"), ("the hotel", "the beach", "600 metres")]
# G3: đặt câu hỏi cho phần gạch chân (bổ sung)
G3 = [
 I("It is about <u>500 metres</u> from my house to the bus stop.", ["How far is it from your house to the bus stop?"], "phần gạch chân là khoảng cách → How far is it from … to …? (my → your)", wide=True),
 I("It takes Nam <u>ten minutes</u> to walk to school.", ["How long does it take Nam to walk to school?"], "phần gạch chân là thời gian → How long does it take sb to V?", wide=True),
 I("Lan goes to school <u>by bus</u>.", ["How does Lan go to school?"], "phần gạch chân là phương tiện → How does S + V?", wide=True),
 I("It is <u>three kilometres</u> from the market to the station.", ["How far is it from the market to the station?"], "khoảng cách → How far is it from … to …?", wide=True),
 I("My parents travel to work <u>by motorbike</u>.", ["How do your parents travel to work?"], "phương tiện → How; my parents → your parents", wide=True),
 I("It takes me <u>half an hour</u> to get to the city centre.", ["How long does it take you to get to the city centre?"], "thời gian → How long; me → you", wide=True),
 I("It is <u>about 100 kilometres</u> from here to the airport.", ["How far is it from here to the airport?"], "khoảng cách → How far", wide=True),
 I("Children should cross the road <u>at the zebra crossing</u>.", ["Where should children cross the road?"], "phần gạch chân là nơi chốn → Where should S + V?", wide=True),
]
G4 = [
 Q("Students ___ listen carefully to their teachers.", "should|shouldn't|are|does", "A", "lời khuyên nên làm → should + V"),
 Q("You ___ run across a busy road.", "should|shouldn't|should to|are", "B", "việc nguy hiểm, không nên làm → shouldn't"),
 Q("We should ___ the classroom clean.", "keeping|keeps|keep|kept", "C", "should + V nguyên mẫu → keep"),
 Q("Children shouldn't ___ near moving cars.", "plays|playing|to play|play", "D", "shouldn't + V nguyên mẫu → play"),
 Q("You have a test tomorrow. You ___ go to bed early tonight.", "should|shouldn't|should to|are", "A", "lời khuyên tốt → should (không có “should to”)"),
 Q("The floor is wet. You ___ run here.", "should|shouldn't|do|should to", "B", "sàn ướt, dễ ngã → shouldn't"),
 Q("\"Should we cross the road when the light is red?\" – \"___\"", "No, we shouldn't.|No, we should.|Yes, we are.|Yes, we do.", "A", "đèn đỏ không được qua; trả lời ngắn: No, we shouldn't."),
 Q("Students should ___ quiet in the library.", "be|are|being|to be", "A", "should + V nguyên mẫu; nguyên mẫu của am/is/are là <b>be</b>"),
 Q("\"I feel tired.\" – \"You ___ have a rest.\"", "shouldn't|should|are|does", "B", "khuyên nên nghỉ ngơi → should"),
 Q("___ we look both ways before crossing the road?", "Should|Are|Do should|Should to", "A", "câu hỏi: <b>Should</b> + S + V nguyên mẫu?"),
]
# G5: should / shouldn't + V (bổ sung)
def sh(q, v, neg, g): return I(q, [("shouldn't " if neg else "should ") + v], g, w=v)
G5 = [sh("You @@ a helmet when you ride a motorbike.", "wear", 0, "việc nên làm để an toàn"), sh("Drivers @@ their phones while they are driving.", "use", 1, "việc nguy hiểm"),
 sh("The road is icy. You @@ slowly and carefully.", "drive", 0, "đường đóng băng → nên lái chậm"), sh("We @@ football on the pavement.", "play", 1, "nguy hiểm, cản trở người đi bộ"),
 sh("Pedestrians @@ the road at the zebra crossing.", "cross", 0, "nơi sang đường an toàn"), sh("You @@ your head out of the bus window.", "stick", 1, "nguy hiểm"),
 sh("It's raining hard, so we @@ to school. Let's take the bus.", "cycle", 1, "mưa to → không nên đạp xe"), sh("Passengers @@ their seatbelts before the car moves.", "fasten", 0, "việc nên làm"),
 sh("If you want to turn left, you @@ first.", "signal", 0, "nên ra tín hiệu trước khi rẽ"), sh("Cyclists @@ on the wrong side of the road.", "ride", 1, "sai làn, nguy hiểm"),
 sh("You look very sleepy. You @@ home now. Take a taxi!", "drive", 1, "buồn ngủ → không nên lái xe"), sh("It's rush hour now, so we @@ a little earlier than usual.", "leave", 0, "giờ cao điểm → nên đi sớm hơn")]
# G6: ghép tình huống – lời khuyên (bổ sung): build.py xáo chữ cái
G6 = [("The traffic light is red.", "You should stop and wait."), ("It is getting dark, and I'm still on my bike.", "You should turn on your bike light."),
 ("I'm going to ride my new motorbike.", "You should wear a helmet."), ("My little brother wants to cross the street alone.", "He should go with an adult."),
 ("My bus is moving, and I want to get off.", "You shouldn't do that until it stops."), ("There is a school ahead.", "Drivers should slow down."),
 ("I'm often late for school because of traffic jams.", "You should leave home earlier."), ("My dad often answers his phone while driving.", "He shouldn't do that. It's dangerous.")]
# G7: tìm lỗi sai (bổ sung)
def E(q, o, a, g): return M(q, o.split('|'), 'ABCD'.index(a), g)
G7 = [
 E("<u>It are</u> <u>about</u> five kilometres <u>from</u> my house <u>to</u> school.", "It are|about|from|to", "A", "It are → <b>It is</b>"),
 E("<u>When</u> you <u>ride</u> <u>a motorbike</u>, you should <u>to wear</u> a helmet.", "When|ride|a motorbike|to wear", "D", "should to wear → should <b>wear</b>"),
 E("How <u>long</u> <u>is it</u> from <u>your house</u> to <u>the</u> market?", "long|is it|your house|the", "A", "hỏi khoảng cách: How long → How <b>far</b>"),
 E("My school <u>is</u> <u>about</u> two <u>kilometres</u> <u>to</u> my house.", "is|about|kilometres|to", "D", "to → <b>from</b> (A is … from B)"),
 E("Lan <u>shouldn't</u> <u>rides</u> her bike <u>on</u> <u>the pavement</u>.", "shouldn't|rides|on|the pavement", "B", "rides → <b>ride</b> (shouldn't + V nguyên mẫu)"),
 E("It <u>takes</u> me <u>twenty minutes</u> <u>walk</u> <u>to</u> the station.", "takes|twenty minutes|walk|to", "C", "walk → <b>to walk</b> (It takes sb + time + to V)"),
 E("<u>How far</u> <u>it is</u> from <u>here</u> <u>to</u> the airport?", "How far|it is|here|to", "B", "it is → <b>is it</b> (đảo is lên trước it trong câu hỏi)"),
 E("Children <u>are</u> not <u>allowed</u> <u>play</u> football <u>on</u> the road.", "are|allowed|play|on", "C", "play → <b>to play</b> (be allowed to V)"),
 E("We <u>usually</u> go <u>to</u> the market <u>by</u> <u>foot</u>.", "usually|to|by|foot", "C", "by foot → <b>on</b> foot"),
 E("<u>Do</u> we should <u>keep</u> <u>to</u> the right on <u>this road</u>?", "Do|keep|to|this road", "A", "câu hỏi với should không dùng Do: Should we keep…? → bỏ <b>Do</b>, đưa should lên đầu"),
]
# ---- Nói ----
S1 = [
 M("Lan: \"How far is it from here to school?\"<br>Minh: \"___\"", ["About two kilometres.", "By bicycle.", "For fifteen minutes.", "At seven thirty."], 0, "How far → trả lời khoảng cách", m=["Khoảng hai ki-lô-mét.", "Bằng xe đạp.", "Trong mười lăm phút.", "Lúc bảy giờ ba mươi."]),
 M("Tom: \"I'm cycling to school tomorrow.\"<br>Mia: \"___\"", ["I went by bus yesterday.", "The road is two kilometres.", "You should wear a helmet.", "I like the new traffic light."], 2, "Mia đưa ra lời khuyên trước khi Tom đạp xe → You should …", m=["Hôm qua mình đi xe buýt.", "Con đường dài hai ki-lô-mét.", "Bạn nên đội mũ bảo hiểm.", "Mình thích đèn giao thông mới."]),
 M("Mai: \"How do you get to school?\"<br>Ben: \"___\"", ["It is near the market.", "I go by bus.", "At half past seven.", "It takes twenty minutes."], 1, "How do you get to …? hỏi phương tiện → by bus", m=["Nó ở gần chợ.", "Mình đi bằng xe buýt.", "Lúc bảy giờ rưỡi.", "Mất hai mươi phút."]),
 M("Nam: \"Where should we cross this road?\"<br>Hoa: \"___\"", ["During rush hour.", "By motorbike.", "About 500 metres.", "At the zebra crossing."], 3, "Where hỏi nơi chốn → At the zebra crossing", m=["Trong giờ cao điểm.", "Bằng xe máy.", "Khoảng 500 mét.", "Ở vạch qua đường."]),
 M("Linh: \"The traffic is terrible this morning.\"<br>An: \"___\"", ["Yes, we should leave earlier next time.", "No, the helmet is new.", "Yes, the road is narrow on the map.", "No, I walk on Sunday."], 0, "đồng ý và đề nghị lần sau đi sớm hơn", m=["Ừ, lần sau mình nên đi sớm hơn.", "Không, mũ bảo hiểm mới mà.", "Ừ, trên bản đồ đường hẹp.", "Không, Chủ nhật mình đi bộ."], fix=1, note="đáp án nhiễu gốc “Yes, the road is narrow.” cũng nghe hợp lý, em sửa lại cho rõ là sai"),
 M("Tourist: \"How long does it take to walk to the museum?\"<br>Hoa: \"___\"", ["Two kilometres.", "About ten minutes.", "At nine o'clock.", "On foot."], 1, "How long does it take …? hỏi thời gian", m=["Hai ki-lô-mét.", "Khoảng mười phút.", "Lúc chín giờ.", "Đi bộ."]),
 M("Ben: \"Can I ride my bike on the pavement?\"<br>Police officer: \"___\"", ["No, you shouldn't. It's for pedestrians.", "Yes, it is five metres.", "No, it isn't raining.", "Yes, I did it yesterday."], 0, "vỉa hè dành cho người đi bộ → khuyên không nên", m=["Không, cháu không nên. Nó dành cho người đi bộ.", "Có, nó dài năm mét.", "Không, trời không mưa.", "Có, hôm qua tôi đã làm."]),
 M("Mum: \"Don't forget to fasten your seatbelt.\"<br>Lan: \"___\"", ["No, thanks.", "You're welcome.", "OK, Mum. I'll do it now.", "It's a new car."], 2, "đáp lại lời nhắc: OK, I'll do it now.", m=["Không, cảm ơn.", "Không có gì.", "Vâng ạ. Con làm ngay.", "Xe mới đấy."]),
 M("Phong: \"What does that sign mean?\"<br>Vy: \"___\"", ["It is made of metal.", "I'm fine, thanks.", "It's on the left.", "It means there is a school ahead."], 3, "What does … mean? → It means …", m=["Nó làm bằng kim loại.", "Mình khoẻ, cảm ơn.", "Nó ở bên trái.", "Nó có nghĩa là phía trước có trường học."]),
 M("Minh: \"Sorry I'm late. I was in a traffic jam.\"<br>Trang: \"___\"", ["Yes, please.", "Never mind. The film hasn't started yet.", "How far is it?", "That's a good idea."], 1, "đáp lại lời xin lỗi: Never mind.", m=["Vâng, làm ơn.", "Không sao. Phim chưa bắt đầu mà.", "Bao xa vậy?", "Ý hay đấy."]),
]
S2 = [("How far is it from your house to school?", "It's about one kilometre."), ("How do you usually go to school?", "I usually cycle."),
 ("How long does it take you to get there?", "About ten minutes."), ("Does your brother go to school by bus?", "No, he doesn't. He walks."),
 ("What should we do when the light is red?", "We should stop."), ("Who can use this lane?", "Only cyclists."),
 ("When is the rush hour in your town?", "From 7 to 8 in the morning."), ("Why were you late this morning?", "Because there was a traffic jam.")]
# ---- Viết ----
WR1 = [
 M("It is about two kilometres from Mai's home to school.", ["Mai needs two hours to reach her school.", "Mai lives about two kilometres from her school.", "Mai goes to school twice every week.", "Mai lives beside the school entrance."], 1, "It is + khoảng cách + from A to B = A is / S lives + khoảng cách + from B", m=["Mai cần hai giờ để đến trường.", "Mai sống cách trường khoảng hai ki-lô-mét.", "Mai đi học hai lần mỗi tuần.", "Mai sống cạnh cổng trường."]),
 M("You should wear a helmet when cycling.", ["Cyclists are not allowed to wear helmets.", "A helmet is needed only on quiet roads.", "Wearing a helmet is good advice for cyclists.", "You should carry a helmet instead of wearing it."], 2, "should = lời khuyên (good advice)", m=["Người đi xe đạp không được đội mũ bảo hiểm.", "Chỉ cần mũ bảo hiểm trên đường vắng.", "Đội mũ bảo hiểm là lời khuyên tốt cho người đi xe đạp.", "Bạn nên mang mũ bảo hiểm thay vì đội nó."]),
 M("Nam goes to school by bus every day.", ["Nam waits for a bus at school every day.", "Nam drives a bus to school every day.", "Nam walks to school beside a bus every day.", "Nam takes a bus to school every day."], 3, "go to … by bus = take a bus to …", m=["Nam đợi xe buýt ở trường mỗi ngày.", "Nam lái xe buýt đến trường mỗi ngày.", "Nam đi bộ cạnh xe buýt đến trường mỗi ngày.", "Nam bắt xe buýt đến trường mỗi ngày."]),
 M("It is a good idea for students to be careful when crossing the road.", ["Students should be careful when crossing the road.", "Students shouldn't be careful when crossing the road.", "Students have to be careful when crossing the road.", "Students are allowed to be careful when crossing the road."], 0, "It is a good idea for sb to V = S + should + V (have to = bắt buộc, be allowed to = được phép)", m=["Học sinh nên cẩn thận khi qua đường.", "Học sinh không nên cẩn thận khi qua đường.", "Học sinh phải cẩn thận khi qua đường.", "Học sinh được phép cẩn thận khi qua đường."]),
 M("<i>it / about / 3 km / my house / station / .</i>", ["It about 3 km is my house to the station.", "It is from about 3 km my house the station.", "It are about 3 km from my house to station.", "It is about 3 km from my house to the station."], 3, "It is + about + khoảng cách + from A to B"),
 M("<i>students / should / obey / traffic rules / .</i>", ["Students should obeying traffic rules.", "Students should obey traffic rules.", "Students should to obey traffic rules.", "Students obey should the traffic rules."], 1, "S + should + V nguyên mẫu"),
 M("<i>how / Minh / get to / school / ?</i>", ["How Minh does get to school?", "How does Minh gets to school?", "How does Minh get to school?", "How Minh get does to school?"], 2, "How + does + S + V nguyên mẫu?"),
 M("<i>it / take / us / fifteen minutes / walk / market / .</i>", ["It takes us fifteen minutes to walk to the market.", "It take us fifteen minutes walking to the market.", "It takes us to fifteen minutes walk the market.", "It taking us fifteen minutes to walk market."], 0, "It takes + sb + time + to V"),
]
def R(q, a, g, w=None, lead=None, **k):
    d = I(q, a, g, wide=True, **k)
    if w: d['q'] = f'{q} <b>({w})</b>'
    if lead: d['lead'] = lead
    return d
WR2 = [
 R("My house is two kilometres from school.", ["It is two kilometres from my house to [the ]school."], "It is + khoảng cách + from A to B", "it"),
 R("Cyclists need to wear helmets on busy roads.", ["Cyclists should wear {helmets|a helmet} on busy roads."], "S + should + V", "should"),
 R("Do not cross when the light is red.", ["You shouldn't cross[ the road| the street] when the light is red."], "You shouldn't + V", "shouldn't"),
 R("Mai travels to school by bicycle.", ["Mai gets to school by {bicycle|bike}."], "get to + place; Mai số ít → gets", "gets"),
 R("We walk to the market every Sunday.", ["We go to the market on foot every Sunday.", "Every Sunday, we go to the market on foot."], "walk to = go to … on foot", "foot"),
 R("The bus journey lasts twenty minutes.", ["The bus journey takes twenty minutes.", "It takes twenty minutes to {travel|go|get there} by bus."], "last = take (kéo dài). Key gốc chỉ có cách 2; cách 1 sát câu gốc hơn", "takes", fix=1, note="thêm đáp án “The bus journey takes twenty minutes.”"),
 R("Please stay on the right side of the lane.", ["{Please keep|Keep} to the right[ side] of the lane."], "keep to the right = đi về phía bên phải", "keep"),
 R("Students must wait until the bus stops.", ["Students have to wait until the bus stops."], "must = have to (bắt buộc)", "have"),
 R("The traffic was heavy, but we arrived early enough.", ["The traffic was heavy, but we arrived in time.", "We arrived in time {despite|in spite of} [the ]heavy traffic.", "Although the traffic was heavy, we arrived in time."], "early enough = in time (kịp giờ)", "time", fix=1, note="key gốc dùng despite (lớp 7 học ở Unit 8); em để câu dễ hơn lên trước, vẫn chấp nhận despite"),
 R("You can use this lane after 4 p.m.", ["You are allowed to use this lane after 4 p.m.", "You are allowed to use this lane after 4 pm."], "can (được phép) = be allowed to V", "allowed"),
]
WR3 = [
 R("The school is about three kilometres from here.", ["It is about three kilometres from here to {the |}school."], "It is + khoảng cách + from A to B", lead="It is about"),
 R("Lan needs fifteen minutes to cycle to school.", ["It takes Lan fifteen minutes to cycle to school."], "It takes sb + time + to V", lead="It takes Lan"),
 R("Nam travels to class on foot.", ["Nam gets to class on foot."], "travel to = get to", lead="Nam gets"),
 R("Cyclists should use the cycle lane.", ["It is a good idea for cyclists to use the cycle lane."], "should + V = It is a good idea for sb to V", lead="It is a good idea"),
 R("You should not ride too fast near school.", ["You shouldn't ride too fast near [the ]school."], "should not = shouldn't", lead="You shouldn't"),
 R("Students must obey the traffic lights.", ["Students have to obey the traffic lights."], "must = have to", lead="Students have"),
 R("Mai goes to school by bus.", ["Mai takes {the|a} bus to school."], "go by bus = take the/a bus", lead="Mai takes"),
 R("We walked to the bus stop in ten minutes.", ["It took us ten minutes to walk to the bus stop."], "quá khứ: It took sb + time + to V", lead="It took"),
 R("The station is close enough to walk to.", ["The station is within walking distance[ of here| from here]."], "within walking distance = trong khoảng cách đi bộ được", lead="The station is within"),
 R("There was heavy traffic, so we left earlier.", ["Because of [the ]heavy traffic, we left earlier."], "because of + cụm danh từ", lead="Because of"),
]
WR4 = [
 ("How far / is / it / from / home / to / school / ?", ["How far is it from home to school?", "How far is it from school to home?"]),
 ("Cyclists / should / wear / helmets / .", ["Cyclists should wear helmets."]),
 ("You / shouldn't / cross / at / red / traffic / lights / .", ["You shouldn't cross at red traffic lights."]),
 ("Minh / gets / to / school / by / bus / .", ["Minh gets to school by bus."]),
 ("It / takes / twenty / minutes / to / walk / there / .", ["It takes twenty minutes to walk there."]),
 ("Cyclists / should / keep / to / the / right / .", ["Cyclists should keep to the right."]),
 ("The / passengers / are / waiting / for / the / bus / .", ["The passengers are waiting for the bus."]),
 ("We / get / off / at / the next / stop / .", ["We get off at the next stop.", "At the next stop, we get off."]),
 ("Traffic / is / a problem / here / in / the morning / .", ["Traffic is a problem here in the morning.", "Traffic is a problem in the morning here.", "In the morning traffic is a problem here.", "Here traffic is a problem in the morning."]),
 ("Students / are / allowed / to / use / this / lane / .", ["Students are allowed to use this lane."]),
]
ESSAY = dict(q="Write a paragraph (60–80 words) about how you travel to school safely.",
 hints=["How far your home is from school", "Your usual means of transport", "How long the journey takes", "One or two traffic rules you follow", "What you should / shouldn't do", "Why these habits make the journey safer"],
 frame=["It is about ______ from my home to school.", "I usually go to school by ______ / on foot.", "It takes me about ______ to get there.", "I always ______ and ______.", "I should ______. I shouldn't ______.", "These habits help me ______."],
 model="My home is about two kilometres from school, so I usually go there by bicycle. The journey takes around twelve minutes. I always wear a helmet and keep to the cycle lane when there is one. At crossroads, I slow down and obey the traffic lights. I shouldn't use my phone or ride too fast near pedestrians. These simple habits help me stay safe and make my journey more comfortable.",
 vi="Nhà tôi cách trường khoảng hai ki-lô-mét, vì vậy tôi thường đi học bằng xe đạp. Hành trình mất khoảng mười hai phút. Tôi luôn đội mũ bảo hiểm và đi trong làn xe đạp khi có làn này. Tại các ngã tư, tôi giảm tốc độ và tuân thủ đèn giao thông. Tôi không nên dùng điện thoại hoặc đi quá nhanh gần người đi bộ. Những thói quen đơn giản này giúp tôi an toàn và làm hành trình thoải mái hơn.")
