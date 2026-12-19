# -*- coding: utf-8 -*-
# PHẦN BÀI TẬP 3: Nghe · Nói · Đọc · Viết
from c_ex1 import M, I

# ---------- Listening (thứ tự câu giữ nguyên theo băng) ----------
L1_SCRIPT = ("I hate pollution. It makes me really angry. I think pollution is greed. People don't care about the environment so they pollute the air just to make lots of money. "
 "Big companies are the worst. They pretend they're not polluting. They have the money to say they are \"green\". Pollution affects us all. We are all less healthy because of companies "
 "that pollute the air or our rivers. Everybody needs to think about how we can reduce the amount of pollution we create. Not using the car when we can walk is one way. Turning off lights "
 "we don't need is another. Barack Obama says he's going to do his best to help the Earth. I really hope he does because if pollution gets any worse, we'll be in seriously big trouble.")
L1 = [
 M("What does the speaker think about pollution?", ["Pollution is greed.", "Pollution is great.", "Pollution is good.", "Pollution is nothing."], 0, "“I think pollution is greed.” (greed = lòng tham)"),
 M("Who pretend they are not polluting?", ["Big factories", "Big companies", "Small factories", "Small companies"], 1, "“Big companies are the worst. They pretend they're not polluting.”"),
 M("Companies pollute the air or our ___.", ["mountains", "forests", "rivers", "lakes"], 2, "“companies that pollute the air or our rivers”"),
 M("What is Barack Obama going to do his best to help?", ["the sun", "the moon", "the atmosphere", "the Earth"], 3, "“Barack Obama says he's going to do his best to help the Earth.”"),
]
L2_SCRIPT = ("Climate change is one of the most worrying things for our planet. Many politicians and scientists say it is the biggest danger we face. I read almost every day that climate change "
 "is changing the Earth forever. Many species of animal, fish, insect, frog, etc. are dying. The ice caps in the Arctic and Antarctica are melting. Our weather is changing so places are "
 "getting warmer, or colder, or are having more and stronger hurricanes. We all need to do our bit so that climate change does not destroy us. It's important to cut down on things that "
 "produce greenhouse gases. These warm the planet and change the climate. Doing simple things like turning off lights and recycling paper all help.")
L2 = [
 M("What do many politicians and scientists consider to be the biggest danger we face?", ["Global warming / climate change", "Deforestation", "Pollution", "Overpopulation"], 0, "“Many politicians and scientists say it (climate change) is the biggest danger we face.”"),
 M("How is climate change affecting different species?", ["They are becoming more numerous.", "They are moving to new habitats.", "They are dying.", "They are growing larger."], 2, "“Many species of animal, fish, insect, frog… are dying.”"),
 M("What is happening to the ice caps in the Arctic and Antarctica?", ["They are growing thicker.", "They are melting.", "They are shifting to new locations.", "They are causing sea levels to drop."], 1, "“The ice caps in the Arctic and Antarctica are melting.”"),
 M("How is climate change affecting our weather?", ["It is making it rain less.", "It is causing less wind.", "It is making places warmer or colder.", "It is making earthquakes more common."], 2, "“places are getting warmer, or colder…”"),
 M("What can individuals do to help fight climate change?", ["Drive more cars.", "Cut down on things that produce greenhouse gases.", "Use more plastic bags.", "Leave lights on when not in use."], 1, "“It's important to cut down on things that produce greenhouse gases.”"),
]
L3_SCRIPT = ("Welcome to our club meeting. As you know, we are organising a Go Green Weekend event next Sunday. Before presenting the event schedule, let me briefly tell you about the teams and activities. "
 "There will be three teams. Each team will take care of one specific task. The Clean-up Team will be responsible for cleaning the central park in our town. They will pick up rubbish, bottles, "
 "plastic bags, anything that's lying around. They will also water small trees and flowers in the park. The Donation Team will collect used items from local people. Then they will have to sort "
 "and put them into the correct bags. This will make delivery much easier and will also help reach the people who need these items quickly. The Media Team will be responsible for reporting on "
 "the event. They will take photos of the activities during the event and post them on the club's website. They will also write a report which will summarise the results of the event and make "
 "suggestions for other club activities in the future.")
L3 = [
 I("Clean-up Team: clean the central @@", "park", "“cleaning the central park in our town”"),
 I("Clean-up Team: pick up rubbish, bottles, and @@ bags", "plastic", "“rubbish, bottles, plastic bags”"),
 I("Donation Team: @@ the items and put them into correct bags", "sort", "“they will have to sort and put them into the correct bags”"),
 I("Media Team: @@ photos of the event on the club's website", "post", "“take photos … and post them on the club's website”"),
 I("Media Team: make @@ for the club's future activities", "suggestions", "“make suggestions for other club activities in the future”"),
]

