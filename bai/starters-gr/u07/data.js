/* Get Ready for Starters · Unit 7 · We love school! (sách tr. 46–51) */
window.UNIT={id:'u07',no:7,title:'We love school!',vi:'Trường học',page:'tr. 46–51',
W:[
['book','/bʊk/','n','quyển sách','1f4d6'],['pen','/pen/','n','bút mực','1f58a'],['pencil','/ˈpensl/','n','bút chì','270f'],['ruler','/ˈruːlə/','n','thước kẻ','1f4cf'],
['bag','/bæɡ/','n','cặp sách','1f392'],['computer','/kəmˈpjuːtə/','n','máy tính','1f4bb'],['keyboard','/ˈkiːbɔːd/','n','bàn phím','2328'],['mouse','/maʊs/','n','chuột máy tính','1f5b1'],
['teacher','/ˈtiːtʃə/','n','giáo viên','1f9d1-200d-1f3eb'],['school','/skuːl/','n','trường học','1f3eb'],['page','/peɪdʒ/','n','trang sách','1f4c4'],['crayon','/ˈkreɪən/','n','bút sáp','1f58d'],
['write','/raɪt/','v','viết','270d'],
],
G:[
{id:'g1',tab:'some / a lot of',t:'There are some pencils · a lot of / lots of',rt:'Có bao nhiêu? some – a lot of',
 rule:'<b>some</b> = một vài · <b>a lot of / lots of</b> = rất nhiều<br>{{There’s a rubber on this desk.}} {{There are some pencils.}}<br>{{There are a lot of rubbers on this desk.}} {{There are lots of rulers in this bag.}}',
 items:[
 {t:'mc',q:'There ___ a book on the desk.',pic:'1f4d6',o:['is','are','am','be'],a:0,s:'There is a book on the desk.',m:['có (1)','có (nhiều)','là (I)','là (gốc)']},
 {t:'mc',q:'There ___ some pencils in the bag.',pic:'270f*3',o:['is','are','has','a'],a:1,s:'There are some pencils in the bag.',m:['có (1)','có (nhiều)','có (sở hữu)','một']},
 {t:'mc',q:'There are a ___ of rulers.',pic:'1f4cf*6',o:['lot','lots','many','some'],a:0,s:'There are a lot of rulers.',m:['a lot of = nhiều','lots of (không có a)','nhiều (không dùng of)','một vài']},
 {t:'mc',q:'There are ___ pens. (3 cái)',pic:'1f58a*3',o:['a','an','some','a lot'],a:2,s:'There are some pens.',m:['một','một','một vài','thiếu of']},
 {t:'sort',bins:['There is','There are'],items:[['___ a computer.',0,'1f4bb'],['___ some books.',1,'1f4d6*3'],['___ a teacher.',0,'1f9d1-200d-1f3eb'],['___ lots of bags.',1,'1f392*4'],['___ a mouse.',0,'1f5b1'],['___ two rulers.',1,'1f4cf*2']]},
 {t:'order',s:'There are some pencils.',pic:'270f*3',vi:'Có vài cái bút chì.'},{t:'order',s:'There are a lot of rubbers on this desk.',pic:'rubber*3',vi:'Có rất nhiều cục tẩy trên bàn này.'}
 ]},
{id:'g2',tab:'What’s she doing?',t:'What’s she doing? · She’s picking up a book',rt:'Đang làm gì? (am/is/are + V-ing)',
 rule:'{{What’s she doing?}} → {{She’s picking up a book.}}<br>{{Two girls are writing.}} {{The teacher is showing a picture.}} {{One child is pointing at a man.}}<br>Động từ: sit → <b>sitting</b>, stand → <b>standing</b>, write → <b>writing</b>, talk → <b>talking</b>',
 items:[
 {t:'mc',q:'What’s she ___?',pic:'1f467',o:['do','doing','does','did'],a:1,s:'What’s she doing?',m:['làm','đang làm','làm (ngôi 3)','đã làm']},
 {t:'mc',q:'She’s ___ up a book.',pic:'1f4d6',o:['pick','picking','picks','to pick'],a:1,s:'She’s picking up a book.',m:['nhặt','đang nhặt','nhặt (ngôi 3)','để nhặt']},
 {t:'mc',q:'Two girls ___ writing.',pic:'270d',o:['is','are','am','be'],a:1,s:'Two girls are writing.',m:['là (1)','là (nhiều)','là (I)','là (gốc)']},
 {t:'mc',q:'The teacher ___ showing a picture.',pic:'1f9d1-200d-1f3eb',o:['are','is','am','do'],a:1,s:'The teacher is showing a picture.',m:['là (nhiều)','là (1)','là (I)','làm']},
 {t:'mc',q:'Five children are ___ down.',pic:'1fa91',o:['sit','siting','sitting','sits'],a:2,s:'Five children are sitting down.',m:['ngồi','sai chính tả','đang ngồi','ngồi (ngôi 3)'],why:'sit → sitting (gấp đôi t)'},
 {t:'type',q:'Two boys are talk___ .',pic:'1f466*2',ans:['ing'],s:'Two boys are talking.'},
 {t:'type',q:'I’m mak___ dinner.',pic:'1f373',ans:['ing'],s:'I’m making dinner.'},
 {t:'order',s:'What are you doing?',pic:'1f914',vi:'Bạn đang làm gì vậy?'},{t:'order',s:'She’s picking up a book.',pic:'1f4d6',vi:'Cô ấy đang nhặt quyển sách.'}
 ]},
{id:'g3',tab:'Who’s holding…?',t:'Who’s holding a ruler? · in front of / next to',rt:'Ai đang… ? – Ở đâu?',
 rule:'{{Who’s holding a ruler?}} → {{Bill.}}<br>{{There is a rubber in front of the mat.}} {{The teacher is next to the board.}} {{The mouse is next to the keyboard.}}',
 items:[
 {t:'mc',q:'___ holding a ruler? Bill.',pic:'1f4cf',o:['Who’s','What’s','Where’s','How'],a:0,s:'Who’s holding a ruler? Bill.',m:['ai đang','cái gì','ở đâu','thế nào']},
 {t:'mc',q:'The mouse is ___ the keyboard.',pic:{prep:'next to',a:'1f5b1',b:'2328'},o:['next to','under','in','on'],a:0,s:'The mouse is next to the keyboard.',m:['bên cạnh','dưới','trong','trên']},
 {t:'mc',q:'The pencils are ___ the bag.',pic:{prep:'in',a:'270f',b:'1f392'},o:['on','in','behind','under'],a:1,s:'The pencils are in the bag.',m:['trên','trong','sau','dưới']},
 {t:'mc',q:'The book is ___ the computer.',pic:{prep:'in front',a:'1f4d6',b:'1f4bb'},o:['behind','between','in front of','in'],a:2,s:'The book is in front of the computer.',m:['sau','giữa','phía trước','trong']},
 {t:'tf',q:'This is a ruler.',pic:'1f4cf',a:true},{t:'tf',q:'This is a pen.',pic:'270f',a:false,fix:'This is a pencil.'},{t:'tf',q:'This is a keyboard.',pic:'2328',a:true},
 {t:'order',s:'Who’s picking up a pencil?',pic:'270f',vi:'Ai đang nhặt bút chì?'}
 ]}
],
R:[{w:'Mum',s:'Hi Jill. Are you OK?'},{w:'Jill',s:'Yes, Mum.'},{w:'Mum',s:'What are you doing?'},{w:'Jill',s:'I’m making dinner and Sam is learning his words for an English test.'},{w:'Mum',s:'Oh, good! And the baby?'},
{w:'Jill',s:'She’s sleeping!'},{w:'Mum',s:'Well done! I’m coming home now, Jill!'},{img:'1f4cf',s:'Who’s holding a ruler? Bill.'},{img:'rubber',s:'There are a lot of rubbers on this desk and there are some pencils.'}]};
