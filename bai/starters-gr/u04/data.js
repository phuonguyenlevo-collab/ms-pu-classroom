/* Get Ready for Starters · Unit 4 · Food! (sách tr. 24–29) */
window.UNIT={id:'u04',no:4,title:'Food!',vi:'Đồ ăn',page:'tr. 24–29',
W:[
['banana','/bəˈnɑːnə/','n','quả chuối','1f34c'],['apple','/ˈæpl/','n','quả táo','1f34e'],['orange','/ˈɒrɪndʒ/','n','quả cam','1f34a'],['pear','/peə/','n','quả lê','1f350'],
['mango','/ˈmæŋɡəʊ/','n','quả xoài','1f96d'],['pineapple','/ˈpaɪnæpl/','n','quả dứa','1f34d'],['grapes','/ɡreɪps/','n','quả nho','1f347'],['lemon','/ˈlemən/','n','quả chanh vàng','1f34b'],
['watermelon','/ˈwɔːtəmelən/','n','dưa hấu','1f349'],['bread','/bred/','n','bánh mì','1f35e'],['rice','/raɪs/','n','cơm, gạo','1f35a'],['potato','/pəˈteɪtəʊ/','n','khoai tây','1f954'],
['carrot','/ˈkærət/','n','cà rốt','1f955'],['onion','/ˈʌnjən/','n','củ hành','1f9c5'],['tomato','/təˈmɑːtəʊ/','n','cà chua','1f345'],['burger','/ˈbɜːɡə/','n','bánh mì kẹp','1f354'],
['chips','/tʃɪps/','n','khoai tây chiên','1f35f'],['egg','/eɡ/','n','quả trứng','1f95a'],['coconut','/ˈkəʊkənʌt/','n','quả dừa','1f965'],['beans','/biːnz/','n','hạt đậu','1fad8']
],
G:[
{id:'g1',tab:'this / these',t:'What’s this? What are these?',rt:'Một vật – nhiều vật',
 rule:'Một: {{What’s this?}} → {{It’s a banana.}} {{It’s an apple.}}<br>Nhiều: {{What are these?}} → {{They’re limes.}} {{They’re grapes.}}',
 items:[
 {t:'mc',q:'What’s this? It’s ___ pear.',pic:'1f350',o:['an','a','some','two'],a:1,s:'What’s this? It’s a pear.',m:['một (nguyên âm)','một (phụ âm)','một vài','hai']},
 {t:'mc',q:'What’s this? It’s ___ orange.',pic:'1f34a',o:['a','an','the','two'],a:1,s:'What’s this? It’s an orange.',m:['một (phụ âm)','một (nguyên âm)','cái đó','hai']},
 {t:'mc',q:'What ___ these? They’re grapes.',pic:'1f347',o:['is','are','am','it'],a:1,s:'What are these? They’re grapes.',m:['là (1 vật)','là (nhiều vật)','là (I)','nó']},
 {t:'mc',q:'What are these? ___ lemons.',pic:'1f34b*3',o:['It’s','They’re','This','He’s'],a:1,s:'What are these? They’re lemons.',m:['nó là','chúng là','cái này','cậu ấy là']},
 {t:'mc',q:'What’s ___? It’s a mango.',pic:'1f96d',o:['these','this','they','are'],a:1,s:'What’s this? It’s a mango.',m:['những cái này','cái này','chúng','là']},
 {t:'sort',bins:['It’s a/an …','They’re …'],items:[['___ banana.',0,'1f34c','It’s a banana.'],['___ tomatoes.',1,'1f345*3','They’re tomatoes.'],['___ carrots.',1,'1f955*2','They’re carrots.'],['___ egg.',0,'1f95a','It’s an egg.'],['___ pineapple.',0,'1f34d','It’s a pineapple.'],['___ potatoes.',1,'1f954*3','They’re potatoes.']]},
 {t:'order',s:'What are these?',pic:'1f347',vi:'Đây là những cái gì?'},{t:'order',s:'It’s a banana.',pic:'1f34c',vi:'Đó là một quả chuối.'}
 ]},
{id:'g2',tab:'Would you like…?',t:'Would you like some beans? · Yes, please / No, thank you',rt:'Mời ăn – trả lời lịch sự',
 rule:'{{Would you like some beans?}} → {{Yes, please.}} / {{No, thank you.}}<br>{{Would you like an apple?}} {{Would you like some bread?}}<br>Nhiều/không đếm được → <b>some</b>; một → <b>a / an</b>.',
 items:[
 {t:'mc',q:'Would you ___ some bread?',pic:'1f35e',o:['like','likes','liking','want to'],a:0,s:'Would you like some bread?',m:['muốn (dạng gốc)','thích (ngôi 3)','đang thích','muốn (sai cấu trúc)']},
 {t:'mc',q:'Would you like ___ apple?',pic:'1f34e',o:['a','an','some','two'],a:1,s:'Would you like an apple?',m:['một (phụ âm)','một (nguyên âm)','một ít','hai']},
 {t:'mc',q:'Would you like ___ rice?',pic:'1f35a',o:['a','an','some','one'],a:2,s:'Would you like some rice?',m:['một (phụ âm)','một (nguyên âm)','một ít','một']},
 {t:'mc',q:'Would you like a pear? Yes, ___.',pic:'1f350',o:['please','thank','no','I like'],a:0,s:'Would you like a pear? Yes, please.',m:['vâng, cho tớ xin','cảm ơn (thiếu you)','không','tớ thích']},
 {t:'mc',q:'Would you like an onion? No, ___.',pic:'1f9c5',o:['please','thank you','yes','I would'],a:1,s:'Would you like an onion? No, thank you.',m:['làm ơn','cảm ơn','có','tớ muốn']},
 {t:'sort',bins:['a','an','some'],items:[['Would you like ___ egg?',1,'1f95a'],['Would you like ___ beans?',2,'1fad8'],['Would you like ___ carrot?',0,'1f955'],['Would you like ___ chips?',2,'1f35f'],['Would you like ___ orange?',1,'1f34a'],['Would you like ___ burger?',0,'1f354']]},
 {t:'order',s:'Would you like some beans?',pic:'1fad8',vi:'Bạn có muốn ăn chút đậu không?'},{t:'order',s:'No, thank you.',pic:'1f645',vi:'Không, cảm ơn.'}
 ]},
{id:'g3',tab:'breakfast / lunch',t:'What do you eat for breakfast?',rt:'Bữa ăn trong ngày',
 rule:'{{breakfast}} (bữa sáng) · {{lunch}} (bữa trưa) · {{dinner}} (bữa tối)<br>{{What do you eat for lunch?}} → {{I eat fish, rice and pineapple.}}<br>{{What’s your favourite meal?}} → {{Dinner! I like burgers and chips.}}',
 items:[
 {t:'mc',q:'What do you eat ___ breakfast?',pic:'1f373',o:['for','at','in','on'],a:0,s:'What do you eat for breakfast?',m:['cho (bữa)','lúc','trong','trên']},
 {t:'mc',q:'What ___ you eat for lunch?',pic:'1f35a',o:['does','do','are','is'],a:1,s:'What do you eat for lunch?',m:['trợ động từ (ngôi 3)','trợ động từ (you)','là','là']},
 {t:'mc',q:'I ___ bread and fruit.',pic:'1f35e+1f34e',o:['eats','eat','eating','am eat'],a:1,s:'I eat bread and fruit.',m:['ăn (ngôi 3)','ăn (I)','đang ăn','sai']},
 {t:'mc',q:'What’s your ___ meal? Dinner!',pic:'1f354',o:['favourite','like','good','big'],a:0,s:'What’s your favourite meal? Dinner!',m:['yêu thích nhất','thích','tốt','to']},
 {t:'tf',q:'These are carrots.',pic:'1f955*2',a:true},{t:'tf',q:'These are tomatoes.',pic:'1f9c5*2',a:false,fix:'These are onions.'},{t:'tf',q:'This is a coconut.',pic:'1f965',a:true},
 {t:'type',q:'I like burgers and ___ .',pic:'1f35f',ans:['chips'],s:'I like burgers and chips.'},
 {t:'order',s:'What do you eat for dinner?',pic:'1f37d',vi:'Bạn ăn gì vào bữa tối?'},{t:'order',s:'I like burgers and chips.',pic:'1f354+1f35f',vi:'Tớ thích bánh mì kẹp và khoai tây chiên.'}
 ]}
],
R:[{w:'Lucy',s:'That’s a big breakfast! Eggs, sausages, tomatoes and beans!'},{w:'Lucy',s:'What do you eat for lunch, Sam?'},{w:'Sam',s:'Look! I eat meat, bread and fruit.'},
{w:'Lucy',s:'What would you like for dinner this evening, Sam?'},{w:'Sam',s:'Burgers and chips, please!'},{w:'Lucy',s:'What’s your favourite meal?'},{w:'Sam',s:'Dinner! I like burgers and chips!'},
{img:'1f34c',s:'What are these? They’re limes. What’s this? It’s a banana.'},{img:'1f9c5',s:'Would you like an onion? Yes, please.'}]};
