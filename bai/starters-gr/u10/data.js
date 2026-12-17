/* Get Ready for Starters · Unit 10 · Your day (sách tr. 64–69) */
window.UNIT={id:'u10',no:10,title:'Your day',vi:'Một ngày của em',page:'tr. 64–69',
W:[
['bed','/bed/','n','cái giường','1f6cf'],['breakfast','/ˈbrekfəst/','n','bữa sáng','1f95e'],['lunch','/lʌntʃ/','n','bữa trưa','1f96a'],['dinner','/ˈdɪnə/','n','bữa tối','1f35d'],
['school','/skuːl/','n','trường học','1f3eb'],['park','/pɑːk/','n','công viên','1f3de'],['morning','/ˈmɔːnɪŋ/','n','buổi sáng','1f305'],['afternoon','/ˌɑːftəˈnuːn/','n','buổi chiều','2600'],
['evening','/ˈiːvnɪŋ/','n','buổi tối','1f307'],['night','/naɪt/','n','ban đêm','1f319'],['television','/ˈtelɪvɪʒn/','n','ti vi','1f4fa'],['radio','/ˈreɪdiəʊ/','n','đài radio','1f4fb'],
['football','/ˈfʊtbɔːl/','n','bóng đá','26bd'],['book','/bʊk/','n','quyển sách','1f4d6']
],
G:[
{id:'g1',tab:'I have breakfast',t:'In the morning I have breakfast · Hiện tại đơn',rt:'Việc em làm hằng ngày',
 rule:'{{In the morning I have breakfast and I play football.}}<br>{{I go to school.}} {{I watch television.}} {{I go to bed.}} {{I listen to the radio.}}<br>Phủ định: {{I don’t watch television.}}',
 items:[
 {t:'mc',q:'In the morning I ___ breakfast.',pic:'1f95e',o:['have','has','having','go'],a:0,s:'In the morning I have breakfast.',m:['ăn/có (I)','có (ngôi 3)','đang ăn','đi']},
 {t:'mc',q:'I ___ to school.',pic:'1f3eb',o:['go','goes','play','have'],a:0,s:'I go to school.',m:['đi','đi (ngôi 3)','chơi','có']},
 {t:'mc',q:'In the evening I ___ television.',pic:'1f4fa',o:['listen','watch','read','go'],a:1,s:'In the evening I watch television.',m:['nghe','xem','đọc','đi']},
 {t:'mc',q:'At night I go to ___.',pic:'1f6cf',o:['bed','the bed','beds','a bed'],a:0,s:'At night I go to bed.',m:['đi ngủ (go to bed)','(không dùng the)','(không số nhiều)','(không dùng a)']},
 {t:'mc',q:'I ___ to the radio.',pic:'1f4fb',o:['watch','listen','look','see'],a:1,s:'I listen to the radio.',m:['xem','nghe','nhìn','thấy']},
 {t:'mc',q:'I ___ watch television at night.',pic:'1f4fa',o:['don’t','doesn’t','not','am not'],a:0,s:'I don’t watch television at night.',m:['không (I)','không (ngôi 3)','không (thiếu)','không phải']},
 {t:'order',s:'In the morning I have breakfast.',pic:'1f305',vi:'Buổi sáng tớ ăn sáng.'},{t:'order',s:'I read stories about football.',pic:'1f4d6',vi:'Tớ đọc truyện về bóng đá.'}
 ]},
{id:'g2',tab:'in the morning / at night',t:'in the morning · at night',rt:'Buổi trong ngày',
 rule:'{{in the morning}} {{in the afternoon}} {{in the evening}} nhưng {{at night}}<br>{{What do you do in the morning?}}',
 items:[
 {t:'sort',bins:['in','at'],items:[['___ the morning',0,'1f305'],['___ night',1,'1f319'],['___ the afternoon',0,'2600'],['___ the evening',0,'1f307']]},
 {t:'mc',q:'I play football ___ the afternoon.',pic:'26bd',o:['at','in','on','to'],a:1,s:'I play football in the afternoon.',m:['lúc','trong (buổi)','trên','đến']},
 {t:'mc',q:'I read stories ___ night.',pic:'1f319',o:['in','at','on','the'],a:1,s:'I read stories at night.',m:['trong','vào (ban đêm)','trên','cái']},
 {t:'mc',q:'I have dinner in the ___.',pic:'1f307',o:['morning','evening','night','school'],a:1,s:'I have dinner in the evening.',m:['buổi sáng','buổi tối','ban đêm','trường']},
 {t:'mc',q:'I have breakfast in the ___.',pic:'1f305',o:['morning','afternoon','evening','night'],a:0,s:'I have breakfast in the morning.',m:['buổi sáng','buổi chiều','buổi tối','ban đêm']},
 {t:'type',q:'I go to bed ___ night.',pic:'1f6cf',ans:['at'],s:'I go to bed at night.'},
 {t:'order',s:'What do you do in the evening?',pic:'1f307',vi:'Bạn làm gì vào buổi tối?'}
 ]},
{id:'g3',tab:'Do you…?',t:'Do you play in the park? · Yes, I do / No, I don’t',rt:'Hỏi về thói quen',
 rule:'{{Do you play in the park in the afternoon?}} → {{Yes, I do!}}<br>{{Do you listen to the radio at night?}} → {{No, I don’t.}}',
 items:[
 {t:'mc',q:'___ you play in the park?',pic:'1f3de',o:['Do','Are','Is','Can'],a:0,s:'Do you play in the park?',m:['(hỏi thói quen)','là','là','có thể']},
 {t:'mc',q:'Do you listen to the radio? No, I ___.',pic:'1f4fb',o:['do','don’t','am','can'],a:1,s:'Do you listen to the radio? No, I don’t.',m:['có','không','là','có thể']},
 {t:'mc',q:'Do you play football? Yes, I ___!',pic:'26bd',o:['do','am','don’t','play'],a:0,s:'Do you play football? Yes, I do!',m:['có','là','không','chơi']},
 {t:'mc',q:'What ___ you do in the morning?',pic:'1f305',o:['are','do','is','does'],a:1,s:'What do you do in the morning?',m:['là','(trợ động từ)','là','(ngôi 3)']},
 {t:'tf',q:'It’s night.',pic:'1f319',a:true},{t:'tf',q:'This is breakfast.',pic:'1f35d',a:false,fix:'This is dinner.'},{t:'tf',q:'It’s morning.',pic:'1f305',a:true},
 {t:'order',s:'Do you listen to the radio at night?',pic:'1f4fb',vi:'Bạn có nghe đài vào ban đêm không?'}
 ]}
],
R:[{w:'Tom',s:'What do you do in the morning?'},{w:'Sam',s:'I have breakfast and I play football.'},{w:'Tom',s:'Do you play in the park in the afternoon?'},{w:'Sam',s:'Yes, I do! I play football again in the afternoon.'},
{w:'Tom',s:'What do you do in the evening?'},{w:'Sam',s:'I have dinner and I watch football on TV.'},{w:'Tom',s:'Do you listen to the radio at night?'},{w:'Sam',s:'No, I don’t. I read stories about football!'}]};
