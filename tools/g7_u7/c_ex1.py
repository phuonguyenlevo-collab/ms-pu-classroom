# -*- coding: utf-8 -*-
# Bài tập 1: phát âm · từ vựng · word form (nguồn: BTRL giáo viên + câu bổ sung new=1)
import re
def M(q, o, a, g='', **kw): d = dict(t='mcq', q=q, o=o, a=a, g=g); d.update(kw); return d
def I(q, a, g='', **kw):
    d = dict(t='input', q=q, a=a if isinstance(a, list) else [a], g=g); d.update(kw); return d
def S(pre, words, a, g, ipas, ms): # phát âm / trọng âm
    return M('', words, a, g, p=ipas.split(' '), m=ms.split(','))
U = lambda s: re.sub(r'<(.+?)>', r'<u>\1</u>', s)
def P(words, a, g, ipas, ms): return M('', [U(w) for w in words.split()], a, g, p=['/' + x + '/' for x in ipas.split()], m=[x.strip() for x in ms.split(',')])
P1 = [
 P("obey<ed> cross<ed> fasten<ed> travell<ed>", 1, "cross<b>ed</b> /t/ (sau âm vô thanh /s/) · còn lại /d/", "əˈbeɪd krɒst ˈfɑːsnd ˈtrævld", "đã tuân theo, đã băng qua, đã thắt, đã đi lại"),
 P("road<s> lane<s> sign<s> cyclist<s>", 3, "cyclist<b>s</b> /s/ (sau âm vô thanh /t/) · còn lại /z/", "rəʊdz leɪnz saɪnz ˈsaɪklɪsts", "con đường, làn đường, biển báo, người đi xe đạp"),
 P("tr<a>ffic p<a>ssenger n<a>rrow s<a>fety", 3, "s<b>a</b>fety /eɪ/ · còn lại /æ/", "ˈtræfɪk ˈpæsɪndʒə(r) ˈnærəʊ ˈseɪfti", "giao thông, hành khách, hẹp, sự an toàn"),
 P("r<oa>d m<o>torist n<o> cr<o>ss", 3, "cr<b>o</b>ss /ɒ/ · còn lại /əʊ/", "rəʊd ˈməʊtərɪst nəʊ krɒs", "con đường, người lái ô tô, không, băng qua"),
 P("b<u>s r<u>sh <u>ser m<u>st", 2, "<b>u</b>ser /juː/ · còn lại /ʌ/", "bʌs rʌʃ ˈjuːzə(r) mʌst", "xe buýt, vội vã, người dùng, phải"),
 P("dr<i>ve f<i>ne s<i>gnal r<i>de", 2, "s<b>i</b>gnal /ɪ/ · còn lại /aɪ/", "draɪv faɪn ˈsɪɡnəl raɪd", "lái xe, phạt tiền, tín hiệu, đi (xe)"),
 P("l<a>ne p<a>vement tr<a>vel st<a>tion", 2, "tr<b>a</b>vel /æ/ · còn lại /eɪ/", "leɪn ˈpeɪvmənt ˈtrævl ˈsteɪʃn", "làn đường, vỉa hè, đi lại, nhà ga"),
 P("wait<ed> stopp<ed> park<ed> cross<ed>", 0, "wait<b>ed</b> /ɪd/ (sau /t/) · còn lại /t/", "ˈweɪtɪd stɒpt pɑːkt krɒst", "đã chờ, đã dừng, đã đỗ xe, đã băng qua"),
 P("helm<e>t m<e>ter k<ee>p p<eo>ple", 0, "helm<b>e</b>t /ɪ/ · còn lại /iː/", "ˈhelmɪt ˈmiːtə(r) kiːp ˈpiːpl", "mũ bảo hiểm, đồng hồ đo, giữ, người"),
 P("<c>ycle <c>rossroads <c>ity poli<c>e", 1, "<b>c</b>rossroads /k/ · còn lại /s/", "ˈsaɪkl ˈkrɒsrəʊdz ˈsɪti pəˈliːs", "xe đạp, ngã tư, thành phố, cảnh sát"),
]
P2 = [
 P("traffic obey helmet signal", 1, "obey nhấn âm 2 · còn lại âm 1", "ˈtræfɪk əˈbeɪ ˈhelmɪt ˈsɪɡnəl", "giao thông, tuân theo, mũ bảo hiểm, tín hiệu"),
 P("cyclist motorist pedestrian passenger", 2, "pedestrian nhấn âm 2 · còn lại âm 1", "ˈsaɪklɪst ˈməʊtərɪst pəˈdestriən ˈpæsɪndʒə(r)", "người đi xe đạp, người lái ô tô, người đi bộ, hành khách"),
 P("allowed distance pavement safety", 0, "allowed nhấn âm 2 · còn lại âm 1", "əˈlaʊd ˈdɪstəns ˈpeɪvmənt ˈseɪfti", "được phép, khoảng cách, vỉa hè, sự an toàn"),
 P("narrow bumpy ahead travel", 2, "ahead nhấn âm 2 · còn lại âm 1", "ˈnærəʊ ˈbʌmpi əˈhed ˈtrævl", "hẹp, gồ ghề, phía trước, đi lại"),
 P("vehicle population handlebar passenger", 1, "population nhấn âm 3 · còn lại âm 1", "ˈviːəkl ˌpɒpjuˈleɪʃn ˈhændlbɑː(r) ˈpæsɪndʒə(r)", "phương tiện, dân số, tay lái, hành khách"),
 P("reduce station transport crossroads", 0, "reduce nhấn âm 2 · còn lại âm 1", "rɪˈdjuːs ˈsteɪʃn ˈtrænspɔːt ˈkrɒsrəʊdz", "giảm, nhà ga, sự vận tải, ngã tư"),
 P("arrive fasten footpath seatbelt", 0, "arrive nhấn âm 2 · còn lại âm 1", "əˈraɪv ˈfɑːsn ˈfʊtpɑːθ ˈsiːtbelt", "đến nơi, cài, lối đi bộ, dây an toàn"),
 P("dangerous careful police crowded", 2, "police nhấn âm 2 · còn lại âm 1", "ˈdeɪndʒərəs ˈkeəfl pəˈliːs ˈkraʊdɪd", "nguy hiểm, cẩn thận, cảnh sát, đông đúc"),
 P("hospital bicycle accident direction", 3, "direction nhấn âm 2 · còn lại âm 1", "ˈhɒspɪtl ˈbaɪsɪkl ˈæksɪdənt dəˈrekʃn", "bệnh viện, xe đạp, tai nạn, hướng"),
 P("prevent cycle handle rider", 0, "prevent nhấn âm 2 · còn lại âm 1", "prɪˈvent ˈsaɪkl ˈhændl ˈraɪdə(r)", "ngăn chặn, đạp xe, tay cầm, người đi xe"),
]
P3 = [(w, c) for w, c in [("My father dr<i>ves to work every day.", 0), ("Please w<ai>t for the green light.", 1), ("Turn r<igh>t at the bank.", 0), ("Use the cycle l<a>ne on the left.", 1),
 ("We s<ai>l to the island in summer.", 1), ("The c<y>clist is wearing a helmet.", 0), ("Road s<a>fety is important.", 1), ("The road s<ig>n is very clear.", 0),
 ("They r<i>de their bikes to school.", 0), ("All drivers must ob<ey> the rules.", 1), ("The police f<i>ned the driver.", 0), ("Walk on the p<a>vement, please.", 1)]]

