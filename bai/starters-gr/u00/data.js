/* Get Ready for Starters · Hello! (sách tr. 2–5) */
window.UNIT={id:'u00',no:0,title:'Hello!',vi:'Chào bạn! Bảng chữ cái, số đếm, màu sắc',page:'tr. 2–5',
W:[
['apple','/ˈæpl/','n','quả táo','1f34e'],['boat','/bəʊt/','n','con thuyền','26f5'],['cat','/kæt/','n','con mèo','1f408'],['dog','/dɒɡ/','n','con chó','1f415'],
['elephant','/ˈelɪfənt/','n','con voi','1f418'],['giraffe','/dʒɪˈrɑːf/','n','hươu cao cổ','1f992'],['house','/haʊs/','n','ngôi nhà','1f3e0'],['ice cream','/ˌaɪs ˈkriːm/','n','kem','1f366'],
['juice','/dʒuːs/','n','nước ép','1f9c3'],['kite','/kaɪt/','n','con diều','1fa81'],['lorry','/ˈlɒri/','n','xe tải','1f69a'],['orange','/ˈɒrɪndʒ/','n','quả cam','1f34a'],
['plane','/pleɪn/','n','máy bay','2708'],['robot','/ˈrəʊbɒt/','n','người máy','1f916'],['tree','/triː/','n','cái cây','1f333'],['umbrella','/ʌmˈbrelə/','n','cái ô','2602'],
['watermelon','/ˈwɔːtəmelən/','n','dưa hấu','1f349'],['flower','/ˈflaʊə/','n','bông hoa','1f33c']
],
G:[
{id:'g1',tab:'Hello! My name’s…',t:'What’s your name? How old are you?',rt:'Chào hỏi – giới thiệu',
 rule:'Hỏi tên: {{What’s your name?}} → {{My name’s Sam.}}<br>Hỏi tuổi: {{How old are you?}} → {{I’m nine.}}<br>Chào: {{Hello!}} {{Goodbye!}}',
 items:[
 {t:'mc',q:'What’s your ___? My name’s Lucy.',pic:'1f467',o:['name','old','colour','age'],a:0,s:'What’s your name? My name’s Lucy.',m:['tên','già/tuổi','màu','tuổi (không dùng ở Starters)']},
 {t:'mc',q:'How ___ are you? I’m ten.',pic:'1f466',o:['name','many','old','big'],a:2,s:'How old are you? I’m ten.',m:['tên','nhiều','tuổi/già','to'],why:'How old = mấy tuổi'},
 {t:'mc',q:'How old are you? ___ nine.',pic:'1f9d2',o:['My','I’m','It’s','He'],a:1,s:'How old are you? I’m nine.',m:['của tớ','tớ là','nó là','cậu ấy']},
 {t:'mc',q:'Hello! My ___ Sam.',pic:'1f466',o:['name’s','name','I’m','is'],a:0,s:'Hello! My name’s Sam.',m:['tên là','tên','tớ là','là']},
 {t:'tf',q:'This is a girl.',pic:'1f467',a:true},{t:'tf',q:'This is a girl.',pic:'1f466',a:false,fix:'This is a boy.'},
 {t:'order',s:'What’s your name?',pic:'1f44b',vi:'Bạn tên là gì?'},{t:'order',s:'How old are you?',pic:'1f382',vi:'Bạn bao nhiêu tuổi?'},
 {t:'order',s:'My name’s Lucy.',pic:'1f467',vi:'Tên tớ là Lucy.'},{t:'order',s:'I’m ten.',pic:'1f51f',vi:'Tớ mười tuổi.'}
 ]},
{id:'g2',tab:'Numbers 1–20',t:'Numbers 1–20 · How many?',rt:'Số đếm 1–20',
 rule:'{{one, two, three, four, five, six, seven, eight, nine, ten}}<br>{{eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty}}<br>Hỏi: {{How many apples are there?}} → {{Seven apples.}}',
 items:[
 {t:'mc',q:'How many cats? ___ cats.',pic:'1f408*2',o:['Two','Three','One','Four'],a:0,s:'How many cats? Two cats.',m:['hai','ba','một','bốn']},
 {t:'mc',q:'How many apples? ___ apples.',pic:'1f34e*5',o:['Four','Six','Five','Three'],a:2,s:'How many apples? Five apples.',m:['bốn','sáu','năm','ba']},
 {t:'mc',q:'How many kites? ___ kites.',pic:'1fa81*3',o:['Two','Three','Eight','Ten'],a:1,s:'How many kites? Three kites.',m:['hai','ba','tám','mười']},
 {t:'mc',q:'10 + 2 = ___',o:['eleven','twenty','twelve','two'],a:2,s:'Ten and two is twelve.',m:['mười một','hai mươi','mười hai','hai']},
 {t:'mc',q:'15 = ___',o:['five','fifty','fourteen','fifteen'],a:3,s:'fifteen',m:['năm','năm mươi','mười bốn','mười lăm']},
 {t:'type',q:'How many trees? ___ trees.',pic:'1f333*4',ans:['four','4'],s:'How many trees? Four trees.'},
 {t:'type',q:'How many dogs? ___ dogs.',pic:'1f415*6',ans:['six','6'],s:'How many dogs? Six dogs.'},
 {t:'type',q:'9 + 1 = ___',ans:['ten','10'],s:'Nine and one is ten.'},
 {t:'type',q:'20 = ___',ans:['twenty'],s:'twenty'},
 {t:'order',s:'How many boats are there?',pic:'26f5*3',vi:'Có bao nhiêu chiếc thuyền?'}
 ]},
{id:'g3',tab:'Colours',t:'Colours · The elephant is grey',rt:'Màu sắc',
 rule:'{{red}} {{blue}} {{green}} {{yellow}} {{orange}} {{pink}} {{purple}} {{brown}} {{black}} {{white}} {{grey}}<br>{{What colour is it?}} → {{It’s red.}}<br>{{The elephant is grey.}} {{The apple is red and green.}}',
 items:[
 {t:'mc',q:'What colour is it? It’s ___.',pic:'1f534',o:['blue','red','green','pink'],a:1,s:'It’s red.',m:['xanh dương','đỏ','xanh lá','hồng']},
 {t:'mc',q:'What colour is it? It’s ___.',pic:'1f7e2',o:['green','yellow','brown','white'],a:0,s:'It’s green.',m:['xanh lá','vàng','nâu','trắng']},
 {t:'mc',q:'What colour is it? It’s ___.',pic:'1f7e3',o:['orange','black','purple','grey'],a:2,s:'It’s purple.',m:['cam','đen','tím','xám']},
 {t:'mc',q:'The elephant is ___.',pic:'1f418',o:['pink','grey','red','yellow'],a:1,s:'The elephant is grey.',m:['hồng','xám','đỏ','vàng']},
 {t:'mc',q:'The banana is ___.',pic:'1f34c',o:['yellow','blue','black','purple'],a:0,s:'The banana is yellow.',m:['vàng','xanh dương','đen','tím']},
 {t:'tf',q:'The orange is orange.',pic:'1f34a',a:true},{t:'tf',q:'The tree is blue.',pic:'1f333',a:false,fix:'The tree is green.'},
 {t:'tf',q:'The dog is brown and white.',pic:'1f415',a:true},{t:'tf',q:'The watermelon is green and red.',pic:'1f349',a:true},
 {t:'order',s:'What colour is the kite?',pic:'1fa81',vi:'Con diều màu gì?'}
 ]},
{id:'g4',tab:'a / an',t:'a apple? → an apple!',rt:'a hay an?',
 rule:'Từ bắt đầu bằng <b>a, e, i, o, u</b> (nguyên âm) → dùng <b>an</b>: {{an apple}} {{an elephant}} {{an ice cream}} {{an orange}} {{an umbrella}}<br>Còn lại → dùng <b>a</b>: {{a dog}} {{a kite}} {{a boat}}',
 items:[
 {t:'sort',bins:['a','an'],items:[['___ apple',1,'1f34e'],['___ dog',0,'1f415'],['___ elephant',1,'1f418'],['___ kite',0,'1fa81'],['___ ice cream',1,'1f366'],['___ boat',0,'26f5'],['___ orange',1,'1f34a'],['___ robot',0,'1f916'],['___ umbrella',1,'2602'],['___ tree',0,'1f333']]},
 {t:'mc',q:'It’s ___ elephant.',pic:'1f418',o:['a','an','two','the'],a:1,s:'It’s an elephant.',m:['một (phụ âm)','một (nguyên âm)','hai','cái đó']},
 {t:'mc',q:'It’s ___ house.',pic:'1f3e0',o:['an','a','is','I'],a:1,s:'It’s a house.',m:['một (nguyên âm)','một (phụ âm)','là','tớ']},
 {t:'mc',q:'It’s ___ umbrella.',pic:'2602',o:['a','is','an','are'],a:2,s:'It’s an umbrella.',m:['một (phụ âm)','là','một (nguyên âm)','là (số nhiều)']},
 {t:'type',q:'It’s ___ orange.',pic:'1f34a',ans:['an'],s:'It’s an orange.'},
 {t:'type',q:'It’s ___ giraffe.',pic:'1f992',ans:['a'],s:'It’s a giraffe.'},
 {t:'order',s:'It’s an ice cream.',pic:'1f366',vi:'Đó là một cây kem.'}
 ]}
],
R:[{w:'Sam',s:'Hello! My name’s Sam. I’m nine.'},{w:'Lucy',s:'And my name’s Lucy. I’m ten.'},{w:'Sam',s:'What’s your name?'},{w:'Lucy',s:'How old are you?'},
{img:'1f388',s:'One, two, three, four, five.'},{img:'1f388',s:'Six, seven, eight, nine, ten.'},{img:'1f418',s:'The elephant is grey and white.'},{img:'1f34e',s:'The apple is red and green.'},
{img:'1f415',s:'The dog is brown and white.'},{img:'1f366',s:'It’s an ice cream.'}]};
