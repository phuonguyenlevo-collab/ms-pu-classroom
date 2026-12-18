/* Super Minds 3 (Second Edition, Cambridge) · Unit 9 · Holiday plans
   Student's Book tr. 106–117 · Workbook tr. 106–117 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u09',no:9,book:'Super Minds 3',title:'Holiday plans',vi:'Kế hoạch kỳ nghỉ',page:'Student’s Book tr. 106–117 · Workbook tr. 106–117',
bq:'How are holidays different?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['thunderstorm','/ˈθʌndəstɔːm/','n','cơn giông bão','26c8'],['cloud – cloudy','/ˈklaʊdi/','n/adj','mây – nhiều mây','b:cloudy'],
['lightning','/ˈlaɪtnɪŋ/','n','tia chớp','26a1'],['rain – rainy','/ˈreɪni/','n/adj','mưa – có mưa','b:rainy'],
['wind – windy','/ˈwɪndi/','n/adj','gió – có gió','b:windy'],['umbrella','/ʌmˈbrelə/','n','cái ô','2602'],
['raincoat','/ˈreɪnkəʊt/','n','áo mưa','1f9e5'],['fog – foggy','/ˈfɒɡi/','n/adj','sương mù – có sương mù','b:foggy'],
['boots','/buːts/','n','đôi ủng','1f462'],['sunny','/ˈsʌni/','adj','nắng','b:sunny'],
['seaside','/ˈsiːsaɪd/','n','bờ biển','1f3d6'],['travel far away','/ˈtrævl/','v','đi du lịch thật xa','b:se'],
['lie in the sun','/laɪ/','v','nằm phơi nắng','b:sa'],['stay in bed','/steɪ/','v','nằm trên giường','b:sd'],
['go snorkelling','/ˈsnɔːkəlɪŋ/','v','đi lặn với ống thở','1f93f'],['take photos','/ˈfəʊtəʊz/','v','chụp ảnh','1f4f7'],
['listen to music','/ˈlɪsn/','v','nghe nhạc','1f3a7'],['play computer games','/kəmˈpjuːtə/','v','chơi điện tử','b:k2'],
['statue','/ˈstætʃuː/','n','bức tượng','b:t8'],['message','/ˈmesɪdʒ/','n','lời nhắn, thông điệp','b:t2'],
['finders','/ˈfaɪndəz/','n','người tìm (thấy)','b:t6'],['friends – friendship','/ˈfrendʃɪp/','n','bạn bè – tình bạn','b:t7'],
['steam train','/ˈstiːm treɪn/','n','tàu hơi nước','b:p2'],['puppet show','/ˈpʌpɪt ʃəʊ/','n','múa rối','b:p1'],
['donkey ride','/ˈdɒŋki raɪd/','n','cưỡi lừa','b:p5'],['picnic basket','/ˈpɪknɪk ˈbɑːskɪt/','n','giỏ đồ dã ngoại','b:p6'],
['ice cream cart','/ˌaɪs ˈkriːm kɑːt/','n','xe đẩy bán kem','b:p7'],['swimming boots','/ˈswɪmɪŋ buːts/','n','giày bơi (ngày xưa)','b:p4'],
['crowded','/ˈkraʊdɪd/','adj','đông đúc','b:p3'],['tent','/tent/','n','cái lều','b:c1'],
['balcony','/ˈbælkəni/','n','ban công','b:liam2'],['switch on – switched on','/swɪtʃ ɒn/','v','bật – đã bật (TV)','b:liam3']
],
/* ============ GRAMMAR (Language focus SB tr.107, 109 + WB tr.107–109) ============ */
G:[
{id:'g1',tab:'going to · weather',t:'Future with be going to · It’s going to be sunny · I’m going to play',rt:'Tương lai gần: be going to + V (dự định, dự đoán thời tiết)',
 rule:'Nói về kế hoạch / dự đoán: <b>am / is / are + going to + động từ nguyên mẫu</b><br>• {{It’s going to be rainy on Saturday.}} {{It’s not going to be sunny on Monday.}}<br>• {{Well, I’m going to play outside every day!}} {{Yes, I do! I’m going to play with you.}}<br>Phủ định: <b>I’m not / He isn’t / They aren’t + going to</b> … {{I’m not going to play football.}}<br>Thời tiết: sunny ☀️ · cloudy ☁️ · rainy 🌧️ · windy 🌬️ · foggy 🌫️ · thunderstorm ⛈️',
 items:[
 {t:'mc',q:'What’s the weather going to be like on Monday? – It’s going to be ___.',pic:'b:rainy',o:['rainy','sunny','foggy','windy'],a:0,s:'It’s going to be rainy.',m:['có mưa','nắng','sương mù','có gió']},
 {t:'mc',q:'And on Tuesday? – It’s going to be ___.',pic:'b:windy',o:['windy','cloudy','sunny','rainy'],a:0,s:'It’s going to be windy.',m:['có gió','nhiều mây','nắng','có mưa']},
 {t:'mc',q:'On Wednesday it’s not going to be windy. It’s going to be ___.',pic:'b:foggy',o:['foggy','sunny','rainy','cloudy'],a:0,s:'It’s going to be foggy.',m:['sương mù','nắng','có mưa','nhiều mây']},
 {t:'mc',q:'On Friday, it’s going to be ___. Hurray!',pic:'b:sunny',o:['sunny','foggy','rainy','cloudy'],a:0,s:'On Friday, it’s going to be sunny.',m:['nắng','sương mù','có mưa','nhiều mây']},
 {t:'mc',q:'I’m going ___ in the garden all day.',o:['to be','be','being','to being'],a:0,s:'I’m going to be in the garden all day.',m:['(going to + V nguyên mẫu)','thiếu to','sai','sai']},
 {t:'mc',q:'It’s not going ___ rainy on Tuesday.',o:['to be','be','is','to is'],a:0,s:'It’s not going to be rainy on Tuesday.',m:['(đúng)','thiếu to','sai','sai']},
 {t:'mc',q:'Lily ___ going to read lots of books.',pic:'b:k4',o:['is','are','am','be'],a:0,s:'Lily is going to read lots of books.',m:['(she → is)','(they/we/you)','(I)','sai']},
 {t:'mc',q:'Oliver and James ___ going to play computer games.',pic:'b:k2',o:['are','is','am','be'],a:0,s:'Oliver and James are going to play computer games.',m:['(they → are)','(he/she)','(I)','sai']},
 {t:'mc',q:'Ruby is going to Mexico. She’s going ___ all day.',pic:'b:k1',o:['to swim','swim','swimming','to swimming'],a:0,s:'She’s going to swim all day.',m:['(đúng)','thiếu to','sai','sai']},
 {t:'mc',q:'It’s going to be foggy. I’m ___ going to play football.',o:['not','don’t','no','isn’t'],a:0,s:'It’s going to be foggy. I’m not going to play football.',m:['(I’m not – đúng)','sai','sai','sai']},
 {t:'tf',q:'On Thursday it’s going to be foggy. (Look at the weather chart: Thursday = 🌧️)',pic:'b:week',a:false,fix:'On Thursday it’s going to be rainy.'},
 {t:'tf',q:'“I going to swim.” là câu đúng.',a:false,fix:'I’m going to swim.'},
 {t:'type',q:'Dylan ___ (play) lots of football and tennis. (going to)',pic:'b:k3',ans:['is going to play','’s going to play','\'s going to play'],s:'Dylan is going to play lots of football and tennis.'},
 {t:'type',q:'I ___ (stay) in bed and read my favourite book. (going to)',pic:'b:sd',ans:['am going to stay','’m going to stay','\'m going to stay'],s:'I’m going to stay in bed and read my favourite book.'},
 {t:'type',q:'We ___ (not go) to school. (going to)',ans:['are not going to go','aren’t going to go','’re not going to go','\'re not going to go'],s:'We aren’t going to go to school.'},
 {t:'sort',bins:['☀️ good weather','⛈️ bad weather'],items:[['sunny',0],['thunderstorm',1],['lightning',1],['a warm sunny day',0],['foggy',1],['lots of rain',1]]},
 {t:'order',s:'It’s going to be rainy on Saturday.',pic:'b:rainy',vi:'Thứ Bảy trời sẽ mưa.'},
 {t:'order',s:'I’m going to play outside every day.',vi:'Tớ sẽ chơi ngoài trời mỗi ngày.'},
 {t:'order',s:'What’s the weather going to be like tomorrow?',pic:'b:kids107',vi:'Ngày mai thời tiết sẽ thế nào?'}
 ]},
{id:'g2',tab:'Are you going to …?',t:'Questions with be going to · Are you going to …? · What are you going to do?',rt:'Câu hỏi với be going to và câu trả lời ngắn',
 rule:'Câu hỏi Có/Không: <b>Are you / Is he / Is it + going to + V …?</b><br>{{Are you going to climb some trees?}} {{Yes, I am.}} {{Are you going to eat some sweets?}} {{No, I’m not.}} {{Are you going to go away?}} {{No, I’m not. I’m going to stay.}}<br>Câu hỏi có từ để hỏi: <b>What + are you + going to do?</b> {{Lily, what are you going to do in your holiday?}} {{Nothing much. I’m going to read lots of books.}}<br>Trả lời ngắn: Yes, I am. / No, I’m not. · Yes, she is. / No, she isn’t.',
 items:[
 {t:'mc',q:'___ you going to climb some trees? – Yes, I am.',o:['Are','Do','Is','Did'],a:0,s:'Are you going to climb some trees?',m:['(you → are)','sai','(he/she/it)','quá khứ']},
 {t:'mc',q:'Are you going to eat some sweets? – ___',o:['No, I’m not.','No, I don’t.','No, I amn’t.','No, I didn’t.'],a:0,s:'No, I’m not.',m:['Không (đúng)','sai trợ động từ','sai','quá khứ']},
 {t:'mc',q:'Are you going to listen to music? – Yes, ___.',pic:'b:games',o:['I am','I do','I’m','I going'],a:0,s:'Yes, I am.',m:['(đúng)','sai','không rút gọn ở câu trả lời ngắn','sai']},
 {t:'mc',q:'Lily, what are you going to do in your holiday? – ___',pic:'b:k4',o:['I’m going to read lots of books.','Yes, I am.','I read lots of books yesterday.','No, I’m not.'],a:0,s:'I’m going to read lots of books.',m:['Tớ sẽ đọc thật nhiều sách.','Có (không trả lời câu What)','quá khứ','Không']},
 {t:'mc',q:'Ruby, what are you going to do? – I’m going ___ Mexico with my mum and dad.',pic:'b:k1',o:['to','at','in','on'],a:0,s:'I’m going to Mexico with my mum and dad.',m:['đến','tại','trong','trên']},
 {t:'mc',q:'Tim, what ___ you going to do in your holidays?',o:['are','is','do','did'],a:0,s:'Tim, what are you going to do in your holidays?',m:['(you → are)','sai','sai','sai']},
 {t:'mc',q:'Mum, what ___ we going to do in our holidays?',o:['are','is','am','do'],a:0,s:'Mum, what are we going to do in our holidays?',m:['(we → are)','sai','sai','sai']},
 {t:'mc',q:'___ it going to rain tomorrow?',o:['Is','Are','Does','Do'],a:0,s:'Is it going to rain tomorrow?',m:['(it → is)','sai','sai','sai']},
 {t:'tf',q:'“Are you going to visit France? – No, I’m not.” là đúng.',a:true},
 {t:'tf',q:'“Is you going to go snorkelling?” là đúng.',a:false,fix:'Are you going to go snorkelling?'},
 {t:'type',q:'Are you going to take photos? 😃 → Yes, I ___.',ans:['am'],s:'Yes, I am.'},
 {t:'type',q:'Are you going to go snorkelling? 😣 → No, ___ ___.',ans:['I’m not','I am not'],s:'No, I’m not.'},
 {t:'type',q:'Is Dylan going to play tennis? 😃 → Yes, he ___.',ans:['is'],s:'Yes, he is.'},
 {t:'order',s:'Are you going to visit France?',vi:'Bạn có định đi thăm nước Pháp không?'},
 {t:'order',s:'Are you going to take photos?',vi:'Bạn có định chụp ảnh không?'},
 {t:'order',s:'Are you going to listen to music?',vi:'Bạn có định nghe nhạc không?'},
 {t:'order',s:'What are you going to do this weekend?',vi:'Cuối tuần này bạn định làm gì?'},
 {t:'order',s:'I am going to phone you tonight.',vi:'Tối nay tớ sẽ gọi điện cho bạn.'}
 ]},
{id:'g3',tab:'Then & now',t:'Holidays then and now · past simple vs going to · making plans',rt:'Kỳ nghỉ xưa và nay · lên kế hoạch kỳ nghỉ',
 rule:'Quá khứ (100 năm trước): {{100 years ago, people went to the seaside by steam train.}} {{They didn’t wear sunglasses.}}<br>Bây giờ: {{Now, they go by car.}}<br>Tương lai: {{We’re going to swim in the sea.}}<br>Lên kế hoạch: {{Let’s go on holiday.}} {{Yes, that’s a good idea. Where would you like to go?}} {{I would like to go to the beach.}} {{What about the mountains?}} {{No, thanks.}} {{We could go to a big city.}}',
 items:[
 {t:'mc',q:'100 years ago, many families ___ to the seaside by steam train.',pic:'b:p2',o:['went','go','are going to go','goes'],a:0,s:'100 years ago, many families went to the seaside by steam train.',m:['(quá khứ – đúng)','hiện tại','tương lai','hiện tại ngôi 3']},
 {t:'mc',q:'The beaches were very ___ with people.',pic:'b:p3',o:['crowded','empty','quiet','small'],a:0,s:'The beaches were very crowded with people.',m:['đông đúc','vắng','yên tĩnh','nhỏ']},
 {t:'mc',q:'People wore special ___ in the water.',pic:'b:p4',o:['swimming boots','sunglasses','raincoats','umbrellas'],a:0,s:'People wore special swimming boots in the water.',m:['giày bơi','kính râm','áo mưa','ô']},
 {t:'mc',q:'Children liked watching this.',pic:'b:p1',o:['a puppet show','a steam train','a picnic basket','an ice cream cart'],a:0,s:'Children liked watching a puppet show.',m:['múa rối','tàu hơi nước','giỏ dã ngoại','xe kem']},
 {t:'mc',q:'This had sandwiches in it.',pic:'b:p6',o:['a picnic basket','a donkey','a puppet show','swimming boots'],a:0,s:'A picnic basket had sandwiches in it.',m:['giỏ dã ngoại','con lừa','múa rối','giày bơi']},
 {t:'mc',q:'A: Let’s go on holiday. B: ___',o:['Yes, that’s a good idea. Where would you like to go?','No, I didn’t.','Yes, I am.','It was great.'],a:0,s:'Yes, that’s a good idea. Where would you like to go?',m:['Ừ, ý hay đấy. Bạn muốn đi đâu?','Không, tớ đã không.','Có, tớ sẽ.','Tuyệt lắm.']},
 {t:'mc',q:'A: I would like to go to the beach. B: ___',o:['Staying in the sun all day? No, that’s boring.','I’m going to the beach yesterday.','Yes, I did.','Two tickets, please.'],a:0,s:'Staying in the sun all day? No, that’s boring.',m:['Phơi nắng cả ngày á? Chán lắm.','sai thì','Có, tớ đã làm.','Cho hai vé.']},
 {t:'tf',q:'100 years ago, people didn’t go on holiday by plane.',a:true},
 {t:'tf',q:'100 years ago, people wore sunglasses at the beach.',a:false,fix:'They didn’t wear sunglasses.'},
 {t:'type',q:'100 years ago, people ___ (travel) by steam train. Now, they go by car.',pic:'b:p2',ans:['travelled','traveled','went'],s:'100 years ago, people travelled by steam train.'},
 {t:'type',q:'Children ___ (ride) donkeys on the beach.',pic:'b:p5',ans:['rode'],s:'Children rode donkeys on the beach.'},
 {t:'sort',bins:['100 years ago','now'],items:[['steam train',0,'b:p2'],['plane',1,'2708'],['swimming boots',0,'b:p4'],['taking photos with a phone',1,'1f4f7'],['puppet show',0,'b:p1'],['playing computer games',1,'1f3ae']]},
 {t:'order',s:'Let’s go on holiday.',vi:'Mình đi nghỉ đi.'},
 {t:'order',s:'Where would you like to go?',vi:'Bạn muốn đi đâu?'},
 {t:'order',s:'We could go to a big city.',vi:'Chúng ta có thể đi tới một thành phố lớn.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'At the castle',t:'Listen and correct the sentences · Back to the castle',src:'Student’s Book tr.106 · Track 111',audio:'sb111',pic:'b:castle',
 how:'Nghe và sửa các câu sai. Từ vựng thời tiết (Track 110) ở nút thứ hai.',audio2:'sb110',a2label:'🔤 Từ vựng · Track 110',
 script:'Lucy: It’s so rainy. It’s lucky we’re wearing our boots and raincoats.\nBen: Yes, but I’m not so sure the umbrella was a very good idea. It’s too windy.\nLucy: And I don’t really like that lightning. I’m a bit scared of thunderstorms.\nBen: Don’t worry. We’re nearly at the castle now.\nLucy: Are you sure the castle is the right place to go?\nBen: Well, it’s where our adventure started.\nLucy: So it might be where it ends.\nBen: Yes. We haven’t got the book now, so I can’t be sure.\nLucy: But we’ve got all the letters.\nBen: Yes, so let’s see if we can find an answer to the puzzle.\n\n(Track 110) thunderstorm, cloud(y), lightning, rain(y), wind(y), umbrella, raincoat, fog(gy), boots',
 ex:[
 {type:'gap',t:'Listen and correct the sentences (Student’s Book tr.106).',items:[
  {q:'Ben is scared of thunderstorms. → ___ is scared of thunderstorms.',a:['Lucy']},
  {q:'They are a long way from the castle. → They are ___ the castle.',a:['near','nearly at','close to']},
  {q:'Ben and Lucy have got the book. → Ben and Lucy ___ got the book.',a:['haven’t','have not']},
  {q:'Ben and Lucy have to find two more letters. → Ben and Lucy have got ___ the letters.',a:['all']}]},
 {type:'pick',t:'Look at the picture. What is it? (Student’s Book tr.106)',opts:['thunderstorm','lightning','umbrella','raincoat','boots','cloudy','rainy','windy','foggy'],items:[
  {q:'⛈️',img:'26c8',a:0,ex:1},{q:'⚡',img:'26a1',a:1},{q:'☂️',img:'2602',a:2},{q:'🧥',img:'1f9e5',a:3},{q:'👢',img:'1f462',a:4},
  {q:'a',img:'b:cloudy',a:5},{q:'b',img:'b:rainy',a:6},{q:'c',img:'b:windy',a:7},{q:'d',img:'b:foggy',a:8}]}
 ]},
{id:'l2',tab:'Weather week',t:'Movers Listening Part 1 · Listen and draw lines',src:'Student’s Book tr.107 · Track 112',audio:'sb112',pic:'b:week',
 how:'Nghe dự báo thời tiết và nối mỗi ngày với bức ảnh thời tiết. Bài “Watch, listen and say” (Track 113) ở nút thứ hai.',audio2:'sb113',a2label:'🗣️ Language focus · Track 113',
 script:'A: What’s the weather going to be like on Monday?\nB: It’s going to be rainy.\nA: And what’s the weather going to be like on Tuesday?\nB: It’s going to be windy.\nA: What’s the weather going to be like on Wednesday?\nB: Well. It’s not going to be windy. It’s going to be foggy.\nA: And what’s the weather going to be like on Thursday?\nB: Well. It’s not going to be foggy. It’s going to be cloudy.\nA: And on Friday?\nB: On Friday, it’s going to be sunny.\nA: Hurray! I’m going to play in the garden all day.\n\n(Track 113)\nIt’s not going to be sunny on Monday,\nIt’s not going to be sunny on Wednesday,\nAnd it’s going to be rainy on Saturday.\nWell, I’m going to play outside every day!\nDo you want to come out, too?\nYes, I do! I’m going to play with you.',
 ex:[
 {type:'pick',t:'Listen and draw lines (Student’s Book tr.107).',opts:['Monday','Tuesday','Wednesday','Thursday','Friday'],items:[
  {q:'sunny',img:'b:sunny',a:4},{q:'foggy',img:'b:foggy',a:2},{q:'rainy',img:'b:rainy',a:0},{q:'cloudy',img:'b:cloudy',a:3},{q:'windy',img:'b:windy',a:1}]},
 {type:'gap',t:'Where do the words go? Say the sentences (Student’s Book tr.107).',items:[
  {q:'I’m ___ ___ be in the garden all day. (going to)',a:[['going'],['to']]},{q:'It’s not going ___ ___ rainy on Tuesday. (to be)',a:[['to'],['be']]}]},
 {type:'tf',t:'Look, read and tick ✔ or correct the sentences (Workbook tr.107).',pic:'b:week',items:[
  {q:'On Monday it’s going to be sunny.',a:false,fix:'cloudy',ex:1},{q:'On Tuesday it isn’t going to be rainy.',a:true},
  {q:'On Wednesday it’s going to be sunny.',a:false,fix:'foggy'},{q:'On Thursday it’s going to be foggy.',a:false,fix:'rainy'},
  {q:'On Friday it’s going to be cloudy.',a:true},{q:'On Saturday it’s going to be rainy.',a:false,fix:'windy'}]}
 ]},
{id:'l3',tab:'Song',t:'Song · Holiday!',src:'Student’s Book tr.108 · Track 114 (karaoke: Track 115)',audio:'sb114',audio2:'sb115',a2label:'🎤 Karaoke (Track 115)',pic:'b:song',
 how:'Nghe và đánh số các bức tranh (1–5) theo thứ tự trong bài hát. Rồi hát theo bản karaoke!',
 script:'Holiday!\nEnjoy your time away!\nHoliday!\nLet’s shout Hooray! Hooray!\n\nI’m going to stay in bed\nAnd read my favourite book.\nI’m going to see my aunt.\nShe’s going to teach me how to cook.\nHoliday! …\n\nI’m going to travel far away.\nI’m going to have some fun.\nThen I’m going to rest at home.\nAnd lie down in the sun.\nHoliday! …\n\nAfter our holiday, we’re going to be at school.\nWe’re going to see our friends again.\nBeing with friends is cool!\nHoliday! …',
 ex:[
 {type:'pick',t:'Listen and number the pictures (Student’s Book tr.108).',opts:['1','2','3','4','5'],items:[
  {q:'a',img:'b:sa',a:3},{q:'b',img:'b:sb',a:1},{q:'c',img:'b:sc',a:4},{q:'d',img:'b:sd',a:0},{q:'e',img:'b:se',a:2}]},
 {type:'gap',t:'Read the song again and correct the sentences (Workbook tr.108).',pic:'b:bedboy',items:[
  {q:'I’m going to get up early. → I’m going to ___ in bed.',a:['stay'],ex:1},
  {q:'I’m going to read my Science book. → I’m going to read my ___ book.',a:['favourite','favorite']},
  {q:'I’m not going to travel far away. → I’m going to ___ far away.',a:['travel']},
  {q:'I’m going to walk in the rain. → I’m going to lie in the ___.',a:['sun']},
  {q:'We aren’t going to go back to school. → We’re going to go back to ___.',a:['school']},
  {q:'We’re going to see our friends before our holiday. → We’re going to see our friends ___ our holiday.',a:['after']}]}
 ]},
{id:'l4',tab:'Holiday plans',t:'Listen, read and write the names · What are you going to do?',src:'Student’s Book tr.109 · Track 116',audio:'sb116',pic:'b:k1',
 how:'Nghe cô Beal hỏi các bạn về kỳ nghỉ và viết tên dưới mỗi bức ảnh. Bài “Watch, listen and say” (Track 117) ở nút thứ hai.',audio2:'sb117',a2label:'🗣️ Language focus · Track 117',
 script:'Mrs Beal: Lily, what are you going to do in your holiday?\nLily: Nothing much. I’m going to read lots of books.\nMrs Beal: Oliver and James, what are you going to do?\nJames: We’re going to stay at home and play all our computer games.\nMrs Beal: Ruby, what are you going to do in your holiday?\nRuby: I’m going to Mexico with my mum and dad. I’m going to swim all day.\nMrs Beal: Dylan, what are you going to do in your holiday?\nDylan: I’m going to play lots of football and tennis.\n\n(Track 117)\nAre you going to climb some trees? – Yes, I am.\nAre you going to eat some sweets? – No, I’m not.\nAre you going to go away? – No, I’m not. I’m going to stay.',
 ex:[
 {type:'pick',t:'Listen, read and write the names under the pictures (Student’s Book tr.109).',opts:['Lily','Oliver and James','Ruby','Dylan'],items:[
  {q:'1',img:'b:k1',a:2},{q:'2',img:'b:k2',a:1},{q:'3',img:'b:k3',a:3},{q:'4',img:'b:k4',a:0}]},
 {type:'gap',t:'Listen again and complete.',items:[
  {q:'Lily: I’m going to ___ lots of books.',a:['read']},{q:'James: We’re going to stay at home and play all our ___ ___.',a:[['computer'],['games']]},
  {q:'Ruby: I’m going to ___ with my mum and dad.',a:['Mexico']},{q:'Dylan: I’m going to play lots of football and ___.',a:['tennis']}]}
 ]},
{id:'l5',tab:'Dialogues',t:'It’s wrong, you fool! · Go away!',src:'Workbook tr.111 · Track 035',audio:'wb035',pic:'b:w111a',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Ana: Are you sure you know what you’re doing?\n  Jim: Of course I am. I do this all the time.\n  Ana: Look. It’s wrong, you fool!\n  Jim: That’s strange. Maybe the computer is broken.\n  Ana: It wasn’t, but it is now!\n2 Dad: Don’t look at me like that …\n  It’s my dinner. Now go away!\n  Don’t do that. I really don’t like it when you do that.\n  … Oh, OK. You win. Here you are.',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.111).',items:[
  {q:'Ana: Look. ___ ___, ___ ___!',a:[['It’s','It is'],['wrong'],['you'],['fool']]},
  {q:'Dad: It’s my dinner. Now ___ ___!',a:[['go'],['away']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'What does Jim think?',pic:'b:w111a',o:['Maybe the computer is broken.','The computer is new.','Ana is right.','He wants to go home.'],a:0,m:['Có lẽ máy tính bị hỏng.','Máy tính mới.','Ana nói đúng.','Cậu muốn về nhà.']},
  {q:'Who wins at the end?',pic:'b:w111b',o:['the dog','Dad','Jim','Ana'],a:0,m:['chú chó','bố','Jim','Ana']}
 ]}
 ]},
{id:'l6',tab:'Liam’s summary',t:'Listen to a summary of the story · Write the four differences',src:'Student’s Book tr.113 · Track 121',audio:'sb121',pic:'b:liam4',
 how:'Đọc truyện <i>A very different holiday</i> (tab Reading) rồi nghe bản tóm tắt. Bản tóm tắt có <b>4 chỗ khác</b> với truyện.',
 script:'Liam and his mum and dad went to Italy for a holiday. They stayed in a beautiful hotel by a river.\nDuring the first night there was a terrible thunderstorm. They switched on the TV. The man said, ‘There’s going to be a thunderstorm for fourteen days!’ Liam didn’t like that. ‘It’s going to be fantastic!’ he thought.\nBut Liam had lots of fun inside playing games, listening to music and reading. Liam liked the holiday so much that he didn’t want to go home.',
 ex:[
 {type:'gap',t:'In the summary we have … instead of … (Student’s Book tr.113)',items:[
  {q:'1. ___ instead of ___ (ví dụ)',a:[['Italy'],['Florida']],ex:1},
  {q:'2. ___ instead of ___',a:[['a river','river'],['the sea','sea']]},
  {q:'3. ___ instead of ___',a:[['a thunderstorm','thunderstorm'],['a lot of rain','rain','lots of rain']]},
  {q:'4. ___ instead of ___',a:[['fantastic'],['boring']]}
 ]}
 ]},
{id:'l7',tab:'Holidays in the past',t:'Think and learn · How were seaside holidays different 100 years ago?',src:'Student’s Book tr.114 · Track 122',audio:'sb122',pic:'b:p2',
 how:'Nghe và chỉ vào các bức ảnh xưa. Chọn tên đúng cho mỗi ảnh.',
 script:'How were seaside holidays different 100 years ago?\n100 years ago, life was very different in many ways. But families still loved going to the seaside on holiday, just like we do now.\nThere are so many fun things to do at the seaside.\nToday it’s very easy to get to the beach in your own country, or far, far away. But 100 years ago, most people didn’t have a car, and there weren’t many planes. So most people travelled to the seaside in their own country, by steam train.\nIn the summer, when it was sunny, the beaches were very crowded. People wore different clothes at the beach to now. Lots of people wore hats! Some people wore ‘swimming boots’ when they went in the sea.\nChildren went on donkey rides at the beach. And sometimes they watched funny puppet shows.\nFamilies usually brought their lunch to the beach in a picnic basket. And everyone loved the ice-cream cart!\nSeaside holidays were different 100 years ago. Let’s find out more!',
 ex:[
 {type:'pick',t:'Listen and point (Student’s Book tr.114).',opts:['puppet show','steam train','crowded beach','swimming boots','donkey ride','picnic basket','ice cream cart'],items:[
  {q:'1',img:'b:p1',a:0},{q:'2',img:'b:p2',a:1},{q:'3',img:'b:p3',a:2},{q:'4',img:'b:p4',a:3},{q:'5',img:'b:p5',a:4},{q:'6',img:'b:p6',a:5},{q:'7',img:'b:p7',a:6}]},
 {type:'tf',t:'Listen again. True or false?',items:[
  {q:'100 years ago, most people had a car.',a:false,fix:'Most people didn’t have a car.'},{q:'Lots of people wore hats.',a:true},
  {q:'Families brought their lunch in a picnic basket.',a:true},{q:'There were lots of planes.',a:false,fix:'There weren’t many planes.'}]}
 ]},
{id:'l8',tab:'Let’s go on holiday',t:'Put the dialogue in order · Then listen and check',src:'Workbook tr.116 · Track 037',audio:'wb037',pic:'b:think',
 how:'Sắp xếp đoạn hội thoại theo đúng thứ tự rồi nghe để kiểm tra.',
 script:'A: Let’s go on holiday.\nB: Yes, that’s a good idea. Where would you like to go?\nA: I would like to go to the beach.\nB: Staying in the sun all day? No, that’s boring.\nA: OK, no beach. What about the mountains?\nB: Walking up and down all the time? No, thanks.\nA: OK, so no mountains. We could go to a big city.\nB: I don’t want to go to a city. There are too many people and cars.\nA: No beach, no mountains, no cities. Let’s just stay here!',
 ex:[
 {type:'order',t:'Put the dialogue in order. Then listen and check (Workbook tr.116).',first:1,lines:['A: Let’s go on holiday.','B: Yes, that’s a good idea. Where would you like to go?','A: I would like to go to the beach.','B: Staying in the sun all day? No, that’s boring.','A: OK, no beach. What about the mountains?','B: Walking up and down all the time? No, thanks.','A: OK, so no mountains. We could go to a big city.','B: I don’t want to go to a city. There are too many people and cars.','A: No beach, no mountains, no cities. Let’s just stay here!']},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'Why doesn’t B want to go to a city?',o:['There are too many people and cars.','It’s boring to stay in the sun.','Walking is difficult.','It’s too far away.'],a:0,m:['Có quá nhiều người và xe.','Phơi nắng thì chán.','Đi bộ khó.','Quá xa.']},
  {q:'Where are they going to go in the end?',o:['They’re going to stay here.','to the beach','to the mountains','to a big city'],a:0,m:['Họ ở lại đây.','ra biển','lên núi','tới thành phố lớn']}
 ]}
 ]},
{id:'l9',tab:'Phonics /ɜː/',t:'Phonics · er, ir, ur, ear · /ɜː/',src:'Student’s Book tr.111 · Track 119 · Workbook tr.111 · Track 036',audio:'sb119',audio2:'wb036',a2label:'🔤 Workbook · Track 036',pic:'b:phon',
 how:'Nghe và nói: <i>There are circles of purple birds wearing their holiday shirts.</i> Âm /ɜː/ có nhiều cách viết: er, ir, ur, ear.',
 script:'/ɜː/ – /ɜː/ – /ɜː/\nThere are circles of purple birds wearing their holiday shirts.\nThere are circles of purple birds wearing their holiday shirts.\n\n(Workbook Track 036)\n1 thirsty, 2 birthday, 3 nurse, 4 Thursday, 5 perfect, 6 girl, 7 turtle, 8 Earth',
 ex:[
 {type:'pick',t:'Look and write er, ar, ur or ir (Workbook tr.111).',opts:['er','ar','ur','ir','ear'],items:[
  {q:'th _ _ sty',a:3,ex:1},{q:'b _ _ thday',a:3},{q:'n _ _ se',a:2},{q:'Th _ _ sday',a:2},{q:'p _ _ fect',a:0},{q:'g _ _ l',a:3},{q:'t _ _ tle',a:2},{q:'_ _ _ th (Earth)',a:4}]},
 {type:'gap',t:'Listen and say. Complete.',items:[
  {q:'There are circles of ___ birds wearing their holiday ___.',a:[['purple'],['shirts']]}]},
 {type:'mc',t:'Find who says … (Student’s Book tr.111).',items:[
  {q:'“What a perfect end to our adventure!”',pic:'b:t8',o:['Ben','Lucy','Horax','Zelda'],a:0,m:['Ben','Lucy','Horax','Zelda']}]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: The treasure',t:'The Explorers · The treasure',src:'Student’s Book tr.110–111 · Track 118',audio:'sb118',
 how:'Nghe và đọc truyện. Ben và Lucy sẽ mang bức tượng vàng đi đâu?',
 comic:[['t1','Lucy: Look. It’s Horax and Zelda. What are they doing?|Ben: I don’t know, but they’ve got our book.|Lucy: Let’s hide and find out.'],
  ['t2','Horax: There’s a message with a missing word. We need the letters!|Ben: Atchoo!|Zelda: What was that?'],
  ['t3','Horax: How kind of you to visit us!|Zelda: Now, give us the letters.|Ben: OK, they’re N, F, D, I, S, E, R.|Horax: Hmm. So, it’s a kind of puzzle.'],
  ['t4','Zelda: Go away, stupid dog!|Lucy: No! It can’t be! You’re Mr Williams!|Horax: Yes, now you know. But it doesn’t matter. I’ve got what I need.'],
  ['t5','Horax: These letters are a puzzle.|Zelda: Yes. I think they make a word.|Horax: Look! The letters make the word finders. Let’s write it!'],
  ['t6','Horax: What? The word has to be finders! That’s what we are – finders!|Zelda: It’s wrong, you fool. Why do you always get things wrong?'],
  ['t7','Lucy: The word is friends not finders. Only true friends can go in here. Come on, Ben!'],
  ['t8','Ben: Wow! It’s beautiful!|Lucy: It’s amazing! Let’s take it to the museum. That’s where it belongs.|Ben: What a perfect end to our adventure!']],
 ex:[
 {type:'mc',t:'Answer the question (Student’s Book tr.110).',items:[
  {q:'Where are Ben and Lucy going to take the golden statue?',pic:'b:t8',o:['to the museum','to their house','to the castle','to Horax'],a:0,m:['đến bảo tàng','về nhà','đến lâu đài','đưa cho Horax']}]},
 {type:'bank',t:'Remember the story The treasure. Write the words (Workbook tr.110).',bank:['castle','message','hear','glasses','finders','friends','treasure'],items:[
  {q:'Ben and Lucy go to the (1) ___. They see Horax and Zelda near a door.',a:['castle'],ex:1},
  {q:'The door has a (2) ___ with a missing word above it.',a:['message']},
  {q:'Horax and Zelda need the letters. They (3) ___ Ben and they get the children.',a:['hear']},
  {q:'Buster pulls off Horax’s (4) ___. Horax is Mr Williams, the librarian!',a:['glasses']},
  {q:'Horax makes the word (5) ‘___’ and Zelda writes it above the door.',a:['finders']},
  {q:'Ben and Lucy make the word (6) ‘___’.',a:['friends']},{q:'They go in and find the (7) ___.',a:['treasure']}]},
 {type:'tf',t:'True or false?',items:[
  {q:'Horax and Zelda have got the book.',a:true},{q:'Horax is really Mr Williams, the librarian.',a:true},
  {q:'The word above the door is “finders”.',a:false,fix:'The word is “friends”.'},{q:'Only true friends can go in.',a:true}]},
 {type:'pick',t:'Read the story again and think. 🟢 yes or 🔴 no?',opts:['🟢 yes','🔴 no'],items:[{q:'Friends work together as a team.',a:0},{q:'Finders keep everything for themselves.',a:1}]}
 ]},
{id:'rd2',tab:'A very different holiday',t:'Storytime · A very different holiday',src:'Student’s Book tr.112–113 · Track 120',audio:'sb120',split:true,
 how:'Đọc (và nghe) câu chuyện về kỳ nghỉ mưa bão của Liam ở Florida, rồi làm bài bên phải.',
 text:'<img class="rimg r" src="img/liam1.jpg" alt=""><p><b>A very different holiday</b></p><p>Liam was very excited. ‘We’re going to Florida for two weeks. We’re going to swim a lot and we’re going to see lots of beautiful fish. It’s going to be fantastic!’ he said. His mum and dad were excited about the holiday too. ‘We can go for boat rides!’ said Dad. ‘We can relax and have a lot of fun!’ said Mum.</p><img class="rimg r" src="img/liam2.jpg" alt=""><p>They arrived in Florida in the afternoon. The hotel was beautiful, and close to the sea. Their rooms had big windows. Liam loved looking at the sea and the boats. ‘Tomorrow I’m going to swim in the sea!’ he said.</p><p>That evening, they sat on the balcony for more than an hour. It was dark and there were lots of stars. They listened to the sea. ‘This is going to be a great holiday,’ said Liam.</p><img class="rimg r" src="img/liam3.jpg" alt=""><p>In the middle of the night Liam woke up. ‘What’s that noise?’ he thought. He looked outside and saw a big thunderstorm. Liam felt a little scared. ‘We’re OK here, Liam,’ said Dad. ‘But the weather isn’t looking good. Let’s switch on the TV.’</p><p>‘There’s going to be a lot of rain in Florida for the next fourteen days,’ said the man on TV. ‘There are going to be thunderstorms with strong winds and lots of lightning. It’s going to be much colder than normal too.’</p><p>Liam looked at his dad. Then he looked at his mum. They were both quiet. ‘That can’t be true! It’s our holiday. We can’t swim or see fish in the rain! It’s going to be boring,’ Liam said.</p><img class="rimg r" src="img/liam4.jpg" alt=""><p>‘The most important thing is that we’re on holiday,’ answered Mum. ‘We can have fun in our room. We can read, play games and listen to music. We don’t need sun to have a good time!’</p><p>Two weeks later, their holiday was finished. ‘I don’t want to go home, Mum,’ Liam said. ‘We didn’t go swimming or see any beautiful fish, and we didn’t go on a boat ride. But it was a beautiful holiday!’</p><p>‘I agree,’ Mum said. ‘Let’s finish packing later. Let’s play another game first!’ Dad went to get their games box. ‘Hooray!’ shouted Liam.</p>',
 ex:[
 {type:'mc',t:'Read the story quickly. Write the answers (Student’s Book tr.112).',items:[
  {q:'Where did Liam and his family go on holiday?',o:['Florida','Italy','Mexico','Spain'],a:0,m:['Florida (Mỹ)','Ý','Mê-hi-cô','Tây Ban Nha']},
  {q:'What was the weather like?',o:['It was very rainy, cold and windy.','It was sunny and hot.','It was foggy.','It was snowy.'],a:0,m:['Mưa nhiều, lạnh và có gió.','Nắng và nóng.','Sương mù.','Có tuyết.']},
  {q:'Why was it a very different holiday?',o:['They didn’t go in the sea or on a boat ride, but they had fun as a family.','They swam every day.','They went home after one day.','They saw lots of beautiful fish.'],a:0,m:['Họ không xuống biển hay đi thuyền, nhưng cả nhà vẫn vui.','Họ bơi mỗi ngày.','Họ về nhà sau một ngày.','Họ thấy nhiều cá đẹp.']}
 ]},
 {type:'order',t:'Put the story in order (Student’s Book tr.113).',lines:['Liam and his mum and dad went to Florida for a holiday.','Liam woke up because of a noisy thunderstorm.','Liam’s dad switched on the TV.','The man on TV said, ‘There’s going to be rain for fourteen days!’','Liam didn’t like that. ‘It’s going to be boring!’ he thought.','Liam had a good time inside with his mum and dad.','Liam loved his holiday so much he didn’t want to go home.']},
 {type:'bank',t:'Read Liam’s story again. Complete the summary (Workbook tr.112).',bank:['was','fantastic','going','thunderstorm','rain','boring','don’t','game'],items:[
  {q:'Liam was very excited because he (1) ___ going to Florida for two weeks.',a:['was'],ex:1},
  {q:'‘It’s going to be (2) ___!’ he said.',a:['fantastic']},{q:'‘Tomorrow I’m (3) ___ to swim in the sea!’',a:['going']},
  {q:'He looked outside and saw a big (4) ___.',a:['thunderstorm']},{q:'‘There’s going to be a lot of (5) ___ in Florida for the next fourteen days.’',a:['rain']},
  {q:'‘It’s going to be (6) ___,’ Liam said.',a:['boring']},{q:'‘I (7) ___ want to go home, Mum,’ Liam said.',a:['don’t']},{q:'‘Let’s play another (8) ___,’ said Mum.',a:['game']}]},
 {type:'tf',t:'Write t (true) or f (false) (Workbook tr.112).',items:[
  {q:'The hotel was near the sea.',a:true,ex:1},{q:'Liam wanted to swim in the rain.',a:false,fix:'He wanted to swim in the sea, not in the rain.'},
  {q:'It was going to be hot and sunny for fourteen days.',a:false,fix:'It was going to rain for fourteen days.'},
  {q:'Liam thought the holiday was going to be boring in the rain.',a:true},{q:'Liam and his parents did many interesting things in their hotel room.',a:true},
  {q:'Liam didn’t have fun on his holiday.',a:false,fix:'It was a beautiful holiday!'}]},
 {type:'pick',t:'Read the story again and think. 🟢 green for yes, 🔴 red for no (Workbook tr.112).',opts:['🟢 yes','🔴 no'],items:[{q:'It’s upsetting when plans change.',a:1},{q:'Try new things. You might really enjoy them.',a:0}]}
 ]},
{id:'rd3',tab:'Beach holidays 100 years ago',t:'Think and learn · Read about beach holidays 100 years ago',src:'Student’s Book tr.114–115 · Workbook tr.114',split:true,
 how:'Đọc về kỳ nghỉ biển 100 năm trước. Nối câu với từ, rồi điền vào lá thư của Sandra.',
 text:'<div class="row" style="gap:.3em;flex-wrap:wrap"><img class="rimg" src="img/p1.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/p2.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/p5.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/p7.jpg" style="width:23%;float:none;margin:0"></div><p>100 years ago, many families went on holiday to the seaside by steam train. The beaches were very crowded with people. People wore special swimming boots in the water but they didn’t wear sunglasses. Children played in the sand and in the water. They liked watching puppet shows and going on donkey rides. Many families had picnic baskets with sandwiches, fruit and lemonade in them for lunch. Sometimes a cart came to the beach with ice cream for people to buy.</p><hr><img class="rimg r" src="img/past.jpg" alt=""><p style="text-align:right">2<sup>nd</sup> June 1922</p><p>Dear Elsa,</p><p>Thank you for your letter. You asked what I did on my holiday last week. Well, we went to Brighton beach. The <b>(1)</b> <u>steam train</u> was comfortable but very noisy. It is better than travelling by horse though. There were so many people at the beach – it was very <b>(2)</b> ______. I was upset because I bought new <b>(3)</b> ______ but I couldn’t wear them! We couldn’t have a picnic there either, so we went to Victoria Park. Mum brought a <b>(4)</b> ______ filled with sandwiches, lemonade and fruit. Then Uncle Joe bought us some ice cream from the <b>(5)</b> ______. It was delicious. In the afternoon we saw a <b>(6)</b> ______ with Punch and Judy and I liked it. I didn’t go on the <b>(7)</b> ______ because I’m afraid of them.</p><p>We are going to take the train to Manchester to see Aunt Emma next week. Are you going to be there?</p><p>Yours truly,<br>Sandra</p>',
 ex:[
 {type:'match',t:'Match the sentences with the words (Student’s Book tr.114).',left:['This was crowded.','Many families went to the seaside on this.','People went swimming in these.','Children liked watching this.','This had sandwiches in it.','Children liked riding this.','This sometimes came to the beach.'],
  right:['an ice cream cart','a picnic basket','a donkey','a steam train','a puppet show','the beach','swimming boots'],key:[5,3,6,4,1,2,0]},
 {type:'bank',t:'Complete the letter with the words from the box (Workbook tr.114).',bank:['steam train','crowded','swimming boots','picnic basket','cart','puppet show','donkey rides'],items:[
  {q:'The (1) ___ was comfortable but very noisy.',a:['steam train'],ex:1},{q:'There were so many people at the beach – it was very (2) ___.',a:['crowded']},
  {q:'I bought new (3) ___ but I couldn’t wear them!',a:['swimming boots']},{q:'Mum brought a (4) ___ filled with sandwiches, lemonade and fruit.',a:['picnic basket']},
  {q:'Uncle Joe bought us some ice cream from the (5) ___.',a:['cart']},{q:'In the afternoon we saw a (6) ___ with Punch and Judy.',a:['puppet show']},{q:'I didn’t go on the (7) ___ because I’m afraid of them.',a:['donkey rides']}]},
 {type:'tick',t:'Look and tick ✔ what people had 100 years ago (Workbook tr.114).',items:[
  {l:'steam train',img:'b:p2',a:true},{l:'donkey ride',img:'b:p5',a:true},{l:'ice cream cart',img:'b:p7',a:true},{l:'puppet show',img:'b:p1',a:true},{l:'swimming boots',img:'b:p4',a:true},{l:'plane',img:'2708',a:false},{l:'computer games',img:'1f3ae',a:false},{l:'camera phone',img:'1f4f7',a:false}]}
 ]},
{id:'rd4',tab:'Camping then & now',t:'Holidays now or holidays 50 years ago? · Bathing carriages',src:'Student’s Book tr.115 · Workbook tr.115',split:true,
 how:'Nhìn ảnh cắm trại và viết số vào bảng: 50 năm trước hay bây giờ? Sau đó đọc đoạn văn về kỳ nghỉ thời xưa.',
 text:'<div class="row" style="gap:.3em;flex-wrap:wrap"><img class="rimg" src="img/c1.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/c2.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/c3.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/c4.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/c5.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/c6.jpg" style="width:31%;float:none;margin:0"></div><p>(1–6: Sleeping 1, 2 · Cooking 3, 4 · Playing 5, 6)</p><hr><img class="rimg" src="img/oldb.jpg" style="width:100%;float:none;margin:0 0 .4em"><p>People started going on holidays after the 1850s. This is because the steam train made it easier to travel. The most popular place to go was the seaside. There were donkey rides and puppet shows but there were also theatre shows, music halls and even zoos.</p><p>Children made sandcastles on the beach and played different games. People sat on the beach and had picnics, too. They walked along the beach but people didn’t wear shorts and T-shirts. The beaches were very crowded.</p><p>People wore bathing suits that covered most of their bodies. Before going into the sea, they got into a bathing carriage and changed from their ordinary clothes to their bathing suits. A horse pulled the carriage into the sea and then the swimmers dived into the water. Men and women didn’t swim together.</p>',
 ex:[
 {type:'pick',t:'Holidays now or holidays 50 years ago? Look at the pictures and write the numbers in the table (Student’s Book tr.115).',opts:['Camping 50 years ago','Camping now'],items:[
  {q:'1',img:'b:c1',a:1},{q:'2',img:'b:c2',a:0},{q:'3',img:'b:c3',a:0},{q:'4',img:'b:c4',a:1},{q:'5',img:'b:c5',a:1},{q:'6',img:'b:c6',a:0}]},
 {type:'tf',t:'Look and read. Which things are the same today? (Workbook tr.115)',items:[
  {q:'There were puppet shows at the seaside. (the same today)',a:true},{q:'Children made sandcastles on the beach. (the same today)',a:true},
  {q:'People sat on the beach and had picnics. (the same today)',a:true},{q:'A horse pulled a bathing carriage into the sea. (the same today)',a:false,fix:'We don’t use bathing carriages today.'},
  {q:'Men and women didn’t swim together. (the same today)',a:false,fix:'Today men and women swim together.'}]},
 {type:'mc',t:'Read and choose.',items:[
  {q:'Why did people start going on holidays after the 1850s?',o:['The steam train made it easier to travel.','They had cars.','There were lots of planes.','The beaches were empty.'],a:0,m:['Tàu hơi nước giúp đi lại dễ hơn.','Họ có ô tô.','Có nhiều máy bay.','Bãi biển vắng.']},
  {q:'What did people NOT wear on the beach?',o:['shorts and T-shirts','bathing suits','hats','swimming boots'],a:0,m:['quần soóc và áo phông','đồ tắm','mũ','giày bơi']}
 ]}
 ]},
{id:'rd5',tab:'Weather diary',t:'Read and write words · A terrible day',src:'Workbook tr.106 · Workbook tr.113',split:true,
 how:'Đọc đoạn văn về ngày thời tiết tồi tệ và điền từ. Sau đó tìm điểm khác nhau giữa 2 bức tranh bãi biển.',
 text:'<img class="rimg r" src="img/tent.jpg" alt=""><p>The weather was terrible yesterday. It was cold and <b>(1)</b> <u>foggy</u> in the morning. Then there was no sun because it was <b>(2)</b> ______. At lunchtime it was very <b>(3)</b> ______, so all my things got wet. And then at about 5 o’clock the <b>(4)</b> ______ started. There were lots of <b>(5)</b> ______ in the sky. I was quite scared because I was in a tent, camping! And I didn’t have an <b>(6)</b> ______ or a <b>(7)</b> ______ to wear. And I didn’t have any <b>(8)</b> ______ for my feet. It was awful!</p><hr><img class="rimg" src="img/beach1.jpg" style="width:100%;float:none;margin:0 0 .3em"><img class="rimg" src="img/beach2.jpg" style="width:100%;float:none;margin:0">',
 ex:[
 {type:'bank',t:'Read and write words from the crossword (Workbook tr.106).',bank:['foggy','cloudy','rainy','thunderstorm','lightning','umbrella','raincoat','boots'],items:[
  {q:'It was cold and (1) ___ in the morning.',a:['foggy'],ex:1},{q:'There was no sun because it was (2) ___.',a:['cloudy']},
  {q:'At lunchtime it was very (3) ___, so all my things got wet.',a:['rainy']},{q:'At about 5 o’clock the (4) ___ started.',a:['thunderstorm']},
  {q:'There were lots of (5) ___ in the sky.',a:['lightning']},{q:'I didn’t have an (6) ___ …',a:['umbrella']},{q:'… or a (7) ___ to wear.',a:['raincoat']},{q:'I didn’t have any (8) ___ for my feet.',a:['boots']}]},
 {type:'gap',t:'Read the clues and do the crossword (Workbook tr.106).',items:[
  {q:'When there’s lots of rain and lightning. You can hear big ‘bangs’. → ___',a:['thunderstorm'],ex:1},
  {q:'You use this in the rain. → ___',a:['umbrella']},{q:'A good day to fly your kite. → ___',a:['windy']},{q:'A flash from the sky. → ___',a:['lightning']},
  {q:'When you can’t see the sun. → ___',a:['cloudy']},{q:'When you can’t see where you are going. → ___',a:['foggy']},
  {q:'You can get very wet in weather like this. → ___',a:['rainy']},{q:'You put these on your feet when it’s raining. → ___',a:['boots']},
  {q:'The secret word: ___',a:['raincoat']}]},
 {type:'tf',t:'Find differences between picture 1 and picture 2 (Workbook tr.113).',items:[
  {q:'In picture 1 the girl is holding an umbrella, but in picture 2 she’s holding an ice cream.',a:true,ex:1},
  {q:'In picture 2 the girls are wearing raincoats.',a:false,fix:'In picture 2 they aren’t wearing raincoats.'},
  {q:'In picture 1 there are grey clouds, but in picture 2 there are white clouds and sun.',a:true},
  {q:'In picture 2 there are people and boats in the sea.',a:true}]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:castle',q:'Look at the picture. What’s the weather like?',m:'It’s rainy and windy. There’s a thunderstorm and lightning.',k:['rainy','windy'],ctx:'Picture: Ben and Lucy outside a castle in a thunderstorm with lightning, rain and wind; umbrella blowing away, raincoats and boots.'},
{pic:'b:sunny',q:'What’s the weather going to be like tomorrow?',m:'It’s going to be sunny. I’m going to play in the park.',k:['going to be'],ctx:'Weather forecast question: answer with It’s going to be + weather.'},
{pic:'b:foggy',q:'It’s going to be foggy. What are you not going to do?',m:'I’m not going to play football. I’m going to stay at home.',k:['not going to'],ctx:'Negative going to sentences.'},
{q:'What are you going to do in your next holiday?',m:'I’m going to visit my grandma. I’m going to swim in the sea and read lots of books.',k:['going to'],ctx:'Personal question about holiday plans with going to.'},
{pic:'b:games',q:'Are you going to listen to music this weekend?',m:'Yes, I am. I’m going to listen to music and play computer games.',k:['Yes, I am','No, I’m not'],ctx:'Short answer practice: Yes, I am / No, I’m not.'},
{q:'Ask me two questions about my holiday plans.',m:'Are you going to go away? What are you going to do?',k:['Are you going to','What'],ctx:'Student should form questions with be going to.'},
{pic:'b:k1',q:'What is Ruby going to do in her holiday?',m:'She’s going to Mexico with her mum and dad. She’s going to swim all day.',k:['going to','swim'],ctx:'Ruby: Mexico with mum and dad, swim all day. Lily: read books. Oliver and James: computer games. Dylan: football and tennis.'},
{pic:'b:t8',q:'What did Ben and Lucy find? Where are they going to take it?',m:'They found a golden statue. They are going to take it to the museum.',k:['statue','museum'],ctx:'Story The treasure: the word was friends, they found a golden statue and will take it to the museum.'},
{pic:'b:liam4',q:'What did Liam and his family do in the hotel room?',m:'They read, played games and listened to music. They had fun.',k:['played','games'],ctx:'Story: rainy holiday in Florida, they had fun inside reading, playing games and listening to music.'},
{pic:'b:p2',q:'How were seaside holidays different 100 years ago?',m:'People went to the seaside by steam train. They wore swimming boots. Now we go by car.',k:['steam train','now'],ctx:'History: 100 years ago steam trains, crowded beaches, swimming boots, donkey rides, puppet shows, picnic baskets, ice cream cart.'},
{q:'Tell me about your perfect holiday. Where are you going to go and what are you going to do?',m:'I’m going to go to Phu Quoc with my family. We’re going to stay in a hotel by the sea. I’m going to swim and go snorkelling. If it’s rainy, we’re going to play games in our room.',k:['going to'],free:true,ctx:'Open question: holiday plans with be going to, weather, activities.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Ngày mai thời tiết sẽ thế nào?',a:['What’s the weather going to be like tomorrow?','What is the weather going to be like tomorrow?']},
{vi:'Trời sẽ có sương mù. Tớ sẽ không chơi bóng đá.',a:['It’s going to be foggy. I’m not going to play football.','It is going to be foggy. I am not going to play football.']},
{vi:'Thứ Bảy trời sẽ mưa.',a:['It’s going to be rainy on Saturday.','It’s going to rain on Saturday.','On Saturday it’s going to be rainy.']},
{vi:'Bạn định làm gì vào kỳ nghỉ?',a:['What are you going to do in your holiday?','What are you going to do in your holidays?','What are you going to do on holiday?']},
{vi:'Tớ sẽ ở nhà và đọc thật nhiều sách.',a:['I’m going to stay at home and read lots of books.','I am going to stay at home and read lots of books.']},
{vi:'Bạn có định chụp ảnh không? – Có.',a:['Are you going to take photos? – Yes, I am.','Are you going to take photos? Yes, I am.']},
{vi:'Bạn có định đi lặn không? – Không.',a:['Are you going to go snorkelling? – No, I’m not.','Are you going to go snorkelling? No, I’m not.','Are you going to go snorkeling? No, I am not.']},
{vi:'Mình đi nghỉ đi! – Ừ, ý hay đấy.',a:['Let’s go on holiday! – Yes, that’s a good idea.','Let’s go on holiday! Yes, that’s a good idea.']},
{vi:'Mang theo ô và áo mưa nhé. Trời sắp có giông.',a:['Take an umbrella and a raincoat. There’s going to be a thunderstorm.','Bring your umbrella and raincoat. It’s going to be a thunderstorm.']},
{vi:'100 năm trước, mọi người đi biển bằng tàu hơi nước.',a:['100 years ago, people went to the seaside by steam train.','A hundred years ago, people went to the seaside by steam train.']},
{vi:'Họ đã không đeo kính râm.',a:['They didn’t wear sunglasses.','They did not wear sunglasses.']},
{vi:'Hãy thử những điều mới. Có thể bạn sẽ rất thích chúng.',a:['Try new things. You might really enjoy them.','Try new things. You might enjoy them.']},
{vi:'Viết một email ngắn (4–5 câu) kể về kỳ nghỉ của em: em đang ở đâu, mấy ngày qua thời tiết thế nào, em đã làm gì, mấy ngày tới em định làm gì.',a:['Hello Anna, We’re on holiday in Da Lat. It’s great. The last few days the weather was rainy, but we played games and read books. The next few days are going to be sunny. We’re going to visit a flower garden and ride bikes. Love, Mai'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Lucy',s:'It’s so rainy. It’s lucky we’re wearing our boots and raincoats.'},
{w:'Ben',s:'Don’t worry. We’re nearly at the castle now.'},
{w:'Lucy',s:'But we’ve got all the letters.'},
{w:'Lucy',s:'The word is friends not finders. Only true friends can go in here.'},
{w:'Lucy',s:'It’s amazing! Let’s take it to the museum.'},
{w:'Ben',s:'What a perfect end to our adventure!'},
{img:'b:kids107',s:'What’s the weather going to be like tomorrow?'},
{img:'b:foggy',s:'It’s going to be foggy. I’m not going to play football.'},
{img:'b:sd',s:'I’m going to stay in bed and read my favourite book.'},
{img:'b:games',s:'Are you going to listen to music? Yes, I am.'},
{img:'b:k4',s:'Nothing much. I’m going to read lots of books.'},
{img:'b:liam4',s:'We don’t need sun to have a good time!'},
{img:'b:p2',s:'100 years ago, people went to the seaside by steam train.'},
{img:'b:phon',s:'There are circles of purple birds wearing their holiday shirts.'}
]
};
