/* Get Ready for Starters · Unit 9 · My hobbies (sách tr. 58–63) */
window.UNIT={id:'u09',no:9,title:'My hobbies',vi:'Sở thích',page:'tr. 58–63',
W:[
['sing','/sɪŋ/','v','hát','1f3a4'],['swim','/swɪm/','v','bơi','1f3ca'],['read','/riːd/','v','đọc','1f4da'],['paint','/peɪnt/','v','vẽ (tô màu)','1f3a8'],
['fish','/fɪʃ/','v','câu cá','1f3a3'],['guitar','/ɡɪˈtɑː/','n','đàn ghi-ta','1f3b8'],['piano','/piˈænəʊ/','n','đàn piano','1f3b9'],['music','/ˈmjuːzɪk/','n','âm nhạc','1f3b5'],
['song','/sɒŋ/','n','bài hát','1f3b6'],['cake','/keɪk/','n','bánh ngọt','1f370'],['park','/pɑːk/','n','công viên','1f3de'],['sea','/siː/','n','biển','1f30a'],
['kite','/kaɪt/','n','con diều','1fa81'],['hobby','/ˈhɒbi/','n','sở thích','2b50']
],
G:[
{id:'g1',tab:'like + -ing',t:'Do you like singing? · like / love / enjoy + V-ing',rt:'Thích làm gì',
 rule:'<b>like / love / enjoy</b> + V-<b>ing</b>: {{I like singing.}} {{I love playing the guitar.}} {{I enjoy painting pictures.}}<br>Hỏi: {{Do you like fishing?}} → {{Yes, I do.}} / {{No, I don’t.}}',
 items:[
 {t:'mc',q:'Do you like ___?',pic:'1f3a4',o:['sing','singing','sings','to singing'],a:1,s:'Do you like singing?',m:['hát','việc hát','hát (ngôi 3)','sai']},
 {t:'mc',q:'I love ___ the guitar.',pic:'1f3b8',o:['play','plays','playing','played'],a:2,s:'I love playing the guitar.',m:['chơi','chơi (ngôi 3)','việc chơi','đã chơi']},
 {t:'mc',q:'Do you enjoy fishing? Yes, I ___.',pic:'1f3a3',o:['do','am','like','can'],a:0,s:'Do you enjoy fishing? Yes, I do.',m:['có','là','thích','có thể']},
 {t:'mc',q:'Do you like swimming? No, I ___.',pic:'1f3ca',o:['don’t','do','not','am not'],a:0,s:'Do you like swimming? No, I don’t.',m:['không','có','không (thiếu trợ động từ)','không phải']},
 {t:'mc',q:'I like ___ cakes.',pic:'1f370',o:['make','making','makeing','makes'],a:1,s:'I like making cakes.',m:['làm','việc làm','sai chính tả','làm (ngôi 3)'],why:'make → making (bỏ e)'},
 {t:'type',q:'I love fly___ kites!',pic:'1fa81',ans:['ing'],s:'I love flying kites!'},
 {t:'type',q:'I like swim___ in the sea.',pic:'1f3ca',ans:['ming'],s:'I like swimming in the sea.'},
 {t:'order',s:'Do you like singing?',pic:'1f3a4',vi:'Bạn có thích hát không?'},{t:'order',s:'I love playing the guitar.',pic:'1f3b8',vi:'Tớ rất thích chơi đàn ghi-ta.'}
 ]},
{id:'g2',tab:'Me too! So do I!',t:'Me too! / So do I! · favourite hobby',rt:'Đồng ý với bạn',
 rule:'Bạn nói: {{I like singing.}} – Em cũng vậy: {{Me too!}} hoặc {{So do I!}}<br>{{What’s your favourite hobby?}} → {{I like fishing.}}<br>{{You’ve got lots of hobbies.}}',
 items:[
 {t:'mc',q:'I like playing football. – ___!',pic:'26bd',o:['Me too','I too','Me so','Too me'],a:0,s:'I like playing football. Me too!',m:['tớ cũng vậy','sai','sai','sai']},
 {t:'mc',q:'I enjoy reading. – So ___ I!',pic:'1f4da',o:['am','do','like','can'],a:1,s:'I enjoy reading. So do I!',m:['là','cũng vậy','thích','có thể']},
 {t:'mc',q:'What’s your favourite ___? I like painting.',pic:'1f3a8',o:['hobby','hobbys','food','colour'],a:0,s:'What’s your favourite hobby? I like painting.',m:['sở thích','sai','đồ ăn','màu']},
 {t:'mc',q:'You’ve got ___ of hobbies.',pic:'2b50',o:['lot','lots','many','some'],a:1,s:'You’ve got lots of hobbies.',m:['(thiếu a)','rất nhiều','nhiều (không có of)','một vài']},
 {t:'tf',q:'She likes playing the piano.',pic:'1f3b9',a:true},{t:'tf',q:'He likes swimming.',pic:'1f3a3',a:false,fix:'He likes fishing.'},{t:'tf',q:'They like singing songs.',pic:'1f3a4',a:true},
 {t:'order',s:'What’s your favourite hobby?',pic:'2b50',vi:'Sở thích yêu thích nhất của bạn là gì?'}
 ]},
{id:'g3',tab:'go fishing / play the…',t:'play the guitar · go fishing · fly a kite',rt:'Cụm từ sở thích',
 rule:'{{play the piano}} {{play the guitar}} {{play football}} (thể thao không có the)<br>{{go fishing}} {{go swimming}} · {{fly a kite}} · {{paint pictures}} · {{read stories}} · {{listen to music}}',
 items:[
 {t:'mc',q:'I play ___ piano.',pic:'1f3b9',o:['a','the','an','—'],a:1,s:'I play the piano.',m:['một','the (nhạc cụ)','một','không có']},
 {t:'mc',q:'I play ___ football.',pic:'26bd',o:['the','a','—','an'],a:2,s:'I play football.',m:['the','một','không cần từ (thể thao)','một']},
 {t:'mc',q:'I go ___ with my dad.',pic:'1f3a3',o:['fish','fishing','fishes','to fish'],a:1,s:'I go fishing with my dad.',m:['cá','đi câu cá','cá (nhiều)','để câu']},
 {t:'mc',q:'I like listening ___ music.',pic:'1f3b5',o:['at','to','in','on'],a:1,s:'I like listening to music.',m:['ở','(nghe) to','trong','trên']},
 {t:'mc',q:'Let’s ___ a kite in the park!',pic:'1fa81',o:['fly','play','go','ride'],a:0,s:'Let’s fly a kite in the park!',m:['thả (diều)','chơi','đi','đạp']},
 {t:'order',s:'I go fishing with my dad.',pic:'1f3a3',vi:'Tớ đi câu cá với bố.'},{t:'order',s:'I like reading stories.',pic:'1f4da',vi:'Tớ thích đọc truyện.'}
 ]}
],
R:[{w:'Lucy',s:'You’ve got lots of hobbies. Do you like singing?'},{w:'Sam',s:'Yes, I love it.'},{w:'Lucy',s:'Me too!'},{w:'Lucy',s:'And you like playing the guitar!'},{w:'Sam',s:'Yes, I love playing the guitar!'},{w:'Lucy',s:'So do I!'},
{w:'Lucy',s:'And do you enjoy fishing too?'},{w:'Sam',s:'Yes, I go fishing with my dad.'},{w:'Lucy',s:'What’s your favourite hobby, Sam?'},{w:'Sam',s:'I like playing football!'},{w:'Lucy',s:'Oh, I don’t!'}]};
