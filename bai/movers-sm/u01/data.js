/* Super Minds 3 (Second Edition, Cambridge) · Unit 1 · Our school
   Student's Book tr. 10–21 · Workbook tr. 10–21 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · "s:tên" = hình học tự vẽ · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u01',no:1,book:'Super Minds 3',title:'Our school',vi:'Trường học của chúng mình',page:'Student’s Book tr. 10–21 · Workbook tr. 10–21',
bq:'What kinds of puzzles are there?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['English','/ˈɪŋɡlɪʃ/','n','môn Tiếng Anh','b:english'],['Maths','/mæθs/','n','môn Toán','b:maths'],
['Geography','/dʒiˈɒɡrəfi/','n','môn Địa lí','b:geography'],['Science','/ˈsaɪəns/','n','môn Khoa học','b:science'],
['I.T.','/ˌaɪ ˈtiː/','n','môn Tin học','b:it'],['Music','/ˈmjuːzɪk/','n','môn Âm nhạc','b:music'],
['Art','/ɑːt/','n','môn Mĩ thuật','b:art'],['P.E.','/ˌpiː ˈiː/','n','môn Thể dục','b:pe'],
['History','/ˈhɪstri/','n','môn Lịch sử','b:history'],['subject','/ˈsʌbdʒɪkt/','n','môn học','1f4da'],
['timetable','/ˈtaɪmteɪbl/','n','thời khoá biểu','b:timetable'],['library','/ˈlaɪbrəri/','n','thư viện','b:st2'],
['librarian','/laɪˈbreəriən/','n','thủ thư (người trông thư viện)','b:st3'],['puzzle','/ˈpʌzl/','n','câu đố, trò xếp hình','1f9e9'],
['uniform','/ˈjuːnɪfɔːm/','n','đồng phục','b:uniform'],['homework','/ˈhəʊmwɜːk/','n','bài tập về nhà','b:homework'],
['lunch','/lʌntʃ/','n','bữa trưa','b:lunch'],['breakfast','/ˈbrekfəst/','n','bữa sáng','b:breakfast'],
['teeth','/tiːθ/','n (số nhiều)','răng (tooth → teeth)','b:brush'],['bee','/biː/','n','con ong','1f41d'],
['triangle','/ˈtraɪæŋɡl/','n','hình tam giác','s:triangle'],['pentagon','/ˈpentəɡən/','n','hình ngũ giác','s:pentagon'],
['hexagon','/ˈheksəɡən/','n','hình lục giác','s:hexagon'],['side','/saɪd/','n','cạnh (của hình)','s:side'],
['angle','/ˈæŋɡl/','n','góc','s:angle']
],
/* ============ GRAMMAR (Language focus SB tr.11, 13, 119 + WB tr.10–13) ============ */
G:[
{id:'g1',tab:'like + V-ing',t:'like / love / don’t like + V-ing',rt:'Thích / rất thích / không thích LÀM gì',
 rule:'Sau <b>like, love, don’t like</b> động từ thêm <b>-ing</b>: {{I like listening to music.}} {{I love sleeping in the sun.}} {{But I don’t like hearing bees.}}<br>He / She / It → <b>likes, loves, doesn’t like</b>: {{He likes climbing trees.}} {{My sister doesn’t like writing stories.}}<br>Hỏi: {{Do you like drawing?}} → {{Yes, I do.}} / {{No, I don’t.}} · {{Does he like singing?}} → {{No, he doesn’t.}}<br>Chú ý: write → writ<b>ing</b> (bỏ e) · swim → swim<b>ming</b> (gấp đôi phụ âm)',
 items:[
 {t:'mc',q:'Mike likes ___ football.',pic:'b:jim',o:['play','playing','plays','to playing'],a:1,s:'Mike likes playing football.',m:['chơi (nguyên mẫu)','đang chơi / việc chơi (V-ing)','chơi (ngôi 3 số ít)','sai cấu trúc'],w:'playing'},
 {t:'mc',q:'I really don’t like ___ to school.',o:['walk','walks','walking','walked'],a:2,s:'I really don’t like walking to school.',m:['đi bộ (nguyên mẫu)','đi bộ (ngôi 3)','việc đi bộ (V-ing)','đã đi bộ'],why:'don’t like + V-ing'},
 {t:'mc',q:'My sister ___ like writing stories.',o:['don’t','doesn’t','isn’t','not'],a:1,s:'My sister doesn’t like writing stories.',m:['không (I/you/we/they)','không (he/she/it)','không phải là','không'],why:'My sister = she → doesn’t'},
 {t:'mc',q:'___ you like doing number puzzles? – Yes, I do.',o:['Do','Does','Are','Is'],a:0,s:'Do you like doing number puzzles? Yes, I do.',m:['(hỏi với you/they)','(hỏi với he/she/it)','(hỏi với to be: are)','(hỏi với to be: is)']},
 {t:'mc',q:'Does Ben like P.E.? – Yes, he ___.',pic:'b:pe',o:['do','does','is','likes'],a:1,s:'Does Ben like P.E.? Yes, he does.',m:['(trả lời với I/you)','(trả lời với he/she)','(trả lời với to be)','thích'],why:'Does … ? → Yes, he does.'},
 {t:'mc',q:'Zoe loves ___.',pic:'b:claire',o:['sing','sings','singing','to sings'],a:2,s:'Zoe loves singing.',m:['hát (nguyên mẫu)','hát (ngôi 3)','việc hát (V-ing)','sai cấu trúc'],w:'singing'},
 {t:'tf',q:'Mary likes playing the piano.',pic:'b:mary',a:true},
 {t:'tf',q:'Claire likes singing.',pic:'b:claire',a:false,fix:'Claire doesn’t like singing.'},
 {t:'tf',q:'Sam doesn’t like reading books.',pic:'b:sam',a:false,fix:'Sam likes reading books.'},
 {t:'type',q:'Jim ✘ (play football) → Jim ___ football.',pic:'b:jim',ans:['doesn’t like playing','does not like playing','doesnt like playing'],s:'Jim doesn’t like playing football.'},
 {t:'type',q:'Lisa ✘ (watch TV) → Lisa ___ TV.',pic:'b:lisa',ans:['doesn’t like watching','does not like watching','doesnt like watching'],s:'Lisa doesn’t like watching TV.'},
 {t:'sort',bins:['like','likes'],items:[['I ___ listening to stories.',0,'','I like listening to stories.'],['He ___ climbing trees.',1,'','He likes climbing trees.'],['They ___ doing projects.',0,'','They like doing projects.'],['My brother ___ doing puzzles.',1,'1f9e9','My brother likes doing puzzles.'],['We ___ learning about animals.',0,'','We like learning about animals.'],['The dog ___ sleeping in the sun.',1,'','The dog likes sleeping in the sun.']]},
 {t:'order',s:'He likes listening to music.',pic:'b:music',vi:'Cậu ấy thích nghe nhạc.'},
 {t:'order',s:'Do you like doing projects?',vi:'Bạn có thích làm dự án không?'}
 ]},
{id:'g2',tab:'have to + V',t:'have to / has to + động từ nguyên mẫu',rt:'Phải làm gì (quy định, bắt buộc)',
 rule:'<b>have to / has to + V</b> = phải làm gì: {{You have to wear a uniform.}} {{You have to climb like me.}}<br>He / She / It → <b>has to</b>: {{John has to walk to school today.}} {{Paula has to wash the dog every Sunday.}}<br>Hỏi: {{Do you have to go to school on Saturdays?}} {{No, I don’t.}} · {{Does she have to make breakfast?}} {{Yes, she does.}}<br>Hay đi với <b>before / after / every day / every week</b>: {{You have to brush your teeth before you go to bed.}}',
 items:[
 {t:'mc',q:'You ___ wear a school uniform.',pic:'b:uniform',o:['has to','have to','having to','haves to'],a:1,s:'You have to wear a school uniform.',m:['phải (he/she/it)','phải (I/you/we/they)','sai cấu trúc','sai cấu trúc']},
 {t:'mc',q:'John ___ walk to school today.',o:['have to','has to','is to','has'],a:1,s:'John has to walk to school today.',m:['phải (I/you/we/they)','phải (he/she/it)','sai','có'],why:'John = he → has to'},
 {t:'mc',q:'We have to ___ our hands before lunch.',pic:'b:wash',o:['wash','washing','washes','to wash'],a:0,s:'We have to wash our hands before lunch.',m:['rửa (nguyên mẫu)','đang rửa (V-ing)','rửa (ngôi 3)','sai: đã có to rồi'],why:'have to + V nguyên mẫu'},
 {t:'mc',q:'___ she have to make breakfast? – Yes, she does.',pic:'b:breakfast',o:['Do','Does','Is','Has'],a:1,s:'Does she have to make breakfast? Yes, she does.',m:['(hỏi với you/they)','(hỏi với he/she/it)','(to be)','có (không dùng để hỏi ở đây)']},
 {t:'mc',q:'Do you have to go to school on Saturdays? – No, I ___.',o:['don’t','doesn’t','haven’t','am not'],a:0,s:'Do you have to go to school on Saturdays? No, I don’t.',m:['không (I/you)','không (he/she)','không có','tôi không phải là']},
 {t:'type',q:'You have to ___ your teeth before you go to bed.',pic:'b:brush',ans:['brush'],s:'You have to brush your teeth before you go to bed.'},
 {t:'type',q:'I have to ___ my homework every day.',pic:'b:homework',ans:['do'],s:'I have to do my homework every day.'},
 {t:'type',q:'Tom ___ get up at seven o’clock.',pic:'b:getup',ans:['has to'],s:'Tom has to get up at seven o’clock.'},
 {t:'sort',bins:['have to','has to'],items:[['I ___ arrive at school before nine o’clock.',0,'','I have to arrive at school before nine o’clock.'],['She ___ clean her shoes.',1,'','She has to clean her shoes.'],['They ___ learn new words every week.',0,'','They have to learn new words every week.'],['My dad ___ go to work.',1,'','My dad has to go to work.'],['You ___ get dressed.',0,'','You have to get dressed.'],['Paula ___ wash the dog every Sunday.',1,'1f415','Paula has to wash the dog every Sunday.']]},
 {t:'order',s:'You have to wear a school uniform.',pic:'b:uniform',vi:'Bạn phải mặc đồng phục.'},
 {t:'order',s:'You have to put your homework on the teacher’s desk.',pic:'b:homework',vi:'Bạn phải để bài tập về nhà lên bàn giáo viên.'},
 {t:'order',s:'Does he have to wash the dog?',vi:'Cậu ấy có phải tắm cho con chó không?'}
 ]},
{id:'g3',tab:'before / after',t:'Timetable · before / after lunch',rt:'Trước / sau · hỏi “Khi nào có môn…?”',
 rule:'Nhìn thời khoá biểu của Ben và Lucy 👇<br><b>before</b> = trước · <b>after</b> = sau: {{English and Geography before lunch.}} {{Music, I.T. and History after lunch.}}<br>Hỏi: {{When have you got English?}} → {{On Mondays. Before lunch.}} {{What have you got today?}}<br>Thứ trong tuần: <b>on Monday(s), on Tuesday(s)…</b> · Môn học <b>viết hoa</b>: English, Maths, Art…',
 items:[
 {t:'mc',q:'On Mondays, they’ve got English ___ lunch.',pic:'b:timetable',o:['before','after','on','at'],a:0,s:'On Mondays, they’ve got English before lunch.',m:['trước','sau','vào (ngày)','lúc (giờ)']},
 {t:'mc',q:'On Tuesdays, they’ve got Art ___ lunch.',pic:'b:timetable',o:['on','before','after','in'],a:2,s:'On Tuesdays, they’ve got Art after lunch.',m:['vào (ngày)','trước','sau','trong']},
 {t:'mc',q:'What have they got on Wednesdays before lunch? – History and ___.',pic:'b:timetable',o:['Maths','I.T.','Music','P.E.'],a:1,s:'What have they got on Wednesdays before lunch? History and I.T.',m:['Toán','Tin học','Âm nhạc','Thể dục']},
 {t:'mc',q:'When have they got Art? – On Tuesdays and ___.',pic:'b:timetable',o:['Mondays','Wednesdays','Thursdays','Fridays'],a:3,s:'When have they got Art? On Tuesdays and Fridays.',m:['thứ Hai','thứ Tư','thứ Năm','thứ Sáu']},
 {t:'tf',q:'They’ve got P.E. on Tuesdays after lunch.',pic:'b:timetable',a:true},
 {t:'tf',q:'They’ve got History on Fridays.',pic:'b:timetable',a:false,fix:'They’ve got History on Mondays and Wednesdays.'},
 {t:'tf',q:'On Mondays, they’ve got Music after lunch.',pic:'b:timetable',a:true},
 {t:'type',q:'On Mondays, they’ve got Geography ___ lunch.',pic:'b:timetable',ans:['before'],s:'On Mondays, they’ve got Geography before lunch.'},
 {t:'type',q:'When have they got Science? – On ___.',pic:'b:timetable',ans:['Tuesdays','Tuesday','Tuesdays and Fridays','Tuesday and Friday'],s:'When have they got Science? On Tuesdays.'},
 {t:'order',s:'When have you got English?',pic:'b:english',vi:'Khi nào bạn có môn Tiếng Anh?'},
 {t:'order',s:'History is my favourite subject.',pic:'b:history',vi:'Lịch sử là môn học yêu thích của tớ.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Ben & Lucy',t:'Ben and Lucy’s school day',src:'Student’s Book tr.10 · Track 010',audio:'sb010',
 how:'Nghe Ben và Lucy nói chuyện rồi chọn đáp án đúng (sửa các câu sai trong sách).',
 script:'Lucy: Right. What have we got today?\nBen: Mm. Let me see. English and Geography before lunch. Music, I.T. and History after lunch.\nLucy: Ah, that’s great. History’s my favourite subject. Do you like it?\nBen: Yes, but my favourite subject is P.E. I’d love to have P.E. every day.\nLucy: But let’s forget school for a minute. We’ve got to try and find a way to solve the puzzle in the book. I just don’t understand it.\nBen: I think we need help. Let’s ask our maths teacher. He’s good at puzzles.\nLucy: Mr Benson? No. He’s always so busy. I’ve got an idea.\nBen: What?\nLucy: Let’s go to the library.\nBen: To the library?\nLucy: Yes, Mr Williams the librarian is nice. And he’s clever.\nBen: OK, let’s go and ask him.',
 ex:[
 {type:'mc',t:'Listen and choose the right answer.',items:[
  {q:'What have they got today before lunch?',o:['English and Geography','Music and I.T.','History and Maths','Art and P.E.'],a:0,m:['Tiếng Anh và Địa lí','Âm nhạc và Tin học','Lịch sử và Toán','Mĩ thuật và Thể dục']},
  {q:'Ben’s favourite subject is ___.',o:['History','Music','P.E.','Maths'],a:2,m:['Lịch sử','Âm nhạc','Thể dục','Toán']},
  {q:'Lucy ___ the puzzle in the book.',o:['understands','doesn’t understand','writes','likes'],a:1,m:['hiểu','không hiểu','viết','thích']},
  {q:'Who is Mr Benson?',o:['the librarian','Ben’s dad','the Maths teacher','the History teacher'],a:2,m:['thầy thủ thư','bố của Ben','thầy dạy Toán','thầy dạy Lịch sử']},
  {q:'Lucy wants to ask ___.',o:['their Maths teacher','the librarian','her mum','Ben'],a:1,m:['thầy dạy Toán','thầy thủ thư','mẹ cô ấy','Ben']},
  {q:'What does Lucy think about the librarian?',o:['He’s busy.','He’s nice and clever.','He’s silly.','He’s funny.'],a:1,m:['Thầy ấy bận.','Thầy ấy tốt bụng và thông minh.','Thầy ấy ngớ ngẩn.','Thầy ấy vui tính.']}
 ]},
 {type:'gap',t:'Correct the sentences (sách tr.10). Viết từ đúng.',items:[
  {q:'Ben’s favourite subject is History. → Ben’s favourite subject is ___.',a:['P.E.','PE','P.E','pe']},
  {q:'Lucy understands the puzzle. → Lucy ___ understand the puzzle.',a:['doesn’t','does not']},
  {q:'Lucy wants to ask their Maths teacher. → Lucy wants to ask the ___.',a:['librarian']},
  {q:'Lucy doesn’t like the librarian. → Lucy ___ the librarian.',a:['likes']}
 ]}
 ]},
{id:'l2',tab:'Zoe or Adam?',t:'Zoe or Adam? · like / don’t like',src:'Student’s Book tr.11 · Track 011',audio:'sb011',
 how:'Nghe Zoe và Adam. Ai nói câu này? Bấm <b>Z</b> (Zoe) hoặc <b>A</b> (Adam).',pic:'b:zoeadam',
 script:'Adam: Hi Zoe. What’s your favourite subject?\nZoe: Maths. I love it. I love doing number puzzles.\nAdam: Really? My sister likes doing number puzzles, too. But I really don’t like doing them.\nZoe: OK. So what do you like?\nAdam: I like listening to stories. And I like writing stories, too. It’s fun. My sister doesn’t like writing stories.\nZoe: You know what? I love singing.\nAdam: OK. Well, I don’t like singing. And I don’t like listening to music.',
 ex:[
 {type:'pick',t:'Listen and write Z (Zoe) or A (Adam).',opts:['Z','A'],items:[
  {q:'I love doing number puzzles.',a:0},{q:'My sister likes number puzzles.',a:1},{q:'I like listening to stories.',a:1},
  {q:'My sister doesn’t like writing stories.',a:1},{q:'I love singing.',a:0},{q:'I don’t like listening to music.',a:1}]},
 {type:'mc',t:'Listen again and choose.',items:[
  {q:'What’s Zoe’s favourite subject?',o:['Music','Maths','English','Art'],a:1,m:['Âm nhạc','Toán','Tiếng Anh','Mĩ thuật']},
  {q:'Adam likes ___ stories.',o:['reading and drawing','listening to and writing','singing','telling'],a:1,m:['đọc và vẽ','nghe và viết','hát','kể']},
  {q:'Adam doesn’t like ___.',o:['writing stories','listening to stories','singing','his sister'],a:2,m:['viết truyện','nghe truyện','hát','em gái cậu ấy']}
 ]}
 ]},
{id:'l3',tab:'Song',t:'Song · Lots of puzzles',src:'Student’s Book tr.12 · Track 013 (karaoke: Track 014)',audio:'sb013',audio2:'sb014',a2label:'🎤 Karaoke (Track 014)',
 how:'Nghe bài hát, chọn những môn học em nghe thấy. Sau đó điền từ còn thiếu và hát theo bản karaoke!',
 script:'There are lots of puzzles\nTo find answers to.\nThey help us understand\nWhat’s false and what’s true.\n\nI love learning about the world\nIn Geography.\nI love playing sports and games.\nIt’s time to do P.E.\n\nI love hearing about the past.\nI love History.\nLet’s turn on our computers now.\nIt’s time to do I.T.\n\nI love doing lots of sums\nAnd Maths is really cool.\nOh yeah! I love all the things\nThat we learn at school!\n\nThere are lots of puzzles …',
 ex:[
 {type:'tick',t:'Listen and tick ✔ the subjects you hear.',items:[
  {img:'b:geography',l:'Geography',a:true},{img:'b:science',l:'Science',a:false},{img:'b:pe',l:'P.E.',a:true},{img:'b:it',l:'I.T.',a:true},
  {img:'b:maths',l:'Maths',a:true},{img:'b:art',l:'Art',a:false},{img:'b:history',l:'History',a:true}]},
 {type:'gap',t:'Remember the song. Complete the words (Workbook tr.12).',items:[
  {q:'There are lots of puzzles / To ___ answers to.',a:['find']},
  {q:'They ___ us understand / What’s false and what’s true.',a:['help']},
  {q:'I love doing ___ of sums / And Maths is really cool.',a:['lots']},
  {q:'Oh yeah! I ___ all the things',a:['love']},
  {q:'That we ___ at school!',a:['learn']}
 ]},
 {type:'bank',t:'Read Adam and Sarah’s new verses. Write the words (Workbook tr.12).',bank:['learning','reading','great','working','writing','late','day','teachers'],items:[
  {q:'I love ___ books in English.',a:['reading'],ex:1},{q:'I’m good at ___ stories, hey!',a:['writing']},{q:'I love ___ about lots of things',a:['learning']},
  {q:'We learn at school all ___.',a:['day']},{q:'I love ___ on paper',a:['working']},{q:'I think Art’s just ___!',a:['great']},
  {q:'I really like my ___.',a:['teachers']},{q:'That’s why I’m never ___!',a:['late']}
 ]}
 ]},
{id:'l4',tab:'Story summary',t:'Puzzles are great fun · Find the differences',src:'Student’s Book tr.17 · Track 019',audio:'sb019',
 how:'Đọc lại truyện <i>Puzzles are great fun</i> (tab Reading), rồi nghe bản tóm tắt. Bản tóm tắt có <b>3 chỗ khác</b> với truyện. Viết từ trong bản tóm tắt và từ đúng trong truyện.',
 script:'Oliver doesn’t like playing football, and he doesn’t like playing computer games. The other children like playing football, and they like playing computer games. Mike, one of the boys in the class, doesn’t like Oliver. He thinks he’s silly.\nOne day they have a Maths lesson. Their teacher, Ms Sanders is telling a story. She can see that Oliver is not listening. Ms Sanders writes a date on the board. ‘What’s this?’ she says. ‘It’s an elephant!’ Oliver answers. The children write dates on pieces of paper. For each one, Oliver can tell what day of the week it is. ‘Can you teach us how to do this?’ Mike says. ‘I’ve got an idea!’ Oliver says. ‘Let’s start a computer club.’',
 ex:[
 {type:'gap',t:'In the summary we have … instead of …',items:[
  {q:'1. ___ instead of ___ (ví dụ)',a:[['Maths'],['History']],ex:1},
  {q:'2. ___ instead of ___',a:[['elephant','an elephant'],['Monday','a Monday']]},
  {q:'3. ___ instead of ___',a:[['computer club','a computer club','computer'],['puzzle club','a puzzle club','puzzle']]}
 ]},
 {type:'tf',t:'True or false? (theo bản tóm tắt em vừa nghe)',items:[
  {q:'In the summary, Mike thinks Oliver is silly.',a:true},
  {q:'In the summary, Oliver is listening to the story.',a:false},
  {q:'In the summary, Ms Sanders writes a date on the board.',a:true}
 ]}
 ]},
{id:'l5',tab:'Colour & write',t:'Movers Listening Part 5 · Listen, colour and write',src:'Workbook tr.17 · Track 007',audio:'wb007',
 how:'Giống <b>Movers Listening Part 5</b>: nghe, <b>chọn màu</b> rồi <b>bấm vào đồ vật</b> trong tranh để tô. Khi nghe bảo <b>viết</b>, chọn ✏️ rồi bấm chỗ cần viết. Có 1 ví dụ (con rồng màu đen).',
 script:'Woman: Can you see the girl?\nBoy: Yes, I can. She’s daydreaming.\nWoman: That’s right. What’s she dreaming of?\nBoy: A dragon. In her dream, she’s sitting on a dragon, and the dragon’s flying.\nWoman: That’s right. Colour the dragon black.\nBoy: OK.\nMan: Can you see the black dragon? This is an example. Now you listen, colour and write.\n1 Woman: Now, would you like to write something for me?\nBoy: What? A word?\nWoman: Yes. Can you see the clock on the wall?\nBoy: Behind the girl?\nWoman: That’s right. Can you write the word ‘clock’ below it?\nBoy: OK. I’m writing that now.\n2 Woman: Can you see the girl’s notebook?\nBoy: Yes. There’s a circle and a triangle in it.\nWoman: That’s right.\nBoy: Can I colour the triangle?\nWoman: Yes. Good idea.\nBoy: What colour?\nWoman: Red.\nBoy: Fine.\n3 Woman: Now, can you see the photos?\nBoy: Which ones?\nWoman: The photos on the teacher’s desk.\nBoy: Oh, yes. What do you want me to do with them? Colour them both?\nWoman: No, not both of them. Can you see the boy at the piano?\nBoy: Yes.\nWoman: Colour the piano quickly.\nBoy: What colour?\nWoman: You choose.\nBoy: OK. I’m doing it brown.\n4 Woman: OK, one last thing now. What can we do?\nBoy: I can colour the pencil sharpener. The one by the pencil case.\nWoman: Yes, colour that pencil sharpener green, please.\nBoy: OK, that’s all.\nWoman: Yes. Well done! The picture looks great now!',
 ex:[
 {type:'colour',t:'Listen, colour and write.',img:'b:colour',
  spots:[{id:'dragon',x:30,y:25,r:12,l:'the dragon'},{id:'clock',x:82,y:27,r:7,l:'the clock'},{id:'below',x:82,y:36,r:6,l:'below the clock',write:1},
   {id:'circle',x:32,y:72,r:6,l:'the circle'},{id:'triangle',x:49,y:72,r:6,l:'the triangle'},{id:'sharpener',x:61,y:66,r:4.5,l:'the pencil sharpener'},
   {id:'case',x:69,y:72,r:5.5,l:'the pencil case'},{id:'book',x:21,y:92,r:7,l:'the book'},{id:'bike',x:49,y:91,r:7,l:'the bike photo'},
   {id:'piano',x:79,y:92,r:7,l:'the piano photo'},{id:'table',x:76,y:53,r:7,l:'the table'}],
  key:[{id:'dragon',c:'black',ex:1},{id:'below',w:'clock'},{id:'triangle',c:'red'},{id:'piano',c:'any'},{id:'sharpener',c:'green'}]}
 ]},
{id:'l6',tab:'Dialogues',t:'Listen and write the missing words',src:'Workbook tr.15 · Track 004',audio:'wb004',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',pic:'b:st1',
 script:'1 Boy: What time is it, Fiona?\nGirl: It’s half past three.\nBoy: Really? I’ve got to go. Bye!\nGirl: Oh. Bye!\n2 Boy: The car’s too heavy.\nGirl: Let’s ask this man.\nBoy: Good idea.\nBoy: Excuse me. Can you help us, please?',
 ex:[
 {type:'gap',t:'Listen and write the missing words.',items:[
  {q:'Jim: What time is it, Fiona? · Fiona: It’s half past three. · Jim: Really? ___ ___ ___ ___. Bye!',a:[['I’ve','I have'],['got'],['to'],['go']]},
  {q:'Sam: The car’s too heavy. · Emma: Let’s ask this man. · Sam: Good idea. · Emma: Excuse me. ___ ___ ___ ___, please?',a:[['Can'],['you'],['help'],['us']]}
 ]}
 ]},
{id:'l7',tab:'Letter names',t:'Phonics · Letter names (A–Z)',src:'Student’s Book tr.15 · Track 017 · Workbook tr.15 · Track 005–006',audio:'sb017',audio2:'wb006',a2label:'🔤 Track 006 (WB)',
 how:'Nghe cách đọc tên chữ cái. Mỗi chữ cái có âm giống từ nào? Bấm vào đúng giỏ.',
 script:'DJ · K · UK · USA\nDJ Cool K is on his way from the UK to the USA.\n\n(Workbook Track 006)\nsay: A H J K\nsee: B C D E G P T V\nBen: F L M N S X Z\nfive: I Y\ngo: O\nyou: Q U W\ncar: R',
 ex:[
 {type:'sort',t:'Put the letters in the right group.',bins:['say','see','Ben','five','go','you','car'],items:[['H',0],['D',1],['L',2],['I',3],['J',0],['O',4],['E',1],['U',5],['M',2],['K',0],['P',1],['N',2],['Q',5],['T',1],['X',2],['V',1]]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: Getting help',t:'The Explorers · Getting help',src:'Student’s Book tr.14–15 · Track 016',audio:'sb016',
 how:'Nghe và đọc truyện. Tại sao Lucy và Ben không đọc được cuốn sách?',
 comic:[['st1','Lucy: Excuse me. Can you help us, please?|Mr Williams: Yes, of course. What’s the problem?|Ben: We can’t read this book. It’s in code.'],
  ['st2','Mr Williams: Hmm. Let me think. It isn’t easy. There are lots of clues in this book. But they’re all in code. Very interesting! I like doing puzzles!'],
  ['st3','Mr Williams: This is difficult! Can I keep the book? I can tell you tomorrow.|Lucy: Keep the book?|Ben: No, sorry. We can’t give it to you.'],
  ['st4','Mr Williams: OK then, sorry kids. I can’t help you. I’ve got to go.|Lucy: OK, thanks anyway.'],
  ['st5','Ben: What’s going on? It’s dark!|Lucy: Come on, Ben. We have to get out of here.'],
  ['st6','Ben: Someone wants our book!|Lucy: It’s probably Horax and Zelda.|Ben: What? Here in the school? No way!|Lucy: We have to find a way to read this code.'],
  ['st7','Lucy: Hey, look at this! What’s this here?|Ben: Let me see. I think … Yes, it’s the secret to the code. Yes! Now we can read the clues.'],
  ['st8','Horax: The children have got the book.|Zelda: What about the code?|Horax: I don’t understand the code, yet. We have to follow those kids.']],
 ex:[
 {type:'mc',t:'Read and choose.',items:[
  {q:'Why can’t Lucy and Ben read the book?',o:['It’s in code.','It’s too old.','It’s in the library.','It’s dark.'],a:0,m:['Nó được viết bằng mật mã.','Nó quá cũ.','Nó ở trong thư viện.','Trời tối.']},
  {q:'Who is Mr Williams?',o:['the Maths teacher','the librarian','Ben’s dad','Horax'],a:1,m:['thầy dạy Toán','thầy thủ thư','bố của Ben','Horax']},
  {q:'What does Mr Williams like doing?',o:['reading','doing puzzles','playing football','singing'],a:1,m:['đọc sách','giải câu đố','chơi bóng đá','hát']},
  {q:'What does Mr Williams want?',o:['to read a story','to keep the book','to go home','to help Horax'],a:1,m:['đọc một câu chuyện','giữ cuốn sách','về nhà','giúp Horax']},
  {q:'Who wants to follow the kids?',o:['Mr Williams','Buster','Horax and Zelda','Ms Sanders'],a:2,m:['thầy Williams','chú chó Buster','Horax và Zelda','cô Sanders']}
 ]},
 {type:'order',t:'Put the lines in order (Workbook tr.14).',first:1,lines:['Ben and Lucy can’t read the book. It’s in','code. They go to the librarian','for help. He likes doing','puzzles. He wants to keep the','book. Ben and Lucy don’t give it to him. Then','they find the secret to the code. Now they can','read the clues.']},
 {type:'match',t:'Match the questions with the answers (Workbook tr.14).',left:['Can you help us, please?','What’s the problem?','Can I keep the book?','What’s going on? It’s dark!','What’s this here?','What about the code?'],
  right:['No, sorry. We can’t give it to you.','Come on, Ben. We have to get out of here.','Yes, of course.','I don’t understand the code, yet. We have to follow those kids.','We can’t read this book. It’s in code.','It’s the secret to the code.'],key:[2,4,0,1,5,3],ex:1}
 ]},
{id:'rd2',tab:'Puzzles are great fun',t:'Puzzles are great fun',src:'Student’s Book tr.16–17 · Track 018',audio:'sb018',split:true,
 how:'Đọc truyện ở bên trái (có thể bấm ▶ để nghe), làm bài bên phải.',
 text:'<img class="rimg r" src="img/rd1.jpg" alt="">All the girls and boys in Oliver’s class like playing football but Oliver doesn’t like football. Many of them love playing computer games but Oliver really doesn’t like computer games. ‘He’s a bit silly!’ a boy called Mike says.</p><p>At lunch Ms Sanders, their teacher, goes outside with her class. The children love that. Most of the children run around but Oliver prefers sitting under a tree. ‘He likes thinking,’ some children say. ‘He’s a bit silly!’ Mike says.</p><p><img class="rimg l" src="img/rd2.jpg" alt="">One day, the children have a History lesson. Many of the children love History. They love listening to Ms Sanders’ stories. Oliver finds listening to stories boring, he prefers numbers and dates.</p><p>Ms Sanders sees that Oliver is not listening and she stops her story. She goes to the board and writes a date on it: 10th August 1992.</p><p>‘History is full of important dates.’ Ms Sanders says. Oliver starts to listen. ‘And dates are important in our lives too.’ Ms Sanders says. ‘Look at this date. It’s very important to me but maybe it’s not important to you. What do you think it is, Oliver?’</p><p><img class="rimg r" src="img/rd3.jpg" alt="">The children are all very quiet now. They are looking at Ms Sanders, and they are looking at Oliver. ‘It’s a Monday!’ Oliver says. ‘Ha ha!’ laugh the children in the class. Ms Sanders tells them to be quiet. ‘You’re right, Oliver! It is a Monday and it’s my birthday. How do you know it’s a Monday?’</p><p>‘It’s easy!’ Oliver says. ‘Write down a date. And I can tell you what day of the week it is!’ ‘That’s not true!’ Mike says. ‘You can’t know that! You’re not a computer. Hahahaha!’</p><p><img class="rimg l" src="img/rd4.jpg" alt="">‘Take out some paper,’ Ms Sanders tells the class. ‘Write down a day, a month and a year.’ The children put their papers in front of Oliver. 10th April 2016 – ‘It’s a Sunday!’ Oliver says. 21st September 1999 – ‘It’s a Tuesday!’ Oliver says. 1st January 2001 – ‘It’s a Monday!’ Oliver says. ‘Now let’s look at the computer!’ says Ms Sanders. ‘Mike, come here!’ Mike sits down at the computer. He types the first date: 10th April 2016. ‘It is a Sunday!’ Mike says. He looks at the next date. ‘It is a Tuesday!’ Mike says. And when he looks at the next date he says, ‘It is a Monday!’</p><p><img class="rimg r" src="img/rd5.jpg" alt="">‘Wow!’ the children say. ‘You’re a computer, Oliver!’ Oliver smiles. ‘I’m not a computer!’ ‘Can you teach us how to do this?’ Mike says. ‘Mm. I’ve got an idea,’ Oliver says. ‘Let’s start a puzzle club at our school. Puzzles are great fun!’ ‘Hooray!’ the children shout.',
 ex:[
 {type:'gap',t:'Read quickly. Find the answers (Student’s Book tr.16).',items:[
  {q:'What is the teacher’s name? → ___',a:['Ms Sanders','Sanders','Ms. Sanders','Miss Sanders'],ev:'At lunch Ms Sanders, their teacher'},
  {q:'What doesn’t Oliver like? → ___ and computer games',a:['football','playing football'],ev:'Oliver doesn’t like football'},
  {q:'What do the children write down on the paper? → a ___',a:['date','day, a month and a year','day month and year'],ev:'Write down a day, a month and a year.'}
 ]},
 {type:'order',t:'Put the story in order (Student’s Book tr.17).',lines:['In a History lesson, Ms Sanders is telling a story.','Oliver doesn’t listen to the story.','Ms Sanders writes a date on the board.','Oliver says what day of the week the date is.','The children write down some dates on pieces of paper.','Oliver says the day of the week for each date.','The children start a puzzle club together.']},
 {type:'bank',t:'Complete the sentences (Workbook tr.16).',bank:['computer','football and computer games','likes','day','numbers and dates','puzzle club'],items:[
  {q:'The children think Oliver is silly because he doesn’t like ___.',a:['football and computer games'],ex:1},
  {q:'Oliver thinks stories are boring because they don’t have ___.',a:['numbers and dates']},
  {q:'Oliver can say what ___ it is when he looks at a date.',a:['day']},
  {q:'The children think Oliver is a ___.',a:['computer']},
  {q:'Oliver wants to start a ___ at school.',a:['puzzle club']},
  {q:'Everyone ___ Oliver’s idea.',a:['likes']}
 ]},
 {type:'tf',t:'Read again. Tick ✔ the correct sentences (Workbook tr.16).',items:[
  {q:'The boys and girls think Oliver is different.',a:true,ex:1},{q:'Oliver likes sitting under a tree and thinking.',a:true},
  {q:'Oliver likes listening to Ms Sanders’ stories.',a:false},{q:'Ms Sanders writes the date of her birthday on the board.',a:true},
  {q:'The computer and Oliver say different days.',a:false},{q:'Mike wants to learn to do the same thing as Oliver.',a:true}
 ]}
 ]},
{id:'rd3',tab:'John’s message',t:'Read John’s message · have to',src:'Student’s Book tr.13',split:true,
 how:'Đọc tin nhắn John gửi Julia (bên trái) rồi trả lời.',
 text:'<img class="rimg" src="img/julia.jpg" alt="" style="width:100%;float:none;margin:0 0 .5em"><div class="phone"><b>Hi Julia</b><br>I know you are in my class this year. Here are some of the things we have to do: We have to wear a school uniform. We have to learn some new words every week. We have to arrive at school at nine o’clock. We have to put our homework book on the teacher’s desk before the lesson. See you tomorrow!<br><b>John</b></div>',
 ex:[
 {type:'tf',t:'Read and choose ✔ (đúng) or ✘ (sai).',items:[
  {q:'They have to wear a school uniform.',a:true},{q:'They have to learn new words every day.',a:false,fix:'every week'},
  {q:'They have to arrive at school at nine o’clock.',a:true},{q:'They have to put the homework book on the teacher’s desk after the lesson.',a:false,fix:'before the lesson'}
 ]},
 {type:'mc',t:'What is the missing picture?',items:[
  {q:'Picture 4 shows …',o:['a girl in a school uniform','a homework book on a teacher’s desk','a clock: nine o’clock','a Geography lesson'],a:1,m:['bạn gái mặc đồng phục (đã có – hình 1)','vở bài tập trên bàn giáo viên','đồng hồ 9 giờ (đã có – hình 3)','tiết Địa lí (đã có – hình 2)']}
 ]},
 {type:'mc',t:'Choose the right word.',items:[
  {q:'Julia ___ wear a school uniform.',o:['have to','has to','having to','is'],a:1,m:['phải (I/you/we/they)','phải (he/she/it)','sai cấu trúc','là']},
  {q:'They have to arrive ___ nine o’clock.',o:['on','in','at','to'],a:2,m:['vào (ngày)','trong (tháng/năm)','lúc (giờ)','đến']}
 ]}
 ]},
{id:'rd4',tab:'Shapes',t:'Think and learn · Geometrical shapes',src:'Student’s Book tr.18–19 · Track 020 · Workbook tr.18',audio:'sb020',split:true,
 how:'Nghe và chỉ vào hình. Đọc thông tin rồi làm bài.',
 text:'<div class="row" style="gap:.4em"><img class="rimg" src="img/pentcard.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/hexcard.jpg" style="width:31%;float:none;margin:0"><img class="rimg" src="img/tricard.jpg" style="width:31%;float:none;margin:0"></div><p>A <b>pentagon</b> has got five sides and five angles.</p><p>A <b>hexagon</b> has got six sides and six angles.</p><p>A <b>triangle</b> has got three sides and three angles.</p><p>A <b>circle</b> hasn’t got any angles.</p><p class="sf">⭐ <b>Super fact!</b> Triangle shapes are often used in buildings because they are very strong.</p>',
 ex:[
 {type:'mc',t:'What shape is it? (Student’s Book tr.18)',items:[
  {q:'It’s got five sides and five angles.',o:['s:triangle','s:hexagon','s:circle','s:pentagon'],a:3,m:['triangle','hexagon','circle','pentagon'],pics:1},
  {q:'It’s got three sides and three angles.',o:['s:triangle','s:hexagon','s:circle','s:pentagon'],a:0,m:['triangle','hexagon','circle','pentagon'],pics:1},
  {q:'It’s got six sides and six angles.',o:['s:triangle','s:hexagon','s:circle','s:pentagon'],a:1,m:['triangle','hexagon','circle','pentagon'],pics:1},
  {q:'It hasn’t got any angles.',o:['s:triangle','s:hexagon','s:circle','s:pentagon'],a:2,m:['triangle','hexagon','circle','pentagon'],pics:1}
 ]},
 {type:'mc',t:'Look at the sequences. What’s the missing shape?',items:[
  {q:'▲ ■ ⬟ ▲ ■ ___',o:['s:pentagon','s:triangle','s:square','s:hexagon'],a:0,m:['pentagon','triangle','square','hexagon'],pics:1},
  {q:'⬟ ⬢ ▲ ⬟ ⬢ ___',o:['s:hexagon','s:square','s:triangle','s:pentagon'],a:2,m:['hexagon','square','triangle','pentagon'],pics:1},
  {q:'■ ⬢ ▲ ■ ___ ▲',o:['s:triangle','s:hexagon','s:pentagon','s:square'],a:1,m:['triangle','hexagon','pentagon','square'],pics:1}
 ]},
 {type:'pick',t:'Circle the correct words (Workbook tr.18).',opts:['three','five','six'],items:[
  {q:'A hexagon has ___ sides.',a:2},{q:'A pentagon has ___ sides.',a:1},{q:'A triangle has ___ angles.',a:0}
 ]}
 ]},
{id:'rd5',tab:'Interview with Kate',t:'Movers Reading · Interview with Kate',src:'Workbook tr.20',split:true,
 how:'Đọc câu hỏi phỏng vấn, chọn câu trả lời của Kate. Sau đó hoàn thành bản tin.',
 text:'<p><b>A reporter asks Kate about her school subjects.</b></p><ol class="kq"><li>What’s your favourite subject, Kate?</li><li>What do you like about it?</li><li>How many Science lessons do you have a week?</li><li>Have you got Science today?</li><li>Do lots of students like Science?</li><li>What’s the favourite subject in your class?</li></ol><p><b>Kate’s answers:</b></p><ol type="a" class="kq"><li>Three, but I’d like to have it every day.</li><li>We do fun activities in the Science lessons, and I love doing them.</li><li>No, not many children like it. They think it’s difficult.</li><li>For most of my classmates it’s English. They love it.</li><li>Science. I love it.</li><li>Let me think. It’s Wednesday. Yes, I’ve got Science after Maths.</li></ol>',
 ex:[
 {type:'match',t:'Match the questions with the answers.',left:['What’s your favourite subject, Kate?','What do you like about it?','How many Science lessons do you have a week?','Have you got Science today?','Do lots of students like Science?','What’s the favourite subject in your class?'],
  right:['Three, but I’d like to have it every day.','We do fun activities in the Science lessons, and I love doing them.','No, not many children like it. They think it’s difficult.','For most of my classmates it’s English. They love it.','Science. I love it.','Let me think. It’s Wednesday. Yes, I’ve got Science after Maths.'],key:[4,1,0,5,2,3],ex:1},
 {type:'gap',t:'Complete the report about the interview with Kate.',items:[
  {q:'Kate’s favourite subject is ___.',a:['Science'],ex:1},
  {q:'She loves ___ in the Science lessons.',a:['doing fun activities','fun activities','doing activities']},
  {q:'Not many children ___ Science.',a:['like']},
  {q:'Most children love ___.',a:['English']},
  {q:'On Wednesdays she’s got Science after ___.',a:['Maths']}
 ]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:p10',q:'Look at the picture. What are Ben and Lucy looking at?',m:'They are looking at their school timetable.',k:['timetable','looking at'],ctx:'A boy (Ben, blue cap) and a girl (Lucy, yellow headband) are looking at their school timetable on the wall. Monday: English and Geography before lunch, Music, I.T. and History after lunch. Tuesday: Maths and Science before lunch, Art and P.E. after lunch. Wednesday: History, I.T., lunch, Maths, English. Thursday: Geography, P.E., lunch, Music. Friday: Music, Maths, lunch, Art, Geography, Science. Lucy is pointing at the timetable.'},
{pic:'b:timetable',q:'What have they got on Monday before lunch?',m:'They’ve got English and Geography before lunch.',k:['English','Geography','before lunch'],ctx:'School timetable. Monday: English and Geography before lunch; Music, I.T. and History after lunch. Tuesday: Maths and Science before lunch; Art and P.E. after lunch. Friday: Music and Maths before lunch; Art, Geography and Science after lunch.'},
{pic:'b:timetable',q:'When have they got Art?',m:'They’ve got Art on Tuesdays and Fridays, after lunch.',k:['Tuesday','Friday','after lunch'],ctx:'School timetable. Art is on Tuesday after lunch and on Friday after lunch.'},
{pic:'b:st3',q:'What is Mr Williams doing?',m:'He is reading the book.',k:['reading','book'],ctx:'Mr Williams, the librarian (a man with a blue shirt and a red tie), is standing in the library and reading an old book. There are lots of books on the shelves behind him.'},
{pic:'b:st6',q:'How do Ben and Lucy feel? Why?',m:'They feel scared because someone wants their book.',k:['scared','afraid','book'],ctx:'Ben (boy, cap) holds an old book and Lucy (girl, headband) looks surprised and scared in a dark school corridor. Ben says: Someone wants our book!'},
{q:'What’s your favourite subject? Why?',m:'My favourite subject is English because I like singing songs.',k:['favourite subject','because'],ctx:'Personal question for the child (no picture). Any school subject is fine.'},
{q:'What subjects are you good at?',m:'I’m good at Maths and Art.',k:['good at'],ctx:'Personal question for the child (no picture). Answer with I’m good at + school subjects.'},
{q:'What do you like doing at school?',m:'I like doing puzzles and playing football with my friends.',k:['like','-ing'],ctx:'Personal question. Answer with like + verb-ing.'},
{q:'What do you have to do before you go to school?',m:'I have to get up, brush my teeth and have breakfast.',k:['have to'],ctx:'Personal question about daily routine. Answer with have to + verb.'},
{q:'Do you like doing puzzles? What kind of puzzles do you like?',m:'Yes, I do. I like doing number puzzles and crosswords.',k:['puzzles'],ctx:'Personal question about puzzles (number puzzles, shape puzzles, word puzzles, jigsaws, crosswords).'},
{pic:'b:p10',q:'Tell me about your school timetable. What have you got today?',m:'Today is Monday. I’ve got English and Maths before lunch. I’ve got Art and P.E. after lunch.',k:['before lunch','after lunch'],free:true,ctx:'Open question: the child talks about his or her own school timetable in 3–5 sentences (any true sentences are fine).'}
],
/* ============ WRITING (học sinh dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Tớ thích vẽ tranh.',a:['I like drawing.','I like drawing pictures.','I like painting.','I love drawing.']},
{vi:'Em gái tớ không thích làm bài tập về nhà.',a:['My sister doesn’t like doing homework.','My sister doesn’t like doing her homework.','My younger sister doesn’t like doing homework.']},
{vi:'Môn học yêu thích của bạn là gì?',a:['What’s your favourite subject?','What is your favourite subject?']},
{vi:'Bạn có thích giải câu đố không?',a:['Do you like doing puzzles?','Do you like solving puzzles?','Do you like puzzles?']},
{vi:'Lucy rất giỏi môn Lịch sử.',a:['Lucy is very good at History.','Lucy’s very good at History.']},
{vi:'Chúng ta phải mặc đồng phục.',a:['We have to wear a uniform.','We have to wear a school uniform.','We have to wear our uniform.','We have to wear uniforms.']},
{vi:'Cậu ấy phải đánh răng trước khi đi ngủ.',a:['He has to brush his teeth before he goes to bed.','He has to brush his teeth before bed.','He has to brush his teeth before going to bed.']},
{vi:'Tớ có môn Toán vào thứ Hai, sau môn Tiếng Anh.',a:['I’ve got Maths on Monday after English.','I have got Maths on Mondays after English.','I have Maths on Monday after English.','On Monday I’ve got Maths after English.']},
{vi:'Anh trai tớ thích nghe nhạc nhưng anh ấy không thích hát.',a:['My brother likes listening to music but he doesn’t like singing.','My brother likes listening to music, but he doesn’t like singing.']},
{vi:'Thầy thủ thư rất tốt bụng và thông minh.',a:['The librarian is very nice and clever.','The librarian is very kind and clever.','The librarian is very kind and smart.']},
{vi:'Hình lục giác có sáu cạnh và sáu góc.',a:['A hexagon has got six sides and six angles.','A hexagon has six sides and six angles.']},
{vi:'Chúng tớ phải đến trường trước 9 giờ.',a:['We have to arrive at school before nine o’clock.','We have to go to school before nine o’clock.','We have to get to school before 9 o’clock.','We have to arrive at school before 9 o’clock.']},
{free:1,vi:'✍️ Viết 3 câu về em: môn học em thích, môn em giỏi, và một việc em phải làm ở trường.',m:'My favourite subject is Science. I’m good at Maths. I have to wear a uniform at school.',k:['favourite','good at','have to']}
],
/* ============ READ ALONG ============ */
R:[
{w:'Lucy',s:'Excuse me. Can you help us, please?'},{w:'Mr Williams',s:'Yes, of course. What’s the problem?'},{w:'Ben',s:'We can’t read this book. It’s in code.'},
{w:'Mr Williams',s:'There are lots of clues in this book. But they’re all in code.'},{w:'Mr Williams',s:'This is difficult! Can I keep the book?'},
{w:'Ben',s:'No, sorry. We can’t give it to you.'},{w:'Lucy',s:'Come on, Ben. We have to get out of here.'},{w:'Ben',s:'Someone wants our book!'},
{w:'Lucy',s:'We have to find a way to read this code.'},
{img:'b:music',s:'I like listening to music. He likes listening to music.'},{img:'1f41d',s:'But I don’t like hearing bees.'},
{img:'b:uniform',s:'You have to wear a uniform.'},{img:'b:brush',s:'You have to brush your teeth before you go to bed.'},
{img:'b:history',s:'History is my favourite subject.'},{img:'s:hexagon',s:'A hexagon has got six sides and six angles.'}
]};