# ---------- Speaking ----------
S1 = [  # (A nói, [a, b], đáp án)
 ("Look at the river! The fish are dead.", ["I think it's because of water pollution.", "The water is polluting. Right?"], 0),
 ("Why are we worried about the air pollution?", ["Because we can't find the cause.", "Because more people will have breathing problems."], 1),
 ("Some factories dump waste into rivers.", ["The government must fine them heavily.", "We don't use the water from the rivers."], 0),
 ("Street lights are not very bright!", ["No problem. Bright street lights can cause light pollution.", "I think we need much brighter street lights. It's good for the environment."], 0),
 ("Do you know the effects of the increase in water temperatures?", ["The water becomes warmer, and aquatic animals will grow so fast.", "Some aquatic animals are unable to reproduce, I think."], 1),
 ("We can use water as much as we want.", ["Swimming pools need a lot of water. It's very cheap!", "No, we should save water for other people, too."], 1),
 ("Why do you keep the air conditioner at that temperature?", ["Well, it can save electricity.", "It's good for the plants in the room."], 0),
 ("How can we stop littering?", ["We should do something to make it greener.", "We can place dustbins in various places."], 1),
 ("Do you think graffiti is a good art?", ["We don't know when and where it started.", "Too much graffiti can cause visual pollution."], 1),
 ("Is acid rain harmful to us?", ["Certainly. It makes the water polluted.", "Those factories produce a lot of acid."], 0),
]
S2_Q = [
 "What do you mean by saying “endangered species loss”?",
 "What do you mean by “carbon footprint”? Is it the mark made by a person's foot?",
 "Could you explain what you mean by “single-use”?",
 "Could you give us an example of light pollution?",
 "I wonder if you could say that in a different way about desertification.",
 "I'm not quite sure what you mean that human activities may harm biodiversity.",
 "Could you be more specific about green products?",
 "I don't quite see what you mean that planting trees can save our environment.",
 "It sounds like what you're saying is using a lot of streetlights is not good. Is that right?",
 "When you say acid rain, what do you mean?",
]
S2_A = [  # A–J (giữ nguyên thứ tự gốc)
 "In other words, it can lead to light pollution, and we can't see the stars in the sky.",
 "To put it differently, it's rain that contains harmful chemicals from factory gases and it can damage crops and trees.",
 "To say this differently, human activities can make the environment imbalanced with the loss of some species.",
 "Sorry, let me explain that. Carbon footprint is a measurement of the amount of carbon dioxide that a person produces.",
 "Let me give an example of that. Too much use of electric lights in cities may cause light pollution.",
 "Let me explain that again. When we plant trees, we can make our environment clean and reduce pollution.",
 "Let me explain that. Endangered species loss means that the number of species is becoming smaller.",
 "Sorry, let me explain it again. They are produced with the minimum effects on the environment.",
 "Let me explain that in more detail. 'Single-use' refers to something that is made to be used once only.",
 "Let me put it in another way. When an area or a region becomes a desert, we call it desertification.",
]
S2_KEY = "GDIECJHFAB"   # câu 1→G, 2→D, 3→I, 4→E, 5→J, 6→C, 7→H, 8→F, 9→A, 10→B

