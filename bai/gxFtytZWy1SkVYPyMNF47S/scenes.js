/* Movers Picture Talk · các bức tranh. Mỗi điểm bấm: w (từ), ipa, pos, vi, em (hình cho flashcard), say (câu miêu tả), vis (dịch), p (vẽ người) hoặc d (vẽ đồ vật) + b (khung bấm) */
(function(){
const {P,S,E}=window.ART;
const SC=[];

/* ===== 1. THE PARTY ===== */
SC.push({id:'party',t:'The party',vi:'Bữa tiệc',ic:'🎉',
 bg:()=>S.sky('#7cc8ff','#d6f0ff',520)+S.sun(1090,90,40)+S.cloud(250,90,.9)+S.cloud(640,60,.7)+
  S.house(870,470,260,210,'#ffe2b8','#c0392b')+S.ground(470,'#8fd16a','#79c257')+S.fence(0,860,480)+
  S.tree(120,500,1.1)+S.bunting(170,830,120)+S.balloon(200,210,'#ff6b6b')+S.balloon(250,190,'#4dabf7')+S.balloon(790,200,'#ffd23f')+
  S.flowers(300,705,6,30)+S.flowers(1060,705,5,26)+S.table(470,505,460,'#fff'),
 scene:{vi:'Toàn cảnh',say:["It's a sunny afternoon and the family is having a birthday party in the garden.","The sky is blue and there are some small white clouds.","There's a long table with lots of food and drink on it.","Most people are happy, but one little boy is crying."],
  vis:['Một buổi chiều nắng, cả nhà đang tổ chức tiệc sinh nhật trong vườn.','Trời xanh và có vài đám mây trắng nhỏ.','Có một cái bàn dài với nhiều đồ ăn thức uống.','Hầu hết mọi người đều vui, nhưng có một cậu bé đang khóc.']},
 items:[
  {k:'grandpa',w:'grandfather',ipa:'/ˈɡrænˌfɑːðə/',pos:'n',vi:'ông',em:'👴',
   p:{x:900,y:655,s:1.08,h:1.12,w:.82,age:'old',hair:{s:'bald',c:'white'},glasses:1,moustache:'white',top:'#2e7d4f',bot:'#4a4a6a',face:'happy',pose:'hold',hold:[{e:'☕',hand:1,dx:4,s:36}]},
   say:["This is the grandfather. He's tall and thin.","He's got white hair, glasses and a white moustache.","He's holding a cup of coffee and he's smiling."],
   vis:['Đây là ông. Ông cao và gầy.','Ông có tóc trắng, đeo kính và có ria mép trắng.','Ông đang cầm một tách cà phê và mỉm cười.']},
  {k:'grandma',w:'grandmother',ipa:'/ˈɡrænˌmʌðə/',pos:'n',vi:'bà',em:'👵',
   p:{x:1040,y:665,s:1.08,h:.9,w:1.4,age:'old',hair:{s:'curly',c:'grey'},top:'#c2185b',dress:1,face:'laugh',pose:'tray',hold:[{e:'🎂',hand:1,dx:-14,dy:-14,s:64}]},
   say:["This is the grandmother. She's short and fat.","She's got curly grey hair.","She's carrying a big birthday cake and she's laughing."],
   vis:['Đây là bà. Bà thấp và mập.','Bà có mái tóc xoăn màu xám.','Bà đang bưng một cái bánh sinh nhật to và cười lớn.']},
  {k:'daisy',w:'blonde',ipa:'/blɒnd/',pos:'adj',vi:'(tóc) vàng hoe',em:'👱‍♀️',
   p:{x:600,y:705,s:1.1,age:'kid',hair:{s:'long',c:'blonde'},top:'#ff7eb6',dress:1,face:'laugh',pose:'up'},
   say:["This is Daisy. She's the granddaughter.","She's got long blonde hair and she's wearing a pink dress.","She's laughing because she's very happy."],
   vis:['Đây là Daisy. Bạn ấy là cháu gái.','Bạn ấy có tóc dài vàng hoe và mặc váy hồng.','Bạn ấy đang cười vì rất vui.']},
  {k:'jack',w:'cry',ipa:'/kraɪ/',pos:'v',vi:'khóc',em:'😭',
   p:{x:150,y:690,s:1.1,age:'kid',h:.85,hair:{s:'spiky',c:'black'},top:'#ffa62b',bot:'#2f6fd0',shorts:1,short_sleeve:1,face:'crying',pose:'down'},
   extra:E('🍦',215,678,40,'transform="rotate(150 215 678)"'),
   say:["This is Jack. He's the youngest grandson.","He's got short black hair.","He's crying because his ice cream is on the ground."],
   vis:['Đây là Jack. Cậu bé là cháu trai nhỏ nhất.','Cậu bé có tóc ngắn màu đen.','Cậu bé đang khóc vì cây kem rơi xuống đất.']},
  {k:'mum',w:'parent',ipa:'/ˈpeərənt/',pos:'n',vi:'bố hoặc mẹ',em:'👩',
   p:{x:745,y:645,s:1.05,age:'adult',hair:{s:'pony',c:'brown'},top:'#7e57c2',bot:'#33415c',face:'happy',pose:'hold',hold:[{e:'🍽️',hand:0,dx:6,s:40},{e:'🥗',hand:1,dx:-4,s:36}]},
   say:["This is the mother. She's one of the parents.","She's got brown hair in a ponytail.","She's carrying some plates and a salad."],
   vis:['Đây là mẹ. Cô ấy là một trong hai bố mẹ.','Cô ấy có tóc nâu buộc đuôi ngựa.','Cô ấy đang mang mấy cái đĩa và một đĩa sa-lát.']},
  {k:'peter',w:'hide',ipa:'/haɪd/',pos:'v',vi:'trốn, nấp',em:'🫣',
   over:'<rect x="96" y="400" width="30" height="100" rx="6" fill="#8b5a2b"/>',p:{x:118,y:490,s:.8,age:'kid',hair:{s:'curly',c:'red'},top:'#43a047',bot:'#5d4037',face:'surprised',pose:'down'},
   say:["Look! A boy is hiding behind the tree.","His name is Peter and he's got curly red hair.","He's playing a game with his cousins."],
   vis:['Nhìn kìa! Một cậu bé đang trốn sau cái cây.','Cậu ấy tên Peter và có tóc xoăn màu đỏ.','Cậu ấy đang chơi trò chơi với các anh chị em họ.']},
  {k:'soup',w:'fly',ipa:'/flaɪ/',pos:'n',vi:'con ruồi',em:'🪰',
   d:E('🍲',300,470,62)+E('🪰',322,440,30),
   b:[262,420,80,85],
   say:["Oh no! There's a fly in the soup!","The soup is in a big bowl on the table."],
   vis:['Ôi không! Có một con ruồi trong bát súp!','Súp ở trong một cái bát to trên bàn.']},
  {k:'bottle',w:'bottle',ipa:'/ˈbɒtl/',pos:'n',vi:'cái chai',em:'🧴',
   d:E('🧃',360,475,46)+'<g transform="translate(395 498)"><rect x="-11" y="-62" width="22" height="62" rx="7" fill="#7cc26a" stroke="#3d7a2f" stroke-width="3"/><rect x="-6" y="-80" width="12" height="20" fill="#7cc26a" stroke="#3d7a2f" stroke-width="3"/><rect x="-11" y="-42" width="22" height="16" fill="#ffe066"/></g>',b:[340,415,75,90],
   say:["There's a green bottle of lemonade on the table.","Next to it, there's a small box of orange juice."],
   vis:['Có một chai nước chanh màu xanh lá trên bàn.','Bên cạnh có một hộp nước cam nhỏ.']},
  {k:'glass',w:'glass',ipa:'/ɡlɑːs/',pos:'n',vi:'cái ly (thuỷ tinh)',em:'🥛',
   d:E('🥛',440,478,42)+E('🥛',478,478,42),b:[418,450,82,55],
   say:["There are two glasses next to the bottle.","The glasses have got milk in them."],
   vis:['Có hai cái ly bên cạnh cái chai.','Trong ly có sữa.']},
  {k:'cheese',w:'cheese',ipa:'/tʃiːz/',pos:'n',vi:'phô mai',em:'🧀',
   d:E('🍽️',545,485,54)+E('🧀',545,474,40)+E('🥪',610,478,48),b:[515,448,125,57],
   say:["There's some yellow cheese on a plate.","There are some sandwiches too. Yummy!"],
   vis:['Có một ít phô mai vàng trên đĩa.','Còn có cả bánh mì kẹp nữa. Ngon quá!']},
  {k:'puppy',w:'puppy',ipa:'/ˈpʌpi/',pos:'n',vi:'chó con',em:'🐶',
   d:E('🐕',420,575,80),b:[375,535,95,80],
   say:["There's a puppy under the table.","It's brown and white and it's waiting for some food."],
   vis:['Có một chú chó con dưới gầm bàn.','Nó màu nâu trắng và đang chờ đồ ăn.']},
  {k:'message',w:'message',ipa:'/ˈmesɪdʒ/',pos:'n',vi:'lời nhắn, tin nhắn',em:'💌',
   d:S.label(500,200,'HAPPY BIRTHDAY, GRANDMA!','#fff7d6','#c0392b',26),b:[300,170,400,50],pin:[262,190],
   say:["There's a message on the big banner.","It says Happy Birthday, Grandma!"],
   vis:['Có một lời nhắn trên băng rôn lớn.','Nó ghi: Chúc mừng sinh nhật bà!']}
 ],
 qa:[
  {q:"What's the weather like?",a:"It's sunny and the sky is blue.",kw:['sunny','blue','sky','hot','warm'],vi:'Thời tiết thế nào?'},
  {q:"Where are the family?",a:"They're in the garden behind the house.",kw:['garden','house','party','outside'],vi:'Gia đình đang ở đâu?'},
  {q:"Tell me about the grandfather.",a:"He's tall and thin and he's got glasses.",kw:['tall','thin','glasses','white','moustache','coffee'],vi:'Kể về ông nhé.'},
  {q:"Why is the little boy crying?",a:"He's crying because his ice cream is on the ground.",kw:['ice cream','ground','dropped','fell'],vi:'Vì sao cậu bé khóc?'},
  {q:"What's in the soup?",a:"There's a fly in the soup.",kw:['fly'],vi:'Có gì trong bát súp?'},
  {q:"What does Daisy look like?",a:"She's got long blonde hair and she's wearing a pink dress.",kw:['long','blonde','hair','pink','dress'],vi:'Daisy trông thế nào?'}
 ]});

/* ===== 2. AT THE DOCTOR'S ===== */
SC.push({id:'doctor',t:"At the doctor's",vi:'Ở phòng khám bác sĩ',ic:'🩺',
 bg:()=>`<rect width="1200" height="720" fill="#e8f4ef"/><rect y="520" width="1200" height="200" fill="#cfe3f5"/>`+
  Array.from({length:12},(_,i)=>`<path d="M${i*100} 520 L${i*100-60} 720" stroke="#b5cde3" stroke-width="3"/>`).join('')+
  `<rect y="505" width="1200" height="18" fill="#9cc4b2"/>`+
  S.window(40,90,260,220,S.sky('#8a9bb0','#b7c3d1',0).replace('<rect width="1200" height="720" fill="url(#skyG)"/>','')+`<rect width="260" height="220" fill="#9fb0c3"/>`+S.cloud(70,50,.55,'#7d8a99')+S.cloud(190,40,.5,'#8996a6')+S.rain(10,70,240,150,'#4f86c6'))+
  `<g transform="translate(980 80)"><rect width="170" height="250" rx="6" fill="#a8d5ba" stroke="#5c8a6e" stroke-width="5"/><circle cx="145" cy="130" r="8" fill="#ffd23f"/></g>`+S.label(1065,120,'DOCTOR','#fff','#c0392b',24)+
  `<g transform="translate(600 60)"><circle r="38" fill="#fff" stroke="#562400" stroke-width="5"/><path d="M0 0 V-24 M0 0 L16 8" stroke="#562400" stroke-width="5" stroke-linecap="round"/></g>`+
  `<g transform="translate(330 470)"><rect x="0" y="-70" width="560" height="22" rx="8" fill="#ff9f68"/><rect x="0" y="-48" width="560" height="44" rx="8" fill="#ff8a50"/>${[30,520].map(x=>`<rect x="${x}" y="-4" width="12" height="40" fill="#7a4a24"/>`).join('')}</g>`,
 scene:{vi:'Toàn cảnh',say:["We're in the waiting room at the doctor's.","It's a cold, rainy morning. You can see the rain through the window.","Lots of people are waiting to see the doctor.","They feel ill, so they aren't very happy today."],
  vis:['Chúng ta đang ở phòng chờ của phòng khám bác sĩ.','Đó là một buổi sáng mưa lạnh. Có thể thấy mưa qua cửa sổ.','Nhiều người đang chờ gặp bác sĩ.','Họ thấy mệt nên hôm nay không vui lắm.']},
 items:[
  {k:'doc',w:'doctor',ipa:'/ˈdɒktə/',pos:'n',vi:'bác sĩ',em:'👩‍⚕️',
   p:{x:1065,y:560,s:1.05,age:'adult',hair:{s:'bob',c:'black'},glasses:1,top:'#5aa9e6',coat:'#ffffff',bot:'#33415c',face:'happy',pose:'hold',hold:[{e:'📋',hand:1,s:40}]},
   say:["This is the doctor. She's wearing a white coat.","She's got short black hair and glasses.","She's kind and she's smiling."],
   vis:['Đây là bác sĩ. Cô ấy mặc áo khoác trắng.','Cô ấy có tóc ngắn màu đen và đeo kính.','Cô ấy tốt bụng và đang mỉm cười.']},
  {k:'nurse',w:'nurse',ipa:'/nɜːs/',pos:'n',vi:'y tá',em:'🧑‍⚕️',
   p:{x:900,y:600,s:1.05,age:'adult',hair:{s:'curly',c:'brown'},top:'#2bb3a3',bot:'#2bb3a3',face:'happy',pose:'tray',hold:[{e:'🍵',hand:1,dx:-10,s:40}]},
   say:["This is the nurse. He's got curly brown hair.","He's wearing green clothes.","He's carrying a cup of tea for a sick man."],
   vis:['Đây là y tá. Anh ấy có tóc xoăn màu nâu.','Anh ấy mặc đồ màu xanh.','Anh ấy đang mang một tách trà cho một người đàn ông bị ốm.']},
  {k:'cough',w:'cough',ipa:'/kɒf/',pos:'n, v',vi:'ho',em:'😷',
   p:{x:760,y:590,s:1.05,age:'adult',w:1.45,hair:{s:'short',c:'black'},curlyMoustache:'black',top:'#e5534b',bot:'#4a4a6a',face:'ill',pose:'mouth'},
   say:["This fat man has got a bad cough.","He's got a curly black moustache.","He's coughing and he feels terrible."],
   vis:['Người đàn ông mập này bị ho nặng.','Ông ấy có bộ ria mép đen xoăn.','Ông ấy đang ho và cảm thấy rất mệt.']},
  {k:'earache',w:'earache',ipa:'/ˈɪəreɪk/',pos:'n',vi:'đau tai',em:'👂',
   p:{x:610,y:590,s:1.1,age:'kid',hair:{s:'short',c:'blonde'},top:'#7e57c2',bot:'#2f6fd0',face:'sad',pose:'ear'},
   say:["This boy has got an earache.","He's got short fair hair and he's wearing a purple sweater.","He's holding his ear because it hurts."],
   vis:['Cậu bé này bị đau tai.','Cậu bé có tóc ngắn màu vàng nhạt và mặc áo len tím.','Cậu bé đang ôm tai vì bị đau.']},
  {k:'stomach',w:'stomach-ache',ipa:'/ˈstʌmək eɪk/',pos:'n',vi:'đau bụng',em:'🤢',
   p:{x:470,y:595,s:1.1,age:'kid',hair:{s:'plaits',c:'brown'},top:'#ffb703',dress:1,face:'ill',pose:'belly'},
   say:["This girl has got a stomach-ache.","She's got brown hair in two plaits.","She ate too many sweets yesterday!"],
   vis:['Bạn gái này bị đau bụng.','Bạn ấy có tóc nâu tết hai bím.','Hôm qua bạn ấy ăn quá nhiều kẹo!']},
  {k:'back',w:'back',ipa:'/bæk/',pos:'n',vi:'lưng',em:'🧓',
   p:{x:330,y:600,s:1.05,age:'old',h:.92,hair:{s:'bun',c:'white'},glasses:1,top:'#8d6e63',dress:1,face:'tired',pose:'back'},
   say:["This old woman has got a backache.","She's got white hair and glasses.","Her back hurts, so she's very tired."],
   vis:['Bà cụ này bị đau lưng.','Bà có tóc trắng và đeo kính.','Lưng bà đau nên bà rất mệt.']},
  {k:'shoulder',w:'shoulder',ipa:'/ˈʃəʊldə/',pos:'n',vi:'vai',em:'💪',
   p:{x:180,y:640,s:1.1,age:'adult',h:1.05,hair:{s:'spiky',c:'red'},beard:'red',top:'#43a047',bot:'#5d4037',face:'sad',pose:'sling'},
   say:["This man has hurt his shoulder.","He's tall and he's got red hair and a beard.","His arm is in a white bandage."],
   vis:['Người đàn ông này bị đau vai.','Anh ấy cao, có tóc đỏ và râu quai nón.','Cánh tay anh ấy được băng trắng.']},
  {k:'headache',w:'headache',ipa:'/ˈhedeɪk/',pos:'n',vi:'đau đầu',em:'🤕',
   p:{x:60,y:690,s:1,age:'kid',hair:{s:'long',c:'black'},top:'#ff7eb6',bot:'#33415c',face:'sad',pose:'head'},
   say:["This girl has got a headache.","She's got long black hair.","She's holding her head because it hurts."],
   vis:['Bạn gái này bị đau đầu.','Bạn ấy có tóc dài màu đen.','Bạn ấy ôm đầu vì đau.']},
  {k:'cold',w:'a cold',ipa:'/ə kəʊld/',pos:'n',vi:'bệnh cảm lạnh',em:'🤧',
   p:{x:470,y:705,s:1,age:'kid',hair:{s:'short',c:'brown'},top:'#2f6fd0',bot:'#5d4037',scarf:'#e53935',face:'ill',pose:'mouth',hold:[{e:'🤧',hand:1,dy:-6,s:1}]},
   extra:E('🧻',530,640,38),
   say:["This boy has got a cold.","He's wearing a red scarf because he feels cold.","He needs some tissues for his nose."],
   vis:['Cậu bé này bị cảm lạnh.','Cậu bé quàng khăn đỏ vì thấy lạnh.','Cậu bé cần khăn giấy để lau mũi.']},
  {k:'fish',w:'fish',ipa:'/fɪʃ/',pos:'n',vi:'con cá',em:'🐠',
   d:`<g transform="translate(700 390)"><rect x="-120" y="-100" width="240" height="140" rx="10" fill="#9fd8f5" stroke="#5c8aa8" stroke-width="5" opacity=".95"/><path d="M-110 30 q30 -14 60 0 t60 0 t60 0 t40 0 v8 h-220z" fill="#e8c27a"/></g>`+E('🐠',650,330,46)+E('🐟',735,350,46)+E('🐡',690,395,40)+`<rect x="590" y="430" width="220" height="70" fill="#8b5a2b"/>`,
   b:[575,285,250,220],
   say:["There are three fish in a big tank.","One fish is orange and one fish is blue.","The children like watching the fish."],
   vis:['Có ba con cá trong một bể to.','Một con màu cam và một con màu xanh dương.','Các bạn nhỏ thích ngắm cá.']},
  {k:'teeth',w:'toothache',ipa:'/ˈtuːθeɪk/',pos:'n',vi:'đau răng',em:'🦷',
   p:{x:610,y:710,s:.95,age:'kid',hair:{s:'curly',c:'black'},top:'#ffa62b',bot:'#2f6fd0',shorts:1,face:'crying',pose:'mouth'},
   extra:E('🦷',660,560,34),
   say:["This little boy has got a toothache.","He's got curly black hair.","He's crying because his tooth hurts."],
   vis:['Cậu bé nhỏ này bị đau răng.','Cậu bé có tóc xoăn màu đen.','Cậu bé khóc vì răng bị đau.']}
 ],
 qa:[
  {q:"What's the weather like today?",a:"It's cold and it's raining.",kw:['rain','raining','cold','rainy','cloudy'],vi:'Hôm nay thời tiết thế nào?'},
  {q:"Where are the people?",a:"They're in the waiting room at the doctor's.",kw:['doctor','waiting room','hospital'],vi:'Mọi người đang ở đâu?'},
  {q:"What's the matter with the girl in the yellow dress?",a:"She's got a stomach-ache.",kw:['stomach-ache','stomach'],vi:'Bạn gái mặc váy vàng bị sao?'},
  {q:"Tell me about the doctor.",a:"She's got short black hair and glasses and she's wearing a white coat.",kw:['short','black','glasses','white coat'],vi:'Kể về bác sĩ nhé.'},
  {q:"What's the nurse carrying?",a:"He's carrying a cup of tea.",kw:['cup of tea','tea','cup'],vi:'Y tá đang mang gì?'},
  {q:"How many fish are there?",a:"There are three fish in the tank.",kw:['three','3'],vi:'Có bao nhiêu con cá?'}
 ]});

/* ===== 3. UNCLE CHARLIE'S HOTEL ===== */
SC.push({id:'hotel',t:"Uncle Charlie's hotel",vi:'Khách sạn của chú Charlie',ic:'🏨',
 bg:()=>S.sky('#6ec6ff','#c8ecff',720)+S.sun(1110,80,40)+S.cloud(800,80,.6)+
  `<rect x="0" y="560" width="1200" height="160" fill="#f3e2c2"/>`+
  `<g><rect x="20" y="110" width="620" height="460" fill="#ffecc5" stroke="#8f0500" stroke-width="6"/><path d="M0 115 L330 30 L660 115Z" fill="#8f0500"/>`+
  `<rect x="20" y="335" width="620" height="14" fill="#c8913a"/>`+
  `<rect x="330" y="120" width="12" height="440" fill="#c8913a"/>`+
  `<rect x="470" y="130" width="140" height="420" fill="#d9d9e3" stroke="#6b6b80" stroke-width="5"/><rect x="480" y="150" width="120" height="170" fill="#b8b8c8"/><rect x="480" y="370" width="120" height="170" fill="#b8b8c8"/><path d="M540 150 V320 M540 370 V540" stroke="#6b6b80" stroke-width="4"/>`+
  `<g fill="#c8913a">${Array.from({length:8},(_,i)=>`<rect x="${350+i*14}" y="${550-i*28}" width="80" height="8"/>`).join('')}</g>`+
  `</g>`+S.label(330,74,"UNCLE CHARLIE'S HOTEL",'#fff7d6','#8f0500',22)+
  `<g transform="translate(690 560)"><rect x="0" y="0" width="500" height="120" rx="20" fill="#4fc3f7" stroke="#fff" stroke-width="10"/><path d="M20 40 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#e1f5fe" stroke-width="5" fill="none"/></g>`+S.label(1080,200,'POOL','#fff','#0277bd',22)+S.bush(1150,560,.8)+S.flowers(1110,560,3,24),
 scene:{vi:'Toàn cảnh',say:["This is Uncle Charlie's hotel. It's next to a big swimming pool.","It's a hot, sunny day and the sky is blue.","Some people are inside the hotel and some people are outside by the pool."],
  vis:['Đây là khách sạn của chú Charlie. Nó ở cạnh một hồ bơi lớn.','Hôm nay trời nóng và nắng, bầu trời xanh.','Một số người ở trong khách sạn, một số ở ngoài bên hồ bơi.']},
 items:[
  {k:'charlie',w:'uncle',ipa:'/ˈʌŋkl/',pos:'n',vi:'chú, bác, cậu',em:'👨‍🦲',
   p:{x:120,y:555,s:1,age:'adult',w:1.35,hair:{s:'bald',c:'brown'},beard:'brown',top:'#ffd23f',bot:'#5d4037',face:'laugh',pose:'hold'},
   extra:`<rect x="60" y="490" width="240" height="70" fill="#8b5a2b"/>`+E('🛎️',90,480,34),
   say:["This is Uncle Charlie. He's got a big brown beard.","He's fat and he hasn't got any hair.","He's at the front desk downstairs and he's laughing."],
   vis:['Đây là chú Charlie. Chú có bộ râu nâu to.','Chú mập và không có tóc.','Chú đang ở quầy lễ tân tầng dưới và cười rất tươi.']},
  {k:'address',w:'address',ipa:'/əˈdres/',pos:'n',vi:'địa chỉ',em:'📮',
   d:S.label(258,420,'12 Park Road','#fff','#2f6fd0',22),b:[172,395,172,38],
   say:["The hotel's address is on the wall.","It's twelve Park Road."],
   vis:['Địa chỉ khách sạn ở trên tường.','Đó là số 12 đường Park.']},
  {k:'lift',w:'lift',ipa:'/lɪft/',pos:'n',vi:'thang máy',em:'🛗',
   b:[470,130,140,420],d:'',
   say:["There's a lift in the hotel.","You can go upstairs and downstairs in the lift."],
   vis:['Trong khách sạn có thang máy.','Bạn có thể lên tầng trên và xuống tầng dưới bằng thang máy.']},
  {k:'blanket',w:'blanket',ipa:'/ˈblæŋkɪt/',pos:'n',vi:'cái chăn',em:'🛏️',
   d:`<g transform="translate(60 320)"><rect x="0" y="-60" width="20" height="70" fill="#8b5a2b"/><rect x="0" y="-20" width="250" height="20" fill="#8b5a2b"/><rect x="18" y="-48" width="60" height="26" rx="10" fill="#fff"/></g>`+
    `<g transform="rotate(-90 200 288)">`+P({x:200,y:288,s:.62,age:'kid',hair:{s:'long',c:'blonde'},face:'asleep',top:'#ff7eb6',pose:'down'})+`</g>`+
    `<path d="M150 266 h156 q8 0 8 8 v26 h-164z" fill="#e57373" stroke="#b23b3b" stroke-width="3"/><path d="M150 266 v34 M180 266 v34 M210 266 v34 M240 266 v34 M270 266 v34" stroke="#f3a5a5" stroke-width="3"/>`,
   over:'',b:[55,230,260,100],
   say:["Upstairs, a girl is asleep in bed.","She's got a warm red blanket."],
   vis:['Ở tầng trên, một bạn gái đang ngủ trên giường.','Bạn ấy có một cái chăn đỏ ấm áp.']},
  {k:'awake',w:'awake',ipa:'/əˈweɪk/',pos:'adj',vi:'thức, tỉnh',em:'😃',
   p:{x:290,y:330,s:.78,age:'kid',hair:{s:'short',c:'black'},top:'#43a047',bot:'#2f6fd0',face:'surprised',pose:'hold',hold:[{e:'📖',hand:1,s:34}]},
   say:["Her brother is awake.","He's got short black hair.","He's reading a comic in their room."],
   vis:['Em trai của bạn ấy đang thức.','Cậu bé có tóc ngắn màu đen.','Cậu bé đang đọc truyện tranh trong phòng.']},
  {k:'map',w:'map of the world',ipa:'/mæp əv ðə wɜːld/',pos:'n',vi:'bản đồ thế giới',em:'🗺️',
   d:`<rect x="110" y="150" width="130" height="80" fill="#bfe6ff" stroke="#8b5a2b" stroke-width="5"/>`+E('🗺️',175,190,70),b:[105,145,140,90],
   say:["There's a map of the world on the wall."],vis:['Có một tấm bản đồ thế giới trên tường.']},
  {k:'fan',w:'fan',ipa:'/fæn/',pos:'n',vi:'cái quạt',em:'🌀',
   d:`<g transform="translate(400 260)"><rect x="-4" y="0" width="8" height="70" fill="#666"/><ellipse cy="72" rx="26" ry="6" fill="#666"/><circle r="34" fill="#cfe8ff" stroke="#666" stroke-width="4"/><path d="M0 0 L0 -30 A30 30 0 0 1 26 -15Z M0 0 L26 15 A30 30 0 0 1 -1 30Z M0 0 L-26 15 A30 30 0 0 1 -26 -15Z" fill="#7fb3e0"/></g>`,b:[360,220,80,120],
   say:["It's very hot, so there's a fan in the room.","The fan is blue and white."],vis:['Trời rất nóng nên trong phòng có quạt.','Cái quạt màu xanh và trắng.']},
  {k:'swim',w:'swim',ipa:'/swɪm/',pos:'v',vi:'bơi',em:'🏊',
   d:E('🏊',830,600,90)+E('🏊‍♀️',1000,630,80),b:[770,560,290,110],
   say:["Two children are swimming in the pool.","They love swimming on hot days."],vis:['Hai bạn nhỏ đang bơi trong hồ.','Các bạn thích bơi vào những ngày nóng.']},
  {k:'towel',w:'towel',ipa:'/ˈtaʊəl/',pos:'n',vi:'khăn tắm',em:'🧺',
   p:{x:720,y:545,s:1,age:'adult',hair:{s:'long',c:'red'},top:'#ff7eb6',bot:'#ff7eb6',short_sleeve:1,face:'happy',pose:'up',
      extra:''},
   extra:`<path d="M680 322 q40 -20 80 0 l-6 26 q-34 -14 -68 0z" fill="#ffd23f" stroke="#c8913a" stroke-width="3"/>`,
   say:["This woman is drying her hair with a towel.","She's got long red hair.","The towel is yellow."],vis:['Người phụ nữ này đang lau khô tóc bằng khăn.','Cô ấy có mái tóc dài màu đỏ.','Cái khăn màu vàng.']},
  {k:'shower',w:'shower',ipa:'/ˈʃaʊə/',pos:'n',vi:'vòi sen',em:'🚿',
   d:`<g transform="translate(1110 540)"><rect x="-5" y="-280" width="10" height="280" fill="#9aa"/><path d="M0 -280 h-50" stroke="#9aa" stroke-width="10"/><ellipse cx="-55" cy="-270" rx="22" ry="8" fill="#9aa"/></g>`+S.rain(1030,280,60,200,'#4fc3f7'),
   p:{x:1055,y:545,s:.95,age:'adult',hair:{s:'short',c:'black'},top:'#2f6fd0',bot:'#2f6fd0',short_sleeve:1,shorts:1,face:'laugh',pose:'up'},
   say:["A man is having a shower next to the pool.","He's got short black hair.","The water is cold, but he's laughing."],vis:['Một người đàn ông đang tắm vòi sen cạnh hồ bơi.','Anh ấy có tóc ngắn màu đen.','Nước lạnh nhưng anh ấy vẫn cười.']},
  {k:'seat',w:'seat',ipa:'/siːt/',pos:'n',vi:'chỗ ngồi, ghế',em:'💺',
   d:`<g transform="translate(870 540)"><path d="M-80 -10 h160 l20 -40 h-30 l-14 28 h-136z" fill="#ff8a50"/><path d="M-70 -10 v20 M70 -10 v20" stroke="#8b5a2b" stroke-width="6"/></g>`+E('🕶️',840,520,34)+E('📱',900,520,26),b:[780,480,190,80],
   say:["There's an orange seat next to the pool.","There are some sunglasses and a phone on it."],vis:['Có một chiếc ghế màu cam cạnh hồ bơi.','Trên ghế có kính râm và một cái điện thoại.']}
 ],
 qa:[
  {q:"What's the weather like?",a:"It's hot and sunny.",kw:['hot','sunny','sun'],vi:'Thời tiết thế nào?'},
  {q:"What does Uncle Charlie look like?",a:"He's fat and he's got a brown beard.",kw:['fat','beard','brown','no hair','bald'],vi:'Chú Charlie trông thế nào?'},
  {q:"What's the hotel's address?",a:"It's twelve Park Road.",kw:['12','twelve','park road'],vi:'Địa chỉ khách sạn là gì?'},
  {q:"Is the boy upstairs asleep or awake?",a:"He's awake. He's reading a comic.",kw:['awake','reading','comic'],vi:'Cậu bé tầng trên đang ngủ hay thức?'},
  {q:"What are the children doing in the pool?",a:"They're swimming.",kw:['swim','swimming'],vi:'Các bạn nhỏ trong hồ đang làm gì?'},
  {q:"What's the woman doing with the towel?",a:"She's drying her hair with the towel.",kw:['dry','drying','hair'],vi:'Người phụ nữ đang làm gì với cái khăn?'}
 ]});

/* ===== 4. IN THE COUNTRYSIDE ===== */
SC.push({id:'country',t:'In the countryside',vi:'Ở vùng quê',ic:'🏞️',
 bg:()=>S.sky('#9fd3f7','#e4f5ff',720)+S.cloud(140,80,.8,'#e9eef5')+S.cloud(520,60,.6,'#e9eef5')+
  S.mountain(900,330,560,300,'#8d9bb5',1)+S.mountain(1120,330,420,220,'#a3b0c7',1)+
  S.ground(330,'#9ed36a')+`<path d="M0 360 Q300 340 600 370 T1200 360 V720 H0Z" fill="#8cc85a"/>`+
  S.pine(30,360,.6)+S.pine(90,350,.7)+S.pine(150,360,.55)+S.pine(205,352,.65)+
  `<path d="M700 330 Q690 420 650 470 Q560 560 560 720 H720 Q700 600 790 520 Q850 460 820 330Z" fill="#5fb8f0"/>`+
  `<rect x="0" y="560" width="520" height="160" fill="#e7c86b"/>`+Array.from({length:7},(_,i)=>`<path d="M0 ${575+i*22} H520" stroke="#c9a94a" stroke-width="4"/>`).join(''),
 scene:{vi:'Toàn cảnh',say:["This is the countryside. There are mountains, a forest, a lake and a river.","It was raining this morning, but now it's sunny and there's a rainbow.","There's some snow on the top of the mountain.","A family is having a picnic on the grass."],
  vis:['Đây là vùng quê. Có núi, rừng, hồ và sông.','Sáng nay trời mưa, nhưng giờ trời nắng và có cầu vồng.','Có tuyết trên đỉnh núi.','Một gia đình đang đi dã ngoại trên bãi cỏ.']},
 items:[
  {k:'rainbow',w:'rainbow',ipa:'/ˈreɪnbəʊ/',pos:'n',vi:'cầu vồng',em:'🌈',d:S.rainbow(380,300,190),b:[190,100,380,130],
   say:["There's a beautiful rainbow in the sky.","It's got lots of colours."],vis:['Có một cầu vồng đẹp trên bầu trời.','Nó có rất nhiều màu sắc.']},
  {k:'mountain',w:'mountain',ipa:'/ˈmaʊntɪn/',pos:'n',vi:'ngọn núi',em:'🏔️',d:'',b:[700,30,500,300],
   say:["There are two big mountains.","There's some snow on the top of the mountains."],vis:['Có hai ngọn núi lớn.','Có tuyết trên đỉnh núi.']},
  {k:'waterfall',w:'waterfall',ipa:'/ˈwɔːtəfɔːl/',pos:'n',vi:'thác nước',em:'💦',
   d:`<rect x="730" y="190" width="70" height="150" rx="10" fill="#8ad3ff"/>`+Array.from({length:5},(_,i)=>`<path d="M${740+i*13} 200 V335" stroke="#fff" stroke-width="3" opacity=".8"/>`).join('')+`<ellipse cx="765" cy="340" rx="60" ry="14" fill="#fff" opacity=".8"/>`,b:[710,180,110,175],
   say:["There's a waterfall on the mountain.","The water is falling into the river."],vis:['Có một thác nước trên núi.','Nước đang đổ xuống dòng sông.']},
  {k:'forest',w:'forest',ipa:'/ˈfɒrɪst/',pos:'n',vi:'khu rừng',em:'🌲',d:'',b:[0,150,250,215],
   say:["There's a forest on the left.","There are lots of tall green trees in it."],vis:['Có một khu rừng ở bên trái.','Trong rừng có nhiều cây xanh cao.']},
  {k:'lake',w:'lake',ipa:'/leɪk/',pos:'n',vi:'cái hồ',em:'🏝️',
   d:`<ellipse cx="1030" cy="430" rx="160" ry="48" fill="#5fb8f0"/><ellipse cx="1060" cy="425" rx="46" ry="16" fill="#e7c86b"/>`+E('🌴',1060,395,50),b:[870,370,320,110],
   say:["There's a blue lake near the mountains.","There's a small island with a tree in the lake."],vis:['Có một cái hồ xanh gần dãy núi.','Giữa hồ có một hòn đảo nhỏ với một cái cây.']},
  {k:'river',w:'river',ipa:'/ˈrɪvə/',pos:'n',vi:'dòng sông',em:'🛶',d:E('🦆',700,600,46)+E('🦆',650,660,40),b:[560,420,240,300],
   say:["A long river goes through the fields.","Two ducks are swimming in the river."],vis:['Một con sông dài chảy qua cánh đồng.','Hai con vịt đang bơi trên sông.']},
  {k:'farmer',w:'tractor',ipa:'/ˈtræktə/',pos:'n',vi:'máy kéo',em:'🚜',
   d:E('🚜',360,470,150),
   p:{x:240,y:560,s:.95,age:'old',hair:{s:'short',c:'grey'},beard:'grey',hat:'#c8913a',top:'#c0392b',bot:'#33415c',face:'happy',pose:'wave'},
   say:["The farmer is next to his red tractor.","He's old and he's got a grey beard and a hat.","He's waving at the family."],vis:['Bác nông dân đứng cạnh máy kéo màu đỏ.','Bác đã già, có râu xám và đội mũ.','Bác đang vẫy tay chào gia đình.']},
  {k:'field',w:'field',ipa:'/fiːld/',pos:'n',vi:'cánh đồng',em:'🌾',d:E('🌾',60,600,60)+E('🌾',120,610,60)+E('🥕',440,640,48)+E('🥬',480,670,48)+E('🌾',90,670,60),b:[0,560,520,160],
   say:["There's a big yellow field.","There are some vegetables in the field too."],vis:['Có một cánh đồng lớn màu vàng.','Trên cánh đồng còn có cả rau củ.']},
  {k:'picnic',w:'sandwich',ipa:'/ˈsænwɪtʃ/',pos:'n',vi:'bánh mì kẹp',em:'🥪',
   d:`<path d="M880 640 l200 -10 l20 60 l-240 10z" fill="#ff6b6b"/><path d="M900 640 l30 0 l10 58 l-30 2z M960 637 l30 -1 l10 58 l-30 1z M1020 634 l30 -1 l10 58 l-30 1z" fill="#fff" opacity=".7"/>`+E('🥪',930,655,44)+E('🥗',1000,650,44)+E('🧺',1080,640,52),b:[860,610,260,100],
   say:["The family has got sandwiches and a salad.","They're sitting on a red and white blanket."],vis:['Gia đình có bánh mì kẹp và sa-lát.','Họ ngồi trên một tấm chăn đỏ trắng.']},
  {k:'leaves',w:'leaves',ipa:'/liːvz/',pos:'n (số nhiều của leaf)',vi:'những chiếc lá',em:'🍂',
   p:{x:1150,y:600,s:.9,age:'kid',hair:{s:'plaits',c:'black'},top:'#ffb703',bot:'#2f6fd0',face:'laugh',pose:'up',flip:1},
   extra:E('🍂',1110,420,36)+E('🍁',1190,430,32)+E('🍃',1150,395,32),
   say:["This girl is playing with some leaves.","She's got black hair in two plaits.","She's laughing because the leaves are falling on her."],vis:['Bạn gái này đang chơi với lá cây.','Bạn ấy có tóc đen tết hai bím.','Bạn ấy cười vì lá rơi lên người.']},
  {k:'ride',w:'ride',ipa:'/raɪd/',pos:'v',vi:'cưỡi, đi (xe, ngựa)',em:'🐴',
   d:E('🏇',440,360,110),b:[385,300,115,115],
   say:["A boy is riding a horse near the forest.","The horse is brown and it's running fast."],vis:['Một cậu bé đang cưỡi ngựa gần khu rừng.','Con ngựa màu nâu và đang chạy nhanh.']},
  {k:'dad',w:'rock',ipa:'/rɒk/',pos:'n',vi:'tảng đá',em:'🪨',
   d:`<path d="M830 560 q10 -50 60 -56 q50 -4 66 50 q6 20 -20 22 h-90 q-20 0 -16 -16z" fill="#9e9e9e"/><path d="M850 540 q20 -20 40 -18" stroke="#bdbdbd" stroke-width="6" fill="none"/>`,
   p:{x:890,y:600,s:.95,age:'adult',hair:{s:'short',c:'brown'},glasses:1,top:'#2f6fd0',bot:'#5d4037',face:'happy',pose:'phone',hold:[{e:'📷',hand:1,s:34}]},
   say:["The dad is standing next to a big grey rock.","He's got short brown hair and glasses.","He's taking a photo of the rainbow."],vis:['Người bố đứng cạnh một tảng đá xám lớn.','Ông có tóc nâu ngắn và đeo kính.','Ông đang chụp ảnh cầu vồng.']}
 ],
 qa:[
  {q:"What's the weather like now?",a:"It's sunny and there's a rainbow.",kw:['sunny','rainbow','sun'],vi:'Bây giờ thời tiết thế nào?'},
  {q:"What can you see on the top of the mountain?",a:"There's some snow on the top of the mountain.",kw:['snow'],vi:'Trên đỉnh núi có gì?'},
  {q:"What's the farmer doing?",a:"He's waving at the family.",kw:['waving','wave','tractor'],vi:'Bác nông dân đang làm gì?'},
  {q:"What's the boy near the forest doing?",a:"He's riding a horse.",kw:['riding','ride','horse'],vi:'Cậu bé gần rừng đang làm gì?'},
  {q:"What's the family eating?",a:"They're eating sandwiches and a salad.",kw:['sandwich','sandwiches','salad','picnic'],vi:'Gia đình đang ăn gì?'},
  {q:"What's in the lake?",a:"There's a small island in the lake.",kw:['island','tree'],vi:'Trong hồ có gì?'}
 ]});

/* ===== 5. OUR TOWN IN WINTER ===== */
const shop=(x,w,h,c,roof,name,fc)=>`<g><rect x="${x}" y="${470-h}" width="${w}" height="${h}" fill="${c}" stroke="#562400" stroke-width="4"/><rect x="${x-6}" y="${470-h-14}" width="${w+12}" height="16" fill="${roof}"/><path d="M${x-6} ${470-h-14} h${w+12} v-6 q-${(w+12)/2} -10 -${w+12} 0z" fill="#fff"/>
 ${[0,1].map(r=>[0,1,2].map(cn=>`<rect x="${x+12+cn*(w-24)/3}" y="${470-h+44+r*62}" width="${(w-24)/3-10}" height="40" fill="${r?'#ffe9a8':'#bfe6ff'}" stroke="#562400" stroke-width="2"/>`).join('')).join('')}
 <rect x="${x+w/2-22}" y="420" width="44" height="50" fill="#562400"/></g>`+S.label(x+w/2,470-h+30,name,'#fff',fc||'#562400',18);
SC.push({id:'town',t:'Our town in winter',vi:'Thị trấn mùa đông',ic:'🏙️',
 bg:()=>S.sky('#9aaecb','#dbe4f0',720)+S.cloud(200,60,.8,'#c3cddb')+S.cloud(900,50,.9,'#c3cddb')+
  shop(20,200,280,'#ffd6a5','#8f0500','BANK')+shop(240,210,250,'#cde7c4','#044529','LIBRARY')+shop(470,230,300,'#ffecc5','#c8913a','SUPERMARKET')+shop(720,180,230,'#f7c6d0','#8f0500','CAFÉ')+shop(920,260,270,'#c9daf8','#2f6fd0','SPORTS CENTRE')+
  `<rect y="470" width="1200" height="250" fill="#eef3f8"/><rect y="470" width="1200" height="20" fill="#cfd8e3"/>`+
  `<ellipse cx="600" cy="610" rx="330" ry="80" fill="#f8fbff" stroke="#cfd8e3" stroke-width="4"/>`+S.snow(0,0,1200,700),
 scene:{vi:'Toàn cảnh',say:["This is the town square in winter. It's Christmas time!","It's very cold and it's snowing.","There are lots of shops and buildings around the square.","People are wearing warm coats, scarves and hats."],
  vis:['Đây là quảng trường thị trấn vào mùa đông. Đang là dịp Giáng sinh!','Trời rất lạnh và tuyết đang rơi.','Có nhiều cửa hàng và toà nhà quanh quảng trường.','Mọi người mặc áo khoác ấm, quàng khăn và đội mũ.']},
 items:[
  {k:'bank',w:'bank',ipa:'/bæŋk/',pos:'n',vi:'ngân hàng',em:'🏦',d:'',b:[20,180,200,290],say:["The bank is on the left.","It's next to the library."],vis:['Ngân hàng ở bên trái.','Nó ở cạnh thư viện.']},
  {k:'library',w:'library',ipa:'/ˈlaɪbrəri/',pos:'n',vi:'thư viện',em:'📚',d:'',b:[240,210,210,260],say:["The library is green.","You can read and borrow books there."],vis:['Thư viện màu xanh lá.','Bạn có thể đọc và mượn sách ở đó.']},
  {k:'supermarket',w:'supermarket',ipa:'/ˈsuːpəmɑːkɪt/',pos:'n',vi:'siêu thị',em:'🛒',d:'',b:[470,160,230,310],say:["The supermarket is the biggest building.","People buy food there."],vis:['Siêu thị là toà nhà lớn nhất.','Mọi người mua thức ăn ở đó.']},
  {k:'cafe',w:'café',ipa:'/ˈkæfeɪ/',pos:'n',vi:'quán cà phê',em:'☕',d:'',b:[720,230,180,240],say:["The café is pink.","You can drink hot chocolate there."],vis:['Quán cà phê màu hồng.','Bạn có thể uống sô-cô-la nóng ở đó.']},
  {k:'sports',w:'sports centre',ipa:'/ˈspɔːts ˌsentə/',pos:'n',vi:'trung tâm thể thao',em:'🏀',d:'',b:[920,190,260,280],say:["The sports centre is blue.","Children play basketball and swim there."],vis:['Trung tâm thể thao màu xanh dương.','Trẻ em chơi bóng rổ và bơi ở đó.']},
  {k:'square',w:'square',ipa:'/skweə/',pos:'n',vi:'quảng trường',em:'🎄',
   d:S.pine(600,610,.9,'#2e7d4f',1)+E('⭐',600,425,40)+E('🎁',560,600,36)+E('🎁',640,604,34),b:[520,400,160,215],
   say:["There's a big Christmas tree in the middle of the square.","There are some presents under the tree."],vis:['Có một cây thông Noel lớn ở giữa quảng trường.','Có vài món quà dưới gốc cây.']},
  {k:'carry',w:'carry',ipa:'/ˈkæri/',pos:'v',vi:'mang, xách',em:'🛍️',
   p:{x:400,y:640,s:1.05,age:'adult',h:1.1,w:.85,hair:{s:'short',c:'black'},coat:'#5d4037',top:'#ffecc5',bot:'#33415c',scarf:'#044529',face:'tired',pose:'side',hold:[{e:'🛍️',hand:0,dy:6,s:44},{e:'🛍️',hand:1,dy:6,s:44}]},
   say:["This man is carrying two heavy bags.","He's tall and thin and he's wearing a brown coat.","He's tired because the bags are heavy."],vis:['Người đàn ông này đang xách hai cái túi nặng.','Anh ấy cao gầy và mặc áo khoác nâu.','Anh ấy mệt vì túi rất nặng.']},
  {k:'drop',w:'drop',ipa:'/drɒp/',pos:'v',vi:'làm rơi',em:'🍎',
   p:{x:790,y:640,s:1.05,age:'adult',hair:{s:'bob',c:'blonde'},coat:'#8f0500',top:'#ffecc5',bot:'#33415c',hat:'#044529',face:'surprised',pose:'up'},
   extra:E('🍎',830,640,30)+E('🍎',860,660,30)+E('🍏',805,668,28)+E('🛍️',755,655,40),
   say:["Oh dear! This woman has dropped her apples.","She's got short blonde hair and a green hat.","She's surprised and she's not happy."],vis:['Ôi trời! Người phụ nữ này làm rơi táo.','Cô ấy có tóc vàng ngắn và đội mũ xanh lá.','Cô ấy ngạc nhiên và không vui.']},
  {k:'slow',w:'slowly',ipa:'/ˈsləʊli/',pos:'adv',vi:'một cách chậm rãi',em:'🐢',
   p:{x:1000,y:650,s:1,age:'old',h:.95,hair:{s:'short',c:'white'},moustache:'white',coat:'#044529',top:'#ffecc5',bot:'#562400',cap:'#562400',face:'happy',pose:'side',walk:1},
   extra:`<path d="M1036 580 L1048 650" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>`+E('🐕',1075,640,56),
   say:["This old man is walking slowly with his dog.","He's got white hair and a white moustache.","He's wearing a green coat and a brown hat."],vis:['Ông cụ này đang đi bộ chậm rãi với chú chó.','Ông có tóc trắng và ria mép trắng.','Ông mặc áo khoác xanh lá và đội mũ nâu.']},
  {k:'snow',w:'snow',ipa:'/snəʊ/',pos:'n, v',vi:'tuyết, (tuyết) rơi',em:'☃️',
   d:E('☃️',180,600,110),
   p:{x:90,y:690,s:1,age:'kid',hair:{s:'curly',c:'brown'},coat:'#2f6fd0',top:'#2f6fd0',bot:'#33415c',scarf:'#ffd23f',face:'laugh',pose:'wave'},
   say:["It's snowing, so this boy is making a snowman.","He's got curly brown hair and a yellow scarf.","He's very happy."],vis:['Tuyết đang rơi nên cậu bé này đang làm người tuyết.','Cậu bé có tóc nâu xoăn và quàng khăn vàng.','Cậu bé rất vui.']},
  {k:'market',w:'market',ipa:'/ˈmɑːkɪt/',pos:'n',vi:'chợ',em:'🏪',
   d:`<g transform="translate(250 600)"><path d="M-70 -80 h140 l12 30 h-164z" fill="#c0392b"/><path d="M-70 -80 h28 l-6 30 h-28z M-14 -80 h28 l2 30 h-28z M42 -80 h28 l12 30 h-28z" fill="#fff"/><rect x="-66" y="-50" width="132" height="10" fill="#8b5a2b"/><rect x="-66" y="-10" width="132" height="40" fill="#8b5a2b"/><path d="M-60 -50 v80 M60 -50 v80" stroke="#562400" stroke-width="5"/></g>`+E('🥐',220,580,30)+E('🍪',255,580,30)+E('🧁',290,580,30),
   b:[176,515,150,120],
   say:["There's a small market in the square.","You can buy cakes and biscuits there."],vis:['Có một cái chợ nhỏ trên quảng trường.','Bạn có thể mua bánh ngọt và bánh quy ở đó.']}
 ],
 qa:[
  {q:"What's the weather like?",a:"It's very cold and it's snowing.",kw:['cold','snow','snowing','winter'],vi:'Thời tiết thế nào?'},
  {q:"Where's the Christmas tree?",a:"It's in the middle of the square.",kw:['middle','square','centre'],vi:'Cây thông Noel ở đâu?'},
  {q:"What's the woman in the red coat doing?",a:"She's dropped her apples.",kw:['drop','dropped','apples'],vi:'Người phụ nữ mặc áo đỏ đang làm gì?'},
  {q:"How is the old man walking?",a:"He's walking slowly with his dog.",kw:['slowly','slow','dog'],vi:'Ông cụ đi bộ thế nào?'},
  {q:"Where can you read books?",a:"You can read books in the library.",kw:['library'],vi:'Bạn có thể đọc sách ở đâu?'},
  {q:"What's the boy making?",a:"He's making a snowman.",kw:['snowman','snow'],vi:'Cậu bé đang làm gì?'}
 ]});

/* ===== 6. HOLIDAY AT THE BEACH ===== */
SC.push({id:'beach',t:'Holiday at the beach',vi:'Kì nghỉ ở biển',ic:'🏖️',
 bg:()=>S.sky('#56b4f0','#bfe7ff',360)+S.sun(110,90,42)+S.cloud(560,70,.7)+S.cloud(980,100,.5)+
  `<rect y="300" width="1200" height="200" fill="#2a8fd6"/>`+Array.from({length:6},(_,i)=>`<path d="M${i*220} ${330+i%2*30} q30 -14 60 0 t60 0" stroke="#bfe7ff" stroke-width="5" fill="none"/>`).join('')+
  `<path d="M0 470 Q300 440 600 470 T1200 460 V720 H0Z" fill="#f6dca0"/><path d="M0 470 Q300 440 600 470 T1200 460" stroke="#fff" stroke-width="10" fill="none" opacity=".8"/>`+
  E('🐚',1150,690,30)+E('⭐',40,700,26),
 scene:{vi:'Toàn cảnh',say:["It's the summer holidays and we're at the beach.","It's sunny and windy. The sea is blue and there are some big waves.","Everyone is having fun on the sand and in the sea."],
  vis:['Đang là kì nghỉ hè và chúng ta ở bãi biển.','Trời nắng và có gió. Biển xanh và có vài con sóng lớn.','Mọi người đang vui chơi trên cát và dưới biển.']},
 items:[
  {k:'sail',w:'sail',ipa:'/seɪl/',pos:'v',vi:'đi thuyền buồm',em:'⛵',d:E('⛵',900,300,120),b:[835,230,130,130],
   say:["Someone is sailing a boat on the sea.","The boat has got a white sail."],vis:['Có người đang đi thuyền buồm trên biển.','Chiếc thuyền có cánh buồm trắng.']},
  {k:'windy',w:'windy',ipa:'/ˈwɪndi/',pos:'adj',vi:'có gió',em:'🌬️',
   d:`<path d="M640 140 L700 260" stroke="#fff" stroke-width="2"/>`+`<g transform="translate(640 140) rotate(-20)"><path d="M0 -50 L36 0 L0 50 L-36 0Z" fill="#ff6b6b"/><path d="M0 -50 V50 M-36 0 H36" stroke="#562400" stroke-width="2"/></g>`+E('🌬️',540,180,60),b:[500,80,200,180],
   say:["It's windy today, so it's a good day for kites.","The kite is red and it's flying high."],vis:['Hôm nay có gió nên là ngày đẹp để thả diều.','Con diều màu đỏ và bay rất cao.']},
  {k:'fishing',w:'go fishing',ipa:'/ɡəʊ ˈfɪʃɪŋ/',pos:'v',vi:'đi câu cá',em:'🎣',
   d:`<path d="M1060 470 q20 -70 90 -70 q50 0 50 70z" fill="#9e9e9e"/><path d="M1075 360 L1010 300" stroke="#562400" stroke-width="4"/><path d="M1010 300 V380" stroke="#562400" stroke-width="1.5"/>`+E('🐟',1010,395,30),
   p:{x:1130,y:430,s:.85,flip:1,age:'old',hair:{s:'short',c:'grey'},beard:'grey',hat:'#ffd23f',top:'#2f6fd0',bot:'#5d4037',face:'happy',pose:'point'},
   say:["Grandpa is fishing from a big rock.","He's got a grey beard and a yellow hat.","He's caught a fish!"],vis:['Ông đang câu cá trên một tảng đá lớn.','Ông có râu xám và đội mũ vàng.','Ông câu được một con cá rồi!']},
  {k:'kick',w:'kick',ipa:'/kɪk/',pos:'v',vi:'đá',em:'⚽',
   p:{x:150,y:640,s:1.05,age:'kid',hair:{s:'spiky',c:'black'},top:'#e53935',bot:'#fff',shorts:1,short_sleeve:1,face:'laugh',pose:'hips',walk:1},
   extra:E('⚽',225,628,40),
   say:["This boy is kicking a ball.","He's got short black hair and a red T-shirt.","He loves playing football."],vis:['Cậu bé này đang đá bóng.','Cậu bé có tóc đen ngắn và mặc áo phông đỏ.','Cậu bé rất thích chơi bóng đá.']},
  {k:'skip',w:'skip',ipa:'/skɪp/',pos:'v',vi:'nhảy dây',em:'🪢',
   p:{x:340,y:660,s:1.05,age:'kid',hair:{s:'pony',c:'brown'},top:'#ffb703',dress:1,face:'laugh',pose:'side'},
   extra:`<path d="M304 600 Q340 700 376 600" stroke="#e53935" stroke-width="4" fill="none"/>`,
   say:["This girl is skipping with a rope.","She's got brown hair in a ponytail.","She's wearing a yellow dress."],vis:['Bạn gái này đang nhảy dây.','Bạn ấy có tóc nâu buộc đuôi ngựa.','Bạn ấy mặc váy vàng.']},
  {k:'hop',w:'hop',ipa:'/hɒp/',pos:'v',vi:'nhảy lò cò',em:'🦘',
   p:{x:500,y:600,s:1,age:'kid',hop:1,hair:{s:'short',c:'red'},top:'#43a047',bot:'#2f6fd0',shorts:1,short_sleeve:1,face:'laugh',pose:'up'},extra:'<ellipse cx="495" cy="640" rx="30" ry="6" fill="#d9bd7e"/>',
   say:["This boy is hopping on one leg.","He's got short red hair.","He's wearing a green T-shirt and blue shorts."],vis:['Cậu bé này đang nhảy lò cò bằng một chân.','Cậu bé có tóc đỏ ngắn.','Cậu bé mặc áo phông xanh lá và quần đùi xanh dương.']},
  {k:'text',w:'text',ipa:'/tekst/',pos:'v, n',vi:'nhắn tin',em:'📱',
   p:{x:650,y:600,s:1,age:'adult',h:.95,hair:{s:'long',c:'black'},top:'#7e57c2',bot:'#33415c',short_sleeve:1,face:'happy',pose:'phone',hold:[{e:'📱',hand:1,s:28}]},
   say:["This teenager is texting her friend.","She's got long black hair.","She's sending a message about the beach."],vis:['Chị thiếu niên này đang nhắn tin cho bạn.','Chị ấy có tóc dài màu đen.','Chị ấy gửi tin nhắn về bãi biển.']},
  {k:'video',w:'video',ipa:'/ˈvɪdiəʊ/',pos:'v, n',vi:'quay video',em:'📹',
   p:{x:800,y:640,s:1.05,age:'adult',w:1.25,hair:{s:'short',c:'brown'},moustache:1,top:'#ffd23f',bot:'#2f6fd0',short_sleeve:1,shorts:1,face:'happy',pose:'cam',hold:[{e:'📹',hand:1,dx:-8,dy:2,s:40}]},
   say:["Dad is videoing the children.","He's got short brown hair and a moustache.","He's wearing a yellow shirt and blue shorts."],vis:['Bố đang quay video các con.','Ông có tóc nâu ngắn và ria mép.','Ông mặc áo vàng và quần đùi xanh.']},
  {k:'laugh',w:'laugh',ipa:'/lɑːf/',pos:'v',vi:'cười to',em:'😆',
   p:{x:960,y:660,s:1.05,age:'adult',hair:{s:'curly',c:'blonde',long:1},top:'#ff7eb6',dress:1,short_sleeve:1,face:'laugh',pose:'belly'},
   extra:E('⛱️',1060,560,130),
   say:["Mum is laughing at Dad.","She's got curly blonde hair.","She's wearing a pink dress."],vis:['Mẹ đang cười bố.','Mẹ có tóc vàng xoăn.','Mẹ mặc váy hồng.']},
  {k:'dressup',w:'dress up',ipa:'/dres ʌp/',pos:'v',vi:'hoá trang',em:'🏴‍☠️',
   p:{x:1120,y:700,s:.95,flip:1,age:'kid',hair:{s:'short',c:'black'},hat:'#222',top:'#fff',stripes:'#e53935',bot:'#222',face:'laugh',pose:'point',hold:[{e:'🗡️',hand:1,s:34}]},
   say:["This boy is dressed up as a pirate.","He's wearing a black hat and a red and white T-shirt.","He's playing a pirate game."],vis:['Cậu bé này hoá trang thành cướp biển.','Cậu bé đội mũ đen và mặc áo phông sọc đỏ trắng.','Cậu bé đang chơi trò cướp biển.']}
 ],
 qa:[
  {q:"What's the weather like?",a:"It's sunny and windy.",kw:['sunny','windy','wind','hot'],vi:'Thời tiết thế nào?'},
  {q:"What's the boy with the ball doing?",a:"He's kicking the ball.",kw:['kicking','kick','football'],vi:'Cậu bé với quả bóng đang làm gì?'},
  {q:"What's the girl in the yellow dress doing?",a:"She's skipping.",kw:['skipping','skip','rope'],vi:'Bạn gái mặc váy vàng đang làm gì?'},
  {q:"What's Dad doing?",a:"He's videoing the children.",kw:['video','videoing','camera'],vi:'Bố đang làm gì?'},
  {q:"Why is Mum laughing?",a:"She's laughing because Dad is funny.",kw:['laughing','funny','dad'],vi:'Vì sao mẹ cười?'},
  {q:"What can you see on the sea?",a:"There's a boat with a white sail.",kw:['boat','sail','sailing','waves'],vi:'Trên biển có gì?'}
 ]});

window.SCENES=SC;
})();
