/* Present Simple · nội dung. Quy ước: đáp án đúng của mc/two luôn viết ĐẦU TIÊN, core.js tự xáo vị trí.
   mc(câu,[đúng,sai,sai,sai],nghĩa,giải thích) · two(câu,[đúng,sai],…) · ty(câu có (gợi ý),[đáp án],…)
   or(câu đúng,nghĩa,giải thích,[cách khác]) · fx(câu sai,từ sai,[từ đúng],…) · tf(câu,đúng?,câu sửa,…)
   so(cụm,cột đúng,nghĩa,giải thích) · ma([[en,vi],…]) · wr(yêu cầu,đề,[đáp án],gợi ý,nghĩa,giải thích) */
(()=>{
const mc=(q,o,v,g,x)=>({t:'mc',q,o,v,g,...x}),two=(q,o,v,g,x)=>({t:'two',q,o,v,g,...x}),ty=(q,a,v,g,x)=>({t:'ty',q,a,v,g,...x}),
or=(s,v,g,alt)=>({t:'or',s,v,g,alt:alt||[]}),fx=(q,w,a,v,g)=>({t:'fx',q,w,a,v,g}),tf=(q,a,k,v,g,x)=>({t:'tf',q,a,k,v,g,...x}),
so=(q,c,v,g)=>({t:'so',q,c,v,g}),ma=p=>({t:'ma',p}),wr=(lab,q,a,h,v,g)=>({t:'wr',lab,q,a,h,v,g});
const VN='Viết sang tiếng Anh',NEG='Viết thành câu phủ định (không)',ASK='Viết thành câu hỏi (…không?)',BOLD='Đặt câu hỏi cho phần in đậm',ADV='Viết lại câu với từ trong ngoặc';

/* động từ: [V, V-s/es, IPA, nghĩa, hình] */
const VERBS=[
['go','goes','/ɡəʊ/','đi','🚶'],['get up','gets up','/ˌɡet ˈʌp/','thức dậy','⏰'],['have','has','/hæv/','có','🎒'],['do','does','/duː/','làm','✍️'],['study','studies','/ˈstʌdi/','học','📚'],['read','reads','/riːd/','đọc','📖'],
['write','writes','/raɪt/','viết','✏️'],['watch','watches','/wɒtʃ/','xem','📺'],['play','plays','/pleɪ/','chơi','⚽'],['listen','listens','/ˈlɪsn/','nghe','🎧'],['eat','eats','/iːt/','ăn','🍚'],['drink','drinks','/drɪŋk/','uống','🥛'],
['cook','cooks','/kʊk/','nấu ăn','🍳'],['wash','washes','/wɒʃ/','rửa, giặt','🧼'],['brush','brushes','/brʌʃ/','chải, đánh (răng)','🪥'],['clean','cleans','/kliːn/','dọn sạch','🧹'],['help','helps','/help/','giúp đỡ','🤝'],['teach','teaches','/tiːtʃ/','dạy','👩‍🏫'],
['work','works','/wɜːk/','làm việc','💼'],['live','lives','/lɪv/','sống','🏡'],['like','likes','/laɪk/','thích','❤️'],['want','wants','/wɒnt/','muốn','🎁'],['know','knows','/nəʊ/','biết','💡'],['speak','speaks','/spiːk/','nói','💬'],
['walk','walks','/wɔːk/','đi bộ','👟'],['ride','rides','/raɪd/','đi, cưỡi (xe đạp, ngựa)','🚲'],['swim','swims','/swɪm/','bơi','🏊'],['run','runs','/rʌn/','chạy','🏃'],['sleep','sleeps','/sliːp/','ngủ','😴'],['fly','flies','/flaɪ/','bay','🦅'],
['start','starts','/stɑːt/','bắt đầu','🚦'],['finish','finishes','/ˈfɪnɪʃ/','kết thúc, làm xong','🏁'],['visit','visits','/ˈvɪzɪt/','đến thăm','🚪'],['wear','wears','/weə/','mặc, đội, mang','🧢'],['buy','buys','/baɪ/','mua','🛒'],['carry','carries','/ˈkæri/','mang, vác','📦']];
const vm=i=>ma(VERBS.slice(i,i+6).map(v=>[v[0],v[3]]));

/* nghĩa của các đáp án (cô bấm mới hiện) */
const DIC={'every day':'mỗi ngày','now':'bây giờ','yesterday':'hôm qua','tomorrow':'ngày mai','usually':'thường thường','at the moment':'ngay lúc này','last night':'tối hôm qua','next week':'tuần sau',
'i walk to school every day.':'Mình đi bộ đến trường mỗi ngày.','i am walking to school now.':'Bây giờ mình đang đi bộ đến trường.','i walked to school yesterday.':'Hôm qua mình đã đi bộ đến trường.','i will walk to school tomorrow.':'Ngày mai mình sẽ đi bộ đến trường.',
she:'cô ấy, bà ấy',he:'anh ấy, ông ấy',it:'nó (1 vật, 1 con vật)',they:'họ, chúng nó',we:'chúng ta, chúng tôi',you:'bạn, các bạn',i:'tôi, mình',
always:'luôn luôn',often:'thường',sometimes:'thỉnh thoảng',rarely:'hiếm khi',never:'không bao giờ',
where:'ở đâu',when:'khi nào',who:'ai',what:'cái gì, gì',why:'tại sao',how:'bằng cách nào, như thế nào','what time':'mấy giờ','how often':'bao lâu một lần',
is:'thì, là (he/she/it)',are:'thì, là (you/we/they)',am:'thì, là (I)',do:'trợ động từ (I/you/we/they)',does:'trợ động từ (he/she/it)',has:'có (he/she/it)',"don't":'không (I/you/we/they)',"doesn't":'không (he/she/it)',"aren't":'không thì, không là (you/we/they)',"isn't":'không thì, không là (he/she/it)',
'i do':'tôi có','i am':'tôi là, tôi thì','i does':'sai: I đi với do','i play':'tôi chơi','you do':'bạn có',"she doesn't":'cô ấy không',"she don't":'sai: she đi với doesn’t',"she isn't":'cô ấy không là, không thì','she not':'sai: thiếu trợ động từ',"they don't":'họ không',"they doesn't":'sai: they đi với don’t',"they aren't":'họ không là, không thì',"we don't":'chúng tôi không',
"doesn't play":'không chơi (he/she/it)',"don't play":'không chơi (I/you/we/they)',"doesn't plays":'sai: sau doesn’t là V nguyên mẫu',"isn't play":'sai: is không đi với V nguyên mẫu',
"don't work":'không làm việc (I/you/we/they)',"doesn't work":'không làm việc (he/she/it)',"don't works":'sai: sau don’t là V nguyên mẫu',"aren't work":'sai: are không đi với V nguyên mẫu',
"doesn't drink":'không uống (he/she/it)',"don't drink":'không uống (I/you/we/they)',"doesn't drinks":'sai: sau doesn’t là V nguyên mẫu',"isn't drink":'sai: is không đi với V nguyên mẫu',
'does … drink':'câu hỏi với he/she/it','do … drink':'câu hỏi với I/you/we/they','does … drinks':'sai: có Does thì bỏ -s','is … drink':'sai: is không đi với V nguyên mẫu',
'is never':'không bao giờ (đứng sau is)','never is':'sai vị trí','does never':'sai: late là tính từ','never does':'sai: late là tính từ',
'at half past five':'lúc 5 giờ 30','at five o’clock':'lúc 5 giờ','at six o’clock':'lúc 6 giờ','at half past six':'lúc 6 giờ 30','he walks.':'Bạn ấy đi bộ.','by bus.':'Bằng xe buýt.','by bike.':'Bằng xe đạp.','by car.':'Bằng xe hơi.','to the library':'đến thư viện','to the park':'đến công viên','to the market':'đến chợ','to the cinema':'đến rạp phim','five':'5','four':'4','six':'6','three':'3',
wash:'rửa, giặt, gội (V nguyên mẫu)',washs:'sai chính tả',washes:'rửa, giặt, gội (he/she/it)',rise:'mọc (V nguyên mẫu)',rises:'mọc (he/she/it)'};

const P1=`<p><s0>My name is Nam.</s0> <s1>I am eleven years old and I live in a small [village|ngôi làng] near Hoi An.</s1></p><p><s2>I [get up|thức dậy] at half past five every day.</s2> <s3>I usually have [noodles|mì, bún, phở] for [breakfast|bữa sáng].</s3> <s4>My school is [near|gần] my house, so I walk to school with my sister, Lan.</s4> <s5>We have five [lessons|tiết học] in the morning.</s5></p><p><s6>After school, I play football with my friends, but Lan doesn’t like football.</s6> <s7>She goes to the [library|thư viện] and reads books.</s7></p><p><s8>In the evening, my mother cooks dinner and I [wash the dishes|rửa chén].</s8> <s9>I never go to bed [late|trễ, muộn].</s9></p>`;
const P2=`<p>This is my [aunt|cô, dì], Hoa. She {1} (be) a doctor. She {2} (work) in a big [hospital|bệnh viện] in Can Tho.</p><p>Every morning, she {3} (get) up at five and {4} (have) breakfast with her two children. The children {5} (go) to school at half past six. Aunt Hoa {6} (not / drive) to work. She rides a [motorbike|xe máy].</p><p>She usually {7} (finish) work at five o’clock. In the evening, she teaches her children English. They {8} (not / watch) TV on school nights, but they {9} (watch) [cartoons|phim hoạt hình] on Saturday.</p><p>{10} (you / like) my aunt? I think she is great!</p>`;

const F=(...b)=>b;
window.LESSON={key:'gn-present-simple',title:'Hiện tại đơn',en:'Present Simple',VERBS,DIC,stages:[
{n:'Động từ hay gặp',e:'36 verbs',ins:'Nối từ tiếng Anh với nghĩa',cards:[
 {h:'Động từ là từ chỉ HÀNH ĐỘNG',ex:[['I <b>play</b> football.','Mình chơi đá bóng.'],['I <b>read</b> books.','Mình đọc sách.']],n:'Câu nào cũng cần động từ. Mình ôn lại 36 từ hay gặp nhất nha!'}],
 items:[vm(0),vm(6),vm(12),vm(18),vm(24),vm(30)]},

{n:'Khi nào dùng?',e:'When to use',cols:['Thói quen','Sự thật'],cards:[
 {h:'Dùng cho THÓI QUEN',sub:'việc lặp đi lặp lại',ex:[['I <b>go</b> to school every day.','Mình đi học mỗi ngày.']]},
 {h:'Dùng cho SỰ THẬT',sub:'việc lúc nào cũng đúng',ex:[['The sun <b>rises</b> in the east.','Mặt trời mọc ở hướng đông.']]},
 {h:'Từ dấu hiệu',list:[['always','luôn luôn'],['usually','thường thường'],['often','thường'],['sometimes','thỉnh thoảng'],['never','không bao giờ'],['every day','mỗi ngày']],n:'Thấy các từ này, nghĩ ngay đến hiện tại đơn.'}],
 items:[
 so('I brush my teeth every morning.',0,'Mình đánh răng mỗi buổi sáng.','every morning (mỗi buổi sáng) → việc lặp lại → thói quen.'),
 so('Fish live in water.',1,'Cá sống dưới nước.','Lúc nào cũng đúng → sự thật.'),
 so('We play football every Sunday.',0,'Chúng mình đá bóng mỗi Chủ nhật.','every Sunday → việc lặp lại → thói quen.'),
 so('Birds have two wings.',1,'Chim có hai cánh.','Lúc nào cũng đúng → sự thật.'),
 so('My father drinks coffee every day.',0,'Ba mình uống cà phê mỗi ngày.','every day → việc lặp lại → thói quen.'),
 so('The sun rises in the east.',1,'Mặt trời mọc ở hướng đông.','Lúc nào cũng đúng → sự thật.'),
 ma([['always','luôn luôn'],['usually','thường thường'],['sometimes','thỉnh thoảng'],['never','không bao giờ'],['every day','mỗi ngày'],['every week','mỗi tuần']]),
 mc('Từ nào là dấu hiệu của thì hiện tại đơn?',['every day','now','yesterday','tomorrow'],'','every day = mỗi ngày → việc lặp lại → hiện tại đơn.',{vq:1}),
 mc('Từ nào là dấu hiệu của thì hiện tại đơn?',['usually','at the moment','last night','next week'],'','usually = thường thường → thói quen → hiện tại đơn.',{vq:1}),
 mc('Câu nào nói về THÓI QUEN?',['I walk to school every day.','I am walking to school now.','I walked to school yesterday.','I will walk to school tomorrow.'],'Mình đi bộ đến trường mỗi ngày.','Có every day → việc lặp lại.',{vq:1})]},

{n:'Chủ ngữ là ai?',e:'Who is the subject?',cols:['He / She / It','I / You / We / They'],cards:[
 {h:'Có 2 nhóm chủ ngữ',two:[['He / She / It','1 người, 1 vật','động từ <b>thêm s / es</b>'],['I / You / We / They','I, You hoặc từ 2 người trở lên','động từ <b>giữ nguyên</b>']]},
 {h:'Đổi về 1 trong 7 từ này trước',list:[['my mother','she'],['Nam','he'],['the cat','it'],['Nam and Mai','they'],['my friends','they'],['Lan and I','we']],n:'Hỏi mình: có MẤY người? Là nam, nữ, hay con vật, đồ vật?'}],
 items:[
 so('my mother',0,'mẹ mình','my mother = she (1 người nữ).'),so('my parents',1,'ba mẹ mình','parents = 2 người → they.'),so('Nam',0,'bạn Nam','Nam = he (1 bạn nam).'),so('Nam and Mai',1,'Nam và Mai','Có "and" → 2 người → they.'),
 so('the dog',0,'con chó','1 con vật → it.'),so('the students',1,'các bạn học sinh','students có -s → nhiều người → they.'),so('our teacher',0,'cô giáo hoặc thầy giáo của chúng mình','1 người → he hoặc she.'),so('my brother and I',1,'anh trai và mình','Có "and I" → chúng mình → we.'),
 so('Lan’s cat',0,'con mèo của Lan','Nói về 1 con mèo → it.'),so('her friends',1,'những người bạn của cô ấy','friends có -s → nhiều người → they.'),
 mc('my sister = ?',['she','he','they','it'],'chị gái, em gái mình','1 người nữ → she.'),
 mc('Tom and Peter = ?',['they','he','we','you'],'Tom và Peter','2 người, không có mình trong đó → they.'),
 mc('my brother and I = ?',['we','they','I','he'],'anh trai và mình','Có mình (I) trong đó → we.'),
 mc('the book = ?',['it','they','he','she'],'quyển sách','1 đồ vật → it.')]},

{n:'He, She, It: thêm -s',e:'Add -s',cards:[
 {h:'He / She / It → thêm S',f:F(['He / She / It','s'],['V + s','v'],['…','r']),ex:[['She <b>plays</b> football.','Bạn ấy chơi đá bóng.'],['Nam <b>reads</b> books.','Nam đọc sách.']]},
 {h:'I / You / We / They → giữ nguyên',f:F(['I / You / We / They','s'],['V','v'],['…','r']),ex:[['I <b>play</b> football.','Mình chơi đá bóng.'],['They <b>read</b> books.','Họ đọc sách.']]}],
 items:[
 two('I ___ milk every morning.',['drink','drinks'],'Mình uống sữa mỗi buổi sáng.','I → động từ giữ nguyên: drink.'),
 two('My father ___ coffee every morning.',['drinks','drink'],'Ba mình uống cà phê mỗi buổi sáng.','My father = he → thêm -s: drinks.'),
 two('They ___ football after school.',['play','plays'],'Họ đá bóng sau giờ học.','They → động từ giữ nguyên: play.'),
 two('The cat ___ fish.',['eats','eat'],'Con mèo ăn cá.','The cat = it → thêm -s: eats.'),
 mc('Mai ___ to music every evening.',['listens','listen','listening','to listen'],'Mai nghe nhạc mỗi tối.','Mai = she → thêm -s: listens.'),
 mc('We ___ in a small village.',['live','lives','living','to live'],'Chúng mình sống ở một ngôi làng nhỏ.','We → động từ giữ nguyên: live.'),
 mc('My brother ___ his bike to school.',['rides','ride','riding','to ride'],'Anh trai mình đi xe đạp đến trường.','My brother = he → thêm -s: rides.'),
 mc('Nam and Phong ___ every Sunday.',['swim','swims','swimming','to swim'],'Nam và Phong bơi mỗi Chủ nhật.','Nam and Phong = they → giữ nguyên: swim.'),
 ty('My mother ___ (cook) dinner every day.',['cooks'],'Mẹ mình nấu bữa tối mỗi ngày.','My mother = she → cooks.'),
 ty('The students ___ (read) books in the library.',['read'],'Các bạn học sinh đọc sách trong thư viện.','The students = they → giữ nguyên: read.'),
 ty('Tom ___ (help) his mum every Saturday.',['helps'],'Tom giúp mẹ mỗi thứ Bảy.','Tom = he → helps.'),
 ty('My grandparents ___ (live) in Hue.',['live'],'Ông bà mình sống ở Huế.','My grandparents = they → giữ nguyên: live.')]},

{n:'Khi nào -es, -ies, has?',m:'-es, -ies, has',e:'-es · -ies · has',cols:['+ s','+ es','y → ies'],cards:[
 {h:'Đuôi  o · s · x · z · ch · sh  → thêm ES',list:[['go','goes'],['do','does'],['fix','fixes'],['watch','watches'],['wash','washes'],['teach','teaches']]},
 {h:'Phụ âm + Y → đổi Y thành IES',list:[['study','studies'],['fly','flies'],['carry','carries']],n:'Trước y là a, e, o, u thì chỉ thêm s: play → plays, buy → buys.'},
 {h:'HAVE là đặc biệt',list:[['I have','mình có'],['She has','cô ấy có']],ex:[['She <b>has</b> a new bike.','Bạn ấy có một chiếc xe đạp mới.']]}],
 items:[
 so('go',1,'đi','Đuôi o → goes.'),so('read',0,'đọc','Từ bình thường → reads.'),so('watch',1,'xem','Đuôi ch → watches.'),so('study',2,'học','d là phụ âm + y → studies.'),
 so('play',0,'chơi','Trước y là a → chỉ thêm s: plays.'),so('wash',1,'rửa, giặt','Đuôi sh → washes.'),so('fly',2,'bay','l là phụ âm + y → flies.'),so('buy',0,'mua','Trước y là u → chỉ thêm s: buys.'),
 ty('Nam ___ (go) to school by bus.',['goes'],'Nam đi học bằng xe buýt.','Nam = he; đuôi o → goes.'),
 ty('My sister ___ (watch) TV after dinner.',['watches'],'Chị mình xem TV sau bữa tối.','My sister = she; đuôi ch → watches.'),
 ty('He ___ (study) English every evening.',['studies'],'Cậu ấy học tiếng Anh mỗi tối.','He; phụ âm + y → studies.'),
 ty('She ___ (have) a new bike.',['has'],'Cô ấy có một chiếc xe đạp mới.','She + have → has.'),
 ty('Miss Lan ___ (teach) maths.',['teaches'],'Cô Lan dạy toán.','Miss Lan = she; đuôi ch → teaches.'),
 ty('My mum ___ (wash) the dishes every evening.',['washes'],'Mẹ mình rửa chén mỗi tối.','My mum = she; đuôi sh → washes.')]},

{n:'Câu khẳng định',e:'Positive sentences',cards:[
 {h:'Làm đúng 2 bước',steps:['Tìm chủ ngữ: ai làm?','He / She / It? → thêm s / es. Còn lại → giữ nguyên.'],ex:[['Peter <b>watches</b> TV.','Peter xem TV.'],['Peter and his sister <b>watch</b> TV.','Peter và em gái xem TV.']]}],
 items:[
 mc('Peter and his sister ___ TV on Sundays.',['watch','watches','watching','to watch'],'Peter và em gái xem TV vào Chủ nhật.','2 người = they → giữ nguyên: watch.'),
 mc('The film ___ at seven o’clock.',['starts','start','starting','to start'],'Bộ phim bắt đầu lúc 7 giờ.','The film = it → starts.'),
 mc('My dog ___ under my bed.',['sleeps','sleep','sleeping','to sleep'],'Con chó của mình ngủ dưới giường của mình.','My dog = it → sleeps.'),
 mc('The boys ___ to school.',['walk','walks','walking','to walk'],'Các bạn nam đi bộ đến trường.','The boys = they → giữ nguyên: walk.'),
 ty('Mr Minh ___ (speak) English very well.',['speaks'],'Thầy Minh nói tiếng Anh rất giỏi.','Mr Minh = he → speaks.'),
 ty('I ___ (do) my homework after dinner.',['do'],'Mình làm bài tập sau bữa tối.','I → giữ nguyên: do.'),
 ty('She ___ (do) her homework after dinner.',['does'],'Cô ấy làm bài tập sau bữa tối.','She; đuôi o → does.'),
 ty('The man ___ (carry) a big bag every day.',['carries'],'Người đàn ông mang một cái túi to mỗi ngày.','The man = he; phụ âm + y → carries.'),
 ty('We ___ (have) six lessons on Monday.',['have'],'Chúng mình có 6 tiết học vào thứ Hai.','We → giữ nguyên: have.'),
 or('My brother goes to school by bike.','Anh mình đi học bằng xe đạp.','Chủ ngữ + động từ + nơi chốn + bằng xe gì.'),
 or('They have lunch at school.','Họ ăn trưa ở trường.','Chủ ngữ + động từ + cái gì + ở đâu.'),
 or('Lan brushes her teeth twice a day.','Lan đánh răng 2 lần một ngày.','Lan = she; đuôi sh → brushes.',['Twice a day Lan brushes her teeth.'])]},

{n:'Câu phủ định',e:'don’t · doesn’t',cards:[
 {h:'I / You / We / They + DON’T',f:F(['I / You / We / They','s'],['don’t','x'],['V','v']),ex:[['I <b>don’t like</b> coffee.','Mình không thích cà phê.']]},
 {h:'He / She / It + DOESN’T',f:F(['He / She / It','s'],['doesn’t','x'],['V','v']),ex:[['She <b>doesn’t like</b> coffee.','Cô ấy không thích cà phê.']]},
 {h:'Chữ S đã nhảy vào doe<u>s</u>n’t',jump:['She likes coffee.','She doesn’t like coffee.'],n:'Có doesn’t rồi thì động từ KHÔNG còn s / es nữa.'}],
 items:[
 two('I ___ like coffee.',['don’t','doesn’t'],'Mình không thích cà phê.','I → don’t.'),
 two('My sister ___ like coffee.',['doesn’t','don’t'],'Chị mình không thích cà phê.','My sister = she → doesn’t.'),
 two('They ___ live here.',['don’t','doesn’t'],'Họ không sống ở đây.','They → don’t.'),
 two('He doesn’t ___ TV.',['watch','watches'],'Cậu ấy không xem TV.','Sau doesn’t → động từ nguyên mẫu: watch.'),
 mc('Nam ___ football.',['doesn’t play','don’t play','doesn’t plays','isn’t play'],'Nam không chơi đá bóng.','Nam = he → doesn’t + V nguyên mẫu.'),
 mc('My parents ___ on Sundays.',['don’t work','doesn’t work','don’t works','aren’t work'],'Ba mẹ mình không làm việc vào Chủ nhật.','My parents = they → don’t + V nguyên mẫu.'),
 ty('She ___ (not / eat) meat.',['doesn’t eat'],'Cô ấy không ăn thịt.','She → doesn’t + eat.'),
 ty('We ___ (not / go) to school on Sunday.',['don’t go'],'Chúng mình không đi học vào Chủ nhật.','We → don’t + go.'),
 ty('The dog ___ (not / like) cats.',['doesn’t like'],'Con chó không thích mèo.','The dog = it → doesn’t + like.'),
 ty('I ___ (not / know) the answer.',['don’t know'],'Mình không biết câu trả lời.','I → don’t + know.'),
 wr(NEG,'He drinks milk.',['He doesn’t drink milk.'],'doesn’t + V nguyên mẫu','Cậu ấy không uống sữa.','He → doesn’t; drinks bỏ -s → drink.'),
 wr(NEG,'She has a bike.',['She doesn’t have a bike.'],'has → have','Cô ấy không có xe đạp.','She → doesn’t; has trở về have.'),
 wr(NEG,'They get up early.',['They don’t get up early.'],'don’t + V nguyên mẫu','Họ không dậy sớm.','They → don’t + get up.'),
 or('Tom doesn’t have a sister.','Tom không có chị em gái.','Chủ ngữ + doesn’t + V nguyên mẫu.')]},

{n:'Câu hỏi Do / Does',e:'Yes / No questions',cards:[
 {h:'DO + I / you / we / they + V ?',f:F(['Do','x'],['you','s'],['V','v'],['…?','r']),ex:[['<b>Do</b> you <b>like</b> fish?','Bạn có thích cá không?']]},
 {h:'DOES + he / she / it + V ?',f:F(['Does','x'],['she','s'],['V','v'],['…?','r']),ex:[['<b>Does</b> she <b>like</b> fish?','Cô ấy có thích cá không?']],n:'Có Does rồi thì động từ KHÔNG còn s / es.'},
 {h:'Trả lời ngắn: hỏi gì đáp nấy',ex:[['Do you like fish? – Yes, I <b>do</b>.','Có.'],['Does she like fish? – No, she <b>doesn’t</b>.','Không.']]}],
 items:[
 two('___ you like ice cream?',['Do','Does'],'Bạn có thích kem không?','you → Do.'),
 two('___ your brother play chess?',['Does','Do'],'Anh trai bạn có chơi cờ không?','your brother = he → Does.'),
 two('___ they live in Da Nang?',['Do','Does'],'Họ có sống ở Đà Nẵng không?','they → Do.'),
 two('Does she ___ to school by bus?',['go','goes'],'Cô ấy có đi học bằng xe buýt không?','Có Does → động từ nguyên mẫu: go.'),
 mc('___ your father ___ coffee?',['Does … drink','Do … drink','Does … drinks','Is … drink'],'Ba bạn có uống cà phê không?','your father = he → Does + V nguyên mẫu.',{full:'Does your father drink coffee?'}),
 mc('Do you play badminton? – Yes, ___.',['I do','I am','I does','I play'],'Bạn có chơi cầu lông không? – Có.','Hỏi Do you → đáp Yes, I do.'),
 mc('Does Mai have a cat? – No, ___.',['she doesn’t','she don’t','she isn’t','she not'],'Mai có nuôi mèo không? – Không.','Hỏi Does Mai → đáp No, she doesn’t.'),
 mc('Do your parents work on Saturday? – No, ___.',['they don’t','they doesn’t','they aren’t','we don’t'],'Ba mẹ bạn có làm việc thứ Bảy không? – Không.','your parents = they → No, they don’t.'),
 wr(ASK,'She likes music.',['Does she like music?'],'Does … V nguyên mẫu','Cô ấy có thích âm nhạc không?','She → Does; likes bỏ -s → like.'),
 wr(ASK,'They play volleyball.',['Do they play volleyball?'],'Do … V','Họ có chơi bóng chuyền không?','They → Do.'),
 wr(ASK,'He goes to bed early.',['Does he go to bed early?'],'Does … V nguyên mẫu','Cậu ấy có đi ngủ sớm không?','He → Does; goes trở về go.'),
 or('Do you help your mother?','Bạn có giúp mẹ không?','Do + chủ ngữ + V.'),
 or('Does Peter speak Vietnamese?','Peter có nói tiếng Việt không?','Does + chủ ngữ + V nguyên mẫu.')]},

{n:'am / is / are hay do / does?',m:'be hay do / does?',e:'Be or do?',cards:[
 {h:'Có ĐỘNG TỪ (like, go, play…) → do / does',ex:[['<b>Do</b> you <b>like</b> fish?','Bạn có thích cá không?'],['She <b>doesn’t like</b> fish.','Cô ấy không thích cá.']]},
 {h:'Có TÍNH TỪ, DANH TỪ, NƠI CHỐN → am / is / are',ex:[['She <b>is</b> tall.','Cô ấy cao.'],['He <b>is</b> a student.','Cậu ấy là học sinh.'],['They <b>are</b> at home.','Họ ở nhà.']]},
 {h:'Đừng để 2 bạn này đứng cạnh nhau',jump:['I am go to school.','I go to school.'],n:'am / is / are KHÔNG đứng cạnh động từ nguyên mẫu.'}],
 items:[
 two('She ___ tall.',['is','does'],'Cô ấy cao.','tall là tính từ → is.'),
 two('___ you like fish?',['Do','Are'],'Bạn có thích cá không?','like là động từ → Do.'),
 two('___ you tired?',['Are','Do'],'Bạn có mệt không?','tired là tính từ → Are.'),
 two('He ___ not at home.',['is','does'],'Cậu ấy không có ở nhà.','at home là nơi chốn → is.'),
 two('They ___ not play chess.',['do','are'],'Họ không chơi cờ.','play là động từ → do not.'),
 mc('My brother ___ twelve years old.',['is','are','does','has'],'Anh mình 12 tuổi.','Nói tuổi dùng am / is / are. My brother = he → is.'),
 mc('I ___ a student in grade 6.',['am','is','are','do'],'Mình là học sinh lớp 6.','a student là danh từ; I → am.'),
 mc('___ Lan and Mai good friends?',['Are','Is','Do','Does'],'Lan và Mai có phải là bạn thân không?','good friends là danh từ; 2 người → Are.'),
 mc('___ your mother cook every day?',['Does','Is','Do','Are'],'Mẹ bạn có nấu ăn mỗi ngày không?','cook là động từ; your mother = she → Does.'),
 tf('I am go to school by bus.',false,'I go to school by bus.','Mình đi học bằng xe buýt.','am không đứng cạnh động từ go.'),
 tf('We are happy today.',true,'We are happy today.','Hôm nay chúng mình vui.','happy là tính từ → are là đúng.'),
 tf('She does hungry.',false,'She is hungry.','Cô ấy đói bụng.','hungry là tính từ → is.'),
 fx('Are you like music?','Are',['Do'],'Bạn có thích âm nhạc không?','like là động từ → Do.'),
 fx('Does he a doctor?','Does',['Is'],'Ông ấy có phải là bác sĩ không?','a doctor là danh từ → Is.')]},

{n:'always, usually, never…',m:'always, never…',e:'Adverbs of frequency',cards:[
 {h:'Bao nhiêu lần?',bars:[['always','luôn luôn',100],['usually','thường thường',80],['often','thường',60],['sometimes','thỉnh thoảng',40],['rarely','hiếm khi',15],['never','không bao giờ',0]]},
 {h:'Đứng TRƯỚC động từ thường',f:F(['She','s'],['always','x'],['gets up','v'],['early','r']),ex:[['She <b>always</b> gets up early.','Cô ấy luôn dậy sớm.']]},
 {h:'Đứng SAU am / is / are',f:F(['He','s'],['is','v'],['never','x'],['late','r']),ex:[['He is <b>never</b> late.','Cậu ấy không bao giờ trễ.']]}],
 items:[
 mc('I don’t like milk. I ___ drink it.',['never','always','usually','often'],'Mình không thích sữa. Mình không bao giờ uống nó.','Không thích → never (0%).'),
 mc('Nam swims seven days a week. He ___ swims.',['always','never','rarely','sometimes'],'Nam bơi 7 ngày một tuần. Cậu ấy luôn luôn bơi.','7 ngày trên 7 → always (100%).'),
 two('Câu nào đúng?',['I usually walk to school.','I walk usually to school.'],'Mình thường đi bộ đến trường.','usually đứng TRƯỚC động từ walk.',{vq:1}),
 two('Câu nào đúng?',['They never eat fast food.','They eat never fast food.'],'Họ không bao giờ ăn đồ ăn nhanh.','never đứng TRƯỚC động từ eat.',{vq:1}),
 two('Câu nào đúng?',['She is always happy.','She does always happy.'],'Cô ấy luôn vui vẻ.','always đứng SAU is; happy là tính từ nên không dùng does.',{vq:1}),
 two('Câu nào đúng?',['Tom is often late.','Tom late is often.'],'Tom thường đi trễ.','often đứng SAU is.',{vq:1}),
 or('My father often drinks tea.','Ba mình thường uống trà.','often đứng TRƯỚC động từ drinks.',['My father drinks tea often.']),
 or('We are never late for school.','Chúng mình không bao giờ đi học trễ.','never đứng SAU are.'),
 or('She sometimes cooks dinner.','Cô ấy thỉnh thoảng nấu bữa tối.','sometimes đứng TRƯỚC động từ cooks.',['Sometimes she cooks dinner.','She cooks dinner sometimes.']),
 or('He always does his homework.','Cậu ấy luôn làm bài tập về nhà.','always đứng TRƯỚC động từ does.'),
 wr(ADV,'I get up early. <b>(always)</b>',['I always get up early.'],'always đứng trước get up','Mình luôn dậy sớm.','always đứng TRƯỚC động từ get up.'),
 wr(ADV,'She is busy. <b>(usually)</b>',['She is usually busy.','Usually she is busy.'],'usually đứng sau is','Cô ấy thường bận.','usually đứng SAU is.'),
 wr(ADV,'He eats vegetables. <b>(never)</b>',['He never eats vegetables.'],'never đứng trước eats','Cậu ấy không bao giờ ăn rau.','never đứng TRƯỚC eats. Vẫn giữ -s.')]},

{n:'Câu hỏi có từ để hỏi',m:'Câu hỏi Wh-',e:'Wh- questions',cards:[
 {h:'Từ để hỏi đứng ĐẦU câu',f:F(['Where','r'],['do','x'],['you','s'],['live','v'],['?','r']),ex:[['<b>Where</b> do you live?','Bạn sống ở đâu?'],['<b>What time</b> does she get up?','Mấy giờ cô ấy dậy?']]},
 {h:'Nhớ các từ này',list:[['What','cái gì'],['Where','ở đâu'],['When','khi nào'],['What time','mấy giờ'],['Who','ai'],['Why','tại sao'],['How','bằng cách nào'],['How often','bao lâu một lần']]}],
 items:[
 ma([['What','cái gì'],['Where','ở đâu'],['When','khi nào'],['Who','ai'],['Why','tại sao'],['How often','bao lâu một lần']]),
 mc('___ do you live? – In Can Tho.',['Where','When','Who','What'],'Bạn sống ở đâu? – Ở Cần Thơ.','In Can Tho = nơi chốn → Where.'),
 mc('___ do you get up? – At six o’clock.',['What time','Where','Who','How often'],'Bạn dậy lúc mấy giờ? – Lúc 6 giờ.','At six o’clock = giờ → What time.'),
 mc('___ do you go to school? – By bus.',['How','Who','What','Why'],'Bạn đi học bằng gì? – Bằng xe buýt.','By bus = cách đi → How.'),
 mc('___ does Mai play badminton? – Twice a week.',['How often','What time','Where','Who'],'Bao lâu Mai chơi cầu lông một lần? – 2 lần một tuần.','Twice a week = số lần → How often.'),
 mc('___ do you like English? – Because it is fun.',['Why','Where','When','Who'],'Tại sao bạn thích tiếng Anh? – Vì nó vui.','Because (bởi vì) → Why.'),
 two('Where ___ your grandparents live?',['do','does'],'Ông bà bạn sống ở đâu?','your grandparents = they → do.'),
 two('What time ___ the film start?',['does','do'],'Mấy giờ bộ phim bắt đầu?','the film = it → does.'),
 two('What does she ___ after school?',['do','does'],'Cô ấy làm gì sau giờ học?','Có does rồi → động từ nguyên mẫu: do.'),
 or('What do you do after school?','Bạn làm gì sau giờ học?','Từ để hỏi + do + chủ ngữ + V.'),
 or('Where does your father work?','Ba bạn làm việc ở đâu?','Từ để hỏi + does + chủ ngữ + V nguyên mẫu.'),
 wr(BOLD,'They live <b>in Hue</b>.',['Where do they live?'],'Where do …?','Họ sống ở đâu?','in Hue = nơi chốn → Where; they → do.'),
 wr(BOLD,'She gets up <b>at six o’clock</b>.',['What time does she get up?','When does she get up?'],'What time does …?','Mấy giờ cô ấy dậy?','giờ → What time; she → does; gets trở về get.')]},

{n:'Tìm lỗi sai',e:'Find the mistake',cards:[
 {h:'3 chỗ hay sai nhất',steps:['He / She / It mà quên s / es.','Có doesn’t hoặc Does mà vẫn giữ s / es.','Nhầm do với does.'],n:'Bấm vào từ SAI trong câu, rồi gõ lại cho đúng.'}],
 items:[
 fx('My mother go to work by motorbike.','go',['goes'],'Mẹ mình đi làm bằng xe máy.','My mother = she; đuôi o → goes.'),
 fx('They doesn’t like cold weather.','doesn’t',['don’t'],'Họ không thích thời tiết lạnh.','They → don’t.'),
 fx('He don’t have a computer.','don’t',['doesn’t'],'Cậu ấy không có máy tính.','He → doesn’t.'),
 fx('Does your sister plays the piano?','plays',['play'],'Chị bạn có chơi đàn piano không?','Có Does → bỏ -s: play.'),
 fx('Nam watchs TV every evening.','watchs',['watches'],'Nam xem TV mỗi tối.','Đuôi ch → thêm es: watches.'),
 fx('She studys at Nguyen Du School.','studys',['studies'],'Cô ấy học ở trường Nguyễn Du.','Phụ âm + y → studies.'),
 fx('My friend have a big dog.','have',['has'],'Bạn mình có một con chó to.','My friend = 1 người → has.'),
 fx('I always gets up at six.','gets',['get'],'Mình luôn dậy lúc 6 giờ.','I → giữ nguyên: get.'),
 fx('Do Mr Nam teach English?','Do',['Does'],'Thầy Nam có dạy tiếng Anh không?','Mr Nam = he → Does.'),
 fx('What time does you have lunch?','does',['do'],'Bạn ăn trưa lúc mấy giờ?','you → do.'),
 fx('My parents works in a hospital.','works',['work'],'Ba mẹ mình làm việc ở bệnh viện.','My parents = they → giữ nguyên: work.'),
 fx('Where do she live?','do',['does'],'Cô ấy sống ở đâu?','she → does.')]},

{n:'Tự viết câu',e:'Write it yourself',cards:[
 {h:'Trước khi viết, hỏi mình 3 câu',steps:['Ai làm? (chủ ngữ)','Câu kể, câu "không", hay câu hỏi?','Động từ có cần s / es không?']}],
 items:[
 wr(VN,'Cô ấy thích âm nhạc.',['She likes music.'],'like, music','Cô ấy thích âm nhạc.','She → likes.'),
 wr(VN,'Tôi thức dậy lúc 6 giờ mỗi ngày.',['I get up at six every day.','I get up at six o’clock every day.','Every day I get up at six.','Every day I get up at six o’clock.','I wake up at six every day.','I wake up at six o’clock every day.'],'get up, at six, every day','Mình thức dậy lúc 6 giờ mỗi ngày.','I → giữ nguyên: get up.'),
 wr(VN,'Họ không uống cà phê.',['They don’t drink coffee.'],'don’t, drink, coffee','Họ không uống cà phê.','They → don’t + drink.'),
 wr(VN,'Anh ấy không có xe đạp.',['He doesn’t have a bike.','He doesn’t have a bicycle.'],'doesn’t, have, a bike','Anh ấy không có xe đạp.','He → doesn’t + have.'),
 wr(VN,'Bạn có chơi cầu lông không?',['Do you play badminton?'],'play, badminton','Bạn có chơi cầu lông không?','you → Do.'),
 wr(VN,'Mẹ của bạn có nấu ăn mỗi ngày không?',['Does your mother cook every day?','Does your mum cook every day?','Does your mom cook every day?'],'your mother, cook, every day','Mẹ của bạn có nấu ăn mỗi ngày không?','your mother = she → Does + cook.'),
 wr(VN,'Bạn sống ở đâu?',['Where do you live?'],'where, live','Bạn sống ở đâu?','Where + do + you + V.'),
 wr(VN,'Nam học tiếng Anh vào thứ Hai.',['Nam studies English on Monday.','Nam studies English on Mondays.','Nam learns English on Monday.','Nam learns English on Mondays.'],'study, English, on Monday','Nam học tiếng Anh vào thứ Hai.','Nam = he; phụ âm + y → studies.'),
 wr(VN,'Ba tôi luôn đi làm bằng xe buýt.',['My father always goes to work by bus.','My dad always goes to work by bus.'],'my father, always, go to work, by bus','Ba tôi luôn đi làm bằng xe buýt.','always đứng trước goes; My father = he → goes.'),
 wr(VN,'Chúng tôi không bao giờ đi học trễ.',['We are never late for school.','We never go to school late.'],'are, never, late for school','Chúng tôi không bao giờ đi học trễ.','late là tính từ → are; never đứng SAU are.')]},

{n:'Đọc: Ngày đi học của Nam',m:'Đọc: Nam đi học',e:'Reading 1',read:{h:'Nam’s school day',p:P1},cards:[
 {h:'Đọc từng câu, đừng vội',steps:['Đọc câu hỏi bên phải trước.','Tìm từ giống câu hỏi trong bài đọc bên trái.','Từ gạch chân: bấm vào để xem nghĩa.']}],
 items:[
 mc('What time does Nam get up?',['At half past five','At five o’clock','At six o’clock','At half past six'],'Nam dậy lúc mấy giờ?','half past five = 5 giờ rưỡi.',{ev:2}),
 mc('How does Nam go to school?',['He walks.','By bus.','By bike.','By car.'],'Nam đi học bằng cách nào?','I walk to school = mình đi bộ.',{ev:4}),
 tf('Nam’s school is far from his house.',false,'Nam’s school is near his house.','Trường của Nam gần nhà.','near = gần, far = xa.',{ev:4}),
 mc('How many lessons do they have in the morning?',['Five','Four','Six','Three'],'Buổi sáng các bạn có mấy tiết học?','five lessons = 5 tiết.',{ev:5}),
 tf('Lan likes football.',false,'Lan doesn’t like football.','Lan không thích đá bóng.','Lan doesn’t like football.',{ev:6}),
 mc('Where does Lan go after school?',['To the library','To the park','To the market','To the cinema'],'Lan đi đâu sau giờ học?','She goes to the library.',{ev:7}),
 tf('Nam washes the dishes in the evening.',true,'Nam washes the dishes in the evening.','Nam rửa chén vào buổi tối.','I wash the dishes = mình rửa chén.',{ev:8}),
 ty('Does Nam go to bed late? – No, he ___.',['doesn’t'],'Nam có đi ngủ trễ không? – Không.','I never go to bed late. Hỏi Does → đáp No, he doesn’t.',{ev:9})]},

{n:'Điền vào đoạn văn',e:'Reading 2',read:{h:'My aunt Hoa',p:P2},cards:[
 {h:'Mỗi chỗ trống, làm 2 bước',steps:['Nhìn từ đứng TRƯỚC chỗ trống: chủ ngữ là ai?','Chia động từ trong ngoặc cho đúng.'],n:'Có not → nhớ don’t / doesn’t.'}],
 items:[
 ty('She ___ (be) a doctor.',['is'],'Cô ấy là bác sĩ.','She → is.',{bl:1}),
 ty('She ___ (work) in a big hospital.',['works'],'Cô ấy làm việc ở một bệnh viện lớn.','She → works.',{bl:2}),
 ty('She ___ (get) up at five.',['gets'],'Cô ấy dậy lúc 5 giờ.','She → gets.',{bl:3}),
 ty('She ___ (have) breakfast with her children.',['has'],'Cô ấy ăn sáng cùng các con.','She + have → has.',{bl:4}),
 ty('The children ___ (go) to school at half past six.',['go'],'Bọn trẻ đi học lúc 6 giờ rưỡi.','The children = they → giữ nguyên: go.',{bl:5}),
 ty('Aunt Hoa ___ (not / drive) to work.',['doesn’t drive'],'Dì Hoa không lái xe hơi đi làm.','Aunt Hoa = she → doesn’t + drive.',{bl:6}),
 ty('She usually ___ (finish) work at five o’clock.',['finishes'],'Cô ấy thường xong việc lúc 5 giờ.','She; đuôi sh → finishes.',{bl:7}),
 ty('They ___ (not / watch) TV on school nights.',['don’t watch'],'Các em không xem TV vào những tối phải đi học hôm sau.','They → don’t + watch.',{bl:8}),
 ty('They ___ (watch) cartoons on Saturday.',['watch'],'Các em xem phim hoạt hình vào thứ Bảy.','They → giữ nguyên: watch.',{bl:9}),
 ty('___ (you / like) my aunt?',['Do you like'],'Bạn có thích dì của mình không?','Câu hỏi với you → Do you like.',{bl:10})]},

{n:'Lên đỉnh: Final Test',e:'20 câu',test:1,cards:[
 {h:'Bài kiểm tra 20 câu',steps:['Làm hết 20 câu, máy chưa báo đúng sai.','Cuối bài sẽ hiện điểm và đáp án chi tiết.'],n:'Bình tĩnh, đọc kỹ chủ ngữ nha!'}],
 items:[
 mc('My uncle ___ in a factory.',['works','work','working','to work'],'Chú mình làm việc ở một nhà máy.','My uncle = he → works.'),
 mc('Lan and Hoa ___ to school together.',['go','goes','going','to go'],'Lan và Hoa đi học cùng nhau.','2 người = they → go.'),
 mc('___ your friend like comics?',['Does','Do','Is','Are'],'Bạn của bạn có thích truyện tranh không?','your friend = 1 người; like là động từ → Does.'),
 mc('We ___ have English on Friday.',['don’t','doesn’t','aren’t','isn’t'],'Chúng mình không có tiết tiếng Anh thứ Sáu.','We → don’t.'),
 mc('She ___ her hair every day.',['washes','washs','wash','washing'],'Cô ấy gội đầu mỗi ngày.','She; đuôi sh → washes.'),
 mc('He ___ late for school.',['is never','never is','does never','never does'],'Cậu ấy không bao giờ đi học trễ.','late là tính từ → is; never đứng SAU is.'),
 mc('___ do they play chess? – On Sunday mornings.',['When','Where','Who','What'],'Họ chơi cờ khi nào? – Vào các sáng Chủ nhật.','On Sunday mornings = thời gian → When.'),
 mc('My cat ___ milk.',['doesn’t drink','don’t drink','doesn’t drinks','isn’t drink'],'Con mèo của mình không uống sữa.','My cat = it → doesn’t + V nguyên mẫu.'),
 mc('Do you play tennis? – Yes, ___.',['I do','I am','I does','you do'],'Bạn có chơi quần vợt không? – Có.','Hỏi Do you → đáp Yes, I do.'),
 mc('The sun ___ in the east.',['rises','rise','rising','to rise'],'Mặt trời mọc ở hướng đông.','The sun = it → rises.'),
 ty('My sister ___ (study) in grade 3.',['studies'],'Em gái mình học lớp 3.','My sister = she; phụ âm + y → studies.'),
 ty('The children ___ (not / like) onions.',['don’t like'],'Bọn trẻ không thích hành.','The children = they → don’t + like.'),
 ty('Mr Ba ___ (fix) bikes every day.',['fixes'],'Bác Ba sửa xe đạp mỗi ngày.','Mr Ba = he; đuôi x → fixes.'),
 ty('Tom ___ (not / walk) to school.',['doesn’t walk'],'Tom không đi bộ đến trường.','Tom = he → doesn’t + walk.'),
 ty('I ___ (have) two brothers.',['have'],'Mình có hai anh em trai.','I → giữ nguyên: have.'),
 fx('My brother don’t eat vegetables.','don’t',['doesn’t'],'Anh mình không ăn rau.','My brother = he → doesn’t.'),
 fx('Does Mai lives near here?','lives',['live'],'Mai có sống gần đây không?','Có Does → bỏ -s: live.'),
 or('My father never drinks coffee.','Ba mình không bao giờ uống cà phê.','never đứng TRƯỚC động từ drinks.'),
 or('How often do you go swimming?','Bao lâu bạn đi bơi một lần?','How often + do + chủ ngữ + V.'),
 wr(VN,'Cô ấy có chơi piano không?',['Does she play the piano?','Does she play piano?'],'play the piano','Cô ấy có chơi piano không?','She → Does + play.')]}
]};
})();