# ---------- Reading 1: Cloze ----------
R1 = [
 ("Light pollution",
  "Light pollution is not {1} serious as water or air pollution. Moreover, it is the type of pollution that {2} more in cities than in rural areas. In the past, we could sit out at night and gaze at glittering stars in the sky and light from objects in outer space. Nowadays, cities are covered with lights from buildings, streets and advertising displays, many of which direct the lights up into the sky and into many unwanted places. The real problem is that it is very {3} to apply light to almost everything at night. Millions of tons of oil and coal {4} to produce the power to light the sky. Eye strain, loss of vision and stress are what people may get from light pollution. {5} light at night can harm our eyes and also harm the hormones that help us to see things properly.",
  [M('', ["more", "as", "much", "only"], 1, "so sánh bằng: not as/so + adj + as"),
   M('', ["happen", "occur", "occurs", "is occurred"], 2, "that thay cho “the type of pollution” (số ít) → occurs; occur không có bị động"),
   M('', ["waste", "wastes", "wasting", "wasteful"], 3, "very + tính từ → wasteful (lãng phí)"),
   M('', ["used", "using", "is used", "are used"], 3, "bị động, chủ ngữ số nhiều (millions of tons) → are used"),
   M('', ["Very much", "Too much", "Too many", "So many"], 1, "light không đếm được + quá nhiều (gây hại) → Too much")]),
 ("Rubbish on our beaches",
  "Have a walk on a beach, listen to the sound of the sea waves, {1} suddenly you see a lot of rubbish on the beach. Pollution takes away all the {2} of our beaches. I feel really annoyed when I see plastic bags lying on the sand, cigarette ends buried in the sand, and soda cans floating in the sea.<br><br>There are a lot of things that we can do. {3} we see rubbish, we should do our part in protecting the land by picking it up and throwing it in dustbins. Moreover, we can form some kind of organization that helps {4} the beaches. If everyone does their part, the beaches will be a wonderful and beautiful place. We need to start now {5} the beaches are damaged beyond repair.",
  [M('', ["or", "but", "and", "so"], 2, "liệt kê chuỗi hành động: walk…, listen…, and suddenly…"),
   M('', ["beauty", "beautiful", "beautifully", "being beautiful"], 0, "all the + danh từ → beauty"),
   M('', ["While", "If", "Unless", "Soon"], 1, "Điều kiện: NẾU thấy rác thì nên nhặt → If"),
   M('', ["cleaning up", "clean up", "cleaning off", "clean off"], 1, "help + V nguyên mẫu → clean up (dọn sạch)"),
   M('', ["before", "after", "until", "when"], 0, "bắt đầu ngay TRƯỚC KHI bãi biển bị huỷ hoại → before")]),
 ("Environmental awareness",
  "Environmental awareness is discussed and studied by many. However, to make an impact, we must be aware {1} the problems and solutions. We will start with what we are doing wrong and move toward what needs to be done to improve our environment. Some ways to take care of our environment are to practise {2}, follow proper garbage disposal rules, avoid using our cars too much and rely more on public transportation instead.<br><br>Every day we hear about how our planet is changing. The need for environmental protection arises {3} the changes in rising carbon dioxide levels, which cause drastic changes in our environment. The rising levels of carbon dioxide result in changes in the {4}. Carbon dioxide traps heat and makes it difficult for plants to grow. When a plant dies, more carbon dioxide is released {5} the air. This can cause more temperature changes and less oxygen in the air. To help slow down this process, we have to take care of the environment before it is too late.",
  [M('', ["of", "to", "off", "in"], 0, "be aware of = nhận thức về"),
   M('', ["recycle", "to recycle", "recycling", "to recycling"], 2, "practise + V-ing → recycling"),
   M('', ["to", "for", "with", "from"], 3, "arise from = nảy sinh từ"),
   M('', ["water", "soil", "carbon", "atmosphere"], 3, "CO₂ tăng → thay đổi bầu khí quyển (atmosphere), giữ nhiệt"),
   M('', ["in", "into", "on", "onto"], 1, "release sth into the air")]),
]

