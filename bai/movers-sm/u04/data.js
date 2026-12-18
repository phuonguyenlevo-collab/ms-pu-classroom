/* Super Minds 3 (Second Edition, Cambridge) · Unit 4 · Around town
   Student's Book tr. 46–57 · Workbook tr. 46–57 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u04',no:4,book:'Super Minds 3',title:'Around town',vi:'Quanh thị trấn',page:'Student’s Book tr. 46–57 · Workbook tr. 46–57',
bq:'What do we find in towns?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['bank','/bæŋk/','n','ngân hàng','b:p5'],['tower','/ˈtaʊə/','n','toà tháp','b:p2'],
['funfair','/ˈfʌnfeə/','n','hội chợ vui chơi, khu trò chơi','1f3a1'],['library','/ˈlaɪbrəri/','n','thư viện','b:p1'],
['market square','/ˈmɑːkɪt skweə/','n','quảng trường chợ','b:p4'],['supermarket','/ˈsuːpəmɑːkɪt/','n','siêu thị','1f6d2'],
['bus station','/ˈbʌs ˌsteɪʃn/','n','bến xe buýt','1f68c'],['car park','/ˈkɑː pɑːk/','n','bãi đỗ xe','b:p3'],
['sports centre','/ˈspɔːts ˌsentə/','n','trung tâm thể thao','b:p6'],['map','/mæp/','n','bản đồ','b:mapp'],
['market','/ˈmɑːkɪt/','n','chợ','b:market'],['bus stop','/ˈbʌs stɒp/','n','trạm xe buýt','b:busstop'],
['castle','/ˈkɑːsl/','n','lâu đài','b:castle'],['café','/ˈkæfeɪ/','n','quán cà phê','2615'],
['near','/nɪə/','prep','gần','b:q1'],['opposite','/ˈɒpəzɪt/','prep','đối diện','b:q2'],
['below','/bɪˈləʊ/','prep','ở bên dưới','b:q3'],['above','/əˈbʌv/','prep','ở bên trên','b:q4'],
['between','/bɪˈtwiːn/','prep','ở giữa (hai vật)','b:pa'],['behind','/bɪˈhaɪnd/','prep','ở phía sau','1f333'],
['in front of','/ɪn ˈfrʌnt əv/','prep','ở phía trước','1f6b6'],['next to','/ˈnekst tə/','prep','bên cạnh','b:pb'],
['lighthouse','/ˈlaɪthaʊs/','n','ngọn hải đăng','b:lighthouse'],['skyscraper','/ˈskaɪskreɪpə/','n','toà nhà chọc trời','b:skyscraper'],
['airport tower','/ˈeəpɔːt ˌtaʊə/','n','tháp sân bay (đài kiểm soát không lưu)','b:airport'],['clock tower','/ˈklɒk ˌtaʊə/','n','tháp đồng hồ','b:clocktower'],
['high','/haɪ/','adj','cao','b:st7'],['scary','/ˈskeəri/','adj','đáng sợ','1f631'],
['lost','/lɒst/','adj','bị lạc','b:lost'],['visitor','/ˈvɪzɪtə/','n','khách tham quan','b:visit'],
['hurry','/ˈhʌri/','v','nhanh lên, vội','b:sp7']
],
/* ============ GRAMMAR (Language focus SB tr.47, 49, 122 + WB tr.47–49, 56) ============ */
G:[
{id:'g1',tab:'Prepositions',t:'Where is it? · opposite · near · above · below · next to · between · behind · in front of',rt:'Giới từ chỉ nơi chốn',
 rule:'Hỏi chỗ: {{Where’s the library?}} → {{The library is over there.}}<br>• <b>opposite</b> = đối diện: {{It’s opposite the park.}}<br>• <b>near</b> = gần: {{It’s near the bank.}}<br>• <b>above</b> = ở trên (cao hơn): {{The library’s above it, on the second floor.}}<br>• <b>below</b> = ở dưới (thấp hơn): {{Below the sports centre there’s a door.}}<br>• <b>next to</b> = bên cạnh · <b>between A and B</b> = ở giữa A và B · <b>behind</b> = phía sau · <b>in front of</b> = phía trước<br>{{It’s next to the car park, between the bus station and the sports centre.}}',
 items:[
 {t:'mc',q:'The school is ___ the park.',pic:'b:pd',o:['opposite','above','below','between'],a:0,s:'The school is opposite the park.',m:['đối diện','ở trên','ở dưới','ở giữa']},
 {t:'mc',q:'The clock is ___ the window.',pic:'b:pc',o:['below','above','behind','between'],a:1,s:'The clock is above the window.',m:['ở dưới','ở trên','phía sau','ở giữa'],why:'Đồng hồ ở trên, cửa sổ ở dưới.'},
 {t:'mc',q:'The clock is ___ the window.',pic:'b:pa',o:['above','near','below','opposite'],a:2,s:'The clock is below the window.',m:['ở trên','gần','ở dưới','đối diện']},
 {t:'mc',q:'The map is ___ the library.',pic:'b:pb',o:['near','below','above','between'],a:0,s:'The map is near the library.',m:['gần','ở dưới','ở trên','ở giữa']},
 {t:'mc',q:'The tree is ___ the house.',pic:'b:q1',o:['above','near','below','between'],a:1,s:'The tree is near the house.',m:['ở trên','gần','ở dưới','ở giữa']},
 {t:'mc',q:'The picture is ___ the window.',pic:'b:q3',o:['above','between','below','opposite'],a:2,s:'The picture is below the window.',m:['ở trên','ở giữa','ở dưới','đối diện']},
 {t:'mc',q:'The picture is ___ the cupboard.',pic:'b:q4',o:['below','above','next to','opposite'],a:1,s:'The picture is above the cupboard.',m:['ở dưới','ở trên','bên cạnh','đối diện']},
 {t:'mc',q:'The shoe shop is next to the car park, ___ the bus station and the sports centre.',pic:'b:map47',o:['between','behind','above','opposite'],a:0,s:'The shoe shop is next to the car park, between the bus station and the sports centre.',m:['ở giữa','phía sau','ở trên','đối diện'],why:'between A and B'},
 {t:'tf',q:'The cinema is opposite the library.',pic:'b:townb',a:true},
 {t:'tf',q:'The castle is between the cinema and the café.',pic:'b:townb',a:false,fix:'The sports centre is between the cinema and the café. The castle is above the sports centre.'},
 {t:'type',q:'The boat is ___ the bridge. (ở dưới)',pic:'b:townb',ans:['below','under'],s:'The boat is below the bridge.'},
 {t:'type',q:'The tower is ___ the cinema. (phía sau)',pic:'b:townb',ans:['behind'],s:'The tower is behind the cinema.'},
 {t:'type',q:'The park is ___ the school. (gần)',pic:'b:townb',ans:['near','next to'],s:'The park is near the school.'},
 {t:'sort',bins:['above ⬆️','below ⬇️'],items:[['The clock is ___ the window. (đồng hồ ở trên)',0,'b:pc','The clock is above the window.'],['The clock is ___ the window. (đồng hồ ở dưới)',1,'b:pa','The clock is below the window.'],['The picture is ___ the cupboard.',0,'b:q4','The picture is above the cupboard.'],['The picture is ___ the window.',1,'b:q3','The picture is below the window.'],['We’re ___ the tower! It’s scary!',0,'b:st7','We’re above the tower!'],['The boat is ___ the bridge.',1,'b:townb','The boat is below the bridge.']]},
 {t:'order',s:'The bus stop is near the supermarket.',vi:'Trạm xe buýt ở gần siêu thị.'},
 {t:'order',s:'The car park is opposite the library.',pic:'b:carpark',vi:'Bãi đỗ xe đối diện thư viện.'},
 {t:'order',s:'The bus station is below the tower.',vi:'Bến xe buýt ở bên dưới toà tháp.'}
 ]},
{id:'g2',tab:'going to … to …',t:'Be going to + infinitive of purpose · I’m going to the library to get a book.',rt:'Đi đâu để làm gì',
 rule:'Nói mình sắp đi đâu: <b>be going to</b> + nơi chốn: {{Where are you going?}} → {{I’m going to the market.}}<br>Nói đi để làm gì: thêm <b>to + động từ nguyên mẫu</b> (để …):<br>{{I’m going to the library to get a book.}}<br>{{I’m going to the market to get some food.}}<br>{{I’m going to the station to go away.}}<br>{{She’s going to the café to get a salad.}} Hỏi lý do: {{Why?}} → {{To get a salad.}}',
 items:[
 {t:'mc',q:'I’m going to the market ___ some apples.',pic:'b:h1',o:['to buy','buy','buying','buys'],a:0,s:'I’m going to the market to buy some apples.',m:['để mua','mua','đang mua','mua (ngôi 3)'],why:'to + V nguyên mẫu = để làm gì'},
 {t:'mc',q:'I’m going to the sports centre ___ swimming.',pic:'b:sports',o:['to go','go','going','to going'],a:0,s:'I’m going to the sports centre to go swimming.',m:['để đi (bơi)','đi','đang đi','sai']},
 {t:'mc',q:'I’m going to my friend’s house ___ a DVD.',o:['to watch','watch','to read','to buy'],a:0,s:'I’m going to my friend’s house to watch a DVD.',m:['để xem','xem','để đọc','để mua']},
 {t:'mc',q:'I’m going to the library ___ a book.',pic:'b:library',o:['to watch','to read','to help','to play'],a:1,s:'I’m going to the library to read a book.',m:['để xem','để đọc','để giúp','để chơi']},
 {t:'mc',q:'I’m going to the supermarket ___ a T-shirt.',pic:'1f6d2',o:['to help','to play','to buy','to go'],a:2,s:'I’m going to the supermarket to buy a T-shirt.',m:['để giúp','để chơi','để mua','để đi']},
 {t:'mc',q:'I’m going to my grandma’s ___ in the kitchen.',o:['to watch','to help','to buy','to read'],a:1,s:'I’m going to my grandma’s to help in the kitchen.',m:['để xem','để giúp','để mua','để đọc']},
 {t:'mc',q:'Where ___ you going?',o:['are','is','do','does'],a:0,s:'Where are you going?',m:['(you)','(he/she)','sai','sai'],why:'be going: you are'},
 {t:'mc',q:'Caroline ___ going to the café to get a salad.',pic:'b:robots',o:['is','are','am','be'],a:0,s:'Caroline is going to the café to get a salad.',m:['(she)','(they/you)','(I)','sai']},
 {t:'tf',q:'Mark is going to the sports centre to go swimming.',pic:'b:robots',a:true},
 {t:'tf',q:'Elly is going to the library to get a book.',pic:'b:robots',a:false,fix:'Elly is going to the bank to get some money.'},
 {t:'type',q:'Olivia: I’m going to a friend’s house ___ music. (để nghe)',pic:'b:h2',ans:['to listen to'],s:'I’m going to a friend’s house to listen to music.'},
 {t:'type',q:'Sue: I’m going to the library ___ a book. (để lấy)',pic:'b:h3',ans:['to get'],s:'I’m going to the library to get a book.'},
 {t:'type',q:'Jeff: I’m going to the park ___ tennis. (để chơi)',pic:'b:h4',ans:['to play'],s:'I’m going to the park to play tennis.'},
 {t:'order',s:'I’m going to the shop to buy some bread.',pic:'b:ia',vi:'Tớ đang đi đến cửa hàng để mua bánh mì.'},
 {t:'order',s:'I’m going to the sports centre to play basketball.',pic:'b:id',vi:'Tớ đang đi đến trung tâm thể thao để chơi bóng rổ.'},
 {t:'order',s:'I’m going to town to meet my friends.',vi:'Tớ đang vào thị trấn để gặp các bạn.'},
 {t:'order',s:'I’m going to the supermarket to buy some milk.',vi:'Tớ đang đi siêu thị để mua sữa.'}
 ]},
{id:'g3',tab:'Asking the way',t:'Excuse me. Where’s …? · Help a visitor in your town',rt:'Hỏi đường và chỉ đường',
 rule:'Người hỏi (visitor): {{Excuse me. Can you help me, please?}} {{Where’s the bus station?}} {{Thank you. That’s very kind.}}<br>Người chỉ đường: {{Yes, of course.}} {{The bus station is opposite the library.}} {{It’s next to the bank.}} {{You’re welcome!}}<br>Không biết thì nói: {{I’m sorry. I don’t know.}}',
 items:[
 {t:'mc',q:'A: Excuse me. Can you help me, please? B: ___',pic:'b:dlg',o:['Yes, of course.','You’re welcome!','That’s very kind.','I’m going to the bank.'],a:0,s:'Yes, of course.',m:['Vâng, tất nhiên rồi.','Không có gì!','Bạn thật tốt bụng.','Tớ đang đi ngân hàng.']},
 {t:'mc',q:'A: Where’s the library? B: ___',o:['It’s next to the bank.','Yes, I am.','To get a book.','It’s a book.'],a:0,s:'It’s next to the bank.',m:['Nó ở cạnh ngân hàng.','Vâng, đúng vậy.','Để lấy sách.','Đó là quyển sách.']},
 {t:'mc',q:'A: Thank you. That’s very kind. B: ___',o:['You’re welcome!','Excuse me.','Yes, of course.','I don’t know.'],a:0,s:'You’re welcome!',m:['Không có gì!','Xin lỗi (cho hỏi).','Tất nhiên rồi.','Tớ không biết.']},
 {t:'mc',q:'Paul: I think we’re lost. Daisy: ___',pic:'b:lost',o:['Let’s look at the map.','I think it’s a car park.','There’s a bus stop opposite the bank.'],a:0,s:'Let’s look at the map.',m:['Mình xem bản đồ đi.','Tớ nghĩ đó là bãi đỗ xe.','Có trạm xe buýt đối diện ngân hàng.']},
 {t:'mc',q:'Paul: Look! Can you see the museum? Daisy: ___',pic:'b:lost',o:['Yes, it’s near the market square.','It’s a big place.','There’s a café.'],a:0,s:'Yes, it’s near the market square.',m:['Có, nó ở gần quảng trường chợ.','Đó là một nơi lớn.','Có một quán cà phê.']},
 {t:'mc',q:'Paul: Oh, no! I haven’t got any money! Daisy: ___',pic:'b:lost',o:['OK. Let’s go to the bank.','The library isn’t open now.','There’s a park opposite the market square.'],a:0,s:'OK. Let’s go to the bank.',m:['Được, mình đi ngân hàng nhé.','Thư viện giờ chưa mở.','Có công viên đối diện quảng trường chợ.']},
 {t:'tf',q:'“Excuse me.” = câu mở đầu lịch sự khi muốn hỏi ai đó.',a:true},
 {t:'tf',q:'Khi ai đó cảm ơn, ta trả lời “Yes, of course.”',a:false,fix:'Ta trả lời “You’re welcome!”'},
 {t:'type',q:'A: Where’s the bus station? B: It’s ___ the library. (đối diện)',ans:['opposite'],s:'It’s opposite the library.'},
 {t:'type',q:'A: Thank you. That’s very ___.',ans:['kind'],s:'Thank you. That’s very kind.'},
 {t:'order',s:'Excuse me. Can you help me, please?',pic:'b:dlg',vi:'Xin lỗi. Bạn giúp tôi được không?'},
 {t:'order',s:'Where’s the bus station?',vi:'Bến xe buýt ở đâu?'},
 {t:'order',s:'The bus station is opposite the library.',vi:'Bến xe buýt đối diện thư viện.'},
 {t:'order',s:'Thank you. That’s very kind.',vi:'Cảm ơn. Bạn thật tốt bụng.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'A high place',t:'Ben and Lucy ask the way to the tower',src:'Student’s Book tr.46 · Track 048',audio:'sb048',pic:'b:town',
 how:'Nghe và trả lời câu hỏi. Từ vựng của bài (Track 047) ở nút thứ hai.',audio2:'sb047',a2label:'🔤 Từ vựng · Track 047',
 script:'Lucy: The book says ‘go to a high place in town’.\nBen: A high place. Where can that be?\nLucy: Look. What about the tower?\nBen: The tower? Good idea. How do we get there?\nLucy: Let’s ask. Look, there’s a woman.\nBen: Excuse me. Where is the tower?\nZelda: Ah. You want to go to the tower? That’s easy. It’s between the school and the café on the square.\nBen and Lucy: And where’s the square?\nZelda: Look at this map. Here it is.\nBen: Oh, yes. Thank you.\nZelda: You’re welcome.\n\n(Track 047)\n1 bank 2 tower 3 funfair 4 library 5 market square 6 supermarket 7 bus station 8 car park 9 sports centre 10 map',
 ex:[
 {type:'mc',t:'Listen and answer (Student’s Book tr.46).',items:[
  {q:'Where do Ben and Lucy want to go?',o:['to the tower','to the funfair','to the library','to the bank'],a:0,m:['đến toà tháp','đến khu vui chơi','đến thư viện','đến ngân hàng']},
  {q:'Who do they ask?',o:['a woman (Zelda)','a police officer','a boy','Horax'],a:0,m:['một người phụ nữ (Zelda)','một cảnh sát','một cậu bé','Horax']},
  {q:'Where is the tower?',o:['between the school and the café on the square','next to the bank','opposite the library','near the car park'],a:0,m:['giữa trường học và quán cà phê trên quảng trường','cạnh ngân hàng','đối diện thư viện','gần bãi đỗ xe']},
  {q:'What does the woman tell them to look at?',o:['a map','a book','a clock','a letter'],a:0,m:['bản đồ','quyển sách','đồng hồ','lá thư/chữ cái']}
 ]},
 {type:'pick',t:'Look at the picture. Which number is it? (Student’s Book tr.46)',opts:['1','2','3','4','5','6','7','8','9','10'],items:[
  {q:'bank',img:'b:p5',a:0,ex:1},{q:'tower',img:'b:p2',a:1},{q:'funfair',img:'1f3a1',a:2},{q:'library',img:'b:p1',a:3},{q:'market square',img:'b:p4',a:4},
  {q:'supermarket',img:'1f6d2',a:5},{q:'bus station',img:'1f68c',a:6},{q:'car park',img:'b:p3',a:7},{q:'sports centre',img:'b:p6',a:8},{q:'map',img:'b:mapp',a:9}]}
 ]},
{id:'l2',tab:'Song',t:'Song · Opposite the library',src:'Student’s Book tr.48 · Track 050 (karaoke: Track 051)',audio:'sb050',audio2:'sb051',a2label:'🎤 Karaoke (Track 051)',pic:'b:song',
 how:'Nghe và viết 2 nơi mà người hát KHÔNG tìm thấy. Rồi hát theo bản karaoke!',
 script:'Opposite the library,\nIn the square,\nI’m looking for the bank\nBut it’s not there.\n\nJust below the tower,\nNear the shop,\nMy map says there’s a café\nBut there is not.\n\nIn front of the station,\nIn the street,\nThere’s a place\nWhere people always meet.\n\nI’m waiting here,\nFor Jennifer and Kate,\nBut they’re already\nThree hours late.\n\nExcuse me, can you help me find my way?\nI’m getting lost everywhere I go today.\nI don’t really understand this town.\nOf course you don’t. Your map is upside down!',
 ex:[
 {type:'gap',t:'Listen and write the two places the singer cannot find (Student’s Book tr.48).',items:[
  {q:'1. the ___',a:['bank']},{q:'2. the ___',a:['café','cafe']}]},
 {type:'bank',t:'Read the song again. Then complete (Workbook tr.48).',bank:['Opposite','below','Near','In front of'],items:[
  {q:'___ the library, in the square, I’m looking for the bank.',a:['Opposite'],ex:1},
  {q:'Just ___ the tower, …',a:['below']},
  {q:'___ the shop, my map says there’s a café.',a:['Near']},
  {q:'___ the station, in the street, there’s a place where people always meet.',a:['In front of']}
 ]},
 {type:'mc',t:'Why is the man lost?',items:[
  {q:'Why can’t he find the places?',o:['His map is upside down.','He hasn’t got a map.','It’s night.','The town is very big.'],a:0,m:['Bản đồ của anh ấy bị cầm ngược.','Anh ấy không có bản đồ.','Trời tối.','Thị trấn rất to.']},
  {q:'Who is he waiting for?',o:['Jennifer and Kate','Ben and Lucy','his mum','a bus'],a:0,m:['Jennifer và Kate','Ben và Lucy','mẹ anh ấy','xe buýt']},
  {q:'How late are they?',o:['three hours','three minutes','one hour','ten minutes'],a:0,m:['3 tiếng','3 phút','1 tiếng','10 phút']}
 ]}
 ]},
{id:'l3',tab:'Where are you going?',t:'Listen and number · going to … to …',src:'Student’s Book tr.49 · Track 052',audio:'sb052',
 how:'Nghe 4 đoạn hội thoại. Mỗi bức tranh (a–d) là đoạn số mấy? Bài “Watch, listen and say” (Track 053) ở nút thứ hai.',audio2:'sb053',a2label:'🗣️ Language focus · Track 053',
 script:'1 Jessica: Hi, Ryan. Let’s go to the music shop!\n  Ryan: Sorry Jessica. I am going to the library to get a book.\n2 Robert: Hannah? Can you help me?\n  Hannah: Oh, I’m sorry. I can’t. I’m going to the sports centre to play basketball.\n3 Joseph: Oh! Olivia. Where are you going?\n  Olivia: To the shop to buy some bread.\n4 Isabella: Where are you going, William? To the library?\n  William: No, I’m not. I’m going to a friend’s house to listen to music.\n\n(Track 053)\nI’m going to the library to get a book.\nI’m going to the market to get some food.\nI’m going to the station to go away\nOn a holiday, a super holiday!',
 ex:[
 {type:'pick',t:'Listen and number (Student’s Book tr.49).',opts:['1','2','3','4'],items:[
  {q:'a',img:'b:ia',a:2},{q:'b',img:'b:ib',a:0},{q:'c',img:'b:ic',a:3},{q:'d',img:'b:id',a:1}]},
 {type:'pick',t:'Where are they going? Why?',opts:['to get a book','to play basketball','to buy some bread','to listen to music'],items:[
  {q:'Ryan is going to the library …',img:'b:ib',a:0},{q:'Hannah is going to the sports centre …',img:'b:id',a:1},{q:'Olivia is going to the shop …',img:'b:ia',a:2},{q:'William is going to a friend’s house …',img:'b:ic',a:3}]}
 ]},
{id:'l4',tab:'Robots in town',t:'Movers Listening · Where are the robots going?',src:'Student’s Book tr.53 · Track 056',audio:'sb056',pic:'b:robots',
 how:'Nghe và tìm xem các rô-bốt đi đâu: Caroline, Mark, Elly và Robert.',
 script:'Interviewer: Hi, Caroline. How are you?\nCaroline: I’m OK, thanks. But I’m so hungry.\nInterviewer: Are you going to the supermarket?\nCaroline: No, I’m not. I’m going to the café to get a salad. Yummy!\nInterviewer: OK. That sounds very good.\n\nInterviewer: Hi, Mark. Where are you going?\nMark: I’m going to the sports centre.\nInterviewer: The sports centre? What are you going to do there?\nMark: I’m going to go swimming.\nInterviewer: Wow! Have fun!\nMark: Thank you!\n\nInterviewer: Hello Elly!\nElly: Hello! Sorry but I can’t talk now. I’m going to the bank.\nInterviewer: The bank?\nElly: Yes, I’m going there to get some money. But it closes soon!\nInterviewer: OK. Goodbye.\nElly: Bye!\n\nInterviewer: Where are you going, Robert?\nRobert: Well, I’m going to the robot school.\nInterviewer: The robot school?\nRobert: Yes, I’m going to learn to fly a spaceship.\nInterviewer: That’s fantastic.',
 ex:[
 {type:'pick',t:'Listen and find out where the robots are going. Write C, M, E or R (Student’s Book tr.53).',opts:['café','sports centre','bank','school'],items:[
  {q:'C – Caroline',a:0},{q:'M – Mark',a:1},{q:'E – Elly',a:2},{q:'R – Robert',a:3}]},
 {type:'pick',t:'Why? Ask and answer.',opts:['to get a salad','to go swimming','to get some money','to learn to fly a spaceship'],items:[
  {q:'Caroline is going to the café …',a:0},{q:'Mark is going to the sports centre …',a:1},{q:'Elly is going to the bank …',a:2},{q:'Robert is going to the robot school …',a:3}]}
 ]},
{id:'l5',tab:'Camping',t:'Movers Listening Part 1 · Listen and draw lines',src:'Workbook tr.52 · Track 018',audio:'wb018',pic:'b:camp',
 how:'Kiểu đề Movers Part 1: nghe Sandra nói tên các bạn ở khu cắm trại. Chọn tên cho mỗi bạn. Câu 1 là ví dụ.',
 script:'Woman: Hello, Sandra.\nSandra: Hi, Ms Butler. When is dinner?\nWoman: At seven. Do you all like pizza?\nSandra: Yes, we do.\nWoman: What are your friends doing? Are they looking for something?\nSandra: Yes, we are all looking for a key.\nWoman: Can you tell me your friends’ names?\nSandra: Yes, of course. The boy below the tree is Ben.\nWoman: And the girl near the bikes with the hat?\nSandra: That’s Christine.\nWoman: And the girl in front of the tent on the right?\nSandra: That’s Hannah.\nWoman: And who is the boy opposite her?\nSandra: That’s Mike. And the boy behind the tent on the right is William.\nWoman: OK. And who is the girl between the tents?\nSandra: That’s Olivia.\nWoman: See you at seven.\nSandra: Yes, Ms Butler.',
 ex:[
 {type:'pick',t:'Listen and draw lines. There is one example (Workbook tr.52).',pic:'b:camp',opts:['Ben','Christine','Hannah','Mike','William','Olivia'],items:[
  {q:'the boy below the tree',a:0,ex:1},{q:'the girl with the hat near the bikes',a:1},{q:'the girl in front of the tent on the right',a:2},
  {q:'the boy opposite Hannah',a:3},{q:'the boy behind the tent on the right',a:4},{q:'the girl between the tents',a:5}]},
 {type:'mc',t:'Listen again and choose.',items:[
  {q:'What are the children looking for?',o:['a key','a ball','a dog','a map'],a:0,m:['chìa khoá','quả bóng','con chó','bản đồ']},
  {q:'When is dinner?',o:['at seven','at six','at eight','at half past seven'],a:0,m:['lúc 7 giờ','lúc 6 giờ','lúc 8 giờ','lúc 7 giờ 30']},
  {q:'What is for dinner?',o:['pizza','salad','soup','sandwiches'],a:0,m:['pizza','sa-lát','súp','bánh mì kẹp']}
 ]}
 ]},
{id:'l6',tab:'Excuse me…',t:'Put the dialogue in order · Where’s the bus station?',src:'Workbook tr.56 · Track 019',audio:'wb019',pic:'b:dlg',
 how:'Xếp đoạn hội thoại theo đúng thứ tự, rồi nghe để kiểm tra.',
 script:'A: Excuse me. Can you help me, please?\nB: Yes, of course.\nA: Where’s the bus station?\nB: The bus station is opposite the library.\nA: OK. And where’s the library?\nB: It’s next to the bank.\nA: Thank you. That’s very kind.\nB: You’re welcome!',
 ex:[
 {type:'order',t:'Put the dialogue in order. Then listen and check (Workbook tr.56).',first:1,lines:['A: Excuse me. Can you help me, please?','B: Yes, of course.','A: Where’s the bus station?','B: The bus station is opposite the library.','A: OK. And where’s the library?','B: It’s next to the bank.','A: Thank you. That’s very kind.','B: You’re welcome!']},
 {type:'gap',t:'Listen again and complete.',items:[
  {q:'The bus station is ___ the library.',a:['opposite']},{q:'The library is ___ ___ the bank.',a:[['next'],['to']]}]}
 ]},
{id:'l7',tab:'Dialogues',t:'Sorry. No time to play. · Look, it’s over there.',src:'Workbook tr.51 · Track 015',audio:'wb015',pic:'b:d1',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Dan: I want to stay.\n  Mum: Sorry. No time to play.\n  Dan: It’s not fair.\n  Mum: We have to go home now.\n2 Sue: An owl!\n  Aaron: Where? I can’t see anything.\n  Sue: Look, it’s over there. Above your head.\n  Aaron: Oh, yeah. Wow! It’s beautiful.',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.51).',items:[
  {q:'Dan: I want to stay. · Mum: Sorry. ___ ___ ___ ___.',a:[['No'],['time'],['to'],['play']]},
  {q:'Sue: ___, ___ ___ ___. Above your head.',a:[['Look'],['it’s','it is'],['over'],['there']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'Where is the owl?',pic:'b:d2',o:['above Aaron’s head','below the tree','in a car','next to Sue'],a:0,m:['trên đầu Aaron','dưới gốc cây','trong ô tô','cạnh Sue']},
  {q:'Why is Dan unhappy?',pic:'b:d1',o:['He wants to stay and play.','He is hungry.','He is lost.','He hasn’t got money.'],a:0,m:['Cậu muốn ở lại chơi.','Cậu đói.','Cậu bị lạc.','Cậu không có tiền.']}
 ]}
 ]},
{id:'l8',tab:'Tall buildings',t:'Think and learn · Why are some buildings tall?',src:'Student’s Book tr.54 · Track 057',audio:'sb057',
 how:'Nghe và chỉ vào toà nhà. Sau đó chọn tên toà nhà cho mỗi câu.',
 script:'Why are some buildings tall?\nBuildings are tall for different reasons.\nThis is a lighthouse by the sea. At night, ships can’t see the land, but they can see the light at the top of the building from far far away. The light shows the ships where to go.\nThese skyscrapers are very tall. They’re in the middle of a big city. The city is very crowded, and there isn’t much space to build. So, we build up high! Thousands of people live and work inside these skyscrapers. There are lots of shops inside too!\nWe often find clock towers in towns and cities. They are tall so that everyone can see what time it is! Clock towers have often got big bells inside. This clock tower is in London. The bell inside is called Big Ben.\nEvery large airport has got a tower. The people working inside this tower talk to the pilots and tell them when they can land and take off. It’s very important that they can see all the planes moving around the airport. They get a great view from the tower!\nBuildings are tall for different reasons. Let’s find out more!',
 ex:[
 {type:'pick',t:'Listen and point. Which building? (Student’s Book tr.54)',opts:['lighthouse','skyscraper','clock tower','airport tower'],items:[
  {q:'The light shows the ships where to go.',img:'b:lighthouse',a:0},{q:'Thousands of people live and work inside.',img:'b:skyscraper',a:1},
  {q:'Everyone can see what time it is. The bell is called Big Ben.',img:'b:clocktower',a:2},{q:'People inside talk to the pilots.',img:'b:airport',a:3}]},
 {type:'tf',t:'Listen again. True or false?',items:[
  {q:'Ships can see the light of the lighthouse at night.',a:true},
  {q:'Skyscrapers are in small villages.',a:false,fix:'They’re in the middle of a big city.'},
  {q:'The clock tower with Big Ben is in Paris.',a:false,fix:'It is in London.'},
  {q:'Every large airport has got a tower.',a:true}
 ]}
 ]},
{id:'l9',tab:'Phonics ar / r',t:'Phonics · /ɑː/ and /r/',src:'Student’s Book tr.51 · Track 055 · Workbook tr.51 · Track 016–017',audio:'sb055',audio2:'wb016',a2label:'🔤 Workbook · Track 016',pic:'b:phonics',
 how:'Nghe và nói: <i>Rory, Reery and Rury – robots in a faraway supermarket.</i> Rồi nghe các bạn đánh vần và viết từ.',
 script:'/ɑː/ /ɑː/ /ɑː/\n/r/ /r/ /r/\nRory, Reery and Rury – robots in a faraway supermarket.\nRory, Reery and Rury – robots in a faraway supermarket.\n\n(Workbook Track 016)\n1 How do you spell ‘rain’? R-A-I-N\n2 How do you spell ‘frog’? F-R-O-G\n3 How do you spell ‘market’? M-A-R-K-E-T\n4 How do you spell ‘park’? P-A-R-K\n5 How do you spell ‘write’? W-R-I-T-E\n6 How do you spell ‘art’? A-R-T\n7 How do you spell ‘hurry’? H-U-double R-Y',
 ex:[
 {type:'gap',t:'Listen and write (Workbook tr.51).',items:[
  {q:'1. ___',a:['rain'],ex:1},{q:'2. ___ 🐸',a:['frog']},{q:'3. ___',a:['market']},{q:'4. ___ 🌳',a:['park']},{q:'5. ___ ✍️',a:['write']},{q:'6. ___ 🎨',a:['art']},{q:'7. ___ 🏃',a:['hurry']}]},
 {type:'sort',t:'/ɑː/ (car) or /r/ (robot)?',bins:['/ɑː/ car','/r/ robot'],items:[['market',0],['rain',1],['park',0],['frog',1],['art',0],['write',1],['far',0],['Rory',1],['car',0],['hurry',1]]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: Up high',t:'The Explorers · Up high',src:'Student’s Book tr.50–51 · Track 054',audio:'sb054',
 how:'Nghe và đọc truyện. Cái gì cao hơn toà tháp?',
 comic:[['st1','Zelda: They’re going to the tower.|Lucy: Let’s hurry, Ben. The tower’s near the market square.|Ben: OK. Come on, Buster.'],
  ['st2','Lucy: Look, the tower’s over there, near the school. The next letter’s waiting for us!|Ben: Wow! There’s a funfair!'],
  ['st3','Ben: Let’s go to the funfair.|Lucy: Sorry, Ben. We’re going to the tower to get the next letter. No time to play!'],
  ['st4','Ben: Come on, Lucy!|Lucy: Mmm. The tower is high … but the Pirate Ship is higher.'],
  ['st5','Ben: Lucy! Where are you going?|Lucy: I’m going to the funfair to get the next letter!|Ben: What?'],
  ['st6','Lucy: Let’s go on the Pirate Ship. Quick!|Ben: The Pirate Ship?'],
  ['st7','Ben: We’re above the tower!|Lucy: Yes, we’re really high now. It’s scary!|Ben: There’s the letter. Look!|Lucy: It’s an R. Great!'],
  ['st8','Horax: Oh no!|Zelda: We’re in the wrong place!']],
 ex:[
 {type:'mc',t:'Answer the questions (Student’s Book tr.50–51).',items:[
  {q:'What is higher than the tower?',o:['the Pirate Ship','the school','the bank','the café'],a:0,m:['con tàu Cướp biển (trò chơi)','trường học','ngân hàng','quán cà phê']},
  {q:'What is the next letter?',o:['R','F','A','T'],a:0,m:['chữ R','chữ F','chữ A','chữ T']},
  {q:'Where are Horax and Zelda at the end?',o:['in the tower','on the Pirate Ship','in the funfair','in the café'],a:0,m:['trong toà tháp','trên tàu Cướp biển','ở khu vui chơi','trong quán cà phê']}
 ]},
 {type:'bank',t:'Read the story Up high again. Write the words (Workbook tr.50).',bank:['near','going','high','letter','dog'],items:[
  {q:'Lucy and Ben are going to the tower to get the next ___.',a:['letter'],ex:1},
  {q:'Lucy and Ben have got their ___ with them.',a:['dog']},
  {q:'‘Look, the tower’s over there, ___ the school.’',a:['near']},
  {q:'‘Lucy! Where are you ___?’',a:['going']},
  {q:'Lucy and Ben are really ___ on the Pirate Ship.',a:['high']}
 ]},
 {type:'order',t:'Put the lines in order (Workbook tr.50).',first:1,lines:['Ben and Lucy know that the tower is near the market square.','Ben wants to go to the funfair. Lucy says, ‘We’re going to the tower.’','Then Lucy doesn’t go to the tower. She goes to the funfair.','Ben and Lucy go on the Pirate Ship. They are above the tower.','Horax and Zelda are in the tower. It’s the wrong place.']},
 {type:'pick',t:'Find a picture where someone is … (Student’s Book tr.51)',opts:['excited 🤩','scared 😱','angry 😠','happy 😊'],items:[
  {q:'Ben: Wow! There’s a funfair!',img:'b:st2',a:0},{q:'Lucy: We’re really high now. It’s scary!',img:'b:st7',a:1},{q:'Horax: Oh no! We’re in the wrong place!',img:'b:st8',a:2},{q:'Lucy: It’s an R. Great!',img:'b:st7',a:3}]}
 ]},
{id:'rd2',tab:'Try new ideas',t:'Value · It’s often good to try out new ideas',src:'Workbook tr.50',split:true,
 how:'Đọc câu chuyện của Emma và Tom. Chúng ta học được gì?',
 text:'<img class="rimg r" src="img/emma.jpg" alt=""><p><b>Emma:</b> Tomorrow is Dad’s birthday. What can we give him?</p><p><b>Tom:</b> We always buy a CD for him. He loves music.</p><p><b>Emma:</b> What about something different?</p><p><b>Tom:</b> Have you got an idea?</p><p><b>Emma:</b> Yes, I have. Let’s buy a T-shirt. There’s a shop in the square. They can print a photo on the T-shirt.</p><p><b>Tom:</b> Great idea. And we can print ‘Dad, we love you!’ on it too.</p><p><b>Emma:</b> Yes, let’s do that.</p><p><i>The next day …</i></p><p><b>Emma/Tom:</b> Happy birthday, Dad!</p><p><b>Dad:</b> What a wonderful present! Thank you.</p>',
 ex:[
 {type:'pick',t:'What can we learn from it? (Workbook tr.50)',opts:['🙂 yes','🙁 no'],items:[{q:'It’s often good to try out new ideas.',a:0},{q:'Never listen to others.',a:1}]},
 {type:'tf',t:'Read and write t (true) or f (false).',items:[
  {q:'Tomorrow is Mum’s birthday.',a:false,fix:'Tomorrow is Dad’s birthday.'},
  {q:'They always buy a CD for Dad.',a:true},
  {q:'The T-shirt shop is in the square.',a:true},
  {q:'Dad doesn’t like the present.',a:false,fix:'Dad says: ‘What a wonderful present!’'}
 ]}
 ]},
{id:'rd3',tab:'Places in town',t:'Skills · Look and read. Write words.',src:'Student’s Book tr.52',split:true,
 how:'Xem 8 bức ảnh. Đọc từng câu và chọn đúng nơi.',
 text:'<div class="row" style="flex-wrap:wrap;gap:.4em"><img class="rimg" src="img/market.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/mapp.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/busstop.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/castle.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/bank.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/sports.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/library.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/carpark.jpg" style="width:47%;float:none;margin:0"></div><p><b>market · map · bus stop · castle · bank · sports centre · library · car park</b></p>',
 ex:[
 {type:'pick',t:'Look and read the sentences. Write words (Student’s Book tr.52).',opts:['market','map','bus stop','castle','bank','sports centre','library','car park'],items:[
  {q:'People go there to get money.',a:4},{q:'It’s old, and often next to a town.',a:3},{q:'This is a place where you go to find interesting books.',a:6},
  {q:'It’s a good place to buy fruit and vegetables.',a:0},{q:'You go there to play football and basketball, and go swimming.',a:5},{q:'You need it in a town when you are new. It helps you to find places.',a:1}]},
 {type:'pick',t:'Look at the letters on the signs. Write the words (Workbook tr.46).',pic:'b:signs',opts:['funfair','bank','market square','tower','library','bus station','car park','sports centre'],items:[
  {q:'farinuf',a:0,ex:1},{q:'ankb',a:1},{q:'kemart quares',a:2},{q:'wetor',a:3},{q:'laybrri',a:4},{q:'bsu tsaiont',a:5},{q:'rac aprk',a:6},{q:'soprst recetn',a:7}]},
 {type:'pick',t:'Look and write the places (Workbook tr.46).',opts:['library','tower','car park','market square','bank','sports centre'],items:[
  {q:'1',img:'b:p1',a:0,ex:1},{q:'2',img:'b:p2',a:1},{q:'3',img:'b:p3',a:2},{q:'4',img:'b:p4',a:3},{q:'5',img:'b:p5',a:4},{q:'6',img:'b:p6',a:5}]}
 ]},
{id:'rd4',tab:'Paul & Daisy',t:'Movers Reading & Writing · Read the text and choose the best answer',src:'Workbook tr.53',split:true,
 how:'Kiểu đề Movers: đọc lời của Paul, chọn câu trả lời hay nhất của Daisy.',
 text:'<img class="rimg r" src="img/lost.jpg" alt=""><p><b>Example</b></p><p><b>Paul:</b> I think we’re lost.<br><b>Daisy:</b><br><s>A There’s a bus stop opposite the bank.</s><br><s>B I think it’s a car park.</s><br><b>C Let’s look at the map. ✔</b></p><p>Paul and Daisy are visitors in a town. They have got a map. Read what Paul says and help Daisy answer.</p>',
 ex:[
 {type:'mc',t:'Read the text and choose the best answer (Workbook tr.53).',items:[
  {q:'Paul: Look! Can you see the museum?',o:['Yes, it’s near the market square.','It’s a big place.','There’s a café.'],a:0,m:['Có, nó ở gần quảng trường chợ.','Đó là một nơi lớn.','Có một quán cà phê.']},
  {q:'Paul: OK. Where are we going now?',o:['The tower is over there.','It’s above the window.','We’re going to the library.'],a:2,m:['Toà tháp ở đằng kia.','Nó ở trên cửa sổ.','Chúng ta đang đến thư viện.']},
  {q:'Paul: Why are we going there?',o:['To borrow a book about Egypt.','We’re going on Sunday.','It’s a castle.'],a:0,m:['Để mượn một quyển sách về Ai Cập.','Chúng ta đi vào Chủ nhật.','Đó là lâu đài.']},
  {q:'Paul: I’m a little hungry.',o:['We can go to the sports centre.','We can buy a sandwich at the supermarket.','Let’s go to the funfair.'],a:1,m:['Chúng ta có thể đi trung tâm thể thao.','Chúng ta có thể mua bánh mì kẹp ở siêu thị.','Đi khu vui chơi đi.']},
  {q:'Paul: Oh, no! I haven’t got any money!',o:['OK. Let’s go to the bank.','The library isn’t open now.','There’s a park opposite the market square.'],a:0,m:['Được, đi ngân hàng nhé.','Thư viện giờ chưa mở.','Có công viên đối diện quảng trường chợ.']},
  {q:'Paul: What a long day. Where can we get some rest?',o:['Yes, let’s get a salad.','No, it’s not near the market.','Let’s go to the park and sit under a tree.'],a:2,m:['Ừ, mua sa-lát đi.','Không, nó không gần chợ.','Ra công viên ngồi dưới gốc cây đi.']}
 ]}
 ]},
{id:'rd5',tab:'Tall buildings',t:'Think and learn · Read and write the names of the buildings',src:'Student’s Book tr.54 · Workbook tr.54',split:true,
 how:'Đọc 4 đoạn văn và viết tên toà nhà. Sau đó đọc lời 4 bạn nhỏ (Workbook).',
 text:'<div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/lighthouse.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/skyscraper.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/airport.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/clocktower.jpg" style="width:24%;float:none;margin:0"></div><ol class="kq"><li>The people in this building can see planes flying, landing and moving around the airport. They talk to the pilots and tell them when they can land their planes.</li><li>This building is by the sea. At night, ships can’t see the land, but they can see the light at the top of this building. The light shows the ships where to go.</li><li>This big building is usually in a city. There can be flats, banks and shops in this building.</li><li>This building can be in a city or a town. The building tells people what time it is.</li></ol><hr><p><b>Workbook tr.54</b></p><ol class="kq"><li>This is my favourite building in our town. It’s very tall and old. I listen to the bells that ring every hour so that I know what time it is.</li><li>My dad’s job is tiring because he has to climb many stairs. He goes to the top of the tower every day and cleans a big light. He makes sure it always works because it keeps boats safe.</li><li>Mum checks traffic in the sky so that aeroplanes don’t have accidents. She uses computers to help her. These computers show her where aeroplanes are in the sky.</li><li>We always go to the top of this building so that we can see the city below us. There’s a big café and a restaurant there too. I love seeing the aeroplanes fly by and sometimes the clouds are so close that you think you are flying in them.</li></ol>',
 ex:[
 {type:'pick',t:'Read and write the names of the buildings (Student’s Book tr.54).',opts:['lighthouse','skyscraper','airport tower','clock tower'],items:[
  {q:'1. The people in this building can see planes …',a:2},{q:'2. This building is by the sea …',a:0},{q:'3. This big building is usually in a city …',a:1},{q:'4. The building tells people what time it is.',a:3}]},
 {type:'pick',t:'Read and write the words (Workbook tr.54).',opts:['lighthouse','skyscraper','airport tower','clock tower'],items:[
  {q:'1. I listen to the bells … It’s a/an ___.',img:'b:f1',a:3,ex:1},{q:'2. He cleans a big light … It’s a/an ___.',img:'b:f2',a:0},{q:'3. Mum checks traffic in the sky … It’s a/an ___.',img:'b:f3',a:2},{q:'4. We can see the city below us … It’s a/an ___.',img:'b:f4',a:1}]},
 {type:'pick',t:'Why do you think they’re tall? Choose a, b or c (Student’s Book tr.54).',opts:['a – people can see it from far away','b – people can see lots of things outside','c – there can be lots of things inside'],items:[
  {q:'lighthouse',img:'b:lighthouse',a:0},{q:'skyscraper',img:'b:skyscraper',a:2},{q:'airport tower',img:'b:airport',a:1},{q:'clock tower',img:'b:clocktower',a:0}]}
 ]},
{id:'rd6',tab:'Famous towers',t:'Think and learn · Look and match',src:'Workbook tr.55',split:true,
 how:'Đọc 3 đoạn văn về 3 công trình nổi tiếng. Nối và đánh dấu ✔.',
 text:'<div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/eiffel.jpg" style="width:30%;float:none;margin:0"><img class="rimg" src="img/empire.jpg" style="width:33%;float:none;margin:0"><img class="rimg" src="img/amazon.jpg" style="width:33%;float:none;margin:0"></div><p><b>a</b> This is a tower in the rainforest. Scientists use it to study the rainforest and weather. It is 325 metres tall.</p><p><b>b</b> This tower is in Paris and many people climb it so that they can see the city below. It is a very famous tower and many tourists visit it.</p><p><b>c</b> This building has many offices in it and more than 20,000 people work in it. There is also a special area for people to visit so that they can see New York below.</p>',
 ex:[
 {type:'pick',t:'Look and match (Workbook tr.55).',opts:['a','b','c'],items:[
  {q:'The Eiffel Tower',img:'b:eiffel',a:1},{q:'The Empire State Building',img:'b:empire',a:2},{q:'The Amazon Tall Tower Observatory',img:'b:amazon',a:0}]},
 {type:'mc',t:'Read and tick ✔ (Workbook tr.55).',items:[
  {q:'The Eiffel Tower is tall so that …',o:['people can see the city.','people can finish building it.'],a:0,m:['mọi người ngắm được thành phố.','mọi người xây xong nó.']},
  {q:'The Empire State Building is tall so that …',o:['lots of people can work there.','tourists can see 20,000 people.'],a:0,m:['nhiều người làm việc được ở đó.','du khách thấy được 20.000 người.']},
  {q:'The Amazon Tall Tower Observatory is tall so that …',o:['animals can climb it.','scientists can see the rainforest.'],a:1,m:['động vật trèo lên được.','các nhà khoa học quan sát được rừng mưa.']}
 ]}
 ]},
{id:'rd7',tab:'My Super Mind',t:'Revision · Colour the bricks · What do we find in towns?',src:'Workbook tr.57',split:true,
 how:'Ghép 3 viên gạch thành câu đúng, rồi viết về thị trấn của em.',
 text:'<img class="rimg r" src="img/mytown.jpg" alt=""><p><b>Example:</b> There’s a museum, a market square and a library where I live. There isn’t a bank.</p><p><b>Big Question:</b> What do we find in towns?<br>In towns we can find: a tower, a library, a car park, … and …</p>',
 ex:[
 {type:'match',t:'Colour the bricks to make sentences (Workbook tr.57).',left:['I’m going to the sports centre …','We’re going to the library …','He’s going to the café …','The museum is opposite …','The café is near …'],
  right:['the park.','to get a sandwich.','to play tennis.','the bus station.','to get a book.'],key:[2,4,1,3,0],ex:1},
 {type:'gap',t:'Write in the missing words.',items:[
  {q:'We’re going to the library ___ get a book.',a:['to']},
  {q:'I’m going to the sports centre to ___ tennis.',a:['play']},
  {q:'He’s ___ to the café to get a sandwich.',a:['going']},
  {q:'The museum ___ opposite the bus station.',a:['is']}
 ]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:town',q:'Look at the picture. What places can you see in this town?',m:'I can see a bank, a tower, a funfair, a library and a car park.',k:['bank','tower','library'],ctx:'Big picture of a town map: bank, tower, funfair, library, market square, supermarket, bus station, car park, sports centre. Lucy, Ben and Zelda look at the map.'},
{pic:'b:map47',q:'Where is the bank?',m:'The bank is next to the sports centre.',k:['next to','near','opposite'],ctx:'Town map: sports centre and bank at the top left, a clock tower top right, library in the middle, supermarket right, funfair left, car park at the bottom with shops.'},
{pic:'b:pc',q:'Where is the clock?',m:'The clock is above the window.',k:['above'],ctx:'A red brick tower: a clock at the top, a window at the bottom (clock above window).'},
{pic:'b:townb',q:'Where is the cinema?',m:'The cinema is opposite the library.',k:['opposite'],ctx:'Town picture: cinema opposite the library, tower behind the cinema, sports centre between the cinema and the café, castle above the sports centre, boat below the bridge, school near the park.'},
{pic:'b:ib',q:'Where is Ryan going? Why?',m:'He is going to the library to get a book.',k:['going to','library','to get'],ctx:'A boy thinking about taking a book in a library (going to the library to get a book).'},
{pic:'b:id',q:'Where is Hannah going? Why?',m:'She is going to the sports centre to play basketball.',k:['going to','sports centre','basketball'],ctx:'A girl thinking about playing basketball at the sports centre.'},
{q:'Where are you going after school? Why?',m:'I’m going to the park to play football.',k:['going to','to'],ctx:'Personal question: answer with be going to + place + to + verb.'},
{pic:'b:st7',q:'How do Ben and Lucy feel? Why?',m:'They are scared because they are really high on the Pirate Ship.',k:['scared','high'],ctx:'Story: Ben and Lucy on the Pirate Ship ride above the tower. Lucy: It’s scary! They find the letter R.'},
{pic:'b:lighthouse',q:'Why is a lighthouse tall?',m:'It’s tall so that ships can see the light from far away.',k:['so that','ships','light'],ctx:'A lighthouse by the sea. It is tall so that ships can see its light from far away at night.'},
{pic:'b:dlg',q:'A visitor asks you: “Excuse me. Where’s the bank?” What do you say?',m:'Yes, of course. The bank is opposite the library.',k:['opposite','next to','near'],ctx:'Role play: a visitor asks the way. The child explains using opposite / next to / between / near.'},
{q:'Tell me about your town. What is there? Where is it?',m:'There’s a market, a library and a park in my town. The library is opposite the park. There isn’t a castle.',k:['there is','there’s','opposite','near'],free:true,ctx:'Open question: describe places in your town with there is/are and prepositions of place.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Thư viện ở đối diện công viên.',a:['The library is opposite the park.','The library’s opposite the park.']},
{vi:'Ngân hàng ở gần bến xe buýt.',a:['The bank is near the bus station.']},
{vi:'Đồng hồ ở trên cửa sổ.',a:['The clock is above the window.']},
{vi:'Bãi đỗ xe ở giữa siêu thị và trung tâm thể thao.',a:['The car park is between the supermarket and the sports centre.']},
{vi:'Bạn đang đi đâu vậy?',a:['Where are you going?']},
{vi:'Tớ đang đi thư viện để lấy một quyển sách.',a:['I’m going to the library to get a book.','I am going to the library to get a book.','I’m going to the library to borrow a book.']},
{vi:'Cô ấy đang đi ngân hàng để lấy tiền.',a:['She’s going to the bank to get some money.','She is going to the bank to get money.','She is going to the bank to get some money.']},
{vi:'Chúng tớ đang đi đến trung tâm thể thao để bơi.',a:['We’re going to the sports centre to go swimming.','We are going to the sports centre to swim.','We are going to the sports centre to go swimming.']},
{vi:'Xin lỗi. Bạn giúp tôi được không?',a:['Excuse me. Can you help me, please?','Excuse me. Can you help me?']},
{vi:'Cảm ơn. Bạn thật tốt bụng.',a:['Thank you. That’s very kind.','Thank you. That is very kind.','Thank you. You’re very kind.']},
{vi:'Ngọn hải đăng cao để tàu thuyền có thể nhìn thấy ánh sáng.',a:['The lighthouse is tall so that ships can see the light.','A lighthouse is tall so that ships can see the light.']},
{vi:'Ôi không! Chúng ta đến nhầm chỗ rồi!',a:['Oh no! We’re in the wrong place!','Oh no! We are in the wrong place!']},
{vi:'Viết 4–5 câu về thị trấn/khu phố của em: có những nơi nào, chúng ở đâu (dùng opposite, near, next to, between).',a:['There’s a market, a library and a park in my town. The library is opposite the park. The market is next to the bank. There isn’t a castle.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Lucy',s:'Let’s hurry, Ben. The tower’s near the market square.'},
{w:'Lucy',s:'Look, the tower’s over there, near the school.'},
{w:'Ben',s:'Wow! There’s a funfair!'},
{w:'Lucy',s:'Sorry, Ben. We’re going to the tower to get the next letter. No time to play!'},
{w:'Lucy',s:'The tower is high, but the Pirate Ship is higher.'},
{w:'Ben',s:'We’re above the tower!'},
{w:'Lucy',s:'Yes, we’re really high now. It’s scary!'},
{w:'Zelda',s:'We’re in the wrong place!'},
{img:'b:map47',s:'The library is over there. It’s opposite the park, near the bank.'},
{img:'b:pa',s:'Below the sports centre there’s a door.'},
{img:'b:ib',s:'I’m going to the library to get a book.'},
{img:'b:ia',s:'I’m going to the market to get some food.'},
{img:'b:dlg',s:'Excuse me. Can you help me, please?'},
{img:'b:phonics',s:'Rory, Reery and Rury – robots in a faraway supermarket.'}
]
};
