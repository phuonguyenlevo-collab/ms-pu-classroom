/* Present Continuous · nội dung. Quy ước giống present-simple/data.js: đáp án đúng của mc/two luôn viết ĐẦU TIÊN, core.js tự xáo vị trí. */
(()=>{
const mc=(q,o,v,g,x)=>({t:'mc',q,o,v,g,...x}),two=(q,o,v,g,x)=>({t:'two',q,o,v,g,...x}),ty=(q,a,v,g,x)=>({t:'ty',q,a,v,g,...x}),
or=(s,v,g,alt)=>({t:'or',s,v,g,alt:alt||[]}),fx=(q,w,a,v,g,x)=>({t:'fx',q,w,a,v,g,...x}),tf=(q,a,k,v,g,x)=>({t:'tf',q,a,k,v,g,...x}),
so=(q,c,v,g)=>({t:'so',q,c,v,g}),ma=p=>({t:'ma',p}),wr=(lab,q,a,h,v,g)=>({t:'wr',lab,q,a,h,v,g});
const VN='Viết sang tiếng Anh',NEG='Viết thành câu phủ định (không)',ASK='Viết thành câu hỏi (…không?)',BOLD='Đặt câu hỏi cho phần in đậm';

/* động từ: [V, V-ing, IPA, nghĩa, hình] */
const VERBS=[
['read','reading','/riːd/','đọc','📖'],['cook','cooking','/kʊk/','nấu ăn','🍳'],['play','playing','/pleɪ/','chơi','⚽'],['eat','eating','/iːt/','ăn','🍚'],['drink','drinking','/drɪŋk/','uống','🥛'],['sleep','sleeping','/sliːp/','ngủ','😴'],
['watch','watching','/wɒtʃ/','xem','📺'],['listen','listening','/ˈlɪsn/','lắng nghe','🎧'],['study','studying','/ˈstʌdi/','học','📚'],['walk','walking','/wɔːk/','đi bộ','👟'],['talk','talking','/tɔːk/','nói chuyện','💬'],['sing','singing','/sɪŋ/','hát','🎤'],
['cry','crying','/kraɪ/','khóc','😭'],['draw','drawing','/drɔː/','vẽ','🎨'],['wait','waiting','/weɪt/','chờ, đợi','⏳'],['wash','washing','/wɒʃ/','rửa, giặt','🧼'],['clean','cleaning','/kliːn/','dọn sạch','🧹'],['rain','raining','/reɪn/','mưa','🌧️'],
['write','writing','/raɪt/','viết','✏️'],['ride','riding','/raɪd/','đi, cưỡi (xe đạp, ngựa)','🚲'],['dance','dancing','/dɑːns/','nhảy múa','💃'],['make','making','/meɪk/','làm ra','🎂'],['drive','driving','/draɪv/','lái xe','🚗'],['smile','smiling','/smaɪl/','mỉm cười','😄'],
['have','having','/hæv/','có; ăn, uống','🍽️'],['use','using','/juːz/','sử dụng','📱'],['take','taking','/teɪk/','cầm, lấy; chụp (ảnh)','📸'],['swim','swimming','/swɪm/','bơi','🏊'],['run','running','/rʌn/','chạy','🏃'],['sit','sitting','/sɪt/','ngồi','🪑'],
['stop','stopping','/stɒp/','dừng lại','🛑'],['shop','shopping','/ʃɒp/','mua sắm','🛍️'],['cut','cutting','/kʌt/','cắt','✂️'],['get up','getting up','/ˌɡet ˈʌp/','thức dậy','⏰'],['wear','wearing','/weə/','mặc, đội, mang','🧢'],['fly','flying','/flaɪ/','bay','🦅']];
const vm=i=>ma(VERBS.slice(i,i+6).map(v=>[v[0],v[3]]));
const MORE=[['do','làm'],['go','đi'],['help','giúp đỡ'],['look','nhìn'],['work','làm việc'],['live','sống'],['learn','học'],['teach','dạy'],['speak','nói'],['open','mở'],['close','đóng'],['stand','đứng'],['fix','sửa'],['paint','sơn, tô màu'],['jump','nhảy'],['climb','leo, trèo'],['build','xây'],['carry','mang, vác'],['brush','chải, đánh (răng)'],['buy','mua'],['wake up','thức dậy'],['put','đặt, để'],['lie','nằm'],['visit','thăm'],['laugh','cười to'],['snow','tuyết rơi'],['shine','chiếu sáng'],['bake','nướng bánh'],['plant','trồng'],['water','tưới'],['feed','cho ăn'],['practise','luyện tập'],['come','đến'],['chat','trò chuyện'],['know','biết'],['like','thích'],['want','muốn'],['need','cần'],['love','yêu'],['understand','hiểu'],['hate','ghét'],['travel','đi du lịch'],['call','gọi'],['bark','sủa'],['leave','rời đi'],['do homework','làm bài tập']];

const s3=v=>{let [w,...r]=v.split(' ');w=w==='have'?'has':/(o|s|x|z|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s';return[w,...r].join(' ')};
const ing=v=>{let [w,...r]=v.split(' ');w=w==='lie'?'lying':/^(swim|run|sit|get|put|shop|stop|cut|chat|win)$/.test(w)?w+w.slice(-1)+'ing':/[^eo]e$/.test(w)?w.slice(0,-1)+'ing':w+'ing';return[w,...r].join(' ')};
/* nghĩa của các đáp án */
const ALL=[...VERBS.map(v=>[v[0],v[3]]),...MORE],G1={},G2={},G3={};ALL.forEach(([b,m])=>{G1[b]=m;G2[ing(b)]=m;G3[s3(b)]=m});
const WHO={am:'I',is:'he/she/it',are:'you/we/they'};
const mean=k=>{let m;
 if(m=k.match(/^(am|is|are)( not)? (.+)$/)){const v=m[3];if(G2[v])return (m[2]?'đang không ':'đang ')+G2[v]+` (${WHO[m[1]]})`;if(G1[v]||G3[v])return 'sai: sau '+m[1]+' phải là V-ing'}
 if(m=k.match(/^(isn't|aren't) (.+)$/)){const v=m[2];if(G2[v])return 'đang không '+G2[v]+` (${m[1]==="isn't"?WHO.is:WHO.are})`;if(G1[v]||G3[v])return 'sai: sau '+m[1]+' phải là V-ing'}
 if(m=k.match(/^(don't|doesn't) (.+)$/)){const v=m[2];if(G2[v])return 'sai: '+m[1]+' không đi với V-ing';if(G1[v])return 'không '+G1[v]+' (thì hiện tại đơn)'}
 if(m=k.match(/^(am|is|are|do|does) … (.+)$/)){const v=m[2],b=/^(am|is|are)$/.test(m[1]);if(b)return G2[v]?`câu hỏi: … đang ${G2[v]} không? (${WHO[m[1]]})`:'sai: sau am / is / are phải là V-ing';return G2[v]?'sai: do / does không đi với V-ing':'câu hỏi thì hiện tại đơn'}
 if(G2[k])return 'sai: thiếu am / is / are ở trước';if(G1[k])return G1[k]+' (hiện tại đơn, I/you/we/they)';if(G3[k])return G3[k]+' (hiện tại đơn, he/she/it)';return ''};

const DIC={am:'thì, là, ở (đi với I)',is:'thì, là, ở (đi với he/she/it)',are:'thì, là, ở (đi với you/we/they)',do:'trợ động từ của hiện tại đơn',does:'trợ động từ của hiện tại đơn (he/she/it)',
now:'bây giờ','right now':'ngay bây giờ','at the moment':'ngay lúc này','every day':'mỗi ngày',usually:'thường thường',always:'luôn luôn',often:'thường',never:'không bao giờ',sometimes:'thỉnh thoảng','on sundays':'vào các Chủ nhật','every week':'mỗi tuần','look!':'Nhìn kìa!','listen!':'Nghe kìa!','twice a week':'2 lần một tuần','every morning':'mỗi buổi sáng',
what:'cái gì, gì',where:'ở đâu',who:'ai',when:'khi nào',why:'tại sao',how:'như thế nào',
'i am':'phải, mình đang',"i'm not":'không, mình không đang','i do':'dùng khi hỏi Do you …?',"i don't":'dùng khi hỏi Do you …?','he is':'phải, anh ấy đang','she is':'phải, cô ấy đang','it is':'phải, nó đang','they are':'phải, họ đang','we are':'phải, chúng mình đang','you are':'phải, bạn đang',"he isn't":'không, anh ấy không đang',"she isn't":'không, cô ấy không đang',"it isn't":'không, nó không đang',"they aren't":'không, họ không đang',"we aren't":'không, chúng mình không đang','he does':'dùng khi hỏi Does he …?','she does':'dùng khi hỏi Does she …?','it does':'dùng khi hỏi Does it …?','they do':'dùng khi hỏi Do they …?',"he doesn't":'dùng khi hỏi Does he …?',"she doesn't":'dùng khi hỏi Does she …?',"they don't":'dùng khi hỏi Do they …?',
'he is riding a bike.':'Cậu ấy đang đi xe đạp.','he is reading a book.':'Cậu ấy đang đọc sách.','he is driving a car.':'Anh ấy đang lái xe hơi.','he is swimming.':'Cậu ấy đang bơi.','she is reading a book.':'Cô ấy đang đọc sách.','she is singing.':'Cô ấy đang hát.','she is dancing.':'Cô ấy đang nhảy múa.','she is cooking.':'Cô ấy đang nấu ăn.','she is drawing.':'Cô ấy đang vẽ.','they are playing football.':'Họ đang đá bóng.','they are watching tv.':'Họ đang xem TV.','they are eating noodles.':'Họ đang ăn mì.','they are dancing.':'Họ đang nhảy múa.','the baby is sleeping.':'Em bé đang ngủ.','the baby is crying.':'Em bé đang khóc.','the baby is eating.':'Em bé đang ăn.','the baby is drinking milk.':'Em bé đang uống sữa.','it is raining.':'Trời đang mưa.','it is snowing.':'Tuyết đang rơi.','the dog is running.':'Con chó đang chạy.','the dog is sleeping.':'Con chó đang ngủ.','the dog is swimming.':'Con chó đang bơi.','the dog is eating.':'Con chó đang ăn.','the sun is shining.':'Mặt trời đang chiếu sáng.','the bird is flying.':'Con chim đang bay.',
'in the kitchen':'ở trong bếp','in the garden':'ở trong vườn','in the living room':'ở phòng khách','at school':'ở trường',cooking:'đang nấu ăn',reading:'đang đọc',sleeping:'đang ngủ',playing:'đang chơi',nam:'Nam',lucky:'Lucky (tên con chó)',lan:'Lan',grandma:'bà','she is reading':'cô ấy đang đọc'};

const P1=`<p><s0>It is Sunday morning, and it is [raining|mưa] outside.</s0> <s1>My family is at home.</s1></p><p><s2>My mother is in the kitchen.</s2> <s3>She is making a chocolate [cake|bánh kem].</s3> <s4>My father usually plays tennis on Sundays, but today he is reading a [newspaper|tờ báo] in the living room.</s4></p><p><s5>My sister Lan and her friend are [upstairs|trên lầu].</s5> <s6>They are singing and dancing.</s6> <s7>They are very [noisy|ồn ào]!</s7></p><p><s8>My grandmother isn’t sleeping.</s8> <s9>She is talking to my aunt on the phone.</s9> <s10>Our dog, Lucky, is lying under the table.</s10> <s11>He is [waiting for|chờ, đợi] the cake.</s11></p><p><s12>And me? I am sitting by the window.</s12> <s13>I am writing this [email|thư điện tử] to you.</s13> <s14>What are you doing now?</s14></p>`;

const F=(...b)=>b;
window.LESSON={key:'gn-present-continuous',scene:'space',title:'Hiện tại tiếp diễn',en:'Present Continuous',VERBS,MORE:MORE.map(([b,m])=>[b,ing(b),'',m]),DIC,mean,ing,
VOC:{nav:'Động từ',h:'36 động từ và dạng V-ing',note:'Chữ đỏ là dạng V-ing.',hide:'Che V-ing',show:'Hiện V-ing'},stages:[
{n:'Động từ hay gặp',e:'36 verbs',ins:'Nối từ tiếng Anh với nghĩa',cards:[
 {h:'Thì này nói việc ĐANG làm',ex:[['I <b>am reading</b>.','Mình đang đọc.'],['She <b>is cooking</b>.','Cô ấy đang nấu ăn.']],n:'Mình ôn lại 36 động từ hay gặp trước nha!'}],
 items:[vm(0),vm(6),vm(12),vm(18),vm(24),vm(30)]},

{n:'Khi nào dùng?',e:'When to use',cols:['ĐANG xảy ra','LẶP LẠI nhiều lần'],ins:'Việc đang xảy ra hay việc lặp lại?',cards:[
 {h:'Dùng cho việc ĐANG xảy ra',sub:'ngay lúc mình nói',ex:[['I <b>am doing</b> my homework now.','Bây giờ mình đang làm bài tập.']]},
 {h:'Từ dấu hiệu',list:[['now','bây giờ'],['right now','ngay bây giờ'],['at the moment','ngay lúc này'],['Look!','Nhìn kìa!'],['Listen!','Nghe kìa!']],n:'Thấy các từ này, nghĩ ngay đến hiện tại tiếp diễn.'}],
 items:[
 so('She is cooking now.',0,'Bây giờ cô ấy đang nấu ăn.','Có now (bây giờ) → đang xảy ra.'),
 so('She cooks every day.',1,'Cô ấy nấu ăn mỗi ngày.','Có every day (mỗi ngày) → lặp lại.'),
 so('Look! The bird is flying.',0,'Nhìn kìa! Con chim đang bay.','Có Look! → đang xảy ra.'),
 so('We are studying at the moment.',0,'Ngay lúc này chúng mình đang học.','at the moment = ngay lúc này → đang xảy ra.'),
 so('He often plays football.',1,'Cậu ấy thường đá bóng.','Có often (thường) → lặp lại.'),
 so('Listen! Someone is singing.',0,'Nghe kìa! Có ai đó đang hát.','Có Listen! → đang xảy ra.'),
 so('They go to school by bus.',1,'Họ đi học bằng xe buýt.','Việc làm hằng ngày → lặp lại.'),
 ma([['now','bây giờ'],['at the moment','ngay lúc này'],['Look!','Nhìn kìa!'],['Listen!','Nghe kìa!'],['every day','mỗi ngày'],['usually','thường thường']]),
 mc('Từ nào là dấu hiệu của thì hiện tại tiếp diễn?',['now','every day','usually','never'],'','now = bây giờ → việc đang xảy ra.',{vq:1}),
 mc('Từ nào là dấu hiệu của thì hiện tại tiếp diễn?',['at the moment','often','every week','on Sundays'],'','at the moment = ngay lúc này → việc đang xảy ra.',{vq:1}),
 mc('Từ nào là dấu hiệu của thì hiện tại tiếp diễn?',['Listen!','always','twice a week','every morning'],'','Listen! = Nghe kìa! → việc đang xảy ra.',{vq:1})]},

{n:'Thêm -ing như thế nào?',m:'Thêm -ing',e:'Spelling',cols:['+ ing','bỏ E + ing','gấp đôi + ing'],ins:'Thêm -ing bằng cách nào?',cards:[
 {h:'Hầu hết: thêm ING',list:[['read','reading'],['play','playing'],['study','studying'],['watch','watching']],n:'Đuôi y thì giữ nguyên y: study → studying.'},
 {h:'Đuôi E → bỏ E, thêm ING',list:[['write','writing'],['ride','riding'],['dance','dancing'],['make','making']],n:'Đuôi ee thì giữ nguyên: see → seeing.'},
 {h:'Từ ngắn: gấp đôi chữ cuối, thêm ING',list:[['swim','swimming'],['run','running'],['sit','sitting'],['get','getting']],n:'Dùng khi từ ngắn có 1 nguyên âm (u, e, o, a, i) đứng trước 1 phụ âm ở cuối.'}],
 items:[
 so('eat',0,'ăn','Từ bình thường → eating.'),so('make',1,'làm ra','Đuôi e → bỏ e → making.'),so('run',2,'chạy','1 nguyên âm u + 1 phụ âm n → running.'),so('study',0,'học','Đuôi y giữ nguyên → studying.'),
 so('dance',1,'nhảy múa','Đuôi e → bỏ e → dancing.'),so('swim',2,'bơi','1 nguyên âm i + 1 phụ âm m → swimming.'),so('sleep',0,'ngủ','Có 2 nguyên âm ee → chỉ thêm ing: sleeping.'),so('shop',2,'mua sắm','1 nguyên âm o + 1 phụ âm p → shopping.'),
 ty('write → ___',['writing'],'viết','Đuôi e → bỏ e, thêm ing.',{full:'writing'}),ty('sit → ___',['sitting'],'ngồi','Gấp đôi t, thêm ing.',{full:'sitting'}),ty('play → ___',['playing'],'chơi','Từ bình thường → thêm ing.',{full:'playing'}),
 ty('ride → ___',['riding'],'đi (xe đạp)','Đuôi e → bỏ e, thêm ing.',{full:'riding'}),ty('cry → ___',['crying'],'khóc','Đuôi y giữ nguyên, thêm ing.',{full:'crying'}),ty('cut → ___',['cutting'],'cắt','Gấp đôi t, thêm ing.',{full:'cutting'})]},

{n:'am / is / are + V-ing',m:'am, is, are + V-ing',e:'Two parts',cards:[
 {h:'Luôn cần ĐỦ 2 phần',f:F(['I','s'],['am','x'],['reading','v']),ex:[['I <b>am</b> read<b>ing</b>.','Mình đang đọc.']]},
 {h:'Chọn am, is hay are?',list:[['I am eating.','I → am'],['She is eating.','He / She / It → is'],['They are eating.','You / We / They → are']]},
 {h:'Đừng quên phần nào hết',bad:1,jump:['She reading. She is read.','She is reading.'],n:'Thiếu is là sai. Thiếu -ing cũng sai.'}],
 items:[
 two('I ___ writing an email.',['am','is'],'Mình đang viết thư điện tử.','I → am.'),
 two('My brother ___ sleeping.',['is','are'],'Anh mình đang ngủ.','My brother = he → is.'),
 two('We ___ having lunch.',['are','is'],'Chúng mình đang ăn trưa.','We → are.'),
 two('The dogs ___ running.',['are','is'],'Mấy con chó đang chạy.','The dogs = they → are.'),
 two('She is ___ TV.',['watching','watch'],'Cô ấy đang xem TV.','Sau is → V-ing: watching.'),
 two('They are ___ football.',['playing','play'],'Họ đang đá bóng.','Sau are → V-ing: playing.'),
 two('Nam ___ a song.',['is singing','singing'],'Nam đang hát một bài hát.','Phải đủ 2 phần: is + singing.'),
 mc('My mother ___ dinner now.',['is cooking','cooking','is cook','are cooking'],'Bây giờ mẹ mình đang nấu bữa tối.','My mother = she → is + cooking.'),
 mc('Lan and Hoa ___ pictures now.',['are drawing','is drawing','are draw','drawing'],'Bây giờ Lan và Hoa đang vẽ tranh.','2 người = they → are + drawing.'),
 mc('I ___ for the bus at the moment.',['am waiting','is waiting','am wait','waiting'],'Ngay lúc này mình đang chờ xe buýt.','I → am + waiting.'),
 tf('He is play chess now.',false,'He is playing chess now.','Bây giờ cậu ấy đang chơi cờ.','Thiếu -ing: is playing.'),
 tf('You are using my pen.',true,'You are using my pen.','Bạn đang dùng bút của mình.','You → are + using: đủ 2 phần → đúng.')]},

{n:'Câu khẳng định',e:'Positive sentences',cards:[
 {h:'Chủ ngữ + am / is / are + V-ing',f:F(['They','s'],['are','x'],['playing','v'],['chess','r']),ex:[['They <b>are playing</b> chess.','Họ đang chơi cờ.']]},
 {h:'Làm đúng 2 bước',steps:['Chủ ngữ là ai? Chọn am, is hay are.','Thêm -ing vào động từ, nhớ viết đúng chính tả.']}],
 items:[
 ty('The baby ___ (sleep) now.',['is sleeping'],'Bây giờ em bé đang ngủ.','The baby = it → is sleeping.'),
 ty('I ___ (do) my homework at the moment.',['am doing'],'Ngay lúc này mình đang làm bài tập.','I → am doing.'),
 ty('They ___ (swim) in the pool now.',['are swimming'],'Bây giờ họ đang bơi trong hồ.','They → are; swim gấp đôi m → swimming.'),
 ty('Look! Tom ___ (ride) a horse.',['is riding'],'Nhìn kìa! Tom đang cưỡi ngựa.','Tom = he → is; ride bỏ e → riding.'),
 ty('We ___ (listen) to music now.',['are listening'],'Bây giờ chúng mình đang nghe nhạc.','We → are listening.'),
 ty('My father ___ (wash) the car now.',['is washing'],'Bây giờ ba mình đang rửa xe.','My father = he → is washing.'),
 ty('The children ___ (make) a snowman.',['are making'],'Bọn trẻ đang làm người tuyết.','The children = they → are; make bỏ e → making.'),
 ty('Listen! Someone ___ (sing).',['is singing'],'Nghe kìa! Có ai đó đang hát.','Someone (ai đó) đi với is → is singing.'),
 or('My sister is cleaning her room.','Chị mình đang dọn phòng.','Chủ ngữ + is + V-ing + cái gì.'),
 or('They are waiting for the bus.','Họ đang chờ xe buýt.','wait for = chờ ai, chờ cái gì.'),
 or('I am having breakfast now.','Bây giờ mình đang ăn sáng.','I + am + V-ing + cái gì + khi nào.',['Now I am having breakfast.','I am now having breakfast.']),
 or('It is raining very hard.','Trời đang mưa rất to.','Nói thời tiết → It is + V-ing.')]},

{n:'Câu phủ định: thêm not',m:'Câu phủ định',e:'am not · isn’t · aren’t',cards:[
 {h:'Thêm NOT sau am / is / are',f:F(['She','s'],['isn’t','x'],['sleeping','v']),ex:[['She <b>isn’t</b> sleeping.','Cô ấy không ngủ. (lúc này)'],['I <b>am not</b> sleeping.','Mình không ngủ. (lúc này)']]},
 {h:'KHÔNG dùng don’t / doesn’t',bad:1,jump:['He doesn’t playing.','He isn’t playing.'],n:'Vẫn giữ nguyên -ing trong câu phủ định.'}],
 items:[
 two('He ___ watching TV now.',['isn’t','doesn’t'],'Bây giờ cậu ấy không xem TV.','Sau chỗ trống là V-ing → isn’t.'),
 two('They ___ playing in the yard.',['aren’t','isn’t'],'Họ đang không chơi ngoài sân.','They → aren’t.'),
 two('I ___ using the computer.',['am not','don’t'],'Mình đang không dùng máy tính.','I + V-ing → am not.'),
 two('It isn’t ___ now.',['raining','rain'],'Bây giờ trời không mưa.','Sau isn’t vẫn là V-ing.'),
 mc('My mother ___ at the moment.',['isn’t working','doesn’t working','isn’t work','aren’t working'],'Ngay lúc này mẹ mình không làm việc.','My mother = she → isn’t + V-ing.'),
 mc('We ___ to music now.',['aren’t listening','don’t listening','isn’t listening','aren’t listen'],'Bây giờ chúng mình không nghe nhạc.','We → aren’t + V-ing.'),
 ty('Lan ___ (not / write) now.',['isn’t writing'],'Bây giờ Lan không viết.','Lan = she → isn’t; write bỏ e → writing.'),
 ty('The boys ___ (not / run) now.',['aren’t running'],'Bây giờ các bạn nam không chạy.','The boys = they → aren’t; run gấp đôi n → running.'),
 ty('I ___ (not / talk) to you.',['am not talking'],'Mình không nói chuyện với bạn.','I → am not talking.'),
 wr(NEG,'She is dancing.',['She isn’t dancing.'],'isn’t + V-ing','Cô ấy đang không nhảy.','is → isn’t, giữ nguyên dancing.'),
 wr(NEG,'They are having dinner.',['They aren’t having dinner.'],'aren’t + V-ing','Họ đang không ăn tối.','are → aren’t, giữ nguyên having.'),
 wr(NEG,'I am sitting on your chair.',['I am not sitting on your chair.'],'am not + V-ing','Mình không ngồi trên ghế của bạn.','am → am not, giữ nguyên sitting.'),
 or('Tom isn’t doing his homework now.','Bây giờ Tom không làm bài tập.','Chủ ngữ + isn’t + V-ing.',['Now Tom isn’t doing his homework.'])]},

{n:'Câu hỏi và trả lời ngắn',m:'Câu hỏi',e:'Yes / No questions',cards:[
 {h:'Đưa am / is / are lên ĐẦU câu',jump:['He is sleeping.','Is he sleeping?'],ex:[['<b>Are</b> you listening?','Bạn có đang nghe không?'],['<b>Is</b> it raining?','Trời có đang mưa không?']]},
 {h:'Trả lời ngắn: chỉ cần am / is / are',ex:[['Is he sleeping? – Yes, he <b>is</b>.','Có.'],['Are you listening? – No, I<b>’m not</b>.','Không.']],n:'Hỏi you thì đáp I. Câu trả lời ngắn không cần V-ing.'}],
 items:[
 two('___ you watching TV?',['Are','Do'],'Bạn có đang xem TV không?','Phía sau có watching (V-ing) → Are.'),
 two('___ she cooking?',['Is','Are'],'Cô ấy có đang nấu ăn không?','she → Is.'),
 two('___ the birds singing?',['Are','Is'],'Mấy con chim có đang hót không?','the birds = they → Are.'),
 two('Is your father ___ now?',['driving','drive'],'Bây giờ ba bạn có đang lái xe không?','Có Is → vẫn dùng V-ing.'),
 mc('Is Nam running? – Yes, ___.',['he is','he does','she is','they are'],'Nam có đang chạy không? – Có.','Nam = he; hỏi Is → đáp Yes, he is.'),
 mc('Are you studying? – No, ___.',['I’m not','I don’t','he isn’t','they aren’t'],'Bạn có đang học không? – Không.','Hỏi Are you → đáp No, I’m not.'),
 mc('Are the girls dancing? – Yes, ___.',['they are','they do','she is','we are'],'Các bạn nữ có đang nhảy không? – Có.','the girls = they; hỏi Are → đáp Yes, they are.'),
 ty('___ (it / rain) now?',['Is it raining'],'Bây giờ trời có đang mưa không?','it → Is it + raining.'),
 ty('___ (they / play) chess?',['Are they playing'],'Họ có đang chơi cờ không?','they → Are they + playing.'),
 wr(ASK,'She is reading a comic.',['Is she reading a comic?'],'Is … V-ing …?','Cô ấy có đang đọc truyện tranh không?','Đưa Is lên đầu câu, giữ nguyên reading.'),
 wr(ASK,'The children are sleeping.',['Are the children sleeping?'],'Are … V-ing?','Bọn trẻ có đang ngủ không?','Đưa Are lên đầu câu, giữ nguyên sleeping.'),
 or('Are you waiting for your mother?','Bạn có đang chờ mẹ không?','Are + you + V-ing …?'),
 or('Is Mai using the computer now?','Bây giờ Mai có đang dùng máy tính không?','Is + chủ ngữ + V-ing …?')]},

{n:'Nhìn hình: họ đang làm gì?',m:'Nhìn hình',e:'What are they doing?',cards:[
 {h:'Hỏi và nói việc đang làm',ex:[['What is she <b>doing</b>?','Cô ấy đang làm gì?'],['She <b>is singing</b>.','Cô ấy đang hát.']],n:'Nhìn hình, chọn câu đúng nha!'}],
 items:[
 mc('👦🚲 What is he doing?',['He is riding a bike.','He is driving a car.','He is swimming.','He is reading a book.'],'Cậu ấy đang đi xe đạp.','Hình có xe đạp → riding a bike.',{vq:1}),
 mc('👧📖 What is she doing?',['She is reading a book.','She is singing.','She is cooking.','She is dancing.'],'Cô ấy đang đọc sách.','Hình có quyển sách → reading a book.',{vq:1}),
 mc('👦👦⚽ What are they doing?',['They are playing football.','They are watching TV.','They are eating noodles.','They are dancing.'],'Họ đang đá bóng.','Hình có trái bóng → playing football.',{vq:1}),
 mc('👶😴 What is the baby doing?',['The baby is sleeping.','The baby is crying.','The baby is eating.','The baby is drinking milk.'],'Em bé đang ngủ.','Mặt đang ngủ → sleeping.',{vq:1}),
 mc('👩🍳 What is she doing?',['She is cooking.','She is drawing.','She is singing.','She is dancing.'],'Cô ấy đang nấu ăn.','Hình có chảo và trứng → cooking.',{vq:1}),
 mc('🌧️☔ What is the weather like now?',['It is raining.','It is snowing.','The sun is shining.','The bird is flying.'],'Trời đang mưa.','Hình có mưa → raining.',{vq:1}),
 mc('🐕💨 What is the dog doing?',['The dog is running.','The dog is sleeping.','The dog is swimming.','The dog is eating.'],'Con chó đang chạy.','Hình con chó chạy nhanh → running.',{vq:1}),
 ty('👧🎤 She ___ (sing).',['is singing'],'Cô ấy đang hát.','She → is singing.',{full:'She is singing.'}),
 ty('👨🚗 He ___ (drive).',['is driving'],'Anh ấy đang lái xe.','He → is; drive bỏ e → driving.',{full:'He is driving.'}),
 ty('👧👦📺 They ___ (watch) TV.',['are watching'],'Họ đang xem TV.','They → are watching.',{full:'They are watching TV.'}),
 ty('👦🏊 He ___ (swim).',['is swimming'],'Cậu ấy đang bơi.','He → is; swim gấp đôi m → swimming.',{full:'He is swimming.'}),
 ty('👧🎨 She ___ (draw) a picture.',['is drawing'],'Cô ấy đang vẽ tranh.','She → is drawing.',{full:'She is drawing a picture.'})]},

{n:'Câu hỏi có từ để hỏi',m:'Câu hỏi Wh-',e:'Wh- questions',ins:'Nối câu hỏi với câu trả lời',cards:[
 {h:'Từ để hỏi + am / is / are + chủ ngữ + V-ing',f:F(['What','r'],['are','x'],['you','s'],['doing','v'],['?','r']),ex:[['<b>What</b> are you doing?','Bạn đang làm gì?'],['<b>Where</b> is he going?','Cậu ấy đang đi đâu?']]},
 {h:'Hỏi AI đang làm: Who + is + V-ing',ex:[['<b>Who</b> is singing?','Ai đang hát?']],n:'Who ở đây là chủ ngữ, luôn đi với is.'}],
 items:[
 ma([['What are you doing?','I’m doing my homework.'],['Where is he going?','He’s going to the park.'],['Who is singing?','Lan is singing.'],['Why are you crying?','Because I’m sad.']]),
 mc('___ are you reading? – A comic.',['What','Where','Who','When'],'Bạn đang đọc gì? – Truyện tranh.','A comic = đồ vật → What.'),
 mc('___ are they going? – To the zoo.',['Where','What','Who','Why'],'Họ đang đi đâu? – Đến sở thú.','To the zoo = nơi chốn → Where.'),
 mc('___ is talking to Nam? – His teacher.',['Who','What','Where','When'],'Ai đang nói chuyện với Nam? – Cô giáo của cậu ấy.','His teacher = người → Who.'),
 mc('___ are you laughing? – Because this film is funny.',['Why','Who','Where','What'],'Sao bạn cười? – Vì bộ phim này buồn cười.','Có because → Why.'),
 two('What ___ your sister doing?',['is','are'],'Chị bạn đang làm gì?','your sister = she → is.'),
 two('Where ___ you sitting?',['are','do'],'Bạn đang ngồi ở đâu?','you + V-ing → are.'),
 or('What are they eating?','Họ đang ăn gì?','What + are + they + V-ing?'),
 or('Who is playing the piano?','Ai đang chơi đàn piano?','Who + is + V-ing …?'),
 or('Why is the baby crying?','Sao em bé khóc vậy?','Why + is + chủ ngữ + V-ing?'),
 wr(BOLD,'She is drawing <b>a cat</b>.',['What is she drawing?'],'What is …?','Cô ấy đang vẽ gì?','a cat = con vật, đồ vật → What.'),
 wr(BOLD,'They are playing <b>in the garden</b>.',['Where are they playing?'],'Where are …?','Họ đang chơi ở đâu?','in the garden = nơi chốn → Where.')]},

{n:'Hiện tại đơn hay tiếp diễn?',m:'Đơn hay tiếp diễn?',e:'Simple or continuous?',cols:['Hiện tại ĐƠN','Hiện tại TIẾP DIỄN'],ins:'Từ này là dấu hiệu của thì nào?',cards:[
 {h:'So sánh 2 thì',two:[['Hiện tại đơn','việc LẶP LẠI','every day, usually, often… → <b>She cooks.</b>'],['Hiện tại tiếp diễn','việc ĐANG xảy ra','now, at the moment, Look! → <b>She is cooking.</b>']]},
 {h:'Tìm từ dấu hiệu TRƯỚC, rồi mới chia',ex:[['He <b>plays</b> chess <b>every day</b>.','Cậu ấy chơi cờ mỗi ngày.'],['He <b>is playing</b> chess <b>now</b>.','Bây giờ cậu ấy đang chơi cờ.']]}],
 items:[
 so('every day',0,'mỗi ngày','Lặp lại → hiện tại đơn.'),so('now',1,'bây giờ','Đang xảy ra → tiếp diễn.'),so('Look!',1,'Nhìn kìa!','Đang xảy ra → tiếp diễn.'),so('usually',0,'thường thường','Lặp lại → hiện tại đơn.'),so('at the moment',1,'ngay lúc này','Đang xảy ra → tiếp diễn.'),so('twice a week',0,'2 lần một tuần','Lặp lại → hiện tại đơn.'),
 two('My father ___ to work every day.',['drives','is driving'],'Ba mình lái xe đi làm mỗi ngày.','every day → hiện tại đơn: drives.'),
 two('My father ___ to work now.',['is driving','drives'],'Bây giờ ba mình đang lái xe đi làm.','now → tiếp diễn: is driving.'),
 mc('Look! The cat ___ the tree.',['is climbing','climbs','climb','are climbing'],'Nhìn kìa! Con mèo đang trèo cây.','Look! → tiếp diễn; The cat = it → is climbing.'),
 mc('We often ___ our grandparents.',['visit','are visiting','visits','is visiting'],'Chúng mình thường thăm ông bà.','often → hiện tại đơn; We → visit.'),
 ty('Lan ___ (read) a book at the moment.',['is reading'],'Ngay lúc này Lan đang đọc sách.','at the moment → tiếp diễn: is reading.'),
 ty('Lan ___ (read) books every evening.',['reads'],'Lan đọc sách mỗi buổi tối.','every evening → hiện tại đơn: reads.'),
 ty('They ___ (not / play) football now.',['aren’t playing'],'Bây giờ họ không đá bóng.','now → tiếp diễn: aren’t playing.'),
 ty('They ___ (not / play) football on Mondays.',['don’t play'],'Họ không đá bóng vào các thứ Hai.','on Mondays → hiện tại đơn: don’t play.')]},

{n:'Động từ không thêm -ing',m:'like, want, know…',e:'State verbs',cards:[
 {h:'Các từ này KHÔNG chia tiếp diễn',list:[['like','thích'],['love','yêu'],['want','muốn'],['need','cần'],['know','biết'],['understand','hiểu'],['hate','ghét']],n:'Đây là cảm giác, suy nghĩ, không phải hành động.'},
 {h:'Có now vẫn dùng hiện tại ĐƠN',bad:1,jump:['I am wanting some water now.','I want some water now.']}],
 items:[
 two('I ___ some milk now.',['want','am wanting'],'Bây giờ mình muốn uống sữa.','want không chia tiếp diễn → want.'),
 two('She ___ the answer now.',['knows','is knowing'],'Bây giờ cô ấy biết câu trả lời rồi.','know không chia tiếp diễn; She → knows.'),
 two('I ___ milk now.',['am drinking','drink'],'Bây giờ mình đang uống sữa.','drink là hành động, có now → am drinking.'),
 two('We ___ this song.',['like','are liking'],'Chúng mình thích bài hát này.','like không chia tiếp diễn → like.'),
 mc('Be quiet! I ___.',['am studying','study','studies','studying'],'Trật tự nào! Mình đang học.','Be quiet! → đang có việc xảy ra; study là hành động → am studying.',{full:'Be quiet! I am studying.'}),
 mc('He ___ help with his homework now.',['needs','is needing','need','are needing'],'Bây giờ cậu ấy cần giúp làm bài tập.','need không chia tiếp diễn; He → needs.'),
 tf('I am understanding this lesson.',false,'I understand this lesson.','Mình hiểu bài này.','understand không chia tiếp diễn.'),
 tf('My sister is making a cake now.',true,'My sister is making a cake now.','Bây giờ chị mình đang làm bánh.','make là hành động, có now → đúng.'),
 tf('He is loving his cat.',false,'He loves his cat.','Cậu ấy yêu con mèo của mình.','love không chia tiếp diễn; He → loves.'),
 ty('I ___ (not / know) her name.',['don’t know'],'Mình không biết tên cô ấy.','know không chia tiếp diễn → don’t know.'),
 ty('Look! They ___ (dance).',['are dancing'],'Nhìn kìa! Họ đang nhảy.','Look! + hành động → are dancing.')]},

{n:'Tìm lỗi sai',e:'Find the mistake',cards:[
 {h:'4 lỗi hay gặp nhất',steps:['Quên am / is / are.','Quên -ing.','Dùng do, does với V-ing.','Viết sai chính tả V-ing.'],n:'Bấm vào từ SAI trong câu, rồi gõ lại cho đúng.'}],
 items:[
 fx('She is cook dinner now.','cook',['cooking'],'Bây giờ cô ấy đang nấu bữa tối.','Sau is → V-ing: cooking.'),
 fx('They is playing chess.','is',['are'],'Họ đang chơi cờ.','They → are.'),
 fx('He is writeing a letter.','writeing',['writing'],'Cậu ấy đang viết thư.','write bỏ e → writing.'),
 fx('The dog is runing in the park.','runing',['running'],'Con chó đang chạy trong công viên.','run gấp đôi n → running.'),
 fx('Do you listening to me?','Do',['Are'],'Bạn có đang nghe mình nói không?','Có V-ing → Are you listening.'),
 fx('He doesn’t sleeping now.','doesn’t',['isn’t'],'Bây giờ cậu ấy không ngủ.','Có V-ing → isn’t.'),
 fx('I is doing my homework.','is',['am'],'Mình đang làm bài tập.','I → am.'),
 fx('Look! The bird is fly.','fly',['flying'],'Nhìn kìa! Con chim đang bay.','Sau is → V-ing: flying.'),
 fx('My parents are watch TV.','watch',['watching'],'Ba mẹ mình đang xem TV.','Sau are → V-ing: watching.'),
 fx('What does he doing?','does',['is'],'Cậu ấy đang làm gì?','Có doing (V-ing) → is.'),
 fx('Lan is siting on the chair.','siting',['sitting'],'Lan đang ngồi trên ghế.','sit gấp đôi t → sitting.'),
 fx('We are studing English now.','studing',['studying'],'Bây giờ chúng mình đang học tiếng Anh.','study giữ nguyên y → studying.')]},

{n:'Tự viết câu',e:'Write it yourself',cards:[
 {h:'Trước khi viết, nhớ 3 bước',steps:['Chủ ngữ là ai? am, is hay are?','Câu kể, câu "không", hay câu hỏi?','Thêm -ing cho đúng chính tả.']}],
 items:[
 wr(VN,'Tôi đang đọc sách.',['I am reading a book.','I am reading books.','I am reading.'],'read, a book','Tôi đang đọc sách.','I → am + reading.'),
 wr(VN,'Cô ấy đang ngủ.',['She is sleeping.'],'sleep','Cô ấy đang ngủ.','She → is + sleeping.'),
 wr(VN,'Họ đang chơi bóng đá.',['They are playing football.','They are playing soccer.'],'play, football','Họ đang chơi bóng đá.','They → are + playing.'),
 wr(VN,'Bây giờ trời đang mưa.',['It is raining now.','Now it is raining.','It is raining.'],'it, rain, now','Bây giờ trời đang mưa.','Nói thời tiết → It is raining.'),
 wr(VN,'Tôi đang không xem TV.',['I am not watching TV.'],'am not, watch TV','Tôi đang không xem TV.','I → am not + watching.'),
 wr(VN,'Bạn đang làm gì?',['What are you doing?'],'what, do','Bạn đang làm gì?','What + are + you + doing?'),
 wr(VN,'Mẹ tôi đang nấu ăn trong bếp.',['My mother is cooking in the kitchen.','My mum is cooking in the kitchen.','My mom is cooking in the kitchen.'],'my mother, cook, in the kitchen','Mẹ tôi đang nấu ăn trong bếp.','My mother = she → is + cooking.'),
 wr(VN,'Bạn có đang nghe nhạc không?',['Are you listening to music?'],'listen to music','Bạn có đang nghe nhạc không?','Are + you + V-ing?'),
 wr(VN,'Nhìn kìa! Con chó đang bơi.',['Look! The dog is swimming.'],'look, the dog, swim','Nhìn kìa! Con chó đang bơi.','The dog = it → is; swim gấp đôi m.'),
 wr(VN,'Nam đang viết thư điện tử.',['Nam is writing an email.','Nam is writing emails.','Nam is writing an e-mail.'],'write, an email','Nam đang viết thư điện tử.','Nam = he → is; write bỏ e → writing.')]},

{n:'Đọc: Sáng Chủ nhật',m:'Đọc: Chủ nhật',e:'Reading',read:{h:'A rainy Sunday',p:P1},cards:[
 {h:'Đọc từng câu, đừng vội',steps:['Đọc câu hỏi bên phải trước.','Tìm từ giống câu hỏi trong bài đọc bên trái.','Từ gạch chân: bấm vào để xem nghĩa.']}],
 items:[
 tf('The sun is shining.',false,'It is raining outside.','Ngoài trời đang mưa.','it is raining outside = ngoài trời đang mưa.',{ev:0}),
 mc('Where is the mother?',['In the kitchen','In the living room','In the garden','At school'],'Mẹ đang ở đâu?','My mother is in the kitchen.',{ev:2}),
 mc('What is the father doing now?',['Reading','Cooking','Playing','Sleeping'],'Bây giờ ba đang làm gì?','Thường thì ba chơi quần vợt, nhưng hôm nay he is reading a newspaper.',{ev:4}),
 ty('Lan and her friend ___ (sing) and dancing.',['are singing'],'Lan và bạn đang hát và nhảy.','They are singing and dancing.',{ev:6}),
 tf('The grandmother is sleeping.',false,'The grandmother isn’t sleeping.','Bà không ngủ.','My grandmother isn’t sleeping. Bà đang nói chuyện điện thoại.',{ev:8}),
 mc('Who is lying under the table?',['Lucky','Lan','Nam','Grandma'],'Ai đang nằm dưới gầm bàn?','Our dog, Lucky, is lying under the table.',{ev:10}),
 tf('Lucky is waiting for the cake.',true,'Lucky is waiting for the cake.','Lucky đang chờ bánh.','He is waiting for the cake.',{ev:11}),
 ty('The writer ___ (write) an email now.',['is writing'],'Bây giờ người viết đang viết thư điện tử.','I am writing this email to you. The writer = he / she → is; write bỏ e → writing.',{ev:13})]},

{n:'Điền vào đoạn văn',m:'Đoạn văn',e:'Fill in the story',read:{h:'In the classroom',p:`<p>Today {1} (be) Friday. We are in our classroom. We {2} (have) an art lesson.</p><p>Our teacher, Mrs Hoa, {3} (stand) near the board. She {4} (talk) about colours. Nam and Phong {5} (draw) a robot. Mai {6} (not / draw). She {7} (cut) some red paper. She usually {8} (make) flowers.</p><p>And me? I {9} (paint) a big rainbow. What {10} (you / do) now?</p>`},cards:[
 {h:'Đọc cả câu trước khi điền',steps:['Tìm chủ ngữ đứng trước chỗ trống.','Đang xảy ra hay lặp lại? Có từ như usually không?','Chia động từ trong ngoặc.']}],
 items:[
 ty('Today ___ (be) Friday.',['is'],'Hôm nay là thứ Sáu.','Today = 1 ngày → is.',{bl:1}),
 ty('We ___ (have) an art lesson.',['are having'],'Chúng mình đang học mỹ thuật.','We → are; have bỏ e → having.',{bl:2}),
 ty('Mrs Hoa ___ (stand) near the board.',['is standing'],'Cô Hoa đang đứng gần bảng.','Mrs Hoa = she → is standing.',{bl:3}),
 ty('She ___ (talk) about colours.',['is talking'],'Cô đang nói về màu sắc.','She → is talking.',{bl:4}),
 ty('Nam and Phong ___ (draw) a robot.',['are drawing'],'Nam và Phong đang vẽ một con rô-bốt.','2 người = they → are drawing.',{bl:5}),
 ty('Mai ___ (not / draw).',['isn’t drawing'],'Mai không vẽ.','Mai = she → isn’t drawing.',{bl:6}),
 ty('She ___ (cut) some red paper.',['is cutting'],'Bạn ấy đang cắt giấy đỏ.','She → is; cut gấp đôi t → cutting.',{bl:7}),
 ty('She usually ___ (make) flowers.',['makes'],'Bạn ấy thường làm hoa.','Có usually (thường) → hiện tại đơn; She → makes.',{bl:8}),
 ty('I ___ (paint) a big rainbow.',['am painting'],'Mình đang tô một chiếc cầu vồng to.','I → am painting.',{bl:9}),
 ty('What ___ (you / do) now?',['are you doing'],'Bây giờ bạn đang làm gì?','What + are + you + doing.',{bl:10})]},

{n:'Hạ cánh: Final Test',e:'20 câu',test:1,cards:[
 {h:'Bài kiểm tra 20 câu',steps:['Làm hết 20 câu, máy chưa báo đúng sai.','Cuối bài sẽ hiện điểm và đáp án chi tiết.'],n:'Bình tĩnh, tìm từ dấu hiệu trước nha!'}],
 items:[
 mc('My aunt ___ on the phone now.',['is talking','are talking','is talk','talking'],'Bây giờ cô mình đang nói chuyện điện thoại.','My aunt = she; now → is talking.'),
 mc('Look! The boys ___ a kite.',['are flying','is flying','are fly','flying'],'Nhìn kìa! Các bạn nam đang thả diều.','The boys = they; Look! → are flying.'),
 mc('I ___ TV at the moment.',['am not watching','don’t watching','am not watch','isn’t watching'],'Ngay lúc này mình không xem TV.','I → am not + V-ing.'),
 mc('___ your brother ___ now?',['Is … sleeping','Does … sleeping','Is … sleep','Are … sleeping'],'Bây giờ anh bạn có đang ngủ không?','your brother = he → Is + V-ing.',{full:'Is your brother sleeping now?'}),
 mc('Are they having lunch? – No, ___.',['they aren’t','they don’t','he isn’t','we aren’t'],'Họ có đang ăn trưa không? – Không.','Hỏi Are they → đáp No, they aren’t.'),
 mc('My mother ___ to the market every morning.',['goes','is going','go','are going'],'Mẹ mình đi chợ mỗi sáng.','every morning → hiện tại đơn; she → goes.'),
 mc('___ is Mai doing? – She’s drawing.',['What','Where','Who','When'],'Mai đang làm gì? – Cô ấy đang vẽ.','Hỏi việc đang làm → What … doing?'),
 mc('We ___ some water now.',['want','are wanting','wants','is wanting'],'Bây giờ chúng mình muốn uống nước.','want không chia tiếp diễn; We → want.'),
 mc('Listen! The baby ___.',['is crying','cries','cry','crying'],'Nghe kìa! Em bé đang khóc.','Listen! → tiếp diễn; The baby = it → is crying.'),
 mc('Tom usually ___ to school, but today he is walking.',['cycles','is cycling','cycle','are cycling'],'Tom thường đạp xe đến trường, nhưng hôm nay cậu ấy đi bộ.','usually → hiện tại đơn; Tom = he → cycles.'),
 ty('The girls ___ (dance) now.',['are dancing'],'Bây giờ các bạn nữ đang nhảy.','The girls = they → are; dance bỏ e → dancing.'),
 ty('Peter ___ (cut) the cake now.',['is cutting'],'Bây giờ Peter đang cắt bánh.','Peter = he → is; cut gấp đôi t → cutting.'),
 ty('We ___ (not / study) now.',['aren’t studying'],'Bây giờ chúng mình không học.','We → aren’t; study giữ y → studying.'),
 ty('___ (you / use) this pen?',['Are you using'],'Bạn có đang dùng cây bút này không?','Are you + V-ing; use bỏ e → using.',{full:'Are you using this pen?'}),
 fx('My father is drive to work now.','drive',['driving'],'Bây giờ ba mình đang lái xe đi làm.','Sau is → V-ing; drive bỏ e → driving.'),
 fx('Does it raining now?','Does',['Is'],'Bây giờ trời có đang mưa không?','Có V-ing → Is.'),
 or('The students are planting some trees.','Các bạn học sinh đang trồng cây.','Chủ ngữ + are + V-ing + cái gì.'),
 or('Where are your friends going?','Các bạn của bạn đang đi đâu?','Where + are + chủ ngữ + V-ing?'),
 wr(VN,'Họ đang chờ xe buýt.',['They are waiting for the bus.','They are waiting for a bus.'],'wait for, the bus','Họ đang chờ xe buýt.','They → are + waiting for.'),
 wr(VN,'Cô ấy đang không nấu ăn.',['She is not cooking.'],'isn’t, cook','Cô ấy đang không nấu ăn.','She → isn’t + cooking.')]}
]};
MORE.push(['climb','trèo'],['visit','thăm'],['cycle','đạp xe']);MORE.slice(-3).forEach(([b,m])=>{G1[b]=m;G2[ing(b)]=m;G3[s3(b)]=m});
})();