# ---------- Reading 2: MCQ ----------
R2 = [
 ("Three main kinds of pollution",
  "Pollution is any contamination of the environment which causes harm to the environment or the inhabitants of the environment. There are three main kinds of pollution.<br><br>"
  "<span data-ev='a1'>Air pollution can be caused by liquids, or gases that make the air harmful to breathe.</span> There are two main types of air pollution: primary and secondary. Primary pollutants enter the air directly, like smoke from factories and car exhaust. Secondary pollutants are chemicals that mix together to pollute the air, like mixtures of emissions from vehicles and factory smoke that change to form more dangerous pollutants in the air and sunlight.<br><br>"
  "<span data-ev='a3'>Soil pollution can be caused by pesticides, leakage from chemical tanks, oil spills, and other chemicals which get into the soil by dumping or accidental contamination.</span> Soil pollution can also cause water pollution when underground water becomes contaminated by coming into contact with the polluted soil.<br><br>"
  "<span data-ev='a4'>Water pollution can be caused by waste products, sewage, oil spills, and litter in streams, rivers, lakes, and oceans.</span> <span data-ev='a2'>Some scientists believe that water pollution is the largest cause of death and disease in the world, causing about 14,000 deaths in the world each day.</span><br><br>"
  "It is not possible for anyone to predict the exact timing and effects of global pollution and global climate change brought about by pollution. <span data-ev='a5'>There is general agreement by scientists that the global climate will continue to change, the intensity of weather effects will continue to increase, and some species of animals will become extinct.</span>",
  [M("What is the most suitable title for the passage?", ["Solutions to pollution", "Environmental issues", "Causes and effects of pollution", "Environmental impacts"], 2, "Bài nói nguyên nhân (caused by…) và hậu quả (death, climate change…) của ô nhiễm", ev=None),
   M("What kind of pollution is considered the cause of the most death and disease?", ["Air pollution", "Water pollution", "Soil pollution", "None of the above"], 1, "“water pollution is the largest cause of death and disease”", ev='a2', keep=True),
   M("What is NOT a cause of soil pollution?", ["Chemicals", "Pesticides", "Oil spills", "Exhaust fumes"], 3, "Exhaust fumes (khói xe) gây ô nhiễm không khí, không nằm trong danh sách gây ô nhiễm đất", ev='a3'),
   M("What kind of pollution may oil spills cause?", ["Air pollution", "Water pollution", "Soil pollution", "Both B and C are correct"], 3, "Oil spills có trong cả đoạn soil pollution và water pollution", ev='a4', keep=True),
   M("According to scientists, what is NOT an environmental effect caused by pollution?", ["Disappearance of the rainforests", "Intensity of weather effects", "Animal extinction", "Global climate change"], 0, "Đoạn cuối không nhắc đến rừng mưa nhiệt đới biến mất", ev='a5')]),
 ("Saving the Environment: One Home at a Time",
  "<span data-ev='b1'>Pollution can be seen not only throughout the world, but also in our own homes. It comes from household chemicals, the amount of water people use and the waste people produce and throw away.</span> What can be done to stop this pollution? Surprisingly, a person can help save the environment by doing simple things.<br><br>"
  "<span data-ev='b2'>First, we need to recycle, which allows products to be used over and over again.</span> Recycling can also reduce the number of trees cut down to produce paper products. <span data-ev='b5'><b>It</b> takes very little effort.</span> It is not hard to place plastic and glass bottles, aluminum cans and paper in a bin. Anyone can do it.<br><br>"
  "<span data-ev='b3'>Second, we need to control the amount of water used at home. It can be conserved by taking short showers instead of baths, repairing leaky faucets, using the dishwasher or washing machine only when fully loaded, or simply turning the faucet off while brushing your teeth.</span><br><br>"
  "Third, we need to reduce waste. We need to recycle whenever possible, but should also try to use this waste effectively. For example, grass clippings and food scraps can be made into compost for plants. <span data-ev='b4'>The average person produces 4.3 pounds of waste every day, but we can reduce that amount by recycling and reusing.</span><br><br>"
  "If we do our part in our own homes, we can help keep the planet from becoming more polluted.",
  [M("Pollution in our homes comes from the following sources EXCEPT ___.", ["water in rivers", "water used in households", "waste", "household chemicals"], 0, "Đoạn 1 chỉ nêu household chemicals, nước dùng trong nhà, rác thải", ev='b1'),
   M("Recycling can help us ___.", ["never cut down trees", "produce more paper products", "place garbage bins easily", "use products again and again"], 3, "“recycle, which allows products to be used over and over again”", ev='b2'),
   M("In order to save water, we can do all of the following things EXCEPT ___.", ["use the washing machine when it is half empty", "repair leaky faucets", "take short showers instead of baths", "turn the faucet off while brushing your teeth"], 0, "Bài nói chỉ dùng máy giặt khi đầy (fully loaded) <i>(đã viết lại phương án A cho rõ nghĩa)</i>", ev='b3'),
   M("Recycling helps to reduce waste because ___.", ["plants need to develop", "waste can be recycled and reused", "a person can do it in his home", "an average man produces compost for plants"], 1, "“we can reduce that amount by recycling and reusing”", ev='b4'),
   M("The word “It” in paragraph 2 refers to ___.", ["cutting down", "the number", "recycling", "effort"], 2, "It takes very little effort → việc tái chế (recycling)", ev='b5')]),
 ("Tourism in California",
  "<span data-ev='c5'>California has 8 national parks and 20 national forests, more than any other state.</span> <span data-ev='c1'>Yosemite National Park is one of the most visited parks. It is famous for its waterfalls and granite cliffs. Many rock climbers go to Yosemite to climb a rock wall named El Capitan.</span> <span data-ev='c2'>Point Reyes National Seashore is on a peninsula north of San Francisco.</span> It is a good place to see harbor seals, sea lions, and many kinds of birds. <span data-ev='c3'>Disneyland in Anaheim is another California tourist attraction.</span> This large amusement park was created by cartoonist Walt Disney. It features a fairyland castle, a haunted mansion, a jungle safari, and many other attractions and rides.<br><br>"
  "<span data-ev='c4'>San Diego has a world-famous zoo. As you wander through its Rain Forest Aviary, brightly colored tropical birds fly by. You will think you are on safari in its outdoor Wild Animal Park, north of San Diego. Sea World in San Diego is a great place to watch whales and dolphins perform.</span> California's sunny climate, long coastline, and natural beauty have made it the most popular tourist state in the United States.",
  [M("Yosemite National Park ___.", ["is famous for its kinds of birds", "is one of the 20 national parks in California", "interests rock climbers with El Capitan, a rock wall", "was created by a cartoonist"], 2, "“Many rock climbers go to Yosemite to climb a rock wall named El Capitan.”", ev='c1'),
   M("Just north of San Francisco, visitors can find ___.", ["Point Reyes National Seashore", "waterfalls and granite cliffs", "Disneyland", "the Wild Animal Park"], 0, "“Point Reyes National Seashore is on a peninsula north of San Francisco.” <i>(đã viết lại câu hỏi: bản gốc nói Point Reyes thuộc San Francisco là chưa chính xác)</i>", ev='c2'),
   M("Anaheim attracts many tourists with its ___.", ["El Capitan", "Wild Animal Park", "Sea World", "Disneyland"], 3, "“Disneyland in Anaheim is another California tourist attraction.”", ev='c3'),
   M("San Diego is worth visiting if you are ___.", ["a newly-married couple", "an animal lover", "an enthusiastic rock climber", "a movie fan"], 1, "San Diego: sở thú, chim nhiệt đới, Wild Animal Park, cá voi, cá heo → người yêu động vật", ev='c4'),
   M("Which of the following statements is true about California?", ["It has the most national parks and forests of the US states.", "Its Disneyland is the most famous national park.", "It attracts lots of tourists with its modern life.", "It is a peninsula north of the United States."], 0, "“8 national parks and 20 national forests, more than any other state”", ev='c5')]),
 ("Yellowstone National Park",
  "<span data-ev='d1'>Yellowstone National Park was established in 1872. Located in northwestern Wyoming and extending into Montana and Idaho, the park is known for its spectacular geysers, hot springs, canyons, and fossil forests. Yellowstone was the world's first national park.</span><br><br>"
  "<span data-ev='d5'>Yellowstone National Park <b>encompasses</b> a large area of unspoiled wilderness that is almost entirely forested.</span> The most common tree is the lodgepole pine, but other varieties of pine, as well as spruce, fir, and juniper are also found in Yellowstone.<br><br>"
  "The park is one of the largest wildlife sanctuaries in the United States. Among the more than 300 animal species found here are grizzly bears, elk, deer, antelope, moose, bighorn sheep, coyotes, and lynx. <span data-ev='d2'>During summer, thousands of wapiti, or American elk, graze in the park.</span> More than 1,300 bison, which almost became extinct in the park, roam the eastern sections. <span data-ev='d3'>Wolves, once thought to be a menace, were reintroduced to the park in 1995 after being hunted and trapped to the brink of extinction early in the 20th century.</span> Nearly 300 species of birds, including bald eagles, osprey, white pelicans, California gulls, and Canada geese, either live in or visit the park. The rare trumpeter swan also frequents the area and is protected within the park.",
  [M("Which statement is NOT true according to the passage?", ["Yellowstone was established in 1872.", "Yellowstone was the world's first national park.", "Yellowstone is located totally in northwestern Wyoming.", "Yellowstone is famous for its geysers, hot springs, canyons, and fossil forests."], 2, "Công viên kéo dài sang cả Montana và Idaho → không nằm hoàn toàn ở Wyoming", ev='d1'),
   M("What do wapiti do during summer?", ["They roam in the park.", "They visit the park.", "They graze in the park.", "They frequent the park."], 2, "“During summer, thousands of wapiti… graze in the park.”", ev='d2'),
   M("Which kind of animal almost became extinct early in the 20th century?", ["bison", "bald eagles", "trumpeter swans", "wolves"], 3, "“Wolves… hunted and trapped to the brink of extinction early in the 20th century”", ev='d3'),
   M("What is the purpose of the passage?", ["To discuss the dangers the plants of the park face", "To discuss the dangers the animals of the park face", "To show the bad condition of the park", "To give information about the park"], 3, "Bài giới thiệu thông tin chung về Yellowstone", ev=None),
   M("The word “encompasses” in paragraph 2 is closest in meaning to ___.", ["covers", "destroys", "avoids", "builds"], 0, "encompass a large area = bao phủ/bao gồm một vùng rộng → covers <i>(đã thay phương án: bản gốc có includes/has/contains cũng gần nghĩa nên mơ hồ)</i>", ev='d5', fix=True)]),
]

