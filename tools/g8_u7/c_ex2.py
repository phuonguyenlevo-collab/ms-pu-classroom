# -*- coding: utf-8 -*-
# PHẦN BÀI TẬP 2: Ngữ pháp – Câu phức (complex sentences) & mệnh đề trạng ngữ chỉ thời gian
from c_ex1 import M, I

CJ = {  # nghĩa liên từ cho nút "show"
 "because": "bởi vì", "while": "trong khi", "although": "mặc dù", "after": "sau khi", "if": "nếu", "unless": "trừ khi, nếu … không",
 "as": "vì; khi", "before": "trước khi", "though": "mặc dù", "since": "vì; kể từ khi", "as soon as": "ngay khi", "until": "cho đến khi",
 "till": "cho đến khi", "when": "khi", "even though": "mặc dù", "what": "cái gì", "whose": "của ai", "why": "tại sao", "where": "ở đâu",
 "that": "mà (người/vật)", "how": "như thế nào", "who": "người mà", "and": "và", "so": "vì vậy", "by": "trước (lúc)", "this time": "lúc này",
}
G1 = [
 M("You should drive carefully ___ the road is slippery.", ["because", "while", "although", "after"], 0, "Lý do: lái cẩn thận VÌ đường trơn → because"),
 M("I sleep with the window open ___ it's really cold.", ["if", "unless", "as", "before"], 1, "unless = if … not: mở cửa sổ khi ngủ, TRỪ KHI trời thật lạnh"),
 M("We will clean up the beach ___ it stops raining.", ["while", "though", "since", "as soon as"], 3, "as soon as = ngay khi (tương lai + mệnh đề thời gian hiện tại đơn)"),
 M("Mary plays with the boy ___ he is naughty.", ["although", "until", "when", "because"], 0, "Nhượng bộ: vẫn chơi với cậu bé MẶC DÙ cậu nghịch → although"),
 M("He won't get paid for time off ___ he hasn't got a doctor's note.", ["unless", "till", "because", "if"], 3, "if + phủ định (hasn't got) → nếu không có giấy bác sĩ; unless + phủ định sẽ thành phủ định kép"),
 M("She went to the gym ___ she had finished her work.", ["after", "before", "unless", "while"], 0, "had finished (xảy ra trước) → after"),
 M("Don't drink too much water ___ you are having a meal.", ["till", "until", "while", "even though"], 2, "while + hành động đang diễn ra (are having)"),
 M("Don't forget to turn off the lights ___ you go out.", ["though", "because", "after", "before"], 3, "tắt đèn TRƯỚC KHI ra ngoài → before"),
 M("I don't know the reason ___ you didn't go to school.", ["what", "whose", "why", "where"], 2, "the reason why = lý do tại sao"),
 M("He was talking about the film ___ he saw last night.", ["that", "how", "who", "when"], 0, "the film (vật) + that/which"),
 M("___ thermal pollution happens, the water temperature in streams, rivers, lakes, or oceans changes.", ["Until", "When", "Before", "As soon as"], 1, "When = khi (nêu sự thật chung)"),
 M("Noise pollution occurs ___ there are too many loud sounds in the environment.", ["while", "and", "because", "so"], 2, "Lý do → because"),
 M("The roads were slippery ___ it started to rain.", ["so", "as soon as", "when", "before"], 2, "when = khi (đường trơn khi trời bắt đầu mưa)"),
]
for it in G1:
    it['m'] = [CJ.get(x.lower(), '') for x in it['o']]

