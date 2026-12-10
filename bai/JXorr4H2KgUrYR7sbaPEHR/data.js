/* ===== DỮ LIỆU: Ngữ pháp Starters 2 · Động từ & câu hỏi ===== */
window.SDATA=(()=>{
const LESSON={key:'pu-starters-gram2-v1',min:40};
const TOP=[['act','🏃 Actions'],['spo','⚽ Sports & music'],['food','🍰 Food & drink'],['say','💬 Everyday words']];
/* [word, pos, IPA UK, nghĩa, hình, chủ đề] */
const VOCAB=[
['swim','v','/swɪm/','bơi','🏊','act'],['run','v','/rʌn/','chạy','🏃','act'],['jump','v','/dʒʌmp/','nhảy (bật lên)','🤸','act'],['walk','v','/wɔːk/','đi bộ','🚶','act'],
['sing','v','/sɪŋ/','hát','🎤','act'],['dance','v','/dɑːns/','nhảy múa','💃','act'],['draw','v','/drɔː/','vẽ (bằng bút)','🖍️','act'],['paint','v','/peɪnt/','tô màu, vẽ màu','🎨','act'],
['read','v','/riːd/','đọc','📖','act'],['write','v','/raɪt/','viết','✍️','act'],['eat','v','/iːt/','ăn','😋','act'],['drink','v','/drɪŋk/','uống','🥤','act'],
['sleep','v','/sliːp/','ngủ','😴','act'],['ride','v','/raɪd/','đạp (xe), cưỡi (ngựa)','🚴','act'],['fly','v','/flaɪ/','bay; thả (diều)','🪁','act'],['kick','v','/kɪk/','đá','🥅','act'],
['throw','v','/θrəʊ/','ném','🤾','act'],['catch','v','/kætʃ/','bắt (bóng)','🧤','act'],['fish','v','/fɪʃ/','câu cá','🎣','act'],['listen','v','/ˈlɪsn/','nghe','🎧','act'],
['watch','v','/wɒtʃ/','xem','📺','act'],['sit','v','/sɪt/','ngồi','🪑','act'],['stand','v','/stænd/','đứng','🧍','act'],['open','v','/ˈəʊpən/','mở','📂','act'],
['close','v','/kləʊz/','đóng','🚪','act'],['smile','v','/smaɪl/','mỉm cười','😊','act'],['laugh','v','/lɑːf/','cười lớn','😂','act'],['take a photo','v','/teɪk ə ˈfəʊtəʊ/','chụp ảnh','📷','act'],
['football','n','/ˈfʊtbɔːl/','bóng đá','⚽','spo'],['basketball','n','/ˈbɑːskɪtbɔːl/','bóng rổ','🏀','spo'],['tennis','n','/ˈtenɪs/','quần vợt','🎾','spo'],['badminton','n','/ˈbædmɪntən/','cầu lông','🏸','spo'],
['table tennis','n','/ˈteɪbl ˌtenɪs/','bóng bàn','🏓','spo'],['baseball','n','/ˈbeɪsbɔːl/','bóng chày','⚾','spo'],['hockey','n','/ˈhɒki/','khúc côn cầu','🏑','spo'],['guitar','n','/ɡɪˈtɑː/','đàn ghi-ta','🎸','spo'],
['piano','n','/piˈænəʊ/','đàn pi-a-nô','🎹','spo'],['music','n','/ˈmjuːzɪk/','âm nhạc','🎵','spo'],['song','n','/sɒŋ/','bài hát','🎶','spo'],['game','n','/ɡeɪm/','trò chơi','🎲','spo'],
['story','n','/ˈstɔːri/','câu chuyện','📚','spo'],['picture','n','/ˈpɪktʃə/','bức tranh','🖼️','spo'],['beach','n','/biːtʃ/','bãi biển','🏖️','spo'],['park','n','/pɑːk/','công viên','🏞️','spo'],
['juice','n','/dʒuːs/','nước ép','🧃','food'],['milk','n','/mɪlk/','sữa','🥛','food'],['water','n','/ˈwɔːtə/','nước','💧','food'],['lemonade','n','/ˌleməˈneɪd/','nước chanh','🍋','food'],
['cake','n','/keɪk/','bánh ngọt','🍰','food'],['ice cream','n','/ˌaɪs ˈkriːm/','kem','🍦','food'],['chocolate','n','/ˈtʃɒklət/','sô-cô-la','🍫','food'],['burger','n','/ˈbɜːɡə/','bánh mì kẹp thịt','🍔','food'],
['chips','n','/tʃɪps/','khoai tây chiên','🍟','food'],['sausage','n','/ˈsɒsɪdʒ/','xúc xích','🌭','food'],['rice','n','/raɪs/','cơm, gạo','🍚','food'],['bread','n','/bred/','bánh mì','🍞','food'],
['banana','n','/bəˈnɑːnə/','quả chuối','🍌','food'],['grapes','n','/ɡreɪps/','quả nho','🍇','food'],['carrot','n','/ˈkærət/','cà rốt','🥕','food'],['pear','n','/peə/','quả lê','🍐','food'],
['chicken','n','/ˈtʃɪkɪn/','thịt gà','🍗','food'],['pineapple','n','/ˈpaɪnæpl/','quả dứa','🍍','food'],['watermelon','n','/ˈwɔːtəmelən/','dưa hấu','🍉','food'],['breakfast','n','/ˈbrekfəst/','bữa sáng','🍳','food'],
['hello','excl','/həˈləʊ/','xin chào','👋','say'],['goodbye','excl','/ɡʊdˈbaɪ/','tạm biệt','🙋','say'],['please','adv','/pliːz/','làm ơn, vui lòng','🙏','say'],['thank you','excl','/ˈθæŋk juː/','cảm ơn','💐','say'],
['sorry','adj','/ˈsɒri/','xin lỗi','😔','say'],['well done','excl','/ˌwel ˈdʌn/','giỏi lắm','👏','say'],['birthday','n','/ˈbɜːθdeɪ/','sinh nhật','🎂','say'],['now','adv','/naʊ/','bây giờ','⏰','say']
];

const P=(...a)=>a; // tiện ghi hình
/* ===== CÁC PHẦN BÀI ===== */
const SEC=[];
SEC.push({id:'voc',t:'Vocab có hình',ic:'📚',lead:'Nhìn hình – nghe – đọc to. Bấm 🔊 từng từ hoặc 📻 Radio để nghe cả chủ đề. Động từ trong bài dùng cho thì hiện tại, can, like + V-ing…',qs:[
{t:'mc',pic:'🏊',q:'What is he doing? He is ____.',o:['running','swimming','jumping','walking'],m:['chạy','bơi','nhảy','đi bộ'],a:1,x:'swim → swimming = đang bơi.'},
{t:'mc',pic:'🎣',q:'What is he doing? He is ____.',o:['fishing','singing','sleeping','eating'],m:['câu cá','hát','ngủ','ăn'],a:0,x:'fishing = câu cá.'},
{t:'mc',pic:'🧤',q:'Which word? I can ____ the ball.',o:['kick','catch','throw','open'],m:['đá','bắt','ném','mở'],a:1,x:'catch = bắt (bóng).'},
{t:'mc',pic:'🏓',q:'What sport is this?',o:['tennis','badminton','table tennis','hockey'],m:['quần vợt','cầu lông','bóng bàn','khúc côn cầu'],a:2,x:'table tennis = bóng bàn.'},
{t:'mc',pic:'🧃',q:'What would you like? – Some ____, please.',o:['juice','rice','bread','chips'],m:['nước ép','cơm','bánh mì','khoai chiên'],a:0,x:'juice = nước ép.'},
{t:'mc',pic:'🍋',q:'A drink made with lemons is ____.',o:['milk','water','lemonade','juice'],m:['sữa','nước','nước chanh','nước ép'],a:2,x:'lemonade = nước chanh.'},
{t:'mc',pic:'🎹',q:'She can play the ____.',o:['guitar','piano','song','music'],m:['ghi-ta','pi-a-nô','bài hát','âm nhạc'],a:1,x:'play the piano = chơi đàn pi-a-nô.'},
{t:'mc',pic:'😂',q:'They are ____.',o:['smiling','crying','laughing','sleeping'],m:['mỉm cười','khóc','cười lớn','ngủ'],a:2,x:'laugh = cười lớn.'},
{t:'mc',pic:'👏',q:'Your picture is beautiful. ____!',o:['Sorry','Goodbye','Well done','Please'],m:['xin lỗi','tạm biệt','giỏi lắm','làm ơn'],a:2,x:'Well done! = Giỏi lắm!'},
{t:'mc',pic:'🚴',q:'What is she doing? She is ____ a bike.',o:['riding','driving','flying','walking'],m:['đạp (xe)','lái (ô tô)','bay','đi bộ'],a:0,x:'ride a bike → riding a bike.'}
]});

const SP=[['swim','🏊'],['dance','💃'],['sing','🎤'],['read','📖'],['write','✍️'],['paint','🎨'],['sleep','😴'],['jump','🤸'],
['catch','🧤'],['throw','🤾'],['tennis','🎾'],['guitar','🎸'],['piano','🎹'],['juice','🧃'],['chocolate','🍫'],['birthday','🎂']];
SEC.push({id:'spl',t:'Look & write',ic:'✏️',lead:'Nhìn hình và các chữ cái bị xáo trộn, gõ lại từ cho đúng chính tả. Từ nào sai sẽ tự vào phần “Sửa lỗi ×12”.',
 qs:SP.map(([w,p])=>({t:'spell',w,pic:p,q:'Look at the picture and the letters. Write the word.',x:`<b>${w}</b> – đánh vần: ${w.toUpperCase().split('').join(' – ')}`}))});

/* PRESENT SIMPLE */
SEC.push({id:'ps',t:'Hiện tại đơn',ic:'🔁',lead:'Thói quen, việc làm hằng ngày, sở thích, sự thật. He / She / It: động từ thêm -s / -es.',note:'ps',qs:[
{h:'A. Chọn dạng đúng của động từ',t:'mc',pic:'🍌',q:'My sister ____ bananas.',o:['like','likes','liking','is like'],m:['(I/you/we/they)','(he/she/it)','V-ing','sai'],a:1,x:'My sister = she → like<b>s</b>.'},
{t:'mc',pic:'🥛',q:'I ____ milk every morning.',o:['drink','drinks','drinking','am drink'],m:['','','',''],a:0,x:'I → <b>drink</b> (giữ nguyên).'},
{t:'mc',pic:'📺',q:'Tom ____ TV after dinner.',o:['watch','watchs','watches','watching'],m:['','sai chính tả','','' ],a:2,x:'-ch → thêm <b>-es</b>: watches.'},
{t:'mc',pic:'🐈🐟',q:'Our cat ____ fish.',o:['eat','eats','eates','eating'],m:['','','',''],a:1,x:'Our cat = it → <b>eats</b>.'},
{t:'mc',pic:'🚌',q:'We ____ to school by bus.',o:['go','goes','going','gos'],m:['','','',''],a:0,x:'We → <b>go</b>.'},
{t:'mc',pic:'⚽',q:'My dad ____ football on Sunday.',o:['play','plaies','plays','playing'],m:['','sai chính tả','',''],a:2,x:'Nguyên âm + y → chỉ thêm s: <b>plays</b>.'},
{t:'mc',pic:'🪁',q:'Ben ____ his kite in the park.',o:['flys','flies','fly','flyes'],m:['sai','đúng','',''],a:1,x:'Phụ âm + y → <b>-ies</b>: flies.'},
{t:'mc',pic:'🍰',q:'My grandma ____ cakes on Saturday.',o:['make','makes','making','is make'],m:['','','',''],a:1,x:'grandma = she → <b>makes</b>.'},
{t:'mc',pic:'🐦🐦',q:'Birds ____.',o:['fly','flies','flys','flying'],m:['','','',''],a:0,x:'Birds (nhiều) → <b>fly</b>.'},
{t:'mc',q:'Anna ____ a big family.',o:['have','has','haves','having'],m:['','','',''],a:1,x:'have → <b>has</b> (he/she/it).'},
{h:'B. Phủ định: don’t / doesn’t + V',t:'mc',q:'I ____ like onions.',o:['don’t','doesn’t','not','isn’t'],m:['(I/you/we/they)','(he/she/it)','',''],a:0,x:'I → <b>don’t</b> like.'},
{t:'mc',q:'My brother ____ eat fish.',o:['don’t','doesn’t','isn’t','not'],m:['','','',''],a:1,x:'He → <b>doesn’t</b> eat.'},
{t:'mc',q:'She doesn’t ____ the guitar.',o:['plays','play','playing','to play'],m:['','V nguyên mẫu','',''],a:1,x:'Sau doesn’t: động từ <b>nguyên mẫu</b> (không -s).'},
{t:'mc',q:'They ____ watch TV in the morning.',o:['doesn’t','don’t','aren’t','isn’t'],m:['','','',''],a:1,x:'They → <b>don’t</b>.'},
{h:'C. Câu hỏi: Do / Does…?',t:'mc',q:'____ you like apples? – Yes, I do.',o:['Do','Does','Are','Is'],m:['','','',''],a:0,x:'you → <b>Do</b>.'},
{t:'mc',q:'____ Lucy play tennis? – No, she doesn’t.',o:['Do','Does','Is','Has'],m:['','','',''],a:1,x:'Lucy = she → <b>Does</b>.'},
{t:'mc',q:'Does your dog like swimming? – Yes, it ____.',o:['do','does','is','likes'],m:['','','',''],a:1,x:'Yes, it <b>does</b>.'},
{t:'mc',q:'What ____ your mum drink in the morning?',o:['do','does','is','are'],m:['','','',''],a:1,x:'your mum = she → What <b>does</b>…?'},
{t:'mc',q:'Where ____ they live? – In a big house.',o:['do','does','are','is'],m:['','','',''],a:0,x:'they → Where <b>do</b>…?'},
{h:'D. Viết dạng đúng của động từ trong ngoặc',t:'txt',q:'He (go) ____ to the park every day.',a:['goes'],x:'go → <b>goes</b>.'},
{t:'txt',q:'My cat (sleep) ____ on my bed.',a:['sleeps'],x:'<b>sleeps</b>.'},
{t:'txt',q:'Sam (not like) ____ chips.',a:["doesn't like",'does not like'],x:'<b>doesn’t like</b>.'},
{t:'txt',q:'We (not have) ____ breakfast at school.',a:["don't have",'do not have'],x:'<b>don’t have</b>.'},
{t:'txt',q:'____ (your brother / swim) every day?',a:['does your brother swim'],x:'<b>Does your brother swim</b> every day?'}
]});

/* PRESENT CONTINUOUS */
SEC.push({id:'pc',t:'Hiện tại tiếp diễn',ic:'🏃',lead:'Việc ĐANG xảy ra ngay lúc nói (now, Look!, Listen!). am / is / are + V-ing.',note:'pc',qs:[
{h:'A. Look and choose · Nhìn hình chọn câu đúng',t:'mc',pic:'🏊‍♀️',q:'Look! She ____.',o:['is swimming','swims','is swim','are swimming'],m:['đang bơi','bơi (thói quen)','sai','sai (she)'],a:0,x:'Look! → đang xảy ra: she <b>is swimming</b>.'},
{t:'mc',pic:'🚴‍♂️',q:'He ____ a bike.',o:['riding','is riding','are riding','rides now'],m:['thiếu is','đang đạp xe','sai (he)','sai'],a:1,x:'He <b>is riding</b> a bike.'},
{t:'mc',pic:'🧒🧒⚽',q:'The children ____ football now.',o:['is playing','plays','are playing','play now'],m:['sai (children)','sai','đang chơi','sai'],a:2,x:'children (nhiều) + now → <b>are playing</b>.'},
{t:'mc',pic:'😴',q:'Shh! The baby ____.',o:['sleeps','is sleeping','sleeping','are sleep'],m:['','đang ngủ','thiếu is',''],a:1,x:'Shh! (đang xảy ra) → <b>is sleeping</b>.'},
{t:'mc',pic:'🎤',q:'Listen! I ____ a song.',o:['am singing','is singing','sing','singing'],m:['đang hát (I)','sai (I)','',''],a:0,x:'I → <b>am</b> singing.'},
{t:'mc',pic:'🎨',q:'We ____ a picture.',o:['is painting','are painting','am painting','painting'],m:['','đang vẽ (we)','',''],a:1,x:'We → <b>are</b> painting.'},
{t:'mc',pic:'💃',q:'My sister ____.',o:['is dancing','is danceing','dancing','are dancing'],m:['đúng','sai chính tả','thiếu is','sai'],a:0,x:'dance → bỏ e: <b>dancing</b>.'},
{t:'mc',pic:'🐕🏃',q:'The dog ____ in the garden.',o:['is runing','is running','are running','runs now'],m:['sai chính tả','đúng','',''],a:1,x:'run → nhân đôi n: <b>running</b>.'},
{h:'B. Viết dạng -ing',t:'txt',pic:'🏊',q:'swim → ____',a:['swimming'],x:'Nhân đôi m: <b>swimming</b>.'},
{t:'txt',pic:'✍️',q:'write → ____',a:['writing'],x:'Bỏ e: <b>writing</b>.'},
{t:'txt',pic:'🪑',q:'sit → ____',a:['sitting'],x:'Nhân đôi t: <b>sitting</b>.'},
{t:'txt',pic:'📖',q:'read → ____',a:['reading'],x:'Thêm -ing: <b>reading</b>.'},
{t:'txt',pic:'🚴',q:'ride → ____',a:['riding'],x:'Bỏ e: <b>riding</b>.'},
{t:'txt',pic:'🪁',q:'fly → ____',a:['flying'],x:'Giữ y: <b>flying</b>.'},
{h:'C. Phủ định và câu hỏi',t:'mc',pic:'📖',q:'Is she sleeping? – No, she ____. She’s reading.',o:['isn’t','aren’t','doesn’t','not'],m:['','','',''],a:0,x:'No, she <b>isn’t</b>.'},
{t:'mc',q:'What ____ they doing? – They’re eating.',o:['is','are','do','does'],m:['','','',''],a:1,x:'they → What <b>are</b> they doing?'},
{t:'mc',q:'____ you listening to me? – Yes, I am.',o:['Is','Are','Do','Am'],m:['','','',''],a:1,x:'you → <b>Are</b> you…?'},
{t:'mc',pic:'🏃',q:'He ____ walking. He’s running!',o:['isn’t','aren’t','doesn’t','not'],m:['','','',''],a:0,x:'He <b>isn’t</b> walking.'},
{t:'txt',q:'What is Dad doing? (cook / dinner) → He ____ dinner.',a:["'s cooking",'is cooking',"’s cooking"],x:'He <b>is cooking</b> dinner.'},
{t:'txt',q:'(you / draw / a cat?) → ____ ?',a:['are you drawing a cat'],x:'<b>Are you drawing a cat?</b>'}
]});

/* SIMPLE vs CONTINUOUS */
SEC.push({id:'vs',t:'Hiện tại đơn hay tiếp diễn?',ic:'⚖️',lead:'Mỗi ngày / thường xuyên → hiện tại đơn. Ngay bây giờ (now, Look!, Listen!) → hiện tại tiếp diễn.',note:'vs',qs:[
{t:'mc',q:'I ____ football every Saturday.',o:['play','am playing'],a:0,x:'every Saturday (thói quen) → <b>play</b>.'},
{t:'mc',q:'Look! The boys ____ football.',o:['play','are playing'],a:1,x:'Look! → <b>are playing</b>.'},
{t:'mc',q:'My mum ____ milk every morning.',o:['drinks','is drinking'],a:0,x:'every morning → <b>drinks</b>.'},
{t:'mc',q:'Shh! Grandpa ____ now.',o:['sleeps','is sleeping'],a:1,x:'now → <b>is sleeping</b>.'},
{t:'mc',q:'Ducks ____ in water.',o:['swim','are swimming'],a:0,x:'Sự thật chung → <b>swim</b>.'},
{t:'mc',q:'Listen! Anna ____ the piano.',o:['plays','is playing'],a:1,x:'Listen! → <b>is playing</b>.'},
{t:'mc',q:'We ____ English at school.',o:['learn','are learning'],a:0,x:'Việc thường xuyên → <b>learn</b>.'},
{t:'mc',q:'What ____ you doing now? – I’m reading.',o:['do','are'],a:1,x:'doing now → <b>are</b>.'},
{t:'mc',q:'What ____ you do after school? – I play tennis.',o:['do','are'],a:0,x:'Thói quen → What <b>do</b> you do…?'},
{t:'mc',q:'Ben ____ his bike to school every day.',o:['rides','is riding'],a:0,x:'every day → <b>rides</b>.'},
{t:'mc',pic:'🍦',q:'Look at Kim! She ____ an ice cream.',o:['eats','is eating'],a:1,x:'Look at Kim! → <b>is eating</b>.'},
{t:'mc',q:'Cats ____ fish.',o:['like','are liking'],a:0,x:'like (thích) dùng thì đơn → <b>like</b>.'},
{h:'Viết dạng đúng của động từ',t:'txt',q:'Look! The cat (climb) ____ the tree.',a:['is climbing',"'s climbing"],x:'Look! → <b>is climbing</b>.'},
{t:'txt',q:'My brother (watch) ____ TV every evening.',a:['watches'],x:'every evening → <b>watches</b>.'},
{t:'txt',q:'Listen! The birds (sing) ____.',a:['are singing'],x:'Listen! → <b>are singing</b>.'},
{t:'txt',q:'I (go) ____ to bed at nine o’clock.',a:['go'],x:'Thói quen → <b>go</b>.'}
]});

/* CAN */
SEC.push({id:'can',t:'can / can’t',ic:'💪',lead:'Nói về KHẢ NĂNG (làm được / không làm được) và XIN PHÉP, NHỜ VẢ lịch sự.',note:'can',qs:[
{h:'A. Look and choose · can or can’t?',t:'mc',pic:'🐟',q:'A fish ____ swim.',o:['can','can’t'],a:0,x:'Cá bơi được → <b>can</b>.'},
{t:'mc',pic:'🐟',q:'A fish ____ walk.',o:['can','can’t'],a:1,x:'Cá không đi bộ được → <b>can’t</b>.'},
{t:'mc',pic:'🐦',q:'A bird ____ fly.',o:['can','can’t'],a:0,x:'<b>can</b> fly.'},
{t:'mc',pic:'🐘',q:'An elephant ____ fly.',o:['can','can’t'],a:1,x:'<b>can’t</b> fly.'},
{t:'mc',pic:'🐒',q:'A monkey ____ climb trees.',o:['can','can’t'],a:0,x:'<b>can</b> climb.'},
{t:'mc',pic:'🐍',q:'A snake ____ run.',o:['can','can’t'],a:1,x:'Rắn không có chân → <b>can’t</b> run.'},
{t:'mc',pic:'👶',q:'A baby ____ ride a bike.',o:['can','can’t'],a:1,x:'<b>can’t</b>.'},
{h:'B. Câu nào đúng? (can + V nguyên mẫu)',t:'mc',q:'Choose the correct sentence.',o:['She can swims.','She can swim.','She cans swim.','She can to swim.'],m:['sai: không thêm s','đúng','sai','sai: không có to'],a:1,x:'can + <b>V nguyên mẫu</b>, không thêm s, không có to.'},
{t:'mc',q:'Choose the correct sentence.',o:['Can you play the guitar?','Do you can play the guitar?','You can play the guitar?','Can you playing the guitar?'],m:['đúng','sai','thiếu đảo can','sai'],a:0,x:'Câu hỏi: <b>Can</b> + chủ ngữ + V?'},
{t:'mc',q:'Choose the correct sentence.',o:['He don’t can sing.','He can’t sings.','He can’t sing.','He not can sing.'],m:['sai','sai','đúng','sai'],a:2,x:'Phủ định: <b>can’t</b> + V nguyên mẫu.'},
{h:'C. Hỏi và trả lời',t:'mc',q:'Can your sister swim? – Yes, she ____.',o:['can','can’t','does','is'],m:['','','',''],a:0,x:'Yes, she <b>can</b>.'},
{t:'mc',q:'Can you draw a horse? – No, I ____.',o:['can','can’t','don’t','am not'],m:['','','',''],a:1,x:'No, I <b>can’t</b>.'},
{t:'mc',q:'____ they play table tennis? – Yes, they can.',o:['Do','Can','Are','Does'],m:['','','',''],a:1,x:'<b>Can</b> they…?'},
{h:'D. Xin phép và nhờ vả lịch sự',t:'mc',pic:'🍎',q:'You want an apple. You say: “____ have an apple, please?”',o:['Can I','Can you','I can','Do I'],m:['tớ có thể…? (xin phép)','bạn có thể…? (nhờ)','',''],a:0,x:'Xin phép → <b>Can I</b> have…?'},
{t:'mc',pic:'🚪',q:'It’s hot. You ask your friend: “____ open the window, please?”',o:['Can I','Can you','You can','Are you'],m:['','bạn có thể…? (nhờ)','',''],a:1,x:'Nhờ người khác → <b>Can you</b> open…?'},
{t:'mc',q:'Can I sit here? – Yes, ____!',o:['of course','I can','you can’t','sorry'],m:['tất nhiên rồi','','',''],a:0,x:'Yes, <b>of course</b>!'},
{h:'E. Viết can / can’t + động từ',t:'txt',mini:[['🐸',30,55,1.2],['🤸',66,52,.8],['svg:tick',88,28,.45]],q:'Frogs ____ (jump).',a:['can jump'],x:'Frogs <b>can jump</b>.'},
{t:'txt',mini:[['🐈',30,55,1.2],['🎤',66,52,.7],['svg:cross',88,28,.45]],q:'Cats ____ (sing).',a:["can't sing",'cannot sing','can not sing'],x:'Cats <b>can’t sing</b>.'}
]});

/* QUESTION WORDS */
SEC.push({id:'qw',t:'Từ để hỏi',ic:'❓',lead:'Nhìn câu trả lời để chọn từ để hỏi: hỏi vật, người, nơi chốn, số lượng, tuổi, màu sắc, của ai…',note:'qw',qs:[
{h:'A. Chọn từ để hỏi',t:'mc',q:'____ is your name? – My name’s Alex.',o:['What','Who','Where','How'],m:['cái gì','ai','ở đâu','thế nào'],a:0,x:'Hỏi tên → <b>What</b>.'},
{t:'mc',q:'____ is that man? – He’s my dad.',o:['What','Who','Where','Whose'],m:['cái gì','ai','ở đâu','của ai'],a:1,x:'Hỏi người → <b>Who</b>.'},
{t:'mc',q:'____ is my bag? – It’s under the table.',o:['What','Who','Where','How'],m:['','','ở đâu',''],a:2,x:'Hỏi vị trí → <b>Where</b>.'},
{t:'mc',q:'____ are you? – I’m seven.',o:['How many','How old','What','How'],m:['bao nhiêu (số lượng)','bao nhiêu tuổi','',''],a:1,x:'Hỏi tuổi → <b>How old</b>.'},
{t:'mc',q:'____ cats have you got? – Two.',o:['How old','How many','What colour','Which'],m:['','bao nhiêu','màu gì','cái nào'],a:1,x:'Hỏi số lượng (đếm được) → <b>How many</b>.'},
{t:'mc',q:'____ is your kite? – It’s red and yellow.',o:['What colour','Where','Who','How old'],m:['màu gì','','',''],a:0,x:'Hỏi màu → <b>What colour</b>.'},
{t:'mc',q:'____ ruler is this? – It’s Ben’s.',o:['Who','Whose','What','Which'],m:['ai','của ai','',''],a:1,x:'Hỏi “của ai” → <b>Whose</b>.'},
{t:'mc',q:'____ are you? – I’m fine, thank you.',o:['How','Who','What','How old'],m:['thế nào (sức khoẻ)','','',''],a:0,x:'Hỏi thăm sức khoẻ → <b>How</b> are you?'},
{t:'mc',q:'____ do you live? – In Ho Chi Minh City.',o:['What','Where','Who','How'],m:['','ở đâu','',''],a:1,x:'<b>Where</b> do you live?'},
{t:'mc',q:'____ one is your book, the red one or the blue one? – The blue one.',o:['What','Which','Who','Whose'],m:['','cái nào (trong số đã cho)','',''],a:1,x:'Chọn giữa các vật → <b>Which</b>.'},
{t:'mc',q:'____ is she doing? – She’s reading.',o:['What','Who','Where','How'],m:['','','',''],a:0,x:'<b>What</b> is she doing?'},
{t:'mc',q:'____ is your teacher? – Mrs Lan.',o:['What','Who','Whose','Which'],m:['','','',''],a:1,x:'Hỏi người → <b>Who</b>.'},
{t:'mc',q:'____ do you spell “tiger”? – T-I-G-E-R.',o:['What','How','Who','Where'],m:['','','',''],a:1,x:'<b>How</b> do you spell…?'},
{t:'mc',q:'____ do you like? – I like ice cream.',o:['What','Who','Where','How many'],m:['','','',''],a:0,x:'<b>What</b> do you like?'},
{h:'B. Nối câu hỏi với câu trả lời',t:'mt',q:'Match the questions and the answers.',it:[['How old is your brother?','He’s ten.'],['Where is the cat?','It’s on the sofa.'],['What colour is your bike?','It’s blue.'],['How many books are there?','There are six.'],['Who is she?','She’s my sister.'],['Whose shoes are these?','They’re Sam’s.']],x:'Nhìn từ để hỏi: How old → tuổi · Where → nơi · What colour → màu · How many → số · Who → người · Whose → của ai.'},
{h:'C. Viết từ để hỏi',t:'txt',q:'____ is your birthday cake? – It’s on the table.',a:['where'],x:'<b>Where</b>.'},
{t:'txt',q:'____ apples do you want? – Three, please.',a:['how many'],x:'<b>How many</b>.'},
{t:'txt',q:'____ is the elephant? – It’s grey.',a:['what colour','what color'],x:'<b>What colour</b>.'},
{t:'txt',q:'____ is your grandma? – She’s seventy.',a:['how old'],x:'<b>How old</b>.'}
]});

/* IMPERATIVES & LET'S */
SEC.push({id:'imp',t:'Câu mệnh lệnh · Let’s',ic:'📣',lead:'Ra lệnh, hướng dẫn: V nguyên mẫu đứng đầu câu (Don’t + V để cấm). Rủ rê: Let’s + V.',note:'imp',qs:[
{h:'A. Chọn câu mệnh lệnh đúng',t:'mc',pic:'🚪',q:'It’s cold. ____ the door, please.',o:['Close','Closes','Closing','To close'],m:['đóng','','',''],a:0,x:'Mệnh lệnh: <b>V nguyên mẫu</b> đầu câu → Close.'},
{t:'mc',pic:'📖',q:'____ your books at page ten.',o:['Opens','Open','Opening','You open'],m:['','mở','',''],a:1,x:'<b>Open</b> your books.'},
{t:'mc',pic:'🏃',q:'____ in the classroom! It’s dangerous.',o:['Run','Don’t run','Not run','No running please run'],m:['chạy','đừng chạy','sai','sai'],a:1,x:'Cấm → <b>Don’t</b> + V: Don’t run!'},
{t:'mc',pic:'🪑',q:'Sit ____, please.',o:['up','down','in','on'],m:['','xuống','',''],a:1,x:'<b>Sit down</b>, please. / Stand up.'},
{t:'mc',q:'Don’t ____ the cake! It’s for the party.',o:['eat','eats','eating','to eat'],m:['','','',''],a:0,x:'Don’t + <b>V nguyên mẫu</b>.'},
{t:'mc',pic:'🖍️',q:'____ the tree green.',o:['Colours','Colour','Colouring','Is colour'],m:['','tô màu','',''],a:1,x:'<b>Colour</b> the tree green.'},
{t:'mc',q:'____ to me, please. (nghe cô nói)',o:['Listen','Listens','Listening','Hear to'],m:['lắng nghe','','',''],a:0,x:'<b>Listen</b> to me.'},
{t:'mc',pic:'👶',q:'Please ____ talk! The baby is sleeping.',o:['do','don’t','not','aren’t'],m:['','đừng','',''],a:1,x:'Please <b>don’t</b> talk!'},
{h:'B. Let’s + V nguyên mẫu',t:'mc',pic:'⚽',q:'Let’s ____ football!',o:['play','plays','playing','to play'],m:['','','',''],a:0,x:'Let’s + <b>V nguyên mẫu</b>.'},
{t:'mc',q:'It’s sunny. Let’s ____ to the beach!',o:['going','go','goes','to go'],m:['','','',''],a:1,x:'Let’s <b>go</b>.'},
{t:'mc',q:'Let’s sing a song! – ____',o:['Yes, let’s!','Yes, I am.','No, it isn’t.','Yes, I let.'],m:['ừ, cùng làm nào!','','',''],a:0,x:'Đồng ý: <b>Yes, let’s!</b> / Great idea!'},
{t:'txt',pic:'🎨',q:'(paint / a picture) → Let’s ____ .',a:['paint a picture'],x:'Let’s <b>paint a picture</b>.'},
{t:'txt',pic:'🪁',q:'(fly / our kites) → Let’s ____ .',a:['fly our kites'],x:'Let’s <b>fly our kites</b>.'},
{h:'C. Nối hình với lời nhắc',t:'mt',lp:1,q:'Match the pictures and the sentences.',it:[['🤫','Don’t talk, please.'],['✍️','Write your name.'],['👂','Listen and point.'],['🧍','Stand up, please.'],['🎨','Let’s paint!']],x:'🤫 Don’t talk · ✍️ Write your name · 👂 Listen and point · 🧍 Stand up · 🎨 Let’s paint!'}
]});

/* LIKE + V-ING */
SEC.push({id:'lk',t:'like / love + V-ing',ic:'❤️',lead:'Nói về sở thích: like / love / don’t like + V-ing (hoặc + danh từ).',note:'lk',qs:[
{h:'A. Chọn dạng đúng',t:'mc',pic:'🏊',q:'I like ____.',o:['swim','swimming','swims','to swimming'],m:['','bơi (V-ing)','',''],a:1,x:'like + <b>V-ing</b>: swimming.'},
{t:'mc',pic:'📚',q:'My sister loves ____ stories.',o:['read','reads','reading','is reading'],m:['','','',''],a:2,x:'love + <b>reading</b>.'},
{t:'mc',pic:'💃',q:'Tom doesn’t like ____.',o:['dancing','danceing','dance','dances'],m:['','sai chính tả','',''],a:0,x:'dance → bỏ e → <b>dancing</b>.'},
{t:'mc',pic:'🚴',q:'We love ____ our bikes in the park.',o:['ride','rideing','riding','rides'],m:['','','',''],a:2,x:'<b>riding</b>.'},
{t:'mc',pic:'🏃',q:'Do you like ____?',o:['run','runing','running','runs'],m:['','','',''],a:2,x:'run → <b>running</b>.'},
{t:'mc',q:'My dad ____ fishing.',o:['like','likes','liking','is like'],m:['','','',''],a:1,x:'My dad = he → <b>likes</b> fishing.'},
{t:'mc',q:'What do you like ____? – I like painting.',o:['do','doing','does','to doing'],m:['','','',''],a:1,x:'What do you like <b>doing</b>?'},
{t:'mc',q:'Does Kim like playing tennis? – No, she ____.',o:['don’t','isn’t','doesn’t','likes'],m:['','','',''],a:2,x:'No, she <b>doesn’t</b>.'},
{h:'B. Look and write · like / love / don’t like + V-ing',t:'txt',mini:[['👧',28,55,1.3],['🎤',62,52,.6],['❤️',86,28,.45]],q:'Anna loves ____ .',a:['singing'],x:'Anna loves <b>singing</b>.'},
{t:'txt',mini:[['👦',28,55,1.3],['🎣',62,52,.6],['👍',86,28,.45]],q:'Ben likes ____ .',a:['fishing'],x:'Ben likes <b>fishing</b>.'},
{t:'txt',mini:[['🧒',28,55,1.3],['😴',62,52,.6],['👎',86,28,.45]],q:'I don’t like ____ in the afternoon.',a:['sleeping'],x:'I don’t like <b>sleeping</b>…'},
{t:'txt',mini:[['🧑‍🤝‍🧑',28,55,1.3],['📷',62,52,.6],['❤️',86,28,.45]],q:'We love ____ photos.',a:['taking'],x:'take → <b>taking</b> photos.'},
{t:'txt',mini:[['👵',28,55,1.3],['🍰',62,52,.6],['👍',86,28,.45]],q:'My grandma likes ____ cakes.',a:['making'],x:'make → <b>making</b> cakes.'},
{h:'C. Sắp xếp câu',t:'txt',q:'(likes / he / football / playing) → ____ .',a:['he likes playing football'],x:'<b>He likes playing football.</b>'},
{t:'txt',q:'(you / do / drawing / like) → ____ ?',a:['do you like drawing'],x:'<b>Do you like drawing?</b>'},
{t:'txt',q:'(doesn’t / swimming / she / like) → ____ .',a:["she doesn't like swimming"],x:'<b>She doesn’t like swimming.</b>'}
]});

/* WOULD LIKE */
SEC.push({id:'wl',t:'would like',ic:'🍰',lead:'Muốn (lịch sự): I’d like + danh từ / I’d like to + V. Mời: Would you like…? – Yes, please. / No, thank you.',note:'wl',qs:[
{h:'A. Chọn đáp án đúng',t:'mc',pic:'🍦',q:'I’d like ____ ice cream, please.',o:['a','an','some','two'],m:['','một (nguyên âm)','',''],a:1,x:'I’d like <b>an</b> ice cream.'},
{t:'mc',pic:'🧃',q:'Would you like ____ juice?',o:['a','an','some','many'],m:['','','một ít',''],a:2,x:'juice không đếm được → <b>some</b> juice.'},
{t:'mc',pic:'🏖️',q:'I’d like ____ to the beach.',o:['go','going','to go','goes'],m:['','','đi (to + V)',''],a:2,x:'would like <b>to + V</b>: to go.'},
{t:'mc',q:'Would you like ____ a game with me?',o:['play','to play','playing','plays'],m:['','','',''],a:1,x:'Would you like <b>to play</b>…?'},
{t:'mc',q:'What would you like? – ____',o:['I like chicken.','I’d like some chicken, please.','Yes, please.','I would chicken.'],m:['tớ thích (luôn luôn)','tớ muốn (bây giờ)','',''],a:1,x:'What would you like? → <b>I’d like</b> some chicken, please.'},
{t:'mc',q:'My brother would like ____ new bike for his birthday.',o:['a','an','some','to'],m:['','','',''],a:0,x:'<b>a</b> new bike.'},
{h:'B. Trả lời lời mời',t:'mc',pic:'🍫',q:'Would you like some chocolate? – ____ I love chocolate!',o:['Yes, please.','No, thank you.','Yes, I do.','Yes, I would like.'],m:['vâng, cho tớ xin','không, cảm ơn','',''],a:0,x:'Đồng ý: <b>Yes, please.</b>'},
{t:'mc',pic:'🥕',q:'Would you like a carrot? – ____ I don’t like carrots.',o:['Yes, please.','No, thank you.','No, I wouldn’t like.','Yes, I like.'],m:['','không, cảm ơn','',''],a:1,x:'Từ chối lịch sự: <b>No, thank you.</b>'},
{t:'mc',q:'Would you like to come to my party? – ____',o:['Yes, I’d love to!','Yes, I like.','Yes, I am.','Yes, please to.'],m:['vâng, tớ rất thích!','','',''],a:0,x:'<b>Yes, I’d love to!</b>'},
{t:'mc',q:'Here you are. – ____',o:['Thank you.','Sorry.','Goodbye.','Please.'],m:['cảm ơn','','',''],a:0,x:'Here you are. – <b>Thank you.</b>'},
{h:'C. like hay would like?',t:'mc',q:'I ____ bananas. They’re my favourite fruit. (lúc nào cũng thích)',o:['like','’d like'],a:0,x:'Sở thích chung → <b>like</b>.'},
{t:'mc',q:'I’m hungry. I ____ a burger, please. (muốn ngay bây giờ)',o:['like','’d like'],a:1,x:'Muốn bây giờ, lịch sự → <b>’d like</b>.'},
{t:'mc',q:'____ you like cats? – Yes, I do.',o:['Do','Would'],a:0,x:'Trả lời “Yes, I do” → <b>Do</b> you like…?'},
{t:'mc',q:'____ you like a drink? – Yes, please.',o:['Do','Would'],a:1,x:'Lời mời → <b>Would</b> you like…?'},
{h:'D. Viết câu với I’d like',t:'txt',pic:'🍉',q:'(watermelon) → I’d like some ____ , please.',a:['watermelon'],x:'I’d like some <b>watermelon</b>, please.'},
{t:'txt',pic:'🎸',q:'(play the guitar) → I’d like ____ .',a:['to play the guitar'],x:'I’d like <b>to play the guitar</b>.'}
]});

/* CONJUNCTIONS & ADVERBS */
SEC.push({id:'cj',t:'and – or – but · now, here, too…',ic:'🔗',lead:'Liên từ nối hai từ / hai ý. Trạng từ đơn giản: now, here, there, very, too, also.',note:'cj',qs:[
{h:'A. and, or or but?',t:'mc',pic:'🍎🍌',q:'I like apples ____ bananas.',o:['and','or','but'],a:0,x:'Thích cả hai → <b>and</b>.'},
{t:'mc',q:'Would you like milk ____ juice?',o:['and','or','but'],a:1,x:'Chọn một trong hai → <b>or</b>.'},
{t:'mc',q:'I can swim, ____ I can’t ride a bike.',o:['and','or','but'],a:2,x:'Hai ý trái ngược → <b>but</b>.'},
{t:'mc',q:'My cat is black ____ white.',o:['and','or','but'],a:0,x:'black <b>and</b> white.'},
{t:'mc',q:'Is your bag blue ____ green?',o:['and','or','but'],a:1,x:'Hỏi lựa chọn → <b>or</b>.'},
{t:'mc',q:'Ben likes football, ____ he doesn’t like tennis.',o:['and','or','but'],a:2,x:'Trái ngược → <b>but</b>.'},
{t:'mc',q:'We sing ____ dance at the party.',o:['and','or','but'],a:0,x:'<b>and</b>.'},
{t:'mc',q:'Do you want a pen ____ a pencil?',o:['and','or','but'],a:1,x:'<b>or</b>.'},
{h:'B. now, here, there, very, too',t:'mc',q:'Come ____ , please! Sit next to me.',o:['here','there','now','too'],m:['ở đây','ở kia','bây giờ','cũng'],a:0,x:'Gọi lại gần → <b>here</b>.'},
{t:'mc',q:'Look at that bird ____ in the tree!',o:['here','there','very','too'],m:['','ở kia','',''],a:1,x:'Ở xa → <b>there</b>.'},
{t:'mc',q:'It’s nine o’clock. Go to bed ____!',o:['now','here','too','very'],m:['ngay bây giờ','','',''],a:0,x:'<b>now</b> = ngay bây giờ.'},
{t:'mc',q:'This elephant is ____ big!',o:['very','too','here','and'],m:['rất','cũng','',''],a:0,x:'<b>very</b> + tính từ = rất.'},
{t:'mc',q:'I like chocolate. – Me ____!',o:['too','very','also','now'],m:['cũng vậy','','',''],a:0,x:'Me <b>too</b>! = Tớ cũng thế!'},
{t:'mc',q:'Lucy can sing. She can ____ dance.',o:['also','too','very','and'],m:['cũng (đứng trước V)','','',''],a:0,x:'<b>also</b> đứng trước động từ: can also dance. (too đứng cuối câu: She can dance too.)'},
{h:'C. Viết and / or / but',t:'txt',q:'I’ve got a dog ____ two cats.',a:['and'],x:'<b>and</b>.'},
{t:'txt',q:'The cake is small, ____ it’s very nice.',a:['but'],x:'<b>but</b>.'}
]});

/* EXPRESSIONS */
SEC.push({id:'ex',t:'Mẫu câu thường gặp',ic:'💬',lead:'Những câu giao tiếp hay gặp trong bài thi Starters: chào hỏi, cảm ơn, xin lỗi, khen, đưa đồ…',note:'ex',qs:[
{h:'A. Nối câu nói với câu đáp',t:'mt',q:'Match.',it:[['How are you?','I’m fine, thank you.'],['Thank you!','You’re welcome.'],['Here you are.','Thank you.'],['Happy birthday!','Thank you!'],['Goodbye!','Bye! See you!'],['Sorry!','That’s OK.']],x:'How are you? – I’m fine · Thank you – You’re welcome · Here you are – Thank you · Happy birthday – Thank you · Goodbye – See you · Sorry – That’s OK.'},
{h:'B. Em nói gì?',t:'mc',pic:'🌅',q:'It’s 8 o’clock in the morning. You meet your teacher. You say:',o:['Good morning!','Good night!','Goodbye!','Well done!'],m:['chào buổi sáng','chúc ngủ ngon','tạm biệt','giỏi lắm'],a:0,x:'Buổi sáng → <b>Good morning!</b>'},
{t:'mc',pic:'😴',q:'You go to bed. You say to Mum:',o:['Good morning!','Good night!','Hello!','Here you are.'],m:['','chúc ngủ ngon','',''],a:1,x:'<b>Good night!</b>'},
{t:'mc',pic:'👏',q:'Your friend draws a beautiful picture. You say:',o:['Sorry!','Well done!','Excuse me.','Goodbye.'],m:['xin lỗi','giỏi lắm','xin lỗi (cho hỏi)','tạm biệt'],a:1,x:'Khen → <b>Well done!</b>'},
{t:'mc',pic:'🎁',q:'You give a present to your friend. You say:',o:['Here you are.','Thank you.','Sorry.','How are you?'],m:['của bạn đây','cảm ơn','',''],a:0,x:'Đưa đồ → <b>Here you are.</b>'},
{t:'mc',q:'You want to ask a stranger a question. You start with:',o:['Excuse me,','Well done,','Goodbye,','Me too,'],m:['xin lỗi cho hỏi','','',''],a:0,x:'<b>Excuse me</b>, where is the park?'},
{t:'mc',q:'Teacher: “What’s 5 + 3?” – You: “____ … It’s eight!”',o:['Let me see','Here you are','Sorry','Good night'],m:['để em xem nào','','',''],a:0,x:'<b>Let me see…</b> = để em nghĩ xem.'},
{t:'mc',q:'Your friend says: “Let’s play football!” You agree:',o:['Great idea!','No, thank you.','I’m sorry.','Excuse me.'],m:['ý hay!','','',''],a:0,x:'<b>Great idea!</b> / OK! / All right!'},
{t:'mc',q:'You step on your friend’s foot. You say:',o:['Well done!','Sorry!','Thank you!','Me too!'],m:['','xin lỗi','',''],a:1,x:'<b>Sorry!</b>'},
{t:'mc',q:'Is this your ruler? – Yes, it is. ____',o:['Thank you!','Goodbye!','Good night!','Let’s go!'],m:['','','',''],a:0,x:'Được đưa lại đồ → <b>Thank you!</b>'}
]});

/* READING */
const READ={
 sam:{t:'📖 Reading · Sam’s Saturday',h:'Sam’s Saturday',pic:'👦⚽🐕🎸🍰',text:`Hi! I’m Sam. On Saturdays, I [[get up|thức dậy]] at eight o’clock. I [[have breakfast|ăn sáng]] with my dad. I eat [[bread|bánh mì]] and drink [[milk|sữa]]. My dad doesn’t drink milk. He likes [[lemonade|nước chanh]].<br><br>In the morning, I play [[football|bóng đá]] with my friends in the park. I can kick the ball very well, but I can’t [[catch|bắt]] it! My dog Max loves [[running|chạy]] after the ball.<br><br>Now it’s the afternoon. I’m at home. My sister is [[playing|đang chơi]] the [[guitar|đàn ghi-ta]] and my mum is [[making|đang làm]] a cake. It smells very good! Mum says, “Would you like some cake, Sam?” – “Yes, please!”`}
};
SEC.push({id:'rd',t:'Reading',ic:'📖',lead:'Bài đọc bên trái, câu hỏi bên phải. Bấm từ gạch chân để nghe + xem nghĩa. Bài đọc dùng hiện tại đơn, tiếp diễn, can, like + V-ing, would like.',qs:[
{rd:'sam',t:'txt',q:'What time does Sam get up on Saturdays? – at ____ o’clock',a:['eight','8'],x:'“I get up at eight o’clock.”'},
{rd:'sam',t:'txt',q:'What does Sam’s dad like drinking? – ____',a:['lemonade'],x:'“He likes lemonade.”'},
{rd:'sam',t:'txt',q:'Where does Sam play football? – in the ____',a:['park'],x:'“in the park”'},
{rd:'sam',t:'txt',q:'What is the dog’s name? – ____',a:['max'],x:'“My dog Max…”'},
{rd:'sam',t:'txt',q:'What is Sam’s mum doing now? – She’s making a ____.',a:['cake'],x:'“my mum is making a cake”'},
{rd:'sam',t:'mc',yn:1,q:'Sam eats bread for breakfast.',o:['yes','no'],a:0,x:'“I eat bread and drink milk.”'},
{rd:'sam',t:'mc',yn:1,q:'Sam’s dad drinks milk.',o:['yes','no'],a:1,x:'“My dad <b>doesn’t</b> drink milk.”'},
{rd:'sam',t:'mc',yn:1,q:'Sam can catch the ball very well.',o:['yes','no'],a:1,x:'“I <b>can’t</b> catch it!”'},
{rd:'sam',t:'mc',yn:1,q:'Sam’s sister is playing the piano.',o:['yes','no'],a:1,x:'She is playing the <b>guitar</b>.'},
{rd:'sam',t:'mc',yn:1,q:'Sam would like some cake.',o:['yes','no'],a:0,x:'“Yes, please!”'}
]});

const DI=['swimming','dancing','running','sitting','watches','flies','football','badminton','chocolate','lemonade','guitar','piano','breakfast','birthday','picture'];
const DIS={swimming:'I like swimming.',dancing:'My sister is dancing.',running:'The dog is running in the garden.',sitting:'Grandpa is sitting on the sofa.',watches:'Tom watches TV after dinner.',flies:'Ben flies his kite in the park.',football:'Let’s play football!',badminton:'Can you play badminton?',chocolate:'Would you like some chocolate?',lemonade:'Dad likes lemonade.',guitar:'She is playing the guitar.',piano:'I can play the piano.',breakfast:'I have breakfast at seven.',birthday:'Happy birthday!',picture:'Colour the picture, please.'};
SEC.push({id:'dic',t:'Nghe & viết',ic:'🎤',lead:'Chính tả: bấm 🔊 nghe từ + câu ví dụ, gõ lại từ cho đúng. Từ sai sẽ vào phần “Sửa lỗi ×12”.',
 qs:DI.map((w,i)=>({t:'dict',w,s:DIS[w],q:`Word ${i+1}`,x:`<b>${w}</b> – ${w.toUpperCase().split('').join(' ')}`}))});

const NOTES={
ps:`<table><tr><th></th><th>I / You / We / They</th><th>He / She / It</th></tr>
<tr><td>Khẳng định</td><td>{{I like apples.}}</td><td>{{She likes apples.}} (thêm -s / -es)</td></tr>
<tr><td>Phủ định</td><td>{{I don't like onions.}}</td><td>{{He doesn't like onions.}}</td></tr>
<tr><td>Câu hỏi</td><td>{{Do you play tennis? Yes, I do.}}</td><td>{{Does she play tennis? No, she doesn't.}}</td></tr></table>
<p>✦ Thêm <b>-es</b> sau -ch, -sh, -s, -x, -o: watch<b>es</b>, go<b>es</b>, do<b>es</b> · phụ âm + y → <b>-ies</b>: fly → fl<b>ies</b> · have → <b>has</b><br>✦ Sau don’t / doesn’t / does: động từ <b>giữ nguyên</b>. · Dấu hiệu: every day, in the morning, after school, on Saturday.</p>`,
pc:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi</th></tr>
<tr><td>I <b>am</b> + V-ing<br>He / She / It <b>is</b> + V-ing<br>You / We / They <b>are</b> + V-ing</td><td>{{He isn't walking.}}<br>{{They aren't eating.}}</td><td>{{What are you doing?}}<br>{{Is she sleeping? No, she isn't.}}</td></tr></table>
<p>✦ Cách thêm -ing: read → reading · bỏ e: dance → danc<b>ing</b>, write → writ<b>ing</b> · nhân đôi: swim → swi<b>mm</b>ing, run → ru<b>nn</b>ing, sit → si<b>tt</b>ing<br>✦ Dấu hiệu: <b>now, Look!, Listen!, Shh!</b> {{Look! The boy is flying a kite.}}</p>`,
vs:`<table><tr><th>Hiện tại đơn 🔁</th><th>Hiện tại tiếp diễn ⏰</th></tr>
<tr><td>Thói quen, sự thật<br>{{I play football every Saturday.}}<br>every day / in the morning / after school</td><td>Đang xảy ra ngay lúc nói<br>{{Look! They are playing football.}}<br>now / Look! / Listen!</td></tr></table>
<p>✦ What do you do (after school)? → hỏi thói quen · What are you doing (now)? → hỏi việc đang làm</p>`,
can:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi</th></tr>
<tr><td>{{I can swim.}}<br>{{She can sing.}} (không thêm s)</td><td>{{A fish can't walk.}}<br>(can’t = cannot)</td><td>{{Can you ride a bike? Yes, I can.}} / No, I can’t.</td></tr></table>
<p>✦ can + <b>V nguyên mẫu</b> (không to, không -s, không -ing)<br>✦ Xin phép: {{Can I have some water, please?}} · Nhờ: {{Can you open the door, please?}}</p>`,
qw:`<table><tr><th>Từ để hỏi</th><th>Hỏi về</th><th>Ví dụ</th></tr>
<tr><td><b>What</b></td><td>cái gì, việc gì</td><td>{{What's your name?}}</td></tr><tr><td><b>Who</b></td><td>ai</td><td>{{Who is that girl?}}</td></tr>
<tr><td><b>Where</b></td><td>ở đâu</td><td>{{Where is my pen?}}</td></tr><tr><td><b>How</b></td><td>thế nào</td><td>{{How are you?}}</td></tr>
<tr><td><b>How old</b></td><td>bao nhiêu tuổi</td><td>{{How old are you?}}</td></tr><tr><td><b>How many</b></td><td>bao nhiêu (đếm được)</td><td>{{How many cats are there?}}</td></tr>
<tr><td><b>What colour</b></td><td>màu gì</td><td>{{What colour is it?}}</td></tr><tr><td><b>Whose</b></td><td>của ai</td><td>{{Whose bag is this?}}</td></tr>
<tr><td><b>Which</b></td><td>cái nào (chọn)</td><td>{{Which one is yours?}}</td></tr></table>`,
imp:`<table><tr><th>Ra lệnh / hướng dẫn</th><th>Cấm</th><th>Rủ rê</th></tr>
<tr><td>V nguyên mẫu đầu câu:<br>{{Open your books.}} {{Sit down, please.}}</td><td><b>Don’t</b> + V:<br>{{Don't run!}}</td><td><b>Let’s</b> + V:<br>{{Let's play football!}} – Yes, let’s! / Great idea!</td></tr></table>
<p>✦ Thêm <b>please</b> cho lịch sự: Close the door, please.</p>`,
lk:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi</th></tr>
<tr><td>{{I like swimming.}}<br>{{She loves reading.}}</td><td>{{I don't like running.}}<br>{{He doesn't like dancing.}}</td><td>{{What do you like doing?}}<br>{{Do you like painting? Yes, I do.}}</td></tr></table>
<p>✦ like / love / don’t like + <b>V-ing</b> (hoặc + danh từ: I like cake.) · Cách thêm -ing giống thì tiếp diễn: dancing, swimming, riding.</p>`,
wl:`<table><tr><th>Muốn (lịch sự)</th><th>Mời</th><th>Trả lời</th></tr>
<tr><td>{{I'd like an apple, please.}}<br>{{I'd like to play.}} (to + V)</td><td>{{Would you like some juice?}}<br>{{What would you like?}}</td><td>{{Yes, please.}} / {{No, thank you.}}<br>Yes, I’d love to!</td></tr></table>
<p>✦ I’d like = I would like · <b>like</b> = thích (luôn luôn) ≠ <b>would like</b> = muốn (ngay lúc này)</p>`,
cj:`<table><tr><th>Liên từ</th><th>Trạng từ</th></tr>
<tr><td><b>and</b> = và: {{I like apples and bananas.}}<br><b>or</b> = hay / hoặc: {{Milk or juice?}}<br><b>but</b> = nhưng: {{I can swim, but I can't ride a bike.}}</td>
<td><b>now</b> bây giờ · <b>here</b> ở đây · <b>there</b> ở kia<br><b>very</b> rất: {{It's very big.}}<br><b>too</b> cũng (cuối câu): {{Me too!}} · <b>also</b> cũng (trước động từ)</td></tr></table>`,
ex:`<table><tr><th>Tình huống</th><th>Câu nói</th><th>Câu đáp</th></tr>
<tr><td>Chào</td><td>{{Hello!}} {{Good morning!}} Good afternoon! Good evening!</td><td>{{Hi!}}</td></tr>
<tr><td>Hỏi thăm</td><td>{{How are you?}}</td><td>{{I'm fine, thank you.}}</td></tr>
<tr><td>Đưa đồ / cảm ơn</td><td>{{Here you are.}}</td><td>{{Thank you.}} – You’re welcome.</td></tr>
<tr><td>Xin lỗi / khen</td><td>{{Sorry!}} · {{Well done!}}</td><td>That’s OK. · Thank you!</td></tr>
<tr><td>Tạm biệt / chúc</td><td>{{Goodbye!}} {{Good night!}} {{Happy birthday!}}</td><td>Bye! See you!</td></tr></table>
<p>✦ {{Excuse me}} (xin lỗi, cho hỏi) · {{Let me see}} (để em xem nào) · {{Great idea!}}</p>`
};
const ORDER=['voc','spl','ps','pc','vs','can','qw','imp','lk','wl','cj','ex','rd','dic'];
SEC.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
return {LESSON,TOP,VOCAB,SEC,READ,NOTES};
})();
