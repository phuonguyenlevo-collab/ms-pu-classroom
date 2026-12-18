/* Get Ready for Starters · Unit 14 · Happy birthday! (sách tr. 92–97) */
window.UNIT={id:'u14',no:14,title:'Happy birthday!',vi:'Chúc mừng sinh nhật!',page:'tr. 92–97',
W:[
['camera','/ˈkæmərə/','n','máy ảnh','1f4f7'],['watch','/wɒtʃ/','n','đồng hồ đeo tay','231a'],['guitar','/ɡɪˈtɑː/','n','đàn ghi-ta','1f3b8'],['balloon','/bəˈluːn/','n','bóng bay','1f388'],
['cake','/keɪk/','n','bánh sinh nhật','1f382'],['chocolate','/ˈtʃɒklət/','n','sô-cô-la','1f36b'],['milk','/mɪlk/','n','sữa','1f95b'],['lemonade','/ˌleməˈneɪd/','n','nước chanh','1f34b+1f964'],
['water','/ˈwɔːtə/','n','nước','1f4a7'],['orange juice','/ˈɒrɪndʒ dʒuːs/','n','nước cam','1f9c3'],['present','/ˈpreznt/','n','món quà','1f381'],['party','/ˈpɑːti/','n','bữa tiệc','1f389'],
['computer','/kəmˈpjuːtə/','n','máy tính','1f4bb'],['sweets','/swiːts/','n','kẹo','1f36c']
],
G:[
{id:'g1',tab:'Whose…?',t:'Whose is this? · Whose are these?',rt:'Của ai?',
 rule:'Một vật: {{Whose is this?}} → {{It’s his.}}<br>Nhiều vật: {{Whose are these?}} → {{They’re mine.}}<br>{{The blue one is mine and the red one is hers.}}',
 items:[
 {t:'mc',q:'___ is this? It’s his.',pic:'26bd',o:['Who','Whose','What','Where'],a:1,s:'Whose is this? It’s his.',m:['ai','của ai','cái gì','ở đâu']},
 {t:'mc',q:'Whose ___ these? They’re mine.',pic:'1f36c',o:['is','are','am','be'],a:1,s:'Whose are these? They’re mine.',m:['là (1)','là (nhiều)','là (I)','là (gốc)']},
 {t:'mc',q:'Whose is this robot? ___ his.',pic:'1f916',o:['They’re','It’s','He’s','Its'],a:1,s:'Whose is this robot? It’s his.',m:['chúng là','nó là','cậu ấy là','của nó']},
 {t:'mc',q:'Whose are these games? ___ ours.',pic:'1f3b2',o:['It’s','They’re','We’re','Our'],a:1,s:'Whose are these games? They’re ours.',m:['nó là','chúng là','chúng mình là','của chúng mình (+ danh từ)']},
 {t:'sort',bins:['Whose is this?','Whose are these?'],items:[['… robot',0,'1f916','Whose is this robot?'],['… sweets',1,'1f36c','Whose are these sweets?'],['… balloons',1,'1f388*2','Whose are these balloons?'],['… kite',0,'1fa81','Whose is this kite?'],['… games',1,'1f3b2*2','Whose are these games?'],['… doll',0,'1fa86','Whose is this doll?']]},
 {t:'order',s:'Whose is this?',pic:'1f381',vi:'Cái này của ai?'},{t:'order',s:'It’s yours. Happy birthday!',pic:'1f382',vi:'Nó là của bạn. Chúc mừng sinh nhật!'}
 ]},
{id:'g2',tab:'mine / yours / his / hers',t:'mine · yours · his · hers · ours · theirs',rt:'Đại từ sở hữu',
 rule:'{{I → mine}} {{you → yours}} {{he → his}} {{she → hers}} {{we → ours}} {{they → theirs}}<br>{{These things aren’t mine!}} {{The red one is hers.}}',
 items:[
 {t:'mc',q:'This is my sweet. It’s ___.',pic:'1f36c',o:['my','mine','me','I'],a:1,s:'This is my sweet. It’s mine.',m:['của tớ (+ danh từ)','của tớ','tớ (tân ngữ)','tớ']},
 {t:'mc',q:'This is Lucy’s doll. It’s ___.',pic:'1fa86',o:['her','hers','his','she'],a:1,s:'This is Lucy’s doll. It’s hers.',m:['của cô ấy (+ danh từ)','của cô ấy','của cậu ấy','cô ấy']},
 {t:'mc',q:'This is Tom’s kite. It’s ___.',pic:'1fa81',o:['his','hers','him','he'],a:0,s:'This is Tom’s kite. It’s his.',m:['của cậu ấy','của cô ấy','cậu ấy (tân ngữ)','cậu ấy']},
 {t:'mc',q:'These are our games. They’re ___.',pic:'1f3b2',o:['our','ours','us','we'],a:1,s:'These are our games. They’re ours.',m:['của chúng mình (+ danh từ)','của chúng mình','chúng mình (tân ngữ)','chúng mình']},
 {t:'mc',q:'These are their sweets. They’re ___.',pic:'1f36c',o:['their','theirs','them','they'],a:1,s:'These are their sweets. They’re theirs.',m:['của họ (+ danh từ)','của họ','họ (tân ngữ)','họ']},
 {t:'type',q:'It’s your present. It’s ___.',pic:'1f381',ans:['yours'],s:'It’s your present. It’s yours.'},
 {t:'order',s:'The blue one is mine and the red one is hers.',pic:'1f388',vi:'Cái màu xanh là của tớ, cái màu đỏ là của cô ấy.'}
 ]},
{id:'g3',tab:'There’s / There are',t:'There are balloons on the walls',rt:'Tả bữa tiệc',
 rule:'{{It’s Tom’s party this afternoon.}} {{His mum’s in the kitchen.}} {{She’s making a big birthday cake.}}<br>{{There are balloons on the walls.}} {{There are lots of sweets.}} {{There’s a camera on the table.}}',
 items:[
 {t:'sort',bins:['There’s','There are'],items:[['___ a big cake.',0,'1f382'],['___ lots of balloons.',1,'1f388*3'],['___ some presents.',1,'1f381*2'],['___ a camera.',0,'1f4f7'],['___ two guitars.',1,'1f3b8*2'],['___ some milk.',0,'1f95b']]},
 {t:'mc',q:'She’s ___ a big birthday cake.',pic:'1f382',o:['making','doing','eating','having'],a:0,s:'She’s making a big birthday cake.',m:['đang làm (bánh)','đang làm (việc)','đang ăn','đang có']},
 {t:'mc',q:'It’s my birthday! I’m eight years ___ today!',pic:'1f382',o:['old','age','year','older'],a:0,s:'It’s my birthday! I’m eight years old today!',m:['tuổi','tuổi (danh từ)','năm','già hơn']},
 {t:'mc',q:'Thanks for a great ___!',pic:'1f389',o:['party','present','birthday','cake'],a:0,s:'Thanks for a great party!',m:['bữa tiệc','món quà','sinh nhật','bánh']},
 {t:'tf',q:'This is lemonade.',pic:'1f34b+1f964',a:true},{t:'tf',q:'This is milk.',pic:'1f9c3',a:false,fix:'This is orange juice.'},{t:'tf',q:'These are balloons.',pic:'1f388*2',a:true},
 {t:'order',s:'There are balloons on the walls.',pic:'1f388',vi:'Có những quả bóng bay trên tường.'}
 ]}
],
R:[{w:'Lucy',s:'Thanks for a great party!'},{w:'Tom',s:'See you.'},{w:'Nick',s:'Oh look! These things aren’t mine!'},{w:'Tom',s:'Whose are these?'},{w:'Lucy',s:'The blue one is mine and the red one is hers.'},
{w:'Tom',s:'Whose is this?'},{w:'Nick',s:'It’s his.'},{w:'Ben',s:'And whose is this?'},{w:'Nick',s:'It’s yours! Happy birthday!'},{img:'1f382',s:'It’s my birthday! I’m eight years old today!'}]};