# V1: nhìn hình viết từ (bổ sung)
V1 = [("x-helmet", "Always wear a @@ when you ride a bike.", "helmet", "mũ bảo hiểm"), ("vertical-traffic-light", "Stop! The @@ is red.", "traffic light", "đèn giao thông"),
 ("x-zebra", "Cross the road at the @@.", "zebra crossing", "vạch qua đường"), ("x-seatbelt", "Fasten your @@ in the car.", "seatbelt", "dây an toàn"),
 ("x-jam", "We were late because of a @@.", "traffic jam", "tắc đường"), ("person-walking", "A @@ should walk on the pavement.", "pedestrian", "người đi bộ"),
 ("x-cyclelane", "Ride your bike in the @@.", "cycle lane", "làn đường cho xe đạp"), ("x-crossroads", "Turn left at the @@.", "crossroads", "ngã tư"),
 ("x-bumpy", "The road is very @@.", "bumpy", "gồ ghề"), ("x-handlebar", "Hold the @@ with both hands.", "handlebars", "tay lái"),
 ("x-narrow", "The street is too @@ for a bus.", "narrow", "hẹp"), ("sailboat", "They @@ to the island in summer.", "sail", "đi thuyền")]

# V2, V3: ô từ (bổ sung) — thứ tự ô từ do build.py xáo + kiểm tra không trùng thứ tự câu
V2 = [I("The police will @@ drivers who park on the pavement.", "fine", "will + V nguyên mẫu; fine = phạt tiền"),
 I("There were only three @@ on the bus this morning.", "passengers", "người đi trên xe buýt = passengers (hành khách)"),
 I("Bicycles, cars and buses are all @@.", "vehicles", "vehicles = phương tiện, xe cộ (số nhiều)"),
 I("Keep a safe @@ from the car in front of you.", "distance", "a safe distance = khoảng cách an toàn"),
 I("It is hard to find a taxi during @@.", "rush hour", "rush hour = giờ cao điểm"),
 I("Give a hand @@ before you turn your bike left.", "signal", "give a (hand) signal = ra tín hiệu (bằng tay)"),
 I("The @@ of this city is about nine million people.", "population", "the population of a city = dân số của một thành phố"),
 I("We should walk on the @@, not on the road.", "pavement", "on the pavement = trên vỉa hè"),
 I("All road users must @@ the traffic rules.", "obey", "must + V nguyên mẫu; obey the rules = tuân theo luật"),
 I("Slow down! There is a school @@.", "ahead", "a school ahead = phía trước có trường học")]
