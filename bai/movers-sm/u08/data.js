/* Super Minds 3 (Second Edition, Cambridge) · Unit 8 · Around the world
   Student's Book tr. 94–105 · Workbook tr. 94–105 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u08',no:8,book:'Super Minds 3',title:'Around the world',vi:'Vòng quanh thế giới',page:'Student’s Book tr. 94–105 · Workbook tr. 94–105',
bq:'What wonders of the world are there?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['Egypt','/ˈiːdʒɪpt/','n','Ai Cập','b:egypt'],['Argentina','/ˌɑːdʒənˈtiːnə/','n','Ác-hen-ti-na','b:argentina'],
['India','/ˈɪndiə/','n','Ấn Độ','b:india'],['Australia','/ɒˈstreɪliə/','n','Úc','b:australia'],
['Mexico','/ˈmeksɪkəʊ/','n','Mê-hi-cô','b:mexico'],['Brazil','/brəˈzɪl/','n','Bra-xin','b:brazil'],
['Chile','/ˈtʃɪli/','n','Chi-lê','b:chile'],['Spain','/speɪn/','n','Tây Ban Nha','b:spain'],
['China','/ˈtʃaɪnə/','n','Trung Quốc','b:china'],['Turkey','/ˈtɜːki/','n','Thổ Nhĩ Kỳ','b:turkey'],
['wonder','/ˈwʌndə/','n','kỳ quan','b:tajmahal'],['pyramid','/ˈpɪrəmɪd/','n','kim tự tháp','b:pyramid'],
['the Sphinx','/sfɪŋks/','n','tượng Nhân sư','b:sphinx'],['the Great Wall','/ˌɡreɪt ˈwɔːl/','n','Vạn Lý Trường Thành','b:wall'],
['the Taj Mahal','/ˌtɑːdʒ məˈhɑːl/','n','đền Taj Mahal','b:taj'],['lynx','/lɪŋks/','n','mèo rừng linh miêu','b:lynx'],
['the Amazon','/ˈæməzən/','n','sông / rừng Amazon','b:amazon'],['waterfall','/ˈwɔːtəfɔːl/','n','thác nước','b:vfalls'],
['volcano','/vɒlˈkeɪnəʊ/','n','núi lửa','b:volcano'],['mountain','/ˈmaʊntən/','n','núi','b:everest'],
['harbour','/ˈhɑːbə/','n','bến cảng','b:rio'],['reef','/riːf/','n','rạn san hô','b:reef'],
['continent','/ˈkɒntɪnənt/','n','châu lục','b:mapw'],['ticket','/ˈtɪkɪt/','n','vé','1f39f'],
['change','/tʃeɪndʒ/','n','tiền thối lại','1fa99'],['stadium','/ˈsteɪdiəm/','n','sân vận động','b:fr1'],
['opera house','/ˈɒprə haʊs/','n','nhà hát opera','b:fr3'],['postcard','/ˈpəʊstkɑːd/','n','bưu thiếp','1f4ec'],
['camel','/ˈkæml/','n','lạc đà','1f42a'],['map','/mæp/','n','bản đồ','1f5fa'],
['visit – visited','/ˈvɪzɪt/','v','thăm – đã thăm','b:egyptkids'],['go on holiday – went','/ˈhɒlədeɪ/','v','đi nghỉ – đã đi nghỉ','b:holiday']
],
/* ============ GRAMMAR (Language focus SB tr.95, 97 + WB tr.95–97) ============ */
G:[
{id:'g1',tab:'didn’t + V',t:'Past simple · negatives · I didn’t see the wall',rt:'Quá khứ đơn: câu phủ định (didn’t + động từ nguyên mẫu)',
 rule:'Câu phủ định ở quá khứ: <b>didn’t (did not) + động từ nguyên mẫu</b> (KHÔNG chia quá khứ nữa):<br>• {{I went to the sea, but I didn’t have fun.}}<br>• {{The beach was cold, so I didn’t stay for long.}}<br>• went → <b>didn’t go</b> · saw → <b>didn’t see</b> · ate → <b>didn’t eat</b> · gave → <b>didn’t give</b><br>⚠️ Sai: <s>I didn’t saw</s> → Đúng: <b>I didn’t see</b>.<br>Dùng <b>but</b> để nối việc đã làm và việc không làm: {{I went to China but I didn’t see the wall.}}',
 items:[
 {t:'mc',q:'I went to the zoo with my mum but Dad ___ with us.',pic:'b:giraffes',o:['didn’t go','didn’t went','don’t go','not go'],a:0,s:'I went to the zoo with my mum but Dad didn’t go with us.',m:['đã không đi (đúng)','sai: didn’t + went','hiện tại','thiếu trợ động từ']},
 {t:'mc',q:'We went to a pizza restaurant but I ___ a pizza.',pic:'b:pizza',o:['didn’t have','didn’t had','haven’t','not had'],a:0,s:'We went to a pizza restaurant but I didn’t have a pizza.',m:['đã không ăn (đúng)','sai: didn’t + had','hiện tại hoàn thành','sai']},
 {t:'mc',q:'We went to the beach but we ___ go swimming.',o:['didn’t','not','don’t','wasn’t'],a:0,s:'We went to the beach but we didn’t go swimming.',m:['đã không','thiếu trợ động từ','hiện tại','sai (was + go)']},
 {t:'mc',q:'We rode an elephant in the zoo but we ___ ride a horse.',o:['didn’t','don’t','weren’t','not'],a:0,s:'We rode an elephant in the zoo but we didn’t ride a horse.',m:['đã không','hiện tại','sai','thiếu trợ động từ']},
 {t:'mc',q:'I saw Bill at the birthday party but I ___ see Harry.',o:['didn’t','doesn’t','wasn’t','not'],a:0,s:'I saw Bill at the birthday party but I didn’t see Harry.',m:['đã không','hiện tại ngôi 3','sai','thiếu trợ động từ']},
 {t:'mc',q:'They gave the horse an apple but they ___ him any sweets.',o:['didn’t give','not gave','didn’t gave','don’t gave'],a:0,s:'They gave the horse an apple but they didn’t give him any sweets.',m:['đã không cho (đúng)','sai','sai: didn’t + gave','sai']},
 {t:'mc',q:'She said a lot but she ___ say her name.',o:['didn’t','isn’t','not','doesn’t'],a:0,s:'She said a lot but she didn’t say her name.',m:['đã không','sai','thiếu trợ động từ','hiện tại']},
 {t:'mc',q:'He ate all the chocolates but he ___ the ice cream.',o:['didn’t eat','not ate','didn’t ate','doesn’t ate'],a:0,s:'He ate all the chocolates but he didn’t eat the ice cream.',m:['đã không ăn (đúng)','sai','sai: didn’t + ate','sai']},
 {t:'mc',q:'I went to China but I didn’t see the ___.',pic:'b:greatwall',o:['wall','Sphinx','sun','Amazon'],a:0,s:'I went to China but I didn’t see the wall.',m:['bức tường (Vạn Lý Trường Thành)','tượng Nhân sư','mặt trời','sông Amazon']},
 {t:'tf',q:'“I didn’t saw the Sphinx.” là câu đúng.',a:false,fix:'I didn’t see the Sphinx.'},
 {t:'tf',q:'“We didn’t stay for long.” là câu đúng.',a:true},
 {t:'type',q:'Jack watched TV but he ___ (not feel) scared.',ans:['didn’t feel','did not feel'],s:'Jack watched TV but he didn’t feel scared.'},
 {t:'type',q:'Ruby saw lots of elephants but she ___ (not see) any lions.',ans:['didn’t see','did not see'],s:'Ruby saw lots of elephants but she didn’t see any lions.'},
 {t:'type',q:'Charlie played football in the park but he ___ (not play) volleyball.',ans:['didn’t play','did not play'],s:'Charlie played football in the park but he didn’t play volleyball.'},
 {t:'type',q:'Ella ate lots of oranges but she ___ (not eat) any bananas.',ans:['didn’t eat','did not eat'],s:'Ella ate lots of oranges but she didn’t eat any bananas.'},
 {t:'type',q:'Grace went to Spain but she ___ (not go) to Australia.',ans:['didn’t go','did not go'],s:'Grace went to Spain but she didn’t go to Australia.'},
 {t:'sort',bins:['went','didn’t go'],items:[['I went to Egypt.',0],['I didn’t see the Sphinx.',1],['We ate a hot dog.',0],['She didn’t have a pizza.',1],['They saw the penguins.',0],['Dad didn’t go with us.',1]]},
 {t:'order',s:'I went to the sea but I didn’t have fun.',pic:'b:holiday',vi:'Tớ đã đi biển nhưng tớ không vui.'},
 {t:'order',s:'The beach was cold so I didn’t stay for long.',vi:'Bãi biển lạnh nên tớ không ở lâu.'},
 {t:'order',s:'We went on holiday but we didn’t eat ice cream.',vi:'Chúng tớ đi nghỉ nhưng không ăn kem.'}
 ]},
{id:'g2',tab:'Did you …?',t:'Past simple · questions · Did you go …? · Where did you …?',rt:'Quá khứ đơn: câu hỏi và câu trả lời',
 rule:'Câu hỏi Có/Không: <b>Did + chủ ngữ + động từ nguyên mẫu …?</b> → <b>Yes, I did. / No, I didn’t.</b><br>{{Did you go to Spain, Greg?}} {{Yes, I did.}} {{Did you go by plane, Greg?}} {{No, I didn’t.}}<br>Câu hỏi có từ để hỏi: <b>Wh- + did + chủ ngữ + V?</b><br>{{When did you get home, Greg?}} {{Yesterday.}} {{Where did you stay?}} {{How long did you stay there?}} {{Who did you go with?}}<br>⚠️ Sai: <s>Did you went?</s> → Đúng: <b>Did you go?</b>',
 items:[
 {t:'mc',q:'___ you go to Spain, Greg? – Yes, I did.',o:['Did','Do','Were','Was'],a:0,s:'Did you go to Spain, Greg?',m:['(quá khứ, đúng)','hiện tại','sai (were + go)','sai']},
 {t:'mc',q:'Did you go by plane? – ___',o:['No, I didn’t.','No, I don’t.','No, I wasn’t.','No, I not.'],a:0,s:'No, I didn’t.',m:['Không (đúng)','hiện tại','sai','sai']},
 {t:'mc',q:'When did you ___ home, Greg? – Yesterday.',o:['get','got','getting','gets'],a:0,s:'When did you get home, Greg?',m:['nguyên mẫu (đúng)','sai: did + got','sai','sai']},
 {t:'mc',q:'How long did you stay there? – ___',o:['For a week.','In a hotel.','Mum and Dad.','Yes, I did.'],a:0,s:'For a week.',m:['Một tuần.','Ở khách sạn.','Bố mẹ.','Có.']},
 {t:'mc',q:'Where did you stay? – ___',o:['In a hotel near Central Park.','For a week.','By plane.','No, I didn’t.'],a:0,s:'In a hotel near Central Park.',m:['Ở khách sạn gần Công viên Trung tâm.','Một tuần.','Bằng máy bay.','Không.']},
 {t:'mc',q:'Who did you go with? – ___',o:['Mum and Dad and Bobby.','Last summer.','For a week.','In New York.'],a:0,s:'Mum and Dad and Bobby.',m:['Bố mẹ và Bobby.','Hè năm ngoái.','Một tuần.','Ở New York.']},
 {t:'mc',q:'Did you send me a postcard? – ___',o:['Sorry! I forgot.','Yes, I do.','For a week.','It was great.'],a:0,s:'Sorry! I forgot.',m:['Xin lỗi! Tớ quên mất.','Có (hiện tại – sai)','Một tuần.','Tuyệt lắm.']},
 {t:'mc',q:'Did they eat lots of pizza? 😃 – ___',o:['Yes, they did.','Yes, they ate.','Yes, they do.','Yes, they were.'],a:0,s:'Yes, they did.',m:['Có (đúng)','sai','hiện tại','sai']},
 {t:'mc',q:'Did she buy lots of postcards? 😣 – ___',o:['No, she didn’t.','No, she doesn’t.','No, she wasn’t.','No, she didn’t buy.'],a:0,s:'No, she didn’t.',m:['Không (đúng)','hiện tại','sai','thừa động từ']},
 {t:'tf',q:'“Did you went to the zoo?” là câu đúng.',a:false,fix:'Did you go to the zoo?'},
 {t:'tf',q:'“Did he see the pyramids? – No, he didn’t.” là đúng.',a:true},
 {t:'type',q:'Did you do a lot of shopping in London? 😃 → Yes, I ___.',ans:['did'],s:'Yes, I did.'},
 {t:'type',q:'Did he see the pyramids? 😣 → No, he ___.',ans:['didn’t','did not'],s:'No, he didn’t.'},
 {t:'type',q:'Did you go to the zoo? 😣 → No, I ___.',ans:['didn’t','did not'],s:'No, I didn’t.'},
 {t:'type',q:'Where ___ you go in the holidays?',ans:['did'],s:'Where did you go in the holidays?'},
 {t:'order',s:'Where did you go in the holidays?',vi:'Bạn đã đi đâu vào kỳ nghỉ?'},
 {t:'order',s:'Did you have fun there?',vi:'Bạn chơi ở đó có vui không?'},
 {t:'order',s:'How long did you stay in Mexico?',vi:'Bạn ở Mê-hi-cô bao lâu?'},
 {t:'order',s:'Did you buy me a present?',vi:'Bạn có mua quà cho tớ không?'},
 {t:'order',s:'Who did you see there?',pic:'b:friends',vi:'Bạn đã gặp ai ở đó?'}
 ]},
{id:'g3',tab:'Countries & wonders',t:'Countries · wonders · at the ticket office',rt:'Các nước, kỳ quan và mua vé',
 rule:'Tên nước luôn viết <b>HOA</b> chữ cái đầu: Egypt, Argentina, India, Australia, Mexico, Brazil, Chile, Spain, China, Turkey.<br>{{I went to Egypt.}} {{The Taj Mahal is in India.}} {{The Great Wall is in China.}}<br>Ở quầy vé: {{Two tickets for the park, please.}} {{That’s four pounds.}} {{Here you are.}} {{Thank you. Your tickets and your change.}} {{Enjoy the model village.}}',
 items:[
 {t:'mc',q:'The Taj Mahal is in ___.',pic:'b:taj',o:['India','China','Egypt','Brazil'],a:0,s:'The Taj Mahal is in India.',m:['Ấn Độ','Trung Quốc','Ai Cập','Bra-xin']},
 {t:'mc',q:'The Great Wall is in ___.',pic:'b:wall',o:['China','India','Spain','Mexico'],a:0,s:'The Great Wall is in China.',m:['Trung Quốc','Ấn Độ','Tây Ban Nha','Mê-hi-cô']},
 {t:'mc',q:'The Sphinx and the pyramids are in ___.',pic:'b:sphinx',o:['Egypt','Turkey','Chile','Argentina'],a:0,s:'The Sphinx and the pyramids are in Egypt.',m:['Ai Cập','Thổ Nhĩ Kỳ','Chi-lê','Ác-hen-ti-na']},
 {t:'mc',q:'The opera house in Sydney is in ___.',pic:'b:fr3',o:['Australia','Brazil','Spain','China'],a:0,s:'The opera house in Sydney is in Australia.',m:['Úc','Bra-xin','Tây Ban Nha','Trung Quốc']},
 {t:'mc',q:'Ben loves football, so he wants to go to ___ first.',pic:'b:brazil',o:['Brazil','India','Egypt','Turkey'],a:0,s:'Ben loves football, so he wants to go to Brazil first.',m:['Bra-xin','Ấn Độ','Ai Cập','Thổ Nhĩ Kỳ']},
 {t:'mc',q:'Ben: Two ___ for the park, please.',o:['tickets','changes','countries','wonders'],a:0,s:'Two tickets for the park, please.',m:['vé','tiền thối','đất nước','kỳ quan']},
 {t:'mc',q:'Assistant: Thank you. Your tickets and your ___.',o:['change','country','wonder','flag'],a:0,s:'Your tickets and your change.',m:['tiền thối lại','đất nước','kỳ quan','lá cờ']},
 {t:'mc',q:'Lucy: Which country do you want to ___ first?',o:['visit','enjoy','choose','are'],a:0,s:'Which country do you want to visit first?',m:['thăm','tận hưởng','chọn','là']},
 {t:'mc',q:'Ben: I don’t know. It’s so difficult to ___.',o:['choose','visit','change','tickets'],a:0,s:'It’s so difficult to choose.',m:['chọn','thăm','đổi','vé']},
 {t:'tf',q:'The flag of Brazil is green, yellow and blue.',pic:'b:brazil',a:true},
 {t:'tf',q:'The flag of Turkey is green and white.',pic:'b:turkey',a:false,fix:'The flag of Turkey is red and white.'},
 {t:'type',q:'Write the country: Aust + ralia = ___',pic:'b:australia',ans:['Australia'],s:'Australia'},
 {t:'type',q:'Write the country: Mex + ico = ___',pic:'b:mexico',ans:['Mexico'],s:'Mexico'},
 {t:'type',q:'Write the country: Argen + tina = ___',pic:'b:argentina',ans:['Argentina'],s:'Argentina'},
 {t:'sort',bins:['natural wonder','man-made wonder'],items:[['Victoria Falls',0,'b:vfalls'],['the Great Wall',1,'b:wall'],['Mount Everest',0,'b:everest'],['the Taj Mahal',1,'b:taj'],['the Great Barrier Reef',0,'b:reef'],['the Great Pyramid',1,'b:pyramid']]},
 {t:'order',s:'Which country do you want to visit first?',vi:'Bạn muốn thăm nước nào trước?'},
 {t:'order',s:'Two tickets for the park please.',vi:'Cho tôi hai vé vào công viên.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Model village',t:'Travel the world in a day',src:'Student’s Book tr.94 · Track 098',audio:'sb098',pic:'b:world',
 how:'Nghe và trả lời câu hỏi. Từ vựng các nước (Track 097) ở nút thứ hai.',audio2:'sb097',a2label:'🔤 Từ vựng · Track 097',
 script:'Lucy: ‘Stay at home but travel far’ – I’m sure this is the right place.\nBen: Yes, Lucy. The model of the world in the park. Good thinking.\nAssistant: Next.\nBen: Two tickets for the park, please.\nAssistant: That’s four pounds.\nLucy: Here you are. Five pounds.\nAssistant: Thank you. Your tickets and your change. Enjoy the model village.\nBen: Thanks.\nLucy: Come on, Ben. Which country do you want to visit first?\nBen: I don’t know. It’s so difficult to choose. Look. I’d like to go to all these countries: Mexico, Egypt, Argentina, Chile, Turkey, Brazil, Spain. Ah, I know what! I love football, so let’s go to Brazil first. Race you!\nLucy: What colour is the flag?\nBen: It’s green, yellow and blue.\nLucy: Oh yes! The first person there is the winner.\n\n(Track 097) Egypt, Argentina, India, Australia, Mexico, Brazil, Chile, Spain, China, Turkey',
 ex:[
 {type:'mc',t:'Listen and answer (Student’s Book tr.94).',items:[
  {q:'Who had the idea to go to the park?',o:['Lucy','Ben','The assistant','Mr Williams'],a:0,m:['Lucy','Ben','Người bán vé','Thầy Williams']},
  {q:'How much is one ticket?',o:['two pounds','four pounds','five pounds','one pound'],a:0,m:['2 bảng','4 bảng (giá 2 vé)','5 bảng (tiền Lucy đưa)','1 bảng']},
  {q:'How much change does Lucy get?',o:['one pound','two pounds','four pounds','five pounds'],a:0,m:['1 bảng','2 bảng','4 bảng','5 bảng']},
  {q:'Where does Ben want to go first and why?',pic:'b:brazil',o:['Brazil, because he loves football.','Egypt, because he loves pyramids.','Spain, because it’s sunny.','China, because he loves the Great Wall.'],a:0,m:['Bra-xin, vì cậu mê bóng đá.','Ai Cập, vì thích kim tự tháp.','Tây Ban Nha, vì trời nắng.','Trung Quốc, vì thích Vạn Lý Trường Thành.']}
 ]},
 {type:'bank',t:'Read and write the words from the box (Workbook tr.94).',bank:['tickets','are','change','Enjoy','country','visit','choose'],items:[
  {q:'Ben: Two (1) ___ for the park, please.',a:['tickets'],ex:1},{q:'Lucy: Here you (2) ___. £5.',a:['are']},
  {q:'Assistant: Thank you. Your tickets and your (3) ___.',a:['change']},{q:'(4) ___ the model village.',a:['Enjoy','enjoy']},
  {q:'Lucy: Come on, Ben. Which (5) ___ …',a:['country']},{q:'… do you want to (6) ___ first?',a:['visit']},{q:'Ben: I don’t know. It’s so difficult to (7) ___.',a:['choose']}]},
 {type:'pick',t:'Match the countries with the flags (Workbook tr.94).',opts:['Egypt','Argentina','India','Australia','Mexico','Brazil','Chile','Spain','China','Turkey'],items:[
  {q:'a',img:'b:egypt',a:0},{q:'b',img:'b:chile',a:6},{q:'c',img:'b:mexico',a:4},{q:'d',img:'b:china',a:8},{q:'e',img:'b:spain',a:7},
  {q:'f',img:'b:argentina',a:1},{q:'g',img:'b:india',a:2},{q:'h',img:'b:australia',a:3,ex:1},{q:'i',img:'b:turkey',a:9},{q:'j',img:'b:brazil',a:5}]}
 ]},
{id:'l2',tab:'Sara’s holiday',t:'Listen and tick the pictures · San Francisco',src:'Student’s Book tr.95 · Track 099',audio:'sb099',pic:'b:bridge',
 how:'Nghe Sara kể về kỳ nghỉ ở San Francisco. Chọn tranh đúng (a hoặc b). Bài “Watch, listen and say” (Track 100) ở nút thứ hai.',audio2:'sb100',a2label:'🗣️ Language focus · Track 100',
 script:'Sara: In the holidays, I went to San Francisco. What a great city! There are so many things to see and do. My favourite place was the zoo. I went to the zoo with my mum but Dad didn’t go with us. He went to the famous bridge. My favourite animals in the zoo were the penguins. They were so funny. We didn’t see the lions. They didn’t want to come out of their house. At the zoo I had a fantastic lunch. We went to a pizza restaurant but I didn’t have a pizza. I had a hotdog.\n\n(Track 100)\nI went to the sea, but I didn’t have fun.\nThe beach was cold, so I didn’t stay for long.',
 ex:[
 {type:'pick',t:'Listen and tick ✔ the pictures (Student’s Book tr.95).',opts:['a','b'],items:[
  {q:'Sara went … (a giraffes / zoo · b the bridge)',img:'b:giraffes',a:0},{q:'She saw … (a lions · b penguins)',img:'b:penguins',a:1},{q:'She ate … (a a pizza · b a hotdog)',img:'b:hotdog',a:1}]},
 {type:'gap',t:'Where do the words go? Say the sentences (Student’s Book tr.95).',items:[
  {q:'I went to the zoo with my mum but dad ___ go with us. (didn’t)',a:['didn’t','did not']},
  {q:'We went to a pizza restaurant but I ___ have a pizza. (didn’t)',a:['didn’t','did not']},
  {q:'We ___ see the lions. They didn’t want to come out of their house.',a:['didn’t','did not']},
  {q:'I went to the sea, but I didn’t ___ fun.',a:['have']},{q:'The beach was cold, so I didn’t ___ for long.',a:['stay']}]}
 ]},
{id:'l3',tab:'Song',t:'Song · All the wonders in the world',src:'Student’s Book tr.96 · Track 101 (karaoke: Track 102)',audio:'sb101',audio2:'sb102',a2label:'🎤 Karaoke (Track 102)',pic:'b:song',
 how:'Nghe và nối mỗi nước (1–5) với bức ảnh kỳ quan (a–e) mà cậu bé KHÔNG nhìn thấy. Rồi hát theo bản karaoke!',
 script:'All the wonders in the world\nI didn’t see a single one.\nAll the wonders in the world\nI was having too much fun.\n\nI went to China\nBut I didn’t see the wall.\nIn India\nI didn’t see the Taj Mahal.\nAll the wonders in the world …\n\nI went to Egypt\nBut I didn’t see the Sphinx.\nI went to Spain\nBut I didn’t see a lynx.\nAll the wonders in the world …\n\nI went to Australia\nBut I didn’t see the sun.\nAnd in Brazil\nI didn’t see the Amazon.\nAll the wonders in the world …',
 ex:[
 {type:'pick',t:'Listen and match the countries with the pictures (Student’s Book tr.96).',opts:['a The Sphinx','b The Amazon','c A lynx','d The Great Wall','e The Taj Mahal'],items:[
  {q:'China',img:'b:china',a:3},{q:'India',img:'b:india',a:4},{q:'Egypt',img:'b:egypt',a:0},{q:'Spain',img:'b:spain',a:2},{q:'Brazil',img:'b:brazil',a:1}]},
 {type:'mc',t:'Remember the song. Circle the correct words (Workbook tr.96).',pic:'b:w96a',items:[
  {q:'I went to ___ but I didn’t see the wall.',o:['China','India'],a:0,m:['Trung Quốc','Ấn Độ'],keep:1},
  {q:'In India I didn’t see the ___.',o:['sun','Taj Mahal'],a:1,m:['mặt trời','đền Taj Mahal'],keep:1},
  {q:'I went to Egypt but I didn’t see the ___.',o:['lynx','Sphinx'],a:1,m:['linh miêu','tượng Nhân sư'],keep:1},
  {q:'I went to ___ but I didn’t see the sun.',o:['Australia','Brazil'],a:0,m:['Úc','Bra-xin'],keep:1},
  {q:'In Brazil I didn’t see the ___.',o:['wall','Amazon'],a:1,m:['bức tường','sông Amazon'],keep:1}
 ]}
 ]},
{id:'l4',tab:'New York',t:'Match the questions with the answers · Molly’s holiday',src:'Student’s Book tr.97 · Track 103',audio:'sb103',pic:'b:friends',
 how:'Nối câu hỏi với câu trả lời, rồi nghe để kiểm tra. Bài “Watch, listen and say” (Track 104) ở nút thứ hai.',audio2:'sb104',a2label:'🗣️ Language focus · Track 104',
 script:'Janice: Did you have fun in New York?\nMolly: Yes, I did. It was great.\nJanice: Who did you go with?\nMolly: Mum and Dad and Bobby.\nJanice: How long did you stay there?\nMolly: For a week.\nJanice: Where did you stay?\nMolly: In a hotel near Central Park.\nJanice: Did you go to the Guggenheim Museum?\nMolly: No, I didn’t. We didn’t have time.\nJanice: Did you send me a postcard?\nMolly: Sorry. I forgot.\nJanice: But you sent Dana one. Thanks a lot!\n\n(Track 104)\nDid you go to Spain, Greg? – Yes, I did.\nDid you go by plane, Greg? – No, I didn’t.\nWhen did you get home, Greg? – Yesterday.',
 ex:[
 {type:'match',t:'Match the questions with the answers. Then listen and check (Student’s Book tr.97).',left:['Did you have fun in New York?','Who did you go with?','How long did you stay there?','Where did you stay?','Did you go to the Guggenheim Museum?','Did you send me a postcard?'],
  right:['No, I didn’t. We didn’t have time.','For a week.','Yes, I did. It was great.','Sorry! I forgot.','Mum and Dad and Bobby.','In a hotel near Central Park.'],key:[2,4,1,5,0,3]},
 {type:'tf',t:'Listen again. True or false?',items:[
  {q:'Molly went to New York for a week.',a:true},{q:'She stayed with her grandma.',a:false,fix:'She stayed in a hotel near Central Park.'},
  {q:'She went to the Guggenheim Museum.',a:false,fix:'No, she didn’t. They didn’t have time.'},{q:'She sent Dana a postcard.',a:true}]}
 ]},
{id:'l5',tab:'Dialogues',t:'Don’t drop it! · Where can it be?',src:'Workbook tr.99 · Track 032',audio:'wb032',pic:'b:w99a',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Jenny: Be careful. That’s Mum’s favourite vase.\n  Ben: I know. I am being careful.\n  Jenny: OK, but don’t drop it.\n  Ben: OK. Now can you just get out of my …\n  Jenny: Oh dear!\n2 Connor: What are you looking for, Izzie?\n  Izzie: My pen. I had it a minute ago. Now it’s gone.\n  Connor: That’s strange.\n  Izzie: I know. Where can it be?\n  Connor: Why don’t you look behind your ear, Izzie?',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.99).',items:[
  {q:'Jenny: OK, but ___ ___ ___.',a:[['don’t','do not'],['drop'],['it']]},
  {q:'Izzie: I know. ___ ___ ___ ___?',a:[['Where'],['can'],['it'],['be']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'What is Ben carrying?',pic:'b:w99a',o:['Mum’s favourite vase','a box of books','a big pen','a football'],a:0,m:['chiếc bình yêu thích của mẹ','một thùng sách','một cây bút to','quả bóng']},
  {q:'Where is Izzie’s pen?',pic:'b:w99b',o:['behind her ear','under the table','in her bag','on the floor'],a:0,m:['sau tai cô bé','dưới bàn','trong cặp','trên sàn']}
 ]}
 ]},
{id:'l6',tab:'Photos from Egypt',t:'Movers Listening Part 1 · Listen and draw lines',src:'Student’s Book tr.100 · Track 107',audio:'sb107',pic:'b:egyptkids',
 how:'Kiểu đề <b>Movers Listening Part 1</b>: nhìn tranh, nghe và nối tên với đúng bạn trong tranh. (Có 1 tên thừa trong sách: Daisy, Mary, Vicky, Fred, Peter, Paul, Jack.)',
 script:'Man: Can I see your photo?\nGirl: Yes, it’s me and my friends in Egypt.\nMan: When did you go there?\nGirl: Last summer, it was a school trip.\nMan: So, who are all these people? Are they your friends?\nGirl: Yes, this one here is Daisy.\nMan: The girl with the book?\nGirl: Yes, she’s my best friend. And the boy here, riding the camel. That’s Jack. He’s Daisy’s brother.\nMan: And who is this boy, the one with the ice-cream?\nGirl: Let me see. That’s Fred. Fred’s eating the ice-cream.\nMan: And what about this girl. She’s looking at something.\nGirl: That’s Vicky. She’s reading a map.\nMan: I see. Of course, it’s a map.\nGirl: And then there’s Paul. He’s buying a statue. He loves shopping. He spent lots of money in Egypt.\nMan: And what about this boy with the camera?\nGirl: That’s Peter.\nMan: And finally, this girl here.\nGirl: That’s Mary. She’s drinking some water.\nMan: So did you have a good time?\nGirl: Good? It was fantastic! Would you like to see some more photos?\nMan: I’d love to.',
 ex:[
 {type:'pick',t:'Listen and draw lines (Student’s Book tr.100). Who is it?',opts:['Daisy','Jack','Fred','Vicky','Paul','Peter','Mary'],items:[
  {q:'the girl with the book',a:0,ex:1},{q:'the boy riding the camel',a:1},{q:'the boy eating an ice-cream',a:2},{q:'the girl reading a map',a:3},
  {q:'the boy buying a statue',a:4},{q:'the boy with the camera',a:5},{q:'the girl drinking some water',a:6}]},
 {type:'tf',t:'Listen again. True or false?',items:[
  {q:'The children went to Egypt last summer.',a:true},{q:'It was a family holiday.',a:false,fix:'It was a school trip.'},
  {q:'Jack is Daisy’s brother.',a:true},{q:'Paul didn’t spend any money in Egypt.',a:false,fix:'He spent lots of money in Egypt.'}]}
 ]},
{id:'l7',tab:'The Time Machine',t:'Movers style · Listen and write · Lily’s trip',src:'Workbook tr.101 · Track 034',audio:'wb034',pic:'b:tmach',
 how:'Kiểu đề <b>Movers Listening Part 2</b>: nghe Lily kể chuyến đi bằng cỗ máy thời gian và viết 1 từ / số.',
 script:'Thomas: Lily, I am so happy that you’re back. Where did you go?\nLily: First I went back many thousands of years to a beach.\nThomas: Do you know where it was?\nLily: I’m not sure, but I think it was in South Africa.\nThomas: What did you do next?\nLily: Well, I didn’t take any food with me, so I was very hungry. I showed the people that I was hungry.\nThomas: Did they give you some food?\nLily: Yes, some fish.\nThomas: Did they cook the fish?\nLily: No, they didn’t. There was no fire.\nThomas: And you ate it?\nLily: Yes, I did.\nThomas: Did you have stomach-ache later?\nLily: No. The fish was very good. And the beach was very clean. No bottles, no cans, no plastic.\nThomas: How long did you stay there?\nLily: Only for one or two hours.\nThomas: And where did you go then?\nLily: I’m tired, Thomas. Can I tell you later?\nThomas: Yes, of course.',
 ex:[
 {type:'gap',t:'Listen and write. There is one example (Workbook tr.101).',items:[
  {q:'Lily went to: South ___',a:['Africa'],ex:1},{q:'She showed the people she was: ___',a:['hungry']},{q:'Food she ate: ___',a:['fish','some fish']},
  {q:'The beach was very: ___',a:['clean']},{q:'She stayed for one or two: ___',a:['hours']}]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'Did the people cook the fish?',o:['No, they didn’t. There was no fire.','Yes, they did.','Yes, on a big fire.','No, Lily cooked it.'],a:0,m:['Không. Không có lửa.','Có.','Có, trên đống lửa to.','Không, Lily nấu.']}
 ]}
 ]},
{id:'l8',tab:'Natural wonders',t:'Think and learn · Wonders of the world',src:'Student’s Book tr.102 · Track 108',audio:'sb108',pic:'b:mapw',
 how:'Nghe và chỉ vào 7 kỳ quan thiên nhiên. Chọn số đúng cho mỗi bức ảnh.',
 script:'What are some of the natural wonders of the world?\nThere are seven continents on Earth: North America, South America, Africa, Europe, Asia, Australasia and Antarctica. And there are natural wonders on every continent.\nIn Asia, there’s the world’s tallest mountain – Mount Everest. Mount Everest is in the Himalayan mountain range.\nIn Africa, there’s one of the most beautiful waterfalls – Victoria Falls. Victoria Falls is 100 metres high.\nIn Australasia, you can see the Great Barrier Reef. This amazing reef is 2,600 kilometres long.\nIn North America, there’s the incredible Grand Canyon. The Colorado River is at the bottom of the canyon.\nIn South America, there are lots of natural wonders. In Brazil, there’s the beautiful harbour of Rio de Janeiro. Six million people live in the city of Rio. And in Mexico there’s the Paricutin Volcano. This volcano is quite new. It appeared in 1943.\nIn some parts of Europe, you can see strange and amazing lights in the sky at night. These are called the Northern Lights. You can also see strange lights on other continents, including Antarctica. In Antarctica, these lights are called the Southern Lights.\nThere are natural wonders all over the world. Let’s find out more!\n\n(Track 108) 1 Northern Lights · 2 Grand Canyon · 3 Paricutin Volcano · 4 Harbour of Rio de Janeiro · 5 Victoria Falls · 6 Great Barrier Reef · 7 Mount Everest',
 ex:[
 {type:'pick',t:'Listen and point (Student’s Book tr.102).',opts:['Northern Lights','Grand Canyon','Paricutin Volcano','Harbour of Rio de Janeiro','Victoria Falls','Great Barrier Reef','Mount Everest'],items:[
  {q:'1',img:'b:nlights',a:0},{q:'2',img:'b:gcanyon',a:1},{q:'3',img:'b:volcano',a:2},{q:'4',img:'b:rio',a:3},{q:'5',img:'b:vfalls',a:4},{q:'6',img:'b:reef',a:5},{q:'7',img:'b:everest',a:6}]},
 {type:'gap',t:'Listen again and write the numbers.',items:[
  {q:'Victoria Falls is ___ metres high.',a:['100','one hundred']},{q:'The Great Barrier Reef is ___ kilometres long.',a:['2,600','2600']},
  {q:'___ million people live in the city of Rio.',a:['Six','6','six']},{q:'The Paricutin Volcano appeared in ___.',a:['1943']},{q:'There are ___ continents on Earth.',a:['seven','7']}]}
 ]},
{id:'l9',tab:'Man-made wonders',t:'Match the facts with the man-made wonders',src:'Student’s Book tr.103 · Track 109',audio:'sb109',pic:'b:pyramid',
 how:'Nghe và nối mỗi thông tin với kỳ quan do con người xây dựng: a Kim tự tháp Giza · b Vạn Lý Trường Thành · c Taj Mahal.',
 script:'There are also wonders of the world made by people. We can call them ‘man-made’ wonders. Here are some of them.\nThe Great Pyramid of Giza in Egypt. Did you know …\nIt has more than 2.3 million stones.\nIt was built in 20 years.\nThe Great Wall of China. Did you know …\nIt’s the longest wall in the world.\nMany people think you can see it from the moon, but that’s not true.\nThe Taj Mahal in India. Did you know …\nIt’s 170m tall.\nThe Emperor Shah Jahan built it to remember his wife.',
 ex:[
 {type:'pick',t:'Match the facts with the man-made wonders. Listen and check (Student’s Book tr.103).',opts:['a The Great Pyramid','b The Great Wall','c The Taj Mahal'],items:[
  {q:'There are more than 2.3 million stones in it.',img:'b:pyramid',a:0},{q:'The Emperor Shah Jahan built it to remember his wife.',img:'b:taj',a:2},
  {q:'Many people think you can see it from the moon but that’s not true.',img:'b:wall',a:1},{q:'It’s 170 metres tall.',a:2},{q:'They built it in 20 years.',a:0},{q:'It’s the longest wall in the world.',a:1}]},
 {type:'mc',t:'Know your wonders! Do the quiz (Workbook tr.103).',items:[
  {q:'The Great Pyramid is in …',pic:'b:pyramid',o:['Cairo','Giza','Khufu'],a:1,m:['Cairo (thủ đô)','Giza','Khufu (tên vua)']},
  {q:'The pyramid was the tallest building until … After that, Lincoln Cathedral in England was the tallest in 1311.',o:['1310','1312','755'],a:0,m:['năm 1310','năm 1312','năm 755']},
  {q:'The longest wall in the world is called the …',o:['Grand Canyon','Great Wall','Grand Wall'],a:1,m:['Hẻm núi lớn','Vạn Lý Trường Thành','(không có)']},
  {q:'The wall has more than … stones.',o:['2.3 billion','2,300','2.3 million'],a:2,m:['2,3 tỉ','2.300','2,3 triệu'],why:'Theo sách: kim tự tháp có hơn 2,3 triệu viên đá.'},
  {q:'The Taj Mahal was built to remember …',pic:'b:taj',o:['a wife','a daughter','Shah Jahan'],a:0,m:['một người vợ','một người con gái','vua Shah Jahan']},
  {q:'The palace is in …',o:['Australia','Argentina','India'],a:2,m:['Úc','Ác-hen-ti-na','Ấn Độ']}
 ]}
 ]},
{id:'l10',tab:'Phonics y',t:'Phonics · the letter y · /iː/ /ɪ/ /aɪ/ /j/',src:'Student’s Book tr.99 · Track 106 · Workbook tr.99 · Track 033',audio:'sb106',audio2:'wb033',a2label:'🔤 Workbook · Track 033',pic:'b:phon',
 how:'Nghe và nói: <i>Silly Milly made a pyramid of jelly at the gym.</i> Chữ <b>y</b> có 4 cách đọc. Xếp từ vào đúng cột.',
 script:'/iː/ /iː/ /iː/\n/ɪ/ /ɪ/ /ɪ/\nSilly Milly made a pyramid of jelly at the gym.\nSilly Milly made a pyramid of jelly at the gym!\n\n(Workbook Track 033)\nit: pyramid, Egypt\nvery: Turkey, happy\nfive: buy, dry\nyellow: yuck, young',
 ex:[
 {type:'sort',t:'Look and write the words (Workbook tr.99).',bins:['it /ɪ/','very /i/','five /aɪ/','yellow /j/'],items:[['pyramid',0],['Egypt',0],['Turkey',1],['happy',1],['buy',2],['dry',2],['yuck',3],['young',3]]},
 {type:'gap',t:'Listen and say. Complete.',items:[
  {q:'Silly Milly made a ___ of jelly at the gym.',a:['pyramid']},{q:'Silly ___ made a pyramid of ___ at the ___.',a:[['Milly'],['jelly'],['gym']]}]},
 {type:'mc',t:'Find who says … (Student’s Book tr.99).',items:[
  {q:'“It’s the opera house in Sydney, in Australia.”',pic:'b:fr3',o:['Lucy','Ben','Mr Williams','Horax'],a:0,m:['Lucy','Ben','Thầy Williams','Horax']}]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: The final letters',t:'The Explorers · The final letters',src:'Student’s Book tr.98–99 · Track 105',audio:'sb105',
 how:'Nghe và đọc truyện. Ben và Lucy đang làm gì khi Horax lấy cuốn sách?',
 comic:[['fr1','Lucy: What a great football stadium!|Ben: Yes, I’d love to go to Rio de Janeiro!|Lucy: Where next?|Ben: You choose.'],
  ['fr2','Ben: The Great Wall of China. It’s amazing!|Lucy: Yes, it is. But where are these letters? Have you got any idea, Ben?|Ben: Not yet, but let’s keep looking.'],
  ['fr3','Ben: What’s this?|Lucy: It’s the opera house in Sydney, in Australia.'],
  ['fr4','Ben: Hey, look. It’s Mr Williams.|Mr Williams: Hi, kids. What are you doing here?|Lucy: Hello! We’re learning about the world.|Mr Williams: Well, have a good day.'],
  ['fr5','Lucy: The pyramids and the Sphinx. Cool!|Ben: But still no letters. Where can they be?'],
  ['fr6','Ben: I’m hungry. I didn’t have a very big breakfast this morning.|Lucy: I’m glad we made these sandwiches.'],
  ['fr7','Lucy: The book! It isn’t here!|Ben: What happened? Did you drop it?|Lucy: I’m not sure. What can we do?'],
  ['fr8','Ben: We have to go and look for the book.|Lucy: Maybe not! I can see the missing letters!|Ben: What? The I, I and A?|Lucy: No, the N and D!']],
 ex:[
 {type:'mc',t:'Answer the question (Student’s Book tr.98).',items:[
  {q:'What are Ben and Lucy doing when Horax takes the book?',pic:'b:fr6',o:['They’re eating sandwiches.','They’re playing football.','They’re talking to Mr Williams.','They’re buying tickets.'],a:0,m:['Đang ăn bánh mì kẹp.','Đang đá bóng.','Đang nói chuyện với thầy Williams.','Đang mua vé.']}]},
 {type:'pick',t:'Look, read and answer. In which picture do they visit …? (Student’s Book tr.99)',opts:['picture 1','picture 2','picture 3','picture 5','picture 8'],items:[
  {q:'India',img:'b:india',a:4},{q:'Australia',img:'b:australia',a:2},{q:'Brazil',img:'b:brazil',a:0},{q:'China',img:'b:china',a:1},{q:'Egypt',img:'b:egypt',a:3}]},
 {type:'order',t:'Read the story again. Put the lines in order (Workbook tr.98).',first:1,lines:['First Lucy and Ben look at a football stadium in Brazil.','Then they look at the Great Wall of China, but they can’t see the missing letters.','After that they look at the opera house in Sydney.','Then they see Mr Williams, the librarian.','Ben says that he is hungry.','They see that they haven’t got the book.','They want to look for their book.','Finally, Lucy finds the missing letters.']},
 {type:'tf',t:'True or false?',items:[
  {q:'Ben wants to go to Rio de Janeiro.',a:true},{q:'Mr Williams is their teacher.',a:false,fix:'Mr Williams is the librarian.'},
  {q:'Ben had a very big breakfast.',a:false,fix:'He didn’t have a very big breakfast.'},{q:'The missing letters are N and D.',a:true}]}
 ]},
{id:'rd2',tab:'The Great Pyramid',t:'Movers Reading · Read and choose the words',src:'Student’s Book tr.100',split:true,
 how:'Kiểu đề <b>Movers Reading Part</b>: đọc đoạn văn về Kim tự tháp Khufu và chọn từ đúng (a, b hoặc c).',
 text:'<img class="rimg r" src="img/pyramids.jpg" alt=""><p><b>The Great Pyramid of Khufu</b></p><p>The Great Pyramid of Khufu <b>(1)</b> ______ in Giza, near Cairo. The ancient Egyptians built <b>(2)</b> ______ 5,000 years ago. It is about 140 metres high. It was the <b>(3)</b> ______ building in the world for a very long time. In <b>(4)</b> ______ of the pyramid is the Sphinx. It has the body of a lion and the head <b>(5)</b> ______ a man.</p>',
 ex:[
 {type:'mc',t:'Read and write the words (Student’s Book tr.100).',items:[
  {q:'(1) The Great Pyramid of Khufu ___ in Giza.',o:['are','is','am'],a:1,m:['(số nhiều)','(số ít – đúng)','(chỉ dùng với I)'],keep:1},
  {q:'(2) The ancient Egyptians built ___ 5,000 years ago.',o:['it','them','him'],a:0,m:['nó (kim tự tháp)','chúng','anh ấy'],keep:1},
  {q:'(3) It was the ___ building in the world.',o:['tall','taller','tallest'],a:2,m:['cao','cao hơn','cao nhất (the + -est)'],keep:1},
  {q:'(4) In ___ of the pyramid is the Sphinx.',o:['behind','next','front'],a:2,m:['phía sau','bên cạnh','in front of = phía trước'],keep:1},
  {q:'(5) It has the body of a lion and the head ___ a man.',o:['by','on','of'],a:2,m:['bởi','trên','của'],keep:1}
 ]},
 {type:'tf',t:'Read again. True or false?',items:[
  {q:'The Great Pyramid is near Cairo.',a:true},{q:'It is about 40 metres high.',a:false,fix:'It is about 140 metres high.'},
  {q:'The Sphinx has the head of a lion.',a:false,fix:'It has the body of a lion and the head of a man.'}]}
 ]},
{id:'rd3',tab:'Megan’s travel blog',t:'Read Megan’s travel blog · Match each day with a photo',src:'Student’s Book tr.101',split:true,
 how:'Đọc nhật ký du lịch của Megan. Nối mỗi ngày với một bức ảnh, rồi sửa câu sai.',
 text:'<div class="row" style="gap:.3em;flex-wrap:wrap"><img class="rimg" src="img/eiffel.jpg" style="width:30%;float:none;margin:0"><img class="rimg" src="img/falls.jpg" style="width:30%;float:none;margin:0"><img class="rimg" src="img/safari.jpg" style="width:30%;float:none;margin:0"></div><p>(a · b · c)</p><p><b>Day 34</b> – Today we saw an amazing waterfall. It’s called the Iguazu falls. There was so much water! And it was really loud. We also visited three countries in one day. The Iguazu falls are in Brazil and Argentina (and close to Paraguay too!)</p><p><b>Day 78</b> – Paris is the most beautiful city in the world, and today I saw the Eiffel tower. I took loads of photos. We didn’t go up because we were very tired but we’re going to tomorrow. We already have our tickets.</p><p><b>Day 187</b> – This is our second day on safari. The animals are amazing. Yesterday we saw elephants, giraffes and lots of monkeys. Today we saw lions! They were beautiful. I was a little bit scared and I was happy when we got back to camp.</p><p style="font-family:cursive;color:#0b7285">Today we landed in Sydney, Australia. We were very tired but we were also very excited.</p>',
 ex:[
 {type:'pick',t:'Match each day with a photo (Student’s Book tr.101).',opts:['Day 34','Day 78','Day 187'],items:[
  {q:'a',img:'b:eiffel',a:1},{q:'b',img:'b:falls',a:0},{q:'c',img:'b:safari',a:2}]},
 {type:'gap',t:'Read again and correct the sentences (Student’s Book tr.101).',items:[
  {q:'The Iguazu falls are in Paraguay and Brazil. → The Iguazu falls are in ___ and Brazil.',a:['Argentina']},
  {q:'Megan has tickets to visit the Louvre museum in Paris. → Megan has tickets to visit the ___ ___.',a:[['Eiffel'],['tower','Tower']]},
  {q:'Megan thought the elephants were beautiful but scary. → Megan thought the ___ were beautiful but scary.',a:['lions']}]},
 {type:'mc',t:'Read and choose.',items:[
  {q:'Why didn’t Megan go up the Eiffel tower?',o:['Because they were very tired.','Because they didn’t have tickets.','Because it was raining.','Because it was closed.'],a:0,m:['Vì họ rất mệt.','Vì không có vé.','Vì trời mưa.','Vì tháp đóng cửa.']},
  {q:'How many countries did Megan visit on Day 34?',o:['three','two','one','four'],a:0,m:['ba','hai','một','bốn']}
 ]}
 ]},
{id:'rd4',tab:'Wonders of the world',t:'Think and learn · Natural wonders on every continent',src:'Student’s Book tr.102 · Workbook tr.102',split:true,
 how:'Đọc thông tin về kỳ quan thiên nhiên, nhìn bản đồ và viết tên châu lục. Sau đó đọc 3 đoạn văn và nối với kỳ quan.',
 text:'<img class="rimg" src="img/mapw.jpg" alt="" style="width:100%;float:none;margin:0 0 .5em"><ol class="kq"><li>Lots of interesting animals, like pink snakes, live in the Grand Canyon.</li><li>The Harbour of Rio de Janeiro: there are more than 80 kilometres of beaches next to it.</li><li>The Northern Lights are usually green, red or pink.</li><li>Paricutin Volcano is 3,170 metres high.</li><li>Mount Everest is more than 60 million years old.</li><li>More than 1,500 kinds of fish live in the Great Barrier Reef.</li><li>Victoria Falls: the water comes from the Zambezi river.</li></ol><hr><p><b>1</b> Apart from different species of fish, you can also see whales and dolphins here. There are also 900 different islands around it and more than 2500 reefs. It is in danger because of sea pollution and climate change.</p><p><b>2</b> It is named after a famous English queen. The area has a dry season and a rainy season. When it rains, more than 300,000 gallons of water fall there every second. When it doesn’t rain, you can walk across the top. You can swim there, too.</p><p><b>3</b> There are more than 100 islands here with 15 different cities. There are 30 different beaches here, too, and in summer a million people can be on the beaches at the same time.</p>',
 ex:[
 {type:'pick',t:'Read, look at the map and write the continents (Student’s Book tr.102).',opts:['North America','South America','Europe','Asia','Africa','Australasia'],items:[
  {q:'The Grand Canyon is in …',img:'b:gcanyon',a:0},{q:'The Harbour of Rio de Janeiro is in …',img:'b:rio',a:1},{q:'You can see the Northern Lights in …',img:'b:nlights',a:2},
  {q:'Paricutin Volcano (Mexico) is in …',img:'b:volcano',a:0},{q:'Mount Everest is in …',img:'b:everest',a:3},{q:'The Great Barrier Reef is in …',img:'b:reef',a:5},{q:'Victoria Falls is in …',img:'b:vfalls',a:4}]},
 {type:'tf',t:'Read about the wonders of the world again. Tick ✔ the correct sentences (Workbook tr.102).',items:[
  {q:'There are pink snakes in the Grand Canyon.',a:true,ex:1},{q:'The beaches next to the Harbour of Rio de Janeiro are small.',a:false,fix:'There are more than 80 kilometres of beaches.'},
  {q:'The Northern Lights can be more than one colour.',a:true},{q:'Mount Everest isn’t very old.',a:false,fix:'It is more than 60 million years old.'},
  {q:'Many fish live in the Great Barrier Reef.',a:true},{q:'The Zambezi river forms a big waterfall.',a:true}]},
 {type:'pick',t:'Match the natural wonders with the texts (Workbook tr.102).',opts:['Great Barrier Reef','Victoria Falls','Harbour of Rio de Janeiro'],items:[
  {q:'Text 1',img:'b:reef',a:0,ex:1},{q:'Text 2',a:1},{q:'Text 3',a:2}]}
 ]},
{id:'rd5',tab:'Max in Chile',t:'Movers Reading Part 6 · Look and read · Write 1, 2 or 3 words',src:'Workbook tr.100',split:true,
 how:'Kiểu đề <b>Movers Reading & Writing Part 6</b>: đọc câu chuyện của Max và viết 1, 2 hoặc 3 từ.',
 text:'<img class="rimg r" src="img/max1.jpg" alt=""><p>Last month Max and his parents went on holiday to Chile. They went by plane to Easter Island. Then they went by car and visited some big rocks. The rocks looked like people. Max and Dad took some photos. In the afternoon Max was very hot. ‘Can we go swimming, Mum?’ ‘I’m not sure. What does the sign say?’</p><img class="rimg r" src="img/max2.jpg" alt=""><p>Max opened the car door and ran to the beach. He didn’t read the sign. His mum ran to the beach too. She read the sign and saw some rubbish. ‘Max! Please come out! You mustn’t swim in this water!’ Max came out of the water. Max dried himself. Then they went back to the car and drove on.</p><img class="rimg r" src="img/max3.jpg" alt=""><p>After an hour they came to a town. They had dinner there, but Max didn’t eat anything. He felt sick. He had a stomach-ache. The next day Max was very ill. They went to the doctor’s and the doctor gave Max some pills. Poor Max felt sick for three days. Max said to his parents, ‘I swam in the sea. I didn’t read the sign. I was very silly.’</p>',
 ex:[
 {type:'gap',t:'Look and read. Write 1, 2 or 3 words to complete the sentences about the story (Workbook tr.100).',items:[
  {q:'The family ___ on holiday to Chile.',a:['went'],ex:1},{q:'They ___ big rocks that looked like people.',a:['saw','visited','visited some']},
  {q:'Max wanted to go swimming because it ___ very hot.',a:['was']},{q:'Max ran to the beach but he ___ read the sign.',a:['didn’t','did not']},
  {q:'There was some rubbish on the ___.',a:['beach']},{q:'Max ___ anything to eat at the restaurant.',a:['didn’t have','did not have','didn’t eat']},
  {q:'Max was ___ for three days.',a:['ill','sick','very ill']},{q:'Max said not reading the sign was ___.',a:['very silly','silly']}]},
 {type:'mc',t:'Read and choose.',items:[
  {q:'How did they go to Easter Island?',o:['by plane','by car','by boat','by train'],a:0,m:['bằng máy bay','bằng ô tô','bằng thuyền','bằng tàu hoả']},
  {q:'What did the doctor give Max?',o:['some pills','an ice cream','a sign','some photos'],a:0,m:['vài viên thuốc','một cây kem','một tấm biển','vài tấm ảnh']}
 ]}
 ]},
{id:'rd6',tab:'Food & Lucas',t:'Story practice · Try food from another culture · Lucas’s trip',src:'Workbook tr.98 · Workbook tr.104',split:true,
 how:'Đọc câu chuyện của Oliver và Adil: ta học được gì? Sau đó đọc về chuyến đi của Lucas và tìm lỗi sai.',
 text:'<img class="rimg r" src="img/food1.jpg" alt=""><p><b>In a restaurant …</b><br>Mum: Let’s try some food from Turkey. Would you like some spinach and potatoes?<br>Oliver: No, Mum.<br>Mum: What about some rice with peas or beans?<br>Oliver: I’m not sure. Can I have a hamburger?</p><p><b>The next day after school …</b><br>Oliver: Adil, I’m hungry. Let’s get a hamburger.<br>Adil: Oliver, I don’t like hamburgers. Come to my house, we can have dinner there.<br>Oliver: OK, but I have to phone my mum from your house.</p><img class="rimg r" src="img/food2.jpg" alt=""><p><b>At Adil’s house …</b><br>Adil: Yummy! Rice with peas, beans, potatoes and spinach. I hope you like it, Oliver.<br>Oliver: Mmm. It’s very good, Mrs Demir.<br>Adil’s mum: Thank you, Oliver.</p><p><b>Two days later …</b><br>Oliver: Mum, I’m hungry. Can I have some spinach with potatoes, please?</p><hr><img class="rimg r" src="img/lucas.jpg" alt=""><p style="font-family:cursive">Lucas went to ancient Egypt in his time machine. He saw the pyramids, but he only saw three or four people. He didn’t have fun in Egypt. He had a big hat with him. He stayed in Egypt for about 15 hours. He bought some food and took some photos.</p><p><b>Lucas’s answers:</b><br>Where did you go? – I went to ancient Egypt.<br>What did you see? – I saw the pyramids. There were thousands of people working there.<br>Did you have fun? – Yes, I did. It was great.<br>Was it hot? – Yes, it was. But I was OK. I had a big hat.<br>How long did you stay there? – About five hours.<br>Did you buy anything? – No, I didn’t, but I took some photos.</p>',
 ex:[
 {type:'pick',t:'What can we learn from the story? (Workbook tr.98)',opts:['😃 yes','😣 no'],items:[{q:'It’s interesting to try food from another culture.',a:0},{q:'Eat only what you really know.',a:1}]},
 {type:'match',t:'Match the questions with the answers (Workbook tr.104).',left:['Lucas, where did you go in your time machine?','What did you see?','Did you have fun?','Was it hot?','How long did you stay there?','Did you buy anything?'],
  right:['Yes, it was. But I was OK. I had a big hat.','I went to ancient Egypt.','No, I didn’t, but I took some photos.','I saw the pyramids. There were thousands of people working there.','Yes, I did. It was great.','About five hours.'],key:[1,3,4,0,5,2],ex:1},
 {type:'gap',t:'Read about Lucas. Correct the mistakes (Workbook tr.104).',items:[
  {q:'He only saw three or four people. → He saw ___ of people.',a:['thousands'],ex:1},
  {q:'He didn’t have fun in Egypt. → He ___ fun in Egypt.',a:['had']},
  {q:'He stayed in Egypt for about 15 hours. → He stayed in Egypt for about ___ hours.',a:['five','5']},
  {q:'He bought some food. → He didn’t ___ anything.',a:['buy']}]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:world',q:'Look at the picture. Which countries can you see? What colour are the flags?',m:'I can see Brazil, China and Turkey. The flag of Brazil is green, yellow and blue.',k:['flag','Brazil'],ctx:'Model village park with flags of Egypt, Argentina, India, Australia, Mexico, Brazil, Chile, Spain, China, Turkey.'},
{pic:'b:brazil',q:'Which country is this flag from? What colour is it?',m:'It’s Brazil. It’s green, yellow and blue.',k:['Brazil','green'],ctx:'Flag of Brazil: green, yellow, blue.'},
{pic:'b:taj',q:'Where is the Taj Mahal? Who built it?',m:'It is in India. The Emperor Shah Jahan built it to remember his wife.',k:['India','built'],ctx:'Taj Mahal, India, 170m tall, built by Emperor Shah Jahan for his wife.'},
{pic:'b:giraffes',q:'What did Sara do in San Francisco? What didn’t she do?',m:'She went to the zoo and saw the penguins. She didn’t see the lions and she didn’t have a pizza.',k:['didn’t','went'],ctx:'Sara: went to the zoo with mum, Dad didn’t go, saw penguins, didn’t see lions, had a hotdog not pizza.'},
{q:'Where did you go on your last holiday? Did you have fun?',m:'I went to Da Nang with my family. Yes, I did. It was great.',k:['went','did'],ctx:'Personal question about last holiday, past simple questions and answers.'},
{q:'Ask me three questions about my last holiday.',m:'Where did you go? Who did you go with? How long did you stay there?',k:['did you','Where'],ctx:'Student should form past simple questions: Where did you go? Who did you go with? How long did you stay? Did you have fun?'},
{pic:'b:egyptkids',q:'Look at the picture. What are the children doing?',m:'One boy is riding a camel. A girl is reading a map. A boy is eating an ice cream and a girl is drinking some water.',k:['is','-ing'],ctx:'Picture in Egypt: Jack riding camel, Daisy with book, Fred eating ice-cream, Vicky reading map, Paul buying statue, Peter with camera, Mary drinking water.'},
{pic:'b:fr6',q:'What happened to Ben and Lucy’s book?',m:'They were eating sandwiches and Horax took the book. But Lucy found the missing letters, N and D.',k:['book','letters'],ctx:'Story The final letters: while eating sandwiches, Horax took the book; Lucy found the missing letters N and D in the model village.'},
{pic:'b:mapw',q:'Name a natural wonder of the world. Where is it?',m:'Mount Everest is the tallest mountain in the world. It is in Asia.',k:['is in'],ctx:'Natural wonders: Northern Lights (Europe), Grand Canyon (North America), Paricutin (Mexico), Rio harbour (South America), Victoria Falls (Africa), Great Barrier Reef (Australasia), Everest (Asia).'},
{pic:'b:tmach',q:'You have a time machine. Where do you want to go? What do you want to see?',m:'I want to go to ancient Egypt. I want to see the pyramids and the Sphinx.',k:['want to'],ctx:'Imagination: time machine trip, want to + verb.'},
{q:'Tell me about a trip you went on. Where did you go, what did you see and what didn’t you do?',m:'Last summer I went to Ha Long Bay with my family. We stayed in a hotel for three days. We saw lots of islands and went on a boat. We didn’t go swimming because it was cold.',k:['went','saw','didn’t'],free:true,ctx:'Open question: past simple positive and negative story about a trip.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Cho tôi hai vé vào công viên.',a:['Two tickets for the park, please.','Can I have two tickets for the park, please?']},
{vi:'Bạn muốn thăm nước nào trước?',a:['Which country do you want to visit first?']},
{vi:'Tớ đã đến Trung Quốc nhưng tớ không nhìn thấy Vạn Lý Trường Thành.',a:['I went to China but I didn’t see the Great Wall.','I went to China, but I didn’t see the wall.','I went to China but I did not see the Great Wall.']},
{vi:'Chúng tớ đã đi sở thú nhưng không nhìn thấy sư tử.',a:['We went to the zoo but we didn’t see the lions.','We went to the zoo but we didn’t see any lions.','We went to the zoo, but we didn’t see lions.']},
{vi:'Bạn đã đi đâu vào kỳ nghỉ?',a:['Where did you go in the holidays?','Where did you go on holiday?','Where did you go for your holiday?']},
{vi:'Bạn có chơi vui không? – Có. Tuyệt lắm.',a:['Did you have fun? – Yes, I did. It was great.','Did you have fun? Yes, I did. It was great.']},
{vi:'Bạn đã ở đó bao lâu? – Một tuần.',a:['How long did you stay there? – For a week.','How long did you stay there? For a week.']},
{vi:'Bạn đã đi cùng ai?',a:['Who did you go with?']},
{vi:'Đền Taj Mahal ở Ấn Độ.',a:['The Taj Mahal is in India.']},
{vi:'Đỉnh Everest là ngọn núi cao nhất thế giới.',a:['Mount Everest is the tallest mountain in the world.','Mount Everest is the highest mountain in the world.']},
{vi:'Tớ không ăn bánh pizza. Tớ đã ăn một cái bánh mì xúc xích.',a:['I didn’t have a pizza. I had a hotdog.','I didn’t eat a pizza. I ate a hot dog.','I didn’t have a pizza. I had a hot dog.']},
{vi:'Thử đồ ăn của nền văn hoá khác thật thú vị.',a:['It’s interesting to try food from another culture.','It is interesting to try food from another culture.']},
{vi:'Viết 4–5 câu kể về một ngày trong chuyến du lịch vòng quanh thế giới của em: em đến nước nào, đã thấy gì, đã không làm gì (dùng thì quá khứ).',a:['Today we landed in Sydney, Australia. We were very tired but we were also very excited. We saw the opera house and took lots of photos. We didn’t go to the beach because it was cold.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'Two tickets for the park, please.'},
{w:'Lucy',s:'Come on, Ben. Which country do you want to visit first?'},
{w:'Ben',s:'I love football, so let’s go to Brazil first. Race you!'},
{w:'Lucy',s:'What a great football stadium!'},
{w:'Ben',s:'The Great Wall of China. It’s amazing!'},
{w:'Lucy',s:'It’s the opera house in Sydney, in Australia.'},
{w:'Ben',s:'I’m hungry. I didn’t have a very big breakfast this morning.'},
{w:'Lucy',s:'Maybe not! I can see the missing letters!'},
{img:'b:song',s:'I went to China but I didn’t see the wall.'},
{img:'b:holiday',s:'I went to the sea, but I didn’t have fun.'},
{img:'b:friends',s:'Did you go to Spain, Greg? Yes, I did.'},
{img:'b:friends',s:'When did you get home, Greg? Yesterday.'},
{img:'b:taj',s:'The Emperor Shah Jahan built it to remember his wife.'},
{img:'b:phon',s:'Silly Milly made a pyramid of jelly at the gym.'}
]
};
