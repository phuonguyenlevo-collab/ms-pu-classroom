/* Get Ready for Starters · Unit 6 · Look at us! (sách tr. 40–45) */
window.UNIT={id:'u06',no:6,title:'Look at us!',vi:'Cơ thể và đồ chơi',page:'tr. 40–45',
W:[
['eye','/aɪ/','n','mắt','1f441'],['ear','/ɪə/','n','tai','1f442'],['nose','/nəʊz/','n','mũi','1f443'],['mouth','/maʊθ/','n','miệng','1f444'],
['face','/feɪs/','n','khuôn mặt','1f642'],['hand','/hænd/','n','bàn tay','270b'],['arm','/ɑːm/','n','cánh tay','1f4aa'],['leg','/leɡ/','n','chân (cẳng chân)','1f9b5'],
['foot','/fʊt/','n','bàn chân','1f9b6'],['hair','/heə/','n','tóc','1f471'],['alien','/ˈeɪliən/','n','người ngoài hành tinh','1f47d'],['monster','/ˈmɒnstə/','n','quái vật','1f47e'],
['doll','/dɒl/','n','búp bê','1fa86'],['spider','/ˈspaɪdə/','n','con nhện','1f577'],['snake','/sneɪk/','n','con rắn','1f40d'],['monkey','/ˈmʌŋki/','n','con khỉ','1f412']
],
G:[
{id:'g1',tab:'She’s got long hair',t:'She’s got long black hair · Tả ngoại hình',rt:'has got + tính từ + bộ phận',
 rule:'{{She’s got long black hair.}} {{He’s got short brown hair.}} {{She’s got green eyes.}}<br>Hỏi: {{Has she got short hair?}} → {{No, she’s got long hair.}}<br>Tính từ đứng trước danh từ: <b>long black hair</b>, <b>blue eyes</b>.',
 items:[
 {t:'mc',q:'My alien ___ got one mouth.',pic:'1f47d',o:['have','has','is','are'],a:1,s:'My alien has got one mouth.',m:['có (I/you)','có (he/she/it)','là','là (nhiều)']},
 {t:'mc',q:'She’s got ___.',pic:'1f469-200d-1f9b0',o:['hair long','long hair','long hairs','a long hair'],a:1,s:'She’s got long hair.',m:['sai trật tự','tóc dài','tóc không thêm s','tóc không dùng a']},
 {t:'mc',q:'___ she got short hair? No, she hasn’t.',pic:'1f467',o:['Have','Is','Has','Does'],a:2,s:'Has she got short hair? No, she hasn’t.',m:['có (I/you)','là','có (she)','làm']},
 {t:'mc',q:'He’s got blue ___.',pic:'1f441',o:['eye','eyes','eyeses','an eye'],a:1,s:'He’s got blue eyes.',m:['1 mắt','đôi mắt','sai','một con mắt']},
 {t:'mc',q:'My monster has got two ___.',pic:'1f47e',o:['mouth','mouths','mouthes','a mouth'],a:1,s:'My monster has got two mouths.',m:['miệng','những cái miệng','sai','một cái miệng']},
 {t:'tf',q:'This is an ear.',pic:'1f442',a:true},{t:'tf',q:'This is a nose.',pic:'1f444',a:false,fix:'This is a mouth.'},{t:'tf',q:'This is a hand.',pic:'270b',a:true},
 {t:'order',s:'She’s got long black hair.',pic:'1f469',vi:'Cô ấy có mái tóc đen dài.'},{t:'order',s:'He’s got short brown hair.',pic:'1f466',vi:'Cậu ấy có mái tóc nâu ngắn.'}
 ]},
{id:'g2',tab:'one foot – two feet',t:'a / an · one foot – two feet',rt:'a/an + số nhiều đặc biệt',
 rule:'{{an arm}} {{an ear}} {{an eye}} {{an elephant}} – {{a leg}} {{a snake}} {{a nose}}<br>Đặc biệt: {{one foot – two feet}} {{one mouse – two mice}}',
 items:[
 {t:'sort',bins:['a','an'],items:[['___ arm',1,'1f4aa'],['___ leg',0,'1f9b5'],['___ ear',1,'1f442'],['___ snake',0,'1f40d'],['___ eye',1,'1f441'],['___ monkey',0,'1f412'],['___ alien',1,'1f47d'],['___ doll',0,'1fa86']]},
 {t:'mc',q:'one foot – two ___',pic:'1f9b6*2',o:['foots','feet','feets','foot'],a:1,s:'one foot, two feet',why:'foot → feet',m:['sai','bàn chân (số nhiều)','sai','số ít']},
 {t:'mc',q:'A spider has got eight ___.',pic:'1f577',o:['leg','legs','foot','arm'],a:1,s:'A spider has got eight legs.',m:['chân (1)','những cái chân','bàn chân','cánh tay']},
 {t:'mc',q:'I’ve got two ___ and two hands.',pic:'1f4aa*2',o:['arm','arms','an arm','armes'],a:1,s:'I’ve got two arms and two hands.',m:['tay (1)','những cánh tay','một cánh tay','sai']},
 {t:'type',q:'one hand – two ___',pic:'270b*2',ans:['hands'],s:'one hand, two hands'},
 {t:'type',q:'one foot – two ___',pic:'1f9b6*2',ans:['feet'],s:'one foot, two feet'},
 {t:'order',s:'Look at me. I’m an alien!',pic:'1f47d',vi:'Nhìn tớ này. Tớ là người ngoài hành tinh!'}
 ]},
{id:'g3',tab:'Can you see…? Let’s…',t:'Can you see my doll? · Let’s play!',rt:'Hỏi “có thấy không” – rủ bạn chơi',
 rule:'{{Can you see my favourite doll?}} → {{Yes, I can.}} / {{No, I can’t.}}<br>Rủ chơi: {{Let’s play dolls!}} {{Let’s play monsters!}}<br>{{What’s your favourite toy?}} → {{It’s my doll.}}',
 items:[
 {t:'mc',q:'Can you see my doll? Yes, I ___.',pic:'1fa86',o:['can','can’t','am','do'],a:0,s:'Can you see my doll? Yes, I can.',m:['có thể','không thể','là','làm']},
 {t:'mc',q:'___ play monsters!',pic:'1f47e',o:['Let’s','Lets','Let','Are'],a:0,s:'Let’s play monsters!',m:['chúng ta hãy','sai chính tả','để (thiếu ’s)','là']},
 {t:'mc',q:'What’s your ___ toy? It’s my robot.',pic:'1f916',o:['favourite','like','love','good'],a:0,s:'What’s your favourite toy? It’s my robot.',m:['yêu thích','thích','yêu','tốt']},
 {t:'mc',q:'Is she ___? Yes! That’s her!',pic:'1f60a',o:['smile','smiling','smiles','to smile'],a:1,s:'Is she smiling? Yes! That’s her!',m:['cười (gốc)','đang cười','cười (ngôi 3)','để cười']},
 {t:'mc',q:'That doll’s ___!',pic:'1fa86',o:['ugly','ugli','an ugly','uglies'],a:0,s:'That doll’s ugly!',m:['xấu xí','sai','một … xấu','sai']},
 {t:'tf',q:'This is a monster.',pic:'1f47e',a:true},{t:'tf',q:'This is a snake.',pic:'1f577',a:false,fix:'This is a spider.'},
 {t:'order',s:'Can you see my favourite doll?',pic:'1fa86',vi:'Bạn có thấy con búp bê yêu thích của tớ không?'},{t:'order',s:'Let’s play dolls then!',pic:'1fa86',vi:'Vậy thì chơi búp bê đi!'}
 ]}
],
R:[{w:'Lucy',s:'Can you see my favourite doll?'},{w:'Nick',s:'Has she got short brown hair?'},{w:'Lucy',s:'No, she’s got long black hair.'},{w:'Nick',s:'Oh, and blue eyes?'},
{w:'Lucy',s:'No, green eyes! And she’s beautiful!'},{w:'Nick',s:'And is she smiling?'},{w:'Lucy',s:'Yes! That’s her!'},{w:'Lucy',s:'Great! Let’s play dolls then!'},{w:'Nick',s:'No, I don’t like playing dolls. Let’s play monsters!'},
{img:'1f47d',s:'Look at me. I’m an alien!'}]};