# G2 Choose the correct word (3 lựa chọn)
def C(q, o, a, g): return M(q, o, a, g, m=[CJ.get(x.lower(), '') for x in o])
G2 = [
 C("You should wait here ___ your parents come back.", ["when", "until", "while"], 1, "đợi ĐẾN KHI bố mẹ về → until"),
 C("___ the party, there was a lot of food left.", ["While", "After", "Before"], 1, "SAU bữa tiệc thì còn thừa đồ ăn → After"),
 C("My sister was sleeping ___ I was studying for the test last night.", ["when", "as soon as", "while"], 2, "2 hành động cùng đang diễn ra (was sleeping / was studying) → while"),
 C("___ I left home for school, it rained heavily.", ["As soon as", "While", "After"], 0, "Vừa rời nhà thì mưa to → As soon as"),
 C("The train arrived ___ Elle was having lunch.", ["while", "as soon as", "before"], 0, "while + hành động đang diễn ra (was having)"),
 C("___ the water is very cold in January, they go swimming anyway.", ["Because", "Although", "If"], 1, "Nhượng bộ (anyway) → Although"),
 C("My father goes jogging every morning ___ he gets ready for work.", ["before", "after", "until"], 0, "chạy bộ TRƯỚC KHI chuẩn bị đi làm → before"),
 C("I knew much more about wildlife ___ I visited Cuc Phuong National Park.", ["until", "after", "as soon as"], 1, "SAU KHI thăm Cúc Phương thì biết thêm nhiều → after <i>(đã sửa câu cho rõ nghĩa)</i>"),
 C("I usually drink a glass of warm milk ___ I go to bed.", ["after", "until", "before"], 2, "uống sữa TRƯỚC KHI đi ngủ → before"),
 C("Who takes care of the baby ___ your mother is away?", ["when", "after", "before"], 0, "khi mẹ đi vắng → when"),
 C("___ we receive your confirmation email, we will send you a link to download the program.", ["After", "Before", "While"], 0, "SAU KHI nhận email xác nhận → After"),
 C("I have to wait ___ my mum comes home.", ["while", "before", "until"], 2, "đợi ĐẾN KHI mẹ về → until"),
 C("___ she is ready, we will leave.", ["Before", "When", "While"], 1, "KHI cô ấy sẵn sàng → When"),
 C("I'll send you a text message ___ I hear from Nam.", ["until", "as soon as", "before"], 1, "NGAY KHI có tin của Nam → as soon as"),
 C("___ she goes, she will turn off all the computers.", ["Before", "After", "While"], 0, "TRƯỚC KHI đi, cô ấy sẽ tắt máy tính → Before"),
 C("He will send them an email ___ he arrives in London.", ["before", "until", "as soon as"], 2, "NGAY KHI đến London → as soon as"),
 C("I will give you my reply ___ I leave this afternoon.", ["before", "by", "this time"], 0, "before + mệnh đề (by + mốc thời gian, không + mệnh đề)"),
 C("I'll go online ___ I get home.", ["while", "as soon as", "until"], 1, "NGAY KHI về nhà → as soon as"),
 C("___ Mr. Tan phones, please let me know.", ["Before", "Until", "When"], 2, "KHI ông Tân gọi → When"),
 C("Let's play with the children ___ it is time to go.", ["after", "until", "while"], 1, "chơi ĐẾN KHI đến giờ về → until"),
]

# G3 Underline the dependent clause: (câu, mệnh đề phụ thuộc)
G3 = [
 ("She is the woman that he loves best.", "that he loves best"),
 ("The roads were slippery when it rained.", "when it rained"),
 ("They are generous although they aren't rich.", "although they aren't rich"),
 ("Since we've booked the tickets online, we won't queue at the counter.", "Since we've booked the tickets online"),
 ("The hotel where we stayed last month wasn't very clean.", "where we stayed last month"),
 ("The man who is wearing a yellow cap is my uncle.", "who is wearing a yellow cap"),
 ("John hasn't travelled recently because he doesn't have time.", "because he doesn't have time"),
 ("If she doesn't tell anyone, no one can know the truth.", "If she doesn't tell anyone"),
 ("Tien Dung married Chu Dong Tu even though he was very poor.", "even though he was very poor"),
 ("Quan ho is chosen to perform at the Lim Festival because it is the traditional folk song of Bac Ninh.", "because it is the traditional folk song of Bac Ninh"),
]

