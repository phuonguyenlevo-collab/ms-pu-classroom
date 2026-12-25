/* Past Simple · nội dung. Đáp án đúng của mc/two luôn viết ĐẦU TIÊN, core.js tự xáo vị trí. */
(()=>{
const mc=(q,o,v,g,x)=>({t:'mc',q,o,v,g,...x}),two=(q,o,v,g,x)=>({t:'two',q,o,v,g,...x}),ty=(q,a,v,g,x)=>({t:'ty',q,a:[].concat(a),v,g,...x}),
or=(s,v,g,alt)=>({t:'or',s,v,g,alt:alt||[]}),fx=(q,w,a,v,g,x)=>({t:'fx',q,w,a:[].concat(a),v,g,...x}),tf=(q,a,k,v,g,x)=>({t:'tf',q,a,k,v,g,...x}),
so=(q,c,v,g)=>({t:'so',q,c,v,g}),ma=(p,g)=>({t:'ma',p,g}),wr=(lab,q,a,h,v,g)=>({t:'wr',lab,q,a:[].concat(a),h,v,g});
const VN='Viết sang tiếng Anh',NEG='Viết thành câu phủ định (đã không)',ASK='Viết thành câu hỏi (đã … không?)',BOLD='Đặt câu hỏi cho phần in đậm',PAST='Viết lại câu với từ trong ngoặc',F=(...b)=>b;
const cap=s=>s[0].toUpperCase()+s.slice(1),
/* từ chỉ thời gian đứng cuối hay đầu câu đều đúng */
ot=(s,t,v,g)=>or(`${s} ${t}.`,v,g,[`${cap(t)} ${s}.`]),at=(s,t)=>[`${s} ${t}.`,`${cap(t)} ${s}.`];

/* động từ: [V, quá khứ, IPA, nghĩa, hình] · 18 từ thêm -ed, 36 từ đặc biệt */
const VERBS=[
['play','played','/pleɪ/','chơi','⚽'],['watch','watched','/wɒtʃ/','xem','📺'],['visit','visited','/ˈvɪzɪt/','đến thăm','🚪'],['walk','walked','/wɔːk/','đi bộ','👟'],['cook','cooked','/kʊk/','nấu ăn','🍳'],['clean','cleaned','/kliːn/','dọn sạch','🧹'],
['study','studied','/ˈstʌdi/','học','📚'],['stop','stopped','/stɒp/','dừng lại','🛑'],['help','helped','/help/','giúp đỡ','🤝'],['listen','listened','/ˈlɪsn/','lắng nghe','🎧'],['talk','talked','/tɔːk/','nói chuyện','💬'],['dance','danced','/dɑːns/','nhảy múa','💃'],
['arrive','arrived','/əˈraɪv/','đến nơi','🛬'],['start','started','/stɑːt/','bắt đầu','🚦'],['want','wanted','/wɒnt/','muốn','🎁'],['stay','stayed','/steɪ/','ở lại','🏨'],['travel','travelled','/ˈtrævl/','đi du lịch','🧳'],['rain','rained','/reɪn/','mưa','🌧️'],
['go','went','/ɡəʊ/ → /went/','đi','🚶'],['have','had','/hæv/ → /hæd/','có; ăn, uống','🎒'],['do','did','/duː/ → /dɪd/','làm','✍️'],['see','saw','/siː/ → /sɔː/','nhìn thấy','👀'],['eat','ate','/iːt/ → /eɪt/','ăn','🍚'],['drink','drank','/drɪŋk/ → /dræŋk/','uống','🥛'],
['buy','bought','/baɪ/ → /bɔːt/','mua','🛒'],['get','got','/ɡet/ → /ɡɒt/','nhận, có được','📬'],['take','took','/teɪk/ → /tʊk/','cầm, lấy; chụp (ảnh)','📸'],['make','made','/meɪk/ → /meɪd/','làm ra','🎂'],['come','came','/kʌm/ → /keɪm/','đến','🙋'],['give','gave','/ɡɪv/ → /ɡeɪv/','cho, tặng','💐'],
['meet','met','/miːt/ → /met/','gặp','👋'],['write','wrote','/raɪt/ → /rəʊt/','viết','✏️'],['read','read','/riːd/ → /red/','đọc','📖'],['speak','spoke','/spiːk/ → /spəʊk/','nói','🗣️'],['swim','swam','/swɪm/ → /swæm/','bơi','🏊'],['run','ran','/rʌn/ → /ræn/','chạy','🏃'],
['sing','sang','/sɪŋ/ → /sæŋ/','hát','🎤'],['ride','rode','/raɪd/ → /rəʊd/','đi, cưỡi (xe đạp, ngựa)','🚲'],['sleep','slept','/sliːp/ → /slept/','ngủ','😴'],['wear','wore','/weə/ → /wɔː/','mặc, đội, mang','🧢'],['teach','taught','/tiːtʃ/ → /tɔːt/','dạy','👩‍🏫'],['think','thought','/θɪŋk/ → /θɔːt/','nghĩ','💭'],
['find','found','/faɪnd/ → /faʊnd/','tìm thấy','🔍'],['lose','lost','/luːz/ → /lɒst/','làm mất; thua','🔑'],['fall','fell','/fɔːl/ → /fel/','té, rơi','🍂'],['tell','told','/tel/ → /təʊld/','kể, bảo','📣'],['say','said','/seɪ/ → /sed/','nói (rằng)','🗨️'],['know','knew','/nəʊ/ → /njuː/','biết','💡'],
['win','won','/wɪn/ → /wʌn/','thắng','🏆'],['leave','left','/liːv/ → /left/','rời đi','🛫'],['put','put','/pʊt/ → /pʊt/','đặt, để','📥'],['break','broke','/breɪk/ → /brəʊk/','làm vỡ, làm gãy','💔'],['feel','felt','/fiːl/ → /felt/','cảm thấy','😊'],['bring','brought','/brɪŋ/ → /brɔːt/','mang đến','📦']];
const vm=i=>ma(VERBS.slice(i,i+6).map(v=>[v[0],v[3]])),pm=(i,n=6)=>ma(VERBS.slice(i,i+n).map(v=>[v[0],v[1]]),'Đây là các động từ đặc biệt, phải học thuộc.');
const MORE=[['live','sống'],['like','thích'],['work','làm việc'],['open','mở'],['close','đóng'],['wash','rửa, giặt'],['call','gọi điện'],['ask','hỏi'],['answer','trả lời'],['need','cần'],['love','yêu, rất thích'],['use','sử dụng'],['carry','mang, vác'],['cry','khóc'],['try','thử, cố gắng'],['tidy','dọn gọn'],['plan','lên kế hoạch'],['shop','mua sắm'],['drop','làm rơi'],['jump','nhảy'],['laugh','cười to'],['finish','làm xong, kết thúc'],['learn','học'],['paint','sơn, vẽ'],['wait','chờ, đợi'],['plant','trồng'],['invite','mời'],['bake','nướng bánh'],['climb','leo, trèo'],['enjoy','thích thú'],['move','dọn đi, di chuyển'],['smile','mỉm cười'],['brush','chải, đánh (răng)'],['hurry','vội'],['invent','phát minh'],['borrow','mượn'],['be','thì, là, ở (nguyên mẫu)'],['get up','thức dậy'],['drive','lái xe'],['draw','vẽ'],['build','xây'],['send','gửi'],['sit','ngồi'],['begin','bắt đầu'],['catch','bắt, chụp lấy'],['fly','bay'],['cut','cắt'],['grow','trồng; lớn lên'],['wake up','thức dậy'],['forget','quên'],['stand','đứng'],['hear','nghe thấy'],['pay','trả tiền'],['spend','tiêu, dành (thời gian)'],['live','sống'],['look','nhìn'],['turn','rẽ'],['snow','tuyết rơi'],['do homework','làm bài tập'],['fix','sửa'],['miss','lỡ; nhớ'],['pass','đậu, vượt qua']];
const IR=Object.fromEntries(VERBS.slice(18).map(v=>[v[0],v[1]]).concat([['drive','drove'],['draw','drew'],['build','built'],['send','sent'],['sit','sat'],['begin','began'],['catch','caught'],['fly','flew'],['cut','cut'],['grow','grew'],['wake','woke'],['forget','forgot'],['stand','stood'],['hear','heard'],['pay','paid'],['spend','spent']]));
const split=v=>{const [w,...r]=v.split(' ');return[w,r.length?' '+r.join(' '):'']},DB=/^(stop|plan|shop|drop|chat)$/;
/* quá khứ, thêm -ed kể cả khi sai (goed), -s, -ing */
const edd=w=>w==='travel'?'travelled':DB.test(w)?w+w.slice(-1)+'ed':/e$/.test(w)?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed',
past=v=>{const [w,r]=split(v);return(IR[w]||edd(w))+r},reg=v=>edd(split(v)[0])+split(v)[1],
s3=v=>{const [w,r]=split(v);return(w==='have'?'has':/(o|s|x|z|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s')+r},
ing=v=>{const [w,r]=split(v);return(/^(swim|run|sit|get|put|shop|stop|plan|drop|cut|win|begin|forget|chat)$/.test(w)?w+w.slice(-1)+'ing':w==='travel'?'travelling':/[^e]e$/.test(w)?w.slice(0,-1)+'ing':w+'ing')+r},
/* vì sao ra dạng quá khứ này */
why=v=>{const w=split(v)[0],p=IR[w];return p?(p===w?`${w} là động từ đặc biệt, quá khứ viết y hệt: ${w}`:`${w} là động từ đặc biệt: ${w} → ${p}`):w==='travel'||DB.test(w)?`gấp đôi chữ cuối rồi thêm ed: ${edd(w)}`:/e$/.test(w)?`đã có e nên chỉ thêm d: ${edd(w)}`:/[^aeiou]y$/.test(w)?`phụ âm + y → ied: ${edd(w)}`:`thêm ed: ${edd(w)}`};
/* nghĩa các đáp án */
const B={},P={},W={},T={},I={};[...VERBS.map(v=>[v[0],v[3]]),...MORE].forEach(([b,m])=>{B[b]=m;P[past(b)]=m;if(reg(b)!==past(b))W[reg(b)]=[b,past(b)];T[s3(b)]=m;I[ing(b)]=m});
const mean=k=>{let m;
 if(m=k.match(/^didn't (.+)$/)){if(B[m[1]])return 'đã không '+B[m[1]];return 'sai: sau didn’t là V nguyên mẫu'}
 if(m=k.match(/^(did|do|does|was|were|is|are) … (.+)$/)){if(m[1]==='did')return B[m[2]]?`câu hỏi: … đã ${B[m[2]]} chưa / không?`:'sai: có Did thì dùng V nguyên mẫu';return /^(was|were|is|are)$/.test(m[1])?`sai: ${m[1]} không đi với động từ thường`:'câu hỏi thì hiện tại đơn'}
 if(m=k.match(/^(don't|doesn't) (.+)$/))return B[m[2]]?`không ${B[m[2]]} (hiện tại)`:'sai: sau '+m[1]+' là V nguyên mẫu';
 if(m=k.match(/^(wasn't|weren't|was|were) (.+)$/)){if(B[m[2]]||P[m[2]])return `sai: ${m[1]} không đi với động từ thường`}
 if(P[k]&&B[k])return `đã ${P[k]} (hiện tại và quá khứ viết giống nhau)`;if(P[k])return `đã ${P[k]} (quá khứ)`;if(B[k])return B[k]+' (V nguyên mẫu)';if(W[k])return `sai: quá khứ của ${W[k][0]} là ${W[k][1]}`;if(T[k])return T[k]+' (hiện tại, he/she/it)';if(I[k])return 'dạng V-ing (thiếu am/is/are)';
 if(/ed$/.test(k))return 'sai chính tả';return''};
const DIC={was:'đã thì, là, ở (I, he, she, it)',were:'đã thì, là, ở (you, we, they)',is:'thì, là, ở (hiện tại, he/she/it)',are:'thì, là, ở (hiện tại, you/we/they)',am:'thì, là, ở (hiện tại, I)',be:'nguyên mẫu của was, were',did:'đã làm; trợ động từ quá khứ',do:'làm; trợ động từ hiện tại',does:'trợ động từ hiện tại (he/she/it)',
"wasn't":'đã không thì, không ở (I, he, she, it)',"weren't":'đã không thì, không ở (you, we, they)',"didn't":'đã không (đi với động từ)',"isn't":'không thì, không là (hiện tại)',"aren't":'không thì, không là (hiện tại)',"don't":'không (hiện tại)',"doesn't":'không (hiện tại, he/she/it)',
yesterday:'hôm qua','last night':'tối hôm qua','last week':'tuần trước','last month':'tháng trước','last year':'năm ngoái','last sunday':'Chủ nhật tuần trước','two days ago':'cách đây 2 ngày',tomorrow:'ngày mai',now:'bây giờ','every day':'mỗi ngày','next week':'tuần sau','right now':'ngay bây giờ',usually:'thường thường','every week':'mỗi tuần','next year':'năm sau',
ago:'cách đây (đứng sau khoảng thời gian)',last:'trước, vừa rồi',next:'sau, tới',before:'trước',every:'mỗi',in:'vào (năm, tháng)',on:'vào (ngày)',at:'lúc (giờ)',
what:'cái gì, gì',where:'ở đâu',who:'ai',when:'khi nào',why:'tại sao',how:'như thế nào, bằng cách nào','what time':'mấy giờ','how long':'bao lâu','how many':'bao nhiêu (đếm được)',
'yes, i did':'có, mình đã làm','i did':'có (hỏi Did you …?)',"i didn't":'không (hỏi Did you …?)','i was':'phải, đúng vậy (hỏi Were you …?)',"i wasn't":'không (hỏi Were you …?)','i were':'sai: I đi với was','i do':'dùng khi hỏi Do you …?',"i don't":'dùng khi hỏi Do you …?','i am':'dùng khi hỏi Are you …?',
'she did':'có (hỏi Did she …?)',"she didn't":'không (hỏi Did she …?)','she was':'phải (hỏi Was she …?)',"she wasn't":'không phải (hỏi Was she …?)',"she doesn't":'dùng khi hỏi Does she …?','she does':'dùng khi hỏi Does she …?','she were':'sai: she đi với was',"she weren't":'sai: she đi với wasn’t',
'he did':'có (hỏi Did he …?)',"he didn't":'không (hỏi Did he …?)','he was':'phải (hỏi Was he …?)',"he wasn't":'không phải (hỏi Was he …?)','he does':'dùng khi hỏi Does he …?',"he doesn't":'dùng khi hỏi Does he …?','he were':'sai: he đi với was','he is':'dùng khi hỏi Is he …?',
'they did':'có (hỏi Did they …?)',"they didn't":'không (hỏi Did they …?)','they were':'phải (hỏi Were they …?)',"they weren't":'không phải (hỏi Were they …?)','they was':'sai: they đi với were',"they wasn't":'sai: they đi với weren’t','they do':'dùng khi hỏi Do they …?',"they don't":'dùng khi hỏi Do they …?','it was':'phải (hỏi Was it …?)',"it wasn't":'không phải (hỏi Was it …?)','it did':'có (hỏi Did it …?)',"it didn't":'không (hỏi Did it …?)','it were':'sai: it đi với was','it is':'dùng khi hỏi Is it …?','we were':'phải (hỏi Were you …?)','we was':'sai: we đi với were','we did':'có (hỏi Did you …?)',"we didn't":'không (hỏi Did you …?)',
'by train':'bằng xe lửa','by bus':'bằng xe buýt','by plane':'bằng máy bay','by car':'bằng xe hơi','two days':'2 ngày','three days':'3 ngày','four days':'4 ngày','a week':'1 tuần',sunny:'có nắng',rainy:'có mưa',cold:'lạnh',windy:'có gió','a hat':'cái nón','a shell':'vỏ sò','a book':'quyển sách','a bag':'cái túi','his grandmother':'bà của bạn ấy','his teacher':'cô giáo của bạn ấy','his sister':'chị của bạn ấy','his friend':'bạn của bạn ấy'};

const P1=`<p><s0>My name is Nam.</s0> <s1>Last July, I went to Nha Trang with my family.</s1> <s2>We travelled by [train|xe lửa] and stayed there for three days.</s2></p><p><s3>On the first day, it was sunny and hot.</s3> <s4>My sister and I swam in the [sea|biển] all morning.</s4> <s5>My father didn’t swim.</s5> <s6>He read a book under a big [umbrella|cây dù].</s6></p><p><s7>On the second day, we took a [boat|chiếc thuyền] to a small island.</s7> <s8>I saw many colourful fish.</s8> <s9>We had [seafood|hải sản] for lunch, and it was delicious.</s9></p><p><s10>On the last day, my mother bought a hat for my grandmother.</s10> <s11>I found a beautiful [shell|vỏ sò] on the beach and gave it to my best friend.</s11></p><p><s12>We were tired, but very happy.</s12></p>`;
const P2=`<p>Last weekend, I {1} (visit) my grandparents. They live on a [farm|nông trại]. My brother {2} (not / come) with me because he {3} (be) ill.</p><p>On Saturday morning, I {4} (get) up very early and {5} (help) my grandfather. We {6} (give) food to the ducks and chickens. After that, my grandmother {7} (make) a big cake for me.</p><p>In the afternoon, it {8} (rain), so we {9} (not / go) out. We {10} (be) at home and my grandmother {11} (tell) me funny stories.</p><p>What {12} (you / do) last weekend?</p>`;

window.LESSON={key:'gn-past-simple',scene:'dino',title:'Quá khứ đơn',en:'Past Simple',VERBS,DIC,mean,past,reg,s3,ing,why,
VOC:{nav:'Động từ',h:'54 động từ và dạng quá khứ',note:'Chữ đỏ là dạng quá khứ. 18 từ đầu thêm -ed, 36 từ sau là động từ đặc biệt, phải học thuộc.',hide:'Che quá khứ',show:'Hiện quá khứ'},stages:[
{n:'Khi nào dùng?',e:'When to use',cols:['Hôm qua, đã xong','Bây giờ, mỗi ngày'],ins:'Câu này nói về lúc nào?',cards:[
 {h:'Việc ĐÃ XONG trong quá khứ',ex:[['I <b>played</b> football yesterday.','Hôm qua mình đã đá bóng.'],['She <b>went</b> to Da Lat last week.','Tuần trước cô ấy đã đi Đà Lạt.']],n:'Tiếng Việt thêm chữ ĐÃ. Tiếng Anh thì ĐỔI động từ.'},
 {h:'Từ dấu hiệu',list:[['yesterday','hôm qua'],['last night','tối hôm qua'],['last week','tuần trước'],['last year','năm ngoái'],['two days ago','cách đây 2 ngày'],['in 2020','vào năm 2020']],n:'Thấy yesterday, last, ago → nghĩ ngay đến quá khứ đơn.'}],
 items:[
 ma([['yesterday','hôm qua'],['last night','tối hôm qua'],['last week','tuần trước'],['last month','tháng trước'],['last year','năm ngoái'],['two days ago','cách đây 2 ngày']]),
 so('I played football yesterday.',0,'Hôm qua mình đã đá bóng.','yesterday = hôm qua → việc đã xong.'),
 so('I play football every day.',1,'Mình đá bóng mỗi ngày.','every day = mỗi ngày → hiện tại đơn.'),
 so('We watched a film last night.',0,'Tối qua chúng mình đã xem phim.','last night = tối qua → việc đã xong.'),
 so('She is cooking now.',1,'Bây giờ cô ấy đang nấu ăn.','now = bây giờ.'),
 so('He visited Hue two years ago.',0,'Cách đây 2 năm, anh ấy đã đến thăm Huế.','two years ago = cách đây 2 năm → việc đã xong.'),
 so('They usually walk to school.',1,'Họ thường đi bộ đến trường.','usually = thường thường → hiện tại đơn.'),
 mc('Từ nào là dấu hiệu của thì quá khứ đơn?',['yesterday','every day','now','tomorrow'],'','yesterday = hôm qua → quá khứ đơn.',{vq:1}),
 mc('Từ nào là dấu hiệu của thì quá khứ đơn?',['last week','next week','every week','right now'],'','last week = tuần trước → quá khứ đơn.',{vq:1}),
 mc('I met Lan three days ___.',['ago','last','next','every'],'Mình đã gặp Lan cách đây 3 ngày.','three days ago = cách đây 3 ngày. ago đứng SAU khoảng thời gian.'),
 mc('We went to the zoo ___ Sunday.',['last','ago','at','in'],'Chủ nhật tuần trước chúng mình đã đi sở thú.','last Sunday = Chủ nhật tuần trước. last đứng TRƯỚC.')]},

{n:'was hay were?',e:'was · were',cards:[
 {h:'am, is → WAS',sub:'I / He / She / It',f:F(['I / He / She / It','s'],['was','v'],['…','r']),ex:[['I <b>was</b> tired yesterday.','Hôm qua mình đã mệt.'],['She <b>was</b> at home.','Cô ấy đã ở nhà.']]},
 {h:'are → WERE',sub:'You / We / They',f:F(['You / We / They','s'],['were','v'],['…','r']),ex:[['They <b>were</b> happy.','Họ đã vui.']],n:'I đi với was nha, đừng nhầm!'}],
 items:[
 two('I ___ tired last night.',['was','were'],'Tối qua mình mệt.','I → was.'),
 two('They ___ at school yesterday.',['were','was'],'Hôm qua họ ở trường.','They → were.'),
 two('My mother ___ busy last week.',['was','were'],'Tuần trước mẹ mình bận.','My mother = she → was.'),
 two('We ___ in Da Nang last summer.',['were','was'],'Mùa hè trước chúng mình ở Đà Nẵng.','We → were.'),
 mc('The film ___ very funny.',['was','were','are','did'],'Bộ phim rất vui.','The film = it → was.'),
 mc('Nam and Phong ___ late yesterday.',['were','was','is','did'],'Hôm qua Nam và Phong đi trễ.','2 người = they → were.'),
 mc('It ___ cold last night.',['was','were','is','are'],'Tối qua trời lạnh.','last night → quá khứ; It → was.'),
 mc('You ___ a baby ten years ago.',['were','was','are','is'],'Cách đây 10 năm bạn còn là em bé.','ten years ago → quá khứ; You → were.'),
 ty('The books ___ (be) on the table this morning.','were','Sáng nay mấy quyển sách ở trên bàn.','The books = they → were.'),
 ty('My grandfather ___ (be) a farmer.','was','Ông mình đã là nông dân.','My grandfather = he → was.'),
 ty('I ___ (be) in grade 5 last year.','was','Năm ngoái mình học lớp 5.','last year; I → was.'),
 ty('The students ___ (be) very noisy yesterday.','were','Hôm qua các bạn học sinh rất ồn.','The students = they → were.')]},

{n:'was, were: không và câu hỏi',m:'wasn’t, weren’t, Was …?',e:'wasn’t · weren’t · Was …?',cards:[
 {h:'Phủ định: thêm NOT',f:F(['She','s'],['wasn’t','x'],['at home','r']),ex:[['She <b>wasn’t</b> at home.','Cô ấy đã không ở nhà.'],['They <b>weren’t</b> happy.','Họ đã không vui.']]},
 {h:'Câu hỏi: đưa WAS, WERE ra đầu',f:F(['Was','x'],['she','s'],['at home?','r']),ex:[['<b>Was</b> she at home? – Yes, she <b>was</b>.','Cô ấy có ở nhà không? – Có.'],['<b>Were</b> you tired? – No, I <b>wasn’t</b>.','Bạn có mệt không? – Không.']],n:'Hỏi you (bạn) thì trả lời bằng I → was.'}],
 items:[
 two('He ___ at the party last night.',['wasn’t','weren’t'],'Tối qua bạn ấy không ở buổi tiệc.','He → wasn’t.'),
 two('We ___ hungry this morning.',['weren’t','wasn’t'],'Sáng nay chúng mình không đói.','We → weren’t.'),
 two('___ you at home yesterday?',['Were','Was'],'Hôm qua bạn có ở nhà không?','you → Were.'),
 two('___ the test difficult?',['Was','Were'],'Bài kiểm tra có khó không?','the test = it → Was.'),
 mc('Were you tired? – Yes, ___.',['I was','I were','I did','I am'],'Bạn có mệt không? – Có.','Hỏi Were you → đáp Yes, I was.'),
 mc('Was Mai at school yesterday? – No, ___.',['she wasn’t','she weren’t','she didn’t','she doesn’t'],'Hôm qua Mai có ở trường không? – Không.','Hỏi Was Mai → đáp No, she wasn’t.'),
 mc('Were your friends happy? – Yes, ___.',['they were','they was','they did','they do'],'Các bạn của bạn có vui không? – Có.','Hỏi Were → đáp Yes, they were.'),
 ty('The shoes ___ (not / be) expensive.','weren’t','Đôi giày không đắt.','The shoes = they → weren’t.'),
 ty('I ___ (not / be) late yesterday.','wasn’t','Hôm qua mình không đi trễ.','I → wasn’t.'),
 wr(NEG,'She was at the market.','She was not at the market.','She wasn’t …','Cô ấy đã không ở chợ.','was → wasn’t.'),
 wr(ASK,'They were in the garden.','Were they in the garden?','Were they …?','Họ đã ở trong vườn phải không?','Đưa were ra đầu câu.'),
 or('Was your brother at home last night?','Tối qua anh bạn có ở nhà không?','Was + chủ ngữ + nơi chốn + thời gian?')]},

{n:'Động từ thêm -ed',e:'Add -ed',cards:[
 {h:'Động từ + ED',f:F(['Chủ ngữ nào cũng vậy','s'],['V + ed','v'],['…','r']),ex:[['I <b>watched</b> TV last night.','Tối qua mình đã xem TV.'],['She <b>watched</b> TV last night.','Tối qua cô ấy đã xem TV.']],n:'Dễ hơn hiện tại đơn: I, you, he, she, it, we, they đều dùng CHUNG một dạng.'}],
 items:[vm(0),vm(6),vm(12),
 two('We ___ football yesterday.',['played','play'],'Hôm qua chúng mình đã đá bóng.','yesterday → quá khứ: play + ed.'),
 two('She ___ her room last Sunday.',['cleaned','cleans'],'Chủ nhật tuần trước cô ấy đã dọn phòng.','last Sunday → quá khứ: clean + ed.'),
 mc('My father ___ dinner last night.',['cooked','cooks','cook','cooking'],'Tối qua ba mình đã nấu bữa tối.','last night → quá khứ: cook + ed.'),
 mc('I ___ to school yesterday.',['walked','walk','walks','walking'],'Hôm qua mình đã đi bộ đến trường.','yesterday → quá khứ: walk + ed.'),
 mc('They ___ their aunt two days ago.',['visited','visits','visit','visiting'],'Cách đây 2 ngày họ đã thăm cô của họ.','two days ago → quá khứ: visit + ed.'),
 ty('Lan ___ (help) her mum yesterday.','helped','Hôm qua Lan đã giúp mẹ.','yesterday → help + ed.'),
 ty('It ___ (rain) last night.','rained','Tối qua trời đã mưa.','last night → rain + ed.'),
 ty('We ___ (listen) to music last night.','listened','Tối qua chúng mình đã nghe nhạc.','last night → listen + ed.'),
 ty('The lesson ___ (start) at seven yesterday.','started','Hôm qua tiết học đã bắt đầu lúc 7 giờ.','yesterday → start + ed.')]},

{n:'-d, -ied, gấp đôi',e:'Spelling',cols:['+ d','y → ied','gấp đôi + ed'],ins:'Thêm -ed kiểu nào?',cards:[
 {h:'Đã có E ở cuối → chỉ thêm D',list:[['live','lived'],['like','liked'],['dance','danced'],['arrive','arrived']]},
 {h:'Phụ âm + Y → đổi Y thành IED',list:[['study','studied'],['cry','cried'],['try','tried'],['carry','carried']],n:'Trước y là a, e, o, u thì chỉ thêm ed: play → played, stay → stayed.'},
 {h:'1 nguyên âm + 1 phụ âm cuối → GẤP ĐÔI',list:[['stop','stopped'],['plan','planned'],['shop','shopped'],['drop','dropped']],n:'Từ ngắn, đọc một hơi. Học thuộc 4 từ này trước nha!'}],
 items:[
 so('dance',0,'nhảy múa','Có e ở cuối → danced.'),so('study',1,'học','d là phụ âm + y → studied.'),so('stop',2,'dừng lại','Gấp đôi p → stopped.'),so('arrive',0,'đến nơi','Có e ở cuối → arrived.'),so('carry',1,'mang, vác','r là phụ âm + y → carried.'),so('shop',2,'mua sắm','Gấp đôi p → shopped.'),so('use',0,'sử dụng','Có e ở cuối → used.'),so('cry',1,'khóc','r là phụ âm + y → cried.'),
 ty('He ___ (study) English last night.','studied','Tối qua cậu ấy đã học tiếng Anh.','phụ âm + y → ied: studied.'),
 ty('The bus ___ (stop) near my house.','stopped','Xe buýt đã dừng gần nhà mình.','gấp đôi p + ed: stopped.'),
 ty('We ___ (live) in Hue in 2020.','lived','Năm 2020 chúng mình đã sống ở Huế.','có e → chỉ thêm d: lived.'),
 ty('The baby ___ (cry) all night.','cried','Em bé đã khóc suốt đêm.','phụ âm + y → ied: cried.'),
 ty('She ___ (stay) at a hotel last week.','stayed','Tuần trước cô ấy đã ở khách sạn.','Trước y là a → chỉ thêm ed: stayed.'),
 ty('Tom ___ (drop) his phone yesterday.','dropped','Hôm qua Tom đã làm rơi điện thoại.','gấp đôi p + ed: dropped.')]},

{n:'Đọc đuôi -ed',e:'/t/ · /d/ · /ɪd/',cols:['/t/','/d/','/ɪd/'],ins:'Đuôi -ed đọc là gì?',cards:[
 {h:'/ɪd/ khi cuối từ là T hoặc D',list:[['wanted','/ˈwɒntɪd/'],['needed','/ˈniːdɪd/']],n:'Nghe rõ thêm một tiếng: want – ted.'},
 {h:'/t/ khi cuối từ là k, p, f, s, sh, ch',list:[['walked','/wɔːkt/'],['stopped','/stɒpt/'],['washed','/wɒʃt/'],['watched','/wɒtʃt/']]},
 {h:'/d/ khi là các âm còn lại',list:[['played','/pleɪd/'],['cleaned','/kliːnd/'],['listened','/ˈlɪsnd/'],['lived','/lɪvd/']],n:'Bấm loa nghe rồi đọc theo nha!'}],
 items:[
 so('visited',2,'đã đến thăm','visit có t ở cuối → /ɪd/.'),so('cooked',0,'đã nấu ăn','cook có âm k ở cuối → /t/.'),so('played',1,'đã chơi','Âm còn lại → /d/.'),so('started',2,'đã bắt đầu','start có t ở cuối → /ɪd/.'),
 so('helped',0,'đã giúp','help có âm p ở cuối → /t/.'),so('cleaned',1,'đã dọn sạch','clean có âm n ở cuối → /d/.'),so('needed',2,'đã cần','need có d ở cuối → /ɪd/.'),so('washed',0,'đã rửa','wash có âm sh ở cuối → /t/.'),
 so('lived',1,'đã sống','live có âm v ở cuối → /d/.'),so('watched',0,'đã xem','watch có âm ch ở cuối → /t/.'),so('rained',1,'đã mưa','rain có âm n ở cuối → /d/.'),so('painted',2,'đã sơn, đã vẽ','paint có t ở cuối → /ɪd/.')]},

{n:'Động từ đặc biệt 1',e:'Irregular verbs 1',ins:'Nối động từ với dạng quá khứ',cards:[
 {h:'Có những từ KHÔNG thêm -ed',ex:[['I <b>went</b> to school. <i>(go)</i>','Mình đã đi học.'],['She <b>had</b> breakfast. <i>(have)</i>','Cô ấy đã ăn sáng.']],n:'Các từ này phải học thuộc. Mỗi lần học 6 từ thôi.'},
 {h:'6 từ dùng nhiều nhất',list:[['go','went'],['have','had'],['do','did'],['see','saw'],['eat','ate'],['drink','drank']]},
 {h:'6 từ tiếp theo',list:[['buy','bought'],['get','got'],['take','took'],['make','made'],['come','came'],['give','gave']]}],
 items:[pm(18),pm(24),
 two('We ___ to the beach last Sunday.',['went','goed'],'Chủ nhật tuần trước chúng mình đã đi biển.','go là động từ đặc biệt: go → went.'),
 two('I ___ a big fish yesterday.',['saw','seed'],'Hôm qua mình đã thấy một con cá to.','see là động từ đặc biệt: see → saw.'),
 mc('My mother ___ a new bag last week.',['bought','buyed','buys','buy'],'Tuần trước mẹ mình đã mua cái túi mới.','last week → quá khứ: buy → bought.'),
 mc('They ___ noodles for breakfast yesterday.',['had','haved','has','have'],'Hôm qua họ đã ăn mì vào bữa sáng.','yesterday → quá khứ: have → had.'),
 mc('He ___ many photos last summer.',['took','taked','takes','take'],'Mùa hè trước anh ấy đã chụp nhiều ảnh.','last summer → quá khứ: take → took.'),
 ty('She ___ (make) a cake yesterday.','made','Hôm qua cô ấy đã làm bánh.','make → made.'),
 ty('I ___ (do) my homework last night.','did','Tối qua mình đã làm bài tập.','do → did.'),
 ty('We ___ (eat) pizza last night.','ate','Tối qua chúng mình đã ăn pizza.','eat → ate.'),
 ty('My uncle ___ (come) to my house yesterday.','came','Hôm qua chú mình đã đến nhà mình.','come → came.'),
 ty('Lan ___ (give) me a book two days ago.','gave','Cách đây 2 ngày Lan đã cho mình một quyển sách.','give → gave.')]},

{n:'Động từ đặc biệt 2',e:'Irregular verbs 2',ins:'Nối động từ với dạng quá khứ',cards:[
 {h:'Nhóm đổi 1 chữ cái ở giữa',list:[['swim','swam'],['run','ran'],['sing','sang'],['write','wrote'],['ride','rode'],['win','won']]},
 {h:'Nhóm có đuôi -ought, -aught',list:[['buy','bought'],['bring','brought'],['think','thought'],['teach','taught']],n:'Cả 4 từ đều đọc đuôi /ɔːt/.'},
 {h:'Nhóm viết y hệt',list:[['put','put'],['read','read']],n:'read quá khứ viết giống, nhưng ĐỌC là /red/, giống chữ red.'}],
 items:[pm(30),pm(36),pm(42),pm(48),
 mc('Nam ___ a letter to his friend last week.',['wrote','writed','writes','write'],'Tuần trước Nam đã viết thư cho bạn.','last week → quá khứ: write → wrote.'),
 mc('We ___ in the river yesterday.',['swam','swimmed','swims','swim'],'Hôm qua chúng mình đã bơi ở sông.','yesterday → quá khứ: swim → swam.'),
 mc('Our team ___ the game last Friday.',['won','winned','wins','win'],'Thứ Sáu tuần trước đội mình đã thắng.','last Friday → quá khứ: win → won.'),
 ty('I ___ (lose) my pen yesterday.','lost','Hôm qua mình đã làm mất cây bút.','lose → lost.'),
 ty('She ___ (wear) a red dress at the party.','wore','Cô ấy đã mặc váy đỏ ở buổi tiệc.','wear → wore.'),
 ty('My grandma ___ (tell) me a story last night.','told','Tối qua bà đã kể cho mình nghe một câu chuyện.','tell → told.'),
 ty('He ___ (read) this book last month.','read','Tháng trước anh ấy đã đọc quyển sách này.','read → read (viết giống, đọc là /red/).'),
 ty('Miss Hoa ___ (teach) us English last year.','taught','Năm ngoái cô Hoa đã dạy chúng mình tiếng Anh.','teach → taught.')]},

{n:'Câu phủ định: didn’t',e:'didn’t + V',cards:[
 {h:'DIDN’T + V nguyên mẫu',f:F(['Chủ ngữ nào cũng vậy','s'],['didn’t','x'],['V','v']),ex:[['I <b>didn’t play</b> football.','Mình đã không đá bóng.'],['She <b>didn’t go</b> to school.','Cô ấy đã không đi học.']]},
 {h:'Quá khứ nằm ở did rồi',jump:['She went to school.','She didn’t go to school.'],n:'Có didn’t thì động từ TRỞ VỀ nguyên mẫu: went → go, played → play.'}],
 items:[
 two('I didn’t ___ TV last night.',['watch','watched'],'Tối qua mình đã không xem TV.','Sau didn’t → V nguyên mẫu: watch.'),
 two('She didn’t ___ to the party.',['go','went'],'Cô ấy đã không đến buổi tiệc.','Sau didn’t → V nguyên mẫu: go.'),
 two('They ___ play chess yesterday.',['didn’t','don’t'],'Hôm qua họ đã không chơi cờ.','yesterday → didn’t.'),
 mc('Tom ___ his homework last night.',['didn’t do','didn’t did','doesn’t do','wasn’t do'],'Tối qua Tom đã không làm bài tập.','last night → didn’t + V nguyên mẫu.'),
 mc('We ___ any fish yesterday.',['didn’t buy','didn’t bought','don’t buy','weren’t buy'],'Hôm qua chúng mình đã không mua cá.','yesterday → didn’t + V nguyên mẫu.'),
 ty('He ___ (not / eat) breakfast this morning.','didn’t eat','Sáng nay anh ấy đã không ăn sáng.','didn’t + eat.'),
 ty('I ___ (not / see) you at school yesterday.','didn’t see','Hôm qua mình đã không thấy bạn ở trường.','didn’t + see.'),
 ty('It ___ (not / rain) last week.','didn’t rain','Tuần trước trời đã không mưa.','didn’t + rain.'),
 wr(NEG,'She cooked dinner.','She did not cook dinner.','She didn’t …','Cô ấy đã không nấu bữa tối.','cooked → didn’t cook.'),
 wr(NEG,'They went to the zoo.','They did not go to the zoo.','They didn’t …','Họ đã không đi sở thú.','went → didn’t go.'),
 wr(NEG,'I had a cold.','I did not have a cold.','I didn’t …','Mình đã không bị cảm.','had → didn’t have.'),
 ot('My father didn’t work','yesterday','Hôm qua ba mình đã không làm việc.','Chủ ngữ + didn’t + V nguyên mẫu + thời gian.')]},

{n:'Câu hỏi: Did …?',e:'Did + V?',cards:[
 {h:'DID + chủ ngữ + V nguyên mẫu ?',f:F(['Did','x'],['you','s'],['V','v'],['…?','r']),ex:[['<b>Did</b> you <b>watch</b> TV last night?','Tối qua bạn có xem TV không?'],['<b>Did</b> she <b>go</b> to school?','Cô ấy có đi học không?']],n:'Có Did rồi thì động từ TRỞ VỀ nguyên mẫu.'},
 {h:'Trả lời ngắn: hỏi gì đáp nấy',ex:[['Did you like the film? – Yes, I <b>did</b>.','Có.'],['Did he come? – No, he <b>didn’t</b>.','Không.']]}],
 items:[
 two('Did you ___ the film?',['like','liked'],'Bạn có thích bộ phim không?','Có Did → V nguyên mẫu: like.'),
 two('Did he ___ a new bike?',['buy','bought'],'Anh ấy đã mua xe đạp mới phải không?','Có Did → V nguyên mẫu: buy.'),
 two('___ they visit you last week?',['Did','Do'],'Tuần trước họ có thăm bạn không?','last week → Did.'),
 mc('___ Mai ___ to school yesterday?',['Did … go','Did … went','Does … go','Was … go'],'Hôm qua Mai có đi học không?','yesterday → Did + V nguyên mẫu.',{full:'Did Mai go to school yesterday?'}),
 mc('Did you do your homework? – Yes, ___.',['I did','I was','I do','I am'],'Bạn đã làm bài tập chưa? – Rồi.','Hỏi Did you → đáp Yes, I did.'),
 mc('Did your sister sleep well? – No, ___.',['she didn’t','she wasn’t','she doesn’t','she did'],'Chị bạn ngủ có ngon không? – Không.','Hỏi Did, đáp No → she didn’t.'),
 mc('Did they win the game? – Yes, ___.',['they did','they were','they do','they didn’t'],'Họ có thắng trận đấu không? – Có.','Hỏi Did, đáp Yes → they did.'),
 wr(ASK,'She played the piano.','Did she play the piano?','Did she …?','Cô ấy đã chơi piano phải không?','played → Did … play.'),
 wr(ASK,'They saw a film.','Did they see a film?','Did they …?','Họ đã xem phim phải không?','saw → Did … see.'),
 wr(ASK,'He took a taxi.','Did he take a taxi?','Did he …?','Anh ấy đã đi taxi phải không?','took → Did … take.'),
 or('Did you sleep well last night?','Tối qua bạn ngủ có ngon không?','Did + chủ ngữ + V nguyên mẫu …?',['Last night did you sleep well?']),
 or('Did your father cook dinner?','Ba bạn đã nấu bữa tối phải không?','Did + chủ ngữ + V nguyên mẫu …?')]},

{n:'Câu hỏi có từ để hỏi',m:'Câu hỏi Wh-',e:'Wh- questions',cards:[
 {h:'Từ để hỏi + DID + chủ ngữ + V ?',f:F(['Where','r'],['did','x'],['you','s'],['go?','v']),ex:[['<b>Where did</b> you <b>go</b> yesterday?','Hôm qua bạn đã đi đâu?'],['<b>What did</b> she <b>buy</b>?','Cô ấy đã mua gì?']]},
 {h:'Với be: từ để hỏi + WAS / WERE',ex:[['<b>Where were</b> you last night?','Tối qua bạn đã ở đâu?'],['<b>How was</b> your holiday?','Kỳ nghỉ của bạn thế nào?']]}],
 items:[
 mc('___ did you go last summer? – To Da Lat.',['Where','When','Who','What'],'Mùa hè trước bạn đã đi đâu? – Đi Đà Lạt.','To Da Lat = nơi chốn → Where.'),
 mc('___ did you go there? – By train.',['How','Why','Who','What'],'Bạn đã đến đó bằng gì? – Bằng xe lửa.','By train = cách đi → How.'),
 mc('___ did they arrive? – Two days ago.',['When','Where','Who','How'],'Họ đã đến khi nào? – Cách đây 2 ngày.','Two days ago = thời gian → When.'),
 mc('___ did you eat? – Some seafood.',['What','Where','When','Why'],'Bạn đã ăn gì? – Hải sản.','Some seafood = món ăn → What.'),
 mc('___ did he stay at home? – Because he was ill.',['Why','When','Who','What'],'Tại sao anh ấy đã ở nhà? – Vì anh ấy bị bệnh.','Because = bởi vì → Why.'),
 two('Where ___ you last night?',['were','did'],'Tối qua bạn đã ở đâu?','Không có động từ thường → dùng were.'),
 two('What ___ you do last night?',['did','were'],'Tối qua bạn đã làm gì?','Có động từ do → dùng did.'),
 or('What did you do last weekend?','Cuối tuần trước bạn đã làm gì?','What + did + chủ ngữ + V + thời gian?'),
 or('How was your trip to Hue?','Chuyến đi Huế của bạn thế nào?','How + was + chủ ngữ?'),
 wr(BOLD,'She went <b>to the market</b>.','Where did she go?','Where did …?','Cô ấy đã đi đâu?','to the market → Where; went → did … go.'),
 wr(BOLD,'They bought <b>a new car</b>.','What did they buy?','What did …?','Họ đã mua gì?','a new car → What; bought → did … buy.'),
 wr(BOLD,'He called me <b>last night</b>.',['When did he call you?','When did he call me?'],'When did … you?','Anh ấy đã gọi bạn khi nào?','last night → When; called → did … call.')]},

{n:'was, were hay did?',e:'Be or did?',cards:[
 {h:'Có ĐỘNG TỪ (go, play, eat…) → did',ex:[['<b>Did</b> you <b>eat</b> lunch?','Bạn đã ăn trưa chưa?'],['She <b>didn’t go</b>.','Cô ấy đã không đi.']]},
 {h:'Có TÍNH TỪ, DANH TỪ, NƠI CHỐN → was / were',ex:[['He <b>was</b> happy.','Anh ấy đã vui.'],['They <b>weren’t</b> at home.','Họ đã không ở nhà.']]},
 {h:'Đừng để hai bạn này đứng cạnh nhau',jump:['I was go to school.','I went to school.'],n:'was / were KHÔNG đứng cạnh động từ nguyên mẫu.'}],
 items:[
 two('___ you tired yesterday?',['Were','Did'],'Hôm qua bạn có mệt không?','tired là tính từ → Were.'),
 two('___ you walk to school yesterday?',['Did','Were'],'Hôm qua bạn có đi bộ đến trường không?','walk là động từ → Did.'),
 two('She ___ at home last night.',['wasn’t','didn’t'],'Tối qua cô ấy không ở nhà.','at home là nơi chốn → wasn’t.'),
 two('We ___ see the teacher.',['didn’t','weren’t'],'Chúng mình đã không thấy cô giáo.','see là động từ → didn’t.'),
 mc('My brother ___ ill last week.',['was','were','did','had'],'Tuần trước anh mình bị bệnh.','ill là tính từ; My brother = he → was.'),
 mc('___ the children in the garden?',['Were','Was','Did','Does'],'Bọn trẻ đã ở trong vườn phải không?','Nơi chốn; the children = they → Were.'),
 mc('___ your mother call you?',['Did','Was','Were','Do'],'Mẹ có gọi cho bạn không?','call là động từ, câu quá khứ → Did.',{full:'Did your mother call you?'}),
 tf('I was go to the cinema last night.',false,'I went to the cinema last night.','Tối qua mình đã đi xem phim.','was không đứng cạnh động từ go.'),
 tf('The food was very good.',true,'The food was very good.','Đồ ăn đã rất ngon.','good là tính từ → was là đúng.'),
 tf('They didn’t happy yesterday.',false,'They weren’t happy yesterday.','Hôm qua họ không vui.','happy là tính từ → weren’t.'),
 fx('Were you like the film?','Were','Did','Bạn có thích bộ phim không?','like là động từ → Did.'),
 fx('She did at school yesterday.','did','was','Hôm qua cô ấy ở trường.','at school là nơi chốn → was.')]},

{n:'Hiện tại hay quá khứ?',e:'Present or past?',cards:[
 {h:'Tìm từ chỉ thời gian trước',two:[['Hiện tại đơn','every day, usually, often…','I <b>go</b> · She <b>goes</b>'],['Quá khứ đơn','yesterday, last…, …ago','I <b>went</b> · She <b>went</b>']]},
 {h:'So sánh từng cặp',ex:[['I <b>play</b> chess every day.','Mình chơi cờ mỗi ngày.'],['I <b>played</b> chess yesterday.','Hôm qua mình đã chơi cờ.'],['She <b>doesn’t</b> eat meat.','Cô ấy không ăn thịt.'],['She <b>didn’t</b> eat meat last night.','Tối qua cô ấy đã không ăn thịt.']]}],
 items:[
 two('She ___ to work by bus every day.',['goes','went'],'Cô ấy đi làm bằng xe buýt mỗi ngày.','every day → hiện tại đơn; She → goes.'),
 two('She ___ to work by taxi yesterday.',['went','goes'],'Hôm qua cô ấy đã đi làm bằng taxi.','yesterday → quá khứ: went.'),
 mc('We usually ___ lunch at school.',['have','had','has','having'],'Chúng mình thường ăn trưa ở trường.','usually → hiện tại đơn; We → have.'),
 mc('We ___ lunch at a restaurant last Sunday.',['had','have','has','having'],'Chủ nhật trước chúng mình đã ăn trưa ở nhà hàng.','last Sunday → quá khứ: had.'),
 mc('___ you ___ TV last night?',['Did … watch','Do … watch','Did … watched','Were … watch'],'Tối qua bạn có xem TV không?','last night → Did + V nguyên mẫu.',{full:'Did you watch TV last night?'}),
 mc('___ you ___ TV every evening?',['Do … watch','Did … watch','Does … watch','Are … watch'],'Bạn có xem TV mỗi tối không?','every evening → hiện tại đơn: Do + V.',{full:'Do you watch TV every evening?'}),
 ty('My dad ___ (read) the news every morning.','reads','Ba mình đọc tin tức mỗi sáng.','every morning → hiện tại đơn; My dad = he → reads.'),
 ty('Tom ___ (meet) his friends two days ago.','met','Cách đây 2 ngày Tom đã gặp các bạn.','two days ago → quá khứ: meet → met.'),
 ty('I ___ (not / like) carrots when I was five.','didn’t like','Hồi 5 tuổi mình không thích cà rốt.','when I was five = hồi mình 5 tuổi → quá khứ: didn’t like.'),
 wr(PAST,'I get up at six every day. <b>(yesterday)</b>',at('I got up at six','yesterday'),'I got up … yesterday.','Hôm qua mình đã dậy lúc 6 giờ.','every day → yesterday; get up → got up.'),
 wr(PAST,'She drinks milk every morning. <b>(last night)</b>',at('She drank milk','last night'),'She drank … last night.','Tối qua cô ấy đã uống sữa.','last night → quá khứ: drinks → drank.'),
 wr(PAST,'We are at school now. <b>(yesterday)</b>',at('We were at school','yesterday'),'We were … yesterday.','Hôm qua chúng mình đã ở trường.','yesterday → quá khứ: are → were.')]},

{n:'Sửa lỗi và viết câu',m:'Sửa lỗi, viết câu',e:'Correct and write',cards:[
 {h:'3 lỗi hay gặp nhất',steps:['didn’t went → didn’t GO','Did she played? → Did she PLAY?','goed, buyed → WENT, BOUGHT'],n:'Có did hoặc didn’t thì động từ luôn là nguyên mẫu.'}],
 items:[
 fx('He didn’t went to school.','went','go','Anh ấy đã không đi học.','Sau didn’t → V nguyên mẫu: go.'),
 fx('Did you played football?','played','play','Bạn đã đá bóng phải không?','Có Did → V nguyên mẫu: play.'),
 fx('We buyed a new house.','buyed','bought','Chúng mình đã mua nhà mới.','buy → bought.'),
 fx('They was at the park yesterday.','was','were','Hôm qua họ ở công viên.','They → were.'),
 fx('I watch a film last night.','watch','watched','Tối qua mình đã xem phim.','last night → quá khứ: watched.'),
 fx('She studyed English last night.','studyed','studied','Tối qua cô ấy đã học tiếng Anh.','phụ âm + y → ied.'),
 wr(VN,'Hôm qua tôi đã đi bơi.',at('I went swimming','yesterday'),'went swimming, yesterday','Hôm qua tôi đã đi bơi.','go → went.'),
 wr(VN,'Tối qua cô ấy đã không xem TV.',at('She did not watch TV','last night'),'didn’t, watch TV, last night','Tối qua cô ấy đã không xem TV.','didn’t + watch.'),
 wr(VN,'Tuần trước họ đã mua một chiếc xe hơi mới.',at('They bought a new car','last week'),'bought, a new car, last week','Tuần trước họ đã mua một chiếc xe hơi mới.','buy → bought.'),
 wr(VN,'Hôm qua bạn đã ở đâu?','Where were you yesterday?','Where, were, yesterday','Hôm qua bạn đã ở đâu?','Ở đâu, không có động từ thường → were.'),
 wr(VN,'Bạn có thích bộ phim không? (đã xem rồi)','Did you like the film?','Did, like, the film','Bạn có thích bộ phim không?','Did + you + V nguyên mẫu.')]},

{n:'Đọc: Chuyến đi Nha Trang',m:'Đọc: Nha Trang',e:'Reading 1',read:{h:'My trip to Nha Trang',p:P1},cards:[
 {h:'Đọc từng câu, đừng vội',steps:['Đọc câu hỏi bên phải trước.','Tìm từ giống câu hỏi trong bài đọc bên trái.','Từ gạch chân: bấm vào để xem nghĩa.']}],
 items:[
 mc('How did Nam go to Nha Trang?',['By train','By bus','By plane','By car'],'Nam đã đến Nha Trang bằng gì?','We travelled by train = chúng mình đi bằng xe lửa.',{ev:2}),
 mc('How long did they stay there?',['Three days','Two days','Four days','A week'],'Họ đã ở đó bao lâu?','stayed there for three days = ở đó 3 ngày.',{ev:2}),
 mc('How was the weather on the first day?',['Sunny','Rainy','Cold','Windy'],'Ngày đầu tiên thời tiết thế nào?','it was sunny and hot = trời nắng nóng.',{ev:3}),
 tf('Nam’s father swam in the sea.',false,'Nam’s father didn’t swim in the sea.','Ba của Nam đã không bơi ở biển.','My father didn’t swim.',{ev:5}),
 tf('They went to a small island by boat.',true,'They went to a small island by boat.','Họ đã đến một hòn đảo nhỏ bằng thuyền.','we took a boat to a small island.',{ev:7}),
 tf('They didn’t like the seafood.',false,'They liked the seafood.','Họ đã thích món hải sản.','it was delicious = món đó rất ngon.',{ev:9}),
 mc('What did Nam’s mother buy?',['A hat','A shell','A book','A bag'],'Mẹ của Nam đã mua gì?','my mother bought a hat.',{ev:10}),
 mc('Who did Nam give the shell to?',['His friend','His grandmother','His sister','His teacher'],'Nam đã tặng vỏ sò cho ai?','gave it to my best friend = tặng cho bạn thân.',{ev:11}),
 ty('Was Nam happy? – Yes, he ___.','was','Nam có vui không? – Có.','Hỏi Was → đáp Yes, he was.',{ev:12})]},

{n:'Điền vào đoạn văn',e:'Reading 2',read:{h:'A weekend on the farm',p:P2},cards:[
 {h:'Mỗi chỗ trống, làm 2 bước',steps:['Có not hoặc câu hỏi? → didn’t / did + V nguyên mẫu.','Câu thường? → thêm -ed hoặc dạng đặc biệt.'],n:'be → was hoặc were.'}],
 items:[
 ty('I ___ (visit) my grandparents last weekend.','visited','Cuối tuần trước mình đã thăm ông bà.','visit + ed.',{bl:1}),
 ty('My brother ___ (not / come) with me.','didn’t come','Em trai mình đã không đi cùng.','didn’t + come.',{bl:2}),
 ty('He ___ (be) ill.','was','Em ấy bị bệnh.','He → was.',{bl:3}),
 ty('I ___ (get) up very early.','got','Mình đã dậy rất sớm.','get → got.',{bl:4}),
 ty('I ___ (help) my grandfather.','helped','Mình đã giúp ông.','help + ed.',{bl:5}),
 ty('We ___ (give) food to the ducks and chickens.','gave','Ông cháu mình đã cho vịt và gà ăn.','give → gave.',{bl:6}),
 ty('My grandmother ___ (make) a big cake for me.','made','Bà đã làm một cái bánh to cho mình.','make → made.',{bl:7}),
 ty('It ___ (rain) in the afternoon.','rained','Buổi chiều trời đã mưa.','rain + ed.',{bl:8}),
 ty('We ___ (not / go) out.','didn’t go','Chúng mình đã không ra ngoài.','didn’t + go.',{bl:9}),
 ty('We ___ (be) at home.','were','Chúng mình đã ở nhà.','We → were.',{bl:10}),
 ty('My grandmother ___ (tell) me funny stories.','told','Bà đã kể chuyện vui cho mình nghe.','tell → told.',{bl:11}),
 ty('What ___ (you / do) last weekend?','did you do','Cuối tuần trước bạn đã làm gì?','What + did + you + do.',{bl:12})]},

{n:'Về đích: Final Test',e:'20 câu',test:1,cards:[
 {h:'Bài kiểm tra 20 câu',steps:['Làm hết 20 câu, máy chưa báo đúng sai.','Cuối bài sẽ hiện điểm và đáp án chi tiết.'],n:'Nhớ tìm từ chỉ thời gian trước nha!'}],
 items:[
 mc('I ___ my old teacher yesterday.',['met','meeted','meet','meets'],'Hôm qua mình đã gặp cô giáo cũ.','yesterday → quá khứ: meet → met.'),
 mc('My parents ___ at work last Monday.',['were','was','are','did'],'Thứ Hai tuần trước ba mẹ mình đi làm.','last Monday; my parents = they → were.'),
 mc('She ___ to the doctor last week.',['didn’t go','didn’t went','doesn’t go','wasn’t go'],'Tuần trước cô ấy đã không đi bác sĩ.','last week → didn’t + V nguyên mẫu.'),
 mc('___ you ___ the dishes last night?',['Did … wash','Did … washed','Do … wash','Were … wash'],'Tối qua bạn có rửa chén không?','last night → Did + V nguyên mẫu.',{full:'Did you wash the dishes last night?'}),
 mc('Were they at the zoo? – No, ___.',['they weren’t','they didn’t','they wasn’t','they don’t'],'Họ có ở sở thú không? – Không.','Hỏi Were → đáp No, they weren’t.'),
 mc('Did Peter come to your party? – Yes, ___.',['he did','he was','he does','he is'],'Peter có đến tiệc của bạn không? – Có.','Hỏi Did → đáp Yes, he did.'),
 mc('___ did you go to bed? – At ten o’clock.',['What time','Where','Who','What'],'Bạn đã đi ngủ lúc mấy giờ? – Lúc 10 giờ.','At ten o’clock = giờ → What time.'),
 mc('My sister ___ English every evening.',['studies','studied','study','studying'],'Chị mình học tiếng Anh mỗi tối.','every evening → hiện tại đơn; she → studies.'),
 mc('We lived in Can Tho three years ___.',['ago','last','next','every'],'Cách đây 3 năm chúng mình đã sống ở Cần Thơ.','three years ago = cách đây 3 năm.'),
 mc('The bus ___ at the station.',['stopped','stoped','stop','stopping'],'Xe buýt đã dừng ở trạm.','gấp đôi p + ed: stopped.'),
 ty('He ___ (break) his arm last year.','broke','Năm ngoái anh ấy bị gãy tay.','break → broke.'),
 ty('The boys ___ (carry) the boxes yesterday.','carried','Hôm qua các bạn nam đã khiêng mấy cái thùng.','phụ âm + y → ied: carried.'),
 ty('I ___ (not / sleep) well last night.','didn’t sleep','Tối qua mình ngủ không ngon.','didn’t + sleep.'),
 ty('The kitchen ___ (be) dirty this morning.','was','Sáng nay nhà bếp bị dơ.','the kitchen = it → was.'),
 ty('Hoa ___ (sing) a song at the party.','sang','Hoa đã hát một bài ở buổi tiệc.','sing → sang.'),
 fx('Did your brother found his keys?','found','find','Anh bạn đã tìm thấy chìa khoá chưa?','Có Did → V nguyên mẫu: find.'),
 fx('I were very hungry last night.','were','was','Tối qua mình rất đói.','I → was.'),
 ot('We flew to Ha Noi','last month','Tháng trước chúng mình đã bay ra Hà Nội.','Chủ ngữ + quá khứ + nơi chốn + thời gian.'),
 or('Why did you leave early?','Tại sao bạn đã về sớm?','Why + did + chủ ngữ + V …?'),
 wr(VN,'Hôm qua Nam đã không làm bài tập về nhà.',at('Nam did not do his homework','yesterday'),'didn’t, do his homework, yesterday','Hôm qua Nam đã không làm bài tập về nhà.','didn’t + do.')]}
]};
})();