# ---------- Reading 3: True / False ----------
R3 = [
 ("Pollution in cities",
  "<span data-ev='e1'>Air pollution is a serious problem in many cities. Motor vehicles, factories and other sources create so much air pollution that it may hang in the air like dirty fog.</span> <span data-ev='e2'>Air pollution threatens the health of the people who live in cities.</span> <span data-ev='e3'>City wastes cause water pollution when they are poured into the waterways. These wastes kill fish and make some areas unfit for swimming.</span> <span data-ev='e4'>In addition, many large cities have difficulties in disposing of their garbage.</span> The amount of garbage grows each year, but places to put it are quickly filling up. <span data-ev='e5'>Citizens, governments, industries, scientists, and business people must work together in different ways to gradually reduce pollution.</span> For example, most cities have introduced recycling programmes.",
  [("Motor vehicles and factories are among the sources of air pollution.", True, 'e1'),
   ("Air pollution doesn't endanger people's health in cities.", False, 'e2'),
   ("Air pollution is the only environmental problem mentioned in this passage.", False, 'e3'),
   ("Garbage disposal is a problem in many large cities.", True, 'e4'),
   ("Everyone must cooperate to reduce pollution.", True, 'e5')]),
 ("Four types of pollution",
  "<span data-ev='f1'>Environmental pollution is one of the impacts of human activities on the Earth.</span> There are four types of pollution, namely, air pollution, soil pollution, water pollution and noise pollution.<br><br>"
  "<span data-ev='f2'>Most of the air pollution results from the burning of fossil fuels, motor vehicles, factories, aircraft and rockets. This can cause acid rain which damages water, soil, and plants. Air pollution also contributes to the greenhouse effect.</span><br><br>"
  "Soil pollution is a result of dumping plastic or other waste in the ground and the overuse of chemicals in growing crops. The long-term effects of soil pollution are contaminated vegetation and the decrease of soil fertility.<br><br>"
  "<span data-ev='f3'>Water pollution is a result of dumping pollutants such as oil and other chemicals in rivers, which makes the water unclean or contaminated. Rubbish blockages in rivers can also cause pollution.</span> The effects of water pollution include the destruction of rivers, lakes and the pollution of groundwater, surface water and seawater.<br><br>"
  "<span data-ev='f4'>Noise pollution is caused by loud and annoying sounds of motor vehicles, railways, aircraft and jet engines, factory machinery and musical instruments. It can cause stress and psychological and health problems for humans such as increased heart rate and hearing damage.</span><br><br>"
  "<span data-ev='f5'>Environmental pollution is becoming an increasingly serious problem that needs to be taken care of as soon as possible, not only for the sake of the environment, but also for the people that live in it.</span>",
  [("Environmental pollution results from natural disasters.", False, 'f1'),
   ("The greenhouse effect is a result of water pollution.", False, 'f2'),
   ("Oil, other chemicals and rubbish blockages in rivers make the water contaminated.", True, 'f3'),
   ("Noise pollution can increase heart rate and damage hearing.", True, 'f4'),
   ("Environmental pollution needs to be taken care of to protect the environment and the people that live in it.", True, 'f5')]),
 ("Switch to Green",
  "<span data-ev='g1'>In Australia it is now illegal to use traditional light bulbs.</span> The whole country is changing to low energy bulbs for their lights. This will reduce the amount of energy that each home uses and will obviously be better for the environment. And Australia is not the only country doing this. Will your country be next?<br><br>"
  "So, what are the advantages and disadvantages of using the new low energy bulbs? Of course, the main advantage is for the environment. If all houses in Viet Nam used these bulbs, the effects on the environment would be the same as taking three quarters of a million cars off the road. <span data-ev='g2'>Cost is another advantage. If we changed all the bulbs in our houses, we could cut our energy bills by fifty percent.</span><br><br>"
  "There are a few disadvantages, however. <span data-ev='g5'>The light that these bulbs give is not exactly the same as light from traditional bulbs. It's colder and whiter.</span> Some people don't like it very much. <span data-ev='g3'>Also, the light doesn't come on immediately. After switching on the light, you have to wait a short time.</span> <span data-ev='g4'>Another disadvantage for some people is that at the moment you can't make these bulbs give a stronger or weaker light by using a special switch.</span> But scientists say this will soon be possible.<br><br>"
  "But if we can help the environment by using these bulbs, are the disadvantages really such a problem?",
  [("In Australia you can choose which bulbs to use.", False, 'g1'),
   ("It's expensive to use low energy bulbs.", False, 'g2'),
   ("It takes longer for the light to come on.", True, 'g3'),
   ("The light from these bulbs is quite weak.", False, 'g4'),
   ("The light from traditional bulbs is different.", True, 'g5')]),
]
R3_G = {  # giải thích T/F
 'e1': "“Motor vehicles, factories and other sources create … air pollution”", 'e2': "“Air pollution threatens the health of the people who live in cities.”",
 'e3': "Bài còn nhắc water pollution và garbage (rác)", 'e4': "“many large cities have difficulties in disposing of their garbage”",
 'e5': "“Citizens, governments, industries… must work together”", 'f1': "Ô nhiễm là tác động của con người (human activities), không phải thiên tai",
 'f2': "Hiệu ứng nhà kính do AIR pollution gây ra", 'f3': "“dumping pollutants such as oil… makes the water unclean or contaminated. Rubbish blockages…”",
 'f4': "“increased heart rate and hearing damage”", 'f5': "“not only for the sake of the environment, but also for the people that live in it”",
 'g1': "Bóng đèn truyền thống bị cấm (illegal) → không được chọn", 'g2': "Chi phí là ưu điểm: giảm 50% tiền điện",
 'g3': "“the light doesn't come on immediately… wait a short time”", 'g4': "Bài chỉ nói chưa chỉnh mạnh/yếu được, không nói ánh sáng yếu",
 'g5': "“not exactly the same as light from traditional bulbs”",
}