V2X = ["handlebars", "sail"]
V3 = [I("We should @@ the bus only when it stops completely.", "get off", "get off = xuống xe (đợi xe dừng hẳn mới xuống)"),
 I("You must be quick, or you won't be @@ the first lesson.", "in time for", "in time for + N = kịp giờ cho…"),
 I("On this road, cyclists should @@ the right.", "keep to", "keep to the right = đi về phía bên phải"),
 I("My house is near the school, so I go there @@.", "on foot", "go … on foot = đi bộ"),
 I("What time do you @@ school every morning?", "get to", "get to + place = đến nơi nào"),
 I("Students are not @@ ride motorbikes to school.", "allowed to", "be (not) allowed to + V = (không) được phép làm gì"),
 I("Shall we @@ around the lake this Sunday?", "go cycling", "go cycling = đi đạp xe"),
 I("Don't @@ your head out of the bus window.", "stick", "stick sth out of sth = thò cái gì ra khỏi…"),
 I("The passengers are standing at the bus stop to @@ bus 12.", "wait for", "wait for + N = chờ"),
 I("I'm still @@ a traffic jam, so I will be late.", "in", "be in a traffic jam = bị kẹt xe")]
V3X = ["by", "at"]

# V4: 40 câu trắc nghiệm của BTRL (Exercise 3) — giải thích viết lại
def Q(q, o, a, g, **k): return M(q, [x.strip() for x in o.split('|')], 'ABCD'.index(a), g, **k)
V4 = [
 Q("Every young cyclist should wear a ___ on busy roads.", "seatbelt|helmet|handlebar|signal", "B", "wear a helmet = đội mũ bảo hiểm (người đi xe đạp không dùng seatbelt)"),
 Q("Drivers must ___ traffic rules near the school gate.", "cross|signal|fine|obey", "D", "obey traffic rules = tuân thủ luật giao thông"),
 Q("Pedestrians cross safely at the ___ with white stripes.", "zebra crossing|cycle lane|pavement|crossroads", "A", "white stripes (vạch trắng) + pedestrians cross → zebra crossing"),
 Q("Students ___ the bus because it has not arrived yet.", "get off|go cycling|wait for|keep to", "C", "xe chưa đến → wait for the bus = chờ xe buýt"),
 Q("Mai travels to school ___ bus every morning.", "on|by|in|from", "B", "by + phương tiện: by bus"),
 Q("Cyclists ___ slow down here because the sign requires it.", "must|might|can|would", "A", "the sign requires it (biển báo yêu cầu) → bắt buộc → must"),
 Q("A ___ uses the zebra crossing after the light turns green.", "motorist|passenger|vehicle|pedestrian", "D", "zebra crossing dành cho pedestrian (người đi bộ)"),
 Q("Passengers should ___ their seatbelts before the car moves.", "obey|cross|fasten|signal", "C", "fasten a seatbelt = thắt dây an toàn"),
 Q("The ___ turns red, so all vehicles must stop.", "traffic light|road sign|cycle lane|rush hour", "A", "turn red (chuyển đỏ) → traffic light"),
 Q("By school rule, students ___ follow every road sign.", "are allowed to|have to|want to|plan to", "B", "by school rule (theo nội quy) → bắt buộc → have to"),
 Q("After our ride, we ___ the bus downtown.", "get on|wait for|get to|get off", "D", "sau chuyến đi → xuống xe: get off the bus"),
 Q("Pedestrians should walk on the ___ beside this road.", "crossroads|handlebar|pavement|seatbelt", "C", "người đi bộ đi trên vỉa hè: on the pavement"),
 Q("We left early to avoid ___ before school started.", "heavy traffic|road safety|safe distance|traffic rules", "A", "avoid heavy traffic = tránh lúc đông xe"),
 Q("The market is nearby, so we go ___.", "by foot|with foot|in foot|on foot", "D", "on foot = đi bộ (cụm cố định)"),
 Q("Roads become crowded during the morning ___ every day.", "traffic light|rush hour|road sign|cycle lane", "B", "crowded + during the morning → rush hour = giờ cao điểm"),
 Q("Students are ___ use this cycle lane after school.", "allowing to|allowed for|allowed to|allow to", "C", "be allowed to + V = được phép làm gì"),
 Q("The village road shakes bicycles because it is ___.", "safe|modern|quiet|bumpy", "D", "shake (làm rung lắc) → bumpy = gồ ghề, xóc"),
 Q("How do you usually ___ school on rainy days?", "get to|wait for|get off|go cycling", "A", "get to + place = đến nơi nào"),
 Q("Cyclists should ___ a helmet on every long journey.", "hold|make|wear|take", "C", "wear a helmet = đội mũ bảo hiểm"),
 Q("Each ___ must stay seated while the bus moves.", "pedestrian|passenger|cyclist|motorist", "B", "người ngồi trên xe buýt → passenger"),
 Q("We were stuck ___ a traffic jam for twenty minutes.", "in|on|at|from", "A", "(be stuck) in a traffic jam = bị kẹt xe"),
 Q("This ___ warns drivers that a school is ahead.", "traffic jam|rush hour|road sign|seatbelt", "C", "warn drivers (cảnh báo tài xế) → road sign"),
 Q("Safety rules say you ___ stick your hand outside.", "should|shouldn't|can|are allowed to", "B", "thò tay ra ngoài là nguy hiểm → shouldn't"),
 Q("Drivers should keep a ___ behind the vehicle ahead.", "heavy traffic|road safety|traffic problem|safe distance", "D", "keep a safe distance = giữ khoảng cách an toàn"),
 Q("A bus is a large ___ carrying many passengers.", "cyclist|pavement|vehicle|helmet", "C", "a bus = a vehicle (phương tiện)"),
 Q("Your journey begins here; please ___ the bus carefully.", "get off|get on|wait for|get to", "B", "hành trình bắt đầu → lên xe: get on the bus"),
 Q("Young cyclists should ___ the cycle lane beside roads.", "cross|leave|block|use", "D", "use the cycle lane = đi vào làn xe đạp"),
 Q("We got there ___ the event and bought tickets.", "in time for|on time at|at time for|in time at", "A", "in time for + N = kịp giờ cho…"),
 Q("The new campaign promotes ___ to prevent road accidents.", "heavy traffic|road safety|rush hour|traffic jams", "B", "ngăn tai nạn → road safety = an toàn giao thông"),
 Q("The ___ checked both brakes before riding a bicycle.", "passenger|pedestrian|cyclist|motorist", "C", "riding a bicycle → cyclist"),
 Q("How long does it ___ Minh to cycle to school?", "take|cost|spend|use", "A", "How long does it take sb to V? = ai mất bao lâu để…"),
 Q("It is two kilometres ___ my home to school.", "at|on|in|from", "D", "It is + khoảng cách + from A to B"),
 Q("A bicycle is a common ___ for short journeys.", "traffic problem|road user|means of transport|traffic rule", "C", "xe đạp = a means of transport (phương tiện giao thông)"),
 Q("To cut congestion, more buses can help ___ traffic problems.", "reduce|create|ignore|follow", "A", "reduce traffic problems = giảm các vấn đề giao thông"),
 Q("Turn left carefully when you reach the busy ___.", "pavement|crossroads|passenger|helmet", "B", "turn left (rẽ trái) → ở crossroads = ngã tư", fix=1, note="file gốc ghi “crossroad”; từ điển Oxford dùng “crossroads” (số ít vẫn có -s)"),
 Q("Our teacher asked us ___ near the school gate.", "slow down|slowing down|slowed down|to slow down", "D", "ask sb to V = yêu cầu ai làm gì"),
 Q("This ___ road allows only one car through.", "bumpy|narrow|busy|safe", "B", "chỉ một xe đi lọt → narrow = hẹp"),
 Q("Students should ___ road signs before crossing busy streets.", "wear|fasten|follow|ride", "C", "follow road signs = làm theo biển báo"),
 Q("My friends often ___ along the river on Sundays.", "get off|wait for|get to|go cycling", "D", "go cycling = đi đạp xe"),
 Q("The cyclist gave a hand ___ before turning right.", "signal|distance|traffic|vehicle", "A", "give a hand signal = ra tín hiệu bằng tay"),
]
V5 = [ # biển báo (bổ sung, hình tự vẽ)
 M("What does this sign mean?", ["You can't turn right here.", "You must turn right here.", "The road is on the right.", "Keep to the right."], 0, "NO RIGHT TURN = cấm rẽ phải", img="img/x-noright.svg", m=["Bạn không được rẽ phải ở đây.", "Bạn phải rẽ phải ở đây.", "Con đường nằm bên phải.", "Đi về phía bên phải."]),
 M("What does this sign mean?", ["Bicycles for sale", "You can't cycle here.", "Only bicycles can go here.", "Park your bike here."], 1, "NO CYCLING = cấm đi xe đạp", img="img/x-nocycling.svg", m=["Bán xe đạp", "Bạn không được đạp xe ở đây.", "Chỉ xe đạp được đi ở đây.", "Đỗ xe đạp ở đây."]),
 M("What does this sign mean?", ["There is a playground here.", "Students can't walk here.", "There is a school ahead.", "The school is closed."], 2, "SCHOOL AHEAD = phía trước có trường học → xe phải đi chậm", img="img/x-school.svg", m=["Có sân chơi ở đây.", "Học sinh không được đi bộ ở đây.", "Phía trước có trường học.", "Trường đã đóng cửa."]),
 M("What does this sign mean?", ["There is a hotel here.", "You must stop here.", "There is a pharmacy behind you.", "There is a hospital ahead."], 3, "chữ H + chữ thập = HOSPITAL AHEAD (phía trước có bệnh viện)", img="img/x-hospital.svg", m=["Có khách sạn ở đây.", "Bạn phải dừng ở đây.", "Phía sau bạn có hiệu thuốc.", "Phía trước có bệnh viện."]),
 M("What does this sign mean?", ["You can park here.", "Pedestrians only", "You can't park here.", "There is a police station here."], 0, "P = PARKING: nơi được đỗ xe", img="img/x-parking.svg", m=["Bạn có thể đỗ xe ở đây.", "Chỉ dành cho người đi bộ", "Bạn không được đỗ xe ở đây.", "Có đồn cảnh sát ở đây."]),
 M("What does this sign mean?", ["No cars are allowed.", "There are traffic lights ahead.", "The road is closed.", "Turn on your lights."], 1, "TRAFFIC LIGHTS (ahead) = phía trước có đèn giao thông", img="img/x-lights.svg", m=["Không cho ô tô vào.", "Phía trước có đèn giao thông.", "Đường bị chặn.", "Hãy bật đèn xe."]),
 M("What does this sign mean?", ["Bicycles are not allowed.", "You can rent a bike here.", "This lane is for bicycles.", "There is a bike shop ahead."], 2, "nền xanh + hình xe đạp = CYCLE LANE (làn đường cho xe đạp)", img="img/x-cyclesign.svg", m=["Không cho xe đạp vào.", "Bạn có thể thuê xe đạp ở đây.", "Làn này dành cho xe đạp.", "Phía trước có tiệm xe đạp."]),
 M("What does this sign mean?", ["Pedestrians can't cross here.", "No walking on the pavement", "There is a footpath behind you.", "Pedestrians cross the road here."], 3, "PEDESTRIAN CROSSING = chỗ người đi bộ sang đường", img="img/x-pedcross.svg", m=["Người đi bộ không được sang đường ở đây.", "Không đi bộ trên vỉa hè", "Phía sau bạn có lối đi bộ.", "Người đi bộ sang đường ở đây."]),
]
V6 = [
 Q("The main road becomes <u>congested</u> before school starts.", "quiet|crowded|wide|empty", "B", "congested (đông nghẹt) ≈ crowded"),
 Q("Cyclists must <u>comply with</u> signs near the crossroads.", "ignore|change|paint|obey", "D", "comply with ≈ obey = tuân theo", fix=1, note="crossroad → crossroads"),
 Q("Crossing here is <u>hazardous</u> when buses turn quickly.", "dangerous|narrow|bumpy|busy", "A", "hazardous ≈ dangerous = nguy hiểm"),
 Q("Many parents <u>commute</u> to work by bus daily.", "wait|cross|travel|sail", "C", "commute (đi lại hằng ngày) ≈ travel"),
 Q("This sign <u>prohibits</u> cycling beside the hospital entrance.", "allows|bans|advises|shows", "B", "prohibit ≈ ban = cấm"),
]
V7 = [
 Q("<u>Cautious</u> cyclists slow down near the school entrance.", "patient|quiet|careless|friendly", "C", "cautious (thận trọng) ≠ careless (bất cẩn)"),
 Q("The bus remained <u>stationary</u> while students crossed safely.", "moving|waiting|standing|stopping", "A", "stationary (đứng yên) ≠ moving (đang chuyển động)"),
 Q("Extra cars may <u>worsen</u> traffic near the market.", "change|control|measure|improve", "D", "worsen (làm tệ hơn) ≠ improve (cải thiện)"),
 Q("Bright clothes make young cyclists <u>visible</u> at night.", "careful|hidden|safe|clear", "B", "visible (dễ nhìn thấy) ≠ hidden (bị che khuất)"),
 Q("This road sign <u>permits</u> bicycles after six o'clock.", "shows|guides|forbids|warns", "C", "permit (cho phép) ≠ forbid (cấm)"),
]
V8 = [I("My sister usually goes to work @@ motorbike.", "by", "by + phương tiện"), I("It's not far. Let's go there @@ foot.", "on", "on foot = đi bộ"),
 I("How far is it @@ your house to the museum?", "from", "from A to B"), I("It is five kilometres from here @@ the airport.", "to", "from A to B"),
 I("We waited @@ the bus for half an hour.", "for", "wait for = chờ"), I("They were @@ a traffic jam for an hour yesterday.", "in", "in a traffic jam = bị kẹt xe"),
 I("In Viet Nam, drivers keep @@ the right.", "to", "keep to the right = đi bên phải"), I("Let's meet @@ the bus stop at 7 a.m.", "at", "at + điểm hẹn cụ thể (at the bus stop)"),
 I("The bus stopped, and all the passengers got @@ and walked home.", "off", "get off = xuống xe"), I("Don't stick your hand out @@ the window.", "of", "stick sth out of sth"),
 I("Hurry up! We must be there in time @@ the concert.", "for", "in time for + N"), I("You should pay attention @@ the road signs.", "to", "pay attention to = chú ý đến")]
