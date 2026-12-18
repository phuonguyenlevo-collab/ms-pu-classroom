/* Get Ready for Starters · Unit 5 · I like clothes (sách tr. 30–35) */
window.UNIT={id:'u05',no:5,title:'I like clothes',vi:'Quần áo',page:'tr. 30–35',
W:[
['shirt','/ʃɜːt/','n','áo sơ mi','shirt'],['T-shirt','/ˈtiː ʃɜːt/','n','áo phông','1f455'],['jeans','/dʒiːnz/','n','quần bò','1f456'],['dress','/dres/','n','váy liền','1f457'],
['socks','/sɒks/','n','tất','1f9e6'],['shoes','/ʃuːz/','n','giày','1f45f'],['hat','/hæt/','n','cái mũ','1f452'],['glasses','/ˈɡlɑːsɪz/','n','kính mắt','1f453'],
['handbag','/ˈhændbæɡ/','n','túi xách','1f45c'],['bag','/bæɡ/','n','cặp, túi','1f392'],['jacket','/ˈdʒækɪt/','n','áo khoác','1f9e5'],['watch','/wɒtʃ/','n','đồng hồ đeo tay','231a'],
['skirt','/skɜːt/','n','chân váy','skirt'],['clothes','/kləʊðz/','n','quần áo','1f45a']
],
G:[
{id:'g1',tab:'It’s / They’re + colour',t:'It’s a pink T-shirt · They’re blue socks',rt:'Màu + đồ vật',
 rule:'Màu đứng TRƯỚC đồ vật: {{a pink T-shirt}} {{a red hat}}<br>{{What’s this?}} → {{It’s a pink T-shirt.}}<br>{{What are these?}} → {{They’re blue socks.}}',
 items:[
 {t:'mc',q:'What’s this? It’s ___.',pic:'1f455',o:['a T-shirt blue','a blue T-shirt','blue a T-shirt','T-shirt a blue'],a:1,s:'What’s this? It’s a blue T-shirt.',m:['sai trật tự','đúng trật tự','sai trật tự','sai trật tự']},
 {t:'mc',q:'What are these? ___ blue socks.',pic:'1f9e6',o:['It’s','They’re','This is','He’s'],a:1,s:'What are these? They’re blue socks.',m:['nó là','chúng là','đây là','cậu ấy là']},
 {t:'mc',q:'What ___ these? They’re shoes.',pic:'1f45f',o:['is','are','am','be'],a:1,s:'What are these? They’re shoes.',m:['là (1)','là (nhiều)','là (I)','là (gốc)']},
 {t:'mc',q:'It’s ___ red dress.',pic:'1f457',o:['an','a','some','two'],a:1,s:'It’s a red dress.',m:['một (nguyên âm)','một (phụ âm)','một ít','hai']},
 {t:'sort',bins:['It’s …','They’re …'],items:[['___ a green hat.',0,'1f452','It’s a green hat.'],['___ brown shoes.',1,'1f45f','They’re brown shoes.'],['___ jeans.',1,'1f456','They’re jeans.'],['___ an orange jacket.',0,'1f9e5','It’s an orange jacket.'],['___ glasses.',1,'1f453','They’re glasses.'],['___ a watch.',0,'231a','It’s a watch.']]},
 {t:'order',s:'They’re blue socks.',pic:'1f9e6',vi:'Chúng là đôi tất màu xanh.'},{t:'order',s:'It’s a pink T-shirt.',pic:'1f455',vi:'Đó là chiếc áo phông màu hồng.'}
 ]},
{id:'g2',tab:'wearing',t:'She’s wearing a dress · What’s he wearing?',rt:'Đang mặc gì? (be + V-ing)',
 rule:'{{What’s she wearing?}} → {{She’s wearing her new T-shirt and her favourite jeans.}}<br>{{What’s he wearing?}} → {{He’s wearing a shirt.}}<br>{{I’m wearing a pink skirt and a red hat.}}',
 items:[
 {t:'mc',q:'She’s ___ a dress.',pic:'1f457',o:['wear','wears','wearing','to wear'],a:2,s:'She’s wearing a dress.',m:['mặc (gốc)','mặc (ngôi 3)','đang mặc','để mặc']},
 {t:'mc',q:'What ___ he wearing?',pic:'1f466',o:['are','is','am','do'],a:1,s:'What is he wearing?',m:['là (nhiều)','là (he)','là (I)','làm']},
 {t:'mc',q:'I ___ wearing my new shoes.',pic:'1f45f',o:['is','are','am','be'],a:2,s:'I am wearing my new shoes.',m:['là (he/she)','là (you)','là (I)','là (gốc)']},
 {t:'mc',q:'They’re ___ hats.',pic:'1f452*2',o:['wearing','wear','wears','wore'],a:0,s:'They’re wearing hats.',m:['đang mặc/đội','mặc','mặc (ngôi 3)','đã mặc']},
 {t:'mc',q:'Look! She’s ___ a bag.',pic:'1f45c',o:['holding','hold','holds','to hold'],a:0,s:'Look! She’s holding a bag.',m:['đang cầm','cầm','cầm (ngôi 3)','để cầm']},
 {t:'type',q:'He’s wear___ a jacket.',pic:'1f9e5',ans:['ing'],s:'He’s wearing a jacket.'},
 {t:'order',s:'What’s she wearing?',pic:'1f467',vi:'Cô ấy đang mặc gì?'},{t:'order',s:'I’m wearing a red hat.',pic:'1f452',vi:'Tớ đang đội mũ đỏ.'}
 ]},
{id:'g3',tab:'Where’s her watch?',t:'Where’s her watch? · Where are my things?',rt:'Ở đâu? (1 vật / nhiều vật)',
 rule:'Một vật: {{Where’s her watch?}} → {{It’s on the desk.}}<br>Nhiều vật: {{Where are my things?}} → {{They’re under the bed.}}',
 items:[
 {t:'mc',q:'Where’s her watch? ___ on the desk.',pic:{prep:'on',a:'231a',b:'table'},o:['It’s','They’re','He’s','She'],a:0,s:'Where’s her watch? It’s on the desk.',m:['nó ở','chúng ở','cậu ấy','cô ấy']},
 {t:'mc',q:'Where are my shoes? ___ under the bed.',pic:{prep:'under',a:'1f45f',b:'1f6cf'},o:['It’s','They’re','It','Is'],a:1,s:'Where are my shoes? They’re under the bed.',m:['nó ở','chúng ở','nó','là']},
 {t:'mc',q:'___ are my socks?',pic:'1f9e6',o:['Where','What’s','Where’s','Who'],a:0,s:'Where are my socks?',m:['ở đâu','là gì','ở đâu (1 vật)','ai']},
 {t:'mc',q:'The hat is ___ the chair.',pic:{prep:'on',a:'1f452',b:'1fa91'},o:['under','in','on','between'],a:2,s:'The hat is on the chair.',m:['dưới','trong','trên','giữa']},
 {t:'tf',q:'These are shoes.',pic:'1f45f',a:true},{t:'tf',q:'This is a hat.',pic:'1f453',a:false,fix:'These are glasses.'},{t:'tf',q:'This is a jacket.',pic:'1f9e5',a:true},
 {t:'order',s:'Where are my things?',pic:'1f45a',vi:'Đồ của tớ đâu rồi?'}
 ]}
],
R:[{w:'Ann',s:'Look, here’s Lucy.'},{w:'Sam',s:'Where?'},{w:'Ann',s:'Over there!'},{w:'Sam',s:'What’s she wearing?'},{w:'Ann',s:'She’s wearing her new T-shirt and her favourite jeans.'},
{w:'Ann',s:'Yes, and she’s holding a bag.'},{w:'Sam',s:'Now I see her! Yes, I like her bag and her T-shirt and her jeans!'},{img:'1f455',s:'What’s this? It’s a pink T-shirt.'},{img:'1f9e6',s:'What are these? They’re blue socks.'},{img:'1f467',s:'She’s wearing a pink skirt and a red hat.'}]};