# ---------- Reading 4: Answer the questions ----------
R4_P = ("Nowadays, one of the biggest problems facing the world is pollution. It has so many effects on our daily lives that something must be done. <span data-ev='h1'>There are three major types of pollution: air pollution, land pollution and water pollution.</span> They are mainly caused by human activities.<br><br>"
 "<span data-ev='h2'>Air pollution is the result of human activity where chemicals and other dangerous materials are released into the air. This happens through the release of carbon monoxide gas from exhaust pipes of motor vehicles. Other gases such as sulphur oxides are released from the burning of coal and oil.</span> High air pollution levels can cause damage to the environment. It also brings discomfort to humans and other living organisms. <span data-ev='h3'>In the long term, air pollution can cause serious breathing problems, lung cancer and heart disease.</span><br><br>"
 "Land pollution is the destruction of the earth's land surfaces. <span data-ev='h4'>It is often caused by human activity such as careless disposal of wastes, over-mining of minerals and wrong use of land for planting.</span> All these will affect our health in the long run. They will lead to all kinds of diseases such as cancer, heart disease and breathing problems. Land pollution also causes natural disasters such as flash floods and landslides.<br><br>"
 "Water pollution is the contamination of lakes, rivers and oceans caused by human activities. <span data-ev='h5'>It can be harmful to organisms and plants which live in the water.</span> Some known causes of water pollution are factory wastes or leaking underground tanks. These can be chemical substances that are toxic. <span data-ev='h5b'>The polluted water can cause cholera, typhoid fever and the disappearance of biodiversity and aquatic ecosystems.</span>")
