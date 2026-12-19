# -*- coding: utf-8 -*-
# PHẦN BÀI TẬP 1: Phát âm · Từ vựng · Word form
# mcq: dict(o=[...], a=index đúng trong danh sách GỐC (trước khi xáo), g=giải thích, q=câu hỏi, p=IPA, keep=không xáo đáp án)
def M(q, o, a, g='', **kw): d = dict(t='mcq', q=q, o=o, a=a, g=g); d.update(kw); return d
def I(q, a, g='', **kw):
    d = dict(t='input', q=q, a=a if isinstance(a, list) else [a], g=g); d.update(kw); return d

# ---------- P1 /bl/ – /kl/ ----------
P1 = [
 ("My father usually has a cup of <u>bl</u>ack coffee for breakfast.", "bl", "black"),
 ("His eyes were bright <u>bl</u>ue.", "bl", "blue"),
 ("Take a deep breath and <u>bl</u>ow out the candles on the birthday cake.", "bl", "blow"),
 ("Today she is wearing a white silk <u>bl</u>ouse.", "bl", "blouse"),
 ("He became completely <u>bl</u>ind after the car accident.", "bl", "blind"),
 ("She's so <u>cl</u>ever with her hands.", "kl", "clever"),
 ("Do you like <u>cl</u>assical music?", "kl", "classical"),
 ("\"Oh, dear! You <u>bl</u>inked just as I took the photograph!\"", "bl", "blinked"),
 ("He was <u>cl</u>imbing up the wall.", "kl", "climbing"),
 ("The apple tree is covered in <u>bl</u>ossoms.", "bl", "blossoms"),
 ("Please <u>cl</u>ose the window. It's cold.", "kl", "close"),
 ("We <u>cl</u>ean the beach every Sunday morning.", "kl", "clean"),
]

# ---------- P2 Sounds ----------
P2 = [
 M('', ["r<u>e</u>duce", "r<u>e</u>lease", "for<u>e</u>st", "proc<u>e</u>ss"], 3, "proc<b>e</b>ss /e/ · còn lại /ɪ/",
   p=["/rɪˈdjuːs/", "/rɪˈliːs/", "/ˈfɒrɪst/", "/ˈprəʊses/"], m=["giảm", "thải ra", "rừng", "quá trình"]),
 M('', ["c<u>u</u>tting", "r<u>u</u>bbish", "harmf<u>u</u>l", "s<u>u</u>bstance"], 2, "harmf<b>u</b>l /ə/ (âm yếu, có thể nuốt) · còn lại /ʌ/",
   p=["/ˈkʌtɪŋ/", "/ˈrʌbɪʃ/", "/ˈhɑːmfl/", "/ˈsʌbstəns/"], m=["việc cắt, chặt", "rác", "có hại", "chất"]),
 M('', ["r<u>i</u>sk", "w<u>i</u>ld", "hab<u>i</u>tat", "p<u>i</u>ck"], 1, "w<b>i</b>ld /aɪ/ · còn lại /ɪ/",
   p=["/rɪsk/", "/waɪld/", "/ˈhæbɪtæt/", "/pɪk/"], m=["rủi ro", "hoang dã", "môi trường sống", "nhặt"]),
 M('', ["l<u>o</u>ck", "st<u>o</u>p", "n<u>o</u>vel", "c<u>o</u>me"], 3, "c<b>o</b>me /ʌ/ · còn lại /ɒ/",
   p=["/lɒk/", "/stɒp/", "/ˈnɒvl/", "/kʌm/"], m=["khoá", "dừng", "tiểu thuyết", "đến"]),
 M('', ["s<u>a</u>ve", "prepar<u>a</u>tion", "bec<u>a</u>me", "sign<u>a</u>ture"], 3, "sign<b>a</b>ture /ə/ · còn lại /eɪ/",
   p=["/seɪv/", "/ˌprepəˈreɪʃn/", "/bɪˈkeɪm/", "/ˈsɪɡnətʃə(r)/"], m=["tiết kiệm; cứu", "sự chuẩn bị", "đã trở thành", "chữ ký"]),
 M('', ["<u>a</u>bsorb", "cor<u>a</u>l", "saol<u>a</u>", "torn<u>a</u>do"], 3, "torn<b>a</b>do /eɪ/ · còn lại /ə/",
   p=["/əbˈzɔːb/", "/ˈkɒrəl/", "/ˈsaʊlə/", "/tɔːˈneɪdəʊ/"], m=["hấp thụ", "san hô", "sao la", "lốc xoáy"]),
 M('', ["torn<u>a</u>do", "f<u>a</u>ce", "m<u>a</u>rine", "s<u>a</u>ve"], 2, "m<b>a</b>rine /ə/ · còn lại /eɪ/",
   p=["/tɔːˈneɪdəʊ/", "/feɪs/", "/məˈriːn/", "/seɪv/"], m=["lốc xoáy", "khuôn mặt", "thuộc về biển", "tiết kiệm; cứu"]),
 M('', ["r<u>i</u>sk", "w<u>i</u>ldlife", "t<u>i</u>tle", "t<u>i</u>me"], 0, "r<b>i</b>sk /ɪ/ · còn lại /aɪ/",
   p=["/rɪsk/", "/ˈwaɪldlaɪf/", "/ˈtaɪtl/", "/taɪm/"], m=["rủi ro", "động vật hoang dã", "tiêu đề", "thời gian"]),
 M('', ["imp<u>a</u>ct", "h<u>a</u>bitat", "bl<u>a</u>st", "bl<u>a</u>nk"], 2, "bl<b>a</b>st /ɑː/ (giọng Anh) · còn lại /æ/",
   p=["/ˈɪmpækt/", "/ˈhæbɪtæt/", "/blɑːst/", "/blæŋk/"], m=["tác động", "môi trường sống", "vụ nổ; luồng (gió)", "trống, để trống"]),
 M('', ["con<u>s</u>ume", "con<u>s</u>erve", "re<u>s</u>ident", "<u>s</u>ource"], 2, "re<b>s</b>ident /z/ · còn lại /s/ <i>(đã sửa: file gốc ghi B, nhưng conserve /kənˈsɜːv/ đọc /s/)</i>",
   p=["/kənˈsjuːm/", "/kənˈsɜːv/", "/ˈrezɪdənt/", "/sɔːs/"], m=["tiêu thụ", "bảo tồn", "cư dân", "nguồn"], fix=True),
]