W1 = [
 I("Cyclists should ride @@ near busy crossroads.", "safely", "trạng từ bổ nghĩa cho động từ “ride”", w="safe"),
 I("This road becomes much @@ after the old bridge.", "narrower", "much + so sánh hơn: narrow → narrower", w="narrow"),
 I("Fast traffic can be @@ for young pedestrians.", "dangerous", "sau “be” cần tính từ", w="danger"),
 I("Please cross the road @@ at the zebra crossing.", "carefully", "trạng từ bổ nghĩa cho động từ “cross”", w="careful"),
 I("The city centre is often @@ during rush hour.", "crowded", "sau “is” cần tính từ: crowded = đông đúc", w="crowd"),
 I("Road @@ is very important for young children.", "safety", "road safety = an toàn giao thông (danh từ làm chủ ngữ)", w="safe"),
 I("My uncle had an accident because he drove @@.", "carelessly", "trạng từ bổ nghĩa cho “drove”; gây tai nạn → bất cẩn", w="care"),
 I("@@ must wear helmets when they ride their bikes.", "Cyclists", "chủ ngữ chỉ người, số nhiều (they)", w="cycle"),
 I("The bus @@ asked the passengers to sit down.", "driver", "danh từ chỉ người: tài xế", w="drive"),
 I("There are many @@ signs on mountain roads.", "warning", "warning signs = biển cảnh báo", w="warn"),
 I("The @@ of the town has doubled in ten years.", "population", "the + danh từ + of: dân số", w="populate"),
 I("Using a phone while cycling is @@. Don't do it!", "unsafe", "“Don't do it!” → không an toàn", w="safe"),
 I("The road is very @@, so the journey is not comfortable.", "bumpy", "very + tính từ: bumpy = xóc", w="bump"),
 I("Traffic jams are usually worse in densely @@ areas.", "populated", "densely populated = đông dân cư", w="population"),
 I("What is the @@ between your house and the bus stop?", "distance", "the distance between A and B", w="distant"),
 I("The council wants a @@ in the number of private cars.", "reduction", "a + danh từ: a reduction in = sự cắt giảm", w="reduce"),
 I("Some @@ don't slow down when they drive past our school.", "motorists", "some + danh từ số nhiều chỉ người lái ô tô", w="motor"),
 I("On wet roads, motorbike riders should go @@.", "cautiously", "trạng từ bổ nghĩa cho động từ “go”", w="caution"),
 I("@@ is a cheap and healthy way to get to school.", "Cycling", "V-ing làm chủ ngữ", w="cycle"),
 I("The road sign was behind a tree, so it was almost @@ to drivers.", "invisible", "bị cây che → không nhìn thấy được", w="visible"),
 I("Traffic @@ in the city centre is getting worse every year.", "congestion", "traffic congestion = tắc nghẽn giao thông", w="congested"),
 I("He had to pay a fine because he @@ the traffic rules.", "disobeyed", "nộp phạt → không tuân theo; quá khứ (had to)", w="obey"),
 I("The number of road @@ went down last month.", "accidents", "the number of + danh từ số nhiều", w="accidental"),
 I("Please walk on the pavement. It is @@ than walking on the road.", "safer", "than → so sánh hơn: safer", w="safe"),
 I("A sudden @@ can make other cyclists fall.", "movement", "a + tính từ + danh từ", w="move"),
 I("The motorbike turned @@ in front of a bus.", "dangerously", "trạng từ bổ nghĩa cho “turned”", w="danger"),
]