R4 = [
 I("What are the three major types of pollution mentioned in the text?", ["Air pollution, land pollution and water pollution.", "They are air pollution, land pollution and water pollution.", "The three major types of pollution are air pollution, land pollution and water pollution."], "Câu 3 đoạn 1", wide=True, ev='h1'),
 I("How is air pollution mainly caused?", ["By human activities, such as the release of carbon monoxide from motor vehicles and sulphur oxides from burning coal and oil.", "It is caused by human activities such as the release of carbon monoxide and sulphur oxides."], "Đoạn 2: carbon monoxide từ ống xả xe, sulphur oxides từ đốt than, dầu", wide=True, ev='h2'),
 I("What are some long-term health effects of air pollution?", ["Serious breathing problems, lung cancer and heart disease.", "It can cause serious breathing problems, lung cancer and heart disease."], "“In the long term, air pollution can cause…”", wide=True, ev='h3'),
 I("What are some causes of land pollution mentioned in the text?", ["Careless disposal of wastes, over-mining of minerals and wrong use of land for planting.", "They are careless disposal of wastes, over-mining of minerals and wrong use of land for planting."], "Đoạn 3", wide=True, ev='h4'),
 I("What are some consequences of water pollution?", ["It harms organisms and plants in the water, and it can cause cholera, typhoid fever and the disappearance of biodiversity and aquatic ecosystems.", "Harm to water organisms and plants, cholera, typhoid fever and the disappearance of biodiversity and aquatic ecosystems."], "Đoạn 4: hại sinh vật dưới nước; gây tả, thương hàn, mất đa dạng sinh học", wide=True, ev='h5b'),
]