# ---------- P3 Stress ----------
P3 = [
 M('', ["pollution", "protection", "interest", "announcement"], 2, "interest nhấn âm 1 · còn lại âm 2",
   p=["/pəˈluːʃn/", "/prəˈtekʃn/", "/ˈɪntrəst/", "/əˈnaʊnsmənt/"], m=["sự ô nhiễm", "sự bảo vệ", "sự quan tâm", "thông báo"]),
 M('', ["destroy", "contain", "detail", "reduce"], 2, "detail nhấn âm 1 · còn lại âm 2",
   p=["/dɪˈstrɔɪ/", "/kənˈteɪn/", "/ˈdiːteɪl/", "/rɪˈdjuːs/"], m=["phá huỷ", "chứa", "chi tiết", "giảm"]),
 M('', ["effective", "habitat", "animal", "national"], 0, "effective nhấn âm 2 · còn lại âm 1",
   p=["/ɪˈfektɪv/", "/ˈhæbɪtæt/", "/ˈænɪml/", "/ˈnæʃnəl/"], m=["hiệu quả", "môi trường sống", "động vật", "thuộc quốc gia"]),
 M('', ["wildlife", "before", "habit", "notice"], 1, "before nhấn âm 2 · còn lại âm 1",
   p=["/ˈwaɪldlaɪf/", "/bɪˈfɔː(r)/", "/ˈhæbɪt/", "/ˈnəʊtɪs/"], m=["động vật hoang dã", "trước", "thói quen", "thông báo; để ý"]),
 M('', ["diverse", "unsafe", "marine", "harmful"], 3, "harmful nhấn âm 1 · còn lại âm 2",
   p=["/daɪˈvɜːs/", "/ʌnˈseɪf/", "/məˈriːn/", "/ˈhɑːmfl/"], m=["đa dạng", "không an toàn", "thuộc về biển", "có hại"]),
 M('', ["community", "conservation", "contain", "protect"], 1, "conservation nhấn âm 3 · còn lại âm 2",
   p=["/kəˈmjuːnəti/", "/ˌkɒnsəˈveɪʃn/", "/kənˈteɪn/", "/prəˈtekt/"], m=["cộng đồng", "sự bảo tồn", "chứa", "bảo vệ"]),
 M('', ["renewable", "resident", "species", "wildlife"], 0, "renewable nhấn âm 2 · còn lại âm 1",
   p=["/rɪˈnjuːəbl/", "/ˈrezɪdənt/", "/ˈspiːʃiːz/", "/ˈwaɪldlaɪf/"], m=["có thể tái tạo", "cư dân", "loài", "động vật hoang dã"]),
 M('', ["forget", "remember", "discussion", "carry"], 3, "carry nhấn âm 1 · còn lại âm 2",
   p=["/fəˈɡet/", "/rɪˈmembə(r)/", "/dɪˈskʌʃn/", "/ˈkæri/"], m=["quên", "nhớ", "cuộc thảo luận", "mang, vác"]),
 M('', ["diverse", "courage", "environment", "provide"], 1, "courage nhấn âm 1 · còn lại âm 2",
   p=["/daɪˈvɜːs/", "/ˈkʌrɪdʒ/", "/ɪnˈvaɪrənmənt/", "/prəˈvaɪd/"], m=["đa dạng", "lòng can đảm", "môi trường", "cung cấp"]),
 M('', ["reduce", "pollute", "oxygen", "consume"], 2, "oxygen nhấn âm 1 · còn lại âm 2",
   p=["/rɪˈdjuːs/", "/pəˈluːt/", "/ˈɒksɪdʒən/", "/kənˈsjuːm/"], m=["giảm", "gây ô nhiễm", "khí ô-xi", "tiêu thụ"]),
]

