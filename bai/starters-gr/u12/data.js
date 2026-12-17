/* Get Ready for Starters · Unit 12 · Seeing your grandparents (sách tr. 80–85) */
window.UNIT={id:'u12',no:12,title:'Seeing your grandparents',vi:'Thăm ông bà',page:'tr. 80–85',
W:[
['grandma','/ˈɡrænmɑː/','n','bà','1f475'],['grandpa','/ˈɡrænpɑː/','n','ông','1f474'],['cousin','/ˈkʌzn/','n','anh chị em họ','1f9d2'],['flat','/flæt/','n','căn hộ','1f3e2'],
['house','/haʊs/','n','ngôi nhà','1f3e0'],['garden','/ˈɡɑːdn/','n','khu vườn','1f3e1'],['kitchen','/ˈkɪtʃɪn/','n','nhà bếp','1f373'],['flower','/ˈflaʊə/','n','bông hoa','1f337'],
['game','/ɡeɪm/','n','trò chơi','1f3b2'],['sofa','/ˈsəʊfə/','n','ghế sô-pha','1f6cb'],['clean','/kliːn/','adj','sạch sẽ','1f9fc'],['dirty','/ˈdɜːti/','adj','bẩn','1f416'],
['beautiful','/ˈbjuːtɪfl/','adj','đẹp','1f338'],['ugly','/ˈʌɡli/','adj','xấu xí','1f479'],['story','/ˈstɔːri/','n','câu chuyện','1f4d6']
],
G:[
{id:'g1',tab:'Opposites',t:'old ↔ young · clean ↔ dirty',rt:'Tính từ trái nghĩa',
 rule:'{{old – young}} {{happy – sad}} {{clean – dirty}} {{beautiful – ugly}} {{big – small}}<br>{{What beautiful flowers!}} {{Your shoes are dirty!}} {{Grandma and Grandpa are old now, but they’re very nice!}}',
 items:[
 {t:'mc',q:'clean ↔ ___',pic:'1f45e',o:['dirty','old','sad','ugly'],a:0,s:'clean, dirty',m:['bẩn','già','buồn','xấu']},
 {t:'mc',q:'old ↔ ___',pic:'1f476',o:['big','young','happy','new'],a:1,s:'old, young',m:['to','trẻ','vui','mới']},
 {t:'mc',q:'beautiful ↔ ___',pic:'1f479',o:['clean','ugly','small','funny'],a:1,s:'beautiful, ugly',m:['sạch','xấu xí','nhỏ','vui tính']},
 {t:'mc',q:'happy ↔ ___',pic:'1f622',o:['sad','angry','old','young'],a:0,s:'happy, sad',m:['buồn','giận','già','trẻ']},
 {t:'mc',q:'Sam! Your shoes are ___!',pic:'1f45f',o:['clean','dirty','beautiful','young'],a:1,s:'Sam! Your shoes are dirty!',m:['sạch','bẩn','đẹp','trẻ']},
 {t:'mc',q:'What ___ flowers!',pic:'1f490',o:['ugly','dirty','beautiful','old'],a:2,s:'What beautiful flowers!',m:['xấu','bẩn','đẹp','già']},
 {t:'type',q:'big ↔ ___',pic:'1f401',ans:['small'],s:'big, small'},
 {t:'order',s:'Grandma and Grandpa are old now.',pic:'1f475+1f474',vi:'Bà và ông giờ đã già rồi.'}
 ]},
{id:'g2',tab:'Can we…? / Let’s…',t:'Can we play a board game? · Yes, let’s!',rt:'Xin phép – rủ rê – trấn an',
 rule:'{{Grandma, can we play a board game?}} → {{Yes, let’s play this game!}}<br>{{Grandpa, can you tell us a funny story?}} → {{Yes, sit down here.}}<br>{{Don’t worry!}}',
 items:[
 {t:'mc',q:'Grandma, ___ we play a board game?',pic:'1f3b2',o:['can','are','do','is'],a:0,s:'Grandma, can we play a board game?',m:['có thể','là','làm','là']},
 {t:'mc',q:'Yes, ___ play this game!',pic:'1f3b2',o:['let’s','lets','let','we’s'],a:0,s:'Yes, let’s play this game!',m:['chúng ta hãy','sai','sai','sai']},
 {t:'mc',q:'Can you ___ us a funny story?',pic:'1f4d6',o:['say','tell','talk','speak'],a:1,s:'Can you tell us a funny story?',m:['nói (từ)','kể (chuyện)','nói chuyện','nói (ngôn ngữ)']},
 {t:'mc',q:'Yes, ___ down here.',pic:'1f6cb',o:['sit','sits','sitting','to sit'],a:0,s:'Yes, sit down here.',m:['ngồi','ngồi (ngôi 3)','đang ngồi','để ngồi']},
 {t:'mc',q:'Your shoes are dirty! – ___ worry!',pic:'1f45f',o:['Don’t','Doesn’t','Not','No'],a:0,s:'Don’t worry!',m:['đừng','không (ngôi 3)','không','không']},
 {t:'order',s:'Can we play a board game?',pic:'1f3b2',vi:'Chúng cháu chơi cờ được không ạ?'},{t:'order',s:'Can you tell us a funny story?',pic:'1f4d6',vi:'Ông kể cho chúng cháu một câu chuyện vui được không ạ?'}
 ]},
{id:'g3',tab:'What’s he doing?',t:'Who’s that? What’s he doing?',rt:'Hỏi về người trong tranh',
 rule:'{{Who’s that?}} → {{That’s Sam’s cousin, Bill.}}<br>{{What’s he doing?}} → {{He’s eating a burger.}}<br>{{They live in a flat.}} {{It’s next to a park.}}',
 items:[
 {t:'mc',q:'___ that? That’s Sam’s cousin.',pic:'1f9d2',o:['Who’s','What’s','Where’s','How’s'],a:0,s:'Who’s that? That’s Sam’s cousin.',m:['ai','gì','đâu','thế nào']},
 {t:'mc',q:'What’s he doing? He’s ___ a burger.',pic:'1f354',o:['eat','eating','eats','ate'],a:1,s:'What’s he doing? He’s eating a burger.',m:['ăn','đang ăn','ăn (ngôi 3)','đã ăn']},
 {t:'mc',q:'They live ___ a flat.',pic:'1f3e2',o:['on','in','at','to'],a:1,s:'They live in a flat.',m:['trên','trong','ở (điểm)','đến']},
 {t:'mc',q:'The flat is ___ a park.',pic:{prep:'next to',a:'1f3e2',b:'1f333'},o:['next to','in','under','on'],a:0,s:'The flat is next to a park.',m:['bên cạnh','trong','dưới','trên']},
 {t:'tf',q:'This is a flat.',pic:'1f3e2',a:true},{t:'tf',q:'This is a garden.',pic:'1f373',a:false,fix:'This is a kitchen.'},{t:'tf',q:'This is my grandma.',pic:'1f475',a:true},
 {t:'order',s:'What’s he doing?',pic:'1f9d2',vi:'Cậu ấy đang làm gì?'}
 ]}
],
R:[{w:'Grandma',s:'What beautiful flowers!'},{w:'Grandma',s:'Sam! Your shoes are dirty!'},{w:'Sam',s:'Don’t worry!'},{w:'Lucy',s:'Grandma, can we play a board game?'},{w:'Grandma',s:'Yes, let’s play this game!'},
{w:'Sam',s:'Grandpa, can you tell us a funny story?'},{w:'Grandpa',s:'Yes, sit down here.'},{w:'Lucy',s:'Grandma and Grandpa are old now, but they’re very nice!'}]};
