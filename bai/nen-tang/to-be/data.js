/* am / is / are · nội dung. Quy ước giống present-simple/data.js: đáp án đúng của mc/two luôn viết ĐẦU TIÊN, core.js tự xáo vị trí. */
(()=>{
const mc=(q,o,v,g,x)=>({t:'mc',q,o,v,g,...x}),two=(q,o,v,g,x)=>({t:'two',q,o,v,g,...x}),ty=(q,a,v,g,x)=>({t:'ty',q,a,v,g,...x}),
or=(s,v,g,alt)=>({t:'or',s,v,g,alt:alt||[]}),fx=(q,w,a,v,g,x)=>({t:'fx',q,w,a,v,g,...x}),tf=(q,a,k,v,g,x)=>({t:'tf',q,a,k,v,g,...x}),
so=(q,c,v,g)=>({t:'so',q,c,v,g}),ma=p=>({t:'ma',p}),wr=(lab,q,a,h,v,g)=>({t:'wr',lab,q,a,h,v,g});
const VN='Viết sang tiếng Anh',NEG='Viết thành câu phủ định (không)',ASK='Viết thành câu hỏi (…không?)',BOLD='Đặt câu hỏi cho phần in đậm';

/* từ vựng: [từ, câu mẫu, IPA, nghĩa, hình] */
const VERBS=[
['happy','I am happy.','/ˈhæpi/','vui','😊'],['sad','He is sad.','/sæd/','buồn','😢'],['tired','They are tired.','/ˈtaɪəd/','mệt','😩'],['hungry','I am hungry.','/ˈhʌŋɡri/','đói bụng','🍽️'],['thirsty','The dog is thirsty.','/ˈθɜːsti/','khát nước','🥤'],['angry','She is angry.','/ˈæŋɡri/','tức giận','😠'],
['busy','My mother is busy.','/ˈbɪzi/','bận rộn','📋'],['late','You are late.','/leɪt/','trễ, muộn','⏰'],['tall','My brother is tall.','/tɔːl/','cao','🦒'],['short','I am short.','/ʃɔːt/','thấp, ngắn','📏'],['young','They are young.','/jʌŋ/','trẻ','👶'],['old','This house is old.','/əʊld/','già, cũ','🏚️'],
['hot','It is hot today.','/hɒt/','nóng','🥵'],['cold','It is cold today.','/kəʊld/','lạnh','🥶'],['sick','Nam is sick today.','/sɪk/','bệnh','🤒'],['kind','Our teacher is kind.','/kaɪnd/','tốt bụng','🤗'],['funny','Tom is funny.','/ˈfʌni/','vui tính, buồn cười','🤡'],['beautiful','The flowers are beautiful.','/ˈbjuːtɪfl/','đẹp','🌸'],
['student','I am a student.','/ˈstjuːdnt/','học sinh','🧑‍🎓'],['teacher','She is a teacher.','/ˈtiːtʃə/','giáo viên','👩‍🏫'],['doctor','He is a doctor.','/ˈdɒktə/','bác sĩ','🩺'],['nurse','My aunt is a nurse.','/nɜːs/','y tá','💉'],['farmer','They are farmers.','/ˈfɑːmə/','nông dân','🌾'],['driver','My uncle is a driver.','/ˈdraɪvə/','tài xế','🚕'],
['cook','My father is a cook.','/kʊk/','đầu bếp','👨‍🍳'],['engineer','He is an engineer.','/ˌendʒɪˈnɪə/','kỹ sư','👷'],['singer','She is a singer.','/ˈsɪŋə/','ca sĩ','🎤'],['friend','Lan is my friend.','/frend/','bạn','🤝'],['classmate','We are classmates.','/ˈklɑːsmeɪt/','bạn cùng lớp','🏫'],['cousin','Ben is my cousin.','/ˈkʌzn/','anh chị em họ','👨‍👩‍👧‍👦'],
['at home','I am at home.','/ət ˈhəʊm/','ở nhà','🏠'],['at school','We are at school.','/ət ˈskuːl/','ở trường','🎒'],['at work','My parents are at work.','/ət ˈwɜːk/','ở chỗ làm','💼'],['in bed','The baby is in bed.','/ɪn ˈbed/','ở trên giường','🛏️'],['in the kitchen','Mum is in the kitchen.','/ɪn ðə ˈkɪtʃɪn/','ở trong bếp','🍳'],['in the garden','The cat is in the garden.','/ɪn ðə ˈɡɑːdn/','ở trong vườn','🌳']];
const vm=i=>ma(VERBS.slice(i,i+6).map(v=>[v[0],v[3]]));

const DIC={am:'thì, là, ở (đi với I)',is:'thì, là, ở (đi với he/she/it)',are:'thì, là, ở (đi với you/we/they)',be:'dạng gốc, phải đổi thành am / is / are',do:'trợ động từ, dùng khi có động từ thường',does:'trợ động từ, dùng khi có động từ thường',has:'có (he/she/it)',have:'có (I/you/we/they)',
"am not":'không thì, không là, không ở (I)',"isn't":'không thì, không là, không ở (he/she/it)',"aren't":'không thì, không là, không ở (you/we/they)',"don't":'không (dùng với động từ thường)',"doesn't":'không (dùng với động từ thường)',"amn't":'sai: không có dạng viết tắt này',
i:'tôi, mình',he:'anh ấy, ông ấy',she:'cô ấy, bà ấy',it:'nó (1 vật, 1 con vật)',we:'chúng ta, chúng tôi',you:'bạn, các bạn',they:'họ, chúng nó',
"i'm":'I am',"he's":'he is',"she's":'she is',"it's":'it is (nó thì, là)',"we're":'we are',"you're":'you are (bạn thì, là)',"they're":'they are (họ thì, là)',
his:'của anh ấy',her:'của cô ấy',its:'của nó',your:'của bạn',their:'của họ',our:'của chúng ta',my:'của mình',
a:'một (trước phụ âm)',an:'một (trước u, e, o, a, i)','(không cần từ nào)':'để trống, vì danh từ số nhiều không có a / an',the:'(cái, người) đã biết rõ',
what:'cái gì, gì',where:'ở đâu',who:'ai',when:'khi nào',why:'tại sao',how:'như thế nào','how old':'bao nhiêu tuổi','what time':'mấy giờ','what colour':'màu gì','how much':'bao nhiêu tiền','how often':'bao lâu một lần',
'i am':'tôi thì, tôi là','he is':'anh ấy thì, là','she is':'cô ấy thì, là','it is':'nó thì, là','we are':'chúng tôi thì, là','they are':'họ thì, là','you are':'bạn thì, là','i do':'dùng khi hỏi Do you …?','she does':'dùng khi hỏi Does she …?','he does':'dùng khi hỏi Does he …?','they do':'dùng khi hỏi Do they …?',
"she isn't":'cô ấy không',"he isn't":'anh ấy không',"it isn't":'nó không',"they aren't":'họ không',"i'm not":'tôi không',"we aren't":'chúng tôi không',"she doesn't":'dùng khi hỏi Does she …?',"they don't":'dùng khi hỏi Do they …?',"he doesn't":'dùng khi hỏi Does he …?',"you aren't":'bạn không',"she aren't":'sai: she đi với is',"they isn't":'sai: they đi với are',"i amn't":'sai: không có dạng này','they is':'sai: they đi với are',
'eleven':'11 tuổi','ten':'10 tuổi','twelve':'12 tuổi','nine':'9 tuổi','a nurse':'y tá','a teacher':'giáo viên','a cook':'đầu bếp','a driver':'tài xế','in the garden':'ở trong vườn','in the kitchen':'ở trong bếp','at school':'ở trường','in bed':'ở trên giường','mimi':'Mimi (tên con mèo)','mai':'Mai','hoa':'Hoa','bin':'Bin'};

const P1=`<p><s0>My name is Mai.</s0> <s1>I am eleven years old and I am from Da Nang.</s1> <s2>There are four people in my [family|gia đình].</s2></p><p><s3>My father is a cook.</s3> <s4>He is tall and very [funny|vui tính].</s4> <s5>My mother is a nurse, and she is often [busy|bận rộn].</s5> <s6>My little brother, Bin, is only five.</s6> <s7>He isn’t at school today because he is [sick|bệnh].</s7></p><p><s8>It is seven o’clock in the evening now.</s8> <s9>My parents are in the kitchen.</s9> <s10>Bin is in bed.</s10> <s11>Our cat, Mimi, is under the table.</s11> <s12>She is black and white.</s12> <s13>We are not [rich|giàu], but we are very happy.</s13></p>`;

const F=(...b)=>b;
window.LESSON={key:'gn-to-be',scene:'river',title:'am, is, are',en:'The verb be',VERBS,DIC,
VOC:{nav:'Từ vựng',h:'36 từ hay đi với am, is, are',note:'Chữ đỏ là câu mẫu.',hide:'Che câu mẫu',show:'Hiện câu mẫu'},stages:[
{n:'Từ hay đi với be',m:'Từ vựng',e:'36 words',ins:'Nối từ tiếng Anh với nghĩa',cards:[
 {h:'Sau am / is / are thường là 3 loại từ',ex:[['She is <b>happy</b>.','Cô ấy vui. (tính từ)'],['She is <b>a student</b>.','Cô ấy là học sinh. (danh từ)'],['She is <b>at home</b>.','Cô ấy ở nhà. (nơi chốn)']],n:'Mình ôn 36 từ này trước cho dễ học nha!'}],
 items:[vm(0),vm(6),vm(12),vm(18),vm(24),vm(30)]},

{n:'be nghĩa là gì?',e:'Three meanings',cols:['LÀ ai, cái gì','Như thế nào','Ở đâu'],ins:'Câu này nói về điều gì?',cards:[
 {h:'am / is / are có 3 nghĩa',list:[['I am a student.','LÀ: nói ai, cái gì'],['I am tired.','THÌ: nói như thế nào'],['I am at home.','Ở: nói ở đâu']]},
 {h:'Tiếng Việt hay bỏ chữ "thì"',ex:[['She <b>is</b> tall.','Cô ấy cao.']],n:'Tiếng Việt nói "Cô ấy cao". Tiếng Anh KHÔNG được nói "She tall", phải có is.'}],
 items:[
 so('I am a student.',0,'Mình là học sinh.','a student = học sinh → nói mình LÀ ai.'),
 so('The soup is hot.',1,'Món canh nóng.','hot = nóng → nói món canh NHƯ THẾ NÀO.'),
 so('My father is at work.',2,'Ba mình ở chỗ làm.','at work = ở chỗ làm → nói Ở ĐÂU.'),
 so('They are hungry.',1,'Họ đói bụng.','hungry = đói → NHƯ THẾ NÀO.'),
 so('Mrs Lan is a doctor.',0,'Bà Lan là bác sĩ.','a doctor = bác sĩ → LÀ ai.'),
 so('The books are on the desk.',2,'Mấy quyển sách ở trên bàn.','on the desk = ở trên bàn → Ở ĐÂU.'),
 so('We are classmates.',0,'Chúng mình là bạn cùng lớp.','classmates = bạn cùng lớp → LÀ ai.'),
 so('The cat is in the garden.',2,'Con mèo ở trong vườn.','in the garden = trong vườn → Ở ĐÂU.'),
 so('My sister is very kind.',1,'Chị mình rất tốt bụng.','kind = tốt bụng → NHƯ THẾ NÀO.'),
 two('Câu nào đúng?',['She is tall.','She tall.'],'Cô ấy cao.','tall là tính từ → phải có is ở trước.',{vq:1}),
 two('Câu nào đúng?',['They are at school.','They at school.'],'Họ ở trường.','at school là nơi chốn → phải có are ở trước.',{vq:1}),
 two('Câu nào đúng?',['I am hungry.','I hungry.'],'Mình đói bụng.','hungry là tính từ → phải có am ở trước.',{vq:1})]},

{n:'Ai đi với am, is, are?',m:'am, is hay are?',e:'Subjects',cols:['am','is','are'],ins:'Chủ ngữ này đi với từ nào?',cards:[
 {h:'I chỉ đi với AM',f:F(['I','s'],['am','v']),ex:[['I <b>am</b> eleven.','Mình 11 tuổi.']]},
 {h:'1 người, 1 vật → IS',f:F(['He / She / It','s'],['is','v']),ex:[['Nam <b>is</b> tall.','Nam cao.'],['The cat <b>is</b> black.','Con mèo màu đen.']]},
 {h:'Từ 2 trở lên, và YOU → ARE',f:F(['You / We / They','s'],['are','v']),ex:[['Nam and Mai <b>are</b> friends.','Nam và Mai là bạn.'],['You <b>are</b> funny.','Bạn vui tính.']],n:'YOU luôn đi với are, dù chỉ nói với 1 bạn.'}],
 items:[
 so('I',0,'mình, tôi','I chỉ đi với am.'),so('She',1,'cô ấy','1 người → is.'),so('They',2,'họ','Nhiều người → are.'),so('You',2,'bạn, các bạn','you luôn đi với are.'),
 so('My father',1,'ba mình','My father = he → is.'),so('My parents',2,'ba mẹ mình','2 người = they → are.'),so('Lan and I',2,'Lan và mình','Có "and I" = we → are.'),so('The dog',1,'con chó','1 con vật = it → is.'),
 so('The dogs',2,'mấy con chó','dogs có -s → nhiều con = they → are.'),so('My school',1,'trường mình','1 nơi = it → is.'),so('These books',2,'những quyển sách này','books có -s → they → are.'),so('Mr Hai',1,'thầy Hải','1 người = he → is.'),
 so('Your shoes',2,'đôi giày của bạn','shoes có -s → they → are.'),so('The children',2,'bọn trẻ','children = nhiều em bé (số nhiều đặc biệt) → are.')]},

{n:'Câu khẳng định',e:'Positive sentences',cards:[
 {h:'Chủ ngữ + am / is / are + …',f:F(['She','s'],['is','v'],['a nurse','r']),ex:[['She <b>is</b> a nurse.','Cô ấy là y tá.'],['We <b>are</b> at school.','Chúng mình ở trường.']]},
 {h:'Làm đúng 2 bước',steps:['Tìm chủ ngữ: ai, cái gì? Có mấy người, mấy vật?','I → am. Một → is. Nhiều hoặc you → are.']}],
 items:[
 two('I ___ tired.',['am','is'],'Mình mệt.','I → am.'),
 two('My mother ___ at work.',['is','are'],'Mẹ mình ở chỗ làm.','My mother = she → is.'),
 two('We ___ classmates.',['are','is'],'Chúng mình là bạn cùng lớp.','We → are.'),
 two('You ___ very kind.',['are','is'],'Bạn rất tốt bụng.','You → are.'),
 mc('Tom and Ben ___ in the garden.',['are','is','am','be'],'Tom và Ben ở trong vườn.','2 người = they → are.'),
 mc('My bag ___ new.',['is','are','am','be'],'Cặp của mình mới.','My bag = it → is.'),
 mc('My shoes ___ old.',['are','is','am','be'],'Đôi giày của mình cũ rồi.','My shoes = they → are.'),
 ty('The baby ___ (be) in bed.',['is'],'Em bé ở trên giường.','The baby = 1 bé → is.'),
 ty('I ___ (be) a student in grade 6.',['am'],'Mình là học sinh lớp 6.','I → am.'),
 ty('My grandparents ___ (be) old.',['are'],'Ông bà mình già rồi.','My grandparents = they → are.'),
 ty('Lan and I ___ (be) good friends.',['are'],'Lan và mình là bạn thân.','Lan and I = we → are.'),
 or('My uncle is a driver.','Chú mình là tài xế.','Chủ ngữ + is + a + nghề.'),
 or('The flowers are very beautiful.','Những bông hoa rất đẹp.','Chủ ngữ + are + very + tính từ.'),
 or('Your books are on the desk.','Sách của bạn ở trên bàn.','Chủ ngữ + are + ở đâu.')]},

{n:'Viết tắt: I’m, he’s, they’re',m:'Viết tắt',e:'Short forms',ins:'Nối dạng viết tắt với dạng đầy đủ',cards:[
 {h:'Khi nói chuyện, mình nói gọn lại',list:[['I’m','I am'],['He’s','He is'],['She’s','She is'],['It’s','It is'],['You’re','You are'],['We’re','We are'],['They’re','They are']],n:'Dấu ’ thay cho chữ bị bỏ đi.'}],
 items:[
 ma([['I’m','I am'],['He’s','He is'],['She’s','She is'],['It’s','It is'],['We’re','We are'],['They’re','They are']]),
 mc('___ a nurse. (cô ấy)',['She’s','He’s','They’re','I’m'],'Cô ấy là y tá.','cô ấy = she; she is → She’s.',{full:'She’s a nurse.'}),
 mc('___ at home. (họ)',['They’re','We’re','She’s','It’s'],'Họ ở nhà.','họ = they; they are → They’re.',{full:'They’re at home.'}),
 mc('Look at the dog! ___ big.',['It’s','They’re','I’m','You’re'],'Nhìn con chó kìa! Nó to quá.','the dog = it; it is → It’s.'),
 mc('My name is Nam. ___ eleven.',['I’m','He’s','You’re','We’re'],'Mình tên Nam. Mình 11 tuổi.','Nói về mình → I am → I’m.'),
 mc('Mai and I are in class 6A. ___ classmates.',['We’re','They’re','She’s','I’m'],'Mai và mình học lớp 6A. Chúng mình là bạn cùng lớp.','Mai and I = we; we are → We’re.'),
 ty('He is tall. = ___ tall.',['He’s'],'Cậu ấy cao.','He is → He’s.',{strict:1,full:'He’s tall.'}),
 ty('They are busy. = ___ busy.',['They’re'],'Họ bận.','They are → They’re.',{strict:1,full:'They’re busy.'}),
 ty('It is cold. = ___ cold.',['It’s'],'Trời lạnh.','It is → It’s.',{strict:1,full:'It’s cold.'}),
 ty('You are late. = ___ late.',['You’re'],'Bạn trễ rồi.','You are → You’re.',{strict:1,full:'You’re late.'}),
 ty('I am thirsty. = ___ thirsty.',['I’m'],'Mình khát nước.','I am → I’m.',{strict:1,full:'I’m thirsty.'}),
 ty('We are at school. = ___ at school.',['We’re'],'Chúng mình ở trường.','We are → We’re.',{strict:1,full:'We’re at school.'})]},

{n:'Câu phủ định: thêm not',m:'Câu phủ định',e:'am not · isn’t · aren’t',cards:[
 {h:'Thêm NOT ngay sau am / is / are',f:F(['She','s'],['is','v'],['not','x'],['tired','r']),ex:[['She is <b>not</b> tired.','Cô ấy không mệt.']]},
 {h:'Viết tắt',list:[['isn’t','is not'],['aren’t','are not'],['I’m not','I am not']],n:'KHÔNG có "amn’t". Với I, viết I’m not.'},
 {h:'KHÔNG dùng don’t / doesn’t',bad:1,jump:['She doesn’t tired.','She isn’t tired.'],n:'tired là tính từ, không phải động từ.'}],
 items:[
 two('He ___ at home.',['isn’t','aren’t'],'Cậu ấy không ở nhà.','He → is not = isn’t.'),
 two('They ___ hungry.',['aren’t','isn’t'],'Họ không đói.','They → are not = aren’t.'),
 two('I ___ tired.',['am not','isn’t'],'Mình không mệt.','I → am not.'),
 two('My sister ___ a teacher.',['isn’t','doesn’t'],'Chị mình không phải là giáo viên.','a teacher là danh từ → dùng isn’t, không dùng doesn’t.'),
 mc('The shops ___ open today.',['aren’t','isn’t','don’t','am not'],'Hôm nay các cửa hàng không mở cửa.','The shops = they; open ở đây là tính từ → aren’t.'),
 mc('Your phone ___ in the bag.',['isn’t','aren’t','doesn’t','am not'],'Điện thoại của bạn không có trong cặp.','Your phone = it; in the bag là nơi chốn → isn’t.'),
 ty('Tom ___ (not / be) tall.',['isn’t'],'Tom không cao.','Tom = he → isn’t.'),
 ty('We ___ (not / be) late.',['aren’t'],'Chúng mình không trễ.','We → aren’t.'),
 ty('I ___ (not / be) angry.',['am not'],'Mình không giận.','I → am not. Không có amn’t.'),
 wr(NEG,'She is a singer.',['She isn’t a singer.'],'isn’t','Cô ấy không phải là ca sĩ.','She → is not = isn’t.'),
 wr(NEG,'They are at work.',['They aren’t at work.'],'aren’t','Họ không ở chỗ làm.','They → are not = aren’t.'),
 wr(NEG,'I am from Hue.',['I am not from Hue.'],'am not','Mình không phải người Huế.','I → am not.'),
 or('It isn’t cold today.','Hôm nay trời không lạnh.','It + isn’t + tính từ + khi nào.',['Today it isn’t cold.']),
 or('My parents aren’t at home.','Ba mẹ mình không ở nhà.','Chủ ngữ + aren’t + ở đâu.')]},

{n:'Câu hỏi và trả lời ngắn',m:'Câu hỏi',e:'Yes / No questions',cards:[
 {h:'Đưa am / is / are lên ĐẦU câu',jump:['She is tired.','Is she tired?'],ex:[['<b>Is</b> she tired?','Cô ấy có mệt không?'],['<b>Are</b> they at home?','Họ có ở nhà không?']]},
 {h:'Trả lời ngắn: hỏi gì đáp nấy',ex:[['Is she tired? – Yes, she <b>is</b>.','Có.'],['Are they at home? – No, they <b>aren’t</b>.','Không.']]},
 {h:'Hỏi YOU, đáp I',ex:[['Are <b>you</b> hungry? – Yes, <b>I am</b>.','Bạn đói không? – Có.'],['Are <b>you</b> hungry? – No, <b>I’m not</b>.','Bạn đói không? – Không.']],n:'Câu Yes KHÔNG viết tắt: Yes, I am. (không viết Yes, I’m.)'}],
 items:[
 two('___ you hungry?',['Are','Do'],'Bạn có đói không?','hungry là tính từ → Are.'),
 two('___ your brother at school?',['Is','Are'],'Anh bạn có ở trường không?','your brother = he → Is.'),
 two('___ they your friends?',['Are','Is'],'Họ có phải là bạn của bạn không?','they → Are.'),
 two('___ I late?',['Am','Are'],'Mình có trễ không?','I → Am.'),
 mc('Is Lan a singer? – Yes, ___.',['she is','she does','he is','they are'],'Lan có phải là ca sĩ không? – Phải.','Lan = she; hỏi Is → đáp Yes, she is.'),
 mc('Are you tired? – No, ___.',['I’m not','I amn’t','you aren’t','she isn’t'],'Bạn có mệt không? – Không.','Hỏi you → đáp I: No, I’m not.'),
 mc('Are your parents at home? – No, ___.',['they aren’t','they don’t','they isn’t','we aren’t'],'Ba mẹ bạn có ở nhà không? – Không.','your parents = they; hỏi Are → đáp aren’t.'),
 mc('Is the water cold? – Yes, ___.',['it is','it isn’t','he is','they are'],'Nước có lạnh không? – Có.','the water = it → Yes, it is.'),
 ty('___ (he / be) a farmer?',['Is he'],'Ông ấy có phải là nông dân không?','he → Is he.'),
 ty('___ (they / be) busy?',['Are they'],'Họ có bận không?','they → Are they.'),
 wr(ASK,'Tom is sick.',['Is Tom sick?'],'Is …?','Tom có bệnh không?','Đưa Is lên đầu câu.'),
 wr(ASK,'The books are new.',['Are the books new?'],'Are …?','Mấy quyển sách có mới không?','Đưa Are lên đầu câu.'),
 or('Is your teacher from England?','Giáo viên của bạn có phải người Anh không?','Is + chủ ngữ + from + nước nào?'),
 or('Are you good at maths?','Bạn có giỏi toán không?','Are + you + good at + môn?')]},

{n:'a, an và nghề nghiệp',m:'a, an, số nhiều',e:'a nurse · nurses',cards:[
 {h:'1 người → phải có A hoặc AN',ex:[['He is <b>a</b> driver.','Anh ấy là tài xế.'],['He is <b>an</b> engineer.','Anh ấy là kỹ sư.']],n:'AN đứng trước âm a, e, i, o, u. Còn lại dùng A.'},
 {h:'Nhiều người → bỏ a / an, thêm S',jump:['He is a student.','They are students.'],n:'they, we đi với danh từ có -s.'}],
 items:[
 two('She is ___ nurse.',['a','an'],'Cô ấy là y tá.','nurse bắt đầu bằng n → a.'),
 two('My uncle is ___ engineer.',['an','a'],'Chú mình là kỹ sư.','engineer bắt đầu bằng e → an.'),
 two('They are ___.',['farmers','a farmer'],'Họ là nông dân.','They = nhiều người → farmers (có -s, không có a).'),
 two('I am ___.',['a student','students'],'Mình là học sinh.','I = 1 người → a student.'),
 mc('Lan is ___ singer.',['a','an','are','(không cần từ nào)'],'Lan là ca sĩ.','1 người; singer bắt đầu bằng s → a.'),
 mc('It is ___ orange.',['an','a','are','(không cần từ nào)'],'Đó là một quả cam.','orange bắt đầu bằng o → an.'),
 mc('We are ___ classmates.',['(không cần từ nào)','a','an','is'],'Chúng mình là bạn cùng lớp.','classmates là số nhiều → không có a / an.',{full:'We are classmates.'}),
 tf('My mother is teacher.',false,'My mother is a teacher.','Mẹ mình là giáo viên.','1 người → phải có a: a teacher.'),
 tf('They are doctors.',true,'They are doctors.','Họ là bác sĩ.','They → danh từ số nhiều, không có a → đúng.'),
 tf('We are a student.',false,'We are students.','Chúng mình là học sinh.','We = nhiều người → students.'),
 wr('Đổi I thành We','I am a student.',['We are students.'],'We are … (thêm -s)','Chúng mình là học sinh.','We → are; a student → students.'),
 wr('Đổi They thành He','They are cooks.',['He is a cook.'],'He is a …','Anh ấy là đầu bếp.','He → is; cooks → a cook.')]},

{n:'Tuổi, giờ, thời tiết',e:'Age · time · weather',cards:[
 {h:'Nói TUỔI: dùng be, không dùng have',bad:1,jump:['I have eleven years old.','I am eleven years old.']},
 {h:'Nói GIỜ, NGÀY, THỜI TIẾT: dùng IT IS',ex:[['<b>It is</b> seven o’clock.','Bây giờ là 7 giờ.'],['<b>It is</b> Monday.','Hôm nay là thứ Hai.'],['<b>It is</b> hot today.','Hôm nay trời nóng.']]},
 {h:'Nói QUÊ: be from',ex:[['I <b>am from</b> Vietnam.','Mình đến từ Việt Nam.']]}],
 items:[
 two('I ___ eleven years old.',['am','have'],'Mình 11 tuổi.','Nói tuổi dùng be: I am.'),
 two('My sister ___ six years old.',['is','has'],'Em gái mình 6 tuổi.','Nói tuổi dùng be: My sister = she → is.'),
 mc('___ is hot today.',['It','He','They','I'],'Hôm nay trời nóng.','Nói thời tiết → It is.'),
 mc('___ is eight o’clock.',['It','She','You','We'],'Bây giờ là 8 giờ.','Nói giờ → It is.'),
 mc('They ___ from Australia.',['are','is','have','do'],'Họ đến từ nước Úc.','be from = đến từ; they → are.'),
 ty('It ___ (be) Sunday today.',['is'],'Hôm nay là Chủ nhật.','It → is.'),
 ty('My grandfather ___ (be) seventy years old.',['is'],'Ông mình 70 tuổi.','My grandfather = he → is.'),
 ty('Nam and Lan ___ (be) twelve years old.',['are'],'Nam và Lan 12 tuổi.','2 người = they → are.'),
 fx('My brother has ten years old.','has',['is'],'Em trai mình 10 tuổi.','Nói tuổi dùng be, không dùng have → is.'),
 or('It is very cold in winter.','Mùa đông trời rất lạnh.','It is + tính từ + mùa nào.',['In winter it is very cold.']),
 or('My friend is from Japan.','Bạn mình đến từ Nhật Bản.','Chủ ngữ + is + from + nước.'),
 or('It is half past six.','Bây giờ là 6 giờ rưỡi.','It is + giờ.')]},

{n:'Câu hỏi có từ để hỏi',m:'Câu hỏi Wh-',e:'Wh- questions',ins:'Nối từ để hỏi với nghĩa',cards:[
 {h:'Từ để hỏi + am / is / are + chủ ngữ',f:F(['Where','r'],['is','v'],['my bag','s'],['?','r']),ex:[['<b>Where</b> is my bag?','Cặp của mình ở đâu?'],['<b>How old</b> are you?','Bạn bao nhiêu tuổi?']]},
 {h:'Nhớ các từ này',list:[['What','cái gì'],['Where','ở đâu'],['Who','ai'],['When','khi nào'],['Why','tại sao'],['How','như thế nào'],['How old','bao nhiêu tuổi'],['What colour','màu gì']]}],
 items:[
 ma([['What','cái gì'],['Where','ở đâu'],['Who','ai'],['When','khi nào'],['How old','bao nhiêu tuổi'],['What colour','màu gì']]),
 mc('___ are you? – I’m eleven.',['How old','How','Who','Where'],'Bạn bao nhiêu tuổi? – Mình 11 tuổi.','eleven = 11 tuổi → How old.'),
 mc('___ is your school? – In Tran Phu Street.',['Where','When','Who','What colour'],'Trường bạn ở đâu? – Ở đường Trần Phú.','Trả lời nơi chốn → Where.'),
 mc('___ is that boy? – He’s my cousin.',['Who','Where','When','How old'],'Bạn nam kia là ai? – Cậu ấy là em họ của mình.','Trả lời là người → Who.'),
 mc('___ is your new bike? – It’s blue.',['What colour','Who','When','Where'],'Xe đạp mới của bạn màu gì? – Màu xanh.','blue = màu xanh → What colour.'),
 mc('___ is your birthday? – In March.',['When','Where','Who','How old'],'Sinh nhật bạn khi nào? – Vào tháng Ba.','In March = thời gian → When.'),
 mc('___ are you sad? – Because my dog is sick.',['Why','Who','Where','What'],'Sao bạn buồn? – Vì con chó của mình bị bệnh.','Có because → Why.'),
 two('Where ___ my shoes?',['are','is'],'Giày của mình ở đâu?','my shoes = they → are.'),
 two('Who ___ your teacher?',['is','are'],'Giáo viên của bạn là ai?','your teacher = 1 người → is.'),
 wr(BOLD,'Mai is <b>in the kitchen</b>.',['Where is Mai?'],'Where is …?','Mai ở đâu?','in the kitchen = nơi chốn → Where.'),
 wr(BOLD,'He is <b>twelve years old</b>.',['How old is he?'],'How old …?','Cậu ấy bao nhiêu tuổi?','twelve years old = tuổi → How old.'),
 or('What is your name?','Tên bạn là gì?','What + is + your name?'),
 or('Where are your parents now?','Bây giờ ba mẹ bạn ở đâu?','Where + are + chủ ngữ?',['Where are your parents now?','Now where are your parents?'])]},

{n:'it’s hay its? you’re hay your?',m:'it’s hay its?',e:'Easy to mix up',ins:'Nối từ với nghĩa',cards:[
 {h:'Có dấu ’ → là am / is / are',list:[['it’s','it is: nó thì, là'],['you’re','you are: bạn thì, là'],['they’re','they are: họ thì, là'],['he’s','he is: anh ấy thì, là']]},
 {h:'Không có dấu ’ → "của ai", đứng trước danh từ',list:[['its name','tên của nó'],['your name','tên của bạn'],['their name','tên của họ'],['his name','tên của anh ấy']]},
 {h:'Mẹo thử',steps:['Thay bằng it is, you are, they are, he is.','Nghe hợp lý → dùng từ có dấu ’.','Nghe kỳ → dùng its, your, their, his.']}],
 items:[
 ma([['it’s','it is'],['its','của nó'],['you’re','you are'],['your','của bạn'],['they’re','they are'],['their','của họ']]),
 two('___ a small cat.',['It’s','Its'],'Đó là một con mèo nhỏ.','It is a small cat → It’s.'),
 two('___ name is Mimi.',['Its','It’s'],'Tên của nó là Mimi.','tên CỦA NÓ → Its.'),
 two('___ my best friend.',['You’re','Your'],'Bạn là bạn thân nhất của mình.','You are my best friend → You’re.'),
 two('___ bag is on the chair.',['Your','You’re'],'Cặp của bạn ở trên ghế.','cặp CỦA BẠN → Your.'),
 two('___ from Canada.',['They’re','Their'],'Họ đến từ Canada.','They are from Canada → They’re.'),
 two('___ house is big.',['Their','They’re'],'Nhà của họ to.','nhà CỦA HỌ → Their.'),
 two('___ ten years old.',['He’s','His'],'Cậu ấy 10 tuổi.','He is ten years old → He’s.'),
 two('___ father is a doctor.',['His','He’s'],'Ba của cậu ấy là bác sĩ.','ba CỦA CẬU ẤY → His.'),
 mc('I have a dog. ___ very funny.',['It’s','Its','They’re','His'],'Mình có một con chó. Nó rất buồn cười.','It is very funny → It’s.'),
 mc('Tom and Ann are here. ___ mother is a nurse.',['Their','They’re','Its','You’re'],'Tom và Ann ở đây. Mẹ của họ là y tá.','mẹ CỦA HỌ → Their.'),
 fx('Your late today.','Your',['You’re','You are'],'Hôm nay bạn trễ.','You are late → You’re.')]},

{n:'be hay do / does?',e:'Be or do?',cards:[
 {h:'Có tính từ, danh từ, nơi chốn → am / is / are',ex:[['He <b>is</b> tall.','Cậu ấy cao.'],['<b>Are</b> you a student?','Bạn có phải là học sinh không?']]},
 {h:'Có ĐỘNG TỪ (like, go, play…) → do / does',ex:[['He <b>doesn’t</b> like milk.','Cậu ấy không thích sữa.'],['<b>Do</b> you play chess?','Bạn có chơi cờ không?']]},
 {h:'Không để be cạnh động từ nguyên mẫu',bad:1,jump:['I am like cats.','I like cats.']}],
 items:[
 two('___ you like English?',['Do','Are'],'Bạn có thích tiếng Anh không?','like là động từ → Do.'),
 two('___ you good at English?',['Are','Do'],'Bạn có giỏi tiếng Anh không?','good là tính từ → Are.'),
 two('She ___ live here.',['doesn’t','isn’t'],'Cô ấy không sống ở đây.','live là động từ → doesn’t.'),
 two('She ___ here today.',['isn’t','doesn’t'],'Hôm nay cô ấy không có ở đây.','here là nơi chốn, câu không có động từ khác → isn’t.'),
 mc('My friends ___ in the library.',['are','do','is','does'],'Các bạn mình ở trong thư viện.','in the library là nơi chốn; my friends = they → are.'),
 mc('___ your father work in a bank?',['Does','Is','Do','Are'],'Ba bạn có làm việc ở ngân hàng không?','work là động từ; your father = he → Does.'),
 mc('Is he funny? – Yes, he ___.',['is','does','do','has'],'Cậu ấy có vui tính không? – Có.','Hỏi Is → đáp is.'),
 mc('Does she like music? – No, she ___.',['doesn’t','isn’t','don’t','aren’t'],'Cô ấy có thích âm nhạc không? – Không.','Hỏi Does → đáp doesn’t.'),
 tf('They are play football.',false,'They play football.','Họ chơi đá bóng.','play là động từ nguyên mẫu, không đứng cạnh are.'),
 tf('Is Mai a good student?',true,'Is Mai a good student?','Mai có phải là học sinh giỏi không?','a good student là cụm danh từ → Is là đúng.'),
 tf('He doesn’t happy.',false,'He isn’t happy.','Cậu ấy không vui.','happy là tính từ → isn’t.'),
 fx('Do you hungry?','Do',['Are'],'Bạn có đói không?','hungry là tính từ → Are.')]},

{n:'Tìm lỗi sai',e:'Find the mistake',cards:[
 {h:'4 lỗi hay gặp nhất',steps:['Nhầm is với are (đếm xem có mấy người, mấy vật).','Quên am / is / are trước tính từ.','Dùng don’t, doesn’t với tính từ.','Dùng have khi nói tuổi.'],n:'Bấm vào từ SAI trong câu, rồi gõ lại cho đúng.'}],
 items:[
 fx('My parents is doctors.','is',['are'],'Ba mẹ mình là bác sĩ.','My parents = they → are.'),
 fx('I is a student.','is',['am'],'Mình là học sinh.','I → am.'),
 fx('The dog are hungry.','are',['is'],'Con chó đói.','The dog = it → is.'),
 fx('Is you tired?','Is',['Are'],'Bạn có mệt không?','you → Are.'),
 fx('She doesn’t a teacher.','doesn’t',['isn’t'],'Cô ấy không phải là giáo viên.','a teacher là danh từ → isn’t.'),
 fx('He is a engineer.','a',['an'],'Anh ấy là kỹ sư.','engineer bắt đầu bằng e → an.'),
 fx('Lan and Hoa is in class 6B.','is',['are'],'Lan và Hoa học lớp 6B.','2 người = they → are.'),
 fx('Its very hot today.','Its',['It’s','It is'],'Hôm nay trời rất nóng.','It is very hot → It’s.'),
 fx('Where is your books?','is',['are'],'Sách của bạn ở đâu?','your books = they → are.'),
 fx('They are farmer.','farmer',['farmers'],'Họ là nông dân.','They = nhiều người → farmers.'),
 fx('My sister has nine years old.','has',['is'],'Em gái mình 9 tuổi.','Nói tuổi dùng be → is.'),
 fx('You isn’t late.','isn’t',['aren’t'],'Bạn không trễ.','You → aren’t.')]},

{n:'Tự viết câu',e:'Write it yourself',cards:[
 {h:'Trước khi viết, hỏi mình 3 câu',steps:['Chủ ngữ là ai? am, is hay are?','Câu kể, câu "không", hay câu hỏi?','Nói 1 người: có a / an chưa?']}],
 items:[
 wr(VN,'Tôi là học sinh.',['I am a student.','I am a pupil.'],'a student','Tôi là học sinh.','I → am; 1 người → a student.'),
 wr(VN,'Cô ấy rất vui.',['She is very happy.'],'very happy','Cô ấy rất vui.','She → is; đừng quên is trước tính từ.'),
 wr(VN,'Chúng tôi không trễ.',['We are not late.'],'aren’t, late','Chúng tôi không trễ.','We → aren’t.'),
 wr(VN,'Bạn có mệt không?',['Are you tired?'],'tired','Bạn có mệt không?','you → Are; đưa lên đầu câu.'),
 wr(VN,'Ba tôi là tài xế.',['My father is a driver.','My dad is a driver.'],'my father, a driver','Ba tôi là tài xế.','My father = he → is.'),
 wr(VN,'Ba mẹ tôi đang ở nhà.',['My parents are at home.','My parents are at home now.','My mum and dad are at home.'],'my parents, at home','Ba mẹ tôi đang ở nhà.','My parents = they → are.'),
 wr(VN,'Em trai tôi 5 tuổi.',['My brother is five years old.','My brother is five.','My little brother is five years old.','My little brother is five.','My younger brother is five years old.','My younger brother is five.','My brother is 5 years old.','My little brother is 5 years old.','My younger brother is 5 years old.'],'my brother, five years old','Em trai tôi 5 tuổi.','Nói tuổi dùng be: My brother = he → is.'),
 wr(VN,'Hôm nay trời nóng.',['It is hot today.','Today it is hot.','The weather is hot today.','Today is hot.'],'it, hot, today','Hôm nay trời nóng.','Nói thời tiết → It is.'),
 wr(VN,'Bạn bao nhiêu tuổi?',['How old are you?'],'how old','Bạn bao nhiêu tuổi?','How old + are + you?'),
 wr(VN,'Cặp của tôi ở đâu?',['Where is my bag?','Where is my school bag?','Where is my schoolbag?','Where is my backpack?'],'where, my bag','Cặp của tôi ở đâu?','Where + is + my bag? (my bag = it)')]},

{n:'Đọc: Gia đình của Mai',m:'Đọc: Nhà Mai',e:'Reading',read:{h:'Mai’s family',p:P1},cards:[
 {h:'Đọc từng câu, đừng vội',steps:['Đọc câu hỏi bên phải trước.','Tìm từ giống câu hỏi trong bài đọc bên trái.','Từ gạch chân: bấm vào để xem nghĩa.']}],
 items:[
 mc('How old is Mai?',['Eleven','Ten','Twelve','Nine'],'Mai bao nhiêu tuổi?','I am eleven years old.',{ev:1}),
 tf('Mai is from Hue.',false,'Mai is from Da Nang.','Mai đến từ Đà Nẵng.','I am from Da Nang.',{ev:1}),
 mc('What is her mother’s job?',['A nurse','A teacher','A cook','A driver'],'Mẹ của Mai làm nghề gì?','My mother is a nurse.',{ev:5}),
 tf('Her father is short.',false,'Her father is tall.','Ba của Mai cao.','He is tall and very funny.',{ev:4}),
 tf('Bin isn’t at school today.',true,'Bin isn’t at school today.','Hôm nay Bin không ở trường.','He isn’t at school today because he is sick.',{ev:7}),
 mc('Where are her parents now?',['In the kitchen','In the garden','At school','In bed'],'Bây giờ ba mẹ Mai ở đâu?','My parents are in the kitchen.',{ev:9}),
 mc('Who is black and white?',['Mimi','Mai','Bin','Hoa'],'Ai có màu đen trắng?','Con mèo Mimi: She is black and white.',{ev:12}),
 ty('Are they happy? – Yes, they ___.',['are'],'Họ có hạnh phúc không? – Có.','we are very happy. Hỏi Are → đáp Yes, they are.',{ev:13})]},

{n:'Về đích: Final Test',e:'20 câu',test:1,cards:[
 {h:'Bài kiểm tra 20 câu',steps:['Làm hết 20 câu, máy chưa báo đúng sai.','Cuối bài sẽ hiện điểm và đáp án chi tiết.'],n:'Bình tĩnh, đọc kỹ chủ ngữ nha!'}],
 items:[
 mc('My cousin ___ a singer.',['is','are','am','be'],'Chị họ mình là ca sĩ.','My cousin = 1 người → is.'),
 mc('Hoa and I ___ very hungry.',['are','is','am','be'],'Hoa và mình rất đói.','Hoa and I = we → are.'),
 mc('I ___ from Ha Noi. I’m from Hue.',['am not','isn’t','aren’t','don’t'],'Mình không phải người Hà Nội. Mình là người Huế.','I → am not.'),
 mc('___ your sister at home?',['Is','Are','Does','Do'],'Chị bạn có ở nhà không?','at home là nơi chốn; your sister = she → Is.'),
 mc('Are Tom and Ben tall? – Yes, ___.',['they are','they do','he is','we are'],'Tom và Ben có cao không? – Có.','2 người = they; hỏi Are → đáp they are.'),
 mc('My father is ___ engineer.',['an','a','some','(không cần từ nào)'],'Ba mình là kỹ sư.','engineer bắt đầu bằng e → an.'),
 mc('___ is your brother? – He’s fifteen.',['How old','Where','Who','What'],'Anh bạn bao nhiêu tuổi? – 15 tuổi.','fifteen = 15 tuổi → How old.'),
 mc('Look at that bird! ___ beautiful.',['It’s','Its','They’re','His'],'Nhìn con chim kìa! Nó đẹp quá.','that bird = it; it is → It’s.'),
 mc('The children ___ in bed. They’re in the garden.',['aren’t','isn’t','don’t','doesn’t'],'Bọn trẻ không ở trên giường. Chúng ở trong vườn.','The children = they; in bed là nơi chốn → aren’t.'),
 mc('___ is Monday today.',['It','He','They','I'],'Hôm nay là thứ Hai.','Nói ngày → It is.'),
 ty('These apples ___ (be) very sweet.',['are'],'Những quả táo này rất ngọt.','These apples = they → are.'),
 ty('My phone ___ (not / be) new.',['isn’t'],'Điện thoại của mình không mới.','My phone = it → isn’t.'),
 ty('___ (you / be) busy today?',['Are you'],'Hôm nay bạn có bận không?','you → Are you.'),
 ty('What time ___ (be) it?',['is'],'Mấy giờ rồi?','it → is.'),
 fx('My shoes is dirty.','is',['are'],'Giày của mình bị dơ.','My shoes = they → are.'),
 fx('Do they at school?','Do',['Are'],'Họ có ở trường không?','at school là nơi chốn → Are.'),
 or('Your little brother is very funny.','Em trai bạn rất vui tính.','Chủ ngữ + is + very + tính từ.'),
 or('Why are you so angry?','Sao bạn giận dữ vậy?','Why + are + you + so + tính từ?'),
 wr(VN,'Họ là bác sĩ.',['They are doctors.'],'doctors','Họ là bác sĩ.','They → are; nhiều người → doctors.'),
 wr(VN,'Mẹ tôi không ở nhà.',['My mother is not at home.','My mum is not at home.','My mom is not at home.'],'my mother, at home','Mẹ tôi không ở nhà.','My mother = she → isn’t.')]}
]};
})();
