/* Get Ready for Starters · Unit 2 · At home (sách tr. 12–17) */
window.UNIT={id:'u02',no:2,title:'At home',vi:'Ở nhà',page:'tr. 12–17',
W:[
['television','/ˈtelɪvɪʒn/','n','ti vi','1f4fa'],['sofa','/ˈsəʊfə/','n','ghế sô-pha','1f6cb'],['armchair','/ˈɑːmtʃeə/','n','ghế bành','armchair'],['door','/dɔː/','n','cửa ra vào','1f6aa'],
['window','/ˈwɪndəʊ/','n','cửa sổ','1fa9f'],['mirror','/ˈmɪrə/','n','cái gương','1fa9e'],['picture','/ˈpɪktʃə/','n','bức tranh','1f5bc'],['clock','/klɒk/','n','đồng hồ','1f570'],
['computer','/kəmˈpjuːtə/','n','máy tính','1f5a5'],['radio','/ˈreɪdiəʊ/','n','đài, radio','1f4fb'],['phone','/fəʊn/','n','điện thoại','1f4f1'],['bed','/bed/','n','cái giường','1f6cf'],
['bath','/bɑːθ/','n','bồn tắm','1f6c1'],['garden','/ˈɡɑːdn/','n','khu vườn','1f3e1'],['box','/bɒks/','n','cái hộp','1f4e6']
],
G:[
{id:'g1',tab:'under / behind…',t:'Where’s the cat? · under / behind / between / in front of',rt:'Giới từ chỉ vị trí',
 rule:'<b>under</b> = ở dưới · <b>behind</b> = phía sau · <b>in front of</b> = phía trước · <b>between</b> = ở giữa<br>{{It’s under the bed.}} {{It’s behind the door.}} {{It’s in front of the sofa.}} {{It’s between the dogs.}}',
 items:[
 {t:'mc',q:'The cat is ___ the bed.',pic:{prep:'under',a:'1f408',b:'1f6cf'},o:['on','under','in','behind'],a:1,s:'The cat is under the bed.',m:['ở trên','ở dưới','ở trong','phía sau']},
 {t:'mc',q:'The cat is ___ the door.',pic:{prep:'behind',a:'1f408',b:'1f6aa'},o:['behind','in','between','on'],a:0,s:'The cat is behind the door.',m:['phía sau','ở trong','ở giữa','ở trên']},
 {t:'mc',q:'The cat is ___ the sofa.',pic:{prep:'in front',a:'1f408',b:'1f6cb'},o:['under','between','in front of','on'],a:2,s:'The cat is in front of the sofa.',m:['ở dưới','ở giữa','phía trước','ở trên']},
 {t:'mc',q:'The cat is ___ the dogs.',pic:{prep:'between',a:'1f408',b:'1f415',c:'1f415'},o:['on','behind','under','between'],a:3,s:'The cat is between the dogs.',m:['ở trên','phía sau','ở dưới','ở giữa']},
 {t:'mc',q:'The phone is ___ the armchair.',pic:{prep:'on',a:'1f4f1',b:'armchair'},o:['on','in','under','between'],a:0,s:'The phone is on the armchair.',m:['ở trên','ở trong','ở dưới','ở giữa']},
 {t:'mc',q:'The dog is ___ the box.',pic:{prep:'in',a:'1f415',b:'1f4e6'},o:['behind','next to','in','under'],a:2,s:'The dog is in the box.',m:['phía sau','bên cạnh','ở trong','ở dưới']},
 {t:'mc',q:'The clock is ___ the picture.',pic:{prep:'next to',a:'1f570',b:'1f5bc'},o:['next to','under','in','behind'],a:0,s:'The clock is next to the picture.',m:['bên cạnh','ở dưới','ở trong','phía sau']},
 {t:'type',q:'The mouse is ___ the table. (dưới)',pic:{prep:'under',a:'1f401',b:'table'},ans:['under'],s:'The mouse is under the table.'},
 {t:'order',s:'The cat is behind the door.',pic:{prep:'behind',a:'1f408',b:'1f6aa'},vi:'Con mèo ở sau cánh cửa.'},
 {t:'order',s:'It’s in front of the television.',pic:{prep:'in front',a:'1f415',b:'1f4fa'},vi:'Nó ở trước ti vi.'}
 ]},
{id:'g2',tab:'Rooms',t:'Is it in the kitchen? · Yes, it is / No, it isn’t',rt:'Phòng trong nhà – hỏi Yes/No',
 rule:'Phòng: {{living room}} {{kitchen}} {{bedroom}} {{bathroom}} {{dining room}} {{hall}}<br>{{Is it in the living room?}} → {{Yes, it is.}} / {{No, it isn’t.}}<br>{{Where’s my phone?}} → {{It’s in the hall.}}',
 items:[
 {t:'mc',q:'We sleep in the ___.',pic:'1f6cf',o:['kitchen','bedroom','garden','hall'],a:1,s:'We sleep in the bedroom.',m:['nhà bếp','phòng ngủ','khu vườn','sảnh']},
 {t:'mc',q:'Mum cooks in the ___.',pic:'1f373',o:['bathroom','bedroom','kitchen','garden'],a:2,s:'Mum cooks in the kitchen.',m:['phòng tắm','phòng ngủ','nhà bếp','khu vườn']},
 {t:'mc',q:'The bath is in the ___.',pic:'1f6c1',o:['bathroom','living room','dining room','kitchen'],a:0,s:'The bath is in the bathroom.',m:['phòng tắm','phòng khách','phòng ăn','nhà bếp']},
 {t:'mc',q:'The television is in the ___ room.',pic:'1f4fa',o:['dining','living','bath','bed'],a:1,s:'The television is in the living room.',m:['ăn','khách (sinh hoạt)','tắm','ngủ']},
 {t:'mc',q:'Is it in the bedroom? No, it ___.',pic:'274c',o:['is','isn’t','are','aren’t'],a:1,s:'Is it in the bedroom? No, it isn’t.',m:['có','không phải','có (số nhiều)','không (số nhiều)']},
 {t:'mc',q:'Is it your phone? Yes, it ___.',pic:'1f4f1',o:['isn’t','am','is','are'],a:2,s:'Is it your phone? Yes, it is.',m:['không phải','là (với I)','đúng vậy','là (số nhiều)']},
 {t:'tf',q:'This is a bed.',pic:'1f6cf',a:true},{t:'tf',q:'This is a window.',pic:'1f6aa',a:false,fix:'This is a door.'},
 {t:'order',s:'Is it in the living room?',pic:'1f6cb',vi:'Nó có ở phòng khách không?'},{t:'order',s:'No, it isn’t.',pic:'274c',vi:'Không phải.'}
 ]},
{id:'g3',tab:'Which…? This is…',t:'Which is the picture? · This is / Is this…?',rt:'Hỏi – chỉ đồ vật',
 rule:'{{Which is the picture?}} → {{This is the picture.}}<br>{{Is this the bookcase?}} → {{Yes, it is.}}<br>{{Where’s Sam’s cat?}} → {{It’s under the bed.}}',
 items:[
 {t:'tf',q:'This is the clock.',pic:'1f570',a:true},{t:'tf',q:'This is the mirror.',pic:'1fa9e',a:true},{t:'tf',q:'This is the computer.',pic:'1f4fb',a:false,fix:'This is the radio.'},
 {t:'tf',q:'This is the window.',pic:'1fa9f',a:true},{t:'tf',q:'This is the sofa.',pic:'armchair',a:false,fix:'This is the armchair.'},
 {t:'mc',q:'___ this the bookcase? Yes, it is.',pic:'1f4da',o:['Is','Are','Am','It'],a:0,s:'Is this the bookcase? Yes, it is.',m:['có phải (1 vật)','có phải (nhiều vật)','là (với I)','nó']},
 {t:'mc',q:'___ is the picture? This is the picture.',pic:'1f5bc',o:['What','Which','Who','How'],a:1,s:'Which is the picture? This is the picture.',m:['cái gì','cái nào','ai','thế nào']},
 {t:'order',s:'Which is the picture?',pic:'1f5bc',vi:'Bức tranh là cái nào?'},{t:'order',s:'Is this the bookcase?',pic:'1f4da',vi:'Đây có phải tủ sách không?'}
 ]}
],
R:[{w:'Mum',s:'Sam, where’s my phone?'},{w:'Sam',s:'Is it in the living room?'},{w:'Mum',s:'No.'},{w:'Sam',s:'Well, is it in the dining room?'},{w:'Mum',s:'No, it isn’t. And it isn’t in the hall.'},
{w:'Mum',s:'Oh, I don’t know! Is it in your bedroom, Sam?'},{w:'Sam',s:'It’s under the mat in the bathroom!'},{img:'1f408',s:'Where’s Sam’s cat? It’s under the bed.'},
{img:'1f4bb',s:'Where’s the computer? It’s on the desk.'},{img:'1f5bc',s:'Which is the picture? This is the picture.'}]};
