/* ===== DỮ LIỆU: Tổng ôn Starters Part 1 (Get Ready for Starters, Unit 4–10 + Revision 1–2) ===== */
window.SDATA=(()=>{
const TOP=[['food','🍎 Food'],['clothes','👕 Clothes'],['body','👂 Body'],['toys','🧸 Toys & animals'],['school','✏️ School'],['sports','⚽ Sports'],['hobbies','🎨 Hobbies'],['day','🌞 My day']];
/* [word, pos, IPA UK, nghĩa, hình, chủ đề] */
const VOCAB=[
['apple','n','/ˈæpl/','quả táo','🍎','food'],['banana','n','/bəˈnɑːnə/','quả chuối','🍌','food'],['orange','n','/ˈɒrɪndʒ/','quả cam','🍊','food'],['pear','n','/peə/','quả lê','🍐','food'],
['grapes','n','/ɡreɪps/','quả nho','🍇','food'],['lemon','n','/ˈlemən/','quả chanh vàng','🍋','food'],['lime','n','/laɪm/','quả chanh xanh','🍋|lime','food'],['mango','n','/ˈmæŋɡəʊ/','quả xoài','🥭','food'],
['pineapple','n','/ˈpaɪnæpl/','quả dứa','🍍','food'],['watermelon','n','/ˈwɔːtəmelən/','quả dưa hấu','🍉','food'],['coconut','n','/ˈkəʊkənʌt/','quả dừa','🥥','food'],['bread','n','/bred/','bánh mì','🍞','food'],
['beans','n','/biːnz/','hạt đậu','🫘','food'],['peas','n','/piːz/','đậu Hà Lan','🫛','food'],['rice','n','/raɪs/','cơm, gạo','🍚','food'],['potato','n','/pəˈteɪtəʊ/','khoai tây','🥔','food'],
['carrot','n','/ˈkærət/','cà rốt','🥕','food'],['onion','n','/ˈʌnjən/','củ hành','🧅','food'],['tomato','n','/təˈmɑːtəʊ/','cà chua','🍅','food'],['egg','n','/eɡ/','quả trứng','🥚','food'],
['fish','n','/fɪʃ/','con cá, món cá','🐟','food'],['sausage','n','/ˈsɒsɪdʒ/','xúc xích','🌭','food'],['burger','n','/ˈbɜːɡə/','bánh mì kẹp thịt','🍔','food'],['chips','n','/tʃɪps/','khoai tây chiên','🍟','food'],
['cake','n','/keɪk/','bánh ngọt','🍰','food'],['ice cream','n','/ˌaɪs ˈkriːm/','kem','🍦','food'],['milk','n','/mɪlk/','sữa','🥛','food'],['breakfast','n','/ˈbrekfəst/','bữa sáng','🍳','food'],
['lunch','n','/lʌntʃ/','bữa trưa','🍱','food'],['dinner','n','/ˈdɪnə/','bữa tối','🍽️','food'],
['T-shirt','n','/ˈtiː ʃɜːt/','áo phông','👕','clothes'],['shirt','n','/ʃɜːt/','áo sơ mi','👔','clothes'],['skirt','n','/skɜːt/','chân váy','svg:skirt','clothes'],['dress','n','/dres/','váy liền','👗','clothes'],
['jeans','n','/dʒiːnz/','quần bò','👖','clothes'],['trousers','n','/ˈtraʊzəz/','quần dài','svg:trousers','clothes'],['shorts','n','/ʃɔːts/','quần đùi','🩳','clothes'],['jacket','n','/ˈdʒækɪt/','áo khoác','🧥','clothes'],
['hat','n','/hæt/','cái mũ','👒','clothes'],['shoes','n','/ʃuːz/','đôi giày','👟','clothes'],['socks','n','/sɒks/','đôi tất','🧦','clothes'],['boots','n','/buːts/','đôi ủng, bốt','🥾','clothes'],
['bag','n','/bæɡ/','cái cặp, cái túi','🎒','clothes'],['handbag','n','/ˈhændbæɡ/','túi xách','👜','clothes'],['watch','n','/wɒtʃ/','đồng hồ đeo tay','⌚','clothes'],['glasses','n','/ˈɡlɑːsɪz/','kính mắt','👓','clothes'],
['head','n','/hed/','cái đầu','🧑','body'],['face','n','/feɪs/','khuôn mặt','😊','body'],['eye','n','/aɪ/','con mắt','👁️','body'],['ear','n','/ɪə/','cái tai','👂','body'],
['nose','n','/nəʊz/','cái mũi','👃','body'],['mouth','n','/maʊθ/','cái miệng','👄','body'],['hair','n','/heə/','tóc','💇','body'],['arm','n','/ɑːm/','cánh tay','💪','body'],
['hand','n','/hænd/','bàn tay','✋','body'],['leg','n','/leɡ/','cái chân','🦵','body'],['foot (feet)','n','/fʊt/ – /fiːt/','bàn chân (số nhiều: feet)','🦶','body'],['tail','n','/teɪl/','cái đuôi','svg:tail','body'],
['doll','n','/dɒl/','búp bê','🪆','toys'],['robot','n','/ˈrəʊbɒt/','người máy','🤖','toys'],['kite','n','/kaɪt/','con diều','🪁','toys'],['ball','n','/bɔːl/','quả bóng','🏐','toys'],
['monster','n','/ˈmɒnstə/','quái vật','👾','toys'],['alien','n','/ˈeɪliən/','người ngoài hành tinh','👽','toys'],['spider','n','/ˈspaɪdə/','con nhện','🕷️','toys'],['snake','n','/sneɪk/','con rắn','🐍','toys'],
['duck','n','/dʌk/','con vịt','🦆','toys'],['frog','n','/frɒɡ/','con ếch','🐸','toys'],['elephant','n','/ˈelɪfənt/','con voi','🐘','toys'],['tiger','n','/ˈtaɪɡə/','con hổ','🐅','toys'],
['monkey','n','/ˈmʌŋki/','con khỉ','🐒','toys'],['horse','n','/hɔːs/','con ngựa','🐎','toys'],['chicken','n','/ˈtʃɪkɪn/','con gà, thịt gà','🐔','toys'],['giraffe','n','/dʒəˈrɑːf/','hươu cao cổ','🦒','toys'],
['book','n','/bʊk/','quyển sách','📕','school'],['pen','n','/pen/','bút mực','🖊️','school'],['pencil','n','/ˈpensl/','bút chì','✏️','school'],['ruler','n','/ˈruːlə/','thước kẻ','📏','school'],
['rubber','n','/ˈrʌbə/','cục tẩy','svg:rubber','school'],['board','n','/bɔːd/','cái bảng','svg:board','school'],['computer','n','/kəmˈpjuːtə/','máy tính','💻','school'],['keyboard','n','/ˈkiːbɔːd/','bàn phím','⌨️','school'],
['mouse (mice)','n','/maʊs/ – /maɪs/','con chuột (số nhiều: mice)','🐭','school'],['chair','n','/tʃeə/','cái ghế','🪑','school'],['teacher','n','/ˈtiːtʃə/','giáo viên','🧑‍🏫','school'],['school','n','/skuːl/','trường học','🏫','school'],
['football','n','/ˈfʊtbɔːl/','bóng đá','⚽','sports'],['basketball','n','/ˈbɑːskɪtbɔːl/','bóng rổ','🏀','sports'],['tennis','n','/ˈtenɪs/','quần vợt','🎾','sports'],['badminton','n','/ˈbædmɪntən/','cầu lông','🏸','sports'],
['baseball','n','/ˈbeɪsbɔːl/','bóng chày','⚾','sports'],['hockey','n','/ˈhɒki/','khúc côn cầu','🏑','sports'],['table tennis','n','/ˈteɪbl ˌtenɪs/','bóng bàn','🏓','sports'],['kick','v','/kɪk/','đá (bóng)','🥅','sports'],
['throw','v','/θrəʊ/','ném','🤾','sports'],['catch','v','/kætʃ/','bắt (bóng)','🧤','sports'],['hit','v','/hɪt/','đánh (bóng)','🏏','sports'],['bounce','v','/baʊns/','đập cho nảy','🏀','sports'],
['run','v','/rʌn/','chạy','🏃','sports'],['jump','v','/dʒʌmp/','nhảy','🤸','sports'],['swim','v','/swɪm/','bơi','🏊','sports'],['ride a bike','v','/raɪd ə baɪk/','đạp xe','🚴','sports'],
['sing','v','/sɪŋ/','hát','🎤','hobbies'],['paint','v','/peɪnt/','vẽ, tô màu (bằng màu nước)','🎨','hobbies'],['draw','v','/drɔː/','vẽ (bằng bút)','🖍️','hobbies'],['read stories','v','/riːd ˈstɔːriz/','đọc truyện','📖','hobbies'],
['go fishing','v','/ɡəʊ ˈfɪʃɪŋ/','đi câu cá','🎣','hobbies'],['fly a kite','v','/flaɪ ə kaɪt/','thả diều','🪁','hobbies'],['play the piano','v','/pleɪ ðə piˈænəʊ/','chơi đàn piano','🎹','hobbies'],['play the guitar','v','/pleɪ ðə ɡɪˈtɑː/','chơi đàn ghi-ta','🎸','hobbies'],
['make cakes','v','/meɪk keɪks/','làm bánh','🧁','hobbies'],['listen to music','v','/ˈlɪsn tə ˈmjuːzɪk/','nghe nhạc','🎧','hobbies'],
['morning','n','/ˈmɔːnɪŋ/','buổi sáng','🌅','day'],['afternoon','n','/ˌɑːftəˈnuːn/','buổi chiều','☀️','day'],['evening','n','/ˈiːvnɪŋ/','buổi tối','🌆','day'],['night','n','/naɪt/','ban đêm','🌙','day'],
['bed','n','/bed/','cái giường','🛏️','day'],['television','n','/ˈtelɪvɪʒn/','ti vi','📺','day'],['radio','n','/ˈreɪdiəʊ/','đài, ra-đi-ô','📻','day'],['lesson','n','/ˈlesn/','bài học, tiết học','📚','day'],
['park','n','/pɑːk/','công viên','🏞️','day'],['house','n','/haʊs/','ngôi nhà','🏠','day'],['sofa','n','/ˈsəʊfə/','ghế sô-pha','🛋️','day'],['have breakfast','v','/hæv ˈbrekfəst/','ăn sáng','🥣','day']
];

/* ===== CÁC PHẦN BÀI ===== */
const SEC=[];
/* 1. VOCAB quick check */
SEC.push({id:'voc',t:'Vocab theo chủ đề',ic:'📚',lead:'Nghe – nhìn hình – đọc to. Bấm 🔊 từng từ hoặc 📻 Radio để nghe cả chủ đề.',qs:[
{t:'mc',pic:'🥥',q:"What's this?",o:['a coconut','a carrot','an onion','a potato'],m:['quả dừa','cà rốt','củ hành','khoai tây'],a:0,x:'coconut = quả dừa. Chú ý: <b>an</b> onion (nguyên âm), <b>a</b> coconut.'},
{t:'mc',pic:'🧦',q:'What are these?',o:['shoes','socks','shorts','shirts'],m:['giày','tất','quần đùi','áo sơ mi'],a:1,x:'socks = đôi tất. These are + danh từ số nhiều.'},
{t:'mc',pic:'👂',q:"What's this?",o:['an eye','an arm','an ear','a nose'],m:['mắt','cánh tay','tai','mũi'],a:2,x:'ear = cái tai.'},
{t:'mc',pic:'🦒',q:"What's this?",o:['an elephant','a giraffe','a tiger','a horse'],m:['con voi','hươu cao cổ','con hổ','con ngựa'],a:1,x:'giraffe /dʒəˈrɑːf/ = hươu cao cổ.'},
{t:'mc',pic:'📏',q:"What's this?",o:['a rubber','a pencil','a pen','a ruler'],m:['cục tẩy','bút chì','bút mực','thước kẻ'],a:3,x:'ruler = thước kẻ; rubber = cục tẩy (dễ nhầm!).'},
{t:'mc',pic:'🏸',q:'What sport is this?',o:['tennis','badminton','hockey','baseball'],m:['quần vợt','cầu lông','khúc côn cầu','bóng chày'],a:1,x:'badminton = cầu lông.'},
{t:'mc',pic:'🎣',q:'What is he doing?',o:['singing','reading','fishing','painting'],m:['đang hát','đang đọc','đang câu cá','đang vẽ'],a:2,x:'fishing = câu cá. He is fishing.'},
{t:'mc',pic:'📺',q:"What's this?",o:['a radio','a television','a computer','a keyboard'],m:['đài','ti vi','máy tính','bàn phím'],a:1,x:'television (TV) = ti vi.'}
]});

/* 2. LOOK & WRITE (spelling) */
const SP=[['carrot','🥕'],['onion','🧅'],['tomato','🍅'],['potato','🥔'],['grapes','🍇'],['mango','🥭'],['jacket','🧥'],['socks','🧦'],
['dress','👗'],['robot','🤖'],['kite','🪁'],['spider','🕷️'],['mouth','👄'],['ruler','📏'],['hockey','🏑'],['guitar','🎸']];
SEC.push({id:'spl',t:'Look & write',ic:'✏️',lead:'Reading & Writing Part 3 · Nhìn hình, nhìn các chữ cái bị xáo trộn, gõ lại từ đúng chính tả. Từ nào sai sẽ tự vào phần “Sửa lỗi ×12”.',
 qs:SP.map(([w,p])=>({t:'spell',w,pic:p,q:'Look at the picture and the letters. Write the word.',x:`<b>${w}</b> – đánh vần: ${w.toUpperCase().split('').join(' – ')}`}))});

/* 3. TICK / CROSS */
const TK=[['🍋|lime','This is a lime.',1],['🐟','This is a frog.',0],['🛋️','This is a sofa.',1],['🐭','This is a mouse.',1],['🧦','These are shoes.',0],['🍐','This is an apple.',0],
['🦒','This is a giraffe.',1],['🎸','This is a piano.',0],['🥥','This is a coconut.',1],['🦆','This is a chicken.',0],['🏓','This is table tennis.',1],['👓','These are glasses.',1]];
const tkFix={'This is a frog.':'a fish','These are shoes.':'socks','This is an apple.':'a pear','This is a piano.':'a guitar','This is a chicken.':'a duck'};
SEC.push({id:'tck',t:'Tick ✓ or cross ✗',ic:'✅',lead:'Reading & Writing Part 1 · Câu đúng với hình chọn ✓, sai chọn ✗.',
 qs:TK.map(([p,s,y])=>({t:'mc',yn:1,pic:p,q:s,o:['✓','✗'],a:y?0:1,x:y?'Đúng với hình.':`Sai – hình là <b>${tkFix[s]}</b>.`}))});

/* 4. PRESENT SIMPLE */
SEC.push({id:'ps',t:'Present simple',ic:'🔁',lead:'Thì hiện tại đơn: thói quen, sở thích hằng ngày.',note:'ps',qs:[
{t:'mc',q:'She ____ apples.',o:['like','likes','liking','is like'],m:['thích (I/you/we/they)','thích (he/she/it)','V-ing','sai cấu trúc'],a:1,x:'She (ngôi 3 số ít) → like<b>s</b>.'},
{t:'mc',q:'____ you like bananas? – Yes, I do.',o:['Do','Does','Are','Is'],m:['trợ động từ (I/you/we/they)','trợ động từ (he/she/it)','là (you/we/they)','là (he/she/it)'],a:0,x:'Câu hỏi với you → <b>Do</b> you like…?'},
{t:'mc',q:'____ Tom play football? – No, he ____.',o:['Do / don’t','Does / doesn’t','Is / isn’t','Does / don’t'],m:['','','',''],a:1,x:'Tom = he → <b>Does</b>… ? – No, he <b>doesn’t</b>.'},
{t:'mc',q:'My brother ____ eat fish. He doesn’t like it.',o:['don’t','isn’t','doesn’t','not'],m:['không (I/you…)','không phải là','không (he/she/it)','không'],a:2,x:'My brother = he → <b>doesn’t</b> + V nguyên mẫu.'},
{t:'mc',q:'What do you eat ____ breakfast?',o:['in','for','at','on'],m:['trong','cho (bữa)','lúc','trên'],a:1,x:'eat … <b>for</b> breakfast / lunch / dinner.'},
{t:'mc',q:'We ____ to school in the morning.',o:['go','goes','going','is go'],m:['đi (we)','đi (he/she)','đang đi','sai'],a:0,x:'We → go.'},
{t:'mc',q:'In the evening, Dad ____ television.',o:['watch','watches','watching','watchs'],m:['xem','xem (he/she)','đang xem','sai chính tả'],a:1,x:'watch → watch<b>es</b> (tận cùng -ch thêm -es).'},
{t:'mc',q:'What ____ your sister like doing? – She likes singing.',o:['do','is','does','are'],m:['','','',''],a:2,x:'your sister = she → What <b>does</b> she like…?'},
{t:'mc',q:'My cat ____ fish every day.',o:['eat','eats','eating','eates'],m:['ăn','ăn (it)','đang ăn','sai chính tả'],a:1,x:'My cat = it → eat<b>s</b>.'},
{t:'mc',q:'Do they like ice cream? – Yes, they ____.',o:['like','are','does','do'],m:['','','',''],a:3,x:'Do they…? → Yes, they <b>do</b>.'},
{t:'mc',q:'Sam and Anna ____ tennis after school.',o:['plays','play','playing','is play'],m:['','','',''],a:1,x:'Sam and Anna = they → play.'},
{t:'mc',q:'Where ____ Grace live? – She lives in a big house.',o:['do','is','does','are'],m:['','','',''],a:2,x:'Grace = she → Where <b>does</b> she live?'},
{t:'txt',q:'He (like) ____ reading stories.',a:['likes'],x:'He → <b>likes</b>.'},
{t:'txt',q:'I (not like) ____ onions.',a:["don't like",'do not like'],x:'I → <b>don’t like</b>.'},
{t:'txt',q:'My mum (watch) ____ TV in the evening.',a:['watches'],x:'-ch → <b>watches</b>.'},
{t:'txt',q:'____ (you / play) the piano?',a:['do you play'],x:'<b>Do you play</b> the piano?'},
{t:'txt',q:'Ben (not eat) ____ breakfast at school.',a:["doesn't eat",'does not eat'],x:'Ben = he → <b>doesn’t eat</b>.'},
{t:'txt',q:'My friends (go) ____ to the park on Sunday.',a:['go'],x:'My friends = they → <b>go</b>.'}
]});

/* 5. THERE IS / ARE, HOW MANY, MUCH / MANY */
SEC.push({id:'th',t:'There is / are · many / much',ic:'🏠',lead:'There is / There are, a – an – some, How many, much / many, số nhiều đặc biệt.',note:'th',qs:[
{t:'mc',q:'There ____ a cat under the table.',o:['is','are','am','be'],m:['có (1 vật)','có (nhiều vật)','là (I)','là'],a:0,x:'a cat (1 con) → There <b>is</b>.'},
{t:'mc',q:'There ____ three ducks in the water.',o:['is','are','has','have'],m:['','','',''],a:1,x:'three ducks (số nhiều) → There <b>are</b>.'},
{t:'mc',q:'____ there a ball in the box? – Yes, there is.',o:['Are','Is','Do','Does'],m:['','','',''],a:1,x:'a ball → <b>Is</b> there…?'},
{t:'mc',q:'How ____ pencils are there? – There are six.',o:['much','many','old','lots'],m:['bao nhiêu (không đếm được)','bao nhiêu (đếm được)','bao nhiêu tuổi','nhiều'],a:1,x:'pencils đếm được → How <b>many</b>.'},
{t:'mc',q:'There are lots ____ rulers in my bag.',o:['in','of','on','at'],m:['','','',''],a:1,x:'<b>lots of</b> = rất nhiều.'},
{t:'mc',q:'Would you like ____ apple?',o:['a','an','some','two'],m:['một (phụ âm)','một (nguyên âm)','một ít','hai'],a:1,x:'apple bắt đầu bằng nguyên âm → <b>an</b> apple.'},
{t:'mc',q:'I’d like ____ rice, please.',o:['a','an','some','many'],m:['','','một ít','nhiều'],a:2,x:'rice không đếm được → <b>some</b> rice.'},
{t:'mc',q:'There ____ some milk in the glass.',o:['is','are','has','am'],m:['','','',''],a:0,x:'milk không đếm được → There <b>is</b> some milk.'},
{t:'mc',q:'⭐ How ____ milk is there? – A lot!',o:['many','much','old','lot'],m:['(đếm được)','(không đếm được)','',''],a:1,x:'milk không đếm được → How <b>much</b>.'},
{t:'mc',q:'⭐ I haven’t got ____ books. Only two.',o:['much','many','a','an'],m:['','','',''],a:1,x:'books đếm được → <b>many</b>.'},
{t:'mc',q:'Look! There are two ____ on the desk.',o:['mouse','mouses','mice','mices'],m:['','','',''],a:2,x:'mouse → <b>mice</b> (số nhiều đặc biệt).'},
{t:'mc',q:'How many ____ are there in the class? – Twenty.',o:['child','childs','children','childrens'],m:['','','',''],a:2,x:'child → <b>children</b>.'},
{t:'txt',scene:'count',q:'Look at the picture. How many ducks are there? → There ____ ducks.',a:['are three','are 3'],x:'There <b>are three</b> ducks.'},
{t:'txt',scene:'count',q:'How many apples are there? → There ____ apples.',a:['are five','are 5'],x:'There <b>are five</b> apples.'},
{t:'txt',scene:'count',q:'How many cats are there? → There ____ cat.',a:['is one','is a','is 1'],x:'There <b>is one</b> cat.'},
{t:'txt',scene:'count',q:'How many flowers are there? → There ____ flowers.',a:['are four','are 4'],x:'There <b>are four</b> flowers.'},
{t:'txt',scene:'count',q:'How many bikes are there? → There ____ bikes.',a:['are two','are 2'],x:'There <b>are two</b> bikes.'}
]});

/* 6. DOING · CAN · HAVE GOT · WHERE */
SEC.push({id:'pc',t:'Doing · can · where',ic:'🏃',lead:'Hiện tại tiếp diễn, can / can’t, have got / has got, giới từ, Would you like…?',note:'pc',qs:[
{t:'mc',q:'Look! The boy ____ a kite.',o:['fly','is flying','flies','flying'],m:['','đang thả','','thiếu is'],a:1,x:'Look! → đang xảy ra: <b>is flying</b>.'},
{t:'mc',q:'What ____ she doing? – She’s painting.',o:['is','are','does','do'],m:['','','',''],a:0,x:'What <b>is</b> she doing?'},
{t:'mc',q:'They ____ football in the playground now.',o:['play','is playing','are playing','plays'],m:['','','đang chơi',''],a:2,x:'They + now → <b>are playing</b>.'},
{t:'mc',q:'____ you swim? – Yes, I can.',o:['Do','Are','Can','Is'],m:['','','có thể','' ],a:2,x:'Yes, I <b>can</b> → hỏi bằng <b>Can</b>.'},
{t:'mc',q:'A fish can swim but it ____ walk.',o:['can','can’t','don’t','isn’t'],m:['có thể','không thể','không','không phải'],a:1,x:'Cá không đi bộ được → <b>can’t</b>.'},
{t:'mc',q:'My dog ____ got a long tail.',o:['have','has','is','are'],m:['','','',''],a:1,x:'My dog = it → <b>has got</b>.'},
{t:'mc',q:'____ you got a pet? – No, I haven’t.',o:['Has','Do','Have','Are'],m:['','','',''],a:2,x:'<b>Have</b> you got…? – No, I haven’t.'},
{t:'mc',q:'Would you like some grapes? – Yes, ____.',o:['please','thanks you','I like','no thank'],m:['vâng, cho tớ xin','sai','','sai'],a:0,x:'Yes, <b>please</b>. / No, thank you.'},
{t:'mc',q:'The ball is ____ the chair and the bed.',o:['next','between','in front','on'],m:['','ở giữa','',''],a:1,x:'<b>between</b> A and B = ở giữa A và B.'},
{t:'mc',q:'My pencils are ____ my bag. Open it and look!',o:['in','on','next to','under'],m:['trong','trên','bên cạnh','bên dưới'],a:0,x:'Mở cặp ra mới thấy → bút ở <b>in</b> my bag.'},
{t:'mc',q:'The teacher is standing ____ the board.',o:['in front of','under','between','in'],m:['phía trước','bên dưới','ở giữa','trong'],a:0,x:'<b>in front of</b> the board.'},
{t:'mc',q:'____ bag is this? – It’s Sam’s.',o:['Who','Whose','What','Where'],m:['ai','của ai','cái gì','ở đâu'],a:1,x:'<b>Whose</b> bag = cặp của ai.'},
{t:'mc',yn:1,scene:'park',q:'There are two ducks in the water.',o:['yes','no'],a:0,x:'Đúng.'},
{t:'mc',yn:1,scene:'park',q:'The dog is under the tree.',o:['yes','no'],a:0,x:'Đúng.'},
{t:'mc',yn:1,scene:'park',q:'A bird is sitting in the tree.',o:['yes','no'],a:0,x:'Đúng.'},
{t:'mc',yn:1,scene:'park',q:'There are three balls.',o:['yes','no'],a:1,x:'Sai – chỉ có <b>one</b> ball.'},
{t:'mc',yn:1,scene:'park',q:'The bike is behind the tree.',o:['yes','no'],a:1,x:'Sai – bike ở <b>next to</b> the tree.'},
{t:'mc',yn:1,scene:'park',q:'The girl is flying a kite.',o:['yes','no'],a:0,x:'Đúng.'},
{t:'mc',yn:1,scene:'park',q:'The boy is riding a horse.',o:['yes','no'],a:1,x:'Sai – the boy is <b>kicking a ball</b>.'}
]});

/* 7. LISTENING */
const TR={
L1:{t:'Part 2 · Listen and write a name or a number',lines:[['W','Hello. What’s your name?'],['B','My name’s Tom.'],['W','How do you spell that?'],['B','T-O-M.'],['W','And how old are you, Tom?'],['B','I’m eight.'],
 ['W','Have you got a sister?'],['B','Yes, I have. Her name’s Kim.'],['W','How do you spell Kim?'],['B','K-I-M.'],['W','Do you like reading, Tom?'],['B','Yes, I love it! I’ve got twelve books in my bedroom.'],
 ['W','Twelve? That’s a lot of books!'],['W','Have you got a pet?'],['B','Yes, I’ve got a cat. Her name’s Jill.'],['W','Is that J-I-L-L?'],['B','Yes, that’s right.'],['W','And where’s your house?'],['B','It’s in Park Street. It’s number seventeen.'],['W','Seventeen. Thank you, Tom!']]},
L2:{t:'Part 3 · Listen and tick the box',lines:[['N','One. What does Anna eat for breakfast?'],['M','Anna, do you eat rice for breakfast?'],['G','No, I don’t. I eat bread and eggs every morning.'],['M','Bread and eggs? Mmm!'],
 ['N','Two. What’s Ben’s favourite sport?'],['W','Do you like basketball, Ben?'],['B','It’s OK. But I love tennis! I play it with my dad.'],['W','Can you play football too?'],['B','No, I can’t.'],
 ['N','Three. Where’s Lucy’s cat?'],['G','Mum, where’s my cat? Is it under the bed?'],['W','No, it isn’t. Look! It’s on the sofa. It’s sleeping.'],['G','Oh yes!'],
 ['N','Four. What’s Sam wearing?'],['W','Is Sam wearing his jacket today?'],['M','No, he isn’t. It’s very hot. He’s wearing a T-shirt and shorts.'],
 ['N','Five. What is May doing?'],['W','Is May painting a picture?'],['M','No, she isn’t. Listen! She’s playing the piano.'],['W','She’s very good!']]},
L3:{t:'Part 4 · Listen and colour',lines:[['B','Can I colour the picture now?'],['W','Yes. Look at the kite. Colour it yellow.'],['B','Yellow? OK.'],['W','Now, can you see the T-shirt?'],['B','The T-shirt next to the kite?'],['W','Yes. Colour it green, please.'],
 ['B','Green. OK.'],['W','And the hat. Make the hat purple.'],['B','Purple? I love purple!'],['W','Now the bag. Colour the bag pink.'],['B','Pink. Done!'],['W','And the last one, the ball. Colour the ball orange.'],['B','Orange. Great! I like my picture!']]}
};
const COL=[['red','#e0262f','đỏ'],['blue','#2f6fd0','xanh dương'],['green','#2f9e44','xanh lá'],['yellow','#ffd23f','vàng'],['pink','#ff8fc0','hồng'],['purple','#8e44ad','tím'],['orange','#ff8c1a','cam'],['brown','#8b5a2b','nâu'],['grey','#9aa0a6','xám'],['black','#222','đen']];
SEC.push({id:'lis',t:'Listening',ic:'🎧',lead:'Bấm ▶ Nghe để nghe bài (giọng đọc tự nhiên). Mỗi bài nghe được 2 lần như đề thật. Cô có thể bấm “Lời thoại” để xem script.',qs:[
{t:'txt',tr:'L1',q:'1. How old is Tom?',a:['8','eight'],x:'“I’m eight.” → <b>8</b>'},
{t:'txt',tr:'L1',q:'2. What’s Tom’s sister’s name?',a:['kim'],x:'“K-I-M” → <b>Kim</b>'},
{t:'txt',tr:'L1',q:'3. How many books has Tom got?',a:['12','twelve'],x:'“twelve books” → <b>12</b>'},
{t:'txt',tr:'L1',q:'4. What’s the name of Tom’s cat?',a:['jill'],x:'“J-I-L-L” → <b>Jill</b>'},
{t:'txt',tr:'L1',q:'5. What number is Tom’s house?',a:['17','seventeen'],x:'“number seventeen” → <b>17</b>'},
{t:'mc',tr:'L2',q:'1. What does Anna eat for breakfast?',o:['bread and eggs','rice and fish','a banana and milk'],pics:['🍞🥚','🍚🐟','🍌🥛'],a:0,x:'“I eat bread and eggs every morning.”'},
{t:'mc',tr:'L2',q:'2. What’s Ben’s favourite sport?',o:['basketball','football','tennis'],pics:['🏀','⚽','🎾'],a:2,x:'“But I love tennis!”'},
{t:'mc',tr:'L2',q:'3. Where’s Lucy’s cat?',o:['under the bed','on the sofa','in the box'],pics:['🐈🛏️','🐈🛋️','🐈📦'],a:1,x:'“It’s on the sofa. It’s sleeping.”'},
{t:'mc',tr:'L2',q:'4. What’s Sam wearing?',o:['a T-shirt and shorts','a jacket and jeans','a shirt and trousers'],pics:['👕🩳','🧥👖','👔👖'],a:0,x:'“He’s wearing a T-shirt and shorts.”'},
{t:'mc',tr:'L2',q:'5. What is May doing?',o:['painting a picture','reading a book','playing the piano'],pics:['🎨','📖','🎹'],a:2,x:'“She’s playing the piano.”'},
{t:'col',tr:'L3',q:'Listen and colour the five things.',it:[['kite',3],['tshirt',2],['hat',5],['bag',4],['ball',6]],x:'kite – yellow · T-shirt – green · hat – purple · bag – pink · ball – orange'}
]});

/* 8. READING & WRITING */
const STORY=`My name’s Lucy and I’m nine. On Saturday morning, I [[have breakfast|ăn sáng]] with my family. I eat [[bread|bánh mì]] and [[eggs|trứng]], and my brother Nick eats [[rice|cơm]] and [[fish|cá]]. After breakfast, we go to the [[park|công viên]]. Nick likes [[riding his bike|đạp xe đạp của cậu ấy]], but I love [[flying my red kite|thả con diều đỏ của mình]]. My dad is [[sitting under a big tree|ngồi dưới một cái cây to]] and reading a book.<br><br>In the afternoon, my [[grandma|bà]] comes to our house. She [[makes a chocolate cake|làm một chiếc bánh sô-cô-la]]. It’s my [[favourite|yêu thích nhất]]! In the evening, we [[watch television|xem ti vi]]. At night, I [[read stories|đọc truyện]] in [[bed|giường]]. I love Saturdays!`;
const KITE=`I’m a toy and I love flying! I’ve got a long <b>(1)</b> ____ and lots of colours. Children <b>(2)</b> ____ me in the park. I fly over the <b>(3)</b> ____ and the houses. <b>(4)</b> ____ fly next to me. Children <b>(5)</b> ____ and jump under me and they’re very happy.<br><br><b>What am I? I am a kite!</b>`;
SEC.push({id:'rw',t:'Reading & Writing',ic:'📖',lead:'Bài đọc bên trái, câu hỏi bên phải. Bấm từ gạch chân để nghe + xem nghĩa.',qs:[
{t:'txt',rd:'story',q:'1. How old is Lucy? – She’s ____.',acc:[['nine'],['9']],m:'nine',x:'“I’m nine.”'},
{t:'txt',rd:'story',q:'2. What does Nick eat for breakfast? – ____ and fish.',acc:[['rice']],m:'rice',x:'“Nick eats rice and fish.”'},
{t:'txt',rd:'story',q:'3. Where do they go after breakfast? – to the ____',acc:[['park']],m:'park',x:'“we go to the park.”'},
{t:'txt',rd:'story',q:'4. What does Nick like riding? – his ____',acc:[['bike']],m:'bike',x:'“Nick likes riding his bike.”'},
{t:'txt',rd:'story',q:'5. What colour is Lucy’s kite? – ____',acc:[['red']],m:'red',x:'“my red kite”'},
{t:'txt',rd:'story',q:'6. Who makes a cake? – her ____',acc:[['grandma'],['grandmother']],m:'grandma',x:'“my grandma… makes a chocolate cake.”'},
{t:'mc',yn:1,rd:'story',q:'7. Lucy’s dad is reading under a tree.',o:['yes','no'],a:0,x:'“My dad is sitting under a big tree and reading a book.”'},
{t:'mc',yn:1,rd:'story',q:'8. Lucy doesn’t like chocolate cake.',o:['yes','no'],a:1,x:'“It’s my favourite!” → Lucy rất thích.'},
{t:'mc',yn:1,rd:'story',q:'9. They watch television in the morning.',o:['yes','no'],a:1,x:'“In the evening, we watch television.”'},
{t:'mc',yn:1,rd:'story',q:'10. Lucy reads stories at night.',o:['yes','no'],a:0,x:'“At night, I read stories in bed.”'},
{t:'sel',rd:'kite',q:'Part 4 · Choose a word from the box. Write the correct word next to numbers 1–5.',o:['tail','hold','trees','Birds','run','shoes','eat','beds'],it:[['(1)',0],['(2)',1],['(3)',2],['(4)',3],['(5)',4]],x:'1 tail · 2 hold · 3 trees · 4 Birds · 5 run'}
]});

/* 9. DICTATION */
const DI=['pineapple','watermelon','sausage','trousers','glasses','rubber','keyboard','pencil','badminton','basketball','guitar','breakfast','afternoon','television','elephant'];
const DIS={pineapple:'I like pineapple.',watermelon:'This watermelon is big.',sausage:'I eat a sausage for lunch.',trousers:'He is wearing black trousers.',glasses:'My grandpa has got glasses.',rubber:'Can I have your rubber?',keyboard:'The keyboard is on the desk.',pencil:'I write with a pencil.',badminton:'We play badminton in the park.',basketball:'Ben loves basketball.',guitar:'She can play the guitar.',breakfast:'I have breakfast at home.',afternoon:'In the afternoon, I play football.',television:'Dad is watching television.',elephant:'The elephant has got big ears.'};
SEC.push({id:'dic',t:'Nghe & viết',ic:'🎤',lead:'Chính tả: bấm 🔊 nghe từ + câu ví dụ, gõ lại từ cho đúng. Từ sai sẽ vào phần “Sửa lỗi ×12”.',
 qs:DI.map((w,i)=>({t:'dict',w,s:DIS[w],q:`Word ${i+1}`,x:`<b>${w}</b> – ${w.toUpperCase().split('').join(' ')}`}))});

/* ===== THÊM: MATCHING ===== */
SEC.push({id:'mt',t:'Matching',ic:'🔗',lead:'Bấm 1 ô bên trái rồi bấm ô đúng bên phải để nối. Bấm lại để đổi.',qs:[
{t:'mt',lp:1,q:'Food · Match the pictures and the words.',it:[['🍞','bread'],['🍚','rice'],['🥕','carrot'],['🍅','tomato'],['🫛','peas'],['🍍','pineapple'],['🥭','mango'],['🍟','chips']],x:'Cả lớp nhìn hình, đọc to từng từ và đánh vần nhé!'},
{t:'mt',lp:1,q:'Clothes & body · Match the pictures and the words.',it:[['👖','jeans'],['🧥','jacket'],['👟','shoes'],['👗','dress'],['👂','ear'],['👃','nose'],['✋','hand'],['🦶','foot']],x:'Cả lớp nhìn hình, đọc to từng từ và đánh vần nhé!'},
{t:'mt',lp:1,q:'Animals & school · Match the pictures and the words.',it:[['🐘','elephant'],['🐍','snake'],['🕷️','spider'],['🐸','frog'],['🤖','robot'],['📏','ruler'],['⌨️','keyboard'],['🪑','chair']],x:'Cả lớp nhìn hình, đọc to từng từ và đánh vần nhé!'},
{t:'mt',q:'Match the questions and the answers.',it:[['What’s your name?','My name’s Lucy.'],['How old are you?','I’m seven.'],['What colour is your bag?','It’s blue.'],['Where’s the cat?','It’s under the table.'],['How many books are there?','There are four.'],['Do you like grapes?','Yes, I do.'],['Can you swim?','No, I can’t.'],['What are you doing?','I’m reading a story.'],['Would you like an apple?','Yes, please.']],x:'Hỏi gì – trả lời nấy: How old → tuổi; Where → vị trí; How many → số lượng; Do…? → Yes, I do; Can…? → I can’t; Would you like…? → Yes, please.'},
{t:'mt',q:'Match the verbs and the words.',it:[['play','football'],['fly','a kite'],['ride','a bike'],['read','stories'],['listen','to music'],['make','cakes'],['watch','television'],['have','breakfast']],x:'play football · fly a kite · ride a bike · read stories · listen to music · make cakes · watch television · have breakfast'}
]});

/* ===== THÊM: ĐIỀN KHUYẾT ===== */
SEC.push({id:'gap',t:'Điền khuyết',ic:'🧩',lead:'Đọc đoạn văn, chọn từ trong khung và gõ vào chỗ trống. Một từ có thể dùng nhiều lần nếu khung ghi “dùng lại được”.',qs:[
{t:'gap',q:'1. My lunch box',box:['rice','carrots','apple','eggs','milk','cake','shoes','kite'],text:'Hello! I’m Mai. This is my lunch box. There is some {0} and there are some {1} in it. There is a big red {2} too. I’ve got two {3} because I love eggs! I’ve got a bottle of {4}, and there is a small chocolate {5} for after lunch. Yum!',a:['rice','carrots','apple','eggs','milk','cake'],x:'some rice (không đếm được) · some carrots (số nhiều) · a big red apple · two eggs · a bottle of milk · a chocolate cake.'},
{t:'gap',q:'2. My bedroom',box:['bed','on','under','toy','between','sofa','in front of'],text:'This is my bedroom. My {0} is next to the window. There is a lamp {1} the table. My cat is sleeping {2} the bed – I can see its tail! My robot and my doll are in the {3} box. My guitar is {4} the door and the window.',a:['bed','on','under','toy','between'],x:'on the table · under the bed · toy box · between A and B.'},
{t:'gap',q:'3. Ben’s day (present simple)',box:['has','goes','plays','eats','watches','reads','play','watch'],text:'Ben {0} breakfast at home in the morning. Then he {1} to school. In the afternoon, he {2} football with his friends. In the evening, he {3} fish and rice for dinner and he {4} television. At night, he {5} a story in bed.',a:['has','goes','plays','eats','watches','reads'],x:'Ben = he → động từ thêm -s/-es: has, goes, plays, eats, watches, reads.'},
{t:'gap',q:'4. At the park (to be)',box:['am','is','are','isn’t','aren’t','(dùng lại được)'],text:'Hi! I {0} Tom and this {1} my sister, Kim. We {2} at the park. Kim {3} seven and I {4} nine. Our dog {5} with us – he {6} at home today. The ducks {7} very funny!',a:['am','is','are','is','am',"isn't|is not",'is','are'],x:'I am · this is · we are · Kim is · I am · dog isn’t (vì ở nhà) · he is · the ducks are.'},
{t:'gap',q:'5. In my kitchen (some / any / a / an / much / many)',box:['some','any','a','an','much','many','(dùng lại được)'],text:'In my kitchen there are {0} oranges, but there aren’t {1} bananas. There is {2} egg and {3} pear on the table. How {4} milk is there? Not {5}! How {6} tomatoes are there? Six.',a:['some','any','an','a','much','much','many'],x:'some (câu khẳng định) · any (câu phủ định) · an egg · a pear · How much milk · not much · How many tomatoes.'},
{t:'gap',q:'6. Sports day (-ing)',box:['playing','riding','throwing','catching','running','swimming'],text:'Look at the playground! Two boys are {0} football. Anna is {1} a bike. Sam is {2} the ball to Ben and Ben is {3} it. Lucy is {4} – she’s very fast!',a:['playing','riding','throwing','catching','running'],x:'is/are + V-ing: playing football · riding a bike · throwing the ball · catching it · running.'}
]});

/* ===== THÊM: TO BE ===== */
SEC.push({id:'tb',t:'To be',ic:'🙋',lead:'am / is / are · isn’t / aren’t · Is…? Are…?',note:'tb',qs:[
{t:'mc',q:'I ____ eight years old.',o:['am','is','are','be'],m:['(I)','(he/she/it)','(you/we/they)','nguyên mẫu'],a:0,x:'I → <b>am</b>.'},
{t:'mc',q:'My mum ____ a teacher.',o:['am','is','are','be'],m:['','','',''],a:1,x:'My mum = she → <b>is</b>.'},
{t:'mc',q:'They ____ my friends.',o:['am','is','are','be'],m:['','','',''],a:2,x:'They → <b>are</b>.'},
{t:'mc',q:'____ you happy? – Yes, I am.',o:['Am','Is','Are','Do'],m:['','','',''],a:2,x:'<b>Are</b> you…? – Yes, I am.'},
{t:'mc',q:'____ this your pencil? – Yes, it is.',o:['Am','Is','Are','Do'],m:['','','',''],a:1,x:'this (1 vật) → <b>Is</b> this…?'},
{t:'mc',q:'The cats ____ under the bed.',o:['am','is','are','isn’t'],m:['','','',''],a:2,x:'The cats (số nhiều) → <b>are</b>.'},
{t:'mc',q:'He ____ at school today. He’s at home.',o:['am not','isn’t','aren’t','not'],m:['','không phải / không ở','',''],a:1,x:'He → <b>isn’t</b>.'},
{t:'mc',q:'We ____ in the classroom.',o:['am','is','are','be'],m:['','','',''],a:2,x:'We → <b>are</b>.'},
{t:'mc',q:'Are the books on the desk? – No, they ____.',o:['isn’t','aren’t','don’t','not'],m:['','','',''],a:1,x:'they → No, they <b>aren’t</b>.'},
{t:'mc',q:'Is Lucy your sister? – Yes, she ____.',o:['is','are','am','does'],m:['','','',''],a:0,x:'Yes, she <b>is</b>.'},
{t:'mc',q:'It ____ a big elephant.',o:['am','is','are','be'],m:['','','',''],a:1,x:'It → <b>is</b>.'},
{t:'mc',q:'I ____ not sad. I’m happy!',o:['am','is','are','do'],m:['','','',''],a:0,x:'I <b>am</b> not = I’m not.'},
{t:'mc',q:'Where ____ my shoes? – They’re next to the door.',o:['am','is','are','be'],m:['','','',''],a:2,x:'my shoes (số nhiều) → Where <b>are</b>…?'},
{t:'mc',q:'What colour ____ your kite? – It’s red.',o:['am','is','are','do'],m:['','','',''],a:1,x:'your kite → <b>is</b>.'},
{t:'mc',q:'How old ____ your brother? – He’s ten.',o:['am','is','are','does'],m:['','','',''],a:1,x:'your brother → <b>is</b>.'},
{t:'txt',q:'My bag ____ red.',a:['is'],x:'<b>is</b>'},
{t:'txt',q:'You ____ my best friend.',a:['are'],x:'<b>are</b>'},
{t:'txt',q:'____ your dad at home? – Yes, he is.',a:['is'],x:'<b>Is</b>'},
{t:'txt',q:'The children ____ in the park.',a:['are'],x:'children (số nhiều) → <b>are</b>'},
{t:'txt',q:'I ____ six. I’m seven! (phủ định)',a:['am not',"'m not"],x:'<b>am not</b>'},
{t:'txt',q:'The ducks ____ in the water. They’re on the grass. (phủ định)',a:["aren't",'are not'],x:'<b>aren’t</b>'},
{t:'txt',q:'This ____ my house.',a:['is'],x:'<b>is</b>'},
{t:'txt',q:'____ they your toys? – Yes, they are.',a:['are'],x:'<b>Are</b>'}
]});

/* ===== THÊM: SOME / ANY · MUCH / MANY ===== */
SEC.push({id:'sa',t:'some / any · much / many',ic:'🧺',lead:'some: câu khẳng định, lời mời · any: câu phủ định, câu hỏi · many: đếm được · much: không đếm được.',note:'sa',qs:[
{t:'mc',q:'There are ____ apples on the table.',o:['some','any','a','an'],m:['một vài','(phủ định/câu hỏi)','một','một'],a:0,x:'Câu khẳng định + số nhiều → <b>some</b>.'},
{t:'mc',q:'Are there ____ bananas? – No, there aren’t.',o:['some','any','a','much'],m:['','','',''],a:1,x:'Câu hỏi → <b>any</b>.'},
{t:'mc',q:'I haven’t got ____ sisters.',o:['some','any','a','many'],m:['','','',''],a:1,x:'Câu phủ định → <b>any</b>.'},
{t:'mc',q:'Would you like ____ milk?',o:['some','any','a','an'],m:['','','',''],a:0,x:'Lời mời Would you like…? → <b>some</b>.'},
{t:'mc',q:'There isn’t ____ bread.',o:['some','any','a','many'],m:['','','',''],a:1,x:'Phủ định → <b>any</b>.'},
{t:'mc',q:'Have you got ____ pens? – Yes, I’ve got two.',o:['some','any','an','much'],m:['','','',''],a:1,x:'Câu hỏi → <b>any</b>.'},
{t:'mc',q:'I’d like ____ grapes, please.',o:['some','any','a','an'],m:['','','',''],a:0,x:'I’d like… → <b>some</b>.'},
{t:'mc',q:'There aren’t ____ cars in the street.',o:['some','any','a','much'],m:['','','',''],a:1,x:'Phủ định → <b>any</b>.'},
{t:'mc',q:'How ____ eggs are there?',o:['much','many','any','some'],m:['','','',''],a:1,x:'eggs đếm được → How <b>many</b>.'},
{t:'mc',q:'How ____ juice is there?',o:['much','many','any','some'],m:['','','',''],a:0,x:'juice không đếm được → How <b>much</b>.'},
{t:'mc',q:'There aren’t ____ trees in my garden. Only one.',o:['much','many','some','a'],m:['','','',''],a:1,x:'trees đếm được → <b>many</b>.'},
{t:'mc',q:'I don’t eat ____ rice.',o:['much','many','a','an'],m:['','','',''],a:0,x:'rice không đếm được → <b>much</b>.'},
{t:'mc',q:'How ____ children are in your class?',o:['much','many','old','any'],m:['','','',''],a:1,x:'children đếm được → How <b>many</b>.'},
{t:'mc',q:'There isn’t ____ milk in the glass.',o:['many','much','a','some'],m:['','','',''],a:1,x:'milk không đếm được, phủ định → <b>much</b>.'},
{t:'mc',q:'There are ____ flowers in the park – about one hundred!',o:['lots of','much','any','a'],m:['rất nhiều','','',''],a:0,x:'<b>lots of</b> = rất nhiều (dùng được cho cả hai loại).'},
{t:'txt',q:'I’ve got ____ oranges. (some / any)',a:['some'],x:'<b>some</b>'},
{t:'txt',q:'Is there ____ water? (some / any)',a:['any'],x:'<b>any</b>'},
{t:'txt',q:'There aren’t ____ fish in the box. (some / any)',a:['any'],x:'<b>any</b>'},
{t:'txt',q:'Can I have ____ chips, please? (some / any)',a:['some'],x:'Xin/mời → <b>some</b>'},
{t:'txt',q:'How ____ cakes? (much / many)',a:['many'],x:'<b>many</b>'},
{t:'txt',q:'How ____ rice? (much / many)',a:['much'],x:'<b>much</b>'},
{t:'txt',q:'How ____ pencils? (much / many)',a:['many'],x:'<b>many</b>'},
{t:'txt',q:'How ____ bread? (much / many)',a:['much'],x:'<b>much</b>'}
]});

/* ===== THÊM: GRAMMAR MIX ===== */
SEC.push({id:'gm',t:'Grammar mix',ic:'🎯',lead:'this / that / these / those, sở hữu ’s, my – his – her – our, từ để hỏi, a / an, số nhiều.',note:'gm',qs:[
{t:'mc',q:'____ is my book here.',o:['This','These','Those','They'],m:['cái này (gần, 1)','những cái này','những cái kia','họ'],a:0,x:'1 vật ở gần → <b>This</b>.'},
{t:'mc',q:'____ are my shoes.',o:['This','That','These','It'],m:['','','những cái này',''],a:2,x:'Số nhiều, ở gần → <b>These</b>.'},
{t:'mc',q:'Look at ____ bird over there!',o:['this','that','these','those'],m:['','cái kia (xa, 1)','',''],a:1,x:'1 con, ở xa (over there) → <b>that</b>.'},
{t:'mc',q:'____ kites in the sky are beautiful.',o:['That','This','Those','It'],m:['','','những cái kia',''],a:2,x:'Số nhiều, ở xa → <b>Those</b>.'},
{t:'mc',q:'This is ____ bag.',o:['Tom','Tom’s','Toms','Tom is'],m:['','của Tom','',''],a:1,x:'Sở hữu: <b>Tom’s</b> bag.'},
{t:'mc',q:'Lucy has got a cat. ____ cat is white.',o:['His','Her','Its','My'],m:['của cậu ấy','của cô ấy','của nó','của tôi'],a:1,x:'Lucy (nữ) → <b>Her</b>.'},
{t:'mc',q:'Ben and I are friends. ____ teacher is Mrs Green.',o:['Their','Our','His','Your'],m:['của họ','của chúng tôi','',''],a:1,x:'Ben and I = we → <b>Our</b>.'},
{t:'mc',q:'Sam is a boy. ____ favourite toy is a robot.',o:['Her','His','Its','Our'],m:['','của cậu ấy','',''],a:1,x:'Sam (nam) → <b>His</b>.'},
{t:'mc',q:'____ is your name?',o:['What','Where','Who','How'],m:['cái gì','ở đâu','ai','thế nào'],a:0,x:'<b>What</b> is your name?'},
{t:'mc',q:'____ is your mum? – She’s in the kitchen.',o:['What','Where','Who','How'],m:['','','',''],a:1,x:'Trả lời vị trí → <b>Where</b>.'},
{t:'mc',q:'____ is that man? – He’s my grandpa.',o:['What','Where','Who','How'],m:['','','',''],a:2,x:'Hỏi người → <b>Who</b>.'},
{t:'mc',q:'____ old is your sister?',o:['What','How','Who','Where'],m:['','','',''],a:1,x:'<b>How</b> old…?'},
{t:'mc',q:'____ colour is your bike?',o:['What','How','Who','Where'],m:['','','',''],a:0,x:'<b>What</b> colour…?'},
{t:'mc',q:'I’ve got ____ orange and ____ pear.',o:['a / an','an / a','an / an','a / a'],m:['','','',''],a:1,x:'<b>an</b> orange (nguyên âm) · <b>a</b> pear.'},
{t:'mc',q:'She ____ swim very well.',o:['can','cans','can to','is can'],m:['','','',''],a:0,x:'can + V nguyên mẫu, không thêm s.'},
{t:'mc',q:'____ the door, please.',o:['Close','Closes','Closing','Is close'],m:['Hãy đóng','','',''],a:0,x:'Câu mệnh lệnh: V nguyên mẫu → <b>Close</b>.'},
{t:'mc',q:'Let’s ____ football!',o:['play','plays','playing','to play'],m:['','','',''],a:0,x:'Let’s + V nguyên mẫu.'},
{t:'mc',q:'Look ____ the monkey!',o:['at','to','on','in'],m:['','','',''],a:0,x:'Look <b>at</b>.'},
{t:'mc',q:'I’m sitting ____ Anna and Lucy.',o:['next','between','under','on'],m:['','ở giữa','',''],a:1,x:'<b>between</b> A and B.'},
{t:'mc',q:'I can’t see the dog. It’s ____ the house.',o:['behind','in front of','on','next to'],m:['phía sau','phía trước','trên','bên cạnh'],a:0,x:'Không thấy vì ở <b>phía sau</b> → behind.'},
{t:'txt',q:'Write the plural: box → ____',a:['boxes'],x:'<b>boxes</b> (-x thêm -es)'},
{t:'txt',q:'Write the plural: child → ____',a:['children'],x:'<b>children</b>'},
{t:'txt',q:'Write the plural: mouse → ____',a:['mice'],x:'<b>mice</b>'},
{t:'txt',q:'Write the plural: foot → ____',a:['feet'],x:'<b>feet</b>'},
{t:'txt',q:'Write the plural: fish → ____',a:['fish'],x:'<b>fish</b> (giữ nguyên)'},
{t:'txt',q:'Write the plural: man → ____',a:['men'],x:'<b>men</b>'},
{t:'txt',q:'Write the plural: woman → ____',a:['women'],x:'<b>women</b>'},
{t:'txt',q:'Write the plural: baby → ____',a:['babies'],x:'<b>babies</b> (-y → -ies)'},
{t:'txt',q:'Write the plural: watch → ____',a:['watches'],x:'<b>watches</b>'},
{t:'txt',q:'Write the plural: tomato → ____',a:['tomatoes'],x:'<b>tomatoes</b>'}
]});

/* thứ tự các tab */
const ORDER=['voc','spl','tck','mt','gap','tb','ps','th','sa','pc','gm','lis','rw','dic'];
SEC.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));