# ---------- V1 Picture → word (mới) ----------
V1 = [  # (emoji, câu có @@, đáp án, nghĩa)
 ("267b", "We should @@ paper, glass and cans.", "recycle", "tái chế"),
 ("1f43c", "The giant panda is an @@ species.", "endangered", "có nguy cơ tuyệt chủng"),
 ("1fab8", "@@ reefs are home to many sea animals.", "coral", "san hô"),
 ("1f463", "Cycling helps reduce our carbon @@.", "footprint", "dấu chân"),
 ("2620", "Factories release @@ chemicals into rivers.", "toxic", "độc hại"),
 ("1f6af", "Don't @@ in the park. Use the bins!", "litter", "xả rác"),
 ("1fa93", "People shouldn't cut @@ too many trees.", "down", "chặt (cây) xuống"),
 ("1f4a1", "Too many bright lights in cities cause @@ pollution.", "light", "ánh sáng"),
 ("1f4f4", "Remember to turn @@ devices when you are not using them.", "off", "tắt"),
 ("1f9a4", "The dodo bird went into @@ in the 17th century.", "extinction", "sự tuyệt chủng"),
]

# ---------- V2 Meanings (3 lựa chọn) ----------
V2 = [
 M("<b>habitat</b>", ["the place where people live", "the place where a tribe lives", "the place where a type of plant or animal lives"], 2,
   "habitat = nơi một loài động/thực vật sinh sống", m=["nơi con người sống", "nơi một bộ tộc sống", "nơi một loài cây/con vật sống"]),
 M("<b>ecosystem</b>", ["the way that someone behaves", "the way in which a person or a group of people lives and works", "the way living and non-living things in a particular area are related to each other"], 2,
   "ecosystem = hệ sinh thái: mối quan hệ giữa sinh vật và môi trường không sống trong một khu vực", m=["cách một người cư xử", "lối sống, cách làm việc của một người/nhóm người", "mối quan hệ giữa vật sống và không sống trong một vùng"]),
 M("<b>pollution</b>", ["the process of making water, air, soil, etc. dirty", "the process of making water, air, soil, etc. clean", "the act of protecting someone or something"], 0,
   "pollution = quá trình làm bẩn nước, không khí, đất…", m=["quá trình làm bẩn nước, không khí, đất…", "quá trình làm sạch nước, không khí, đất…", "hành động bảo vệ ai/cái gì"]),
 M("<b>global warming</b>", ["the increase in temperature of the earth's atmosphere", "the decrease in temperature of the earth's atmosphere", "the process of picking up and recycling rubbish"], 0,
   "global warming = sự tăng nhiệt độ của bầu khí quyển trái đất", m=["sự tăng nhiệt độ khí quyển trái đất", "sự giảm nhiệt độ khí quyển trái đất", "việc nhặt và tái chế rác"]),
 M("<b>endangered species</b>", ["animals living in a natural environment", "animals facing a high risk of extinction in the wild", "creatures and plants living in the sea"], 1,
   "endangered species = loài có nguy cơ tuyệt chủng cao", m=["động vật sống trong môi trường tự nhiên", "động vật có nguy cơ tuyệt chủng cao", "sinh vật và thực vật sống dưới biển"]),
 M("<b>environmental protection</b>", ["the way to build a campfire", "the act of cutting down trees", "the practice of protecting the natural environment"], 2,
   "environmental protection = việc bảo vệ môi trường tự nhiên", m=["cách đốt lửa trại", "hành động chặt cây", "việc bảo vệ môi trường tự nhiên"]),
]

