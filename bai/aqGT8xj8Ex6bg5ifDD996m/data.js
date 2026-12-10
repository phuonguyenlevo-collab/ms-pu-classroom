/* ===== DỮ LIỆU: Ngữ pháp Starters 1 · Danh từ – Đại từ – To be – Have got – There is/are – Giới từ ===== */
window.SDATA=(()=>{
const LESSON={key:'pu-starters-gram1-v1',min:40};
const TOP=[['fam','👨‍👩‍👧 Family & people'],['ani','🐾 Animals'],['home','🏠 Home & toys'],['sch','✏️ School'],['adj','🎨 Colours & adjectives'],['pre','📦 Where is it?']];
/* [word, pos, IPA UK, nghĩa, hình, chủ đề] */
const VOCAB=[
['mum','n','/mʌm/','mẹ','👩','fam'],['dad','n','/dæd/','bố','👨','fam'],['brother','n','/ˈbrʌðə/','anh trai, em trai','👦','fam'],['sister','n','/ˈsɪstə/','chị gái, em gái','👧','fam'],
['baby','n','/ˈbeɪbi/','em bé','👶','fam'],['grandmother','n','/ˈɡrænmʌðə/','bà','👵','fam'],['grandfather','n','/ˈɡrænfɑːðə/','ông','👴','fam'],['family','n','/ˈfæməli/','gia đình','👨‍👩‍👧‍👦','fam'],
['man (men)','n','/mæn/ – /men/','người đàn ông (số nhiều: men)','👨','fam'],['woman (women)','n','/ˈwʊmən/ – /ˈwɪmɪn/','người phụ nữ (số nhiều: women)','👩','fam'],['child (children)','n','/tʃaɪld/ – /ˈtʃɪldrən/','đứa trẻ (số nhiều: children)','🧒','fam'],['friend','n','/frend/','người bạn','🧑‍🤝‍🧑','fam'],
['cat','n','/kæt/','con mèo','🐈','ani'],['dog','n','/dɒɡ/','con chó','🐕','ani'],['bird','n','/bɜːd/','con chim','🐦','ani'],['fish (fish)','n','/fɪʃ/','con cá (số nhiều: fish)','🐟','ani'],
['sheep (sheep)','n','/ʃiːp/','con cừu (số nhiều: sheep)','🐑','ani'],['mouse (mice)','n','/maʊs/ – /maɪs/','con chuột (số nhiều: mice)','🐭','ani'],['horse','n','/hɔːs/','con ngựa','🐎','ani'],['cow','n','/kaʊ/','con bò','🐄','ani'],
['goat','n','/ɡəʊt/','con dê','🐐','ani'],['duck','n','/dʌk/','con vịt','🦆','ani'],['frog','n','/frɒɡ/','con ếch','🐸','ani'],['lizard','n','/ˈlɪzəd/','con thằn lằn','🦎','ani'],
['crocodile','n','/ˈkrɒkədaɪl/','con cá sấu','🐊','ani'],['elephant','n','/ˈelɪfənt/','con voi','🐘','ani'],['giraffe','n','/dʒəˈrɑːf/','hươu cao cổ','🦒','ani'],['monkey','n','/ˈmʌŋki/','con khỉ','🐒','ani'],
['tiger','n','/ˈtaɪɡə/','con hổ','🐅','ani'],['zebra','n','/ˈzebrə/','ngựa vằn','🦓','ani'],['snake','n','/sneɪk/','con rắn','🐍','ani'],['spider','n','/ˈspaɪdə/','con nhện','🕷️','ani'],
['house','n','/haʊs/','ngôi nhà','🏠','home'],['bed','n','/bed/','cái giường','🛏️','home'],['table','n','/ˈteɪbl/','cái bàn','svg:table','home'],['chair','n','/tʃeə/','cái ghế','🪑','home'],
['sofa','n','/ˈsəʊfə/','ghế sô-pha','🛋️','home'],['door','n','/dɔː/','cửa ra vào','🚪','home'],['window','n','/ˈwɪndəʊ/','cửa sổ','🪟','home'],['mirror','n','/ˈmɪrə/','cái gương','🪞','home'],
['clock','n','/klɒk/','đồng hồ treo tường','🕰️','home'],['box','n','/bɒks/','cái hộp','📦','home'],['garden','n','/ˈɡɑːdn/','khu vườn','🏡','home'],['tree','n','/triː/','cái cây','🌳','home'],
['ball','n','/bɔːl/','quả bóng','⚽','home'],['kite','n','/kaɪt/','con diều','🪁','home'],['car','n','/kɑː/','xe ô tô','🚗','home'],['bike','n','/baɪk/','xe đạp','🚲','home'],
['train','n','/treɪn/','tàu hoả','🚂','home'],['boat','n','/bəʊt/','con thuyền','⛵','home'],['plane','n','/pleɪn/','máy bay','✈️','home'],['watch (watches)','n','/wɒtʃ/','đồng hồ đeo tay (số nhiều: watches)','⌚','home'],
['book','n','/bʊk/','quyển sách','📕','sch'],['pen','n','/pen/','bút mực','🖊️','sch'],['pencil','n','/ˈpensl/','bút chì','✏️','sch'],['ruler','n','/ˈruːlə/','thước kẻ','📏','sch'],
['bag','n','/bæɡ/','cái cặp','🎒','sch'],['crayon','n','/ˈkreɪɒn/','bút sáp màu','🖍️','sch'],['apple','n','/ˈæpl/','quả táo','🍎','sch'],['egg','n','/eɡ/','quả trứng','🥚','sch'],
['orange','n','/ˈɒrɪndʒ/','quả cam; màu cam','🍊','sch'],['ice cream','n','/ˌaɪs ˈkriːm/','kem','🍦','sch'],['tomato (tomatoes)','n','/təˈmɑːtəʊ/','cà chua (số nhiều: tomatoes)','🍅','sch'],['potato (potatoes)','n','/pəˈteɪtəʊ/','khoai tây (số nhiều: potatoes)','🥔','sch'],
['red','adj','/red/','màu đỏ','🔴','adj'],['blue','adj','/bluː/','màu xanh dương','🔵','adj'],['green','adj','/ɡriːn/','màu xanh lá','🟢','adj'],['yellow','adj','/ˈjeləʊ/','màu vàng','🟡','adj'],
['purple','adj','/ˈpɜːpl/','màu tím','🟣','adj'],['brown','adj','/braʊn/','màu nâu','🟤','adj'],['black','adj','/blæk/','màu đen','⚫','adj'],['white','adj','/waɪt/','màu trắng','⚪','adj'],
['big','adj','/bɪɡ/','to, lớn','🐘','adj'],['small','adj','/smɔːl/','nhỏ','🐭','adj'],['long','adj','/lɒŋ/','dài','🐍','adj'],['happy','adj','/ˈhæpi/','vui vẻ','😀','adj'],
['sad','adj','/sæd/','buồn','😢','adj'],['old','adj','/əʊld/','già; cũ','👴','adj'],['young','adj','/jʌŋ/','trẻ','👶','adj'],['new','adj','/njuː/','mới','🎁','adj'],
['beautiful','adj','/ˈbjuːtɪfl/','đẹp','🌸','adj'],['ugly','adj','/ˈʌɡli/','xấu xí','👹','adj'],['clean','adj','/kliːn/','sạch','🧼','adj'],['dirty','adj','/ˈdɜːti/','bẩn','🐷','adj'],
['in','prep','/ɪn/','ở trong','svg:boxf','pre'],['on','prep','/ɒn/','ở trên (chạm mặt)','svg:table','pre'],['under','prep','/ˈʌndə/','ở dưới','🐈','pre'],['next to','prep','/ˈnekst tə/','bên cạnh','🐕','pre'],
['between','prep','/bɪˈtwiːn/','ở giữa (hai vật)','⚽','pre'],['in front of','prep','/ɪn ˈfrʌnt əv/','phía trước','🌳','pre'],['behind','prep','/bɪˈhaɪnd/','phía sau','🏠','pre']
];

/* ===== hình nhỏ (mini scene): [hình, x%, y%, cỡ] ===== */
const NEAR=(e,k)=>[['🧒',24,58,1.5],['svg:hand',47,52,.55],[e,70,56,k||.9]];
const FAR=(e,k)=>[['🧒',16,60,1.3],['svg:hand',36,50,.5],[e,86,30,k||.5]];
const NEAR2=(e,k)=>[['🧒',22,58,1.5],['svg:hand',43,52,.5],[e,62,50,k||.5],[e,82,62,k||.5]];
const FAR2=(e,k)=>[['🧒',16,60,1.3],['svg:hand',36,50,.5],[e,76,28,k||.32],[e,90,40,k||.32]];
const ON=e=>[['svg:table',50,64,2],[e,50,28,.7]];
const UNDER=e=>[['svg:table',50,52,2],[e,50,82,.6]];
const IN=e=>[[e,50,48,.75],['svg:boxf',50,62,1.6]];
const NEXT=(a,b)=>[[a,32,55,1],[b,70,60,.9]];
const BETW=(a,b,c)=>[[a,18,55,.85],[b,50,62,.6],[c,82,55,.85]];
const FRONT=(a,b)=>[[b,50,38,1.5],[a,54,80,.85]];
const BEHIND=(a,b)=>[[a,68,32,.72],[b,44,58,1.7]];
const N=(e,n,k)=>Array.from({length:n},(_,i)=>[e,(i+.5)*100/n,50+(i%2?12:-8),k||Math.min(.9,2.4/n)]);

/* ===== CÁC PHẦN BÀI ===== */
const SEC=[];
/* 1. VOCAB */
SEC.push({id:'voc',t:'Vocab có hình',ic:'📚',lead:'Nhìn hình – nghe – đọc to. Bấm 🔊 từng từ hoặc 📻 Radio để nghe cả chủ đề. Chú ý các danh từ số nhiều đặc biệt trong ngoặc.',qs:[
{t:'mc',pic:'🐑',q:'What are these? They are ____.',o:['sheep','sheeps','goats','cows'],m:['cừu (số nhiều giữ nguyên)','sai – không thêm s','con dê','con bò'],a:0,x:'sheep → số nhiều vẫn là <b>sheep</b>.'},
{t:'mc',pic:'🐭',q:'One mouse, two ____.',o:['mouses','mice','mices','mouse'],m:['sai','chuột (số nhiều)','sai','số ít'],a:1,x:'mouse → <b>mice</b>.'},
{t:'mc',pic:'🦎',q:"What's this?",o:['a snake','a crocodile','a lizard','a frog'],m:['con rắn','cá sấu','thằn lằn','con ếch'],a:2,x:'lizard = con thằn lằn.'},
{t:'mc',pic:'🪞',q:"What's this?",o:['a window','a mirror','a door','a clock'],m:['cửa sổ','cái gương','cửa ra vào','đồng hồ'],a:1,x:'mirror = cái gương.'},
{t:'mc',pic:'👵',q:'Who is she?',o:['my sister','my mum','my grandmother','my baby'],m:['chị/em gái','mẹ','bà','em bé'],a:2,x:'grandmother = bà.'},
{t:'mc',pic:'🖍️',q:'What are these? They are ____.',o:['pens','crayons','rulers','pencils'],m:['bút mực','bút sáp màu','thước kẻ','bút chì'],a:1,x:'crayon = bút sáp màu.'},
{t:'mc',pic:'🐊',q:"What's this?",o:['a crocodile','a lizard','a tiger','an elephant'],m:['cá sấu','thằn lằn','con hổ','con voi'],a:0,x:'crocodile = cá sấu.'},
{t:'mc',pic:'🟣',q:'What colour is it?',o:['pink','brown','purple','blue'],m:['hồng','nâu','tím','xanh dương'],a:2,x:'purple = màu tím.'},
{t:'mc',pic:'😢',q:'How is he? He is ____.',o:['happy','sad','old','big'],m:['vui','buồn','già','to'],a:1,x:'sad = buồn.'},
{t:'mc',pic:'🦓',q:"What's this?",o:['a horse','a zebra','a goat','a giraffe'],m:['ngựa','ngựa vằn','con dê','hươu cao cổ'],a:1,x:'zebra = ngựa vằn.'}
]});

/* 2. LOOK & WRITE */
const SP=[['family','👨‍👩‍👧‍👦'],['baby','👶'],['sheep','🐑'],['horse','🐎'],['monkey','🐒'],['tiger','🐅'],['zebra','🦓'],['lizard','🦎'],
['sofa','🛋️'],['mirror','🪞'],['window','🪟'],['clock','🕰️'],['train','🚂'],['pencil','✏️'],['purple','🟣'],['happy','😀']];
SEC.push({id:'spl',t:'Look & write',ic:'✏️',lead:'Nhìn hình và các chữ cái bị xáo trộn, gõ lại từ cho đúng chính tả. Từ nào sai sẽ tự vào phần “Sửa lỗi ×12”.',
 qs:SP.map(([w,p])=>({t:'spell',w,pic:p,q:'Look at the picture and the letters. Write the word.',x:`<b>${w}</b> – đánh vần: ${w.toUpperCase().split('').join(' – ')}`}))});

/* 3. NOUNS */
SEC.push({id:'nou',t:'Danh từ số ít – số nhiều',ic:'🐑',lead:'Một con mèo → a cat · hai con mèo → two cats. Học cách thêm -s, -es, -ies và các từ đặc biệt.',note:'nou',qs:[
{h:'A. Choose the plural · Chọn dạng số nhiều',t:'mc',pic:'🐈🐈',q:'one cat → two ____',o:['cat','cats','cates','caties'],m:['số ít','thêm -s','sai','sai'],a:1,x:'Đa số danh từ: thêm <b>-s</b> → cats.'},
{t:'mc',pic:'📦📦📦',q:'one box → three ____',o:['boxs','box','boxes','boxies'],m:['sai','số ít','tận cùng -x thêm -es','sai'],a:2,x:'Tận cùng <b>-x</b> → thêm <b>-es</b>: boxes.'},
{t:'mc',pic:'👶👶',q:'one baby → two ____',o:['babys','babies','babyes','baby'],m:['sai','phụ âm + y → ies','sai','số ít'],a:1,x:'Phụ âm + <b>y</b> → bỏ y thêm <b>-ies</b>: babies.'},
{t:'mc',pic:'🧒🧒🧒',q:'one child → three ____',o:['childs','childes','children','childrens'],m:['sai','sai','những đứa trẻ','sai'],a:2,x:'Đặc biệt: child → <b>children</b>.'},
{t:'mc',pic:'🐟🐟🐟🐟',q:'one fish → four ____',o:['fishs','fishes','fish','fishies'],m:['sai','(không dùng ở Starters)','giữ nguyên','sai'],a:2,x:'fish → <b>fish</b> (giữ nguyên).'},
{t:'mc',pic:'🍅🍅',q:'one tomato → two ____',o:['tomatos','tomatoes','tomato','tomaties'],m:['sai','thêm -es','số ít','sai'],a:1,x:'tomato → <b>tomatoes</b>, potato → potatoes.'},
{t:'mc',pic:'👨👨',q:'one man → two ____',o:['mans','mens','men','manes'],m:['sai','sai','những người đàn ông','sai'],a:2,x:'man → <b>men</b>, woman → <b>women</b>.'},
{t:'mc',pic:'⌚⌚',q:'one watch → two ____',o:['watchs','watches','watch','watchies'],m:['sai','tận cùng -ch thêm -es','số ít','sai'],a:1,x:'Tận cùng <b>-ch, -sh, -s, -x</b> → thêm -es: watches.'},
{h:'B. Look and write · Nhìn hình, viết số nhiều',t:'txt',pic:'🐑🐑🐑',q:'three ____ (sheep)',a:['sheep'],x:'sheep → <b>sheep</b>.'},
{t:'txt',pic:'🐭🐭',q:'two ____ (mouse)',a:['mice'],x:'mouse → <b>mice</b>.'},
{t:'txt',pic:'🥔🥔🥔🥔',q:'four ____ (potato)',a:['potatoes'],x:'potato → <b>potatoes</b>.'},
{t:'txt',pic:'🦶🦶',q:'two ____ (foot)',a:['feet'],x:'foot → <b>feet</b>.'},
{t:'txt',pic:'👩👩👩',q:'three ____ (woman)',a:['women'],x:'woman → <b>women</b>.'},
{t:'txt',pic:'🚌🚌',q:'two ____ (bus)',a:['buses'],x:'Tận cùng -s → thêm -es: <b>buses</b>.'},
{t:'txt',pic:'👨‍👩‍👧‍👦👨‍👩‍👧‍👦',q:'two ____ (family)',a:['families'],x:'Phụ âm + y → <b>families</b>.'},
{t:'txt',pic:'🦆🦆🦆',q:'three ____ (duck)',a:['ducks'],x:'Thêm -s: <b>ducks</b>.'},
{h:'C. is or are? · Số ít đi với is, số nhiều đi với are',t:'mc',q:'The cat ____ black.',o:['is','are'],a:0,x:'The cat (1 con) → <b>is</b>.'},
{t:'mc',q:'The children ____ in the garden.',o:['is','are'],a:1,x:'children là số nhiều → <b>are</b>.'},
{t:'mc',q:'The sheep ____ white. (three sheep)',o:['is','are'],a:1,x:'three sheep = số nhiều → <b>are</b>.'},
{t:'mc',q:'My bag ____ new.',o:['is','are'],a:0,x:'My bag (1 cái) → <b>is</b>.'},
{t:'mc',q:'These mice ____ small.',o:['is','are'],a:1,x:'mice = số nhiều → <b>are</b>.'}
]});

/* 4. ARTICLES & DETERMINERS */
SEC.push({id:'art',t:'a / an · this – that – these – those',ic:'👉',lead:'a / an / the / some, và cách chỉ vật ở gần – ở xa, một – nhiều.',note:'art',qs:[
{h:'A. a or an?',t:'mc',pic:'🍎',q:'This is ____ apple.',o:['a','an'],a:1,x:'apple bắt đầu bằng âm nguyên âm /æ/ → <b>an</b> apple.'},
{t:'mc',pic:'🐕',q:'This is ____ dog.',o:['a','an'],a:0,x:'dog bắt đầu bằng phụ âm → <b>a</b> dog.'},
{t:'mc',pic:'🐘',q:'It is ____ elephant.',o:['a','an'],a:1,x:'<b>an</b> elephant (e là nguyên âm).'},
{t:'mc',pic:'🥚',q:"I've got ____ egg.",o:['a','an'],a:1,x:'<b>an</b> egg.'},
{t:'mc',pic:'🦓',q:"It's ____ zebra.",o:['a','an'],a:0,x:'<b>a</b> zebra.'},
{t:'mc',pic:'🍦',q:'I want ____ ice cream.',o:['a','an'],a:1,x:'<b>an</b> ice cream (i là nguyên âm).'},
{t:'mc',pic:'🍊',q:"That's ____ orange.",o:['a','an'],a:1,x:'<b>an</b> orange.'},
{t:'mc',pic:'🦎',q:"It's ____ lizard.",o:['a','an'],a:0,x:'<b>a</b> lizard.'},
{h:'B. this, that, these or those? · Nhìn tay chỉ gần hay xa, một hay nhiều',t:'mc',mini:NEAR('🐈'),q:'____ is my cat.',o:['This','That','These','Those'],m:['đây (gần, 1)','kia (xa, 1)','đây (gần, nhiều)','kia (xa, nhiều)'],a:0,x:'Gần + 1 con → <b>This</b>.'},
{t:'mc',mini:FAR('🪁'),q:'Look! ____ is a kite.',o:['This','That','These','Those'],m:['đây (gần, 1)','kia (xa, 1)','đây (gần, nhiều)','kia (xa, nhiều)'],a:1,x:'Xa + 1 cái → <b>That</b>.'},
{t:'mc',mini:NEAR2('🍎'),q:'____ are apples.',o:['This','That','These','Those'],m:['đây (gần, 1)','kia (xa, 1)','đây (gần, nhiều)','kia (xa, nhiều)'],a:2,x:'Gần + nhiều → <b>These</b>.'},
{t:'mc',mini:FAR2('🐦'),q:'____ are birds.',o:['This','That','These','Those'],m:['đây (gần, 1)','kia (xa, 1)','đây (gần, nhiều)','kia (xa, nhiều)'],a:3,x:'Xa + nhiều → <b>Those</b>.'},
{t:'mc',mini:NEAR2('🖍️'),q:'____ crayons are red.',o:['This','That','These','Those'],m:['','','',''],a:2,x:'Gần + crayons (nhiều) → <b>These</b> crayons.'},
{t:'mc',mini:FAR('🚗'),q:'____ car is blue.',o:['This','That','These','Those'],m:['','','',''],a:1,x:'Xa + 1 xe → <b>That</b> car.'},
{t:'mc',q:'What are ____ ? – They are my books. (ở gần)',o:['this','that','these','those'],m:['','','',''],a:2,x:'They are (nhiều) + gần → <b>these</b>.'},
{t:'mc',q:"What's ____ ? – It's a plane. (ở xa, trên trời)",o:['this','that','these','those'],m:['','','',''],a:1,x:"It's (1) + xa → <b>that</b>."},
{h:'C. a, an, the or some?',t:'mc',q:'Look at ____ sun! It is very big.',o:['a','an','the','some'],m:['một','một (nguyên âm)','cái (đã biết / duy nhất)','một vài'],a:2,x:'Mặt trời chỉ có một → <b>the</b> sun.'},
{t:'mc',q:'I have got ____ crayons in my bag.',o:['a','an','the','some'],m:['một','một (nguyên âm)','cái (đã biết)','một vài'],a:3,x:'crayons số nhiều, chưa nói số lượng → <b>some</b> crayons.'},
{t:'mc',q:"I've got a dog. ____ dog is brown.",o:['A','An','The','Some'],m:['một','một','con (đã nhắc tới)','một vài'],a:2,x:'Con chó đã nhắc ở câu trước → <b>The</b> dog.'},
{t:'mc',q:"Can I have ____ water, please?",o:['a','an','the','some'],m:['','','','một ít'],a:3,x:'water không đếm được → <b>some</b> water.'},
{h:'D. Write a or an',t:'txt',q:'____ umbrella',a:['an'],x:'<b>an</b> umbrella.'},
{t:'txt',q:'____ banana',a:['a'],x:'<b>a</b> banana.'},
{t:'txt',q:'____ old man',a:['an'],x:'old bắt đầu bằng nguyên âm → <b>an</b> old man.'},
{t:'txt',q:'____ big orange',a:['a'],x:'Xét từ đứng ngay sau: big (phụ âm) → <b>a</b> big orange.'}
]});

/* 5. PRONOUNS */
SEC.push({id:'pro',t:'Đại từ: I – me – mine',ic:'🙋',lead:'Đại từ thay cho tên người, con vật, đồ vật để câu không bị lặp.',note:'pro',qs:[
{h:'A. Đổi tên thành đại từ chủ ngữ',t:'mc',pic:'👦',q:'Tom is eight. → ____ is eight.',o:['He','She','It','They'],m:['cậu ấy','cô ấy','nó','họ'],a:0,x:'Tom (con trai) → <b>He</b>.'},
{t:'mc',pic:'👧',q:'Anna likes cats. → ____ likes cats.',o:['He','She','It','We'],m:['cậu ấy','cô ấy','nó','chúng tớ'],a:1,x:'Anna (con gái) → <b>She</b>.'},
{t:'mc',pic:'🐕',q:'The dog is brown. → ____ is brown.',o:['He','She','It','They'],m:['cậu ấy','cô ấy','nó','họ / chúng'],a:2,x:'Con vật, đồ vật (1) → <b>It</b>.'},
{t:'mc',pic:'🦆🦆🦆',q:'The ducks are in the water. → ____ are in the water.',o:['It','We','You','They'],m:['nó','chúng tớ','bạn','chúng'],a:3,x:'Nhiều con → <b>They</b>.'},
{t:'mc',pic:'👦👧',q:'My sister and I are friends. → ____ are friends.',o:['They','We','You','She'],m:['họ','chúng tớ','các bạn','cô ấy'],a:1,x:'… and I → <b>We</b>.'},
{t:'mc',pic:'⚽',q:'The ball is under the bed. → ____ is under the bed.',o:['He','It','They','She'],m:['','nó','',''],a:1,x:'the ball → <b>It</b>.'},
{t:'mc',pic:'👵',q:'My grandmother is happy. → ____ is happy.',o:['He','It','She','They'],m:['','','bà (cô ấy)',''],a:2,x:'grandmother (nữ) → <b>She</b>.'},
{h:'B. Đại từ tân ngữ: me – you – him – her – it – us – them',t:'mc',pic:'👦',q:'Where is Ben? I can’t see ____.',o:['he','him','his','it'],m:['cậu ấy (chủ ngữ)','cậu ấy (tân ngữ)','của cậu ấy','nó'],a:1,x:'Đứng sau động từ see → tân ngữ <b>him</b>.'},
{t:'mc',pic:'👧',q:'This is Lucy. I like ____.',o:['she','her','hers','they'],m:['cô ấy (chủ ngữ)','cô ấy (tân ngữ)','của cô ấy','họ'],a:1,x:'Sau like → <b>her</b>.'},
{t:'mc',pic:'🐈',q:'I love my cat. I play with ____ every day.',o:['it','its','them','him'],m:['nó','của nó','chúng','cậu ấy'],a:0,x:'my cat → <b>it</b>.'},
{t:'mc',pic:'🍎🍎',q:'These apples are nice. Can I eat ____ ?',o:['it','they','them','their'],m:['nó','chúng (chủ ngữ)','chúng (tân ngữ)','của chúng'],a:2,x:'apples (nhiều) + sau eat → <b>them</b>.'},
{t:'mc',q:'Please look at ____ ! I’m here!',o:['I','me','my','mine'],m:['tôi (chủ ngữ)','tôi (tân ngữ)','của tôi','của tôi (đứng một mình)'],a:1,x:'Sau look at → <b>me</b>.'},
{t:'mc',q:'Mum, can you help ____ ? (my brother and I)',o:['we','our','us','ours'],m:['chúng tớ (chủ ngữ)','của chúng tớ','chúng tớ (tân ngữ)','của chúng tớ (đứng một mình)'],a:2,x:'my brother and I → tân ngữ <b>us</b>.'},
{h:'C. mine – yours – his – hers · “của ai đó” (đứng một mình, không có danh từ theo sau)',t:'mc',q:'Is this your pen? – Yes, it’s ____.',o:['my','me','mine','I'],m:['của tớ + danh từ','tớ (tân ngữ)','của tớ (đứng một mình)','tớ'],a:2,x:'Không có danh từ phía sau → <b>mine</b>.'},
{t:'mc',q:'That bag is Sam’s. It’s ____.',o:['he','him','his','hers'],m:['','','của cậu ấy','của cô ấy'],a:2,x:'Sam (con trai) → <b>his</b>.'},
{t:'mc',q:'Is this kite Anna’s? – Yes, it’s ____.',o:['her','hers','she','his'],m:['của cô ấy + danh từ','của cô ấy (một mình)','cô ấy','của cậu ấy'],a:1,x:'Đứng một mình → <b>hers</b>.'},
{h:'D. Viết đại từ thay cho phần trong ngoặc',t:'txt',q:'(Grace) ____ is my friend.',a:['she'],x:'<b>She</b> is my friend.'},
{t:'txt',q:'(my mum and dad) ____ are in the kitchen.',a:['they'],x:'<b>They</b> are…'},
{t:'txt',q:'I like (Matt) → I like ____.',a:['him'],x:'tân ngữ → <b>him</b>.'},
{t:'txt',q:'Give the ball to (Kim and me) → Give the ball to ____.',a:['us'],x:'tân ngữ → <b>us</b>.'}
]});

/* 6. ADJECTIVES & POSSESSIVES */
SEC.push({id:'adj',t:'Tính từ · my – your – his – her',ic:'🎨',lead:'Tính từ đứng TRƯỚC danh từ hoặc SAU to be. Tính từ sở hữu luôn có danh từ theo sau.',note:'adj',qs:[
{h:'A. Câu nào đúng?',t:'mc',pic:'🐘',q:'Choose the correct sentence.',o:['It is an elephant big.','It is a big elephant.','It is big a elephant.','It is a elephant big.'],m:['sai trật tự','đúng: tính từ trước danh từ','sai','sai'],a:1,x:'a + <b>tính từ</b> + danh từ: a <b>big</b> elephant.'},
{t:'mc',pic:'🐍',q:'Choose the correct sentence.',o:['The snake is long.','The snake long is.','The long is snake.','Is the snake long.'],m:['đúng','sai','sai','đây là câu hỏi, thiếu ?'],a:0,x:'Sau to be: The snake is <b>long</b>.'},
{t:'mc',pic:'🚗🚗',q:'Choose the correct sentence.',o:['They are reds cars.','They are red cars.','They are cars reds.','They are red car.'],m:['sai: tính từ không thêm s','đúng','sai','sai: car phải số nhiều'],a:1,x:'Tính từ <b>không thêm -s</b>: red cars.'},
{t:'mc',pic:'😀',q:'Choose the correct sentence.',o:['She is a girl happy.','She is happy girl.','She is a happy girl.','She happy is.'],m:['sai','thiếu a','đúng','sai'],a:2,x:'She is <b>a happy girl</b>.'},
{t:'mc',pic:'🐭',q:'The mouse is ____.',o:['small','big','long','tall'],m:['nhỏ','to','dài','cao'],a:0,x:'Con chuột → <b>small</b>.'},
{t:'mc',pic:'🐷',q:'The pig is ____. It likes playing in the mud.',o:['clean','dirty','new','young'],m:['sạch','bẩn','mới','trẻ'],a:1,x:'Chơi trong bùn → <b>dirty</b> (bẩn).'},
{h:'B. Chọn tính từ sở hữu',t:'mc',pic:'👦',q:'This is Ben. ____ bag is blue.',o:['His','Her','Its','Their'],m:['của cậu ấy','của cô ấy','của nó','của họ'],a:0,x:'Ben (nam) → <b>His</b> bag.'},
{t:'mc',pic:'👧',q:'This is Kim. ____ hair is long.',o:['His','Her','Its','My'],m:['của cậu ấy','của cô ấy','của nó','của tớ'],a:1,x:'Kim (nữ) → <b>Her</b> hair.'},
{t:'mc',pic:'🐈',q:'Look at the cat! ____ tail is long.',o:['It','It’s','Its','His'],m:['nó','nó là (it is)','của nó','của cậu ấy'],a:2,x:'Của con vật → <b>Its</b> tail (không có dấu ’).'},
{t:'mc',q:'I’ve got a new bike. ____ bike is red.',o:['Me','My','Mine','I'],m:['tớ (tân ngữ)','của tớ + danh từ','của tớ (một mình)','tớ'],a:1,x:'Có danh từ bike phía sau → <b>My</b>.'},
{t:'mc',q:'We love ____ teacher. She is very nice.',o:['us','our','ours','we'],m:['chúng tớ (tân ngữ)','của chúng tớ + danh từ','của chúng tớ (một mình)','chúng tớ'],a:1,x:'<b>our</b> teacher.'},
{t:'mc',q:'The children are in ____ classroom.',o:['they','them','their','there'],m:['họ','họ (tân ngữ)','của họ','ở đó'],a:2,x:'Của các bạn → <b>their</b> classroom. (there = ở đó)'},
{t:'mc',q:'What’s ____ name? – My name is Hugo.',o:['you','your','yours','you’re'],m:['bạn','của bạn + danh từ','của bạn (một mình)','bạn là'],a:1,x:'What’s <b>your</b> name?'},
{h:'C. Sở hữu cách ’s · Whose…?',t:'txt',pic:'👧🎒',q:'This bag is Anna’s. → It’s ____ bag.',a:["anna's"],x:'<b>Anna’s</b> bag.'},
{t:'txt',pic:'👦🪁',q:'The kite is Tom’s. → It’s ____ kite.',a:["tom's",'his'],x:'<b>Tom’s</b> kite (hoặc his kite).'},
{t:'mc',q:'____ book is this? – It’s Lucy’s.',o:['Who','Whose','What','Where'],m:['ai','của ai','cái gì','ở đâu'],a:1,x:'Hỏi “của ai” → <b>Whose</b>.'},
{t:'txt',q:'(my / dog / is / big) → ____ .',a:['my dog is big'],x:'<b>My dog is big.</b>'},
{t:'txt',q:'(a / it / is / small / mouse) → ____ .',a:['it is a small mouse',"it's a small mouse"],x:'<b>It is a small mouse.</b>'}
]});

/* 7. TO BE */
SEC.push({id:'tb',t:'Động từ to be: am – is – are',ic:'😊',lead:'Dùng để giới thiệu tên, tuổi, cảm xúc, màu sắc, nơi chốn.',note:'tb',qs:[
{h:'A. am, is or are?',t:'mc',q:'I ____ seven years old.',o:['am','is','are','be'],m:['(I)','(he/she/it)','(you/we/they)','nguyên mẫu'],a:0,x:'I → <b>am</b>.'},
{t:'mc',q:'My brother ____ ten.',o:['am','is','are','be'],m:['','','',''],a:1,x:'My brother = he → <b>is</b>.'},
{t:'mc',q:'You ____ my best friend.',o:['am','is','are','be'],m:['','','',''],a:2,x:'You → <b>are</b>.'},
{t:'mc',q:'The giraffes ____ tall.',o:['am','is','are','be'],m:['','','',''],a:2,x:'giraffes (nhiều) → <b>are</b>.'},
{t:'mc',pic:'🍌',q:'The banana ____ yellow.',o:['am','is','are','be'],m:['','','',''],a:1,x:'The banana → <b>is</b>.'},
{t:'mc',q:'We ____ in the classroom.',o:['am','is','are','be'],m:['','','',''],a:2,x:'We → <b>are</b>.'},
{t:'mc',q:'Mr Brown ____ our teacher.',o:['am','is','are','be'],m:['','','',''],a:1,x:'Mr Brown = he → <b>is</b>.'},
{h:'B. Viết câu phủ định (not)',t:'txt',mini:[['😀',50,50,1.6]],q:'I am sad. ✗ → I ____ sad. I’m happy!',a:["'m not",'am not',"’m not"],x:'I <b>am not</b> (I’m not) sad.'},
{t:'txt',pic:'🐈',q:'It is a dog. ✗ → It ____ a dog. It’s a cat.',a:["isn't",'is not'],x:'It <b>isn’t</b> a dog.'},
{t:'txt',pic:'🐦🐦',q:'They are fish. ✗ → They ____ fish. They’re birds.',a:["aren't",'are not'],x:'They <b>aren’t</b> fish.'},
{t:'txt',pic:'🟢',q:'My bag is red. ✗ → My bag ____ red. It’s green.',a:["isn't",'is not'],x:'My bag <b>isn’t</b> red.'},
{t:'txt',q:'We are at school. ✗ → We ____ at school. We’re at home.',a:["aren't",'are not'],x:'We <b>aren’t</b> at school.'},
{h:'C. Câu hỏi và trả lời ngắn',t:'mc',pic:'🦒',q:'____ it a giraffe? – Yes, it is.',o:['Am','Is','Are','Do'],m:['','','',''],a:1,x:'it → <b>Is</b> it…?'},
{t:'mc',q:'Are you eight? – Yes, I ____.',o:['am','is','are','do'],m:['','','',''],a:0,x:'Yes, I <b>am</b>. (Không viết tắt ở câu trả lời ngắn khẳng định.)'},
{t:'mc',q:'Is your mum a teacher? – No, she ____.',o:['isn’t','aren’t','is','not'],m:['','','',''],a:0,x:'No, she <b>isn’t</b>.'},
{t:'mc',q:'____ they your crayons? – Yes, they are.',o:['Is','Are','Am','Do'],m:['','','',''],a:1,x:'they → <b>Are</b> they…?'},
{t:'mc',pic:'🐸',q:'Is the frog blue? – ____',o:['Yes, it is.','No, it isn’t.','Yes, it are.','No, it not.'],m:['','','',''],a:1,x:'Con ếch màu xanh lá → <b>No, it isn’t.</b>'},
{t:'mc',q:'Where ____ my shoes? – They’re under the bed.',o:['is','am','are','be'],m:['','','',''],a:2,x:'shoes (nhiều) → Where <b>are</b>…?'},
{t:'mc',q:'How old ____ you? – I’m nine.',o:['is','am','are','be'],m:['','','',''],a:2,x:'How old <b>are</b> you?'}
]});

/* 8. HAVE GOT */
SEC.push({id:'hg',t:'have got / has got',ic:'🎁',lead:'Nói về những thứ mình CÓ: đồ vật, con vật, người thân, đặc điểm cơ thể.',note:'hg',qs:[
{h:'A. have got or has got?',t:'mc',pic:'🐕',q:'I ____ a dog.',o:['have got','has got','am got','got have'],m:['(I/you/we/they)','(he/she/it)','sai','sai'],a:0,x:'I → <b>have got</b>.'},
{t:'mc',pic:'🚲',q:'My brother ____ a new bike.',o:['have got','has got','is got','have'],m:['','','',''],a:1,x:'My brother = he → <b>has got</b>.'},
{t:'mc',pic:'🐱',q:'The cat ____ green eyes.',o:['have got','has got','are got','is'],m:['','','',''],a:1,x:'The cat = it → <b>has got</b>.'},
{t:'mc',q:'We ____ a big garden.',o:['have got','has got','are got','has'],m:['','','',''],a:0,x:'We → <b>have got</b>.'},
{t:'mc',pic:'🦒',q:'Giraffes ____ long necks.',o:['have got','has got','is got','haves got'],m:['','','',''],a:0,x:'Giraffes (nhiều) → <b>have got</b>.'},
{t:'mc',q:'Lucy ____ two sisters.',o:['have got','has got','is','are got'],m:['','','',''],a:1,x:'Lucy = she → <b>has got</b>.'},
{t:'mc',q:'Look! The monster ____ three eyes!',o:['have got','is got','has got','are'],m:['','','',''],a:2,x:'The monster = it → <b>has got</b>.'},
{h:'B. Nhìn ✓ ✗ rồi viết have got / has got / haven’t got / hasn’t got',t:'txt',mini:[['👦',28,55,1.3],['🐟',62,55,.7],['svg:tick',86,30,.45]],q:'Ben ____ a fish.',a:['has got',"'s got"],x:'✓ + Ben (he) → <b>has got</b>.'},
{t:'txt',mini:[['👧',28,55,1.3],['🐕',62,55,.7],['svg:cross',86,30,.45]],q:'Kim ____ a dog.',a:["hasn't got",'has not got'],x:'✗ + Kim (she) → <b>hasn’t got</b>.'},
{t:'txt',mini:[['🧑‍🤝‍🧑',28,55,1.3],['🚲',64,55,.75],['svg:tick',88,30,.45]],q:'We ____ bikes.',a:['have got',"'ve got"],x:'✓ + We → <b>have got</b>.'},
{t:'txt',mini:[['🧒',28,55,1.3],['📱',62,55,.6],['svg:cross',86,30,.45]],q:'I ____ a phone.',a:["haven't got",'have not got'],x:'✗ + I → <b>haven’t got</b>.'},
{t:'txt',mini:[['🐍',30,55,1.2],['🦶',64,55,.6],['svg:cross',88,30,.45]],q:'A snake ____ feet.',a:["hasn't got",'has not got'],x:'✗ + a snake (it) → <b>hasn’t got</b> feet.'},
{t:'txt',mini:[['🐘',30,55,1.3],['🐘',66,60,.9],['svg:tick',88,30,.45]],q:'Elephants ____ big ears.',a:['have got',"'ve got"],x:'✓ + Elephants (nhiều) → <b>have got</b>.'},
{h:'C. Câu hỏi: Have…got? Has…got?',t:'mc',q:'____ you got a pet? – Yes, I have.',o:['Has','Have','Do','Are'],m:['','','',''],a:1,x:'you → <b>Have</b> you got…?'},
{t:'mc',q:'Has your dad got a car? – No, he ____.',o:['haven’t','hasn’t','isn’t','doesn’t'],m:['','','',''],a:1,x:'he → No, he <b>hasn’t</b>.'},
{t:'mc',q:'____ Sam got a brother? – Yes, he has.',o:['Have','Is','Has','Does'],m:['','','',''],a:2,x:'Sam = he → <b>Has</b> Sam got…?'},
{t:'mc',pic:'🐦',q:'Has a bird got a tail? – ____',o:['Yes, it has.','Yes, it have.','No, it hasn’t.','Yes, it is.'],m:['','','',''],a:0,x:'Chim có đuôi → <b>Yes, it has.</b>'},
{t:'mc',pic:'🐟',q:'Has a fish got legs? – ____',o:['Yes, it has.','No, it hasn’t.','No, it haven’t.','No, it isn’t.'],m:['','','',''],a:1,x:'Cá không có chân → <b>No, it hasn’t.</b>'},
{t:'txt',q:'(they / got / a / garden) → ____ ?',a:['have they got a garden'],x:'<b>Have they got a garden?</b>'}
]});

/* 9. THERE IS / ARE */
SEC.push({id:'th',t:'There is / There are',ic:'🏡',lead:'Nói “ở đâu đó CÓ cái gì”. There is + 1 vật · There are + nhiều vật.',note:'th',qs:[
{h:'A. is or are?',t:'mc',q:'There ____ a clock on the wall.',o:['is','are'],a:0,x:'a clock (1) → There <b>is</b>.'},
{t:'mc',q:'There ____ two chairs in the kitchen.',o:['is','are'],a:1,x:'two chairs → There <b>are</b>.'},
{t:'mc',q:'There ____ lots of books on the table.',o:['is','are'],a:1,x:'lots of books (nhiều) → There <b>are</b>.'},
{t:'mc',q:'There ____ an apple in my bag.',o:['is','are'],a:0,x:'an apple → There <b>is</b>.'},
{t:'mc',q:'There ____ three children in the garden.',o:['is','are'],a:1,x:'three children → There <b>are</b>.'},
{t:'mc',q:'____ there a computer in your bedroom? – No, there isn’t.',o:['Is','Are'],a:0,x:'a computer → <b>Is</b> there…?'},
{t:'mc',q:'____ there any sheep on the farm? – Yes, there are.',o:['Is','Are'],a:1,x:'sheep (nhiều) → <b>Are</b> there…?'},
{h:'B. Look at the picture · Nhìn tranh căn phòng: Yes or No?',t:'mc',yn:1,scene:'room',q:'There is a cat on the bed.',o:['yes','no'],a:0,x:'Đúng – con mèo ở trên giường.'},
{t:'mc',yn:1,scene:'room',q:'There are two balls under the table.',o:['yes','no'],a:1,x:'Sai – chỉ có <b>one</b> ball.'},
{t:'mc',yn:1,scene:'room',q:'There is a clock on the wall.',o:['yes','no'],a:0,x:'Đúng.'},
{t:'mc',yn:1,scene:'room',q:'There are three books on the table.',o:['yes','no'],a:0,x:'Đúng – có 3 quyển sách.'},
{t:'mc',yn:1,scene:'room',q:'There is a dog next to the sofa.',o:['yes','no'],a:1,x:'Sai – không có con chó nào.'},
{t:'mc',yn:1,scene:'room',q:'There are two clocks in the room.',o:['yes','no'],a:1,x:'Sai – chỉ có <b>one</b> clock.'},
{h:'C. Look at the picture · How many…? Viết There is / There are + số',t:'txt',scene:'room',q:'How many books are there? → ____ books.',a:['there are three','there are 3'],x:'<b>There are three</b> books.'},
{t:'txt',scene:'room',q:'How many cats are there? → ____ cat.',a:['there is one','there is a','there is 1',"there's one","there's a"],x:'<b>There is one</b> cat.'},
{t:'txt',scene:'room',q:'How many flowers are there? → ____ flowers.',a:['there are four','there are 4'],x:'<b>There are four</b> flowers.'},
{t:'txt',scene:'room',q:'How many windows are there? → ____ window.',a:['there is one','there is a','there is 1',"there's one","there's a"],x:'<b>There is one</b> window.'},
{t:'txt',scene:'room',q:'Is there a ball under the table? → Yes, ____ .',a:['there is'],x:'Yes, <b>there is</b>.'}
]});

/* 10. PREPOSITIONS */
SEC.push({id:'pre',t:'Giới từ: in – on – under…',ic:'📦',lead:'Giới từ chỉ vị trí (ở đâu?) và một vài giới từ chỉ thời gian.',note:'pre',qs:[
{h:'A. Where is it? · Nhìn hình chọn giới từ',t:'mc',mini:ON('🐈'),q:'The cat is ____ the table.',o:['in','on','under','behind'],m:['trong','trên','dưới','sau'],a:1,x:'Con mèo nằm trên mặt bàn → <b>on</b>.'},
{t:'mc',mini:UNDER('🐈'),q:'The cat is ____ the table.',o:['on','next to','under','in'],m:['trên','bên cạnh','dưới','trong'],a:2,x:'<b>under</b> the table = dưới gầm bàn.'},
{t:'mc',mini:IN('⚽'),q:'The ball is ____ the box.',o:['in','on','under','between'],m:['trong','trên','dưới','giữa'],a:0,x:'<b>in</b> the box = trong hộp.'},
{t:'mc',mini:NEXT('🐕','🐈'),q:'The dog is ____ the cat.',o:['under','between','next to','in'],m:['dưới','giữa','bên cạnh','trong'],a:2,x:'<b>next to</b> = bên cạnh.'},
{t:'mc',mini:BETW('🌳','🐕','🌳'),q:'The dog is ____ the trees.',o:['behind','between','on','in front of'],m:['sau','giữa','trên','trước'],a:1,x:'Ở giữa hai cái cây → <b>between</b>.'},
{t:'mc',mini:FRONT('🐕','🏠'),q:'The dog is ____ the house.',o:['in front of','behind','on','under'],m:['phía trước','phía sau','trên','dưới'],a:0,x:'<b>in front of</b> the house = trước nhà.'},
{t:'mc',mini:BEHIND('🐈','🌳'),q:'The cat is ____ the tree.',o:['in front of','next to','behind','on'],m:['trước','cạnh','sau','trên'],a:2,x:'Con mèo bị cây che một phần → <b>behind</b>.'},
{t:'mc',mini:[['🌳',50,52,2],['🐦',58,28,.4]],q:'The bird is ____ the tree.',o:['in','under','between','next to'],m:['trong (tán cây)','dưới','giữa','cạnh'],a:0,x:'Chim đậu trong tán cây → <b>in</b> the tree.'},
{t:'mc',mini:ON('📕'),q:'Where is the book? – It’s ____ the table.',o:['in','on','under','next to'],m:['','','',''],a:1,x:'<b>on</b> the table.'},
{t:'mc',mini:UNDER('⚽'),q:'Where is the ball? – It’s ____ the table.',o:['on','in','under','behind'],m:['','','',''],a:2,x:'<b>under</b> the table.'},
{t:'mc',mini:BETW('🐈','🐭','🐕'),q:'The mouse is ____ the cat and the dog.',o:['next','between','in','on'],m:['','giữa … và …','',''],a:1,x:'<b>between</b> A <b>and</b> B.'},
{t:'mc',mini:IN('🐈'),q:'Where is the cat? – It’s ____ the box.',o:['in','on','under','behind'],m:['','','',''],a:0,x:'<b>in</b> the box.'},
{h:'B. Viết giới từ đúng',t:'txt',mini:FRONT('🚲','🏠'),q:'The bike is ____ the house.',a:['in front of'],x:'<b>in front of</b> the house.'},
{t:'txt',mini:NEXT('👦','👧'),q:'Tom is ____ Anna.',a:['next to'],x:'<b>next to</b> Anna.'},
{t:'txt',mini:BEHIND('🐕','🚗'),q:'The dog is ____ the car.',a:['behind'],x:'<b>behind</b> the car.'},
{t:'txt',mini:UNDER('🐭'),q:'The mouse is ____ the table.',a:['under'],x:'<b>under</b> the table.'},
{h:'C. ⭐ Giới từ thời gian: in – at – on',t:'mc',q:'I have breakfast ____ the morning.',o:['in','at','on','to'],m:['','','',''],a:0,x:'<b>in</b> the morning / afternoon / evening.'},
{t:'mc',q:'We sleep ____ night.',o:['in','at','on','to'],m:['','','',''],a:1,x:'<b>at</b> night.'},
{t:'mc',q:'My dad plays football ____ Saturday.',o:['in','at','on','to'],m:['','','',''],a:2,x:'<b>on</b> + ngày trong tuần: on Saturday.'},
{t:'mc',q:'I watch TV ____ the evening.',o:['in','at','on','to'],m:['','','',''],a:0,x:'<b>in</b> the evening.'},
{t:'mc',q:'There is a party ____ my birthday.',o:['in','at','on','to'],m:['','','',''],a:2,x:'<b>on</b> my birthday.'}
]});

/* 11. READING */
const READ={
 fam:{t:'📖 Reading · My family',h:'Mia’s family',pic:'👧👦👶🐈🐟',text:`Hello! I’m Mia. I’m eight years old. I’ve got a [[brother|anh/em trai]] and a [[sister|chị/em gái]]. My brother’s name is Ben. He is ten. My sister is a [[baby|em bé]]. Her name is Lily.<br><br>We have got a [[cat|con mèo]] and two [[fish|con cá]]. The cat is black and white. Its name is Snowy. It likes sleeping [[under|ở dưới]] my bed!<br><br>In my bedroom, there is a big [[window|cửa sổ]] and there are lots of [[books|sách]]. My favourite colour is [[purple|màu tím]], so my bed is purple too. Our house has got a [[garden|khu vườn]]. There are three [[trees|cây]] in the garden. In the afternoon, Ben and I play football there.`}
};
SEC.push({id:'rd',t:'Reading',ic:'📖',lead:'Bài đọc bên trái, câu hỏi bên phải. Bấm từ gạch chân để nghe + xem nghĩa. Bài đọc dùng lại to be, have got, there is/are, đại từ, giới từ.',qs:[
{rd:'fam',t:'txt',q:'How old is Mia? – She’s ____.',a:['eight','8','eight years old','8 years old'],x:'“I’m eight years old.”'},
{rd:'fam',t:'txt',q:'What’s her brother’s name? – ____',a:['ben'],x:'“My brother’s name is Ben.”'},
{rd:'fam',t:'txt',q:'How many fish have they got? – ____',a:['two','2','two fish','2 fish'],x:'“a cat and two fish”'},
{rd:'fam',t:'txt',q:'What colour is Snowy? – black and ____',a:['white'],x:'“The cat is black and white.”'},
{rd:'fam',t:'txt',q:'Where does Snowy like sleeping? – ____ Mia’s bed',a:['under'],x:'“It likes sleeping under my bed!”'},
{rd:'fam',t:'mc',yn:1,q:'Mia has got two sisters.',o:['yes','no'],a:1,x:'Mia có <b>một</b> anh trai và <b>một</b> em gái.'},
{rd:'fam',t:'mc',yn:1,q:'Lily is a baby.',o:['yes','no'],a:0,x:'“My sister is a baby. Her name is Lily.”'},
{rd:'fam',t:'mc',yn:1,q:'There is a big window in Mia’s bedroom.',o:['yes','no'],a:0,x:'“there is a big window”'},
{rd:'fam',t:'mc',yn:1,q:'Mia’s bed is pink.',o:['yes','no'],a:1,x:'“my bed is <b>purple</b> too.”'},
{rd:'fam',t:'mc',yn:1,q:'There are four trees in the garden.',o:['yes','no'],a:1,x:'“There are <b>three</b> trees in the garden.”'}
]});

/* 12. DICTATION */
const DI=['children','sheep','mice','grandmother','sister','elephant','giraffe','crocodile','window','garden','between','behind','beautiful','purple','women'];
const DIS={children:'There are three children in the garden.',sheep:'The sheep are white.',mice:'Two mice are under the bed.',grandmother:'My grandmother is very happy.',sister:'I have got a sister.',elephant:'This is an elephant.',giraffe:'The giraffe has got a long neck.',crocodile:'Is it a crocodile?',window:'There is a big window in my bedroom.',garden:'We play in the garden.',between:'The dog is between the trees.',behind:'The cat is behind the tree.',beautiful:'Her kite is beautiful.',purple:'My bed is purple.',women:'Those women are teachers.'};
const DIP={children:'🧒🧒',sheep:'🐑',mice:'🐭🐭',grandmother:'👵',sister:'👧',elephant:'🐘',giraffe:'🦒',crocodile:'🐊',window:'🪟',garden:'🏡',between:'⚽',behind:'🌳',beautiful:'🌸',purple:'🟣',women:'👩👩'};
SEC.push({id:'dic',t:'Nghe & viết',ic:'🎤',lead:'Chính tả: bấm 🔊 nghe từ + câu ví dụ, gõ lại từ cho đúng. Từ sai sẽ vào phần “Sửa lỗi ×12”.',
 qs:DI.map((w,i)=>({t:'dict',w,s:DIS[w],q:`Word ${i+1}`,x:`<b>${w}</b> – ${w.toUpperCase().split('').join(' ')}`}))});

/* tranh căn phòng cho phần There is / are */
const SCENE={
 room:{bg:'linear-gradient(#fff3d6 0 62%,#d9a066 62%)',h:15,items:[['🪟',16,28,1.6],['🕰️',48,16,.9],['🛏️',22,72,2.8],['🐈',26,64,.85],['svg:table',68,70,4],['📕',60,52,.6],['📗',68,52,.6],['📘',76,52,.6],['⚽',68,86,.75],['🛋️',92,72,1.6],['🌼',34,88,.5],['🌼',40,92,.5],['🌼',46,88,.5],['🌼',52,92,.5]]}
};

/* ===== GHI NHỚ (giải thích ngắn) ===== */
const NOTES={
nou:`<table><tr><th>Cách đổi sang số nhiều</th><th>Ví dụ</th></tr>
<tr><td>Thêm <b>-s</b> (đa số)</td><td>{{a cat → two cats}} · dog → dogs · book → books</td></tr>
<tr><td>Tận cùng <b>-s, -x, -ch, -sh</b> và tomato, potato → thêm <b>-es</b></td><td>{{a box → two boxes}} · bus → buses · watch → watches · tomato → tomatoes</td></tr>
<tr><td>Phụ âm + <b>y</b> → bỏ y, thêm <b>-ies</b></td><td>{{a baby → two babies}} · family → families</td></tr>
<tr><td>⭐ Đặc biệt (phải học thuộc)</td><td>{{man → men}} · woman → women · child → children · person → people · foot → feet · mouse → mice · {{fish → fish}} · sheep → sheep</td></tr></table>
<p>✦ Số ít đi với <b>is</b>, số nhiều đi với <b>are</b>: {{The cat is small.}} {{The cats are small.}}</p>`,
art:`<table><tr><th>a / an / the / some</th><th>Gần ✋</th><th>Xa 👉</th></tr>
<tr><td><b>a</b> + phụ âm: {{a dog}} · <b>an</b> + nguyên âm a e i o u: {{an apple}}, an egg, an ice cream, an orange, an umbrella<br><b>the</b> = cái đã biết / duy nhất: {{the sun}}<br><b>some</b> + số nhiều / không đếm được: {{some crayons}}, some water</td>
<td>1 vật: {{This is a pen.}}<br>nhiều vật: {{These are pens.}}</td><td>1 vật: {{That is a kite.}}<br>nhiều vật: {{Those are birds.}}</td></tr></table>
<p>✦ Xét âm của từ <b>đứng ngay sau</b>: an orange nhưng <b>a</b> big orange.</p>`,
pro:`<table><tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Tính từ sở hữu</th><th>Đại từ sở hữu</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
<p>✦ Chủ ngữ đứng <b>đầu câu</b>: {{She is my friend.}} · Tân ngữ đứng <b>sau động từ / giới từ</b>: {{I like her.}} {{Look at me!}}<br>✦ Đại từ sở hữu đứng <b>một mình</b>: {{Is this your pen? Yes, it's mine.}}</p>`,
adj:`<table><tr><th>Tính từ</th><th>Tính từ sở hữu + danh từ</th></tr>
<tr><td>Trước danh từ: {{a big dog}} · {{a happy girl}}<br>Sau to be: {{The dog is big.}}<br>⚠ Tính từ <b>không thêm s</b>: red cars ✓ (reds cars ✗)</td>
<td>my · your · his · her · its · our · their<br>{{This is my bag.}} · {{Its tail is long.}}<br>Tên + <b>’s</b>: {{Anna's bag}} = cặp của Anna · {{Whose book is this?}}</td></tr></table>
<p>✦ <b>its</b> (của nó) ≠ <b>it’s</b> (= it is) · <b>their</b> (của họ) ≠ <b>there</b> (ở đó)</p>`,
tb:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi – trả lời ngắn</th></tr>
<tr><td>I <b>am</b> (I’m)</td><td>I <b>am not</b> (I’m not)</td><td>{{Are you happy? Yes, I am.}} / No, I’m not.</td></tr>
<tr><td>He / She / It <b>is</b> (’s)</td><td>He <b>is not</b> (isn’t)</td><td>{{Is it a cat? Yes, it is.}} / No, it isn’t.</td></tr>
<tr><td>You / We / They <b>are</b> (’re)</td><td>They <b>are not</b> (aren’t)</td><td>{{Are they your books? No, they aren't.}}</td></tr></table>
<p>✦ Dùng to be để nói tên, tuổi, cảm xúc, màu sắc, vị trí: {{I'm eight.}} {{The frog is green.}} {{The ball is under the bed.}}</p>`,
hg:`<table><tr><th></th><th>I / You / We / They</th><th>He / She / It</th></tr>
<tr><td>Khẳng định</td><td>{{I have got a dog.}} (I’ve got)</td><td>{{She has got a cat.}} (She’s got)</td></tr>
<tr><td>Phủ định</td><td>{{We haven't got a car.}}</td><td>{{It hasn't got legs.}}</td></tr>
<tr><td>Câu hỏi</td><td>{{Have you got a pet? Yes, I have.}} / No, I haven’t.</td><td>{{Has he got a bike? No, he hasn't.}}</td></tr></table>
<p>✦ Câu hỏi: đưa <b>Have / Has</b> lên đầu, <b>got</b> vẫn ở sau chủ ngữ.</p>`,
th:`<table><tr><th>1 vật</th><th>Nhiều vật</th></tr>
<tr><td>{{There is a clock on the wall.}}<br>There isn’t a dog.<br>{{Is there a ball? Yes, there is.}}</td><td>{{There are three books on the table.}}<br>There aren’t any lamps.<br>{{Are there any cats? No, there aren't.}}</td></tr></table>
<p>✦ Hỏi số lượng: {{How many books are there?}} → There are three. · lots of + số nhiều → There <b>are</b>.</p>`,
pre:`<table><tr><th>Vị trí</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>in</b></td><td>ở trong</td><td>{{The ball is in the box.}}</td></tr><tr><td><b>on</b></td><td>ở trên (chạm mặt)</td><td>{{The cat is on the table.}}</td></tr>
<tr><td><b>under</b></td><td>ở dưới</td><td>{{The cat is under the table.}}</td></tr><tr><td><b>next to</b></td><td>bên cạnh</td><td>{{The dog is next to the cat.}}</td></tr>
<tr><td><b>between</b> … and …</td><td>ở giữa hai vật</td><td>{{The mouse is between the cat and the dog.}}</td></tr>
<tr><td><b>in front of</b></td><td>phía trước</td><td>{{The bike is in front of the house.}}</td></tr><tr><td><b>behind</b></td><td>phía sau</td><td>{{The cat is behind the tree.}}</td></tr></table>
<p>⭐ Thời gian: <b>in</b> the morning / afternoon / evening · <b>at</b> night · <b>on</b> Saturday, on my birthday</p>`
};

const ORDER=['voc','spl','nou','art','pro','adj','tb','hg','th','pre','rd','dic'];
SEC.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
return {LESSON,TOP,VOCAB,SEC,READ,SCENE,NOTES};
})();
