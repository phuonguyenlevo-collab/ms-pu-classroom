/* Get Ready for Starters · Unit 13 · Going to the zoo (sách tr. 86–91) */
window.UNIT={id:'u13',no:13,title:'Going to the zoo',vi:'Đi sở thú',page:'tr. 86–91',
W:[
['spider','/ˈspaɪdə/','n','con nhện','1f577'],['bird','/bɜːd/','n','con chim','1f99c'],['crocodile','/ˈkrɒkədaɪl/','n','cá sấu','1f40a'],['tiger','/ˈtaɪɡə/','n','con hổ','1f405'],
['snake','/sneɪk/','n','con rắn','1f40d'],['monkey','/ˈmʌŋki/','n','con khỉ','1f412'],['fish','/fɪʃ/','n','con cá','1f420'],['giraffe','/dʒɪˈrɑːf/','n','hươu cao cổ','1f992'],
['hippo','/ˈhɪpəʊ/','n','hà mã','1f99b'],['lizard','/ˈlɪzəd/','n','thằn lằn','1f98e'],['elephant','/ˈelɪfənt/','n','con voi','1f418'],['zoo','/zuː/','n','sở thú','1f981'],
['photo','/ˈfəʊtəʊ/','n','bức ảnh','1f4f7'],['banana','/bəˈnɑːnə/','n','quả chuối','1f34c']
],
G:[
{id:'g1',tab:'this / that / these / those',t:'Look at those tigers! · this / that / these / those',rt:'Gần – xa · một – nhiều',
 rule:'Gần, một: {{this monkey}} · Xa, một: {{that monkey}}<br>Gần, nhiều: {{Look at these monkeys here!}} · Xa, nhiều: {{Look at those tigers there!}}',
 items:[
 {t:'sort',bins:['this','that','these','those'],items:[['___ monkey (ở gần, 1)',0,'1f412','this monkey'],['___ tigers (ở xa, nhiều)',3,'1f405*2','those tigers'],['___ snakes (ở gần, nhiều)',2,'1f40d*2','these snakes'],['___ hippo (ở xa, 1)',1,'1f99b','that hippo'],['___ lizards (ở xa, nhiều)',3,'1f98e*2','those lizards'],['___ giraffe (ở gần, 1)',0,'1f992','this giraffe']]},
 {t:'mc',q:'Look at ___ tigers over there!',pic:'1f405*2',o:['this','that','those','these'],a:2,s:'Look at those tigers over there!',m:['này (1)','kia (1)','kia (nhiều)','này (nhiều)']},
 {t:'mc',q:'Look at ___ monkeys here!',pic:'1f412*3',o:['these','this','that','it'],a:0,s:'Look at these monkeys here!',m:['này (nhiều)','này (1)','kia (1)','nó']},
 {t:'mc',q:'Look at ___ monkey! He’s got Mum’s hat!',pic:'1f412',o:['those','that','these','they'],a:1,s:'Look at that monkey! He’s got Mum’s hat!',m:['kia (nhiều)','kia (1)','này (nhiều)','chúng']},
 {t:'mc',q:'Look at those lizards. ___ they sleeping?',pic:'1f98e*2',o:['Is','Are','Do','Am'],a:1,s:'Look at those lizards. Are they sleeping?',m:['là (1)','là (they)','làm','là (I)']},
 {t:'order',s:'Look at those tigers there!',pic:'1f405',vi:'Nhìn những con hổ đằng kia kìa!'},{t:'order',s:'Look at these monkeys here!',pic:'1f412',vi:'Nhìn những con khỉ ở đây này!'}
 ]},
{id:'g2',tab:'Would you like to…?',t:'Would you like to go to the zoo? · I want to…',rt:'Muốn làm gì',
 rule:'{{Would you like to go to the zoo?}} → {{Yes, I want to see the giraffes.}}<br>{{You can write stories at school.}} {{You can ride a bike at the park.}}<br>Cụm từ: {{see a giraffe}} {{ride a bike}} {{fly a kite}} {{take photos}} {{have a bath}} {{eat lunch}}',
 items:[
 {t:'mc',q:'Would you like ___ go to the zoo?',pic:'1f981',o:['to','for','—','at'],a:0,s:'Would you like to go to the zoo?',m:['(would like to + V)','cho','không có','ở']},
 {t:'mc',q:'Yes, I want to ___ the giraffes.',pic:'1f992',o:['see','sees','seeing','to see'],a:0,s:'Yes, I want to see the giraffes.',m:['xem','xem (ngôi 3)','đang xem','sai (thừa to)']},
 {t:'mc',q:'You can ___ photos at the zoo.',pic:'1f4f7',o:['take','do','make','have'],a:0,s:'You can take photos at the zoo.',m:['chụp (ảnh)','làm','làm ra','có']},
 {t:'mc',q:'You can ___ a book at home.',pic:'1f4d6',o:['ride','read','fly','eat'],a:1,s:'You can read a book at home.',m:['đạp','đọc','thả/bay','ăn']},
 {t:'mc',q:'You can ___ a kite at the park.',pic:'1fa81',o:['fly','ride','take','write'],a:0,s:'You can fly a kite at the park.',m:['thả','đạp','chụp','viết']},
 {t:'mc',q:'Would you like to read a book? ___.',pic:'1f4d6',o:['Yes','Yes, I would like','I can','Thanks you'],a:0,s:'Would you like to read a book? Yes.',m:['có','(thiếu to)','tớ có thể','sai']},
 {t:'order',s:'Would you like to go to the park?',pic:'1f3de',vi:'Bạn có muốn đi công viên không?'}
 ]},
{id:'g3',tab:'They’re running!',t:'They’re running! · Con vật đang làm gì?',rt:'Tả hoạt động của con vật',
 rule:'{{They’re running! They’re great!}} {{They’re playing in the trees.}} {{And now he’s wearing the hat!}} {{He’s eating the banana!}}<br>{{drinking}} {{eating}} {{sleeping}} {{swimming}}',
 items:[
 {t:'mc',q:'The monkeys are ___ in the trees.',pic:'1f412+1f333',o:['playing','play','plays','to play'],a:0,s:'The monkeys are playing in the trees.',m:['đang chơi','chơi','chơi (ngôi 3)','để chơi']},
 {t:'mc',q:'The hippos are ___.',pic:'1f99b+1f30a',o:['swiming','swimming','swims','swim'],a:1,s:'The hippos are swimming.',m:['sai chính tả','đang bơi','bơi (ngôi 3)','bơi']},
 {t:'mc',q:'The lizard is ___. Shh!',pic:'1f98e+1f4a4',o:['sleeping','eating','running','drinking'],a:0,s:'The lizard is sleeping.',m:['đang ngủ','đang ăn','đang chạy','đang uống']},
 {t:'mc',q:'He’s ___ the banana!',pic:'1f412+1f34c',o:['drinking','eating','swimming','sleeping'],a:1,s:'He’s eating the banana!',m:['uống','ăn','bơi','ngủ']},
 {t:'mc',q:'The giraffe is ___ water.',pic:'1f992+1f4a7',o:['eating','drinking','playing','reading'],a:1,s:'The giraffe is drinking water.',m:['ăn','uống','chơi','đọc']},
 {t:'tf',q:'This is a crocodile.',pic:'1f40a',a:true},{t:'tf',q:'This is a hippo.',pic:'1f418',a:false,fix:'This is an elephant.'},{t:'tf',q:'This is a lizard.',pic:'1f98e',a:true},
 {t:'order',s:'They’re playing in the trees.',pic:'1f412',vi:'Chúng đang chơi trên cây.'}
 ]}
],
R:[{w:'Lucy',s:'Look at those tigers there!'},{w:'Sam',s:'They’re running! They’re great!'},{w:'Mum',s:'Look at these monkeys here!'},{w:'Lucy',s:'They’re playing in the trees.'},
{w:'Sam',s:'Look at that monkey! He’s got Mum’s hat!'},{w:'Mum',s:'And my banana!'},{w:'Lucy',s:'And now he’s wearing the hat!'},{w:'Sam',s:'And he’s eating the banana!'},{img:'1f981',s:'We’re going to the zoo today.'}]};