# ---------- V3 Word box ----------
V3_BANK = ["diverse", "dioxide", "footprint", "substances", "reduce", "endangered", "marine", "effect", "wildlife", "habitats", "oxygen", "extinct"]
V3 = [
 I("The ecosystem in Con Dao National Park is very @@ with thousands of species.", "diverse", "very + tính từ → diverse (đa dạng)"),
 I("Do trees help absorb carbon @@?", "dioxide", "carbon dioxide = khí CO₂ (cây hấp thụ CO₂, thải ra oxygen)"),
 I("Walking and cycling are effective ways to reduce our carbon @@.", "footprint", "carbon footprint = lượng khí CO₂ một người thải ra"),
 I("Some toxic @@ from factories are usually released into rivers.", "substances", "toxic + danh từ số nhiều (động từ “are”) → substances (các chất)"),
 I("We should @@ the consumption of single-use products such as plastic bottles and bags.", "reduce", "should + V nguyên mẫu → reduce (giảm)"),
 I("The dugong is an @@ animal.", "endangered", "an + tính từ bắt đầu bằng nguyên âm → endangered (có nguy cơ tuyệt chủng)"),
 I("The @@ animals are dying because of trash dumped into the ocean.", "marine", "the + tính từ + danh từ; liên quan đại dương → marine (thuộc về biển)"),
 I("Air pollution has a harmful @@ on our life.", "effect", "have an effect on sth = có ảnh hưởng tới"),
 I("A national park is a special area for the protection of the environment and @@.", "wildlife", "the environment and wildlife = môi trường và động vật hoang dã"),
 I("@@ of animals are damaged by human activities.", "Habitats", "Động từ “are” → danh từ số nhiều: Habitats (môi trường sống)"),
]

