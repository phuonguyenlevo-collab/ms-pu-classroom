/* Get Ready for Starters · Unit 15 · At the beach (sách tr. 98–103) */
window.UNIT={id:'u15',no:15,title:'At the beach',vi:'Ở bãi biển',page:'tr. 98–103',
W:[
['sea','/siː/','n','biển','1f30a'],['beach','/biːtʃ/','n','bãi biển','1f3d6'],['sand','/sænd/','n','cát','1f3dc'],['water','/ˈwɔːtə/','n','nước','1f4a7'],
['shell','/ʃel/','n','vỏ sò','1f41a'],['camera','/ˈkæmərə/','n','máy ảnh','1f4f7'],['ice cream','/ˌaɪs ˈkriːm/','n','kem','1f366'],['kite','/kaɪt/','n','con diều','1fa81'],
['ball','/bɔːl/','n','quả bóng','1f3d0'],['bike','/baɪk/','n','xe đạp','1f6b2'],['book','/bʊk/','n','quyển sách','1f4d8'],['radio','/ˈreɪdiəʊ/','n','đài radio','1f4fb'],
['hat','/hæt/','n','cái mũ','1f452'],['sausage','/ˈsɒsɪdʒ/','n','xúc xích','1f32d'],['sun','/sʌn/','n','mặt trời','2600']
],
G:[
{id:'g1',tab:'a bike to ride',t:'Lucy’s got a bike to ride · to + động từ',rt:'Có cái gì để làm gì',
 rule:'{{Lucy’s got a bike to ride.}} {{Kim’s got some fruit to eat.}}<br>{{a kite to fly}} {{a book to read}} {{a hat to wear}} {{a ball to kick}} {{juice to drink}} {{a radio to listen to}}',
 items:[
 {t:'mc',q:'Lucy’s got a bike to ___.',pic:'1f6b2',o:['ride','read','drink','eat'],a:0,s:'Lucy’s got a bike to ride.',m:['đạp','đọc','uống','ăn']},
 {t:'mc',q:'Kim’s got some fruit to ___.',pic:'1f347',o:['wear','eat','fly','kick'],a:1,s:'Kim’s got some fruit to eat.',m:['mặc','ăn','thả','đá']},
 {t:'mc',q:'Nick’s got a kite to ___.',pic:'1fa81',o:['fly','ride','read','drink'],a:0,s:'Nick’s got a kite to fly.',m:['thả','đạp','đọc','uống']},
 {t:'mc',q:'Jill’s got a radio to listen ___.',pic:'1f4fb',o:['at','to','on','for'],a:1,s:'Jill’s got a radio to listen to.',m:['ở','(listen to)','trên','cho']},
 {t:'mc',q:'Ann’s got a hat to ___.',pic:'1f452',o:['eat','kick','wear','read'],a:2,s:'Ann’s got a hat to wear.',m:['ăn','đá','đội/mặc','đọc']},
 {t:'mc',q:'Bill’s got a book to ___.',pic:'1f4d8',o:['read','ride','fly','drink'],a:0,s:'Bill’s got a book to read.',m:['đọc','đạp','thả','uống']},
 {t:'type',q:'Tom’s got a ball to ___ .',pic:'1f3d0',ans:['kick','throw','catch','bounce'],s:'Tom’s got a ball to kick.'},
 {t:'order',s:'Lucy’s got a bike to ride.',pic:'1f6b2',vi:'Lucy có một chiếc xe đạp để đạp.'}
 ]},
{id:'g2',tab:'We’re swimming',t:'We’re playing tennis · We’re + V-ing',rt:'Chúng mình đang làm gì?',
 rule:'{{We’re playing tennis.}} {{We’re jumping in the sea.}} {{We’re eating burgers.}} {{We’re finding shells.}}<br>{{They’re riding horses!}} {{They’re eating ice creams.}}',
 items:[
 {t:'mc',q:'We’re ___ in the sea.',pic:'1f30a',o:['jump','jumping','jumps','jumpping'],a:1,s:'We’re jumping in the sea.',m:['nhảy','đang nhảy','nhảy (ngôi 3)','sai chính tả']},
 {t:'mc',q:'We’re ___ shells.',pic:'1f41a',o:['finding','find','finds','founding'],a:0,s:'We’re finding shells.',m:['đang tìm','tìm','tìm (ngôi 3)','sai']},
 {t:'mc',q:'Look there! They’re ___ horses!',pic:'1f40e',o:['ride','riding','rideing','rides'],a:1,s:'Look there! They’re riding horses!',m:['cưỡi','đang cưỡi','sai','cưỡi (ngôi 3)']},
 {t:'mc',q:'___ eating ice creams.',pic:'1f366',o:['They’re','There','Their','They'],a:0,s:'They’re eating ice creams.',m:['họ đang','ở đó','của họ','họ (thiếu are)']},
 {t:'sort',bins:['is','are'],items:[['Sam ___ swimming.',0,'1f3ca'],['We ___ playing tennis.',1,'1f3be'],['The children ___ happy.',1,'1f600'],['Dad ___ cooking sausages.',0,'1f32d'],['They ___ riding horses.',1,'1f40e'],['Kim ___ eating fruit.',0,'1f347']]},
 {t:'type',q:'We’re play___ tennis.',pic:'1f3be',ans:['ing'],s:'We’re playing tennis.'},
 {t:'order',s:'We’re eating burgers.',pic:'1f354',vi:'Chúng mình đang ăn bánh mì kẹp.'}
 ]},
{id:'g3',tab:'What colour’s the shell?',t:'What colour’s the shell? · Ôn tập',rt:'Hỏi màu – hỏi số lượng – ở đâu',
 rule:'{{What colour’s the shell?}} → {{It’s blue.}}<br>{{How many children are there on the beach?}} {{Where’s the kite?}} → {{It’s in the tree.}}<br>{{It’s a beautiful day. We’re at the beach!}}',
 items:[
 {t:'mc',q:'What colour’s the sea? It’s ___.',pic:'1f30a',o:['blue','red','pink','black'],a:0,s:'What colour’s the sea? It’s blue.',m:['xanh dương','đỏ','hồng','đen']},
 {t:'mc',q:'___ many shells are there? Four.',pic:'1f41a*4',o:['What','How','Where','Who'],a:1,s:'How many shells are there? Four.',m:['gì','bao nhiêu (How many)','ở đâu','ai']},
 {t:'mc',q:'Where’s the kite? It’s ___ the tree.',pic:{prep:'in',a:'1fa81',b:'1f333'},o:['in','on','under','between'],a:0,s:'Where’s the kite? It’s in the tree.',m:['trong','trên','dưới','giữa']},
 {t:'mc',q:'It’s a ___ day. We’re at the beach!',pic:'2600',o:['beautiful','ugly','dirty','angry'],a:0,s:'It’s a beautiful day. We’re at the beach!',m:['đẹp','xấu','bẩn','tức giận']},
 {t:'tf',q:'This is a shell.',pic:'1f41a',a:true},{t:'tf',q:'This is sand.',pic:'1f30a',a:false,fix:'This is the sea.'},{t:'tf',q:'This is a camera.',pic:'1f4f7',a:true},
 {t:'order',s:'What can you see on the beach?',pic:'1f3d6',vi:'Bạn có thể thấy gì trên bãi biển?'}
 ]}
],
R:[{w:'Mum',s:'Supper’s ready. Where are Nick and Sam?'},{w:'Jill',s:'Look there! They’re riding horses!'},{w:'Mum',s:'And where are Jill and Kim?'},{w:'Dad',s:'Look there! They’re eating ice creams.'},
{w:'Dad',s:'But I’ve got all these sausages here. Let’s go and get them!'},{w:'Kim',s:'Look at the sausages, Dad!'},{w:'Dad',s:'Oh no! Fish and chips for supper!'},{img:'1f3d6',s:'It’s a beautiful day. We’re at the beach!'}]};
