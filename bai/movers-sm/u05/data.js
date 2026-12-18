/* Super Minds 3 (Second Edition, Cambridge) · Unit 5 · Under the sea
   Student's Book tr. 58–69 · Workbook tr. 58–69 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u05',no:5,book:'Super Minds 3',title:'Under the sea',vi:'Dưới đáy biển',page:'Student’s Book tr. 58–69 · Workbook tr. 58–69',
bq:'What’s in the sea?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['dolphin','/ˈdɒlfɪn/','n','cá heo','b:wdolphin'],['seal','/siːl/','n','hải cẩu','b:wseal'],
['turtle','/ˈtɜːtl/','n','con rùa (biển)','b:wturtle'],['octopus','/ˈɒktəpəs/','n','bạch tuộc','b:woctopus'],
['anchor','/ˈæŋkə/','n','mỏ neo','b:wanchor'],['starfish','/ˈstɑːfɪʃ/','n','sao biển','b:wstarfish'],
['shell','/ʃel/','n','vỏ sò, vỏ ốc','b:wshell'],['seahorse','/ˈsiːhɔːs/','n','cá ngựa','b:wseahorse'],
['shark','/ʃɑːk/','n','cá mập','b:c_shark'],['fish','/fɪʃ/','n','con cá','b:ph6'],
['sea','/siː/','n','biển','b:ph3'],['ship','/ʃɪp/','n','tàu thuỷ','b:ph4'],
['beach','/biːtʃ/','n','bãi biển','b:cake1'],['swimming pool','/ˈswɪmɪŋ puːl/','n','bể bơi','b:cake3'],
['cinema','/ˈsɪnəmə/','n','rạp chiếu phim','b:cake4'],['sofa','/ˈsəʊfə/','n','ghế sô-pha','b:cake2'],
['fin','/fɪn/','n','vây cá','b:gwshark'],['tail','/teɪl/','n','cái đuôi','b:dol3'],
['teeth','/tiːθ/','n (số nhiều)','răng (tooth → teeth)','b:megalodon'],['scales','/skeɪlz/','n','vảy','b:crocorox'],
['cage','/keɪdʒ/','n','cái lồng, chuồng','b:t4'],['stuck','/stʌk/','adj','bị kẹt','b:t3'],
['scared','/skeəd/','adj','sợ hãi','b:dol3'],['clever','/ˈklevə/','adj','thông minh','b:woctopus'],
['dive','/daɪv/','v','lặn','b:diver'],['follow','/ˈfɒləʊ/','v','đi theo','b:t5'],
['coral reef','/ˈkɒrəl riːf/','n','rạn san hô','b:reef'],['pollution','/pəˈluːʃn/','n','sự ô nhiễm','b:pp'],
['oil','/ɔɪl/','n','dầu','b:oil'],['ice','/aɪs/','n','băng, nước đá','b:ice'],
['climate change','/ˈklaɪmət tʃeɪndʒ/','n','biến đổi khí hậu','b:flood'],['plastic','/ˈplæstɪk/','n','nhựa','b:s5']
],
/* ============ GRAMMAR (Language focus SB tr.59, 61, 123 + WB tr.59–61) ============ */
G:[
{id:'g1',tab:'was / were',t:'Past simple of be · was · wasn’t · were · weren’t',rt:'Quá khứ của “to be”: was / were',
 rule:'Nói về quá khứ (hôm qua, ngày xưa, năm 1987 …):<br>• <b>I / he / she / it</b> → <b>was</b> · <b>wasn’t</b> (= was not): {{Greg was on a beach.}} {{Then he wasn’t happy.}}<br>• <b>you / we / they</b> → <b>were</b> · <b>weren’t</b> (= were not): {{They were very big and very heavy.}} {{Megalodons weren’t very fast swimmers.}}<br>• <b>There was</b> + số ít · <b>There were</b> + số nhiều: {{There weren’t any people.}} {{But then there were bees.}}',
 items:[
 {t:'mc',q:'The golden toad ___ from Costa Rica.',pic:'b:toad',o:['was','were','is','are'],a:0,s:'The golden toad was from Costa Rica.',m:['(số ít, quá khứ)','(số nhiều, quá khứ)','(hiện tại)','(hiện tại số nhiều)']},
 {t:'mc',q:'Before 1987, it ___ so hot.',o:['wasn’t','weren’t','isn’t','aren’t'],a:0,s:'Before 1987, it wasn’t so hot.',m:['(it, phủ định)','(they, phủ định)','(hiện tại)','(hiện tại)']},
 {t:'mc',q:'Megalodons ___ very fast swimmers.',pic:'b:megalodon',o:['wasn’t','weren’t','was','isn’t'],a:1,s:'Megalodons weren’t very fast swimmers.',m:['(số ít)','(số nhiều, phủ định)','(số ít, khẳng định)','(hiện tại)']},
 {t:'mc',q:'They ___ very big and very heavy.',pic:'b:megalodon',o:['was','were','wasn’t','is'],a:1,s:'They were very big and very heavy.',m:['(số ít)','(they → were)','(số ít, phủ định)','(hiện tại)']},
 {t:'mc',q:'Greg ___ on a beach.',o:['was','were','are','am'],a:0,s:'Greg was on a beach.',m:['(he → was)','(số nhiều)','(hiện tại)','(I – hiện tại)']},
 {t:'mc',q:'There ___ any people.',o:['wasn’t','weren’t','was','isn’t'],a:1,s:'There weren’t any people.',m:['(số ít)','(people = số nhiều, phủ định)','(khẳng định)','(hiện tại)']},
 {t:'mc',q:'But then there ___ bees.',o:['was','were','wasn’t','is'],a:1,s:'But then there were bees.',m:['(số ít)','(bees = số nhiều)','(phủ định số ít)','(hiện tại)']},
 {t:'mc',q:'Its eyes ___ small and red.',pic:'b:crocorox',o:['was','were','is','wasn’t'],a:1,s:'Its eyes were small and red.',m:['(số ít)','(eyes = số nhiều)','(hiện tại)','(phủ định số ít)']},
 {t:'mc',q:'Its face ___ square and ugly.',pic:'b:crocorox',o:['were','was','weren’t','are'],a:1,s:'Its face was square and ugly.',m:['(số nhiều)','(face = số ít)','(phủ định số nhiều)','(hiện tại)']},
 {t:'tf',q:'There were many golden toads in Costa Rica many years ago.',pic:'b:toad',a:true},
 {t:'tf',q:'In 1987 there was a lot of water in the pools.',pic:'b:toad',a:false,fix:'There wasn’t any water in the pools.'},
 {t:'type',q:'Many years ago there ___ golden toads in Costa Rica.',pic:'b:toad',ans:['were'],s:'Many years ago there were golden toads in Costa Rica.'},
 {t:'type',q:'It ___ very hot in 1987.',ans:['was'],s:'It was very hot in 1987.'},
 {t:'type',q:'There ___ any water in the pools. (phủ định)',ans:['wasn’t','was not'],s:'There wasn’t any water in the pools.'},
 {t:'type',q:'Millions of years ago there ___ dinosaurs.',pic:'b:dino',ans:['were'],s:'Millions of years ago there were dinosaurs.'},
 {t:'type',q:'There ___ any more dinosaurs. (phủ định)',pic:'b:dino',ans:['weren’t','were not'],s:'There weren’t any more dinosaurs.'},
 {t:'sort',bins:['was / wasn’t','were / weren’t'],items:[['The octopus ___ sad.',0,'b:c_oct','The octopus was sad.'],['The starfish ___ all very scared.',1,'b:c_star','The starfish were all very scared.'],['Its teeth ___ long and horrible.',1,'b:crocorox','Its teeth were long and horrible.'],['The turtle ___ inside its shell.',0,'b:c_turtle','The turtle was inside its shell.'],['There ___ scales on its head.',1,'b:crocorox','There were scales on its head.'],['That Crocorox ___ bad.',0,'b:crocorox','That Crocorox was bad.']]},
 {t:'order',s:'A long time ago there was a house behind the swimming pool.',pic:'b:tlong',vi:'Ngày xưa có một ngôi nhà phía sau bể bơi.'},
 {t:'order',s:'There weren’t any cars in the town.',pic:'b:tlong',vi:'Không có chiếc ô tô nào trong thị trấn.'},
 {t:'order',s:'It was small and orange.',pic:'b:dino',vi:'Nó nhỏ và có màu cam.'}
 ]},
{id:'g2',tab:'Was it …? Were you …?',t:'Questions and short answers with was / were',rt:'Câu hỏi Yes/No với was / were',
 rule:'Đảo <b>was / were</b> lên đầu câu:<br>{{Were you on the beach, Greg?}} → {{Yes, I was.}}<br>{{Were you in the sea, Greg?}} → {{No, I wasn’t.}}<br>{{Was Paul on the beach?}} → {{Yes, he was.}}<br>{{Were there turtles?}} → {{No, there weren’t.}} · {{Was there a shark?}} → {{No, there wasn’t.}}<br>Hỏi nơi chốn: {{Where were you, Fred?}} → {{I was in the sea.}}',
 items:[
 {t:'mc',q:'___ you in the sea, Julia?',o:['Were','Was','Are','Did'],a:0,s:'Were you in the sea, Julia?',m:['(you → were)','(I/he/she)','(hiện tại)','(trợ động từ khác)']},
 {t:'mc',q:'Were you in the sea, Julia? – ___',o:['No, I wasn’t.','No, I weren’t.','Yes, he was.','No, there wasn’t.'],a:0,s:'No, I wasn’t.',m:['Không, tớ không ở đó.','sai ngữ pháp (I → wasn’t)','Có, cậu ấy ở đó.','Không, không có.']},
 {t:'mc',q:'Was Paul on the beach? – ___',o:['Yes, he was.','Yes, he were.','Yes, there were.','I was in the sea.'],a:0,s:'Yes, he was.',m:['Có, cậu ấy có.','sai ngữ pháp','Có, có (số nhiều).','Tớ ở dưới biển.']},
 {t:'mc',q:'Where were you, Fred? – ___',o:['I was in the sea.','Yes, I was.','No, there wasn’t.','Yes, there were.'],a:0,s:'I was in the sea.',m:['Tớ ở dưới biển.','Có, tớ có.','Không, không có.','Có, có.']},
 {t:'mc',q:'Were there shells on the beach? – ___',o:['Yes, there were.','Yes, they was.','No, there wasn’t.','Yes, he was.'],a:0,s:'Yes, there were.',m:['Có, có (vỏ sò).','sai ngữ pháp','Không (số ít).','Có, cậu ấy có.']},
 {t:'mc',q:'Was there a shark in the sea? – ___',o:['No, there wasn’t.','No, there weren’t.','No, I wasn’t.','Yes, he was.'],a:0,s:'No, there wasn’t.',m:['Không, không có.','(số nhiều)','Không, tớ không.','Có, cậu ấy có.']},
 {t:'mc',q:'___ Max at the beach at six o’clock?',pic:'b:m1',o:['Was','Were','Is','Are'],a:0,s:'Was Max at the beach at six o’clock?',m:['(he → was)','(số nhiều)','(hiện tại)','(hiện tại)']},
 {t:'mc',q:'Were George and Harry in the park at quarter to five? – ___',pic:'b:m3',o:['Yes, they were.','Yes, he was.','No, it wasn’t.','Yes, there was.'],a:0,s:'Yes, they were.',m:['Có, họ có.','Có, cậu ấy có.','Không phải.','Có, có.']},
 {t:'tf',q:'Was Lucas in the square at half past four? – No, he wasn’t.',pic:'b:m5',a:true},
 {t:'tf',q:'Was Charlotte at the library? – Yes, she was. (Tranh 2: Charlotte ở thư viện nhưng câu trả lời là No.)',pic:'b:m2',a:false,fix:'Was Charlotte at the cinema? – No, she wasn’t. She was at the library.'},
 {t:'type',q:'Was the bag heavy? – Yes, it ___.',ans:['was'],s:'Was the bag heavy? Yes, it was.'},
 {t:'type',q:'Were you with John? – No, I ___.',ans:['wasn’t','was not'],s:'Were you with John? No, I wasn’t.'},
 {t:'type',q:'Were there lots of fish in the river? – Yes, there ___.',ans:['were'],s:'Were there lots of fish in the river? Yes, there were.'},
 {t:'order',s:'Was the bag heavy?',vi:'Cái túi có nặng không?'},
 {t:'order',s:'Were you with John?',vi:'Bạn có ở cùng John không?'},
 {t:'order',s:'Was Emma helping her grandmother in the garden?',vi:'Emma có đang giúp bà trong vườn không?'},
 {t:'order',s:'Were there lots of fish in the river?',vi:'Có nhiều cá dưới sông không?'}
 ]},
{id:'g3',tab:'Where were you?',t:'Where were you on Saturday afternoon? · past places & times',rt:'Hỏi “Bạn đã ở đâu?”',
 rule:'{{Where were you on Saturday afternoon?}} → {{I was at the cinema.}}<br>{{Where was she at four o’clock?}} → {{She was in the park.}}<br>{{Who was with you?}} → {{My dad.}} · {{Was the film good?}} → {{Yes, it was.}}<br>Nơi chốn: <b>at</b> the cinema / the theatre / home / a party · <b>in</b> the sea / the garden / the swimming pool · <b>on</b> the beach / the sofa',
 items:[
 {t:'mc',q:'Where ___ you on Saturday afternoon, Charlotte?',pic:'b:charlotte',o:['were','was','are','did'],a:0,s:'Where were you on Saturday afternoon, Charlotte?',m:['(you → were)','(I/he/she)','(hiện tại)','sai']},
 {t:'mc',q:'Where were you on Saturday afternoon? – ___',pic:'b:charlotte',o:['I was at the cinema.','My dad.','Yes, it was.','I was too tired.'],a:0,s:'I was at the cinema.',m:['Tớ ở rạp chiếu phim.','Bố tớ.','Có.','Tớ mệt quá.']},
 {t:'mc',q:'Who was with you? – ___',o:['My dad.','Yes, it was.','No, I wasn’t.','I was at the cinema.'],a:0,s:'My dad.',m:['Bố tớ.','Có.','Không.','Tớ ở rạp phim.']},
 {t:'mc',q:'Was the film good? – ___',o:['Yes, it was.','Yes, I was.','My dad.','It was about a girl and a boy.'],a:0,s:'Yes, it was.',m:['Có, hay lắm.','Có, tớ có.','Bố tớ.','Phim kể về một bạn gái và một bạn trai.']},
 {t:'mc',q:'What was it about? – ___',o:['It was about a girl and a boy.','Yes, it was.','My dad.','No, I wasn’t.'],a:0,s:'It was about a girl and a boy.',m:['Phim kể về một bạn gái và một bạn trai.','Có.','Bố tớ.','Không.']},
 {t:'mc',q:'Were you at Ruby’s birthday party? – ___ Why not? – I was too tired.',o:['No, I wasn’t.','Yes, I was.','No, it wasn’t.','My dad.'],a:0,s:'No, I wasn’t.',m:['Không, tớ không đến.','Có, tớ có.','Không phải.','Bố tớ.']},
 {t:'mc',q:'Where was Tim at three o’clock?',pic:'b:cake2',o:['at home on the sofa','in the sea','at the cinema','in the swimming pool'],a:0,s:'Tim was at home on the sofa.',m:['ở nhà trên ghế sô-pha','dưới biển','ở rạp phim','trong bể bơi']},
 {t:'mc',q:'Where was Sally?',pic:'b:cake1',o:['in the sea','at the cinema','at home','in the garden'],a:0,s:'Sally was in the sea.',m:['dưới biển','ở rạp phim','ở nhà','trong vườn']},
 {t:'tf',q:'Bob was at the cinema.',pic:'b:cake4',a:true},
 {t:'tf',q:'Spike and Alice were at the beach.',pic:'b:cake3',a:false,fix:'They were at the swimming pool.'},
 {t:'type',q:'Where ___ she at four o’clock?',ans:['was'],s:'Where was she at four o’clock?'},
 {t:'type',q:'Where ___ my bag? – Under the table.',ans:['was'],s:'Where was my bag? Under the table.'},
 {t:'order',s:'Where were you at six o’clock yesterday?',vi:'Hôm qua lúc 6 giờ bạn ở đâu?'},
 {t:'order',s:'On Saturday afternoon I was at the park.',vi:'Chiều thứ Bảy tớ ở công viên.'},
 {t:'order',s:'Charlotte was at the cinema with her dad.',pic:'b:charlotte',vi:'Charlotte ở rạp chiếu phim với bố.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Dive down',t:'Ben and Lucy under the sea',src:'Student’s Book tr.58 · Track 059',audio:'sb059',pic:'b:sea',
 how:'Nghe và sửa các câu sai. Từ vựng của bài (Track 058) ở nút thứ hai.',audio2:'sb058',a2label:'🔤 Từ vựng · Track 058',
 script:'Ben: Wow! Look! A dolphin! And over there, a turtle. Wow!\nLucy: It’s beautiful.\nBen: I love the sea.\nLucy: But are you sure this is where the next letter is?\nBen: The clue says we have to dive down and get wet.\nLucy: But the sea’s so big. The letter could be anywhere.\nBen: I’m not so sure. That octopus looks clever. Let’s follow it!\nLucy: Ah. It does look clever. I think you’re right.\nBen: What about Horax and Zelda?\nLucy: Don’t worry. They don’t know we’re here. And don’t forget that Buster is looking after our boat. So nothing can happen to us.\n\n(Track 058)\n1 dolphin 2 seal 3 turtle 4 octopus 5 anchor 6 starfish 7 shell 8 seahorse',
 ex:[
 {type:'gap',t:'Listen and correct the sentences (Student’s Book tr.58).',items:[
  {q:'Ben doesn’t like the sea. → Ben ___ the sea.',a:['loves','likes']},
  {q:'Lucy thinks the letter is under the sea. → Lucy thinks the letter could be ___.',a:['anywhere']},
  {q:'The children think the octopus is ugly. → The children think the octopus is ___.',a:['clever']},
  {q:'Lucy is worried about Horax and Zelda. → Lucy ___ worried about Horax and Zelda.',a:['isn’t','is not']}
 ]},
 {type:'pick',t:'Look at the picture. Which number is it? (Student’s Book tr.58)',opts:['1','2','3','4','5','6','7','8'],items:[
  {q:'dolphin',img:'b:wdolphin',a:0,ex:1},{q:'seal',img:'b:wseal',a:1},{q:'turtle',img:'b:wturtle',a:2},{q:'octopus',img:'b:woctopus',a:3},
  {q:'anchor',img:'b:wanchor',a:4},{q:'starfish',img:'b:wstarfish',a:5},{q:'shell',img:'b:wshell',a:6},{q:'seahorse',img:'b:wseahorse',a:7}]}
 ]},
{id:'l2',tab:'Golden toad',t:'Listen, read and write the missing words',src:'Student’s Book tr.59 · Track 060',audio:'sb060',pic:'b:toad',
 how:'Nghe và đọc 2 đoạn văn về con cóc vàng và cá mập megalodon, rồi viết từ còn thiếu. Bài “Watch, listen and say” (Track 061) ở nút thứ hai.',audio2:'sb061',a2label:'🗣️ Language focus · Track 061',
 script:'The golden toad\nMany years ago in the forests of Costa Rica there were many golden toads. There were beautiful pools in the forest. These pools were the homes for the babies of the golden toads. 1987 was very hot. Soon, there was no water in the pools. Now there are no more golden toads.\n\nThe megalodon\nMegalodons were sharks. They were very, very big. They weren’t very fast. Three million years ago the seas got colder. There wasn’t any food for the megalodons. Two million years ago there were no more megalodons.\n\n(Track 061)\nGreg was on a beach.\nThere weren’t any people.\nBut then there were bees.\nThen he wasn’t happy.',
 ex:[
 {type:'gap',t:'Listen, read and write the missing words (Student’s Book tr.59).',items:[
  {q:'These pools were the (1) ___ for the babies of the golden toads.',a:['homes']},
  {q:'1987 was very hot. Soon, there was no (2) ___ in the pools.',a:['water']},
  {q:'Megalodons were sharks. They were very, very (3) ___.',a:['big']},
  {q:'There wasn’t any (4) ___ for the megalodons.',a:['food']}
 ]},
 {type:'tf',t:'True or false?',items:[
  {q:'The golden toads lived in the forests of Costa Rica.',pic:'b:toad',a:true},
  {q:'There are lots of golden toads now.',a:false,fix:'Now there are no more golden toads.'},
  {q:'Megalodons were very fast.',pic:'b:megalodon',a:false,fix:'They weren’t very fast.'},
  {q:'Three million years ago the seas got colder.',a:true}
 ]}
 ]},
{id:'l3',tab:'Song',t:'Song · The Crocorox',src:'Student’s Book tr.60 · Track 062 (karaoke: Track 063) · Workbook Track 020',audio:'sb062',audio2:'sb063',a2label:'🎤 Karaoke (Track 063)',pic:'b:song',
 how:'Nghe bài hát về con quái vật Crocorox. Đánh dấu những sinh vật biển có trong bài hát, rồi hát theo bản karaoke!',
 script:'Deep under the dark, blue sea,\nIn between the rocks,\nThere was an awful animal,\nIts name was Crocorox.\n\nSwim, swim, swim, swim, swim away.\nSwim away from here!\nThe Crocorox is dangerous.\nThe Crocorox is near!\nBad old Crocorox.\n\nIts face was square and ugly.\nIts eyes were small and red.\nIts teeth were long and horrible.\nThere were scales on its head.\n\nSwim, swim, swim …\n\nThe starfish were all very scared.\nThe octopus was sad.\nThe turtle hid inside its shell.\nThat Crocorox was bad.\n\nHelp!\nSwim, swim, swim, swim, swim away.\nSwim away right now!\nThe Crocorox is hungry.\nThe Crocorox is … Ow!',
 ex:[
 {type:'tick',t:'Listen and tick ✔ the sea creatures that are in the song (Student’s Book tr.60).',items:[
  {l:'shark',img:'b:c_shark',a:false},{l:'seal',img:'b:c_seal',a:false},{l:'octopus',img:'b:c_oct',a:true},{l:'turtle',img:'b:c_turtle',a:true},{l:'dolphin',img:'b:c_dolphin',a:false},{l:'starfish',img:'b:c_star',a:true}]},
 {type:'bank',t:'Remember the song and complete the sentences (Workbook tr.60 · Track 020).',bank:['starfish','octopus','turtle','Crocorox'],items:[
  {q:'The ___ was sad.',a:['octopus'],ex:1},{q:'The ___ was bad.',a:['Crocorox']},{q:'The ___ hid inside its shell.',a:['turtle']},{q:'The ___ were all very scared.',a:['starfish']}]},
 {type:'pick',t:'Read and complete the sentences (Workbook tr.60).',opts:['Yes, it was.','No, it wasn’t.','Yes, they were.','No, they weren’t.','Yes, there were.'],items:[
  {q:'Its face was pretty.',img:'b:crocorox',a:1,ex:1},{q:'Its eyes were small.',img:'b:crocorox',a:2},{q:'Its teeth were short.',img:'b:crocorox',a:3},{q:'Its face was square.',img:'b:crocorox',a:0},{q:'There were scales on its head.',img:'b:crocorox',a:4}]}
 ]},
{id:'l4',tab:'Who ate the cake?',t:'Look, listen and draw lines · Who ate the cake?',src:'Student’s Book tr.61 · Track 064',audio:'sb064',pic:'b:cakesue',
 how:'Nghe và tìm xem mỗi người ở đâu lúc 3 giờ. Vậy ai đã ăn chiếc bánh? Bài “Watch, listen and say” (Track 065) ở nút thứ hai.',audio2:'sb065',a2label:'🗣️ Language focus · Track 065',
 script:'Man: Who ate the cake, Sue?\nGirl: Well, it was here at three o’clock.\nMan: Was Bob here at three?\nGirl: No, he wasn’t. Bob was at the cinema.\nMan: Was his mum there, too?\nGirl: Judy? Yes, she was.\nMan: Were Tim and his grandma at the cinema?\nGirl: No, they weren’t. They were at home in the living room.\nMan: So did Spike eat the cake?\nGirl: Haha! The dog? No. He was with Alice.\nMan: Were Spike and Alice at the swimming pool?\nGirl: Yes, they were. Spike loves swimming.\nMan: How about Sally?\nGirl: No, she was at the beach. She was swimming in the sea.\nMan: Hmm. So, Bob didn’t eat the cake.\nGirl: And nor did Judy, Tim, Spike, Alice or Sally …\nMan: Well then, Sue … Were you at the beach at three o’clock?\nGirl: No, I wasn’t.\nMan: Were you here?\nGirl: Umm … Yes, I was.\n\n(Track 065)\nWere you on the beach, Greg? Yes, I was.\nWere you in the sea, Greg? No, I wasn’t.\nWere there turtles? No, there weren’t.\nWas there a shark? No, there wasn’t.',
 ex:[
 {type:'pick',t:'Look, listen and draw lines (Student’s Book tr.61).',opts:['in the sea (beach)','at the cinema','at the swimming pool','at home on the sofa','at home (the kitchen)'],items:[
  {q:'Sally',img:'b:cake1',a:0},{q:'Bob',img:'b:cake4',a:1},{q:'Spike (the dog)',img:'b:cake3',a:2},{q:'Alice',img:'b:cake3',a:2},{q:'Judy',img:'b:cake4',a:1},{q:'Tim',img:'b:cake2',a:3},{q:'Sue',img:'b:cakesue',a:4}]},
 {type:'mc',t:'Who ate the cake?',items:[
  {q:'Who ate the cake?',pic:'b:cakesue',o:['Sue','Spike','Tim','Bob'],a:0,m:['Sue (cô ấy ở nhà lúc 3 giờ)','Spike (chú chó ở bể bơi)','Tim (ở nhà với bà, trên sô-pha)','Bob (ở rạp phim)']}]},
 {type:'match',t:'Match the questions and answers (Student’s Book tr.61).',left:['Were you in the sea, Julia?','Was Paul on the beach?','Where were you, Fred?','Were there shells on the beach?','Was there a shark in the sea?'],
  right:['I was in the sea.','No, there wasn’t.','Yes, there were.','No, I wasn’t.','Yes, he was.'],key:[3,4,0,2,1]}
 ]},
{id:'l5',tab:'Dialogues',t:'It doesn’t like you. · I can’t open it.',src:'Workbook tr.63 · Track 021',audio:'wb021',pic:'b:dog',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 John: Why is that dog barking?\n  Sue: It doesn’t like you.\n  John: Me? Don’t be silly! All dogs like me.\n  Sue: Well, I’m not sure about this one.\n2 Ingrid: What’s the matter, Oliver?\n  Oliver: It’s this box. I can’t open it.\n  Ingrid: Here, let me try. There you are. It was easy.\n  Oliver: Wow! You’re strong.',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.63).',items:[
  {q:'John: Why is that dog barking? · Sue: ___ ___ ___ ___.',a:[['It'],['doesn’t','does not'],['like'],['you']]},
  {q:'Oliver: It’s this box. ___ ___ ___ ___.',a:[['I'],['can’t','cannot'],['open'],['it']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'Who can open the box?',pic:'b:box',o:['Ingrid','Oliver','John','Sue'],a:0,m:['Ingrid','Oliver','John','Sue']},
  {q:'What does John think?',pic:'b:dog',o:['All dogs like him.','He doesn’t like dogs.','The dog is hungry.','The dog is scared.'],a:0,m:['Con chó nào cũng thích cậu ấy.','Cậu ấy không thích chó.','Con chó đói.','Con chó sợ.']}
 ]}
 ]},
{id:'l6',tab:'Kylie’s summary',t:'Listen to a summary of the story · Write the four differences',src:'Student’s Book tr.65 · Track 069',audio:'sb069',pic:'b:dol3',
 how:'Đọc truyện <i>Saved by dolphins</i> (tab Reading) rồi nghe bản tóm tắt. Bản tóm tắt có <b>4 chỗ khác</b> với truyện.',
 script:'Kylie is on holiday in New Zealand with her parents. She goes for a swim in the sea with her dad while her mum stays on the beach and sleeps. They see four dolphins in the sea. The dolphins make a circle around Kylie and her dad and start hitting the water with their heads. Kylie thinks it is fun but her dad is worried. Then he sees a shark’s tail. He doesn’t say anything to Kylie. After twenty minutes the shark goes away and Kylie and her dad get out of the sea. Kylie’s dad says the dolphins helped keep the dangerous shark away.',
 ex:[
 {type:'gap',t:'In the summary we have … instead of … (Student’s Book tr.65)',items:[
  {q:'1. ___ instead of ___ (ví dụ)',a:[['sleeps'],['reads her book','reads a book']],ex:1},
  {q:'2. ___ instead of ___',a:[['heads'],['tails']]},
  {q:'3. ___ instead of ___',a:[['shark’s tail','tail'],['shark’s fin','fin']]},
  {q:'4. ___ instead of ___',a:[['twenty minutes','20 minutes'],['ten minutes','10 minutes']]}
 ]}
 ]},
{id:'l7',tab:'Fact sheet',t:'Listen to Kylie’s story again and write',src:'Workbook tr.64 · Track 023',audio:'wb023',pic:'b:kylie',
 how:'Nghe lại câu chuyện của Kylie và hoàn thành Fact sheet.',
 script:'Saved by dolphins – Kylie Morgan is on holiday with her mum and dad on the North Island of New Zealand … (xem toàn bộ truyện ở tab Reading).',
 ex:[
 {type:'gap',t:'Fact sheet (Workbook tr.64).',items:[
  {q:'Who are they? → Kylie Morgan and her ___',a:['dad'],ex:1},
  {q:'Where are they? → (the North Island of) ___ ___',a:[['New'],['Zealand']]},
  {q:'What does Kylie see? → four big ___',a:['dolphins']},
  {q:'What dangerous animal does Kylie’s dad see? → a great white ___',a:['shark']},
  {q:'How many teeth does it have? → ___ (of teeth)',a:['hundreds']},
  {q:'Why do the dolphins swim around Kylie? → to ___ her',a:['protect','help']}
 ]},
 {type:'tf',t:'Write t (true) or f (false) (Workbook tr.64).',items:[
  {q:'The dolphins hit their tails on the water to scare the shark.',a:true,ex:1},
  {q:'The dolphins get close to Kylie to protect her.',a:true},
  {q:'The white shark plays with the dolphins.',a:false,fix:'The shark swims around them and then swims away.'},
  {q:'Sharks aren’t dangerous animals.',a:false,fix:'Great white sharks are dangerous.'},
  {q:'The dolphins save Kylie from the shark.',a:true}
 ]},
 {type:'pick',t:'Read the story again and think. 🟢 yes or 🔴 no? (Workbook tr.64)',opts:['🟢 yes','🔴 no'],items:[{q:'You should always be scared in the sea.',a:1},{q:'You should stay calm and think when in danger.',a:0}]}
 ]},
{id:'l8',tab:'People and the sea',t:'Think and learn · How do people endanger the sea?',src:'Student’s Book tr.66 · Track 070',audio:'sb070',
 how:'Nghe và chỉ vào bức ảnh. Con người làm hại biển như thế nào?',
 script:'How do people endanger the sea?\nThe seas cover 70 per cent of planet Earth and they are very important to us. Our seas are full of incredible creatures and plants. We need clean seas for a healthy planet. But people are endangering the seas in lots of ways.\nOur climate is changing. Because the world is getting hotter the ice at the North and South Poles is melting. This is very bad for animals like polar bears. And it’s bad for people too. When we have more water in the seas, there are more floods.\nBecause of climate change the seas are also getting hotter. This is very bad for the coral reefs. Millions of creatures live in healthy coral reefs. But the hotter seas are killing the coral. Not many creatures can live in dead coral reefs.\nOur seas are also in danger from pollution. There are lots of huge ships that carry things around the world. There’s pollution from their oil in the water.\nOne of the biggest problems for the sea is plastic pollution. We use lots of plastic every day, and now there’s lots of plastic rubbish in our seas. This is very bad for sea creatures. Some animals think the plastic is food.\nWe are endangering the seas in lots of ways. Let’s find out more!',
 ex:[
 {type:'pick',t:'Listen and point (Student’s Book tr.66).',opts:['plastic pollution','oil pollution','coral reef dying','ice melting'],items:[
  {q:'1',img:'b:pp',a:0},{q:'2',img:'b:oil',a:1},{q:'3',img:'b:coral',a:2},{q:'4',img:'b:ice',a:3}]},
 {type:'mc',t:'Listen again and choose.',items:[
  {q:'The seas cover ___ of planet Earth.',o:['70 per cent','50 per cent','25 per cent','10 per cent'],a:0,m:['70%','50%','25%','10%']},
  {q:'Ice melting is very bad for ___.',o:['polar bears','seals only','birds','sharks'],a:0,m:['gấu Bắc Cực','chỉ hải cẩu','chim','cá mập']},
  {q:'Some animals think the plastic is ___.',o:['food','a toy','a shell','a fish'],a:0,m:['thức ăn','đồ chơi','vỏ sò','con cá']}
 ]},
 {type:'pick',t:'Look at the pairs of photos. How do they make you feel? (Student’s Book tr.66)',opts:['🙂 happy','🙁 sad'],items:[
  {q:'sea / clean / no plastic',img:'b:cleansea',a:0},{q:'sea / not clean / plastic',img:'b:pp',a:1},{q:'beach / clean',img:'b:beach',a:0},{q:'beach / dirty / lots of oil',img:'b:oil',a:1},
  {q:'coral reef / beautiful colours / fish',img:'b:reef',a:0},{q:'coral reef / white / no fish',img:'b:coral',a:1},{q:'ice / lots of',img:'b:bear',a:0},{q:'ice / smaller',img:'b:ice',a:1}]}
 ]},
{id:'l9',tab:'Phonics s / sh',t:'Phonics · /s/ and /ʃ/',src:'Student’s Book tr.63 · Track 067 · Workbook tr.63 · Track 022',audio:'sb067',audio2:'wb022',a2label:'🔤 Workbook · Track 022',pic:'b:phonics',
 how:'Nghe và nói: <i>Shane is super scared. There’s a shark in the swimming pool.</i> Viết <b>s</b>, <b>sh</b> hoặc <b>c</b>.',
 script:'/s/ /s/ /s/\n/ʃ/ /ʃ/ /ʃ/\nShane is super scared. There’s a shark in the swimming pool.\nShane is super scared. There’s a shark in the swimming pool.\n\n(Workbook Track 022)\n1 shell 2 shark 3 sea 4 ship 5 swim 6 fish 7 octopus 8 seahorse 9 starfish 10 Lucy',
 ex:[
 {type:'pick',t:'Look and write s, sh or c (Workbook tr.63).',opts:['s','sh','c'],items:[
  {q:'_ell',img:'b:ph1',a:1,ex:1},{q:'_ark',img:'b:ph2',a:1},{q:'_ea',img:'b:ph3',a:0},{q:'_ip',img:'b:ph4',a:1},{q:'_wim',img:'b:ph5',a:0},
  {q:'fi_',img:'b:ph6',a:1},{q:'octopu_',img:'b:ph7',a:0},{q:'_eahor_e',img:'b:ph8',a:0},{q:'_tarfi__ (chỗ đầu)',img:'b:ph9',a:0},{q:'Lu_y',img:'b:ph10',a:2}]},
 {type:'sort',t:'/s/ or /ʃ/?',bins:['/s/ sea','/ʃ/ shell'],items:[['super',0],['Shane',1],['scared',0],['shark',1],['swimming',0],['fish',1],['seahorse',0],['ship',1],['starfish (star-)',0],['shell',1]]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: The trap',t:'The Explorers · The trap',src:'Student’s Book tr.62–63 · Track 066',audio:'sb066',
 how:'Nghe và đọc truyện. Con vật nào đuổi theo Horax?',
 comic:[['t1','Lucy: I can’t see a letter.|Ben: What about that giant shell over there?|Lucy: Good idea. Maybe the letter’s in there.|Ben: Let’s have a look.'],
  ['t2','Lucy: Hurry up, Ben. Is there a letter there?|Ben: No, I don’t think so.|Lucy: Let’s look in a different place.'],
  ['t3','Ben: Help, Lucy! I can’t get my arm out. I’m stuck.|Lucy: I’m sorry, Ben. I can’t open the shell.'],
  ['t4','Ben: Oh no! It’s Horax and Zelda.|Lucy: And a shark! I’m scared.|Horax: Come out, my beauty.'],
  ['t5','Zelda: I don’t think the shark is very happy with us, Horax.|Horax: What! Not me, you stupid shark. The children. Get the children!'],
  ['t6','Horax: Help! Help!|Ben: That shark doesn’t like Horax.|Lucy: No. I don’t think he was happy in Horax’s cage.'],
  ['t7','Ben: Thank you, octopus. You’re very helpful.|Lucy: Finally. Now we can go and find that letter.'],
  ['t8','Lucy: Look! Look at the fish.|Ben: It’s the letter S!|Lucy: Now we’ve got our fourth letter.']],
 ex:[
 {type:'mc',t:'Answer the question (Student’s Book tr.62).',items:[
  {q:'Which animal chases Horax?',o:['a shark','an octopus','a dolphin','a turtle'],a:0,m:['cá mập','bạch tuộc','cá heo','rùa biển']},
  {q:'What is the fourth letter?',o:['S','R','F','T'],a:0,m:['chữ S','chữ R','chữ F','chữ T']}
 ]},
 {type:'match',t:'Read and draw lines to make sentences (Student’s Book tr.63).',left:['Lucy and Ben','Ben','Horax','The shark','The octopus','The fish'],
  right:['has got a shark in a cage.','helps Ben escape.','gets stuck in a big shell.','make the letter S.','are looking for the letter.','doesn’t like Horax and Zelda.'],key:[4,2,0,5,1,3]},
 {type:'tf',t:'Read the story The trap again. Write t (true) or f (false) (Workbook tr.62).',items:[
  {q:'The next letter is in the giant shell.',a:false,ex:1,fix:'The fish make the letter S.'},
  {q:'Lucy can’t get her arm out of the giant shell.',a:false,fix:'Ben can’t get his arm out.'},
  {q:'The shark was in Horax’s cage.',a:true},
  {q:'The shark likes Horax and Zelda.',a:false,fix:'The shark doesn’t like Horax and Zelda.'},
  {q:'The octopus can’t help the children.',a:false,fix:'The octopus helps Ben.'},
  {q:'The fish make the letter S.',a:true}
 ]},
 {type:'order',t:'Put the lines in order (Workbook tr.62).',first:1,lines:['First Lucy and Ben dive down to a giant shell.','Ben can’t see a letter in the shell.','Then Ben can’t get his arm out of the shell.','They see Horax and Zelda and the shark.','Zelda says, ‘I don’t think the shark is very happy with us.’','The shark doesn’t get the children. It follows Horax and Zelda.','The octopus helps Ben to get his arm out.','Finally the children look at the fish and see the letter S.']},
 {type:'pick',t:'Which pictures are these from the story? Write the picture number (Workbook tr.62).',opts:['1','2','3','5','7'],items:[
  {q:'a',img:'b:sa',a:2},{q:'b',img:'b:sbb',a:0,ex:1},{q:'c',img:'b:sc',a:3},{q:'d',img:'b:sd',a:4},{q:'e',img:'b:se',a:1}]}
 ]},
{id:'rd2',tab:'Saved by dolphins',t:'Storytime · Saved by dolphins',src:'Student’s Book tr.64–65 · Track 068',audio:'sb068',split:true,
 how:'Đọc (và nghe) câu chuyện có thật về bé Kylie ở New Zealand, rồi làm bài bên phải.',
 text:'<img class="rimg r" src="img/dol1.jpg" alt=""><p><b>Saved by dolphins</b></p><p>Kylie Morgan is on holiday with her mum and dad on the North Island of New Zealand.</p><p>One morning, her dad asks, ‘Who wants to go for a swim in the sea?’</p><p>‘I do!’ says Kylie.</p><p>‘I want to sit on the beach and read my book,’ says her mum.</p><img class="rimg l" src="img/dol2.jpg" alt=""><p>Kylie and her dad are swimming in the sea. ‘Look!’ shouts Kylie. ‘There’s a dolphin.’</p><p>Soon, there are four big dolphins in the water next to them. They are swimming in circles around Kylie and her dad.</p><p>‘I think they want to play with us,’ says Kylie.</p><p>The circle of dolphins gets smaller and smaller. They are now very close to Kylie and her dad. Then, the dolphins start to hit their tails on the top of the water. Up and down, up and down.</p><p>‘This is fun,’ laughs Kylie. But her dad is worried. ‘Why are the dolphins doing this?’ he thinks. But he doesn’t say anything to Kylie.</p><img class="rimg r" src="img/dol3.jpg" alt=""><p>Then he sees something. Behind the dolphins, there is a big, grey fin swimming through the water. Kylie’s dad knows what it is. It’s the fin of a great white shark.</p><p>Great white sharks can be very big and they have hundreds of teeth in their huge mouths. They can swim very fast, and they eat other sea animals like fish, seals, turtles and birds.</p><p>Kylie’s dad knows all this. That is why he is scared. He pulls Kylie close to him but he still doesn’t say anything.</p><p>For ten minutes, Kylie’s dad watches the fin swimming around them. Then it swims away. The dolphins stop swimming in circles and Kylie and her dad can swim back to the beach.</p><img class="rimg l" src="img/dol4.jpg" alt=""><p>On the beach, Kylie’s dad tells Kylie and her mum about the shark.</p><p>‘Those dolphins really helped us!’ he says.</p>',
 ex:[
 {type:'gap',t:'Complete the sentences (Student’s Book tr.65).',items:[
  {q:'Kylie ___ is with her parents on holiday.',a:['Morgan'],ex:1},
  {q:'Kylie’s mum doesn’t want to go for a ___.',a:['swim']},
  {q:'Kylie sees some ___ in the sea.',a:['dolphins']},
  {q:'Kylie’s dad doesn’t tell her about the ___.',a:['shark']},
  {q:'The shark stays near them for ___ ___.',a:[['ten','10'],['minutes']]},
  {q:'Kylie’s dad thinks the dolphins ___ them.',a:['helped']}
 ]},
 {type:'gap',t:'Fact file: Great white shark (Student’s Book tr.65).',pic:'b:gwshark',items:[
  {q:'They can grow very ___.',a:['big']},{q:'They have ___ of teeth.',a:['hundreds']},{q:'They can swim very ___.',a:['fast']},{q:'They eat fish, ___, turtles and birds.',a:['seals']}]},
 {type:'mc',t:'Read and choose.',items:[
  {q:'How many dolphins are there?',o:['four','two','ten','one'],a:0,m:['bốn','hai','mười','một']},
  {q:'Why is Kylie’s dad scared?',o:['He sees the fin of a great white shark.','He can’t swim.','The dolphins are angry.','Kylie is lost.'],a:0,m:['Ông thấy vây của cá mập trắng lớn.','Ông không biết bơi.','Đàn cá heo tức giận.','Kylie bị lạc.']},
  {q:'What does the story teach us?',o:['Stay calm and think when in danger.','Always be scared in the sea.','Never swim with your dad.'],a:0,m:['Bình tĩnh và suy nghĩ khi gặp nguy hiểm.','Lúc nào cũng phải sợ biển.','Đừng bao giờ bơi cùng bố.']}
 ]}
 ]},
{id:'rd3',tab:'Elena & the dolphin',t:'Reading & Writing · Look at the pictures and write the words',src:'Workbook tr.65',split:true,
 how:'Nhìn 5 bức tranh và chọn cụm từ đúng cho mỗi tranh, rồi đọc câu chuyện mẫu.',
 text:'<div class="row" style="flex-wrap:wrap;gap:.4em"><img class="rimg" src="img/e1.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/e2.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/e3.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/e4.jpg" style="width:47%;float:none;margin:0"><img class="rimg" src="img/e5.jpg" style="width:47%;float:none;margin:0"></div><p><b>Words:</b> takes her to the beach · Elena and her dad are fishing · dolphin comes · falls in the sea · can’t swim · dad feeds dolphin · happy</p><p><b>Sample story:</b> Elena and her dad are fishing. They are happy. Then Elena falls in the sea. She can’t swim! A dolphin comes and takes her to the beach. Her dad feeds the dolphin a fish.</p>',
 ex:[
 {type:'pick',t:'Look at the pictures and write the words (Workbook tr.65).',opts:['Elena and her dad are fishing, happy','falls in the sea','can’t swim','dolphin comes, takes her to the beach','dad feeds dolphin'],items:[
  {q:'Picture 1',img:'b:e1',a:0,ex:1},{q:'Picture 2',img:'b:e2',a:1},{q:'Picture 3',img:'b:e3',a:2},{q:'Picture 4',img:'b:e4',a:3},{q:'Picture 5',img:'b:e5',a:4}]},
 {type:'order',t:'Put the story in order.',lines:['Elena and her dad are fishing. They are happy.','Then Elena falls in the sea.','She can’t swim!','A dolphin comes and takes her to the beach.','Her dad feeds the dolphin a fish.']}
 ]},
{id:'rd4',tab:'Our sick seas',t:'Think and learn · Our sick seas',src:'Student’s Book tr.67 · Track 071',audio:'sb071',split:true,
 how:'Nghe, đọc và chọn tiêu đề đúng cho mỗi đoạn (Pollution / Climate change). Rồi làm bài.',
 text:'<img class="rimg r" src="img/clown.jpg" alt=""><p><b>OUR SICK SEAS</b></p><p><b>Our seas are very important. Millions of sea creatures live in them. Sea plants make 50% of our oxygen and take 25% of our carbon dioxide. But our seas are in danger.</b></p><p><b>A</b> ________</p><p>The world is getting hotter and the ice at the north and south poles is melting (becoming water). Because there is more water in the sea, there are more floods and many cities by the sea are in danger.</p><p>The sea is also getting hotter. This is bad for coral reefs because the hotter water is killing the coral. The coral is losing its beautiful colours and turning white. Sea creatures can’t live in it any more and lots of starfish, seahorses and other fish are losing their homes.</p><p><b>B</b> ________</p><p>Plastic pollution is a big problem for our oceans. There is lots of plastic rubbish, like bags and cups, in the water. Sea creatures sometimes eat the plastic. Lots of fish now have plastic inside them.</p><p>There are lots of big boats and ships on our oceans. They take things like clothes, televisions, food and people around the world. There is pollution from their oil in the water. Fish and coral reefs are dying from this pollution. Ships can also hit coral reefs.</p>',
 ex:[
 {type:'pick',t:'Listen, read and write the words in the correct spaces (Student’s Book tr.67).',opts:['Climate change','Pollution'],items:[{q:'A',a:0},{q:'B',a:1}]},
 {type:'sort',t:'Write the words or phrases in the correct column (Workbook tr.67).',bins:['Climate change','Pollution'],items:[['world getting hotter',0],['plastic bags',1],['floods',0],['poles melting',0],['big boats',1],['sea creatures eat plastic',1]]},
 {type:'mc',t:'Circle the correct words (Workbook tr.67).',items:[
  {q:'Sea plants give us ___.',o:['oxygen','pollution'],a:0,m:['khí ô-xy','sự ô nhiễm']},
  {q:'Cities by the sea are in danger because there is ___ water in the sea.',o:['more','less'],a:0,m:['nhiều hơn','ít hơn']},
  {q:'___ water is bad for corals.',o:['Hot','Cold'],a:0,m:['Nước nóng','Nước lạnh']},
  {q:'Fish are losing their homes because coral ___.',o:['is turning white','has beautiful colours'],a:0,m:['đang chuyển sang màu trắng','có màu sắc đẹp']},
  {q:'Sea creatures die because ___ eat plastic.',o:['they','we'],a:0,m:['chúng (sinh vật biển)','chúng ta']},
  {q:'Big boats are ___ for our seas.',o:['good','bad'],a:1,m:['tốt','xấu, có hại']}
 ]}
 ]},
{id:'rd5',tab:'Paul then & now',t:'Environmental studies · Paul in 1990 and today',src:'Workbook tr.66',split:true,
 how:'Nhìn 2 bức tranh Paul năm 1990 và hôm nay. Hoàn thành câu với was / were / is / isn’t / are / aren’t.',
 text:'<img class="rimg" src="img/p1990.jpg" alt="" style="width:48%"><img class="rimg" src="img/ptoday.jpg" alt="" style="width:48%"><p><b>In 1990 …</b> the beach was clean. People were in the sea. There were fish and dolphins in the sea too. Paul was happy.</p><p><b>Today …</b> the beach isn’t clean. There is rubbish on the beach. There aren’t any fish in the sea. Paul isn’t happy.</p><hr><div class="row" style="flex-wrap:wrap;gap:.3em"><img class="rimg" src="img/s1.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/s2.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/s3.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/s4.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/s5.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/s6.jpg" style="width:31%;float:none;margin:0"></div>',
 ex:[
 {type:'gap',t:'Look at the pictures of Paul in 1990 and today. Complete the sentences (Workbook tr.66).',items:[
  {q:'In 1990 … the beach ___ clean.',a:['was'],ex:1},{q:'In 1990 … people ___ in the sea.',a:['were']},{q:'In 1990 … there ___ fish and dolphins in the sea too.',a:['were']},{q:'In 1990 … Paul ___ happy.',a:['was']},
  {q:'Today … the beach ___ clean.',a:['isn’t','is not']},{q:'Today … there ___ rubbish on the beach.',a:['is','’s']},{q:'Today … there ___ any fish in the sea.',a:['aren’t','are not']},{q:'Today … Paul ___ happy.',a:['isn’t','is not']}
 ]},
 {type:'pick',t:'Look and match the pictures to the happy or angry faces (Workbook tr.66).',opts:['😃 happy','😡 angry'],items:[
  {q:'1',img:'b:s1',a:1},{q:'2',img:'b:s2',a:0,ex:1},{q:'3',img:'b:s3',a:1},{q:'4',img:'b:s4',a:0},{q:'5',img:'b:s5',a:1},{q:'6',img:'b:s6',a:0}]}
 ]},
{id:'rd6',tab:'Charlotte’s Saturday',t:'Revision · Charlotte’s Saturday',src:'Workbook tr.68',split:true,
 how:'Nối câu hỏi với câu trả lời. Sau đó đọc đoạn văn về Charlotte và tìm lỗi sai.',
 text:'<img class="rimg r" src="img/charlotte.jpg" alt=""><ol class="kq"><li>Where were you on Saturday afternoon, Charlotte?</li><li>Who was with you?</li><li>Was the film good?</li><li>What was it about?</li><li>Were you at Ruby’s birthday party on Saturday evening?</li><li>Why not?</li></ol><p><b>Read about Charlotte (có lỗi sai):</b></p><p><i>On Saturday morning Charlotte was at the cinema. She was with her mum. The film wasn’t very good. It was about two girls. They become best friends. In the evening Charlotte was at Ruby’s birthday party.</i></p>',
 ex:[
 {type:'match',t:'Match the questions with the answers (Workbook tr.68).',left:['Where were you on Saturday afternoon, Charlotte?','Who was with you?','Was the film good?','What was it about?','Were you at Ruby’s birthday party on Saturday evening?','Why not?'],
  right:['Yes, it was.','I was at the cinema.','No, I wasn’t.','I was too tired.','It was about a girl and a boy. They become best friends.','My dad.'],key:[1,5,0,4,2,3],ex:1},
 {type:'gap',t:'Underline the mistakes. Then write the correct sentences (Workbook tr.68).',items:[
  {q:'On Saturday morning → On Saturday ___ Charlotte was at the cinema.',a:['afternoon'],ex:1},
  {q:'She was with her mum. → She was with her ___.',a:['dad']},
  {q:'The film wasn’t very good. → The film ___ very good.',a:['was']},
  {q:'It was about two girls. → It was about a girl and a ___.',a:['boy']},
  {q:'In the evening Charlotte was at Ruby’s party. → In the evening Charlotte ___ at Ruby’s party.',a:['wasn’t','was not']}
 ]}
 ]},
{id:'rd7',tab:'Turtles',t:'Think and write · Sea creatures',src:'Student’s Book tr.69',split:true,
 how:'Đọc bài viết về rùa biển của bạn nhỏ, rồi làm bài. Mẹo viết: ghi chú trước giúp em viết dễ hơn!',
 text:'<img class="rimg" src="img/turtles.jpg" alt="" style="width:100%"><p><b>TURTLES</b></p><p>I like turtles. They are beautiful. They are green, yellow, grey and brown. They live in the sea, rivers or lakes. They eat plants and small animals. Turtles lay eggs on beaches. They put their eggs into the sand. The baby turtles swim. Turtles usually live for 40–70 years, but they can live up to 175 years.</p><p><b>Notes – Animal: turtle</b><br>• look like? brown, green, yellow, grey, four legs, hard shell<br>• live? in water (salt water and fresh water)<br>• young? lay eggs in the sand on the beach, then go away, babies open egg, start to swim<br>• how long? 40–70 years, but the oldest turtle is about 175 years old!<br>• other facts: turtles have got very good eyes, and they haven’t got ears.</p>',
 ex:[
 {type:'mc',t:'Read and choose.',items:[
  {q:'Where do turtles lay eggs?',o:['on beaches, in the sand','in the sea','in trees','in rivers'],a:0,m:['trên bãi biển, trong cát','dưới biển','trên cây','dưới sông']},
  {q:'What do turtles eat?',o:['plants and small animals','only fish','plastic','sharks'],a:0,m:['cây cỏ và động vật nhỏ','chỉ có cá','nhựa','cá mập']},
  {q:'How long can turtles live?',o:['up to 175 years','10 years','40 days','1,000 years'],a:0,m:['đến 175 năm','10 năm','40 ngày','1.000 năm']},
  {q:'Which is true?',o:['Turtles haven’t got ears.','Turtles have got bad eyes.','Turtles haven’t got a shell.'],a:0,m:['Rùa không có tai.','Rùa mắt kém.','Rùa không có mai.']}
 ]},
 {type:'match',t:'Look and draw lines to make sentences (Workbook tr.69).',left:['There were','The dolphin','Where was she','Where was my bag?'],
  right:['was in the sea.','Under the table.','many seahorses in the sea.','at four o’clock?'],key:[2,0,3,1],ex:1}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:sea',q:'Look at the picture. What sea animals can you see?',m:'I can see dolphins, a seal, a turtle, an octopus, starfish, a shell and seahorses.',k:['dolphin','octopus','starfish'],ctx:'Under the sea: dolphins, a seal, a turtle, an octopus, an anchor, starfish, a shell, seahorses. Ben and Lucy are diving.'},
{pic:'b:woctopus',q:'What does an octopus look like?',m:'It’s orange. It has got eight arms and two big eyes.',k:['eight arms','has got'],ctx:'A cartoon orange octopus with eight arms.'},
{pic:'b:crocorox',q:'Describe the Crocorox. What was it like?',m:'Its face was square and ugly. Its eyes were small and red. Its teeth were long and horrible.',k:['was','were'],ctx:'Song monster Crocorox: square ugly face, small red eyes, long horrible teeth, scales on its head. Use was/were.'},
{pic:'b:cake4',q:'Where was Bob at three o’clock?',m:'He was at the cinema.',k:['was','cinema'],ctx:'Bob and his mum Judy at the cinema with popcorn.'},
{pic:'b:cake3',q:'Were Spike and Alice at the beach?',m:'No, they weren’t. They were at the swimming pool.',k:['weren’t','swimming pool'],ctx:'Spike the dog and Alice at the swimming pool.'},
{q:'Where were you yesterday at five o’clock?',m:'I was at home. I was with my mum.',k:['I was','at'],ctx:'Personal question. Answer with I was + place.'},
{q:'Were you at the beach last summer? Were there any dolphins?',m:'Yes, I was. No, there weren’t any dolphins, but there were lots of shells.',k:['was','were'],ctx:'Personal question with short answers Yes, I was / No, I wasn’t and there was/were.'},
{pic:'b:t3',q:'What is the problem? How does Ben feel?',m:'Ben can’t get his arm out of the shell. He is stuck and scared.',k:['stuck','arm','shell'],ctx:'Story: Ben’s arm is stuck in a giant shell under the sea. Lucy can’t open the shell.'},
{pic:'b:dol3',q:'Why is Kylie’s dad worried?',m:'He is worried because there is a great white shark near them.',k:['shark','worried','because'],ctx:'Story: Kylie’s dad sees the fin of a great white shark behind the dolphins.'},
{pic:'b:pp',q:'How do people endanger the sea?',m:'There is lots of plastic and oil in the sea. The ice is melting and the coral reefs are dying.',k:['plastic','pollution','oil'],ctx:'Photos: plastic pollution, oil pollution, coral reef dying, ice melting.'},
{q:'Tell me about your favourite sea animal. What does it look like? Where does it live? What does it eat?',m:'My favourite sea animal is the dolphin. It is grey and very clever. It lives in the sea. It eats fish.',k:['live','eat'],free:true,ctx:'Open question: describe a sea creature (looks, home, food, facts).'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Hôm qua tớ ở bãi biển.',a:['I was at the beach yesterday.','I was on the beach yesterday.','Yesterday I was at the beach.']},
{vi:'Họ không ở rạp chiếu phim.',a:['They weren’t at the cinema.','They were not at the cinema.']},
{vi:'Ngày xưa có rất nhiều con cóc vàng ở Costa Rica.',a:['Many years ago there were many golden toads in Costa Rica.','A long time ago there were lots of golden toads in Costa Rica.']},
{vi:'Năm 1987 trời rất nóng.',a:['It was very hot in 1987.','In 1987 it was very hot.']},
{vi:'Bạn có ở dưới biển không? – Không, tớ không.',a:['Were you in the sea? No, I wasn’t.','Were you in the sea? No, I was not.']},
{vi:'Có con cá mập nào không? – Không, không có.',a:['Was there a shark? No, there wasn’t.','Was there a shark? No, there was not.']},
{vi:'Chiều thứ Bảy bạn ở đâu?',a:['Where were you on Saturday afternoon?']},
{vi:'Con bạch tuộc có tám cái chân.',a:['The octopus has got eight arms.','An octopus has got eight arms.','The octopus has eight arms.','An octopus has eight legs.','The octopus has got eight legs.']},
{vi:'Tay của tớ bị kẹt rồi!',a:['My arm is stuck!','I’m stuck!','My hand is stuck!']},
{vi:'Đàn cá heo đã giúp chúng ta.',a:['The dolphins helped us.','Those dolphins helped us.']},
{vi:'Rác nhựa rất có hại cho sinh vật biển.',a:['Plastic rubbish is very bad for sea creatures.','Plastic is very bad for sea creatures.','Plastic pollution is very bad for sea animals.']},
{vi:'Ôi không! Tớ sợ quá!',a:['Oh no! I’m scared!','Oh no! I am scared!','Oh no! I’m so scared!']},
{vi:'Viết 4–5 câu về thứ Bảy vừa rồi của em: em ở đâu, với ai, có những gì (dùng was / were / wasn’t / weren’t).',a:['On Saturday I was at the beach with my family. The sea was blue and beautiful. There were lots of shells. There weren’t any sharks. I was very happy.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'Wow! Look! A dolphin! And over there, a turtle.'},
{w:'Ben',s:'That octopus looks clever. Let’s follow it!'},
{w:'Lucy',s:'I can’t see a letter.'},
{w:'Ben',s:'Help, Lucy! I can’t get my arm out. I’m stuck.'},
{w:'Lucy',s:'I’m sorry, Ben. I can’t open the shell.'},
{w:'Lucy',s:'And a shark! I’m scared.'},
{w:'Ben',s:'Thank you, octopus. You’re very helpful.'},
{w:'Lucy',s:'Now we’ve got our fourth letter.'},
{img:'b:toad',s:'Many years ago there were many golden toads in Costa Rica.'},
{img:'b:megalodon',s:'Megalodons were very big. They weren’t very fast.'},
{img:'b:crocorox',s:'Its eyes were small and red. There were scales on its head.'},
{img:'b:cake1',s:'Were you on the beach, Greg? Yes, I was.'},
{img:'b:dol4',s:'Those dolphins really helped us!'},
{img:'b:phonics',s:'Shane is super scared. There’s a shark in the swimming pool.'}
]
};