# ---------- V4 Vocabulary MCQ ----------
V4 = [
 M("We should ___ our carbon footprint to protect the environment.", ["pollute", "protect", "reduce", "endanger"], 2, "reduce our carbon footprint = giảm lượng khí CO₂ mình thải ra"),
 M("You should turn off devices that you are not using to ___ electricity.", ["save", "reuse", "release", "turn"], 0, "save electricity = tiết kiệm điện"),
 M("\"Carbon footprint\" is the amount of carbon dioxide that we ___ into the environment.", ["stop", "plant", "recycle", "release"], 3, "release sth into the environment = thải cái gì ra môi trường"),
 M("People shouldn't throw away single-use products but ___ them.", ["endanger", "recycle", "protect", "pollute"], 1, "not throw away … but recycle = không vứt đi mà tái chế"),
 M("They can ___ campfires on the beach near the hotel.", ["volunteer", "cut", "build", "litter"], 2, "build a campfire = đốt lửa trại"),
 M("The people in my village often ___ down trees to build houses.", ["cut", "pollute", "avoid", "release"], 0, "cut down trees = chặt cây"),
 M("You shouldn't dump the rubbish into the river to reduce ___ pollution.", ["air", "water", "carbon", "campfire"], 1, "rác đổ xuống sông → water pollution (ô nhiễm nước)"),
 M("Forests help release oxygen and absorb ___.", ["carbon dioxide", "global warming", "environmental protection", "water pollution"], 0, "rừng thải oxygen, hấp thụ carbon dioxide"),
 M("We can take part in activities like picking ___ rubbish and planting trees to protect nature.", ["up", "about", "down", "to"], 0, "pick up rubbish = nhặt rác <i>(đã thêm “rubbish” cho câu rõ nghĩa)</i>"),
 M("A number of cleaning products contain ___ chemicals.", ["safeful", "helpful", "harmful", "hopeful"], 2, "harmful chemicals = hoá chất có hại (“safeful” không tồn tại)"),
 M("The gases from the exhausts of cars have also increased ___ pollution in most cities.", ["land", "sand", "water", "air"], 3, "khí thải ô tô → air pollution (ô nhiễm không khí)"),
 M("The death rate would ___ if hygienic conditions were improved.", ["decrease", "increase", "be", "up"], 0, "điều kiện vệ sinh tốt hơn → tỉ lệ tử vong giảm (decrease)"),
 M("When radiation goes into the land, air or water, it is called radioactive ___.", ["pollution", "polluted", "pollutants", "polluting"], 0, "radioactive (adj) + danh từ → pollution"),
 M("Too much use of electric lights in cities may ___ light pollution.", ["go", "result", "cause", "lead"], 2, "cause + N (gây ra); result in / lead to mới đi với danh từ"),
 M("___ pollution is the contamination of lakes, rivers, oceans, or groundwater, usually by human activities.", ["Soil", "Air", "Noise", "Water"], 3, "lakes, rivers, oceans → Water pollution"),
 M("Land pollution happens when human activities ___ the Earth's surface.", ["cover", "destroy", "damages", "cause"], 1, "human activities (số nhiều) + destroy (phá huỷ); “damages” sai chia động từ"),
 M("The sight of too many telephone poles, advertising billboards or shop signs may cause ___ pollution.", ["visual", "vision", "visualize", "visible"], 0, "visual pollution = ô nhiễm thị giác (cần tính từ)"),
 M("People don't care much about the environment, so they keep ___ it worse.", ["made", "making", "to make", "make"], 1, "keep + V-ing = cứ tiếp tục làm gì"),
 M("Land pollution is responsible for damage done ___ natural habitat of animals.", ["with", "for", "to", "of"], 2, "damage (done) to sth = sự thiệt hại cho cái gì"),
 M("Americans throw ___ twenty-eight and a half million tons of plastic in landfills every year.", ["in", "at", "to", "away"], 3, "throw away = vứt bỏ"),
 M("Scientists have come up ___ new ways of saving energy.", ["with", "on", "to", "out"], 0, "come up with = nghĩ ra"),
 M("Thousands of people were exposed ___ radiation when the nuclear plant exploded.", ["in", "at", "to", "away"], 2, "be exposed to = tiếp xúc với"),
 M("Waste water from many factories which is dumped ___ water bodies directly causes water pollution.", ["on", "into", "out", "by"], 1, "dump sth into … = đổ cái gì vào …"),
 M("___ fumes from these vehicles are serious air pollutants.", ["Poisonously", "Poison", "Poisonous", "Poisons"], 2, "tính từ + danh từ fumes → Poisonous (độc)"),
 M("Air pollution occurs when the atmosphere contains gases, dust, or fumes in ___ amounts.", ["unharmed", "harmless", "harm", "harmful"], 3, "in harmful amounts = với lượng có hại (cần tính từ mang nghĩa xấu)"),
 M("She suffered ___ a serious disease because of drinking contaminated water for a long time.", ["in", "at", "to", "from"], 3, "suffer from = mắc (bệnh), chịu đựng"),
 M("We hope more people join our ___ programme.", ["environment", "environmental", "environmentalist", "environmentally"], 1, "our + tính từ + danh từ → environmental programme <i>(đã sửa: file gốc ghi A)</i>", fix=True),
 M("Harmful gases like nitrogen oxides and sulphur oxides are ___ into the atmosphere during the burning of fossil fuels.", ["releases", "released", "release", "releasing"], 1, "bị động: are + V3 → are released"),
 M("The ___ of air pollution are alarming.", ["effective", "affect", "effect", "effects"], 3, "The + danh từ, động từ “are” → số nhiều effects"),
 M("Renewable ___ of energy, such as solar and wind power, are crucial for a sustainable future.", ["sources", "pollutions", "consumption", "permission"], 0, "renewable sources of energy = các nguồn năng lượng tái tạo"),
 M("We should be mindful of our carbon ___ and seek ways to reduce it.", ["handprint", "printer", "fingerprint", "footprint"], 3, "carbon footprint = dấu chân các-bon"),
 M("The loss of habitat and climate change contribute to the ___ of species.", ["extinct", "exit", "extinction", "extincted"], 2, "the + danh từ + of → extinction (sự tuyệt chủng)"),
]

