/* Super Minds 3 (Second Edition, Cambridge) · Unit 6 · Gadgets
   Student's Book tr. 70–81 · Workbook tr. 70–81 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u06',no:6,book:'Super Minds 3',title:'Gadgets',vi:'Đồ dùng công nghệ',page:'Student’s Book tr. 70–81 · Workbook tr. 70–81',
bq:'How are gadgets useful?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['mobile phone','/ˌməʊbaɪl ˈfəʊn/','n','điện thoại di động','b:gphone'],['tablet','/ˈtæblət/','n','máy tính bảng','b:gtablet'],
['electric toothbrush','/ɪˌlektrɪk ˈtuːθbrʌʃ/','n','bàn chải đánh răng điện','b:gtooth'],['lift','/lɪft/','n','thang máy','b:glift'],
['torch','/tɔːtʃ/','n','đèn pin','b:gtorch'],['electric fan','/ɪˌlektrɪk ˈfæn/','n','quạt điện','b:gfan'],
['walkie-talkie','/ˌwɔːki ˈtɔːki/','n','bộ đàm','b:gwalkie'],['laptop','/ˈlæptɒp/','n','máy tính xách tay','b:glaptop'],
['games console','/ˈɡeɪmz ˌkɒnsəʊl/','n','máy chơi game','b:gconsole'],['gadget','/ˈɡædʒɪt/','n','đồ dùng công nghệ nhỏ, tiện ích','b:gad_b'],
['button','/ˈbʌtn/','n','cái nút (bấm)','b:btn1'],['press','/pres/','v','nhấn, bấm','b:gad_b'],
['cheap','/tʃiːp/','adj','rẻ (cheaper, the cheapest)','b:gtorch'],['expensive','/ɪkˈspensɪv/','adj','đắt (more expensive, the most expensive)','b:watch'],
['big','/bɪɡ/','adj','to (bigger, the biggest)','b:speakers'],['small','/smɔːl/','adj','nhỏ (smaller, the smallest)','b:phones'],
['tall','/tɔːl/','adj','cao (taller, the tallest)','b:burj'],['fast','/fɑːst/','adj','nhanh (faster, the fastest)','b:boat'],
['beautiful','/ˈbjuːtɪfl/','adj','đẹp (more beautiful, the most beautiful)','b:watch'],['ugly','/ˈʌɡli/','adj','xấu (uglier, the ugliest)','b:cat'],
['cave','/keɪv/','n','hang động','b:c1'],['cave painting','/ˈkeɪv ˌpeɪntɪŋ/','n','tranh vẽ trong hang','b:c4'],
['charcoal','/ˈtʃɑːkəʊl/','n','than (củi) để vẽ','b:charcoal'],['rock powder','/ˈrɒk ˌpaʊdə/','n','bột đá (làm màu vẽ)','b:rockp'],
['twig','/twɪɡ/','n','cành cây nhỏ','b:twig'],['lamp','/læmp/','n','đèn (dầu)','b:lamp'],
['ceiling','/ˈsiːlɪŋ/','n','trần (nhà, hang)','b:ceiling'],['hide','/haɪd/','v','trốn','b:c5'],
['scared','/skeəd/','adj','sợ hãi','b:c7'],['idea','/aɪˈdɪə/','n','ý tưởng','b:c6'],
['sunglasses','/ˈsʌnɡlɑːsɪz/','n','kính râm','b:spyshop'],['camera','/ˈkæmərə/','n','máy ảnh','b:watchg']
],
/* ============ GRAMMAR (Language focus SB tr.71, 73, 124 + WB tr.71–73) ============ */
G:[
{id:'g1',tab:'Comparatives',t:'Comparatives · smaller than · bigger than · more beautiful than',rt:'So sánh hơn',
 rule:'So sánh 2 vật: tính từ + <b>-er</b> + <b>than</b>:<br>• ngắn: small → <b>smaller</b>, cheap → <b>cheaper</b>, new → <b>newer</b>: {{My phone’s smaller than yours.}}<br>• gấp đôi phụ âm: big → <b>bigger</b>, hot → <b>hotter</b>: {{My phone’s bigger than yours.}}<br>• -y → -ier: ugly → <b>uglier</b>, funny → <b>funnier</b><br>• dài: <b>more</b> + tính từ + than: {{Your phone’s more beautiful than mine.}} {{It’s more expensive than yours.}}<br>• đặc biệt: good → <b>better</b>, bad → <b>worse</b>',
 items:[
 {t:'mc',q:'The S5 30 is ___ than the S2 20.',pic:'b:tablets',o:['bigger','biger','more big','big'],a:0,s:'The S5 30 is bigger than the S2 20.',m:['to hơn (đúng)','sai chính tả (gấp đôi g)','sai (tính từ ngắn)','to'],why:'big → bigger'},
 {t:'mc',q:'The S2 20 is ___ than the S5 30.',pic:'b:tablets',o:['cheaper','more cheap','cheapest','cheap'],a:0,s:'The S2 20 is cheaper than the S5 30.',m:['rẻ hơn','sai (tính từ ngắn)','rẻ nhất','rẻ']},
 {t:'mc',q:'The S5 30 is more ___ than the S2 20.',pic:'b:tablets',o:['beautiful','beautifuler','beautifullest','beauty'],a:0,s:'The S5 30 is more beautiful than the S2 20.',m:['đẹp (more + tính từ dài)','sai','sai','vẻ đẹp (danh từ)']},
 {t:'mc',q:'My phone’s ___ than yours.',pic:'b:phones',o:['smaller','more small','smallest','small'],a:0,s:'My phone’s smaller than yours.',m:['nhỏ hơn','sai','nhỏ nhất','nhỏ']},
 {t:'mc',q:'It’s ___ than yours.',o:['more expensive','expensiver','most expensive','expensive'],a:0,s:'It’s more expensive than yours.',m:['đắt hơn','sai','đắt nhất','đắt']},
 {t:'mc',q:'The MX8 is ___ than the MX7.',pic:'b:motorbikes',o:['bigger','smaller','biggest','big'],a:0,s:'The MX8 is bigger than the MX7.',m:['to hơn','nhỏ hơn','to nhất','to']},
 {t:'mc',q:'The RS 5 is ___ than the XT 10.',pic:'b:speakers',o:['more expensive','cheaper','expensiver','most expensive'],a:0,s:'The RS 5 is more expensive than the XT 10.',m:['đắt hơn (£2,000 > £400)','rẻ hơn','sai','đắt nhất']},
 {t:'mc',q:'Mister is ___ than Lucky.',pic:'b:dogs',o:['bigger','smaller','cheaper','more small'],a:0,s:'Mister is bigger than Lucky.',m:['to hơn','nhỏ hơn','rẻ hơn','sai']},
 {t:'tf',q:'Lucky is cheaper than Mister.',pic:'b:dogs',a:true},
 {t:'tf',q:'The Delta is bigger than the Omega.',pic:'b:phones',a:false,fix:'The Delta is smaller than the Omega.'},
 {t:'type',q:'The Omega is ___ than the Delta. (big)',pic:'b:phones',ans:['bigger'],s:'The Omega is bigger than the Delta.'},
 {t:'type',q:'The Omega is ___ than the Delta. (cheap)',pic:'b:phones',ans:['cheaper'],s:'The Omega is cheaper than the Delta.'},
 {t:'type',q:'The Delta is more ___ than the Omega.',pic:'b:phones',ans:['expensive'],s:'The Delta is more expensive than the Omega.'},
 {t:'type',q:'My gadget is ___ than yours. (new)',ans:['newer'],s:'My gadget is newer than yours.'},
 {t:'sort',bins:['-er','more …'],items:[['small',0,'b:phones','smaller'],['expensive',1,'b:watch','more expensive'],['big',0,'b:speakers','bigger'],['beautiful',1,'b:watch','more beautiful'],['cheap',0,'b:gtorch','cheaper'],['new',0,'b:gphone','newer'],['difficult',1,'b:classroom','more difficult'],['ugly',0,'b:cat','uglier']]},
 {t:'order',s:'The fan in A is cheaper than the fan in B.',pic:'b:diffA',vi:'Cái quạt ở tranh A rẻ hơn cái quạt ở tranh B.'},
 {t:'order',s:'Your phone’s more beautiful than mine.',vi:'Điện thoại của bạn đẹp hơn của tớ.'},
 {t:'order',s:'Is it more expensive than the scissors?',pic:'b:classroom',vi:'Nó có đắt hơn cái kéo không?'}
 ]},
{id:'g2',tab:'Superlatives',t:'Superlatives · the biggest · the tallest · the most beautiful',rt:'So sánh nhất',
 rule:'So sánh 3 vật trở lên (nhất): <b>the</b> + tính từ + <b>-est</b>:<br>• tall → <b>the tallest</b>, fast → <b>the fastest</b>, cheap → <b>the cheapest</b>: {{Our tree is the tallest in the wood.}}<br>• big → <b>the biggest</b>: {{Our house is the biggest in the tree.}}<br>• ugly → <b>the ugliest</b>, funny → <b>the funniest</b><br>• dài: <b>the most</b> + tính từ: {{Our view is the most beautiful I know.}}<br>• good → <b>the best</b>, bad → <b>the worst</b><br>Hay đi với: <b>in the world / in my family / in our class</b>',
 items:[
 {t:'mc',q:'This is the ___ boat in the world. It can go at 511 km/h.',pic:'b:boat',o:['fastest','faster','most fast','fast'],a:0,s:'This is the fastest boat in the world.',m:['nhanh nhất','nhanh hơn','sai','nhanh']},
 {t:'mc',q:'This is the ___ watch in the world. It costs £45 million!',pic:'b:watch',o:['most expensive','expensivest','more expensive','expensive'],a:0,s:'This is the most expensive watch in the world.',m:['đắt nhất','sai','đắt hơn','đắt']},
 {t:'mc',q:'This is the ___ building in the world. It is 830 m tall.',pic:'b:burj',o:['tallest','taller','most tall','tall'],a:0,s:'This is the tallest building in the world.',m:['cao nhất','cao hơn','sai','cao']},
 {t:'mc',q:'Is this the ___ cat in the world? What do you think?',pic:'b:cat',o:['ugliest','uglyest','most ugly','uglier'],a:0,s:'Is this the ugliest cat in the world?',m:['xấu nhất (y → iest)','sai chính tả','ít dùng','xấu hơn']},
 {t:'mc',q:'Our house is the ___ in the tree.',o:['biggest','bigest','bigger','most big'],a:0,s:'Our house is the biggest in the tree.',m:['to nhất','sai chính tả','to hơn','sai']},
 {t:'mc',q:'You’re the ___ dog in the world.',pic:'b:c8',o:['cleverest','more clever','cleverer','clever'],a:0,s:'You’re the cleverest dog in the world.',m:['thông minh nhất','thông minh hơn','thông minh hơn','thông minh']},
 {t:'mc',q:'The Turbo 10 is the ___.',pic:'b:toothb',o:['cheapest','most expensive','biggest','heaviest'],a:0,s:'The Turbo 10 is the cheapest.',m:['rẻ nhất (£14)','đắt nhất','to nhất','nặng nhất']},
 {t:'tf',q:'The Turbo 18 is the most expensive.',pic:'b:toothb',a:true},
 {t:'tf',q:'The Turbo 10 is the heaviest.',pic:'b:toothb',a:false,fix:'The Turbo 15 is the heaviest (225 g).'},
 {t:'tf',q:'The Turbo 15 is the biggest.',pic:'b:toothb',a:true},
 {t:'type',q:'The Turbo 18 is the ___. (small)',pic:'b:toothb',ans:['smallest'],s:'The Turbo 18 is the smallest.'},
 {t:'type',q:'The Turbo 15 is the ___. (heavy)',pic:'b:toothb',ans:['heaviest'],s:'The Turbo 15 is the heaviest.'},
 {t:'type',q:'My aunt is the ___ person in my family. (tall)',pic:'b:boy73',ans:['tallest'],s:'My aunt is the tallest person in my family.'},
 {t:'type',q:'Maths is the ___ difficult subject at school.',ans:['most'],s:'Maths is the most difficult subject at school.'},
 {t:'order',s:'This is the fastest car in the world.',vi:'Đây là chiếc xe nhanh nhất thế giới.'},
 {t:'order',s:'This is the most expensive house in the world.',vi:'Đây là ngôi nhà đắt nhất thế giới.'},
 {t:'order',s:'Our tree is the tallest in the wood.',vi:'Cây của chúng tớ cao nhất trong rừng.'}
 ]},
{id:'g3',tab:'In a shop',t:'Shopping · Can I help you? · How much is …?',rt:'Mua sắm: hỏi giá, chọn đồ',
 rule:'Người bán: {{Good morning. Can I help you?}} {{Yes, we have.}} / {{No, we haven’t.}} {{It’s fourteen pounds.}} {{Of course!}}<br>Người mua: {{Have you got any torches?}} {{How much is the green one?}} {{Have you got a cheaper one?}} {{Can I buy the blue one, please?}} {{Thank you.}}<br>Dùng <b>one / ones</b> thay danh từ: <i>the blue <b>one</b>, these red <b>ones</b></i>.',
 items:[
 {t:'mc',q:'Assistant: Can I help you? Dan: ___',pic:'b:torches',o:['Yes, I’d like to buy a torch.','No, I can’t help you.','Yes, I’ve got a torch.'],a:0,s:'Yes, I’d like to buy a torch.',m:['Vâng, tôi muốn mua đèn pin.','Không, tôi không giúp bạn được.','Vâng, tôi có đèn pin.']},
 {t:'mc',q:'Dan: How much is this torch? Assistant: ___',pic:'b:torches',o:['It’s £20.','It’s 20 kg.','It’s 20 cm.'],a:0,s:'It’s £20.',m:['20 bảng Anh.','20 ki-lô-gam.','20 xăng-ti-mét.']},
 {t:'mc',q:'Dan: Have you got a cheaper one? Assistant: ___',pic:'b:torches',o:['Yes, this one is £12.','It’s cheaper than the walkie-talkie.','It’s the most expensive.'],a:0,s:'Yes, this one is £12.',m:['Có, cái này 12 bảng.','Nó rẻ hơn bộ đàm.','Nó đắt nhất.']},
 {t:'mc',q:'Dan: I’d like to buy it. Assistant: ___',o:['Yes, of course.','Come back tomorrow.','I’ve got an idea.'],a:0,s:'Yes, of course.',m:['Vâng, tất nhiên.','Mai quay lại nhé.','Tôi có ý này.']},
 {t:'mc',q:'Dan: Goodbye! Assistant: ___',o:['Goodbye and thank you!','Yes, please.','Oh dear!'],a:0,s:'Goodbye and thank you!',m:['Tạm biệt và cảm ơn!','Vâng, làm ơn.','Ôi trời!']},
 {t:'mc',q:'A: Hello, can I help you? B: Yes, I’d like a laptop, please. A: That’s £___.',pic:'b:glaptop',o:['325','345','90','200'],a:0,s:'That’s three hundred and twenty-five pounds.',m:['325 bảng','345 bảng','90 bảng','200 bảng']},
 {t:'mc',q:'B: I’d like a torch and an electric toothbrush, please. A: That’s £___.',pic:'b:gtorch',o:['20','12','8','25'],a:0,s:'That’s twenty pounds.',m:['20 (8 + 12)','12','8','25']},
 {t:'mc',q:'B: I’d like a tablet and a walkie-talkie, please. A: That’s £___.',pic:'b:gtablet',o:['115','90','25','105'],a:0,s:'That’s one hundred and fifteen pounds.',m:['115 (90 + 25)','90','25','105']},
 {t:'tf',q:'A games console costs £200.',pic:'b:gconsole',a:true},
 {t:'tf',q:'The mobile phone is cheaper than the laptop.',pic:'b:gphone',a:false,fix:'The mobile phone (£345) is more expensive than the laptop (£325).'},
 {t:'type',q:'___ much is the green one?',ans:['How'],s:'How much is the green one?'},
 {t:'type',q:'Have you got ___ torches?',ans:['any'],s:'Have you got any torches?'},
 {t:'order',s:'Good morning. Can I help you?',vi:'Chào buổi sáng. Tôi giúp gì được cho bạn?'},
 {t:'order',s:'Can I buy the blue one, please?',vi:'Cho tôi mua cái màu xanh dương nhé?'},
 {t:'order',s:'The blue one is cheaper.',vi:'Cái màu xanh dương rẻ hơn.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Buying a torch',t:'Ben and Lucy go shopping for gadgets',src:'Student’s Book tr.70 · Track 073',audio:'sb073',pic:'b:shop',
 how:'Nghe và trả lời câu hỏi. Từ vựng của bài (Track 072) ở nút thứ hai.',audio2:'sb072',a2label:'🔤 Từ vựng · Track 072',
 script:'Ben: The next letter is in the caves. We have to get a torch.\nLucy: Right. What else do we need?\nBen: A mobile phone or a laptop?\nLucy: No, I know what. Let’s buy two walkie-talkies.\nBen: Good idea!\n\nAssistant: Hello, can I help you?\nBen: Yes, we’d like some walkie-talkies.\nAssistant: How about these blue ones? They’re £20.\nLucy: Wow! What about those red ones?\nAssistant: They’re £12.\nBen: Great. We also need another torch.\nAssistant: Sure. How about this one here. It’s a very nice torch. It’s only £8.\nBen: OK. That’s fine.\nAssistant: That’s £20 please.\n\nMr Williams: Hi, kids. What are you buying?\nLucy: Oh hi, Mr Williams. We’re buying a torch and some walkie-talkies. We’re going to the caves.\nMr Williams: That’s exciting! Hope you have a good time.\nLucy: Thanks. See you!\n\n(Track 072)\n1 mobile phone 2 tablet 3 electric toothbrush 4 lift 5 torch 6 electric fan 7 walkie-talkie 8 laptop 9 games console',
 ex:[
 {type:'mc',t:'Listen and answer (Student’s Book tr.70).',items:[
  {q:'Where is the next letter?',o:['in the caves','in the shop','under the sea','in the tower'],a:0,m:['trong hang động','trong cửa hàng','dưới biển','trong tháp']},
  {q:'What is £8?',o:['the torch','the red walkie-talkies','the blue walkie-talkies','a laptop'],a:0,m:['cái đèn pin','bộ đàm đỏ','bộ đàm xanh','máy tính xách tay']},
  {q:'What do they buy?',o:['two red walkie-talkies and a torch','a mobile phone and a laptop','a tablet','two blue walkie-talkies'],a:0,m:['2 bộ đàm đỏ và 1 đèn pin','điện thoại và laptop','máy tính bảng','2 bộ đàm xanh']},
  {q:'Who do they see?',o:['Mr Williams','Horax','Zelda','their teacher'],a:0,m:['ông Williams','Horax','Zelda','cô giáo']}
 ]},
 {type:'pick',t:'Look at the picture. Which number is it? (Student’s Book tr.70)',opts:['1','2','3','4','5','6','7','8','9'],items:[
  {q:'mobile phone',img:'b:gphone',a:0,ex:1},{q:'tablet',img:'b:gtablet',a:1},{q:'electric toothbrush',img:'b:gtooth',a:2},{q:'lift',img:'b:glift',a:3},{q:'torch',img:'b:gtorch',a:4},
  {q:'electric fan',img:'b:gfan',a:5},{q:'walkie-talkie',img:'b:gwalkie',a:6},{q:'laptop',img:'b:glaptop',a:7},{q:'games console',img:'b:gconsole',a:8}]}
 ]},
{id:'l2',tab:'Tablets',t:'Listen and complete the table · S2 20 or S5 30?',src:'Student’s Book tr.71 · Track 074',audio:'sb074',pic:'b:tablets',
 how:'Nghe Jeff hỏi giá 2 máy tính bảng. Điền giá và kích cỡ. Bài “Watch, listen and say” (Track 075) ở nút thứ hai.',audio2:'sb075',a2label:'🗣️ Language focus · Track 075',
 script:'Assistant: Can I help you?\nJeff: Yes, how much is this tablet?\nAssistant: The S2 20? It’s £80.\nJeff: And this one?\nAssistant: The S5 30 is more expensive. It’s £99.\nJeff: So the S2 20 is cheaper than the S5 30.\nAssistant: Yes, but it’s small. The S5 30 is bigger than the S2 20.\nJeff: I really like the S5 30. It’s more beautiful than the S2 20.\n\n(Track 075)\nMy phone’s smaller than yours.\nYour phone’s more beautiful than mine.\nMy phone’s bigger than yours.\nIt’s more expensive than yours.',
 ex:[
 {type:'pick',t:'Listen and complete the table (Student’s Book tr.71).',opts:['£80','£99','big','small'],items:[
  {q:'S2 20 – price',a:0},{q:'S2 20 – size',a:3},{q:'S5 30 – price',a:1},{q:'S5 30 – size',a:2}]},
 {type:'bank',t:'Complete with beautiful, cheaper or bigger (Student’s Book tr.71).',bank:['beautiful','cheaper','bigger'],items:[
  {q:'The S5 30 is ___ than the S2 20.',a:['bigger']},{q:'The S2 20 is ___ than the S5 30.',a:['cheaper']},{q:'The S5 30 is more ___ than the S2 20.',a:['beautiful']}]}
 ]},
{id:'l3',tab:'Song',t:'Song · Look at my gadget',src:'Student’s Book tr.72 · Track 076 (karaoke: Track 077)',audio:'sb076',audio2:'sb077',a2label:'🎤 Karaoke (Track 077)',pic:'b:song',
 how:'Nghe và nối các nút bấm với đồ dùng. Rồi hát theo bản karaoke!',
 script:'Look at my gadget.\nIt’s really cool.\nIt’s bigger than yours,\nMore beautiful too.\n\nPress the red button.\nThe torch comes on.\nPress the blue button.\nIt plays a song.\n\nLook at my gadget.\nIt’s really cool.\nIt’s newer than yours,\nMore expensive too.\n\nPress the brown button.\nThe fan comes on.\nPress the green button\nAnd phone someone.\n\nLook at my gadget.\nIt’s really cool.\nIt’s bigger than yours,\nMore beautiful too.',
 ex:[
 {type:'pick',t:'Listen and match the buttons to the gadgets (Student’s Book tr.72).',opts:['🔴 red','🔵 blue','🟤 brown','🟢 green'],items:[
  {q:'a – fan',img:'b:gad_a',a:2},{q:'b – phone',img:'b:gad_b',a:3},{q:'c – torch',img:'b:gad_c',a:0},{q:'d – music (plays a song)',img:'b:gad_d',a:1}]},
 {type:'gap',t:'Remember the song. Correct the sentences (Workbook tr.72).',items:[
  {q:'My gadget is smaller than yours. → My gadget is ___ than yours.',a:['bigger'],ex:1},
  {q:'My gadget is uglier than yours. → My gadget is more ___ than yours.',a:['beautiful']},
  {q:'My gadget is older than yours. → My gadget is ___ than yours.',a:['newer']},
  {q:'My gadget is cheaper than yours. → My gadget is more ___ than yours.',a:['expensive']}
 ]}
 ]},
{id:'l4',tab:'Our house',t:'Watch, listen and say · Superlatives',src:'Student’s Book tr.73 · Track 078',audio:'sb078',pic:'b:boat',
 how:'Nghe Greg nói về ngôi nhà trên cây. Đọc thông tin về các kỷ lục thế giới và đánh số.',
 script:'Our house is the biggest in the tree.\nThere’s lots of room for Gina and me.\nOur tree is the tallest in the wood.\nLook at our tree. Life is good!\nOur view is the most beautiful I know.\nCareful Greg. Watch where you go!',
 ex:[
 {type:'pick',t:'Read and number the pictures (Student’s Book tr.73).',opts:['1','2','3','4'],items:[
  {q:'a – boat',img:'b:boat',a:0},{q:'b – building',img:'b:burj',a:2},{q:'c – cat',img:'b:cat',a:3},{q:'d – watch',img:'b:watch',a:1}]},
 {type:'gap',t:'Listen and complete.',items:[
  {q:'Our house is the ___ in the tree.',a:['biggest']},{q:'Our tree is the ___ in the wood.',a:['tallest']},{q:'Our view is the ___ ___ I know.',a:[['most'],['beautiful']]}]}
 ]},
{id:'l5',tab:'Ana the spy',t:'Listening · Ana’s spy gadgets',src:'Student’s Book tr.77 · Track 081–082',audio:'sb081',audio2:'sb082',a2label:'🔁 Nghe lại · Track 082',pic:'b:spyshop',
 how:'Nghe và đánh dấu những đồ dùng mà Ana có. Rồi nghe lại và hoàn thành câu.',
 script:'Boy: Ana.\nAna: Yes.\nBoy: Are you really a spy?\nAna: Shh! Yes, I am. But don’t tell anyone!\nBoy: And what are all these things?\nAna: These are all my gadgets. They’re really cool!\nBoy: Are these sunglasses special?\nAna: Yes, they are. These sunglasses have got a torch in them. I use them to see in the dark!\nBoy: Cool! And what’s the fan for?\nAna: This fan also has a mobile phone in it. Look! … I use it to make phone calls.\nBoy: Cool! What about this watch?\nAna: The watch? It’s got a camera in it. I can use it to take photos. Smile! …\nBoy: Wow! And what’s this? This looks really special.\nAna: It’s an electric toothbrush.\nBoy: An electric toothbrush? Cool. What’s that for?\nAna: To clean my teeth, of course!',
 ex:[
 {type:'tick',t:'Listen and tick ✔ the gadgets that Ana has got (Student’s Book tr.77).',items:[
  {l:'sunglasses',img:'b:spyshop',a:true},{l:'electric fan',img:'b:gfan',a:true},{l:'watch',img:'b:watchg',a:true},{l:'electric toothbrush',img:'b:gtooth',a:true},{l:'walkie-talkies',img:'b:gwalkie',a:false},{l:'laptop',img:'b:glaptop',a:false}]},
 {type:'gap',t:'Listen again and complete the sentences (Student’s Book tr.77).',items:[
  {q:'The sunglasses are also a ___.',a:['torch']},{q:'The fan is also a ___ ___.',a:[['mobile'],['phone']]},{q:'The watch is also a ___.',a:['camera']},{q:'Ana uses the electric toothbrush to ___ her ___.',a:[['clean'],['teeth']]}]}
 ]},
{id:'l6',tab:'Favourite gadgets',t:'Movers Listening · Listen and write the names',src:'Workbook tr.76 · Track 026',audio:'wb026',pic:'b:v5',
 how:'Kiểu đề Movers: nghe 3 bạn nói về đồ dùng yêu thích. Chọn bức tranh cho mỗi bạn. Có 3 tranh thừa.',
 script:'Jenny: Hi. I’m Jenny. My favourite gadget is my bike. It was my birthday present last year. My old bike was very small. This bike is bigger. It’s black. It’s the most beautiful bike in the world. I love my bike. I go everywhere on it.\nTim: My name’s Tim. My favourite gadget is my games console. It was a present from my dad for washing his car for a year. My old games console was very slow and it was only for one person. Two people can play with my new one and it’s much faster, too.\nOlivia: Hello. I’m Olivia. My favourite gadget is my mobile phone. It was a present from Mum and Dad when I was ten. It’s really cool. You can take photos with it and you can listen to music on it, too.',
 ex:[
 {type:'pick',t:'Listen and write the names under the pictures (Workbook tr.76).',opts:['Jenny','Tim','Olivia','– (thừa)'],items:[
  {q:'1',img:'b:v1',a:2},{q:'2',img:'b:v2',a:3},{q:'3',img:'b:v3',a:3},{q:'4',img:'b:v4',a:1},{q:'5',img:'b:v5',a:0,ex:1},{q:'6',img:'b:v6',a:3}]},
 {type:'tf',t:'True or false?',items:[
  {q:'Jenny’s new bike is smaller than her old bike.',a:false,fix:'Her new bike is bigger.'},
  {q:'Tim’s new games console is faster.',a:true},
  {q:'Olivia’s phone was a present from her grandma.',a:false,fix:'It was a present from Mum and Dad.'}
 ]}
 ]},
{id:'l7',tab:'Dialogues',t:'Stay here and watch. · I’ve got an idea.',src:'Workbook tr.75 · Track 024',audio:'wb024',pic:'b:explorer',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Burglar 1: I’m going in.\n  Burglar 2: Hurry up. Don’t be too long.\n  Burglar 1: I won’t. Stay here and watch.\n  Burglar 2: OK. Don’t worry.\n  Policeman: Hello, gentlemen. Can I help you?\n2 Explorer 1: Oh dear. We’ve got a problem.\n  Explorer 2: Don’t worry. I’ve got an idea.\n  Explorer 1: What is it?\n  Explorer 2: Run!',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.75).',items:[
  {q:'Burglar 1: I won’t. ___ ___ ___ ___.',a:[['Stay'],['here'],['and'],['watch']]},
  {q:'Explorer 2: Don’t worry. ___ ___ ___ ___.',a:[['I’ve','I have'],['got'],['an'],['idea']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'What is the explorers’ idea?',pic:'b:explorer',o:['Run!','Hide in a tree.','Phone someone.','Use a torch.'],a:0,m:['Chạy!','Trốn lên cây.','Gọi điện cho ai đó.','Dùng đèn pin.']},
  {q:'Who comes to the burglars?',pic:'b:burglar',o:['a policeman','a lion','an explorer','a shop assistant'],a:0,m:['một cảnh sát','con sư tử','nhà thám hiểm','người bán hàng']}
 ]}
 ]},
{id:'l8',tab:'Cave paintings',t:'Think and learn · What materials did cave artists use?',src:'Student’s Book tr.78–79 · Track 083–084',audio:'sb083',audio2:'sb084',a2label:'✅ Listen and check · Track 084',
 how:'Nghe và chỉ vào hình. Sau đó nối đồ dùng của hoạ sĩ ngày nay với đồ dùng của hoạ sĩ thời hang động, rồi nghe Track 084 để kiểm tra.',
 script:'Long ago painting was different to now. Cave artists didn’t have all the materials we have today. They made their own tools from the things around them.\nTheir paintbrush was a twig from a tree.\nThe red, yellow, orange and brown paint colours came from rocks. They mixed the rock powder with water to make paint.\nFor the colour black they used charcoal. Charcoal is made from wood. The wood is burnt in a fire until it is black.\nIt was dark inside the caves, but they didn’t have a torch! So, they used fire. Sometimes they made a small lamp from a stone.\nToday we can still see many paintings on cave walls and ceilings around the world. Lots of these paintings tell a story. We can learn about how the artists lived from their art.\n\n(Track 084)\nNumber 1. For paper, there was the cave wall.\nNumber 2. For paint, there was rock powder and water.\nNumber 3. For paintbrushes, cave artists sometimes used their fingers.\nNumber 4. For light, cave artists used small fires or lamps.',
 ex:[
 {type:'pick',t:'Listen and point (Student’s Book tr.78).',opts:['charcoal','rock powder','twig','lamp','cave ceiling'],items:[
  {q:'1',img:'b:charcoal',a:0},{q:'2',img:'b:rockp',a:1},{q:'3',img:'b:twig',a:2},{q:'4',img:'b:lamp',a:3},{q:'5',img:'b:ceiling',a:4}]},
 {type:'pick',t:'Look, read and match. Then listen and check (Student’s Book tr.79).',opts:['a – rock powder (paint)','b – fire / lamp (light)','c – cave wall (paper)','d – fingers (paintbrush)'],items:[
  {q:'1 paper',img:'b:today1',a:2},{q:'2 paints',img:'b:today2',a:0},{q:'3 paintbrushes',img:'b:today3',a:3},{q:'4 lamp',img:'b:today4',a:1}]}
 ]},
{id:'l9',tab:'Phonics long vowels',t:'Phonics · Long vowel sounds /eɪ/ /iː/ /aɪ/ /əʊ/ /uː/',src:'Student’s Book tr.75 · Track 080 · Workbook tr.75 · Track 025',audio:'sb080',audio2:'wb025',a2label:'🔤 Workbook · Track 025',pic:'b:phonics',
 how:'Nghe và nói: <i>Irene uses her phone to find the limes for her cake.</i> Xếp từ vào đúng cột âm.',
 script:'/eɪ/, /iː/, /aɪ/, /əʊ/, /uː/\nIrene uses her phone to find the limes for her cake.\nIrene uses her phone to find the limes for her cake.\n\n(Workbook Track 025)\nsay: game, rain, play\nsee: Irene, cheese, really\nfive: nine, light, time\ngo: phone, code, coat\nyou: use, computer, music',
 ex:[
 {type:'sort',t:'Write the words in the table (Workbook tr.75).',bins:['say /eɪ/','see /iː/','five /aɪ/','go /əʊ/','you /uː/'],items:[['game',0],['Irene',1],['nine',2],['phone',3],['use',4],['rain',0],['cheese',1],['light',2],['code',3],['computer',4],['play',0],['really',1],['time',2],['coat',3],['music',4]]},
 {type:'gap',t:'Listen and say. Complete the sentence.',items:[
  {q:'Irene uses her ___ to find the ___ for her cake.',a:[['phone'],['limes']]}]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: The cave',t:'The Explorers · The cave',src:'Student’s Book tr.74–75 · Track 079',audio:'sb079',
 how:'Nghe và đọc truyện. Horax và Zelda nghe thấy gì trong hang?',
 comic:[['c1','Lucy: The book says go to the caves. Here we are.|Ben: Somewhere down there is the next letter.'],
  ['c2','Ben: Stay here and watch for Horax and Zelda.|Lucy: OK. Have you got your walkie-talkie and torch?|Ben: Yes. I’ve got everything.'],
  ['c3','Ben: It’s much darker down here. The torch was a good idea.|Lucy: Can you see the letter?|Ben: No, I can’t.'],
  ['c4','Ben: Wow! What beautiful cave paintings! What’s that? It’s the letter E. E is the fifth letter in our puzzle.'],
  ['c5','Ben: Oh no! It’s Zelda and Horax. I have to hide!'],
  ['c6','Horax: Where are those kids?|Ben: Lucy, I’ve got a problem. Horax and Zelda are here.|Lucy: Don’t worry. I’ve got an idea.'],
  ['c7','Buster: Grrrrrr!|Zelda: What’s that?|Horax: I don’t know. I’m scared.|Zelda: Let’s run!'],
  ['c8','Ben: Great idea, Lucy!|Lucy: Well done, Buster. You’re the cleverest dog in the world.']],
 ex:[
 {type:'mc',t:'Answer the question (Student’s Book tr.74).',items:[
  {q:'What do Horax and Zelda hear in the cave?',o:['Buster: “Grrrrrr!”','a lion','music from a phone','Ben shouting'],a:0,m:['Buster gầm gừ “Grrrrrr!”','con sư tử','nhạc từ điện thoại','Ben hét']},
  {q:'What is the fifth letter?',o:['E','S','R','F'],a:0,m:['chữ E','chữ S','chữ R','chữ F']}
 ]},
 {type:'mc',t:'Read the story The cave again. Tick ✔ the best answer (Workbook tr.74).',items:[
  {q:'In picture 1, what does Ben mean when he says, ‘Somewhere down there …’?',o:['A place below a tree.','A place under a stone.','A place in the caves.'],a:2,m:['Một chỗ dưới gốc cây.','Một chỗ dưới hòn đá.','Một chỗ trong hang.']},
  {q:'In picture 3, why does Ben say, ‘The torch was a good idea.’?',o:['Because he’s scared of the dark.','Because it’s dark in the cave.','Because a torch is his favourite gadget.'],a:1,m:['Vì cậu sợ bóng tối.','Vì trong hang tối.','Vì đèn pin là đồ yêu thích của cậu.']},
  {q:'In picture 6, how does Lucy know Horax and Zelda are in the caves?',o:['Buster sees them.','She sees them.','Ben tells her.'],a:2,m:['Buster thấy họ.','Cô ấy thấy họ.','Ben bảo cô ấy (qua bộ đàm).']},
  {q:'Who makes the noise in the cave?',o:['Horax and Zelda.','Buster.','Ben.'],a:1,m:['Horax và Zelda.','Buster.','Ben.']}
 ]},
 {type:'pick',t:'Write a quiz for the story. Here are the answers. Which question? (Student’s Book tr.75)',opts:['Where do Ben and Lucy go?','Who goes into the cave?','Who has got an idea?','What is the fifth letter?','Where does Ben hide?','Who says “Grrrrrr”?'],items:[
  {q:'Go to the caves.',a:0},{q:'Ben.',a:1},{q:'Lucy.',a:2},{q:'The letter E.',a:3},{q:'Behind a rock.',a:4},{q:'Buster.',a:5}]},
 {type:'pick',t:'Read the story below. What can we learn from it? (Workbook tr.74)',pic:'b:jake',opts:['✔','✘'],items:[{q:'Always ask your parents for help with ideas.',a:1},{q:'Use your imagination.',a:0},{q:'Giving is better than taking.',a:1}]}
 ]},
{id:'rd2',tab:'Buying a torch',t:'Skills · Read and circle',src:'Student’s Book tr.76',split:true,
 how:'Đọc đoạn hội thoại trong cửa hàng đèn pin và chọn câu trả lời đúng (kiểu đề Movers Reading Part 2).',
 text:'<img class="rimg r" src="img/torches.jpg" alt=""><p>Dan is in a shop. He wants to buy a torch. Look at the prices: <b>£35, £20, £12</b>.</p><p><b>Assistant:</b> Can I help you?<br><b>Dan:</b> …</p><p><b>Dan:</b> How much is this torch?<br><b>Assistant:</b> …</p><p><b>Dan:</b> Have you got a cheaper one?<br><b>Assistant:</b> …</p><p><b>Dan:</b> I’d like to buy it.<br><b>Assistant:</b> …</p><p><b>Dan:</b> Goodbye!<br><b>Assistant:</b> …</p><hr><p><b>Look at the pictures and talk about the differences.</b></p><img class="rimg" src="img/diffA.jpg" style="width:48%"><img class="rimg" src="img/diffB.jpg" style="width:48%"><p><i>The fan in A is cheaper than the fan in B.</i></p>',
 ex:[
 {type:'mc',t:'Read and circle (Student’s Book tr.76).',items:[
  {q:'Assistant: Can I help you? Dan: ___',o:['No, I can’t help you.','Yes, I’d like to buy a torch.','Yes, I’ve got a torch.'],a:1,m:['Không, tôi không giúp bạn được.','Vâng, tôi muốn mua đèn pin.','Vâng, tôi có đèn pin rồi.']},
  {q:'Dan: How much is this torch? Assistant: ___',o:['It’s £20.','It’s 20 kg.','It’s 20 cm.'],a:0,m:['20 bảng.','20 cân.','20 cm.']},
  {q:'Dan: Have you got a cheaper one? Assistant: ___',o:['Yes, this one is £12.','It’s cheaper than the walkie-talkie.','It’s the most expensive.'],a:0,m:['Có, cái này 12 bảng.','Nó rẻ hơn bộ đàm.','Nó đắt nhất.']},
  {q:'Dan: I’d like to buy it. Assistant: ___',o:['Come back tomorrow.','I’ve got an idea.','Yes, of course.'],a:2,m:['Mai quay lại nhé.','Tôi có ý này.','Vâng, tất nhiên.']},
  {q:'Dan: Goodbye! Assistant: ___',o:['Goodbye and thank you!','Yes, please.','Oh dear!'],a:0,m:['Tạm biệt và cảm ơn!','Vâng, làm ơn.','Ôi trời!']}
 ]},
 {type:'pick',t:'Look at pictures A and B. Which is cheaper?',opts:['A','B'],items:[
  {q:'The walkie-talkies (A £30 · B £20)',a:1},{q:'The fan (A £18 · B £25)',a:0}]}
 ]},
{id:'rd3',tab:'Cave paintings',t:'Think and learn · Read and answer the questions',src:'Student’s Book tr.78 · Workbook tr.78–79',split:true,
 how:'Đọc bài về tranh vẽ trong hang động, rồi trả lời câu hỏi.',
 text:'<div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/charcoal.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/rockp.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/twig.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/lamp.jpg" style="width:19%;float:none;margin:0"><img class="rimg" src="img/ceiling.jpg" style="width:19%;float:none;margin:0"></div><p>Long ago, cave artists liked painting pictures on the walls and ceilings of their caves. They used small lamps to see their paintings because it was very dark inside the caves. We can see very old paintings of animals and birds in some caves today and sometimes the paintings tell a story.</p><p>The colours in cave paintings are usually black, red, yellow, orange and brown. The colour black comes from charcoal. Artists used this to draw the lines of the animals. The colours red, yellow, orange and brown come from rock powder. Artists mixed the powder with water to make paint and they used their fingers and small twigs from trees to put the paint on the cave walls.</p><p><b>Super fact!</b> The oldest cave painting in the world is in Indonesia. It’s more than 40,000 years old. The painting is of a kind of cow.</p><hr><p><b>Workbook tr.78 – Look at these cave paintings.</b></p><div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/pa.jpg" style="width:32%;float:none;margin:0"><img class="rimg" src="img/pb.jpg" style="width:32%;float:none;margin:0"><img class="rimg" src="img/pc.jpg" style="width:32%;float:none;margin:0"></div><ol class="kq"><li>This painting is in the Sahara Desert. It shows a man with a tall giraffe. It tells us that giraffes are thousands of years old and live in the desert.</li><li>This painting tells us how people travelled. Some people are on camels and some are walking. This picture is from a cave in Algeria.</li><li>In this picture we can see people hunting. Some people are talking, too. You can see this picture in a cave in Thailand.</li></ol>',
 ex:[
 {type:'mc',t:'Read and answer the questions (Student’s Book tr.78).',items:[
  {q:'Where were the cave paintings?',o:['on the walls and ceilings of caves','on paper','on trees','in houses'],a:0,m:['trên tường và trần hang','trên giấy','trên cây','trong nhà']},
  {q:'What was it like in the caves?',o:['very dark','very hot','very noisy','very bright'],a:0,m:['rất tối','rất nóng','rất ồn','rất sáng']},
  {q:'What did they paint?',o:['animals and birds','cars and houses','flowers','the sea'],a:0,m:['động vật và chim','ô tô và nhà','hoa','biển']},
  {q:'Do the paintings tell a story?',o:['Yes, sometimes.','No, never.'],a:0,m:['Có, đôi khi.','Không bao giờ.']},
  {q:'What colours are in the cave paintings?',o:['black, red, yellow, orange and brown','blue and green','pink and purple','white only'],a:0,m:['đen, đỏ, vàng, cam, nâu','xanh dương và xanh lá','hồng và tím','chỉ trắng']},
  {q:'What did they use to put the paint on the walls?',o:['their fingers and small twigs','brushes','pencils','their feet'],a:0,m:['ngón tay và cành cây nhỏ','cọ vẽ','bút chì','chân']}
 ]},
 {type:'bank',t:'Look and write the words. Then complete the sentences (Workbook tr.78).',bank:['rock powder','lamp','cave ceiling','twig','charcoal'],items:[
  {q:'Artists still use ___ to draw pictures.',a:['charcoal'],ex:1},{q:'I drew a picture with a ___ from a tree in our Art lesson today.',a:['twig']},
  {q:'Cave artists used ___ to make coloured paint.',a:['rock powder']},{q:'We saw some bats sleeping on the ___.',a:['cave ceiling']},{q:'Dad had an old oil ___ so we could see in the dark.',a:['lamp']}]},
 {type:'pick',t:'Look at these cave paintings. Then read and match (Workbook tr.78).',opts:['a','b','c'],items:[
  {q:'1 – a man with a tall giraffe (Sahara Desert)',a:2},{q:'2 – people on camels (Algeria)',a:0},{q:'3 – people hunting (Thailand)',a:1}]},
 {type:'pick',t:'Write the things the artists used to make them (Workbook tr.79).',opts:['pencils','rock powder','fingers and hands','brushes','leaves','charcoal'],items:[
  {q:'1',img:'b:m1',a:0,ex:1},{q:'2',img:'b:m2',a:1},{q:'3',img:'b:m3',a:2},{q:'4',img:'b:m4',a:3},{q:'5',img:'b:m5',a:4},{q:'6',img:'b:m6',a:5}]}
 ]},
{id:'rd4',tab:'Games consoles',t:'Movers Reading · Choose the right words',src:'Workbook tr.76',split:true,
 how:'Kiểu đề Movers: đọc bài và chọn từ đúng cho mỗi chỗ trống.',
 text:'<img class="rimg r" src="img/v4.jpg" alt=""><p><b>GAMES CONSOLES</b></p><p>There are many games consoles that we <u>can</u> play with. The <b>(1)</b> ______ games console is more than 40 years old! It’s bigger <b>(2)</b> ______ the ones we have today. It is slower too. Modern consoles are smaller and faster. You can play games on these consoles and <b>(3)</b> ______ DVDs too. Some games consoles also connect to the internet. Games consoles are not very cheap. Today, the <b>(4)</b> ______ expensive games consoles cost around £800 and the cheapest ones cost about £50. Many people like games consoles because the games <b>(5)</b> ______ fun and many people can play together with one console.</p>',
 ex:[
 {type:'mc',t:'Read the text. Choose the right words (Workbook tr.76).',items:[
  {q:'(1) The ___ games console is more than 40 years old!',o:['old','young','oldest'],a:2,m:['cũ','trẻ','cũ nhất']},
  {q:'(2) It’s bigger ___ the ones we have today.',o:['more','than','the'],a:1,m:['hơn (more)','hơn (than)','mạo từ the']},
  {q:'(3) You can play games on these consoles and ___ DVDs too.',o:['watch','have','open'],a:0,m:['xem','có','mở']},
  {q:'(4) The ___ expensive games consoles cost around £800.',o:['more','most','than'],a:1,m:['hơn','nhất','hơn (than)']},
  {q:'(5) Many people like games consoles because the games ___ fun.',o:['are','is','do'],a:0,m:['thì, là (số nhiều)','thì, là (số ít)','làm']}
 ]}
 ]},
{id:'rd5',tab:'My gadgets',t:'Think and write · My favourite gadget',src:'Student’s Book tr.81',split:true,
 how:'Đọc bài viết về chiếc xe đạp yêu thích, rồi làm bài. Mẹo viết: đọc chậm lại bài của mình để kiểm tra chính tả!',
 text:'<img class="rimg r" src="img/bike.jpg" alt=""><p><b>My favourite gadget is my bike.</b></p><p>It was my birthday present from my parents. My old bike was very small. This bike is bigger.</p><p>It’s red and black. It’s the most beautiful bike in the world.</p><p>I love my bike. I cycle to lots of places on it. I sometimes ride my bike to visit my grandmother at the weekend.</p><hr><p><b>My gadgets (notes)</b><br>• bike – birthday present from my parents – red and black, bigger than old bike, very beautiful – cycle to lots of places, sometimes to visit grandmother<br>• mobile phone – got with money from grandfather – small, silver, looks cool – listen to music before going to bed, love it!</p>',
 ex:[
 {type:'tf',t:'Read and write t (true) or f (false).',items:[
  {q:'The bike was a birthday present from the writer’s parents.',a:true},
  {q:'The old bike was bigger.',a:false,fix:'The old bike was very small. This bike is bigger.'},
  {q:'The bike is red and black.',a:true},
  {q:'The writer rides the bike to visit grandmother every day.',a:false,fix:'Sometimes, at the weekend.'}
 ]},
 {type:'order',t:'Put the dialogue in order. Then listen and check (Workbook tr.80 · Track 027).',first:1,lines:['A: Good morning. Can I help you?','B: Yes. Have you got any torches?','A: Yes, we have. We’ve got this blue torch and this green one.','B: How much is the green one?','A: It’s 14 pounds. The blue one is cheaper. It’s only eight pounds.','B: That’s great. Can I buy the blue one, please?','A: Of course!','B: Thank you.']},
 {type:'match',t:'Colour the bricks to make sentences (Workbook tr.81).',left:['I’m the tallest …','The torch is older …','Mike’s is the most beautiful dog …','Jack’s bike is the fastest …','It’s more expensive …'],
  right:['in the world.','than the watch.','in our class.','than my brother’s.','person in my family.'],key:[4,1,2,0,3],ex:1}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:shop',q:'Look at the picture. What gadgets can you see in the shop?',m:'I can see mobile phones, tablets, electric toothbrushes, a torch, electric fans, walkie-talkies, laptops and a games console.',k:['phone','tablet','laptop'],ctx:'A gadget shop: mobile phones, tablets, electric toothbrushes, a lift, torches, electric fans, walkie-talkies, laptops, games consoles. Ben and Lucy are shopping.'},
{pic:'b:tablets',q:'Which tablet is cheaper? Which is bigger?',m:'The S2 20 is cheaper than the S5 30. The S5 30 is bigger than the S2 20.',k:['cheaper','bigger','than'],ctx:'Two tablets: S2 20 costs £80 and is small; S5 30 costs £99 and is big and more beautiful.'},
{pic:'b:diffA',q:'Look at pictures A and B. Tell me one difference.',m:'The fan in A is cheaper than the fan in B. The walkie-talkies in B are cheaper than in A.',k:['cheaper','than'],ctx:'Picture A: walkie-talkies £30, fan £18. Picture B: walkie-talkies £20, fan £25.'},
{pic:'b:burj',q:'Tell me about this building.',m:'It’s the tallest building in the world. It is 830 metres tall.',k:['tallest','in the world'],ctx:'The Burj Khalifa, the tallest building in the world (830 m).'},
{pic:'b:btn1',q:'What happens when you press the purple button?',m:'The walkie-talkie comes on. I use it to talk to my brother.',k:['comes on','use it to'],ctx:'Imaginary gadget buttons: purple, yellow, orange. The child invents what happens.'},
{q:'Who is the tallest person in your family?',m:'My dad is the tallest person in my family.',k:['the tallest','in my family'],ctx:'Personal question with superlative.'},
{q:'What is the most difficult subject at school for you?',m:'Maths is the most difficult subject at school.',k:['the most','difficult'],ctx:'Personal question with the most + adjective.'},
{pic:'b:c3',q:'Why does Ben say “The torch was a good idea”?',m:'Because it’s very dark in the cave.',k:['dark','cave'],ctx:'Story: Ben goes down into a dark cave with a torch.'},
{pic:'b:c7',q:'How do Horax and Zelda feel? Why?',m:'They are scared because they hear Buster. He says Grrrrrr!',k:['scared','Buster'],ctx:'Story: Buster growls Grrrrrr in the dark cave. Horax: I’m scared. Zelda: Let’s run!'},
{pic:'b:shop80',q:'You are in a shop. Ask the assistant for a tablet and its price.',m:'Good morning. Have you got any tablets? How much is this one? Can I buy it, please?',k:['have you got','how much'],ctx:'Role play: customer in a gadget shop asks for an item and the price.'},
{q:'Tell me about your favourite gadget. What is it? Where did you get it? Why do you like it?',m:'My favourite gadget is my tablet. It was a present from my parents. It’s bigger than my old phone. I play games and watch videos on it.',k:['favourite','gadget'],free:true,ctx:'Open question: describe a favourite gadget with comparatives/superlatives.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Điện thoại của tớ nhỏ hơn của bạn.',a:['My phone is smaller than yours.','My phone’s smaller than yours.']},
{vi:'Máy tính bảng này đắt hơn máy tính bảng kia.',a:['This tablet is more expensive than that tablet.','This tablet is more expensive than that one.']},
{vi:'Đèn pin màu xanh rẻ hơn.',a:['The blue torch is cheaper.','The green torch is cheaper.']},
{vi:'Đây là toà nhà cao nhất thế giới.',a:['This is the tallest building in the world.']},
{vi:'Đây là chiếc thuyền nhanh nhất thế giới.',a:['This is the fastest boat in the world.']},
{vi:'Bố tớ là người cao nhất trong gia đình.',a:['My dad is the tallest person in my family.','My father is the tallest person in my family.']},
{vi:'Toán là môn học khó nhất ở trường.',a:['Maths is the most difficult subject at school.','Math is the most difficult subject at school.']},
{vi:'Cái này giá bao nhiêu?',a:['How much is this?','How much is it?','How much is this one?']},
{vi:'Bạn có đèn pin không?',a:['Have you got any torches?','Have you got a torch?','Do you have a torch?']},
{vi:'Khi bạn bấm nút đỏ, đèn pin sáng lên.',a:['When you press the red button, the torch comes on.','Press the red button and the torch comes on.']},
{vi:'Đừng lo. Tớ có ý này.',a:['Don’t worry. I’ve got an idea.','Don’t worry. I have got an idea.','Don’t worry. I have an idea.']},
{vi:'Bạn là chú chó thông minh nhất thế giới.',a:['You’re the cleverest dog in the world.','You are the cleverest dog in the world.','You are the smartest dog in the world.']},
{vi:'Viết 4–5 câu về đồ dùng yêu thích của em: nó là gì, ai tặng, trông thế nào, em dùng để làm gì (dùng so sánh hơn/nhất).',a:['My favourite gadget is my tablet. It was a present from my parents. It is bigger than my old phone. It is the most beautiful tablet in the world. I use it to watch videos.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'The next letter is in the caves. We have to get a torch.'},
{w:'Lucy',s:'Let’s buy two walkie-talkies.'},
{w:'Ben',s:'It’s much darker down here. The torch was a good idea.'},
{w:'Ben',s:'Wow! What beautiful cave paintings!'},
{w:'Ben',s:'Oh no! It’s Zelda and Horax. I have to hide!'},
{w:'Lucy',s:'Don’t worry. I’ve got an idea.'},
{w:'Horax',s:'I don’t know. I’m scared.'},
{w:'Lucy',s:'Well done, Buster. You’re the cleverest dog in the world.'},
{img:'b:phones',s:'My phone’s smaller than yours.'},
{img:'b:watch',s:'It’s more expensive than yours.'},
{img:'b:burj',s:'This is the tallest building in the world.'},
{img:'b:gad_c',s:'Press the red button. The torch comes on.'},
{img:'b:torches',s:'Good morning. Can I help you?'},
{img:'b:phonics',s:'Irene uses her phone to find the limes for her cake.'}
]
};
