/* Super Minds 3 (Second Edition, Cambridge) · Unit 7 · In the hospital
   Student's Book tr. 82–93 · Workbook tr. 82–93 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u07',no:7,book:'Super Minds 3',title:'In the hospital',vi:'Ở bệnh viện',page:'Student’s Book tr. 82–93 · Workbook tr. 82–93',
bq:'What keeps us healthy?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['earache','/ˈɪəreɪk/','n','đau tai','b:w4'],['headache','/ˈhedeɪk/','n','đau đầu','b:w8'],
['cold','/kəʊld/','n','cảm lạnh','b:w7'],['toothache','/ˈtuːθeɪk/','n','đau răng','b:w6'],
['stomach-ache','/ˈstʌmək eɪk/','n','đau bụng','b:w1'],['cough','/kɒf/','n','ho','b:w2'],
['doctor','/ˈdɒktə/','n','bác sĩ','b:w5'],['nurse','/nɜːs/','n','y tá','b:w3'],
['hospital','/ˈhɒspɪtl/','n','bệnh viện','b:hosp'],['medicine','/ˈmedsn/','n','thuốc','b:b3'],
['wheelchair','/ˈwiːltʃeə/','n','xe lăn','b:bf2'],['crutches','/ˈkrʌtʃɪz/','n','nạng','b:bf4'],
['operation','/ˌɒpəˈreɪʃn/','n','ca phẫu thuật','b:bf2'],['injection','/ɪnˈdʒekʃn/','n','mũi tiêm','b:h7'],
['trick','/trɪk/','n','trò lừa','b:h4'],['message','/ˈmesɪdʒ/','n','tin nhắn','b:hosp'],
['healthy food','/ˈhelθi fuːd/','n','đồ ăn lành mạnh','b:hf'],['unhealthy food','/ʌnˈhelθi fuːd/','n','đồ ăn không lành mạnh','b:uf'],
['exercise','/ˈeksəsaɪz/','n, v','tập thể dục','b:ex1'],['sleep','/sliːp/','n, v','ngủ, giấc ngủ','b:sleep'],
['rest','/rest/','n, v','nghỉ ngơi','b:rest'],['fresh air','/ˌfreʃ ˈeə/','n','không khí trong lành','b:fresh'],
['play – played','/pleɪd/','v','chơi – đã chơi','b:hb'],['jump – jumped','/dʒʌmpt/','v','nhảy – đã nhảy','b:hb'],
['land – landed','/ˈlændɪd/','v','tiếp đất – đã tiếp đất','b:hc'],['shout – shouted','/ˈʃaʊtɪd/','v','hét – đã hét','b:he'],
['wake up – woke up','/wəʊk ʌp/','v','thức dậy – đã thức dậy','b:mil1'],['feel – felt','/felt/','v','cảm thấy – đã cảm thấy','b:mil2'],
['have – had','/hæd/','v','có – đã có','b:b1'],['go – went','/went/','v','đi – đã đi','b:b4'],
['give – gave','/ɡeɪv/','v','đưa – đã đưa','b:b3'],['say – said','/sed/','v','nói – đã nói','b:mil3']
],
/* ============ GRAMMAR (Language focus SB tr.83, 85, 125 + WB tr.83–85) ============ */
G:[
{id:'g1',tab:'Past simple -ed',t:'Past simple · regular verbs · played · jumped · landed',rt:'Quá khứ đơn: động từ có quy tắc (+ed)',
 rule:'Kể việc đã xảy ra (yesterday, last week …): động từ + <b>-ed</b>:<br>• play → <b>played</b>, look → <b>looked</b>, shout → <b>shouted</b>: {{Greg was in the garden and looked up at the tree.}}<br>• tận cùng -e → + d: smile → <b>smiled</b>, like → <b>liked</b>: {{Gina smiled and said, OK. That looks fun!}}<br>• phụ âm + y → -ied: study → <b>studied</b> · phụ âm cuối gấp đôi: stop → <b>stopped</b><br>Cách đọc -ed: /t/ jumped, looked · /d/ played, smiled · /ɪd/ landed, shouted, wanted<br>{{They jumped down from the tree, down into the pool.}} {{They landed in the water.}}',
 items:[
 {t:'mc',q:'Yesterday, Harry ___ basketball.',pic:'b:hb',o:['played','plays','playing','play'],a:0,s:'Yesterday, Harry played basketball.',m:['đã chơi','chơi (hiện tại)','đang chơi','chơi'],why:'Yesterday → quá khứ'},
 {t:'mc',q:'He ___ up high.',pic:'b:hb',o:['jumped','jumps','jump','jumping'],a:0,s:'He jumped up high.',m:['đã nhảy','nhảy (ngôi 3)','nhảy','đang nhảy']},
 {t:'mc',q:'He ___ on the floor.',pic:'b:ha',o:['landed','lands','land','landing'],a:0,s:'He landed on the floor.',m:['đã ngã xuống','rơi (hiện tại)','rơi','đang rơi']},
 {t:'mc',q:'‘Ouch!’ he ___.',pic:'b:he',o:['shouted','shouts','shout','shouting'],a:0,s:'‘Ouch!’ he shouted.',m:['đã hét','hét (hiện tại)','hét','đang hét']},
 {t:'mc',q:'‘Your arm is OK,’ the doctor ___.',pic:'b:hd',o:['smiled','smileed','smiling','smiles'],a:0,s:'‘Your arm is OK,’ the doctor smiled.',m:['đã mỉm cười','sai chính tả','đang cười','cười (hiện tại)'],why:'smile → smiled (chỉ thêm d)'},
 {t:'mc',q:'Greg was in the garden and ___ up at the tree.',o:['looked','looks','look','looking'],a:0,s:'Greg was in the garden and looked up at the tree.',m:['đã nhìn','nhìn (hiện tại)','nhìn','đang nhìn']},
 {t:'mc',q:'Yesterday my friend and I ___ in the park.',pic:'b:k1',o:['were','was','are','be'],a:0,s:'Yesterday my friend and I were in the park.',m:['(we → were)','(I/he)','(hiện tại)','sai']},
 {t:'tf',q:'“visit” → “visited” ở quá khứ.',a:true},
 {t:'tf',q:'“phone” → “phoneed” ở quá khứ.',a:false,fix:'phone → phoned (chỉ thêm d).'},
 {t:'type',q:'On Sunday, Sue ___ (visit) her grandma.',ans:['visited'],s:'On Sunday, Sue visited her grandma.'},
 {t:'type',q:'Jonathan ___ (look) at its eyes.',ans:['looked'],s:'Jonathan looked at its eyes.'},
 {t:'type',q:'‘Go away!’ he ___ (shout).',ans:['shouted'],s:'‘Go away!’ he shouted.'},
 {t:'type',q:'Sue and her grandma ___ (listen) to a piano concert together.',ans:['listened'],s:'Sue and her grandma listened to a piano concert together.'},
 {t:'sort',bins:['/t/ walked','/d/ phoned','/ɪd/ hated'],items:[['liked',0],['played',1],['jumped',0],['landed',2],['shouted',2],['smiled',1],['wanted',2],['listened',1],['looked',0]]},
 {t:'order',s:'I watched a film and played tennis.',pic:'b:patient',vi:'Tớ đã xem phim và chơi quần vợt.'},
 {t:'order',s:'They landed in the water.',vi:'Chúng rơi xuống nước.'},
 {t:'order',s:'What happened yesterday?',vi:'Hôm qua đã có chuyện gì?'}
 ]},
{id:'g2',tab:'Irregular verbs',t:'Past simple · irregular verbs · woke up · felt · had · went · gave · said',rt:'Quá khứ đơn: động từ bất quy tắc',
 rule:'Một số động từ KHÔNG thêm -ed mà đổi hẳn (phải học thuộc):<br>wake up → <b>woke up</b> · feel → <b>felt</b> · have → <b>had</b> · go → <b>went</b> · give → <b>gave</b> · say → <b>said</b> · eat → <b>ate</b> · get → <b>got</b> · take → <b>took</b> · see → <b>saw</b> · be → <b>was / were</b><br>{{Greg woke up about half past eight.}} {{He felt bad. He had a stomach-ache.}} {{You had too many flies, Mum said.}} {{She gave him a drink and he went back to bed.}}',
 items:[
 {t:'mc',q:'Greg ___ up about half past eight.',o:['woke','waked','wake','wakes'],a:0,s:'Greg woke up about half past eight.',m:['đã thức dậy','sai (bất quy tắc)','thức dậy','thức dậy (ngôi 3)']},
 {t:'mc',q:'He ___ bad.',o:['felt','feeled','feel','feels'],a:0,s:'He felt bad.',m:['đã cảm thấy','sai','cảm thấy','cảm thấy (ngôi 3)']},
 {t:'mc',q:'He ___ a stomach-ache.',o:['had','haved','has','have'],a:0,s:'He had a stomach-ache.',m:['đã bị','sai','bị (hiện tại)','bị']},
 {t:'mc',q:'‘You had too many flies,’ Mum ___.',o:['said','sayed','says','say'],a:0,s:'‘You had too many flies,’ Mum said.',m:['đã nói','sai','nói (hiện tại)','nói']},
 {t:'mc',q:'She ___ him a drink.',o:['gave','gived','gives','give'],a:0,s:'She gave him a drink.',m:['đã đưa','sai','đưa (hiện tại)','đưa']},
 {t:'mc',q:'He ___ back to bed.',o:['went','goed','goes','go'],a:0,s:'He went back to bed.',m:['đã đi','sai','đi (hiện tại)','đi']},
 {t:'mc',q:'Yesterday I woke up early. I felt terrible. I had a bad ___.',pic:'b:b1',o:['headache','doctor','medicine','school'],a:0,s:'I had a bad headache.',m:['đau đầu','bác sĩ','thuốc','trường học']},
 {t:'mc',q:'I went to see the ___ with my dad.',pic:'b:b2',o:['doctor','headache','school','medicine'],a:0,s:'I went to see the doctor with my dad.',m:['bác sĩ','đau đầu','trường học','thuốc']},
 {t:'mc',q:'She gave me some ___.',pic:'b:b3',o:['medicine','doctor','school','headache'],a:0,s:'She gave me some medicine.',m:['thuốc','bác sĩ','trường học','đau đầu']},
 {t:'mc',q:'‘No ___ today,’ she said. ‘Great,’ I said. ‘No problem,’ said my dad. ‘Today is Saturday.’',pic:'b:b4',o:['school','medicine','doctor','headache'],a:0,s:'No school today.',m:['trường học (hôm nay khỏi đi học)','thuốc','bác sĩ','đau đầu']},
 {t:'tf',q:'go → went',a:true},
 {t:'tf',q:'feel → feeled',a:false,fix:'feel → felt'},
 {t:'type',q:'The girl ___ (eat) a big apple cake.',pic:'b:s1',ans:['ate'],s:'The girl ate a big apple cake.'},
 {t:'type',q:'She ___ (get) a stomach-ache.',pic:'b:sbb',ans:['got'],s:'She got a stomach-ache.'},
 {t:'type',q:'Joe Freeze ___ (have) a terrible headache.',pic:'b:joe',ans:['had'],s:'Joe Freeze had a terrible headache.'},
 {t:'type',q:'His father ___ (give) him some medicine.',pic:'b:joe',ans:['gave'],s:'His father gave him some medicine.'},
 {t:'order',s:'Last Saturday Joe woke up at half past eight.',pic:'b:joe',vi:'Thứ Bảy tuần trước Joe thức dậy lúc 8 rưỡi.'},
 {t:'order',s:'Joe had some ice cream and he felt better.',pic:'b:joe',vi:'Joe ăn một ít kem và cậu ấy thấy khoẻ hơn.'},
 {t:'order',s:'First she ate a big apple cake.',pic:'b:s1',vi:'Đầu tiên cô bé ăn một cái bánh táo to.'}
 ]},
{id:'g3',tab:'At the doctor’s',t:'What’s the matter? · I’ve got a … · You have to …',rt:'Ở phòng khám: hỏi và nói về bệnh',
 rule:'Bác sĩ: {{What’s the matter?}} {{What happened?}} {{Let me see.}} {{You have to take some medicine.}} {{You have to drink lots of water.}} {{You have to stay in bed.}}<br>Bệnh nhân: {{I’ve got a headache.}} {{I’ve got stomach-ache.}} {{I’ve got a pain in my leg.}} {{I jumped and landed on my arm.}}<br>Bệnh tật với <b>a</b>: a headache, a cold, a cough, (a) stomach-ache, (a) toothache, (an) earache.',
 items:[
 {t:'mc',q:'Doctor: What’s the matter? Patient: ___',pic:'b:headboy',o:['I’ve got a headache.','Yes, I’d like that.','It’s nothing serious.','You have to rest.'],a:0,s:'I’ve got a headache.',m:['Cháu bị đau đầu.','Vâng, cháu thích.','Không có gì nghiêm trọng.','Cháu phải nghỉ ngơi.']},
 {t:'mc',q:'Doctor: Hello, Emma. How are you? Emma: ___',pic:'b:doc89',o:['I’m not very well this morning.','I’m watching a film.','I’m Claire’s sister.'],a:0,s:'I’m not very well this morning.',m:['Sáng nay cháu không khoẻ lắm.','Cháu đang xem phim.','Cháu là em gái Claire.']},
 {t:'mc',q:'Doctor: What’s the matter? Have you got stomach-ache? Emma: ___',pic:'b:doc89',o:['No, thank you. I don’t want one.','No, I’ve got a headache.','Yes, thank you.'],a:1,s:'No, I’ve got a headache.',m:['Không, cảm ơn. Cháu không muốn.','Không, cháu bị đau đầu.','Vâng, cảm ơn.']},
 {t:'mc',q:'Doctor: Would you like a cup of tea? Emma: ___',pic:'b:doc89',o:['Yes, I had some tea this morning.','No, thanks. I’d like some orange juice.','Well, I like hamburgers a lot.'],a:1,s:'No, thanks. I’d like some orange juice.',m:['Vâng, sáng nay cháu uống trà rồi.','Không ạ. Cháu muốn nước cam.','À, cháu rất thích hamburger.']},
 {t:'mc',q:'Doctor: Do you want a comic? Emma: ___',pic:'b:doc89',o:['Yes, please.','OK, it is.','Yes, I had.'],a:0,s:'Yes, please.',m:['Vâng ạ.','Được, đúng vậy.','Vâng, cháu đã có.']},
 {t:'mc',q:'Doctor: Can I give you some medicine? Emma: ___',pic:'b:doc89',o:['He can give me one.','I can give you one.','Yes, I’d like that. Thanks.'],a:2,s:'Yes, I’d like that. Thanks.',m:['Ông ấy có thể đưa cháu.','Cháu có thể đưa bác.','Vâng, cháu cảm ơn.']},
 {t:'tf',q:'“What’s the matter?” is a question from the doctor.',a:true},
 {t:'tf',q:'“You have to rest.” is what the patient says.',a:false,fix:'The doctor says it.'},
 {t:'type',q:'What’s the ___? – I’ve got a cough.',ans:['matter'],s:'What’s the matter? I’ve got a cough.'},
 {t:'type',q:'You have ___ stay in bed.',ans:['to'],s:'You have to stay in bed.'},
 {t:'order',s:'What’s the matter with me?',vi:'Tôi bị làm sao vậy?'},
 {t:'order',s:'You’ve got stomach-ache.',vi:'Bạn bị đau bụng.'},
 {t:'order',s:'You have to take some medicine.',vi:'Cháu phải uống thuốc.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Grandpa is ill',t:'Ben gets a message',src:'Student’s Book tr.82 · Track 086',audio:'sb086',pic:'b:hosp',
 how:'Nghe và sửa các câu sai. Từ vựng của bài (Track 085) ở nút thứ hai.',audio2:'sb085',a2label:'🔤 Từ vựng · Track 085',
 script:'Ben: I’ve just got a message. My grandpa is ill.\nLucy: What’s the matter?\nBen: I don’t know, but it’s more than just a headache or cold. He’s in hospital!\nLucy: Oh no! Let’s go there immediately.\nBen: Yes, the last clues can wait.\n\nLucy: Excuse me, nurse. We’ve got a message.\nBen: It says my grandpa’s in hospital. He’s in room 209.\nNurse: 209 is upstairs.\nBen: Thanks. Is there a lift?\nNurse: Yes, it’s over there.\nLucy: Thanks.\nNurse: That’s alright. I hope your grandpa gets better soon.\nDoctor: Come with me. The room is upstairs.\nBen: Thanks, doctor. Let’s take the lift!\n\n(Track 085)\n1 earache 2 headache 3 cold 4 toothache 5 stomach-ache 6 cough 7 doctor 8 nurse',
 ex:[
 {type:'gap',t:'Listen and correct the sentences (Student’s Book tr.82).',items:[
  {q:'The message says Lucy’s dad is in the hospital. → The message says ___ ___ is in the hospital.',a:[['Ben’s','Bens'],['grandpa','grandfather']]},
  {q:'Grandpa’s room is downstairs. → Grandpa’s room is ___.',a:['upstairs']},
  {q:'The nurse shows them where the room is. → The ___ shows them where the room is.',a:['doctor']},
  {q:'Ben and Lucy walk up the stairs. → Ben and Lucy take the ___.',a:['lift']}
 ]},
 {type:'pick',t:'Look at the picture. Which number is it? (Student’s Book tr.82)',opts:['1','2','3','4','5','6','7','8'],items:[
  {q:'earache',img:'b:w4',a:0,ex:1},{q:'headache',img:'b:w8',a:1},{q:'cold',img:'b:w7',a:2},{q:'toothache',img:'b:w6',a:3},
  {q:'stomach-ache',img:'b:w1',a:4},{q:'cough',img:'b:w2',a:5},{q:'doctor',img:'b:w5',a:6},{q:'nurse',img:'b:w3',a:7}]}
 ]},
{id:'l2',tab:'Harry',t:'Listen and number the pictures · Harry’s basketball',src:'Student’s Book tr.83 · Track 087',audio:'sb087',
 how:'Nghe câu chuyện của Harry và đánh số các bức tranh. Bài “Watch, listen and say” (Track 088) ở nút thứ hai.',audio2:'sb088',a2label:'🗣️ Language focus · Track 088',
 script:'1 Yesterday, Harry and his friends played basketball.\n2 Harry jumped up high.\n3 He landed on the floor.\n4 ‘Ouch!’ shouted Harry.\n5 ‘Your arm is OK,’ the doctor smiled.\n\n(Track 088)\nGreg was in the garden and looked up at the tree.\nGreg shouted, ‘Gina, come and climb with me!’\nGina smiled and said, ‘OK. That looks fun!’\nThey climbed, then they rested in the hot, hot sun.\nThey jumped down from the tree, down into the pool.\nThey landed in the water – it was nice and cool.',
 ex:[
 {type:'pick',t:'Listen and number the pictures (Student’s Book tr.83).',opts:['1','2','3','4','5'],items:[
  {q:'a',img:'b:ha',a:3},{q:'b',img:'b:hb',a:1},{q:'c',img:'b:hc',a:0},{q:'d',img:'b:hd',a:4},{q:'e',img:'b:he',a:2}]},
 {type:'bank',t:'Look at Activity 1 again and write the correct words (Student’s Book tr.83).',bank:['played','shouted','landed','jumped'],items:[
  {q:'Yesterday, Harry ___ basketball.',a:['played']},{q:'He ___ up high.',a:['jumped']},{q:'He ___ on the floor.',a:['landed']},{q:'‘Ouch!’ he ___.',a:['shouted']}]}
 ]},
{id:'l3',tab:'Song',t:'Song · An apple’s good for you',src:'Student’s Book tr.84 · Track 089 (karaoke: Track 090)',audio:'sb089',audio2:'sb090',a2label:'🎤 Karaoke (Track 090)',pic:'b:song',
 how:'Nghe và nối mỗi tranh (1–3) với chuyện xảy ra với cô bé (a–c). Rồi hát theo bản karaoke!',
 script:'The doctor always tells me,\n‘An apple’s good for you.’\nWell listen to my story.\nIt isn’t always true.\n\nI was in the kitchen,\nThere was apple cake,\nI swallowed it but it was big,\nI’ve got stomach-ache.\n\nIt’s not true! It’s not true!\nIt isn’t always true.\nWhat the doctor tells me,\nisn’t always true!\n\nI was at the apple farm,\nI looked up at a snake!\nI walked into an apple tree,\nMy head now really aches.\n\nIt’s not true! It’s not true! …\n\nI was at the market\nWith my family,\nI took a box of apples but\nThey landed on my knee.\n\nIt’s not true! It’s not true! …',
 ex:[
 {type:'pick',t:'Listen and match (Student’s Book tr.84).',opts:['a – her knee','b – stomach-ache','c – her head'],items:[
  {q:'1 – in the kitchen (apple cake)',img:'b:s1',a:1},{q:'2 – at the apple farm (a snake)',img:'b:s2',a:2},{q:'3 – at the market (a box of apples)',img:'b:s3',a:0}]},
 {type:'bank',t:'Remember the song. Write the words (Workbook tr.84).',bank:['swallowed','walked','got','landed','looked up','was','was'],items:[
  {q:'The girl ___ in the kitchen.',a:['was'],ex:1},{q:'There ___ a big apple cake in the kitchen, too.',a:['was']},{q:'She ___ the big cake …',a:['swallowed']},
  {q:'… and then ___ a stomach-ache.',a:['got']},{q:'She was at a farm and ___ at a snake.',a:['looked up']},{q:'Then she ___ into a tree.',a:['walked']},{q:'At the market a box of apples ___ on her knee.',a:['landed']}]}
 ]},
{id:'l4',tab:'Greg’s bad day',t:'Watch, listen and say · Irregular verbs',src:'Student’s Book tr.85 · Track 091',audio:'sb091',pic:'b:mil2',
 how:'Nghe Greg kể chuyện bị đau bụng. Sau đó viết dạng quá khứ của động từ.',
 script:'Greg woke up about half past eight.\nHe felt bad. He had a stomach-ache.\n‘You had too many flies,’ Mum said.\nShe gave him a drink and he went back to bed.',
 ex:[
 {type:'pick',t:'Look at Activity 1 again. Write the past form of the verbs (Student’s Book tr.85).',opts:['woke','felt','had','went','gave','said'],items:[
  {q:'wake up → ___ up',a:0},{q:'feel →',a:1},{q:'have →',a:2},{q:'go →',a:3},{q:'give →',a:4},{q:'say →',a:5}]},
 {type:'gap',t:'Listen and complete.',items:[
  {q:'Greg ___ up about half past eight.',a:['woke']},{q:'He ___ bad. He ___ a stomach-ache.',a:[['felt'],['had']]},{q:'She ___ him a drink and he ___ back to bed.',a:[['gave'],['went']]}]}
 ]},
{id:'l5',tab:'Dialogues',t:'Are you alright? · Leave me alone!',src:'Workbook tr.87 · Track 028',audio:'wb028',pic:'b:bike87',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Man: Oh dear! What happened to you?\n  Boy: I fell off my bike.\n  Man: Are you alright?\n  Boy: I’m fine, but my bike isn’t!\n2 Fred: I want to play.\n  Katie: I’m busy. Can’t you see?\n  Fred: But I’m bored. Please play with me.\n  Katie: Leave me alone!',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.87).',items:[
  {q:'Man: ___ ___ ___? · Tom: I’m fine, but my bike isn’t!',a:[['Are'],['you'],['alright','all right']]},
  {q:'Katie: ___ ___ ___!',a:[['Leave'],['me'],['alone']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'What happened to Tom?',pic:'b:bike87',o:['He fell off his bike.','He has got a cold.','He is bored.','He lost his bike.'],a:0,m:['Cậu bị ngã xe đạp.','Cậu bị cảm.','Cậu thấy chán.','Cậu làm mất xe.']},
  {q:'Why doesn’t Katie play with Fred?',pic:'b:katie',o:['She is busy.','She is ill.','She is bored.','She is asleep.'],a:0,m:['Cô ấy đang bận.','Cô ấy ốm.','Cô ấy chán.','Cô ấy đang ngủ.']}
 ]}
 ]},
{id:'l6',tab:'Emma’s summary',t:'Listen to a summary of the story · Write the four differences',src:'Student’s Book tr.89 · Track 095',audio:'sb095',pic:'b:bf3',
 how:'Đọc truyện <i>A new best friend</i> (tab Reading) rồi nghe bản tóm tắt. Bản tóm tắt có <b>4 chỗ khác</b> với truyện.',
 script:'Emma Woodward was 11 years old. She had a bad stomach-ache. Her parents took her to hospital. The doctor said she needed an operation. After the operation, the doctor said, ‘You need to use a wheelchair or use crutches.’ Emma’s mum and dad took her to see the Helper Dog Project. Emma liked the smallest dog a lot. His name was George. With the dog’s help, Emma learnt to walk again. The dog even goes to school with Emma. The dog got a big prize, The Film of the Year!',
 ex:[
 {type:'gap',t:'In the summary we have … instead of … (Student’s Book tr.89)',items:[
  {q:'1. ___ instead of ___ (ví dụ)',a:[['stomach-ache','a stomach-ache'],['a headache','headache']],ex:1},
  {q:'2. ___ instead of ___',a:[['smallest dog','the smallest dog','smallest'],['biggest dog','the biggest dog','biggest']]},
  {q:'3. ___ instead of ___',a:[['George'],['Jasper']]},
  {q:'4. ___ instead of ___',a:[['Film','The Film of the Year'],['Animal','The Best Animal of the Year']]}
 ]}
 ]},
{id:'l7',tab:'Emma again',t:'Listen to Emma’s story again · Tick the correct sentences',src:'Workbook tr.88 · Track 031',audio:'wb031',pic:'b:emma88',
 how:'Nghe lại câu chuyện của Emma. Câu nào đúng?',
 script:'A new best friend – Emma Woodward was 11 years old … (xem toàn bộ truyện ở tab Reading).',
 ex:[
 {type:'tf',t:'Listen to Emma’s story again. Tick ✔ the correct sentences (Workbook tr.88).',items:[
  {q:'Emma felt ill because she had a headache.',a:true,ex:1},
  {q:'She had an operation straight away.',a:true},
  {q:'Emma never walked again without crutches.',a:false,fix:'Soon she started to walk with no crutches.'},
  {q:'The Helper Dog Project had dogs in wheelchairs.',a:false,fix:'The project had dogs to help people.'},
  {q:'Jasper helped Emma walk again.',a:true},
  {q:'Jasper got an important prize.',a:true}
 ]},
 {type:'bank',t:'Complete the summary. Use the words from the box in the correct tense (Workbook tr.88).',bank:['felt','helped','learnt','liked','visited','remembered','said'],items:[
  {q:'Emma ___ swimming and riding her bike.',a:['liked'],ex:1},{q:'Emma’s headache got worse and worse and she ___ very ill.',a:['felt']},
  {q:'The doctor ___ Emma needed an operation.',a:['said']},{q:'One day Emma and her parents ___ the Helper Dog Project.',a:['visited']},
  {q:'Jasper ___ Emma and she slowly …',a:['helped']},{q:'… ___ to walk again with no crutches.',a:['learnt','learned']},{q:'She ___ the first time she saw Jasper and smiled.',a:['remembered']}]},
 {type:'pick',t:'Read the story again and think. 🟢 yes or 🔴 no? (Workbook tr.88)',opts:['🟢 yes','🔴 no'],items:[{q:'You should stop trying.',a:1},{q:'Never give up.',a:0}]}
 ]},
{id:'l8',tab:'Keeping healthy',t:'Think and learn · How can we keep healthy?',src:'Student’s Book tr.90 · Track 096',audio:'sb096',
 how:'Nghe và chỉ vào bức ảnh. Chúng ta làm gì để khoẻ mạnh?',
 script:'How can we keep healthy?\nThere are lots of things we can do to help us keep healthy.\nWe can try to eat healthy food. It’s important we eat different fruit and vegetables. Always try to eat a good breakfast – it’s a great start to the day! Don’t eat a lot of unhealthy food like cake and crisps.\nFresh air is great … so go outside! Go for a walk with your family or go for a bike ride. It’s fun!\nExercise can help us stay strong and healthy. We can do all kinds of different sports. And we can exercise at home too! Try playing an active computer game, or dancing!\nAfter all that exercise it’s important that we rest. How about reading a book or doing a puzzle to relax?\nAnd at the end of the day it’s very important we don’t stay up too late. Sleep is very good for us – Goodnight!\nThere are lots of things we can do to keep healthy. Let’s find out more!',
 ex:[
 {type:'pick',t:'Listen and point (Student’s Book tr.90).',opts:['exercise','healthy food','unhealthy food','sleep','rest','fresh air'],items:[
  {q:'1',img:'b:ex1',a:0},{q:'2',img:'b:hf',a:1},{q:'3',img:'b:uf',a:2},{q:'4',img:'b:sleep',a:3},{q:'5',img:'b:rest',a:4},{q:'6',img:'b:fresh',a:5}]},
 {type:'pick',t:'Look and match (Workbook tr.90).',opts:['exercise','healthy food','unhealthy food','sleep','rest','fresh air'],items:[
  {q:'a',img:'b:pa',a:1},{q:'b',img:'b:pb',a:3},{q:'c',img:'b:pc',a:4},{q:'d',img:'b:pd',a:5},{q:'e',img:'b:pe',a:0},{q:'f',img:'b:pf',a:2}]}
 ]},
{id:'l9',tab:'Phonics -ed',t:'Phonics · -ed endings /t/ /d/ /ɪd/',src:'Student’s Book tr.87 · Track 093 · Workbook tr.87 · Track 029–030',audio:'sb093',audio2:'wb030',a2label:'🔤 Workbook · Track 030',pic:'b:phonics',
 how:'Nghe và nói: <i>Mike hiked – he liked it! Kate skated – she hated it!</i> Xếp động từ vào đúng cột âm.',
 script:'/t/, /t/, /t/\n/ɪd/, /ɪd/, /ɪd/\nMike hiked – he liked it! Kate skated – she hated it!\nMike hiked – he liked it! Kate skated – she hated it!\n\n(Workbook Track 029)\nliked, played, jumped, landed, shouted, smiled, wanted, listened, looked\n\n(Workbook Track 030)\nt: liked, jumped, looked\nd: played, smiled, listened\nid: landed, shouted, wanted',
 ex:[
 {type:'sort',t:'Listen and write the words in the table (Workbook tr.87).',bins:['walked /t/','phoned /d/','hated /ɪd/'],items:[['liked',0],['played',1],['jumped',0],['landed',2],['shouted',2],['smiled',1],['wanted',2],['listened',1],['looked',0]]},
 {type:'gap',t:'Listen and say. Complete.',items:[
  {q:'Mike ___ – he liked it!',a:['hiked']},{q:'Kate ___ – she hated it!',a:['skated']}]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: At the hospital',t:'The Explorers · At the hospital',src:'Student’s Book tr.86–87 · Track 092',audio:'sb092',
 how:'Nghe và đọc truyện. Ai đã cứu Ben và Lucy?',
 comic:[['h1','Doctor: Here we are. Room 209. Go right in, kids. I’ll see you and your grandfather later.|Ben: Thanks so much, Doctor.'],
  ['h2','Lucy: There’s no answer. Your grandpa is sleeping.|Ben: OK, let’s go in quietly.'],
  ['h3','Ben: Grandpa? Are you all right? I got a text message. It said you’re in hospital.|Lucy: Something isn’t right.'],
  ['h4','Ben: Oh no. It’s a trap!|Lucy: Someone played a trick on us!'],
  ['h5','Horax: Ha ha! It’s so nice of you to visit me in hospital. Welcome, children!|Ben: What do you want from us, Horax? Leave us alone!'],
  ['h6','Horax: You know what I want. I want the book, and I want the letters.|Lucy: No way! The book is ours. We found it in the castle!'],
  ['h7','Doctor: Please go outside for a moment, kids. Your grandfather needs an injection.|Horax: Well, I’m … I mean … I’m not …|Doctor: Just lie down on the bed, please.'],
  ['h8','Lucy: Thanks, Doctor. We have to go now!|Ben: Bye-bye, Grandpa. Hope you get better soon!|Horax: Don’t go! Wait! I want to …']],
 ex:[
 {type:'mc',t:'Answer the question (Student’s Book tr.86).',items:[
  {q:'Who saves Ben and Lucy?',o:['the doctor','the nurse','Buster','Grandpa'],a:0,m:['bác sĩ','y tá','Buster','ông của Ben']}]},
 {type:'match',t:'Read and draw lines to make sentences (Student’s Book tr.87).',left:['Ben got','It said, ‘Go to the hospital,’','They found Horax','Horax wanted','At that moment','Lucy and Ben said, ‘Bye-bye’'],
  right:['and not Ben’s grandfather there!','the book and the letters.','the doctor came in.','a text message.','and went out of the room.','but it was a trick.'],key:[3,5,0,1,2,4]},
 {type:'tf',t:'Write t (true) or f (false) (Workbook tr.86).',items:[
  {q:'The doctor takes Ben and Lucy to room 209.',a:true,ex:1},
  {q:'Ben’s grandfather plays a trick on the children.',a:false,fix:'Horax plays a trick on them.'},
  {q:'Horax wants the book from the children.',a:true},
  {q:'Lucy gives Horax the book.',a:false,fix:'Lucy says: No way! The book is ours.'},
  {q:'The doctor thinks Horax is Ben’s grandfather.',a:true}
 ]},
 {type:'pick',t:'How is Ben feeling? Look and number the pictures (Workbook tr.86).',opts:['1 He’s scared.','2 He’s happy.','3 He’s surprised.'],items:[
  {q:'a',img:'b:fa',a:2},{q:'b',img:'b:fb',a:0},{q:'c',img:'b:fc',a:1}]},
 {type:'order',t:'Read the story again. Put the sentences in order (Workbook tr.86).',first:1,lines:['Lucy and Ben went to the hospital.','They went to room 209.','They found Horax, not Ben’s grandfather.','It was a trick.','Horax wanted the book and the letters.','At that moment the doctor arrived.','Ben and Lucy said goodbye and went out of the room.']}
 ]},
{id:'rd2',tab:'A new best friend',t:'Storytime · A new best friend',src:'Student’s Book tr.88–89 · Track 094',audio:'sb094',split:true,
 how:'Đọc (và nghe) câu chuyện về Emma và chú chó Jasper, rồi làm bài bên phải.',
 text:'<img class="rimg r" src="img/bf1.jpg" alt=""><p><b>A new best friend</b></p><p>Emma Woodward was 11 years old. She liked swimming and riding her bike. But one day Emma woke up with a headache. It got worse and worse and Emma felt very ill. Her parents took her to a hospital and she saw the doctor straight away. Emma couldn’t walk or stand up. The doctor looked at her very carefully. ‘There’s a problem with Emma’s head, she needs an operation straight away.’</p><img class="rimg l" src="img/bf2.jpg" alt=""><p>After the operation Emma was asleep. When she woke up she had to stay in bed for a long time. She couldn’t remember how to do anything. The doctor said ‘Emma’s legs are not strong. She needs to use a wheelchair. When she’s not in the wheelchair, she needs crutches.’ Emma was very tired and didn’t try to walk. ‘I can’t do it!’ she said. Her parents were worried. ‘What can we do? How can we help Emma?’ they asked.</p><p>One day Emma’s mum heard about the Helper Dog Project. The project had dogs to help people with many different kinds of problems.</p><img class="rimg r" src="img/bf3.jpg" alt=""><p>The next day, they went to see the Helper Dog Project. Emma was on her crutches. She went from the car to the building. She was very tired. She sat in a chair. Then one of the dogs came over. His name was Jasper, and he was the biggest dog in the room. He looked at Emma. Then he put his paw on Emma’s leg. Emma knew Jasper was her new best friend.</p><img class="rimg l" src="img/bf4.jpg" alt=""><p>The family took Jasper home and with his help Emma slowly learned to walk again. She put one hand on Jasper and used her other hand to hold a crutch. It was difficult but every day, Emma walked a little more. Soon she started to walk with no crutches using Jasper to help her.</p><p>These days Emma and Jasper are always together. Jasper even goes to school with Emma. When she is reading or writing, Jasper sleeps under her desk.</p><img class="rimg r" src="img/news.jpg" alt=""><p>Last week there was a surprise for Jasper and Emma. A magazine gave Jasper a big prize – The Best Animal of the Year! The next day, the story about the little girl and the big dog was in all the newspapers.</p><p>‘Look!’ Emma said to Jasper. ‘You are now the most famous dog in the world!’</p><p>Jasper looked at Emma. Then he put his paw on her leg. She remembered the first time she saw Jasper and smiled.</p>',
 ex:[
 {type:'gap',t:'Read the story quickly. Write the answers (Student’s Book tr.88).',items:[
  {q:'What is the girl’s name? → Emma ___',a:['Woodward']},{q:'What was the girl’s problem? → She had a problem with her ___.',a:['head']},{q:'What’s the dog’s name? → ___',a:['Jasper']}]},
 {type:'order',t:'Put the story in order (Student’s Book tr.89).',lines:['Emma Woodward had a bad headache.','Her parents took her to hospital.','The doctor said, ‘You have to sit in a wheelchair or use crutches.’','Emma’s mum and dad went to the Helper Dog Project with Emma.','Emma liked the biggest dog, Jasper, a lot.','With Jasper’s help, Emma learnt to walk again.','Jasper got a big prize, The Best Animal of the Year!']},
 {type:'mc',t:'Read and choose.',items:[
  {q:'What did Emma like before she was ill?',o:['swimming and riding her bike','reading and writing','playing computer games','cooking'],a:0,m:['bơi và đạp xe','đọc và viết','chơi điện tử','nấu ăn']},
  {q:'What did Jasper do when he first met Emma?',o:['He put his paw on her leg.','He jumped on her.','He ran away.','He slept.'],a:0,m:['Nó đặt chân lên chân cô bé.','Nó nhảy lên người cô bé.','Nó chạy mất.','Nó ngủ.']},
  {q:'Where does Jasper sleep at school?',o:['under Emma’s desk','in the garden','on a chair','in the car'],a:0,m:['dưới bàn của Emma','trong vườn','trên ghế','trong ô tô']}
 ]}
 ]},
{id:'rd3',tab:'Millie’s story',t:'Look, read and complete the story',src:'Student’s Book tr.85',split:true,
 how:'Đọc câu chuyện và chọn từ đúng cho chỗ trống. Sau đó xem tranh câu chuyện về Millie.',
 text:'<div class="row" style="gap:.3em;flex-wrap:wrap"><img class="rimg" src="img/b1.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/b2.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/b3.jpg" style="width:23%;float:none;margin:0"><img class="rimg" src="img/b4.jpg" style="width:23%;float:none;margin:0"></div><p>Yesterday I woke up early. I felt terrible. I had a bad <b>(1)</b> ______. I went to see the <b>(2)</b> ______ with my dad. She gave me some <b>(3)</b> ______. ‘No <b>(4)</b> ______ today,’ she said. ‘Great,’ I said. ‘No problem,’ said my dad. ‘Today is Saturday.’</p><hr><p><b>Millie’s story</b> (Student’s Book tr.85)</p><div class="row" style="gap:.3em;flex-wrap:wrap"><img class="rimg" src="img/mil1.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/mil2.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/mil3.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/mil4.jpg" style="width:47%;float:none;margin:0"></div><p><i>Example:</i> Millie woke up at seven o’clock. She felt bad. She had a toothache. Her mum took her to the dentist. The dentist looked at her teeth and gave her a toothbrush.</p>',
 ex:[
 {type:'bank',t:'Look, read and complete the story (Student’s Book tr.85).',bank:['headache','doctor','medicine','school'],items:[
  {q:'I had a bad ___.',a:['headache']},{q:'I went to see the ___ with my dad.',a:['doctor']},{q:'She gave me some ___.',a:['medicine']},{q:'‘No ___ today,’ she said.',a:['school']}]},
 {type:'pick',t:'Use the pictures to tell Millie’s story. What happened?',opts:['woke up','had a toothache','went to the dentist','got a new toothbrush'],items:[
  {q:'Picture 1',img:'b:mil1',a:0},{q:'Picture 2',img:'b:mil2',a:1},{q:'Picture 3',img:'b:mil3',a:2},{q:'Picture 4',img:'b:mil4',a:3}]},
 {type:'gap',t:'Complete the story about Joe Freeze (Workbook tr.85).',pic:'b:joe',items:[
  {q:'Last Saturday, Joe Freeze, the small ice-cream monster, ___ up at half past eight.',a:['woke'],ex:1},
  {q:'He ___ a terrible headache.',a:['had']},{q:'He ___ into his father’s bedroom.',a:['went']},{q:'His father ___ him some medicine.',a:['gave']},
  {q:'Then Joe said, ‘Can I ___ some ice cream?’ ‘Of course,’ his father ___.',a:[['have'],['said']]},{q:'Joe had some ice cream and he ___ better.',a:['felt']}]}
 ]},
{id:'rd4',tab:'Keeping healthy',t:'Think and learn · Healthy food, exercise, fresh air and rest',src:'Student’s Book tr.90–91 · Workbook tr.90–91',split:true,
 how:'Đọc về thức ăn lành mạnh, tập thể dục, không khí trong lành và nghỉ ngơi. Sau đó làm bài.',
 text:'<p><b>Eating healthy food, doing exercise, and getting fresh air and rest help us to keep healthy.</b></p><p><b>healthy food</b> – Try to eat some fruit and vegetables and some bread, pasta or rice every day. Don’t eat a lot of the same food, like chips, pizza or ice cream.</p><p><b>rest</b> – Rest is also very important. You can rest by doing things like reading a book. The best way to rest is to sleep. That’s why it’s important to get a good sleep every night.</p><p><b>fresh air</b> – Go outside and get some fresh air! You can cycle to school or to a friend’s house.</p><p><b>exercise</b> – Try and exercise often to stay strong. Swimming, cycling and doing sports make us healthy. You can exercise with friends.</p><p><b>Super fact!</b> It’s OK to eat unhealthy food sometimes. Just don’t <i>always</i> eat it.</p><hr><p><b>Workbook tr.90 – Hi Denise!</b></p><p>Last week, I decided to do more to keep (1) <u>healthy</u>. First, I changed what I eat. At lunch I have a sandwich and an apple. For dinner I have lots of fresh vegetables. I have some cake or chocolate, but not every day! So now I don’t eat (2) ______ food. I also walk to school every day and I joined a volleyball team last week. So, I do more (3) ______ now. I also take the dog for a walk and ride my bike in the park. This way I get lots of (4) ______. In the evening, I watch TV or read a comic book. I also go to bed early during the week so I’m not tired in the morning. It’s important to get (5) ______ too.<br>Do you want to go swimming with me on Saturday?<br>Bye, Dora</p><div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/k1.jpg" style="width:32%;float:none;margin:0"><img class="rimg" src="img/k2.jpg" style="width:32%;float:none;margin:0"><img class="rimg" src="img/k3.jpg" style="width:32%;float:none;margin:0"></div>',
 ex:[
 {type:'sort',t:'Put these activities into the correct column (Student’s Book tr.91).',bins:['HEALTHY','UNHEALTHY'],items:[['swimming',0],['playing computer games for four hours',1],['always going to bed very late',1],['always eating ice cream for lunch',1],['walking to school',0],['laughing with friends',0]]},
 {type:'pick',t:'Look at the pictures. Write healthy or unhealthy (Student’s Book tr.91).',opts:['healthy','unhealthy'],items:[
  {q:'a',img:'b:a4',a:0},{q:'b',img:'b:b4x',a:0},{q:'c',img:'b:c4',a:1},{q:'d',img:'b:d4',a:1}]},
 {type:'pick',t:'Match the sentences with the pictures (Student’s Book tr.91).',opts:['a','b','c','d'],items:[
  {q:'These are bad for the teeth.',a:3},{q:'It gets me outdoors.',a:0},{q:'Sometimes it makes my eyes ache.',a:2},{q:'I always make healthy food.',a:1}]},
 {type:'bank',t:'Read and write the words (Workbook tr.90).',bank:['healthy','unhealthy','exercise','fresh air','rest'],items:[
  {q:'Last week, I decided to do more to keep (1) ___.',a:['healthy'],ex:1},{q:'So now I don’t eat (2) ___ food.',a:['unhealthy']},{q:'So, I do more (3) ___ now.',a:['exercise']},{q:'This way I get lots of (4) ___.',a:['fresh air']},{q:'It’s important to get (5) ___ too.',a:['rest']}]},
 {type:'pick',t:'Activity → result (Workbook tr.91).',opts:['get tired eyes','be tired in the morning','get fresh air','get good exercise','have a healthy diet'],items:[
  {q:'playing computer games',a:0,ex:1},{q:'going to bed late',a:1},{q:'walking to school',a:2},{q:'swimming',a:3},{q:'eating fruit and vegetables',a:4}]},
 {type:'pick',t:'Read and tick ✔ the two that are healthy (Workbook tr.91).',opts:['✔ healthy','✘ not healthy'],items:[
  {q:'1 I eat a lot of pizza and cakes. I love chips and bread. Sometimes I have fruit.',img:'b:k1',a:1},{q:'2 I go to bed early and exercise every day. I sometimes watch TV and rest.',img:'b:k2',a:0},{q:'3 I sometimes eat chocolate but I always have fruit and vegetables. I always exercise.',img:'b:k3',a:0}]}
 ]},
{id:'rd5',tab:'At the doctor’s',t:'Revision · Doctor or patient?',src:'Workbook tr.92',split:true,
 how:'Đọc các câu và cho biết ai nói: bác sĩ (d) hay bệnh nhân (p). Sau đó nối câu hỏi với câu trả lời.',
 text:'<img class="rimg r" src="img/docvisit.jpg" alt=""><ol class="kq"><li>What’s the matter?</li><li>Have you got a headache?</li><li>When can I go to school again?</li><li>Have you got any other aches?</li><li>I’m so hot. Can I drink some cold orange juice?</li><li>What have I got?</li></ol><p><b>Answers:</b><br>a Yes, but it’s not strong.<br>b I’m not sure. Maybe in a week.<br>c I’ve got a stomach-ache.<br>d Don’t worry. It’s nothing serious. But you have to rest.<br>e No, just the stomach-ache.<br>f You have to drink a lot, but you can’t drink anything cold.</p>',
 ex:[
 {type:'pick',t:'Read and write d (doctor) or p (patient) (Workbook tr.92).',opts:['d – doctor','p – patient'],items:[
  {q:'1 What’s the matter?',a:0,ex:1},{q:'2 Have you got a headache?',a:0},{q:'3 When can I go to school again?',a:1},{q:'4 Have you got any other aches?',a:0},{q:'5 I’m so hot. Can I drink some cold orange juice?',a:1},{q:'6 What have I got?',a:1}]},
 {type:'match',t:'Match the answers with the questions (Workbook tr.92).',left:['What’s the matter?','Have you got a headache?','When can I go to school again?','Have you got any other aches?','I’m so hot. Can I drink some cold orange juice?','What have I got?'],
  right:['Yes, but it’s not strong.','I’m not sure. Maybe in a week.','I’ve got a stomach-ache.','Don’t worry. It’s nothing serious. But you have to rest.','No, just the stomach-ache.','You have to drink a lot, but you can’t drink anything cold.'],key:[2,0,1,4,5,3],ex:1}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:hosp',q:'Look at the picture. What’s the matter with the people?',m:'The man has got earache. The woman has got a headache. The boy has got toothache. One man has got a cold and one has got a cough.',k:['has got','headache','cough'],ctx:'Hospital waiting room: people with earache, headache, a cold, toothache, stomach-ache, a cough; a doctor and a nurse.'},
{pic:'b:w1',q:'What’s the matter with her?',m:'She has got stomach-ache.',k:['stomach-ache'],ctx:'Photo: a girl holding her stomach (stomach-ache).'},
{pic:'b:w6',q:'What’s the matter with him?',m:'He has got toothache.',k:['toothache'],ctx:'Photo: a boy holding his cheek (toothache).'},
{pic:'b:ha',q:'What happened to Harry?',m:'He jumped up high and landed on the floor. He shouted Ouch!',k:['jumped','landed'],ctx:'Story pictures: Harry played basketball, jumped up high, landed on the floor, shouted Ouch, the doctor smiled.'},
{q:'What did you do yesterday?',m:'I played football and watched TV. I visited my grandma.',k:['played','watched','-ed'],ctx:'Personal question: answer with past simple regular verbs.'},
{pic:'b:s1',q:'What happened to the girl in the song?',m:'First she ate a big apple cake. Then she got a stomach-ache.',k:['ate','got'],ctx:'Song: girl ate big apple cake → stomach-ache; looked up at a snake and walked into a tree → headache; apples landed on her knee.'},
{pic:'b:h4',q:'What did Ben and Lucy find in room 209?',m:'They found Horax, not Ben’s grandfather. It was a trick.',k:['Horax','trick'],ctx:'Story: Ben and Lucy went to room 209 but found Horax in the bed. It was a trap/trick.'},
{pic:'b:bf3',q:'How did Jasper help Emma?',m:'Jasper helped Emma to walk again. She put one hand on Jasper.',k:['helped','walk'],ctx:'Story: helper dog Jasper helped Emma learn to walk again after her operation.'},
{pic:'b:headboy',q:'You are the doctor. Ask the boy questions and tell him what to do.',m:'What’s the matter? Have you got a headache? You have to take some medicine and stay in bed.',k:['matter','have to'],ctx:'Role play: doctor and a boy with a headache.'},
{pic:'b:ex1',q:'What do you do to keep healthy?',m:'I eat fruit and vegetables. I play football to keep healthy. I go to bed early.',k:['healthy','eat'],ctx:'Personal question: healthy food, exercise, fresh air, rest, sleep.'},
{q:'Tell me about a time you were ill. What happened? What did the doctor say?',m:'Last week I had a bad cold. I felt terrible. I went to the doctor with my mum. She gave me some medicine and I stayed in bed.',k:['had','felt','went'],free:true,ctx:'Open question: past simple story about being ill.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Bạn bị làm sao vậy?',a:['What’s the matter?','What is the matter?','What’s the matter with you?']},
{vi:'Tớ bị đau đầu.',a:['I’ve got a headache.','I have got a headache.','I have a headache.']},
{vi:'Cô ấy bị đau bụng.',a:['She’s got stomach-ache.','She has got a stomach-ache.','She has a stomachache.','She has got stomach-ache.']},
{vi:'Hôm qua Harry đã chơi bóng rổ.',a:['Yesterday Harry played basketball.','Harry played basketball yesterday.']},
{vi:'Cậu ấy nhảy lên cao và ngã xuống sàn.',a:['He jumped up high and landed on the floor.']},
{vi:'Sáng nay tớ thức dậy lúc 7 giờ.',a:['I woke up at seven o’clock this morning.','This morning I woke up at seven o’clock.','I woke up at 7 o’clock this morning.']},
{vi:'Bác sĩ đã cho tớ một ít thuốc.',a:['The doctor gave me some medicine.']},
{vi:'Cháu phải ở trên giường.',a:['You have to stay in bed.']},
{vi:'Chúng tớ đã đi bệnh viện.',a:['We went to the hospital.','We went to hospital.']},
{vi:'Đó là một trò lừa!',a:['It was a trick!','It’s a trick!','It’s a trap!','It was a trap!']},
{vi:'Ăn trái cây và rau giúp chúng ta khoẻ mạnh.',a:['Eating fruit and vegetables keeps us healthy.','Eating fruit and vegetables helps us to keep healthy.','Fruit and vegetables keep us healthy.']},
{vi:'Đừng bao giờ bỏ cuộc!',a:['Never give up!','Don’t give up!']},
{vi:'Viết 4–5 câu kể về một lần em bị ốm: em bị gì, cảm thấy thế nào, đi khám ở đâu, bác sĩ nói gì (dùng thì quá khứ).',a:['Last month I had a bad cough. I felt terrible. My mum took me to the doctor. The doctor gave me some medicine. I stayed in bed for two days.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'I’ve just got a message. My grandpa is ill.'},
{w:'Ben',s:'Thanks, doctor. Let’s take the lift!'},
{w:'Lucy',s:'There’s no answer. Your grandpa is sleeping.'},
{w:'Ben',s:'Oh no. It’s a trap!'},
{w:'Lucy',s:'Someone played a trick on us!'},
{w:'Lucy',s:'No way! The book is ours. We found it in the castle!'},
{w:'Doctor',s:'Just lie down on the bed, please.'},
{w:'Ben',s:'Bye-bye, Grandpa. Hope you get better soon!'},
{img:'b:hb',s:'Yesterday, Harry and his friends played basketball.'},
{img:'b:he',s:'‘Ouch!’ shouted Harry.'},
{img:'b:mil2',s:'Greg woke up about half past eight. He felt bad.'},
{img:'b:bf3',s:'Emma knew Jasper was her new best friend.'},
{img:'b:headboy',s:'What’s the matter? I’ve got a headache.'},
{img:'b:phonics',s:'Mike hiked – he liked it! Kate skated – she hated it!'}
]
};