# ---------- V5 Synonyms / V6 Antonyms ----------
V5 = [
 M("It is <u>important</u> to contain and properly dispose of hazardous materials to prevent environmental contamination.", ["crucial", "unnecessary", "unimportant", "careful"], 0, "important = crucial (quan trọng, cốt yếu)"),
 M("The government should strictly regulate and <u>permit</u> industrial activities to minimize their impact on the environment.", ["dismiss", "allow", "protect", "reduce"], 1, "permit = allow (cho phép)"),
 M("The residents of the community actively <u>participate</u> in environmental conservation efforts.", ["throw", "ignore", "impact", "take part"], 3, "participate in = take part in (tham gia)"),
 M("Protecting the environment is crucial for maintaining a <u>diverse</u> range of ecosystems.", ["varied", "same", "similar", "polluted"], 0, "diverse = varied (đa dạng)"),
 M("The release of <u>toxic</u> chemicals into the environment poses a serious threat to ecosystems and human health.", ["harmless", "deadly", "natural", "useful"], 1, "toxic ≈ deadly (độc, gây chết người) <i>(đã thay 3 phương án nhiễu cho rõ hơn)</i>"),
]
V6 = [
 M("We should <u>save</u> energy by using energy-efficient appliances.", ["store", "waste", "renew", "keep"], 1, "save (tiết kiệm) ≠ waste (lãng phí)"),
 M("It is our responsibility to <u>protect</u> the environment and preserve it for future generations.", ["destroy", "cover", "keep", "contain"], 0, "protect (bảo vệ) ≠ destroy (phá huỷ)"),
 M("Implementing measures to <u>reduce</u> greenhouse gas emissions is crucial in combating climate change.", ["decrease", "cut down", "minimize", "increase"], 3, "reduce (giảm) ≠ increase (tăng)"),
 M("Remember to <u>turn off</u> lights and electronic devices when they are not in use.", ["switch on", "turn down", "go over", "go away"], 0, "turn off (tắt) ≠ switch on (bật)"),
 M("Cleaning up <u>polluted</u> water sources is a challenging task.", ["contaminated", "dirty", "pure", "toxic"], 2, "polluted (bị ô nhiễm) ≠ pure (trong sạch)"),
]

# ---------- V7 Prepositions (nhiều chỗ trống: a = 'for … of') ----------
V7 = [
 I("Coal power stations release sulfur dioxide @@ the atmosphere.", "into", "release sth into = thải vào"),
 I("National parks play a key role @@ saving the environment.", "in", "play a key role in = đóng vai trò quan trọng trong"),
 I("What type of effect does water pollution have @@ our life?", "on", "have an effect on = có ảnh hưởng đến"),
 I("Forests provide a habitat @@ hundreds of species @@ plants and animals.", "for … of", "provide sth for sb/sth · species of = loài …"),
 I("Technology is already playing a key role @@ environmental protection.", "in", "play a key role in"),
 I("There is a nice play area @@ the children.", "for", "for sb = dành cho ai"),
 I("The regions are home @@ bears and mountain lions.", "to", "be home to = là nơi sinh sống của"),
 I("I'd like to emphasize the importance @@ protecting endangered species.", "of", "the importance of = tầm quan trọng của"),
 I("Avoid dumping waste @@ lakes and rivers!", "into", "dump sth into"),
 I("Remember to turn @@ devices when you are not using them.", "off", "turn off = tắt"),
 I("Toxic chemicals continue to be dumped @@ the river.", "into", "be dumped into"),
 I("Orange juice is rich @@ vitamin C.", "in", "be rich in = giàu (chất gì)"),
 I("The pools provide a rich habitat @@ water plants.", "for", "a habitat for = môi trường sống cho"),
 I("The first Earth Day started @@ 1970 @@ America.", "in … in", "in + năm · in + quốc gia"),
 I("Picking @@ litter makes our environment clean.", "up", "pick up = nhặt"),
 I("People are becoming more aware @@ environmental issues.", "of", "be aware of = nhận thức về"),
 I("The new road will cause a loss @@ beauty in the landscape.", "of", "a loss of sth = sự mất đi cái gì <i>(đã sửa câu + key: file gốc “a loss in”)</i>", fix=True),
 I("Endangered animals in the wild are facing a high risk @@ extinction.", "of", "a risk of = nguy cơ"),
 I("After cleaning @@ everything @@ the campsite, we left.", "up … at", "clean up = dọn sạch · at the campsite = ở khu cắm trại"),
 I("We shouldn't cut @@ too many trees.", "down", "cut down = chặt (cây)"),
]