# G4 Verb forms in time clauses (mới)
G4 = [
 I("I will phone you as soon as I @@ home.", ["get", "have got"], "Tương lai: mệnh đề sau as soon as dùng hiện tại đơn (KHÔNG dùng will)", w="get"),
 I("When the rain @@, we will go out to pick up rubbish.", ["stops", "has stopped"], "When + hiện tại đơn, mệnh đề chính will", w="stop"),
 I("She @@ here until her mum comes back.", ["will wait"], "Mệnh đề chính nói về tương lai → will wait", w="wait"),
 I("While we @@ the beach, it started to rain.", ["were cleaning"], "while + quá khứ tiếp diễn (hành động đang diễn ra bị xen vào)", w="clean"),
 I("After they @@ the trees, they watered them.", ["had planted", "planted"], "after + quá khứ hoàn thành (việc xảy ra trước)", w="plant"),
 I("We @@ the campsite before we pick up all the litter.", ["won't leave", "will not leave"], "Mệnh đề chính tương lai → won't leave", w="not / leave"),
 I("The phone rang while I @@ my homework.", ["was doing"], "while + quá khứ tiếp diễn", w="do"),
 I("Before he went to bed, he @@ off all the lights.", ["had turned", "turned"], "Việc xảy ra trước “went to bed” → had turned (hoặc turned)", w="turn"),
 I("I won't go out until I @@ my project.", ["finish", "have finished"], "until + hiện tại đơn / hiện tại hoàn thành", w="finish"),
 I("He @@ very happy when he saw the dugongs last summer.", ["was"], "last summer → quá khứ đơn", w="be"),
]

# G5 Reorder (từ cách nhau bởi /) – a: các đáp án chấp nhận
G5 = [
 ("call / I / will / you / I / arrive / as soon as / the / airport / at", ["I will call you as soon as I arrive at the airport.", "As soon as I arrive at the airport, I will call you."]),
 ("them / should / You / they / help / if / need / it", ["You should help them if they need it.", "If they need it, you should help them."]),
 ("will / We / frozen / be / you / temperature / unless / increase / the", ["We will be frozen unless you increase the temperature.", "Unless you increase the temperature, we will be frozen."]),
 ("after / The / the / shop / closed / had left / last customer", ["The shop closed after the last customer had left.", "After the last customer had left, the shop closed."]),
 ("must / You / stop / when / the / turn / red / traffic lights", ["You must stop when the traffic lights turn red.", "When the traffic lights turn red, you must stop."]),
 ("always makes / My / breakfast / mother / for / me / before / goes / to / she / work", ["My mother always makes breakfast for me before she goes to work.", "Before she goes to work, my mother always makes breakfast for me."]),
 ("is / her / doing / Mai / homework / Nga / while / to / music / is / listening", ["Mai is doing her homework while Nga is listening to music.", "Nga is listening to music while Mai is doing her homework.", "While Nga is listening to music, Mai is doing her homework.", "While Mai is doing her homework, Nga is listening to music."]),
 ("come / to / She / decided / even though / to / didn't / like / the / party / she / it", ["She decided to come to the party even though she didn't like it.", "Even though she didn't like it, she decided to come to the party."]),
 ("Can / help / me / you / the dishes / wash / while / cleaning / I'm / the floor", ["Can you help me wash the dishes while I'm cleaning the floor?"]),
 ("lots of / She / eat / fried food / not good / shouldn't / as / for / her / it / is / health", ["She shouldn't eat lots of fried food as it is not good for her health.", "As it is not good for her health, she shouldn't eat lots of fried food."]),
]