# ---------- Writing ----------
WR1 = [
 ("Noise pollution / any loud sounds / either harmful or annoying / humans and animals.", ["Noise pollution is any loud sounds that are either harmful or annoying to humans and animals."]),
 ("Generally / noise / produced / household appliances, big trucks, vehicles and motorbikes / on the road, planes and helicopters flying over cities, loudspeakers, etc.", ["Generally, noise is produced by household appliances, big trucks, vehicles and motorbikes on the road, planes and helicopters flying over cities, loudspeakers, etc."]),
 ("Noise pollution / cause / stress / illness / hearing loss / sleep loss / lost productivity.", ["Noise pollution can cause stress, illness, hearing loss, sleep loss and lost productivity.", "Noise pollution causes stress, illness, hearing loss, sleep loss and lost productivity."]),
 ("Health effects / noise / include / anxiety / stress / headaches / irritability / nervousness.", ["Health effects of noise include anxiety, stress, headaches, irritability and nervousness."]),
 ("Noise-producing industries / airports / bus terminals / should / located / far / living places.", ["Noise-producing industries, airports and bus terminals should be located far from living places.", "Noise-producing industries, airports and bus terminals should be located far away from living places."]),
 ("The major cause / water pollution / Viet Nam / be / the weakness in industrial wastewater management.", ["The major cause of water pollution in Viet Nam is the weakness in industrial wastewater management."]),
 ("Many factories / use fresh water / carry away waste / their plants / canals, rivers, and lakes.", ["Many factories use fresh water to carry away waste from their plants into canals, rivers and lakes."]),
 ("In 2008 / Vedan factory, a sodium glutamate plant / release / untreated industrial wastewater / the Thi Vai River / cause / tons / fish and ducks in the river / die.", ["In 2008, Vedan factory, a sodium glutamate plant, released untreated industrial wastewater into the Thi Vai River and caused tons of fish and ducks in the river to die."]),
 ("Industrial wastewater / be directly discharged / canals, lakes, ponds, rivers / causing serious pollution / surface water.", ["Industrial wastewater is directly discharged into canals, lakes, ponds and rivers, causing serious pollution of surface water."]),
 ("Another cause / water pollution in Viet Nam / be / the lack / awareness / among citizens.", ["Another cause of water pollution in Viet Nam is the lack of awareness among citizens."]),
]
WR2 = ("Quang Trung Lower Secondary School · NOTICE · March 10th", "The Painting Competition on World Environment Day", [
 ("our school / organise / painting competition / because / very important / make our efforts / protect / climate and environment", ["Our school is organising a painting competition because it is very important to make our efforts to protect the climate and environment.", "Our school is organizing a painting competition because it is very important to make our efforts to protect the climate and environment."]),
 ("paintings / have / the ability / expand knowledge / change attitudes / behaviours", ["Paintings have the ability to expand knowledge and change attitudes and behaviours.", "Paintings have the ability to expand knowledge, change attitudes and behaviours.", "Paintings have the ability to expand knowledge and change attitudes and behaviors."]),
 ("students / be interested in / contest / contact the school organisers / by March 20th", ["Students who are interested in the contest should contact the school organisers by March 20th.", "Students who are interested in the contest should contact the school organizers by March 20th."]),
 ("your paintings / hand in / before April 10th", ["Your paintings should be handed in before April 10th.", "Your paintings must be handed in before April 10th."]),
 ("if / any questions / please contact / 024-823-1804", ["If you have any questions, please contact us at 024-823-1804.", "If you have any questions, please contact 024-823-1804."]),
])
WR3 = ("Le Quy Don Lower Secondary School · NOTICE · April 1st", "POSTER CONTEST: Say no to plastic!", [
 ("students / submit a poster / raise awareness of / how plastic waste / harm / our environment", ["Students should submit a poster to raise awareness of how plastic waste harms our environment.", "Students are invited to submit a poster to raise awareness of how plastic waste harms our environment."]),
 ("posters / must / made / on large poster paper (30 cm x 45 cm) / and / student's name / printed clearly / at the bottom", ["Posters must be made on large poster paper (30 cm x 45 cm), and the student's name must be printed clearly at the bottom.", "Posters must be made on large poster paper (30 cm x 45 cm) and the student's name must be printed clearly at the bottom."]),
 ("top three winning posters / receive great prizes / and / printed / in the school magazine", ["The top three winning posters will receive great prizes and will be printed in the school magazine.", "The top three winning posters will receive great prizes and be printed in the school magazine."]),
 ("you / email / application form / and / description / your poster / to the art club", ["You should email the application form and a description of your poster to the art club.", "You should email the application form and the description of your poster to the art club."]),
 ("your poster / hand in / the school's art club / before / deadline", ["Your poster should be handed in to the school's art club before the deadline.", "Your poster must be handed in to the school's art club before the deadline."]),
])
