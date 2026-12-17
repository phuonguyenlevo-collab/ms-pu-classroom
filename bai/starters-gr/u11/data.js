/* Get Ready for Starters · Unit 11 · In the street (sách tr. 74–79) */
window.UNIT={id:'u11',no:11,title:'In the street',vi:'Trên đường phố',page:'tr. 74–79',
W:[
['train','/treɪn/','n','tàu hoả','1f686'],['bus','/bʌs/','n','xe buýt','1f68c'],['lorry','/ˈlɒri/','n','xe tải','1f69a'],['car','/kɑː/','n','ô tô','1f697'],
['motorbike','/ˈməʊtəbaɪk/','n','xe máy','1f3cd'],['boat','/bəʊt/','n','con thuyền','26f5'],['helicopter','/ˈhelɪkɒptə/','n','trực thăng','1f681'],['bike','/baɪk/','n','xe đạp','1f6b2'],
['plane','/pleɪn/','n','máy bay','2708'],['shop','/ʃɒp/','n','cửa hàng','1f3ec'],['man','/mæn/','n','người đàn ông','1f468'],['woman','/ˈwʊmən/','n','người phụ nữ','1f469'],
['child','/tʃaɪld/','n','đứa trẻ','1f9d2'],['angry','/ˈæŋɡri/','adj','tức giận','1f620'],['street','/striːt/','n','đường phố','1f6e3']
],
G:[
{id:'g1',tab:'men / women / children',t:'one man – two men · Số nhiều đặc biệt',rt:'Danh từ số nhiều bất quy tắc',
 rule:'{{one man – two men}} {{one woman – two women}} {{one child – three children}} {{one person – four people}}<br>Không nói mans, childs ❌',
 items:[
 {t:'mc',q:'one man – two ___',pic:'1f468*2',o:['mans','men','mens','man'],a:1,s:'one man, two men',m:['sai','những người đàn ông','sai','số ít']},
 {t:'mc',q:'one child – three ___',pic:'1f9d2*3',o:['childs','childrens','children','child'],a:2,s:'one child, three children',m:['sai','sai','những đứa trẻ','số ít']},
 {t:'mc',q:'one woman – two ___',pic:'1f469*2',o:['women','womans','woman','womens'],a:0,s:'one woman, two women',m:['những người phụ nữ','sai','số ít','sai']},
 {t:'mc',q:'one person – four ___',pic:'1f465*2',o:['persons','peoples','people','person'],a:2,s:'one person, four people',m:['(ít dùng)','sai','mọi người','số ít']},
 {t:'sort',bins:['+ s','đổi chữ'],items:[['two ___ (bus)',0,'1f68c','two buses'],['two ___ (man)',1,'1f468','two men'],['two ___ (car)',0,'1f697','two cars'],['two ___ (child)',1,'1f9d2','two children'],['two ___ (train)',0,'1f686','two trains'],['two ___ (woman)',1,'1f469','two women']]},
 {t:'type',q:'one child – two ___',pic:'1f9d2*2',ans:['children'],s:'one child, two children'},
 {t:'order',s:'Two children are on the bus.',pic:'1f68c',vi:'Hai đứa trẻ đang ở trên xe buýt.'}
 ]},
{id:'g2',tab:'is / are + -ing',t:'The child is sitting · Two children are waving',rt:'Một người → is · Nhiều người → are',
 rule:'{{The child in the park is sitting in a boat.}} {{The man next to the house is cleaning his car.}}<br>{{Two children on the bus are waving at a girl.}} {{The women in the park are looking at the ducks.}}',
 items:[
 {t:'sort',bins:['is','are'],items:[['The man ___ cleaning his car.',0,'1f697'],['Two children ___ waving.',1,'1f44b'],['The women ___ looking at the ducks.',1,'1f986'],['The child ___ riding his bike.',0,'1f6b2'],['Four people ___ sitting on the bus.',1,'1f68c'],['The woman ___ flying a helicopter.',0,'1f681']]},
 {t:'mc',q:'The man is ___ his car.',pic:'1f697',o:['clean','cleaning','cleans','cleaned'],a:1,s:'The man is cleaning his car.',m:['lau','đang lau','lau (ngôi 3)','đã lau']},
 {t:'mc',q:'The children are ___ at a girl.',pic:'1f44b',o:['wave','waving','waveing','waves'],a:1,s:'The children are waving at a girl.',m:['vẫy','đang vẫy','sai','vẫy (ngôi 3)']},
 {t:'mc',q:'The person in the green jacket is ___ a helicopter.',pic:'1f681',o:['flying','fly','flys','flies'],a:0,s:'The person in the green jacket is flying a helicopter.',m:['đang lái','lái','sai','lái (ngôi 3)']},
 {t:'type',q:'The child is ___ a bike. (ride)',pic:'1f6b4',ans:['riding'],s:'The child is riding a bike.'},
 {t:'order',s:'The man is cleaning his car.',pic:'1f697',vi:'Người đàn ông đang rửa ô tô.'}
 ]},
{id:'g3',tab:'Where are we going?',t:'Where are we going? · open / closed / new',rt:'Đi đâu? Tính từ',
 rule:'{{Where are we going?}} → {{We’re going to the shops.}} {{We’re going to the clothes shop.}}<br>{{open – closed}} {{new}} {{angry}}: {{The shop is open.}} {{The shop is closed.}}',
 items:[
 {t:'mc',q:'Where ___ we going?',pic:'1f3ec',o:['is','are','am','do'],a:1,s:'Where are we going?',m:['là (1)','là (we)','là (I)','làm']},
 {t:'mc',q:'We’re going ___ the sweet shop.',pic:'1f36c',o:['at','to','in','on'],a:1,s:'We’re going to the sweet shop.',m:['ở','đến','trong','trên']},
 {t:'mc',q:'The shop isn’t open. It’s ___.',pic:'1f512',o:['new','closed','angry','big'],a:1,s:'The shop isn’t open. It’s closed.',m:['mới','đóng cửa','tức giận','to']},
 {t:'mc',q:'He isn’t happy. He’s ___!',pic:'1f620',o:['angry','funny','open','new'],a:0,s:'He isn’t happy. He’s angry!',m:['tức giận','vui tính','mở','mới']},
 {t:'tf',q:'This is a bus.',pic:'1f68c',a:true},{t:'tf',q:'This is a lorry.',pic:'1f697',a:false,fix:'This is a car.'},{t:'tf',q:'This is a helicopter.',pic:'1f681',a:true},{t:'tf',q:'This is a motorbike.',pic:'1f6b2',a:false,fix:'This is a bike.'},
 {t:'order',s:'We’re going to the shops.',pic:'1f3ec',vi:'Chúng mình đang đi đến các cửa hàng.'}
 ]}
],
R:[{w:'Lucy',s:'Mum, where are we going?'},{w:'Mum',s:'We’re going to the shops.'},{w:'Lucy',s:'Oh no!'},{w:'Lucy',s:'Where are we going now?'},{w:'Mum',s:'We’re going to the clothes shop.'},
{w:'Lucy',s:'Now where are we going?'},{w:'Mum',s:'Now we’re going to the sweet shop!'},{w:'Lucy',s:'Yes! Thanks, Mum!'},{img:'1f697',s:'The man next to the house is cleaning his car.'}]};