/* scene data */
const SCENE={
 count:{bg:'linear-gradient(#cfeaff 0 45%,#bfe6a8 45%)',h:15,items:[['🌳',52,25,3],['🦆',8,70],['🦆',16,78],['🦆',24,70],['🍎',40,18],['🍎',46,24],['🍎',52,16],['🍎',58,24],['🍎',64,18],['🐈',38,72],['🌼',72,80],['🌼',78,74],['🌼',84,82],['🌼',90,74],['🚲',58,62],['🚲',70,52]],pond:[2,62,32,32]},
 park:{bg:'linear-gradient(#cfeaff 0 42%,#bfe6a8 42%)',h:16,items:[['🌳',30,24,3.2],['🐦',34,14,.9],['🐕',30,78],['🚲',47,52],['🦆',82,78],['🦆',91,84],['🧍‍♀️',12,66,1.8],['🪁',12,16,1.3],['🏃‍♂️',58,62,1.8],['⚽',66,80,.8],['☀️',90,10]],pond:[72,68,27,28]}
};
const NOTES={
ps:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi</th></tr>
<tr><td>I / You / We / They <b>like</b></td><td>I <b>don’t</b> like</td><td><b>Do</b> you like…? – Yes, I do. / No, I don’t.</td></tr>
<tr><td>He / She / It <b>likes</b></td><td>She <b>doesn’t</b> like</td><td><b>Does</b> she like…? – Yes, she does. / No, she doesn’t.</td></tr></table>
<p>✦ watch → watch<b>es</b>, go → go<b>es</b> · ✦ What do you eat <b>for</b> breakfast / lunch / dinner?</p>`,
th:`<table><tr><th>1 vật / không đếm được</th><th>Nhiều vật</th></tr>
<tr><td>There <b>is</b> a cat. / There <b>is</b> some milk.<br><b>Is</b> there a ball? – Yes, there is.</td><td>There <b>are</b> three ducks. / lots of rulers<br><b>Are</b> there…? – No, there aren’t.</td></tr></table>
<p>✦ <b>a</b> + phụ âm (a pear) · <b>an</b> + nguyên âm a, e, i, o, u (an apple, an egg, an onion)<br>✦ How <b>many</b> + danh từ đếm được (pencils) · ⭐ How <b>much</b> + không đếm được (milk, rice, bread)<br>✦ Số nhiều đặc biệt: mouse → <b>mice</b>, foot → <b>feet</b>, child → <b>children</b>, man → <b>men</b>, woman → <b>women</b>, fish → <b>fish</b></p>`,
tb:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi – trả lời ngắn</th></tr>
<tr><td>I <b>am</b> (I’m)</td><td>I <b>am not</b> (I’m not)</td><td><b>Are</b> you…? – Yes, I am. / No, I’m not.</td></tr>
<tr><td>He / She / It <b>is</b></td><td>He <b>isn’t</b></td><td><b>Is</b> she…? – Yes, she is. / No, she isn’t.</td></tr>
<tr><td>You / We / They <b>are</b></td><td>They <b>aren’t</b></td><td><b>Are</b> they…? – Yes, they are. / No, they aren’t.</td></tr></table>`,
sa:`<table><tr><th></th><th>Đếm được (apples, eggs)</th><th>Không đếm được (milk, rice, bread, juice)</th></tr>
<tr><td>Khẳng định</td><td>There are <b>some</b> apples.</td><td>There is <b>some</b> milk.</td></tr>
<tr><td>Phủ định / câu hỏi</td><td>There aren’t <b>any</b> eggs. Are there <b>any</b>…?</td><td>There isn’t <b>any</b> bread. Is there <b>any</b>…?</td></tr>
<tr><td>Hỏi số lượng</td><td>How <b>many</b> eggs?</td><td>How <b>much</b> milk?</td></tr></table>
<p>✦ Lời mời / xin: Would you like <b>some</b>…? · Can I have <b>some</b>…? · ✦ <b>lots of</b> dùng cho cả hai.</p>`,
gm:`<table><tr><th>Gần</th><th>Xa</th><th>Sở hữu</th><th>Từ để hỏi</th></tr>
<tr><td><b>this</b> (1) · <b>these</b> (nhiều)</td><td><b>that</b> (1) · <b>those</b> (nhiều)</td><td>my · your · his · her · its · our · their · Tom<b>’s</b></td><td>What · Where · Who · How old · How many · What colour · Whose</td></tr></table>
<p>✦ Số nhiều: thêm -s (cats) · -es (boxes, watches, tomatoes) · -y → -ies (babies) · đặc biệt: children, mice, feet, men, women, fish<br>✦ Mệnh lệnh: <b>Close</b> the door. · Let’s <b>play</b>! · can + V nguyên mẫu</p>`,
pc:`<table><tr><th>Đang làm gì</th><th>Có thể</th><th>Có</th></tr>
<tr><td>I <b>am</b> / He <b>is</b> / They <b>are</b> + V-<b>ing</b><br>What <b>is</b> she do<b>ing</b>?</td><td>I <b>can</b> swim. / It <b>can’t</b> walk.<br><b>Can</b> you…? – Yes, I can.</td><td>I / You / They <b>have got</b><br>He / She / It <b>has got</b></td></tr></table>
<p>✦ in · on · under · next to · in front of · behind · between … and …<br>✦ Would you like some grapes? – Yes, <b>please</b>. / No, <b>thank you</b>. · ✦ <b>Whose</b> bag is this? – It’s Sam’s.</p>`
};
return {TOP,VOCAB,SEC,TR,COL,STORY,KITE,SCENE,NOTES};
})();