# ---------- W1 Word form (gốc) ----------
W1 = [
 I("We need to @@ our oceans by reducing plastic waste and overfishing.", "protect", "need to + V → protect (bảo vệ)", w="protection"),
 I("Pesticides and chemical fertilizers can be @@ to both the environment and human health.", "toxic", "be + tính từ → toxic (độc hại)", w="toxicity"),
 I("Her younger sister can be @@ when she behaves naughtily.", "annoying", "cô em cư xử nghịch ngợm → gây khó chịu cho người khác: annoying <i>(đã sửa: file gốc ghi annoyed)</i>", w="annoy", fix=True),
 I("You must read the @@ carefully before you use the new oven.", "instructions", "the + danh từ → instructions (hướng dẫn sử dụng)", w="instruct"),
 I("We were taken aback at the @@ changes in our village; each home owns a computer now.", "dramatic", "the + tính từ + danh từ → dramatic (đáng kể, mạnh mẽ)", w="drama"),
 I("It is always @@ to watch the cubs at play.", "interesting", "It is + tính từ (V-ing: gây hứng thú) → interesting", w="interest"),
 I("My mother advised me to be careful in my @@ of friends.", "choice", "my + danh từ → choice (sự lựa chọn)", w="choose"),
 I("The @@ makes everybody very drowsy during the lesson in class.", "heat", "The + danh từ → heat (cái nóng)", w="hot"),
 I("The couple came here at the special @@ of the prime minister.", "invitation", "the special + danh từ → invitation (lời mời)", w="invite"),
 I("Please @@ the volume of your voice. I can even hear you from next door.", "lower", "Câu mệnh lệnh: Please + V → lower (hạ thấp)", w="low"),
 I("These men are armed and @@, and should not be approached.", "dangerous", "and nối 2 tính từ → dangerous", w="danger"),
 I("The latest @@ of this book contains many illustrative pictures.", "edition", "The latest + danh từ → edition (lần xuất bản)", w="edit"),
 I("The giant panda is an @@ species due to habitat loss and poaching.", "endangered", "an + tính từ + species → endangered", w="danger"),
 I("The dodo bird went into @@ in the 17th century due to hunting and habitat destruction.", "extinction", "go into extinction = bị tuyệt chủng (sau giới từ cần danh từ)", w="extinct"),
 I("The rainforest is the @@ of many species of animals and plants.", "habitat", "the + danh từ + of → habitat (môi trường sống)", w="habitation"),
]
# ---------- W2 Word form (mới, từ của Unit 7) ----------
W2 = [
 I("Many factories @@ the rivers with toxic waste.", "pollute", "Chủ ngữ số nhiều, hiện tại đơn → pollute", w="pollution"),
 I("We need to find ways to @@ the use of plastic bags.", "reduce", "to + V → reduce", w="reduction"),
 I("Many animals are in @@ of extinction because of hunting.", "danger", "be in danger of = có nguy cơ", w="dangerous"),
 I("Plastic bags are very @@ to marine animals.", "harmful", "very + tính từ; nghĩa xấu → harmful", w="harm"),
 I("Some bottles are @@, so we can use them again.", "reusable", "be + tính từ; dùng lại được → reusable", w="use"),
 I("These notebooks are made from @@ paper.", "recycled", "tính từ (V3) + danh từ → recycled paper (giấy tái chế)", w="recycle"),
 I("Con Dao is famous for the @@ of its marine life.", "diversity", "the + danh từ + of → diversity (sự đa dạng)", w="diverse"),
 I("My uncle is an @@ who works hard to protect forests.", "environmentalist", "an + danh từ chỉ người → environmentalist (nhà môi trường học)", w="environment"),
 I("Walking to school is an @@ way to reduce air pollution.", "effective", "an + tính từ + way → effective (hiệu quả)", w="effect"),
 I("Smoke from factories is @@ to people's health.", "poisonous", "be + tính từ → poisonous (độc)", w="poison"),
 I("We should avoid @@ water and electricity.", "wasting", "avoid + V-ing → wasting", w="waste"),
 I("The government should do more to @@ endangered animals.", "protect", "to + V → protect", w="protection"),
]