# G6 Combine: (câu 1, câu 2, liên từ, mệnh đề chính, mệnh đề phụ)
G6 = [
 ("A serious road accident happened.", "We were waiting for the bus yesterday.", "while", "A serious road accident happened", "while we were waiting for the bus yesterday"),
 ("I had to get the mop.", "I spilled my juice.", "since", "I had to get the mop", "since I spilled my juice"),
 ("He fell down the ladder.", "His leg was broken.", "when", "His leg was broken", "when he fell down the ladder"),
 ("We had picked up trash.", "We left the campsite.", "before", "We had picked up trash", "before we left the campsite"),
 ("It started raining.", "They were putting up the tent.", "when", "They were putting up the tent", "when it started raining"),
 ("I get my parents' permission.", "I will go out with my friends.", "after", "I will go out with my friends", "after I get my parents' permission"),
 ("The weather was bad.", "We were on holiday last month.", "when", "The weather was bad", "when we were on holiday last month"),
 ("I will call my mom.", "I get the result.", "as soon as", "I will call my mom", "as soon as I get the result"),
 ("It rains.", "My father usually drives me to school.", "when", "My father usually drives me to school", "when it rains"),
 ("Jack can't play games.", "He finishes his homework.", "before", "Jack can't play games", "before he finishes his homework"),
 ("You are in Ha Noi again.", "You must come and see us then.", "when", "You must come and see us", "when you are in Ha Noi again"),
 ("He finds somewhere to live.", "Then he'll give his parents the address.", "when", "He'll give his parents the address", "when he finds somewhere to live"),
 ("I do the shopping.", "Then I will come back home.", "after", "I will come back home", "after I do the shopping"),
 ("It starts raining.", "Let's go home before that.", "before", "Let's go home", "before it starts raining"),
 ("She must apologize to him first.", "He won't speak to her until then.", "until", "He won't speak to her", "until she apologizes to him"),
 ("You leave.", "I will make you a cup of tea.", "before", "I will make you a cup of tea", "before you leave"),
 ("She will stay at her aunt's house.", "She is in London.", "while", "She will stay at her aunt's house", "while she is in London"),
 ("He has read the newspaper.", "I will borrow it from him.", "as soon as", "I will borrow the newspaper from him", "as soon as he has read it"),
 ("I have decided the issue.", "I will let you know.", "when", "I will let you know", "when I have decided the issue"),
 ("They have built a new road.", "The traffic will be better.", "when", "The traffic will be better", "when they have built a new road"),
 ("The other passengers will get on the bus.", "We will leave.", "as soon as", "We will leave", "as soon as the other passengers get on the bus"),
 ("I left the room.", "I turned off the lights.", "before", "I turned off the lights", "before I left the room"),
 ("I won't return my book to the library.", "I'll finish my project.", "until", "I won't return my book to the library", "until I finish my project"),
 ("He was making dinner.", "The frying pan caught fire.", "while", "The frying pan caught fire", "while he was making dinner"),
 ("I finish my study.", "I will take a walk in the park.", "as soon as", "I will take a walk in the park", "as soon as I finish my study"),
 ("She was leaving the shop.", "She dropped a carton of eggs.", "when", "She dropped a carton of eggs", "when she was leaving the shop"),
 ("He had never heard about Halloween.", "He took part in a Halloween party last year.", "before", "He had never heard about Halloween", "before he took part in a Halloween party last year"),
 ("Shakespeare died in 1616.", "He had written more than 37 plays.", "before", "Shakespeare had written more than 37 plays", "before he died in 1616"),
 ("Mr. Thanh won't answer your email.", "He has some free time.", "until", "Mr. Thanh won't answer your email", "until he has some free time"),
 ("Susan chews her nails.", "She feels nervous.", "whenever", "Susan chews her nails", "whenever she feels nervous"),
]
G6_NOTE = {  # theo số câu (1-based)
 3: "Câu gốc dùng “and” (câu ghép) – đã đổi sang “when” cho đúng chủ điểm câu phức.",
 8: "as soon as + hiện tại đơn: “get the result” (không dùng will).",
 15: "until + hiện tại đơn: “apologizes” (chấp nhận apologises).",
 21: "Mệnh đề thời gian dùng hiện tại đơn: “get on the bus” (bỏ will).",
 23: "until + hiện tại đơn: “finish” (bỏ will).",
 28: "before → mệnh đề còn lại dùng quá khứ hoàn thành.",
}
