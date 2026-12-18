/* Super Minds 3 (Second Edition, Cambridge) · Unit 2 · The picnic
   Student's Book tr. 22–33 · Workbook tr. 22–33 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u02',no:2,book:'Super Minds 3',title:'The picnic',vi:'Buổi dã ngoại',page:'Student’s Book tr. 22–33 · Workbook tr. 22–33',
bq:'What’s good to eat?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['apple juice','/ˈæpl dʒuːs/','n','nước ép táo','b:applejuice'],['roll','/rəʊl/','n','bánh mì cuộn','b:rollb'],
['cheese','/tʃiːz/','n','phô mai','b:cheese'],['water','/ˈwɔːtə/','n','nước','b:water'],
['soup','/suːp/','n','món súp, canh','b:soup'],['vegetables','/ˈvedʒtəblz/','n','rau củ','b:vegetables'],
['lemonade','/ˌleməˈneɪd/','n','nước chanh','b:lemonade'],['salad','/ˈsæləd/','n','món sa-lát, rau trộn','b:salad'],
['picnic','/ˈpɪknɪk/','n','buổi dã ngoại, ăn ngoài trời','b:picnic'],['onion','/ˈʌnjən/','n','củ hành','b:onions'],
['beans','/biːnz/','n','hạt đậu','b:beans'],['fish','/fɪʃ/','n','cá','b:fish'],
['potato','/pəˈteɪtəʊ/','n','khoai tây','b:potatoes'],['peas','/piːz/','n','đậu Hà Lan','b:peas'],
['chicken','/ˈtʃɪkɪn/','n','thịt gà','b:chicken'],['carrot','/ˈkærət/','n','cà rốt','b:carrots'],
['tomato','/təˈmɑːtəʊ/','n','cà chua','b:tomatoes'],['sausage','/ˈsɒsɪdʒ/','n','xúc xích','b:f_sausage'],
['sandwich','/ˈsænwɪtʃ/','n','bánh mì kẹp','b:f_sandwich'],['mushroom','/ˈmʌʃrʊm/','n','nấm','b:mushrooms'],
['lettuce','/ˈletɪs/','n','rau xà lách','b:lettuce'],['watermelon','/ˈwɔːtəmelən/','n','dưa hấu','b:fd'],
['roots','/ruːts/','n','rễ (cây)','b:roots'],['stems','/stemz/','n','thân (cây)','b:stems'],
['leaves','/liːvz/','n (số nhiều)','lá (leaf → leaves)','b:leaves'],['seeds','/siːdz/','n','hạt','b:seeds'],
['fruit','/fruːt/','n','quả, trái cây','b:fruit'],['meal','/miːl/','n','bữa ăn','b:meals'],
['medicine','/ˈmedsn/','n','thuốc','1f48a'],['snake','/sneɪk/','n','con rắn','1f40d'],
['waterfall','/ˈwɔːtəfɔːl/','n','thác nước','b:st6'],['hungry','/ˈhʌŋɡri/','adj','đói','1f60b'],
['thirsty','/ˈθɜːsti/','adj','khát','1f964']
],
/* ============ GRAMMAR (Language focus SB tr.23, 25, 120 + WB tr.22–25, 27) ============ */
G:[
{id:'g1',tab:'some / any',t:'Is there any …? · Are there any …? · some / any',rt:'Hỏi và trả lời: có … không? (some / any)',
 rule:'<b>some</b> dùng trong câu <b>khẳng định</b> · <b>any</b> dùng trong câu <b>hỏi</b> và <b>phủ định</b>.<br>Danh từ không đếm được (cheese, water, food, juice…) → <b>Is there any …?</b> {{Is there any cheese in your bag?}} → {{Yes, there is some cheese.}} / {{No, there isn’t any cheese.}}<br>Danh từ số nhiều (rolls, apples, tomatoes…) → <b>Are there any …?</b> {{Are there any rolls in your bag?}} → {{Yes, there are some rolls.}} / {{No, there aren’t any rolls.}}',
 items:[
 {t:'mc',q:'Are there ___ tomatoes?',pic:'b:tomatoes',o:['some','any','a','an'],a:1,s:'Are there any tomatoes?',m:['một vài (câu khẳng định)','nào (câu hỏi / phủ định)','một (đếm được, số ít)','một (trước nguyên âm)'],why:'Câu hỏi → any'},
 {t:'mc',q:'Yes, there are ___ tomatoes.',pic:'b:tomatoes',o:['any','a','some','an'],a:2,s:'Yes, there are some tomatoes.',m:['nào (câu hỏi / phủ định)','một','một vài (câu khẳng định)','một (trước nguyên âm)'],why:'Câu khẳng định → some'},
 {t:'mc',q:'Is there ___ cheese?',pic:'b:cheese',o:['any','some','many','a'],a:0,s:'Is there any cheese?',m:['nào (câu hỏi)','một vài (khẳng định)','nhiều (đếm được)','một'],why:'Câu hỏi → any'},
 {t:'mc',q:'No, there isn’t ___ cheese.',pic:'b:cheese',o:['some','a','any','an'],a:2,s:'No, there isn’t any cheese.',m:['một vài (khẳng định)','một','nào (phủ định)','một (trước nguyên âm)'],why:'Câu phủ định → any'},
 {t:'mc',q:'___ there any rolls in your bag?',pic:'b:rollb',o:['Is','Are','Do','Does'],a:1,s:'Are there any rolls in your bag?',m:['(số ít / không đếm được)','(số nhiều)','(trợ động từ – hiện tại đơn)','(trợ động từ – ngôi 3)'],why:'rolls = số nhiều → Are there'},
 {t:'mc',q:'___ there any water in that bottle?',pic:'b:water',o:['Are','Is','Have','Has'],a:1,s:'Is there any water in that bottle?',m:['(số nhiều)','(không đếm được)','có (sở hữu)','có (sở hữu, ngôi 3)'],why:'water = không đếm được → Is there'},
 {t:'mc',q:'No, there isn’t, but there is ___ orange juice.',o:['any','some','a','many'],a:1,s:'No, there isn’t, but there is some orange juice.',m:['nào','một vài / một ít','một','nhiều'],why:'there is (khẳng định) → some'},
 {t:'tf',q:'There are some vegetables in the salad.',pic:'b:salad',a:true},
 {t:'tf',q:'There isn’t any water in the glass.',pic:'b:water',a:false,fix:'There is some water in the glass.'},
 {t:'tf',q:'There are some carrots on the plate.',pic:'b:plate1',a:true},
 {t:'sort',bins:['some','any'],items:[['Yes, there is ___ bread.',0,'','Yes, there is some bread.'],['Is there ___ chicken?',1,'b:chicken','Is there any chicken?'],['No, there isn’t ___ chicken.',1,'','No, there isn’t any chicken.'],['There’s ___ water too.',0,'b:water','There’s some water too.'],['Are there ___ onions in your roll?',1,'b:onions','Are there any onions in your roll?'],['No, there aren’t ___ apples.',1,'','No, there aren’t any apples.'],['There is ___ ice cream.',0,'','There is some ice cream.']]},
 {t:'type',q:'Are there ___ carrots in the fridge? (some / any)',pic:'b:carrots',ans:['any'],s:'Are there any carrots in the fridge?'},
 {t:'type',q:'Yes, there are ___ carrots. (some / any)',pic:'b:carrots',ans:['some'],s:'Yes, there are some carrots.'},
 {t:'order',s:'Is there any cheese in your roll?',pic:'b:cheese',vi:'Trong bánh mì của bạn có phô mai không?'},
 {t:'order',s:'There aren’t any rolls in my bag.',pic:'b:rollb',vi:'Trong túi của tớ không có cái bánh mì nào.'}
 ]},
{id:'g2',tab:'Shall we …?',t:'Suggestions · Shall we …? · How about …? · Let’s …',rt:'Rủ rê, gợi ý cùng làm gì',
 rule:'<b>Shall we + V …?</b> = Chúng mình … nhé? {{Shall we put some carrots in the soup?}}<br><b>How about + some + danh từ?</b> = Thêm … thì sao? {{How about some peas?}} {{And how about some onions?}}<br><b>Let’s + V</b> = Chúng mình hãy … {{Let’s make some soup.}} {{Let’s stop and have a picnic.}}<br>Trả lời: {{Good idea!}} {{Yes, I love potatoes.}} {{No, I don’t like tomatoes.}} {{I’m not sure.}}',
 items:[
 {t:'mc',q:'___ we put some carrots in the soup?',pic:'b:carrots',o:['Shall','Let’s','How','Would'],a:0,s:'Shall we put some carrots in the soup?',m:['… nhé? (gợi ý)','hãy (không dùng trong câu hỏi)','thế nào','(mời) bạn có muốn'],why:'Shall we + V …?'},
 {t:'mc',q:'How about ___ onions?',pic:'b:onions',o:['any','some','a','put'],a:1,s:'How about some onions?',m:['nào','một vài / một ít','một','đặt vào'],why:'How about + some + danh từ'},
 {t:'mc',q:'___ make some soup.',pic:'b:soup',o:['Shall','Let’s','How about','Do'],a:1,s:'Let’s make some soup.',m:['(dùng trong câu hỏi)','Chúng mình hãy','Thế còn … thì sao (+ danh từ)','làm'],why:'Let’s + V'},
 {t:'mc',q:'Shall we have some bread with cheese? – ___',pic:'b:cheese',o:['Good idea!','Yes, there is.','I’m six.','Here you are.'],a:0,s:'Shall we have some bread with cheese? Good idea!',m:['Ý hay đấy!','Có, có đấy. (trả lời Is there…?)','Tớ 6 tuổi.','Của bạn đây.']},
 {t:'mc',q:'How about some tomatoes? – No, I ___ like tomatoes.',pic:'b:tomatoes',o:['doesn’t','not','don’t','isn’t'],a:2,s:'How about some tomatoes? No, I don’t like tomatoes.',m:['không (he/she/it)','không','không (I/you/we/they)','không phải là'],why:'I → don’t'},
 {t:'mc',q:'Shall we put ___ potatoes?',pic:'b:potatoes',o:['in some','some in','any in','in any'],a:1,s:'Shall we put some potatoes in?',m:['sai trật tự','some + danh từ … in (đúng)','any (dùng sai)','sai trật tự'],why:'Shall we put some … in?'},
 {t:'tf',q:'“Shall we put some peas in?” = Chúng mình cho thêm đậu Hà Lan vào nhé?',pic:'b:peas',a:true},
 {t:'tf',q:'“How about some fish soup?” = Bạn có thích cá không?',a:false,fix:'= Món súp cá thì sao? (gợi ý)'},
 {t:'sort',bins:['Shall we …?','How about …?','Let’s …'],items:[['___ put some onions in our soup?',0,'b:onions','Shall we put some onions in our soup?'],['___ some potato soup?',1,'b:potatoes','How about some potato soup?'],['___ make a salad.',2,'b:salad','Let’s make a salad.'],['___ some peas?',1,'b:peas','How about some peas?'],['___ have a picnic?',0,'b:picnic','Shall we have a picnic?'],['___ go now. Come on.',2,'','Let’s go now. Come on.']]},
 {t:'type',q:'___ we put some tomatoes in? (gợi ý cùng làm)',pic:'b:tomatoes',ans:['Shall'],s:'Shall we put some tomatoes in?'},
 {t:'type',q:'I’m not sure. ___ ___ some peas? (Thế còn … thì sao?)',pic:'b:peas',ans:['How about'],s:'I’m not sure. How about some peas?'},
 {t:'order',s:'Shall we put some carrots in the soup?',pic:'b:carrots',vi:'Chúng mình cho thêm cà rốt vào súp nhé?'},
 {t:'order',s:'And how about some onions?',pic:'b:onions',vi:'Thêm hành nữa thì sao?'},
 {t:'order',s:'Let’s stop and have a picnic.',pic:'b:picnic',vi:'Chúng mình dừng lại ăn dã ngoại đi.'}
 ]},
{id:'g3',tab:'Would you like …?',t:'Would you like some …? · I’d like … · Shall I …?',rt:'Mời, xin và đề nghị giúp',
 rule:'Mời ai đó: <b>Would you like some …?</b> {{Would you like some lemonade?}} → {{Yes, please. I’d love some.}} / {{No, thanks. I don’t like lemonade.}}<br>Nói mình muốn gì (lịch sự): <b>I’d like … = I would like …</b> {{I’d like a pizza with cheese, please.}}<br>Đề nghị giúp: <b>Shall I + V …?</b> {{Shall I get you some medicine?}} {{Shall I help you?}}<br>Nói mình đói / khát: {{I’m hungry.}} {{I’m thirsty.}}',
 items:[
 {t:'mc',q:'I’m thirsty. – ___ you like some water?',pic:'b:water',o:['Do','Would','Are','Shall'],a:1,s:'I’m thirsty. Would you like some water?',m:['(hỏi thói quen: Do you like…? = có thích)','(lời mời: Would you like…?)','là','… nhé?'],why:'Lời mời → Would you like …?'},
 {t:'mc',q:'Would you like some lemonade? – No, ___. I don’t like lemonade.',pic:'b:lemonade',o:['please','thanks','sorry','OK'],a:1,s:'Would you like some lemonade? No, thanks. I don’t like lemonade.',m:['làm ơn (nhận lời)','cảm ơn (từ chối lịch sự)','xin lỗi','được thôi'],why:'Từ chối: No, thanks.'},
 {t:'mc',q:'Would you like some cheese? – Yes, ___. I’d love some.',pic:'b:cheese',o:['thanks','please','no','sorry'],a:1,s:'Would you like some cheese? Yes, please. I’d love some.',m:['cảm ơn','làm ơn (nhận lời)','không','xin lỗi'],why:'Nhận lời: Yes, please.'},
 {t:'mc',q:'I’m ___. Can I have a chicken roll, please?',pic:'1f60b',o:['thirsty','hungry','tired','cold'],a:1,s:'I’m hungry. Can I have a chicken roll, please?',m:['khát','đói','mệt','lạnh']},
 {t:'mc',q:'It’s my head. It hurts. – ___ I get you some medicine?',pic:'b:dial1',o:['Shall','Would','Do','Let’s'],a:0,s:'It’s my head. It hurts. Shall I get you some medicine?',m:['… nhé? (Shall I = để tớ … nhé?)','(lời mời)','(hỏi thói quen)','hãy (không dùng trong câu hỏi)'],why:'Đề nghị giúp → Shall I …?'},
 {t:'mc',q:'Can I help you? – I’d ___ a pizza with cheese, please.',pic:'b:d_pizza',o:['like','likes','liking','to like'],a:0,s:'Can I help you? I’d like a pizza with cheese, please.',m:['muốn (I’d like = I would like)','thích (ngôi 3)','sai cấu trúc','sai cấu trúc'],why:'I’d like + danh từ'},
 {t:'tf',q:'“Would you like some soup?” = Bạn có muốn ăn súp không?',pic:'b:soup',a:true},
 {t:'tf',q:'“Do you like soup?” = Bạn có muốn ăn súp bây giờ không?',a:false,fix:'= Bạn có thích súp không? (sở thích)'},
 {t:'sort',bins:['Yes, please.','No, thanks.'],items:[['Would you like a cheese sandwich? (Tớ thích phô mai lắm!)',0,'b:f_sandwich','Yes, please. I’d love one.'],['Would you like a chicken roll? (Tớ không thích thịt gà.)',1,'b:chicken','No, thanks. I don’t like chicken.'],['Would you like some water? (Tớ khát quá!)',0,'b:water','Yes, please.'],['Would you like some fish? (Tớ không ăn cá.)',1,'b:fish','No, thanks.'],['Shall I help you? (Tớ tự làm được rồi.)',1,'b:dial2','No, thanks. I think I’ve got it.']]},
 {t:'type',q:'Would you like some apple juice? – Yes, ___. (nhận lời)',pic:'b:applejuice',ans:['please'],s:'Would you like some apple juice? Yes, please.'},
 {t:'type',q:'___ you like some salad? (lời mời)',pic:'b:salad',ans:['Would'],s:'Would you like some salad?'},
 {t:'order',s:'Would you like some lemonade?',pic:'b:lemonade',vi:'Bạn có muốn uống nước chanh không?'},
 {t:'order',s:'Shall I get you some medicine?',pic:'1f48a',vi:'Để tớ lấy thuốc cho bạn nhé?'},
 {t:'order',s:'I’d like a cheese sandwich, please.',pic:'b:f_sandwich',vi:'Cho tớ một bánh mì kẹp phô mai ạ.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'The picnic',t:'Ben and Lucy have a picnic',src:'Student’s Book tr.22 · Track 022',audio:'sb022',pic:'b:p22',
 how:'Nghe Ben và Lucy rồi trả lời câu hỏi. Từ vựng của bài (Track 021) ở nút thứ hai.',audio2:'sb021',a2label:'🔤 Từ vựng · Track 021',
 script:'Ben: We have to find a pool somewhere near the village.\nLucy: But where?\nBen: I’m not sure but I’m hungry. Let’s stop and have a picnic.\nLucy: Good idea.\nBen: Lucy, would you like some lemonade?\nLucy: No, thanks. I don’t like lemonade.\nBen: How about some water?\nLucy: Yes, please.\nBen: Here you are. Here’s a bottle of water.\nBen: Wow. I’m really hungry.\nLucy: Would you like some cheese?\nBen: Yes, I’d love some cheese.\nBen: What’s the matter with Buster?\nLucy: Buster! Buster!',
 ex:[
 {type:'mc',t:'Listen and choose the right answer (Student’s Book tr.22).',items:[
  {q:'What are Ben and Lucy looking for?',o:['a pool near the village','a picnic basket','their dog','a waterfall'],a:0,m:['một cái hồ gần ngôi làng','một giỏ dã ngoại','con chó của họ','một thác nước']},
  {q:'What does Lucy drink?',o:['lemonade','apple juice','water','milk'],a:2,m:['nước chanh','nước ép táo','nước lọc','sữa']},
  {q:'What does Ben eat?',o:['soup','cheese','a roll','salad'],a:1,m:['súp','phô mai','bánh mì cuộn','sa-lát']},
  {q:'Why is Buster barking?',o:['He’s hungry.','There’s a snake.','He wants water.','He’s happy.'],a:1,m:['Nó đói.','Có một con rắn.','Nó muốn uống nước.','Nó vui.']},
  {q:'Lucy doesn’t like ___.',o:['water','cheese','lemonade','picnics'],a:2,m:['nước','phô mai','nước chanh','dã ngoại']}
 ]},
 {type:'pick',t:'Who says it? Ben or Lucy?',opts:['Ben','Lucy'],items:[
  {q:'I’m not sure but I’m hungry.',a:0},{q:'No, thanks. I don’t like lemonade.',a:1},{q:'How about some water?',a:0},
  {q:'Would you like some cheese?',a:1},{q:'What’s the matter with Buster?',a:0}]}
 ]},
{id:'l2',tab:'Guess the roll',t:'Guess what’s in my roll!',src:'Student’s Book tr.23 · Track 023',audio:'sb023',
 how:'Nghe và chọn đúng ổ bánh mì (roll) của bạn nam. Sau đó điền <b>some</b> hoặc <b>any</b>.',
 script:'Boy: Guess what’s in my roll!\nGirl: Are there any tomatoes?\nBoy: Yes, there are some tomatoes.\nGirl: Is there any cheese?\nBoy: No, there isn’t any cheese.\nGirl: Is there any chicken?\nBoy: Yes, there’s some chicken.',
 ex:[
 {type:'mc',t:'Listen and tick ✔ the roll.',items:[
  {q:'Which is the boy’s roll?',o:['b:rolla','b:rollb','b:rollc'],a:1,m:['a – cà chua, trứng, xà lách','b – cà chua, thịt gà','c – phô mai'],pics:1}]},
 {type:'gap',t:'Complete with some or any (Student’s Book tr.23).',items:[
  {q:'Are there ___ tomatoes?',a:['any']},{q:'Yes, there are ___ tomatoes.',a:['some']},
  {q:'Is there ___ cheese?',a:['any']},{q:'No, there isn’t ___ cheese.',a:['any']},{q:'Yes, there’s ___ chicken.',a:['some']}
 ]}
 ]},
{id:'l3',tab:'Song',t:'Song · Good idea!',src:'Student’s Book tr.24 · Track 025 (karaoke: Track 026)',audio:'sb025',audio2:'sb026',a2label:'🎤 Karaoke (Track 026)',pic:'b:song',
 how:'Nghe bài hát, nối đồ uống / rau với món ăn. Sau đó điền từ còn thiếu và hát theo bản karaoke!',
 script:'Is there any lemonade\nIn your soup today?\nMix it in, eat it all,\nThen go out and play.\n\nGood idea, good idea!\nThat sounds good to me!\nGood idea, good idea!\nI’m so hungry!\n\nIs there any apple juice\nIn your salad too?\nMix it in, eat it all\nThat’s my lunch for you.\n\nGood idea, good idea! …\n\nAre there any vegetables\nIn your jam roll, please?\nMix them in, eat them all\nWith a piece of cheese.\n\nGood idea, good idea! …',
 ex:[
 {type:'pick',t:'Listen and match the food (Student’s Book tr.24).',opts:['a salad','b jam roll','c soup'],items:[
  {q:'lemonade',img:'b:lemonade',a:2},{q:'apple juice',img:'b:applejuice',a:0},{q:'vegetables',img:'b:vegetables',a:1}]},
 {type:'gap',t:'Remember the song. Complete the words.',items:[
  {q:'Is there any lemonade / In your ___ today?',a:['soup']},
  {q:'Mix it in, eat it all, / Then go out and ___.',a:['play']},
  {q:'Good idea, good idea! / That sounds ___ to me!',a:['good']},
  {q:'Is there any apple juice / In your ___ too?',a:['salad']},
  {q:'Are there any vegetables / In your jam ___, please?',a:['roll']},
  {q:'Mix them in, eat them all / With a piece of ___.',a:['cheese']}
 ]},
 {type:'gap',t:'The picnic sandwich song (Workbook tr.24). Write words that rhyme.',items:[
  {q:'Are there any ___? / Is there any jam? / … For me and my friend Pam!',a:['tomatoes','tomato']},
  {q:'Is there any ___? (vần với Pam)',a:['jam']}
 ]}
 ]},
{id:'l4',tab:'Let’s make soup',t:'Let’s make some soup',src:'Student’s Book tr.25 · Track 027',audio:'sb027',
 how:'Nghe hai bạn nấu súp. Chọn ✔ những thứ <b>có trong món súp</b>. Bài “Watch, listen and say” (Track 028) ở nút thứ hai.',audio2:'sb028',a2label:'🗣️ Language focus · Track 028',
 script:'Boy: Let’s make some soup.\nGirl: OK!\nBoy: Shall we put some carrots in the soup?\nGirl: Good idea.\nBoy: How about some tomatoes?\nGirl: No, I don’t like tomatoes. Shall we put in some potatoes?\nBoy: Yes, I love potatoes.\nGirl: And how about some onions?\nBoy: Onions? Yes, I like onions.\nGirl: Carrots, potatoes and onions.\nBoy: Delicious!\n\n(Track 028)\nIt’s six o’clock and time to eat!\nHow about some peas?\nOr shall we have some bread with cheese?\nI’d like some flies, and that’s all, please.',
 ex:[
 {type:'tick',t:'Listen and tick ✔ the food in the soup.',items:[
  {img:'b:onions',l:'onions',a:true},{img:'b:beans',l:'beans',a:false},{img:'b:fish',l:'fish',a:false},{img:'b:potatoes',l:'potatoes',a:true},
  {img:'b:peas',l:'peas',a:false},{img:'b:chicken',l:'chicken',a:false},{img:'b:carrots',l:'carrots',a:true},{img:'b:tomatoes',l:'tomatoes',a:false}]},
 {type:'pick',t:'Who says it? Boy or Girl?',opts:['Boy','Girl'],items:[
  {q:'Shall we put some carrots in the soup?',a:0},{q:'No, I don’t like tomatoes.',a:1},{q:'Yes, I love potatoes.',a:0},{q:'And how about some onions?',a:1}]}
 ]},
{id:'l5',tab:'Lisa’s school lunch',t:'Movers Listening · Lunch at Lisa’s school',src:'Student’s Book tr.28 · Track 031',audio:'sb031',pic:'b:canteen',
 how:'Giống <b>Movers Listening Part 2</b>: nghe phỏng vấn Lisa và viết <b>một từ hoặc một số</b> vào chỗ trống.',
 script:'Interviewer: So, Lisa. Can you tell me about lunch at your school?\nLisa: Yes, of course. Lunch starts at 12 o’clock. There’s a bell to tell us when it’s time.\nInterviewer: And where do you eat?\nLisa: We all eat in the school hall.\nInterviewer: What! All the children eat at the same time.\nLisa: No. The children who have sandwiches eat first.\nInterviewer: So some children bring sandwiches from home.\nLisa: That’s right. And they eat first. When they finish, they go and play and then the children who have school meals come and eat.\nInterviewer: And what kind of food do you have for school lunches?\nLisa: Well, chicken, peas and chips is my favourite. But sometimes we have soup or pizzas. Things like that.\nInterviewer: What about ice cream?\nLisa: Oh yes. There’s always pudding. I usually have cake.\nInterviewer: Do you always have school lunches?\nLisa: Most of the time, but on Wednesdays I have sandwiches.\nInterviewer: And what do you do after lunch?\nLisa: We play outside. But then at one o’clock the lunch hour finishes and we go inside for lessons.\nInterviewer: Thank you, Lisa. That was very helpful.\nLisa: You’re welcome.',
 ex:[
 {type:'gap',t:'Listen and answer the questions (Student’s Book tr.28).',items:[
  {q:'What time does lunch start? → At ___ o’clock',a:['12','twelve']},
  {q:'Where do the children eat? → In the ___ hall',a:['school']},
  {q:'Which children eat first? → Children with ___',a:['sandwiches','sandwich']},
  {q:'What is Lisa’s favourite school lunch? → ___, peas and chips',a:['chicken']},
  {q:'When does Lisa have sandwiches? → On ___',a:['Wednesdays','Wednesday']},
  {q:'What time does lunch finish? → At ___ o’clock',a:['one','1']}
 ]},
 {type:'tf',t:'True or false?',items:[
  {q:'There’s a bell to tell the children when it’s lunch time.',a:true},
  {q:'All the children eat at the same time.',a:false,fix:'The children with sandwiches eat first.'},
  {q:'Lisa usually has cake for pudding.',a:true},
  {q:'After lunch the children play inside.',a:false,fix:'They play outside.'}
 ]}
 ]},
{id:'l6',tab:'Dinner around the world',t:'Movers Listening Part 4 · Dinner around the world',src:'Workbook tr.29 · Track 010',audio:'wb010',pic:'b:dinner',
 how:'Giống <b>Movers Listening Part 4</b>: nghe Teresa, Chuck và Carlos rồi chọn A, B hoặc C. Câu 1 là ví dụ.',
 script:'Teresa: Hi. I’m Teresa. I’m from Argentina. In my family we don’t have lunch together during the week, but we always have a big dinner. We eat salads, vegetables and meat. We usually start our dinner around eight o’clock.\nChuck: Hello. My name’s Chuck, and I’m from New York in the United States. In my family nobody is at home for lunch. My parents both work, and I have lunch at school. We usually start dinner at seven. I like it when we are all together and talk about the day. My mom sometimes travels to other cities for work. Then I have dinner with just my dad. My favourite food is pizza.\nCarlos: Hi. I’m Carlos from Mexico. During the week, we start our dinner at eight, but at the weekends we start later – at ten o’clock. My favourite dinner is beans with rice, and I love avocados and nachos. Nachos are corn chips, and they are very, very good.',
 ex:[
 {type:'mc',t:'Listen and tick ✔ the correct answer (Workbook tr.29).',items:[
  {q:'1 (ví dụ) For dinner, Teresa’s family eat …',o:['salads and fish.','salads, vegetables and meat.','salads, vegetables and fish.'],a:1,m:['sa-lát và cá','sa-lát, rau và thịt','sa-lát, rau và cá']},
  {q:'2 In Chuck’s family nobody has lunch …',o:['at home.','at work.','at school.'],a:0,m:['ở nhà','ở chỗ làm','ở trường']},
  {q:'3 Chuck and his family talk about …',o:['the weekend.','the day.','TV.'],a:1,m:['cuối tuần','một ngày (đã qua)','ti vi']},
  {q:'4 At the weekend, Carlos has dinner at …',o:['eight o’clock.','nine o’clock.','ten o’clock.'],a:2,m:['8 giờ','9 giờ','10 giờ']},
  {q:'5 Carlos likes eating …',o:['beans and chips.','beans and rice.','carrots and rice.'],a:1,m:['đậu và khoai tây chiên','đậu và cơm','cà rốt và cơm']}
 ]},
 {type:'pick',t:'Remember. Write Carlos, Chuck or Teresa (Workbook tr.29).',opts:['Carlos','Chuck','Teresa'],items:[
  {q:'Favourite food: beans with rice',img:'b:d_beans',a:0},{q:'Favourite food: pizza',img:'b:d_pizza',a:1},{q:'Dinner: salads, vegetables and meat',img:'b:d_steak',a:2}]}
 ]},
{id:'l7',tab:'Animals & plants',t:'Think and learn · Animals eat plant parts',src:'Student’s Book tr.31 · Track 033',audio:'sb033',
 how:'Nghe và nối con vật với thức ăn của chúng (a–d). Bài “Listen and point” (Track 032) ở nút thứ hai.',audio2:'sb032',a2label:'🌱 Listen and point · Track 032',
 script:'Animals also like eating plant parts. Elephants eat a lot of food! They like eating the roots, leaves, stems, seeds and fruit of some trees. Parrots like eating fruit, flowers and seeds. They love watermelons and watermelon seeds! Rats like eating fruit and roots. Tomatoes and carrots are some of their favourite foods. Hippos don’t eat water plants. They like eating the leaves and stems of grass.',
 ex:[
 {type:'pick',t:'Listen. Match the animals with their food (Student’s Book tr.31).',opts:['a tomatoes','b grass','c tree','d watermelon'],items:[
  {q:'elephant',img:'b:elephant',a:2},{q:'parrot',img:'b:parrot',a:3},{q:'rat',img:'b:rat',a:0},{q:'hippo',img:'b:hippo',a:1}]},
 {type:'mc',t:'Listen again and choose.',items:[
  {q:'Parrots love watermelons and watermelon ___.',o:['leaves','seeds','roots','stems'],a:1,m:['lá','hạt','rễ','thân']},
  {q:'Rats like eating fruit and ___.',o:['roots','fish','grass','flowers'],a:0,m:['rễ (củ)','cá','cỏ','hoa']},
  {q:'Hippos like eating the leaves and stems of ___.',o:['trees','water plants','grass','carrots'],a:2,m:['cây to','cây dưới nước','cỏ','cà rốt']}
 ]}
 ]},
{id:'l8',tab:'Dialogues',t:'What’s the matter? · Shall I help you?',src:'Workbook tr.27 · Track 008',audio:'wb008',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',pic:'b:dial1',
 script:'1 Kim: What’s the matter, Daniel?\nDaniel: It’s my head. It hurts.\nKim: Shall I get you some medicine?\nDaniel: No, it’s OK. It’s not too bad.\n2 Tom: What are you doing, Mary?\nMary: I want this book. It’s really good.\nTom: Shall I help you?\nMary: No, thanks. I think I’ve got it.',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.27).',items:[
  {q:'Kim: ___ ___ ___, Daniel? · Daniel: It’s my head. It hurts.',a:[['What’s','What is'],['the'],['matter']]},
  {q:'Tom: Shall I help you? · Mary: No, thanks. ___ ___ ___ ___ ___.',a:[['I'],['think'],['I’ve','I have'],['got'],['it']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'What’s the matter with Daniel?',o:['His head hurts.','He’s hungry.','He wants a book.','He’s thirsty.'],a:0,m:['Cậu ấy đau đầu.','Cậu ấy đói.','Cậu ấy muốn một quyển sách.','Cậu ấy khát.']},
  {q:'Kim wants to get Daniel some ___.',o:['water','medicine','soup','help'],a:1,m:['nước','thuốc','súp','sự giúp đỡ']}
 ]}
 ]},
{id:'l9',tab:'At the pizza shop',t:'Put the dialogue in order · At the shop',src:'Workbook tr.32 · Track 011',audio:'wb011',pic:'b:pizzashop',
 how:'Sắp xếp đoạn hội thoại ở cửa hàng pizza rồi nghe để kiểm tra.',
 script:'A: Hello. Can I help you?\nB: I’d like a pizza with cheese, mushrooms and onions, please.\nA: Sorry, we haven’t got any mushrooms.\nB: No mushrooms? Have you got any peppers?\nA: Let me see. Yes, we’ve got peppers.\nB: That’s great. Can I have some tomatoes, too?\nA: OK, so that’s pizza with cheese, onions, peppers and tomatoes.',
 ex:[
 {type:'order',t:'Put the dialogue in order. Then listen and check (Workbook tr.32).',first:1,lines:['A: Hello. Can I help you?','B: I’d like a pizza with cheese, mushrooms and onions, please.','A: Sorry, we haven’t got any mushrooms.','B: No mushrooms? Have you got any peppers?','A: Let me see. Yes, we’ve got peppers.','B: That’s great. Can I have some tomatoes, too?','A: OK, so that’s pizza with cheese, onions, peppers and tomatoes.']},
 {type:'tick',t:'What’s on the pizza? Tick ✔.',items:[
  {img:'b:cheese',l:'cheese',a:true},{img:'b:mushrooms',l:'mushrooms',a:false},{img:'b:onion',l:'onions',a:true},{img:'b:s_tomato',l:'tomatoes',a:true},{img:'b:s_chicken',l:'chicken',a:false},{img:'b:sausage',l:'sausage',a:false}]}
 ]},
{id:'l10',tab:'Phonics /ɪ/ /aɪ/',t:'Phonics · /ɪ/ and /aɪ/',src:'Student’s Book tr.27 · Track 030 · Workbook tr.27 · Track 009',audio:'sb030',audio2:'wb009',a2label:'👀 I spy · Track 009 (WB)',pic:'b:phonics',
 how:'Nghe và nói: <i>I like my little fish and ice cream pie!</i> Từ nào có âm /ɪ/ (như <b>fish</b>), từ nào có âm /aɪ/ (như <b>ice</b>)?',
 script:'/ɪ/ – /ɪ/ – /ɪ/\n/aɪ/ – /aɪ/ – /aɪ/\nI like my little fish and ice cream pie!\nI like my little fish and ice cream pie!\n\n(Workbook Track 009)\nI spy with my little eye, something beginning with B. It’s a bike.\n… K. It’s a kite.\n… F. It’s a fish.\n… R. It’s a rabbit.\n… S. It’s a sandwich.\n… W. It’s a window.\n… P. It’s a picnic.\n… I. It’s an ice cream.',
 ex:[
 {type:'sort',t:'Put the words in the right group.',bins:['/ɪ/ fish','/aɪ/ ice'],items:[['little',0],['like',1],['my',1],['fish',0],['pie',1],['ice',1],['picnic',0],['kite',1],['window',0],['bike',1],['it',0],['write',1],['sandwich',0],['five',1]]},
 {type:'gap',t:'I spy with my little eye … Write the words (Workbook tr.27).',pic:'b:ispy',items:[
  {q:'something beginning with B → a ___',a:['bike'],ex:1},{q:'K → a ___',a:['kite']},{q:'F → a ___',a:['fish']},{q:'R → a ___',a:['rabbit']},
  {q:'S → a ___',a:['sandwich']},{q:'W → a ___',a:['window']},{q:'P → a ___',a:['picnic']},{q:'I → an ___',a:['ice cream','icecream']}
 ]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: The golden apple',t:'The Explorers · The golden apple',src:'Student’s Book tr.26–27 · Track 029',audio:'sb029',
 how:'Nghe và đọc truyện. Tại sao Buster bị ốm?',
 comic:[['st1','Lucy: Buster. Buster, what’s the matter?|Ben: Lucy, look, a snake. It bit Buster. Let’s take him to the village. It’s not far.|Lucy: Let’s go now. Come on.'],
  ['st2','Lucy: Can you help us? A snake bit our dog.|Ben: He’s very ill. Have you got any medicine?|Woman: No, but go to the old man in the hut next to the big tree. He can help you.'],
  ['st3','Man: Take your dog to the top of the mountain. There’s a waterfall there. Above it, there’s a tree with a golden apple. Your dog has to eat that apple.'],
  ['st4','Horax: Quick. I want to get to that apple first. We don’t want Buster to get better!|Lucy: Look, Ben, there are Horax and Zelda.'],
  ['st5','Lucy: Look at the tree. It’s Horax and Zelda.|Ben: Hey, Horax. Stop!|Zelda: Do you want any help, Horax?|Horax: No. I think I’ve got it.'],
  ['st6','Zelda: Horax, you fool!|Ben: Thanks for the apple, Horax!'],
  ['st7','Ben: Lucy, look. There’s a letter.|Lucy: It’s an I, Ben. It’s our first letter.|Ben: Shall we write it in the book?|Lucy: Good idea.'],
  ['st8','Lucy: Bye, Horax. Bye, Zelda.|Ben: And thanks again for the apple.|Zelda: You kids. Just you wait!']],
 ex:[
 {type:'tf',t:'Write t (true) or f (false) (Student’s Book tr.27).',items:[
  {q:'Lucy and Ben take Buster to a village.',a:true},
  {q:'A woman tells Ben and Lucy about the waterfall.',a:false,fix:'An old man tells them about the waterfall.'},
  {q:'The apple tree is under a waterfall.',a:false,fix:'The apple tree is above the waterfall.'},
  {q:'The kids have to find a silver apple.',a:false,fix:'They have to find a golden apple.'},
  {q:'Horax gets to the tree first.',a:true},
  {q:'Lucy finds the letter in a pool near the waterfall.',a:false,fix:'Ben finds the letter.'}
 ]},
 {type:'mc',t:'Read the story again. Circle the correct words (Workbook tr.26).',items:[
  {q:'A ___ bites Buster.',o:['snake','dog','bee','rat'],a:0,m:['con rắn','con chó','con ong','con chuột']},
  {q:'Ben and Lucy want to go to the ___.',o:['school','library','village','mountain'],a:2,m:['trường học','thư viện','ngôi làng','ngọn núi']},
  {q:'An old man tells them to go to the ___ at the top of the mountain.',o:['cellar','waterfall','village','pool'],a:1,m:['hầm','thác nước','ngôi làng','hồ']},
  {q:'Only the golden ___ can help Buster.',o:['tomato','orange','apple','pear'],a:2,m:['cà chua','cam','táo','lê']},
  {q:'Horax and Zelda want to ___ the apple, too.',o:['take','eat','cook','sell'],a:0,m:['lấy','ăn','nấu','bán']},
  {q:'The children write ___ in the book.',o:['an apple','the letter I','an idea','a song'],a:1,m:['một quả táo','chữ cái I','một ý tưởng','một bài hát']}
 ]},
 {type:'match',t:'Match the questions with the answers.',left:['Buster, what’s the matter?','Have you got any medicine?','Do you want any help, Horax?','Shall we write it in the book?'],
  right:['No, but go to the old man in the hut next to the big tree.','Good idea.','Lucy, look, a snake. It bit Buster.','No. I think I’ve got it.'],key:[2,0,3,1],ex:1}
 ]},
{id:'rd2',tab:'Helen Keller',t:'Perseverance · Helen Keller',src:'Workbook tr.26',split:true,
 how:'Đọc câu chuyện có thật về Helen Keller (bên trái) rồi làm bài. Câu chuyện dạy chúng mình điều gì?',
 text:'<img class="rimg r" src="img/helen.jpg" alt="">Helen Keller is born in 1880 in Alabama, USA. When she is two years old, she has a terrible illness. She can’t see and can’t hear. Her parents are very sad. They can’t speak with Helen any more.</p><p>The doctors can’t help Helen. In 1887, her parents find her a teacher, Anne Sullivan. She tries to teach Helen the alphabet. This is very difficult for Helen because she can’t see or hear.</p><p>One day, Anne Sullivan is using her finger to write <i>water</i> on Helen’s hand. She puts Helen’s other hand in a bowl of water. Suddenly Helen understands. On that day she learns 30 words.</p><p>The little girl is very clever. She soon learns how to write, and she even learns to speak. Many of the things she wants to learn are very difficult, but she never gives up. Later, she goes to university and spends her life helping other people.',
 ex:[
 {type:'mc',t:'Read and choose.',items:[
  {q:'When is Helen Keller born?',o:['in 1887','in 1880','in 1820','in 1908'],a:1,m:['năm 1887','năm 1880','năm 1820','năm 1908']},
  {q:'What happens when she is two years old?',o:['She goes to school.','She has a terrible illness.','She learns 30 words.','She meets Anne.'],a:1,m:['Cô bé đi học.','Cô bé bị ốm nặng.','Cô bé học 30 từ.','Cô bé gặp Anne.']},
  {q:'Who is Anne Sullivan?',o:['Helen’s mum','a doctor','Helen’s teacher','Helen’s sister'],a:2,m:['mẹ của Helen','một bác sĩ','cô giáo của Helen','chị gái của Helen']},
  {q:'What is the first word Helen understands?',o:['hand','water','apple','mum'],a:1,m:['bàn tay','nước','quả táo','mẹ']}
 ]},
 {type:'tf',t:'True or false?',items:[
  {q:'Helen can’t see and can’t hear.',a:true},
  {q:'The doctors can help Helen.',a:false,fix:'The doctors can’t help Helen.'},
  {q:'On that day Helen learns 30 words.',a:true},
  {q:'Helen gives up when things are difficult.',a:false,fix:'She never gives up.'},
  {q:'Later, she spends her life helping other people.',a:true}
 ]},
 {type:'pick',t:'What can we learn from the story? (Workbook tr.26)',opts:['😃','😣'],items:[
  {q:'When things don’t work, stop trying.',a:1},{q:'When things don’t work, tell yourself, ‘I can do it!’',a:0}]}
 ]},
{id:'rd3',tab:'Favourite meals',t:'Movers Reading · Favourite meals',src:'Student’s Book tr.28–29',split:true,
 how:'Đọc lời các bạn nói về món ăn yêu thích, chọn đúng đĩa thức ăn. Có <b>1 đĩa thừa</b>.',
 text:'<img class="rimg" src="img/meals.jpg" alt="" style="width:100%;float:none;margin:0 0 .5em"><p><b>Connor:</b> My favourite meal is chicken with rice and salad.</p><p><b>Holly:</b> My favourite meal is a cheese sandwich with tomato and egg.</p><p><b>Thomas:</b> My favourite meal is sausages and green beans.</p><p><b>Grace:</b> My favourite meal is fish with potatoes and carrots.</p>',
 ex:[
 {type:'pick',t:'Read and match. There is one extra plate of food (Student’s Book tr.28).',opts:['1','2','3','4','5'],items:[
  {q:'Connor',a:4},{q:'Holly',a:3},{q:'Thomas',a:1},{q:'Grace',a:0}]},
 {type:'mc',t:'Which plate is extra? What is on it?',items:[
  {q:'The extra plate is ___.',o:['b:plate1','b:plate2','b:plate3','b:plate4'],a:2,m:['đĩa 1 – cá, khoai tây, cà rốt','đĩa 2 – xúc xích, đậu que','đĩa 3 – xúc xích và cơm (thừa)','đĩa 4 – bánh mì kẹp'],pics:1},
  {q:'On the extra plate there are some sausages and some ___.',o:['rice','beans','chips','carrots'],a:0,m:['cơm','đậu','khoai tây chiên','cà rốt']}
 ]}
 ]},
{id:'rd4',tab:'Poem: Meals',t:'Read the poem · Breakfast, lunch and dinner',src:'Student’s Book tr.29',split:true,
 how:'Đọc bài thơ, chọn món bạn gái ăn vào bữa sáng, trưa hay tối.',
 text:'<img class="rimg r" src="img/poemgirl.jpg" alt=""><p><b>Breakfast</b> is the meal<br>At the start of the day.<br>Sausage, toast and egg<br>Then I’m on my way.</p><p><b>Lunch</b> is the meal<br>In the middle of the day.<br>A sandwich and some milk<br>On my school lunch tray.</p><p><b>Dinner</b> is the meal<br>Near the end of the day.<br>Chicken, rice and beans<br>Then I’m off to play.</p>',
 ex:[
 {type:'pick',t:'Read the poem and tick ✔ the food the girl eats for each meal.',opts:['breakfast','lunch','dinner'],items:[
  {q:'sausage',img:'b:f_sausage',a:0,ex:1},{q:'chicken',img:'b:f_chicken',a:2},{q:'toast',img:'b:f_toast',a:0},{q:'sandwich',img:'b:f_sandwich',a:1},
  {q:'beans',img:'b:f_beans',a:2},{q:'egg',img:'b:f_egg',a:0},{q:'rice',img:'b:f_rice',a:2},{q:'milk',img:'b:f_milk',a:1}]},
 {type:'bank',t:'Complete the poem.',bank:['start','middle','end','way','tray','play'],items:[
  {q:'Breakfast is the meal / At the ___ of the day.',a:['start']},{q:'Lunch is the meal / In the ___ of the day.',a:['middle']},
  {q:'Dinner is the meal / Near the ___ of the day.',a:['end']},{q:'Then I’m on my ___.',a:['way']},
  {q:'On my school lunch ___.',a:['tray']},{q:'Then I’m off to ___.',a:['play']}
 ]}
 ]},
{id:'rd5',tab:'School lunches',t:'Movers Reading · School lunches around the world',src:'Workbook tr.28',split:true,
 how:'Đọc về bữa trưa ở trường của 3 bạn rồi trả lời: <b>Ai</b> …?',
 text:'<p><img class="rimg r" src="img/michelle.jpg" alt="" style="width:26%"><b>Michelle:</b> I live in France. School lunch starts at one o’clock. I usually have rice, fish, some bread and a small salad. I sometimes have a banana too.</p><p><img class="rimg r" src="img/pablo.jpg" alt="" style="width:26%"><b>Pablo:</b> We have lunch at half past one in Spain. We usually have vegetable soup, meat, salad, some bread and fruit. We usually have a piece of cake too.</p><p><img class="rimg r" src="img/evelina.jpg" alt="" style="width:26%"><b>Evelina:</b> In Greece, we go home for lunch at half past two. We have a big lunch with meat or fish and a big salad. We also have vegetables. We have fruit after lunch.</p>',
 ex:[
 {type:'pick',t:'Who has …? (Workbook tr.28)',opts:['Michelle','Pablo','Evelina'],items:[
  {q:'lunch at home?',a:2},{q:'soup for lunch?',a:1},{q:'some cake?',a:1},{q:'a big lunch?',a:2},{q:'rice and fish?',a:0},{q:'lunch at one o’clock?',a:0}]},
 {type:'gap',t:'Complete the sentences.',items:[
  {q:'Michelle and ___ have fish for lunch.',a:['Evelina']},
  {q:'Pablo has lunch at half past ___.',a:['one','1']},
  {q:'Evelina has ___ after lunch.',a:['fruit']}
 ]}
 ]},
{id:'rd6',tab:'Edible plants',t:'Think and learn · Edible plants',src:'Student’s Book tr.30–31 · Workbook tr.30–31',split:true,
 how:'Đọc thông tin về các bộ phận ăn được của cây rồi làm bài.',
 text:'<div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/roots.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/stems.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/leaves.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/seeds.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/fruit.jpg" style="width:19%;float:none;margin:0"></div><p>We can eat lots of different <b>parts of plants</b>: <b>roots, stems, leaves, seeds</b> and <b>fruit</b>.</p><p><b>Carrots</b> are roots. They taste good in soups and salads.</p><p><b>Asparagus</b> is a stem. It tastes good in a soup.</p><p>Do you like eating leaves? We often eat <b>lettuce</b> leaves in salads.</p><p>Sometimes we eat the seeds of plants, like <b>peas</b>. We can eat them with meat or fish.</p><p>We make juice from fruit. We can also make delicious fruit puddings.</p><p class="sf">⭐ <b>Super fact!</b> A tomato is not a vegetable – it’s a fruit!</p>',
 ex:[
 {type:'pick',t:'Read and put ticks ✔ in the table (Student’s Book tr.30).',opts:['roots','stems','leaves','seeds','fruit'],items:[
  {q:'asparagus',img:'b:stems',a:1,ex:1},{q:'carrot',img:'b:s_carrot',a:0},{q:'lettuce',img:'b:lettuce',a:2},{q:'orange',a:4},{q:'pea',img:'b:peas',a:3}]},
 {type:'mc',t:'Which food and drink isn’t from a plant part? (Student’s Book tr.31)',items:[
  {q:'potato · onion · cheese · banana',o:['potato','onion','cheese','banana'],a:2,m:['khoai tây (rễ/củ)','hành (rễ/củ)','phô mai (từ sữa)','chuối (quả)']},
  {q:'tomato juice · water · lemonade · watermelon',o:['tomato juice','water','lemonade','watermelon'],a:1,m:['nước ép cà chua (quả)','nước (không từ cây)','nước chanh (quả)','dưa hấu (quả)']},
  {q:'carrot salad · asparagus soup · lettuce · chicken',o:['carrot salad','asparagus soup','lettuce','chicken'],a:3,m:['sa-lát cà rốt (rễ)','súp măng tây (thân)','xà lách (lá)','thịt gà (từ động vật)']}
 ]},
 {type:'pick',t:'Look and write the edible plant part in each picture (Workbook tr.30).',opts:['roots','stems','leaves','seeds','fruit'],items:[
  {q:'beetroot',img:'b:beetroot',a:0,ex:1},{q:'spring onion',img:'b:springonion',a:1},{q:'spinach',img:'b:spinach',a:2},{q:'sesame seeds',img:'b:sesame',a:3},{q:'pears',img:'b:pears',a:4}]},
 {type:'bank',t:'Read Mark’s email and choose the correct words (Workbook tr.30).',bank:['leaves','stems','seeds','roots','fruit'],items:[
  {q:'There’s a delicious salad with spinach and lettuce ___.',a:['leaves'],ex:1},
  {q:'There’s also a delicious soup with asparagus ___.',a:['stems']},
  {q:'We have some chicken with pumpkin ___.',a:['seeds']},
  {q:'We also have a salad with ___: carrots and beetroot.',a:['roots']},
  {q:'There’s also a glass of ___ juice for me with strawberries and mango.',a:['fruit']}
 ]}
 ]},
{id:'rd7',tab:'Dialogues',t:'Put the dialogues in order',src:'Workbook tr.22 · tr.25',
 how:'Sắp xếp các câu thành đoạn hội thoại đúng.',
 ex:[
 {type:'order',t:'Put the dialogue in order (Workbook tr.22).',pic:'b:dial2',first:1,lines:['I’m hungry.','Would you like a chicken roll?','No, thanks. I don’t like chicken.','Would you like a cheese sandwich?','Yes, please. I’d love one.']},
 {type:'order',t:'Put the dialogue in order (Workbook tr.25).',first:1,lines:['Liam: Shall we put some peas and carrots in our soup?','Ava: Peas are OK, but I don’t want any carrots.','Ava: Shall we put some tomatoes in?','Liam: OK.']},
 {type:'mc',t:'Read and choose (Workbook tr.25).',items:[
  {q:'Gabriel: Would you like some fish soup? – Lilly: Sorry, no. I don’t like fish. How about ___ soup?',o:['potato','fish','apple','cheese'],a:0,m:['khoai tây','cá','táo','phô mai']},
  {q:'Aidan: I’d like some vegetable soup. Shall we put carrots and peas in? – Olivia: I’m not sure. How about ___?',o:['tomatoes','chocolate','sausages','water'],a:0,m:['cà chua','sô-cô-la','xúc xích','nước']}
 ]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:p22',q:'Look at the picture. Where are Ben and Lucy? What are they doing?',m:'They are in the forest. They are having a picnic.',k:['picnic'],ctx:'Ben (boy, blue cap) and Lucy (girl, yellow headband, pink striped top) are sitting on a pink picnic blanket in a forest. On the blanket there is apple juice, rolls, cheese, water, soup, vegetables, lemonade and salad. Their dog Buster is next to the food. There is a snake on the left.'},
{pic:'b:p22',q:'What food can you see on the picnic blanket?',m:'I can see some rolls, some cheese, some soup and a salad.',k:['some','rolls','cheese','salad','soup'],ctx:'Picnic blanket with: apple juice, rolls, cheese, water (bottle), soup, vegetables, lemonade, a salad with tomatoes. Bananas and oranges too.'},
{pic:'b:p22',q:'Is there any lemonade? Are there any apples?',m:'Yes, there is some lemonade. No, there aren’t any apples.',k:['there is some','there aren’t any'],ctx:'Picnic blanket: there is lemonade, apple juice, water, cheese, soup, salad, vegetables, rolls, bananas and oranges. There are NO apples (only apple juice).'},
{pic:'b:st1',q:'What’s the matter with Buster?',m:'A snake bit Buster. He’s very ill.',k:['snake','ill'],ctx:'Story: a snake bit Buster the dog. Buster is lying on the grass. Lucy and Ben look worried.'},
{pic:'b:st3',q:'What does Buster have to eat?',m:'He has to eat the golden apple.',k:['golden apple','has to'],ctx:'Story: an old man says: Take your dog to the top of the mountain. There is a waterfall. Above it there is a tree with a golden apple. Your dog has to eat that apple.'},
{q:'You are thirsty. What do you say? What can your friend say?',m:'I’m thirsty. Would you like some water? Yes, please.',k:['thirsty','would you like'],ctx:'Role play: the child says he or she is thirsty and offers/asks for a drink (Would you like some …? Yes, please / No, thanks).'},
{q:'Let’s make some soup! What shall we put in it?',m:'Shall we put some carrots and potatoes in the soup? How about some onions?',k:['shall we','how about'],ctx:'Role play: making soup. The child makes suggestions with Shall we put some … in? / How about some …?'},
{q:'What’s your favourite meal?',m:'My favourite meal is chicken with rice and vegetables.',k:['favourite meal'],ctx:'Personal question. Any food is fine.'},
{q:'What do you usually have for breakfast?',m:'I usually have some bread and milk for breakfast.',k:['breakfast'],ctx:'Personal question about breakfast.'},
{pic:'b:plantsfood',q:'Which plant parts can we eat? Give an example.',m:'We can eat roots, stems, leaves, seeds and fruit. Carrots are roots.',k:['roots','leaves','fruit'],ctx:'Edible plants: carrots are roots, asparagus is a stem, lettuce is leaves, peas are seeds, oranges and tomatoes are fruit.'},
{pic:'b:canteen',q:'Tell me about lunch at your school.',m:'Lunch starts at eleven o’clock. We eat in the classroom. I usually have rice, fish and soup.',k:['lunch','starts at'],free:true,ctx:'Open question: the child talks about school lunch (time, place, food) in 3–5 sentences. Any true sentences are fine.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Trong túi của bạn có phô mai không?',a:['Is there any cheese in your bag?']},
{vi:'Không, không có chút phô mai nào.',a:['No, there isn’t any cheese.','No, there is not any cheese.','No, there isn’t.']},
{vi:'Trong bánh mì cuộn có cà chua không?',a:['Are there any tomatoes in the roll?','Are there any tomatoes in your roll?']},
{vi:'Có, có một ít cà chua.',a:['Yes, there are some tomatoes.']},
{vi:'Chúng mình cho thêm cà rốt vào món súp nhé?',a:['Shall we put some carrots in the soup?','Shall we put carrots in the soup?']},
{vi:'Thêm một ít hành thì sao?',a:['How about some onions?']},
{vi:'Bạn có muốn uống nước chanh không?',a:['Would you like some lemonade?']},
{vi:'Không, cảm ơn. Tớ không thích nước chanh.',a:['No, thanks. I don’t like lemonade.','No, thank you. I don’t like lemonade.']},
{vi:'Tớ đói. Cho tớ một bánh mì kẹp phô mai nhé.',a:['I’m hungry. Can I have a cheese sandwich, please?','I’m hungry. I’d like a cheese sandwich, please.']},
{vi:'Cà rốt là rễ. Chúng ngon trong món súp.',a:['Carrots are roots. They taste good in soups.','Carrots are roots. They taste good in soup.']},
{vi:'Để tớ lấy thuốc cho bạn nhé?',a:['Shall I get you some medicine?']},
{vi:'Món ăn yêu thích của tớ là cá với khoai tây và cà rốt.',a:['My favourite meal is fish with potatoes and carrots.','My favourite food is fish with potatoes and carrots.']},
{vi:'Viết 3–4 câu về món ăn em thích và món em không thích.',a:['My favourite meal is sausages with chips and peas. I like cherries. I don’t like fish with onions. I don’t like coffee.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'I’m not sure but I’m hungry. Let’s stop and have a picnic.'},
{w:'Lucy',s:'Good idea.'},
{w:'Ben',s:'Lucy, would you like some lemonade?'},
{w:'Lucy',s:'No, thanks. I don’t like lemonade.'},
{w:'Ben',s:'How about some water?'},
{w:'Lucy',s:'Yes, please.'},
{w:'Lucy',s:'Would you like some cheese?'},
{w:'Ben',s:'Yes, I’d love some cheese.'},
{img:'b:rollb',s:'Are there any tomatoes? Yes, there are some tomatoes.'},
{img:'b:cheese',s:'Is there any cheese? No, there isn’t any cheese.'},
{img:'b:carrots',s:'Shall we put some carrots in the soup?'},
{img:'b:onions',s:'And how about some onions?'},
{img:'b:roots',s:'Carrots are roots. They taste good in soups and salads.'},
{img:'b:fruit',s:'A tomato is not a vegetable. It’s a fruit!'}
]
};
